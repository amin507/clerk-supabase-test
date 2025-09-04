import { auth } from "@clerk/nextjs/server";
import { supabase } from "@/lib/supabase";
import { NextResponse } from "next/server";

export async function POST() {
  const { userId, sessionId, getToken } = await auth();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const token = await getToken({ template: "supabase" });

  const {
    data: { user },
  } = await supabase.auth.getUser(token || "");

  await supabase.from("profiles").upsert({
    id: userId,
    email: user?.email ?? "",
  });

  return NextResponse.json({ success: true });
}
