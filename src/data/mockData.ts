import { CropDiagnosis, WeatherInfo, CropItem, DiseaseRiskItem, DemoScenario, SmartAlert } from '../types/agri';

export const DEMO_SCENARIOS: DemoScenario[] = [
  {
    id: 'demo-tomato-early-blight',
    name: 'Scenario 1: Tomato (Early Blight)',
    crop: 'Tomato',
    disease: 'Early Blight (Alternaria solani)',
    severity: 'moderate',
    imageUrl: '/images/demo_tomato.png',
    description: 'Concentric dark brown target-like spots on lower leaves with surrounding chlorotic yellow halo.',
    diagnosis: {
      id: 'diag-tomato-001',
      cropName: 'Tomato (Solanum lycopersicum)',
      diseaseName: 'Early Blight (Alternaria solani)',
      scientificName: 'Alternaria solani',
      confidence: 91,
      severity: 'moderate',
      healthScore: 72,
      imageUrl: '/images/demo_tomato.png',
      scannedAt: 'Just now',
      symptoms: [
        'Brown circular spots with concentric target-board rings on older foliage',
        'Yellowing (chlorosis) surrounding primary infection spots',
        'Lower canopy leaf dropping and premature defoliation',
        'Stem lesion marks near soil branch junctions'
      ],
      immediateActions: [
        'Remove severely infected lower leaves and safely dispose off-field.',
        'Avoid overhead sprinkler irrigation; switch to drip or root zone watering.',
        'Improve inter-row airflow by clearing weeds around plant bases.',
        'Monitor adjacent tomato and eggplant rows daily for spot spread.'
      ],
      treatment: {
        organic: [
          'Apply copper-based organic fungicide spray during dry morning hours.',
          'Mulch around soil base to prevent fungal spore splash-back from soil.',
          'Spray bio-control agent Trichoderma viride @ 5g/L water.'
        ],
        chemical: [
          'Consult local agricultural extension officer for approved fungicides (e.g. Mancozeb 75% WP or Chlorothalonil).',
          'Follow strict dosage labels and mandatory pre-harvest interval (PHI) guidelines.'
        ]
      },
      confidenceFeatures: [
        { feature: 'Target ring spot geometry', impact: 42, description: 'Concentric dark rings match fungal Alternaria pattern.' },
        { feature: 'Yellow halo boundary', impact: 33, description: 'Chlorotic border matches toxic fungal metabolite activity.' },
        { feature: 'Basal foliage location', impact: 16, description: 'Primary infection localized on lower mature leaves.' }
      ],
      riskFactors: [
        'High atmospheric humidity (>70%) accelerating spore germination',
        'Frequent leaf wetness from morning dew or overhead watering',
        'Warm temperatures (24°C - 29°C) ideal for fungal growth'
      ],
      weatherInteraction: 'Current humidity (74%) and warm temperature (29°C) accelerate spore development. However, morning wind and dry sunshine tomorrow morning create a safe application window.',
      actionWindow: {
        recommendedTime: 'Tomorrow, 7:00 AM – 10:00 AM',
        dateLabel: 'Tomorrow Morning',
        timeWindow: '7:00 AM - 10:00 AM',
        reasoning: 'Low rainfall probability (15%), clear sunlight for rapid leaf drying, and gentle wind (<10 km/h) ensure maximum treatment absorption and zero spray drift.',
        weatherRiskLevel: 'moderate',
        weatherRiskNote: 'Rain expected in 24-36 hours. Complete field inspection and treatment before evening rain.'
      }
    }
  },

  {
    id: 'demo-rice-blast',
    name: 'Scenario 2: Rice (Paddy Leaf Blast)',
    crop: 'Rice',
    disease: 'Pyricularia oryzae (Leaf Blast)',
    severity: 'high',
    imageUrl: '/images/demo_rice.png',
    description: 'Spindle-shaped or eye-like lesions with grey centers and dark reddish-brown margins.',
    diagnosis: {
      id: 'diag-rice-002',
      cropName: 'Rice (Oryza sativa)',
      diseaseName: 'Paddy Leaf Blast (Pyricularia oryzae)',
      scientificName: 'Magnaporthe oryzae',
      confidence: 88,
      severity: 'high',
      healthScore: 54,
      imageUrl: '/images/demo_rice.png',
      scannedAt: 'Just now',
      symptoms: [
        'Spindle-shaped (diamond-like) leaf lesions with pointed grey centers',
        'Reddish-brown necrotic margins surrounding active centers',
        'Lesion coalescence leading to full leaf blighting and canopy burn',
        'Stunted tiller growth and foliage desiccation'
      ],
      immediateActions: [
        'Drain excess standing water temporarily if soil saturated, maintaining shallow water level.',
        'Suspend top-dressing of quick-release Nitrogen fertilizer immediately.',
        'Inspect field borders and nursery beds for neck blast or node blast symptoms.',
        'Isolate infected paddy plots to prevent wind-borne spore movement.'
      ],
      treatment: {
        organic: [
          'Spray Pseudomonas fluorescens liquid formulation @ 10 ml/L water.',
          'Apply neem leaf extract or neem cake to strengthen natural resistance.',
          'Maintain balanced Potash application to fortify leaf cell walls.'
        ],
        chemical: [
          'Consult local agronomist for systemic bio-fungicides like Tricyclazole 75 WP or Isoprothiolane.',
          'Ensure uniform canopy coverage using a hollow cone spray nozzle.'
        ]
      },
      confidenceFeatures: [
        { feature: 'Spindle lesion morphology', impact: 48, description: 'Eye-shaped lesions with grey center match blast spores.' },
        { feature: 'Margin discoloration', impact: 28, description: 'Dark reddish brown perimeter consistent with fungal necrosis.' },
        { feature: 'Canopy density stress', impact: 12, description: 'Foliage density correlates with high humidity microclimate.' }
      ],
      riskFactors: [
        'Over-application of Urea / Nitrogen fertilizer',
        'Continuous high relative humidity (>85%) during night hours',
        'Cool night temperatures (20°C - 23°C) with dew persistence'
      ],
      weatherInteraction: 'Elevated atmospheric moisture and calm night wind create critical spore germination conditions. Immediate field inspection is advised.',
      actionWindow: {
        recommendedTime: 'Today, 4:30 PM – 6:30 PM',
        dateLabel: 'Today Evening',
        timeWindow: '4:30 PM - 6:30 PM',
        reasoning: 'Calm evening breeze (<8 km/h) and moderate temperature (27°C) allow effective foliar inspection before dew forms overnight.',
        weatherRiskLevel: 'high',
        weatherRiskNote: 'High disease spreading potential due to humid nights. Act within 24 hours.'
      }
    }
  },

  {
    id: 'demo-chilli-curl',
    name: 'Scenario 3: Chilli (Leaf Curl & Thrips)',
    crop: 'Chilli',
    disease: 'Chilli Leaf Curl Virus & Thrips Infestation',
    severity: 'moderate',
    imageUrl: '/images/demo_chilli.png',
    description: 'Upward puckering, boat-shaped leaf curling, thickened veins, and stunted tip growth.',
    diagnosis: {
      id: 'diag-chilli-003',
      cropName: 'Chilli (Capsicum annuum)',
      diseaseName: 'Chilli Leaf Curl & Vector Damage',
      scientificName: 'Begomovirus / Scirtothrips dorsalis',
      confidence: 94,
      severity: 'moderate',
      healthScore: 68,
      imageUrl: '/images/demo_chilli.png',
      scannedAt: 'Just now',
      symptoms: [
        'Upward leaf margin curling forming boat-like structure',
        'Vein thickening and puckering of young terminal leaves',
        'Shortened internodes leading to bushy, stunted plant appearance',
        'Silvery underside sheen indicating vector pest feeding spots'
      ],
      immediateActions: [
        'Set up yellow and blue sticky traps (15-20 traps per acre) for vector monitoring.',
        'Rough out and destroy severely stunted virus-infected plants.',
        'Avoid excessive chemical nitrogen that produces succulent tender growth.',
        'Intercrop with tall border crops like maize or sorghum to block sap-sucking pests.'
      ],
      treatment: {
        organic: [
          'Spray Neem oil (10,000 ppm) @ 3ml/liter with mild detergent spreader.',
          'Apply Dashparni ark or chilli-garlic organic extract on undersides of leaves.',
          'Release predatory mites or lacewing larvae for biological pest control.'
        ],
        chemical: [
          'Consult local extension worker for recommended selective insecticides (e.g. Fipronil or Imidacloprid).',
          'Rotate active ingredients to prevent pest resistance buildup.'
        ]
      },
      confidenceFeatures: [
        { feature: 'Upward boat-shaped curl', impact: 52, description: 'Characteristic upward curling caused by sap-sucking insect feeding.' },
        { feature: 'Terminal leaf puckering', impact: 26, description: 'Distorted leaf expansion consistent with viral transmission.' },
        { feature: 'Vein swelling', impact: 16, description: 'Hypertrophy of leaf veins.' }
      ],
      riskFactors: [
        'Dry hot weather favoring rapid vector pest reproduction',
        'Presence of susceptible weed hosts surrounding field boundaries',
        'Lack of sticky trap barriers'
      ],
      weatherInteraction: 'Moderate wind (12 km/h) and warm weather increase pest flight activity across field borders.',
      actionWindow: {
        recommendedTime: 'Tomorrow, 6:30 AM – 9:00 AM',
        dateLabel: 'Tomorrow Early Morning',
        timeWindow: '6:30 AM - 9:00 AM',
        reasoning: 'Early morning hours when vectors are least active and dew has evaporated provides maximum spray contact efficiency.',
        weatherRiskLevel: 'low',
        weatherRiskNote: 'Clear sky forecast for next 48 hours. Excellent window for organic bio-pesticide treatment.'
      }
    }
  }
];

