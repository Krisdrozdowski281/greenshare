export default function TextField({ label, ...inputProps }) {
  return (
    <label className="flex flex-col gap-1 text-sm font-medium">
      {label}
      <input required className="rounded-md border border-zinc-400 bg-transparent px-3 py-2 text-base font-normal" {...inputProps} />
    </label>
  );
}
