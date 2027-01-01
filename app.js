/* ============================================================
   FF BIO LAB — premium edition · full imported catalogue
   Source designs: biostylish.com (2026 collections)
   ============================================================ */
'use strict';

/* ---------------- CATEGORY META ---------------- */
const CATS = [
  { id:'all',       label:'All Codes',       icon:'◆' },
  { id:'new',       label:'New Drops',       icon:'🌟' },
  { id:'popular',   label:'Popular',         icon:'🔥' },
  { id:'attitude',  label:'Attitude',        icon:'💀' },
  { id:'premium',   label:'Premium',         icon:'💎' },
  { id:'guns',      label:'Gun Bios',        icon:'🔫' },
  { id:'multi',     label:'Multi Colour',    icon:'🎨' },
  { id:'nickname',  label:'Colour Nickname', icon:'✨' },
  { id:'alphabet',  label:'Block A-Z',       icon:'🔤' },
  { id:'ascii',     label:'ASCII Frame',     icon:'🖼️' },
  { id:'vbadge',    label:'V Badge',         icon:'Ⓥ' },
  { id:'god',       label:'God',             icon:'🙏' },
  { id:'flags',     label:'Flags',           icon:'🏳️' },
  { id:'sad',       label:'Sad Bio',         icon:'💧' },
  { id:'social',    label:'Social',          icon:'📱' },
    { id:'arcolour', label:'AR Colour', icon:'🌈' },
  { id:'arsad', label:'AR Sad', icon:'🥀' },
  { id:'arsocial', label:'AR Social', icon:'📷' },
  { id:'artrend', label:'AR Trending', icon:'⚡' },
  { id:'arvbadge', label:'AR V Badge', icon:'Ⓥ' },
  { id:'arvip', label:'AR Legend', icon:'👑' },
  { id:'arweapons', label:'AR Weapons', icon:'🎯' },
{ id:'saved',     label:'Saved',           icon:'♥' }
];

/* ---------------- COLOUR PALETTES PER CATEGORY ---------------- */
const PALETTES = {
  new:       ['00F0FF','B6FF00','FF2BD6','00FFEA','FFD700','7B5CFF','FF6EC7','FF6D00'],
  popular:   ['FFFF00','FF5722','FF1744','00E676','40C4FF','D500F0','FF6D00','18FFFF'],
  attitude:  ['FF0055','FF3300','FF2200','FF4444','CC00FF','FF6600','FFAA00','FF1744'],
  premium:   ['FFD700','FFB300','00E5FF','B14DFF','FF4F8B','FFFFFF','FFC107','E040FB'],
  guns:      ['00BCD4','FF7043','8BC34A','FF1744','FFD600','76FF03','FF6E40','40C4FF'],
  ascii:     ['00F0FF','7B5CFF','FF2BD6','00FFA3','FFD700','FF6EC7','80D8FF','00FFEA'],
  god:       ['FF9933','FFA500','FFD700','FF6600','F0B429','FF8C00'],
  sad:       ['78909C','7E57C2','546E7A','607D8B','90A4AE','5C6BC0'],
  social:    ['FF0000','E1306C','00F2EA','FFA000','25D366','4267B2'],
  nickname:  ['00FFFF','FF4FA3','ADFF2F','FFD700','FF6EC7','B14DFF','FF5722','00E676'],
  alphabet:  ['FFD700','ADFF2F','00FFFF','FF4FA3','00FF88','FF9100']
};

