document.addEventListener("DOMContentLoaded", function () {
    var subscriptionOptions = document.querySelectorAll(".subscription-option");

    subscriptionOptions.forEach(function (option) {
        option.addEventListener("click", function () {
            var price = this.getAttribute("data-price");
            window.location.href = "comprar.html?price=" + encodeURIComponent(price);
        });
    });
});
