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
    { id: "forgiveness", label: "Chance?" },
    { id: "gift", label: "Surprise" },
  ],
  surpriseNotes: [
    "Psst Ridhi... Bhavay really really misses your smile 💗",
    "Fun fact: Ridhi is 100% right even when she's 1% sleepy 😌",
    "Reminder: Tumhari ek smile = instant peace treaty 🕊️💕",
    "Breaking news: Teddy bear bhi tumhari side pe hai 🧸✨",
    "Plot twist: You're still my favourite notification 📱💖",
  ],
};

export const HERO_CONTENT = {
  heading: "Hey Ridhi... 🥺💗",
  subtitle: "Ek choti si baat kehni thi tumse...",
  body: "I know you're upset, and honestly, I understand why. But iss idiot ko apni baat kehne ka ek chota sa chance milega?",
  acceptButton: "Okay, bolo 💗",
  angryButton: "Abhi bhi gussa hoon 😤",
  angryReaction:
    "Areyyy! Gussa hona allowed hai, lekin iss bechare ko 2 minute toh milne chahiye na? 🥹",
};

export const LETTER_CONTENT = {
  envelopeFront: "To my favourite human, Ridhi ❤️",
  envelopeHint: "Tap the seal to open my heart 💌",
  heading: "Dear Ridhi...",
  paragraphs: [
    "Sabse pehle, I'm genuinely sorry.",
    "Mujhse galtiyan hui hain, aur un galtiyon ki wajah se tumhe bura feel hua. I know meri kuch baatein aur actions ne tumhe hurt kiya, and honestly, mujhe iska regret hai.",
    "Main yeh nahi chahta ki tum apni feelings ko ignore karo ya sirf meri wajah se sab kuch theek dikhane ki koshish karo.",
    "I know sirf sorry bolne se sab kuch fix nahi hota. I need to show you through my actions that I understand where I went wrong.",
    "Tumhari feelings matter karti hain, tumhari happiness matter karti hai, aur tum deserve karti ho ki tumhe samjha jaaye, respect kiya jaaye aur appreciate kiya jaaye.",
    "I'm still learning, and I genuinely want to become better.",
    "I'm sorry, Ridhi. Dil se. ❤️",
  ],
  signature: "Your slightly stupid human, Bhavay ❤️",
};

