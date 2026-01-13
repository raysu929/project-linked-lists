class Node {
  constructor(value, nextNode = null) {
    this.value = value;
    this.nextNode = nextNode;
  }
}

class LinkedList {
  constructor() {
    this.headN = null;
  }

  append(value) {
  const newNode = new Node(value);
if (this.headN === null){
  this.headN = newNode;
  return;
}
let current = this.headN;
while(current.nextNode !== null){
  current = current.nextNode;
}
current.nextNode = newNode;
  }

  prepend(value){
    const node = new Node(value);
    node.nextNode = this.headN;
this.headN = node;
  }

  size(){
    let count = 0;
    let current = this.headN;
    while(current !== null){
      count++;
      current = current.nextNode
    }
    return count;
  }

  head(){
    return this.headN;
  }

  tail(){
    if(this.headN === null) return null;

    let current = this.headN;
    while(current.nextNode !== null){
      current = current.nextNode;
    }
    return current;
  }

  at(index){
    if (index < 0) return null;
    let current = this.headN;
    let count = 0;

    while (current !== null){
      if (count === index) return current;
      current = current.nextNode;
      count++
    }
    return null;
  }

  pop(){
    if (this.headN === null) return undefined;
      const popped = this.headN.value;
      this.headN = this.headN.nextNode;
      return popped;
  }

  contains(value){
    let current = this.headN;
    while(current !== null){
      if (current.value === value){
        return true;
      }
      current = current.nextNode;
    }
return false
  }

  findIndex(value){
    let current = this.headN;
    let index = 0;

    while(current !== null){
    if (current.value === value){
      return index;
    }
    current = current.nextNode;
    index++;
  }
  return -1;
}

toString(){
  let nodeString = "";
  let current = this.headN;
  while (current !== null){
    nodeString += `(${current.value}) -> `;
    current = current.nextNode;
  }
  nodeString += "null";
  return nodeString;
}
}

export default LinkedList;