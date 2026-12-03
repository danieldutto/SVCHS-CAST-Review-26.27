{
const TEACHERS=["Gilbert","Parke","Marie","Ruiz","Haro","Terrel","Wilding","DaSilva","Luiz"];
const PASSWORD="SierraVista2027";
const DOM={LS:"Life Science",PS:"Physical Science",ESS:"Earth & Space Science",ETS:"Engineering Design"};
const START=new Date(2027,0,11);
const yt=q=>"https://www.youtube.com/results?search_query="+encodeURIComponent(q);
// Simplified periodic table (main block), Group 17 and chlorine highlighted
const SYM="H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og".split(" ");
function periodicSVG(o){
  const cells=[];let z=0;const put=(p,g)=>{z++;cells.push({z,s:SYM[z-1],p,g})};
  put(1,1);put(1,18);
  for(const p of[2,3]){put(p,1);put(p,2);for(let g=13;g<=18;g++)put(p,g)}
  for(const p of[4,5])for(let g=1;g<=18;g++)put(p,g);
  for(const p of[6,7]){put(p,1);put(p,2);put(p,3);z+=14;for(let g=4;g<=18;g++)put(p,g)}
  const W=44,H=44,X=46,Y=24;
  const cell=c=>{const x=X+(c.g-1)*W,y=Y+(c.p-1)*H,cl=c.s==o.el,g17=c.g==o.group&&c.z!=1;
    return `<g><rect x="${x+1}" y="${y+1}" width="${W-2}" height="${H-2}" rx="4" fill="${cl?"var(--green)":g17?"color-mix(in srgb,var(--baby) 55%,var(--bg))":"var(--soft)"}" stroke="${cl?"var(--green)":"var(--line)"}"/><text x="${x+5}" y="${y+13}" font-size="9" fill="${cl?"#fff":"var(--mute)"}">${c.z}</text><text x="${x+W/2}" y="${y+33}" text-anchor="middle" font-size="16" font-weight="700" fill="${cl?"#fff":"var(--ink)"}">${c.s}</text></g>`};
  const heads=Array.from({length:18},(_,k)=>`<text x="${X+k*W+W/2}" y="${Y-10}" text-anchor="middle" font-size="12" font-weight="${k+1==o.group?700:400}" fill="${k+1==o.group?"var(--ink)":"var(--mute)"}">${k+1}</text>`).join("");
  const rows=Array.from({length:7},(_,k)=>`<text x="${X-10}" y="${Y+k*H+H/2+4}" text-anchor="end" font-size="12" fill="var(--mute)">${k+1}</text>`).join("");
  const gx=X+(o.group-1)*W+W/2,anc=o.group<10?"start":"end";
  return `<figure style="margin:6px 0 18px"><div class="scroll"><svg viewBox="0 0 ${X+18*W+8} ${Y+7*H+72}" style="width:100%;min-width:560px;display:block;font-family:inherit" role="img" aria-label="${o.aria}">
  <text x="${X-10}" y="${Y-10}" text-anchor="end" font-size="11" fill="var(--mute)">Group</text><text x="4" y="${Y+H/2+4}" font-size="11" fill="var(--mute)" transform="rotate(-90 10 ${Y+H*3.5})"></text>${heads}${rows}${cells.map(cell).join("")}
  <text x="${X}" y="${Y+7*H+64}" font-size="11" fill="var(--mute)">Rows are periods 1–7. Lanthanides and actinides not shown.</text>
  <path d="M${gx} ${Y+7*H+4} V${Y+7*H+22}" stroke="var(--ink)" stroke-width="1.5"/><text x="${o.group<10?gx-W/2+2:gx}" y="${Y+7*H+40}" text-anchor="${anc}" font-size="13" font-weight="700" fill="var(--ink)">${o.label}</text></svg></div>
  <figcaption class="muted" style="margin-top:4px">${o.caption}</figcaption></figure>`;
}
const FIG={
  q2:()=>periodicSVG({group:17,el:"Cl",label:"Group 17 (halogens): 7 valence electrons",aria:"Periodic table with Group 17 highlighted and chlorine marked",caption:"Periodic table. Chlorine (Cl, atomic number 17) is shaded green, in Group 17, Period 3."}),
  q8:()=>periodicSVG({group:1,el:"Na",label:"Group 1 (alkali metals): 1 valence electron",aria:"Periodic table with Group 1 highlighted and sodium marked",caption:"Periodic table. Sodium (Na, atomic number 11) is shaded green, in Group 1, Period 3. Elements in the same group (column) react in similar ways."})
};
// Each item: week, standard, domain, question, options, answer index, hint, video search, reasoning
const Q=[
[1,"HS-LS1-1","LS","A single base in the gene for a digestive enzyme is changed. Afterward, the enzyme no longer breaks down its target molecule. Which explanation is best?",["The cell can no longer make ATP","The amino acid sequence changed, which changed the enzyme's shape","The enzyme now contains DNA instead of amino acids","The mutation changed the cell membrane"],1,"DNA is a code. Every 3 bases (a codon) tells the ribosome which amino acid to add. The order of amino acids decides how a protein folds, and an enzyme's shape decides what it can do.","Amoeba Sisters protein synthesis","A changed base can change a codon, which can change one amino acid. A different amino acid sequence can fold into a different shape, so the enzyme's active site no longer fits its target."],
[1,"HS-PS1-1","PS","Chlorine is in Group 17 and has 7 valence electrons. What ion does chlorine most likely form?",["Cl²⁺","Cl⁺","Cl⁻","Cl²⁻"],2,"Look at the outer shell. Atoms gain or lose electrons to reach a full outer shell of 8. Is it easier for chlorine to gain 1 or lose 7?","Crash Course Chemistry periodic table valence electrons","Chlorine needs just one more electron to have 8 valence electrons. Gaining one negative electron gives it a 1− charge: Cl⁻."],
[1,"HS-ESS1-1","ESS","Where does the energy that reaches Earth as sunlight come from?",["Burning of gases on the Sun's surface","Nuclear fusion of hydrogen into helium in the Sun's core","Nuclear fission of uranium in the Sun","Friction from the Sun spinning"],1,"Stars are not on fire. In the core, pressure and temperature are so high that small nuclei are forced together, and a tiny bit of mass becomes a huge amount of energy (E = mc²).","how the sun produces energy nuclear fusion","In the Sun's core, hydrogen nuclei fuse into helium. The products have slightly less mass, and that missing mass is released as energy that eventually leaves the Sun as light."],
[2,"HS-LS1-2","LS","During a long run, muscle cells need more oxygen. Which two body systems work together most directly to deliver it?",["Digestive and skeletal","Nervous and excretory","Respiratory and circulatory","Immune and endocrine"],2,"Follow the oxygen: where does it enter the body, and what carries it to the cells? Organ systems interact like parts of one machine.","Amoeba Sisters human body systems interactions","The respiratory system brings oxygen into the lungs, and the circulatory system (heart, blood vessels, red blood cells) carries it to the muscles."],
[2,"HS-PS2-1","PS","A 2 kg cart is pushed with a net force of 10 N. What is its acceleration?",["0.2 m/s²","5 m/s²","12 m/s²","20 m/s²"],1,"Newton's second law: F = m × a. Rearrange to a = F ÷ m. Plug in the force and the mass.","Newton's second law F=ma explained","a = F ÷ m = 10 N ÷ 2 kg = 5 m/s²."],
[2,"HS-ESS2-1","ESS","The Himalaya Mountains are still rising. What is causing this?",["Two continental plates colliding","An oceanic plate sinking under another oceanic plate","Two plates pulling apart at a ridge","A hot spot under the plate"],0,"The Indian plate is moving north into the Eurasian plate. Both carry thick, light continental crust, so neither sinks easily. What happens to the crust when it has nowhere to go?","plate tectonics convergent boundaries Himalayas","At a continental–continental convergent boundary, neither plate subducts, so the crust crumples and thickens, pushing up huge mountain ranges like the Himalayas."],
[3,"HS-LS1-3","LS","When your body temperature rises on a hot day, you sweat until your temperature returns to normal. This is an example of:",["Positive feedback","Negative feedback that maintains homeostasis","Natural selection","Cellular respiration"],1,"Feedback loops either push a change further (positive) or reverse it back toward a set point (negative). Which one keeps conditions stable?","Amoeba Sisters homeostasis feedback","Sweating cools the body, reversing the temperature rise. A response that counteracts a change and returns the body to its set point is negative feedback, which maintains homeostasis."],
[3,"HS-PS1-2","PS","Sodium (Na) reacts violently with water. Which element would most likely react in a similar way?",["Magnesium (Mg)","Potassium (K)","Neon (Ne)","Chlorine (Cl)"],1,"Elements in the same column (group) have the same number of valence electrons, so they react in similar ways.","periodic table groups alkali metals reactivity","Potassium is in Group 1 with sodium. Both have 1 valence electron they lose easily, so both react strongly with water. Potassium is actually even more reactive."],
[3,"HS-ESS2-2","ESS","As Arctic sea ice melts, darker ocean water is exposed, which absorbs more sunlight and causes more warming and melting. This is an example of:",["A negative feedback that stabilizes climate","A positive feedback that amplifies change","A change that has no effect on climate","Plate tectonics"],1,"Albedo means how much light a surface reflects. White ice reflects a lot; dark water absorbs a lot. Does this loop slow down the melting or speed it up?","ice albedo feedback explained","Less ice means more heat absorbed, which means even less ice. A loop that makes the original change bigger is a positive feedback."],
[4,"HS-LS1-4","LS","Why is mitosis important for a growing teenager?",["It produces sex cells with half the chromosomes","It produces genetically identical cells for growth and repair","It creates genetic variation","It turns glucose into ATP"],1,"There are two types of cell division. One makes gametes (meiosis). The other makes copies of body cells. Which one adds more skin, bone and muscle cells?","Amoeba Sisters mitosis","Mitosis divides one body cell into two genetically identical daughter cells. This is how organisms grow and replace damaged cells."],
[4,"HS-PS3-1","PS","A 1 kg ball is dropped from 5 m (use g = 10 m/s²). Ignoring air resistance, how much kinetic energy does it have just before it hits the ground?",["5 J","10 J","50 J","500 J"],2,"Energy is conserved. At the top it has gravitational potential energy PE = m × g × h. As it falls, PE turns into kinetic energy.","conservation of energy potential kinetic energy","PE = mgh = 1 × 10 × 5 = 50 J. With no air resistance, all of it becomes kinetic energy: 50 J."],
[4,"HS-ESS3-5","ESS","Atmospheric CO₂ measured in Hawaii rises every year, but it also dips a little each summer. What best explains the summer dip?",["Volcanoes stop erupting in summer","Plants in the Northern Hemisphere grow and take in more CO₂ by photosynthesis","The ocean releases more CO₂ when it is warm","People burn more fossil fuels in summer"],1,"Most of Earth's land and forests are in the Northern Hemisphere. What do leaves do with CO₂ during the growing season?","Keeling curve explained seasonal cycle","During the Northern Hemisphere summer, plants photosynthesize more and pull CO₂ out of the air, causing the seasonal dip. The long-term rise comes mainly from burning fossil fuels."],
[5,"HS-LS1-5","LS","What is the main energy change that happens during photosynthesis?",["Chemical energy is changed into light energy","Light energy is changed into chemical energy stored in glucose","Heat energy is changed into light energy","Chemical energy in glucose is changed into ATP"],1,"6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂. Where does the energy start, and where is it stored at the end?","Amoeba Sisters photosynthesis","Chloroplasts capture light energy and use it to build glucose from CO₂ and water. The energy is stored in the chemical bonds of glucose."],
[5,"HS-PS1-5","PS","Why does raising the temperature usually make a chemical reaction go faster?",["It increases the mass of the reactants","Particles move faster and collide more often with more energy","It lowers the number of particles","It makes the products more stable"],1,"For a reaction to happen, particles must collide with enough energy (activation energy). What does heating do to particle motion?","collision theory reaction rate temperature","Higher temperature means faster-moving particles, so they collide more often and more collisions have enough energy to react."],
[5,"HS-ESS3-1","ESS","Many early cities were built in river valleys. Which statement best describes the trade-off?",["Rivers offer fertile soil and water, but bring flood risk","River valleys have no natural hazards","Rivers mainly provide oil and coal","River valleys protect cities from earthquakes"],0,"Think about what humans need (water, farmland, transport) and what natural hazards come with living near that resource.","natural resources and natural hazards human activity","Rivers supply water, fertile soil and transport, so people settle near them. The same rivers flood, so communities face a natural hazard in exchange for the resources."],
[6,"HS-LS1-7","LS","During cellular respiration, what happens to the energy stored in glucose?",["It is destroyed","It is transferred to ATP as bonds are broken and oxygen is used","It is turned into sunlight","It is stored as DNA"],1,"C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy (ATP). Energy is never destroyed; it moves into a form cells can use.","Amoeba Sisters cellular respiration","Bonds in glucose and oxygen are broken and new bonds form in CO₂ and water. The net energy released is captured in ATP, which cells use for work."],
[6,"HS-PS1-7","PS","4 g of hydrogen reacts completely with 32 g of oxygen to form water. What is the mass of water produced?",["28 g","32 g","36 g","40 g"],2,"Atoms are not created or destroyed in a chemical reaction, they are only rearranged. What does that say about the total mass?","conservation of mass chemical reactions","By conservation of mass, mass of products = mass of reactants: 4 g + 32 g = 36 g."],
[6,"HS-ESS1-4","ESS","Mars is farther from the Sun than Earth. Compared with Earth, Mars has:",["A shorter year","A longer year","The same length of year","No orbit"],1,"Kepler's third law: planets farther from the Sun travel a longer path and move more slowly in their orbits.","Kepler's laws of planetary motion","Mars has a bigger orbit and moves more slowly, so it takes about 687 Earth days to orbit once. Its year is longer."],
[7,"HS-LS2-1","LS","A deer population grows quickly, then levels off at about 500 deer for many years. What best explains the leveling off?",["The deer stopped reproducing","The population reached the carrying capacity set by limited resources","Deer populations always stop at 500","There were no predators"],1,"Picture an S-shaped curve. Food, water, space and predators limit how many individuals an ecosystem can support.","carrying capacity logistic growth","Limited resources and other factors set a carrying capacity. Births and deaths balance, so the population levels off near that number."],
[7,"HS-LS2-4","LS","Producers in a food web store 10,000 kcal of energy. About how much energy reaches the primary consumers?",["10,000 kcal","5,000 kcal","1,000 kcal","10 kcal"],2,"Use the 10% rule: only about 10% of energy passes to the next level. The rest is used for life processes or lost as heat.","energy pyramid 10 percent rule","About 10% of 10,000 kcal = 1,000 kcal. Most energy is used by the producers or released as heat."],
[7,"HS-PS4-1","PS","A sound wave travels at 340 m/s and has a frequency of 170 Hz. What is its wavelength?",["0.5 m","2 m","170 m","57,800 m"],1,"Wave speed = frequency × wavelength (v = fλ). Rearrange: λ = v ÷ f.","wave speed frequency wavelength equation","λ = v ÷ f = 340 ÷ 170 = 2 m."],
[8,"HS-LS2-5","LS","How does cutting down a large forest affect the amount of CO₂ in the atmosphere?",["It decreases CO₂ because trees release CO₂","It increases CO₂ because fewer plants remove it through photosynthesis","It has no effect on CO₂","It turns CO₂ into oxygen"],1,"In the carbon cycle, photosynthesis removes CO₂ from the air and respiration or burning adds it back. Which side does removing trees weaken?","carbon cycle explained","Trees take in CO₂ for photosynthesis. With fewer trees, less CO₂ is removed, and burning or decaying wood releases stored carbon, so atmospheric CO₂ increases."],
[8,"HS-LS3-3","LS","Two pea plants that are both Aa (heterozygous) are crossed. What percent of offspring will show the recessive trait (aa)?",["0%","25%","50%","75%"],1,"Draw a Punnett square: A and a across the top, A and a down the side. Count the boxes with aa.","Amoeba Sisters Punnett squares","The Punnett square gives AA, Aa, Aa, aa. One out of four is aa, so 25% show the recessive trait."],
[8,"HS-PS2-4","PS","Two objects attract by gravity. If the distance between them doubles, the gravitational force becomes:",["Twice as strong","Half as strong","One-fourth as strong","Unchanged"],2,"Gravity follows an inverse-square law: F is proportional to 1/d². What is 1/(2)²?","Newton's law of universal gravitation inverse square","Doubling d makes d² four times larger, so the force is 1/4 as strong."],
[9,"HS-LS4-4","LS","A patient stops taking antibiotics early, and later the infection returns and the drug no longer works. Which explains this best?",["The bacteria decided to become resistant","Resistant bacteria survived, reproduced, and passed on resistance","The antibiotic made all the bacteria stronger","The patient became resistant"],1,"Natural selection: there is variation in a population, some traits help survival, and survivors pass on those traits.","Amoeba Sisters natural selection antibiotic resistance","A few bacteria already had resistance genes. The antibiotic killed the others, so resistant bacteria survived and reproduced, making a resistant population."],
[9,"HS-LS4-1","LS","Which evidence most strongly supports that humans and chimpanzees share a common ancestor?",["Both live on land","Their DNA sequences are about 98% similar","Both eat fruit","Both have hair of the same color"],1,"Evidence for common ancestry includes fossils, anatomy, embryos and molecular evidence. Which kind compares the genetic code itself?","evidence for evolution DNA common ancestry","Very similar DNA sequences are best explained by inheritance from a shared ancestor, with few changes since the two lineages split."],
[9,"HS-PS2-5","PS","In a generator, a magnet is spun inside a coil of wire. What is produced?",["A gravitational field","An electric current in the wire","Sound energy only","A permanent magnet"],1,"A changing magnetic field near a conductor pushes electrons along it. This is electromagnetic induction.","electromagnetic induction generator explained","A moving magnet changes the magnetic field through the coil, which induces an electric current. This is how power plants make electricity."],
[10,"HS-ESS1-5","ESS","Scientists sample ocean-floor rock at different distances from a mid-ocean ridge. Where is the rock youngest?",["Closest to the ridge","Farthest from the ridge","Rock is the same age everywhere","Near the continents"],0,"At a mid-ocean ridge, plates pull apart and magma rises to form new crust. The new crust then moves away on both sides like conveyor belts.","seafloor spreading rock age mid ocean ridge","New crust forms at the ridge and spreads outward, so rock is youngest at the ridge and gets older with distance from it."],
[10,"HS-PS4-4","PS","Why can ultraviolet (UV) light damage skin cells while visible light usually does not?",["UV has a lower frequency","UV photons have higher frequency and more energy","UV travels slower","Visible light has more energy than UV"],1,"For electromagnetic waves, energy rises with frequency (E = hf). Where is UV on the spectrum compared with visible light?","electromagnetic spectrum energy frequency UV","UV has a higher frequency than visible light, so each photon carries more energy, enough to damage DNA in skin cells."],
[10,"HS-ETS1-3","ETS","A team is designing a water filter for a village. It must remove bacteria, cost under $20, and be easy to repair. What is the best way to choose a final design?",["Pick the cheapest design","Pick the design that looks best","Test each design against all criteria and constraints and choose the best trade-off","Use the first design that works"],2,"Engineers define criteria (what success looks like) and constraints (limits like cost). They compare solutions using data and accept trade-offs.","engineering design process criteria constraints trade-offs","A good engineering decision tests every option against all criteria and constraints, then picks the solution with the best overall balance (trade-off)."]
].map((r,i)=>({id:"q"+(i+1),w:r[0],std:r[1],dom:r[2],q:r[3],opts:r[4],a:r[5],hint:r[6],vid:r[7],why:r[8]}));

const weekStart=w=>new Date(START.getTime()+(w-1)*7*864e5);
const fmt=d=>d.toLocaleDateString("en-US",{month:"short",day:"numeric"});
const curWeek=()=>{const d=Math.floor((Date.now()-START)/(7*864e5))+1;return Math.max(1,Math.min(10,d))};
const openWeeks=()=>Date.now()<START?1:curWeek();
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
const app=document.getElementById("app");
const S={teacher:null,first:"",last:"",week:1,i:0,tries:0,picked:[],answers:[],hintOpen:false,staff:false,data:[],dataState:"idle",view:"results",fT:"All",fW:"All",fS:"All"};
// ---- RESULTS STORAGE ----------------------------------------------------
// Paste your Google Apps Script web app URL here (see README.md).
// Leave it blank to save results only in each browser (for testing).
const ENDPOINT="https://script.google.com/macros/s/AKfycbxi5dF-WnyKuU3En50wWnjnGHhI9zQiNtbu1FJ-u_t-5PZI6Yp3gsYpAHkmdUJ51912/exec";
const LOCAL_KEY="cast-review-results";
const localAll=()=>{try{return JSON.parse(localStorage.getItem(LOCAL_KEY)||"{}")}catch(e){return {}}};
async function saveResult(key,rec){
  if(ENDPOINT){await fetch(ENDPOINT,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:"save",key,rec})});return "sheet"}
  const all=localAll();all[key]=rec;localStorage.setItem(LOCAL_KEY,JSON.stringify(all));return "local";
}
async function fetchResults(pw){
  if(ENDPOINT){const r=await fetch(ENDPOINT+"?action=results&key="+encodeURIComponent(pw));const j=await r.json();if(!j.ok)throw{code:j.error||"denied"};return j.results}
  return Object.values(localAll());
}
let staffPw="";

