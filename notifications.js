// VELORA мэдэгдлийн систем

(function () {

    const admin = location.pathname.endsWith("/admin.html");

    const host = document.querySelector(".header-actions");

    const main = document.querySelector(".admin-main, .profile-main");

    if (!host && !main) return;

    // Мэдэгдлийн хонх үүсгэх

    const wrap = document.createElement("div");

    wrap.className = "velora-bell-wrap";

    wrap.innerHTML = `
        <button type="button"
                class="velora-bell"
                aria-label="Мэдэгдэл"
                aria-expanded="false">

            <svg viewBox="0 0 24 24"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="1.8"
                 stroke-linecap="round"
                 stroke-linejoin="round">

                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>

            </svg>

            <span class="velora-bell-count" hidden>0</span>

        </button>

        <div class="velora-note-panel" hidden>

            <div class="velora-note-title">
                Мэдэгдэл
            </div>

            <div class="velora-note-list"></div>

        </div>
    `;

    if (host) {

        host.prepend(wrap);

    } else {

        const toolbar = document.createElement("div");

        toolbar.className = "velora-note-toolbar";

        toolbar.append(wrap);

        main.prepend(toolbar);

    }

    const button = wrap.querySelector("button");

    const panel = wrap.querySelector(".velora-note-panel");

    const badge = wrap.querySelector(".velora-bell-count");

    const list = wrap.querySelector(".velora-note-list");


    // Хадгалсан мэдээлэл унших

    function read(key, fallback) {

        try {

            return JSON.parse(localStorage.getItem(key)) || fallback;

        } catch (error) {

            return fallback;

        }

    }


    // Мэдэгдлүүдийг шинэчлэх

    function refresh() {

        const user = read("currentUser", null);

        const filters = read("filters", []);

        const requests = read("requests", []);

        const notes = [];

        const today = new Date();

        today.setHours(0, 0, 0, 0);


        // Хэрэглэгчийн утасны дугаар шалгах

        function samePhone(phone) {

            return user &&
                String(phone).trim() ===
                String(user.phone).trim();

        }


        // Фильтрийн хугацаа шалгах

        filters.forEach(function(filter) {

            if (!admin && !samePhone(filter.phone)) return;

            const nextDate = new Date(
                filter.nextDate + "T00:00:00"
            );

            const days = Math.round(
                (nextDate - today) / 86400000
            );

            if (!Number.isFinite(days) || days > 7) return;

            let message = "";

            if (days < 0) {

                message = Math.abs(days) +
                    " хоногоор хэтэрсэн";

            } else if (days === 0) {

                message = "Өнөөдөр солих хугацаа болсон";

            } else {

                message = days + " хоног үлдсэн";

            }

            notes.push({

                icon: "◷",

                title:
                    (admin ? filter.name + " — " : "") +
                    filter.type + " солих сануулга",

                detail: message

            });

        });


        // Захиалгын мэдэгдэл

        requests.slice().reverse().forEach(function(request) {

            if (admin && request.status !== "Дууссан") {

                notes.push({

                    icon: "▣",

                    title: "Шинэ хүсэлт: " + request.service,

                    detail: request.name + " · " + request.date

                });

            } else if (!admin && samePhone(request.phone)) {

                let title = "";

                if (request.status === "Дууссан") {

                    title = "Таны хүсэлт дууссан";

                } else {

                    title = "Таны хүсэлт бүртгэгдлээ";

                }

                notes.push({

                    icon: "▣",

                    title: title,

                    detail: request.service + " · " + request.date

                });

            }

        });


        // Мэдэгдлийг дэлгэцэд харуулах

        list.innerHTML = "";

        notes.forEach(function(note) {

            const row = document.createElement("div");

            row.className = "velora-note-row";

            const icon = document.createElement("span");

            icon.className = "velora-note-icon";

            icon.textContent = note.icon;

            const text = document.createElement("div");

            const title = document.createElement("strong");

            title.textContent = note.title;

            const detail = document.createElement("small");

            detail.textContent = note.detail;

            text.append(title, detail);

            row.append(icon, text);

            list.append(row);

        });


        // Мэдэгдэл байхгүй үед

        if (notes.length === 0) {

            const empty = document.createElement("p");

            empty.className = "velora-note-empty";

            if (!admin && !user) {

                empty.textContent =
                    "Мэдэгдлээ харахын тулд нэвтэрнэ үү.";

            } else {

                empty.textContent =
                    "Одоогоор мэдэгдэл байхгүй.";

            }

            list.append(empty);

        }


        // Хонхны дээр мэдэгдлийн тоо гаргах

        badge.textContent = notes.length;

        badge.hidden = notes.length === 0;

    }


    // Мэдэгдлийн цонх хаах

    function close() {

        panel.hidden = true;

        button.setAttribute("aria-expanded", "false");

    }


    // Хонхон дээр дарах

    button.addEventListener("click", function() {

        refresh();

        panel.hidden = !panel.hidden;

        button.setAttribute(
            "aria-expanded",
            String(!panel.hidden)
        );

    });


    // Гадна талд дарахад хаах

    document.addEventListener("click", function(event) {

        if (!wrap.contains(event.target)) {

            close();

        }

    });


    // Escape дарахад хаах

    document.addEventListener("keydown", function(event) {

        if (event.key === "Escape") {

            close();

        }

    });


    // Мэдээлэл өөрчлөгдөхөд шинэчлэх

    document.addEventListener("submit", function() {

        setTimeout(refresh, 0);

    });

    document.addEventListener("click", function() {

        setTimeout(refresh, 0);

    });

    window.addEventListener("storage", refresh);

    window.addEventListener("pageshow", refresh);


    // Минут тутам шалгах

    setInterval(refresh, 60000);

    refresh();

})();