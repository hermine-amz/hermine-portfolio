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
      <ChatBubble />
    </>
  );
}
