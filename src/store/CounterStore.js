import { makeAutoObservable } from "mobx";

export class CounterStore {
  count = 0;

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  increment() {
    this.count += 1;
  }

  reduceValue() {
    this.count -= 1;
  }

  get counterValue() {
    return this.count;
  }
}

const store = new CounterStore();

export default store;
