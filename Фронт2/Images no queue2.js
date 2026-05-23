let urls4 = [];

for (let i = 0; i < 5; i++) {
    let url4 = prompt("¬ведите URL картинки " + (i + 1) + ":");
    urls4.push(url4);
}

let container4 = document.getElementById("images-container4");

async function loadAndAppend(url4) {
    return new Promise(function(resolve4) {
        let img4 = document.createElement("img");
        img4.src = url4;
        img4.style.maxWidth = "200px";
        img4.style.margin = "10px";
        
        img4.onload = function() {
            container4.appendChild(img4);
            resolve4();
        };
        
        img4.onerror = function() {
            let p4 = document.createElement("p");
            p4.textContent = "Can't load image";
            container4.appendChild(p4);
            resolve4();
        };
    });
}

async function loadAllImages(urls4) {
    let promises4 = urls4.map(function(url4) {
        return loadAndAppend(url4);
    });
    
    await Promise.all(promises4);
}

loadAllImages(urls4);