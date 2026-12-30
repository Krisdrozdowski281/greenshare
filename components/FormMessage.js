export default function FormMessage({ error }) {
  if (!error) return null;
  return (
    <p role="alert" className="rounded-md border border-red-600 px-3 py-2 text-sm text-red-700 dark:text-red-400">
      {error}
    </p>
  );
}
