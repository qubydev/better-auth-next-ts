import { auth } from "@/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function Home() {
  const session = await auth.api.getSession({
    headers: await headers()
  });

  if (!session) {
    redirect("/login")
  }

  const user = session.user;
  const { name, email, image } = user;

  return (
    <main className="p-4">
      <h1>Hello {name} from better-auth + Nextjs template.</h1>
    </main>
  )
} 