"use strict";
const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
let lang = "en";
try { if (localStorage.getItem("pbi-language") === "id") lang = "id"; } catch {}
const t = (en, id) => lang === "id" ? id : en;
const text = pair => Array.isArray(pair) ? t(...pair) : pair;
let slide = 0;
let format = "green";
const {formats, lots} = business;
const header = $("header");
const menu = $("#toggle");
const lotDialog = $("#lot");
const draftDialog = $("#draft");
const brand = $(".brand").outerHTML;
const eyebrow = label => `<div class="eyebrow">${label}</div>`;
const sampleLabel = () => t("Request a Sample", "Minta Sampel");
const heightUnit = () => t("m asl","mdpl");
const formatOptions = () => Object.keys(formats).map(key => `<option value="${key}">${text(formats[key].label)}</option>`).join("");
const closeButton = () => `<button class="circle dismiss" aria-label="${t('Close','Tutup')}">${icon('close')}</button>`;

function showSlide(index) {
  const slides = [
    [t("Green Beans & Roastery","Biji Hijau & Roastery"),
     t("Indonesian Coffee,","Kopi Indonesia,"),
     t("Direct from Origin.","Langsung dari Petani."),
     t("We source directly from Indonesian farmers to supply green beans and freshly roasted coffee to buyers worldwide.",
       "Kami bermitra langsung dengan petani Indonesia untuk memasok biji hijau dan kopi yang baru disangrai ke pasar dunia."),
     t("West Java, Indonesia","Jawa Barat, Indonesia")],
    [t("Green coffee","Biji kopi hijau"),
     t("Green Beans,","Biji Kopi Hijau,"),
     t("Selected by Lot.","Pilihan per Lot."),
     t("Compare processing methods, moisture levels and cup profiles. Choose a lot to sample on your own roaster.",
       "Bandingkan metode proses, kadar air, dan profil rasa. Pilih lot untuk diuji di mesin sangrai Anda."),
     t("Green bean selection","Seleksi biji hijau")],
    [t("Our roastery","Roastery kami"),
     t("Roasted in Java,","Disangrai di Jawa,"),
     t("To Your Profile.","Sesuai Selera Anda."),
     t("Tell us how you brew. We’ll develop a roast for your espresso bar, filter menu or retail collection.",
       "Ceritakan cara seduh Anda. Kami akan merancang profil sangrai untuk menu espresso, kopi filter, atau produk ritel Anda."),
     t("West Java roastery","Roastery Jawa Barat")]
  ];
  slide = (index + slides.length) % slides.length;
  all(".scenes img").forEach((el,i)=>el.classList.toggle("active",i === slide));
  ["#category","h1 span","h1 em",".hero-copy p",".place span"].forEach((s,i)=>$(s).textContent=slides[slide][i]);
  $(".count").textContent = "0"+(slide+1);
  $(".track").style.setProperty("--step", slide);
  $(".prev").ariaLabel = t("Previous slide","Slide sebelumnya");
  $(".next").ariaLabel = t("Next slide","Slide berikutnya");
}
function setMenu(open) {
  header.classList.toggle("open",open);
  menu.setAttribute("aria-expanded",String(open));
  $("#toggle use").setAttribute("href",open ? "#close" : "#menu");
}
function updateHeader() {
  header.classList.toggle("solid", window.scrollY>35);
  const current = all("main section").filter(el=>el.getBoundingClientRect().top<=Math.min(window.innerHeight*.36,300)).pop();
  all("nav a").forEach(a=>{
    if(a.hash==="#"+current?.id) a.setAttribute("aria-current","location");
    else a.removeAttribute("aria-current");
  });
}
function renderStory(){
  $("#story").innerHTML = `
  <div class="story-photo">
    <img loading="lazy" src="assets/photos/farmer.jpg" alt="${t('A farmer handpicking ripe coffee cherries','Petani memetik buah kopi yang matang')}">
    <div class="stamp"><svg viewBox="0 0 120 120" aria-hidden="true">
      <defs><path id="seal" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1 -92 0"/></defs>
      <text><textPath href="#seal" textLength="288">PLATA BOGA INDONESIA • DIRECT TRADE • </textPath></text>
    </svg><img src="assets/mark.svg" alt=""></div>
  </div>
  <div>
    ${eyebrow(t("Our story","Tentang kami"))}
    <h2>${t("It starts with","Semua berawal dari")} <em>${t("the farmers.","petani kopi.")}</em></h2>
    <p>${t("Plata Boga Indonesia is a green coffee supplier and roastery based in West Java. We buy directly from farmers, starting each season with a conversation about the harvest, the varieties they grow and how they process the cherries.",
      "Plata Boga Indonesia adalah pemasok biji kopi hijau dan roastery di Jawa Barat. Kami membeli langsung dari petani. Setiap musim kami berdiskusi tentang panen, varietas yang ditanam, dan cara pengolahan buah kopi.")}</p>
    <p>${t("At our roastery, we taste samples side by side. A lot with a deep cocoa finish might suit a café’s house espresso. A brighter, floral lot might be the next seasonal filter coffee on your shelf.",
      "Di roastery, kami mencicipi dan membandingkan setiap sampel. Lot dengan rasa akhir kakao yang kuat bisa menjadi pilihan espresso khas kedai. Lot dengan keasaman segar dan aroma bunga bisa melengkapi koleksi kopi filter musiman Anda.")}</p>
    <a class="link" href="#quality">${t("How we check quality","Cara kami memeriksa kualitas")} ${icon("arrow")}</a>
  </div>`;
}
function renderCoffees(){
  $("#coffees .wrap").innerHTML = `
    <div class="catalog-head">
      <div>${eyebrow(t("Our coffees","Kopi kami"))}
      <h2>${t("Explore by","Jelajahi")} <em>${t("origin.","daerah asal.")}</em></h2></div>
      <div class="switch">${Object.keys(formats).map(key=>`<button data-format="${key}" aria-pressed="${key===format}">${text(formats[key].label)}</button>`).join("")}</div>
    </div>
    <div class="grid"></div>
    ${business.preview ? `<p class="notice">${t("Illustrative coffee profiles. Please confirm current lot data and availability before ordering.",
       "Profil kopi di atas merupakan contoh. Konfirmasi data lot dan ketersediaan sebelum memesan.")}</p>` : ""}`;
  all("[data-format]").forEach(btn=>btn.onclick=()=>setFormat(btn.dataset.format));
  setFormat(format);
}
function setFormat(key){
  format = key;
  all("[data-format]").forEach(el=>el.setAttribute("aria-pressed",el.dataset.format===key));
  $(".grid").innerHTML = lots.map(item=>`<article>
    <button class="lot-card" data-lot="${item.id}">
      <span class="landscape"><img loading="lazy" src="assets/photos/${item.image}" alt=""><span>${icon("pin")}${text(item.region)}</span></span>
      <span class="meta">${item.species} <b>·</b> ${format==="green" ? text(item.process)+" · "+item.altitude+" "+heightUnit() : text(item.roast)+t(" roast · "," · ")+item.brew}</span>
      <span class="card-name">${item.name}</span>
      <span class="notes">${text(item.notes)}</span>
      <span class="card-link">${t("View specifications","Lihat spesifikasi")}${icon("diagonal")}</span>
    </button></article>`).join("");
  all("[data-lot]").forEach(btn=>btn.onclick=()=>openLot(lots.find(l=>l.id===btn.dataset.lot)));
}
function openLot(item){
  const product = formats[format];
  const specs = [
    [t("Region","Wilayah"),text(item.region)],
    [t("Crop year","Tahun panen"),item.crop],
    [t("Variety","Varietas"),item.variety],
    [t("Elevation","Ketinggian"),item.altitude+" "+heightUnit()],
    [t("Process","Proses"),text(item.process)],
    [t("Cup score","Skor cupping"),item.score+" / 100"],
    ...(format==="green" ? [
      [t("Moisture","Kadar air"),item.moisture],
      [t("Screen / grade","Ukuran / mutu"),item.screen+" / "+item.grade]
    ] : [
      [t("Roast level","Tingkat sangrai"),text(item.roast)],
      [t("Brewing","Metode seduh"),item.brew]
    ]),
    [t("Packaging","Kemasan"),text(product.packing)],
    [t("Minimum order","Pesanan minimum"),product.minimum],
    [t("Sample size","Ukuran sampel"),product.sample],
    [t("Tasting notes","Catatan rasa"),text(item.notes)]
  ];
  lotDialog.innerHTML = `
    ${closeButton()}
    <div class="lot-cover"><img src="assets/photos/${item.image}" alt="">
    <div><span>Plata Boga Indonesia &nbsp; / &nbsp; ${item.code}</span><h2 id="lot-title">${item.name}</h2></div></div>
    <div class="dialog-body">
      ${eyebrow(text(product.label)+" · "+item.species)}
      <p>${text(item.description)}</p>
      <dl>${specs.map(([key,value])=>`<div><dt>${key}</dt><dd>${value}</dd></div>`).join("")}</dl>
      ${business.email?`<p class="sheet-contact">Plata Boga Indonesia · ${business.email}</p>`:""}
      ${business.preview?`<p class="notice">${t("Sample data only. Confirm specifications with our team.","Data contoh. Konfirmasi spesifikasi dengan tim kami.")}</p>`:""}
      <div class="actions"><button class="btn dark" id="lot-sample">${sampleLabel()} ${icon("diagonal")}</button>
      <button class="btn line" id="print-lot">${icon("print")} ${t("Print / PDF","Cetak / PDF")}</button></div>
    </div>`;
  $("#print-lot").onclick=()=>window.print();
  $("#lot-sample").onclick=()=>{lotDialog.close(); requestSample(item.id)};
  lotDialog.showModal();
  lotDialog.scrollTop=0;
}

