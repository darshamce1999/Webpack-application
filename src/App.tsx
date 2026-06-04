import React, { lazy } from "react";
import "./App.css"
import logo from './logo.svg';
import { NativeProgressBar } from "./components/NativeProgressBar";
import MUIButtonComp from "./components/MUIButtonComp";
const LazyComp = lazy(() => import("./components/LazyComp"))

function App() {
  const greet:string = "i am app comp"

  let data = (async function() {
    return "hello"
  })
  console.log(data())

  return (
    <div className="head">
      {greet}
      <img src={logo} alt="logo" width={"200px"}></img>
      <NativeProgressBar />
      <MUIButtonComp />
      <LazyComp />
    </div>
  );
}

export default App;