function home(){
  const now=curWeek(),live=Date.now()>=START;
  app.innerHTML=`<section class="band heroband"><div class="wrap hero">
  <div><h1>CAST Weekly Review</h1>
  <p>The <strong>California Science Test (CAST)</strong> is the state science test. High school students take it once, in grade 10, 11 or 12. It is taken on a computer and checks how well you can use the California Next Generation Science Standards: Life Science, Physical Science, Earth and Space Science, and Engineering Design. Many questions give you a model, graph or data set and ask you to explain what is happening.</p>
  <p>Your teachers also use the <strong>Science Interim Assessment Blocks (IABs)</strong>, shorter practice tests built like the CAST. This review gets you ready for both: three questions every week, with a hint after your first try and a full explanation after your second.</p>
  <div class="facts"><div class="fact"><strong>3</strong><span>questions each week</span></div><div class="fact"><strong>10</strong><span>weeks, Jan 11 – Mar 19</span></div></div></div>
  <div class="plate" aria-label="Review calendar"><h3>Review calendar</h3><div class="weeks">${Array.from({length:10},(_,k)=>{const w=k+1,qs=Q.filter(q=>q.w==w);return `<div class="wk ${live&&w==now?"now":""}"><b>Week ${w}</b>${fmt(weekStart(w))}<div class="dots">${qs.map(q=>`<span class="dot" title="${q.std}" style="background:var(--${q.dom})"></span>`).join("")}</div></div>`}).join("")}</div>
  <div class="legend">${Object.entries(DOM).map(([k,v])=>`<span><i style="background:var(--${k})"></i>${v}</span>`).join("")}</div></div>
  </div></section>
  <section class="band blackband" id="pick"><div class="wrap"><h2>Who is your supervising teacher?</h2><p class="muted">Choose your teacher to start this week's questions.</p>
  <div class="teachers">${TEACHERS.map(t=>`<button class="btn tbtn" data-t="${t}">${t}</button>`).join("")}</div>
  <p style="margin-top:22px"><button class="linkbtn" id="staff" style="color:var(--blue)">Teacher sign in →</button></p></div></section>`;
  app.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{S.teacher=b.dataset.t;nameView()});
  app.querySelector("#staff").onclick=()=>S.staff?staffView():loginView();
  scrollTo(0,0);
}

