import React, { useState } from "react";

function NameForm() {

  const [name, setName] = useState("");

  const handleChange = (event) => {
    setName(event.target.value);
  };

  const handleClick = () => {
    alert(name);
  };

  return (
    <div>
      <input 
        type="text"
        value={name}
        onChange={handleChange}
        placeholder="Enter your name"
      />
      <button onClick={handleClick}>
        Show Name
      </button>
    </div>
  );
}

export default NameForm;