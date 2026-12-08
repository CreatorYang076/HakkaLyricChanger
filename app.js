/* 山歌製作所：詞彙資料、歌詞轉寫與創作靈感互動 */

// 教育部辭典四縣、海陸詞條的常見讀音；末尾數字表示調值。
const rawDictionary = [
  ["𠊎","我","ngai11","ngai55","/ŋai̯/","/ŋai̯/","wǒ","ngai","第一人稱代詞；我"],
  ["你","你","n11","ngi55","/n̩/","/ŋi/","nǐ","n／ngi","第二人稱代詞；你"],
  ["佢","他／她","gi11","gi55","/ki/","/ki/","tā","gi","第三人稱代詞；他、她"],
  ["係","是","he55","he11","/he/","/he/","shì","heh","表示判斷；是"],
  ["好","好","ho31","ho24","/ho/","/ho/","hǎo","haw","優點多、令人滿意"],
  ["客家","客家","hag2 ga24","hag5 ga53","/hak̚ ka/","/hak̚ ka/","kè jiā","hahk-gah","族群名稱；客家"],
  ["客人","客家人","hag2 ngin11","hag5 ngin55","/hak̚ ŋin/","/hak̚ ŋin/","kè rén","hahk-ngin","客家人；客人"],
  ["客家人","客家人","hag2 ga24 ngin11","hag5 ga53 ngin55","/hak̚ ka ŋin/","/hak̚ ka ŋin/","kè jiā rén","hahk-gah-ngin","客家族群中的人"],
  ["食飯","吃飯","siid5 fan55","tshid2 pon33","/ʃit̚ fan/","/tsʰit̚ pʰon/","chī fàn","sheet-fahn","用餐、吃飯"],
  ["水","水","sui31","tshui24","/sui̯/","/tsʰui̯/","shuǐ","sway","無色、透明的液體"],
  ["天光","天亮","tien24 gong24","tien53 gong53","/tʰien kɔŋ/","/tʰien kɔŋ/","tiān guāng","tyen-gawng","天亮、破曉"],
  ["山","山","san24","san53","/san/","/san/","shān","sahn","地面隆起的自然地形"],
  ["日","日／太陽","ngid2","ngid5","/ŋit̚/","/ŋit̚/","rì","ngit","太陽；白天；一天"],
  ["月","月","ngied5","ngied2","/ŋiet̚/","/ŋiet̚/","yuè","ngyet","月亮；月份"],
  ["月光","月亮","ngied5 gong24","ngied2 gong53","/ŋiet̚ kɔŋ/","/ŋiet̚ kɔŋ/","yuè guāng","ngyet-gawng","月亮的光"],
  ["花","花","fa24","fa53","/fa/","/fa/","huā","fah","植物的花朵"],
  ["花香","花香","fa24 hiong24","fa53 hiong53","/fa ɕioŋ/","/fa ɕioŋ/","huā xiāng","fah-hiong","花的香氣"],
  ["心","心","xim24","sim53","/ɕim/","/sim/","xīn","xim／sim","心意、感受；心臟"],
  ["講","說／講","gong31","gong24","/koŋ/","/koŋ/","jiǎng","gawng","說話、表達"],
  ["愛","愛／要","oi55","oi11","/oi̯/","/oi̯/","ài","oy","喜愛；需要、想要"],
  ["毋","不／沒","m11","m55","/m̩/","/m̩/","bù","mm","否定詞；不、沒"],
  ["客話","客家話","hag2 fa55","hag5 fa11","/hak̚ fa/","/hak̚ fa/","kè huà","hahk-fah","客家人使用的語言"],
  ["老屋","老屋","lo31 vug2","lo24 vug5","/lo vu̚k̚/","/lo vu̚k̚/","lǎo wū","law-vook","老房子；家鄉"],
  ["日頭","太陽","ngid2 teu11","ngid5 teu55","/ŋit̚ tʰeu/","/ŋit̚ tʰeu/","rì tóu","ngit-teu","太陽"],
  ["山歌","山歌","san24 go24","san53 go53","/san ko/","/san ko/","shān gē","sahn-gaw","客家民謠；山村歌謠"],
  ["快樂","快樂","kuai55 log5","kuai11 log2","/kʰuai̯ lok̚/","/kʰuai̯ lok̚/","kuài lè","kwai-lok","心情愉悅歡樂"],
  ["朋友","朋友","pen11 iu24","pen55 rhiu53","/pʰen iu̯/","/pʰen ɻiu̯/","péng yǒu","pen-iu","友人的通稱"],
  ["大家","大家","tai55 ga24","tai33 ga53","/tʰai̯ ka/","/tʰai̯ ka/","dà jiā","tai-gah","眾人、所有人"],
  ["大人","大人","tai55 ngin11","tai33 ngin55","/tʰai̯ ŋin/","/tʰai̯ ŋin/","dà rén","tai-ngin","成年人；父母或長輩"],
  ["阿爸","爸爸","a24 ba24","a33 ba53","/a pa/","/a pa/","ā bà","ah-bah","爸爸、父親"],
  ["阿姆","媽媽","a24 me24","a33 me53","/a me/","/a me/","ā mǔ","ah-meh","媽媽、母親"],
  ["春天","春天","cun24 tien24","chun53 tien53","/tsʰun tʰien/","/tʃʰun tʰien/","chūn tiān","tsun-tyen","春季；一年四季之首"],
  ["時間","時間","sii11 gien24","shi55 gien53","/si kien/","/ʃi kien/","shí jiān","sii-gyen","一段時刻；時間概念"],
  ["唱","唱","cong55","chong11","/tsʰoŋ/","/tʃʰoŋ/","chàng","tsong","發出歌聲；高聲呼叫"],
  ["火","火","fo31","fo24","/fo/","/fo/","huǒ","foh","燃燒時產生的光和熱"],
  ["歌","歌","go24","go53","/ko/","/ko/","gē","gaw","配合曲調演唱的詞曲"],
  ["溪","溪","hai24","hai53","/hai̯/","/hai̯/","xī","hai","山間的小河流"],
  ["海","海","hoi31","hoi24","/hoi̯/","/hoi̯/","hǎi","hoy","面積廣大的鹹水水域"],
  ["雨","雨","i31","rhi24","/i/","/ɻi/","yǔ","ee／rhi","由雲降落的水滴"],
  ["去","去","hi55","hi11","/hi/","/hi/","qù","hee","由此到彼；離開"],
  ["聲","聲音","sang24","shang53","/saŋ/","/ʃaŋ/","shēng","sang／shang","聲音；出聲"],
  ["世","世","se55","shi11","/se/","/ʃi/","shì","seh／shi","一輩子；世代"],
  ["樹","樹","su55","shu33","/su/","/ʃu/","shù","soo／shu","木本植物的總稱"],
  ["天","天","tien24","tien53","/tʰien/","/tʰien/","tiān","tyen","天空；白天；一天"],
  ["代","代","toi55","toi33","/toi̯/","/toi̯/","dài","toy","世代；替換、接替"],
  ["屋","屋","vug2","vug5","/vu̚k̚/","/vu̚k̚/","wū","vook","房子、房舍"],
  ["走","走","zeu31","zeu24","/tseu̯/","/tseu̯/","zǒu","zeu","跑；離開"],
  ["轉","轉／回家","zon31","zhon24","/tson/","/tʃon/","zhuǎn","tson／zhon","轉向；回家"],
  ["屋下","家裡","vug2 ka24","vug5 ha53","/vu̚k̚ ka/","/vu̚k̚ ha/","wū xià","vook-gah","家中、屋裡"],
  ["牛乳","牛奶","ngiu11 nen55","ngiu55 nen11","/ŋiu nen/","/ŋiu nen/","niú rǔ","ngiu-nen","牛的乳汁"],
  ["毋使","不必","m11 sii31","m55 sii24","/m̩ si/","/m̩ ʃi/","bù xū","mm-see","不必、不需要"],
  ["牛","牛","ngiu11","ngiu55","/ŋiu/","/ŋiu/","niú","ngiu","溫馴而有力的反芻動物"],
  ["食","吃／食","siid5","shid2","/ʃit̚/","/ʃit̚/","shí","siid／shid","吃；謀生；食物"],
  ["田","田","tien11","tien55","/tʰien/","/tʰien/","tián","tyen","耕種的土地"],
  ["夢","夢","mung55","mung33","/muŋ/","/muŋ/","mèng","moong","睡眠中的夢；作夢"],
  ["路","路","lu55","lu33","/lu/","/lu/","lù","loo","道路、路線、方法"],
  ["來","來","loi11","loi55","/loi̯/","/loi̯/","lái","loi","從別處到此；來到"],
  ["光","光","gong24","gong53","/koŋ/","/koŋ/","guāng","gawng","光線；明亮"],
  ["風","風","fung24","fung53","/fuŋ/","/fuŋ/","fēng","foong","空氣流動；風"]
];
const dictionary = rawDictionary.map(([han,gloss,four,hailu,ipaFour,ipaHailu,zh,en,meaning]) => ({
  han,gloss,four,hailu,ipaFour,ipaHailu,zh,en,meaning
}));