/* ---------------- IMPORTED DESIGNS (biostylish.com 2026) ---------------- */
const RAW = {

/* ---- 🌟 NEW DROPS (74) ---- */
new: [
"█◣✿ WELCOME ✿◢█ NAME",
"▂▂▂▄▙▟▄▄▂▂▂▙ NAME ▙█'╯▜",
"PRO NAME",
"👑 GRANDMASTER 👑",
"❀ NAME ❀ — DEMON SLAYER —",
"⚔† NAME †⚔",
"PRINCESS MODE ◥███◤ NAME",
"♛ UNBOTHERED KING ♛",
"The Ghost NAME",
"__◢▓▓▓▓▓▓▓▓▓ ◤ ◢◤'╯NAME",
"☯████◤----- ◢◤'╯ NAME☯",
"▀▄▀ █▀█ █▀█ ▄▀▄ █ █ █▄█:-NO JOKES",
"▄▄▄▄▄▄▄▄▄ NAME",
"★彡 DIAMOND 彡★",
"— Elite Legend — NAME",
"▁▂▃▄▅▆▇█ NAME",
"◤ LAUGHING SILENTLY ◥",
"╭───────╮ ┊ ⳻፝֟⳺│ NAME ┊ ╰───────╯",
"██ UNIQUE ██",
"◥██ SILVER ██◤",
"REAL BOSS MODE ◢████◣ NAME",
"ꙮ ✓ NAME",
"▙▂▂◢▓▓▓▓▓▓▓▙ ◥▙▛▀▀█ NAME",
"⫷ NAME ⫸",
"▄︻デ══━一 NO PRESSURE",
"꧁ NAME ꧂",
"▂▃▅▆█ UNFILTERED █▆▅▃▂",
"◢▓▓ BRONZE ▓▓◣",
"KING MODE ▄︻デ══━一 NAME",
"🔥 NAME 🔥",
"▄︻デ══━一 SILENT KILLER",
"VIP ◢██◣ ▄︻デ══━一 NAME",
"loading data... NAME",
"♨🔥 NAME 🔥♨",
"THE BOSS RETURNS ▄︻デ══━一 NAME",
"꧁ GOLD ꧂",
"▄︻デ╦═一 ✧彡 SAVAGE MODE 彡✧",
"_◢▓▓▓▓▓◣▁▁▁▙ ◥▙▛▀▀▜▛▔▔▔▔ NAME",
"⚡『 NAME 』⚡",
"◢███◣ NAME ◥███◤",
"██▓▒░ NAME ░▒▓██",
"═══✿══ NAME ══✿══",
"◥ ▬▬▬ ◆ ▬▬▬ ◤ NAME",
"ROYAL KING ◢███◣ NAME",
"QUEEN MODE ◢███◣ NAME",
"꧁ HEROIC ꧂ 🔥 MAX 🔥",
"✦══•◉•══✦ NAME",
"♛ KING NAME ♛",
"GOD LEVEL BOSS ◥███◤ NAME",
"◤ IGNORE MODE ◥",
"｡ﾟﾟ･｡･ﾟﾟ｡ ﾟ. NAME ﾟ･｡･°",
"⚔ HEROIC ⚔ ◢███◣",
"▀▄▀ █▀█ █▀█ ▄▀▄ █ █ █▄█:-RUSHER",
"╔══KING══╗ NAME ╚════════╝",
"◢ PLATINUM ◣ ◥ MAX ◤",
"VIP SQUAD ◢▓▓▓◣ NAME",
"☁ ● ● ☁ ☁/█\\/▓\\ ☁ NAME",
"▄▄▂▂▙▟▄▄▂▂▂▂ ▓▓▙█'▟◤▀▀ »NAME",
"👑 Top NAME 👑",
"╔══ PLATINUM ══╗ ╚════════════╝",
"█░█ █ █▀█ ▀▄▀ █ █▀▀ :- NAME",
"╭──────╮ ︱ OLD LEGACY ︱ ╰──────╯NAME",
"█ █▀▀ █ █▄█ :- NAME",
"VIP ZONE ◥███◤ NAME",
"❖══•≫⋇≪•══❖ NAME",
"꧁ GRANDMASTER ꧂",
"♛ MINDSET STRONG ♛",
"██ VIP ██ NAME",
"◥◆ DIAMOND ◆◤",
"◢▓▓▓▓▓▓▀▀ █◤'╯ NAME❤",
"✤ COLD MIND ✤",
"☀️-I LOVE YOU FF ☜-☀️ NAME",
"◢ ███ 7 YEAR OLD ███ ◣NAME",
"╭──────╮ ︱ NAME ︱ ╰──────╯",
  "══✿══\n NAME\n══✿══"
],

/* ---- 🔥 POPULAR (47) ---- */
popular: [
"ME ဗီူ╯❤ ╰ဗီူNAME",
"9 9 9 + NO INTERNET",
"WOLF HUNTER ▄︻デ══━一 NAME",
"『GAMER』NAME",
"●❤● /▓\\/▓\\ -BHAICHARA ╦══╦══ NAME",
"◢◤◢◤ LION ◥◣◥◣ (\\_/) ( •• ) NAME (___)",
"•I AM• NAME •GOD•",
"LION KING ▄︻デ══━一 NAME",
"♡┏┯┓ ┏┛□┗━━━┓ ♡-NAME ┗⊙━━━⊙━┛",
"● ♥● /█\\/▓\\NAME",
"⇄ ◁◁ II ▷▷ ↻ 00.20 ━●━━━ 01.20",
"♡ MAIN TERA BF ♡",
"『KING』NAME",
"༺ NAME ༻",
"꧁𒆜NAME𒆜꧂",
"♥ NAME ♥",
"/)/) ( . .) (♡) NAME",
"LEGEND・NAME",
"◢▀▀▀▀◣ LION HEART NAME",
"WOLF MODE ◥███◤ NAME",
"PANTHER X NAME",
"MR・NAME・OP",
"ROARING LION ◢███◣ NAME",
"•••••••ι═══════ﺤ ☀️☀️NAME☀️",
"『ALPHA』 NAME",
"ঔ۝NAME۝ঔ",
"♛ QUEEN ♛ NAME",
"⚡『NAME』⚡",
"TIGER MODE ▄︻デ══━一 NAME",
"•°¯`•• NAME ••´¯°•",
"꧁ঔ☬✞NAME✞☬ঔ꧂",
"╱◥██████◣ │∩│▤│▤│▤ ▓▓▓▓▓▓▓▓▓ NAME",
"★•°• NAME •°•★",
"TIGER STRIKE ◢███◣ NAME",
"◢◤╔═══╗◥◣ ║ LION ║ ╚═══╝ NAME",
"╬═╬ ☺/ ╬═╬ /▌NAME ╬═╬ / \\",
"★☆NAME☆★",
"FIRE DRAGON ▄︻デ══━一 NAME",
"『PRO』NAME『MAX』",
"I LOVE MOM DAD NAME",
"꧁༒☬NAME☬༒꧂",
"NIGHT PANTHER ◥███◤ NAME",
"EAGLE EYE ◢██◣ NAME",
"MY HEART BEAT ❤MOM DAD NAME",
"✿♬ ▶ •၊၊၊|။||။‌‌‌‌‌၊|• 0:10 NAME",
"DRAGON FIRE ◢███◣ NAME",
"★彡NAME彡★"
],

/* ---- 💀 ATTITUDE (64) ---- */
attitude: [
"██◣ 1 VS 4 ◢██ »NAME",
"BOY × FIRE NAME",
"HERO BOY NAME",
"STORM BOY NAME",
"✿ MVP PLAYER ✿",
"☠︻╦̵̵͇╤── SKULL NAME",
"KILLER BOY NAME",
"BADMASH NAME",
"🔥HARD BOY NAME",
"STREET BOY NAME",
"◢ SCOPE KING ◣",
"▄︻デ══━一 FINISHER",
"KILL MACHINE NAME",
"UNSTOPPABLE NAME",
"RUTHLESS NAME",
"▀▄▀ SILENT BUT VIOLENT",
"⇜ LEGEND ALERT ⇝",
"⚡ RELOAD YOUR ATTITUDE ⚡",
"• I DON'T EVEN CARE •",
"☠┤︻═一 ALPHA NAME",
"SNIPER BOY NAME",
"SILENT KILLER NAME",
"ATTITUDE BOY NAME",
"✦BAD BOY✦ NAME",
"NO MERCY NAME",
"TOXIC BOY NAME",
"➳ AA GAYE MUJHE DEKHNE ✦",
"◢▓ BOT HUNTER ▓◣",
"ʕ˖͜͡˖ʔ ( : ) ☞ BAP KO BHEJ",
"B O Y ︻╦̵̵͇╤── NAME",
"BLOODLINE BOY NAME",
"DARK BOY NAME",
"✿ NO COMPETITION ✿",
"AGGRESSIVE NAME",
"KING ◢◤ NAME",
"GANGSTER BOY NAME",
"◤ NOOB KILLER ◢",
"SHARP AIM NAME",
"█ FUNNY BUT DANGEROUS █",
"◢ EGO ON TOP ◣",
"● AJJU VS NAME █\\ ▄█﹅▃█▀█●",
"BOY × DEVIL NAME",
"FEARLESS BOY NAME",
"BRUTAL BOY NAME",
"BOY • POWER NAME",
"KING BOY NAME",
"REAL MAN • NAME",
"➤ I DON'T TALK ➤ I PROVE",
"MR.NAME",
"◤ BAAP ◥",
"★ I DELETE PEOPLE ★",
"BRAVE BOY NAME",
"✿◤ NOOB HUNTER ◥✿",
"HEADSHOT BOY NAME",
"╭─ PRO HUNTER ─╮",
"◢ WARNING: TOO REAL ◣",
"ALPHA • NAME",
"⧖ DANGER ⧖",
"✧ LET'S PLAY ✧",
"MASTERMIND NAME",
"FOCUS BOY NAME",
"BIG BRO NAME",
"B O S S ★ NAME",
"◢ FF CHAMP ◣",
  "◢ FF CHAMPION ◣"
],

/* ---- 💎 PREMIUM (23) ---- */
premium: [
"GOD LEVEL BOSS ◥███◤ NAME",
"◢▓▓ BRONZE ▓▓◣",
"THE BOSS RETURNS ▄︻デ══━一 NAME",
"KING MODE ▄︻デ══━一 NAME",
"꧁ HEROIC ꧂ 🔥 MAX 🔥",
"⚔ HEROIC ⚔ ◢███◣",
"REAL BOSS MODE ◢████◣ NAME",
"╔══ PLATINUM ══╗ ╚════════════╝",
"PRINCESS MODE ◥███◤ NAME",
"VIP SQUAD ◢▓▓▓◣ NAME",
"██ VIP ██ NAME",
"VIP ◢██◣ ▄︻デ══━一 NAME",
"◥██ SILVER ██◤",
"ROYAL KING ◢███◣ NAME",
"★彡 DIAMOND 彡★",
"◢ PLATINUM ◣ ◥ MAX ◤",
"👑 GRANDMASTER 👑",
"◥◆ DIAMOND ◆◤",
"VIP ZONE ◥███◤ NAME",
"꧁ GRANDMASTER ꧂",
"╔══KING══╗ NAME ╚════════╝",
"QUEEN MODE ◢███◣ NAME",
"꧁ GOLD ꧂"
],

/* ---- 🔫 GUN BIOS (62) ---- */
guns: [
"█░█ █▀█ █▀ █▄█ █ █ █▀:-UMP",
"▄︻┻═━一 NAME ━━═┻︻▄",
"︻┻═━一 NAME ◥▇◤",
"/̵͇̿̿/’̿’̿ ̿ ̿ NAME",
"▄︻デ╦═一 ◥▓◤ NAME",
"╾━╤デ╦︻ NAME ︻╦デ╤━╾",
"▄︻̷̿┻̿═━一 ❖彡❖ NAME",
"☠┤︻═一 彡GRAVE彡 NAME",
"︻╦̵̵͇╤── ★ NAME ★",
"█▀█ █░█░█ █▀█ █▀█ ▀▄▀▄▀ █ █:-AWM",
"┤︻═一 NAME 一═︻├",
"▄︻デ╦═一 NAME ▅▆▅",
"✦一═╦︻ 彡DEMON彡 NAME",
"█▀▄ █▀▀ █▀▀ █▄▀ ██▄ █▄█:-DGL",
"█░█ █▀▀ █▀ ▀▄▀ ██▄ █▄:-VEC",
"▄︻デ╦═一 NAME 一═╦デ︻▄",
"┤︻═一 NAME",
"▀▄▀ █▀█ █▀█ ▄▀▄ █ █ █▄█:-XM8",
"︻╦̵̵͇╤── NAME ◢▇◣",
"█▀ █▀▀ █▀█ █▀█ ▀█ █▄▄ █▀█ █▀▄:-SCAR",
"☠▄︻デ╦═一 彡FURY彡 NAME",
"▄︻̷̿┻̿═━一 ✦ NAME ✦",
"☠︻デ═一 彡KILL彡 NAME",
"╾━╤デ╦︻ ▓█▓ NAME",
"一═╦︻ NAME ︻╦═一",
"☠▄︻┻═━一 彡RAGE彡 NAME",
"︻╦̵̵͇╤── NAME ──╤̵̵͇╦︻",
"☠︻╦̵̵͇╤── 彡DEATH彡 NAME",
"︻デ═一 ▒▒▒ NAME",
"︻デ═一 NAME ▇▇▇",
"╾━╤═╦︻ NAME ︻╦═╤━╾",
"▄︻̷̿┻̿═━一 NAME 一━═┻̿┷︻▄",
"︻╦̵̵͇╤── NAME",
"︻╦̵̵͇╤── ▒▓█ NAME █▓▒",
"︻デ═一 ● NAME ●",
"╾━╤デ╦︻ NAME ▂▃▄",
"︻╦̵̵͇╤── ✧彡 NAME",
"✦▄︻̷̿┻̿═━一 彡BLOOD彡 NAME",
"█▀█ █░█ ▄█ █▄ █ █ ▀▀█ ░█ █▄█:-M416",
"╾━╤デ╦︻ NAME",
"★╾━╤═╦︻ 彡SKULL彡 NAME",
"▄︻̷̿┻̿═━一 NAME",
"▄︻デ╦═一 ▣ NAME ▣",
"▄︻デ╦═一 NAME",
"█░█ ▀█▀ █ █▄█ █▄ █:-UZI",
"︻┻═━一 NAME",
"█▀▀ █▀█ █▀█ █▀ █▀█ █ █:-FAMAS",
"一═╦︻ NAME",
"︻デ═一 NAME",
"█▄█ █▀█ █▀█ █ █ █▀█ █▀▄:-KAR98",
"█▀ █▀█ ▀█ █▀█ █▄ █▀▄ █▄ █▀█:-GROZA",
"█▀█ █▄█ █░█ ▀▀█ █▀█ █ █ ▀▀█ ░░█:-AK",
"╾━╤デ╦︻ ✧彡✧ NAME",
"✦╾━╤デ╦︻ 彡WAR彡 NAME",
"★︻┻═━一 彡HUNT彡 NAME",
"︻┻═━一 ▓▓▓ NAME",
"█▀█ █▀█ █░█ █▀█ █ █ █▀▀ ▀▀█ █▄█:-MP",
"︻┻═━一 NAME ━━═┻︻",
"︻┻═━一 ✧ NAME ✧",
"█▀▄ █▀█ █▄ █░█ █ █ █▄█ █ █ ▀▀█:-M10",
"︻デ═一 NAME 一═デ︻",
"█▄ █▀█ █▀█ ▀▀█ ▄█ █▄█ █▄█ ░░█:-1887"
],

/* ---- 🖼️ ASCII FRAMES (38) ---- */
ascii: [
"⟦ NAME ⟧",
"┌─ NAME ─┐",
"◤▛ NAME ▜◥",
"☠ NAME ☠",
"╭━━━━╮ ┃ NAME ┃ ╰━━━━╯",
"▂▄▆ NAME ▆▄▂",
"♡┈┈ NAME ┈┈♡",
"◢━━ NAME ━━◢",
"█▃▂ NAME ▂▃█",
"╭━━━ NAME ━━━╮",
"┏━━ NAME ━━┓",
"◤█◥ NAME ◤█◥",
"❖════ NAME ════❖",
"◈━NAME━◈",
"◢▓◣ NAME ◢▓◣",
"╦══ NAME ══╦",
"╭─★ NAME ★─╮",
"▂▂▂ NAME ▂▂▂",
"▓▒░ NAME ░▒▓",
"█▓▒░ NAME ░▒▓█",
"♛ NAME ♛",
"┏━༻ NAME ༺━┓",
"★━━★ NAME ★━━★",
"✦ NAME ✦",
"•☽ NAME ☾•",
"∞ NAME ∞",
"♡ NAME ♡",
"★ NAME ★",
"✿ • NAME • ✿",
"◢██◣ NAME ◥██◤",
"✦✧✦ NAME ✦✧✦",
"◢▇▇◣ NAME",
"⚔━━ NAME ━━⚔",
"♥── NAME ──♥",
"╭─ NAME ─╮",
"┌═ NAME ═┐",
"█▒▒█ NAME █▒▒█",
"✪ NAME ✪",
  "◣━━ NAME ━━◢"
],

/* ---- 🙏 GOD (32) ---- */
god: [
"जय बजरंग बली ꔪ NAME",
"महादेव सेना",
"जय गणपति बप्पा",
"महाकाल का दीवाना",
"ॐ त्र्यम्बक मंत्र",
"MAHAKAL ❤BHAKT NAME",
"जय भवानी",
"जय परशुराम",
"जय काल भैरव",
"ॐ नमः शिवाय",
"सिया राम",
"महादेव का दीवाना",
"हिन्दू शेर",
"शिव शम्भो",
"रघुपति राघव",
"जय भोलेनाथ",
"शिव भक्त",
"राम सेना",
"राम भक्त",
"जय नृसिंह देव",
"जय जगन्नाथ",
"नारायण नारायण",
"हर हर महादेव NAME",
"ॐ शिवाय",
"जय श्री राम NAME",
"जय श्री केदारनाथ",
"ॐ महा मृत्युंजय",
"राधे ❤राधे NAME",
"भोले का चेला",
"जय सनातन धर्म",
"जय हनुमान",
"शिव तांडव"
],

/* ---- 🏳️ FLAGS (20 — real flag hex codes) ---- */
flags: [
"[c][b][FF9933]█████████\n[FFFFFF]█████████\n[1EB53A]█████████\nINDIA",
"[c][b][FF9933]█████ [FFFFFF]█████ [1EB53A]█████ INDIAN [FF9933]█████",
"[c][b][01411C]█[FFFFFF]☾[01411C]█ PAKISTAN",
"[c][b][006A4E]█[F42A41]⬤[006A4E]█ BANGLADESH",
"[c][b][003893]▲[DC143C]▲ NEPAL",
"[c][b][009C3B]█[FFDF00]♦[009B3A]█ BRAZIL",
"[c][b][FF0000]█[FFFFFF]█ INDONESIA",
"[c][b][A51931]█[F4F5F8]█[2D2A4A]█ THAILAND",
"[c][b][DA251D]█[FFFF00]★[DA251D]█ VIETNAM",
"[c][b][E30A17]█[FFFFFF]☾★[E30A17]█ TURKEY",
"[c][b][FFFFFF]█[0039A6]█[D52B1E]█ RUSSIA",
"[c][b][006C35]█[FFFFFF]⚔[006C35]█ SAUDI",
"[c][b][CE1126]█[FFFFFF]█[000000]█ EGYPT",
"[c][b][C1272D]█[006233]★[C1272D]█ MOROCCO",
"[c][b][006233]█[FFFFFF]█[D21034]█ ALGERIA",
"[c][b][E70013]█[FFFFFF]⬤[E70013]█ TUNISIA",
"[c][b][000000]█[FFFFFF]█[007A3D]█ JORDAN",
"[c][b][CE1126]█[FFFFFF]★[007A3D]★[FFFFFF]█ SYRIA",
"[c][b][012169]█[FFFFFF]█[C8102E]█ UK",
"[c][b][B22234]█[FFFFFF]★[B22234]█ USA",
  "[b][c][ff9933]█[b][c][ffffff]█[b][c][1eb53a]█ INDIA",
  "[FF9000]█████\n[FFFFFF]█████INDIAN\n[00FF00]█████"
],

/* ---- 💧 SAD BIO (10) ---- */
sad: [
"︻デ══━一 ╔══════⟬ PAIN CORE ⟭══════╗ ║ NAME ║ ╚══════════════════════╝",
"I don't show pain, I carry it ▄︻デ══━一 NAME",
"╭══════╮ ┃ HURT ┃ ┃ NAME ┃ ╰══════╯ ︻╦╤─",
"The deeper the pain, the quieter I become ▄︻デ══━一 NAME",
"▄︻デ══━一 ⟬ BROKEN // STILL HERE ⟭ ⟦ NAME ⟧",
"╔══════✧══════╗ ║ DAMAGE LEVEL: HIGH ║ ║ NAME ║ ╚═════════════════════╝ ︻╦╤─",
"Pain taught me things people never could ▄︻デ══━一 NAME",
"┏━━━━━━◆━━━━━━┓ ┃ INTERNAL PAIN ┃ ┃ NAME ┃ ┗━━━━━━━━━━━━━━┛ ▄︻デ══━一",
"︻╦╤─ ⟦ I FEEL NOTHING NOW ⟧ ⟬ NAME ⟭",
"Even silence hurts sometimes ▄︻デ══━一 NAME",
  "I don’t show pain, I carry it\n▄︻デ══━一 NAME"
],

/* ---- 🎨 MULTI COLOUR (30 — gradient-tagged at build) ---- */
multi: [
"CHIEF","ROYAL","STORM","1TAPS","MASTR","TIGER","DEATH","ALPHA","HYDRA","LORDS",
"GODS","SHADW","RULER","DEVIL","CHAMP","KILLR","JOKER","SOUL","RUSHR","FIRE",
"GHOST","TITAN","KING","DONS","BLAZE","TOXIC","VENOM","BOSS","LEGED","NINJA"
],

/* ---- ✨ COLOUR NICKNAME (51) ---- */
nickname: [
"ᴹᴿ・NAME・ᴼᴾ",
"꧂ঔৣ✞ NAME ✞ঔৣ꧂",
"★•°• NAME •°•★",
"꧂ঔৢ☬NAME☬ঔৢ꧂",
"ᴹʀ・NAME・★",
"༺ NAME ༻",
"『ᴳᴬᴹᴱᴿ』NAME",
"꧁༺ NAME ༻꧂",
"ঔৣ۝NAME۝ঔৣ",
"『ᏦᎥɳɠ』NAME",
"『ᴋɪɴɢ』NAME『ᴼᴾ』",
"★·.·´¯`·.·★ NAME ★",
"『ᴠɪᴘ』 NAME",
"▄︻デ═━一 NAME",
"•ᴀʟᴘʜᴀ• NAME",
"▄︻NAMEデ═━一",
"★彡 NAME 彡★",
"≪ NAME ≫",
"•°¯`•• NAME ••´¯°•",
"★ NAME ★",
"꧂ঔৣNAMEঔৣ꧂",
"『ᴳᴼᴰ』NAME",
"♛ Ǫᴜᴇᴇɴ ♛ NAME",
"⚡『NAME』⚡",
"『ᴾᴿᴼ』NAME『ᴹᴬˣ』",
"꧁༺ᴰᴱᴹᴼᴺ NAME ᴷɪɴɢ༻꧂",
"꧁࿇ NAME ࿇꧂",
"♥ NAME ♥",
"•°ೋ NAME ೋ°•",
"꧁༒☬NAME☬༒꧂",
"『༒』 NAME 『༒』",
"꧁𒉎𒆜NAME𒆜𒉎꧂",
"♛ NAME ♛",
"꧁༒☬ NAME ☬༒꧂",
"『彡NAME彡』",
"ᴋɪɴɢ・NAME・ᴼᴾ",
"ᴹᴿ・NAME・彡★",
"❥ NAME ❥",
"꧂ঔৣ☬✞NAME✞☬ঔৣ꧂",
"★☆NAME☆★",
"『Ⓥ』 NAME 『Ⓑ』",
"•ᴳɪʀʟ• NAME •ᴼᴾ•",
"▄︻デNAME═━一",
"•ᴵᴬᴹ• NAME •ᴳᴼᴰ•",
"꧁𓊈𒆜NAME𒆜𓊉꧂",
"꧁༒ NAME ༒꧂",
"ᴸᵉᵍᵉⁿᵈ・NAME",
"★彡NAME彡★",
"『ᴬᴸᴾᴴᴬ』 NAME",
  "꧁ঔৣ✞ NAME ✞ঔৣ꧂",
  "꧁ঔৢ☬NAME☬ঔৢ꧂",
  "꧁ঔৣNAMEঔৣ꧂",
  "꧁ঔৣ☬✞NAME✞☬ঔৣ꧂"
],

/* ---- 🔤 BLOCK LETTERS A-Z (50) ---- */
alphabet: [
"█▀█ █▀█ █▀█ █▀▀ █▀▄ █▄█ :-PRO",
"█░█ █▀█ :-NAME",
"█░█ █░█ █ █▄█ ▀▄▀ █▄█ █ █ █ :-WIN",
"█ █▀▀ █▀▀ █ █▄▄ ██▄ :-ICE",
"█░░ █▄▄ :-NAME",
"█▀ █▀ █▄█ █▄█ :-GG",
"█▀▀ █▀█ █▀▄ █▄█ █▄█ █▄▀ :-GOD",
"█▀▀ █▄▄ :-NAME",
"█▀▀ █ █▀█ █▀▀ █▀ █ █▀▄ ██▄ :-FIRE",
"█▀█ █▀▀ █▀▀ █▀█ █▄▄ ██▄ :-ACE",
"██ █▄ :-NAME",
"█░█ █ █▀█ █ :-HI",
"█▀▄ █▀█ ▀█▀ █▄▀ █▄█ ░█░ :-BOT",
"█▀ ▀█▀ █▀█ █▀█ ▄█ ░█░ █▀█ █▀▄ :-STAR",
"▀█▀ ░█░ :-NAME",
"█▀█ █ █▀ █▀▄ █ █▀ :-RIP",
"█▀▀ ▄██ :-NAME",
"█░█░█ █▀█ █▀█ ▀▄▀▄▀ █▀█ █▀▄ :-WAR",
"█░█ ▀▄▀ :-NAME",
"▀▄▀ █░█ :-NAME",
"█░█ ░█░ :-NAME",
"█▀▄ █▀▀ █▀█ █▀▄ █▄▀ ██▄ █▀█ █▄▀ :-DEAD",
"█▄█ █ █▀█ █▀ █ █ █ █ █ █▄█ :-KING",
"░░█ █▄█ :-NAME",
"O_O █ █ O_O ░█░ █▄█ ░█░ :-SHOCK",
"█▀█ █▀▄ :-NAME",
"█▀ █▀█ █░█ █░░ ▄█ █▄█ █▄█ █▄▄ :-SOUL",
"█░█ █▄█ :-NAME",
"█▀█ █░█ █▀█ █ █ ▀▄▀ █▀▀ :-MVP",
"█▀█ █▀█ █▀ █▀ █▀▄ █▄█ ▄█ ▄█ :-BOSS",
"█▀█ ▀▀█ :-NAME",
"█▄█ █░█ :-NAME",
"█▀█ █▄█ :-NAME",
"█░█ █▀█ :-NAME",
"█░░ █ █▀█ █▄█ █▄▄ █ █▄█ █ █ :-LION",
"█▀█ █▀█ :-NAME",
"█░█ █ █░░ █░░ █▀▄ █ █▄▄ █▄▄ :-KILL",
"█▀▄ █▄▀ :-NAME",
"█░█░█ █▀█ █░░ █▀ ▀▄▀▄▀ █▄█ █▄▄ █▄ :-WOLF",
"█▀▀ █▄█ :-NAME",
"█░█ █▀█ █ █▀ ▀▄▀ █▄█ █ █▄ :-VOID",
"█▀█ █▀ █▄█ █▀ :-OP",
"█▀█ █▄▄ :-NAME",
"█▀█ █▀▀ :-NAME",
"▀█▀ █▀█ █▀█ ░█░ █▄█ █▀▀ :-TOP",
"▀▀█ █▄▄ :-NAME",
"█▀▄ █▄█ :-NAME",
"█▀▀ █▀░ :-NAME",
"█▀█ █░█ :-NAME"
],

/* ---- 📱 SOCIAL (7) ---- */
social: [
"╭━┳━┳━━┳━╮\n│──── BUS ┃□│\n╰◉─◉─━──◉╯ YT-NAME",
"╭─╮\n︱◯︱INSTAGRAM┊NAME\n╰─╯",
"╭─╮\n︱ ꚠ ︱TikTok ┆NAME\n╰─╯",
"╭─╮\n│▷│YOUTUBE┆NAME\n╰─╯",
"┌─☆┐\n┌┘▣▣└┐\n└◎──◎┘✿YT✿NAME",
"┏╮\\ /╱✿\n╰♡✿YT-NAME",
"╭─╮\n︱ⓕ︱Facebook┊NAME\n╰─╯"
]
};

