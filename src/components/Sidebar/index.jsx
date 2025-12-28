import React from 'react'
import { NavLink } from 'react-router-dom';
const Sidebar = () => {

  const getStyles=({isActive})=>{
    const navStyles="p-2";
    return isActive
      ? `text-slate-50 text-3xl bg-sky-600 rounded-r-3xl ${navStyles}`
      : `hover:bg-slate-950 hover:text-slate-50  rounded-r-3xl ${navStyles}`;
  }
  return (
    <aside className="flex flex-col mx-5 py-10 mt-7 text-2xl gap-5 font-semibold border-r-4 w-50 rounded-r-3xl ">
      <NavLink className={getStyles} to="/">
        <span>🏠 Home</span>
      </NavLink>
      <NavLink className={getStyles} to="/archive">
        <span>🎯Archive</span>
      </NavLink>
      <NavLink className={getStyles} to="/important">
        <span>🫀Important</span>
      </NavLink>
      <NavLink className={getStyles} to="/bin">
        <span>🗑️Bin</span>
      </NavLink>
    </aside>
  );
}

export default Sidebar;