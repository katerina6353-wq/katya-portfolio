const projects = [
  {
    name: 'Групповой звонок', type: 'Мобильный шот',
    description: 'Экран группового звонка с маскотами. Активный участник появляется в самом крупном пузыре, а подпись и звуковой индикатор показывают, кто сейчас говорит.',
    screens: [['daily', 'Экран группового звонка']],
    board: [76, 125, 244, 360],
  },
  {
    name: 'Dizengof/99', type: 'Мобильный шот',
    description: 'Мобильный концепт меню кафе. От приветственного экрана пользователь переходит к каталогу и карточке блюда с составом, ценой и добавлением в корзину.',
    screens: [['cafe-welcome', 'Приветствие'], ['cafe-menu', 'Меню'], ['cafe-dish', 'Карточка блюда'], ['cafe-logo', 'Заставка']],
    board: [1080, 690, 265, 360], fan: true,
  },
  {
    name: 'Беговой трекер', type: 'Мобильный шот',
    description: 'Главный экран связывает план на сегодня с целью на сезон. Во время пробежки на первый план выходят дистанция, темп и карта маршрута.',
    screens: [['run-home', 'Цель и история тренировок'], ['run-live', 'Экран пробежки']],
    board: [503, -407, 250, 315], fan: true,
  },
  {
    name: 'BORK & Яндекс Станция', type: 'Мобильный шот',
    description: 'Концепт мобильной панели управления устройством. На одном экране собраны часы, таймер, температура, влажность, яркость и управление музыкой.',
    screens: [['bork', 'Панель управления']],
    board: [320, 565, 245, 310],
  },
  {
    name: 'Счётчик КБЖУ', type: 'Продуктовый дизайн · Яндекс Лавка',
    description: 'Концепт для тех, кто хочет следить за рационом без ручного подсчёта. Дневник показывает баланс КБЖУ, а Лавка AI распознаёт блюдо по фото и предлагает продукты под дневную цель. Рекомендации можно сразу добавить в корзину. Гипотеза — упростить выбор еды и повысить возвращаемость.',
    screens: [
      ['lavka-diary', 'Дневник питания и баланс КБЖУ'],
      ['lavka-assistant', 'Помощник Лавка AI'],
      ['lavka-photo', 'Фото блюда'],
      ['lavka-result', 'Результат распознавания и КБЖУ'],
    ],
    board: [1030, 135, 250, 330], fan: true,
  },
  {
    name: 'Магазин брелков', type: 'Мобильный шот',
    description: 'Мобильная витрина коллекции обвесов. Анимированная карусель помогает быстро сравнить персонажей, а карточка товара показывает детали, цену и позволяет добавить обвес в корзину.',
    screens: [
      ['smeshariki-prototype', 'Запись прототипа карусели', 'video'],
      ['smeshariki-hedgehog', 'Карточка товара «Ёжик»'],
    ],
    board: [812, -259, 250, 330], fan: true,
  },
  {
    name: 'Социальный календарь', type: 'Коммуникационный дизайн',
    screens: Array.from({ length: 8 }, (_, i) => {
      const slide = i + 3;
      return ['communication-' + String(slide).padStart(2, '0'), 'Слайд ' + slide];
    }),
    board: [52, -269, 355, 222], fan: true, presentation: true,
  },
  {
    name: 'Авитоша', type: 'Продуктовый дизайн · Голосовой помощник',
    description: 'Тоша — концепт голосового помощника для Авито. Он ведёт продавца по шагам: подсказывает, как сфотографировать товар, помогает написать объявление и предлагает цену с опорой на похожие предложения. При поиске товаров Тоша подбирает варианты с учётом предпочтений пользователя.',
    screens: [['avitosha-transparent', 'Авитоша меняет цвета', 'gif']],
    board: [104, 575, 224, 224],
  },
  {
    name: 'Музыкальный квиз', type: 'Геймдизайн · Яндекс Музыка',
    description: 'Квиз на знание музыки. Игрок слушает фрагмент, выбирает или вводит ответ, а в конце видит результат и заработанные баллы.',
    screens: [
      ['music-quiz-1', 'Вопрос с вариантами ответа'],
      ['music-quiz-2', 'Вопрос с вводом ответа'],
      ['music-quiz-3', 'Результат квиза'],
    ],
    board: [1375, 328, 255, 340], fan: true,
  },
  {
    name: 'Брендинг квиза', type: 'Коммуникационный дизайн · Яндекс Музыка',
    description: 'Серия афиш для музыкального квиза. Яркие формы, крупная типографика и короткие вопросы приглашают угадать трек, а QR-код ведёт к игре.',
    screens: [
      ['music-brand-1', 'Афиша «Да ты музыкальный знаток!»'],
      ['music-brand-2', 'Афиша «Узнаешь любимый трек?»'],
      ['music-brand-3', 'Афиша «Угадай мелодию»'],
    ],
    board: [1700, 410, 285, 340], fan: true,
  },
];

