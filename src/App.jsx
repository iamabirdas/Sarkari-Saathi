
import { useEffect, useRef, useState } from "react";
import "./App.css";
import { schemeTranslations } from "./data/schemeTranslations";
import {
  findEligibleSchemes,
  getMissingFields,
  getExcludedSchemes
} from "./utils/schemeEngine";
import EligibilityBreakdown from "./components/EligibilityBreakdown";
import DemoProfiles from "./components/DemoProfiles";

// --------------------------------------------------
// LANGUAGE CONTENT
// --------------------------------------------------

const languages = {
  en: {
    name: "English",
    tagline: "Your Voice. Your Rights. Your Benefits.",
    heading: "Discover government schemes made for you.",
    intro: "Describe your situation and we'll help you find schemes that may be relevant.",
    about: "Tell us about yourself",
    placeholder: "Example: I live in West Bengal. I am a farmer and I own cultivable land.",
    voice: "Use voice",
    stop: "Stop listening",
    listening: "Listening...",
    voiceFallback: "Bhojpuri voice input currently uses Hindi speech recognition. For better accuracy, you can type your answers.",
    voicePrivacy: "Voice recognition may be processed by your browser or its speech-service provider.",
    find: "Find my schemes",
    privacy: "No login required. Your information is used for this session only. Never enter Aadhaar numbers, bank details or OTPs.",
    question: "A few more questions",
    progress: "Question",
    help: "Choose the answer that best describes your situation.",
    skip: "Show my results",
    results: "Your results",
    potential: "Potential matches",
    more: "More information needed",
    none: "No potential matches found",
    noneText: "We couldn't identify a potential match from your answers. You can review the schemes that were checked or try again with more details.",
    again: "Start again",
    back: "← Back",
    benefit: "Benefit",
    conditions: "Condition checks",
    documents: "Documents to prepare",
    application: "How to apply",
    website: "Official website",
    sourceHeading: "Verify scheme information",
    sourceLink: "View official source",
    sourceFallback: "Check the official government portal for the latest eligibility rules, benefits and application details.",
    met: "Condition appears to be met",
    unknown: "Needs verification",
    warning: "These are preliminary matches, not official eligibility decisions. Final eligibility and approval are determined by the government. Verify details on the official website.",
    footer: "Sarkari Saathi — Making public welfare information easier to access.",
    yes: "Yes",
    no: "No",
    unsure: "Not sure",
    state: "Which state do you live in?",
    ageBand: "What is your age group?",
    gender: "Who is the applicant?",
    farmer: "Are you a farmer?",
    landRecord: "Do you have land records or accepted cultivation documents?",
    pmExcluded: "Do any PM-KISAN exclusion conditions apply to you?",
    poorHousehold: "Does your household meet the PMUY poor-household requirements?",
    existingLpg: "Does anyone in your household already have an LPG connection?",
    bankAccount: "Do you have a savings bank or post-office account?",
    incomeTaxPayer: "Are you currently or previously an income-tax payer?",
    notifiedCrop: "Is your crop and area included in the current crop-insurance notification?",
    cropInterest: "Do you have an insurable interest in that crop?",
    streetVendor: "Do you work as a street vendor?",
    vendorProof: "Do you have a Certificate of Vending or accepted vendor recommendation?",
    govEmployee: "Are you a permanent or retired government employee receiving regular salary or pension?",
    unmarried: "Are you unmarried?",
    student: "Are you enrolled in a recognised educational institution?",
    familyIncome: "Does your family meet Kanyashree's income requirement or an applicable exception?",
    stCategory: "Do you belong to a Scheduled Tribe community?",
    receivesPension: "Do you already receive another government pension?",
    otherGovHealthInsurance: "Does your household already have another government health-insurance scheme?",
    medicalAllowance: "Do you receive a medical allowance?",
    westBengal: "West Bengal",
    otherState: "Another state",
    age13: "13–17 years",
    age18: "18–19 years",
    age20: "20–24 years",
    age25: "25–40 years",
    age41: "41–59 years",
    age60: "Exactly 60 years",
    age61: "61 years or above",
    woman: "Woman",
    man: "Man",
    pass: "Met",
    unknownStatus: "Unknown",
    fail: "Does not appear to be met",
    error: "Voice input failed. Please try again or type your answer.",
    denied: "Microphone permission denied. Allow microphone access in your browser settings.",
    unsupported: "Voice recognition is not supported by this browser. Please type instead.",
    empty: "Please describe your situation first.",
    detailsNote: "Scheme information is translated for convenience. The official portal is authoritative; check it for current rules and application details.",
    questionLimit: "We ask a maximum of five follow-up questions.",
    potentialExplanation: "Your answers appear to satisfy the conditions currently checked. Official verification is still required.",
    moreExplanation: "Some information is missing. Please verify the remaining conditions.",
    category: "Government",
    central: "Central Government",
    stateGov: "West Bengal Government",
    resultCount: "Schemes identified",
    excludedTitle: "Other schemes checked",
    excludedDescription: "These schemes did not match one or more conditions based on the information provided. This is not an official rejection.",
    excludedExplanation: "One or more known conditions do not currently match your answers.",
    excludedCount: "Not currently matching",
    showExcluded: "Review schemes that did not match",
    hideExcluded: "Hide schemes that did not match",
    noPotential: "No potential matches were identified. You can still review the schemes checked below.",
    totalChecked: "Total schemes checked"
  },

  bn: {
    name: "বাংলা",
    tagline: "আপনার কণ্ঠ। আপনার অধিকার। আপনার প্রাপ্য সুবিধা।",
    heading: "আপনার জন্য উপযুক্ত সরকারি প্রকল্প খুঁজুন।",
    intro: "আপনার পরিস্থিতি জানান। আপনার জন্য প্রাসঙ্গিক প্রকল্প খুঁজে পেতে আমরা সাহায্য করব।",
    about: "আপনার সম্পর্কে জানান",
    placeholder: "যেমন: আমি পশ্চিমবঙ্গে থাকি। আমি একজন কৃষক এবং আমার চাষের জমি আছে।",
    voice: "কথা বলুন",
    stop: "শোনা বন্ধ করুন",
    listening: "শোনা হচ্ছে...",
    voiceFallback: "ভোজপুরি ভয়েস ইনপুটের জন্য বর্তমানে হিন্দি স্পিচ রিকগনিশন ব্যবহার করা হয়। আরও নির্ভুলতার জন্য লিখে উত্তর দিতে পারেন।",
    voicePrivacy: "ভয়েস রিকগনিশন আপনার ব্রাউজার বা তার স্পিচ-সার্ভিস প্রদানকারীর মাধ্যমে প্রক্রিয়াকৃত হতে পারে।",
    find: "প্রকল্প খুঁজুন",
    privacy: "লগইন প্রয়োজন নেই। আপনার তথ্য শুধু এই সেশনে ব্যবহার করা হবে। আধার নম্বর, ব্যাংকের তথ্য বা OTP দেবেন না।",
    question: "আরও কয়েকটি প্রশ্ন",
    progress: "প্রশ্ন",
    help: "আপনার পরিস্থিতির সঙ্গে মেলে এমন উত্তর বেছে নিন।",
    skip: "ফলাফল দেখুন",
    results: "আপনার ফলাফল",
    potential: "সম্ভাব্য প্রকল্প",
    more: "আরও তথ্য প্রয়োজন",
    none: "কোনও সম্ভাব্য প্রকল্প পাওয়া যায়নি",
    noneText: "আপনার উত্তর থেকে কোনও সম্ভাব্য প্রকল্পের মিল পাওয়া যায়নি। নিচে যাচাই করা প্রকল্পগুলি দেখতে পারেন অথবা আরও তথ্য দিয়ে আবার চেষ্টা করতে পারেন।",
    again: "আবার শুরু করুন",
    back: "← ফিরে যান",
    benefit: "সুবিধা",
    conditions: "শর্ত যাচাই",
    documents: "প্রয়োজনীয় নথি",
    application: "কীভাবে আবেদন করবেন",
    website: "সরকারি ওয়েবসাইট",
    sourceHeading: "প্রকল্পের তথ্য যাচাই করুন",
    sourceLink: "সরকারি উৎস দেখুন",
    sourceFallback: "সর্বশেষ যোগ্যতার নিয়ম, সুবিধা এবং আবেদনের তথ্যের জন্য সরকারি পোর্টাল দেখুন।",
    met: "শর্ত পূরণ হয়েছে বলে মনে হচ্ছে",
    unknown: "যাচাই করা প্রয়োজন",
    warning: "এগুলি প্রাথমিক মিল, সরকারি যোগ্যতার সিদ্ধান্ত নয়। চূড়ান্ত যোগ্যতা ও অনুমোদন সরকার নির্ধারণ করবে। সরকারি ওয়েবসাইটে তথ্য যাচাই করুন।",
    footer: "সারকারি সাথী — সরকারি সুবিধার তথ্য সহজে পৌঁছে দেওয়ার উদ্যোগ।",
    yes: "হ্যাঁ",
    no: "না",
    unsure: "নিশ্চিত নই",
    state: "আপনি কোন রাজ্যে থাকেন?",
    ageBand: "আপনার বয়স কত?",
    gender: "আবেদনকারী কে?",
    farmer: "আপনি কি কৃষক?",
    landRecord: "আপনার কি জমির রেকর্ড বা চাষের গ্রহণযোগ্য নথি আছে?",
    pmExcluded: "আপনি কি PM-KISAN-এর কোনও বর্জন শর্তের মধ্যে পড়েন?",
    poorHousehold: "আপনার পরিবার কি PMUY-এর দরিদ্র পরিবারের শর্ত পূরণ করে?",
    existingLpg: "আপনার পরিবারের কারও কি LPG সংযোগ আছে?",
    bankAccount: "আপনার কি ব্যাংক বা পোস্ট অফিসে সেভিংস অ্যাকাউন্ট আছে?",
    incomeTaxPayer: "আপনি কি আয়কর প্রদান করেন বা করেছেন?",
    notifiedCrop: "আপনার ফসল ও এলাকা কি বর্তমান ফসল বিমার বিজ্ঞপ্তিতে রয়েছে?",
    cropInterest: "ফসলের উপর আপনার কি বিমাযোগ্য স্বার্থ রয়েছে?",
    streetVendor: "আপনি কি রাস্তার বিক্রেতা?",
    vendorProof: "আপনার কি বিক্রেতার পরিচয়পত্র বা গ্রহণযোগ্য সুপারিশপত্র আছে?",
    govEmployee: "আপনি কি স্থায়ী বা অবসরপ্রাপ্ত সরকারি কর্মী এবং নিয়মিত বেতন বা পেনশন পান?",
    unmarried: "আপনি কি অবিবাহিত?",
    student: "আপনি কি স্বীকৃত শিক্ষা প্রতিষ্ঠানে পড়াশোনা করেন?",
    familyIncome: "আপনার পরিবার কি কন্যাশ্রীর আয়ের শর্ত বা প্রযোজ্য ব্যতিক্রম পূরণ করে?",
    stCategory: "আপনি কি তফসিলি উপজাতি সম্প্রদায়ের?",
    receivesPension: "আপনি কি ইতিমধ্যে অন্য সরকারি পেনশন পান?",
    otherGovHealthInsurance: "আপনার পরিবার কি ইতিমধ্যে অন্য কোনও সরকারি স্বাস্থ্যবিমা প্রকল্পের সুবিধা পায়?",
    medicalAllowance: "আপনি কি চিকিৎসা ভাতা পান?",
    westBengal: "পশ্চিমবঙ্গ",
    otherState: "অন্য রাজ্য",
    age13: "১৩–১৭ বছর",
    age18: "১৮–১৯ বছর",
    age20: "২০–২৪ বছর",
    age25: "২৫–৪০ বছর",
    age41: "৪১–৫৯ বছর",
    age60: "ঠিক ৬০ বছর",
    age61: "৬১ বছর বা তার বেশি",
    woman: "মহিলা",
    man: "পুরুষ",
    pass: "পূরণ হয়েছে",
    unknownStatus: "অজানা",
    fail: "শর্ত পূরণ হয়েছে বলে মনে হচ্ছে না",
    error: "ভয়েস ইনপুট কাজ করেনি। আবার চেষ্টা করুন অথবা লিখুন।",
    denied: "মাইক্রোফোনের অনুমতি দেওয়া হয়নি। ব্রাউজার সেটিংসে অনুমতি দিন।",
    unsupported: "এই ব্রাউজারে ভয়েস ইনপুট সমর্থিত নয়। লিখে জানান।",
    empty: "প্রথমে আপনার পরিস্থিতি জানান।",
    detailsNote: "প্রকল্পের তথ্য সহজে বোঝার জন্য অনুবাদ করা হয়েছে। সঠিক ও সর্বশেষ নিয়ম জানতে সরকারি পোর্টাল দেখুন।",
    questionLimit: "সর্বাধিক পাঁচটি অতিরিক্ত প্রশ্ন করা হবে।",
    potentialExplanation: "আপনার উত্তর অনুযায়ী বর্তমানে যাচাই করা শর্তগুলি পূরণ হয়েছে বলে মনে হচ্ছে। সরকারি যাচাই এখনও প্রয়োজন।",
    moreExplanation: "কিছু তথ্য এখনও বাকি রয়েছে। অবশিষ্ট শর্তগুলি যাচাই করুন।",
    category: "সরকার",
    central: "কেন্দ্রীয় সরকার",
    stateGov: "পশ্চিমবঙ্গ সরকার",
    resultCount: "চিহ্নিত প্রকল্প",
    excludedTitle: "অন্যান্য যাচাই করা প্রকল্প",
    excludedDescription: "আপনার দেওয়া তথ্য অনুযায়ী এক বা একাধিক শর্তের সঙ্গে এই প্রকল্পগুলির মিল পাওয়া যায়নি। এটি সরকারি প্রত্যাখ্যান নয়।",
    excludedExplanation: "এক বা একাধিক পরিচিত শর্ত বর্তমানে আপনার উত্তরের সঙ্গে মিলছে না।",
    excludedCount: "বর্তমানে মিল পাওয়া যায়নি",
    showExcluded: "যে প্রকল্পগুলির মিল পাওয়া যায়নি সেগুলি দেখুন",
    hideExcluded: "মিল পাওয়া যায়নি এমন প্রকল্প লুকান",
    noPotential: "কোনও সম্ভাব্য প্রকল্পের মিল পাওয়া যায়নি। নিচে যাচাই করা প্রকল্পগুলি দেখতে পারেন।",
    totalChecked: "মোট যাচাই করা প্রকল্প"
  },

  hi: {
    name: "हिन्दी",
    tagline: "आपकी आवाज़। आपके अधिकार। आपके लाभ।",
    heading: "अपने लिए उपयुक्त सरकारी योजनाएँ खोजें।",
    intro: "अपनी स्थिति बताइए। हम आपके लिए उपयोगी योजनाएँ खोजने में मदद करेंगे।",
    about: "अपने बारे में बताइए",
    placeholder: "उदाहरण: मैं पश्चिम बंगाल में रहता हूँ और किसान हूँ।",
    voice: "बोलकर बताएं",
    stop: "सुनना बंद करें",
    listening: "सुना जा रहा है...",
    voiceFallback: "भोजपुरी वॉइस इनपुट के लिए अभी हिंदी स्पीच रिकग्निशन का उपयोग होता है। बेहतर सटीकता के लिए आप उत्तर टाइप कर सकते हैं।",
    voicePrivacy: "वॉइस रिकग्निशन आपके ब्राउज़र या उसके स्पीच-सर्विस प्रदाता द्वारा प्रोसेस किया जा सकता है।",
    find: "योजनाएँ खोजें",
    privacy: "लॉगिन की आवश्यकता नहीं है। जानकारी केवल इस सत्र में उपयोग होगी। आधार नंबर, बैंक विवरण या OTP न दें।",
    question: "कुछ और प्रश्न",
    progress: "प्रश्न",
    help: "अपनी स्थिति के अनुसार उत्तर चुनें।",
    skip: "परिणाम दिखाएँ",
    results: "आपके परिणाम",
    potential: "संभावित योजनाएँ",
    more: "अधिक जानकारी आवश्यक",
    none: "कोई संभावित योजना नहीं मिली",
    noneText: "आपके उत्तरों के आधार पर कोई संभावित योजना नहीं मिली। नीचे जाँची गई योजनाएँ देख सकते हैं या अधिक जानकारी के साथ फिर कोशिश करें।",
    again: "फिर से शुरू करें",
    back: "← वापस जाएँ",
    benefit: "लाभ",
    conditions: "शर्तों की जाँच",
    documents: "आवश्यक दस्तावेज़",
    application: "आवेदन कैसे करें",
    website: "आधिकारिक वेबसाइट",
    sourceHeading: "योजना की जानकारी सत्यापित करें",
    sourceLink: "आधिकारिक स्रोत देखें",
    sourceFallback: "नवीनतम पात्रता नियमों, लाभों और आवेदन विवरण के लिए सरकारी पोर्टल देखें।",
    met: "शर्त पूरी होती दिख रही है",
    unknown: "सत्यापन आवश्यक",
    warning: "ये शुरुआती मिलान हैं, आधिकारिक पात्रता निर्णय नहीं। अंतिम पात्रता और मंज़ूरी सरकार तय करती है। आधिकारिक वेबसाइट पर जानकारी जाँचें।",
    footer: "सरकारी साथी — सरकारी लाभ की जानकारी को आसान बनाना।",
    yes: "हाँ",
    no: "नहीं",
    unsure: "पता नहीं",
    state: "आप किस राज्य में रहते हैं?",
    ageBand: "आपकी उम्र कितनी है?",
    gender: "आवेदक कौन हैं?",
    farmer: "क्या आप किसान हैं?",
    landRecord: "क्या आपके पास भूमि रिकॉर्ड या मान्य खेती के दस्तावेज़ हैं?",
    pmExcluded: "क्या आप PM-KISAN की किसी अपवर्जन शर्त में आते हैं?",
    poorHousehold: "क्या आपका परिवार PMUY की गरीब परिवार संबंधी शर्तें पूरी करता है?",
    existingLpg: "क्या आपके परिवार में पहले से LPG कनेक्शन है?",
    bankAccount: "क्या आपके पास बैंक या डाकघर का बचत खाता है?",
    incomeTaxPayer: "क्या आप आयकर देते हैं या पहले दे चुके हैं?",
    notifiedCrop: "क्या आपकी फसल और क्षेत्र वर्तमान फसल बीमा अधिसूचना में शामिल हैं?",
    cropInterest: "क्या फसल में आपका बीमा योग्य हित है?",
    streetVendor: "क्या आप सड़क विक्रेता हैं?",
    vendorProof: "क्या आपके पास विक्रेता पहचान या मान्य सिफारिश पत्र है?",
    govEmployee: "क्या आप स्थायी या सेवानिवृत्त सरकारी कर्मचारी हैं और नियमित वेतन या पेंशन पाते हैं?",
    unmarried: "क्या आप अविवाहित हैं?",
    student: "क्या आप मान्यता प्राप्त शिक्षण संस्थान में पढ़ते हैं?",
    familyIncome: "क्या आपका परिवार कन्याश्री की आय शर्त या लागू अपवाद पूरा करता है?",
    stCategory: "क्या आप अनुसूचित जनजाति समुदाय से हैं?",
    receivesPension: "क्या आपको पहले से कोई अन्य सरकारी पेंशन मिलती है?",
    otherGovHealthInsurance: "क्या आपके परिवार को पहले से किसी अन्य सरकारी स्वास्थ्य बीमा योजना का लाभ मिलता है?",
    medicalAllowance: "क्या आपको चिकित्सा भत्ता मिलता है?",
    westBengal: "पश्चिम बंगाल",
    otherState: "अन्य राज्य",
    age13: "13–17 वर्ष",
    age18: "18–19 वर्ष",
    age20: "20–24 वर्ष",
    age25: "25–40 वर्ष",
    age41: "41–59 वर्ष",
    age60: "ठीक 60 वर्ष",
    age61: "61 वर्ष या अधिक",
    woman: "महिला",
    man: "पुरुष",
    pass: "पूरा",
    unknownStatus: "अज्ञात",
    fail: "शर्त पूरी होती नहीं दिख रही",
    error: "वॉइस इनपुट विफल हुआ। फिर कोशिश करें या लिखें।",
    denied: "माइक्रोफ़ोन की अनुमति नहीं मिली। ब्राउज़र सेटिंग में अनुमति दें।",
    unsupported: "इस ब्राउज़र में वॉइस इनपुट उपलब्ध नहीं है। कृपया लिखें।",
    empty: "कृपया पहले अपनी स्थिति बताएं।",
    detailsNote: "योजना की जानकारी सुविधा के लिए अनुवादित है। सही और नवीनतम नियमों के लिए आधिकारिक पोर्टल देखें।",
    questionLimit: "अधिकतम पाँच अतिरिक्त प्रश्न पूछे जाएँगे।",
    potentialExplanation: "आपके उत्तरों के अनुसार जाँची गई शर्तें पूरी होती दिख रही हैं। सरकारी सत्यापन अभी भी आवश्यक है।",
    moreExplanation: "कुछ जानकारी अभी बाकी है। शेष शर्तों की जाँच करें।",
    category: "सरकार",
    central: "केंद्र सरकार",
    stateGov: "पश्चिम बंगाल सरकार",
    resultCount: "पहचानी गई योजनाएँ",
    excludedTitle: "अन्य जाँची गई योजनाएँ",
    excludedDescription: "आपकी दी गई जानकारी के आधार पर इन योजनाओं की एक या अधिक शर्तें मेल नहीं खातीं। यह आधिकारिक अस्वीकृति नहीं है।",
    excludedExplanation: "एक या अधिक ज्ञात शर्तें फिलहाल आपके उत्तरों से मेल नहीं खातीं।",
    excludedCount: "फिलहाल मेल नहीं",
    showExcluded: "मेल न खाने वाली योजनाएँ देखें",
    hideExcluded: "मेल न खाने वाली योजनाएँ छिपाएँ",
    noPotential: "कोई संभावित योजना नहीं मिली। नीचे जाँची गई योजनाएँ देख सकते हैं।",
    totalChecked: "कुल जाँची गई योजनाएँ"
  },

  bho: {
    name: "भोजपुरी",
    tagline: "रउरा आवाज। रउरा अधिकार। रउरा फायदा।",
    heading: "अपना खातिर काम के सरकारी योजना खोजीं।",
    intro: "अपन हाल बताईं। हम रउरा खातिर काम के योजना खोजे में मदद करब।",
    about: "अपना बारे में बताईं",
    placeholder: "जइसे: हम पश्चिम बंगाल में रहिला आ किसान बानी।",
    voice: "बोल के बताईं",
    stop: "सुनल बंद करीं",
    listening: "सुनत बानी...",
    voiceFallback: "भोजपुरी आवाज खातिर अभी हिंदी स्पीच रिकग्निशन इस्तेमाल होला। अउरी सही जवाब खातिर रउआ लिख भी सकत बानी।",
    voicePrivacy: "आवाज के पहचान रउरा ब्राउजर या ओकर स्पीच-सर्विस देवे वाला के जरिए प्रोसेस हो सकेला।",
    find: "योजना खोजीं",
    privacy: "लॉगिन के जरूरत नइखे। जानकारी खाली एह सत्र में इस्तेमाल होई। आधार नंबर, बैंक जानकारी या OTP मत दीं।",
    question: "कुछ अउरी सवाल",
    progress: "सवाल",
    help: "अपना हाल के हिसाब से जवाब चुनीं।",
    skip: "नतीजा देखीं",
    results: "रउरा नतीजा",
    potential: "संभावित योजना",
    more: "अउरी जानकारी चाहीं",
    none: "कवनो संभावित योजना ना मिलल",
    noneText: "रउरा जवाब से कवनो संभावित योजना ना मिलल। नीचे जाँचल योजना देखीं या अउरी जानकारी देके फेर कोशिश करीं।",
    again: "फेर से शुरू करीं",
    back: "← पीछे जाईं",
    benefit: "फायदा",
    conditions: "शर्त के जाँच",
    documents: "जरूरी कागज",
    application: "आवेदन कइसे करीं",
    website: "सरकारी वेबसाइट",
    sourceHeading: "योजना के जानकारी जाँचीं",
    sourceLink: "सरकारी स्रोत देखीं",
    sourceFallback: "नया पात्रता नियम, फायदा आ आवेदन के जानकारी खातिर सरकारी पोर्टल देखीं।",
    met: "शर्त पूरा लागत बा",
    unknown: "जाँच जरूरी बा",
    warning: "ई शुरुआती मिलान बा, सरकारी पात्रता के फैसला ना। अंतिम फैसला सरकार करी। सरकारी वेबसाइट पर जानकारी जाँचीं।",
    footer: "सरकारी साथी — सरकारी सुविधा के जानकारी आसान बनावे के पहल।",
    yes: "हाँ",
    no: "ना",
    unsure: "पता नइखे",
    state: "रउआ कवन राज्य में रहिला?",
    ageBand: "रउरा उमिर कतना बा?",
    gender: "आवेदक के हवे?",
    farmer: "का रउआ किसान बानी?",
    landRecord: "का जमीन या खेती के मान्य कागज बा?",
    pmExcluded: "का रउआ PM-KISAN के रोक वाली शर्त में आवत बानी?",
    poorHousehold: "का परिवार PMUY के गरीब परिवार वाली शर्त पूरा करेला?",
    existingLpg: "का परिवार में पहिले से LPG कनेक्शन बा?",
    bankAccount: "का बैंक या डाकघर में बचत खाता बा?",
    incomeTaxPayer: "का रउआ आयकर देले बानी?",
    notifiedCrop: "का रउरा फसल आ इलाका फसल बीमा के अधिसूचना में बा?",
    cropInterest: "का फसल में रउरा बीमा योग्य हित बा?",
    streetVendor: "का रउआ सड़क पर सामान बेचिला?",
    vendorProof: "का विक्रेता के पहचान या मान्य सिफारिश कागज बा?",
    govEmployee: "का रउआ स्थायी या रिटायर सरकारी कर्मचारी बानी आ नियमित वेतन या पेंशन पावेलीं?",
    unmarried: "का रउरा शादी नइखे भइल?",
    student: "का रउआ मान्यता प्राप्त स्कूल या कॉलेज में पढ़िला?",
    familyIncome: "का परिवार के आमदनी कन्याश्री के सीमा में बा?",
    stCategory: "का रउआ अनुसूचित जनजाति से बानी?",
    receivesPension: "का रउआ के पहिले से सरकारी पेंशन मिलेला?",
    otherGovHealthInsurance: "का रउरा परिवार के पहिले से कवनो अउरी सरकारी स्वास्थ्य बीमा योजना के लाभ मिलेला?",
    medicalAllowance: "का रउआ के चिकित्सा भत्ता मिलेला?",
    westBengal: "पश्चिम बंगाल",
    otherState: "दूसर राज्य",
    age13: "13–17 साल",
    age18: "18–19 साल",
    age20: "20–24 साल",
    age25: "25–40 साल",
    age41: "41–59 साल",
    age60: "ठीक 60 साल",
    age61: "61 साल या उससे ऊपर",
    woman: "महिला",
    man: "पुरुष",
    pass: "पूरा",
    unknownStatus: "अभी पता नइखे",
    fail: "शर्त पूरा नइखे लागत",
    error: "आवाज ना मिलल। फेर कोशिश करीं या लिखीं।",
    denied: "माइक के अनुमति नइखे मिलल। ब्राउजर सेटिंग में अनुमति दीं।",
    unsupported: "एह ब्राउजर में आवाज के सुविधा नइखे। लिख के बताईं।",
    empty: "पहिले अपना हाल बताईं।",
    detailsNote: "योजना के जानकारी आसानी खातिर अनुवाद कइल गइल बा। सही आ ताजा नियम खातिर सरकारी पोर्टल देखीं।",
    questionLimit: "ज्यादा से ज्यादा पाँच गो अउरी सवाल पूछल जाई।",
    potentialExplanation: "रउरा जवाब से जाँचल शर्त पूरा लागत बा। सरकारी जाँच अभी जरूरी बा।",
    moreExplanation: "कुछ जानकारी बाकी बा। बचल शर्त जाँचीं।",
    category: "सरकार",
    central: "केंद्र सरकार",
    stateGov: "पश्चिम बंगाल सरकार",
    resultCount: "मिलल योजना",
    excludedTitle: "दूसर जाँचल योजना",
    excludedDescription: "रउरा जानकारी के हिसाब से एह योजना के एक या अधिक शर्त नइखे मिलत। ई सरकारी तौर पर नामंजूर होखल ना ह।",
    excludedExplanation: "एक या अधिक जानल शर्त अभी रउरा जवाब से नइखे मिलत।",
    excludedCount: "अभी मेल नइखे",
    showExcluded: "जे योजना नइखे मिलत, ऊ देखीं",
    hideExcluded: "ना मिले वाली योजना छिपाईं",
    noPotential: "कवनो संभावित योजना ना मिलल। नीचे जाँचल योजना देख सकत बानी।",
    totalChecked: "कुल जाँचल योजना"
  }
};

