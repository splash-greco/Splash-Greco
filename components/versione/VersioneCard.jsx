export default function VersioneCard({ label, versione }) {
  return (
    <div className="rounded border border-cardBorder bg-cardBackground">
      <div className="border-b border-cardBorder p-2">
        <p className="text-center font-semibold text-white">{label}</p>
      </div>
      <div className="p-2">
        <p className="text-white">{versione}</p>
      </div>
    </div>
  );
}
