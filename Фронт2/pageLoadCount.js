let count = localStorage.getItem("pageLoadCount");

if (count === null) {
    count = 1;
} else {
    count = Number(count) + 1;
}

localStorage.setItem("pageLoadCount", count);

alert(count);