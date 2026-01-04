
//  Inventory array
let inventory = [];

//  Find product index
function findProductIndex(productName) {
  const name = productName.toLowerCase();

  for (let i = 0; i < inventory.length; i++) {
    if (inventory[i].name === name) {
      return i;
    }
  }

  return -1;
}

//  Add product
function addProduct(product) {
  const name = product.name.toLowerCase();
  const quantity = product.quantity;

  const index = findProductIndex(name);

  if (index !== -1) {
    inventory[index].quantity += quantity;
    console.log(name + " quantity updated");
  } else {
    inventory.push({ name, quantity });
    console.log(name + " added to inventory");
  }
}

//  Remove product
function removeProduct(productName, quantity) {
  const name = productName.toLowerCase();
  const index = findProductIndex(name);

  if (index === -1) {
    console.log(name + " not found");
    return;
  }

  const product = inventory[index];

  if (product.quantity < quantity) {
    console.log(
      "Not enough " + name + " available, remaining pieces: " + product.quantity
    );
    return;
  }

  product.quantity -= quantity;

  if (product.quantity === 0) {
    inventory.splice(index, 1);
  }

  console.log(
    "Remaining " + name + " pieces: " + product.quantity
  );
}

console.log("Initial inventory:", inventory);

addProduct({ name: "Apple", quantity: 10 });
addProduct({ name: "Banana", quantity: 5 });
addProduct({ name: "Orange", quantity: 8 });

console.log("After adding products:", inventory);

addProduct({ name: "Apple", quantity: 5 });

console.log("After updating apple:", inventory);

removeProduct("Apple", 4);

console.log("After removing 4 apples:", inventory);

removeProduct("Banana", 5);

console.log("After removing all bananas:", inventory);

removeProduct("Orange", 20);

console.log("After invalid orange removal:", inventory);

removeProduct("Mango", 3);

console.log("Final inventory state:", inventory);




