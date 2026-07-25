# Part 2: Essay Questions

## 1.What is the difference between forEach and for...of? When would you use each?
there are two main diffrences between for each and for of

### for each
#### syntax
```js
let arr=[1,2,3,4,5]
arr.forEach((v,i) => {
    console.log(i,v);
});
 ```
 in this case the for each will give you both the index and the value<br>
#### output
``` js
0 1
1 2
2 3
3 4
4 5
```    
---
### for of
#### syntax
```js
let arr=[1,2,3,4,5]
for (const ele of arr) {
    console.log(ele);
    
}
```
in this case the for of will only give you the value
#### output
```js
1
2
3
4
5
```
---
## What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples.

1. hoisting<br>
hoisting is when the js compiler pulls all the data types from everywhere on the file to the top of the file at the start of the programme for example
```js
x=5
console.log(x)
var x
```
output
```js
5
```
in this case although the intialisation was before the dicliration  the output still came as 5 because the js put the var x at the top then started the code but keep in mind this only works with var as using let or const where result in a temporal dead zone

2. temporal dead zone
temporal dead zone happent when you use let or const instead of var for example
```js
x=5
console.log(x)
let x
```
output
```js
Uncaught ReferenceError: Cannot access 'x' before initialization
```

you will see in the output there is an error when we used let thats because of the temporal dead zone as it did hoist and let did go up but it didnt work note the same thing will happen if you use const

---
# What are the main differences between == and ===?
the main diffrences between == and ===
is when you use == you compare only the value not the data type for example
```js
let x=5
let y="5"
if(x==y){
    console.log(true)
}else{
    console.log(false)
    
}
```
output
```js
true
```
in this example although the two data types are diffrent as one is string and one is number it came out as true but if we change the == to === this will be false
```js
let x=5
let y="5"
if(x===y){
    console.log(true)
}else{
    console.log(false)
    
}
```
output
```js
false
```

---
# Explain how try-catch works and why it is important in async operations.
try and catch works by instead of the whole programme stopping when there is an error in the code it can continue and throw an error message for example
```js
try {
    console.log(7)
    const x=5
    x=4  
} catch (error) {
    console.log("an error occured");   
}
```
in this example although the error accured the server is still running<br>

and for try and catch to work inside a function the function must be async

---
# 5. What’s the difference between type conversion and coercion? Provide examples of each.
the diffrence between conversion and coercion is real simple as conversio is done by the developers hands like
```js
let x="5"
console.log(number(x))
```
this here turns the x into a number but thats by the developers hands but coercion works like this
```js
let x="5"
console.log(x+6)
```
in this case it will automatically turn 6 into a string resulting in the output being 56 that is all done by the js not the developer
---
