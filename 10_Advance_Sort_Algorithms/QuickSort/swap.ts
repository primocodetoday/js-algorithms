export const swap = (arr: number[], x: number, y: number): void => {
  [arr[x], arr[y]] = [arr[y], arr[x]];
};
