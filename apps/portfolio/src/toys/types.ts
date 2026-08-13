export type ToyHandle = {
  destroy(): void;
};

export type ToyMount<P> = (root: HTMLElement, props: P) => ToyHandle;
