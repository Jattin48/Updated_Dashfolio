import StackSection from "../components/StackSection";
import Footer from "../components/Footer";

export default function Stack() {
  return (
    <>
      <header className="header">
        <h1>My Stack.</h1>
        <p className="header-subtitle">
          The software, tools, and digital resources I use on a daily basis
          <br />
          to design, code, and build products.
        </p>
      </header>

      {/* Because we extracted this into a reusable component earlier, 
        you don't have to rewrite your tools grid here! 
        It will stay perfectly synced with your Explore page.
      */}
      <div style={{ paddingBottom: '40px' }}>
        <StackSection />
      </div>

      <Footer />
    </>
  );
}