import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import Contact from "@/components/Contact";

export const metadata = {
  title: "İletişim",
  description:
    "Lumen Beauty Etiler — adres, telefon, çalışma saatleri ve WhatsApp randevu.",
};

export default function IletisimPage() {
  return (
    <>
      <Nav />
      <main>
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