/* ----Ⓥ V BADGE (13 colour variants) ---- */
RAW.vbadge = [
  "[c][b][8A2BE2]Ⓥ[FFFFFF] NAME",
  "[c][b][FF0000]Ⓥ[FFFFFF] NAME",
  "[c][b][DC143C]Ⓥ[FFD700] NAME",
  "[c][b][FF8C00]Ⓥ[FFFFFF] NAME",
  "[c][b][FFB300]Ⓥ[FFFFFF] NAME",
  "[c][b][00E5FF]Ⓥ[FFFFFF] NAME",
  "[c][b][00FF88]Ⓥ[FFFFFF] NAME",
  "[c][b][FF2BD6]Ⓥ[FFFFFF] NAME",
  "[c][b][7B5CFF]Ⓥ[FFD700] NAME",
  "[c][b][FFD700]Ⓥ[FF6600] NAME",
  "[c][b][00B0FF]Ⓥ[FFFFFF] NAME",
  "[c][b][FF4F8B]Ⓥ[FFFFFF] NAME",
  "[c][b][B14DFF]Ⓥ[FFFFFF]『Ⓑ』",
  "[c][00FF7F]『Ⓥ』 [FFFF00]NAME [00FF7F]『Ⓑ』"
];


/* ---- 🌈 AR COLOUR (10) ---- */
RAW.arcolour = [
  "[b][c][FF0000]بايو [FFD700]ملون [00FF00]بهيبة [00FFFF]الأساطير",
  "[b][FF1493]𓆩♡𓆪 [FFFFFF]ألواني تحكي قصتي [00FFFF]𓆩♡𓆪",
  "[b][FFD700]👑 ذهبي [FF0000]كالقوة [00FFFF]وساطع كالنصر",
  "[b][00FF00]亗 أخضر [FFFFFF]في القلب [FF0000]ونار في اللعب",
  "[b][9400D3]★ بنفسجي فخم [FF1493]وحضور مختلف ★",
  "[b][00FFFF]⚡ سماوي سريع [FFD700]كالبرق ⚡",
  "[b][FF4500]◢ نار [FFFF00]ومجد [00FF7F]وانتصار ◣",
  "[b][FFFFFF]الهدوء [FF0000]قبل العاصفة [FFD700]👑",
  "[b][00BFFF]لون البحر [FF1493]وقلب المحارب",
  "[b][FFD319]Ⓥ [00FFFF]كل لون [FF0000]يحكي انتصاراً"
];

