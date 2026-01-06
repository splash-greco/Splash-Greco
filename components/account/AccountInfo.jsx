import { format } from "@formkit/tempo";

export default function AccountInfo({ user }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="rounded border border-border bg-surface p-2">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-secondary">Email</p>
          {!user?.emailVerified && (
            <p className="rounded bg-warningMuted px-1 text-sm font-semibold text-white">
              Verifica necessaria
            </p>
          )}
        </div>
        <p className="text-white">{user?.email}</p>
      </div>
      <div className="rounded border border-border bg-surface p-2">
        <p className="text-sm font-semibold text-secondary">
          Data di creazione dell'account
        </p>
        <p className="capitalize text-white">
          {user && format(new Date(user?.metadata.creationTime))}
        </p>
      </div>
    </div>
  );
}