const themes = [
  {id:"home",name:"山路與歸途",mood:"溫暖・思念",titles:["沿路的燈火","轉角有一盞燈","等你行轉來"],verse:"從庄頭慢慢行到熟悉的路口，寫景物如何替離家的人留下方向。",chorus:"把沒說出口的想念唱成一句邀請：回來坐尞，屋下的燈還亮著。",vr:"路、樹、雨、步",cr:"來、開、在、愛",line:"轉屋下个路，風一直共𠊎行"},
  {id:"heritage",name:"庄頭與記憶",mood:"懷舊・堅定",titles:["老屋簷下个歌","庄頭个聲","細路行過个田"],verse:"描寫老屋、埤塘與長輩說故事的午後，讓熟悉的聲音帶出家族記憶。",chorus:"用世世代代都聽得懂的一句話，唱出願意把這份語言接下去的心。",vr:"厝、樹、影、情",cr:"聲、行、長、香",line:"老屋下个風，還記得細人時个夢"},
  {id:"love",name:"相逢與牽掛",mood:"柔和・悸動",titles:["你行過个風","一句話个距離","月光知影"],verse:"捕捉兩人同行時沒說破的心意，用晚風、月光與路邊花草寫下小小的相逢。",chorus:"把名字藏進一段容易跟唱的旋律，讓一句想念在副歌裡自然回來。",vr:"風、光、等、夢",cr:"你、知、時、詩",line:"你行過个風，輕輕吹入𠊎心肚"},
  {id:"land",name:"田野與季節",mood:"清新・舒展",titles:["禾浪來唱歌","春風吹過田","山个四季"],verse:"從一場細雨、一畦新秧或收成時的金色稻浪開始，寫人與土地互相照看的日常。",chorus:"讓季節變成大家能一起唱的祝福，副歌短句重複、明亮而有行進感。",vr:"田、秧、香、光",cr:"天、年、田、連",line:"春風吹過田，禾浪一層又一層"},
  {id:"courage",name:"青春與勇氣",mood:"明亮・向前",titles:["行過這條山路","毋使驚","日頭會出來"],verse:"寫一個人帶著猶豫出發、在路上遇見同行夥伴，慢慢學會相信自己的故事。",chorus:"用有力的短句和疊唱把勇氣唱大，留一個全場能跟著喊出的收尾。",vr:"行、夢、遠、岸",cr:"來、開、在、愛",line:"𠊎毋驚行遠，日頭會照个所在"}
];
const genres = [
  {id:"folk",name:"Acoustic Folk",label:"Acoustic folk",bpm:[76,90],instruments:"warm acoustic guitar, plucked moon lute, soft hand percussion, subtle field recordings",vocal:"intimate Hakka lead vocal with clear syllabic phrasing and gentle group harmonies"},
  {id:"indie",name:"Indie Pop",label:"Indie pop",bpm:[94,112],instruments:"clean electric guitar, mellow synth pads, rounded bass, crisp organic drums",vocal:"airy Hakka lead vocal, conversational verses, bright layered chorus"},
  {id:"ballad",name:"抒情民謠",label:"Hakka folk ballad",bpm:[66,78],instruments:"piano, acoustic guitar, bowed strings, soft low percussion",vocal:"warm expressive Hakka vocal with spacious sustained notes and restrained vibrato"},
  {id:"world",name:"世界音樂",label:"Hakka world folk",bpm:[88,104],instruments:"plucked moon lute, bamboo flute, frame drum, acoustic bass, ambient mountain textures",vocal:"open resonant Hakka lead vocal with call-and-response group singing"},
  {id:"lofi",name:"Lo-fi Chill",label:"Lo-fi chill folk",bpm:[70,86],instruments:"muted guitar, dusty piano, mellow electric bass, brushed drums, vinyl texture",vocal:"close-mic relaxed Hakka vocal with soft doubles and understated harmonies"}
];

