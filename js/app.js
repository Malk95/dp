
const $=id=>document.getElementById(id);
const err=(id,m)=>{$(id+'Err').textContent=m;return m===''};
const okEmail=v=>v.includes('@')&&v.includes('.');
const note=(t,good)=>{const n=$('msg');n.textContent=t;n.className='mt-3 fw-semibold '+(good?'text-success':'text-danger')};
$('signupForm')?.addEventListener('submit',e=>{e.preventDefault();
 const em=$('email').value.trim(),p=$('pass').value,c=$('confirm').value;let ok=true;
 ok=err('email',okEmail(em)?'':'Email must contain @ and .')&&ok;
 ok=err('pass',p.length>=8?'':'Password must be at least 8 characters')&&ok;
 ok=err('confirm',c===p&&c!==''?'':'Passwords do not match')&&ok;
 if(ok){localStorage.setItem('dpUser',JSON.stringify({em,p}));note('Account created! Redirecting...',true);setTimeout(()=>location.href='join.html',1000)}});
$('signinForm')?.addEventListener('submit',e=>{e.preventDefault();
 const em=$('email').value.trim(),p=$('pass').value;let ok=true;
 ok=err('email',okEmail(em)?'':'Enter a valid email')&&ok;
 ok=err('pass',p.length>=8?'':'Password must be at least 8 characters')&&ok;
 if(!ok)return;
 const u=JSON.parse(localStorage.getItem('dpUser')||'null');
 if(u&&u.em===em&&u.p===p){note('Login successful!',true);setTimeout(()=>location.href='home.html',800)}
 else note('Incorrect email or password.',false)});
$('contactForm')?.addEventListener('submit',e=>{e.preventDefault();let ok=true;
 ok=err('cname',$('cname').value.trim().length>=3?'':'Enter your full name')&&ok;
 ok=err('cemail',okEmail($('cemail').value.trim())?'':'Enter a valid email')&&ok;
 ok=err('cmessage',$('cmessage').value.trim()?'':'Write a message')&&ok;
 if(ok){note('Thanks! We received your message.',true);e.target.reset()}});
function addBubble(t,me=true){const d=document.createElement('div');d.className='bubble'+(me?' me':'');d.textContent=t;$('msgs').appendChild(d);$('msgs').scrollTop=1e6}
$('chatForm')?.addEventListener('submit',e=>{e.preventDefault();const i=$('chatInput');if(i.value.trim()){addBubble(i.value.trim());i.value=''}});
$('fileIn')?.addEventListener('change',e=>{if(e.target.files[0])addBubble('📎 '+e.target.files[0].name)});
document.querySelectorAll('.who').forEach(w=>w.addEventListener('click',()=>{$('chatName').textContent=w.textContent;$('msgs').innerHTML=''}));
