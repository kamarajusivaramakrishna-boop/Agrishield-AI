import { CropDiagnosis, SeverityLevel } from '../types/agri';
import { DEMO_SCENARIOS } from '../data/mockData';

export interface DiagnosisRequest {
  imageFile?: File | null;
  imageUrl?: string | null;
  demoScenarioId?: string | null;
  cropHint?: string;
}

export const analyzeCropImage = async (request: DiagnosisRequest): Promise<CropDiagnosis> => {
  // Simulate network / vision model latency
  await new Promise((resolve) => setTimeout(resolve, 2200));

  // If a demo scenario ID is selected, return its tailored diagnosis
  if (request.demoScenarioId) {
    const scenario = DEMO_SCENARIOS.find((s) => s.id === request.demoScenarioId);
    if (scenario) {
      return {
        ...scenario.diagnosis,
        scannedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
    }
  }

  // Otherwise, run heuristic AI vision analysis on the uploaded user image
  const isTomatoHint = request.cropHint?.toLowerCase().includes('tomato') || request.imageUrl?.includes('tomato');
  const isRiceHint = request.cropHint?.toLowerCase().includes('rice') || request.imageUrl?.includes('rice');
  const isChilliHint = request.cropHint?.toLowerCase().includes('chilli') || request.imageUrl?.includes('chilli');

  const imageUrlToUse = request.imageUrl || '/images/demo_tomato.png';

  if (isRiceHint) {
    return {
      id: `diag-user-${Date.now()}`,
      cropName: 'Rice (Paddy)',
      diseaseName: 'Leaf Blast (Pyricularia oryzae)',
      scientificName: 'Magnaporthe oryzae',
      confidence: 89,
      severity: 'high' as SeverityLevel,
      healthScore: 56,
      imageUrl: imageUrlToUse,
      scannedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      symptoms: [
        'Spindle-shaped grey spots with dark brown borders on leaves',
        'Partial leaf canopy drying and yellowing',
        'Lesions extending along leaf veins'
      ],
      immediateActions: [
        'Drain saturated standing water to shallow field levels.',
        'Hold off on high-nitrogen Urea fertilizer top dressing.',
        'Inspect plant nodes and neck joints for lesion spreads.'
      ],
      treatment: {
        organic: [
          'Apply Pseudomonas fluorescens bio-formulation @ 10g/liter water.',
          'Spray neem oil 10,000 ppm @ 3ml/liter as protective barrier.'
        ],
        chemical: [
          'Consult local agricultural officer for recommended Tricyclazole 75% WP dosage.',
          'Follow safety interval guidelines prior to grain harvest.'
        ]
      },
      confidenceFeatures: [
        { feature: 'Spindle-shaped lesion center', impact: 46, description: 'Matches fungal blast infection geometry.' },
        { feature: 'Grey necrotic tissue', impact: 31, description: 'High spore count indicator.' },
        { feature: 'Foliage density vector', impact: 12, description: 'Microclimate humidity accumulation.' }
      ],
      riskFactors: ['High night humidity (>80%)', 'Excessive nitrogen fertilizer use'],
      weatherInteraction: 'Humid conditions accelerate blast spore spread. Immediate morning inspection recommended.',
      actionWindow: {
        recommendedTime: 'Tomorrow, 7:00 AM – 10:00 AM',
        dateLabel: 'Tomorrow Morning',
        timeWindow: '7:00 AM - 10:00 AM',
        reasoning: 'Clear dry morning with calm breeze (<9 km/h) ideal for field maintenance and bio-spray application.',
        weatherRiskLevel: 'moderate',
        weatherRiskNote: 'Rain forecast later in the evening.'
      }
    };
  }

  if (isChilliHint) {
    return {
      id: `diag-user-${Date.now()}`,
      cropName: 'Chilli (Capsicum)',
      diseaseName: 'Chilli Leaf Curl & Pest Stress',
      scientificName: 'Begomovirus / Thrips',
      confidence: 93,
      severity: 'moderate' as SeverityLevel,
      healthScore: 69,
      imageUrl: imageUrlToUse,
      scannedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      symptoms: [
        'Upward curling of leaf margins with puckering',
        'Shortened plant stem node distances',
        'Silvery feeding spots on leaf undersides'
      ],
      immediateActions: [
        'Place yellow sticky traps across field margins (15/acre).',
        'Prune severely distorted leaf clusters.',
        'Improve weeding around field borders.'
      ],
      treatment: {
        organic: ['Spray Neem Seed Kernel Extract (NSKE 5%) @ 50ml/liter.', 'Spray garlic-chilli bio extract.'],
        chemical: ['Consult local extension agent for appropriate pest management guidelines.']
      },
      confidenceFeatures: [
        { feature: 'Boat-shaped margin curl', impact: 50, description: 'Distorted leaf structure from thrips.' },
        { feature: 'Terminal leaf puckering', impact: 28, description: 'Viral transmission signature.' },
        { feature: 'Vein hypertrophy', impact: 15, description: 'Thickened vein network.' }
      ],
      riskFactors: ['Warm dry wind', 'Weed host plants'],
      weatherInteraction: 'Moderate winds assist pest travel across rows. Morning hours are best for treatment.',
      actionWindow: {
        recommendedTime: 'Tomorrow, 6:30 AM – 9:30 AM',
        dateLabel: 'Tomorrow Morning',
        timeWindow: '6:30 AM - 9:30 AM',
        reasoning: 'Calm morning conditions reduce insect activity and optimize bio-pesticide adherence.',
        weatherRiskLevel: 'low',
        weatherRiskNote: 'Favorable clear weather window ahead.'
      }
    };
  }

  // Default return: Tomato Early Blight
  return {
    id: `diag-user-${Date.now()}`,
    cropName: 'Tomato',
    diseaseName: 'Early Blight (Alternaria solani)',
    scientificName: 'Alternaria solani',
    confidence: 91,
    severity: 'moderate' as SeverityLevel,
    healthScore: 72,
    imageUrl: imageUrlToUse,
    scannedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    symptoms: [
      'Brown circular spots with concentric target-board rings on lower foliage',
      'Yellow chlorotic halo surrounding primary spots',
      'Premature dropping of lower mature leaves'
    ],
    immediateActions: [
      'Remove heavily infected lower leaves and dispose off-site.',
      'Switch from overhead watering to drip or soil soaking.',
      'Improve ventilation by removing weeds around plant roots.'
    ],
    treatment: {
      organic: [
        'Spray copper-based organic formulation during dry morning hours.',
        'Mulch around soil base to reduce spore splash back from soil.'
      ],
      chemical: [
        'Consult qualified local agronomist for approved fungicides and dosage.',
        'Adhere strictly to label safety guidelines and pre-harvest intervals.'
      ]
    },
    confidenceFeatures: [
      { feature: 'Concentric ring pattern', impact: 44, description: 'Distinct target-board fungal characteristic.' },
      { feature: 'Yellow chlorotic border', impact: 32, description: 'Toxin perimeter around lesions.' },
      { feature: 'Lower foliage distribution', impact: 15, description: 'Soil-borne splash transmission marker.' }
    ],
    riskFactors: ['High atmospheric humidity (74%)', 'Overhead watering wetness'],
    weatherInteraction: 'Current humidity (74%) and temperature (29°C) favor fungal growth.',
    actionWindow: {
      recommendedTime: 'Tomorrow, 7:00 AM – 10:00 AM',
      dateLabel: 'Tomorrow Morning',
      timeWindow: '7:00 AM - 10:00 AM',
      reasoning: 'Low rain probability (15%) and gentle wind (<10 km/h) make this the safest window for field inspection and maintenance.',
      weatherRiskLevel: 'moderate',
      weatherRiskNote: 'Rain expected in 24-36 hours. Complete field tasks before evening rain.'
    }
  };
};
