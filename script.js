// // let request = [1, 1, 1, 2, 2, 3];
// // let limit = 2;
// // let windows = 2;

// // // yaha hum recent timestamps store karenge
// // let store = [];

// // let result = [];

// // for (let t of request) {

// //     // STEP 1: sliding window -> purane request hatao
// //     store = store.filter(time => time > t - windows);

// //     // STEP 2: limit check
// //     if (store.length < limit) {
// //         result.push(true);   // allow
// //         store.push(t);      // current time save karo
// //     } else {
// //         result.push(false); // block
// //     }
// // }

// // console.log(result);


// let requests = [1, 1, 1, 2, 2, 3]
// let limit = 2
// let timewindow = 2;
// let count = 1;
// let result = []

// for (let i = 0; i < requests.length; i++) {
//     let currentTime = requests[i];
//     let preTime = requests[i - 1];

//     if (currentTime === preTime) {
//         count++
//     }
//     else {
//         count = 1
//     }

//     if (count <= limit) {
//         result.push(true)
//     } else {
//         result.push(false)
//     }

// }

// console.log(result)


let input = document.querySelectorAll("input");
let submitBtn = document.querySelector(".submitBtn");
let otpDiv = document.querySelector(".otpDiv");
let cross = document.querySelector(".cross");
let active = document.querySelector(".active")
let otp = "";
let see = document.querySelector(".see");
let veiwOtp = document.querySelector(".veiwOtp");
let otpinput = document.querySelector("#otpinput");
let optBtn = document.querySelector(".optBtn");
let thankspopup = document.querySelector(".thankspopup")



function otpGenerator() {
    otp = "";
    for (let i = 0; i < 5; i++) {
        otp += Math.floor(Math.random() * 10)
    }

}



submitBtn.addEventListener("click", () => {
    otpDiv.style.display = "flex";
    otpGenerator()
})




see.addEventListener("click", () => {
    veiwOtp.classList.toggle("active");
    veiwOtp.innerText = `${otp}`;
})

optBtn.addEventListener("click", () => {
    if (Number(otpinput.value) === Number(otp)) {
        thankspopup.style.transform = "scale(1.1)"
    }


})


cross.addEventListener("click", () => {
    otpDiv.style.display = "none"
})







