
const schedule = [
  {date:'元旦', track:'丹东振安国际赛车场'},
  {date:'寒假', track:'河北邯郸赛车场'},
  {date:'寒假', track:'吉林通化国际赛车场'},
  {date:'寒假', track:'广州国际赛车场'},
  {date:'清明节', track:'上海国际赛车场'},
  {date:'五一', track:'金华国际赛车场'},
  {date:'端午', track:'福建厦门国际赛车场'},
  {date:'待定', track:'石家庄国际赛车场'}
].map(match => ({...match, year:2027, status:'upcoming'}));
const replayMatches = [
  {
    year:2026,
    publishedOn:'2026-07-31',
    track:'丹东国际赛车场',
    title:'MFD梦想冰船方程式第一期：丹东国际赛车场',
    href:'https://www.bilibili.com/video/BV1QVGw6sEUK/'
  },
  {
    year:2026,
    publishedOn:'2026-08-20',
    track:'河北国际赛车场',
    title:'MFD梦想冰船方程式第二期：河北国际赛车场',
    href:'https://www.bilibili.com/video/BV1kx8E6AExo/'
  },
  {
    year:2026,
    publishedOn:'2026-10-03',
    track:'内蒙古国际赛车场',
    title:'MFD梦想冰船方程式第三期：内蒙古国际赛车场',
    href:'https://www.bilibili.com/video/BV1VkHY6uE2R/'
  }
].map(match => ({...match, status:'replay'}));
const matchTrack = document.querySelector('#match-track');
const matchViewport = document.querySelector('#match-viewport');
const previousMatchButton = document.querySelector('#match-prev');
const nextMatchButton = document.querySelector('#match-next');
const registrationButton = document.querySelector('#join-registration');
const teamLeaders = [
  {name:'LMB 车队', points:82},
  {name:'凛冬车队', points:37},
  {name:'零界车队', points:36},
  {name:'浪革车队', points:34}
];
const driverLeaders = [
  {name:'小苗', points:61},
  {name:'cilmea', points:25},
  {name:'繁星', points:20},
  {name:'飞飞', points:16},
  {name:'洛白', points:15},
  {name:'小船只', points:15},
  {name:'海森', points:11},
  {name:'东风', points:11},
  {name:'Cookie(曲奇)', points:8},
  {name:'叉斯', points:3},
  {name:'张火山', points:2},
  {name:'羽苍', points:1},
  {name:'小灿', points:1},
  {name:'青柠', points:0},
  {name:'氮碜', points:0},
  {name:'帅酷', points:0},
  {name:'林间', points:0},
  {name:'小王', points:0},
  {name:'MedcAly', points:0},
  {name:'小水', points:0},
  {name:'梨宾', points:0},
  {name:'小蒋', points:0},
  {name:'霜落', points:0},
  {name:'辛月', points:0},
  {name:'Anar', points:0},
  {name:'村东', points:0}
];

const orderedMatches = [
  ...replayMatches.sort((a, b) => a.publishedOn.localeCompare(b.publishedOn)),
  ...schedule
];
const stageByYear = new Map();
matchTrack.innerHTML = orderedMatches.map(match => {
  const stage = (stageByYear.get(match.year) || 0) + 1;
  stageByYear.set(match.year, stage);
  const stageLabel = stage === 1 ? `${match.year}赛季` : `第 ${stage} 站`;
  const dateLabel = match.status === 'upcoming' ? `<span class="match-date">${match.date}</span>` : '';
  const statusLabel = match.status === 'replay' ? '回看比赛' : '未开始';
  const card = `
    <div class="match-card-meta">${dateLabel}
      <span class="match-phase">${stageLabel}</span></div>
    <h3>${match.track}</h3>
    <span class="match-status">${statusLabel}</span>`;
  return match.status === 'replay'
    ? `<a class="match-card" href="${match.href}" target="_blank" rel="noopener noreferrer" aria-label="${match.title}">${card}</a>`
    : `<article class="match-card" data-status="upcoming">${card}</article>`;
}).join('') + `
  <article class="match-card match-coming"><div>
    <div class="match-card-meta"><span class="match-date">MORE</span></div>
    <h3>敬请期待</h3><p>更多赛事信息即将公布</p>
  </div></article>`;
document.querySelector('#home-team-rank').innerHTML = teamLeaders.map(team =>
  `<li><span class="rank-name">${team.name}</span><span class="rank-score">${team.points}</span></li>`).join('');
document.querySelector('#home-driver-rank').innerHTML = driverLeaders
  .sort((a, b) => b.points - a.points)
  .map(driver =>
  `<li><span class="rank-name">${driver.name}</span><span class="rank-score">${driver.points}</span></li>`).join('');

registrationButton.addEventListener('click', () => {
  const reviewInfo = document.createElement('p');
  reviewInfo.className = 'join-review';
  reviewInfo.textContent = '审核群号:1037980632';
  registrationButton.replaceWith(reviewInfo);
});

function updateMatchControls() {
  previousMatchButton.disabled = matchViewport.scrollLeft <= 4;
  nextMatchButton.disabled = matchViewport.scrollLeft + matchViewport.clientWidth >= matchViewport.scrollWidth - 4;
}
previousMatchButton.addEventListener('click', () => {
  const card = matchTrack.querySelector('.match-card');
  if (card) matchViewport.scrollBy({left: -(card.getBoundingClientRect().width + 12), behavior: 'auto'});
});
nextMatchButton.addEventListener('click', () => {
  const card = matchTrack.querySelector('.match-card');
  if (card) matchViewport.scrollBy({left: card.getBoundingClientRect().width + 14, behavior: 'auto'});
});
matchViewport.addEventListener('scroll', updateMatchControls, {passive: true});
window.addEventListener('resize', updateMatchControls);
const firstUpcomingMatch = matchTrack.querySelector('[data-status="upcoming"]');
if (firstUpcomingMatch) matchViewport.scrollLeft = firstUpcomingMatch.offsetLeft - matchTrack.offsetLeft;
updateMatchControls();
