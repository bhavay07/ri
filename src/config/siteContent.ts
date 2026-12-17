export interface JokeItem {
  id: number;
  title: string;
  emoji: string;
  tag: string;
  body: string;
  bonusPunchline: string;
}

export interface MemoryItem {
  id: string;
  numberLabel: string;
  title: string;
  subtitle: string;
  caption: string;
  /**
   * Drop your own photo into `public/images/` with the same filename,
   * or update the path below to match your file!
   */
  imagePath: string;
  aspectClass: string;
  layoutRole: "featured" | "pair-left" | "pair-right" | "full-banner" | "portrait";
  frameNote: string;
}

export interface ReasonItem {
  id: number;
  text: string;
  hint: string;
  badge: string;
}

export interface GiftCouponItem {
  id: string;
  emoji: string;
  title: string;
  subtitle: string;
  validity: string;
}

export interface BhavayPhotoItem {
  id: string;
  category: "sorry" | "childhood";
  orientation: "portrait" | "landscape";
  title: string;
  caption: string;
  badge: string;
  imagePath: string;
  note: string;
}

export const SITE_CONFIG = {
  recipientName: "Ridhi",
  senderName: "Bhavay",
  siteTitle: "Sorry Ridhi 🧸💗",
  loaderText: "Preparing something special for Ridhi...",
  navBrand: "For Ridhi 💗",
  navSections: [
    { id: "hero", label: "Start" },
    { id: "letter", label: "Letter" },
    { id: "truesoul", label: "True Soul" },
    { id: "jokes", label: "Laughs" },
    { id: "reasons", label: "10 Reasons" },
    { id: "hug", label: "Virtual Hug" },
    { id: "wishes", label: "11:11" },
    { id: "forgiveness", label: "Chance?" },
    { id: "gift", label: "Surprise" },
  ],
  surpriseNotes: [
    "Psst Ridhi... Bhavay ka dil abhi bhi tumhare naam pe hi dhadakta hai 💗",
    "11:11 Wish Alert ✨ — Bhavay ne har baar sirf Ridhi ki khushi maangi hai 🥹💗",
    "Khada hoon aaj bhi wahin... bas tumhari ek smile aur tumhare haath ki talaash mein 🥹🎵",
    "Scientific fact: Ridhi is 100% right even when she's 1% sleepy & 99% dramatic 😌",
    "Little sis Anvi bhi Team Bhavay pe hai — ab toh maaf karna padega didi! 👧👑",
    "Peace Treaty Offer: Tumhari ek smile = lifetime supply of extra-cheese pizza & forehead kisses 🍕💋",
    "Breaking news: Teddy bear ne bhi bol diya — 'Bhai, Ridhi jaisi koi nahi hai' 🧸✨",
    "Plot twist: Chahe jitni bhi fights ho jaayein, you're still my favourite notification 📱💖",
  ],
};

export const HERO_CONTENT = {
  heading: "Hey Ridhi... 🥺💗",
  subtitle: "Meri jaan, ek choti si baat kehni thi tumse...",
  body: "I know you're upset with me — aur sach bolun toh tumhara gussa bhi cute lagta hai, bas meri jaan nikal jaati hai jab tum chup ho jaati ho. Iss pyaare idiot ko apna dil kholne ka ek chota sa chance milega?",
  acceptButton: "Okay, bolo 💗",
  angryButton: "Abhi bhi gussa hoon 😤",
  angryReaction:
    "Areyyy! Gussa hona allowed hai, lekin iss bechare aashiq ko 2 minute toh milne chahiye na? 🥹",
  angryReactions: [
    "Areyyy! Gussa hona allowed hai, lekin iss bechare aashiq ko 2 minute toh milne chahiye na? 🥹",
    "Accha baba, 100% meri galti! Cheesy pizza + cold coffee + extra emotional apology bhej doon? 🍕☕💗",
    "Dekho teddy bhi rone wala hai ab... dil pathar ka mat banao meri cute si madam ji 😭🧸",
    "Official legal notice: Bhavay ka dimaag Ridhi ki smile ke bina 404 Not Found ho chuka hai 💔👉👈",
    "Okay last offer: Tap 'Okay, bolo 💗' aur badle mein lifetime forehead kisses FREE! 💋✨",
  ],
};

