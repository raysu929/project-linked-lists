class Node {
  constructor(value, nextNode = null) {
    this.value = value;
    this.nextNode = nextNode;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  append(value) {
  const newNode = new Node(value);
if (this.head === null){
  this.head = newNode;
  return;
}
let current = this.head;
while(current.nextNode !== null){
  current = current.nextNode;
}
current.nextNode = newNode;
  }

  prepend(value){
    const node = new Node(value);
    node.nextNode = this.head;
this.head = node;
  }

  size(){
    let count = 0;
    let current = this.head;
    while(current !== null){
      count++;
      current = current.nextNode
    }
    return count;
  }
}
