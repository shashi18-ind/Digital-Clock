function DigitalClock01() {
    const time = new Date();
    let h = time.getHours();
    let M = time.getMinutes();
    let S = time.getSeconds();

    h = h < 10 ? "0" + h : h;
    M = M < 10 ? "0" + M : M;
    S = S < 10 ? "0" + S : S;

    document.querySelector("#cloc-rad").textContent = `${h}:${M}:${S}`;

}
setInterval(DigitalClock01, 1000);
DigitalClock01();