const board = document.querySelector('#board');
const viewport = document.querySelector('#viewport');
const minus = document.querySelector('#minus');
const plus = document.querySelector('#plus');
const scene = board.querySelector('.portrait-scene');

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content) node.textContent = content;
  return node;
}

function animatedText(className, text, initialDelay, interval) {
  const label = element('span', className);
  let delay = initialDelay;
  for (const word of text.split(/(\s+)/)) {
    if (!word) continue;
    if (/^\s+$/.test(word)) {
      label.append(word);
      continue;
    }
    const group = element('span', 'tile-word');
    for (const character of word) {
      const letter = element('span', 'tile-letter', character);
      letter.style.setProperty('--letter-delay', delay + 'ms');
      delay += interval;
      group.append(letter);
    }
    label.append(group);
  }
  return label;
}

function screenImage([name, caption, kind], lazy = true) {
  if (kind === 'video') {
    const video = element('video');
    video.src = 'assets/' + name + '.mp4';
    video.poster = 'assets/' + name + '.webp';
    video.setAttribute('aria-label', caption);
    video.autoplay = true;
    video.loop = true;
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.preload = 'auto';
    return video;
  }
  const image = element('img');
  image.src = 'assets/' + name + (kind === 'gif' ? '.gif' : '.webp');
  image.alt = caption;
  image.loading = lazy ? 'lazy' : 'eager';
  image.decoding = 'async';
  image.draggable = false;
  return image;
}

function addFan(tile, screens, presentation) {
  const fan = element('span', 'screen-fan');
  const cards = screens.map((screen, index) => {
    const image = screenImage(screen, false);
    image.dataset.screen = index;
    fan.append(image);
    return image;
  });
  let active = 0;
  function select(index) {
    active = (index + cards.length) % cards.length;
    cards.forEach((card, position) => {
      const distance = (position - active + cards.length) % cards.length;
      if (presentation) {
        card.dataset.slot = distance === 0 ? 'front' : distance === 1 ? 'below'
          : distance === cards.length - 1 ? 'above' : 'back';
      } else {
        card.dataset.slot = ['front', 'right', 'back', 'left'][distance];
      }
    });
  }
  select(0);
  tile.append(fan);
  if (presentation) {
    const dialog = document.querySelector('#slide-viewer');
    const slide = dialog.querySelector('img');
    const counter = dialog.querySelector('output');
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    function showSlide(index) {
      select(index);
      const [asset, label] = screens[active];
      slide.src = 'assets/' + asset + '.webp';
      slide.alt = label;
      counter.value = (active + 1) + ' / ' + screens.length;
    }
    dialog.querySelector('[data-slide="previous"]').onclick = () => showSlide(active - 1);
    dialog.querySelector('[data-slide="next"]').onclick = () => showSlide(active + 1);
    slide.onclick = () => showSlide(active + 1);
    dialog.addEventListener('keydown', event => {
      const directions = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 };
      if (!(event.key in directions)) return;
      event.preventDefault();
      showSlide(active + directions[event.key]);
    });
    setInterval(() => {
      if (!document.hidden && !dialog.open && !focusedTile && !drag && !reducedMotion.matches) select(active + 1);
    }, 2400);
    return () => {
      showSlide(active);
      dialog.showModal();
    };
  }
  tile.addEventListener('keydown', event => {
    if (tile.getAttribute('aria-pressed') !== 'true') return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    event.stopPropagation();
    select(active + (event.key === 'ArrowRight' ? 1 : -1));
  });
  return event => {
    if (tile.getAttribute('aria-pressed') !== 'true') {
      focusProject(tile);
      return;
    }
    const card = event.target.closest('[data-screen]');
    select(card && Number(card.dataset.screen) !== active ? Number(card.dataset.screen) : active + 1);
  };
}

