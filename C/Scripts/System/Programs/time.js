let date = new Date();
let hour = 0;
let min = 0;

function updateClock() {
    date = new Date();
    hour = String(date.getHours()).padStart(2, '0');
    min = String(date.getMinutes()).padStart(2, '0');
    //console.log(hour, min);
    document.getElementById('widget-time').innerText = (`${hour}:${min}`);
}

updateClock();

setInterval(updateClock, 1000);

// CALENDARS

let events = [];

let eventIdCounter = 1;

function generate_year_range(start, end) {
    let years = "";
    for (let year = start; year < end; year++) {
        years += "<option value='" + year + "'>" + year + "</option>";
    }
    return years;
}

currentMonth = date.getMonth();
currentYear = date.getFullYear();
selectYear = document.getElementById("year");
selectMonth = document.getElementById("month");

function review_date() {
    currentMonth = date.getMonth();
    currentYear = date.getFullYear();
    selectYear = document.getElementById("year");
    selectMonth = document.getElementById("month");

    showCalendar(currentMonth, currentYear);
    document.getElementById("year").innerHTML = createYear;

    document.getElementById("thead-month").innerHTML = $dataHead;
    let calendar = document.getElementById("calendar");
}

createYear = generate_year_range(1970, 2050);

let calendar = document.getElementById("calendar");
let months = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre"
];
let days = [
    "L",
    "M",
    "M",
    "J",
    "V",
    "S",
    "D"
];

$dataHead = "<tr>";
for (dhead in days) {
    $dataHead += "<th data-days='" +
        days[dhead] + "'>" +
        days[dhead] + "</th>";
}
$dataHead += "</tr>";

try {
    document.getElementById("thead-month").innerHTML = $dataHead;
} catch (error) {

}

//showCalendar(currentMonth, currentYear);

function next() {
    currentYear = currentMonth === 11 ?
    currentYear + 1 : currentYear;
    currentMonth = (currentMonth + 1) % 12;
    showCalendar(currentMonth, currentYear);
}

function previous() {
    currentYear = currentMonth === 0 ?
        currentYear - 1 : currentYear;
    currentMonth = currentMonth === 0 ?
        11 : currentMonth - 1;
    showCalendar(currentMonth, currentYear);
}
function jump() {
    currentYear = parseInt(selectYear.value);
    currentMonth = parseInt(selectMonth.value);
    showCalendar(currentMonth, currentYear);
}

function showCalendar(month, year) {
    let firstDay  = new Date(year, month, 1).getDay();
    tbl = document.getElementById("calendar-body");
	tbl.innerHTML = "";
	selectYear.value = year;
	selectMonth.value = month;

	let idate = 1;
	for (let i = 0; i < 6; i++) {
		let row = document.createElement("tr");
		for (let j = 0; j < 7; j++) {
			if (i === 0 && j < firstDay) {
				cell = document.createElement("td");
				cellText = document.createTextNode("");
				cell.appendChild(cellText);
				row.appendChild(cell);
			} else if (idate > daysInMonth(month, year)) {
				break;
			} else {
				cell = document.createElement("td");
				cell.setAttribute("data-date", idate);
				cell.setAttribute("data-month", month + 1);
				cell.setAttribute("data-year", year);
				cell.setAttribute("data-month_name", months[month]);
				cell.className = "date-picker";
				cell.innerHTML = "<span>" + idate + "</span";

				if (
					idate === date.getDate() &&
					year === date.getFullYear() &&
					month === date.getMonth()
				) {
					cell.className = "date-picker selected";
				}

				// Check if there are events on this date
				//if (hasEventOnDate(idate, month, year)) {
				//	cell.classList.add("event-marker");
				//	cell.appendChild(
				//		createEventTooltip(idate, month, year)
				//);
				//}

				row.appendChild(cell);
				idate++;
			}
		}
		tbl.appendChild(row);
	}

	//displayReminders();
}

function daysInMonth(iMonth, iYear) {
	return 32 - new Date(iYear, iMonth, 32).getDate();
}