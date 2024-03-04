export default function Filter({ autori, filters, handleFilters }) {
  function handleAutore(event) {
    handleFilters({ ...filters, autore: event.target.value });
  }
  function handleVersioneGreca() {
    handleFilters({
      ...filters,
      versioneGreca: !filters.versioneGreca,
    });
  }

  return (
    <div className="flex gap-2 divide-y-[1px] divide-cardBorder border-b border-cardBorder bg-cardBackground p-2">
      <select
        defaultValue={filters.autore ? filters.autore : ""}
        onChange={handleAutore}
        className={`w-min appearance-none rounded-full text-center font-semibold shadow-sm outline-none ${filters.autore ? "bg-purple" : "bg-cardBorder"} py-1 text-sm text-white`}
        type="button"
      >
        <option value="">Tutti gli autori</option>
        {autori.map((element) => {
          return (
            <option key={element} value={element}>
              {element}
            </option>
          );
        })}
      </select>
      <button
        onClick={handleVersioneGreca}
        className={`rounded-full ${filters.versioneGreca ? "bg-purple" : "bg-cardBorder"} px-2 py-1 text-center text-sm font-semibold text-white shadow-sm`}
      >
        Versione Greca
      </button>
    </div>
  );
}