projects.forEach((project, index) => {
  const [x,y,width,height] = project.board;
  const previews = project.preview ?? [0];
  const tile = element('button', 'tile tile-' + index + (project.presentation ? ' presentation-tile' : ''));
  tile.style.cssText = 'left:' + x + 'px;top:' + y + 'px;--tw:' + width + 'px;--th:' + height + 'px';
  const openProject = project.fan ? addFan(tile, project.screens, project.presentation) : () => focusProject(tile);
  if (!project.fan) previews.forEach(i => tile.append(screenImage(project.screens[i], false)));
  tile.append(
    animatedText('tile-category', project.type, 110, 17),
    animatedText('tile-label', project.name, 290, 19),
  );
  if (project.description) tile.append(animatedText('tile-description', project.description, 510, 8));
  tile.setAttribute('aria-pressed', 'false');
  tile.setAttribute('aria-label', (project.presentation ? 'Открыть презентацию «' : 'Приблизить проект «') + project.name + '»');
  if (project.presentation) tile.setAttribute('aria-haspopup', 'dialog');
  tile.addEventListener('focus', () => {
    if (!tile.matches(':focus-visible')) return;
    const visible = viewport.getBoundingClientRect();
    const card = tile.getBoundingClientRect();
    if (card.right < visible.left + 50 || card.left > visible.right - 50 ||
        card.bottom < visible.top + 50 || card.top > visible.bottom - 50) {
      offsetX += viewport.clientWidth / 2 - (card.left + card.width / 2 - visible.left);
      offsetY += viewport.clientHeight / 2 - (card.top + card.height / 2 - visible.top);
      draw();
    }
  });
  tile.addEventListener('click', openProject);
  board.append(tile);

});

const opticalTiles = [...board.querySelectorAll('.tile')];
const colorChannels = opticalTiles.map((tile, index) => {
  const filter = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
  filter.id = 'crt-color-' + index;
  filter.setAttribute('x', '-35%');
  filter.setAttribute('y', '-15%');
  filter.setAttribute('width', '170%');
  filter.setAttribute('height', '130%');
  filter.setAttribute('color-interpolation-filters', 'sRGB');
  filter.innerHTML = `
    <feColorMatrix in="SourceGraphic" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="red"/>
    <feColorMatrix in="SourceGraphic" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="green"/>
    <feColorMatrix in="SourceGraphic" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="blue"/>
    <feOffset in="red" result="shiftedRed"/>
    <feOffset in="blue" result="shiftedBlue"/>
    <feBlend in="shiftedRed" in2="green" mode="screen" result="redGreen"/>
    <feBlend in="redGreen" in2="shiftedBlue" mode="screen" result="spectrum"/>
    <feGaussianBlur in="spectrum" stdDeviation="0"/>
  `;
  document.querySelector('.screen-optics defs').append(filter);
  return {
    filter,
    red: filter.querySelector('[in="red"]'),
    blue: filter.querySelector('[in="blue"]'),
    blur: filter.lastElementChild,
    images: [...tile.querySelectorAll('img, video')],
  };
});
let offsetX, offsetY, scale, drag = null, suppressClick = false;

function applyScreenDepth() {
  const halfWidth = viewport.clientWidth / 2;
  const halfHeight = viewport.clientHeight / 2;
  for (const [index, tile] of opticalTiles.entries()) {
    const x = (offsetX + (tile.offsetLeft + tile.offsetWidth / 2) * scale - halfWidth) / halfWidth;
    const y = (offsetY + (tile.offsetTop + tile.offsetHeight / 2) * scale - halfHeight) / halfHeight;
    const horizontalEdge = Math.min(1, Math.max(0, (Math.abs(x) - .2) / .8));
    const verticalEdge = Math.min(1, Math.max(0, (Math.abs(y) - .26) / .74));
    const depth = Math.max(horizontalEdge, verticalEdge * .72);
    tile.style.setProperty('--screen-yaw', (Math.sign(x) * horizontalEdge * 35) + 'deg');
    tile.style.setProperty('--screen-pitch', (-Math.sign(y) * verticalEdge * 19) + 'deg');
    tile.style.setProperty('--screen-depth', (-depth * 150) + 'px');
    tile.style.setProperty('--screen-light', String(1 - depth * .21));
    const imageReach = Math.abs(x) + tile.offsetWidth * scale * .32 / halfWidth;
    const edgeStrength = Math.min(1, Math.max(0, (imageReach - .66) / .34));
    const shift = Math.min(34, tile.offsetWidth * .12) * edgeStrength;
    const fringeX = -Math.sign(x) * shift;
    const { filter, red, blue, blur, images } = colorChannels[index];
    const visibleFringe = shift > .2;
    if (visibleFringe) {
      red.setAttribute('dx', fringeX.toFixed(2));
      blue.setAttribute('dx', (-fringeX * 1.15).toFixed(2));
      blur.setAttribute('stdDeviation', (shift * .31).toFixed(2) + ' .35');
    }
    for (const image of images) image.style.filter = visibleFringe ? 'url(#' + filter.id + ') drop-shadow(' + (fringeX * .32).toFixed(2) + 'px 0 5px #ff492e75) drop-shadow(' + (-fringeX * .32).toFixed(2) + 'px 0 6px #276dff80)' : '';
  }
}
function draw() {
  const boardRight = Math.max(1360, ...opticalTiles.map(tile => tile.offsetLeft + tile.offsetWidth));
  offsetX = Math.max(24 - boardRight * scale, Math.min(viewport.clientWidth - 24, offsetX));
  const boardTop = Math.min(0, ...opticalTiles.map(tile => tile.offsetTop));
  const boardBottom = Math.max(930, ...opticalTiles.map(tile => tile.offsetTop + tile.offsetHeight));
  offsetY = Math.max(24 - boardBottom * scale, Math.min(viewport.clientHeight - 24 - boardTop * scale, offsetY));
  board.style.transform = 'translate(' + offsetX + 'px,' + offsetY + 'px) scale(' + scale + ')';
  applyScreenDepth();
  minus.disabled = scale <= .2;
  plus.disabled = scale >= 4;
}
let focusedTile = null;
let previousCamera = null;
let cameraAnimation = 0;

