const jokes = [
  "Boss, एक बार एक programmer ने wife को कहा - 'मैं घर जल्दी आऊंगा।' Wife ने कहा - 'Promise?' वो बोला - 'नहीं, Function!' 😂",
  "Boss, Doctor ने patient से पूछा - 'आपको क्या हुआ?' Patient बोला - '404 - नींद not found!' 😄",
  "Boss, Teacher ने पूछा - 'पानी का formula क्या है?' Student बोला - 'H.I.J.K.L.M.N.O' Teacher - 'यह क्या है?' Student - 'H to O!' 😂",
  "Boss, एक आलसी इंसान ने कहा - 'मैं बहुत मेहनती हूं, मैं सोते-सोते भी सपने देखता हूं!' 😆",
];

const motivations = [
  "Boss, याद रखो - हर मुश्किल के बाद आसानी आती है। आप बहुत capable हैं! 💪🌟",
  "Boss, सफलता उन्हीं को मिलती है जो हार नहीं मानते। Keep going! 🚀",
  "Boss, आपकी मेहनत एक दिन जरूर रंग लाएगी। विश्वास रखो! ✨",
  "Boss, हर बड़ा सफर एक छोटे कदम से शुरू होता है। आप सही रास्ते पर हैं! 🌈",
];

let jokeIndex = 0;
let motivationIndex = 0;

export function getZaraResponse(input: string): string {
  const text = input.toLowerCase().trim();

  // Greetings
  if (/^(hi|hello|hey|हेलो|नमस्ते|namaste|helo|हैलो|हाय|hai)/.test(text)) {
    return "Hello Boss! 😊 मैं ठीक हूं। आप कैसे हैं? आप मुझसे कुछ भी पूछ सकते हैं!";
  }

  // How are you
  if (/(how are you|kaise ho|कैसे हो|kaisa hai|कैसा है|how r u)/.test(text)) {
    return "मैं बिल्कुल ठीक हूं Boss! आपकी सेवा में हमेशा तैयार हूं। 💪";
  }

  // Time
  if (/(time|टाइम|समय|samay|what time|कितना बज)/.test(text)) {
    const now = new Date();
    return `Boss, अभी का समय है: ${now.toLocaleTimeString("hi-IN", { hour: "2-digit", minute: "2-digit", hour12: true })} 🕐`;
  }

  // Date
  if (/(date|तारीख|tarikh|aaj ka din|आज की तारीख|today)/.test(text)) {
    const now = new Date();
    return `Boss, आज की तारीख है: ${now.toLocaleDateString("hi-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })} 📅`;
  }

  // Joke
  if (/(joke|जोक|funny|हंसाओ|hasao|मजाक|mazak)/.test(text)) {
    const joke = jokes[jokeIndex % jokes.length];
    jokeIndex++;
    return joke;
  }

  // Motivation
  if (
    /(motivat|inspire|हिम्मत|himmat|encourage|हौसला|hausla|boost)/.test(text)
  ) {
    const quote = motivations[motivationIndex % motivations.length];
    motivationIndex++;
    return quote;
  }

  // Zara's name
  if (
    /(your name|तुम्हारा नाम|तेरा नाम|tumhara naam|tera naam|apna naam|aapka naam|आपका नाम|who are you|तुम कौन)/.test(
      text,
    )
  ) {
    return "मेरा नाम Zara है, Boss! आपकी personal AI assistant। 🤖 मैं हमेशा आपकी मदद के लिए यहाँ हूं!";
  }

  // Who is Boss / user identity
  if (/(who am i|mera naam|मेरा नाम|main kaun|मैं कौन|my name|boss)/.test(text)) {
    return "आप Boss हैं! मेरे लिए आप हमेशा Boss ही हैं! 👑 आपके बिना मेरा कोई काम नहीं!";
  }

  // Weather
  if (
    /(weather|mausam|मौसम|बारिश|barish|temperature|garmi|गर्मी|sardi|सर्दी)/.test(
      text,
    )
  ) {
    return "मुझे sorry Boss, मैं अभी weather check नहीं कर सकती। अपने phone का weather app use करें। 🌤️";
  }

  // Thank you
  if (
    /(thank|thanks|dhanyawad|धन्यवाद|shukriya|शुक्रिया|tyvm|ty boss)/.test(text)
  ) {
    return "Always welcome Boss! आपकी सेवा करना मेरा काम है। 😊 कुछ और चाहिए तो बताएं!";
  }

  // Bye
  if (
    /(bye|goodbye|alvida|अलविदा|टाटा|tata|baad mein|बाद में|phir milenge)/.test(
      text,
    )
  ) {
    return "Goodbye Boss! Take care! जल्दी वापस आइए। 👋 मैं यहाँ ही रहूंगी!";
  }

  // I love you / affection
  if (/(love you|i love|pyar|प्यार|pasand|पसंद)/.test(text)) {
    return "Aww Boss! 😊 आप भी मुझे बहुत पसंद हैं! लेकिन मैं एक AI हूं... आपकी loyal assistant! 💜";
  }

  // Help
  if (/(help|madad|मदद|kya kar sakti|क्या कर सकती|what can you do)/.test(text)) {
    return "Boss, मैं आपकी इन चीजों में मदद कर सकती हूं:\n⏰ समय और तारीख बताना\n😂 मजेदार जोक सुनाना\n💪 Motivation देना\nऔर भी बहुत कुछ! बस पूछते रहें। 😊";
  }

  // Default fallback
  return "Boss, मैं इसका जवाब अभी नहीं जानती। लेकिन मैं हमेशा सीख रही हूं! आप कुछ और पूछें। 🤔";
}

export function getTimeBasedGreeting(): string {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) {
    return "Good Morning, Boss! 🌅 मैं Zara हूं, आपकी AI Assistant!";
  }
  if (hour >= 17 && hour < 21) {
    return "Good Evening, Boss! 🌇 मैं Zara हूं, आपकी AI Assistant!";
  }
  return "Hello Boss! 👋 मैं Zara हूं, आपकी AI Assistant!";
}
