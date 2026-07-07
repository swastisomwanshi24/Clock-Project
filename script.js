let hrs = document.querySelector("#hrs")
let min = document.querySelector("#min")
let sec = document.querySelector("#sec")
let month = document.querySelector("#month")
let day = document.querySelector("#day")
let year = document.querySelector("#year")
let date = document.querySelector("#date")


const month_name = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
];

const day_name = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]


setInterval(() => {
    let currentTime = new Date()
    hrs.innerText = (currentTime.getHours()<10?"0":"")+currentTime.getHours()
    min.innerText = (currentTime.getMinutes()<10?"0":"")+currentTime.getMinutes()
    sec.innerText = (currentTime.getSeconds()<10?"0":"")+currentTime.getSeconds()
    month.innerText = month_name[currentTime.getMonth()]
    day.innerText = day_name[currentTime.getDay()]
    date.innerText = (currentTime.getDate()<10?"0":"")+currentTime.getDate()
    year.innerText = currentTime.getFullYear()
}, 1000);

let time = new Date()
console.log(time.getDate())
console.log(time.getDay())
console.log(time.getFullYear())
console.log(time.getMonth())