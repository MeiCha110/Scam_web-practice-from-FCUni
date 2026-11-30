let button1 = document.getElementById("button1");
if (button1) { // 第一頁的按鈕
    button1.addEventListener("click", function() {
        window.location.href = "input.html";
    });
}

let button2 = document.getElementById("button2");
if (button2) { // 第二頁的按鈕（改成監聽 button2 自己！）
    button2.addEventListener("click", function() {
        let information = {
            firstName: document.getElementById("first-name").value,
            lastName: document.getElementById("last-name").value,
            passportNumber: document.getElementById("passport-number").value, 
            nationalCountry: document.getElementById("national-country").value,
            birthYear: document.getElementById("birth-year").value,
            birthMonth: document.getElementById("birth-month").value,
            birthDay: document.getElementById("birth-day").value,
            ukviCustomerNumber: document.getElementById("ukvi-customer-number").value
        };
        sessionStorage.setItem("information", JSON.stringify(information));
        window.location.href = "eVISA_page.html";
    });
}