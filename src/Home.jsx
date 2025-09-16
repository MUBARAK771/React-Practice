import React from "react";
import { Link } from "react-router-dom";
import Header from "./components/Header";
import Index from "./MapMethod/Index";
import Table from "./MapMethod/Table";
import ProjectHeader from "./components/ProjectHeader";
import Dashboard from "./dashboard/Dash";
import Dash from "./dashboard/Dash";
import FetchAPI from "./ReactAPI/FetchAPI";
import Usestate from "./UseState/Usestate";

const Home = () => {
  return (
    <div>
      < ProjectHeader />
      {/* <Header /> */}
      {/* <Table /> */}
      {/* <Index /> */}
      {/* <FetchAPI/> */}
      {/* <Dash /> */}
      <Usestate />
    </div>
  );
};

export default Home;
