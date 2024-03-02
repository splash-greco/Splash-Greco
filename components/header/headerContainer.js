import Header from "./header";
import { getVersioni } from "@/lib/versioni";

export default async function HeaderContainer() {
  const versioni = await getVersioni();

  return (
    <header className="rounded border border-cardBorder bg-cardBackground p-2">
      <Header versioni={versioni} />
    </header>
  );
}