// 讓查到的詞條可以直接供漢字轉寫器使用；多音字與常見詞組另列在下方。
const hanSamples = Object.fromEntries(dictionary.map((item) => [
  item.han,
  {four:item.four,hailu:item.hailu}
]));
Object.assign(hanSamples, {
  "亻厓":{four:"ngai11",hailu:"ngai55"},
  "我":{four:"ngai11",hailu:"ngai55"},
  "客家話":{four:"hag2 fa55",hailu:"hag5 fa11"},
  "客家人":{four:"hag2 ga24 ngin11",hailu:"hag5 ga53 ngin55"},
  "世世代代":{four:"se55 se55 toi55 toi55",hailu:"shi11 shi11 toi33 toi33"},
  "講客話":{four:"gong31 hag2 fa55",hailu:"gong24 hag5 fa11"},
  "係客家人":{four:"he55 hag2 ga24 ngin11",hailu:"he11 hag5 ga53 ngin55"},
  "𠊎係客家人":{four:"ngai11 he55 hag2 ga24 ngin11",hailu:"ngai55 he11 hag5 ga53 ngin55"}
});
let inputMode = "han";
let activeFilter = "all";
let ideaSequence = 0;
let toastTimer = 0;
let lastGenerated = {theme:themes[0],genre:genres[0],bpm:82};
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 1900);
}

