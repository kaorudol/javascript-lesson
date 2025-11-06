
let nickname = 'あたらし'
let age = '26'
console.log('私のニックネームは' + nickname + 'です。年齢は' + age + 'です。');

let languages = ['Javascript', 'PHP', 'Ruby', 'Python', 'Go']
let languagesText = `私の好きな言語は${languages[0]}です。次は${languages[3]}を勉強してみたいです。`
console.log(languagesText)

let user = {name: 'John', age: 26, bloodType: 'A', favorite: 'card',};
console.log(user.age)

let playerList = [
    {name: 'John', age: 26, favorites: ['Card Game', 'Basket Ball', 'Programming'],},
    {name: 'Bob', age: 33, favorites: ['Tinder', 'The Legend of Zelda'],},
    {name: 'Michael', age: 22, favorites: ['Football', 'Smash Bros.'],},
];
console.log(playerList[1].favorites[1])

console.log((playerList[0].age + playerList[1].age + playerList[2].age)/3)

function sayHello (){
    let Hellow = 'Hello'
console.log(Hellow)}
sayHello()

let sayWorld = function(){
    console.log('World')
}
sayWorld()

user.birthday = '2000-09-27'
user.sayHello = function(){
    console.log('Hello!')
}
sayHello()

let calc = {};
function add (x, y){
    let result =x + y
    console.log(result)
}
calc.add = add
calc.add(3, 4)

function subtract (x, y){
    let result =x - y
    console.log(result)
}
calc.subtract = subtract
calc.subtract(20, 10)

function multiply (x, y){
    let result = x * y 
    console.log(result)
}
calc.multiply =  multiply 
calc.multiply (7, 7) 

function divide (x, y){
    let result = x / y 
    console.log(result)
}
calc.divide =  divide
calc.divide (35, 7) 

function remainder(x, y){
    return x % y
}
let result =remainder(5, 3)
console.log(`5を3で割った余りは${result}です。`)

//xという変数はfooという関数内でのみスコープが有効なので、console.log(x)は参照するところがないです。
// そのため定義されていないというエラーが出ます。

let random = Math.floor(Math.random() *  9)
//console.log(random);


//let random = Math.floor(Math.random() * 6) + 1
console.log(random)

setTimeout(function(){
    console.log('Hello World!')
}, 3000)

function printName(firstName, formatter) {
    console.log(formatter(firstName));
}
const addIntro = (name) => '私の名前は' + name + 'です。';
printName('あたらし', addIntro)

let num = 0
if (num > 0){
    console.log('num is greater than 0')
} else if (num < 0){
    console.log('num is less than 0')
} else if (num === 0){
    console.log('num is 0')
}

let numbers = []
for (let i=0; i<100; i++){
    numbers.push(i)
}
console.log(numbers)

let mixed = [4, '2', 5, '8', '9', 0, 1];
for (let i=0; i<mixed.length; i++){
    let mixednumber = mixed[i]
    if (typeof mixednumber === 'number' && mixednumber % 2 === 0){
        console.log('even')
} else if (typeof mixednumber === 'number' && mixednumber % 2 === 1){
    console.log('odd')
} else {
    console.log('not number')
}}

