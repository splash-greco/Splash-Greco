export default function TranslationCard({ label, versione }) {
  return (
    <div className="rounded-lg border border-border bg-surface">
      <div className="flex justify-center border-b border-border p-2">
        <p className="font-semibold text-white">{label}</p>
      </div>
      <div className="p-2">
        <p className="text-white">{versione}</p>
      </div>
    </div>
  );
}
