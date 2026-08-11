import { Language } from '../types/agri';

export interface TranslationSet {
  appName: string;
  tagline: string;
  heroHeadline: string;
  heroSubtitle: string;
  btnAnalyzeCrop: string;
  btnViewDashboard: string;
  btnStartDemo: string;
  demoModeActive: string;
  liveMode: string;
  
  // Navigation
  navLanding: string;
  navDashboard: string;
  navDoctor: string;
  navWeather: string;
  navRisk: string;
  navCrops: string;
  navHistory: string;
  navAssistant: string;
  navExpert: string;

  // Highlight Cards
  cardDiagnosisTitle: string;
  cardDiagnosisDesc: string;
  cardWeatherTitle: string;
  cardWeatherDesc: string;
  cardLocationTitle: string;
  cardLocationDesc: string;
  cardFarmerTitle: string;
  cardFarmerDesc: string;

  // How it works
  howItWorksTitle: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;
  step4Title: string;
  step4Desc: string;

  // AI Crop Doctor
  doctorTitle: string;
  doctorSubtitle: string;
  dropzoneTitle: string;
  dropzoneSubtitle: string;
  orSelectDemo: string;
  btnAnalyze: string;
  btnRemove: string;
  btnCamera: string;
  
  // Scanning animation steps
  scanStep1: string;
  scanStep2: string;
  scanStep3: string;
  scanStep4: string;

  // Results
  resultCrop: string;
  resultDetectedIssue: string;
  resultConfidence: string;
  resultSeverity: string;
  resultSymptoms: string;
  resultImmediateActions: string;
  resultOrganicTreatment: string;
  resultChemicalTreatment: string;
  safetyDisclaimer: string;
  confidenceBreakdown: string;
  healthScore: string;

  // Weather & Action Window
  weatherTitle: string;
  bestActionWindow: string;
  actionWindowReason: string;
  weatherRisk: string;
  humidity: string;
  rainProbability: string;
  windSpeed: string;
  temp: string;

  // Assistant & Expert
  assistantTitle: string;
  assistantSubtitle: string;
  expertTitle: string;
  expertSubtitle: string;
  btnRequestExpert: string;
  btnShareDiagnosis: string;
  btnPrintAdvisory: string;

  // Severity labels
  low: string;
  moderate: string;
  high: string;
}

