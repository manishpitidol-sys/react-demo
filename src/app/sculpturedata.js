import { useState, useEffect } from "react";

function Item({ name, isPacked }) {
  return (
    <li>
      {name} {isPacked && <b>available</b>}
    </li>
  );
}

export default function SculptureData() {
  const sculpture = {
    theme: {
      backgroundColor: "black",
      color: "pink",
    },
    name: "Homenaje a la Neurocirugía",
    artist: "Marta Colvin Andrade",
    description:
      "Although Colvin is predominantly known for abstract themes that allude to pre-Hispanic symbols, this gigantic sculpture, an homage to neurosurgery, is one of her most recognizable public art pieces.",
    url: "https://i.imgur.com/Mx7dA2Y.jpg",
    alt: "A bronze statue of two crossed hands delicately holding a human brain in their fingertips.",
  };

  const [color, setColor] = useState("red");

  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     setColor("blue");
  //   }, 5000); // change after 2 seconds

  //   return () => clearTimeout(timer);
  // }, []);

  return (
    <div style={sculpture.theme}>
      <button type="button">Next</button>
      <h2>
        <i>{sculpture.name}</i> by {sculpture.artist}
      </h2>
      <h3>(1 of 2)</h3>
      <button type="button">Show Details</button>
      <p>{sculpture.description}</p>
      <img src={sculpture.url} alt={sculpture.alt} />

      <h1 id="test1">My favorite color is {color}!</h1>

      <button type="button" onClick={() => setColor("green")}>
        Blue
      </button>

      <ul>
        <Item isPacked={true} name="Apple" />
        <Item isPacked={true} name="banana" />
        <Item isPacked={false} name="orange" />
      </ul>
    </div>
  );
}
