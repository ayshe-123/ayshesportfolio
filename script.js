// Masaüstü ikonlarına tıklayınca ilgili proje HTML sayfasına yönlendir
document.querySelectorAll(".desktop-icon").forEach(icon => {
    icon.addEventListener("click", e => {
        e.preventDefault(); // sayfanın reload olmasını engelle
        const projectPage = icon.getAttribute("href"); // örn: "project1.html"
        if(projectPage) {
            window.location.href = projectPage; // yeni sayfaya yönlendir
        }
    });
})