function renderDictionary() {
  const query = $("#searchInput").value.trim().toLocaleLowerCase();
  const rows = dictionary.filter((item) => {
    const dialectMatch = activeFilter === "all" || Boolean(item[activeFilter]);
    const haystack = [item.han,item.gloss,item.four,item.hailu,item.zh,item.en,item.meaning].join(" ").toLocaleLowerCase();
    return dialectMatch && (!query || haystack.includes(query));
  });
  const body = $("#dictionaryBody");
  body.replaceChildren();
  rows.forEach((item) => {
    const tr = document.createElement("tr");
    const han = document.createElement("td");
    han.textContent = item.han;
    han.title = item.gloss;
    tr.appendChild(han);
    const dialects = document.createElement("td");
    const variants = activeFilter === "all"
      ? [["四縣",item.four],["海陸",item.hailu]]
      : [[activeFilter === "four" ? "四縣" : "海陸",item[activeFilter]]];
    variants.forEach((variant,index) => {
      if (index > 0) dialects.appendChild(document.createElement("br"));
      const pill = document.createElement("span");
      pill.className = "dialect-pill";
      pill.textContent = variant[0];
      const pronunciation = document.createElement("span");
      pronunciation.className = "roman-cell";
      pronunciation.textContent = variant[1];
      dialects.append(pill,pronunciation);
    });
    tr.appendChild(dialects);
    const ipaValue = activeFilter === "all"
      ? item.ipaFour + " · " + item.ipaHailu
      : activeFilter === "four" ? item.ipaFour : item.ipaHailu;
    [["ipa","ipa-cell"],["zh","mandarin-cell"],["en","english-cell"],["meaning","meaning-cell"]].forEach(([key, className]) => {
      const td = document.createElement("td");
      td.className = className;
      td.textContent = key === "ipa" ? ipaValue : item[key];
      tr.appendChild(td);
    });
    const playCell = document.createElement("td");
    const play = document.createElement("button");
    play.type = "button";
    play.className = "speak-button";
    play.dataset.speak = item.han;
    play.setAttribute("aria-label", "朗讀" + item.han);
    play.title = "朗讀發音提示";
    play.textContent = "♪";
    playCell.appendChild(play);
    tr.appendChild(playCell);
    body.appendChild(tr);
  });
  $("#emptyState").hidden = rows.length > 0;
  body.hidden = rows.length === 0;
  $("#resultCount").textContent = String(rows.length);
}

