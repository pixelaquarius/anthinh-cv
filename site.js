(() => {
  "use strict";
  const D = window.PORTFOLIO;
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
  const escape = (s = "") => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  const e = escape;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const dialog = $("#project-dialog");
  let group = D.skillGroups[0], activeSkill = null, classic = false, mm = null, lenis = null, timelineObserver = null, projectTrigger = null, lastProject = null, lastY = 0;
  function safeLink(value) {
    try { const url = new URL(value); return url.protocol === "https:" ? url.href : ""; } catch { return ""; }
  }
  function graphic(item) {
    const illustrations = {
      signals: '<g stroke="#163aed" fill="none" stroke-width="2"><path d="M32 154h416M71 178V34"/><path d="m72 146 49-21 47 9 56-46 52 10 52-48 65 14 44-30" stroke-width="3"/><circle cx="437" cy="34" r="6" fill="#1743ef"/><path d=" M113 155v-49m55 49V92m56 63V80m52 75V68m52 87V54m65 101V36" opacity=".23"/></g>',
      orbit: '<g fill="none" stroke="#163aed" stroke-width="1.4" transform="rotate(-12 239 100)"><ellipse cx="240" cy="100" rx="157" ry="61"/><ellipse cx="240" cy="100" rx="119" ry="80"/><ellipse cx="240" cy="100" rx="70" ry="88"/><ellipse cx="240" cy="100" rx="162" ry="25"/><path d="M240 9v181M74 100h331"/><circle cx="240" cy="100" r="22" fill="#1942ef"/><circle cx="125" cy="60" r="7" fill="#fff"/><circle cx="350" cy="127" r="6" fill="#1942ef"/></g>',
      stack: '<g transform="translate(126 19)"><rect x="37" y="10" width="171" height="105" rx="13" fill="#c6d4ff" stroke="#163aed"/><rect x="18" y="33" width="171" height="105" rx="13" fill="#dce5ff" stroke="#163aed"/><rect y="57" width="171" height="105" rx="13" fill="#1942ef"/><path d="M74 89l29 20-29 20z" fill="#fff"/><path d="M22 140h124" stroke="#aabaff" stroke-width="2" stroke-linecap="round"/><circle cx="103" cy="140" r="5" fill="#fff"/></g>'
    };
    const id = "grid-" + item.id;
    return '<div class="art" aria-hidden="true"><svg viewBox="0 0 480 200" preserveAspectRatio="xMidYMid slice"><defs><pattern id="'+id+'" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0v18" fill="none" stroke="#1942ef" opacity=".15"/></pattern></defs><rect width="480" height="200" fill="url(#'+id+')"/>'+illustrations[item.visual]+'</svg><span class="art-caption">'+e(item.mark)+'</span></div>';
  }
  function render() {
    $("#tagline").textContent = D.tagline;
    const parts = D.name.trim().split(/\s+/);
    $(".hero-line-1").textContent = parts.slice(0,-1).join(" ");
    $(".hero-line-2").innerHTML = e(parts.at(-1)) + '<span class="hero-period">.</span>';
    $("#about-grid").innerHTML =
      '<article class="bento-card"><span class="card-kicker">Phương pháp</span><h3>Nhìn đủ cả phễu.</h3><p>'+e(D.summary)+'</p></article>'+
      '<article class="bento-card accent"><span class="card-kicker">Phạm vi công việc</span><div class="metric-row">'+D.metrics.map(x=>'<div><span class="metric-value" data-value="'+Number(x.value)+'">'+String(x.value).padStart(2,"0")+'</span><span class="metric-label">'+e(x.label)+'</span><span class="metric-caption">'+e(x.caption)+'</span></div>').join("")+'</div></article>'+
      '<article class="bento-card"><span class="card-kicker">Hiện tại</span><h3>'+e(D.current)+'</h3><p>Beauty · Social Commerce · Việt Nam</p></article>'+
      '<article class="bento-card"><span class="card-kicker">Công cụ</span><h3>Từ sàn đến báo cáo.</h3><div class="tool-list">'+D.tools.map(x=>'<span>'+e(x)+'</span>').join("")+'</div></article>'+
      '<article class="bento-card"><span class="card-kicker">Cách ưu tiên</span><h3>Đơn hàng trước.</h3><p>Luôn tách sự quan tâm (view, click) khỏi kết quả bán hàng.</p></article>';
    $("#timeline").innerHTML = D.experience.map((x,i)=>'<a href="#exp-'+i+'"><span>0'+(i+1)+'</span>'+e(x.company)+'</a>').join("");
    $("#experience-cards").innerHTML = D.experience.map((x,i)=>'<article tabindex="-1" id="exp-'+i+'" class="exp-card" style="--stack-offset:'+(i*18)+'px"><span class="period">'+e(x.period)+'</span><span class="tag">'+e(x.tag)+'</span><h3>'+e(x.company)+'</h3><p class="role">'+e(x.role)+'</p><ul>'+x.bullets.map(z=>'<li>'+e(z)+'</li>').join("")+'</ul></article>').join("");
    $("#project-track").innerHTML = D.projects.map(x=>'<button type="button" class="project-card magnetic" data-project="'+e(x.id)+'" aria-haspopup="dialog" aria-label="Xem chi tiết '+e(x.title)+'">'+graphic(x)+'<span class="project-copy"><span class="tag">'+e(x.index)+' / '+e(x.kind)+'</span><span class="project-heading">'+e(x.title)+'</span><span class="project-summary">'+e(x.summary)+'</span><span class="case-open">Xem case study <svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg></span></span></button>').join("");
    $("#project-position").textContent = "01 / "+String(D.projects.length).padStart(2,"0");
    $("#skill-filters").innerHTML = D.skillGroups.map(x=>'<button type="button" data-group="'+e(x)+'" aria-pressed="'+(x===group)+'">'+e(x)+'</button>').join("");
    showSkills();
    const email = D.contact.email.trim();
    const linkedIn = safeLink(D.contact.linkedin);
    if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) $("#copy-email").hidden = false;
    if (linkedIn) { const a=$("#contact-link");a.href=linkedIn;a.hidden=false; }
    const contacts = [email ? '<span>'+e(email)+'</span>' : "", linkedIn ? '<a href="'+e(linkedIn)+'">LinkedIn</a>' : ""].filter(Boolean);
    $("#classic").innerHTML = '<header class="classic-head"><h1>'+e(D.name)+'</h1><p><strong>'+e(D.role)+'</strong> · '+e(D.location)+'</p>'+ (contacts.length ? '<p>'+contacts.join(" · ")+'</p>' : "")+'</header>'+
      '<section><h2>Tóm tắt</h2><p>'+e(D.summary)+'</p></section><div class="classic-cols"><section><h2>Kinh nghiệm</h2>'+
      D.experience.map(x=>'<h3>'+e(x.role)+' · '+e(x.company)+'</h3><p class="classic-period">'+e(x.period)+'</p><ul>'+x.bullets.map(t=>'<li>'+e(t)+'</li>').join("")+'</ul>').join("")+
      '</section><div><section><h2>Dự án</h2>'+D.projects.map(x=>'<h3>'+e(x.title)+'</h3><p>'+e(x.outcome)+'</p>').join("")+'</section><section><h2>Công cụ &amp; kỹ năng</h2><p>'+D.tools.map(e).join(" · ")+'</p><p>Phân tích marketplace · LIVE commerce · Affiliate &amp; KOL</p></section></div></div>'+
      '<div class="classic-actions"><button type="button" class="primary" id="print-classic">In / Lưu PDF</button></div>';
    $("#footer-year").textContent = new Date().getFullYear();
  }
  function showSkills() {
    const visible = D.skills.filter(x=>group===D.skillGroups[0]||x.group===group);
    $("#skill-list").innerHTML = visible.map(x=>'<button type="button" class="skill" title="'+e(x.detail)+'" data-skill="'+e(x.label)+'" aria-pressed="'+(x.label===activeSkill)+'" aria-describedby="skill-detail">'+e(x.label)+'</button>').join("");
    $$("#skill-filters button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.group===group)));
    $("#skill-detail").textContent = D.skills.find(x=>x.label===activeSkill)?.detail || "Chọn một kỹ năng để xem cách ứng dụng.";
  }
  function updateSkill(target) {
    const b=target.closest("[data-skill]");
    if (!b) return;
    activeSkill = b.dataset.skill;
    $$("#skill-list button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
    $("#skill-detail").textContent = D.skills.find(x=>x.label===activeSkill).detail;
  }
  function openProject(button) {
    const item = D.projects.find(x=>x.id===button.dataset.project);
    if (!item) return;
    lastProject = button;
    $("#dialog-content").innerHTML = '<span class="tag">'+e(item.index)+' / '+e(item.kind)+'</span><h2 id="dialog-heading">'+e(item.title)+'</h2><p><strong>'+e(item.role)+'</strong></p>'+graphic({...item,id:item.id+"-drawer"})+
      [["Bài toán",item.challenge],["Cách triển khai",item.approach],["Kết quả",item.outcome],["Cách đối chiếu",item.evidence]].map(([h,p])=>'<h3>'+e(h)+'</h3><p>'+e(p)+'</p>').join("");
    if (typeof dialog.showModal === "function") { dialog.showModal();lenis?.stop();$("#close-dialog").focus(); }
    else dialog.setAttribute("open","");
  }
  function closeProject() { if (typeof dialog.close === "function") dialog.close(); else dialog.removeAttribute("open"); }
  function setClassic(on) {
    if (on===classic) return;
    if (on) lastY=window.scrollY;
    classic=on;
    if (dialog.open) closeProject();
    mm?.revert();mm=null;timelineObserver?.disconnect();timelineObserver=null;
    document.body.classList.toggle("is-classic",on);
    $("#story").hidden=on;$("#dock").hidden=on;$("#classic").hidden=!on;
    $("#mode").setAttribute("aria-pressed",String(on));$("#mode-label").textContent=on?"Phiên bản tương tác":"Classic CV";
    if (on) { window.scrollTo(0,0);$(".progress").style.transform="scaleX(0)"; }
    else {window.scrollTo(0,lastY);setupMotion();}
  }
  function scrollProgress() {
    if (classic) return;
    const max = document.documentElement.scrollHeight - innerHeight;
    $(".progress").style.transform = "scaleX("+(max>0?Math.max(0,Math.min(1,window.scrollY/max)):0)+")";
  }
  function observing() {
    if (!("IntersectionObserver" in window)) return;
    timelineObserver?.disconnect();
    timelineObserver = new IntersectionObserver(entries=>{
      for(const entry of entries) {
        if(!entry.isIntersecting) continue;
        const loc=entry.target.id;
        const collection=loc.startsWith("exp-")?"#timeline a":"#dock a";
        $$(collection).forEach(a=>{
          if(a.hash==="#"+loc) a.setAttribute("aria-current","location");
          else a.removeAttribute("aria-current");
        });
      }
    }, {rootMargin:"-18% 0px -42% 0px"});
    $$("#story section[id], .exp-card[id]").forEach(el=>timelineObserver.observe(el));
  }
  function setupMotion() {
    observing();scrollProgress();
    const G=window.gsap, S=window.ScrollTrigger;
    if(!G||!S) return;
    G.registerPlugin(S);
    mm = G.matchMedia();
    mm.add({desktop:"(min-width: 768px) and (pointer: fine)",mobile:"(max-width: 767px)",reduced:"(prefers-reduced-motion: reduce)"},ctx=>{
      const {desktop,reduced}=ctx.conditions;
      if(reduced||classic) return;
      if(desktop) {
        document.body.classList.add("has-motion");
        if (typeof window.Lenis==="function") {
          const engine=new window.Lenis({duration:1.04,smoothWheel:true,anchors:false,autoRaf:false,prevent:n=>!!n.closest?.("dialog")});
          lenis=engine;
          engine.on("scroll",S.update);
          const tick=t=>engine.raf(t*1000);
          G.ticker.add(tick);G.ticker.lagSmoothing(0);
          ctx.add("teardown",()=>{G.ticker.remove(tick);engine.off("scroll",S.update);engine.destroy();if(lenis===engine)lenis=null;G.ticker.lagSmoothing(500,33);});
        }
        G.timeline({scrollTrigger:{trigger:".hero",start:"top 10%",end:"bottom 25%",scrub:.8}})
          .to(".hero-line-1",{xPercent:-21,opacity:.63,ease:"none"},0)
          .to(".hero-line-2",{xPercent:23,opacity:.6,ease:"none"},0)
          .to(".hero-art",{yPercent:13,scale:.97,ease:"none"},0)
          .to(".float-badge:nth-child(1)",{x:-36,y:-48,ease:"none"},0)
          .to(".float-badge:nth-child(2)",{x:42,y:28,ease:"none"},0)
          .to(".float-badge:nth-child(3)",{x:-23,y:58,ease:"none"},0);
        const cards=$$(".exp-card");
        cards.slice(0,-1).forEach((el,i)=>G.to(el,{scale:.95,ease:"none",scrollTrigger:{trigger:cards[i+1],start:"top 90%",end:"top 24%",scrub:true}}));
        const track=$("#project-track"), pan=()=>Math.max(0,track.scrollWidth-$("#project-window").clientWidth+parseFloat(getComputedStyle($("#project-window")).paddingLeft)||0);
        const slide=G.to(track,{x:()=>-pan(),ease:"none",scrollTrigger:{trigger:"#project-window",pin:".project-window",start:"center center",end:()=>"+="+Math.max(220,pan()),scrub:.8,invalidateOnRefresh:true,onUpdate:self=>{
          const n=1+Math.round(self.progress*(D.projects.length-1));
          $("#project-position").textContent=String(n).padStart(2,"0")+" / "+String(D.projects.length).padStart(2,"0");
        }}});
        projectTrigger=slide.scrollTrigger;
        G.to("#contact-heading",{scale:1.07,ease:"none",scrollTrigger:{trigger:"#contact",start:"top 90%",end:"bottom bottom",scrub:1}});
      }
      G.from(".bento-card",{y:desktop?45:18,opacity:.25,duration:.55,stagger:.09,scrollTrigger:{trigger:"#about-grid",start:"top 91%",once:true}});
      const values=$$(".metric-value");
      S.create({trigger:".metric-row",start:"top 90%",once:true,onEnter:()=>values.forEach(el=>{
        const n={value:0},end=Number(el.dataset.value);
        G.to(n,{value:end,duration:.85,roundProps:"value",onUpdate:()=>{el.textContent=String(n.value).padStart(2,"0");}});
      })});
      G.from(".skill",{y:desktop?-20:10,opacity:.28,duration:.32,stagger:.035,scrollTrigger:{trigger:"#skill-list",start:"top 92%",once:true}});
      return ()=>{
        ctx.teardown?.();
        document.body.classList.remove("has-motion");
        projectTrigger=null;
        values.forEach(el=>{el.textContent=String(el.dataset.value).padStart(2,"0");});
      };
    });
  }
  function jumpTo(el, immediate=false) {
    if(lenis) lenis.scrollTo(el,{offset:-90,immediate});
    else el.scrollIntoView({behavior:immediate||motion.matches?"instant":"smooth",block:"start"});
  }
  function installPointer() {
    const cursor=$(".cursor"),fine=matchMedia("(min-width: 768px) and (pointer: fine)");
    document.addEventListener("pointermove",event=>{
      if(classic||motion.matches||!fine.matches||event.pointerType!=="mouse"){cursor.classList.remove("active","magnetized");return;}
      const g=event.target.closest(".magnetic"), card=event.target.closest(".bento-card");
      let {clientX:x,clientY:y}=event;
      if(g){const rect=g.getBoundingClientRect();x+=(rect.left+rect.width/2-x)*.17;y+=(rect.top+rect.height/2-y)*.17;}
      cursor.classList.add("active");cursor.classList.toggle("magnetized",!!g);
      cursor.style.transform="translate("+x+"px,"+y+"px) translate(-50%,-50%)";
      if(card) {const r=card.getBoundingClientRect(),px=(event.clientX-r.left)/r.width,py=(event.clientY-r.top)/r.height;card.style.setProperty("--x",(px*100)+"%");card.style.setProperty("--y",(py*100)+"%");if(window.gsap)window.gsap.to(card,{rotateX:(.5-py)*5,rotateY:(px-.5)*5,duration:.22,overwrite:"auto"});else card.style.rotate="x "+((.5-py)*5)+"deg";}
    },{passive:true});
    document.documentElement.addEventListener("pointerleave",()=>cursor.classList.remove("active","magnetized"));
    $$(".bento-card").forEach(card=>card.addEventListener("pointerleave",()=>{card.style.rotate="";if(window.gsap)window.gsap.to(card,{rotateX:0,rotateY:0,duration:.22,overwrite:"auto"});}));
  }
  async function copyEmail() {
    const email=D.contact.email.trim();
    if(!email) return;
    const out=$("#copy-status");
    try{
      await navigator.clipboard.writeText(email);
      out.textContent="Đã copy!";
      if(!motion.matches) for(let i=0;i<12;i++) {
        const p=document.createElement("span");p.className="confetti";
        const angle=(i/12)*Math.PI*2, distance=27+i%4*13;
        p.style.setProperty("--cx",Math.cos(angle)*distance+"px");p.style.setProperty("--cy",Math.sin(angle)*distance+"px");p.style.setProperty("--rotation",(i*36)+"deg");p.style.setProperty("--particle",["#1942ef","#6683ff","#9ea6bb"][i%3]);
        $("#celebration").append(p);p.addEventListener("animationend",()=>p.remove(),{once:true});
      }
    }catch{out.textContent="Không sao chép tự động được. Email: "+email;}
  }
  render();
  $("#mode").addEventListener("click",()=>setClassic(!classic));
  $("#copy-email").addEventListener("click",copyEmail);
  ["#print-cv","#print-classic"].forEach(s=>$(s).addEventListener("click",()=>window.print()));
  $("#skill-filters").addEventListener("click",ev=>{const b=ev.target.closest("[data-group]");if(!b)return;group=b.dataset.group;activeSkill=null;showSkills();});
  $("#skill-list").addEventListener("click",ev=>updateSkill(ev.target));
  $("#skill-list").addEventListener("focusin",ev=>updateSkill(ev.target));
  $("#project-track").addEventListener("click",ev=>{const p=ev.target.closest("[data-project]");if(p)openProject(p);});
  $("#project-track").addEventListener("focusin",ev=>{
    if(!projectTrigger||!ev.target.matches(":focus-visible"))return;
    const card=ev.target.closest("[data-project]"),cards=$$(".project-card");
    if(!card||cards.length<2)return;
    const target=projectTrigger.start+(projectTrigger.end-projectTrigger.start)*(cards.indexOf(card)/(cards.length-1));
    if(lenis)lenis.scrollTo(target,{immediate:true});else window.scrollTo(0,target);
  });
  $("#close-dialog").addEventListener("click",closeProject);
  dialog.addEventListener("click",ev=>{if(ev.target===dialog)closeProject();});
  dialog.addEventListener("close",()=>{lenis?.start();lastProject?.focus({preventScroll:true});});
  document.addEventListener("click",ev=>{
    const a=ev.target.closest('a[href^="#"]');
    if(!a||ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey)return;
    const el=document.getElementById(a.hash.slice(1));
    if(!el)return;
    ev.preventDefault();
    if(classic&&el.closest("#story"))setClassic(false);
    if(a.hash!==location.hash) history.pushState(null,"",a.hash);
    jumpTo(el);
  });
  addEventListener("hashchange",()=>{const el=document.getElementById(location.hash.slice(1));if(el&&!classic)jumpTo(el,true);});
  addEventListener("scroll",scrollProgress,{passive:true});addEventListener("resize",scrollProgress,{passive:true});
  installPointer();setupMotion();
  if(document.fonts?.ready)document.fonts.ready.then(()=>window.ScrollTrigger?.refresh()).catch(()=>{});
})();