function nameView(){
  const open=openWeeks();
  app.innerHTML=`<section class="band"><div class="card"><span class="tag" style="background:var(--blue)">Teacher: ${esc(S.teacher)}</span>
  <h2 style="margin-top:12px">Enter your name</h2><p class="muted">Use the name your teacher has on the roster so your results show up in the right place.</p>
  <form id="f"><div class="row"><div><label for="first">First name</label><input id="first" autocomplete="given-name" required value="${esc(S.first)}"></div><div><label for="last">Last name</label><input id="last" autocomplete="family-name" required value="${esc(S.last)}"></div></div>
  <label for="wk">Week</label><select id="wk">${Array.from({length:open},(_,k)=>k+1).reverse().map(w=>`<option value="${w}">Week ${w} · ${fmt(weekStart(w))}${w==open?" (this week)":""}</option>`).join("")}</select>
  ${Date.now()<START?`<p class="muted" style="margin-top:8px">The review starts January 11, 2027. Week 1 is open now as a preview.</p>`:""}
  <div class="actions"><button class="btn" type="submit">Start question 1</button><button class="btn ghost" type="button" id="back">Change teacher</button></div></form></div></section>`;
  app.querySelector("#back").onclick=home;
  app.querySelector("#f").onsubmit=e=>{e.preventDefault();S.first=app.querySelector("#first").value.trim();S.last=app.querySelector("#last").value.trim();if(!S.first||!S.last)return;S.week=+app.querySelector("#wk").value;S.i=0;S.answers=[];startQ()};
}

