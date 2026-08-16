export type ToyHandle = {
  destroy(): void;
  pause?(): void;
  resume?(): void;
  play?(): void;
};

export type ToyMount<P> = (root: HTMLElement, props: P) => ToyHandle;
