import { QuizData, ClinicalCaseScenario } from "../types";

export const PREBUILT_QUIZZES: QuizData[] = [
  {
    quizTitle: "General Surgery High-Yield Board Practice Test",
    specialty: "General Surgery",
    questions: [
      {
        id: 1,
        vignette: "A 42-year-old female presents to the Emergency Department with 8 hours of severe right upper quadrant abdominal pain radiating to her right scapula, fever of 38.6°C, and nausea following a fatty meal. On exam, she exhibits pain and inspiratory arrest upon deep palpation of the RUQ (positive Murphy sign). Ultrasound reveals gallbladder wall thickening (5mm), pericholecystic fluid, and gallstones.",
        questionText: "Which of the following is the most appropriate next step in definitive surgical management?",
        options: [
          "A) Open cholecystectomy with T-tube drainage",
          "B) Early laparoscopic cholecystectomy during current admission",
          "C) Endoscopic Retrograde Cholangiopancreatography (ERCP) alone",
          "D) Elective outpatient laparoscopic cholecystectomy after 6 weeks of antibiotics"
        ],
        correctAnswerIndex: 1,
        explanation: "Early laparoscopic cholecystectomy (within 24-72 hours of presentation) is the standard of care for acute cholecystitis. Early surgery reduces overall length of hospital stay and complication rates compared to delayed outpatient surgery.",
        takeawayPearl: "Acute cholecystitis = Early Laparoscopic Cholecystectomy during the index admission."
      },
      {
        id: 2,
        vignette: "During a laparoscopic cholecystectomy, the surgical resident clears the fibrofatty tissue in Calot's triangle and visualizes two structures entering the lower gallbladder bed. The lower 1/3 of the gallbladder is detached from the liver bed.",
        questionText: "What is this key safety milestone termed?",
        options: [
          "A) Rouviere Sulcus Identification",
          "B) Critical View of Safety (Strasberg)",
          "C) Pringle Maneuver Preparation",
          "D) Calot Node Biopsy Protocol"
        ],
        correctAnswerIndex: 1,
        explanation: "Strasberg's Critical View of Safety (CVS) requires 3 distinct criteria: 1) Calot triangle cleared of fat, 2) Lower 1/3 of GB dissected off liver bed, 3) ONLY two structures (cystic duct and cystic artery) seen entering the GB.",
        takeawayPearl: "Achieving Critical View of Safety dramatically reduces common bile duct injury risk."
      },
      {
        id: 3,
        vignette: "A 24-year-old male presents with periumbilical pain that migrated to the right lower quadrant over 12 hours. He has anorexia, low-grade fever (38.1°C), and marked tenderness at McBurney's point with guarding. Lab work shows WBC 14,500/mm³ with left shift.",
        questionText: "What anatomical structure guides the operating surgeon to locate the base of the appendix during surgery?",
        options: [
          "A) Medial umbilical ligament",
          "B) Convergence of the Teniae Coli of the cecum",
          "C) Ligament of Treitz",
          "D) Inferior epigastric artery"
        ],
        correctAnswerIndex: 1,
        explanation: "The three teniae coli of the cecum converge at the anatomical base of the appendix, serving as an infallible landmark during laparoscopic appendectomy.",
        takeawayPearl: "Follow the anterior tenia coli of the cecum inferiorly to find the appendix base."
      },
      {
        id: 4,
        vignette: "A 68-year-old male with a history of long-standing smoking presents with a painful bulge in his right groin that extends into his scrotum when standing. On physical exam, pressing over the deep internal inguinal ring does NOT prevent the bulge from descending into the scrotum upon coughing.",
        questionText: "What type of hernia is most likely present?",
        options: [
          "A) Direct Inguinal Hernia",
          "B) Indirect Inguinal Hernia",
          "C) Femoral Hernia",
          "D) Obturator Hernia"
        ],
        correctAnswerIndex: 0,
        explanation: "Direct inguinal hernias bulge directly forward through Hesselbach's triangle medial to the inferior epigastric vessels. An indirect hernia enters the internal ring lateral to epigastric vessels.",
        takeawayPearl: "Direct hernia = Medial to epigastrics (Hesselbach triangle); Indirect hernia = Lateral to epigastrics (through internal ring)."
      }
    ]
  }
];

export const CLINICAL_CASE_SCENARIOS: ClinicalCaseScenario[] = [
  {
    id: "case-acute-abdomen",
    title: "Acute Right Upper Quadrant Pain in 45yo Female",
    specialty: "General Surgery",
    patientAgeGender: "45-year-old Female",
    chiefComplaint: "Severe, constant RUQ abdominal pain for 14 hours following a heavy steak dinner",
    vitals: {
      bp: "138/86 mmHg",
      hr: "104 bpm",
      rr: "20 bpm",
      temp: "38.5°C",
      o2sat: "98% on room air"
    },
    initialPrompt: "Doctor, I'm the surgical intern on call. A 45yo female presented with constant RUQ pain, fever, and leukocytosis (WBC 16.2). Her ultrasound shows GB wall of 5.5mm and gallstones. Should we take her to the OR now?",
    keyTakeaway: "Acute cholecystitis management requires fluid resuscitation, IV antibiotics, and early laparoscopic cholecystectomy with Critical View of Safety verification."
  },
  {
    id: "case-trauma-shock",
    title: "Hypotensive Gunshot Wound to Abdomen",
    specialty: "Trauma & Acute Care",
    patientAgeGender: "28-year-old Male",
    chiefComplaint: "Penetrating abdominal trauma from single gunshot wound to epigastrium",
    vitals: {
      bp: "78/42 mmHg",
      hr: "135 bpm",
      rr: "28 bpm",
      temp: "35.2°C",
      o2sat: "92% on NRB mask"
    },
    initialPrompt: "Attending, trauma code yellow arriving in 2 minutes! 28yo male, GSW epigastrium, BP 78/42, HR 135. FAST exam is positive in Morison's pouch and pelvis. What is our immediate plan in the Trauma Bay and OR?",
    keyTakeaway: "Unstable penetrating abdominal trauma + positive FAST = Immediate Damage Control Laparotomy with 4-quadrant packing and MTP resuscitation."
  },
  {
    id: "case-acute-limb",
    title: "Sudden Severe Cold Painful Left Leg",
    specialty: "Vascular Surgery",
    patientAgeGender: "71-year-old Male",
    chiefComplaint: "Sudden onset severe left foot pain, numbness, and inability to dorsiflex ankle for 3 hours",
    vitals: {
      bp: "152/92 mmHg",
      hr: "112 bpm (irregularly irregular / AFib)",
      rr: "18 bpm",
      temp: "36.8°C",
      o2sat: "97% room air"
    },
    initialPrompt: "Surgical consult requested! 71yo male with history of AFib presents with a cold, pale left leg. Femoral pulse is palpable, but popliteal and DP/PT pulses are absent on Doppler. Motor strength in dorsiflexion is 3/5. What is our urgent diagnosis and management?",
    keyTakeaway: "Acute Limb Ischemia (Category IIb threatened limb) requires immediate IV Heparin bolus and urgent surgical embolectomy/revascularization within 4-6 hours."
  }
];
