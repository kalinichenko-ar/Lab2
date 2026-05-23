let urls = [];

for (let i = 0; i < 5; i++) {
    let url = prompt("¬ведите URL картинки " + (i + 1) + ":");
    urls.push(url);
}

let container = document.getElementById("images-container");

function loadImagesInOrder(urls) {
    let results = [];
    let loaded = 0;

    urls.forEach(function(url, index) {
        let img = document.createElement("img");
        img.src = url;
        img.style.maxWidth = "200px";
        img.style.margin = "10px";

        function placeElement(element) {
            results[index] = element;
            loaded++;

            if (loaded === urls.length) {
                for (let i = 0; i < results.length; i++) {
                    container.appendChild(results[i]);
                }
            }
        }

        img.onload = function() {
            placeElement(img);
        };

        img.onerror = function() {
            let p = document.createElement("p");
            p.textContent = "Can't load image";
            placeElement(p);
        };
    });
}

loadImagesInOrder(urls);