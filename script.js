// Mobile navigation, active section link and footer year.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section[id]");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navItems.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-35% 0px -55% 0px" });

sections.forEach((section) => observer.observe(section));

// Portfolio enhancements: greeting, visitor path, project details, terminal and print mode.
const greet=document.getElementById("greeting");if(greet){const h=new Date().getHours();greet.textContent=h<12?"GOOD MORNING, WELCOME":h<18?"GOOD AFTERNOON, WELCOME":"GOOD EVENING, WELCOME";}
const roleCopy={recruiter:"Welcome! Start with my skills, selected projects and learning journey.",client:"Thanks for visiting!",curious:"Glad you're exploring! Try the terminal below or browse around."};
const visitorLabels={recruiter:"Recruiter",client:"Potential collaborator",curious:"Just exploring"};
const roleResponse=document.getElementById("roleResponse");
async function sendVisitorAlert(role){
  const sentKey=`portfolio-alert-${role}`;
  if(sessionStorage.getItem(sentKey)==="sent") return;
  const selectedAt=new Date().toLocaleString("en-IN",{dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Kolkata"});
  const payload={
    name:"Portfolio visitor",
    visitor_category:visitorLabels[role],
    event:"Visitor selected a category in the 'What brings you here?' section",
    selected_at:selectedAt,
    portfolio_url:window.location.href,
    _subject:role==="recruiter"?"A recruiter visited your portfolio!":role==="client"?"A potential collaborator visited your portfolio!":"Someone explored your portfolio!",
    _template:"table",
    _captcha:"false"
  };
  try{
    const response=await fetch("https://formsubmit.co/ajax/sarudharshinib@gmail.com",{
      method:"POST",
      headers:{"Content-Type":"application/json","Accept":"application/json"},
      body:JSON.stringify(payload)
    });
    const data=await response.json();
    if(String(data.success)!=="true") throw new Error(data.message||"Email service did not accept the alert.");
    sessionStorage.setItem(sentKey,"sent");
    roleResponse.textContent=`${roleCopy[role]} Email alert sent successfully.`;
  }catch(error){
    console.error("Portfolio visitor alert:",error);
    roleResponse.textContent=`${roleCopy[role]} Your interest has been recorded.`;
  }
}
document.querySelectorAll(".role-button").forEach(b=>b.addEventListener("click",()=>{
  document.querySelectorAll(".role-button").forEach(x=>x.classList.remove("selected"));
  b.classList.add("selected");
  const role=b.dataset.role;
  roleResponse.textContent=`${roleCopy[role]} Sending an email alert…`;
  sendVisitorAlert(role);
}));
document.querySelectorAll(".project-details-toggle").forEach(b=>b.addEventListener("click",()=>{const c=b.closest(".project-card"),open=c.classList.toggle("details-open");b.setAttribute("aria-expanded",String(open));}));
const out=document.getElementById("terminalOutput"),input=document.getElementById("terminalInput"),form=document.getElementById("terminalForm");const cmds={help:"Commands: <b>about</b>, <b>skills</b>, <b>projects</b>, <b>journey</b>, <b>contact</b>, <b>clear</b>.",about:"A Computer Science student and aspiring software developer who enjoys learning by building.",skills:"Python, C, C++, HTML, CSS, JavaScript, PHP, Data Science and AI fundamentals.",projects:"Selected projects: FocusFlow, Quiz Application and Virtual Plant Care Assistant.",journey:"Computer Science foundation → hands-on projects → continuous learning.",contact:"Use the contact links below to connect with me.",whoami:"visitor@portfolio — thanks for exploring Sarudharshini's portfolio.",matrix:"THE MATRIX HAS YOU. Just kidding — keep learning, keep building. 🟢",coffee:"☕ Coffee break unlocked. Good ideas are brewing!",surprise:"✨ SECRET UNLOCKED: Curiosity is your superpower. Thanks for exploring the hidden side of my portfolio!"};function esc(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}function line(t,cls=""){const p=document.createElement("p");p.className=cls;p.innerHTML=t;out.appendChild(p);out.scrollTop=out.scrollHeight;}function run(raw){const c=raw.trim().toLowerCase();if(!c)return;line(`<span class="terminal-command">visitor@portfolio $ ${esc(raw)}</span>`);if(c==="clear"){out.innerHTML="";return;}if(cmds[c]){line(cmds[c]);if(["matrix","coffee","surprise"].includes(c))showEaster(c);const dest={about:"#about",skills:"#skills",projects:"#projects",journey:"#education",contact:"#contact"};if(dest[c])document.querySelector(dest[c]).scrollIntoView({behavior:"smooth"});return;}line(`Command not found: <b>${esc(c)}</b>. Type <b>help</b>.`,"terminal-error");}if(form)form.addEventListener("submit",e=>{e.preventDefault();run(input.value);input.value="";});document.getElementById("terminalClear")?.addEventListener("click",()=>out.innerHTML="<p>Terminal cleared. Type <b>help</b>.</p>");function focusTerm(){document.getElementById("terminal").scrollIntoView({behavior:"smooth"});setTimeout(()=>input.focus(),450);}document.getElementById("terminalLaunch")?.addEventListener("click",focusTerm);
// Project Explorer filters.
document.querySelectorAll(".filter-button").forEach(button=>button.addEventListener("click",()=>{const filter=button.dataset.filter;document.querySelectorAll(".filter-button").forEach(b=>{const active=b===button;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active));});document.querySelectorAll(".project-card").forEach(card=>{const categories=(card.dataset.category||"").split(" ");card.classList.toggle("is-hidden",filter!=="all"&&!categories.includes(filter));});}));

