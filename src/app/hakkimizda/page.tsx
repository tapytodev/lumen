import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import About from "@/components/About";

export const metadata = {
  title: "Hakkımızda",
  description:
    "Lumen Beauty'nin hikayesi, felsefesi ve kullandığımız premium markalar.",
};

export default function HakkimizdaPage() {
  return (
    <>
      <Nav />
      <main>
        <About />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
