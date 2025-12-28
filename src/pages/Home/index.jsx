import React from "react";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import Card from "../../components/Card";
import { useNotes } from "../../context/notesContext";
import Footer from "../../components/Footer";

const Home = () => {
  const { text, title, notes, archive, bin, notesDispatch } = useNotes();
  console.log(archive);

  const onTitleChange = (e) => {
    notesDispatch({
      type: "TITLE",
      payload: e.target.value,
    });
  };
  const onTextChange = (e) => {
    notesDispatch({
      type: "TEXT",
      payload: e.target.value,
    });
  };
  const onAddClick = (e) => {
    notesDispatch({
      type: "ADD_NOTE",
    });
    notesDispatch({
      type: "CLEAR_INPUT",
    });
  };

  const pinnedNotes =
    notes?.length > 0 && notes.filter(({ isPinned }) => isPinned);

  const otherNotes =
    notes?.length > 0 && notes.filter(({ isPinned }) => !isPinned);
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <main >
        <div className="flex gap-[15%]">
          <Sidebar />
          <div className="flex flex-col bg-sky-600 mt-15 text-2xl ml-15 p-5 w-[40vw] max-w-175 gap-5 rounded-2xl">
            <input
              value={title}
              onChange={onTitleChange}
              className=" bg-blue-100 rounded-md"
              type="text"
              placeholder="Enter Title"
            />
            <textarea
              value={text}
              onChange={onTextChange}
              className="h-40 bg-blue-100 rounded-xl"
              name=""
              id=""
              placeholder="Start writing here..."
            />
            <button
              disabled={title?.length < 1 || text?.length < 1}
              onClick={onAddClick}
              className="bg-black text-slate-50 p-1 font-semibold rounded-full cursor-pointer"
            >
              Add
            </button>
          </div>
        </div>

        <div className="w-300 mx-auto">
          {pinnedNotes.length > 0 && (
            <>
              <h2 className="mt-15 ml-15 text-2xl font-bold">Pinned Notes</h2>
              <div className="flex flex-wrap max-w-[80vw] gap-5 mx-auto mt-10">
                {pinnedNotes?.length > 0 &&
                  pinnedNotes.map((note) => {
                    return <Card key={note.id} {...note} />;
                  })}
              </div>
            </>
          )}
          {otherNotes.length > 0 && (
            <>
              <h2 className="mt-15 ml-15 text-2xl font-bold">Other Notes</h2>
              <div className="flex flex-wrap max-w-[80vw] gap-5 mx-auto mt-10">
                {otherNotes?.length > 0 &&
                  otherNotes.map((note) => {
                    return <Card key={note.id} {...note} />;
                  })}
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
