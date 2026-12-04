import Navbar from "./Navbar";
import Footer from "./Footer";
import Newsletter from "./Newsletter";
import { getSiteName } from "@/siteName";

// Wraps every page: cream top area with navbar, page content, newsletter, footer.
export default async function Shell({ children }: { children: React.ReactNode }) {
  const name = await getSiteName();
  return (
    <>
      <div className="bg-cream px-5 pt-6"><Navbar name={name} /></div>
      <main>{children}</main>
      <Newsletter />
      <Footer />
    </>
  );
}
