// class Animal {
//     speak() {
//         console.log("hewan sedang berbicara.");
//     }  
// }

// class Cat extends Animal {
//     speak() {
//         console.log(" mengeong.");
//     }
// }

// const kucing = new Cat();
// kucing.speak();

// part2 
// class BankAccount {
//     constructor() {
//         this._balance = 0;
//     }

//     deposit(amount) {
//         this._balance += amount;
//     }

//     showBalance() {
//         console.log(`Saldo saat ini: ${this._balance}`);
//     }
// }

// const account = new BankAccount();
// account.deposit(50000);
// account.showBalance(); 

// account._balance = 9999999; 
// account.showBalance();

// class SecureBankAccount {
//     #balance = 0;

//     deposit(amount) {
//         this.#balance += amount;
//     }

//     showBalance() {
//         console.log(`Saldo aman ${this.#balance}`);
//     }
// }

// const akun = new SecureBankAccount();
// akun.deposit(50000);
// // akun.#blance = 9999999;
// akun.showBalance();

// class Message {
//     send() {
//         console.log("Mengirim pesan");
//     }
// }

// class Email extends Message {
//     send() {
//         console.log("Mengirim email ke pengguna");
//     }
// }

// class SMS extends Message {
//     send() {
//         console.log("Mengirim SMS ke nomor penerima");
//     }
// }


// const pesan = new Message();
// const email = new Email();
// const sms = new SMS();

// pesan.send();
// email.send();   
// sms .send();

class User {
    #password;
    constructor(password) {
        this.#password = password;
    }

    checkPasswordInput(input) {
        if (input === this.#password) {
            console.log("Benar");
        } else {
            console.log("Salah");
        }
    }
}

const user = new User("rahasia");
user.checkPasswordInput("rahasia");