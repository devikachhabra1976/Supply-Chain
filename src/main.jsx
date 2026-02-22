import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { DealersProvider } from './context/DealersContext';
import { OrdersProvider } from './context/OrdersContext';

const rootElement = document.getElementById("root");

createRoot(rootElement).render(
  <StrictMode>
    <DealersProvider>
      <OrdersProvider>
        <App />
      </OrdersProvider>
    </DealersProvider>
  </StrictMode>
);
