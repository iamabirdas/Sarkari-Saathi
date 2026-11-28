
const demoProfiles = {
  en: {
    title: "Try a sample profile",
    hint: "These are fictional examples. Select one to test the same questions and matching process.",
    farmer: {
      label: "Farmer",
      text: "I live in West Bengal. I am 35 years old. I am a farmer. I own cultivable land and have land records."
    },
    vendor: {
      label: "Street Vendor",
      text: "I live in West Bengal. I am 32 years old. I work as a street vendor and have a Certificate of Vending."
    },
    student: {
      label: "Young Student",
      text: "I live in West Bengal. I am 18 years old. I am a woman, unmarried, and studying at a recognised college."
    },
    woman: {
      label: "Woman / PMUY",
      text: "I live in West Bengal. I am 30 years old. I am a woman. My household has a low income."
    }
  },

  bn: {
    title: "নমুনা প্রোফাইল দিয়ে পরীক্ষা করুন",
    hint: "এগুলি কাল্পনিক উদাহরণ। একই প্রশ্ন ও প্রকল্প যাচাই প্রক্রিয়া পরীক্ষা করতে একটি বেছে নিন।",
    farmer: {
      label: "কৃষক",
      text: "আমি পশ্চিমবঙ্গে থাকি। আমার বয়স 35 বছর। আমি একজন কৃষক। আমার চাষের জমি আছে এবং জমির কাগজ আছে।"
    },
    vendor: {
      label: "রাস্তার বিক্রেতা",
      text: "আমি পশ্চিমবঙ্গে থাকি। আমার বয়স 32 বছর। আমি একজন ফেরিওয়ালা এবং আমার বিক্রেতার পরিচয়পত্র আছে।"
    },
    student: {
      label: "তরুণী শিক্ষার্থী",
      text: "আমি পশ্চিমবঙ্গে থাকি। আমার বয়স 18 বছর। আমি একজন মহিলা, অবিবাহিত এবং কলেজে পড়ি।"
    },
    woman: {
      label: "মহিলা / PMUY",
      text: "আমি পশ্চিমবঙ্গে থাকি। আমার বয়স 30 বছর। আমি একজন মহিলা। আমার পরিবারের আয় কম।"
    }
  },

  hi: {
    title: "नमूना प्रोफ़ाइल से जाँचें",
    hint: "ये काल्पनिक उदाहरण हैं। उसी सवाल और योजना-मिलान प्रक्रिया को जाँचने के लिए एक चुनें।",
    farmer: {
      label: "किसान",
      text: "मैं पश्चिम बंगाल में रहता हूँ। मेरी उम्र 35 साल है। मैं किसान हूँ। मेरे पास खेती की जमीन है और जमीन के कागज हैं।"
    },
    vendor: {
      label: "सड़क विक्रेता",
      text: "मैं पश्चिम बंगाल में रहता हूँ। मेरी उम्र 32 साल है। मैं हॉकर हूँ और मेरे पास विक्रेता का प्रमाण पत्र है।"
    },
    student: {
      label: "युवा छात्रा",
      text: "मैं पश्चिम बंगाल में रहती हूँ। मेरी उम्र 18 साल है। मैं महिला हूँ, अविवाहित हूँ और कॉलेज में पढ़ती हूँ।"
    },
    woman: {
      label: "महिला / PMUY",
      text: "मैं पश्चिम बंगाल में रहती हूँ। मेरी उम्र 30 साल है। मैं महिला हूँ। मेरे परिवार की आय कम है।"
    }
  },

  bho: {
    title: "नमूना प्रोफाइल से जाँच करीं",
    hint: "ई काल्पनिक उदाहरण हवे। ओही सवाल आ योजना-मिलान प्रक्रिया के जाँचे खातिर एगो चुनीं।",
    farmer: {
      label: "किसान",
      text: "हम पश्चिम बंगाल में रहिला। हमार उमिर 35 साल बा। हम किसान बानी। हमरा लगे खेती के जमीन बा आ जमीन के कागज बा।"
    },
    vendor: {
      label: "सड़क विक्रेता",
      text: "हम पश्चिम बंगाल में रहिला। हमार उमिर 32 साल बा। हम हॉकर बानी आ हमरा लगे विक्रेता के प्रमाण पत्र बा।"
    },
    student: {
      label: "छात्रा",
      text: "हम पश्चिम बंगाल में रहिला। हमार उमिर 18 साल बा। हम महिला बानी, अविवाहित बानी आ कॉलेज में पढ़िला।"
    },
    woman: {
      label: "महिला / PMUY",
      text: "हम पश्चिम बंगाल में रहिला। हमार उमिर 30 साल बा। हम महिला बानी। हमार परिवार के आमदनी कम बा।"
    }
  }
};

export default function DemoProfiles({ language = "en", onSelect }) {
  const content = demoProfiles[language] || demoProfiles.en;

  const profiles = [
    { key: "farmer", icon: "🌾" },
    { key: "vendor", icon: "🛍️" },
    { key: "student", icon: "🎓" },
    { key: "woman", icon: "👩" }
  ];

  return (
    <div className="demo-profiles">
      <h3>{content.title}</h3>

      <p className="privacy-note">
        {content.hint}
      </p>

      <div className="answer-options">
        {profiles.map((profile) => {
          const item = content[profile.key];

          return (
            <button
              key={profile.key}
              className="answer-option"
              type="button"
              onClick={() => onSelect?.(item.text)}
            >
              <span aria-hidden="true">{profile.icon} </span>
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
