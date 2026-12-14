const $=id=>document.getElementById(id),$$=s=>[...document.querySelectorAll(s)];
const P=new URLSearchParams(location.search),page=document.body.dataset.page;
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const src=x=>x.startsWith('data:')?x:'images/'+x,person=id=>ALL.find(p=>p.id===id);
const err=(id,m)=>{$(id+'Err').textContent=m;return m===''},okEmail=v=>v.includes('@')&&v.includes('.');
const note=(t,good)=>{const n=$('msg');n.textContent=t;n.className='mt-3 fw-semibold '+(good?'text-success':'text-danger')};
const cc=c=>`<div class="dpcard"><a href="course.html?id=${c.id}"><img class="thumb" src="images/${c.img}" alt="${c.title}"></a><div><h5><a class="t" href="course.html?id=${c.id}">${c.title}</a></h5><small>By ${person(c.ins).name} &nbsp; ${c.subs.toLocaleString()} subscribers</small><p class="small text-secondary my-2">${c.desc}</p><button class="btn btn-sm sub" data-id="${c.id}"></button> <small class="ms-2 d-inline-block align-middle">Publish<br><span class="text-secondary">${c.pub}</span></small></div></div>`;
const ic=p=>`<div class="dpcard"><a href="profile.html?id=${p.id}"><img class="thumb" src="${src(p.img)}" alt="${p.name}"></a><div><h5><a class="t" href="profile.html?id=${p.id}">${p.name}</a> <small class="ms-2">⭐ ${p.rate}</small></h5><small>${p.treat} Treatment &nbsp; <span class="cnt" data-id="${p.id}"></span> Followers</small><p class="small text-secondary my-2">${p.bio}</p><a class="btn btn-dp btn-sm" href="chat.html?with=${p.id}">Message</a> <button class="btn btn-sm fol" data-id="${p.id}"></button></div></div>`;
const row=(a,f)=>`<div class="scroller">${a.map(f).join('')}</div>`;
function sync(){const s=get('dpSub',{}),f=get('dpFol',{});
 $$('.sub').forEach(b=>{const on=s[b.dataset.id];b.textContent=on?'Subscribed':'Subscribe';b.className='btn btn-sm sub '+(on?'btn-outline-primary':'btn-dp')});
 $$('.fol').forEach(b=>{const p=person(b.dataset.id),on=f[p.id],i=p.type==='ins';b.textContent=on?(i?'Followed':'Friend added'):(i?'Follow':'Add Friend');b.className='btn btn-sm fol '+(on?'btn-primary':'btn-outline-primary')});
 $$('.cnt').forEach(e=>{const p=person(e.dataset.id);e.textContent=(p.fol+(f[p.id]?1:0)).toLocaleString()})}
document.addEventListener('click',e=>{const b=e.target.closest('.sub,.fol');if(!b)return;const k=b.classList.contains('sub')?'dpSub':'dpFol',o=get(k,{});o[b.dataset.id]=!o[b.dataset.id];set(k,o);sync()});

$('signupForm')?.addEventListener('submit',e=>{e.preventDefault();
 const em=$('email').value.trim(),p=$('pass').value,c=$('confirm').value;let ok=true;
 ok=err('email',okEmail(em)?'':'Email must contain @ and .')&&ok;
 ok=err('pass',p.length>=8?'':'Password must be at least 8 characters')&&ok;
 ok=err('confirm',c===p&&c!==''?'':'Passwords do not match')&&ok;
 if(ok){set('dpUser',{em,p});localStorage.setItem('dpRole',document.querySelector('input[name=role]:checked').value);note('Account created! Redirecting...',true);setTimeout(()=>location.href='setup.html',900)}});
if(P.get('role')==='instructor'&&$('r2'))$('r2').checked=true;
$('signinForm')?.addEventListener('submit',e=>{e.preventDefault();
 const em=$('email').value.trim(),p=$('pass').value;let ok=true;
 ok=err('email',okEmail(em)?'':'Enter a valid email')&&ok;
 ok=err('pass',p.length>=8?'':'Password must be at least 8 characters')&&ok;
 if(!ok)return;const u=get('dpUser',null);
 if(u&&u.em===em&&u.p===p){note('Login successful!',true);setTimeout(()=>location.href='home.html',700)}else note('Incorrect email or password.',false)});
$('contactForm')?.addEventListener('submit',e=>{e.preventDefault();let ok=true;
 ok=err('cname',$('cname').value.trim().length>=3?'':'Enter your full name')&&ok;
 ok=err('cemail',okEmail($('cemail').value.trim())?'':'Enter a valid email')&&ok;
 ok=err('cmessage',$('cmessage').value.trim()?'':'Write a message')&&ok;
 if(ok){note('Thanks! We received your message.',true);e.target.reset()}});

if(page==='index')$('cats').innerHTML=['Programming','Designing','Economy','Math'].map(k=>`<h5 class="mt-4">${k}</h5>`+row(COURSES.filter(c=>c.cat===k),cc)).join('');

if(page==='home'){$('rc').innerHTML=row(COURSES,cc);$('ri').innerHTML=row(INS,ic);
 const tab=t=>{$$('.tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t===t));
  $('sc').hidden=!(t==='home'||t==='courses');$('si').hidden=!(t==='home'||t==='instructors');$('sa').hidden=t!=='ai';
  $$('.scroller').forEach(s=>s.classList.toggle('grid',t!=='home'))};
 $$('.tabs a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();tab(a.dataset.t)}));
 $('q').addEventListener('input',e=>{const v=e.target.value.toLowerCase();$$('.dpcard').forEach(c=>c.style.display=c.textContent.toLowerCase().includes(v)?'':'none')});tab('home')}

if(page==='setup'){let pic='';
 $('photo').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;
  if(f.size>1.5e6)return err('ph','Choose an image under 1.5 MB');err('ph','');
  const r=new FileReader();r.onload=()=>{pic=r.result;$('prev').style.backgroundImage=`url(${pic})`;$('plus').hidden=true};r.readAsDataURL(f)});
 $('setupForm').addEventListener('submit',e=>{e.preventDefault();
  if(!err('nm',$('nm').value.trim().length>=3?'':'Enter your name'))return;
  set('dpProfile',{name:$('nm').value.trim(),bio:$('bio').value.trim(),img:pic});location.href='home.html'})}

