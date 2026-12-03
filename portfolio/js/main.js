const $=s=>document.querySelector(s);
const skills=[["Languages & Concepts","Java, Core Java (OOPs, Exception Handling, Collections Framework), Basic Data Structures & Algorithms"],["Back-End Technologies","Spring Framework, Spring Boot, Hibernate, JDBC, Servlets, RESTful APIs"],["Front-End Technologies","HTML, CSS, JavaScript, React.js"],["Databases & Tools","SQL, MySQL, PostgreSQL, Git, GitHub, Postman, VS Code, Eclipse IDE"]];
const edu=[["B.Tech in Information Technology","KU College of Engineering and Technology, Warangal, India","2021 – 2025 · CGPA: 7.22 / 10"],["Intermediate (MPC)","SR Junior College, Hyderabad, India","2019 – 2021 · Percentage: 95%"],["Java Full Stack Development Training","QSpiders & JSpiders","June 2025 – Dec 2025 · Covered Core Java, Advanced Java, SQL, Web Technologies, and the Spring Framework."]];
const exp=[["Trainee Java Developer","QSpiders Training Institute, Hyderabad, India · June 2025 – Dec 2025","Developed and maintained modular backend components and microservices utilizing Java, Spring Boot, and Hibernate. Applied core Java principles, collections framework, and exception handling. Participated in the complete SDLC, including feature implementation, debugging, and API testing. Designed and optimized SQL queries in MySQL and PostgreSQL."]];
const projs=[{n:"Logistics Management System",c:"Backend application",t:["Java","Spring Boot","Hibernate","REST API","Postman"],b:["Engineered a robust backend logistics management system using Spring Boot and Hibernate to handle orders, trucks, carriers, and drivers.","Designed and implemented scalable RESTful APIs following layered architecture (Controller, Service, Repository) for efficient data flow.","Integrated Hibernate and JPA for ORM, database persistence, entity relationships, and transaction management.","Tested and validated all API endpoints using Postman for reliable request handling, status codes, and JSON response formats."]},
{n:"Library Management System",c:"Desktop application",t:["Java","Core Java","JDBC","MySQL","Swing"],b:["Built a desktop application leveraging Java and object-oriented design to automate library catalogs, user transactions, and book inventories.","Developed custom user interfaces for admin and student roles to perform secure book search, issue, and return transactions.","Integrated a MySQL backend using JDBC drivers, implementing robust SQL queries and exception handling for database integrity."]}];
const items=(a,id,hasMeta)=>$(id).innerHTML=a.map((x,i)=>`<div class="item fi" style="--d:${i*.1}s"><div class="num ${id=='#skl'?'':'hg'}">${String(i+1).padStart(2,'0')}</div><div><h3>${x[0]}</h3>${hasMeta?`<small>${x[1]}</small>${x[2]?`<p>${x[2]}</p>`:''}`:`<p>${x[1]}</p>`}</div></div>`).join('');
items(skills,'#skl',false);items(edu,'#edu',true);items(exp,'#exp',true);
$('#cards').innerHTML=projs.map((p,i)=>`<div class="cwrap"><div class="card"><div class="ctop"><div class="num hg">0${i+1}</div><div class="meta"><div class="cat">${p.c}</div><h3>${p.n}</h3></div></div><div class="cgrid"><div class="pan"><h4>Tech Stack</h4><div class="chips">${p.t.map(t=>`<span>${t}</span>`).join('')}</div></div><div class="pan"><h4>Highlights</h4><ul>${p.b.map(b=>`<li>${b}</li>`).join('')}</ul></div></div></div></div>`).join('');
// marquee
const r1=["Java","Core Java","Spring Boot","Hibernate","JDBC","Servlets","REST APIs","SQL","MySQL","PostgreSQL"],r2=["React.js","HTML","CSS","JavaScript","Git","GitHub","Postman","VS Code","Eclipse IDE","OOPs"];
const fill=(el,a)=>el.innerHTML=[...a,...a,...a].map(t=>`<div class="tile hg">${t}</div>`).join('');
fill($('#r1'),r1);fill($('#r2'),r2);
// fade-in
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'50px'});
document.querySelectorAll('.fi').forEach(el=>{const s=el.getAttribute('style')||'';if(!/--x/.test(s)&&el.closest('.about'))el.style.setProperty('--y','40px');io.observe(el)});
// char reveal
const at=$('#atxt'),txt=at.textContent;at.innerHTML=txt.split(' ').map(w=>`<span style="display:inline-block;white-space:nowrap">${[...w].map(c=>`<span class="ch">${c}</span>`).join('')}</span>`).join(' ');
const chs=[...at.querySelectorAll('.ch')];
// magnet
const mag=$('#mag'),PAD=150,STR=3;let act=false;
addEventListener('mousemove',e=>{const r=mag.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,dx=e.clientX-cx,dy=e.clientY-cy;
 const inn=Math.abs(dx)<r.width/2+PAD&&Math.abs(dy)<r.height/2+PAD;
 if(inn){mag.style.transition='transform .3s ease-out';mag.style.transform=`translate3d(${dx/STR}px,${dy/STR}px,0)`;act=true}
 else if(act){mag.style.transition='transform .6s ease-in-out';mag.style.transform='translate3d(0,0,0)';act=false}},{passive:true});
// scroll effects
const m1=$('#r1'),m2=$('#r2'),mqs=$('.mq'),cw=[...document.querySelectorAll('.cwrap')],cd=[...document.querySelectorAll('.card')];
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
function tick(){const H=innerHeight,y=scrollY;
 const off=(y-(mqs.getBoundingClientRect().top+y)+H)*.3;
 m1.style.transform=`translateX(${off-200}px)`;m2.style.transform=`translateX(${-(off-200)}px)`;
 const r=at.getBoundingClientRect(),p=cl((H*.8-r.top)/(r.height+H*.6));
 chs.forEach((c,i)=>{c.style.opacity=.2+.8*cl(p*(chs.length+8)-i)});
 const n=cd.length,top=innerWidth>=768?128:96;
 cd.forEach((c,i)=>{const rc=cw[i].getBoundingClientRect(),pr=cl((top-rc.top)/(rc.height*(n-i))),ts=1-(n-1-i)*.03;
  c.style.transform=`scale(${1-(1-ts)*pr})`;c.style.top=top+i*28+'px'});}
let tk=false;const rq=()=>{if(!tk){tk=true;requestAnimationFrame(()=>{tk=false;tick()})}};
addEventListener('scroll',rq,{passive:true});addEventListener('resize',rq);tick();
