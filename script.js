const D={
 name:"angelo salazar vasco",title:"Desarrollador de Software Full Stack",
 contact:["manizales, colombia","salazarvasco9-png.github.io","+00 300 000 0000","salazarvasco9-png.github.io"],
 profile:"Desarrollador Full Stack con 5 años de experiencia diseñando y desplegando aplicaciones web escalables con JavaScript, React y Node.js. Enfocado en código limpio, pruebas automatizadas y entrega continua. Experiencia trabajando en equipos ágiles y mejorando el rendimiento de productos con miles de usuarios.",
 exp:[
  {r:"Desarrollador Full Stack Senior",o:"Empresa Tecnológica S.A.",d:"2022 – Actualidad",b:["Lideré la migración de un monolito a microservicios, reduciendo los tiempos de despliegue en 60%.","Optimicé consultas y caché, mejorando el tiempo de respuesta de la API en 40%.","Implementé pipelines CI/CD con GitHub Actions y Docker, y mentoricé a 3 desarrolladores junior."]},
  {r:"Desarrollador Frontend",o:"Soluciones Digitales Ltda.",d:"2020 – 2022",b:["Desarrollé interfaces con React y TypeScript para una plataforma con más de 50.000 usuarios.","Aumenté la cobertura de pruebas del 20% al 80% con Jest y Cypress.","Mejoré la accesibilidad (WCAG 2.1) y el puntaje Lighthouse de 62 a 95."]}],
 proj:[
  {n:"Plataforma de e-commerce",t:"React, Node.js, PostgreSQL, Stripe",x:"Tienda en línea con pagos, inventario y panel administrativo."},
  {n:"App de gestión de tareas",t:"Next.js, MongoDB, WebSockets",x:"Aplicación colaborativa en tiempo real con más de 2.000 usuarios."}],
 edu:[{r:"Ingeniería de Sistemas",o:"Universidad de caldas",d:"2015 – 2020"},{r:"AWS Certified Developer – Associate",o:"Amazon Web Services",d:"2023"}],
 skills:[["JavaScript / TypeScript",95],["React / Next.js",90],["Node.js / Express",88],["SQL / PostgreSQL",82],["Docker / CI-CD",78],["AWS",70]],
 stack:"JavaScript, TypeScript, Python, React, Next.js, Node.js, Express, PostgreSQL, MongoDB, Docker, AWS, Git, Jest, Cypress, REST, GraphQL, Scrum",
 langs:["Español – Nativo","Inglés – Avanzado (B2)"]
};
const li=a=>"<ul>"+a.map(x=>"<li>"+x+"</li>").join("")+"</ul>";
function atsHTML(){return `<div class="paper ats"><h1>${D.name}</h1><div class="t">${D.title}</div><div class="c">${D.contact.join(" | ")}</div>
<h2>PERFIL PROFESIONAL</h2><div>${D.profile}</div>
<h2>EXPERIENCIA LABORAL</h2>${D.exp.map(e=>`<div class="r"><span>${e.r} – ${e.o}</span><span>${e.d}</span></div>${li(e.b)}`).join("")}
<h2>PROYECTOS</h2>${D.proj.map(p=>`<div style="margin-top:6px"><b>${p.n}</b> (${p.t}): ${p.x}</div>`).join("")}
<h2>EDUCACIÓN Y CERTIFICACIONES</h2>${D.edu.map(e=>`<div class="r"><span>${e.r} – ${e.o}</span><span>${e.d}</span></div>`).join("")}
<h2>HABILIDADES TÉCNICAS</h2><div>${D.stack}</div>
<h2>IDIOMAS</h2><div>${D.langs.join(" | ")}</div></div>`}
function visHTML(){const ini=D.name.split(" ").map(s=>s[0]).join("");return `<div class="paper vis">
<div class="side"><div class="av">${ini}</div><h3>Contacto</h3>${D.contact.map(c=>`<p>${c}</p>`).join("")}
<h3>Habilidades</h3>${D.skills.map(s=>`<div class="sk">${s[0]}<i><b style="width:${s[1]}%"></b></i></div>`).join("")}
<h3>Idiomas</h3>${D.langs.map(l=>`<p>${l}</p>`).join("")}</div>
<div class="main"><h1>${D.name}</h1><div class="t">${D.title}</div><div>${D.profile}</div>
<h2>Experiencia</h2>${D.exp.map(e=>`<div class="job"><b>${e.r}</b><small>${e.o} · ${e.d}</small>${li(e.b)}</div>`).join("")}
<h2>Proyectos</h2>${D.proj.map(p=>`<div class="job"><b>${p.n}</b>${p.x}<br>${p.t.split(", ").map(t=>`<span class="tag">${t}</span>`).join("")}</div>`).join("")}
<h2>Educación</h2>${D.edu.map(e=>`<div class="job"><b>${e.r}</b><small>${e.o} · ${e.d}</small></div>`).join("")}</div></div>`}

