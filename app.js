const P0="https://images.unsplash.com/photo-";
const U={heroA:"1594465919760-441fe5908ab0",heroB:"1551392505-f4056032826e",heroC:"1709477542149-f4e0e21d590b",lip1:"1586495777744-4413f21062fa",lip2:"1626895872564-b691b6877b83",lip3:"1773372238316-5f080152bcf1",lip4:"1773372238338-f26460145162",gloss:"1758605456769-7f3d0939f623",glitter:"1758605456630-4883bdc0a07a",balm:"1710968282393-8725f1c7b77b",swatch:"1631214499500-2e34edcaccfe",pal1:"1596704017254-9b121068fb31",pal2:"1764333746348-1df13b3a4aae",mascara:"1631214524020-7e18db9a8f92",tint:"1631214540242-4f9b1c1b8a0a",blush:"1757990939518-61d786ea1684",brush1:"1596462502278-27bfdc403348",brush2:"1620464003286-a5b0d79f32c2",brush3:"1764333746618-6285bf70db23",serum:"1608571423902-eed4a5ad8108",cream:"1552046122-03184de85e08",mask:"1761718209835-c8586b7dcac0",kit1:"1522335789203-aabd1fc54bc9",kit2:"1631730486572-226d1f595b68",kit3:"1583209814683-c023dd293cc6",lipsnose:"1654374504608-67c4cfe65fca",lipgreen:"1654375078795-7229b6458d25"};
const src=(k,w)=>`${P0}${U[k]}?auto=format&fit=crop&w=${w||800}&q=80`;
const S=(a)=>a.map(x=>({n:x[0],c:x[1]}));
const LIP=S([["Rose","#d4727f"],["Fig","#7a2e4a"],["Cocoa","#7b4a3a"],["Cherry","#c4122f"],["Peach","#e8917a"]]);
const P=[
{id:1,n:"Velvet Lip Soufflé",c:"Lips",p:24,t:"Best loved",r:4.9,rv:1284,i:"lip1",bg:"#ffc2d4",sh:LIP,sz:"3.5 g",d:"A soft-focus lip colour with a cushiony feel and a blurred, just-bitten finish.",h:"Dab on the centre of the lips and blend outwards."},
{id:2,n:"Cherry Bomb Lip Colour",c:"Lips",p:26,t:"New",r:4.8,rv:412,i:"lip2",bg:"#d6143f",sh:S([["Cherry","#c4122f"],["Ruby","#9b1030"],["Poppy","#e8452f"]]),sz:"3.5 g",d:"A punchy, high-pigment cream bullet with a satin finish and all-day colour.",h:"Apply straight from the bullet, then blot for a softer stain."},
{id:3,n:"Coral Crush Bullet",c:"Lips",p:25,t:"",r:4.7,rv:306,i:"lip3",bg:"#ffd9c2",sh:S([["Coral","#ff6f5e"],["Melon","#ff9a76"],["Sunset","#e8642a"]]),sz:"3.5 g",d:"A creamy coral in a pretty silver tube. Sunny, flattering and easy to wear.",h:"Swipe on for full colour, or dab for a soft wash."},
{id:4,n:"Rose, Fig & Cocoa Lip Trio",c:"Lips",p:58,t:"Trio",r:4.9,rv:540,i:"lip4",bg:"#ffc2d4",sh:null,sz:"3 x 3.5 g",d:"Our three most-loved shades together, ready to mix, layer and wear on repeat.",h:"Wear each alone or layer for your own custom shade."},
{id:5,n:"Cloud Gloss",c:"Lips",p:20,t:"Sparkle",r:4.6,rv:220,i:"gloss",bg:"#d9c7ff",sh:S([["Clear","#f7d9d9"],["Pink Glitter","#f08fb0"],["Gold Dust","#e8b86a"]]),sz:"8 ml",d:"A cushioned, non-sticky gloss with a flash of sparkle and a plumping feel.",h:"Wear alone or over your favourite lip colour."},
{id:6,n:"Glow Balm",c:"Lips",p:19,t:"Pocket essential",r:4.8,rv:890,i:"balm",bg:"#ffe27a",sh:S([["Clear","#f7d9d9"],["Rose","#e88a98"]]),sz:"4 g",d:"A comfortable, glossy balm for a fresh finish and a little everyday shine.",h:"Apply whenever your lips need a little love."},
{id:7,n:"Lip Swatch Library",c:"Lips",p:18,t:"Try them all",r:4.7,rv:155,i:"swatch",bg:"#ffc2d4",sh:null,sz:"Set of 4",d:"Four mini shades in brown, peach, pink and red. The easiest way to find your signature.",h:"Swatch, compare, then pick your full-size favourite."},
{id:8,n:"Soft Focus Palette",c:"Eyes",p:38,t:"The play edit",r:4.8,rv:640,i:"pal1",bg:"#d9c7ff",sh:null,sz:"6 shades",d:"Six wearable shades with soft mattes and light-catching finishes. Mix, blend and make them yours.",h:"Sweep a matte across the lid, then layer shimmer on top."},
{id:9,n:"Dream Palette 12",c:"Eyes",p:46,t:"New",r:4.8,rv:198,i:"pal2",bg:"#c9efd9",sh:null,sz:"12 shades",d:"Twelve shades from barely-there neutrals to bold jewel tones, all in one slim palette.",h:"Build from light to dark and blend the edges."},
{id:10,n:"Lash Play Mascara",c:"Eyes",p:22,t:"Everyday hero",r:4.7,rv:1100,i:"mascara",bg:"#ffe27a",sh:S([["Deep Black","#1a0d10"],["Brown Black","#3b2320"]]),sz:"9 ml",d:"Buildable definition for a softly lifted look, from one coat to a little extra drama.",h:"Wiggle at the roots and sweep upwards."},
{id:11,n:"Cloud Skin Tint",c:"Complexion",p:32,t:"Skin-like finish",r:4.8,rv:972,i:"tint",bg:"#ffd9c2",sh:S([["01","#f6d5bd"],["03","#e6b998"],["05","#c98f6a"],["07","#a56a47"],["09","#7a4a31"],["11","#523020"]]),sz:"30 ml",d:"A breathable tint with a fresh, skin-like finish. Your complexion, just a little more even.",h:"Apply with fingers or a damp sponge. Build where you need it."},
{id:12,n:"Daydream Blush",c:"Complexion",p:27,t:"New",r:4.9,rv:760,i:"blush",bg:"#ffc2d4",sh:S([["Petal","#f4a6b8"],["Peach","#f7a07c"],["Berry","#b8305a"]]),sz:"5 g",d:"A blendable blush that melts into skin for a natural flush or a playful pop.",h:"Tap onto the apples of the cheeks and blend up."},
{id:13,n:"Pink Blend Brush Set",c:"Tools",p:34,t:"",r:4.7,rv:310,i:"brush1",bg:"#ffc2d4",sh:null,sz:"6 brushes",d:"Six soft brushes for face and eyes, in a pretty pink and brown set.",h:"Wash weekly with a gentle cleanser and dry flat."},
{id:14,n:"Studio Brush Roll",c:"Tools",p:52,t:"Pro pick",r:4.8,rv:188,i:"brush2",bg:"#c9efd9",sh:null,sz:"10 brushes",d:"Ten black and brown brushes in a roll-up case. Built for travel, built for pros.",h:"Roll up after each use to keep bristles shaped."},
{id:15,n:"Pro Brush Collection",c:"Tools",p:64,t:"",r:4.7,rv:96,i:"brush3",bg:"#d9c7ff",sh:null,sz:"12 brushes",d:"A full collection of brushes for complexion, eyes and finishing touches.",h:"Use the large brushes for powder and blush, small ones for detail."},
{id:16,n:"Dew Drop Serum",c:"Skincare",p:36,t:"Skin first",r:4.8,rv:1320,i:"serum",bg:"#ffe27a",sh:null,sz:"30 ml",d:"A lightweight hydrating serum that layers easily and leaves skin fresh and bouncy.",h:"Two drops on clean skin, morning and night."},
{id:17,n:"Cloud Cream",c:"Skincare",p:34,t:"Daily comfort",r:4.9,rv:870,i:"cream",bg:"#c9efd9",sh:null,sz:"50 ml",d:"A soft daily moisturiser with a rich feel and a light, comfortable finish.",h:"Smooth over face and neck after serum."},
{id:18,n:"Glow Clay Mask",c:"Skincare",p:29,t:"Weekly treat",r:4.7,rv:445,i:"mask",bg:"#ffc2d4",sh:null,sz:"75 ml",d:"A creamy clay mask that clears pores and softens skin in ten minutes.",h:"Apply an even layer, wait ten minutes, then rinse."},
{id:19,n:"The Everyday Glow Kit",c:"Sets",p:68,w:85,t:"Save 20%",r:4.9,rv:402,i:"kit1",bg:"#ffe27a",sh:null,sz:"5 pieces",d:"Skin tint, blush, mascara, balm and a brush. Everything for a five-minute face.",h:"Follow the card inside for a step-by-step look."},
{id:20,n:"The Starter Beauty Bag",c:"Sets",p:54,w:68,t:"Save 20%",r:4.8,rv:233,i:"kit2",bg:"#ffc2d4",sh:null,sz:"6 pieces",d:"A little of everything in a zip bag. The easiest way to meet the range.",h:"Perfect for travel, gifting and trying new favourites."},
{id:21,n:"The Pink Edit Gift Set",c:"Sets",p:72,w:90,t:"Gift ready",r:4.9,rv:318,i:"kit3",bg:"#d9c7ff",sh:null,sz:"7 pieces",d:"A blush-pink collection of colour and tools, beautifully boxed and ready to give.",h:"Arrives gift wrapped with a handwritten-style card."}];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],M=n=>"$"+n,F=id=>P.find(p=>p.id===id);
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
let bag=get("velvet-bag",[]),wish=get("velvet-wish",[]),cat="All",q="",sort="feat";
const im=(k,w)=>`<img src="${src(k,w)}" alt="" loading="lazy" onerror="this.remove()">`;
const toast=m=>{const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove("show"),2200)};
function save(){try{localStorage.setItem("velvet-bag",JSON.stringify(bag));localStorage.setItem("velvet-wish",JSON.stringify(wish))}catch(e){}drawBag();$("#bc").textContent=bag.reduce((n,x)=>n+x.q,0);$("#wc").textContent=wish.length}
function dots(p){return p.sh?`<div class="dots">${p.sh.slice(0,6).map(s=>`<s style="background:${s.c}" title="${s.n}"></s>`).join("")}</div>`:""}
function grid(){let l=P.filter(p=>(cat==="All"||p.c===cat)&&[p.n,p.c,p.d].join(" ").toLowerCase().includes(q));
if(sort==="lo")l.sort((a,b)=>a.p-b.p);if(sort==="hi")l.sort((a,b)=>b.p-a.p);if(sort==="rate")l.sort((a,b)=>b.r-a.r);
$("#count").textContent=`${l.length} product${l.length===1?"":"s"}`;
$("#grid").innerHTML=l.length?l.map(p=>`<article class="card"><div class="vis" style="background:${p.bg}" data-v="${p.id}"><span class="ph">${p.n}</span>${im(p.i,700)}${p.t?`<span class="tag">${p.t}</span>`:""}<button class="heart" data-w="${p.id}" aria-label="${wish.includes(p.id)?"Remove from":"Save to"} wishlist: ${p.n}">${wish.includes(p.id)?"♥":"♡"}</button><button class="quick" data-a="${p.id}">Add to bag</button></div><div class="info"><h3>${p.n}</h3><p>${p.c} · ${p.sz}</p><div class="meta"><span>${p.w?`<s style="color:var(--muted);font-weight:500">${M(p.w)}</s> `:""}${M(p.p)}</span><i>★ ${p.r} (${p.rv})</i></div>${dots(p)}</div></article>`).join(""):'<p class="empty">Nothing matched. Try another search.</p>'}
function drawBag(){const b=$("#items"),s=bag.reduce((a,x)=>a+F(x.id).p*x.q,0),L=60;
b.innerHTML=bag.length?bag.map(x=>{const p=F(x.id);return `<div class="row"><div class="sq" style="background:${p.bg}">${im(p.i,200)}</div><div><h3>${p.n}</h3><p>${x.s?x.s+" · ":""}${M(p.p)}</p><div class="qty"><button data-q="${x.k}" data-d="-1" aria-label="Less">−</button>${x.q}<button data-q="${x.k}" data-d="1" aria-label="More">+</button></div></div><button class="rm" data-r="${x.k}">Remove</button></div>`}).join(""):'<p class="empty">Your bag is empty. Let\'s change that.</p>';
$("#sub").textContent=M(s);$("#mt").style.width=Math.min(100,s/L*100)+"%";$("#ft").textContent=s>=L?"You've unlocked your free mini lip balm!":`${M(L-s)} away from a free mini lip balm`}
function add(id,s,n=1){const k=id+"|"+(s||"");const i=bag.find(x=>x.k===k);i?i.q+=n:bag.push({k,id,s:s||"",q:n});save();toast(`${F(id).n} added`)}
function drawer(o){$("#drawer").classList.toggle("open",o);$("#drawer").setAttribute("aria-hidden",!o);$("#veil").hidden=!o;document.body.classList.toggle("lock",o)}
function modal(id){const p=F(id),m=$("#modal");let sel=p.sh?p.sh[0].n:"",qty=1;
const paint=()=>{m.innerHTML=`<div class="veil" data-x style="position:absolute"></div><div class="mbox"><button class="x" data-x aria-label="Close">×</button><div class="mv" style="background:${p.bg}">${im(p.i,1000)}</div><div class="mt"><p class="pill-tag">${p.c}</p><h2>${p.n}</h2><p class="rate">★★★★★ <span>${p.r} · ${p.rv} reviews</span></p><p>${p.d}</p>${p.sh?`<p class="sw-label">Shade: <b>${sel}</b></p><div class="swatches">${p.sh.map(s=>`<button data-s="${s.n}" class="${s.n===sel?"on":""}" style="background:${s.c}" aria-label="${s.n}"></button>`).join("")}</div>`:""}<dl><dt>Size</dt><dd>${p.sz}</dd><dt>How to use</dt><dd>${p.h}</dd><dt>Free from</dt><dd>Animal ingredients, parabens, fragrance</dd></dl><div class="mrow"><div class="qty"><button data-mq="-1" aria-label="Less">−</button>${qty}<button data-mq="1" aria-label="More">+</button></div><button class="btn cherry" data-ma style="flex:1">Add to bag · ${M(p.p*qty)}</button></div></div></div>`};
paint();m.hidden=false;document.body.classList.add("lock");
m.onclick=e=>{const t=e.target,x=t.closest("[data-s]"),y=t.closest("[data-mq]");if(x){sel=x.dataset.s;paint()}else if(y){qty=Math.max(1,qty+ +y.dataset.mq);paint()}else if(t.closest("[data-ma]")){add(id,sel,qty);closeModal();drawer(true)}else if(t.closest("[data-x]"))closeModal()}}
function closeModal(){$("#modal").hidden=true;document.body.classList.remove("lock")}
/* spotlight */
let spSel="Rose";const sp=F(1);
$("#swatches").innerHTML=sp.sh.map(s=>`<button data-sp="${s.n}" class="${s.n===spSel?"on":""}" style="background:${s.c}" aria-label="${s.n}"></button>`).join("");
$("#swatches").onclick=e=>{const b=e.target.closest("[data-sp]");if(!b)return;spSel=b.dataset.sp;$("#sw-name").textContent=spSel;$$("#swatches button").forEach(x=>x.classList.toggle("on",x===b))};
$("#spot-add").onclick=()=>add(1,spSel);
/* sets */
$("#setgrid").innerHTML=P.filter(p=>p.w).map(p=>`<article class="set"><div class="si" style="background:${p.bg}">${im(p.i,800)}</div><div class="sb"><h3>${p.n}</h3><p>${p.d}</p><div class="pr"><b>${M(p.p)}</b><s>${M(p.w)}</s><em>${p.t}</em></div><button class="btn dark" data-a="${p.id}">Add to bag</button></div></article>`).join("");
/* look */
const LOOK=[[2,"Cherry"],[12,"Berry"],[10,"Deep Black"]];
$("#look-items").innerHTML=LOOK.map((l,i)=>{const p=F(l[0]);return `<div class="li"><div class="sq" style="background:${p.bg}">${im(p.i,200)}</div><div><h3>${i+1}. ${p.n}</h3><p>${l[1]} · ${p.h}</p></div><b>${M(p.p)}</b></div>`}).join("");
const lt=LOOK.reduce((a,l)=>a+F(l[0]).p,0);$("#look-add").textContent=`Add the whole look, ${M(lt)}`;
$("#look-add").onclick=()=>{LOOK.forEach(l=>add(l[0],l[1]));drawer(true)};
/* shade finder */
const FIND={warm:{soft:[[1,"Peach"],[3,"Melon"],[6,"Rose"]],bold:[[3,"Sunset"],[2,"Poppy"],[1,"Cherry"]],glossy:[[5,"Gold Dust"],[6,"Clear"],[3,"Coral"]]},cool:{soft:[[1,"Rose"],[6,"Rose"],[5,"Pink Glitter"]],bold:[[2,"Ruby"],[1,"Fig"],[2,"Cherry"]],glossy:[[5,"Pink Glitter"],[5,"Clear"],[6,"Rose"]]},neutral:{soft:[[1,"Rose"],[1,"Cocoa"],[6,"Clear"]],bold:[[2,"Cherry"],[1,"Fig"],[3,"Coral"]],glossy:[[5,"Clear"],[6,"Rose"],[5,"Pink Glitter"]]}};
let ut="",mood="";
function find(){const r=$("#fres");if(!ut||!mood){return}const l=FIND[ut][mood];r.innerHTML=l.map(([id,s])=>{const p=F(id),sw=(p.sh||[]).find(x=>x.n===s);return `<button class="pick" data-v="${id}"><span class="sq" style="background:${sw?sw.c:p.bg}">${im(p.i,200)}</span><div><strong>${p.n}</strong><span>${sw?`<i class="dot" style="background:${sw.c}"></i>`:""}${s} · ${M(p.p)}</span></div></button>`}).join("")}
$("#ut").onclick=e=>{const b=e.target.closest("[data-ut]");if(!b)return;ut=b.dataset.ut;$$("#ut button").forEach(x=>x.classList.toggle("on",x===b));find()};
$("#mood").onclick=e=>{const b=e.target.closest("[data-mood]");if(!b)return;mood=b.dataset.mood;$$("#mood button").forEach(x=>x.classList.toggle("on",x===b));find()};
/* global clicks */
document.addEventListener("click",e=>{const t=e.target,g=a=>t.closest(`[${a}]`);let x;
if(x=g("data-a")){const id=+x.dataset.a;const p=F(id);if(x.classList.contains("quick")&&p.sh){modal(id)}else add(id,p.sh&&!x.classList.contains("quick")?p.sh[0].n:"");return}
if(x=g("data-w")){const i=+x.dataset.w;wish=wish.includes(i)?wish.filter(w=>w!==i):[...wish,i];save();grid();return}
if(x=g("data-v")){modal(+x.dataset.v);return}
if(x=g("data-q")){const i=bag.find(b=>b.k===x.dataset.q);i.q+=+x.dataset.d;if(i.q<1)bag=bag.filter(b=>b!==i);save();return}
if(x=g("data-r")){bag=bag.filter(b=>b.k!==x.dataset.r);save();return}
if(x=g("data-f")){cat=x.dataset.f;$$(".f").forEach(b=>b.classList.toggle("on",b===x));grid();return}
if(x=g("data-cat")){cat=x.dataset.cat;$$(".f").forEach(b=>b.classList.toggle("on",b.dataset.f===cat));grid();return}
if(t.closest(".wl")){toast(wish.length?`${wish.length} saved item${wish.length>1?"s":""}: ${wish.map(i=>F(i).n).slice(0,2).join(", ")}${wish.length>2?"…":""}`:"Nothing saved yet. Tap a heart.");return}
if(t.closest(".nav a")){$(".nav").classList.remove("open");$(".menu").setAttribute("aria-expanded","false")}});
$("#bo").onclick=()=>drawer(true);$("#bx").onclick=()=>drawer(false);$("#veil").onclick=()=>drawer(false);
$("#co").onclick=()=>{if(!bag.length)return toast("Add something first");bag=[];save();drawer(false);toast("Demo order placed. Nothing was charged.")};
$("#so").onclick=()=>{$("#search").hidden=false;$("#q").focus()};$("#sc").onclick=()=>{$("#search").hidden=true;q="";$("#q").value="";grid()};
$("#q").oninput=e=>{q=e.target.value.toLowerCase();cat="All";$$(".f").forEach(b=>b.classList.toggle("on",b.dataset.f==="All"));location.hash="#shop";grid()};
$("#sort").onchange=e=>{sort=e.target.value;grid()};
$(".menu").onclick=e=>{const o=$(".nav").classList.toggle("open");e.currentTarget.setAttribute("aria-expanded",o)};
$("#nf").onsubmit=e=>{e.preventDefault();$(".msg").textContent="Welcome to the club! (Demo: nothing was saved.)";e.target.reset()};
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeModal();drawer(false)}});
$$("[data-u]").forEach(i=>{i.src=src(i.dataset.u,+i.dataset.w||800);i.loading="lazy";i.onerror=()=>i.remove()});
grid();save();
