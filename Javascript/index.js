function updateTime() {
  // Los Angeles
  let losAngelesElement = document.querySelector("#los-angeles");
  if (losAngelesElement) {
    let losAngelesDateElement = losAngelesElement.querySelector(".date");
    let losAngelesTimeElement = losAngelesElement.querySelector(".time");
    let losAngelesTime = moment().tz("America/Los_Angeles");

    losAngelesDateElement.innerHTML = losAngelesTime.format("Do MMMM, YYYY");
    losAngelesTimeElement.innerHTML = losAngelesTime.
      format("h:mm:ss [<small>]A[</small>]"); 

  }





// Sydney

let sydneyElement = document.querySelector("#sydney");
if (sydneyElement) {
  let sydneyDateElement = sydneyElement.querySelector(".date");
let sydneyTimeElement = sydneyElement.querySelector(".time");

let sydneyTime = moment().tz("Australia/Sydney");

sydneyDateElement.innerHTML = sydneyTime.format("Do MMMM, YYYY");
sydneyTimeElement.innerHTML = sydneyTime.
format("h:mm:ss [<small>]A[</small>]");

}

//Auckland
let aucklandElement = document.querySelector("#auckland");
if (aucklandElement) {
  let aucklandDateElement = aucklandElement.querySelector(".date");
let aucklandTimeElement = aucklandElement.querySelector(".time");

let aucklandTime = moment().tz("Pacific/Auckland");

aucklandDateElement.innerHTML = aucklandTime.format("Do MMMM, YYYY");
aucklandTimeElement.innerHTML = aucklandTime.
format("h:mm:ss [<small>]A[</small>]");

}

}


function updateCity(event) {
  let cityTimeZone = event.target.value;
  if (cityTimeZone === "current") {
    cityTimeZone = moment.tz.guess();
  }
  let cityName = cityTimeZone.replace("_", "").split("/")[1];
  let cityTime = moment().tz(cityTimeZone);
  let citiesElement = document.querySelector("#cities");
  citiesElement.innerHTML =`
  <div class="city">
    <div>
      <h2>${cityName}</h2>
      <div class="date">${cityTime.format("Do MMMM, YYYY")}</div>
    </div>
    <div class="time">${cityTime.format("h:mm:ss [<small>]A[</small>]")}</div>
  </div>  

  `
  
}

updateTime()
setInterval(updateTime, 1000)

let citySelectElement = document.querySelector("#city");
citySelectElement.addEventListener("change", updateCity);