/* ---- 🥀 AR SAD (10) ---- */
RAW.arsad = [
  "[b][808080]🖤 أبتسم كي لا يرى أحد وجعي",
  "[b][00BFFF]𓆩♡𓆪 بعض الغياب لا يُنسى",
  "[b][9400D3]كنت أظن البقاء وعداً",
  "[b][FF1493]💔 رحلوا وبقيت الذكريات",
  "[b][FFFFFF]صامت، وفي داخلي ألف حكاية",
  "[b][708090]لا تسألني كيف أنا، فالجواب يؤلم",
  "[b][00FFFF]☾ الليل يعرف كل أسراري",
  "[b][FF0000]القلب الذي سامح كثيراً تعب",
  "[b][8A2BE2]𓆩♡𓆪 لم أعد أنتظر أحداً",
  "[b][C0C0C0]أقسى الوداع ما كان بلا كلام"
];

/* ---- 📷 AR SOCIAL (8) ---- */
RAW.arsocial = [
  "[b][c][FF1493]📷 انستقرام [FFFFFF]@اسمك",
  "[b][00FFFF]TikTok ♪ [FFFFFF]@اسمك",
  "[b][FF0000]▶ يوتيوب [FFFFFF]@قناتك",
  "[b][FF1493]╭─╮ انستقرام\n│◉│ [FFFFFF]@اسمك\n╰─╯",
  "[b][00FFFF]♪ تابعني على تيك توك [FFFFFF]@اسمك",
  "[b][FF0000]▶ محتوى فري فاير يومياً [FFFFFF]@قناتك",
  "[b][FFD700]★ صانع محتوى [00FFFF]انستقرام • تيك توك",
  "[b][FF1493]𓆩♡𓆪 حسابي الرسمي [FFFFFF]@اسمك"
];

