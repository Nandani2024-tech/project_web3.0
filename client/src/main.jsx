import React from "react";
import ReactDOM from "react-dom";

import App from "./App";
import "./index.css";
import { TransactionProvider } from "./context/TransactionContext";

// Render the App component inside the HTML element with id="root"
ReactDOM.render(
  <TransactionProvider>
    <React.StrictMode>
      <App />
    </React.StrictMode>
    ,
  </TransactionProvider>,

  document.getElementById("root")
);
