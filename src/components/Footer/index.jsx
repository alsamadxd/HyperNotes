import React from "react";

const Footer = () => {
  return (
    <footer className="absolute bottom-0 left-0 w-full bg-sky-600 text-slate-50 p-4 mt-10">
      <div className="flex justify-between items-center">
        <div className="text-sm">
          <p>© 2025 HyperNotes. All Rights Reserved.</p>
        </div>
        <div className="flex gap-4">
          <a href="#" className="text-sm hover:text-slate-900 transition-all">
            About
          </a>
          <a href="#" className="text-sm hover:text-sky-400 transition-all">
            Privacy
          </a>
          <a href="#" className="text-sm hover:text-sky-400 transition-all">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
