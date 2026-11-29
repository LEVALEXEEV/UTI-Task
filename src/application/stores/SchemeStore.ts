import { makeAutoObservable, observable } from "mobx";
import type { MineScheme } from "../../domain/model";
import {
  buildSchemeIndex,
  type SchemeIndex,
} from "../../domain/buildSchemeIndex";

export class SchemeStore {
  scheme: MineScheme | null = null;
  index: SchemeIndex | null = null;

  constructor() {
    makeAutoObservable(
      this,
      {
        scheme: observable.ref,
        index: observable.ref
      },
      { autoBind: true },
    );
  }

  get isLoaded(): boolean {
    return this.scheme !== null;
  }

  setScheme(scheme: MineScheme): void {
    const index = buildSchemeIndex(scheme);

    this.scheme = scheme;
    this.index = index;
  }

  clear(): void {
    this.scheme = null;
    this.index = null;
  }
}