export const JOKES_CONTENT = {
  heading: "Ab thoda mood theek karte hain, madam ji! 😂",
  subtitle: "Serious baatein bohot ho gayi. Ab thodi bakchodi bhi ho jaaye!",
  buttonLabel: "Ek aur joke sunao 😂",
  jokes: [
    {
      id: 1,
      title: "Breaking News",
      emoji: "📰",
      tag: "Live Update",
      body: "Breaking news: Ek ladka officially accept karta hai ki Ridhi hamesha right hoti hai. Yeh announcement uske dimaag mein 3 business days ke baad process hui.",
      bonusPunchline: "Update: Dimaag abhi bhi buffering kar raha hai, par dil 100% agree karta hai! 🧠💗",
    },
    {
      id: 2,
      title: "Technical Problem",
      emoji: "💻",
      tag: "Network Alert",
      body: "Ridhi, tum Wi-Fi ho kya? Kyunki tumhare bina meri life ka connection hi unstable ho jaata hai.",
      bonusPunchline: "Signal check: 0 bars when you're mad, 5G full speed when you smile! 📶✨",
    },
    {
      id: 3,
      title: "Software Update",
      emoji: "🖥️",
      tag: "Patch Notes",
      body: "Main ek software hoon aur tum meri favourite update. Bas problem yeh hai ki meri galtiyon ke bugs abhi tak fix nahi hue. 😭",
      bonusPunchline: "v2.0 coming soon: Less stupidity, 10x more listening! 🛠️❤️",
    },
    {
      id: 4,
      title: "Courtroom",
      emoji: "⚖️",
      tag: "Guilty As Charged",
      body: "Your Honour, main apne saare crimes accept karta hoon. Bas punishment mein ek smile mil jaaye toh zindagi successful hai.",
      bonusPunchline: "Bail condition: Lifetime supply of momos & extra attention! 🥟⚖️",
    },
    {
      id: 5,
      title: "Doctor's Advice",
      emoji: "🩺",
      tag: "Prescription",
      body: "Doctor: Aapko apni habits improve karni hongi.\n\nMe: Ji doctor.\n\nDoctor: Sabse pehle Ridhi ko irritate karna band karo.\n\nMe: Doctor, itna difficult treatment bhi hota hai kya? 😭",
      bonusPunchline: "Side effects: Trying not to tease you makes me miss you even more! 🩺😂",
    },
    {
      id: 6,
      title: "Salary Problem",
      emoji: "💸",
      tag: "Instant Delivery",
      body: "Meri salary chahe late aaye, mera sorry hamesha instant delivery mein aayega. 😂",
      bonusPunchline: "Zero shipping fee, 100% dil se dispatched! 📦💝",
    },
    {
      id: 7,
      title: "Relationship Engineering",
      emoji: "❤️",
      tag: "System Architecture",
      body: "Relationship ka asli engineering challenge: Ek taraf meri overthinking, doosri taraf Ridhi ka gussa. Aur beech mein main, without any technical support. 😭",
      bonusPunchline: "Helpdesk ticket raised: Priority = Critical, Assignee = Ridhi's Smile! 🎫🥹",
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
  heading: "10 Reasons Why You're My Favourite Person",
  subtitle: "Tap each card to flip and read a little truth from my heart 🌸",
  reasons: [
    {
      id: 1,
      text: "Your smile makes everything better.",
      hint: "Reason #01",
      badge: "Sunshine",
    },
    {
      id: 2,
      text: "Tumhari cute si expressions.",
      hint: "Reason #02",
      badge: "Adorable",
    },
    {
      id: 3,
      text: "The way you make ordinary moments special.",
      hint: "Reason #03",
      badge: "Magic",
    },
    {
      id: 4,
      text: "Your beautiful personality.",
      hint: "Reason #04",
      badge: "Warmth",
    },
    {
      id: 5,
      text: "Tumhara gussa bhi kabhi-kabhi cute lagta hai. 😂",
      hint: "Reason #05",
      badge: "Guilty Laugh",
    },
    {
      id: 6,
      text: "Your presence makes things feel better.",
      hint: "Reason #06",
      badge: "Peace",
    },
    {
      id: 7,
      text: "Tumhare saath ki choti-choti conversations.",
      hint: "Reason #07",
      badge: "Late Talks",
    },
    {
      id: 8,
      text: "The happiness you bring into my life.",
      hint: "Reason #08",
      badge: "Joy",
    },
    {
      id: 9,
      text: "Your unique way of being yourself.",
      hint: "Reason #09",
      badge: "One of a Kind",
    },
    {
      id: 10,
      text: "Simply because you're Ridhi. ❤️",
      hint: "Reason #10",
      badge: "Everything",
    },
  ] as ReasonItem[],
};

export const HUG_CONTENT = {
  heading: "Ek virtual hug toh banta hai!",
  subtitle: "Tap the teddy bear below for an instant warm squish 🧸💗",
  message:
    "Congratulations! Aapko officially ek unlimited virtual hug bheja gaya hai. Delivery charges: ZERO. Return policy: NOT APPLICABLE. 😂❤️",
  buttonLabel: "Send another hug 🤗",
};

export const FORGIVENESS_CONTENT = {
  heading: "Can this idiot get another chance?",
  subtitle: "Main perfect nahi hoon, but I genuinely want to do better.",
  forgiveButton: "Okay, I forgive you 💗",
  notYetButton: "Not yet, try harder 🙄",
  skipLabel: "Skip for now & keep exploring →",
  forgivenHeading: "WAITTT! IS THIS REAL?! 🥹",
  forgivenLines: [
    "You just made this idiot's entire day!",
    "Sending the biggest hug ever! ❤️",
  ],
  notYetMessages: [
    "Ouch. Teddy bear ki feelings hurt ho gayi. 😭",
    "Understood madam, apologizing.exe is still running.",
    "Mission smile: 17% completed.",
    "Ek aur virtual chocolate bhej doon? 🍫",
  ],
};

export const GIFT_CONTENT = {
  heading: "Ridhi, one last little surprise...",
  subtitle: "No tricks, just something honest wrapped with care 🎀",
  buttonLabel: "Open your surprise 🎀",
  messageHeading: "Dear Ridhi,",
  paragraphs: [
    "I know I can't change what happened, but I can learn from it.",
    "I don't want to be someone who just says sorry when things go wrong. I want to be someone who understands, listens, respects your feelings, and makes a genuine effort every day.",
    "You are important to me, and I hope my actions will remind you of that.",
    "Thank you for being you. ❤️",
  ],
};

export const TRUE_SOUL_CONTENT = {
  badge: "True Soul · Cute · Sometimes Makes Mistakes 🥺💗",
  heading: "Proof: Cute Inside, True Soul, Occasional Idiot 🥺❤️",
  subtitle:
    "Main koi fake perfect insaan nahi hoon — I'm a true soul, thoda cute hoon, aur haan kabhi-kabhi stupid mistakes kar deta hoon. Par mera dil aur mera pyaar tumhare liye hamesha 100% pure aur sachcha hai.",
  collageNote:
    "Pinboard of Little Bhavay & Sorry Faces — tap any Polaroid to zoom in ✨",
  promiseTitle: "True Soul, Cute, Sometimes Makes Mistakes 🕊️",
  promiseText:
    "Haan, kabhi-kabhi galtiyan ho jaati hain mujhse, aur main perfect hone ka dikhawa nahi karta. Par iss chote se cute Bhavay se leke aaj tak, mera dil ekdam saaf aur true raha hai. I truly, deeply love you, Ridhi — and I will always keep learning how to make you smile. ❤️",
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
  heading: "One last thing, Ridhi...",
  paragraphs: [
    "Main tumse bas itna kehna chahta hoon...",
    "I am a true soul who truly loves you — no games, no fake promises, just genuine love from the bottom of my heart.",
    "I'm genuinely sorry for the times I made you feel bad.",
    "I know I have things to improve, and I don't want my words to be the only proof that I care.",
    "I want to listen more, understand better, and show you that your feelings will always matter.",
    "You are special, Ridhi.",
    "And I hope whenever you look at this little website, it brings a smile to your face. ❤️",
  ],
  signatureLines: ["With all my heart,", "Your true soul & slightly stupid human,", "Bhavay ❤️"],
};