// --------------------------------------------------
// PROFILE AND QUESTIONS
// --------------------------------------------------

const initialProfile = {
  state: null,
  ageBand: null,
  gender: null,
  farmer: null,
  landRecord: null,
  pmExcluded: null,
  poorHousehold: null,
  existingLpg: null,
  bankAccount: null,
  incomeTaxPayer: null,
  notifiedCrop: null,
  cropInterest: null,
  streetVendor: null,
  vendorProof: null,
  govEmployee: null,
  unmarried: null,
  student: null,
  familyIncome: null,
  stCategory: null,
  receivesPension: null,
  otherGovHealthInsurance: null,
  medicalAllowance: null
};

const fieldOrder = [
  "state",
  "ageBand",
  "gender",
  "farmer",
  "landRecord",
  "pmExcluded",
  "poorHousehold",
  "existingLpg",
  "bankAccount",
  "incomeTaxPayer",
  "notifiedCrop",
  "cropInterest",
  "streetVendor",
  "vendorProof",
  "govEmployee",
  "unmarried",
  "student",
  "familyIncome",
  "stCategory",
  "receivesPension",
  "otherGovHealthInsurance",
  "medicalAllowance"
];

const ageValues = [
  "13to17",
  "18to19",
  "20to24",
  "25to40",
  "41to59",
  "60only",
  "61plus"
];

