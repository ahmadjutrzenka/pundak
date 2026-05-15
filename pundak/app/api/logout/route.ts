import { cookies } from "next/headers";

export async function DELETE() {
  const cookieStore = await cookies();
  cookieStore.delete("Authorization");
  return Response.json({ message: "Logged out" });
}
