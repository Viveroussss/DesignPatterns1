export interface IIterator<T> {
  hasNext(): boolean;
  next(): T | undefined;
  current(): T | undefined;
  reset(): void;
}
