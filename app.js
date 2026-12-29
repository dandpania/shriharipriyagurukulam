const $=s=>document.querySelector(s);const $$=s=>document.querySelectorAll(s);
$("#year").textContent=new Date().getFullYear();
$("#menuBtn").addEventListener("click",()=>{$("#nav").classList.toggle("open")});
$("#nav").addEventListener("click",e=>{if(e.target.closest("a"))$("#nav").classList.remove("open")});
function setLanguage(lang){document.documentElement.lang=lang==="sa"?"sa":lang;$$("[data-"+lang+"]").forEach(el=>el.textContent=el.dataset[lang]);$$("[data-lang]").forEach(b=>b.classList.toggle("selected",b.dataset.lang===lang));localStorage.setItem("gurukul-lang",lang)}
$$("[data-lang]").forEach(b=>b.addEventListener("click",()=>setLanguage(b.dataset.lang)));setLanguage(localStorage.getItem("gurukul-lang")||"hi");
async function loadEvents(){const c=window.GURUKUL_CONFIG||{};if(!window.supabase||!c.SUPABASE_URL||c.SUPABASE_URL.includes("PASTE_"))return;try{const client=window.supabase.createClient(c.SUPABASE_URL,c.SUPABASE_ANON_KEY);const {data,error}=await client.from("events").select("*").eq("published",true).order("event_date",{ascending:true}).limit(6);if(error)throw error;if(!data?.length)return;$("#eventsList").innerHTML=data.map(e=>`<article class="event-card"><span class="event-date">${e.event_date||"कार्यक्रम"}</span><h3>${escapeHtml(e.title_hi||e.title_en||"कार्यक्रम")}</h3><p>${escapeHtml(e.description_hi||"")}</p></article>`).join("")}catch(err){console.warn("Events could not be loaded",err)}}
function escapeHtml(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
loadEvents();
