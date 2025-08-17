// Create a promise that resolves after 2 seconds
const myPromise = new Promise((resolve) => {
  setTimeout(() => {
    resolve("Hello, World!");
  }, 2000);
});

// Log the resolved value
myPromise.then((message) => {
  console.log(message); // Hello, World! (after 2 seconds)
});


// Create a promise that resolves with number 5
const numberPromise = new Promise((resolve) => {
  resolve(5);
});

numberPromise
  .then((num) => {
    return num * 2; // Multiply by 2
  })
  .then((num) => {
    return num - 3; // Subtract 3
  })
  .then((finalResult) => {
    console.log(finalResult); // 7
  });

  // Create a promise that rejects with an error message
const errorPromise = new Promise((_, reject) => {
  reject("Something went wrong!");
});

// Handle error with .catch()
errorPromise.catch((error) => {
  console.log("Error:", error); 
  // Output: Error: Something went wrong!
});
//==============================================
//fetch API + Promises
fetch("https://dummyjson.com/products/1")
  .then((response) => response.json()) // convert response to JSON
  .then((data) => {
    console.log("Product name:", data.title);
  })
  .catch((error) => {
    console.error("Error fetching product:", error);
  });

  
//async/await
  async function getProduct() {
  try {
    const response = await fetch("https://dummyjson.com/products/1");
    const data = await response.json();
    console.log("Product name:", data.title);
  } catch (error) {
    console.error("Error fetching product:", error);
  }
}
getProduct();

//============================================================
// Parallel Promises with Promise.all()
const product1 = fetch("https://dummyjson.com/products/1").then(res => res.json());
const product2 = fetch("https://dummyjson.com/products/2").then(res => res.json());

Promise.all([product1, product2])
  .then((products) => {
    console.log("Product 1:", products[0].title);
    console.log("Product 2:", products[1].title);
  })
  .catch((error) => {
    console.error("Error fetching products:", error);
  });