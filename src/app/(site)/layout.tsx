import Link from "next/link";
import { Smartphone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatBubble from "@/components/ChatBubble";
import { Container } from "@/components/ui";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2">
        Aller au contenu
      </a>
      <Container className="flex flex-col pt-4 sm:pt-7">
        <Header />
        <main id="contenu" className="flex flex-col gap-[52px] pb-14 pt-7 sm:gap-[88px] sm:pb-24 sm:pt-12">
          {children}
        </main>
        <Footer />
      </Container>
      <Link
        href="/bureau"
        className="fixed bottom-5 left-4 z-50 flex h-14 items-center gap-2 rounded-full border border-white/70 bg-white/55 px-5 backdrop-blur-xl backdrop-saturate-150 text-[15px] font-semibold text-prune shadow-[0_10px_24px_rgba(42,27,36,0.2)] md:hidden"
      >
        <Smartphone size={20} aria-hidden="true" />
        Mode iPhone
      </Link>
      <ChatBubble />
    </>
  );
}
