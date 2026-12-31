import { useEffect, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { PublicNavbar } from "./PublicNavbar";
import { PublicFooter } from "./PublicFooter";
import { SEO_BY_ROUTE } from "@/data/serclin";

interface PublicLayoutProps {
  children: ReactNode;
}

export function PublicLayout({ children }: PublicLayoutProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    const meta = SEO_BY_ROUTE[pathname] ?? SEO_BY_ROUTE["/"];
    document.title = meta.title;
    let descTag = document.querySelector('meta[name="description"]');
    if (!descTag) {
      descTag = document.createElement("meta");
      descTag.setAttribute("name", "description");
      document.head.appendChild(descTag);
    }
    descTag.setAttribute("content", meta.description);
  }, [pathname]);

  return (
    <div className="serclin-public min-h-screen flex flex-col bg-[#f5f7fb] text-[#0d1b3a]">
      <PublicNavbar />
      <main className="flex-1">{children}</main>
      <PublicFooter />
    </div>
  );
}