if(page==='profile'){const id=P.get('id'),role=localStorage.getItem('dpRole')||'student';let p=person(id);
 if(!p){p={...(role==='instructor'?INS[0]:STU[0])};const s=get('dpProfile',null);if(s){p.name=s.name;if(s.bio)p.bio=s.bio;if(s.img)p.img=s.img}}
 const ins=p.type==='ins',list=ins?COURSES.filter(c=>c.ins===p.id):COURSES.filter(c=>p.done.includes(c.id));
 $('pname').textContent=p.name;$('pimg').src=src(p.img);$('pbio').textContent=p.bio;
 $('badge').hidden=ins;$('pstats').innerHTML=`${p.treat} Treatment &nbsp; &nbsp; <span class="cnt" data-id="${p.id}"></span> ${ins?'Followers':'Friends'} &nbsp; &nbsp; ${ins?'Reviews':'Rate'} ⭐ ${p.rate}`;
 $('pbtn').innerHTML=id?`<a class="btn btn-dk me-2" href="chat.html?with=${p.id}">Message</a><button class="btn fol" data-id="${p.id}"></button>`:'<a class="btn btn-outline-dark" href="setup.html">Edit Profile</a>';
 $('wtitle').textContent=ins?'Work':'Done Courses';$('pc').innerHTML=row(list,cc)}

if(page==='course'){const c=COURSES.find(x=>x.id===P.get('id'))||COURSES[0],i=person(c.ins);
 document.title=c.title+' | DP';
 const L=c.topics.length>7?c.topics:[...c.topics,'Practice session','Review and quiz','Final project','Wrap-up and next steps'],D=[12,15,18,14,16,13,20,17];
 $('cb').innerHTML=`<img src="images/${c.img}" alt=""><div class="flex-grow-1"><h2 class="fw-bold">${c.title} <small class="fs-6 ms-3">⭐ ${c.rate}</small></h2><p class="fw-semibold mb-2">By <a class="t" href="profile.html?id=${i.id}">${i.name}</a> &nbsp;|&nbsp; ${c.subs.toLocaleString()} subscribers</p><p class="text-secondary">${c.desc}</p><p class="small fw-semibold">📅 Published: ${c.pub}</p><button class="btn btn-sm sub" data-id="${c.id}"></button></div><div class="align-self-center"><button id="start" class="btn btn-dp btn-lg">▶ Start Course</button></div>`;
 $('lcount').textContent=L.length+' Lessons';
 $('lessons').innerHTML=L.map((t,n)=>`<div class="lesson border rounded-3 mb-2"><button class="btn w-100 d-flex align-items-center gap-3 p-3" data-bs-toggle="collapse" data-bs-target="#l${n}"><span class="play">▶</span><span class="flex-grow-1 text-start">Lesson ${n+1}: ${t}</span><span class="text-secondary">🕐 ${D[n]} min</span><span>⌄</span></button><div id="l${n}" class="collapse"><p class="px-4 pb-3 text-secondary mb-0">${i.name} walks you through ${t.toLowerCase()} with examples in sign language and captions.</p></div></div>`).join('');
 $('start').addEventListener('click',()=>{bootstrap.Collapse.getOrCreateInstance($('l0')).show();$('lessons').scrollIntoView({behavior:'smooth'})})}

if(page==='chat'){const CT=[...INS,...STU,{id:'zaki',name:'Zaki Ahmed'},{id:'aya',name:'Aya Saher'},{id:'mai',name:'Mai Mohamed'}];
 let cur=CT.some(x=>x.id===P.get('with'))?P.get('with'):CT[0].id;
 const av=p=>p.img?`<img class="av" src="${src(p.img)}" alt="">`:`<span class="av">${p.name[0]}</span>`,key=()=>'dpChat_'+cur,
  msgs=()=>get(key(),[{t:'Hi! How can I help you?',me:false}]);
 function draw(){const p=CT.find(x=>x.id===cur);
  $('list').innerHTML=CT.map(x=>`<div class="who${x.id===cur?' on':''}" data-id="${x.id}">${av(x)}<span>${x.name}</span></div>`).join('');
  $('chatName').innerHTML=person(cur)?`<a class="text-white text-decoration-none" href="profile.html?id=${cur}">${p.name}</a>`:p.name;
  $('msgs').innerHTML=msgs().map(m=>`<div class="bubble${m.me?' me':''}">${m.t}</div>`).join('');$('msgs').scrollTop=1e6}
 const add=t=>{const m=msgs();m.push({t,me:true});set(key(),m);draw()};
 $('list').addEventListener('click',e=>{const w=e.target.closest('.who');if(w){cur=w.dataset.id;draw()}});
 $('chatForm').addEventListener('submit',e=>{e.preventDefault();const i=$('chatInput');if(i.value.trim()){add(i.value.trim().replace(/</g,'&lt;'));i.value=''}});
 $('fileIn').addEventListener('change',e=>{if(e.target.files[0])add('📎 '+e.target.files[0].name.replace(/</g,'&lt;'))});draw()}
sync();
