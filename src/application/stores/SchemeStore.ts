import { makeAutoObservable, observable } from "mobx";
import type { MineScheme } from "../../domain/model";

export class SchemeStore {
  scheme: MineScheme | null = null;

  constructor() {
    makeAutoObservable(
      this,
      { scheme: observable.ref },
      { autoBind: true },
    );
  }

  get isLoaded(): boolean {
    return this.scheme !== null;
  }

  setScheme(scheme: MineScheme): void {
    this.scheme = scheme;
  }

  clear(): void {
    this.scheme = null;
  }
}