const lessons = [
{t:"Editing Fundamentals",d:"Master the basic tools and timeline workflow.",tags:["Cutting","Timeline","Workflow"],sections:[
["What you'll learn","Understand the editing timeline, importing footage, organizing clips, trimming, splitting, deleting mistakes, and building a clean sequence."],
["Core workflow","Import → Organize → Rough cut → Fine cut → Audio → Color → Graphics → Review → Export."],
["Practice","Create a 30–60 second sequence from raw footage. Remove dead time, rearrange clips and make the story easy to follow."],
["Editor rule","Start with the story. Effects come later."]]},
{t:"Pacing & Rhythm",d:"Learn how timing changes the feeling of a video.",tags:["Pacing","Rhythm","Cuts"],sections:[
["What you'll learn","Fast pacing can create energy; slower pacing can create emotion, clarity or suspense."],
["Practice","Make the same footage twice: one fast and one slow. Compare what changes emotionally."],
["Key idea","A cut should happen because the story, information, movement or emotion calls for it."]]},
{t:"Storytelling for Editors",d:"Turn separate clips into a story people want to finish.",tags:["Story","Structure","Emotion"],sections:[
["Story structure","Beginning → context → conflict/problem → progression → payoff → ending."],
["Editor questions","What does the viewer need to know? What should they feel? Why should they keep watching?"],
["Practice","Take 10 random clips and arrange them into a beginning, middle and end."]]},
{t:"B-Roll & Visual Storytelling",d:"Use supporting footage to make dialogue and stories more visual.",tags:["B-roll","A-roll","J/L cuts"],sections:[
["A-roll vs B-roll","A-roll is the main speech/interview. B-roll supports what is being said and gives the viewer visual variety."],
["J-cuts & L-cuts","Let audio start before a visual cut, or let audio continue after the visual changes."],
["Practice","Cover a talking-head clip with relevant B-roll without hiding important information."]]},
{t:"Audio Fundamentals",d:"Build a clean, balanced audio foundation.",tags:["Voice","Music","Levels"],sections:[
["Priority","When someone speaks: Voice > Music > Sound effects."],
["Practice","Clean a dialogue clip, add background music, use fades and keep the voice clearly understandable."],
["Rule","Bad audio can make good visuals feel amateur."]]},
{t:"Color Correction Basics",d:"Fix exposure, white balance, contrast and saturation.",tags:["Exposure","WB","Contrast"],sections:[
["Correction order","Exposure → White balance → Contrast → Highlights → Shadows → Saturation → Skin tones."],
["Practice","Correct one underexposed clip and one overly warm clip. Aim for natural results."],
["Rule","Correct first. Grade later."]]},
{t:"Transitions",d:"Use cuts, movement and motivated transitions instead of random effects.",tags:["Transitions","Movement","Cuts"],sections:[
["Best transition","A movement match can be stronger than a preset transition."],
["Examples","Camera moves right → next shot starts moving right. A person passes the lens → hide the cut."],
["Practice","Create three transitions using movement, an object and a natural obstruction."]]},
{t:"Text & Captions",d:"Create readable captions and useful on-screen text.",tags:["Captions","Typography","Safe area"],sections:[
["Principles","Keep captions readable, timed to speech, consistent in style and placed inside safe areas."],
["Practice","Caption a 30-second talking-head clip and highlight only important words."],
["Rule","Captions should improve comprehension, not become visual clutter."]]},
{t:"Music & Beat Editing",d:"Use music to shape energy without letting it control the story.",tags:["Music","Beats","Rhythm"],sections:[
["Workflow","Choose music for the story first, then mark important beats and moments."],
["Practice","Cut selected visuals to major beats, then make a second version where cuts follow information instead."],
["Rule","Beat syncing is a tool, not the entire editing style."]]},
{t:"Short-Form Foundations",d:"Build Reels and Shorts around a strong hook and payoff.",tags:["Reels","Shorts","Hooks"],sections:[
["Formula","Hook → context → value → payoff → one CTA."],
["Hook types","Question, result, mistake, curiosity, number, strong statement."],
["Practice","Create three different hooks for the same 30-second idea."]]},
{t:"Retention Editing",d:"Keep viewers engaged with information and visual changes.",tags:["Retention","Pattern interrupt","Pacing"],sections:[
["Retention tools","B-roll, graphics, zooms, new information, questions, reveals and sound changes."],
["Practice","Watch your Short and mark every boring moment. Fix the structure before adding effects."],
["Rule","Every second needs a reason, not necessarily an effect."]]},
{t:"Sound Design",d:"Use ambience, foley and effects to create a believable world.",tags:["Foley","SFX","Ambience"],sections:[
["Four layers","Voice, music, sound effects and ambience."],
["Foley","Match physical actions with sounds: footsteps, doors, clicks and movement."],
["Practice","Create a 30-second cinematic scene with at least one ambience layer, three SFX and one intentional silence."]]},
{t:"YouTube Editing",d:"Edit 5–15 minute videos for clarity and long-form retention.",tags:["YouTube","A-roll","B-roll"],sections:[
["Structure","Hook → promise/context → main content → payoff → CTA."],
["Editing","Remove repetition and dead time while preserving natural speech. Use B-roll, graphics and screen recordings to maintain visual variety."],
["Practice","Edit a 5–8 minute video and divide it into clear sections."]]},
{t:"Advanced Timeline Workflow",d:"Organize complex projects so editing stays fast and clean.",tags:["Workflow","Organization","Efficiency"],sections:[
["Organization","Use clear folders/bins, consistent clip names, separate audio/video layers and a predictable timeline structure."],
["Practice","Build a reusable project template with tracks for dialogue, music, SFX, ambience, B-roll and graphics."],
["Rule","A clean timeline saves time later."]]},
{t:"Keyframes",d:"Animate scale, position, rotation and opacity with control.",tags:["Keyframes","Animation","Motion"],sections:[
["Core idea","A keyframe stores a value at a specific time. Multiple keyframes create movement."],
["Practice","Animate a subtle 100% → 108% zoom and a text slide-in. Try smooth easing where available."],
["Rule","Subtle motion often looks more professional than extreme motion."]]},
{t:"Advanced CapCut Techniques",d:"Use masking, speed ramps, overlays and motivated motion.",tags:["Masking","Speed ramp","Overlays"],sections:[
["Techniques","Masking, speed ramps, motion blur, blend modes, hidden cuts and motion-based transitions."],
["Practice","Create a 30–45 second cinematic edit using at least five advanced techniques."],
["Rule","Advanced editing means more control, not more effects."]]},
{t:"Motion Graphics",d:"Animate text, shapes, lower thirds and callouts.",tags:["Motion","Text","Graphics"],sections:[
["Kinetic typography","Animate words according to speech rhythm and importance."],
["Graphics","Use lower thirds, arrows, shapes and callouts to explain information."],
["Practice","Create an animated title, lower third, callout and kinetic-caption sequence."]]},
{t:"Advanced Color Grading",d:"Match clips and create intentional visual moods.",tags:["Color","Matching","Looks"],sections:[
["Correction vs grading","Correction fixes footage. Grading creates a visual mood or style."],
["Workflow","Exposure → white balance → contrast → highlights/shadows → saturation → skin → match clips → creative grade."],
["Practice","Make natural, warm cinematic and cool dramatic versions of the same clips."]]},
{t:"Professional Audio & Mixing",d:"Build clean dialogue, balanced music and cinematic sound.",tags:["EQ","Compression","Mixing"],sections:[
["Audio hierarchy","Voice should remain clear. Music and SFX support it rather than compete with it."],
["Tools","Noise reduction, EQ, compression, fades, ducking and ambience can improve consistency."],
["Practice","Create four audio layers and add one sound bridge plus one intentional silence."]]},
{t:"YouTube Long-Form Project",d:"Build a complete 5–8 minute YouTube video.",tags:["Project","YouTube","Story"],sections:[
["Project brief","Topic: How I Started Learning Video Editing From Zero."],
["Structure","0:00 hook → 0:15 context → learning journey → mistakes → lessons → result → CTA."],
["Deliverable","Use A-roll, B-roll, captions, music, sound design, color and clear pacing."]]},
{t:"Advanced Reels & Shorts",d:"Create high-retention short-form content with repeatable systems.",tags:["Retention","Hooks","Repurpose"],sections:[
["Short formula","Hook → context → value → payoff → CTA."],
["Advanced tools","Visual hooks, pattern interrupts, information-based cuts, punch-ins, silence, before/after and sound design."],
["Practice","Turn one 5–10 minute video into three distinct Shorts: educational, strong opinion and story."]]},
{t:"AI-Assisted Video Editing",d:"Use AI to speed repetitive work while keeping human creative control.",tags:["AI","Workflow","Repurposing"],sections:[
["AI can help","Transcription, clip discovery, hook ideas, scripts, B-roll ideas, captions, translation, audio cleanup and repurposing."],
["Human role","You decide what matters, what feels authentic and what should be published."],
["Practice","Take a 10+ minute video, use AI to find five moments and create two Shorts from the best ideas."]]},
{t:"Editing for Different Niches",d:"Adapt editing style to creators, brands, churches, food, real estate and tech.",tags:["Niches","Style","Clients"],sections:[
["Think audience first","A restaurant ad, church highlight, podcast Short and tech tutorial need different pacing, sound and graphics."],
["Practice","Edit the same 20-second concept in two different niche styles."],
["Rule","The client and audience determine the style."]]},
{t:"Portfolio Building",d:"Turn practice projects into evidence that can win clients.",tags:["Portfolio","Proof","Positioning"],sections:[
["Portfolio target","Aim for 5–7 strong, relevant samples rather than dozens of weak ones."],
["Include","Short-form, podcast clip, product/ad, event highlight, YouTube edit and before/after if possible."],
["Practice","Remove your weakest work and write a one-sentence explanation for each strong project."]]},
{t:"Freelance Foundations",d:"Turn your editing skill into a clear service.",tags:["Freelance","Offer","Niche"],sections:[
["Positioning","Don't just say 'I edit videos.' Say who you help, what you make and what problem you solve."],
["Example","I help creators turn long-form content into engaging Shorts."],
["Practice","Choose one primary niche and one primary service."]]},
{t:"Building Your Freelance System",d:"Create a repeatable workflow from brief to delivery.",tags:["Clients","Workflow","Revisions"],sections:[
["Client workflow","Brief → agreement/payment → files → edit → review → revisions → approval → delivery → follow-up."],
["Boundaries","Define scope, turnaround and revision rounds before starting."],
["Practice","Write your own client brief template and delivery checklist."]]},
{t:"Client Acquisition",d:"Find prospects, personalize outreach and start conversations.",tags:["Outreach","Prospects","Sales"],sections:[
["Prospect criteria","Active content, clear need, relevant niche and potential ability to pay."],
["Pitch formula","Observation → opportunity → proof → invitation."],
["Practice","Research 20 prospects and send 5 personalized pitches. Track replies and follow-ups."]]},
{t:"Client Acquisition at Scale",d:"Build a consistent daily prospecting and follow-up system.",tags:["Outreach","Tracking","Funnel"],sections:[
["Track","Prospects → replies → conversations → calls → proposals → clients → revenue."],
["Daily system","Find 5 prospects, send 3–5 quality pitches, follow up with previous prospects and improve your portfolio."],
["Rule","Fix the bottleneck. More outreach won't fix a weak offer or portfolio."]]},
{t:"Pricing & Retainers",d:"Package your service around value, scope and recurring work.",tags:["Pricing","Packages","Retainers"],sections:[
["Package examples","Starter: 4 Shorts/month. Growth: 8. Scale: 12–20. Customize pricing based on complexity, revisions and turnaround."],
["Pricing principle","Don't permanently underprice. Increase value as skill, speed, proof and results improve."],
["Practice","Create three service packages and write exactly what is included in each."]]},
{t:"Building Your Video Editing Business",d:"Put skill, portfolio, clients, AI and growth into a 90-day plan.",tags:["Business","90-day","Growth"],sections:[
["The full system","Skill → portfolio → positioning → outreach → conversation → client → results → testimonial → retainer."],
["90-day plan","Days 1–30: build skill and 10–15 projects. Days 31–60: consistent outreach and first clients. Days 61–90: improve pricing, workflow and retainers."],
["Final challenge","Build five excellent portfolio pieces, contact prospects consistently and improve from real feedback."],
["Final rule","Learn → Practice → Create → Publish → Get feedback → Improve → Sell → Deliver → Repeat."]]}
];