function renderQuality(){
  const stages = [
    ["green",t("Green bean grading","Penilaian biji hijau"),
      t("We check moisture, screen size and visible defects on a representative sample. Each result stays with its lot code so you can match the sample to the offer.",
        "Kami mengukur kadar air, ukuran, dan cacat fisik pada sampel yang mewakili lot. Hasilnya dicatat dengan kode lot agar sampel dapat dicocokkan dengan penawaran.")],
    ["roast",t("Sample roasting & cupping","Sangrai sampel dan uji cita rasa"),
      t("We sample-roast each lot and compare aroma, acidity, sweetness, body and finish. For roasted orders, we agree on a reference roast with you before production.",
        "Kami menyangrai sampel setiap lot lalu membandingkan aroma, keasaman, rasa manis, body, dan rasa akhir. Untuk pesanan kopi sangrai, kami menyepakati profil acuan sebelum produksi.")],
    ["farmer",t("Lot traceability","Ketertelusuran lot"),
      t("We record the growing area, farmer group, harvest and processing method against each lot. Ask for the origin record and cupping notes when you request a sample.",
        "Kami mencatat daerah asal, kelompok tani, musim panen, dan metode proses untuk tiap lot. Anda dapat meminta data asal dan hasil cupping saat meminta sampel.")]
  ];
  $("#quality .wrap").innerHTML=`
  <div>${eyebrow(t("Quality control","Kendali mutu"))}
    <h2>${t("Inside each","Di balik setiap")} <em>${t("lot.","lot.")}</em></h2>
    <div class="stages">${stages.map((s,i)=>`<details ${i===0?"open":""}><summary><span>0${i+1}</span>${s[1]}</summary><p>${s[2]}</p></details>`).join("")}</div>
  </div>
  <img class="stage-photo" loading="lazy" src="assets/photos/green.jpg" alt="">`;
  const entries = all(".stages details");
  entries.forEach((entry,i)=>entry.ontoggle=()=>{
    if(!entry.open) return;
    entries.forEach(other=>{if(other!==entry) other.open=false});
    $(".stage-photo").src = "assets/photos/"+stages[i][0]+".jpg";
  });
}
function renderExport(){
  const {green,roasted}=formats;
  const faq = [
    [t("How can I evaluate a sample?","Bagaimana cara mendapatkan sampel?"),
     t(`Choose an origin and request a ${green.sample} green or ${roasted.sample} roasted sample. Include your destination and courier preferences. We’ll confirm the lot, sample cost and freight for your approval before dispatch.`,
       `Pilih daerah asal dan minta sampel biji hijau ${green.sample} atau kopi sangrai ${roasted.sample}. Sertakan tujuan dan kurir pilihan. Kami akan mengonfirmasi lot, biaya sampel, dan ongkos kirim sebelum pengiriman.`)],
    [t("What are your minimum orders and packaging options?","Berapa pesanan minimum dan apa pilihan kemasannya?"),
     t(`Our starting quantities are ${green.minimum} for green coffee and ${roasted.minimum} for roasted coffee. Standard packing options are a ${text(green.packing)} for green beans and a ${text(roasted.packing)} for roasted beans. Tell us about any retail or private-label requirements.`,
       `Pesanan mulai dari ${green.minimum} untuk biji hijau dan ${roasted.minimum} untuk kopi sangrai. Pilihan kemasan meliputi ${text(green.packing).toLowerCase()} untuk biji hijau dan ${text(roasted.packing).toLowerCase()} untuk kopi sangrai. Beri tahu kami bila Anda membutuhkan kemasan ritel atau merek sendiri.`)],
    [t("How are export prices and shipping arranged?","Bagaimana harga dan pengiriman ekspor ditentukan?"),
     t("Share your volume, destination port and preferred delivery window. We’ll check stock and prepare a quote with a named port, shipping terms such as FOB or CIF, payment schedule and estimated lead time.",
       "Sampaikan volume, pelabuhan tujuan, dan target waktu pengiriman. Kami akan mengecek stok dan menyiapkan penawaran yang mencantumkan pelabuhan, pilihan seperti FOB atau CIF, jadwal pembayaran, dan perkiraan waktu persiapan.")],
    [t("Which documents can I request?","Dokumen apa yang bisa saya minta?"),
     t("Ask for a lot specification sheet, cupping notes and a draft packing list. We’ll review the commercial invoice, certificate of origin and any additional document requests with you for the proposed shipment.",
       "Anda bisa meminta lembar spesifikasi lot, catatan cupping, dan draf daftar kemasan. Kami akan meninjau invoice komersial, surat keterangan asal, dan permintaan dokumen tambahan bersama Anda untuk pengiriman yang direncanakan.")]
  ];
  $("#export").innerHTML=`
    <div>${eyebrow(t("Export guide","Panduan ekspor"))}
      <h2>${t("From sample","Dari sampel")}<br><em>${t("to shipment.","hingga pengiriman.")}</em></h2>
      <a class="link" href="#contact">${t("Discuss an order","Diskusikan pesanan")} ${icon("arrow")}</a>
    </div>
    <div>${faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>`;
}
function renderContact(){
  const field = (label,html)=>`<label>${label}${html}</label>`;
  const purposes = [t("General inquiry","Pertanyaan umum"),t("Sample request","Permintaan sampel"),t("Price quotation","Penawaran harga")];
  $("#contact .wrap").innerHTML=`
    <div>${eyebrow(t("Get in touch","Hubungi kami"))}
      <h2>${t("Let’s talk","Mari bicara")} <em>${t("coffee.","kopi.")}</em></h2>
      <p>${t("Tell us which coffee interests you, how much you need and where it’s going. We’ll use those details to check availability and shipping options.",
        "Sampaikan kopi yang Anda minati, jumlah, dan tujuan pengiriman. Kami akan menggunakan informasi tersebut untuk mengecek ketersediaan dan pilihan pengiriman.")}</p>
      ${business.email?`<a class="link" href="mailto:${business.email}">${business.email} ${icon("diagonal")}</a>`:""}
      <p class="notice">${business.email?t("Review your draft here, then send it from your email app.","Tinjau draf di sini, lalu kirim dari aplikasi email Anda."):t("Preview mode. You can prepare and copy a draft. Email delivery is not connected yet.","Mode pratinjau. Anda bisa membuat dan menyalin draf. Alamat email tujuan belum diatur.")}</p>
    </div>
    <form id="inquiry">
      ${field(t("Full name *","Nama lengkap *"),'<input required pattern=".*\\S.*" name="buyer" autocomplete="name" maxlength="90">')}
      ${field(t("Business email *","Email bisnis *"),'<input type="email" required name="email" autocomplete="email" maxlength="128">')}
      ${field(t("Company","Perusahaan"),'<input name="company" autocomplete="organization" maxlength="100">')}
      ${field(t("Destination country *","Negara tujuan *"),'<input required pattern=".*\\S.*" name="country" autocomplete="country-name" maxlength="70">')}
      ${field(t("Inquiry type","Keperluan"),`<select name="purpose">${purposes.map((s,i)=>`<option value="${i}">${s}</option>`).join("")}</select>`)}
      ${field(t("Product","Produk"),`<select name="product">${formatOptions()}<option value="both">${t("Both","Keduanya")}</option></select>`)}
      ${field(t("Origin","Asal kopi"),`<select name="origin"><option value="">${t("Open to suggestions","Minta rekomendasi")}</option>${lots.map(l=>`<option value="${l.id}">${l.name}</option>`).join("")}</select>`)}
      ${field(t("Estimated volume","Perkiraan volume"),'<input name="volume" maxlength="60" placeholder="500 kg">')}
      <label class="full">${t("Additional details","Informasi lainnya")}<textarea rows="3" name="message" maxlength="700" placeholder="${t("Target profile, port, timing or sample preferences…","Profil rasa, pelabuhan, jadwal, atau kebutuhan sampel…")}"></textarea></label>
      <button class="btn gold full">${t("Review Inquiry","Tinjau Permintaan")} ${icon("arrow")}</button>
    </form>`;
  $("#inquiry").onsubmit=preview;
  $("footer .wrap").innerHTML = brand+`<small>© ${new Date().getFullYear()} Plata Boga Indonesia</small>
    <a href="#home">${t("Back to top","Kembali ke atas")}${icon("arrow")}</a>`;
}
function requestSample(id=""){
  const fields=$("#inquiry").elements;
  fields.purpose.value="1";
  fields.origin.value=id;
  fields.product.value=format;
  location.hash="contact";
  fields.buyer.focus({preventScroll:true});
}

