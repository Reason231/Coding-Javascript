// Calculate Division of a student using promise functions 
// Create 2 different functions, a. To get the percentage( Promise based) b. To get the division based on promise
// Make a program to print the division and percentage of the student 


// Method 1
// let percentage=(obtmarks,tmarks)=>{
//     per=obtmarks/tmarks*100
//     return new Promise((resolve, reject) => {
//         if (tmarks>0){
//             resolve("Your percentage is ")
//         }
//     else{
//         reject("Inavlid total marks")
//     }
//     return per
// })
// }
// percentage(49,100)
// .then((res)=>{
//     if (per>=80){
//         console.log("First disinction")
//       }
//       else if(per >=60 && per<80){
//         console.log("First division")
//       }
//       else if (per >=45 && per<60){
//         console.log("Second divsion")
//       }
//       else if (per >=35 && per<45){
//         console.log("Third division")
//       }
//       else {
//           console.log("Failed division")
//       }
// })
// .catch((rej)=>{
//     console.log(rej)
// })

//Method 2
function percentage(obtmarks,tmarks){
    per=obtmarks/tmarks*100;
    try{
        if(tmarks<=0){
            console.log("Invalid error marks")
        }
        else{
          console.log(per)
        }
    }
    catch(error){
       throw error
    }
     return per
}

async function divison(){
    let  per= await percentage(49,-5)
    if (per>=80){
                console.log("First disinction")
              }
              else if(per >=60 && per<80){
                console.log("First division")
              }
              else if (per >=45 && per<60){
                console.log("Second divsion")
              }
              else if (per >=35 && per<45){
                console.log("Third division")
              }
              else {
                  console.log("Failed division")
              }
}
percentage(90,100)
divison(90,100)
