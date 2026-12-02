
// Хэрэглэгчдийн мэдээлэл

let users = JSON.parse(localStorage.getItem("users")) || [];

let registerForm = document.getElementById("registerForm");

let loginForm = document.getElementById("loginForm");


// Бүртгүүлэх

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("regName").value;

        let phone = document.getElementById("regPhone").value;

        let address = document.getElementById("regAddress").value;

        let oldUser = users.find(function(user) {
            return user.phone === phone;
        });

        if (oldUser) {
            alert("Энэ дугаар бүртгэлтэй байна!");
            return;
        }

        let user = {
            name: name,
            phone: phone,
            address: address
        };

        users.push(user);

        localStorage.setItem("users", JSON.stringify(users));

        alert("Амжилттай бүртгэгдлээ!");

        window.location.href = "login.html";

    });

}


// Нэвтрэх

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let phone = document.getElementById("loginPhone").value;

        let user = users.find(function(user) {

            return user.phone === phone;

        });

        if (user) {

            localStorage.setItem(
                "currentUser",
                JSON.stringify(user)
            );

            window.location.href = "profile.html";

        } else {

            alert("Бүртгэлтэй хэрэглэгч олдсонгүй!");

        }

    });

}