const $ = s => document.querySelector(s);
const nav = $("#lessonNav"), grid=$("#lessonGrid"), view=$("#lessonView"), content=$("#lessonContent");
let current=0;
let completed=JSON.parse(localStorage.getItem("ve_completed")||"[]");
let theme=localStorage.getItem("ve_theme")||"dark";
if(theme==="light") document.body.classList.add("light");

function updateProgress(){
  const pct=Math.round(completed.length/lessons.length*100);
  $("#progressText").textContent=pct+"%"; $("#progressBar").style.width=pct+"%";
  $("#ringNumber").textContent=pct+"%"; $("#completedCount").textContent=completed.length;
  const deg=pct*3.6; $(".ring").style.background=`radial-gradient(circle,var(--panel) 57%,transparent 58%),conic-gradient(var(--accent2) 0deg,var(--accent2) ${deg}deg,var(--panel2) ${deg}deg)`;
}
function renderNav(){
  nav.innerHTML=lessons.map((l,i)=>`<button class="nav-item ${i===current?'active':''} ${completed.includes(i)?'done':''}" data-i="${i}"><span class="nav-num">${completed.includes(i)?'✓':i+1}</span><span class="nav-title">${l.t}</span></button>`).join("");
  nav.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>openLesson(+b.dataset.i));
}
function renderGrid(filter=""){
  const q=filter.toLowerCase();
  grid.innerHTML=lessons.map((l,i)=>({l,i})).filter(x=>!q || (x.l.t+" "+x.l.d+" "+x.l.tags.join(" ")).toLowerCase().includes(q)).map(({l,i})=>`
  <article class="lesson-card ${completed.includes(i)?'done':''}" data-i="${i}">
    <div class="top"><span class="lesson-number">LESSON ${String(i+1).padStart(2,"0")}</span><span class="status">${completed.includes(i)?"✓ Complete":"Start →"}</span></div>
    <h3>${l.t}</h3><p>${l.d}</p>
    <div class="tags">${l.tags.map(t=>`<span class="tag">${t}</span>`).join("")}</div>
  </article>`).join("") || `<div class="lesson-section"><h3>No lessons found</h3><p>Try another search term.</p></div>`;
  grid.querySelectorAll("[data-i]").forEach(c=>c.onclick=()=>openLesson(+c.dataset.i));
}
function openLesson(i){
  current=i; const l=lessons[i]; const done=completed.includes(i);
  $("#crumbLesson").textContent=`Lesson ${i+1}: ${l.t}`;
  content.innerHTML=`<article class="lesson-page">
    <div class="lesson-head"><p class="eyebrow">LESSON ${String(i+1).padStart(2,"0")} • ${i<10?"FOUNDATION":i<20?"ADVANCED EDITING":"PRO / FREELANCE"}</p>
    <h2>${l.t}</h2><p class="lead">${l.d}</p><div class="tags">${l.tags.map(t=>`<span class="tag">${t}</span>`).join("")}</div></div>
    <div class="lesson-body">
      ${l.sections.map((s,idx)=>idx===l.sections.length-1 && (i===29 || s[0].toLowerCase().includes("rule")) ? `<div class="rule">🧠 ${s[1]}</div>` : `<section class="lesson-section ${s[0].toLowerCase().includes("practice")||s[0].toLowerCase().includes("project")||s[0].toLowerCase().includes("challenge")?"assignment":""}"><h3>${idx===0?"📌 ":""}${s[0]}</h3><p>${s[1]}</p></section>`).join("")}
      <button class="complete-btn ${done?'completed':''}" id="completeBtn">${done?"✓ Lesson completed — click to undo":"Mark lesson as complete ✓"}</button>
    </div>
  </article>`;
  $("#completeBtn").onclick=()=>toggleComplete(i);
  grid.hidden=true; $(".course-head").hidden=true; $(".stats").hidden=true; view.hidden=false;
  window.scrollTo({top:0,behavior:"smooth"}); renderNav(); updateProgress();
}
function toggleComplete(i){
  if(completed.includes(i)) completed=completed.filter(x=>x!==i); else completed.push(i);
  completed.sort((a,b)=>a-b); localStorage.setItem("ve_completed",JSON.stringify(completed));
  openLesson(i);
}
function back(){
  view.hidden=true; grid.hidden=false; $(".course-head").hidden=false; $(".stats").hidden=false;
  $("#crumbLesson").textContent="Lessons"; renderNav(); renderGrid($("#searchInput").value); updateProgress();
}
$("#backBtn").onclick=back;
$("#searchInput").oninput=e=>renderGrid(e.target.value);
$("#continueBtn").onclick=()=>openLesson(completed.length<lessons.length?Math.max(0,lessons.findIndex((_,i)=>!completed.includes(i))):0);
$("#resetBtn").onclick=()=>{if(confirm("Reset all lesson progress?")){completed=[];localStorage.removeItem("ve_completed");renderNav();renderGrid();updateProgress();}};
$("#themeBtn").onclick=()=>{document.body.classList.toggle("light");theme=document.body.classList.contains("light")?"light":"dark";localStorage.setItem("ve_theme",theme);};
$("#menuBtn").onclick=()=>{$("#sidebar").classList.add("open");$("#overlay").classList.add("show")};
$("#overlay").onclick=()=>{$("#sidebar").classList.remove("open");$("#overlay").classList.remove("show")};
renderNav(); renderGrid(); updateProgress();
