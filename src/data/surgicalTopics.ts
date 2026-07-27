import { SurgicalTopic } from "../types";

export const SURGICAL_TOPICS: SurgicalTopic[] = [
  {
    id: "lap-cholecystectomy",
    title: "Laparoscopic Cholecystectomy",
    specialty: "General Surgery",
    category: "Hepatobiliary Surgery",
    shortDesc: "Gold-standard minimally invasive resection of the gallbladder for symptomatic cholelithiasis and acute cholecystitis.",
    difficulty: "Student",
    estimatedReadTime: "8 mins",
    anatomicalLandmarks: [
      "Triangle of Calot (Cystic artery, Cystic duct, Common Hepatic Duct)",
      "Rouviere's Sulcus",
      "Lower 1/3 of gallbladder liver bed",
      "Infundibulum of Gallbladder"
    ],
    indications: [
      "Symptomatic cholelithiasis (biliary colic)",
      "Acute or chronic cholecystitis",
      "Gallbladder dyskinesia (EF < 35% on HIDA)",
      "Gallbladder polyps > 10mm"
    ],
    contraindications: [
      "Inability to tolerate pneumoperitoneum (Uncorrected shock)",
      "Severe uncorrected coagulopathy",
      "Suspected gallbladder carcinoma (relative - requires open resection)"
    ],
    operativeSteps: [
      {
        stepNumber: 1,
        title: "Pneumoperitoneum & Port Placement",
        description: "Obtain umbilical access (Veress needle or open Hasson technique) and insufflate CO2 to 12-15 mmHg. Place 10mm umbilical scope port, 10mm epigastric working port, and two 5mm right subcostal retraction ports.",
        keyLandmark: "Umbilicus & Linea Alba",
        pitfallOrWarning: "Avoid injury to inferior epigastric vessels during subcostal port placement."
      },
      {
        stepNumber: 2,
        title: "Retraction & Exposure of Calot's Triangle",
        description: "Grasp gallbladder fundus and push cephalad over the liver edge. Grasp infundibulum laterally and inferiorly to open the Triangle of Calot.",
        keyLandmark: "Infundibulum / Hartman's Pouch",
        pitfallOrWarning: "Medial traction can pull the common bile duct into alignment with the cystic duct, risking misidentification!"
      },
      {
        stepNumber: 3,
        title: "Achievement of the Critical View of Safety (CVS)",
        description: "Dissect fibrofatty tissue from Calot's triangle. Clear lower 1/3 of gallbladder from liver bed. Confirm ONLY TWO structures (cystic duct and cystic artery) enter the gallbladder.",
        keyLandmark: "Critical View of Safety (Strasberg)",
        pitfallOrWarning: "Do NOT clip or cut any tubular structure until CVS is 100% verified by surgical team!"
      },
      {
        stepNumber: 4,
        title: "Ligation & Division of Duct and Artery",
        description: "Apply titanium clips to cystic duct (2 proximal, 1 distal) and cystic artery, then divide with endoscopic scissors.",
        keyLandmark: "Cystic Duct Junction",
        pitfallOrWarning: "Leave adequate cuff on cystic duct stump to prevent clip displacement."
      },
      {
        stepNumber: 5,
        title: "Gallbladder Dissection & Extraction",
        description: "Hook electrocautery is used to dissect gallbladder off the hepatic fossa from infundibulum to fundus. Place in retrieval bag and extract via umbilical port.",
        keyLandmark: "Hepatic Fossa",
        pitfallOrWarning: "Inspect liver bed carefully for hemostasis and aberrant bile ducts of Luschka."
      }
    ],
    complications: [
      {
        name: "Common Bile Duct Injury (Strasberg E1-E5)",
        prevention: "Meticulous achievement of Critical View of Safety before clipping; perform intraoperative cholangiogram if anatomy is unclear."
      },
      {
        name: "Postoperative Bile Leak",
        prevention: "Secure cystic duct clips firmly; check for duct of Luschka leaks on gallbladder bed."
      },
      {
        name: "Port Site Hernia",
        prevention: "Fascial closure of all port sites >= 10mm."
      }
    ],
    highYieldPearls: [
      "Strasberg's Critical View of Safety requires 3 criteria: Calot triangle cleared of fat, lower 1/3 of GB off liver bed, ONLY 2 structures seen entering GB.",
      "The most common cause of CBD injury is misidentifying the Common Bile Duct as the Cystic Duct.",
      "Charcot's Triad (Fever, RUQ pain, Jaundice) + Hypotension & Altered Mental Status = Reynolds Pentad (Acute Suppurative Cholangitis)."
    ],
    icdCode: "K80.20 / 0FT44ZZ"
  },
  {
    id: "lap-appendectomy",
    title: "Laparoscopic Appendectomy",
    specialty: "General Surgery",
    category: "Emergency General Surgery",
    shortDesc: "Emergency minimally invasive resection of an inflamed appendix for acute appendicitis.",
    difficulty: "Student",
    estimatedReadTime: "6 mins",
    anatomicalLandmarks: [
      "Teniae Coli of Cecum converging at appendix base",
      "Mesoappendix & Appendiceal Artery",
      "Ileo-cecal Valve",
      "McBurney's Point"
    ],
    indications: [
      "Acute uncomplicated appendicitis",
      "Complicated appendicitis (perforated / gangrenous) after stabilization"
    ],
    contraindications: [
      "Large phlegmon or abscess (often managed non-operatively with antibiotics + percutaneous drain first)",
      "Inability to tolerate general anesthesia"
    ],
    operativeSteps: [
      {
        stepNumber: 1,
        title: "Port Placement & Abdominal Exploration",
        description: "10mm umbilical port for camera, 5mm suprapubic port, and 5mm left lower quadrant port. Perform diagnostic laparoscopy to rule out gynecologic pathology (Meckel's, ovarian torsion).",
        keyLandmark: "Pelvic brim & Cecum",
        pitfallOrWarning: "Inspect terminal ileum 2 feet proximally for Meckel's diverticulum if appendix appears normal."
      },
      {
        stepNumber: 2,
        title: "Identification & Mobilization of Appendix",
        description: "Follow the anterior teniae coli of the cecum inferiorly to the base of the appendix. Elevate appendix using grasper.",
        keyLandmark: "Teniae Coli Convergence",
        pitfallOrWarning: "Avoid retrocecal tear by gentle traction on the appendix or mesoappendix."
      },
      {
        stepNumber: 3,
        title: "Division of Mesoappendix",
        description: "Create a window in the mesoappendix at the base of appendix. Ligate appendiceal artery using electrocautery vessel sealer (LigaSure / Harmonic) or endoclips.",
        keyLandmark: "Appendiceal Artery (branch of Ileocolic A.)",
        pitfallOrWarning: "Ensure primary blood supply is skeletonized cleanly without tearing mesoappendix."
      },
      {
        stepNumber: 4,
        title: "Base Ligation & Appendix Transection",
        description: "Apply Endoloop sutures or an endoscopic linear stapler across the healthy base of the appendix on cecal tissue. Transect appendix.",
        keyLandmark: "Cecal-Appendiceal Junction",
        pitfallOrWarning: "Do not leave an appendiceal stump > 5mm to prevent stump appendicitis."
      },
      {
        stepNumber: 5,
        title: "Specimen Retrieval & Irrigation",
        description: "Place appendix in an Endobag and extract through umbilical port. Irrigate pelvic cavity if purulent fluid present.",
        keyLandmark: "Pouch of Douglas / Pelvic dip",
        pitfallOrWarning: "Avoid pulling infected appendix through port incision directly without a bag to prevent wound infection."
      }
    ],
    complications: [
      {
        name: "Intra-abdominal Abscess",
        prevention: "Copious irrigation in perforated cases; complete evacuation of purulent fluid and appendicolith."
      },
      {
        name: "Stump Appendicitis",
        prevention: "Transect appendix strictly within 3-5mm of the cecal wall base."
      }
    ],
    highYieldPearls: [
      "Alvarado Score >= 7 strongly indicates acute appendicitis.",
      "Mesoappendix contains appendiceal artery, a branch of the ileocolic artery (from SMA).",
      "Obturator sign (internal rotation of flexed thigh) indicates pelvic appendix; Psoas sign (passive hip extension) indicates retrocecal appendix."
    ],
    icdCode: "K35.80 / 0DTJ4ZZ"
  },
  {
    id: "inguinal-hernia-repair",
    title: "Inguinal Hernia Repair (Lichtenstein / TAPP / TEP)",
    specialty: "General Surgery",
    category: "Hernia & Abdominal Wall",
    shortDesc: "Tension-free mesh repair of direct or indirect inguinal hernia sac defect.",
    difficulty: "Intern",
    estimatedReadTime: "10 mins",
    anatomicalLandmarks: [
      "Hesselbach's Triangle (Inferior Epigastric, Rectus Abdominis, Inguinal Ligament)",
      "Deep & Superficial Inguinal Rings",
      "Spermatic Cord (Vas Deferens, Testicular Vessels)",
      "Iliopubic Tract, Triangle of Doom & Triangle of Pain"
    ],
    indications: [
      "Symptomatic inguinal hernia (pain, bulge, functional restriction)",
      "Incarcerated or strangulated inguinal hernia (EMERGENCY)"
    ],
    contraindications: [
      "Active systemic infection or peritonitis (avoid synthetic mesh in infected fields)",
      "Asymptomatic or minimally symptomatic hernia in high-risk frail patient (watchful waiting)"
    ],
    operativeSteps: [
      {
        stepNumber: 1,
        title: "Incision & Aponeurosis Exposure",
        description: "Oblique skin incision parallel to inguinal ligament. Divide Scarpa's fascia down to External Oblique Aponeurosis and identify external ring.",
        keyLandmark: "External Oblique Aponeurosis & External Ring",
        pitfallOrWarning: "Protect ilioinguinal nerve running on anterior surface of spermatic cord!"
      },
      {
        stepNumber: 2,
        title: "Cord Mobilization & Sac Dissection",
        description: "Mobilize spermatic cord at pubic tubercle. Dissect indirect hernia sac off anterolateral cord structures back through deep ring into retroperitoneum.",
        keyLandmark: "Internal Ring & Cremasteric Fibers",
        pitfallOrWarning: "In direct hernia, sac is lateral to Inferior Epigastrics; indirect sac is lateral."
      },
      {
        stepNumber: 3,
        title: "Mesh Preparation & Fixation",
        description: "Place synthetic mesh over floor of inguinal canal. Suture inferior edge to inguinal ligament and medial edge to conjoined tendon/rectus sheath.",
        keyLandmark: "Pubic Tubercle (overlap by 1-2 cm)",
        pitfallOrWarning: "Failure to overlap pubic tubercle is the #1 cause of recurrence!"
      },
      {
        stepNumber: 4,
        title: "Keyhole Creation & Closure",
        description: "Keyhole cut in lateral mesh to accommodate cord structures tightly without strangulating testicular vessels. Reapproximate External Oblique.",
        keyLandmark: "Internal Ring Mesh Aperture",
        pitfallOrWarning: "Avoid catching iliohypogastric or genital branch of genitofemoral nerve in mesh sutures."
      }
    ],
    complications: [
      {
        name: "Chronic Postoperative Inguinal Pain (CPIP)",
        prevention: "Identify and protect Ilioinguinal, Iliohypogastric, and Genitofemoral nerves; avoid blind deep suturing."
      },
      {
        name: "Ischemic Orchitis / Testicular Atrophy",
        prevention: "Avoid skeletonizing distal indirect sac too aggressively or creating excessively tight mesh keyhole."
      }
    ],
    highYieldPearls: [
      "Direct Hernia: Medial to inferior epigastric vessels, inside Hesselbach's triangle, due to weakness in transverse fascia.",
      "Indirect Hernia: Lateral to inferior epigastric vessels, through deep internal ring into scrotum, persistent process vaginalis.",
      "Triangle of Doom: External iliac artery & vein (bounded by vas deferens medially, spermatic vessels laterally). Do NOT place staples here!"
    ],
    icdCode: "K40.90 / 0YUA0JZ"
  },
  {
    id: "femoral-popliteal-bypass",
    title: "Femoral-Popliteal Bypass (Fem-Pop)",
    specialty: "Vascular Surgery",
    category: "Lower Extremity Revascularization",
    shortDesc: "Revascularization procedure for severe peripheral artery disease (PAD) bypassing superficial femoral artery occlusion.",
    difficulty: "Senior Resident",
    estimatedReadTime: "12 mins",
    anatomicalLandmarks: [
      "Femoral Triangle (Common Femoral Artery, Deep/Profunda, SFA)",
      "Great Saphenous Vein (GSV)",
      "Popliteal Fossa & Popliteal Artery (Above vs Below Knee)",
      "Sartorius Muscle & Adductor Canal"
    ],
    indications: [
      "Critical Limb Threatening Ischemia (CLTI - rest pain, tissue loss, non-healing ulcer)",
      "Severe disabling claudication refractory to medical therapy & exercise"
    ],
    contraindications: [
      "Lack of adequate distal runoff vessel",
      "Non-salvageable gangrenous limb (requires primary amputation)",
      "Severe non-ambulatory status with end-stage dementia"
    ],
    operativeSteps: [
      {
        stepNumber: 1,
        title: "Inflow & Outflow Exposure",
        description: "Expose Common Femoral Artery (CFA) via groin incision. Expose Popliteal Artery (above or below knee) via medial thigh/leg incision.",
        keyLandmark: "Common Femoral Bifurcation & Popliteal Artery",
        pitfallOrWarning: "Identify femoral nerve laterally to prevent inadvertent traction injury."
      },
      {
        stepNumber: 2,
        title: "Conduit Harvesting (GSV vs PTFE)",
        description: "Harvest ipsilateral Great Saphenous Vein (autologous reverse vein graft or in-situ with valvulotome). Direct autologous vein yields superior long-term patency.",
        keyLandmark: "Saphenofemoral Junction",
        pitfallOrWarning: "Mark orientation of reverse vein graft to ensure unidirectional valve flow."
      },
      {
        stepNumber: 3,
        title: "Systemic Heparinization & Anatomic Tunneling",
        description: "Administer systemic heparin (100 units/kg; ACT > 250s). Create subfascial tunnel following native arterial trajectory.",
        keyLandmark: "Adductor Canal / Subfascial Plane",
        pitfallOrWarning: "Ensure graft is not twisted or kinked during tunneling."
      },
      {
        stepNumber: 4,
        title: "Proximal & Distal End-to-Side Anastomoses",
        description: "Perform end-to-side arterial anastomoses using running 5-0 or 6-0 Prolene sutures under arterial cross-clamping.",
        keyLandmark: "Arteriotomy Heel & Toe",
        pitfallOrWarning: "Flush inflow and outflow vessels thoroughly before final suture tie to prevent atheroembolism."
      }
    ],
    complications: [
      {
        name: "Early Graft Thrombosis",
        prevention: "Maintain adequate systemic blood pressure, ensure smooth technical anastomosis, confirm clear continuous intraop doppler signals."
      },
      {
        name: "Reperfusion Compartment Syndrome",
        prevention: "Monitor lower leg compartments closely; perform four-compartment fasciotomy if ischemic time > 4-6 hours."
      }
    ],
    highYieldPearls: [
      "Autologous Great Saphenous Vein is the conduit of choice for Fem-Pop bypass (5-year patency ~ 70-80% vs 40-50% for PTFE).",
      "Ankle-Brachial Index (ABI) < 0.4 indicates Critical Limb Ischemia.",
      "The 6 Ps of Acute Limb Ischemia: Pain, Pallor, Pulselessness, Paresthesia, Paralysis, Poikilothermia."
    ],
    icdCode: "I70.211 / 041L0ZC"
  },
  {
    id: "trauma-damage-control-laparotomy",
    title: "Trauma Damage Control Laparotomy",
    specialty: "Trauma & Acute Care",
    category: "Trauma & Emergency",
    shortDesc: "Rapid life-saving surgical intervention in exsanguinating trauma patients to halt hemorrhage and contamination.",
    difficulty: "Senior Resident",
    estimatedReadTime: "15 mins",
    anatomicalLandmarks: [
      "Xiphoid process to Pubic Symphysis",
      "Four Quadrants of Abdomen",
      "Foramen of Winslow & Pringle Maneuver",
      "Retroperitoneum Zones 1, 2, and 3"
    ],
    indications: [
      "Traumatic hemorrhagic shock with penetrating or blunt abdominal trauma",
      "Lethal Triad of Trauma: Hypothermia (< 35°C), Coagulopathy, Acidosis (pH < 7.2)"
    ],
    contraindications: [
      "Futility / non-survivable brain death injury",
      "Hemodynamically stable patient without peritonitis (managed non-operatively)"
    ],
    operativeSteps: [
      {
        stepNumber: 1,
        title: "Rapid Midline Incision & Four-Quadrant Packing",
        description: "Full midline xiphoid-to-pubis incision. Immediately pack all 4 quadrants with laparotomy sponges to achieve temporary pressure hemostasis.",
        keyLandmark: "Linea Alba",
        pitfallOrWarning: "Do NOT stop to achieve point hemostasis before completing 4-quadrant packing!"
      },
      {
        stepNumber: 2,
        title: "Systematic Inspection & Hemorrhage Control",
        description: "Systematically unpack one quadrant at a time. Apply vascular clamps, liver suturing/packing, or splenectomy as indicated. Perform Pringle maneuver if hepatic arterial or portal venous bleeding persists.",
        keyLandmark: "Hepatoduodenal Ligament (Pringle Maneuver)",
        pitfallOrWarning: "Limit Pringle clamp time to < 30-45 minutes to prevent liver ischemia."
      },
      {
        stepNumber: 3,
        title: "Contamination Control",
        description: "Rapidly isolate hollow viscus perforations (bowel) with intestinal staple lines without stoma creation or anastomosis.",
        keyLandmark: "Ligament of Treitz & Ileocecal Junction",
        pitfallOrWarning: "Never perform definitive bowel anastomoses during primary damage control stage!"
      },
      {
        stepNumber: 4,
        title: "Temporary Abdominal Closure (TAC / ABTHERA)",
        description: "Place visceral protective plastic layer and negative pressure vacuum dressing (Barker vacuum pack or ABTHERA). Transfer patient directly to ICU for resuscitation.",
        keyLandmark: "Abdominal Fascial Edges",
        pitfallOrWarning: "Do NOT close fascia under tension to prevent Abdominal Compartment Syndrome (ACS)."
      }
    ],
    complications: [
      {
        name: "Abdominal Compartment Syndrome (Bladder Pressure > 20 mmHg)",
        prevention: "Mandatory temporary open abdominal closure; avoid primary fascial closure when bowel is edematous."
      },
      {
        name: "Lethal Triad Exsanguination",
        prevention: "Execute Mass Transfusion Protocol (1:1:1 PRBC:FFP:Platelets), warm IV fluids, rapid transfer to ICU."
      }
    ],
    highYieldPearls: [
      "Lethal Triad: Hypothermia, Acidosis, Coagulopathy.",
      "Pringle Maneuver clamps hepatoduodenal ligament (hepatic artery + portal vein). If bleeding continues, source is IVC or hepatic vein!",
      "Retroperitoneal Hematoma Zones: Zone 1 (Central/Aortic - ALWAYS explore), Zone 2 (Flank/Renal - explore if expanding/pulsatile), Zone 3 (Pelvic - do NOT explore blunt trauma, angioembolize instead)."
    ],
    icdCode: "T07.XXXA / 0WJG0ZZ"
  }
];
