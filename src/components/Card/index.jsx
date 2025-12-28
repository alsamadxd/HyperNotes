import React from "react";
import { useNotes } from "../../context/notesContext";
import { findNotesInArchive } from "../../utils/findNotesInArchive";
import { findNotesInBin } from "../../utils/findNotesInBin";

const Card = ({ id, title, text, isPinned }) => {
  // console.log(title);
  // console.log(id);
  // console.log(text);

  const { notesDispatch, archive, bin } = useNotes();
  const isNotesArchive = findNotesInArchive(archive, id);
  const isNotesBin = findNotesInBin(bin, id);
  // console.log(id);

  const onPinClick = (id) => {
    notesDispatch({
      type: "PIN",
      payload: { id },
    });
  };

  const onArchiveClick = (id) => {
    !isNotesArchive
      ? notesDispatch({
          type: "ADD_TO_ARCHIVE",
          payload: { id },
        })
      : notesDispatch({
          type: "REMOVE_FROM_ARCHIVE",
          payload: { id },
        });
  };
  const onDeleteClick = (id) => {
    !isNotesBin
      ? notesDispatch({
          type: "ADD_TO_BIN",
          payload: { id },
        })
      : notesDispatch({
          type: "REMOVE_FROM_BIN",
          payload: { id },
        });
  };

  return (
    <div className="bg-slate-950  p-5 rounded-2xl hover:shadow shadow-black transition-all w-70">
      <div className="flex justify-between items-center border-b-2 border-sky-400">
        <div className="text-2xl wrap-break-word text-sky-500 m-2 font-semibold">
          {title}
        </div>

        {!isNotesArchive || !isNotesBin ? (
          <button
            onClick={() => onPinClick(id)}
            className={`p-2 cursor-pointer ${
              isPinned && "text-slate-50 italic font-semibold"
            }`}
          >
            {isPinned ? "Pinned" : "📌"}
          </button>
        ) : (
          <></>
        )}
      </div>

      <div className="text-xl text-slate-50  m-2 font-semibold wrap-break-word">
        {text}
      </div>
      <div className="flex justify-between text-slate-50  m-2">
        {!isNotesBin ? (
          <button
            onClick={() => onArchiveClick(id)}
            className={"cursor-pointer"}
          >
            {isNotesArchive ? "Archived" : "🎯 Archive"}
          </button>
        ) : (
          <></>
        )}
        <button
          onClick={() => onDeleteClick(id)}
          className="cursor-pointer hover:font-semibold"
        >
          {isNotesBin ? "🗑️ Delete" : "🗑️ Bin"}
        </button>
      </div>
    </div>
  );
};

export default Card;
