function welcomemessage() {
alert("اهلا بكم في البحث بتاعي")
}
const themeBtn = document.getElementById("themeBtn");
let isLightBlueBg = false;

if (themeBtn) {
  themeBtn.addEventListener("click", function () {
    if (!isLightBlueBg) {
      document.body.style.backgroundColor = "#dbeafe";
      isLightBlueBg = true;
    } else {
      document.body.style.backgroundColor = "#FFFACD";
      isLightBlueBg = false;
    }
  });
}