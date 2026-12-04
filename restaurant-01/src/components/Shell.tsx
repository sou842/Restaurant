import Navbar from "./Navbar";
import Footer from "./Footer";
import Newsletter from "./Newsletter";

// Wraps every page: cream top area with navbar, page content, newsletter, footer.
export default function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="bg-cream px-5 pt-6"><Navbar /></div>
      <main>{children}</main>
      <Newsletter />
      <Footer />
    </>
  );
}