/* ---- ⚡ AR TRENDING (12) ---- */
RAW.artrend = [
  "[b][c][ffd319]Ⓥ [FF0000]لا تقارني بأحد، فأنا الأسطورة",
  "[b][c][00FFFF]亗 [FFFFFF]حضوري يكفي والباقي تفاصيل [00FFFF]亗",
  "[b][FF0000]⚡ ألعب بصمت وأنتصر بهيبة ⚡",
  "[b][FFD700]👑 لا أبحث عن المجد، المجد يبحث عني",
  "[b][c][00FF00]جاهز للقتال حتى آخر طلقة",
  "[b][FF1493]𓆩♡𓆪 قلبي هادئ ولعبي نار 𓆩♡𓆪",
  "[b][00FFFF]◥ قاتل محترف ◤ [FFFFFF]لا يعرف التراجع",
  "[b][FFA500]★ اسمي وحده يرعب اللوبي ★",
  "[b][c][FF0000]المركز الأول ليس حظاً",
  "[b][7CFC00]亗 العب بذكاء، انتصر بهدوء 亗",
  "[b][FFD319]Ⓥ [FFFFFF]ملك الساحة بلا منافس",
  "[b][00E5FF]⚡ سرعة • دقة • أسطورة ⚡"
];

/* ---- Ⓥ AR V BADGE (10) ---- */
RAW.arvbadge = [
  "[b][ffd319]Ⓥ [FF0000]لا تقارني بأحد، فأنا الأسطورة",
  "[b][FFD700]Ⓥ [FFFFFF]حساب النخبة",
  "[b][FF0000]Ⓥ [FFFFFF]هيبة لا تنتهي",
  "[b][00BFFF]Ⓥ [FFFFFF]محترف منذ البداية",
  "[b][32CD32]Ⓥ [FFFFFF]النصر أسلوبي",
  "[b][FF1493]Ⓥ [FFFFFF]ملكة اللوبي",
  "[b][8A2BE2]Ⓥ [FFFFFF]اسم نادر وحضور فخم",
  "[b][FF8C00]Ⓥ [FFFFFF]لا مكان للخسارة",
  "[b][00FFFF]Ⓥ [FFFFFF]أسطورة فري فاير",
  "[b][DC143C]Ⓥ [FFD700]ملك الهيدشوت"
];

/* ---- 👑 AR LEGEND (10) ---- */
RAW.arvip = [
  "[b][c][FFD700]꧁༒☬ ملك الأساطير ☬༒꧂",
  "[b][FF0000]♛ أنا الهيبة حين تتكلم ♛",
  "[b][00FFFF]亗 وُلدت لأكون مختلفاً 亗",
  "[b][FFD319]👑 تاجي ثقتي وعرشي الميدان",
  "[b][FF1493]𓆩♡𓆪 ملكة بلا منافسة 𓆩♡𓆪",
  "[b][7FFF00]『VIP』 حضوري لا يحتاج تعريفاً",
  "[b][FF4500]⚔ أسطورة اليوم وحكاية الغد ⚔",
  "[b][9400D3]꧁𒆜 أنا الرقم الصعب 𒆜꧂",
  "[b][00E5FF]★ فوق القمة لا يوجد ازدحام ★",
  "[b][FFD700]♚ الملوك تُعرف من أفعالها ♚"
];

