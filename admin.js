
// Хадгалсан мэдээллийг авах

let requests = JSON.parse(localStorage.getItem("requests")) || [];

let filters = JSON.parse(localStorage.getItem("filters")) || [];


// Хүсэлтүүдийг харуулах

function showRequests() {

    let list = document.getElementById("requestList");

    list.innerHTML = "";

    let newCount = 0;
    let doneCount = 0;

    requests.forEach(function(request, index) {

        let row = list.insertRow();

        row.insertCell().textContent = request.name;
        row.insertCell().textContent = request.phone;
        row.insertCell().textContent = request.address;
        row.insertCell().textContent = request.service;
        row.insertCell().textContent = request.message;
        row.insertCell().textContent = request.date;
        row.insertCell().textContent = request.status;

        let cell = row.insertCell();

        if (request.status === "Дууссан") {

            doneCount++;

            cell.textContent = "Дууссан";

        } else {

            newCount++;

            let button = document.createElement("button");

            button.textContent = "Дуусгах";

            button.onclick = function() {
                finishRequest(index);
            };

            cell.appendChild(button);

        }

    });

    document.getElementById("totalCount").innerText =
        requests.length;

    document.getElementById("newCount").innerText =
        newCount;

    document.getElementById("doneCount").innerText =
        doneCount;

}


// Хүсэлтийн төлөв өөрчлөх

function finishRequest(index) {

    requests[index].status = "Дууссан";

    localStorage.setItem("requests", JSON.stringify(requests));

    showRequests();

}


// Фильтр бүртгэх

let filterForm = document.getElementById("filterForm");

filterForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let filter = {
        name: document.getElementById("customerName").value,
        phone: document.getElementById("customerPhone").value,
        type: document.getElementById("filterType").value,
        installDate: document.getElementById("installDate").value,
        nextDate: document.getElementById("nextDate").value
    };

    if (filter.nextDate <= filter.installDate) {

        alert("Дараагийн огноог зөв оруулна уу!");

        return;

    }

    filters.push(filter);

    localStorage.setItem("filters", JSON.stringify(filters));

    alert("Фильтр амжилттай бүртгэгдлээ!");

    filterForm.reset();

    showFilters();
    showNotifications();

});


// Фильтрийн жагсаалт

function showFilters() {

    let list = document.getElementById("filterList");

    list.innerHTML = "";

    filters.forEach(function(filter) {

        let row = list.insertRow();

        row.insertCell().textContent = filter.name;
        row.insertCell().textContent = filter.phone;
        row.insertCell().textContent = filter.type;
        row.insertCell().textContent = filter.installDate;
        row.insertCell().textContent = filter.nextDate;

    });

}


// Фильтрийн хугацаа шалгах

function showNotifications() {

    let list = document.getElementById("notificationList");

    list.innerHTML = "";

    let count = 0;

    let today = new Date();

    today.setHours(0, 0, 0, 0);

    filters.forEach(function(filter) {

        let nextDate = new Date(filter.nextDate + "T00:00:00");

        let days = Math.round(
            (nextDate - today) / (1000 * 60 * 60 * 24)
        );

        if (days <= 7) {

            count++;

            let notification = document.createElement("div");

            notification.className = "notification";

            let message = "";

            if (days < 0) {

                message = "Солих хугацаа " +
                    Math.abs(days) + " хоногоор хэтэрсэн.";

            } else if (days === 0) {

                message = "Өнөөдөр фильтр солих шаардлагатай.";

            } else {

                message = days +
                    " хоногийн дараа фильтр солино.";

            }

            notification.textContent =
                filter.name + " - " +
                filter.type + ": " + message;

            list.appendChild(notification);

        }

    });

    if (count === 0) {

        list.textContent = "Одоогоор шинэ мэдэгдэл байхгүй.";

    }

    document.getElementById("filterCount").innerText = count;

}


// Хуудас нээгдэхэд ажиллах

showRequests();
showFilters();
showNotifications();


// Минут тутам хугацаа шалгах

setInterval(showNotifications, 60000);