function markVowel(vowel, tone) {
  // 調值數字轉成便於模型辨識的近似母音符號；這不是客語聲調的等價標法。
  const marks = {"ˊ":"\u0301","ˇ":"\u0309","ˋ":"\u0323","+":"\u0304","11":"\u0304","24":"\u0301","31":"\u0323","55":"\u0304","53":"\u0323","43":"\u0323","33":"\u0304","2":"\u0323","5":"\u0323","1":"\u0304","3":"\u0323","4":"\u0323","6":"\u0301"};
  return tone && marks[tone] ? (vowel + marks[tone]).normalize("NFC") : vowel;
}

function applyTone(syllable, tone) {
  const chars = Array.from(syllable);
  let index = -1;
  chars.forEach((char, i) => { if (/[aeiouư]/i.test(char)) index = i; });
  if (index >= 0) chars[index] = markVowel(chars[index], tone);
  return chars.join("").normalize("NFC");
}

function transliterateSyllable(token, dialect) {
  const toneMatch = token.match(/(ˊ|ˇ|ˋ|\+|[1-6]{1,3})$/u);
  const tone = toneMatch ? toneMatch[1] : "";
  const original = toneMatch ? token.slice(0,-tone.length) : token;
  let result = original.toLocaleLowerCase();
  if (!/^[a-z]+$/u.test(result)) return token;
  if (result === "m") return "음";
  if (result === "ng") return "응";
  if (result === "n") return "은";
  if (result === "bun") return "บún";

  // 先處理較長聲母，保留入聲 -b/-d/-g 短促塞音尾。
  if (dialect === "hailu") {
    result = result.replace(/^tsh/, "цh").replace(/^rh/,"ж").replace(/^zh/,"ж").replace(/^ch/,"ч").replace(/^sh/,"ш");
  } else {
    result = result.replace(/^tsh/,"цh").replace(/^zh/,"z").replace(/^ch/,"c").replace(/^sh/,"s").replace(/^j/,"ч").replace(/^q/,"чh").replace(/^x/,"ш");
  }
  [["ph","пh"],["kh","кh"],["th","тh"],["ng","ng"],["c","цh"],["z","ц"],["s","с"],["p","п"],["t","т"]].some(([from,to]) => {
    if (result.startsWith(from)) { result = to + result.slice(from.length); return true; }
    return false;
  });
  result = result.replace(/^g(?=[iey])/u,"ґ");
  result = result.replace(/^i(?=[aeou])/u,"y");
  result = result.replace(/ii$/u,"ư");
  result = result.replace(/ieu$/u,"yeu").replace(/ie$/u,"ye").replace(/ia$/u,"ya");
  result = result.replace(/ien$/u,"yen").replace(/ian$/u,"yan").replace(/ion$/u,"yon");
  if (tone) result = applyTone(result,tone);
  else if (/[ao]$/u.test(result)) result = applyTone(result,"ˊ");
  return result;
}

function convertRomanText(source, dialect) {
  return source.replace(/[A-Za-z]+(?:[ˊˇˋ+]|[1-6]{1,3})?/gu, (token) => transliterateSyllable(token,dialect));
}

const hanziKeys = Object.keys(hanSamples).sort((a,b) => b.length - a.length);
function convertHanziText(source, dialect) {
  let output = "";
  let i = 0;
  let previousWasMapped = false;
  while (i < source.length) {
    const key = hanziKeys.find((word) => source.startsWith(word,i));
    if (key) {
      const reading = convertRomanText(hanSamples[key][dialect] || hanSamples[key].four,dialect);
      // 原漢字沒有空格時，在詞庫讀音邊界補空格，讓模型逐音節唱清楚。
      if (previousWasMapped && output && !/\s$/u.test(output)) output += " ";
      output += reading;
      previousWasMapped = true;
      i += key.length;
    } else {
      output += source[i];
      previousWasMapped = false;
      i += 1;
    }
  }
  return output;
}

function convertLyrics() {
  const source = $("#sourceText").value;
  const dialect = $("#convertDialect").value;
  const result = inputMode === "han" ? convertHanziText(source,dialect) : convertRomanText(source,dialect);
  $("#convertedText").textContent = result || "輸入歌詞後，轉寫結果會顯示在這裡。";
  const unknownHanzi = inputMode === "han" && /\p{Script=Han}/u.test(result);
  $("#convertStatus").textContent = unknownHanzi ? "部分漢字沒有收錄：已原樣保留" : (dialect === "four" ? "四縣腔" : "海陸腔") + "歌唱提示已更新";
  $("#inputCount").textContent = source.length + " 字";
  updatePrompt();
}

