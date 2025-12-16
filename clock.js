const day =document.querySelector("#day")
const month =document.querySelector("#month")
const year =document.querySelector("#year")
const hour=document.querySelector("#hour")
const minutes=document.querySelector("#minutes")
const second=document.querySelector("#second")
const AmPm=document.querySelector("#AmPm")


const timer= () => {
    let dateTime =new Date()
    day.textContent=dateTime.getDate()
   month.textContent=dateTime.getMonth()+1
   year.textContent=dateTime.getFullYear()
} 

// if(dateTime )







 
let Bil = ["january", "february", "march", "april", "may " , "june" , "july" , "August", "september" , "october", "november","december"]

const clock= () => {
    let dateTime =new Date()
    day.textContent=dateTime.getDate()
   month.textContent=Bil[dateTime.getMonth() ]
   year.textContent=dateTime.getFullYear()
   hour.textContent=dateTime.getHours()
   minutes.textContent=dateTime.getMinutes()
   second.textContent=dateTime.getSeconds()
 

minutes.textContent=dateTime.getMinutes() + ":"
 
  hour.textContent=dateTime.getHours(0) +   "  : "
  minutes.textContent=dateTime.getMinutes()  +  " : " 

} 
setInterval(clock)








 