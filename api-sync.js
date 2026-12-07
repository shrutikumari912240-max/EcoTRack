/* ===== v6: backend sync (Express REST API) ===== */
let TOKEN=null,BACKEND=false;const _save=save;
const api=async(m,p,b)=>{const r=await fetch('/api'+p,{method:m,headers:{'Content-Type':'application/json',...(TOKEN?{Authorization:'Bearer '+TOKEN}:{})},body:b?JSON.stringify(b):undefined});if(!r.ok){const e=new Error((await r.json().catch(()=>({}))).error||r.status);e.status=r.status;throw e}return r.json()};
const loadState=s=>{records=s.records;surveys=s.surveys;drives=s.drives;_save()};
async function doLogin(){try{const h=await fetch('/api/health');BACKEND=h.ok}catch(e){BACKEND=false}
if(!BACKEND)return $('pass').value===PASS;
try{const r=await api('POST','/login',{role:$('role').value,password:$('pass').value});TOKEN=r.token;ROLE=r.role;const s=await api('GET','/state'),local=records.length+surveys.length+drives.length;
if(!(s.records.length+s.surveys.length+s.drives.length)&&local)pushSoon();else loadState(s);return true}catch(e){return false}}
let pt;function pushSoon(){clearTimeout(pt);pt=setTimeout(async()=>{try{await Promise.all([['records',records],['surveys',surveys],['drives',drives]].map(([k,v])=>api('PUT','/'+k,v)))}catch(e){if(e.status==403||e.status==401){try{loadState(await api('GET','/state'));render()}catch(x){}toast(e.status==403?'Server refused: Admin permission required':'Session expired. Log in again.')}else toast('Server sync failed. Data kept in this browser.')}},400)}
save=function(){_save();if(BACKEND&&TOKEN)pushSoon()};
$('logout').addEventListener('click',()=>{TOKEN=null});
