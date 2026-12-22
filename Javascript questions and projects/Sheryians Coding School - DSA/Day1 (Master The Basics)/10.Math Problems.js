// Q. Calculate area and perimeter of rectangle
// Length will always start from 1
let length=Math.trunc(Math.random()*10+1)
let width=Math.trunc(Math.random()*10+1)
const areaOfRectangle=length*width
const perimeterOfRectangle=2*(length+width)
console.log("The area of Rectangle is "+areaOfRectangle)
console.log("The perimeter of Rectangle is "+perimeterOfRectangle)


// Q. Generate OTP
// It will generate the OTP from 1k to 10K
const OTP=Math.trunc(Math.random()*90000+1000)
console.log(OTP)

// Q. Area of triangle by heron's formula
let a=25
let b=35
let c=34
let s = (a+b+c) / 2

const areaOfTriangle=Math.sqrt(s*(s-a)*(s-b)*(s-c))
console.log("The area of Triangle is " + areaOfTriangle)


// Q. Circumference of circle
let radius=Math.trunc(Math.random()*10+1)

const Circumference=2*Math.PI*radius
console.log(Math.ceil(Circumference))