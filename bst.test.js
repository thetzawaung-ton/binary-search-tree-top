import { driverFunction, removeDuplicate, Tree } from "./bst.js";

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

test("test deleteItem function", function () {
  expect(newTree.deleteItem(5999)).toBe(undefined);
  newTree.deleteItem(6345);
  expect(newTree.includes(6345)).toBe(false);
});

test("test error throw", function () {
  expect(() => newTree.levelOrderForEach(33)).toThrow(
    new Error("The argument must be callback"),
  );
  expect(() => newTree.levelOrderForEach("one")).toThrow(
    new Error("The argument must be callback"),
  );

  expect(() => newTree.inOrderForEach(33)).toThrow(
    new Error("The argument must be callback"),
  );
  expect(() => newTree.inOrderForEach("one")).toThrow(
    new Error("The argument must be callback"),
  );

  expect(() => newTree.preOrderForEach(33)).toThrow(
    new Error("The argument must be callback"),
  );
  expect(() => newTree.preOrderForEach("one")).toThrow(
    new Error("The argument must be callback"),
  );

  expect(() => newTree.postOrderForEach(33)).toThrow(
    new Error("The argument must be callback"),
  );
  expect(() => newTree.postOrderForEach("one")).toThrow(
    new Error("The argument must be callback"),
  );
});

test("test traversal functions", function () {
  let result = [];
  function push(value) {
    result.push(value);
  }
  newTree.levelOrderForEach(push);
  expect(result).toEqual([8, 4, 67, 1, 5, 9, 324, 3, 7, 23, 2]);
  result = [];
  newTree.preOrderForEach(push);
  expect(result).toEqual([8, 4, 1, 3, 2, 5, 7, 67, 9, 23, 324]);
  result = [];
  newTree.inOrderForEach(push);
  expect(result).toEqual([1, 2, 3, 4, 5, 7, 8, 9, 23, 67, 324]);
  result = [];
  newTree.postOrderForEach(push);
  expect(result).toEqual([2, 3, 1, 7, 5, 4, 23, 9, 324, 67, 8]);
});

test("test height function", function () {
  const testCases = [
    { input: 333, output: undefined },
    { input: 8, output: 4 },
    { input: 3, output: 1 },
    { input: 1, output: 2 },
    { input: 2, output: 0 },
    { input: 4, output: 3 },
  ];
  testCases.forEach((t) => {
    expect(newTree.height(t.input)).toBe(t.output);
  });
});

test("test depth function", function () {
  const testCases = [
    { input: 333, output: undefined },
    { input: 8, output: 0 },
    { input: 3, output: 3 },
    { input: 1, output: 2 },
    { input: 2, output: 4 },
    { input: 4, output: 1 },
  ];
  testCases.forEach((t) => {
    expect(newTree.depth(t.input)).toBe(t.output);
  });
});

test("test isBalanced function", function () {
  expect(newTree.isBalanced()).toBe(false);
});

test.skip("test rebalance function", function () {
  expect(newTree.rebalance()).toEqual([1, 2, 3, 4, 5, 7, 8, 9, 23, 67, 324]);
  expect(newTree.isBalanced()).toBe(true);
});
