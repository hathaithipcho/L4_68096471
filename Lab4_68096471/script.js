const smallImg = document.querySelectorAll(".gallery img");
const fullImg = document.querySelector(".full-image");
const modal = document.querySelector(".modal");

smallImg.forEach(img => {
    img.addEventListener("click", () => {
        const fullsize = img.getAttribute("alt");
        // เปลี่ยน src ของรูปใหญ่ตามค่า alt ที่คลิก
        const path = `foods-images/full/${fullsize}.jpg`;
        fullImg.src = path;
        modal.classList.add("open");
    });
});

// คลิกที่พื้นหลังสีดำเพื่อปิดรูปขยาย
modal.addEventListener("click", (e) => {
    if (e.target.classList.contains("modal")) {
        modal.classList.remove("open");
    }
});