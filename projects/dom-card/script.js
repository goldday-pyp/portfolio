// 1  รายการของที่ชอบอย่างน้อย 3 ข้อ สร้างจาก Array ด้วย createElement + append
const likes = ["วาดรูป", "เล่นเกม", "ฟังเพลง"];
const list = document.querySelector("#like")
for (const like of likes) {
    const li = document.createElement("li");
    li.textContent = like;
    list.append(li);
}
console.log("จำนวนสิ่งที่ชอบ:", list.children.length);

// 2 ปุ่มเปลี่ยนคำทักทาย วนอย่างน้อย 3 คำแล้วกลับคำแรก
const helloes = [
    "Hello! ผมชื่อปอนด์",
    "อยู่ชั้นม. 5",
    "เป็นนักเรียนพัฒนาเว็บไซต์อยู่",
    "และผมชอบเขียน HTML"
];

let index = 0;
const hello = document.querySelector("#hello");
const hButton = document.querySelector("#hButton");
hButton.addEventListener("click", function () {
    index = index + 1;
    if (index === helloes.length) {
        index = 0;
    }
    hello.textContent = helloes[index];
    console.log("index:", index);
});

// 3 Theme changing button Wow
const card = document.querySelector("#card");
const tButton = document.querySelector("#tButton");
tButton.addEventListener("click", function () {
    card.classList.toggle("night");
})