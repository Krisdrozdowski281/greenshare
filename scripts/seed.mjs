// Creates test accounts and sample data.
// Usage: npm run seed              (only if the database is empty)
//        npm run seed -- --reset   (deletes libraries, equipment and reservations first)
import { cert, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { FieldValue, GeoPoint, getFirestore } from "firebase-admin/firestore";

const app = initializeApp({
  credential: cert({
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
  }),
});
const auth = getAuth(app);
const db = getFirestore(app);

// Test accounts for marking only. Also list these in README.md.
const users = [
  { key: "admin", name: "Admin User", email: "admin@greenshare.test", password: "Admin123!", role: "admin" },
  { key: "sam", name: "Sam Worker", email: "worker1@greenshare.test", password: "Worker123!", role: "worker" },
  { key: "alex", name: "Alex Worker", email: "worker2@greenshare.test", password: "Worker123!", role: "worker" },
];

const libraries = [
  { id: "central", name: "Central GreenShare Library", address: "Civic Centre Road, Southampton", lat: 50.9079, lng: -1.4069 },
  { id: "portswood", name: "Portswood GreenShare Hub", address: "Portswood Road, Southampton", lat: 50.9233, lng: -1.3931 },
  { id: "shirley", name: "Shirley GreenShare Point", address: "Shirley High Street, Southampton", lat: 50.9225, lng: -1.4362 },
];

const equipment = [
  { id: "drill", libraryId: "central", name: "Cordless Drill", type: "Tool", stock: 4, description: "18V drill with two batteries." },
  { id: "monitor", libraryId: "central", name: "Energy Monitor", type: "Sustainability Equipment", stock: 6, description: "Plug-in meter that shows electricity use." },
  { id: "trimmer", libraryId: "portswood", name: "Hedge Trimmer", type: "Tool", stock: 2, description: "Electric trimmer for garden hedges." },
  { id: "camera", libraryId: "portswood", name: "Thermal Camera", type: "Sustainability Equipment", stock: 2, description: "Finds heat loss around windows and doors." },
  { id: "sander", libraryId: "shirley", name: "Orbital Sander", type: "Tool", stock: 3, description: "Sander for furniture repair." },
  { id: "composter", libraryId: "shirley", name: "Compost Tumbler", type: "Sustainability Equipment", stock: 1, description: "Rotating bin for garden and food waste." },
];

const reservations = [
  { id: "seed-1", user: "sam", equipmentId: "drill", date: "2027-02-01", quantity: 1 },
  { id: "seed-2", user: "sam", equipmentId: "camera", date: "2027-02-02", quantity: 1 },
  { id: "seed-3", user: "alex", equipmentId: "composter", date: "2027-02-03", quantity: 1 },
];

async function upsertUser(user) {
  let record;
  try {
    record = await auth.getUserByEmail(user.email);
  } catch (error) {
    if (error.code !== "auth/user-not-found") throw error;
    record = await auth.createUser({ email: user.email, password: user.password, displayName: user.name });
  }
  await auth.setCustomUserClaims(record.uid, { role: user.role });
  await db.collection("users").doc(record.uid).set({
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: FieldValue.serverTimestamp(),
  });
  return record.uid;
}

const collections = ["libraries", "equipment", "reservations"];
if (process.argv.includes("--reset")) {
  for (const name of collections) await db.recursiveDelete(db.collection(name));
} else {
  for (const name of collections) {
    if (!(await db.collection(name).limit(1).get()).empty) {
      console.error(`"${name}" already has data. Run: npm run seed -- --reset`);
      process.exit(1);
    }
  }
}

const uids = {};
for (const user of users) uids[user.key] = await upsertUser(user);

const now = FieldValue.serverTimestamp();
const batch = db.batch();

for (const { id, lat, lng, ...library } of libraries) {
  batch.set(db.collection("libraries").doc(id), {
    ...library,
    location: new GeoPoint(lat, lng),
    createdAt: now,
    updatedAt: now,
  });
}

for (const { id, ...item } of equipment) {
  // Keep the booked counts consistent with the sample reservations.
  const booked = { "2027-02-01": 0, "2027-02-02": 0, "2027-02-03": 0 };
  for (const r of reservations.filter((r) => r.equipmentId === id)) booked[r.date] += r.quantity;
  batch.set(db.collection("equipment").doc(id), {
    ...item,
    libraryName: libraries.find((l) => l.id === item.libraryId).name,
    booked,
    createdAt: now,
    updatedAt: now,
  });
}

for (const { id, user, equipmentId, date, quantity } of reservations) {
  const item = equipment.find((e) => e.id === equipmentId);
  batch.set(db.collection("reservations").doc(id), {
    userId: uids[user],
    userName: users.find((u) => u.key === user).name,
    equipmentId,
    equipmentName: item.name,
    equipmentType: item.type,
    libraryId: item.libraryId,
    libraryName: libraries.find((l) => l.id === item.libraryId).name,
    date,
    quantity,
    status: "active",
    cancelReason: null,
    cancelledBy: null,
    createdAt: now,
    updatedAt: now,
  });
}

await batch.commit();
console.log(`Seeded ${users.length} users, ${libraries.length} libraries, ${equipment.length} items, ${reservations.length} reservations.`);