// Skill Galaxy node descriptions.
const skillDetails={python:["Python","Using Python for programming practice, problem-solving and exploring data-focused applications.","PRACTICING & BUILDING"],web:["Web Development","Building responsive interfaces and interactive applications with HTML, CSS, JavaScript and PHP.","HANDS-ON PROJECTS"],ai:["Data & AI","Exploring Data Science and foundational Machine Learning concepts, with curiosity about practical AI applications.","EXPLORING & LEARNING"],cpp:["C / C++","Strengthening programming fundamentals, logic and structured problem-solving through C and C++.","CORE PROGRAMMING"],tools:["Developer Tools","Using Git, GitHub and VS Code to write, manage and improve development projects.","DEVELOPMENT WORKFLOW"]};
document.querySelectorAll(".galaxy-node").forEach(node=>node.addEventListener("click",()=>{const d=skillDetails[node.dataset.skill];if(!d)return;document.querySelectorAll(".galaxy-node").forEach(n=>n.classList.toggle("active",n===node));document.getElementById("skillTitle").textContent=d[0];document.getElementById("skillDescription").textContent=d[1];document.getElementById("skillStatus").textContent=d[2];}));

// Small terminal Easter eggs.
let toastTimer;function showEaster(command){const toast=document.getElementById("easterToast");const messages={matrix:"🟢 Welcome to the Matrix — curiosity detected.",coffee:"☕ Coffee mode activated. Take a creative break!",surprise:"✨ Secret unlocked: keep building amazing things."};toast.textContent=messages[command]||"Secret unlocked!";toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2600);if(command==="matrix"){document.body.classList.remove("matrix-mode");void document.body.offsetWidth;document.body.classList.add("matrix-mode");setTimeout(()=>document.body.classList.remove("matrix-mode"),1250);}}
const dialog=document.getElementById("shortcutDialog");document.addEventListener("keydown",e=>{const t=e.target,typing=t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t.isContentEditable;if((e.key.toLowerCase()==="k"&&(e.ctrlKey||e.metaKey))||(!typing&&e.key==="/")){e.preventDefault();focusTerm();}else if(!typing&&e.key==="?")dialog.showModal();else if(e.key==="Escape"&&dialog?.open)dialog.close();});document.getElementById("closeDialog")?.addEventListener("click",()=>dialog.close());document.getElementById("printMode")?.addEventListener("click",()=>window.print());