export const LETTER_CONTENT = {
  envelopeFront: "To my favourite human & forever crush, Ridhi ❤️",
  envelopeHint: "Tap the seal to open my heart (Choo Lo is waiting inside) 💌",
  heading: "Dear Ridhi, meri jaan...",
  paragraphs: [
    "Sabse pehle — I'm genuinely, deeply sorry. Bina kisi 'but' ya excuse ke.",
    "Mujhse galtiyan hui hain, aur un galtiyon ki wajah se tumhe hurt hua. Sach kahoon toh jab tum naraaz hoti ho na aur humare beech woh ajeeb si khamoshi aa jaati hai, tab ehsaas hota hai ki duniya ki har cheez adhoori lagti hai tumhare bina.",
    "Main yeh bilkul nahi chahta ki tum apni feelings ko andar daba ke rakho ya sirf meri wajah se 'sab theek hai' bol do. Agar meri kisi baat ne tumhari aankhon mein ek boond bhi udaasi laayi hai, toh woh mere liye sabse bada regret hai.",
    "I know sirf 'sorry' bolne se chot theek nahi hoti. Mujhe apne actions se prove karna hai ki main tumhe sunta hoon, samajhta hoon, aur tumhari respect mere ego se hamesha 1000x upar hai.",
    "Khada hoon aaj bhi wahin — apne haath mein sirf sachcha pyaar aur maafi leke. Tum meri sirf aadat nahi ho, Ridhi, tum meri sabse favourite feeling ho... woh sukoon jiske bina mera dil bekarar rehta hai.",
    "Main perfect nahi hoon (clearly 😭), par tumhare liye better banna meri sabse sachchi wish hai. I want to protect your heart, never hurt it.",
    "I'm sorry, Ridhi. Dil se, rooh se, aur poore pyaar se. ❤️",
  ],
  signature: "Always yours (khada hoon aaj bhi wahin), Bhavay ❤️",
};

export const JOKES_CONTENT = {
  heading: "Ab thoda mood theek karte hain, madam ji! 😂💘",
  subtitle: "Serious feelings ho gayi, ab thoda pyaar bhara cringe + bakchodi bhi zaroori hai!",
  buttonLabel: "Ek aur joke sunao 😂",
  jokes: [
    {
      id: 1,
      title: "Breaking News",
      emoji: "📰",
      tag: "Live Update",
      body: "Breaking news: Ek ladka officially accept karta hai ki Ridhi hamesha right hoti hai — chahe woh 2+2=5 hi kyun na bole. Yeh gyaan uske dimaag mein 3 business days ke baad process hua.",
      bonusPunchline: "Update: Dimaag abhi bhi buffering kar raha hai, par dil 100% 'Yes Madam Ji' bol raha hai! 🧠💗",
    },
    {
      id: 2,
      title: "Terror of 'Hmm'",
      emoji: "📱",
      tag: "Horror Story",
      body: "Duniya mein sabse scary horror movie kaunsi hai?\n\nBhoot? Nahi.\nExam result? Nahi.\nRidhi ka sirf 'Hmm.' ya 'K.' likh ke reply karna! 💀😭",
      bonusPunchline: "Meri heartbeat 200 BPM pe pahunch jaati hai — ek cute emoji bhej ke jaan bacha lo please! 💓🥺",
    },
    {
      id: 3,
      title: "Wi-Fi Romance",
      emoji: "💻",
      tag: "Network Alert",
      body: "Ridhi, tum meri life ka high-speed Wi-Fi ho kya? Kyunki tumhare bina mera mood, dimaag, aur dil sab 'No Internet Connection' pe atak jaata hai.",
      bonusPunchline: "Signal check: 0 bars when you're mad, 5G full romantic speed when you smile! 📶✨",
    },
    {
      id: 4,
      title: "Khana Sharing Scam",
      emoji: "🍟",
      tag: "True Story",
      body: "Ridhi: 'Mujhe bilkul bhookh nahi hai, tum apne liye hi order karo.'\n\n5 minutes later: Mere plate ke 70% fries aur 3 pizza slices mysterious tareeke se gayab! 😂",
      bonusPunchline: "Plot twist: Mujhe tumhe apna khana churate dekhna bhi romantic lagta hai. Main toh extra-large order kar doon! 🍕💖",
    },
    {
      id: 5,
      title: "Courtroom Drama",
      emoji: "⚖️",
      tag: "Guilty As Charged",
      body: "Your Honour, main apne saare crimes accept karta hoon — oversmart banna, late samajhna, aur Ridhi ko tease karna. Bas saza mein lifetime unke saath rehne ki umar qaid de do!",
      bonusPunchline: "Bail condition: 1 sweet smile + extra-cheese pizza + 100% attention to madam ji! 🍕⚖️",
    },
    {
      id: 6,
      title: "Doctor's Impossible Advice",
      emoji: "🩺",
      tag: "Prescription",
      body: "Doctor: Aapki tabiyat theek karne ke liye Ridhi ko irritate karna band karna hoga.\n\nMe: Doctor, koi aur dawai likh do — unko pyaar se chhedna toh mera oxygen hai! 😭💗",
      bonusPunchline: "Side effects: Trying not to tease you makes me miss you 10x more! 🩺😂",
    },
    {
      id: 7,
      title: "Software Update v2.0",
      emoji: "🖥️",
      tag: "Patch Notes",
      body: "Main ek thoda buggy software hoon aur tum meri sabse pyaari update. Bas problem yeh hai ki kabhi-kabhi mere mooh se bina soche error codes nikal jaate hain. 😭",
      bonusPunchline: "Bhavay v2.0 changelog: 99% less stupidity, 10x more listening, infinite forehead kisses! 🛠️❤️",
    },
    {
      id: 8,
      title: "Google Maps Failed",
      emoji: "🗺️",
      tag: "Lost In Love",
      body: "Maine Google Maps pe duniya ki sabse khoobsurat jagah search ki... aur usne mujhe seedha tumhari aankhon ka route dikha diya! ✨😌",
      bonusPunchline: "Cheesy level: 1000/10, par sach bhi 1000/10 hai! Ab toh blush kar do thoda? 🌸💗",
    },
    {
      id: 9,
      title: "Relationship Engineering",
      emoji: "❤️",
      tag: "System Architecture",
      body: "Relationship ka asli engineering challenge: Ek taraf meri overthinking, doosri taraf Ridhi ka cute sa gussa. Aur beech mein main, haath mein chocolate leke peace treaty sign karwane khada hoon! 🍫😭",
      bonusPunchline: "Helpdesk ticket raised: Priority = P0 Critical, Solution = Ridhi's Smile! 🎫🥹",
    },
  ] as JokeItem[],
};