/* ---- 🎯 AR WEAPONS (10) ---- */
RAW.arweapons = [
  "[b][FF0000]︻╦̵̵͇╤── [FFD700]قناص لا يخطئ",
  "[b][00FF00]▄︻̷̿┻̿═━一 [FFFFFF]طلقة واحدة تكفي",
  "[b][00FFFF]︻デ═一 [FF0000]ملك الهيدشوت",
  "[b][FFA500]︻┻═━一 [FFFFFF]M1887 في دمي",
  "[b][FF00FF]▄︻デ╦═一 [00FFFF]لا أطلق عبثاً",
  "[b][33CCFF]╾━╤デ╦︻ [FFFFFF]AWM أسلوب حياة",
  "[b][FF7777]一═╦︻ [FFD700]اقترب إن كنت شجاعاً",
  "[b][FF3300]︻╦̵̵͇╤── ★ [FFD400]آخر ما تراه",
  "[b][00FFEE]▄︻̷̿┻̿═━一 ✦ [FFFFFF]صياد اللوبي",
  "[b][FF99CC]︻デ═一 ● [FFFFFF]هدوء ثم إصابة"
];

/* ---------------- BUILD THE CATALOGUE ---------------- */
/* designs that carry their own colour tags — used verbatim */
const KEEP_TAGS = new Set(["flags","vbadge","arcolour","arsad","arsocial","artrend","arvbadge","arvip","arweapons"]);

const GRADIENTS = [
  ['FF0000','FF4500','FF8C00','FFB300','FFD700'],
  ['00008B','0000CD','0000FF','4169E1','1E90FF'],
  ['006400','00A86B','00FF7F','ADFF2F','CCFF00'],
  ['4B0082','6A0DAD','8A2BE2','B14DFF','E040FB'],
  ['FF0000','FF7F00','FFFF00','00FF00','00FFFF','0000FF','8B00FF'],
  ['00838F','00ACC1','00BCD4','00E5FF','84FFFF'],
  ['C2185B','EC407A','FF4081','FF80AB','F8BBD0'],
  ['FF8F00','FFA000','FFB300','FFC107','FFD54F']
];
function gradientCode(word, seed){
  const pal = GRADIENTS[seed % GRADIENTS.length];
  let out = '[c][b]';
  Array.from(word).forEach((ch, i) => { out += '[' + pal[i % pal.length] + ']' + ch; });
  return out;
}

const BIOS = [];
(function buildCatalogue(){
  let uid = 0, gradSeed = 0;
  CATS.forEach(meta => {
    const cat = meta.id;
    if(cat === 'all' || cat === 'saved' || !RAW[cat]) return;
    const seen = new Set();
    const pal = PALETTES[cat] || ['00F0FF'];
    let pi = 0;
    RAW[cat].forEach(text => {
      if(seen.has(text)) return;
      seen.add(text);
      let code;
      if(KEEP_TAGS.has(cat))   code = text;
      else if(cat === 'vbadge') code = text;
      else if(cat === 'multi')  code = gradientCode(text, gradSeed++);
      else                      code = '[c][b][' + pal[pi++ % pal.length] + ']' + text;
      BIOS.push({ id: uid++, cat, code });
    });
  });
})();

/* ---------------- STATE ---------------- */
const LS = { favs:'ffb_favs', copies:'ffb_copies', edits:'ffb_edits', name:'ffb_name', color:'ffb_color', newdrops:'ffb_newdrops' };
const store = {
  get(k, d){ try{ return JSON.parse(localStorage.getItem(k)) ?? d; }catch(e){ return d; } },
  set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
};

const PAGE = 48;
const state = {
  cat:'all',
  q:'',
  name: store.get(LS.name, ''),
  color: store.get(LS.color, 'auto'),
  favs: new Set(store.get(LS.favs, [])),
  edits: store.get(LS.edits, {}),
  copies: store.get(LS.copies, 0),
  selected: 0,
  editId: null,
  limit: PAGE
};

/* ---------------- HELPERS ---------------- */
const $  = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const esc = s => s.replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const codeOf = b => state.edits[b.id] !== undefined ? state.edits[b.id] : b.code;

/* Render an FF bio code → HTML. [RRGGBB] colour · [b] bold · [c] centre · NAME → callsign */
function renderCode(raw){
  const userName = state.name.trim();
  const userColor = state.color !== 'auto' ? state.color : null;
  let color = null, bold = false, center = false;
  let out = '', open = false;

  const push = txt => {
    if(!txt) return;
    let t = esc(txt);
    if(userName) t = t.replace(/NAME/g, esc(userName));
    out += open ? t : `<span>${t}</span>`;
  };
  const closeSpan = () => { if(open){ out += '</span>'; open = false; } };

  const re = /\[([A-Fa-f0-9]{6}|[bBcC])\]/g;
  let last = 0, m;
  while((m = re.exec(raw)) !== null){
    push(raw.slice(last, m.index));
    last = re.lastIndex;
    const tag = m[1];
    if(/^[bB]$/.test(tag)) bold = true;
    else if(/^[cC]$/.test(tag)) center = true;
    else {
      closeSpan();
      const hex = userColor || tag.toLowerCase();
      out += `<span style="color:#${hex}">`;
      open = true;
    }
  }
  push(raw.slice(last));
  closeSpan();
  return `<div class="bio-render${center?' is-center':''}${bold?' is-bold':''}">${out || '<span style="color:#55618c">empty code</span>'}</div>`;
}

/* Apply name + colour override to raw code (what gets copied) */
function copyTextOf(raw){
  const userName = state.name.trim();
  let txt = raw;
  if(userName) txt = txt.replace(/NAME/g, userName);
  if(state.color !== 'auto') txt = txt.replace(/\[([A-Fa-f0-9]{6})\]/g, '[' + state.color.toUpperCase() + ']');
  return txt;
}

function copyToClipboard(text){
  return new Promise(resolve => {
    if(navigator.clipboard && window.isSecureContext){
      navigator.clipboard.writeText(text).then(() => resolve(true)).catch(() => resolve(fallbackCopy(text)));
    } else resolve(fallbackCopy(text));
  });
}
function fallbackCopy(text){
  try{
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly','');
    ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  }catch(e){ return false; }
}

/* ---------------- TOAST ---------------- */
let toastTimer;
function toast(msg, err){
  const el = $('#toast');
  $('#toastTxt').textContent = msg;
  el.classList.toggle('err', !!err);
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 1900);
}

/* ---------------- CHIPS (with live counts) ---------------- */
function catCount(id){
  if(id === 'all') return BIOS.length;
  if(id === 'saved') return state.favs.size;
  return BIOS.filter(b => b.cat === id || (b.also && b.also.includes(id))).length;
}
function buildChips(){
  $('#chips').innerHTML = CATS.map(c =>
    `<button class="chip${c.id===state.cat?' on':''}" data-cat="${c.id}">${c.icon} ${c.label}<i>${catCount(c.id)}</i></button>`
  ).join('');
}
$('#chips').addEventListener('click', e => {
  const chip = e.target.closest('.chip');
  if(!chip) return;
  state.cat = chip.dataset.cat;
  state.limit = PAGE;
  $$('.chip').forEach(c => c.classList.toggle('on', c === chip));
  renderGrid();
});

/* ---------------- SWATCHES ---------------- */
const SWATCHES = [
  ['auto','AUTO'], ['FF0000','RED'], ['FF6600','ORANGE'], ['FFD700','GOLD'],
  ['B6FF00','LIME'], ['00FF88','GREEN'], ['00F0FF','CYAN'], ['00B0FF','BLUE'],
  ['7B5CFF','VIOLET'], ['FF2BD6','PINK'], ['FFFFFF','WHITE']
];
function buildSwatches(){
  $('#swatches').innerHTML = SWATCHES.map(([hex,label]) =>
    `<button class="sw${hex==='auto'?' sw-auto':''}${state.color===hex?' on':''}" data-hex="${hex}" title="${label}" aria-label="${label}"${hex!=='auto'?` style="background:#${hex}"`:''}></button>`
  ).join('');
}
$('#swatches').addEventListener('click', e => {
  const sw = e.target.closest('.sw');
  if(!sw) return;
  state.color = sw.dataset.hex;
  store.set(LS.color, state.color);
  buildSwatches();
  renderGrid();
  updatePreview(true);
  toast(state.color === 'auto' ? 'AUTO COLOUR ✓' : 'COLOUR #' + state.color.toUpperCase() + ' ✓');
});

