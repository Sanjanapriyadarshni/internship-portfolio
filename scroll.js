const nextPage = document.body.dataset.next;
const prevPage = document.body.dataset.prev;

let isNavigating = false;

window.addEventListener("wheel", function (event) {

    if (isNavigating) return;

    if (
        event.deltaY > 0 &&
        nextPage &&
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 10
    ) {

        isNavigating = true;

        document.body.classList.add("fade-out");

        setTimeout(() => {
            window.location.href = nextPage;
        }, 500);
    }

    if (
        event.deltaY < 0 &&
        prevPage &&
        window.scrollY <= 10
    ) {

        isNavigating = true;

        document.body.classList.add("fade-out");

        setTimeout(() => {
            window.location.href = prevPage;
        }, 500);
    }

}, { passive: true });

window.addEventListener("pageshow", () => {

    document.body.classList.remove("fade-out");

    isNavigating = false;

});