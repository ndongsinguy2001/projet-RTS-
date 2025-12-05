import React from "react";
import Greeting from "./components/Greeting";
import Counter from "./components/Counter";

function App() {
  return (
    <div style={{ padding: 20 }}>
      {/* Affichage du composant Greeting */}
      <Greeting name="Mr STRATEGE" />

      <hr />

      {/* Affichage du composant Counter */}
      <Counter />
    </div>
  );
}

export default App;
