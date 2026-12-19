(()=>{'use strict';
const REWARD_KEY='studywise_rewards_v1',PROFILE_KEY='studywise_profile_v1';
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const write=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const reward=()=>read(REWARD_KEY,{coins:0,claimed:[]});
const prof=()=>read(PROFILE_KEY,{name:'Student',xp:0});
const courses=[['NETWISE','netwise',5,'netwise.html','🌐'],['COMPWISE','compwise',5,'compwise.html','🖥️'],['WEBWISE','webwise',6,'webwise.html','💻'],['PYWISE','pywise',4,'pywise.html','🐍'],['IslamWise','islamwise',7,'islamwise.html','🕌']];
const progress=()=>{let r=reward(),out={};courses.forEach(([n,k,total])=>{let claimed=(r.claimed||[]).filter(x=>x.startsWith('chapter:'+k+':')).length;let stored=read(k,[]);out[k]=Math.min(total,Math.max(claimed,Array.isArray(stored)?stored.length:0))});return out};
const xpLevel=x=>1+Math.floor((x||0)/250);
const page=location.pathname.split('/').pop()||'index.html';
function nav(){
 const active=page==='index.html'?'home':page.replace('.html','');
 const bar=document.createElement('header');bar.className='sw-globalbar';bar.innerHTML=`<a class="sw-brand" href="index.html">Study<span>Wise</span></a><div class="sw-globalstats"><span class="sw-statpill">🪙 <b id="sw-global-coins">0</b></span><span class="sw-statpill">✦ Lv. <b id="sw-global-level">1</b> · <b id="sw-global-xp">0</b> XP</span></div>`;
 const n=document.createElement('nav');n.className='sw-globalnav';n.setAttribute('aria-label','Main navigation');
 [['Home','index.html','home'],['Courses','index.html','courses'],['Achievements','achievements.html','achievements'],['Shop','index.html?openShop=1','shop'],['Avatar','avatar.html','avatar'],['Profile','index.html?openProfile=1','profile'],['Settings','index.html?openProfile=1','settings']].forEach(([label,url,key])=>{let a=document.createElement('a');a.textContent=label;a.href=url;if(key===active||(key==='courses'&&courses.some(c=>c[3]===page)))a.setAttribute('aria-current','page');if(url.startsWith('#'))a.addEventListener('click',e=>{e.preventDefault();if(key==='shop'){document.getElementById('sw-open')?.click()}else if(key==='profile'){document.getElementById('sw-profile-open')?.click()}else if(key==='settings'){document.getElementById('sw-profile-open')?.click()}});n.append(a)});
 document.body.prepend(n);document.body.prepend(bar);
 const update=()=>{let r=reward(),p=prof();document.getElementById('sw-global-coins').textContent=r.coins||0;document.getElementById('sw-global-level').textContent=xpLevel(p.xp);document.getElementById('sw-global-xp').textContent=p.xp||0};update();window.addEventListener('storage',update);
}
function dashboard(){
 if(page!=='index.html')return;
 const main=document.querySelector('main');if(!main)return;
 const p=prof(),r=reward(),pr=progress(),xp=p.xp||0,lev=xpLevel(xp),next=(lev*250),pct=Math.round((xp%250)/250*100);
 const hero=document.createElement('section');hero.className='sw-hero';hero.innerHTML=`<h1>Welcome back, ${escapeHTML(p.name||'Student')}.</h1><p>Your next level is within reach. Keep learning, earn rewards, and build your StudyWise journey.</p><div class="sw-meter"><i style="width:${pct}%"></i></div><small class="sw-muted">Level ${lev} · ${xp%250} / 250 XP to Level ${lev+1} · ${r.coins||0} coins</small>`;
 main.insertBefore(hero,main.children[1]||null);
}
function escapeHTML(x){return String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
const achievements=()=>{
 const pr=progress(),r=reward(),a=[];
 courses.forEach(([name,key,total,,icon])=>a.push({id:'graduate-'+key,title:name+' Graduate',desc:`Complete all ${total} ${key==='islamwise'?'lessons':'chapters'} in ${name}.`,icon,done:pr[key]>=total,progress:`${pr[key]} / ${total} complete`,reward:'Course graduate badge'}));
 const claimed=r.claimed||[],correct=claimed.filter(x=>x.startsWith('answer:')).length,quizzes=claimed.filter(x=>x.startsWith('quiz:')).length,perfect=claimed.filter(x=>x.startsWith('perfect:')).length;
 a.push({id:'first-answer',title:'First Steps',desc:'Answer your first question correctly.',icon:'✦',done:correct>=1,progress:`${Math.min(correct,1)} / 1`,reward:'25 coins'});
 a.push({id:'curious-mind',title:'Curious Mind',desc:'Answer 25 questions correctly.',icon:'📖',done:correct>=25,progress:`${Math.min(correct,25)} / 25`,reward:'75 coins'});
 a.push({id:'quiz-finisher',title:'Quiz Finisher',desc:'Complete 5 quizzes.',icon:'🏅',done:quizzes>=5,progress:`${Math.min(quizzes,5)} / 5`,reward:'50 coins'});
 a.push({id:'perfect-scholar',title:'Perfect Scholar',desc:'Earn 3 perfect quiz results.',icon:'⭐',done:perfect>=3,progress:`${Math.min(perfect,3)} / 3`,reward:'100 coins'});
 a.push({id:'level-five',title:'Rising Scholar',desc:'Reach Level 5.',icon:'⬆',done:xpLevel(prof().xp)>=5,progress:`Level ${xpLevel(prof().xp)} / 5`,reward:'Profile showcase title'});
 return a;
};
function achievementsPage(){
 if(page!=='achievements.html')return;
 const main=document.querySelector('main')||document.body;main.innerHTML=`<section class="sw-hero"><h1>Achievements</h1><p>Every milestone tells part of your learning story. Your earlier course progress is included automatically.</p><div id="sw-ach-summary" class="sw-muted"></div></section><div class="sw-ach-grid" id="sw-ach-grid"></div>`;
 const all=achievements(),done=all.filter(a=>a.done).length;document.getElementById('sw-ach-summary').textContent=`${done} of ${all.length} achievements unlocked`;
 document.getElementById('sw-ach-grid').innerHTML=all.map(a=>`<article class="sw-ach ${a.done?'unlocked':''}"><div class="sw-ach-icon">${a.icon}</div><h3>${escapeHTML(a.title)}</h3><p>${escapeHTML(a.desc)}</p><p style="margin-top:8px">${escapeHTML(a.progress)}</p><p style="margin-top:5px">Reward: ${escapeHTML(a.reward)}</p><div class="sw-ach-state">${a.done?'✓ UNLOCKED':'🔒 LOCKED'}</div></article>`).join('');
}
const avatars=[
 {id:'male-brown',name:'Men’s Kurdish — Brown',gender:'male',file:'male-brown.png',desc:'Traditional brown shal u shepik with patterned sash and headwrap.'},
 {id:'male-green',name:'Men’s Kurdish — Green',gender:'male',file:'male-green.png',desc:'Green traditional Kurdish outfit with woven waist detail.'},
 {id:'male-blue',name:'Men’s Kurdish — Blue',gender:'male',file:'male-blue.png',desc:'Deep blue traditional Kurdish clothing and matching headwear.'},
 {id:'male-burgundy',name:'Men’s Kurdish — Burgundy',gender:'male',file:'male-burgundy.png',desc:'Burgundy traditional outfit with coordinated fabric details.'},
 {id:'female-red',name:'Women’s Kurdish — Red',gender:'female',file:'female-red.png',desc:'Red embroidered Kurdish dress with traditional accessories.'},
 {id:'female-green',name:'Women’s Kurdish — Green',gender:'female',file:'female-green.png',desc:'Green ornate Kurdish dress with gold embroidery.'},
 {id:'female-blue',name:'Women’s Kurdish — Blue',gender:'female',file:'female-blue.png',desc:'Blue traditional dress with detailed embroidery.'},
 {id:'female-purple',name:'Women’s Kurdish — Purple',gender:'female',file:'female-purple.png',desc:'Purple traditional dress with gold decorative details.'}
];
function avatarPage(){
 if(page!=='avatar.html')return;
 const r=reward(),look=r.avatarLook||{id:'male-brown'},chosen=avatars.find(a=>a.id===look.id)||avatars[0];
 const main=document.querySelector('main')||document.body;main.innerHTML=`<section class="sw-hero"><h1>Avatar Studio</h1><p>Choose your character style. All illustrated Kurdish outfits are free for every learner.</p></section><div class="sw-avatar-layout"><section class="sw-avatar-stage"><img id="sw-avatar-large" src="assets/avatars/${chosen.file}" alt="${chosen.name}"><div class="sw-avatar-name" id="sw-avatar-caption">${escapeHTML(chosen.name)}</div><p class="sw-muted">Kurdish wardrobe · Free for everyone</p></section><section><h2 class="sw-section-title">Traditional Kurdish wardrobe</h2><p class="sw-muted">Choose a character style to see compatible outfits. Your selection is saved automatically.</p><div class="sw-avatar-options" id="sw-avatar-options"></div><p class="sw-muted" style="margin-top:15px">The supplied artwork depicts complete character outfits. Face, hairstyle, clothing and accessories are not yet independently layered in this package.</p></section></div>`;
 const list=document.getElementById('sw-avatar-options');
 const render=gender=>{list.innerHTML=avatars.filter(a=>a.gender===gender).map(a=>`<article class="sw-avatar-option ${a.id===look.id?'selected':''}"><img src="assets/avatars/${a.file}" alt="${escapeHTML(a.name)}"><strong>${escapeHTML(a.name)}</strong><small>${escapeHTML(a.desc)}</small><button class="sw-primary" data-avatar="${a.id}">${a.id===look.id?'Equipped':'Equip · Free'}</button></article>`).join('');list.querySelectorAll('[data-avatar]').forEach(b=>b.onclick=()=>{let x=avatars.find(a=>a.id===b.dataset.avatar),rr=reward();rr.avatarLook={id:x.id};write(REWARD_KEY,rr);document.getElementById('sw-avatar-large').src='assets/avatars/'+x.file;document.getElementById('sw-avatar-large').alt=x.name;document.getElementById('sw-avatar-caption').textContent=x.name;render(x.gender)})};
 const gender=chosen.gender;const switcher=document.createElement('div');switcher.style.cssText='display:flex;gap:8px;margin:0 0 12px';switcher.innerHTML='<button class="sw-primary" data-g="male">Men’s styles</button><button class="sw-primary" data-g="female">Women’s styles</button>';list.before(switcher);switcher.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>render(b.dataset.g));render(gender);
}
function pageEnhance(){
 const main=document.querySelector('main');
 if(main && !['avatar.html','achievements.html'].includes(page)){
  const foot=document.createElement('div');foot.className='sw-muted';foot.style.cssText='text-align:center;margin:28px auto 8px;font-size:12px';foot.textContent='StudyWise · Learn · Level Up · Achieve';main.append(foot);
 }
}
function applySavedAppearance(){
 const r=reward(),themes={
 midnight:['#0a1128','#121c3d','#e6ecff','#9fb0da','#38d9f5','#a78bfa','#26345f'],
 ocean:['#071b35','#10345a','#e4f3ff','#9fc7e8','#42c8ff','#3478e8','#24527c'],
 galaxy:['#160d2d','#2a1948','#f2eaff','#c0a9df','#d58cff','#7b61ff','#513779'],
 forest:['#0b211b','#143b2e','#e6fff2','#a8d7bf','#58e0a3','#b5df62','#28634a'],
 sunset:['#2b1420','#4a2430','#fff0e6','#e8b8a5','#ff9b62','#ff5d86','#75404b'],
 rose:['#291522','#48253a','#ffedf5','#e2b7cb','#ff8fc5','#c084fc','#75405e'],
 cyber:['#100b20','#21163b','#f7edff','#c9b6e8','#f0ff42','#ff48c4','#61428a'],
 arctic:['#10202a','#1b3542','#effcff','#b5d4dc','#83f1f2','#80aaff','#3a6878'],
 emerald:['#071f1d','#103c36','#e5fff9','#a3d8cb','#4fffc1','#00b894','#236b5b'],
 royal:['#160d28','#2b1b49','#f5edff','#c8b5e5','#bb8cff','#f1a7ff','#63458c'],
 cherry:['#260d19','#48172b','#fff0f4','#e8b2c2','#ff6b9a','#ffb86b','#79334f'],
 gold:['#241b0b','#423217','#fff8e5','#e2cf9c','#ffd166','#f4a261','#715525'],
 lava:['#230d0a','#421b14','#fff0e9','#e7b3a4','#ff784f','#ffc145','#743526'],
 mint:['#0c2424','#17413d','#eafff9','#b1e0d5','#73fbd3','#a3f7bf','#34766b'],
 copper:['#211710','#3e2a1d','#fff3e7','#d9b99b','#e7a66a','#b86b42','#6b4931'],
 aurora:['#071b2a','#102e40','#eaffff','#a9d5db','#62f5c4','#b18cff','#2c6570'],
 mono:['#111318','#20242b','#f1f3f5','#aab2bd','#d9e0e8','#8793a2','#3b424d'],
 space:['#090d1d','#151d38','#eef2ff','#aab7df','#79a8ff','#9b7bff','#34436d']
 };
 const palette=themes[r.theme]||themes.midnight,rootEl=document.documentElement;
 ['--sw-bg','--sw-panel','--sw-text','--sw-muted','--sw-a','--sw-b','--sw-border'].forEach((k,i)=>rootEl.style.setProperty(k,palette[i]));
 const stacks={system:'"SW Inter",sans-serif',rounded:'"SW Comfortaa",sans-serif',classic:'"SW EB Garamond",serif',book:'"SW Roboto Slab",serif',mono:'"SW Cousine",monospace',humanist:'"SW Cabin",sans-serif',compact:'"SW Lato",sans-serif',verdana:'"SW Clear Sans",sans-serif',editorial:'"SW EB Garamond",serif',impact:'"SW Lato",sans-serif',hand:'"SW Comic Neue",cursive',terminal:'"SW Cousine",monospace',cooper:'"SW Comfortaa",sans-serif',titan:'"SW Lato",sans-serif',fredoka:'"SW Comfortaa",sans-serif',baloo:'"SW Comic Neue",cursive',bungee:'"SW Lato",sans-serif',righteous:'"SW Cabin",sans-serif',abril:'"SW Roboto Slab",serif',playfair:'"SW EB Garamond",serif',space:'"SW Inter",sans-serif',outfit:'"SW Clear Sans",sans-serif',caveat:'"SW Lobster",cursive',marker:'"SW Comic Neue",cursive',dmmono:'"SW Cousine",monospace'};
 rootEl.style.setProperty('--sw-font',stacks[r.font]||stacks.system);
 rootEl.style.setProperty('--bg',palette[0]);rootEl.style.setProperty('--c',palette[1]);rootEl.style.setProperty('--t',palette[2]);rootEl.style.setProperty('--m',palette[3]);rootEl.style.setProperty('--cy',palette[4]);rootEl.style.setProperty('--pu',palette[5]);rootEl.style.setProperty('--l',palette[6]);
}
function init(){applySavedAppearance();nav();dashboard();achievementsPage();avatarPage();pageEnhance();const q=new URLSearchParams(location.search);if(q.has('openShop'))document.getElementById('sw-open')?.click();if(q.has('openProfile'))document.getElementById('sw-profile-open')?.click()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();