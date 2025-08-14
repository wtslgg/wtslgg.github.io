const btn = document.querySelector('.magic-btn');
const image = document.querySelector('.hidden-image');

btn.addEventListener('click', () => {
  // 切换图片的显示/隐藏
  image.classList.toggle('show-image');
  
  // 修改按钮文字提示
  if (image.classList.contains('show-image')) {
    btn.textContent = '隐藏图片';
  } else {
    btn.textContent = '点击显示图片';
  }
});