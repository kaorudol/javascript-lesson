console.log('Hello World!');

let text = 'JavaScriptの練習';
console.log(text);

text = 'JavaScriptをマスターした';
console.log(text);

let single = '文字列型です';
console.log(single)

let template = 'テンプレートリテラル'; // ※ これは文字列
let templateText = `これが${template}です。
${template}は改行もできます。`; // これはテンプレートリテラル
console.log(templateText);

let name = 'ジョニー';
let greet = '私は' + name + '！';
console.log(greet);

let num = 10;
console.log(num);

let numTen = 10;
let strTen = '10'; // 追記
console.log(numTen, strTen);

let minus = -10;
let decimal = 1.1;
console.log(minus, decimal);

let num1 = 25;
let num2 = 2;
console.log(num1 + num2);

// 処理①
let longText =
    'おはよう';
console.log(longText);
console.log(longText);
console.log(longText);

// 処理②
console.log(
'おはよう'
);
console.log(
'こんにちは.'
);
console.log(
'こんばんは'
);

let stringNum = '25';
let numberNum = 2;
console.log(stringNum + numberNum);

let number = 5;
number += 3;
console.log(number);

let names = ['John', 'Bob', 'Michael', 'Emma'];
console.log('names[0] => ', names[0]);
console.log('names[1] => ', names[1]);
console.log('names[2] => ', names[2]);
console.log('names[3] => ', names[3]);
console.log('names.length => ', names.length);

let emptyNames = [];
emptyNames[0] = 'John';
emptyNames[1] = 'Bob';
emptyNames[2] = 'Michael';
emptyNames[3] = 'Emma';
console.log(emptyNames, emptyNames.length);

let John = {
name: 'John', // key（キー）: value（バリュー）
age: 26,
bloodType: 'A',
favorite: 'card',
};
console.log(John.bloodType);

function getArea() {
    let radius = 2;
    let circle = radius * radius * 3.14;
    console.log('円の面積は' + circle + 'です');
}
getArea(); 
getArea();
getArea();

function getArea(radius) {
    let circle = radius * radius * 3.14;
    console.log('円の面積は' + circle + 'です');
}
getArea(5);
getArea(6);
getArea(10);

function getArea(radius) {
  let circle = radius * radius * 3.14;
    return circle;
}
console.log('円の面積は' + getArea(5) + 'です');
console.log('この円の面積はなんと' + getArea(10) + 'でござんす');


function getArea(radius) {
    let circle = radius * radius * 3.14;
    return circle;
    console.log('ここはreturnよりも後ろの処理です。');
}
getArea(5);

function doFunc(callback) {
    console.log('doFuncが呼び出されました');
    callback();
}
// 以下を追記
doFunc(function() {
  console.log('コールバック関数が呼び出されました');
});

if (false) {
console.log('trueです！');
}
console.log('処理が終わりました');

let val = 26;
console.log(val >= 20);
console.log(val === '26');
console.log(val == '26');
console.log('hello' === 'world');

let tall = 185;
if (tall >= 180) {
console.log('高身長です');
}

let signal = 'blue';
if (signal === 'red') {
  console.log('赤信号です。止まりましょう');
} else if (signal === 'blue') {
  console.log('青信号です。進みましょう');
} else if (signal === 'yellow') {
  console.log('黄色信号です。空気を読みましょう');
}

let userA = '到着';
let userB = '不在';
if (userA === '到着' && userB === '到着') {
  console.log('全員揃ったので出発します。');
} else {
  console.log('揃っていないため、出発できません。');
}
console.log(userA === '到着' && userB === '到着');

let errMsg = '';
if (errMsg === '') {
    console.log('ない！');
} else {
    console.log('ある！');
}
errMsg === '' ? console.log('ない！') : console.log('ある！');

if (1) {
    console.log('hoge');
}

if (100) {
    console.log('piyo');
}

for (let i = 0; i < 10; i++) {
  console.log(i + '回目のコンソール');
}


let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let sum = 0;
for (let i = 0; i < numbers.length; i++) {
  sum += numbers[i];
}
console.log(sum);

let isRaining = false;
if(isRaining){
    console.log('傘を持っていきます');
} else {
    console.log('晴れです');
}


let nickname = 'あたらし'
let age = '26'
let Q1 = '私のニックネームは' + nickname + 'です。年齢は' + age + '歳です。';
console.log(Q1)

let languages = ['JavaScript', 'PHP', 'Ruby', 'Python', 'Go'];
let languagesText = `私の好きな言語は${languages[0]}です。次は${languages[3]}を勉強してみたいです。`; 
    console.log(languagesText)

let user = {
    name: 'John',
    age: 26,
    bloodType: 'A',
    favorite: 'card',
};
console.log(user.age)

let playerList = [
    { name: 'John', age: 26, favorites: ['Card Game', 'Basket Ball', 'Programming'],},
    { name: 'Bob', age: 33, favorites: ['Tinder', 'The Legend of Zelda'],},
    { name: 'Michael', age: 22, favorites: ['Football', 'Smash Bros.'],},
];
console.log(playerList[1].favorites[1])
console.log((playerList[0].age + playerList[1].age + playerList[2].age)/3)

function sayHello(){
let Hello = 'Hello';
console.log(Hello)
}
sayHello()
let sayWorld = function () {
console.log('world');
}
sayWorld()  

user.birthday = '2000-09-27'
user.sayHello = function() {
    console.log('Hello!');}
user.sayHello()


let calc = {};

calc.add = function( x, y ){
    let add = x + y;
    console.log(add);}
calc.add(3, 4)

calc.subtract = function( x, y ){
    let subtract = x - y;
    console.log(subtract);}
calc.subtract(20, 10)

calc.multiply = function( x, y ){
    let multiply = x * y;
    console.log(multiply);}
calc.multiply(7, 7)

calc. divide = function( x, y ){
    let  divide = x / y;
    console.log(divide);}
calc. divide(25, 5)

function remainder(x, y) {
    return x % y;}
let result = remainder(5, 3);
console.log(`5 を 3 で割った余りは ${result} です。`);


//関数の中で定義した変数は、関数の中からしか参照できない。
//今回はfoo()という関数を定義した後にxの変数を定義しているので、関数の外でconsoleの結果を出すことができない。

let random = Math.floor( Math.random() * 11 );
console.log( random );


setTimeout(function(){
    console.log('Hello World');
},3000)

function printName(firstName, formatter) {
    console.log(formatter(firstName));
}
const addIntro = (name) => '私の名前は' + name + 'です。';
printName('あたらし', addIntro)


num = 0
if (num > 0){
    console.log('num is greater than 0')
} else if  (num < 0){
    console.log('num is less than 0')
} else if  (num === 0){
    console.log('num is 0');
}

let sumtotalnumbers = []
for (let i = 0; i<100; i++){
    sumtotalnumbers.push(i);
}
console.log(sumtotalnumbers)

let mixed = [4, '2', 5, '8', '9', 0, 1];
for (let i = 0; i < mixed.length; i++){
    let mixednumber = mixed[i] ;
if (typeof mixednumber === 'number' && mixednumber % 2 === 0 ){
    console.log('even')
} else if (typeof mixednumber === 'number' && mixednumber % 2 === 1){
    console.log('odd')
} else {
    console.log('not number')
}}






























