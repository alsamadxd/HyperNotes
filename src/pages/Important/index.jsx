import React from "react";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import Footer from "../../components/Footer";

const Important = () => {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <main>
        <div className="flex gap-[15%]">
          <Sidebar />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Important;
