class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

export const removeDuplicate = (array) => {
  return [...new Set(array)];
};

export class Tree {
  constructor(array) {
    this.finalArray = removeDuplicate(array).sort((a, b) => a - b);
    this.root = this.#buildTree(this.finalArray, 0, this.finalArray.length - 1);
  }

  #buildTree(arr, start, end) {
    if (start > end) return null;
    let mid = start + Math.floor((end - start) / 2);
    let root = new Node(arr[mid]);

    root.left = this.#buildTree(arr, start, mid - 1);
    root.right = this.#buildTree(arr, mid + 1, end);

    return root;
  }
  includes(value) {
    let currentNode = this.root;
    while (currentNode !== null) {
      if (currentNode.data === value) {
        return true;
      } else if (currentNode.data > value) {
        currentNode = currentNode.left;
      } else {
        currentNode = currentNode.right;
      }
    }
    return false;
  }
  insert(value) {
    if (this.includes(value)) return;
    let currentNode = this.root;
    while (
      (value < currentNode.data && currentNode.left !== null) ||
      (value > currentNode.data && currentNode.right !== null)
    ) {
      if (currentNode.data > value) {
        currentNode = currentNode.left;
      } else {
        currentNode = currentNode.right;
      }
    }
    if (currentNode.data > value) {
      currentNode.left = new Node(value);
    } else {
      currentNode.right = new Node(value);
    }
  }
  #getSuccessor(curr) {
    curr = curr.right;
    while (curr !== null && curr.left !== null) curr = curr.left;
    return curr;
  }
  deleteItem(value) {
    if (!this.includes(value)) return;
    this.root = this.#deleteNode(value);
  }
  #deleteNode(value, root = this.root) {
    if (root === null) return root;

    if (root.data > value) root.left = this.#deleteNode(value, root.left);
    else if (root.data < value)
      root.right = this.#deleteNode(value, root.right);
    else {
      if (root.left === null) return root.right;
      if (root.right === null) return root.left;

      const succ = this.#getSuccessor(root);
      root.data = succ.data;
      root.right = this.#deleteNode(succ.data, root.right);
    }
    return root;
  }
  #callbackError(input) {
    if (typeof input !== "function") {
      throw new Error("The argument must be callback");
    }
  }
  levelOrderForEach(callback) {
    this.#callbackError(callback);
    if (this.root === null) return;
    let queue = [];
    queue.push(this.root);

    while (queue.length) {
      let currentNode = queue.shift();
      callback(currentNode.data);
      if (currentNode.left !== null) {
        queue.push(currentNode.left);
      }
      if (currentNode.right !== null) {
        queue.push(currentNode.right);
      }
    }
  }
  inOrderForEach(callback, root = this.root) {
    this.#callbackError(callback);
    if (root === null) return;
    this.inOrderForEach(callback, root.left);
    callback(root.data);
    this.inOrderForEach(callback, root.right);
  }
  preOrderForEach(callback, root = this.root) {
    this.#callbackError(callback);
    if (root === null) return;
    callback(root.data);
    this.preOrderForEach(callback, root.left);
    this.preOrderForEach(callback, root.right);
  }
  postOrderForEach(callback, root = this.root) {
    this.#callbackError(callback);
    if (root === null) return;
    this.postOrderForEach(callback, root.left);
    this.postOrderForEach(callback, root.right);
    callback(root.data);
  }
  height(value) {
    if (!this.includes(value)) return;
    let currentNode = this.root;
    while (currentNode) {
      if (currentNode.data > value) {
        currentNode = currentNode.left;
      } else if (currentNode.data < value) {
        currentNode = currentNode.right;
      } else {
        break;
      }
    }
    let result = this.#getHeight(currentNode);
    return result;
  }
  #getHeight(node) {
    if (node === null) return -1;
    let left = this.#getHeight(node.left);
    let right = this.#getHeight(node.right);
    return Math.max(left, right) + 1;
  }
  depth(value) {
    let depth = 0;
    let currentNode = this.root;
    while (true) {
      if (currentNode === null) {
        depth = undefined;
        break;
      } else if (currentNode.data === value) {
        break;
      } else if (currentNode.data > value) {
        currentNode = currentNode.left;
        depth++;
      } else if (currentNode.data < value) {
        currentNode = currentNode.right;
        depth++;
      }
    }
    return depth;
  }
  isBalanced(root = this.root) {
    if (root === null) return true;
    const leftHeight = this.#getHeight(root.left);
    const rightHeight = this.#getHeight(root.right);
    const diff = leftHeight - rightHeight;
    if (diff < -1 || diff > 1) return false;
    return this.isBalanced(root.left) && this.isBalanced(root.right);
  }
  rebalance() {
    const newArray = [];
    this.inOrderForEach((value) => newArray.push(value));
    this.root = this.#buildTree(newArray, 0, newArray.length - 1);
    //return newArray; this is for testing rebanlance new array
  }
}

const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
  prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
};

function driverFunction() {
  const array = [];
  for (let i = 0; i < 10; i++) {
    const randomNum = Math.floor(Math.random() * 100);
    array.push(randomNum);
  }
  const newTree = new Tree(array);
  console.log(array.sort());
  prettyPrint(newTree.root);
  console.log(newTree.isBalanced());
  let levelOrderArray = [];
  newTree.levelOrderForEach((value) => levelOrderArray.push(value));
  console.log("Level Order: ", levelOrderArray);
  let preOrderArray = [];
  newTree.preOrderForEach((value) => preOrderArray.push(value));
  console.log("Pre Order: ", preOrderArray);
  let inOrderArray = [];
  newTree.inOrderForEach((value) => inOrderArray.push(value));
  console.log("In order: ", inOrderArray);
  let postOrderArray = [];
  newTree.postOrderForEach((value) => postOrderArray.push(value));
  console.log("Post Order: ", postOrderArray);
  newTree.insert(120);
  newTree.insert(122);
  newTree.insert(133);
  console.log(newTree.isBalanced());
  newTree.rebalance();
  prettyPrint(newTree.root);
  console.log(newTree.isBalanced());
  let levelOrderArray2 = [];
  newTree.levelOrderForEach((value) => levelOrderArray2.push(value));
  console.log("Level Order: ", levelOrderArray2);
  let preOrderArray2 = [];
  newTree.preOrderForEach((value) => preOrderArray2.push(value));
  console.log("Pre Order: ", preOrderArray2);
  let inOrderArray2 = [];
  newTree.inOrderForEach((value) => inOrderArray2.push(value));
  console.log("In order: ", inOrderArray2);
  let postOrderArray2 = [];
  newTree.postOrderForEach((value) => postOrderArray2.push(value));
  console.log("Post Order: ", postOrderArray2);
}

driverFunction();