function clearProjectFocus() {
  cancelAnimationFrame(cameraAnimation);
  focusedTile?.setAttribute('aria-pressed', 'false');
  focusedTile = null;
  previousCamera = null;
  viewport.classList.remove('project-view');
}

function moveCamera(target, bounce = false) {
  cancelAnimationFrame(cameraAnimation);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    ({ x: offsetX, y: offsetY, scale } = target);
    draw();
    return;
  }
  const start = { x: offsetX, y: offsetY, scale };
  const time = performance.now();
  function step(now) {
    const elapsed = Math.min(1, (now - time) / (bounce ? 570 : 440));
    const remaining = elapsed - 1;
    const progress = bounce ? 1 + 2.15 * remaining ** 3 + 1.15 * remaining ** 2
      : 1 + remaining ** 3;
    offsetX = start.x + (target.x - start.x) * progress;
    offsetY = start.y + (target.y - start.y) * progress;
    scale = start.scale + (target.scale - start.scale) * progress;
    draw();
    if (elapsed < 1) cameraAnimation = requestAnimationFrame(step);
  }
  cameraAnimation = requestAnimationFrame(step);
}

function focusProject(tile) {
  if (focusedTile === tile) return;
  previousCamera ??= { x: offsetX, y: offsetY, scale };
  focusedTile?.setAttribute('aria-pressed', 'false');
  focusedTile = tile;
  tile.setAttribute('aria-pressed', 'true');
  viewport.classList.add('project-view');
  const targetScale = Math.min(4, (viewport.clientWidth - 60) / tile.offsetWidth,
    (viewport.clientHeight - 90) / (tile.offsetHeight + 175));
  tile.style.setProperty('--description-width', Math.min(380, (viewport.clientWidth - 44) / targetScale) + 'px');
  moveCamera({
    x: viewport.clientWidth / 2 - (tile.offsetLeft + tile.offsetWidth / 2) * targetScale,
    y: (viewport.clientHeight - 40) / 2 - (tile.offsetTop + tile.offsetHeight / 2 + 19) * targetScale,
    scale: targetScale,
  }, true);
}

function leaveProjectFocus() {
  if (!previousCamera) return;
  const target = previousCamera;
  clearProjectFocus();
  moveCamera(target);
}

viewport.addEventListener('click', event => {
  if (!focusedTile || event.target.closest('.tile')) return;
  const targetScale = Math.max(.2, scale * .85);
  if (targetScale === scale) return;
  const centerX = focusedTile.offsetLeft + focusedTile.offsetWidth / 2;
  const centerY = focusedTile.offsetTop + focusedTile.offsetHeight / 2;
  clearProjectFocus();
  moveCamera({
    x: offsetX + centerX * (scale - targetScale),
    y: offsetY + centerY * (scale - targetScale),
    scale: targetScale,
  });
});
viewport.addEventListener('keydown', event => {
  if (event.key === 'Escape') leaveProjectFocus();
});

