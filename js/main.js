const translations = {
  mn: {
    navHome:"Нүүр",navElements:"Гурван ойлголт",navDiscover:"Өөрийгөө таних",navJournal:"Мэдлэгийн сан",
    eyebrow:"УХААЛАГ АМЬДРАЛ · УЛАМЖЛАЛТ МЭДЛЭГ",heroTitle:"Өөрийн<br><em>хэмнэлээ</em> ол.",
    heroLead:"Өөрийгөө таньж, өдөр тутмын амьдралдаа илүү зохицолтой хэмнэлийг бий болгох аяллаа эндээс эхлүүлээрэй.",
    heroButton:"Өөрийгөө таних",heroNote:"Уламжлалт ойлголтыг орчин үеийн амьдралтай холбов.",
    introEyebrow:"ТЭНЦВЭРИЙН ТУХАЙ",introTitle:"Тэнцвэр бол төгс байх тухай биш.<br><em>Өөрийгөө ойлгох</em> тухай.",
    introText:"Тэнцвэр нь Монгол хэрэглэгчдэд уламжлалт мэдлэгийн ойлголтуудыг танилцуулж, хооллолт, амьдралын хэв маяг болон өөрийгөө танин мэдэхэд туслах мэдээллийн платформ юм.",
    elementsEyebrow:"ГУРВАН ОЙЛГОЛТ",elementsTitle:"Өөр өөр чанар.<br><em>Нэгэн зохицол.</em>",elementsLead:"Уламжлалт анагаах ухаанд хэрэглэгддэг Хий, Шар, Бадганы тухай суурь ойлголттой танилцаарай.",
    windTitle:"Хий",windText:"Хөдөлгөөн, урсгал, идэвхийг бэлгэдэх уламжлалт ойлголт.",fireTitle:"Шар",fireText:"Дулаан, хувирал, боловсруулалттай холбон тайлбарладаг ойлголт.",earthTitle:"Бадган",earthText:"Тогтвортой байдал, бүтэц, чийглэг чанартай холбон тайлбарладаг ойлголт.",
    elementDisclaimer:"Эдгээр нь уламжлалт ойлголтын ерөнхий танилцуулга бөгөөд оношилгоо, эмчилгээний зөвлөгөө биш.",
    discoverEyebrow:"ӨӨРИЙГӨӨ ТАНИН МЭДЭХҮЙ",discoverTitle:"Таны өдөр тутмын<br><em>хэмнэл ямар вэ?</em>",discoverText:"Уламжлалт ойлголтуудын талаар боловсролын зорилготой богино асуулга удахгүй энд нээгдэнэ.",notifyButton:"Шинэчлэл авах ↗",
    journalEyebrow:"МЭДЛЭГИЙН САН",journalTitle:"Мэдлэгээс эхэлсэн<br><em>өөрчлөлт.</em>",journalLead:"Хооллолт, амьдралын хэв маяг, уламжлалт мэдлэгийн тухай нийтлэлүүд энд нэмэгдэнэ.",
    journalCatOne:"ХООЛЛОЛТ",journalCatTwo:"АМЬДРАЛЫН ХЭВ МАЯГ",journalCatThree:"УЛАМЖЛАЛТ МЭДЛЭГ",journalOne:"Өдөр тутмын хооллолтоо ойлгох нь",journalTwo:"Өөрт тохирох амралтын хэмнэл",journalThree:"Хий, Шар, Бадган гэж юу вэ?",comingSoon:"Удахгүй нийтлэгдэнэ",
    footerLine:"Өөрийн хэмнэлээ ол.",backTop:"ДЭЭШ БУЦАХ ↑",footerDisclaimer:"Мэдээлэл нь боловсролын зорилготой; эмнэлгийн зөвлөгөөг орлохгүй."
  },
  en: {
    navHome:"Home",navElements:"Three principles",navDiscover:"Discover yourself",navJournal:"Journal",
    eyebrow:"MINDFUL LIVING · TRADITIONAL WISDOM",heroTitle:"Find your<br><em>own rhythm.</em>",
    heroLead:"Begin a journey of self-discovery and explore a more balanced rhythm for everyday life.",
    heroButton:"Discover yourself",heroNote:"Connecting traditional perspectives with modern living.",
    introEyebrow:"ABOUT TENZVER",introTitle:"Balance is not about being perfect.<br>It is about <em>understanding yourself.</em>",
    introText:"Tenzver is a Mongolian wellness information platform introducing traditional perspectives and supporting self-discovery, mindful nutrition and everyday wellbeing.",
    elementsEyebrow:"THREE PRINCIPLES",elementsTitle:"Different qualities.<br><em>One harmony.</em>",elementsLead:"Explore introductory perspectives on Khi, Shar and Badgan in traditional medicine.",
    windTitle:"Khi",windText:"A traditional concept associated with movement, flow and activity.",fireTitle:"Shar",fireText:"A traditional concept associated with warmth, transformation and digestion.",earthTitle:"Badgan",earthText:"A traditional concept associated with stability, structure and moisture.",
    elementDisclaimer:"These are general educational introductions to traditional concepts, not a diagnosis or medical advice.",
    discoverEyebrow:"SELF-DISCOVERY",discoverTitle:"What is your everyday<br><em>rhythm?</em>",discoverText:"A short educational questionnaire about traditional perspectives will be available here soon.",notifyButton:"Get updates ↗",
    journalEyebrow:"THE JOURNAL",journalTitle:"A little knowledge.<br><em>A meaningful shift.</em>",journalLead:"Articles about nutrition, lifestyle and traditional knowledge will be added here.",
    journalCatOne:"NUTRITION",journalCatTwo:"LIFESTYLE",journalCatThree:"TRADITIONAL WISDOM",journalOne:"Understanding everyday nutrition",journalTwo:"Finding a rhythm for rest",journalThree:"What are Khi, Shar and Badgan?",comingSoon:"Coming soon",
    footerLine:"Find your own rhythm.",backTop:"BACK TO TOP ↑",footerDisclaimer:"Content is educational and does not replace medical advice."
  }
};
let currentLang = "mn";
const langButton = document.getElementById("langSwitch");
langButton.addEventListener("click", () => {
  currentLang = currentLang === "mn" ? "en" : "mn";
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[currentLang][key]) el.innerHTML = translations[currentLang][key];
  });
  langButton.textContent = currentLang === "mn" ? "EN" : "MN";
});
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