function preview(event){
  event.preventDefault();
  const form=event.currentTarget;
  const fields=form.elements;
  const selected=key=>fields[key].selectedOptions[0].text;
  const item=lots.find(l=>l.id===fields.origin.value);
  const subject=selected("purpose")+" — "+(item?.name||selected("product"));
  const lines=Array.from(fields).filter(el=>el.name && el.value.trim()!=="").map(el=>{
    const label=el.closest("label").firstChild.textContent.replace(" *","");
    const value=el.tagName==="SELECT" ? selected(el.name) : el.value.trim();
    return label+": "+value+(el.name==="origin" && item ? " ("+item.code+")":"");
  });
  const body = t("Hello Plata Boga Indonesia,","Halo Plata Boga Indonesia,")+"\n\n"+lines.join("\n")+"\n\n"+t("Thank you,","Terima kasih,")+"\n"+fields.buyer.value.trim();
  draftDialog.innerHTML=`${closeButton()}<div class="dialog-body">
    ${eyebrow(t("Inquiry draft","Draf pertanyaan"))}
    <h2 id="draft-title">${t("Review your inquiry","Tinjau permintaan")}</h2>
    <p>${business.email?t("Open your email app to send the message or copy it below.","Buka aplikasi email untuk mengirim atau salin pesan di bawah."):t("Preview only. No email has been sent. Copy the draft to keep it.","Hanya pratinjau. Email belum dikirim. Salin draf untuk menyimpannya.")}</p>
    <textarea readonly rows="11" aria-label="${t('Message','Pesan')}"></textarea>
    <div class="actions">
      ${business.email?`<a id="mail" class="btn dark">${t("Open email app","Buka aplikasi email")}${icon('diagonal')}</a>`:""}
      <button id="copy" class="btn dark">${t("Copy draft","Salin draf")}</button>
      <button class="btn line" id="edit">${t("Edit","Ubah")}</button>
    </div><div id="result" role="status"></div></div>`;
  const area=$("#draft textarea");
  area.value=body;
  if(business.email) $("#mail").href="mailto:"+business.email+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body);
  $("#edit").onclick=()=>draftDialog.close();
  $("#copy").onclick=async()=>{
    let copied=false;
    try {await navigator.clipboard.writeText(body);copied=true;}
    catch {area.focus();area.select();try{copied=document.execCommand("copy");}catch{}}
    $("#result").textContent=copied?t("Draft copied.","Draf disalin."):t("Select the text and copy it manually.","Pilih teks dan salin secara manual.");
  };
  draftDialog.showModal();
}
function render(){
  const existing = $("#inquiry") ? new FormData($("#inquiry")) : null;
  document.documentElement.lang=lang;
  $("#language").value=lang;
  $("#language-code").textContent=lang.toUpperCase();
  all("[data-id]").forEach(el=>{
    el.dataset.en??=el.textContent;
    el.textContent=el.dataset[lang];
  });
  showSlide(slide);
  renderStory();
  renderCoffees();
  renderQuality();
  renderExport();
  renderContact();
  existing?.forEach((value,key)=>$("#inquiry").elements[key].value=value);
  updateHeader();
}
$("#language").onchange=e=>{
  lang=e.target.value;
  try{localStorage.setItem("pbi-language",lang);}catch{}
  render();
};
$(".next").onclick=()=>showSlide(slide+1);
$(".prev").onclick=()=>showSlide(slide-1);
$("#sample").onclick=()=>{
  if(slide>0) setFormat(slide===2?"roasted":"green");
  requestSample();
};
$('.hero .actions a').onclick=()=>{if(slide>0)setFormat(slide===2?"roasted":"green")};
let start;
$("#home").addEventListener("touchstart",e=>{start=e.touches[0]},{passive:true});
$("#home").addEventListener("touchend",e=>{
  if(!start) return;
  const end=e.changedTouches[0],dx=start.clientX-end.clientX;
  if(Math.abs(dx)>60 && Math.abs(dx)>2*Math.abs(start.clientY-end.clientY)) showSlide(slide+Math.sign(dx));
  start=null;
});
menu.onclick=()=>setMenu(!header.classList.contains("open"));
document.addEventListener("click",e=>{
  if(!e.target.closest("#toggle")) setMenu(false);
  if(e.target.matches("dialog")) e.target.close();
  e.target.closest(".dismiss")?.closest("dialog").close();
});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape" && header.classList.contains("open")) {setMenu(false);menu.focus();}
});
window.addEventListener("scroll",updateHeader,{passive:true});
window.addEventListener("resize",()=>{if(innerWidth>980)setMenu(false);updateHeader()});
render();
