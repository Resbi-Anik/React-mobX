import { render, screen, fireEvent } from "@testing-library/react";
import { expect, test } from "vitest";
import App from "./App";
import { StoreContext } from "./store/StoreContext";
import { CounterStore } from "./store/CounterStore";

const renderWithStore = () => {
  const store = new CounterStore();
  render(
    <StoreContext.Provider value={{ CounterStore: store }}>
      <App />
    </StoreContext.Provider>
  );
  return store;
};

test("increments and reduces the counter", () => {
  const store = renderWithStore();

  fireEvent.click(screen.getByRole("button", { name: "inc" }));
  fireEvent.click(screen.getByRole("button", { name: "inc" }));
  expect(store.count).toBe(2);
  expect(screen.getByText(/2/)).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "reduce" }));
  expect(store.count).toBe(1);
  expect(screen.getByText(/1/)).toBeInTheDocument();
});