function setMode(mode) {
  inputMode = mode;
  $$(".mode-tab").forEach((button) => {
    const selected = button.dataset.mode === mode;
    button.classList.toggle("active",selected);
    button.setAttribute("aria-selected",String(selected));
  });
  $("#sourceLabel").textContent = mode === "han" ? "輸入客語漢字" : "輸入客語拼音";
  $("#sourceText").placeholder = mode === "han" ? "輸入客語歌詞…" : "例如：ngaiˇ heˊ hakˋ gaˊ nginˇ";
  $("#convertHint").innerHTML = mode === "han"
    ? '<span class="hint-bullet">i</span>支援內建示例詞句；未收錄漢字會保留原樣，請再按母語發音修正。'
    : '<span class="hint-bullet">i</span>以空格或標點分隔音節；保留入聲尾，將韻母轉成多文字提示。';
  convertLyrics();
}

function populateOptions() {
  $("#themeSelect").replaceChildren();
  themes.forEach((theme) => {
    const option = document.createElement("option");
    option.value = theme.id;
    option.textContent = theme.name;
    $("#themeSelect").appendChild(option);
  });
  genres.forEach((genre) => {
    const option = document.createElement("option");
    option.value = genre.id;
    option.textContent = genre.name;
    $("#genreSelect").appendChild(option);
  });
  $("#themeSelect").value = themes[0].id;
  $("#genreSelect").value = genres[0].id;
}

function currentTheme() { return themes.find((item) => item.id === $("#themeSelect").value) || themes[0]; }
function currentGenre() { return genres.find((item) => item.id === $("#genreSelect").value) || genres[0]; }

function chooseIdea(randomize) {
  let theme = currentTheme();
  let genre = currentGenre();
  if (randomize) {
    theme = themes[Math.floor(Math.random() * themes.length)];
    genre = genres[Math.floor(Math.random() * genres.length)];
    $("#themeSelect").value = theme.id;
    $("#genreSelect").value = genre.id;
  }
  const title = theme.titles[Math.floor(Math.random() * theme.titles.length)];
  const bpm = Math.round((genre.bpm[0] + Math.random() * (genre.bpm[1] - genre.bpm[0])) / 2) * 2;
  lastGenerated = {theme:theme,genre:genre,bpm:bpm};
  ideaSequence += 1;
  $("#ideaNumber").textContent = "IDEA " + String(ideaSequence).padStart(2,"0");
  $("#ideaTheme").textContent = theme.name;
  $("#ideaTitle").textContent = title;
  $("#ideaTagline").textContent = "把" + theme.mood.split("・")[0] + "的心情，交給這一段旋律慢慢說。";
  $("#ideaGenre").textContent = genre.label;
  $("#ideaBpm").textContent = String(bpm);
  $("#ideaMood").textContent = theme.mood;
  $("#verseIdea").textContent = theme.verse;
  $("#chorusIdea").textContent = theme.chorus;
  $("#verseRhymes").textContent = theme.vr;
  $("#chorusRhymes").textContent = theme.cr;
  updatePrompt();
}

function updatePrompt() {
  const theme = lastGenerated.theme;
  const genre = lastGenerated.genre;
  const mood = theme.mood.toLocaleLowerCase().replace("・"," and ");
  const prompt = [
    "Genre: " + genre.label + ", contemporary Taiwanese Hakka folk song.",
    "Mood: " + mood + ", heartfelt and rooted in Hakka village life.",
    "Instruments: " + genre.instruments + ".",
    "Vocal style: " + genre.vocal + "; articulate every Hakka syllable clearly and keep consonant endings audible.",
    "Tempo: " + lastGenerated.bpm + " BPM, memorable melodic hook, natural dynamics, no spoken introduction.",
    "Theme: " + theme.name + ". Song title direction: \"" + $("#ideaTitle").textContent + "\".",
    "Respect the supplied Hakka lyrics and their dialect; do not translate or add Mandarin or English lyrics."
  ].join("\n");
  $("#musicPrompt").value = prompt;
  $("#promptGenreLabel").textContent = genre.label + " · " + lastGenerated.bpm + " BPM";
  let verse = $("#convertedText").textContent.trim();
  if (!verse || verse.startsWith("輸入歌詞後")) verse = convertHanziText($("#sourceText").value,$("#convertDialect").value);
  const chorus = convertHanziText(theme.line,$("#convertDialect").value);
  $("#lyricsPrompt").value = "[Verse]\n" + verse + "\n\n[Chorus]\n" + chorus + "\n" + chorus;
}

