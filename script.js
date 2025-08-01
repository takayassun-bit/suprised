document.getElementById("myBtn").addEventListener("click", () => {
  // ボタンがクリックされたときに背景色をランダムに変更
  document.body.style.backgroundColor = getRandomColor();
});

document.getElementById("supriseBtn").addEventListener("click", () => {
  const wrapper = document.getElementById("horrorWrapper");
  const audio = document.getElementById("screamSound");

  wrapper.style.display = "flex";
  console.log("ホラー画像表示！");

  audio.currentTime = 0;
  audio.play();

  setTimeout(() => {
    wrapper.style.display = "none";
  }, 3000);
});

function getRandomColor() {
  const r = Math.floor(Math.random() * 256); // 0〜255
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}
