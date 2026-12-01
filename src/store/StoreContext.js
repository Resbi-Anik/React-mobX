import { createContext, useContext } from "react";
import counterStore from "./CounterStore";

export const StoreContext = createContext({ CounterStore: counterStore });

export const useStores = () => useContext(StoreContext);
