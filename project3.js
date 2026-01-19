document.addEventListener("DOMContentLoaded", () => {
    const win = document.querySelector(".folder-window"); // mevcut pencere
    const bar = win.querySelector(".folder-bar");         // sürükleme çubuğu
    const resizer = win.querySelector(".resizer");        // sağ-alt köşe resize
    const closeBtn = win.querySelector(".close-btn");     // kapatma butonu

    // -------------------------------
    // Sürükleme
    // -------------------------------
    let isDragging = false;
    let offsetX = 0;
    let offsetY = 0;

    bar.addEventListener("mousedown", e => {
        isDragging = true;
        offsetX = e.clientX - win.offsetLeft;
        offsetY = e.clientY - win.offsetTop;
        win.style.position = "absolute";
        win.style.zIndex = Date.now();
    });

    document.addEventListener("mousemove", e => {
        if (!isDragging) return;
        win.style.left = e.clientX - offsetX + "px";
        win.style.top = e.clientY - offsetY + "px";
    });

    document.addEventListener("mouseup", () => {
        isDragging = false;
    });

    // -------------------------------
    // Resize sağ-alt köşe
    // -------------------------------
    if(resizer){
        resizer.addEventListener("mousedown", e => {
            e.preventDefault();

            const startX = e.clientX;
            const startY = e.clientY;
            const startWidth = parseInt(document.defaultView.getComputedStyle(win).width, 10);
            const startHeight = parseInt(document.defaultView.getComputedStyle(win).height, 10);

            function doResize(event){
                win.style.width = Math.max(300, startWidth + event.clientX - startX) + "px";
                win.style.height = Math.max(200, startHeight + event.clientY - startY) + "px";
            }

            function stopResize(){
                window.removeEventListener("mousemove", doResize);
                window.removeEventListener("mouseup", stopResize);
            }

            window.addEventListener("mousemove", doResize);
            window.addEventListener("mouseup", stopResize);
        });
    }

    // -------------------------------
    // Close butonu
    // -------------------------------
    if(closeBtn){
        closeBtn.addEventListener("click", e => {
            e.preventDefault();
            window.location.href = "index.html"; // masaüstüne geri dön
        });
    }
});
















        
 