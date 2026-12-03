/* 雪を降らせる --------------------------------------------- */
const containerSnow = document.querySelector('#particle-container');

const createParticle = () => {
  const particle = document.createElement('div');
  particle.classList.add('particle');

  // ランダムな位置を設定
  particle.style.left = `${Math.random() * 100}vw`;
  particle.style.top = `${Math.random() * 100}vh`;

  containerSnow.appendChild(particle);

  // 一定時間後に削除
  setTimeout(() => {
    particle.remove();
  }, 5000); // 5秒後に削除
}

setInterval(createParticle, 2); // 0.2秒ごとに粒子を生成


/* キラキラを散りばめる */
const containerStar = document.querySelector('#star-container');

const showRandomSVG = () => {
  const svgNS = "http://www.w3.org/2000/svg";
  const svgEl = document.createElementNS(svgNS, "svg");

  // ランダムなサイズ
  const size = 10 + Math.random() * 50;

  svgEl.setAttribute('viewBox', '0 0 40 40');
  svgEl.setAttribute('width', size);
  svgEl.setAttribute('height', size);

  // 細長いキラキラの形
  const path = document.createElementNS(svgNS, "path");
  path.setAttribute('d', 'M20 0 Q22 18 32 20 Q22 22 20 40 Q18 22 8 20 Q18 18 20 0 Z');
  svgEl.appendChild(path);

  // ランダムな位置
  const maxX = containerStar.clientWidth - size;
  const maxY = containerStar.clientHeight - size;

  svgEl.style.left = Math.random() * maxX + 'px';
  svgEl.style.top = Math.random() * maxY + 'px';

  // ランダムな拡大縮小
  const midScale = 0.5 + Math.random() * 0.7;
  svgEl.style.setProperty('--mid-scale', midScale);

  svgEl.classList.add('svg-element');
  containerStar.appendChild(svgEl);

  // アニメーション終了後に削除
  svgEl.addEventListener('animationend', () => {
    svgEl.remove();
  });
}

// 0.15秒ごとに生成
setInterval(showRandomSVG, 150);