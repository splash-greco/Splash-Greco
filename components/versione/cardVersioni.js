export default function CardVersioni({ traduzione, versione }) {
  return (
    <div className="rounded border border-cardBorder bg-cardBackground">
      {/* Da controllare il min-h */}
      <div className="border-b border-cardBorder p-2">
        <p className="text-center font-semibold text-white">
          Versione {traduzione}
        </p>
      </div>
      <div className="p-2">
        <p className="text-white">{versione}</p>
      </div>
    </div>
  );
}
