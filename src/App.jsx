import { observer } from "mobx-react-lite";
import { useStores } from "./store/StoreContext";

const App = observer(function App() {
  const { CounterStore } = useStores();

  return (
    <div>
      Button for inc:
      <button onClick={CounterStore.increment}>inc</button>
      {CounterStore.counterValue}
      Button for reduce:
      <button onClick={CounterStore.reduceValue}>reduce</button>
    </div>
  );
});

export default App;
