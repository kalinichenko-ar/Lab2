let bannedCountries = ["Россия", "Беларусь", "Афганистан", "Китай", "Венесуэла", "Иран"];
let ips = [];

for (let i = 0; i < 5; i++) {
    let ip = prompt("Введите IP адрес " + (i + 1) + ":");
    if (ip === null) {
        alert("Отменено пользователем.");
        throw new Error("Cancelled");
    }
    ips.push(ip.trim());
}

let countryMap = {
    "Россия": "Russia",
    "Беларусь": "Belarus",
    "Афганистан": "Afghanistan",
    "Китай": "China",
    "Венесуэла": "Venezuela",
    "Иран": "Iran"
};

let bannedCountriesEN = bannedCountries.map(c => countryMap[c] || c);
let results = [];
let completed = 0;

function checkComplete() {
    if (completed === ips.length) {
        let isBanned = false;
        for (let i = 0; i < results.length; i++) {
            if (bannedCountriesEN.includes(results[i])) {
                isBanned = true;
                break;
            }
        }
        
        if (isBanned) {
            alert("Our services are not available in your country");
        } else {
            alert("Welcome to our website!");
        }
    }
}

for (let i = 0; i < ips.length; i++) {
    let ip = ips[i];
    let callbackName = "callback_" + Date.now() + "_" + i;
    
    window[callbackName] = function(data) {
        results[i] = data.country_name || null;
        completed++;
        checkComplete();
        delete window[callbackName];
    };
    
    let script = document.createElement("script");
    script.src = "https://json.geoiplookup.io/" + ip + "?callback=" + callbackName;
    document.head.appendChild(script);
}