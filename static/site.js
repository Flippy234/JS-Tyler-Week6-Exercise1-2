// function printMessage() {
//     console.log("Hello World")
//     console.log("From the function")
// }

// printMessage()

// function GetText() {
//     return document.querySelector('p').textContent
// }

// console.log(GetText())

// function paintWall(paintWall, myColor) {
//     paintWall.color = myColor
// }

// function printMessage(message, element) {
//     message = message || 'Hello World'
//     element = element || document.body

//     element.textContent = message
// }

// printMessage('Tyler', document.querySelector('p'))

//  function displayHello() {
//      document.querySelector('p').textContent = 'Hello!'
// }

//  const a = displayHello

//  setTimeout(a, 3000)



// function logValue(value) {
//     console.log(value)
// }

// function displayValue(value) {
//     document.querySelector('p').textContent = value
// }

// arrow to make code shorter

// const displaySum = (n1, n2, callback) =>{
//     const sum = n1 + n2
//     if (callback) callback(sum) 
//  }

// shorter version of above
//  const logValue = value => console.log(value)

//  displaySum(3, 4, (value) => {
//     document.querySelector('p').textContent = value
//  })

//  const addNumbers = (n1, n2) => n1 + n2

//  function displayMessage(message, element) {
//     element.textContent = message
// }

//exercise 1
// setTimeout(function() {
//     displayMessage('Hello world', document.querySelector('p'))
// }, 3000)

// const displayMessage = (message, element = document.body) => {
//     element.textContent = message 
// }

// displayMessage('Hello World')

// const button = document.querySelector('button')
// button.addEventListener('click', () => console.log('Clicked'))

// const input = document.querySelector('input')
// // input.addEventListener('keydown', () => console.log('Key Pressed'))
// input.addEventListener('keydown', event => {
//     console.log(event.key)
// })

// const p = document.querySelector('p')
// p.addEventListener('mouseover', () => console.log('Mouse Over'))

// Exercise 2

const button = document.querySelector('button');
const p = document.querySelector('p');


button.addEventListener('click', () => {
    p.textContent = p.textContent === 'Hello world' ? 'Button clicked!' : 'Hello world';
});

