export type ToyHandle = {
  destroy(): void;
  pause?(): void;
  resume?(): void;
};

export type ToyMount<P> = (root: HTMLElement, props: P) => ToyHandle;