export const MOCK_WEATHER_LOCATIONS: Record<string, WeatherInfo> = {
  'Vijayawada': {
    locationName: 'Vijayawada',
    state: 'Andhra Pradesh',
    temperature: 29,
    condition: 'Partly Cloudy',
    humidity: 74,
    rainProbability: 35,
    windSpeed: 12,
    uvIndex: 6,
    isSimulated: true,
    lastUpdated: 'Live sync 5 mins ago',
    forecast: [
      { day: 'Today', highTemp: 31, lowTemp: 24, condition: 'Partly Cloudy', rainProb: 35, humidity: 74, icon: 'cloud-sun' },
      { day: 'Wed', highTemp: 30, lowTemp: 23, condition: 'Light Rain', rainProb: 60, humidity: 82, icon: 'rain' },
      { day: 'Thu', highTemp: 32, lowTemp: 24, condition: 'Sunny', rainProb: 15, humidity: 68, icon: 'sun' },
      { day: 'Fri', highTemp: 33, lowTemp: 25, condition: 'Clear', rainProb: 10, humidity: 62, icon: 'sun' },
      { day: 'Sat', highTemp: 31, lowTemp: 24, condition: 'Scattered Showers', rainProb: 45, humidity: 78, icon: 'rain' },
      { day: 'Sun', highTemp: 30, lowTemp: 23, condition: 'Partly Cloudy', rainProb: 25, humidity: 70, icon: 'cloud-sun' },
      { day: 'Mon', highTemp: 32, lowTemp: 24, condition: 'Sunny', rainProb: 10, humidity: 65, icon: 'sun' }
    ]
  },
  'Guntur': {
    locationName: 'Guntur',
    state: 'Andhra Pradesh',
    temperature: 30,
    condition: 'Humid & Clear',
    humidity: 71,
    rainProbability: 20,
    windSpeed: 10,
    uvIndex: 7,
    isSimulated: true,
    lastUpdated: 'Live sync 10 mins ago',
    forecast: [
      { day: 'Today', highTemp: 32, lowTemp: 25, condition: 'Sunny', rainProb: 20, humidity: 71, icon: 'sun' },
      { day: 'Wed', highTemp: 31, lowTemp: 24, condition: 'Partly Cloudy', rainProb: 30, humidity: 75, icon: 'cloud-sun' },
      { day: 'Thu', highTemp: 33, lowTemp: 25, condition: 'Clear', rainProb: 10, humidity: 64, icon: 'sun' },
      { day: 'Fri', highTemp: 34, lowTemp: 26, condition: 'Hot & Dry', rainProb: 5, humidity: 58, icon: 'sun' },
      { day: 'Sat', highTemp: 32, lowTemp: 25, condition: 'Overcast', rainProb: 40, humidity: 76, icon: 'cloud' }
    ]
  },
  'Warangal': {
    locationName: 'Warangal',
    state: 'Telangana',
    temperature: 28,
    condition: 'Overcast',
    humidity: 79,
    rainProbability: 55,
    windSpeed: 14,
    uvIndex: 4,
    isSimulated: true,
    lastUpdated: 'Live sync 2 mins ago',
    forecast: [
      { day: 'Today', highTemp: 29, lowTemp: 22, condition: 'Overcast', rainProb: 55, humidity: 79, icon: 'cloud' },
      { day: 'Wed', highTemp: 28, lowTemp: 21, condition: 'Thunderstorms', rainProb: 80, humidity: 88, icon: 'rain' },
      { day: 'Thu', highTemp: 30, lowTemp: 23, condition: 'Light Rain', rainProb: 40, humidity: 76, icon: 'rain' },
      { day: 'Fri', highTemp: 31, lowTemp: 23, condition: 'Partly Cloudy', rainProb: 20, humidity: 69, icon: 'cloud-sun' },
      { day: 'Sat', highTemp: 32, lowTemp: 24, condition: 'Sunny', rainProb: 15, humidity: 65, icon: 'sun' }
    ]
  },
  'Nashik': {
    locationName: 'Nashik',
    state: 'Maharashtra',
    temperature: 26,
    condition: 'Breezy & Cool',
    humidity: 68,
    rainProbability: 15,
    windSpeed: 16,
    uvIndex: 6,
    isSimulated: true,
    lastUpdated: 'Live sync 8 mins ago',
    forecast: [
      { day: 'Today', highTemp: 28, lowTemp: 19, condition: 'Clear', rainProb: 15, humidity: 68, icon: 'sun' },
      { day: 'Wed', highTemp: 29, lowTemp: 18, condition: 'Sunny', rainProb: 10, humidity: 62, icon: 'sun' },
      { day: 'Thu', highTemp: 27, lowTemp: 19, condition: 'Partly Cloudy', rainProb: 25, humidity: 70, icon: 'cloud-sun' }
    ]
  }
};