function startQ(){S.tries=0;S.picked=[];S.hintOpen=false;qView()}
function qView(){
  const qs=Q.filter(q=>q.w==S.week),q=qs[S.i],done=S.answers.length>S.i,res=S.answers[S.i];
  const letters="ABCD";
  let fb="";
  if(done&&res.correct)fb=`<div class="note good"><strong>${res.tries==1?"Correct on your first try!":"Correct on your second try!"}</strong><p style="margin:.4em 0 0">${esc(q.why)}</p></div>`;
  else if(done)fb=`<div class="note bad"><strong>Not quite. The correct answer is ${letters[q.a]}: ${esc(q.opts[q.a])}</strong><p style="margin:.4em 0 0"><strong>Why:</strong> ${esc(q.why)}</p></div>`;
  else if(S.tries==1)fb=`<div class="note bad"><strong>Not quite. You have one more try.</strong>${S.hintOpen?`<p style="margin:.5em 0">${esc(q.hint)}</p><a href="${yt(q.vid)}" target="_blank" rel="noopener">Watch a short video on this concept ↗</a>`:`<div class="actions" style="margin-top:10px"><button class="btn ghost" id="hint">Show hint</button></div>`}</div>`;
  app.innerHTML=`<section class="band"><div class="card">
  <div class="muted">${esc(S.first)} ${esc(S.last)} · Week ${S.week} · Question ${S.i+1} of 3</div>
  <div class="progress">${qs.map((_,k)=>`<span class="${k<=S.i?"on":""}"></span>`).join("")}</div>
  <span class="tag" style="background:var(--${q.dom})">${DOM[q.dom]}</span> <span class="muted">Standard ${q.std}</span>
  <p class="qtext">${esc(q.q)}</p>${FIG[q.id]?FIG[q.id]():""}
  <div class="opts">${q.opts.map((o,k)=>{const wrong=S.picked.includes(k)&&k!==q.a,right=done&&k==q.a;return `<button class="opt ${wrong?"wrong":""} ${right?"right":""}" data-k="${k}" ${done||S.picked.includes(k)?"disabled":""}><b>${letters[k]}</b><span>${esc(o)}</span></button>`}).join("")}</div>
  ${fb}
  ${done?`<div class="actions"><button class="btn" id="next">${S.i<2?"Next question":"See my review"}</button></div>`:""}
  </div></section>`;
  app.querySelectorAll(".opt").forEach(b=>b.onclick=()=>pick(+b.dataset.k));
  const h=app.querySelector("#hint");if(h)h.onclick=()=>{S.hintOpen=true;qView()};
  const n=app.querySelector("#next");if(n)n.onclick=()=>{if(S.i<2){S.i++;startQ()}else summary()};
  scrollTo(0,0);
}
function pick(k){
  const q=Q.filter(q=>q.w==S.week)[S.i];
  S.tries++;S.picked.push(k);
  if(k==q.a)S.answers.push({id:q.id,std:q.std,dom:q.dom,correct:true,tries:S.tries,hint:S.hintOpen});
  else if(S.tries>=2)S.answers.push({id:q.id,std:q.std,dom:q.dom,correct:false,tries:2,hint:S.hintOpen});
  qView();
}

