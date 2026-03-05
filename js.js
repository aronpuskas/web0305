alert("Js betöltve!");

document.getElementById("convert-btn").addEventListener("click", convertCurrency);

function convertCurrency() {
    const amount = document.getElementById("ft").value;
    const currency = document.getElementById("Valuta").value;
    const url = `https://hexarate.paikama.co/api/rates/HUF/${currency}/latest`;
    fetch(url)
        .then(response => response.json())
        .then(harvey => {
            const rate = harvey.data.mid;
            const result = amount * rate;
            document.getElementById("result").innerText =
                amount + " HUF = " + result + " " + currency;
        })
        .catch(err => {
            console.log("hiba az API-val! ");
        });

}