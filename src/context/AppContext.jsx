import React, { createContext } from "react";
import { doctors } from "../assets/assets";

export const AppContext = createContext();
export default function AppContextProvider(props) {
  const currency = "$";
  const value = { doctors, currency };
  return (
    <AppContext.Provider value={value}>{props.children}</AppContext.Provider>
  );
}
