 // task 1

let arr = ["e0", "e1", "e2", "e3"]

let logItems = function(array) {
    for(let i = 1; i <= array.length; i++) {
        console.log("елемент за позицією " + i + " - " + array[i-1])
    }
}

logItems(arr)

// task 2

let str = prompt("Введіть речення (лише слова або пробіл) - task 2")
let arr2 = str.split(" ")
let total = 0

let calculateEngravingPrice = function(message, pricePerWord) {
    total = message.length * pricePerWord + total
    console.log(total)
}

calculateEngravingPrice(arr2, 100)

// task 3

let str2 = prompt("Введіть речення (лише слова або пробіл) - task 3")
let arr3 = str2.split(" ")
let longestCount = ""

let findLongestWord = function(arr) {
    for(i = 0; i < arr.length; i++) {
        if(longestCount.length < arr[i].length) {
            longestCount = arr[i]
       }
    }
    console.log(longestCount)
}

findLongestWord(arr3) 

// task 4

const stringShort = "Hello World!"
const stringLong = "This message contains more than 40 symbols"
let shortend = ""

const formatString = function(string) {
    if(string.length <= 40) {
        console.log(string)
    } else {
        for(i = 0; i < 40; i++) {
            shortend = shortend + string[i]
        }
        console.log(shortend + "...")
    }
}

formatString(stringShort)
formatString(stringLong)

// task 5

const spam = "This message is spam"
const notspam = "This message is not"

const checkForSpam = function(message) {
  let normalizedMessage = message.toLowerCase()

  console.log(normalizedMessage.includes("spam") || normalizedMessage.includes("sale"))
}

checkForSpam(notspam)
checkForSpam(spam)

// task 6

const numbers = []
total = 0
let input

while (true) {
  input = prompt("Введіть число (task 6)")

  if (input === null) {
    for(i = 0; i < numbers.length; i++) {
        total = total + numbers[i]
    }
    break
  }

  numbers.push(Number(input))
}

console.log(total)

// task 7

const logins = ["login1", "login2", "login2", "login4", "login5"]
let newLogin = prompt("Введіть логін (task 7)")

const isLoginValid = function(login) {
    if(login.length >= 4 && login.length < 16) {
        return true
    } else {
        return false
    }
}

const isLoginUnique = function(allLogins, login) {
    if(allLogins.includes(login)) {
        return false
    } else {
        return true
    }
}

const addLogin = function(allLogins, login) {
    if(isLoginValid(login)) {
        if(isLoginUnique(allLogins, login)) {
            allLogins.push(login)
            return "Логін успішно доданий!"
        }
        else {
            return "Такий логін уже використовується!"
        }
    } else {
        return "Помилка! Логін повинен бути від 4 до 16 символів"
    }
}

console.log(addLogin(logins, newLogin))