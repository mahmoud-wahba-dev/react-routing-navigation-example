import React, { useState } from "react";

const FormComp = () => {
  const [name, setName] = useState("");
  const [gender, setGender] = useState(null);
  const [check, setCheck] = useState(false);

  const [langs, setLangs] = useState([]);

  //   const handleChange = (e) => {
  //     setName((prev) => {
  //       //   console.log("prev", prev);
  //       //   console.log("current", <e className="target value">   </e>);

  //       return e.target.value;
  //     });
  //   };

  //   const handleGender = (e) => {
  //     console.log(e.target.value);
  //     setGender(e.target.value);
  //   };
  //   const handleCheck = () => {
  //     setCheck(!check);
  //     console.log(check);
  //   };

  const handleCheck = (e) => {
    console.log(e.target.value);
    // let value = e.target.value;
    // let checked = e.target.checked;
    const { value, checked } = e.target;
    if (checked) {
      console.log("checked");
      setCheck([...langs,value])
    } else {
      console.log("un checked");
      setLangs(langs.filter(item => item !== value))
    }
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("form submitted" + `  ${langs}`);
  };
  return (
    <div>
      FormComp
      <div>
        <form action="" onSubmit={handleSubmit}>
          {/* <input type="text" onChange={handleChange} placeholder="name" /> */}
          {/* <label htmlFor="">male</label>
          <input
            type="radio"
            name="gender"
            value={"male"}
            onChange={handleGender}
            checked={gender === "male"}
          />

          <br />
          <label htmlFor="">female</label>
          <input
            type="radio"
            name="gender"
            value={"female"}
            onChange={handleGender}
            checked={gender === "female"}

          /> */}
          {/* 
          <label htmlFor="">agree to terms</label>
          <input
            type="checkbox"
            name="terms"
            checked={check}
            onChange={handleCheck}
          /> */}

          <br />
          <label htmlFor="">arabic</label>
          <input
            type="checkbox"
            name="langs"
            value={"arabic"}
            onChange={handleCheck}
          />

          <label htmlFor="">english</label>
          <input
            type="checkbox"
            name="langs"
            value={"english"}
            onChange={handleCheck}
          />

          <label htmlFor="">frensh</label>
          <input
            type="checkbox"
            name="langs"
            value={"frensh"}
            onChange={handleCheck}
          />

          <br />
          <button>submit form</button>
        </form>
      </div>
    </div>
  );
};

export default FormComp;
