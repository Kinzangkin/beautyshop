import { NavbarUser } from "@/components/layout/navbar-user";
import { FooterUser } from "@/components/layout/footer-user";
import { auth } from "@/lib/auth";

export default async function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <>
      <NavbarUser session={session} />
      <main className="grow w-full overflow-x-hidden">
        {children}
      </main>
      <FooterUser />
    </>
  );
}