export const MEMORIES_CONTENT = {
  heading: "Some moments I'll always treasure...",
  subtitle:
    "Every photo holds a little story of us. Click any frame to view it up close — and swap the images in public/images/ anytime!",
  items: [
    {
      id: "memory-01",
      numberLabel: "Memory 01",
      title: "My Favourite People 💗",
      subtitle: "Frame 01 · Replace public/images/memory-1.jpg",
      caption:
        "No matter what mood swings or silly fights happen, my favourite place in the whole world is right next to you.",
      imagePath: "/images/memory-1.jpg",
      aspectClass: "aspect-[16/10]",
      layoutRole: "featured",
      frameNote: "Our happy place ✨",
    },
    {
      id: "memory-02-a",
      numberLabel: "Memory 02",
      title: "Little Moments, Big Memories 🌷",
      subtitle: "Frame 02A · Replace public/images/memory-2.jpg",
      caption: "Tiny laughs, random walks, and the moments that stay rent-free in my head.",
      imagePath: "/images/memory-2.jpg",
      aspectClass: "aspect-[4/3]",
      layoutRole: "pair-left",
      frameNote: "Pure magic 🌷",
    },
    {
      id: "memory-02-b",
      numberLabel: "Memory 02",
      title: "Always My Comfort Zone 🤍",
      subtitle: "Frame 02B · Replace public/images/memory-3.jpg",
      caption: "Even ordinary days turn into core memories when you're around.",
      imagePath: "/images/memory-3.jpg",
      aspectClass: "aspect-[4/3]",
      layoutRole: "pair-right",
      frameNote: "Favourite day 💫",
    },
    {
      id: "memory-03",
      numberLabel: "Memory 03",
      title: "Us Being Us 🥹",
      subtitle: "Frame 03 · Replace public/images/us-together.jpg",
      caption:
        "Zero filters, 100% chaos, and the kind of comfort I never want to lose. Always choosing us.",
      imagePath: "/images/us-together.jpg",
      aspectClass: "aspect-[21/9]",
      layoutRole: "full-banner",
      frameNote: "Forever my team 🧸💗",
    },
    {
      id: "memory-04",
      numberLabel: "Memory 04",
      title: "My Favourite Smile ❤️",
      subtitle: "Frame 04 · Replace public/images/memory-4.jpg",
      caption:
        "This smile right here? Worth every apology, every effort, and every single beat of my heart.",
      imagePath: "/images/memory-4.jpg",
      aspectClass: "aspect-[3/4]",
      layoutRole: "portrait",
      frameNote: "Protect this smile forever ❤️",
    },
  ] as MemoryItem[],
};

