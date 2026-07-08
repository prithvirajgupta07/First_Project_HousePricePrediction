function estimatePrice() {

    let location = document.getElementById("location").value;

    let bhk = document.getElementById("bhk").value;

    let area = document.getElementById("area").value;

    let bathroom = document.getElementById("bathroom").value;

    if(area=="" || bhk=="" || bathroom=="")
    {
        alert("Please fill all fields.");
        return;
    }

    // Dummy price calculation
    let price =
        (area * 6500) +
        (bhk * 450000) +
        (bathroom * 120000);

    price = (price / 10000000).toFixed(2);

    document.getElementById("result").innerHTML =
    "Estimated Price : ₹ " + price + " Crore";
}