function Bankaccount(customername, balance) {     // Use capital letter while making constructor function
  
  this.Customername = customername;               //  this refers to the new object being created and we can  acccescustomername outside of function
  this.Balance = balance;
  this.accountnumber = Date.now();
}


const rakeshaccount = new Bankaccount("Rakesh", "Npr: 800");
const lordaccount = new Bankaccount("Lord", "Npr: 2000");           // Here bankaccount will be updated if we haven't used constructor function
rakeshaccount.accountnumber = 5;


console.log(rakeshaccount);
console.log(lordaccount);

// From here  we can see that through a single function we can get different values without being updated of function values


// Example 2