export const REASONS_CONTENT = {
  heading: "10 Reasons Why You're My Favourite Human 💘",
  subtitle: "Tap each card to flip — warning: 100% cheesy romance + thodi si masti 🌸",
  reasons: [
    {
      id: 1,
      text: "Your smile literally turns my worst days into sunshine in 0.2 seconds.",
      hint: "Reason #01",
      badge: "Sunshine",
    },
    {
      id: 2,
      text: "Tumhari cute si expressions — especially jab tum 'main bilkul gussa nahi hoon' bol ke muh phulati ho. 😂",
      hint: "Reason #02",
      badge: "Adorable",
    },
    {
      id: 3,
      text: "The way my heart still skips a beat when your name pops up on my screen.",
      hint: "Reason #03",
      badge: "Butterflies",
    },
    {
      id: 4,
      text: "How you say 'mujhe bhookh nahi hai' and then smoothly finish half my fries. 🍟❤️",
      hint: "Reason #04",
      badge: "Food Thief",
    },
    {
      id: 5,
      text: "Tumhara gussa bhi dangerous kam aur pyaara zyada lagta hai (please mat maarna 😂).",
      hint: "Reason #05",
      badge: "Guilty Laugh",
    },
    {
      id: 6,
      text: "Even silence with you feels warmer and safer than loud rooms with anyone else.",
      hint: "Reason #06",
      badge: "Home",
    },
    {
      id: 7,
      text: "Tumhare saath ki late-night bakchodi, random gossips, aur non-stop hasi.",
      hint: "Reason #07",
      badge: "Late Talks",
    },
    {
      id: 8,
      text: "Your soft heart — jo sabko care deta hai, even iss clumsy Bhavay ko bhi. 🥺",
      hint: "Reason #08",
      badge: "Pure Gold",
    },
    {
      id: 9,
      text: "Aankhon mein woh chamak jab tum apni favourite cheez ke baare mein excitedly bolti ho.",
      hint: "Reason #09",
      badge: "Magic",
    },
    {
      id: 10,
      text: "Simply because you're Ridhi — meri favourite kahani, meri favourite aadat, mera sab kuch. ❤️",
      hint: "Reason #10",
      badge: "Forever",
    },
  ] as ReasonItem[],
};

export const HUG_CONTENT = {
  heading: "Ek tight jhappi toh banti hai! 🧸💘",
  subtitle: "Tap the teddy bear below for an instant warm squish (unlimited refills!) 💗",
  message:
    "Congratulations! Aapko officially ek unlimited virtual hug bheja gaya hai. Delivery charges: ZERO. Return policy: NOT APPLICABLE. 😂❤️",
  messages: [
    "Congratulations! Aapko officially ek tight virtual jhappi bheji gayi hai. Delivery fee: ZERO. Return policy: NOT APPLICABLE! 😂❤️",
    "Hug #2 unlocked! Bonus forehead kiss + 'sab theek ho jaayega' whisper included free of cost 💋🧸",
    "Hug #3! Ab toh thoda sa pighalna padega madam ji — teddy bhi haath faila ke baitha hai 🥺💗",
    "Hug #4! Official warning: Excessive hugging may cause sudden forgiving & cute blushing 😳✨",
    "Hug #5+! Bas ab real life mein bhi aise hi gale lagna baaki hai — jaldi maan jao na meri jaan ❤️🫂",
  ],
  buttonLabel: "Ek aur tight hug 🤗💗",
};

export const FORGIVENESS_CONTENT = {
  heading: "Can this pyaara idiot get another chance? 🥺",
  subtitle: "Main perfect nahi hoon, par tumhe khush rakhne mein apni poori jaan laga dunga.",
  forgiveButton: "Okay, I forgive you 💗",
  notYetButton: "Not yet, try harder 🙄",
  notYetButtonLabels: [
    "Not yet, try harder 🙄",
    "Thoda aur manao 😤",
    "Anvi ko bolun kya? 👧",
    "Pizza leke aao pehle 🍕",
    "Still thinking... 🙄💗",
  ],
  skipLabel: "Skip for now & keep exploring →",
  forgivenHeading: "WAITTT! SACCHI?! IS THIS REAL?! 🥹🥳",
  forgivenLines: [
    "You just made this idiot's entire year, month, and day!",
    "Official promise: Less stupidity, 1000x more pyaar, attention & hugs. ❤️",
    "Sending the biggest real-life jhappi + forehead kiss soon! 💋🧸",
  ],
  notYetMessages: [
    "Ouch! Teddy bear emotional damage mein chala gaya. 😭🧸",
    "Understood madam! Apologizing.exe is running at 200% CPU speed... 🥺",
    "Mission Ridhi's Smile: 38% completed. Deploying extra cute puppy eyes now! 👀💗",
    "Ek hot extra-cheese pizza + chocolate + 100 forehead kisses ka offer? 🍕🍫💋",
    "Agar mere liye nahi, toh kam se kam choti behen Anvi ke liye hi maaf kar do na 🥺👧💗",
    "Okay, main khud hi apna kaan pakad ke yahan baith gaya hoon... ab toh hass do? 🙇‍♂️😂❤️",
  ],
};

