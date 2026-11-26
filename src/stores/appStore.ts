import { makeAutoObservable } from "mobx";

class AppStore {
  backgroundColor = "#111318";

  constructor() {
    makeAutoObservable(this);
  }
}

export const appStore = new AppStore();
