import { auth } from "@clerk/nextjs/server";
import { UserButton } from "@clerk/nextjs";
import { supabase } from "@/lib/supabase";

export default async function Dashboard() {
  const { userId } = await auth();

  if (!userId) return <div>Unauthorized</div>;

  // const { data } = await supabase.from("profiles").select("*").eq("id", userId);

  return (
    <div className="p-6">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        {/* Clerk's built-in user menu with sign out */}
        <UserButton afterSignOutUrl="/" />
      </header>

      <main>
        <p>Welcome to your dashboard</p>
        {/* <pre>{JSON.stringify(data, null, 2)}</pre> */}
      </main>
    </div>
  );
}
