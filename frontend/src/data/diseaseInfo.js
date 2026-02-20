// src/data/diseaseInfo.js
// Project-grade info: practical + readable.
// NOTE: "typicalLoss" is an estimate range (depends on variety, stage, weather, and response speed).

export const diseaseInfo = {
  rice: {
    "Bacterial Leaf Blight": {
      plantDisplay: "Rice (Oryza sativa)",
      type: "Bacterial disease",
      scientific: "Xanthomonas oryzae pv. oryzae",
      severity: "High",
      typicalLoss: "10%–70% yield loss (can be worse in storms / flood-prone fields)",
      overview:
        "A fast-spreading bacterial disease. Usually explodes after heavy rain, wind damage, and high nitrogen.",
      spread: [
        "Rain splash + wind-driven rain spreads bacteria leaf-to-leaf",
        "Enters through wounds, leaf tips, and damaged tissue",
        "Can spread faster in dense planting and high nitrogen fields",
      ],
      symptoms: [
        "Water-soaked streaks along leaf edges that turn yellow → brown",
        "Long blighting from leaf tip downward",
        "Milky/amber bacterial ooze may appear in humid mornings",
        "Seedling stage can show ‘kresek’ (sudden wilting / death)",
      ],
      causes: [
        "High humidity + warm temps + storms",
        "Overuse of nitrogen fertilizer",
        "Susceptible varieties",
        "Infected crop residues and volunteer rice",
      ],
      whatToDoNow: [
        "Remove badly infected leaves/plants (reduce inoculum early)",
        "Avoid extra nitrogen for now; balance with potassium",
        "Improve field drainage and reduce standing water stress",
        "If you use bactericide/copper products: follow local agri guidance + label exactly",
      ],
      treatment: [
        "Field management is the main control (chemicals are inconsistent)",
        "Balance fertilizer (avoid excess N; add K for stronger tissue)",
        "Improve drainage; reduce leaf wetness duration",
        "Use resistant varieties when possible",
      ],
      prevention: [
        "Plant resistant/tolerant varieties",
        "Avoid excessive nitrogen (split application instead)",
        "Keep spacing to improve airflow",
        "Remove rice stubble/residue or compost properly",
      ],
      photoTips: [
        "Take photo of leaf tip and long streak pattern",
        "Use daylight; avoid harsh flash glare",
        "Capture both close-up + whole plant context",
      ],
      watchOut: [
        "Can look like nutrient burn at leaf edges — check for spreading streaks + wet lesions",
      ],
    },

    "Brown Spot": {
      plantDisplay: "Rice (Oryza sativa)",
      type: "Fungal disease",
      scientific: "Bipolaris oryzae (syn. Helminthosporium oryzae)",
      severity: "Medium",
      typicalLoss: "5%–45% (higher with poor soil nutrition + seedling stress)",
      overview:
        "Often linked with nutrient deficiency, drought stress, or poor seed health. Spots reduce photosynthesis.",
      spread: [
        "Spores spread via wind and rain splash",
        "Survives on seed and crop residue",
      ],
      symptoms: [
        "Small brown circular/oval spots with darker margins",
        "Some spots have a gray center (“eye-spot” look)",
        "Severe cases: many spots merge → leaf drying",
        "Can affect grains: discoloration, poor filling",
      ],
      causes: [
        "Poor nutrition (esp. low potassium / silicon)",
        "Drought stress or irregular irrigation",
        "Infected seeds/residue",
      ],
      whatToDoNow: [
        "Improve nutrition (balanced NPK; prioritize potassium if lacking)",
        "Remove heavily infected leaves early if manageable",
        "Avoid drought stress; keep irrigation stable",
      ],
      treatment: [
        "Use healthy seed; seed treatment if available locally",
        "Balanced fertilizer (K helps a lot)",
        "Fungicide only if outbreak is severe and local guidance supports it",
      ],
      prevention: [
        "Use disease-free seed",
        "Rotate crops if possible",
        "Maintain soil health and balanced nutrients",
        "Remove infected residue after harvest",
      ],
      photoTips: [
        "Take a close-up showing spot shape + darker border",
        "Include a leaf with multiple spots (pattern matters)",
      ],
      watchOut: [
        "Can be confused with blast early — blast lesions are more spindle-shaped",
      ],
    },

    "Healthy Rice Leaf": {
      plantDisplay: "Rice (Oryza sativa)",
      type: "Healthy",
      scientific: "—",
      severity: "Low",
      typicalLoss: "0% (healthy)",
      overview:
        "Leaf looks uniform green, no spreading lesions, no mosaic pattern, no abnormal drying.",
      symptoms: [
        "Uniform green color",
        "No expanding lesions or spots",
        "No rolling, twisting, or blighting",
      ],
      causes: ["—"],
      whatToDoNow: [
        "Keep monitoring weekly",
        "Maintain balanced fertilizer schedule",
        "Avoid overwatering + avoid excessive nitrogen",
      ],
      treatment: ["No treatment needed"],
      prevention: [
        "Good spacing and airflow",
        "Clean field + remove old infected residue",
        "Regular scouting",
      ],
      photoTips: [
        "Take in bright daylight",
        "Show whole leaf and plant base (for context)",
      ],
    },

    "Leaf Blast": {
      plantDisplay: "Rice (Oryza sativa)",
      type: "Fungal disease",
      scientific: "Magnaporthe oryzae (Pyricularia oryzae)",
      severity: "High",
      typicalLoss: "10%–80% (very high if neck blast hits during flowering)",
      overview:
        "One of the most damaging rice diseases. If it reaches the neck/panicle stage, losses can spike.",
      spread: [
        "Spores spread by wind",
        "Explodes in high humidity with cool nights and dew",
      ],
      symptoms: [
        "Spindle/diamond-shaped lesions with gray center and brown border",
        "Leaves look burned in severe cases",
        "Neck blast: panicle neck turns brown/black and breaks",
      ],
      causes: [
        "High humidity + dew + dense planting",
        "Excess nitrogen",
        "Susceptible varieties",
      ],
      whatToDoNow: [
        "Reduce nitrogen top-dressing if outbreak is active",
        "Improve airflow (spacing, water management)",
        "If panicle stage is near: act fast (local fungicide guidance may apply)",
      ],
      treatment: [
        "Resistant variety is best control",
        "Balanced N (avoid excess), add potassium if needed",
        "Targeted fungicide may help (timing matters a lot)",
      ],
      prevention: [
        "Resistant varieties",
        "Avoid excess N and very dense planting",
        "Scout early and often (especially at tillering → heading)",
      ],
      photoTips: [
        "Capture spindle lesion clearly (center + border)",
        "Include leaf section with multiple lesions",
      ],
      watchOut: [
        "Brown spot lesions are rounder; blast is more spindle-shaped",
      ],
    },

    "Leaf scald": {
      plantDisplay: "Rice (Oryza sativa)",
      type: "Fungal disease",
      scientific: "Microdochium oryzae (older refs: Rhynchosporium oryzae)",
      severity: "Medium",
      typicalLoss: "5%–30% (worse in humid + older leaves)",
      overview:
        "Often starts as water-soaked lesions, expanding with a scalded/bleached look.",
      spread: ["Rain splash + prolonged wet leaves"],
      symptoms: [
        "Lesions start near leaf tip/edges",
        "Large irregular bleached areas with brown margins",
        "Leaf looks scalded/burnt",
      ],
      causes: [
        "Frequent rain, long leaf wetness duration",
        "Thick canopy with poor airflow",
      ],
      whatToDoNow: [
        "Improve airflow (spacing, reduce weeds)",
        "Avoid unnecessary overhead watering (if any)",
      ],
      treatment: [
        "Field hygiene + reduce leaf wetness",
        "Fungicide only if severe and local guidance supports it",
      ],
      prevention: [
        "Better spacing and canopy management",
        "Remove heavily infected residue",
      ],
      photoTips: [
        "Take photo showing big scalded patch + brown margin",
      ],
    },

    "Sheath Blight": {
      plantDisplay: "Rice (Oryza sativa)",
      type: "Fungal disease",
      scientific: "Rhizoctonia solani",
      severity: "High",
      typicalLoss: "10%–50% (higher in dense + heavily fertilized fields)",
      overview:
        "Starts on lower sheath near waterline. Spreads upward; can reduce grain filling.",
      spread: [
        "Fungal sclerotia survive in soil and residue",
        "Spreads plant-to-plant by contact in dense canopy",
      ],
      symptoms: [
        "Oval/elliptical lesions on sheath (often gray-green with brown margin)",
        "Lesions expand and move upward",
        "In severe cases, leaves lodge and dry",
      ],
      causes: [
        "Dense planting",
        "High nitrogen",
        "Warm humid conditions",
      ],
      whatToDoNow: [
        "Reduce canopy density (weed control; avoid extra nitrogen)",
        "Keep field clean; reduce plant contact where possible",
      ],
      treatment: [
        "Improve airflow; balanced nutrients",
        "Targeted fungicide may be used if severe (timing is key)",
      ],
      prevention: [
        "Avoid dense spacing",
        "Balanced fertilizer (don’t overdo N)",
        "Remove residue; rotate crops if possible",
      ],
      photoTips: [
        "Photo the lower sheath near the waterline (where it starts)",
      ],
    },
  },

  chilli: {
    Chilli_Anthracnos: {
      plantDisplay: "Chilli (Capsicum spp.)",
      type: "Fungal disease",
      scientific: "Colletotrichum spp.",
      severity: "High",
      typicalLoss: "10%–60% (very high on fruits in wet season)",
      overview:
        "Major fruit rot disease. Can hit leaves, but fruit infection is the big money loss.",
      spread: [
        "Rain splash spreads spores",
        "Survives on residue and infected fruits",
      ],
      symptoms: [
        "Sunken dark lesions on fruits (often circular)",
        "Concentric rings or orange/pink spore masses in humidity",
        "Leaf spots sometimes appear with necrotic centers",
      ],
      causes: [
        "Wet, humid weather",
        "Infected seeds/fruits",
        "Poor field sanitation",
      ],
      whatToDoNow: [
        "Remove infected fruits immediately (don’t leave them on plant/soil)",
        "Improve airflow (prune lightly + spacing)",
        "Avoid wetting leaves/fruits late day",
      ],
      treatment: [
        "Sanitation first (remove infected fruits and debris)",
        "Use mulch to reduce splash",
        "Fungicide may help (needs correct product + timing)",
      ],
      prevention: [
        "Use clean seed/seedlings",
        "Rotate crops and remove residues",
        "Harvest on time; avoid overripe fruits staying too long",
      ],
      photoTips: [
        "Photo the fruit lesion close-up + one whole fruit",
        "Include stem area if rot starts there",
      ],
    },

    Chilli_Damping_Off: {
      plantDisplay: "Chilli (Capsicum spp.)",
      type: "Fungal/oomycete seedling disease",
      scientific: "Pythium spp., Rhizoctonia solani, Fusarium spp. (varies)",
      severity: "High",
      typicalLoss: "Up to 100% in nursery trays if unmanaged",
      overview:
        "Seedlings collapse at soil line. Usually a nursery problem caused by wet soil + poor airflow.",
      spread: [
        "Soil/waterborne",
        "Spreads fast in wet, crowded seed trays",
      ],
      symptoms: [
        "Seedlings wilt suddenly and fall over",
        "Stem base becomes thin, water-soaked, brown",
        "Patchy death spots in tray",
      ],
      causes: [
        "Overwatering + poor drainage",
        "Dirty trays/soil",
        "Crowded seedlings and low airflow",
      ],
      whatToDoNow: [
        "Stop overwatering (let top layer dry slightly)",
        "Improve airflow + light",
        "Remove dead seedlings and nearby soil",
        "Use sterile medium for new batches",
      ],
      treatment: [
        "Sanitize trays/tools",
        "Use well-draining sterile mix",
        "Optional: nursery-safe fungicide/biocontrol if available locally",
      ],
      prevention: [
        "Bottom watering or careful watering schedule",
        "Clean nursery hygiene",
        "Avoid crowding seedlings",
      ],
      photoTips: [
        "Photo the stem base near soil line clearly",
        "Show the tray area pattern (patchy death zones)",
      ],
    },

    Chilli_Leaf_Curl_Virus: {
      plantDisplay: "Chilli (Capsicum spp.)",
      type: "Viral disease",
      scientific: "Chilli leaf curl virus (Begomovirus complex)",
      severity: "High",
      typicalLoss: "20%–90% depending on stage of infection",
      overview:
        "Causes stunting and leaf curling. Usually transmitted by whiteflies. Chemical cure doesn’t exist — vector control matters.",
      spread: [
        "Transmitted mainly by whiteflies (Bemisia tabaci)",
        "Spreads plant-to-plant as vectors move",
      ],
      symptoms: [
        "Upward/downward leaf curling and crumpling",
        "Thickened leaves and shortened internodes",
        "Stunting and reduced fruit set",
        "New leaves are smaller and deformed",
      ],
      causes: [
        "Whitefly infestation",
        "Infected nearby host plants/weeds",
      ],
      whatToDoNow: [
        "Remove severely infected plants early (reduces virus source)",
        "Control whiteflies (sticky traps, netting, local safe insect control)",
        "Weed control (remove virus reservoir plants)",
      ],
      treatment: [
        "No direct cure for virus (management = vector control)",
        "Keep plants strong (balanced nutrition)",
        "Use reflective mulch to reduce whitefly landing (if available)",
      ],
      prevention: [
        "Use healthy seedlings",
        "Insect-proof nursery (netting)",
        "Yellow sticky traps + field scouting",
      ],
      photoTips: [
        "Photo top new growth (curling shows best there)",
        "Include whole plant to show stunting",
      ],
      watchOut: [
        "Can look like herbicide damage or nutrient issues — check for whiteflies and consistent deformation pattern",
      ],
    },

    Chilli_Leaf_Spot: {
      plantDisplay: "Chilli (Capsicum spp.)",
      type: "Fungal/bacterial spot (depends on dataset label)",
      scientific: "Commonly Cercospora spp. (fungal) or Xanthomonas (bacterial) depending on region",
      severity: "Medium",
      typicalLoss: "5%–40%",
      overview:
        "Spots reduce leaf area and weaken plant. Correct identification matters because bacterial vs fungal management differs.",
      spread: [
        "Rain splash spreads spores/bacteria",
        "Crowded canopy makes it worse",
      ],
      symptoms: [
        "Small circular spots that expand",
        "Center may turn gray/tan with darker border",
        "Severe spotting causes yellowing and leaf drop",
      ],
      causes: [
        "Humidity + leaf wetness",
        "Poor airflow",
        "Infected residue",
      ],
      whatToDoNow: [
        "Remove heavily infected leaves (don’t over-strip plant)",
        "Improve airflow; avoid watering leaves at night",
      ],
      treatment: [
        "Sanitation + airflow improvements",
        "If fungal: fungicide may help (local guidance)",
        "If bacterial: copper-based products sometimes used (local guidance + label rules)",
      ],
      prevention: [
        "Clean field hygiene and crop rotation",
        "Avoid overhead irrigation late day",
      ],
      photoTips: [
        "Photo shows multiple spots + leaf yellowing pattern",
      ],
    },

    Chilli_Veinal_Mottle_Virus: {
      plantDisplay: "Chilli (Capsicum spp.)",
      type: "Viral disease",
      scientific: "Chilli veinal mottle virus (often Potyvirus group)",
      severity: "Medium",
      typicalLoss: "10%–50%",
      overview:
        "Virus causing mottling along veins. Spread by aphids and infected plant material.",
      spread: [
        "Aphids (non-persistent transmission)",
        "Infected seedlings/plant material",
      ],
      symptoms: [
        "Mottle patterns along veins",
        "Leaf distortion and reduced vigor",
        "Sometimes mild stunting",
      ],
      causes: [
        "Aphid presence",
        "Infected seedlings",
      ],
      whatToDoNow: [
        "Rogue severely infected plants",
        "Control aphids (traps, field hygiene, local safe controls)",
      ],
      treatment: [
        "No cure; manage vectors and remove sources",
        "Strengthen plant with balanced nutrition",
      ],
      prevention: [
        "Use clean seedlings",
        "Weed control (virus reservoirs)",
        "Aphid monitoring and early control",
      ],
      photoTips: [
        "Take photo focusing on vein patterns and mottling",
      ],
    },

    Chilli_Whitefly: {
      plantDisplay: "Chilli (Capsicum spp.)",
      type: "Insect pest",
      scientific: "Bemisia tabaci (whitefly complex)",
      severity: "High",
      typicalLoss: "Direct damage + virus risk (can become severe quickly)",
      overview:
        "Whiteflies cause sap sucking, honeydew, sooty mold, and transmit viruses (big danger).",
      spread: [
        "Adults fly/ride wind between plants",
        "Multiples fast in warm weather",
      ],
      symptoms: [
        "Tiny white insects under leaves",
        "Sticky honeydew → black sooty mold",
        "Yellowing + weak growth",
      ],
      causes: [
        "Warm dry weather and dense canopy",
        "Nearby host weeds",
      ],
      whatToDoNow: [
        "Check underside of leaves daily",
        "Use yellow sticky traps (cheap + effective early)",
        "Wash undersides with water (light infestations)",
      ],
      treatment: [
        "Integrated pest management (IPM): traps + sanitation + targeted controls",
        "Avoid overusing one insecticide type (resistance happens)",
      ],
      prevention: [
        "Weed removal",
        "Good spacing + airflow",
        "Nursery netting",
      ],
      photoTips: [
        "Photo underside of leaf closely (whiteflies are there)",
      ],
    },

    Chilli_Yellowish: {
      plantDisplay: "Chilli (Capsicum spp.)",
      type: "Symptom category (often nutrition stress / early virus / pest damage)",
      scientific: "—",
      severity: "Medium",
      typicalLoss: "Varies a lot (depends on cause)",
      overview:
        "‘Yellowish’ is usually a symptom label. Could be nitrogen deficiency, iron deficiency, root stress, whitefly damage, or early virus.",
      spread: [
        "If nutrient: not contagious",
        "If pest/virus related: can spread via insects",
      ],
      symptoms: [
        "General yellowing (chlorosis)",
        "Sometimes leaf edges pale first",
        "Weak growth if root stress exists",
      ],
      causes: [
        "Nutrient deficiency (N / Fe / Mg)",
        "Root stress (overwatering, heat, compact soil)",
        "Whitefly/aphid feeding",
        "Early virus symptoms",
      ],
      whatToDoNow: [
        "Check underside leaves for pests (whitefly/aphids)",
        "Check watering: avoid soggy roots",
        "Apply balanced fertilizer if clearly nutrient related",
      ],
      treatment: [
        "If nutrient deficiency: correct with balanced feeding + micro-nutrients as needed",
        "If pests: treat pests first (yellowing may recover)",
        "If virus suspected: remove severe plants early",
      ],
      prevention: [
        "Stable watering + healthy soil",
        "Regular pest scouting",
        "Balanced nutrition schedule",
      ],
      photoTips: [
        "Take full plant photo + close-up of new leaves (helps diagnose pattern)",
      ],
      watchOut: [
        "Yellowing alone is not enough — pattern (old vs new leaves) matters a lot",
      ],
    },

    Chilli_healthy: {
      plantDisplay: "Chilli (Capsicum spp.)",
      type: "Healthy",
      scientific: "—",
      severity: "Low",
      typicalLoss: "0% (healthy)",
      overview: "Uniform green leaves, normal growth, no lesions or deformation.",
      symptoms: ["Uniform green", "No spots/lesions", "No curling or stunting"],
      causes: ["—"],
      whatToDoNow: [
        "Keep scouting weekly",
        "Keep pests low (traps help)",
        "Don’t overuse nitrogen (soft leaves = more pests)",
      ],
      treatment: ["No treatment needed"],
      prevention: [
        "Good spacing + airflow",
        "Balanced nutrition",
        "Keep nursery and tools clean",
      ],
      photoTips: ["Use daylight and include whole plant"],
    },
  },
};