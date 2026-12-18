"use strict";

let dayEvent =[
    "",
    "<br>Zumba - 7am<br>Yoga - 11am",
   "<br>Circuit - 7am<br>Spin - 11am",            
   "<br>Aqua Zumba - 8am",                        
   "<br>Body Pump - 8am<br>Pilates - 6pm",        
   "<br>Pilates - 9am<br>Yoga - 3pm",             
   "<br>Spin - 12pm",                             
   "<br>Circuit - 7am",                           
   "<br>Zumba - 7am<br>Yoga - 11am",              
   "<br>Circuit - 7am<br>Spin - 11am",            
   "<br>Aqua Zumba - 8am",                     
   "<br>Body Pump - 8am<br>Pilates - 6pm",     
   "<br>Pilates - 9am<br>Yoga - 3pm",          
   "<br>Spin - 12pm",                          
   "<br>Circuit - 7am",                        
   "<br>Zumba - 7am<br>Yoga - 11am",           
   "<br>Circuit - 7am<br>Spin - 11am",         
   "<br>Aqua Zumba - 8am",                     
   "<br>Body Pump - 8am<br>Pilates - 6pm",     
   "<br>Pilates - 9am<br>Yoga - 3pm",          
   "<br>Spin - 12pm",                          
   "<br>Circuit - 7am",                        
   "<br>Zumba - 7am<br>Yoga - 11am",           
   "<br>Circuit - 7am<br>Spin - 11am",         
   "<br>Aqua Zumba - 8am",                     
   "<br>Body Pump - 8am<br>Pilates - 6pm",     
   "<br>Pilates - 9am<br>Yoga - 3pm",          
   "<br>Spin - 12pm",                          
   "<br>Circuit - 7am",                        
   "<br>Zumba - 7am<br>Yoga - 11am",           
   "<br>Circuit - 7am<br>Spin - 11am",
   ""                     
];

/* Set the date displayed in the calendar */
let thisDay = new Date();

/* Write the calendar to the element with the id "calendar" */
const calendar = document.getElementById("calendar");

if (calendar) {
   calendar.innerHTML = createCalendar(thisDay);
}
/* Functionto generate the calendar table */
function createCalendar(calDate) {
   let calendarHTML = "<table id='calendar_table'>";
   calendarHTML += calCaption(calDate);
   calendarHTML += calWeekdayRow();
   calendarHTML += calDays(calDate);
   calendarHTML += "</table>";
   return calendarHTML;
}

/* Function to write the calendar caption */
function calCaption(calDate) {
   //monthName array contains the list of month names
   let monthName = ["January", "February", "March", "April",
                     "May", "June", "July", "August",
                     "September", "October", "November", "December"];


   // Determine the current month
   let thisMonth = calDate.getMonth();

   // Determine the current year
   let thisYear = calDate.getFullYear();

   // Write the caption
   return "<caption>" + monthName[thisMonth] + " " + thisYear + "</caption>"
}

/* Function to write a table row of weekday abbreviations */
function calWeekdayRow() {
   // Array of weekday abbreviations
   let dayName = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
   let rowHTML = "<tr>";

   // Loop through the dayName array
   for (var i = 0; i < dayName.length; i++) {
      rowHTML += "<th class = 'calendar_weekdays'>" + dayName[i] + "</th>";
   }

   rowHTML += "</tr>";
   return rowHTML;
}

/* Function to calculate the number of days in the month */
function daysInMonth(calDate) {
   // Array of days in each month
   let dayCount = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

   // Extract the four digit year and month value
   let thisYear = calDate.getFullYear();
   let thisMonth = calDate.getMonth();

   // Revise the days in February for leap years
   if ((thisYear % 4 === 0) || (thisYear % 400 === 0)) {  
      dayCount[1] = 29;
   }

   //Return the number of days for the current Month
   return dayCount[thisMonth];
}