export const translations: Record<Language, TranslationSet> = {
  en: {
    appName: "AgriShield AI",
    tagline: "Smart farming decisions, powered by AI.",
    heroHeadline: "Protect Your Crops. Predict Problems. Grow Smarter.",
    heroSubtitle: "AI-powered crop diagnosis and weather-aware agricultural guidance for farmers.",
    btnAnalyzeCrop: "Analyze My Crop",
    btnViewDashboard: "View Dashboard",
    btnStartDemo: "🚀 Start Demo",
    demoModeActive: "Demo Mode Active (Simulated Data)",
    liveMode: "Live Sensor & Weather Sync",

    navLanding: "Home",
    navDashboard: "Dashboard",
    navDoctor: "AI Crop Doctor",
    navWeather: "Weather Intelligence",
    navRisk: "Crop Risk Monitor",
    navCrops: "My Crops",
    navHistory: "Analysis History",
    navAssistant: "AgriShield Assistant",
    navExpert: "Expert Help",

    cardDiagnosisTitle: "🌱 AI Crop Diagnosis",
    cardDiagnosisDesc: "Instant leaf pattern recognition to pinpoint diseases and nutrient flaws.",
    cardWeatherTitle: "🌦️ Weather-Aware Advice",
    cardWeatherDesc: "Combines 7-day weather predictions with treatment scheduling.",
    cardLocationTitle: "📍 Location Guidance",
    cardLocationDesc: "Micro-climate insights tailored to your exact district & soil zone.",
    cardFarmerTitle: "🧑‍🌾 Farmer Recommendations",
    cardFarmerDesc: "Simple, safe, actionable instructions without technical jargon.",

    howItWorksTitle: "How AgriShield AI Works",
    step1Title: "1. Upload Crop Photo",
    step1Desc: "Take a clear picture of affected leaves or stems with your mobile phone.",
    step2Title: "2. AI Detects Problem",
    step2Desc: "Deep vision models identify specific fungal, bacterial, or pest issues.",
    step3Title: "3. Weather & Location Analysis",
    step3Desc: "Evaluates current humidity, rain forecast, and wind speed at your farm.",
    step4Title: "4. Get Actionable Advisory",
    step4Desc: "Receive safety-first treatment steps and the safest time window to act.",

    doctorTitle: "AI Crop Doctor",
    doctorSubtitle: "Upload a photo of your crop or diseased leaf to get an instant preliminary diagnosis.",
    dropzoneTitle: "Drag & Drop crop image here",
    dropzoneSubtitle: "Supports JPG, PNG, WEBP (Max 10MB) or click to browse",
    orSelectDemo: "Or select a pre-loaded hackathon demo leaf image:",
    btnAnalyze: "Analyze Crop",
    btnRemove: "Remove Image",
    btnCamera: "Use Camera",

    scanStep1: "Analyzing leaf patterns and visual lesions...",
    scanStep2: "Checking disease characteristics against agricultural database...",
    scanStep3: "Evaluating local weather vectors and crop health...",
    scanStep4: "Preparing custom actionable farmer advisory...",

    resultCrop: "Crop",
    resultDetectedIssue: "Detected Issue",
    resultConfidence: "AI Confidence",
    resultSeverity: "Severity",
    resultSymptoms: "Symptoms Detected",
    resultImmediateActions: "Immediate Actions Required",
    resultOrganicTreatment: "Organic / Low-Risk Options",
    resultChemicalTreatment: "Chemical Treatment Protocol",
    safetyDisclaimer: "AI diagnosis is preliminary. Confirm serious crop diseases with a qualified local agricultural officer or agronomist before applying chemical sprays.",
    confidenceBreakdown: "AI Feature Analysis",
    healthScore: "Crop Health Index",

    weatherTitle: "Weather Intelligence",
    bestActionWindow: "Best Time to Act (Recommended Action Window)",
    actionWindowReason: "Suitable Window Reasoning",
    weatherRisk: "Weather Risk Assessment",
    humidity: "Humidity",
    rainProbability: "Rain Probability",
    windSpeed: "Wind Speed",
    temp: "Temperature",

    assistantTitle: "AgriShield Assistant",
    assistantSubtitle: "Ask anything about crop care, weather timing, and field protection.",
    expertTitle: "Need Expert Help?",
    expertSubtitle: "Connect directly with local agronomists and agricultural extension officers.",
    btnRequestExpert: "Request Expert Review",
    btnShareDiagnosis: "Share Advisory",
    btnPrintAdvisory: "Print / Save PDF Advisory",

    low: "Low",
    moderate: "Moderate",
    high: "High"
  },

  te: {
    appName: "ఆగ్రిషీల్డ్ AI",
    tagline: "AI శక్త్యంతో తెలివైన వ్యవసాయ నిర్ణయాలు.",
    heroHeadline: "మీ పంటలను రక్షించండి. సమస్యలను ఊహించండి. తెలివిగా పంటలు పండించండి.",
    heroSubtitle: "రైతుల కోసం AI ఆధారిత పంట వ్యాధి నిర్ధారణ మరియు వాతావరణ ఆధారిత సలహాలు.",
    btnAnalyzeCrop: "నా పంటను పరిశీలించు",
    btnViewDashboard: "డాష్‌బోర్డ్ చూడండి",
    btnStartDemo: "🚀 డెమో ప్రారంభించు",
    demoModeActive: "డెమో మోడ్ యాక్టివ్ (నమూనా సమాచారం)",
    liveMode: "లైవ్ సెన్సార్ & వాతావరణ సమకాలీకరణ",

    navLanding: "హోమ్",
    navDashboard: "డాష్‌బోర్డ్",
    navDoctor: "AI క్రాప్ డాక్టర్",
    navWeather: "వాతావరణ సమాచారం",
    navRisk: "పంట ముప్పు పర్యవేక్షణ",
    navCrops: "నా పంటలు",
    navHistory: "పరిశీలన చరిత్ర",
    navAssistant: "ఆగ్రిషీల్డ్ అసిస్టెంట్",
    navExpert: "నిపుణుల సహాయం",

    cardDiagnosisTitle: "🌱 AI పంట నిర్ధారణ",
    cardDiagnosisDesc: "ఆకుల ఆకారాన్ని విశ్లేషించి వ్యాధులను నిమిషాల్లో గుర్తిస్తుంది.",
    cardWeatherTitle: "🌦️ వాతావరణ సలహాలు",
    cardWeatherDesc: "7 రోజుల వాతావరణ అంచనాలతో మందుల పిచికారీ సమయాన్ని సూచిస్తుంది.",
    cardLocationTitle: "📍 ప్రాంతీయ మార్గదర్శకత్వం",
    cardLocationDesc: "మీ జిల్లా మరియు నేల స్వభావానికి తగిన సూచనలు.",
    cardFarmerTitle: "🧑‍🌾 రైతుకు సులభమైన సిఫార్సులు",
    cardFarmerDesc: "సాంకేతిక పరిభాష లేకుండా సరళమైన, సురక్షితమైన సూచనలు.",

    howItWorksTitle: "ఆగ్రిషీల్డ్ AI ఎలా పనిచేస్తుంది",
    step1Title: "1. పంట ఫోటో అప్‌లోడ్ చేయండి",
    step1Desc: "వ్యాధి సోకిన ఆకు లేదా మొక్క ఫోటోను మీ ఫోన్ నుండి తీయండి.",
    step2Title: "2. AI సమస్యను గుర్తిస్తుంది",
    step2Desc: "శిలీంధ్ర, బాక్టీరియల్ లేదా పురుగుల ముప్పును AI విశ్లేషిస్తుంది.",
    step3Title: "3. వాతావరణ & ప్రాంత విశ్లేషణ",
    step3Desc: "మీ పొలంలో తేమ, వర్షసూచన మరియు గాలి వేగాన్ని తనిఖీ చేస్తుంది.",
    step4Title: "4. పని చేయడానికి సరైన సమయం పొందు",
    step4Desc: "మందుల వాడకానికి అత్యంత సురక్షితమైన సమయం మరియు చర్యలను తెలుసుకోండి.",

    doctorTitle: "AI క్రాప్ డాక్టర్",
    doctorSubtitle: "తక్షణ వ్యాధి నిర్ధారణ కోసం మీ పంట లేదా ఆకు ఫోటోను ఇక్కడ అప్‌లోడ్ చేయండి.",
    dropzoneTitle: "పంట ఆకు ఫోటోను ఇక్కడ డ్రాప్ చేయండి",
    dropzoneSubtitle: "JPG, PNG, WEBP ఫైళ్లకు మద్దతు ఇస్తుంది (గరిష్టంగా 10MB)",
    orSelectDemo: "లేదా హ్యాకథాన్ డెమో కోసం ఈ నమూనా ఆకు ఫోటోను ఎంచుకోండి:",
    btnAnalyze: "పంటను పరిశీలించు (Analyze)",
    btnRemove: "ఫోటో తొలగించు",
    btnCamera: "కెమెరా ఉపయోగించు",

    scanStep1: "ఆకు మచ్చలు మరియు రూపాన్ని విశ్లేషిస్తోంది...",
    scanStep2: "వ్యవసాయ డేటాబేస్‌తో వ్యాధి లక్షణాలను పోలుస్తోంది...",
    scanStep3: "స్థానిక వాతావరణం మరియు పంట ఆరోగ్యాన్ని తనిఖీ చేస్తోంది...",
    scanStep4: "రైతు సలహా పత్రాన్ని సిద్ధం చేస్తోంది...",

    resultCrop: "పంట",
    resultDetectedIssue: "గుర్తించిన వ్యాధి / సమస్య",
    resultConfidence: "AI నమ్మకం శాతం",
    resultSeverity: "తీవ్రత స్థాయి",
    resultSymptoms: "గుర్తించిన లక్షణాలు",
    resultImmediateActions: "వెంటనే తీసుకోవాల్సిన చర్యలు",
    resultOrganicTreatment: "సేంద్రీయ / తక్కువ ప్రమాద నివారణలు",
    resultChemicalTreatment: "రసాయన మందుల నివారణ",
    safetyDisclaimer: "ముఖ్యమైన గమనిక: AI నిర్ధారణ ప్రాథమికమైనది. రసాయన మందులు వాడే ముందు స్థానిక వ్యవసాయాధికారి లేదా నిపుణుడిని సంప్రదించండి.",
    confidenceBreakdown: "AI శోధన విశ్లేషణ",
    healthScore: "పంట ఆరోగ్య సూచిక",

    weatherTitle: "వాతావరణ సమాచారం",
    bestActionWindow: "చర్యలు తీసుకోవడానికి ఉత్తమ సమయం",
    actionWindowReason: "ఈ సమయం ఎందుకు అనుకూలం?",
    weatherRisk: "వాతావరణ ముప్పు అంచనా",
    humidity: "గాలిలో తేమ",
    rainProbability: "వర్షం పడే అవకాశం",
    windSpeed: "గాలి వేగం",
    temp: "ఉష్ణోగ్రత",

    assistantTitle: "ఆగ్రిషీల్డ్ అసిస్టెంట్",
    assistantSubtitle: "పంట సంరక్షణ, మందుల పిచికారీ సమయం గురించి ఏమైనా అడగండి.",
    expertTitle: "నిపుణుల సాయం కావాలా?",
    expertSubtitle: "స్థానిక వ్యవసాయ అధికారులు మరియు అగ్రానమిస్టులతో నేరుగా కనెక్ట్ అవ్వండి.",
    btnRequestExpert: "నిపుణుల సమీక్షను కోరండి",
    btnShareDiagnosis: "సలహాను షేర్ చేయండి",
    btnPrintAdvisory: "పిడిఎఫ్ ప్రింట్ చేయండి",

    low: "తక్కువ",
    moderate: "మధ్యస్థం",
    high: "ఎక్కువ"
  },

  hi: {
    appName: "एग्रीशील्ड AI",
    tagline: "स्मार्ट खेती के फैसले, AI की शक्ति के साथ।",
    heroHeadline: "अपनी फसलों की सुरक्षा करें। समस्याओं का अनुमान लगाएं। समझदारी से उगाएं।",
    heroSubtitle: "किसानों के लिए AI-संचालित फसल निदान और मौसम-आधारित कृषि मार्गदर्शन।",
    btnAnalyzeCrop: "मेरी फसल की जांच करें",
    btnViewDashboard: "डैशबोर्ड देखें",
    btnStartDemo: "🚀 डेमो शुरू करें",
    demoModeActive: "डेमो मोड सक्रिय (सिम्युलेटेड डेटा)",
    liveMode: "लाइव सेंसर और मौसम सिंक",

    navLanding: "होम",
    navDashboard: "डैशबोर्ड",
    navDoctor: "AI क्रॉप डॉक्टर",
    navWeather: "मौसम बुद्धिमत्ता",
    navRisk: "फसल जोखिम मॉनिटर",
    navCrops: "मेरी फसलें",
    navHistory: "जांच इतिहास",
    navAssistant: "एग्रीशील्ड सहायक",
    navExpert: "विशेषज्ञ सहायता",

    cardDiagnosisTitle: "🌱 AI फसल निदान",
    cardDiagnosisDesc: "पत्तियों के पैटर्न से बीमारियों और पोषक तत्वों की कमी को तुरंत पहचानें।",
    cardWeatherTitle: "🌦️ मौसम-अनुकूल सलाह",
    cardWeatherDesc: "7 दिनों के मौसम पूर्वानुमान के साथ दवा छिड़काव का सही समय जानें।",
    cardLocationTitle: "📍 स्थान-आधारित मार्गदर्शन",
    cardLocationDesc: "आपके जिले और मिट्टी के अनुकूल सूक्ष्म-जलवायु सलाह।",
    cardFarmerTitle: "🧑‍🌾 किसान-अनुकूल सिफारिशें",
    cardFarmerDesc: "बिना किसी कठिन तकनीकी शब्दों के सरल, सुरक्षित और व्यावहारिक निर्देश।",

    howItWorksTitle: "एग्रीशील्ड AI कैसे काम करता है",
    step1Title: "1. फसल की फोटो अपलोड करें",
    step1Desc: "अपने मोबाइल से प्रभावित पत्तियों या तनों की स्पष्ट तस्वीर लें।",
    step2Title: "2. AI समस्या की पहचान करता है",
    step2Desc: "डीप विज़न मॉडल फंगल, बैक्टीरियल या कीट समस्याओं की पहचान करते हैं।",
    step3Title: "3. मौसम और स्थान विश्लेषण",
    step3Desc: "आपके खेत में वर्तमान आर्द्रता, वर्षा पूर्वानुमान और हवा की गति का मूल्यांकन करता है।",
    step4Title: "4. कार्य योग्य सलाह प्राप्त करें",
    step4Desc: "सुरक्षा-प्रथम उपचार चरण और कार्य करने के लिए सबसे सुरक्षित समय सीमा प्राप्त करें।",

    doctorTitle: "AI क्रॉप डॉक्टर",
    doctorSubtitle: "त्वरित प्रारंभिक निदान प्राप्त करने के लिए अपनी फसल या रोगग्रस्त पत्ती की फोटो अपलोड करें।",
    dropzoneTitle: "अपनी फसल की फोटो यहाँ खींचकर लाएँ",
    dropzoneSubtitle: "JPG, PNG, WEBP (अधिकतम 10MB) का समर्थन करता है या अपलोड करने के लिए क्लिक करें",
    orSelectDemo: "या हैकाथॉन डेमो के लिए इस नमूना पत्ती की फोटो चुनें:",
    btnAnalyze: "फसल की जांच करें (Analyze)",
    btnRemove: "फोटो हटाएं",
    btnCamera: "कैमरा उपयोग करें",

    scanStep1: "पत्ती के पैटर्न और विज़ुअल निशानों का विश्लेषण जारी है...",
    scanStep2: "कृषि डेटाबेस के साथ बीमारी के लक्षणों का मिलान किया जा रहा है...",
    scanStep3: "स्थानीय मौसम और फसल स्वास्थ्य की जांच हो रही है...",
    scanStep4: "किसान सलाह पत्र तैयार किया जा रहा है...",

    resultCrop: "फसल",
    resultDetectedIssue: "पहचानी गई समस्या",
    resultConfidence: "AI आत्मविश्वास",
    resultSeverity: "गंभीरता का स्तर",
    resultSymptoms: "पहचाने गए लक्षण",
    resultImmediateActions: "तत्काल आवश्यक कदम",
    resultOrganicTreatment: "जैविक / कम जोखिम वाले उपाय",
    resultChemicalTreatment: "रासायनिक उपचार प्रोटोकॉल",
    safetyDisclaimer: "महत्वपूर्ण: AI निदान प्रारंभिक है। रासायनिक दवाओं के उपयोग से पहले कृषि अधिकारी से पुष्टि अवश्य करें।",
    confidenceBreakdown: "AI फीचर विश्लेषण",
    healthScore: "फसल स्वास्थ्य सूचकांक",

    weatherTitle: "मौसम बुद्धिमत्ता",
    bestActionWindow: "कार्य करने का सर्वोत्तम समय",
    actionWindowReason: "उपयुक्त समय का कारण",
    weatherRisk: "मौसम जोखिम मूल्यांकन",
    humidity: "आर्द्रता (नमी)",
    rainProbability: "बारिश की संभावना",
    windSpeed: "हवा की गति",
    temp: "तापमान",

    assistantTitle: "एग्रीशील्ड सहायक",
    assistantSubtitle: "फसल देखभाल, दवा छिड़काव के समय के बारे में कुछ भी पूछें।",
    expertTitle: "विशेषज्ञ सहायता चाहिए?",
    expertSubtitle: "स्थानीय कृषि अधिकारियों और विशेषज्ञों से सीधे जुड़ें।",
    btnRequestExpert: "विशेषज्ञ समीक्षा का अनुरोध करें",
    btnShareDiagnosis: "सलाह साझा करें",
    btnPrintAdvisory: "प्रिंट / PDF डाउनलोड करें",

    low: "कम",
    moderate: "मध्यम",
    high: "उच्च"
  }
};
