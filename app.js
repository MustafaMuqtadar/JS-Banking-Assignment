//  Simple Banking System

let balance = 1000;
 
let transactions = [];

let choice = prompt(
    "Bank Menu\n" +
    "1 = Deposit\n" +
    "2 = Withdraw\n" +
    "3 = Check Balance\n" +
    "4 = Transaction History\n" +
    "5 = Exit"
);


// Deposit

if (choice == 1) {

    let amount = Number(prompt("Enter Deposit Amount:"));

    balance = balance + amount;

    transactions.push("Deposited: $" + amount);

    console.log("Deposit Successful");
    console.log("Current Balance: $" + balance);
}


// Withdraw

else if (choice == 2) {

    let amount = Number(prompt("Enter Withdrawal Amount:"));

    if (amount <= balance) {

        balance = balance - amount;

        transactions.push("Withdrawn: $" + amount);

        console.log("Withdrawal Successful");
        console.log("Current Balance: $" + balance);

    } else {

        console.log("Insufficient Balance");
    }
}


// Check Balance

else if (choice == 3) {

    console.log("Current Balance: $" + balance);
}


// Transaction History

else if (choice == 4) {

    console.log("Transaction History:");

    if (transactions.length == 0) {

        console.log("No Transactions Found");

    } else {

        for (let i = 0; i < transactions.length; i++) {

            console.log(transactions[i]);

        }
    }
}


// Exit

else if (choice == 5) {

    console.log("Thank You For Using Our Bank");
}


// Invalid Choice

else {

    console.log("Invalid Choice");

}