async function copyText(elementId,button) {
  const target = document.getElementById(elementId);
  const text = target.value || target.textContent;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const helper = document.createElement("textarea");
      helper.value = text;
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      const copied = document.execCommand("copy");
      helper.remove();
      if (!copied) throw new Error("clipboard unavailable");
    }
    if (button) {
      const original = button.innerHTML;
      button.innerHTML = button.classList.contains("copy-button") ? "<span>✅</span> 已複製！" : "✅";
      button.classList.add("copied");
      window.setTimeout(() => { button.innerHTML = original; button.classList.remove("copied"); },1600);
    }
    showToast("已複製到剪貼簿");
  } catch (_) {
    showToast("複製失敗，請手動選取文字複製");
  }
}

function speakWord(word) {
  if (!("speechSynthesis" in window)) {
    showToast("發音提示：" + word + "；此瀏覽器沒有語音朗讀功能");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "zh-TW";
  utterance.rate = 0.82;
  window.speechSynthesis.speak(utterance);
  showToast("朗讀「" + word + "」：瀏覽器語音僅供近似參考");
}

function wireEvents() {
  $("#searchInput").addEventListener("input",renderDictionary);
  $$(".filter-button").forEach((button) => button.addEventListener("click",() => {
    activeFilter = button.dataset.filter;
    $$(".filter-button").forEach((item) => {
      const selected = item === button;
      item.classList.toggle("active",selected);
      item.setAttribute("aria-pressed",String(selected));
    });
    renderDictionary();
  }));
  $("#clearSearch").addEventListener("click",() => {
    $("#searchInput").value = "";
    activeFilter = "all";
    $$(".filter-button").forEach((item) => {
      const selected = item.dataset.filter === "all";
      item.classList.toggle("active",selected);
      item.setAttribute("aria-pressed",String(selected));
    });
    renderDictionary();
    $("#searchInput").focus();
  });
  $("#dictionaryBody").addEventListener("click",(event) => {
    const button = event.target.closest("[data-speak]");
    if (button) speakWord(button.dataset.speak);
  });
  $$(".mode-tab").forEach((button) => button.addEventListener("click",() => setMode(button.dataset.mode)));
  $("#convertButton").addEventListener("click",convertLyrics);
  $("#loadExample").addEventListener("click",() => {
    $("#sourceText").value = "亻厓係客家人\n世世代代講客話";
    setMode("han");
  });
  $("#sourceText").addEventListener("input",() => {
    $("#inputCount").textContent = $("#sourceText").value.length + " 字";
  });
  $("#convertDialect").addEventListener("change",convertLyrics);
  $("#generateButton").addEventListener("click",() => chooseIdea(false));
  $("#randomButton").addEventListener("click",() => chooseIdea(true));
  $("#themeSelect").addEventListener("change",() => chooseIdea(false));
  $("#genreSelect").addEventListener("change",() => chooseIdea(false));
  $$("[data-copy]").forEach((button) => button.addEventListener("click",() => copyText(button.dataset.copy,button)));
  $("#sourceText").addEventListener("keydown",(event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") convertLyrics();
  });
  $("#searchInput").addEventListener("keydown",(event) => {
    if (event.key === "Escape") {
      $("#searchInput").value = "";
      renderDictionary();
    }
  });
  document.addEventListener("keydown",(event) => {
    if (event.key === "/" && !["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName)) {
      event.preventDefault();
      $("#searchInput").focus();
    }
  });
}

function initialize() {
  populateOptions();
  wireEvents();
  renderDictionary();
  $("#allCount").textContent = String(dictionary.length);
  convertLyrics();
  chooseIdea(false);
}
document.addEventListener("DOMContentLoaded",initialize);
