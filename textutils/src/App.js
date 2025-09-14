import logo from "./logo.svg";
import "./App.css";
import Navbar from "./Component/Navbar";
import Textform from "./Component/Textform";
import About from "./Component/About";
import React, { useState } from "react";
import Alert from "./Component/Alert";
import Counter from "./Component/Counter";
let name = "Bhavika";
function App() {
  // const [mode, setMode] = useState("dark");
  // const [alert, setAlert] = useState(null);

  // const showAlert = (message, type) => {
  //   setAlert({
  //     msg: message,
  //     type: type,
  //   });
  //   setTimeout(() => {
  //     setAlert(null);
  //   }, 1000);
  // };

  // const toggle = () => {
  //   if (mode === "dark") {
  //     setMode("light");
  //     document.body.style.backgroundColor = "white";
  //     showAlert("Light Mode enabled", "success");
  //   } else {
  //     setMode("dark");
  //     document.body.style.backgroundColor = "#0b3157";
  //     showAlert("Dark mode Enabled", "success");
  //   }
  // };
  return (
    <>
      {/* <Navbar
        title="TextUtils"
        mode={mode}
        Togglebar={toggle}
        Abouttext="Hyy"
      />
      <Alert alert={alert} />
      <div className="container my-3">
        <Textform heading="Enter your text" showAlert={showAlert} mode={mode} />
        {/*<About />*/}
      {/* </div> */}
      <Counter />
    </>
  );
}

export default App;
