const DESIGN_WIDTH = 1728;
const DESIGN_HEIGHT = 1117;

function scaleStage() {
  const stage = document.querySelector('.stage');
  if (!stage) return;

  // Cover the entire viewport: scale up until BOTH viewport dimensions are covered.
  // This intentionally allows the 1728×1117 design stage to be cropped at the
  // edges instead of leaving any letterbox/white space around the page.
  const scale = Math.max(
    window.innerWidth / DESIGN_WIDTH,
    window.innerHeight / DESIGN_HEIGHT
  );

  stage.style.transform = `scale(${scale})`;
}

const routeData = {
  2: {
    bg: 'https://res.cloudinary.com/p0nchg33/image/upload/v1790447830/line2-bg.webp',
    title: '·二号线 长沙火车西-光达（会展中心）',
    points: [
      '·梅溪湖西-艺术宝地',
      '·橘子洲-伟人合影',
      '·五一广场-商圈中心',
      '·芙蓉广场-娱乐中心'
    ],
    cn: '长沙地铁2号线是长沙首条地铁，标志色为冰蓝色，东西走向。一期2009年开工，2014年4月29日通车，串联梅溪湖、橘子洲、五一广场、长沙南站，在五一广场与1号线换乘，构成长沙地铁十字骨架。',
    en: "Line 2 of Changsha Metro is Changsha's first metro line with ice blue as its symbol color, running east-west. Construction of Phase I started in 2009 and it opened on April 29, 2014. It connects Meixihu, Orange Isle, Wuyi Square and Changsha South Railway Station. It interchanges with Line 1 at Wuyi Square, forming the cross backbone of Changsha Metro."
  },
  3: {
    bg: 'https://res.cloudinary.com/p0nchg33/image/upload/v1790447831/line3-bg.webp',
    title: '·三号线 广生-湘潭北站',
    points: [
      '·侯家塘-白沙古井',
      '·桐溪-桐溪古镇',
      '·长沙火车站-城市门户',
      '·洋湖湿地-生态景观'
    ],
    cn: '长沙地铁3号线标志色酒绿色，呈西南—东北走向。一期2014年开工，2020年6月28日开通，西起山塘，东至广生，串联洋湖、大学城、长沙火车站，可与1、2、4号线换乘，是长沙地铁米字型骨干。',
    en: 'Changsha Metro Line 3 is marked wine green, running southwest-northeast. Construction of Phase I started in 2014 and it opened on June 28, 2020. It stretches from Shantang to Guangsheng, connecting Yanghu, university town and Changsha Railway Station, with transfers to Line 1, 2 and 4, forming part of the metro’s “double cross” backbone.'
  },
  4: {
    bg: 'https://res.cloudinary.com/p0nchg33/image/upload/v1790447831/line4-bg.webp',
    title: '·四号线 白马巷-杜家坪',
    points: [
      '·福元大桥-潇湘风光',
      '·阜埠河-后湖艺术',
      '·荣湾镇-岳麓山下',
      '·湖南大学-岳麓山下'
    ],
    cn: '长沙地铁4号线标志色紫色，呈西北—东南走向。一期2014年底开工，2019年5月26日开通，北起罐子岭，南至杜家坪，串联岳麓山大学城、长沙南站，可与1、2号线换乘，是长沙地铁骨干线路。',
    en: 'Line 4 of Changsha Metro is marked purple, running northwest-southeast. Its Phase I started construction at the end of 2014 and opened on May 26, 2019. It stretches from Guanziling to Dujiaping, connecting Yuelu Mountain University Town and Changsha South Railway Station, with transfers to Line 1 and Line 2 as a key backbone of Changsha Metro network.'
  },
  5: {
    bg: 'https://res.cloudinary.com/p0nchg33/image/upload/v1790447832/line5-bg.webp',
    title: '·五号线 水渡河-毛竹塘',
    points: [
      '·马栏山-湖南广播',
      '·火炬村-汉墓遗址',
      '·万家丽-国际广场'
    ],
    cn: '长沙地铁5号线标志色黄色，呈南北走向。一期2015年开工，2020年6月28日开通，北起水渡河，南至毛竹塘，串联城北片区、雨花核心区，可与2、4号线换乘，分担南北客流压力，完善长沙地铁网络。',
    en: 'Changsha Metro Line 5 is marked yellow and runs north-south. Construction of Phase I started in 2015 and it opened on June 28, 2020. It runs from Shuiduhe to Maozhutang, connecting northern Changsha and the Yuhua core area, with transfers to Lines 2 and 4 and helping complete the city’s north-south metro network.'
  },
  6: {
    bg: 'https://res.cloudinary.com/p0nchg33/image/upload/v1790447833/line6-bg.webp',
    title: '·六号线 谢家桥-黄花机场T2',
    points: [
      '·麓谷公园-公园美景',
      '·文昌阁-民国公馆'
    ],
    cn: '长沙地铁6号线标志色深蓝色，东西走向，是长沙首条直达黄花机场的地铁。2016年开工，2022年6月28日开通，西起谢家桥，东至黄花机场T1T2，串联多所高校与湘雅系列医院，可换乘1至5号线，为长沙跨度最长的地铁骨干线。',
    en: 'Changsha Metro Line 6 is dark blue, running east-west. It is Changsha’s first metro line reaching Huanghua Airport. Construction started in 2016 and it opened on June 28, 2022. It runs from Xiejiaqiao to Huanghua Airport T1T2, connecting universities and Xiangya hospitals, with transfers to Lines 1-5. It is the longest metro trunk line in Changsha.'
  }
};