function frameRegion(left, top, width, height, padding, maxScale = Infinity) {
  scale = Math.min((viewport.clientWidth - padding) / width, (viewport.clientHeight - padding) / height, maxScale);
  offsetX = viewport.clientWidth / 2 - (left + width / 2) * scale;
  offsetY = viewport.clientHeight / 2 - (top + height / 2) * scale;
  draw();
}
function reset() {
  clearProjectFocus();
  const maxScale = viewport.clientWidth > 720 ? viewport.clientWidth / 1090 : Infinity;
  frameRegion(scene.offsetLeft, scene.offsetTop, scene.offsetWidth, scene.offsetHeight, 28, maxScale);
}
function showOverview() {
  clearProjectFocus();
  const regions = [scene, ...opticalTiles];
  const left = Math.min(...regions.map(node => node.offsetLeft));
  const top = Math.min(...regions.map(node => node.offsetTop));
  const right = Math.max(...regions.map(node => node.offsetLeft + node.offsetWidth));
  const bottom = Math.max(...regions.map(node => node.offsetTop + node.offsetHeight));
  frameRegion(left, top, right - left, bottom - top, 36);
}
function zoom(factor, x = viewport.clientWidth / 2, y = viewport.clientHeight / 2) {
  cancelAnimationFrame(cameraAnimation);
  const newScale = Math.min(4, Math.max(.2, scale * factor));
  if (newScale === scale) return;
  offsetX = x - (x - offsetX) * newScale / scale;
  offsetY = y - (y - offsetY) * newScale / scale;
  scale = newScale;
  draw();
}

function zoomAtPointer(factor, event) {
  const bounds = viewport.getBoundingClientRect();
  const x = Number.isFinite(event.clientX) ? event.clientX - bounds.left : undefined;
  const y = Number.isFinite(event.clientY) ? event.clientY - bounds.top : undefined;
  zoom(factor, x, y);
}

let trackpadGestureScale = null;
viewport.addEventListener('wheel', event => {
  event.preventDefault();
  if (trackpadGestureScale !== null || !event.deltaY) return;
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.clientHeight : 1;
  const delta = Math.max(-180, Math.min(180, event.deltaY * unit));
  zoomAtPointer(Math.exp(-delta * (event.ctrlKey ? .009 : .0018)), event);
}, { passive: false });

// Safari exposes native trackpad pinch through gesture events.
viewport.addEventListener('gesturestart', event => {
  event.preventDefault();
  trackpadGestureScale = 1;
}, { passive: false });
viewport.addEventListener('gesturechange', event => {
  if (trackpadGestureScale === null) return;
  event.preventDefault();
  if (!Number.isFinite(event.scale) || event.scale <= 0) return;
  zoomAtPointer(event.scale / trackpadGestureScale, event);
  trackpadGestureScale = event.scale;
}, { passive: false });
window.addEventListener('gestureend', () => { trackpadGestureScale = null; });
minus.addEventListener('click', () => zoom(1 / 1.15));
plus.addEventListener('click', () => zoom(1.15));
document.querySelector('#reset').addEventListener('click', reset);
document.querySelector('#overview').addEventListener('click', showOverview);
viewport.addEventListener('keydown', event => {
  if (event.target !== viewport) return;
  const moves = { ArrowLeft:[56,0], ArrowRight:[-56,0], ArrowUp:[0,56], ArrowDown:[0,-56] };
  const move = moves[event.key];
  if (!move) return;
  event.preventDefault();
  offsetX += move[0];
  offsetY += move[1];
  draw();
});
viewport.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0) return;
  suppressClick = false;
  if (event.target.closest('.portrait-contact')) return;
  drag = { id:event.pointerId, x:event.clientX, y:event.clientY, offsetX, offsetY, moved:false };
});
viewport.addEventListener('pointermove', event => {
  if (!drag || drag.id !== event.pointerId) return;
  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  if (!drag.moved && Math.hypot(dx,dy) < 7) return;
  if (!drag.moved) {
    cancelAnimationFrame(cameraAnimation);
    drag.offsetX = offsetX;
    drag.offsetY = offsetY;
    drag.moved = true;
    viewport.setPointerCapture(event.pointerId);
    viewport.classList.add('dragging');
  }
  offsetX = drag.offsetX + dx;
  offsetY = drag.offsetY + dy;
  draw();
});
function endDrag(event) {
  if (!drag || event.pointerId !== drag.id) return;
  suppressClick = drag.moved;
  drag = null;
  viewport.classList.remove('dragging');
}
window.addEventListener('pointerup', endDrag);
window.addEventListener('pointercancel', endDrag);
viewport.addEventListener('click', event => {
  if (!suppressClick || event.detail === 0) return;
  event.preventDefault();
  event.stopPropagation();
  suppressClick = false;
}, true);
window.addEventListener('resize', reset);
reset();
