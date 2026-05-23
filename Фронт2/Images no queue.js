let urls2 = [];

for (let i = 0; i < 5; i++) {
    let url2 = prompt("¬ведите URL картинки " + (i + 1) + ":");
    urls2.push(url2);
}

let container2 = document.getElementById("images-container2");

function loadImagesInOrder(urls2) {
    urls2.forEach(function(url2) {
        let img2 = document.createElement("img");
        img2.src = url2;
        img2.style.maxWidth = "200px";
        img2.style.margin = "10px";
        
        img2.onerror = function() {
            let p2 = document.createElement("p");
            p2.textContent = "Can't load image";
            container2.appendChild(p2);
        };
        
        img2.onload = function() {
            container2.appendChild(img2);
        };
    });
}

loadImagesInOrder(urls2);