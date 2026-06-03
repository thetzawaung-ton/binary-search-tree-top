import { removeDuplicate, Tree } from "./bst.js";

test("test array duplicate remove function", function () {
  const testCases = [
    {
      input: [1, 2, 3, 1, 3, 4, 5, 3],
      output: [1, 2, 3, 4, 5],
    },
    {
      input: [2, 3, 5, 3, 2, 6, 5, 88, 3, 88, 99],
      output: [2, 3, 5, 6, 88, 99],
    },
  ];
  testCases.forEach((t) => {
    expect(removeDuplicate(t.input)).toEqual(t.output);
  });
});

const newTree = new Tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);

test("test includes function", function () {
  const testCases = [
    { input: 1, output: true },
    { input: 7, output: true },
    { input: 23, output: true },
    { input: 2, output: false },
    { input: 11, output: false },
    { input: 5000, output: false },
  ];
  testCases.forEach((t) => {
    expect(newTree.includes(t.input)).toBe(t.output);
  });
});

test("test insert function", function () {
  expect(newTree.insert(1)).toBe(undefined);
  newTree.insert(2);
  expect(newTree.includes(2)).toBe(true);
});
