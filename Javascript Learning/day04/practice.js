//create a js program to store a product information in the form of array or objects. Illustrate the use different case of  javascipt array function in order to insert read and delete the elements in that array.Atleast use ten different objects in that array. The product should contain atleast name, price , categoray and brand information.

// It is used in form or card implementation

let product = [];

//index zero
product.push({
  name: "username1",
  price: "product_price1",
  category: "product_category1",
  brand_information: "brand_infromation1",
});

product.push({
  name: "username2",
  price: "product_price2",
  category: "product_category2",
  brand_information: "brand_infromation2",
});

product.push({
  name: "username3",
  price: "product_price3",
  category: "product_category3",
  brand_information: "brand_infromation3",
});

product.push({
  name: "username4",
  price: "product_price4",
  category: "product_category4",
  brand_information: "brand_infromation4",
});

product.push({
  name: "username5",
  price: "product_price5",
  category: "product_category5",
  brand_information: "brand_infromation5",
});

product.push({
  name: "username6",
  price: "product_price6",
  category: "product_category6",
  brand_information: "brand_infromation6",
});

product.push({
  name: "username7",
  price: "product_price7",
  category: "product_category7",
  brand_information: "brand_infromation7",
});

product.push({
  name: "username8",
  price: "product_price8",
  category: "product_category8",
  brand_information: "brand_infromation8",
});

product.push({
  name: "username9",
  price: "product_price9",
  category: "product_category9",
  brand_information: "brand_infromation9",
});

product.push({
  name: "username10",
  price: "product_price10",
  category: "product_category10",
  brand_information: "brand_infromation10",
});

product.unshift({
  name: "username0",
  price: "product_price0",
  category: "product_category0",
  brand_information: "brand_infromation0",
});

product.splice(1, 8, {
  name: "username12",
  price: "product_price12",
  category: "product_category12",
  brand_information: "brand_infromation12",
});

console.log(product);
