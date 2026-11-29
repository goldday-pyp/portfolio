// ภารกิจ 1: ตัวแปรและชนิดข้อมูล
//  const/let 3 ตัว (string · number · boolean) + template literal + typeof → Console ต้องเห็นประโยคแนะนำตัว 1 บรรทัด + string number boolean

const nick = "ปอนด์";
const year = 5;
const gamer = true;

console.log(`ภารกิจ 1: ชื่อเล่นชื่อ ${nick} อยู่ชั้น ม.${year} และเป็นเรื่อง ${gamer} ที่ผมชอบเล่นเกม!`);
console.log("ภารกิจ 1:", typeof nick, typeof grade, typeof gamer);

// ภารกิจ 2: ฟังก์ชันคิดราคา
// function มี 2 parameter + return เรียกใช้ด้วยราคาของที่ซื้อจริง → Console ต้องเห็นราคารวมที่คิดถูก

// For those who just entered the stream, p is short for Price and qt is short for Quantity. It's slang.
function storeFn(p, qt) {return p * qt;}

const productTotal = storeFn(6, 7);
console.log(`ภารกิจ 2: สินค้า 6 อัน |  ราคา 7 บาท | ราคาทั้งหมด ${productTotal} บาท`)

// ภารกิจ 3: ฟังก์ชันตัดเกรดด้วย if / else
// if / else + return ทดสอบ ≥ 3 ค่า รวมค่าที่ตรงขอบพอดี → Console ต้องเห็นเกรดทุกค่าตรงเกณฑ์
function grading(score) {
    if (score >= 7) {
        return "Excellent";
    } else if (score >= 5) {
        return "Pass";
    } else {
        return "Fail";
    }
}

console.log("ภารกิจ 3:", grading(7), grading (5), grading (3));

// ภารกิจ 4: Array ของสิ่งที่ชอบ
// ≥ 3 อย่าง + push() 1 ครั้ง + for...of + length → Console ต้องเห็นทุกชิ้นบรรทัดละ 1 + จำนวนทั้งหมด

const likes = [
    "Deadlock",
    "ฟังเพลง",
    "JavaScript"
];

likes.push("วาดภาพ"); // Adds uhh. That. Into the array
const likeThings = likes.length;

for (const item of likes) {
    console.log("ภารกิจ 4: ชอบ", item)
}

console.log(`ภารกิจ 4: ชอบทั้งหมด ${likeThings} สิ่ง`);

// ภารกิจ 5: Object แนะนำตัว + Array ของ Object
// Object แนะนำตัว (≥ 3 คีย์ มี Array อยู่ข้างใน) + เพื่อนสมมติ ≥ 3 คน วนส่งคะแนนเข้าฟังก์ชันภารกิจ 3 → Console ต้องเห็นชื่อเพื่อน + เกรดทุกคน
const pond = {
    nick: nick,
    year: year,
    languages: ["HTML", "JavaScript", "CSS", "Python", "C++"]
};

const languageKnow = pond.languages.length;

console.log(`ภารกิจ 5: ผมชื่อ ${pond.nick} รู้ภาษาคอมพิวเตอร์ ${languageKnow}`)

const friend = [
    { name: "ธรรม", score: 10 },
    { name: "กัส", score: 6 },
    { name: "พัท", score: 1 }
];

for (const student of friend) {
    let grade = grading(student.score);
    console.log(`ภารกิจ 5: ${student.name} สอบได้ผลลัพธ์ ${grade}`)
}

