// import "./App.css";
// import { Routes, Route } from "react-router-dom";
// import Home from "./Components/Home";
// import NotFound from "./Components/NotFound";
// import TeamMatches from "./Components/TeamMatches";
//import TeamCrad from "./Components/TeamCrad";
import Modal from "react-modal";
import React, { useState } from "react";

const App = () => {
  const [modalIsOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setIsOpen(true)}>open model</button>
      <Modal isOpen={modalIsOpen}>
        <h1>model body</h1>
        <button onClick={() => setIsOpen(false)}>Close model</button>
      </Modal>
    </div>
    // <Routes>
    //   <Route exact path="/" element={<Home />} />
    //   <Route exact path="/team-matches/:id" element={<TeamMatches />} />
    //   <Route element={<NotFound />} />
    // </Routes>
  );
};

export default App;
