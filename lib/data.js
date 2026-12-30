// Server-side reads. Only plain fields are returned, so nothing extra reaches the browser.
import "server-only";
import { db } from "@/lib/firebaseAdmin";
import { availableOn } from "@/lib/constants";

function toEquipment(doc) {
  const { libraryId, libraryName, name, type, description, stock, booked = {} } = doc.data();
  return { id: doc.id, libraryId, libraryName, name, type, description, stock, booked };
}

export async function getLibraries() {
  const snapshot = await db.collection("libraries").orderBy("name").get();
  return snapshot.docs.map((doc) => ({ id: doc.id, name: doc.data().name, address: doc.data().address }));
}

export async function searchEquipment({ type, libraryId, date }) {
  let query = db.collection("equipment");
  if (type) query = query.where("type", "==", type);
  if (libraryId) query = query.where("libraryId", "==", libraryId);

  const items = (await query.get()).docs.map(toEquipment);
  // Availability is worked out from stock minus bookings, so it is filtered here.
  return items
    .filter((item) => !date || availableOn(item, date) > 0)
    .sort((a, b) => a.name.localeCompare(b.name));
}

export async function getEquipment(id) {
  if (!/^[\w-]+$/.test(id)) return null;
  const doc = await db.collection("equipment").doc(id).get();
  return doc.exists ? toEquipment(doc) : null;
}