/* ---------------- GRID + PAGINATION ---------------- */
function visible(){
  const list = BIOS.filter(b => {
    if(state.cat === 'saved' && !state.favs.has(b.id)) return false;
    if(state.cat !== 'all' && state.cat !== 'saved' && b.cat !== state.cat && !(b.also && b.also.includes(state.cat))) return false;
    if(state.q){
      const hay = (codeOf(b) + ' ' + b.cat + (b.also ? ' ' + b.also.join(' ') : '')).toLowerCase();
      if(!hay.includes(state.q)) return false;
    }
    return true;
  });
  /* auto-synced drops surface first everywhere */
  list.sort((a, b) => (b.fresh ? 1 : 0) - (a.fresh ? 1 : 0));
  return list;
}

function renderGrid(){
  const list = visible();
  const shown = list.slice(0, state.limit);
  const grid = $('#grid');
  $('#empty').hidden = list.length > 0;

  grid.innerHTML = shown.map((b, i) => {
    /* a synced drop shows its related category label when browsed there */
    const showCat = (state.cat !== 'all' && state.cat !== 'saved' && b.also && b.also.includes(state.cat)) ? state.cat : b.cat;
    const meta = CATS.find(c => c.id === showCat);
    const fav = state.favs.has(b.id);
    return `
    <article class="card${state.selected===b.id?' sel':''}${showCat==='premium'?' card-gold':''}" data-id="${b.id}" style="--d:${Math.min(i*0.035,0.5)}s">
      <div class="card-top">
        <span class="cat-tag" data-c="${showCat}">${meta?meta.icon+' '+meta.label:showCat}</span>
        <button class="fav${fav?' on':''}" data-act="fav" aria-label="Save">${fav?'♥':'♡'}</button>
      </div>
      <div class="card-body">${renderCode(codeOf(b))}</div>
      <div class="card-actions">
        <button class="btn-copy" data-act="copy">COPY</button>
        <button class="btn-edit" data-act="edit">EDIT</button>
        <button class="btn-ghost" data-act="pick">PREVIEW</button>
      </div>
    </article>`;
  }).join('');

  /* load-more control */
  const rest = list.length - shown.length;
  const more = $('#loadMore');
  more.hidden = rest <= 0;
  if(rest > 0) more.innerHTML = `<span>LOAD MORE</span><em>${rest} CODES LEFT</em>`;

  observeCards();
  updateStats();
}

$('#loadMore').addEventListener('click', () => {
  state.limit += PAGE;
  renderGrid();
  toast('MORE CODES LOADED ▾');
});

/* reveal on scroll */
let io;
function observeCards(){
  if(io) io.disconnect();
  io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold:0.1, rootMargin:'0px 0px -40px 0px' });
  $$('.card').forEach(c => io.observe(c));
}

/* ---------------- CARD ACTIONS ---------------- */
$('#grid').addEventListener('click', async e => {
  const card = e.target.closest('.card');
  if(!card) return;
  const id = +card.dataset.id;
  const bio = BIOS.find(b => b.id === id);
  const btn = e.target.closest('[data-act]');
  if(!btn){ selectBio(id); return; }
  const act = btn.dataset.act;

  if(act === 'fav'){
    if(state.favs.has(id)) state.favs.delete(id); else state.favs.add(id);
    store.set(LS.favs, Array.from(state.favs));
    btn.classList.toggle('on', state.favs.has(id));
    btn.textContent = state.favs.has(id) ? '♥' : '♡';
    btn.classList.remove('on'); void btn.offsetWidth; btn.classList.add('on');
    updateStats(); buildChips();
    if(state.cat === 'saved' && !state.favs.has(id)) renderGrid();
    toast(state.favs.has(id) ? 'SAVED TO FAVOURITES ♥' : 'REMOVED ✕');
    return;
  }
  if(act === 'copy'){
    const ok = await copyToClipboard(copyTextOf(codeOf(bio)));
    if(ok){
      btn.classList.add('ok');
      const old = btn.textContent;
      btn.textContent = 'COPIED ✓';
      setTimeout(() => { btn.classList.remove('ok'); btn.textContent = old; }, 1400);
      state.copies++; store.set(LS.copies, state.copies); updateStats();
      selectBio(id, true);
      toast('CODE COPIED ✓');
    } else toast('COPY BLOCKED — SELECT & COPY', true);
    return;
  }
  if(act === 'edit'){ openModal(id); return; }
  if(act === 'pick'){ selectBio(id); document.querySelector('.studio').scrollIntoView({behavior:'smooth', block:'center'}); }
});

function selectBio(id, silent){
  state.selected = id;
  $$('.card').forEach(c => c.classList.toggle('sel', +c.dataset.id === id));
  updatePreview(true);
}

/* ---------------- PREVIEW ---------------- */
function updatePreview(wipe){
  const bio = BIOS.find(b => b.id === state.selected) || BIOS[0];
  const sig = $('#previewSig');
  sig.innerHTML = renderCode(codeOf(bio));
  if(wipe){ sig.classList.remove('wipe'); void sig.offsetWidth; sig.classList.add('wipe'); }
  $('#pfName').textContent = state.name.trim() || 'YOUR NAME';
}

$('#previewCopy').addEventListener('click', async e => {
  const bio = BIOS.find(b => b.id === state.selected);
  if(!bio) return;
  const ok = await copyToClipboard(copyTextOf(codeOf(bio)));
  if(ok){
    e.target.classList.add('ok'); e.target.textContent = 'COPIED ✓';
    setTimeout(() => { e.target.classList.remove('ok'); e.target.textContent = 'COPY CODE'; }, 1400);
    state.copies++; store.set(LS.copies, state.copies); updateStats();
    toast('CODE COPIED ✓');
  } else toast('COPY BLOCKED — SELECT & COPY', true);
});
$('#previewEdit').addEventListener('click', () => { if(state.selected != null) openModal(state.selected); });

/* ---------------- SEARCH ---------------- */
$('#search').addEventListener('input', e => {
  state.q = e.target.value.trim().toLowerCase();
  state.limit = PAGE;
  renderGrid();
});
document.addEventListener('keydown', e => {
  const typing = ['INPUT','TEXTAREA'].includes(document.activeElement.tagName);
  if(e.key === '/' && !typing){ e.preventDefault(); $('#search').focus(); }
  if(e.key === 'Escape') closeModal();
});

/* ---------------- NAME INPUT ---------------- */
const nameInput = $('#nameInput');
nameInput.value = state.name;
nameInput.addEventListener('input', e => {
  state.name = e.target.value;
  store.set(LS.name, state.name);
  $('#pfName').textContent = state.name.trim() || 'YOUR NAME';
  $$('.card').forEach(card => {
    const bio = BIOS.find(b => b.id === +card.dataset.id);
    if(bio) card.querySelector('.card-body').innerHTML = renderCode(codeOf(bio));
  });
  const sel = BIOS.find(b => b.id === state.selected) || BIOS[0];
  $('#previewSig').innerHTML = renderCode(codeOf(sel));
});

/* ---------------- RANDOM ---------------- */
function rollRandom(){
  const btn = $('#randomBtn');
  btn.classList.remove('shake'); void btn.offsetWidth; btn.classList.add('shake');
  const list = visible();
  if(!list.length){ toast('NOTHING TO PICK', true); return; }
  const pick = list[Math.floor(Math.random() * list.length)];
  /* make sure the pick is rendered (pagination) */
  const idx = list.indexOf(pick);
  if(idx >= state.limit){ state.limit = Math.ceil((idx + 1) / PAGE) * PAGE; renderGrid(); }
  selectBio(pick.id);
  const card = document.querySelector(`.card[data-id="${pick.id}"]`);
  if(card){
    card.scrollIntoView({behavior:'smooth', block:'center'});
    card.classList.remove('flash'); void card.offsetWidth; card.classList.add('flash');
    setTimeout(() => card.classList.remove('flash'), 1400);
  }
  toast('RANDOM BIO LOADED 🎲');
}
$('#randomBtn').addEventListener('click', rollRandom);

