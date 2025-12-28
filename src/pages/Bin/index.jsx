import React from "react";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import { useNotes } from "../../context/notesContext";
import Card from "../../components/Card";
import Footer from "../../components/Footer";


const Bin = () => {
  const { bin } = useNotes();
  console.log(bin);
  
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <main>
        <div className="flex gap-[5%]">
          <Sidebar />

          {bin.length > 0 && (
            <div className="flex flex-col">
              <h2 className="mt-15 text-4xl font-bold">Deleted Notes</h2>
              <div className="flex flex-wrap max-w-[80vw] gap-5 mx-auto mt-10">
                {bin?.length > 0 &&
                  bin.map((note) => {
                    return <Card key={note.id} {...note} />;
                  })}
                
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer/>
    </div>
  );
};

export default Bin;
