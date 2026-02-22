import React, { useRef, useState } from "react";

const UncontrolledForm = () => {

  const inputRef = useRef(null);
  const [message, setMessage] = useState("");

  const handleClick = () => {
    const value = inputRef.current.value.trim();

    if (value) {
      setMessage(value);
    } else {
      setMessage("Nothing to display");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Uncontrolled Form</h2>

      <input
        type="text"
        ref={inputRef}
        placeholder="Type something..."
      />

      <br /><br />

      <button onClick={handleClick}>
        Show Value
      </button>

      <p style={{ marginTop: "20px", fontWeight: "bold" }}>
        {message}
      </p>
    </div>
  );
};

export default UncontrolledForm;