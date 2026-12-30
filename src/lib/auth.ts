import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { DEMO_EMAIL, SESSION_COOKIE, SESSION_VALUE } from "./demo-auth";

export interface Session {
  email: string;
  name: string;
  role: "admin";
}

export async function getSession(): Promise<Session | null> {
  const cookieStore = await cookies();
  const value = cookieStore.get(SESSION_COOKIE)?.value;
  if (value !== SESSION_VALUE) return null;
  return {
    email: DEMO_EMAIL,
    name: "Pengurus Gereja",
    role: "admin",
  };
}

export async function requireSession(): Promise<Session> {
  const session = await getSession();
  if (!session) {
    redirect("/admin/login");
  }
  return session;
}