async function summary(){
  const qs=Q.filter(q=>q.w==S.week);
  const mastered=S.answers.filter(a=>a.correct&&a.tries==1),developing=S.answers.filter(a=>a.correct&&a.tries==2),review=S.answers.filter(a=>!a.correct);
  const row=(a,label,color)=>{const q=Q.find(x=>x.id==a.id);return `<div class="resrow"><span class="mark" style="background:${color}">${a.correct?"✓":"!"}</span><div><strong>${q.std} · ${label}</strong><div class="muted">${DOM[q.dom]}</div><p style="margin:.3em 0 0">${esc(q.why)}</p>${a.correct&&a.tries==1?"":`<a href="${yt(q.vid)}" target="_blank" rel="noopener">Review video ↗</a>`}</div></div>`};
  app.innerHTML=`<section class="band"><div class="card"><h2>Week ${S.week} review</h2>
  <p>Nice work, ${esc(S.first)}. You got <strong>${S.answers.filter(a=>a.correct).length} of 3</strong> correct (${mastered.length} on the first try).</p>
  <div class="res">${mastered.map(a=>row(a,"Mastered","var(--green)")).join("")}${developing.map(a=>row(a,"Almost there: correct on second try","var(--blue)")).join("")}${review.map(a=>row(a,"Needs review","var(--red)")).join("")}</div>
  <div class="note"><strong>What to do next:</strong> ${review.length||developing.length?"Rewatch the videos for the standards above that are not yet mastered and ask "+esc(S.teacher)+" about anything still confusing.":"You mastered every standard this week. Keep it up next week!"}</div>
  <p id="saveMsg" class="muted">Saving your results…</p>
  <div class="actions"><button class="btn" id="done">Back to home</button></div></div></section>`;
  app.querySelector("#done").onclick=()=>{S.first="";S.last="";home()};
  scrollTo(0,0);
  const msg=app.querySelector("#saveMsg");
  const key=[S.teacher,S.first,S.last,"w"+S.week].join("_").toLowerCase().replace(/[^a-z0-9_]+/g,"-").slice(0,120);
  const rec={teacher:S.teacher,first:S.first,last:S.last,week:S.week,score:S.answers.filter(a=>a.correct).length,firstTry:mastered.length,answers:S.answers,at:new Date().toISOString()};
  try{const where=await saveResult(key,rec);msg.textContent=where=="sheet"?"Your results were sent to "+S.teacher+".":"Results saved on this device only (no results sheet is connected yet).";msg.className="muted"}
  catch(e){msg.textContent="Results could not be saved ("+(e?.code||"error")+"). Please show this screen to your teacher.";msg.className="err"}
}