export const INITIAL_CROPS: CropItem[] = [
  {
    id: 'crop-1',
    name: 'Tomato',
    variety: 'Arka Rakshak',
    growthStage: 'Flowering & Fruiting',
    healthStatus: 'Needs Attention',
    diseaseRisk: 'Moderate',
    lastScanDate: 'Today, 09:30 AM',
    plantedDate: '45 days ago',
    acreage: 2.5,
    imageUrl: '/images/demo_tomato.png'
  },
  {
    id: 'crop-2',
    name: 'Rice',
    variety: 'BPT 5204 (Samba Mahsuri)',
    growthStage: 'Tillering Stage',
    healthStatus: 'At Risk',
    diseaseRisk: 'High',
    lastScanDate: 'Yesterday',
    plantedDate: '30 days ago',
    acreage: 4.0,
    imageUrl: '/images/demo_rice.png'
  },
  {
    id: 'crop-3',
    name: 'Chilli',
    variety: 'Teja 4',
    growthStage: 'Vegetative',
    healthStatus: 'Healthy',
    diseaseRisk: 'Low',
    lastScanDate: '3 days ago',
    plantedDate: '20 days ago',
    acreage: 1.8,
    imageUrl: '/images/demo_chilli.png'
  },
  {
    id: 'crop-4',
    name: 'Cotton',
    variety: 'Bt Cotton II',
    growthStage: 'Boll Formation',
    healthStatus: 'Healthy',
    diseaseRisk: 'Low',
    lastScanDate: '5 days ago',
    plantedDate: '60 days ago',
    acreage: 5.0
  },
  {
    id: 'crop-5',
    name: 'Maize',
    variety: 'DHM 117',
    growthStage: 'Knee-High Stage',
    healthStatus: 'Healthy',
    diseaseRisk: 'Low',
    lastScanDate: '1 week ago',
    plantedDate: '25 days ago',
    acreage: 3.2
  },
  {
    id: 'crop-6',
    name: 'Groundnut',
    variety: 'K 6',
    growthStage: 'Pegging Stage',
    healthStatus: 'Healthy',
    diseaseRisk: 'Low',
    lastScanDate: '4 days ago',
    plantedDate: '40 days ago',
    acreage: 2.0
  }
];