/* Function to write table rows for each day of the Month */
function calDays(calDate) { 
   // Determine the starting day of the month
   let day = new Date(calDate.getFullYear(), calDate.getMonth(), 1);
   let weekDay = day.getDay();

   // Write blank cells preceding the starting day
   let htmlCode = "<tr>";
   for (let i = 0; i < weekDay; i++) {
      htmlCode += "<td></td>";
   }

   // Write cells for each day of the month
   let totalDays = daysInMonth(calDate);

   let highlightDay = calDate.getDate();
   for (let i = 1; i <= totalDays; i++) {
      day.setDate(i);
      weekDay = day.getDay();

      if (weekDay === 0) htmlCode += "<tr>";
      if( i === highlightDay) {
         htmlCode += "<td class = 'calendar_dates' id='calendar_today'>" + i + dayEvent[i] + "</td>";
      }
      else {
         htmlCode += "<td class = 'calendar_dates'>" + i + dayEvent[i] + "</td>";
      }
      if (weekDay === 6) htmlCode += "</tr>";
   }
   return htmlCode;
}

//Validate the membership form
function validateText() {
   let customer = document.MembershipForm.full_name.value;
   let phone = document.MembershipForm.phone.value;
   let emerPhone = document.MembershipForm.emer_phone.value;


   if(customer.trim().length == 0) {
      alert ("Please enter your name.")
   return false;
   }
   
   if (phone.length < 10) {
      alert("Phone number must have at least 10 digits.");
      return false;
   }


   if (emerPhone.length < 10) {
      alert("Emergency phone number must have at least 10 digits.");
      return false;
   }

   alert("Thank you for joining The Mood Lifters!");
   document.MembershipForm.reset();
   return false;
}

   const memberForm = document.getElementById("membership_form");

   if (memberForm) {
      memberForm.onsubmit = validateText;
}

//Validate the TDEE form


//Validate the TDEE form
function validateTdee() {
   let age = Number(document.getElementById("age").value);
   let height = Number(document.getElementById("height").value);
   let weight = Number(document.getElementById("weight").value);
   let female = document.getElementById("female").checked;
   let male = document.getElementById("male").checked;

   if (female == false && male == false) {
      alert("Please choose a sex.");
      return false;
   }

   if (age < 18 || age > 99) {
      alert("Age must be between 18 and 99.");
      return false;
   }

   if (height < 36 || height > 96) {
      alert("Height must be between 36 and 96 inches.");
      return false;
   }

   if (weight < 50 || weight > 700) {
      alert("Weight must be between 50 and 700 lbs.");
      return false;
   }
   return true;
}

/* Source: https://github.com/christopherasfour/TDEE-Calculator/blob/master/index.html
 Formula to calculate was inspired by this github code, and adapted to my own*/

/* TDEE Calculator */
function tdeeForm() {
    let age = Number(document.getElementById("age").value);
    let height = Number(document.getElementById("height").value);
    let weight = Number(document.getElementById("weight").value);
    let activity = Number(document.getElementById("activity_lvl").value);

    let bmr = (10 * weight / 2.2) + (6.25 * height * 2.54) - (5 * age);

    if(document.getElementById("male").checked) {
        bmr = bmr + 5;
    }
    else {
        bmr = bmr - 161;
    }
    let tdee = Math.round(bmr * activity);
    
    document.getElementById("tdee_result").innerHTML = 
    "<p>Lose Weight: " + (tdee - 500) + " calories a day.</p>" +
    "<p>Maintain Weight: " + tdee + " calories a day.</p>" +
    "<p>Gain Weight: " + (tdee + 300) + " calories a day.</p>";
}

/* Change the Calculate button's color */
function turnBlue() {
   document.getElementById("calc_btn").style.backgroundColor = "midnightblue";
   document.getElementById("calc_btn").style.color = "white";
}

function turnPink() {
   document.getElementById("calc_btn").style.backgroundColor = "#e1b4b4";
   document.getElementById("calc_btn").style.color = "black";
}

/* Function call to calculate TDEE when form is submitted */
const form = document.getElementById("tdee_form");

if (form) {
   form.onsubmit = function() {
      if (validateTdee() == true) {
         alert("Success!");
         tdeeForm();
         turnBlue();  
      }
      else {
         turnPink();
      }
      return false;
   }
}

