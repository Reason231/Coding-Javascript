// insert operation in array

// default insert is always at last and read is always from first
// imagine the top statement like a que(line) in which the stanger person are added from last of line and the reading or work is done from front


// push = adds a new element at the end of array
let a = [1, 2, 3]
a.push(4, 5, 6)
console.log(a)

let b = [7, 8, 9]                                      
b.push(10, 11, 12)
b.push(13, 14, 15)
console.log(b)



//unshift = always place at top in order words at index-0
let c = [90, 92]
c.unshift(0)
console.log(c)

let d = [58, 62]
d.unshift(63)
d.unshift(64)
console.log(d)




// repalcing the data in the existing index value
let e = ["b", "c", "d"]
e[2] = 4 // the index value we have are 0,1,2 so we can replace the value of index2
console.log(e) 


// creating a new data in non-index
let f = ["z", "y", "x"]
f[9] = "a"
console.log(f)
// output lea chai x ra a ko bich ma 6 oota empty items haru cha vana khojeko cha kina vane hami lea tyo index thau haru ma kunai data haleko chaina directly 9 index ma halyou



// splice is used to add things where you want
let g = [14, 15, 16, 17]
g.splice(2,0, 18)  // 2 represents index value where to add, 0 represents how many items to remmove after 2 , 18 represent the item you want to add
console.log(g)

let h = [44,45,46,47,48,49,50]
h.splice(5,2,51,52)
console.log(h)

let i= [1,2,3,4,5]
i.splice(2,2,6,7)
console.log(i)

let j = [77, 78, 79, 80, 81, 82, 83, 84]
j.splice(5,2,4,5)
console.log(j)


// shift which is used to delete first element of array
let k= ["p","o","r"]
k.shift()
console.log(k)


// pop removes the last element of array
let l = [8,7,8]
l.pop()
console.log(l)

// toString() =>converts an array bracket to string
let m=[97,98,99,100]
console.log(m)  // [97,98,99,100]
console.log(m.toString()) // 97,98,99,100

// join() =>joins all the array elements using a seperators
let n=["wow1","wow2","wow3"]
console.log(n.join(" & "))

// concat() => used to merge two or more arrays
let o=["concact1","concact2","concact3",]
let p=["concact4","concact5","concact6",]
let r=o.concat(p).join(" + ")
console.log(r)