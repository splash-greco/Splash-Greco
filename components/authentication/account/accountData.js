import { format } from "@formkit/tempo";

export default function AccountData({ user }) {
  const l = "it"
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
          Data di creazione dell'account
        </p>
        <p className="text-white capitalize">
          {format(dataCreazione, "DD MMMM YYYY", l)}
        </p>
      </div>
    </div>
  );
}