function normalizeText(value) {
  return value
    .toLowerCase()
    .replace(/[.,!?।]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// --------------------------------------------------
// PROFILE DETECTION
// --------------------------------------------------

function detectProfile(text) {
  const value = normalizeText(text);
  const profile = { ...initialProfile };

  if (
    /west bengal|westbengal|পশ্চিমবঙ্গ|পশ্চিম বাংলা|पश्चिम बंगाल|बंगाल में/.test(value)
  ) {
    profile.state = "West Bengal";
  } else if (
    /another state|other state|অন্য রাজ্য|অন্যান্য রাজ্য|दूसरे राज्य|अन्य राज्य/.test(value)
  ) {
    profile.state = "Other";
  }

  // Supports English, Bengali, Hindi and Bhojpuri age formats.
  // Examples: "35 years old", "35-year-old", "বয়স 35",
  // "35 বছর", "उम्र 35", and "35 साल".

  const ageMatch = value.match(
    /(?:age(?:d)?|years? old|year-old|বছর বয়স|বয়স|বয়স|উমর|উम्र|उम्र|उमिर)\s*(?:is\s*)?(\d{1,2})|(\d{1,2})\s*(?:years? old|years?-old|বছর|साल|वर्ष)/i
  );

  if (ageMatch) {
    const age = Number(ageMatch[1] || ageMatch[2]);

    if (age >= 13 && age <= 17) profile.ageBand = "13to17";
    else if (age >= 18 && age <= 19) profile.ageBand = "18to19";
    else if (age >= 20 && age <= 24) profile.ageBand = "20to24";
    else if (age >= 25 && age <= 40) profile.ageBand = "25to40";
    else if (age >= 41 && age <= 59) profile.ageBand = "41to59";
    else if (age === 60) profile.ageBand = "60only";
    else if (age > 60 && age <= 120) profile.ageBand = "61plus";
  }

  if (
    /\b(woman|women|female|girl)\b/.test(value) ||
    /মহিলা|নারী|মেয়ে|মেয়ে|महिला/.test(value)
  ) {
    profile.gender = "woman";
  } else if (
    /\b(man|male|boy)\b/.test(value) ||
    /পুরুষ|ছেলে|आदमी|पुरुष/.test(value)
  ) {
    profile.gender = "man";
  }

  const notFarmer =
    /\b(not a farmer|not farmer|never farm|don't farm|do not farm|not farming)\b/.test(value) ||
    /কৃষক নই|কৃষক নন|চাষি নই|চাষ করি না|কৃষিকাজ করি না|किसान नहीं|खेती नहीं करता|खेती नहीं करती/.test(value);

  const isFarmer =
    /\b(farmer|farmers|farming|cultivator|agriculturist)\b/.test(value) ||
    /কৃষক|চাষি|চাষাবাদ|কৃষিকাজ|কৃষি করি|खेती करता|खेती करती|किसान|कृषि/.test(value);

  if (notFarmer) {
    profile.farmer = false;
  } else if (isFarmer) {
    profile.farmer = true;
  }

  if (
    /have land record|have land documents|own cultivable land|land papers|জমির কাগজ আছে|জমির রেকর্ড আছে|জমি আছে|खेती की जमीन है|जमीन के कागज हैं/.test(value)
  ) {
    profile.landRecord = true;
  } else if (
    /no land record|don't own land|do not own land|জমি নেই|জমির কাগজ নেই|जमीन नहीं है|जमीन के कागज नहीं/.test(value)
  ) {
    profile.landRecord = false;
  }

  if (
    /not a street vendor|not a vendor|not vending/.test(value) ||
    /রাস্তার বিক্রেতা নই|বিক্রেতা নই|हॉकर नहीं/.test(value)
  ) {
    profile.streetVendor = false;
  } else if (
    /\b(street vendor|hawker|roadside seller|street seller)\b/.test(value) ||
    /ফেরিওয়ালা|ফেরিওয়ালা|রাস্তার বিক্রেতা|হকার|ठेला लगाता|ठेला लगाती|हॉकर/.test(value)
  ) {
    profile.streetVendor = true;
  }

  if (
    /not married|unmarried|single/.test(value) ||
    /অবিবাহিত|বিয়ে হয়নি|বিয়ে হয়নি|अविवाहित|शादी नहीं हुई/.test(value)
  ) {
    profile.unmarried = true;
  } else if (
    /\bmarried\b/.test(value) ||
    /বিবাহিত|বিয়ে হয়েছে|बिवाहित|शादी हुई/.test(value)
  ) {
    profile.unmarried = false;
  }

  if (
    /not a student|not studying|do not study/.test(value) ||
    /ছাত্র নই|ছাত্রী নই|পড়াশোনা করি না|पढ़ाई नहीं करता|पढ़ाई नहीं करती/.test(value)
  ) {
    profile.student = false;
  } else if (
    /\b(student|studying|college|school|university)\b/.test(value) ||
    /ছাত্র|ছাত্রী|পড়াশোনা|পড়াশোনা|স্কুলে পড়ি|কলেজে পড়ি|विद्यार्थी|पढ़ाई|कॉलेज|स्कूल/.test(value)
  ) {
    profile.student = true;
  }

  return profile;
}

// --------------------------------------------------
// QUESTION OPTIONS
// --------------------------------------------------

function questionOptions(field, t) {
  if (field === "state") {
    return [
      { value: "West Bengal", label: t.westBengal },
      { value: "Other", label: t.otherState }
    ];
  }

  if (field === "ageBand") {
    return ageValues.map((value, index) => ({
      value,
      label: [
        t.age13,
        t.age18,
        t.age20,
        t.age25,
        t.age41,
        t.age60,
        t.age61
      ][index]
    }));
  }

  if (field === "gender") {
    return [
      { value: "woman", label: t.woman },
      { value: "man", label: t.man }
    ];
  }

  return [
    { value: true, label: t.yes },
    { value: false, label: t.no },
    { value: null, label: t.unsure }
  ];
}

// --------------------------------------------------
// SCHEME CARD
// --------------------------------------------------

function SchemeCard({ scheme, t, language }) {
  const localized =
    schemeTranslations[scheme.id]?.[language] || scheme;

  const governmentLabel =
    scheme.government === "Central Government"
      ? t.central
      : t.stateGov;

  const isExcluded = scheme.status === "not-eligible";

  let statusLabel = t.more;
  let explanation = t.moreExplanation;

  if (scheme.status === "potential") {
    statusLabel = t.potential;
    explanation = t.potentialExplanation;
  } else if (isExcluded) {
    statusLabel = t.excludedCount;
    explanation = t.excludedExplanation;
  }

  return (
    <article className="scheme-card">
      <div className="scheme-card-top">
        <span className="scheme-category">
          {governmentLabel}
        </span>

        <span className={`scheme-status status-${scheme.status}`}>
          {statusLabel}
        </span>
      </div>

      <h3>{localized.name || scheme.name}</h3>

      <h4>{t.benefit}</h4>

      <p className="scheme-benefit">
        {localized.benefit || scheme.benefit}
      </p>

      <p className="scheme-detail">
        {localized.description || scheme.description}
      </p>

      <p className="scheme-detail">
        {explanation}
      </p>

      <h4>{t.conditions}</h4>

      <EligibilityBreakdown
        checks={scheme.checks || []}
        language={language}
      />

      <h4>{t.documents}</h4>

      <ul>
        {(localized.documents || scheme.documents || []).map(
          (item, index) => (
            <li key={`${scheme.id}-document-${index}`}>
              {item}
            </li>
          )
        )}
      </ul>

      <h4>{t.application}</h4>

      <p className="application-text">
        {localized.application || scheme.application}
      </p>

      {scheme.url && (
        <a
          className="official-link"
          href={scheme.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t.website} ↗
        </a>
      )}

      {scheme.sourceUrl && (
        <div className="official-source-section">
          <h4>{t.sourceHeading}</h4>

          <p className="scheme-detail">
            {scheme.sourceNote || t.sourceFallback}
          </p>

          <a
            className="official-link"
            href={scheme.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {scheme.sourceName || t.sourceLink} ↗
          </a>
        </div>
      )}
    </article>
  );
}

// --------------------------------------------------
// MAIN APP
// --------------------------------------------------

export default function App() {
  const [language, setLanguage] = useState("bn");
  const [phase, setPhase] = useState("welcome");
  const [text, setText] = useState("");
  const [profile, setProfile] = useState(initialProfile);
  const [questionList, setQuestionList] = useState([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [askedFields, setAskedFields] = useState([]);
  const [listening, setListening] = useState(false);
  const [voiceError, setVoiceError] = useState("");
  const [history, setHistory] = useState([]);

  const recognitionRef = useRef(null);
  const shouldListenRef = useRef(false);
  const restartTimerRef = useRef(null);

  const t = languages[language];

  const results = findEligibleSchemes(profile);
  const excluded = getExcludedSchemes(profile);

  const potential = results.filter(
    (scheme) => scheme.status === "potential"
  );

  const moreInfo = results.filter(
    (scheme) => scheme.status === "more-info"
  );

  const totalChecked = results.length + excluded.length;

  useEffect(() => {
    return () => {
      shouldListenRef.current = false;
      window.clearTimeout(restartTimerRef.current);

      try {
        recognitionRef.current?.stop();
      } catch {
        // Recognition may already be stopped.
      }
    };
  }, []);

  function stopListening() {
    shouldListenRef.current = false;
    window.clearTimeout(restartTimerRef.current);

    try {
      recognitionRef.current?.stop();
    } catch {
      // Recognition may already be stopped.
    }

    setListening(false);
  }

  function handleLanguageChange(event) {
    stopListening();
    setVoiceError("");
    setLanguage(event.target.value);
  }

  // ------------------------------------------------
  // VOICE RECOGNITION
  // ------------------------------------------------

  function startListening() {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceError(t.unsupported);
      return;
    }

    if (shouldListenRef.current) {
      stopListening();
      return;
    }

    shouldListenRef.current = true;
    setVoiceError("");

    function createRecognition() {
      if (!shouldListenRef.current) return;

      const recognition = new SpeechRecognition();

      recognition.lang = {
        en: "en-IN",
        bn: "bn-IN",
        hi: "hi-IN",
        bho: "hi-IN"
      }[language];

      recognition.continuous = true;
      recognition.interimResults = true;

      recognition.onstart = () => {
        setListening(true);
      };

      recognition.onresult = (event) => {
        let finalText = "";

        for (
          let i = event.resultIndex;
          i < event.results.length;
          i++
        ) {
          if (event.results[i].isFinal) {
            finalText += event.results[i][0].transcript + " ";
          }
        }

        if (finalText.trim()) {
          setText((previous) =>
            `${previous} ${finalText}`.trim()
          );
        }
      };

      recognition.onerror = (event) => {
        if (
          [
            "not-allowed",
            "service-not-allowed",
            "audio-capture"
          ].includes(event.error)
        ) {
          shouldListenRef.current = false;
          window.clearTimeout(restartTimerRef.current);
          setListening(false);

          setVoiceError(
            event.error === "not-allowed"
              ? t.denied
              : t.error
          );
        }
      };

      recognition.onend = () => {
        if (shouldListenRef.current) {
          window.clearTimeout(restartTimerRef.current);

          restartTimerRef.current = window.setTimeout(() => {
            if (shouldListenRef.current) {
              createRecognition();
            }
          }, 500);
        } else {
          setListening(false);
        }
      };

      recognitionRef.current = recognition;

      try {
        recognition.start();
      } catch {
        if (shouldListenRef.current) {
          restartTimerRef.current = window.setTimeout(
            createRecognition,
            800
          );
        }
      }
    }

    createRecognition();
  }

  // ------------------------------------------------
  // BACK NAVIGATION
  // ------------------------------------------------

  // Remember the current screen before moving forward.
  function saveStep() {
    setHistory((previous) => [
      ...previous,
      { phase, profile, questionList, questionIndex, askedFields }
    ]);
  }

  function goBack() {
    const last = history[history.length - 1];

    if (!last) return;

    setPhase(last.phase);
    setProfile(last.profile);
    setQuestionList(last.questionList);
    setQuestionIndex(last.questionIndex);
    setAskedFields(last.askedFields);
    setHistory(history.slice(0, -1));
    setVoiceError("");
  }

  function showResults() {
    saveStep();
    setPhase("results");
  }

  // ------------------------------------------------
  // START SEARCH
  // ------------------------------------------------

  function beginSearch() {
    if (!text.trim()) {
      setVoiceError(t.empty);
      return;
    }

    stopListening();
    saveStep();

    const detected = detectProfile(text);

    const updatedProfile = {
      ...profile,
      ...Object.fromEntries(
        Object.entries(detected).filter(
          ([, value]) => value !== null && value !== undefined
        )
      )
    };

    setProfile(updatedProfile);

    const missing = getMissingFields(updatedProfile);

    const selectedQuestions = missing
      .filter((field) => {
        return (
          fieldOrder.includes(field) &&
          updatedProfile[field] === null
        );
      })
      .slice(0, 5);

    setAskedFields([]);
    setQuestionList(selectedQuestions);
    setQuestionIndex(0);
    setVoiceError("");

    setPhase(
      selectedQuestions.length > 0
        ? "questions"
        : "results"
    );
  }

  // ------------------------------------------------
  // DYNAMIC FOLLOW-UP QUESTIONS
  // ------------------------------------------------

  function answerQuestion(value) {
    const field = questionList[questionIndex];

    if (!field) return;

    saveStep();

    const updatedProfile = {
      ...profile,
      [field]: value
    };

    setProfile(updatedProfile);

    const updatedAskedFields = [
      ...askedFields,
      field
    ];

    setAskedFields(updatedAskedFields);

    const remainingSlots = 5 - updatedAskedFields.length;

    if (remainingSlots <= 0) {
      setPhase("results");
      return;
    }

    const missing = getMissingFields(updatedProfile);

    const nextQuestions = missing
      .filter((nextField) => {
        return (
          fieldOrder.includes(nextField) &&
          updatedProfile[nextField] === null &&
          !updatedAskedFields.includes(nextField)
        );
      })
      .slice(0, remainingSlots);

    if (nextQuestions.length === 0) {
      setQuestionList([
        ...questionList.slice(0, questionIndex + 1)
      ]);
      setPhase("results");
      return;
    }

    const updatedQuestionList = [
      ...questionList.slice(0, questionIndex + 1),
      ...nextQuestions
    ];

    setQuestionList(updatedQuestionList);
    setQuestionIndex(questionIndex + 1);
  }

  // ------------------------------------------------
  // RESTART
  // ------------------------------------------------

  function restart() {
    stopListening();

    setPhase("welcome");
    setText("");
    setProfile({ ...initialProfile });
    setQuestionList([]);
    setQuestionIndex(0);
    setAskedFields([]);
    setHistory([]);
    setVoiceError("");
  }

  // ------------------------------------------------
  // RENDER
  // ------------------------------------------------

  return (
    <div className="app-container">
      <header className="navbar">
        <div className="brand">
          <div className="brand-icon">SS</div>

          <div className="brand-text">
            <strong>Sarkari Saathi</strong>
            <span>{t.tagline}</span>
          </div>
        </div>

        <select
          className="language-selector"
          value={language}
          onChange={handleLanguageChange}
          aria-label="Choose language"
        >
          {Object.entries(languages).map(([code, item]) => (
            <option value={code} key={code}>
              {item.name}
            </option>
          ))}
        </select>
      </header>

      <main className="main-content">
        <section className="hero-section">
          <div className="status-label">
            <span className="status-dot" />
            SARKARI SAATHI
          </div>

          <h1>{t.heading}</h1>

          <p className="hero-description">
            {t.intro}
          </p>
        </section>

        {/* WELCOME SCREEN */}

        {phase === "welcome" && (
          <section className="conversation-card">
            <h2>{t.about}</h2>

            <textarea
              value={text}
              onChange={(event) => setText(event.target.value)}
              placeholder={t.placeholder}
              rows={5}
            />

            {/* DEMO PROFILES */}

            <DemoProfiles
              language={language}
              onSelect={(sample) => {
                setText(sample);
                setVoiceError("");
                stopListening();
              }}
            />

            <div className="voice-section">
              <button
                className={`microphone-button ${
                  listening ? "listening" : ""
                }`}
                onClick={startListening}
                type="button"
              >
                {listening ? t.stop : t.voice}
              </button>

              <span className="voice-hint">
                {listening ? t.listening : ""}
              </span>
            </div>

            {language === "bho" && (
              <p className="privacy-note">
                {t.voiceFallback}
              </p>
            )}

            <p className="privacy-note">
              {t.voicePrivacy}
            </p>

            {voiceError && (
              <p className="important-note">
                {voiceError}
              </p>
            )}

            <button
              className="continue-button"
              onClick={beginSearch}
              type="button"
            >
              {t.find}
            </button>

            <p className="privacy-note">
              {t.privacy}
            </p>
          </section>
        )}

        {/* FOLLOW-UP QUESTIONS */}

        {phase === "questions" && (
          <section className="conversation-card">
            <button
              className="text-button"
              onClick={goBack}
              type="button"
            >
              {t.back}
            </button>

            <div className="progress-area">
              <div className="progress-heading">
                <span>{t.question}</span>

                <span>
                  {t.progress} {askedFields.length + 1} / 5
                </span>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{
                    width: `${
                      ((askedFields.length + 1) / 5) * 100
                    }%`
                  }}
                />
              </div>
            </div>

            <h2>
              {t[questionList[questionIndex]]}
            </h2>

            <p>{t.help}</p>

            <div className="answer-options">
              {questionOptions(
                questionList[questionIndex],
                t
              ).map((option) => (
                <button
                  className="answer-option"
                  key={String(option.value)}
                  onClick={() => answerQuestion(option.value)}
                  type="button"
                >
                  {option.label}
                </button>
              ))}
            </div>

            <p className="privacy-note">
              {t.questionLimit}
            </p>

            <button
              className="text-button"
              onClick={showResults}
              type="button"
            >
              {t.skip}
            </button>
          </section>
        )}

        {/* RESULTS */}

        {phase === "results" && (
          <section className="results-section">
            <div className="results-intro">
              <h2>{t.results}</h2>

              <p>{t.warning}</p>

              <button
                className="text-button"
                onClick={goBack}
                type="button"
                style={{ marginRight: "20px" }}
              >
                {t.back}
              </button>

              <button
                className="text-button"
                onClick={restart}
                type="button"
              >
                {t.again}
              </button>
            </div>

            {/* RESULTS SUMMARY */}

            <div className="conversation-card results-summary">
              <h3>{t.resultCount}</h3>

              <div className="eligibility-summary">
                <span className="matched">
                  ✓ {t.potential}: {potential.length}
                </span>

                <span className="needs-info">
                  ? {t.more}: {moreInfo.length}
                </span>

                <span className="not-matched">
                  × {t.excludedCount}: {excluded.length}
                </span>
              </div>

              <p className="privacy-note">
                {t.totalChecked}: {totalChecked}
              </p>
            </div>

            {/* POTENTIAL MATCHES */}

            {potential.length > 0 && (
              <div className="result-group">
                <h3>
                  {t.potential} ({potential.length})
                </h3>

                {potential.map((scheme) => (
                  <SchemeCard
                    key={scheme.id}
                    scheme={scheme}
                    t={t}
                    language={language}
                  />
                ))}
              </div>
            )}

            {/* MORE INFORMATION NEEDED */}

            {moreInfo.length > 0 && (
              <div className="result-group">
                <h3>
                  {t.more} ({moreInfo.length})
                </h3>

                {moreInfo.map((scheme) => (
                  <SchemeCard
                    key={scheme.id}
                    scheme={scheme}
                    t={t}
                    language={language}
                  />
                ))}
              </div>
            )}

            {/* NO POTENTIAL MATCHES */}

            {results.length === 0 && (
              <div className="conversation-card">
                <h2>{t.none}</h2>

                <p>{t.noneText}</p>

                <button
                  className="continue-button"
                  onClick={restart}
                  type="button"
                >
                  {t.again}
                </button>
              </div>
            )}

            {/* EXCLUDED SCHEMES */}

            {excluded.length > 0 && (
              <details className="excluded-schemes">
                <summary>
                  {t.showExcluded} ({excluded.length})
                </summary>

                <p className="privacy-note">
                  {t.excludedDescription}
                </p>

                <div className="result-group">
                  <h3>
                    {t.excludedTitle} ({excluded.length})
                  </h3>

                  {excluded.map((scheme) => (
                    <SchemeCard
                      key={scheme.id}
                      scheme={scheme}
                      t={t}
                      language={language}
                    />
                  ))}
                </div>
              </details>
            )}

            <p className="privacy-note">
              {t.detailsNote}
            </p>
          </section>
        )}
      </main>

      <footer className="app-footer">
        <p>{t.footer}</p>
      </footer>
    </div>
  );
}
