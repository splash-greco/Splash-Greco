export default function AccountData({ user }) {
  const dataCreazione = new Date(user?.metadata.creationTime);
  return (
    <div className="flex flex-col gap-2">
      <div className="rounded border border-cardBorder bg-cardBackground p-2">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-gray">Email</p>
          {!user?.emailVerified && (
            <p className="rounded bg-red px-1 text-sm font-semibold text-white">
              Verifica necessaria
            </p>
          )}
        </div>
        <p className="text-white">{user?.email}</p>
      </div>
      <div className="rounded border border-cardBorder bg-cardBackground p-2">
        <p className="text-sm font-semibold text-gray">
          Data di creazione account
        </p>
        <p className="text-white">
          {dataCreazione.getDate()}/{dataCreazione.getMonth() + 1}/
          {dataCreazione.getFullYear()}
        </p>
      </div>
    </div>
  );
}
