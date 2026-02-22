import React, { useState, useEffect } from "react";

const TitleUpdater = () => {

  const [count, setCount] = useState(0);

  // Runs once when component mounts
  useEffect(() => {
    const interval = setInterval(() => {
      setCount(prevCount => prevCount + 1);
    }, 1000);

    // Cleanup when component unmounts
    return () => clearInterval(interval);

  }, []);

  // Runs every time count changes
  useEffect(() => {
    document.title = `Counter: ${count}`;
  }, [count]);

  return (
    <div>
      <h2>Counter value: {count}</h2>
    </div>
  );
};

export default TitleUpdater;