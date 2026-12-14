const form = document.querySelector("#club-form");
const nickname = document.querySelector("#nickname");
const email = document.querySelector("#email");
const club = document.querySelector("#club");
const bio = document.querySelector("#bio");
const bioCount = document.querySelector("#bio-count");
// So JavaScript knows the tags and stuff I guess

function showError(input, message) {
    const id = "#" + input.id + "-error";
    document.querySelector(id).textContent = message;
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
}

function showOk(input) {
    const id = "#" + input.id + "-error";
    document.querySelector(id).textContent = "";
    input.classList.add("is-valid");
    input.classList.remove("is-invalid");
}
// If you're correct it won't tell you

function checkNickname() {
    const value = nickname.value.trim();
    // Did you know that trim() removes uhh. Spaces.
    if (value.length < 2 || value.length > 20) {
        showError(nickname, "ชื่อเล่นต้องมีอักษร 2-20 ตัว");
        return false;
    }
    showOk(nickname);
    return true;
}

function checkEmail() {
      const value = email.value.trim();
      if (!value.includes("@") || !value.includes(".")) {
        showError(email, "อีเมลต้องมี @ และ .");
        return false;
      }
      showOk(email);
      return true;
}

function checkClub() {
    if (club.value === "") {
        showError(club, "กรุณาเลือกชมรม");
        return false;
    }
    showOk(club);
    return true;
}

function checkBio() {
    const length = bio.value.length;
    bioCount.textContent = length + "/100"
    // This one replaces the 0/100 text with whatever length it is right now
    // Don't trim this because bios got space and stuff yknow.
    if (length > 100) {
        showError(bio, "Bio ไม่เกิน 100 ตัวอักษร");
        return false;
    }
    showOk(bio);
    return true;
}

nickname.addEventListener("input", checkNickname);
email.addEventListener("input", checkEmail);
club.addEventListener("change", checkClub);
bio.addEventListener("input", checkBio);

function clearMarks() {
    const fields = [nickname, email, club, bio];
    for (const field of fields) {
        field.classList.remove("is-valid", "is-invalid");
    }
    bioCount.textContent = "0/100";
}

form.addEventListener("submit", function (event) {
    event.preventDefault();
    const okName = checkNickname();
    const okMail = checkEmail();
    const okClub = checkClub();
    const okBio = checkBio();
    if (okName && okMail && okClub && okBio) {
        result.textContent =
        "สมัครสำเร็จ! ยินดีต้อนรับ " +
        nickname.value.trim() + " สู่" + club.value;
        form.reset();
        clearMarks();
        } else {
        result.textContent = "";
    }
});