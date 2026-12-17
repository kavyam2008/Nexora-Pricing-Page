
const buttons = {
    monthly: document.getElementById("monthly"),
    yearly: document.getElementById("yearly")
};

const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".unit");

function setPeriod(period) {

    prices.forEach(function(price) {
        price.textContent = price.dataset[period];
    });

    units.forEach(function(unit) {
        unit.textContent =
            period === "monthly" ? "per month" : "per year";
    });

    Object.keys(buttons).forEach(function(key) {

        const isActive = key === period;

        buttons[key].classList.toggle("active", isActive);

        buttons[key].setAttribute(
            "aria-pressed",
            String(isActive)
        );
    });
}

buttons.monthly.addEventListener("click", function() {
    setPeriod("monthly");
});

buttons.yearly.addEventListener("click", function() {
    setPeriod("yearly");
});

setPeriod("monthly");
