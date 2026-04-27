import { Fragment } from "react";
import "./App.css";
import Counters from "./Counters";
import { PictureFrame } from "./PictureFrame";
import RefComp from "./RefComp";
import FormComp from "./FormComp";
import FormikYup from "./FormikYup";

function App() {
  return (
    <div style={{ marginTop: "4rem" }}>
      {/* <Counters /> */}
      {/* <PictureFrame>
        <h1>this h1 children</h1>
        <p>this is p children</p>
      </PictureFrame> */}
      {/* <RefComp /> */}
      {/* <FormComp /> */}
      <FormikYup/>
    </div>
  );
}

export default App;