function loginView(){
  app.innerHTML=`<section class="band"><div class="card" style="max-width:480px"><h2>Teacher sign in</h2><p class="muted">Staff only.</p>
  <form id="lf"><label for="pw">Password</label><input id="pw" type="password" autocomplete="current-password"><p id="pwErr" class="err" hidden>That password is not correct.</p>
  <div class="actions"><button class="btn" type="submit">Sign in</button><button class="btn ghost" type="button" id="back">Back</button></div></form></div></section>`;
  app.querySelector("#back").onclick=home;
  app.querySelector("#lf").onsubmit=e=>{e.preventDefault();if(app.querySelector("#pw").value===PASSWORD){staffPw=PASSWORD;S.staff=true;staffView();loadData()}else app.querySelector("#pwErr").hidden=false};
  app.querySelector("#pw").focus();
}
async function loadData(){
  S.dataState="loading";if(S.staff)staffView();
  const t=setTimeout(()=>{if(S.dataState=="loading"){S.dataState="slow";staffView()}},15000);
  try{const rows=await fetchResults(staffPw);S.data=(rows||[]).filter(r=>r&&typeof r=="object"&&r.teacher);S.dataState="ok"}
  catch(e){S.dataState="error:"+(e?.code||"network")}
  clearTimeout(t);if(S.staff)staffView();
}
function filtered(){return S.data.filter(r=>(S.fT=="All"||r.teacher==S.fT)&&(S.fW=="All"||r.week==+S.fW)&&(S.fS=="All"||(r.first+" "+r.last).toLowerCase()==S.fS))}
function staffView(){
  if(!S.staff)return loginView();
  const inT=S.data.filter(r=>S.fT=="All"||r.teacher==S.fT);
  const students=[...new Map(inT.map(r=>[(r.first+" "+r.last).toLowerCase(),r.first+" "+r.last])).entries()].sort((a,b)=>a[1].localeCompare(b[1]));
  if(S.fS!="All"&&!students.some(s=>s[0]==S.fS))S.fS="All";
  const rows=filtered().sort((a,b)=>a.last.localeCompare(b.last)||a.week-b.week);
  const state=S.dataState=="loading"?"Loading results…":S.dataState=="slow"?"Results are taking a while to load. Check your connection.":S.dataState.startsWith("error")?"Could not load results ("+S.dataState.slice(6)+"). Check the ENDPOINT setting in script.js and the password in the Apps Script.":!ENDPOINT?"Testing mode: no results sheet is connected, so only results saved in this browser are shown.":"";
  app.innerHTML=`<section class="band"><div class="wrap"><div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:baseline"><h2>Teacher dashboard</h2><span><button class="linkbtn" id="refresh" style="color:var(--blue);margin-right:16px">Refresh results</button><button class="linkbtn" id="out" style="color:var(--blue)">Sign out</button></span></div>
  <div class="row" ${S.view=="preview"?"hidden":""}><div><label for="fT">Teacher</label><select id="fT"><option>All</option>${TEACHERS.map(t=>`<option ${S.fT==t?"selected":""}>${t}</option>`).join("")}</select></div>
  <div><label for="fS">Student</label><select id="fS"><option value="All">All students</option>${students.map(([k,n])=>`<option value="${esc(k)}" ${S.fS==k?"selected":""}>${esc(n)}</option>`).join("")}</select></div>
  <div><label for="fW">Week</label><select id="fW"><option>All</option>${Array.from({length:10},(_,k)=>`<option value="${k+1}" ${S.fW==k+1?"selected":""}>Week ${k+1}</option>`).join("")}</select></div></div>
  <div class="tabs"><button class="btn ${S.view=="results"?"":"ghost"}" id="vR">Student results</button><button class="btn ${S.view=="analysis"?"":"ghost"}" id="vA">Data analysis</button><button class="btn ${S.view=="preview"?"":"ghost"}" id="vP">Preview questions</button></div>
  ${state&&S.view!="preview"?`<p class="muted">${state}</p>`:""}
  ${S.view=="results"?resultsTable(rows):S.view=="analysis"?analysis(rows):preview()}
  </div></section>`;
  ["fT","fS","fW"].forEach(id=>app.querySelector("#"+id).onchange=e=>{S[id]=e.target.value;staffView()});
  app.querySelector("#vR").onclick=()=>{S.view="results";staffView()};
  app.querySelector("#vA").onclick=()=>{S.view="analysis";staffView()};
  app.querySelector("#vP").onclick=()=>{S.view="preview";staffView()};
  const pw=app.querySelector("#pW");if(pw)pw.onchange=e=>{S.pW=e.target.value;staffView()};
  app.querySelector("#out").onclick=()=>{S.staff=false;staffPw="";home()};
  app.querySelector("#refresh").onclick=loadData;
}
function preview(){
  const L="ABCD",sel=S.pW||String(curWeek());
  const weeks=sel=="All"?Array.from({length:10},(_,k)=>k+1):[+sel];
  return `<div style="max-width:340px"><label for="pW">Week to preview</label><select id="pW"><option value="All" ${sel=="All"?"selected":""}>All 10 weeks</option>${Array.from({length:10},(_,k)=>`<option value="${k+1}" ${sel==k+1?"selected":""}>Week ${k+1} · ${fmt(weekStart(k+1))}</option>`).join("")}</select></div>
  <p class="muted" style="margin-top:10px">Exactly what students see, with the correct answer marked, the hint shown after a first wrong try, and the explanation shown at the end.</p>
  ${weeks.map(w=>`<h3 style="margin-top:26px">Week ${w} · ${fmt(weekStart(w))} – ${fmt(new Date(weekStart(w).getTime()+4*864e5))}</h3><div class="res">${Q.filter(q=>q.w==w).map((q,k)=>`<div class="plate" style="background:var(--bg)"><span class="tag" style="background:var(--${q.dom})">${DOM[q.dom]}</span> <span class="muted">Question ${k+1} · ${q.std}</span>
  <p style="font-size:18px;margin:10px 0">${esc(q.q)}</p>${FIG[q.id]?FIG[q.id]():""}<div class="opts">${q.opts.map((o,i)=>`<div class="opt ${i==q.a?"right":""}" style="cursor:default"><b>${L[i]}</b><span>${esc(o)}${i==q.a?" <strong style=\"color:var(--green)\">✓ Correct</strong>":""}</span></div>`).join("")}</div>
  <div class="note"><strong>Hint (after 1st try):</strong> ${esc(q.hint)} <a href="${yt(q.vid)}" target="_blank" rel="noopener">Video ↗</a></div>
  <div class="note good" style="margin-bottom:0"><strong>Explanation (after 2nd try):</strong> ${esc(q.why)}</div></div>`).join("")}</div>`).join("")}`;
}
function resultsTable(rows){
  if(!rows.length)return S.dataState=="ok"?`<p class="muted">No results yet for this selection. Results appear here as soon as students finish a week.</p>`:"";
  const cell=a=>a?`<span style="color:${a.correct?(a.tries==1?"var(--green)":"var(--blue)"):"var(--red)"};font-weight:700">${a.correct?(a.tries==1?"✓":"✓²"):"✗"}</span> ${esc(a.std)}`:"–";
  return `<p class="muted">${rows.length} submission${rows.length==1?"":"s"} · ✓ first try, ✓² second try, ✗ missed</p><div class="scroll"><table><thead><tr><th>Student</th><th>Teacher</th><th>Wk</th><th>Score</th><th>Q1</th><th>Q2</th><th>Q3</th><th>Date</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${esc(r.last)}, ${esc(r.first)}</td><td>${esc(r.teacher)}</td><td class="n">${esc(r.week)}</td><td class="n">${esc(r.score)}/3</td>${[0,1,2].map(k=>`<td class="n">${cell((r.answers||[])[k])}</td>`).join("")}<td class="n">${r.at?esc(new Date(r.at).toLocaleDateString()):""}</td></tr>`).join("")}</tbody></table></div>`;
}
function analysis(rows){
  const by={};
  Q.forEach(q=>by[q.std]=by[q.std]||{std:q.std,dom:q.dom,n:0,first:0,any:0});
  rows.forEach(r=>(r.answers||[]).forEach(a=>{const b=by[a.std];if(!b)return;b.n++;if(a.correct){b.any++;if(a.tries==1)b.first++}}));
  const list=Object.values(by).filter(b=>b.n).sort((a,b)=>a.first/a.n-b.first/b.n);
  if(!list.length)return S.dataState=="ok"?`<p class="muted">No answers yet for this selection.</p>`:"";
  const tot=list.reduce((s,b)=>s+b.n,0),ft=list.reduce((s,b)=>s+b.first,0);
  const weak=list[0];
  return `<h3>Standards correct, weakest first</h3><p>Across ${tot} answers, <strong>${Math.round(ft/tot*100)}%</strong> were correct on the first try. Weakest standard: <strong>${weak.std}</strong> (${Math.round(weak.first/weak.n*100)}% first try).</p>
  <p class="muted">Dark bar: correct on first try. Light bar: correct after the hint. Number of students shown at right.</p>
  <div class="bars">${list.map(b=>`<div class="bar"><span><strong>${b.std}</strong> <span class="muted">${DOM[b.dom]}</span></span><div class="track"><i class="second" style="width:${b.any/b.n*100}%;background:var(--${b.dom})"></i><i style="width:${b.first/b.n*100}%;background:var(--${b.dom})"></i></div><span class="n">${b.first}/${b.n}</span></div>`).join("")}</div>
  <div class="scroll" style="margin-top:20px"><table><thead><tr><th>Standard</th><th>Domain</th><th>Students</th><th>1st try</th><th>Either try</th><th>Missed</th></tr></thead><tbody>${list.map(b=>`<tr><td>${b.std}</td><td>${DOM[b.dom]}</td><td class="n">${b.n}</td><td class="n">${b.first} (${Math.round(b.first/b.n*100)}%)</td><td class="n">${b.any} (${Math.round(b.any/b.n*100)}%)</td><td class="n">${b.n-b.any}</td></tr>`).join("")}</tbody></table></div>`;
}
document.getElementById("topHome").onclick=home;
const toTeachers=()=>{home();document.getElementById("pick")?.scrollIntoView({behavior:"smooth"})};
const toStaff=()=>S.staff?staffView():loginView();
document.getElementById("nStart").onclick=toTeachers;document.getElementById("uStu").onclick=toTeachers;
document.getElementById("nStaff").onclick=toStaff;document.getElementById("uStaff").onclick=toStaff;
home();
}
