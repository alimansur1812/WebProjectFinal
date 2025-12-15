$(document).ready(function () {
    $("#dop").click(function () {
        $("#1nfo").toggle(400);
    });


    const API_URL = "https://api.exchangerate-api.com/v4/latest/USD";

    const currencies = {
        USD: "USD",
        EUR: "IDK",
        KGS: "KGS",
        RUB: "RUB",
        KZT: "KZT",
        GBP: "GBP",
        JPY: "JPY"
    };

    let rates = {};

    
    $.getJSON(API_URL, function (data) {
        rates = data.rates;

        for (let code in currencies) {
            $("#source").append(`<option value="${code}">${code}</option>`);
            $("#target").append(`<option value="${code}">${code}</option>`);
        }

        $("#source").val("KGS");
        $("#target").val("USD");
    });

    
    $("#convertButton").click(function () {

        let amount = $("#amount").val();
        let from = $("#source").val();
        let to = $("#target").val();

        if (amount <= 0) {
            $("#convertedAmount").text("Введите сумму");
            return;
        }

        let usd = amount / rates[from];
        let result = usd * rates[to];

        $("#convertedAmount").text(
            amount + " " + from + " = " + result.toFixed(2) + " " + to
        );
    });
});