function textSpan(text) {
  const span = document.createElement('span');
  span.className = 'animate-text';
  span.textContent = text;
  return span;
}

function createNav() {
  const nav = document.createElement('nav');
  nav.className = 'route-nav';
  nav.setAttribute('aria-label', '线路页面导航');
  nav.addEventListener('click', () => {
    window.location.href = 'index.html';
  });

  ['首页全览', '景点选择', '换乘节点', '线路选择', '联系我们'].forEach((label, index) => {
    const item = document.createElement('span');
    item.className = index === 0 ? 'nav-home' : '';
    item.textContent = label;
    nav.appendChild(item);
  });

  return nav;
}

function createRoutePage(line) {
  const stage = document.getElementById('routeStage');
  const content = document.getElementById('routeContent');
  if (!stage || !content) return;

  stage.className = `stage route-stage line${line}`;
  content.innerHTML = '';
  content.appendChild(createNav());

  if (line === 1) {
    const map = document.createElement('img');
    map.className = 'route1-map';
    map.src = 'https://res.cloudinary.com/p0nchg33/image/upload/v1790447831/line1-map.webp';
    map.alt = '';

    const overlay = document.createElement('img');
    overlay.className = 'route1-overlay';
    overlay.src = 'https://res.cloudinary.com/p0nchg33/image/upload/v1790447834/line1-overlay.webp';
    overlay.alt = '一号线线路信息';

    const stations = document.createElement('img');
    stations.className = 'route1-stations';
    stations.src = 'https://res.cloudinary.com/p0nchg33/image/upload/v1790447832/line1-stations.webp';
    stations.alt = '';

    content.append(map, overlay, stations);
    return;
  }

  const data = routeData[line];
  if (!data) {
    window.location.replace('index.html');
    return;
  }

  const bg = document.createElement('img');
  bg.className = 'route-bg';
  bg.src = data.bg;
  bg.alt = '';
  bg.style.animation = 'rasterEnter 1.15s cubic-bezier(0.16, 1, 0.3, 1) 0.15s forwards';
  bg.style.opacity = '0';
  content.appendChild(bg);

  const copy = document.createElement('section');
  copy.className = 'route-copy';

  const title = document.createElement('div');
  title.className = 'route-title';
  title.appendChild(textSpan(data.title));
  copy.appendChild(title);

  const points = document.createElement('div');
  points.className = 'route-points';
  data.points.forEach((point) => {
    const p = document.createElement('p');
    p.appendChild(textSpan(point));
    points.appendChild(p);
  });
  copy.appendChild(points);

  const cn = document.createElement('div');
  cn.className = 'route-body-cn';
  cn.appendChild(textSpan(data.cn));
  copy.appendChild(cn);

  const en = document.createElement('div');
  en.className = 'route-body-en';
  en.appendChild(textSpan(data.en));
  copy.appendChild(en);

  content.appendChild(copy);
}

function bindHomeEffects() {
  document.querySelectorAll('.line-label').forEach((label) => {
    label.addEventListener('pointerdown', () => label.classList.add('pressed'));
    label.addEventListener('pointerup', () => label.classList.remove('pressed'));
    label.addEventListener('pointercancel', () => label.classList.remove('pressed'));
    label.addEventListener('pointerleave', () => label.classList.remove('pressed'));
  });
}

window.addEventListener('resize', scaleStage);
window.addEventListener('load', () => {
  scaleStage();

  const params = new URLSearchParams(window.location.search);
  const line = Number(params.get('line'));

  if (document.getElementById('routeStage')) {
    createRoutePage(line || 1);
  }

  bindHomeEffects();
});
