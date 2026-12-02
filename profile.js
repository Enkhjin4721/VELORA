
let user = JSON.parse(localStorage.getItem("currentUser"));

let filters = JSON.parse(localStorage.getItem("filters")) || [];


// Нэвтэрсэн эсэхийг шалгах

if (!user) {

    window.location.href = "login.html";

} else {

    document.getElementById("welcome").textContent =
        "Сайн байна уу, " + user.name;

    document.getElementById("myPhone").textContent =
        "Утас: " + user.phone;

    document.getElementById("myAddress").textContent =
        "Хаяг: " + user.address;

    showMyFilters();

}


// Өөрийн фильтрүүдийг харах

function showMyFilters() {

    let list = document.getElementById("myFilters");

    let notifications = document.getElementById("myNotifications");

    list.innerHTML = "";
    notifications.innerHTML = "";

    let count = 0;
    let notificationCount = 0;

    let today = new Date();

    today.setHours(0, 0, 0, 0);

    filters.forEach(function(filter) {

        if (filter.phone === user.phone) {

            count++;

            let nextDate = new Date(filter.nextDate + "T00:00:00");

            let days = Math.round(
                (nextDate - today) / 86400000
            );

            let card = document.createElement("div");

            card.className = "notification";

            card.textContent =
                filter.type +
                " | Солих огноо: " +
                filter.nextDate;

            list.appendChild(card);

            if (days <= 7) {

                notificationCount++;

                let note = document.createElement("div");

                note.className = "notification";

                if (days < 0) {

                    note.textContent =
                        filter.type +
                        " солих хугацаа хэтэрсэн!";

                } else if (days === 0) {

                    note.textContent =
                        filter.type +
                        " өнөөдөр солих шаардлагатай.";

                } else {

                    note.textContent =
                        filter.type + " солиход " +
                        days + " хоног үлдлээ.";

                }

                notifications.appendChild(note);

            }

        }

    });

    if (count === 0) {
        list.textContent = "Фильтр бүртгэгдээгүй байна.";
    }

    if (notificationCount === 0) {
        notifications.textContent = "Шинэ мэдэгдэл байхгүй.";
    }

}


// Бүртгэлээс гарах

function logout() {

    localStorage.removeItem("currentUser");

    window.location.href = "login.html";

}
