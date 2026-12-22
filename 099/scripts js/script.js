// 1. Welcome Message
window.onload = function () {
    alert("Welcome to Kolhapur Tourism!");
};

// 2. Image Enlargement
let images = document.querySelectorAll(".gallery img");

images.forEach(function (image) {
    image.addEventListener("click", function () {
        window.open(image.src, "_blank");
    });
});

// 3. Back to Top Button
let topButton = document.createElement("button");

topButton.innerHTML = "↑";
topButton.id = "topButton";

document.body.appendChild(topButton);

window.addEventListener("scroll", function () {
    if (window.scrollY > 200) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }
});

topButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// 4. Display Current Year
let footer = document.querySelector("footer p");

footer.innerHTML += " © " + new Date().getFullYear();
