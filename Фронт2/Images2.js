let urls3 = [];

for (let i = 0; i < 5; i++) {
    let url3 = prompt("¬ведите URL картинки " + (i + 1) + ":");
    urls3.push(url3);
}

let container3 = document.getElementById("images-container3");

function loadImage(url3, index) {
    return new Promise(function(resolve3) {
        let img3 = document.createElement("img");
        img3.src = url3;
        img3.style.maxWidth = "200px";
        img3.style.margin = "10px";
        
        img3.onload = function() {
            resolve3(img3);
        };
        
        img3.onerror = function() {
            let p3 = document.createElement("p");
            p3.textContent = "Can't load image";
            resolve3(p3);
        };
    });
}

async function loadAllImages(urls3) {
    for (let i = 0; i < urls3.length; i++) {
        let result3 = await loadImage(urls3[i], i);
        container3.appendChild(result3);
    }
}

loadAllImages(urls3);