let mode="ats";const $=id=>document.getElementById(id),msg=t=>$("msg").textContent=t;
function show(m){mode=m;$("wrap").innerHTML=m=="ats"?atsHTML():visHTML();
 $("bA").classList.toggle("on",m=="ats");$("bV").classList.toggle("on",m!="ats");
 const z=Math.min(1,(window.innerWidth-32)/794);$("wrap").style.zoom=z;}
$("bA").onclick=()=>show("ats");$("bV").onclick=()=>show("vis");
window.addEventListener("resize",()=>show(mode));show("ats");

function atsPDF(){ // PDF con texto seleccionable (óptimo para ATS)
 const {jsPDF}=window.jspdf,d=new jsPDF({unit:"mm",format:"a4"}),M=18,W=174;let y=20;
 const chk=h=>{if(y+h>285){d.addPage();y=20}};
 const tx=(t,s,b,x=M,w=W)=>{d.setFont("helvetica",b?"bold":"normal");d.setFontSize(s);const L=d.splitTextToSize(t,w);chk(L.length*s*.45);d.text(L,x,y);y+=L.length*s*.45+1};
 const hd=t=>{y+=3;chk(10);tx(t,11,1);d.setLineWidth(.4);d.line(M,y-2,M+W,y-2);y+=1};
 const row=(l,r)=>{chk(8);d.setFont("helvetica","bold");d.setFontSize(10.5);d.text(l,M,y);d.text(r,M+W,y,{align:"right"});y+=5};
 const bl=a=>a.forEach(x=>tx("• "+x,10,0,M+3,W-3));
 tx(D.name,20,1);tx(D.title,12,0);tx(D.contact.join(" | "),9,0);
 hd("PERFIL PROFESIONAL");tx(D.profile,10,0);
 hd("EXPERIENCIA LABORAL");D.exp.forEach(e=>{y+=1;row(e.r+" – "+e.o,e.d);bl(e.b)});
 hd("PROYECTOS");D.proj.forEach(p=>tx(p.n+" ("+p.t+"): "+p.x,10,0));
 hd("EDUCACIÓN Y CERTIFICACIONES");D.edu.forEach(e=>row(e.r+" – "+e.o,e.d));
 hd("HABILIDADES TÉCNICAS");tx(D.stack,10,0);
 hd("IDIOMAS");tx(D.langs.join(" | "),10,0);
 return d.output("blob");}
async function visPDF(){ // PDF visual: captura del diseño en A4
 const h=document.createElement("div");h.style.cssText="position:fixed;left:-10000px;top:0";h.innerHTML=visHTML();document.body.appendChild(h);
 try{const c=await html2canvas(h.firstChild,{scale:2,backgroundColor:"#ffffff"});
  const {jsPDF}=window.jspdf,d=new jsPDF({unit:"mm",format:"a4"});
  d.addImage(c.toDataURL("image/jpeg",.95),"JPEG",0,0,210,297);return d.output("blob");}
 finally{h.remove()}}

function guardar(blob,nombre){
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=nombre;
 document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000);}
$("dl").onclick=async()=>{
 try{msg("Generando PDF…");
  const blob=mode=="ats"?atsPDF():await visPDF();
  guardar(blob,mode=="ats"?"CV_Alex_Morales_ATS.pdf":"CV_Alex_Morales_Visual.pdf");
  msg("¡Listo! PDF descargado.");
 }catch(e){msg("No se pudo generar el PDF, inténtalo de nuevo.")}
};