export const WISH_AND_ANVI_CONTENT = {
  badge: "11:11 Wishes & Little Sis Appeal ✨👧",
  heading: "11:11 Wishes & Someone Special Rooting For Me 🌠",
  subtitle:
    "Har 11:11 pe ek hi dua maangta hoon... aur iss baar toh meri side pe tumhari pyaari choti behen Anvi bhi khadi hai! 🥺💗",
  clockLabel: "MAKE A WISH · ALWAYS FOR US",
  wishButtonLabel: "Send an 11:11 Wish ✨",
  wishes: [
    {
      id: 1,
      tag: "Wish #01 · Forever",
      text: "11:11 — Ridhi ki aankhon mein kabhi meri wajah se udaasi na aaye, sirf khushi aur sukoon rahe. ✨💗",
    },
    {
      id: 2,
      tag: "Wish #02 · Always Us",
      text: "11:11 — Chahe jitne bhi silly fights ya misunderstandings ho jaayein, hum dono hamesha ek doosre ko hi choose karein. 🥹🤞",
    },
    {
      id: 3,
      tag: "Wish #03 · Secret",
      text: "11:11 — Jab bhi tum raat ko 11:11 dekho, tumhe yaad aaye ki ek pagal ladka har pal sirf tumhari khushi maangta hai. 💘🌙",
    },
    {
      id: 4,
      tag: "Wish #04 · Dreams",
      text: "11:11 — Tumhare aur Anvi ke chehre pe hamesha woh innocent, bright smile bani rahe — main hamesha dono ka khayal rakhna chahta hoon. 🌟❤️",
    },
    {
      id: 5,
      tag: "Wish #05 · Tonight",
      text: "11:11 — Bas ek choti si wish aaj ke liye: meri jaan jaldi se pighal jaaye, maaf kar de, aur saath mein extra-cheese pizza khaye! 🥺🍕",
    },
  ],
  anviCard: {
    badge: "VIP Endorsement · Anvi's Verdict 👧👑",
    title: "If Not For Me, Forgive Me At Least For Little Anvi 🥺💖",
    paragraphs: [
      "Ridhi, tum jaanti ho main tumse kitna pyaar karta hoon — aur utni hi dil se main tumhari choti behen Anvi ki bhi care karta hoon. Mere liye woh sirf tumhari behen nahi hai, meri apni choti si behen jaisi hai jiski smile aur happiness mere liye bahut matter karti hai.",
      "Aur sach bataun? Iss baar toh Anvi ne bhi bol diya hai ki 'Bhavay ko maaf kar do!' 😭✨",
      "Toh agar iss idiot ki baaton se abhi bhi thoda gussa ho aur mere liye nahi pighal rahi ho... toh kam se kam apni pyaari choti behen Anvi ke liye hi mujhe maaf kar do na! Choti behen ki wish koi didi mana thodi karti hai? 🥺💗",
    ],
    buttonLabel: "Okay, Anvi ki baat maan li 🥹👧💗",
    acceptedMessage:
      "YAYYY! Anvi & Bhavay officially high-fiving right now! Thank you meri pyaari didi ji — ab neeche jaake final 'I forgive you' bhi daba do! 🥳👧🫶",
  },
};

export const GIFT_CONTENT = {
  heading: "Ridhi, one last romantic + VIP surprise... 🎁💘",
  subtitle: "No tricks — just official VIP Peace-Treaty Coupons + a piece of my heart 🎀",
  buttonLabel: "Open your surprise 🎀",
  messageHeading: "Dear Ridhi, meri jaan,",
  paragraphs: [
    "I know main past ko rewind nahi kar sakta, par main har aane wale din ko tumhare liye special zaroor bana sakta hoon.",
    "Main sirf tab sorry bolne wala insaan nahi banna chahta jab galti ho — main woh insaan banna chahta hoon jo tumhari har choti khushi, har mood swing, aur har unspoken feeling ko samjhe.",
    "Aur kyunki sirf baatein kaafi nahi hoti, neeche kuch official VIP Coupons hain — jab chaho tab redeem kar lena, no expiry date! ❤️",
  ],
  coupons: [
    {
      id: "pizza-date",
      emoji: "🍕",
      title: "Unlimited Pizza & Dessert Date",
      subtitle: "Extra cheese, zero budget limit, whatever toppings you crave — 100% my treat!",
      validity: "Valid Forever · No Expiry",
    },
    {
      id: "always-right",
      emoji: "👑",
      title: "Instant 'You Were Right' Pass",
      subtitle: "Use mid-argument for an immediate surrender, kaan pakad sorry & warm hug.",
      validity: "Unlimited Uses · VIP Only",
    },
    {
      id: "playlist-drive",
      emoji: "🎶",
      title: "Long Walk / Drive + Your Playlist",
      subtitle: "Tumhare favourite gaane, tumhari baatein, aur main sirf sunne aur blush karne ke liye.",
      validity: "Redeem Anytime 💗",
    },
    {
      id: "cuddle-storm",
      emoji: "🧸",
      title: "100 Forehead Kisses & Bear Hugs",
      subtitle: "Warning: Bhavay may refuse to let go once redeemed. Zero return policy!",
      validity: "100% Dil Se Guaranteed ❤️",
    },
  ] as GiftCouponItem[],
};