/* ---------------- EDIT MODAL ---------------- */
const modal = $('#modal');
function openModal(id){
  state.editId = id;
  const bio = BIOS.find(b => b.id === id);
  $('#modalText').value = codeOf(bio);
  modal.hidden = false;
  setTimeout(() => $('#modalText').focus(), 60);
}
function closeModal(){ modal.hidden = true; state.editId = null; }
$('#modalClose').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if(e.target === modal) closeModal(); });
$('#modalReset').addEventListener('click', () => {
  if(state.editId == null) return;
  const bio = BIOS.find(b => b.id === state.editId);
  $('#modalText').value = bio.code;
});
$('#modalRevert').addEventListener('click', () => {
  state.edits = {};
  store.set(LS.edits, state.edits);
  renderGrid(); updatePreview(true);
  toast('ALL EDITS REVERTED ↺');
});
$('#modalSave').addEventListener('click', async e => {
  if(state.editId == null) return;
  const id = state.editId;
  const val = $('#modalText').value;
  const bio = BIOS.find(b => b.id === id);
  if(val.trim() === bio.code) delete state.edits[id];
  else state.edits[id] = val;
  store.set(LS.edits, state.edits);
  renderGrid(); updatePreview(true);
  const ok = await copyToClipboard(copyTextOf(val));
  e.target.classList.add('ok'); e.target.textContent = 'SAVED ✓';
  setTimeout(() => { e.target.classList.remove('ok'); e.target.textContent = 'SAVE & COPY'; }, 1400);
  state.copies++; store.set(LS.copies, state.copies); updateStats();
  closeModal();
  toast(ok ? 'SAVED & COPIED ✓' : 'SAVED ✓ (COPY MANUALLY)', !ok);
});

/* ---------------- STATS + HERO ---------------- */
function updateStats(){
  $('#statTotal').textContent = BIOS.length;
  $('#statCopied').textContent = state.copies;
  $('#statSaved').textContent = state.favs.size;
  $('#heroCodes').textContent = BIOS.length;
  $('#heroCats').textContent = CATS.length - 2;
  const hd = $('#heroDesigns');
  if(hd) hd.textContent = BIOS.length;
}

/* ---------------- SCROLL PROGRESS ---------------- */
function scrollProgress(){
  const bar = $('#scrollProgress');
  const onScroll = () => {
    const h = document.documentElement;
    const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
    bar.style.transform = `scaleX(${p.toFixed(4)})`;
  };
  document.addEventListener('scroll', onScroll, { passive:true });
  onScroll();
}

/* ---------------- REVEAL SECTIONS ---------------- */
function revealSections(){
  const obs = new IntersectionObserver(entries => {
    entries.forEach(en => { if(en.isIntersecting){ en.target.classList.add('in'); obs.unobserve(en.target); } });
  }, { threshold:0.12 });
  $$('.reveal').forEach(el => obs.observe(el));
}

/* ---------------- HERO CTA ---------------- */
function heroActions(){
  $('#heroExplore').addEventListener('click', () => {
    document.querySelector('.controls').scrollIntoView({ behavior:'smooth', block:'start' });
  });
  $('#heroRandom').addEventListener('click', rollRandom);
}

/* ---------------- SPLASH — 4 SECOND TIMELINE ---------------- */
function boot(){
  const bootEl = $('#boot');
  const fill = $('#bootFill');
  const DURATION = 4000;          /* exactly 4 seconds */
  let finished = false;
  let started = false;
  let timer = null;

  const finish = () => {
    if(finished) return;
    finished = true;
    bootEl.classList.add('done');
    revealSections();
  };

  /* the 4 seconds count from the first frame the splash is actually
     on screen, so slow devices still get the full splash */
  const startCountdown = () => {
    if(started || finished) return;
    started = true;
    requestAnimationFrame(() => {
      fill.style.transition = `width ${DURATION}ms linear`;
      fill.style.width = '100%';
    });
    timer = setTimeout(finish, DURATION);
  };
  requestAnimationFrame(() => requestAnimationFrame(startCountdown));
  /* safety net: never trap the user behind the splash */
  setTimeout(() => { if(!started) startCountdown(); }, 5000);

  /* skip: click, tap, or Escape */
  const skip = () => { clearTimeout(timer); finish(); };
  bootEl.addEventListener('click', skip, { once:true });
  document.addEventListener('keydown', function onKey(e){
    if(finished){ document.removeEventListener('keydown', onKey); return; }
    if(e.key === 'Escape' || e.key === 'Enter' || e.key === ' '){
      e.preventDefault();
      clearTimeout(timer);
      finish();
      document.removeEventListener('keydown', onKey);
    }
  });
}

/* ---------------- AUTO-SYNC — DETECT NEW DROPS ---------------- */
/* The Node server watches every category page of the reference
   catalogue (GET /api/sync) and returns the raw published codes.
   Anything the vault doesn't know yet is added to New Drops AND
   its related category, then persisted for future sessions. */
let syncing = false;

function restoreNewDrops(){
  const stored = store.get(LS.newdrops, []);
  const known = new Set(BIOS.map(b => syncKey(b.code)));
  const keep = [];
  stored.forEach(n => {
    if(!n || !n.code) return;
    const key = syncKey(n.code);
    if(!key || known.has(key)) return;   /* already part of the catalogue */
    known.add(key);
    BIOS.push({ id: BIOS.length, cat:'new', also: n.also || [], code: n.code, fresh:true });
    keep.push(n);
  });
  if(keep.length !== stored.length) store.set(LS.newdrops, keep);  /* prune stale entries */
}

/* dedupe key — ignore colour tags, line breaks, and the NAME placeholder */
function syncKey(s){
  return String(s)
    .replace(/\{TEXT\}/gi, 'NAME')
    .replace(/\[[^\]]*\]/g, '')
    .replace(/\s+/g, '')
    .replace(/name/gi, '')
    .toLowerCase();
}
/* JS template fragments that leak into the source markup */
function isJunk(s){
  return /['"]\s*\+|\+\s*['"]|\bfunction\b|\breturn\b|<\/?[a-z]+>/i.test(s);
}

function applyNewDrops(sources){
  const known = new Set(BIOS.map(b => syncKey(b.code)));
  const found = new Map();
  Object.keys(sources).forEach(cat => {
    (sources[cat] || []).forEach(raw => {
      if(typeof raw !== 'string' || !raw.trim() || isJunk(raw)) return;
      const key = syncKey(raw);
      if(!key || known.has(key)) return;
      if(!found.has(key)) found.set(key, { raw, cats: [] });
      const f = found.get(key);
      if(cat !== 'new' && !f.cats.includes(cat)) f.cats.push(cat);
    });
  });
  if(!found.size) return;

  const added = [];
  found.forEach(({ raw, cats }) => {
    const code = raw
      .replace(/\{TEXT\}/gi, 'NAME')      /* source name placeholder → callsign */
      .replace(/\r\n?/g, '\n')
      .replace(/\[\/[bBcC]\]/g, '');      /* closing tags the engine doesn't use */
    BIOS.push({ id: BIOS.length, cat:'new', also: cats, code, fresh:true });
    known.add(syncKey(code));
    added.push({ code, also: cats });
  });
  store.set(LS.newdrops, store.get(LS.newdrops, []).concat(added));

  buildChips();
  renderGrid();
  toast(added.length + ' NEW DROP' + (added.length > 1 ? 'S' : '') + ' ADDED ✓');
}

function autoSyncNewDrops(){
  if(syncing) return;
  syncing = true;
  fetch('/api/sync', { cache:'no-store' })
    .then(r => r.ok ? r.json() : null)
    .then(data => {
      syncing = false;
      if(!data || !data.ok || !data.sources) return;
      /* hold the reveal until the splash clears so the toast is seen */
      const bootEl = $('#boot');
      if(!bootEl || bootEl.classList.contains('done')) applyNewDrops(data.sources);
      else {
        const obs = new MutationObserver(() => {
          if(bootEl.classList.contains('done')){ obs.disconnect(); applyNewDrops(data.sources); }
        });
        obs.observe(bootEl, { attributes:true, attributeFilter:['class'] });
      }
    })
    .catch(() => { syncing = false; }); /* offline or opened as file:// — stay silent */
}
document.addEventListener('visibilitychange', () => { if(!document.hidden) autoSyncNewDrops(); });

/* ---------------- INIT ---------------- */
restoreNewDrops();
buildChips();
buildSwatches();
renderGrid();
updatePreview(false);
updateStats();
scrollProgress();
heroActions();
boot();
autoSyncNewDrops();
