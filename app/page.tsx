import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default async function Home() {
  const user = await currentUser();

  if (user) {
    const { error } = await supabase.from("profiles").upsert({
      id: user.id,
      email: user.emailAddresses[0]?.emailAddress ?? "",
      first_name: user.firstName ?? "",
      last_name: user.lastName ?? "",
    });

    if (error) {
      console.error("SUPABASE UPSERT ERROR:", error); // 👈 kalau gagal insert
    } else {
      console.log("SUPABASE UPSERT SUCCESS");
    }

    redirect("/dashboard");
  }

  // Kalau belum login → tampilkan landing sederhana
  return (
    <main className="flex flex-col items-center justify-center min-h-screen gap-4">
      <h1 className="text-3xl font-bold">Welcome to My Clerk X Supabase Test</h1>
      <p className="text-gray-600">Please sign in or sign up to continue</p>
      <div className="flex gap-4">
        <Link
          href="/sign-in"
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Sign In
        </Link>
        <Link
          href="/sign-up"
          className="px-4 py-2 bg-green-600 text-white rounded"
        >
          Sign Up
        </Link>
      </div>
    </main>
  );
}