export const TRUE_SOUL_CONTENT = {
  badge: "True Soul · Cute · Sometimes Makes Mistakes 🥺💗",
  heading: "Proof: Cute Inside, True Soul, Occasional Idiot 🥺❤️",
  subtitle:
    "Main koi fake perfect insaan nahi hoon — I'm a true soul, thoda cute hoon, aur haan kabhi-kabhi stupid mistakes kar deta hoon. Par mera dil aur mera pyaar tumhare liye hamesha 100% pure aur sachcha hai.",
  collageNote:
    "Pinboard of Little Bhavay & Sorry Faces — tap any Polaroid to zoom in ✨",
  promiseTitle: "True Soul, Imperfect Human, Forever Yours 🕊️",
  promiseText:
    "Haan, kabhi-kabhi galtiyan ho jaati hain mujhse, aur main perfect hone ka dikhawa nahi karta. Par iss chote se masoom Bhavay se leke aaj tak, mera dil ekdam saaf aur true raha hai. Jab tum door ya naraaz hoti ho toh sach mein dil toot sa jaata hai — kyunki tum mere liye sirf ek insaan nahi, mera poora sukoon ho. I truly, deeply love you, Ridhi. ❤️",
  photos: [
    {
      id: "sorry-1",
      category: "sorry",
      orientation: "portrait",
      title: "Dil Se Sorry 🥺",
      badge: "Sorry #1",
      imagePath: "/images/bhavay/sorry-1.jpeg",
      caption: "Seedha dil se maafi maang raha hoon, Ridhi. Galti meri thi, aur mujhe sach mein regret hai.",
      note: "100% genuine sorry 💗",
    },
    {
      id: "sorry-2",
      category: "sorry",
      orientation: "portrait",
      title: "Puppy Eyes Activated 🥹",
      badge: "Sorry #2",
      imagePath: "/images/bhavay/sorry-2.jpeg",
      caption: "Full puppy-eyes mode on... ab toh thoda sa pighal jao madam ji?",
      note: "Maaf kar do na 🥺",
    },
    {
      id: "sorry-3",
      category: "sorry",
      orientation: "portrait",
      title: "Kaan Pakad Ke Sorry 🙏",
      badge: "Sorry #3",
      imagePath: "/images/bhavay/sorry-3.jpeg",
      caption: "Kaan pakad ke sorry bol raha hoon — tumhari khushi se badhkar kuch nahi hai mere liye.",
      note: "Zero ego, only love ❤️",
    },
    {
      id: "sorry-4",
      category: "sorry",
      orientation: "portrait",
      title: "Missing Your Smile 😔",
      badge: "Sorry #4",
      imagePath: "/images/bhavay/sorry-4.jpeg",
      caption: "Jab tum naraaz hoti ho na, sach mein kuch bhi achha nahi lagta.",
      note: "Tumhari smile chahiye 🌸",
    },
    {
      id: "sorry-5",
      category: "sorry",
      orientation: "portrait",
      title: "Sirf Tumhare Liye ❤️",
      badge: "Sorry #5",
      imagePath: "/images/bhavay/sorry-5.jpeg",
      caption: "Yeh chehra tab tak sorry bolta rahega jab tak tumhare face pe cute si smile wapas na aa jaaye.",
      note: "Always trying for you ✨",
    },
    {
      id: "at-your-feet",
      category: "sorry",
      orientation: "portrait",
      title: "Ego Zero, Pyaar Infinite 🙇‍♂️",
      badge: "At Your Feet",
      imagePath: "/images/bhavay/at-your-feet.jpeg",
      caption: "Pyaar mein ego ki koi jagah nahi hoti — tumhare liye main hamesha jhukne ko taiyaar hoon.",
      note: "True soul promise 🕊️",
    },
    {
      id: "always-yours",
      category: "sorry",
      orientation: "portrait",
      title: "Always Yours 🤍✨",
      badge: "Forever",
      imagePath: "/images/bhavay/always-yours.jpeg",
      caption: "Har mood mein, har fight ke baad, har din — main sirf aur sirf tumhara hoon, Ridhi.",
      note: "Always yours ❤️",
    },
    {
      id: "sorry-ridhi",
      category: "sorry",
      orientation: "portrait",
      title: "Sorry Ridhi, Dil Se 🥺💗",
      badge: "Finale · For Ridhi",
      imagePath: "/images/bhavay/sorry-ridhi.jpeg",
      caption: "Sabse aakhri aur sabse sachchi baat — I'm truly sorry, Ridhi. Chahe kitni bhi galtiyan kar doon, mera pyaar aur mera dil hamesha sirf tumhara hi rahega.",
      note: "Only yours forever, Bhavay ❤️",
    },
    {
      id: "cuteme-1",
      category: "childhood",
      orientation: "portrait",
      title: "Baby Bhavay #1 👶",
      badge: "Mini Me",
      imagePath: "/images/bhavay/cuteme-1.jpeg",
      caption: "Agar bade Bhavay pe gussa aa raha hai... toh iss chote se cute bache ko dekh ke maaf kar do na 🥺",
      note: "Too cute to stay mad! 🧸",
    },
    {
      id: "cuteme-2",
      category: "childhood",
      orientation: "portrait",
      title: "Masoom Chehra 🍼",
      badge: "Pure Soul",
      imagePath: "/images/bhavay/cuteme-2.jpeg",
      caption: "Iss masoom se chehre pe toh thodi si daya aani chahiye na, Ridhi? 😂💗",
      note: "Little innocent heart 💕",
    },
    {
      id: "cuteme-3",
      category: "childhood",
      orientation: "portrait",
      title: "Chota Packet, Bada Pyaar ✨",
      badge: "Throwback",
      imagePath: "/images/bhavay/cuteme-3.jpeg",
      caption: "Tab se hi thoda dramatic tha, bas aaj tumhare pyaar mein thoda zyada pagal hoon.",
      note: "Same pure dil ❤️",
    },
    {
      id: "cuteme-4",
      category: "childhood",
      orientation: "portrait",
      title: "Pure Dil Tab Bhi, Aaj Bhi 🤍",
      badge: "Childhood",
      imagePath: "/images/bhavay/cuteme-4.jpeg",
      caption: "Promise karta hoon iss bache ki tarah mera dil tumhare liye hamesha sachcha aur saaf rahega.",
      note: "True soul forever 🕊️",
    },
    {
      id: "cuteme-5",
      category: "childhood",
      orientation: "portrait",
      title: "Ab Toh Smile Kar Do? 🥹",
      badge: "Cuteness Alert",
      imagePath: "/images/bhavay/cuteme-5.jpeg",
      caption: "Bolo, iss cuteness ke baad bhi koi 2 minute se zyada gussa reh sakta hai kya?",
      note: "Send smiles only 🌸",
    },
    {
      id: "cuteme-6",
      category: "childhood",
      orientation: "portrait",
      title: "Tiny Troublemaker 😄",
      badge: "Mini Bhavay",
      imagePath: "/images/bhavay/cuteme-6.jpeg",
      caption: "Thoda sa shaitan bachpan se tha, par dil kabhi kisi ka bura nahi chaha — especially not yours.",
      note: "Never want to hurt u 💗",
    },
    {
      id: "cuteme-7",
      category: "childhood",
      orientation: "portrait",
      title: "From This Boy To Yours 💗",
      badge: "Forever",
      imagePath: "/images/bhavay/cuteme-7.jpeg",
      caption: "From this little kid to the guy who truly loves you — thank you for being my whole world, Ridhi.",
      note: "Truly loves you ❤️",
    },
    {
      id: "cuteme-8",
      category: "childhood",
      orientation: "landscape",
      title: "Cute But Clumsy 🧸",
      badge: "Polaroid #8",
      imagePath: "/images/bhavay/cuteme-8.jpeg",
      caption: "Haan kabhi-kabhi bina soche galti ho jaati hai, par intention hamesha tumhe khush rakhne ka hota hai.",
      note: "Cute & learning 💗",
    },
    {
      id: "cuteme-9",
      category: "childhood",
      orientation: "portrait",
      title: "Chotu With Big Heart 💖",
      badge: "Polaroid #9",
      imagePath: "/images/bhavay/cuteme-9.jpeg",
      caption: "Chota tha tab bhi dil saaf tha, aaj bhi sirf tumhara hi hai — zero fake feelings.",
      note: "100% true soul 🕊️",
    },
    {
      id: "cuteme-10",
      category: "childhood",
      orientation: "landscape",
      title: "Still Learning, Still Yours 🌷",
      badge: "Polaroid #10",
      imagePath: "/images/bhavay/cuteme-10.jpeg",
      caption: "I'm not perfect, Ridhi, par main har galti se seekh ke tumhare liye better banna chahta hoon.",
      note: "Growing for us ✨",
    },
    {
      id: "cuteme-11",
      category: "childhood",
      orientation: "landscape",
      title: "Pleading Cute Mode 🥺",
      badge: "Polaroid #11",
      imagePath: "/images/bhavay/cuteme-11.jpeg",
      caption: "Iss chotu ki taraf se ek extra cute sorry — ab toh gussa thoda kam kar do?",
      note: "Pyaara sa sorry 🎀",
    },
    {
      id: "cuteme-12",
      category: "childhood",
      orientation: "portrait",
      title: "Soft Heart Inside 🤍",
      badge: "Polaroid #12",
      imagePath: "/images/bhavay/cuteme-12.jpeg",
      caption: "Bahar se thoda idiot dikhta hoon, par andar se wahi soft-hearted cute ladka hoon jo tumse beintehaa pyaar karta hai.",
      note: "Softie for Ridhi 🧸",
    },
    {
      id: "cuteme-13",
      category: "childhood",
      orientation: "landscape",
      title: "Smile Dealer 😂💗",
      badge: "Polaroid #13",
      imagePath: "/images/bhavay/cuteme-13.jpeg",
      caption: "Mere paas fancy excuses nahi hain, bas yeh cute photos aur ek sachcha dil hai.",
      note: "All yours ❤️",
    },
    {
      id: "cuteme-14",
      category: "childhood",
      orientation: "landscape",
      title: "Oops, Mistake Ho Gayi 😭",
      badge: "Polaroid #14",
      imagePath: "/images/bhavay/cuteme-14.jpeg",
      caption: "Sometimes I make silly mistakes, par kabhi tumhe lose karna nahi chahta. Never ever.",
      note: "Forgive this idiot? 🥺",
    },
    {
      id: "cuteme-15",
      category: "childhood",
      orientation: "landscape",
      title: "Pure Childhood Vibes 🌸",
      badge: "Polaroid #15",
      imagePath: "/images/bhavay/cuteme-15.jpeg",
      caption: "Jab bhi gussa aaye, bas yaad rakhna tumhare paas ek loyal, slightly dumb, super loving ladka hai.",
      note: "Loyal to the core 💖",
    },
    {
      id: "cuteme-16",
      category: "childhood",
      orientation: "landscape",
      title: "No Filters, Just Me 💫",
      badge: "Polaroid #16",
      imagePath: "/images/bhavay/cuteme-16.jpeg",
      caption: "Real me, zero pretence — bas ek true soul jo har din tumhe thoda aur pyaar karta hai.",
      note: "Real & honest 🤍",
    },
    {
      id: "cuteme-17",
      category: "childhood",
      orientation: "landscape",
      title: "Forever Your Cute Idiot ❤️",
      badge: "Polaroid #17",
      imagePath: "/images/bhavay/cuteme-17.jpeg",
      caption: "Bachpan se aaj tak ek hi rule hai: jisse pyaar karo, dil se karo — and my heart chose you, Ridhi.",
      note: "Always Ridhi's 🧸💗",
    },
  ] as BhavayPhotoItem[],
};

