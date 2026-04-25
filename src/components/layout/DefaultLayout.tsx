import { Outlet } from "react-router";
import Header from "./Header";
import Footer from "./Footer";

export default function DefaultLayout() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", backgroundColor: "#0d0d0d", color: "#e0e0e0", fontFamily: "sans-serif" }}>
      <Header />
      
      <main style={{ flex: 1, padding: "20px" }}>
        <Outlet /> 
      </main>
      
      <Footer />
    </div>
  );
}