export const INITIAL_DISEASE_RISKS: DiseaseRiskItem[] = [
  {
    id: 'risk-1',
    riskType: 'Fungal Leaf Blight',
    level: 'high',
    reason: 'High atmospheric humidity (74%-85%) combined with warm day temperatures (29°C-31°C).',
    score: 82,
    affectedCrops: ['Tomato', 'Rice', 'Potato']
  },
  {
    id: 'risk-2',
    riskType: 'Sucking Pest (Thrips & Whiteflies)',
    level: 'moderate',
    reason: 'Dry sun spells after mild dew foster vector pest movement across field margins.',
    score: 58,
    affectedCrops: ['Chilli', 'Cotton', 'Brinjal']
  },
  {
    id: 'risk-3',
    riskType: 'Root Rot / Waterlogging Stress',
    level: 'low',
    reason: 'Moderate soil moisture levels with adequate drainage capacity.',
    score: 24,
    affectedCrops: ['Groundnut', 'Maize']
  },
  {
    id: 'risk-4',
    riskType: 'Heat / Solar Scorch',
    level: 'low',
    reason: 'UV index within seasonal safety thresholds (<7).',
    score: 18,
    affectedCrops: ['Tomato', 'Chilli']
  }
];

export const SMART_ALERTS: SmartAlert[] = [
  {
    id: 'alert-1',
    type: 'warning',
    title: 'High Humidity Alert',
    message: 'Atmospheric humidity reached 74% in Vijayawada. Monitor tomato and rice crops for fungal leaf spots.',
    timestamp: '10 minutes ago'
  },
  {
    id: 'alert-2',
    type: 'info',
    title: 'Optimal Action Window Approaching',
    message: 'Tomorrow 7:00 AM - 10:00 AM forecast shows low rain risk (15%) - perfect for field maintenance.',
    timestamp: '1 hour ago'
  },
  {
    id: 'alert-3',
    type: 'success',
    title: 'Weather Sync Updated',
    message: 'Connected to Vijayawada micro-climate sensors. Data refreshed.',
    timestamp: '2 hours ago'
  }
];

export const ASSISTANT_PRESETS = [
  "Why are my tomato leaves turning yellow?",
  "Will rain affect my crop treatment today?",
  "When should I inspect my field this week?",
  "What should I check after heavy rain?",
  "How can I prevent fungal leaf spots organically?"
];
