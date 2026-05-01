import { NavbarUser } from "@/components/layout/navbar-user";
import { FooterUser } from "@/components/layout/footer-user";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <NavbarUser />
      <main className="grow w-full overflow-x-hidden">
        {children}
      </main>
      <FooterUser />
    </>
  );
}
