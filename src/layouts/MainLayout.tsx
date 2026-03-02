import React from "react";
import TopNav from "../components/TopNav";
import CatNav from "../components/CatNav";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div className="pt-[54px]">
      <TopNav />
      <CatNav />
      <Outlet />
    </div>
  );
};

export default MainLayout;
