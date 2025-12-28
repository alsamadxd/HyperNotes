import React from "react";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import { useNotes } from "../../context/notesContext";
import Card from "../../components/Card";
import Footer from "../../components/Footer";

const Archive = () => {
    const{archive}=useNotes()
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <main>
        <div className="flex gap-[5%]">
          <Sidebar />

          {archive.length > 0 && (
            <div className="flex flex-col">
              <h2 className="mt-15 text-4xl font-bold">Archived Notes</h2>
              <div className="flex flex-wrap max-w-[80vw] gap-5 mx-auto mt-10">
                {archive?.length > 0 &&
                  archive.map((note) => {
                    return <Card key={note.id} {...note} />;
                  })}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Archive;