export const FINAL_CONTENT = {
  heading: "One last thing, meri jaan... 💗",
  paragraphs: [
    "Main tumse bas itna kehna chahta hoon...",
    "Chahe main kabhi-kabhi clumsy ho jaaun ya stupid mistakes kar doon, mera pyaar tumhare liye bilkul real, pure, aur 100% unfiltered hai — no games, no ego, sirf dil se.",
    "Sach bataun toh, jab tum naraaz hoti ho na, main khud se hi naraz ho jaata hoon. Tumhari aankhon mein udaasi dekhna mere liye sabse mushkil cheez hai.",
    "Main woh insaan banna chahta hoon jiske paas aake tumhe kabhi sochna na pade ki 'kya yeh samjhega?' — jiske saath tum hamesha safe, suni hui, aur dil se loved feel karo.",
    "Tum meri favourite human ho, Ridhi — mera sukoon, meri aadat, aur woh haath jo main kabhi chhodna nahi chahta. Chhoo lo jo mujhe tum kabhi, toh har dard pal mein kho jaaye.",
    "Aur haan... sorry, you're stuck with me loving you, teasing you, aur har baar tumhe wapas manate rehne ke liye! 🥹❤️",
  ],
  signatureLines: ["Khada hoon aaj bhi wahin — with all my heart,", "Your true soul, personal comedian & forever yours,", "Bhavay ❤️"],
};

export const POPUP_CONTENT = {
  badge: "A quiet note from my heart 🤍",
  title: "No hate, just honesty 🤍",
  imagePath: "/images/bhavay/cuteme-2.jpeg",
  imageAlt: "Little Bhavay",
  audioPath: "/audio/reel-audio.mp3",
  lines: [
    "No hate, because you'll miss me when you realise this world won't treat you the way I did, and this little soul never intended to hurt you.",
    "The anger was nothing but love and obsession to never leave you...",
    "Take care, maybe in another life it will work out for us.",
  ],
  caption: "This little soul 🤍",
  closeButton: "Take care 🤍",
};
