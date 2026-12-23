(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
$('#burger').onclick=e=>{const o=$('.links').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o);};

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.08});
$$('.reveal').forEach(el=>io.observe(el));

// demo forms: nothing is sent or stored
$$('form[data-demo]').forEach(f=>f.onsubmit=e=>{e.preventDefault();$('.output',f).textContent=f.dataset.demo;f.reset();});

// billing toggle
const bill=$('#billing');
if(bill)bill.onchange=()=>$$('[data-m]').forEach(p=>p.textContent=bill.checked?p.dataset.y:p.dataset.m);

// job search
const list=$('#jobList');
if(list){
  const J=[['Frontend Engineer','Northwind Labs','Remote','Engineering'],['Product Designer','Blue Harbor','Bengaluru','Design'],['Data Analyst','Quillfield','Hyderabad','Data'],['Marketing Lead','Fernway','London','Marketing'],['Backend Developer','Copperline','Remote','Engineering'],['QA Engineer','Tallgrass','Pune','Engineering'],['UX Researcher','Lumen Orchard','Toronto','Design'],['Data Scientist','Northwind Labs','New York','Data'],['Content Strategist','Blue Harbor','Remote','Marketing'],['DevOps Engineer','Quillfield','Berlin','Engineering']];
  const q=$('#q'),role=$('#role');
  const draw=()=>{
    const t=q.value.toLowerCase(),r=role.value;
    const hit=J.filter(j=>(!r||j[3]===r)&&j.join(' ').toLowerCase().includes(t));
    list.innerHTML=hit.map(j=>`<div class="card"><span class="sample">Sample listing</span><h3>${j[0]}</h3><p>${j[1]} · ${j[2]}</p><p>${j[3]}</p></div>`).join('')||'<p>No roles match. Try another search.</p>';
  };
  q.oninput=role.onchange=draw;draw();
}

// cover letter demo
const cl=$('#coverForm');
if(cl)cl.onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(cl));
  $('#coverOut').innerHTML=esc(`Dear ${v.company} team,\n\nI'm applying for the ${v.role} role. My strongest relevant skill is ${v.skill}, and I would like to put it to work on your team.\n\nI'd welcome the chance to talk about how I can help.\n\nKind regards,\n${v.name}`);};

// resume keyword match demo
const sc=$('#scoreForm');
if(sc)sc.onsubmit=e=>{e.preventDefault();
  const stop=new Set('the and for with you our are will your that this have from who has was all can'.split(' '));
  const words=t=>new Set((t.toLowerCase().match(/[a-z][a-z+#]{2,}/g)||[]).filter(w=>!stop.has(w)));
  const job=[...words($('#jd').value)],cv=words($('#cv').value);
  if(!job.length){$('#scoreOut').textContent='Paste a job description first.';return;}
  const miss=job.filter(w=>!cv.has(w)),pct=Math.round(100*(job.length-miss.length)/job.length);
  $('#scoreOut').innerHTML=`<h3>${pct}% keyword match</h3><div class="bar"><i style="width:${pct}%"></i></div><p>Missing words: ${esc(miss.slice(0,20).join(', ')||'none')}</p>`;};

// interview practice
const ask=$('#nextQ');
if(ask){const Q=['Tell me about yourself in under two minutes.','Describe a project you are proud of. What was your part in it?','Tell me about a disagreement with a teammate and how it ended.','What is a mistake you made, and what did you change afterwards?','Why does this role interest you?','How do you decide what to do first when everything is urgent?'];
  let i=0;ask.onclick=()=>{$('#question').textContent=Q[i++%Q.length];$('#answer').value='';$('#count').textContent='0 words';};
  $('#answer').oninput=e=>$('#count').textContent=(e.target.value.trim().split(/\s+/).filter(Boolean).length)+' words';}
})();
