import FormRichiediVersione from "./formRichiediVersione";

export default function RichiediVersione() {
  return (
    <div className="rounded border border-cardBorder bg-cardBackground">
      <div className="border-b border-cardBorder p-2">
        <p className="text-center font-semibold text-white">
          Richiedi la tua versione
        </p>
      </div>
      <FormRichiediVersione />
    </div>
  );
}
