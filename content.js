// Snapshot of cloud-resume/content/{en,de}.json. The CV is the source of truth.
window.CONTENT = {
 "en": {
  "name": "Dr. Jeel Swami",
  "title": "Physicist (PhD) | LLM evaluation, scientific computing on HPC, empirical machine learning",
  "location": "Duisburg, Germany",
  "summary": "Condensed matter physicist (PhD 2024) moving into cloud and AI. Eight years of computational research: large first-principles simulation campaigns on SLURM clusters, workflow automation with full provenance in Python, laboratory validation of the predictions, and supervised models for materials property prediction. From June to November 2026 I led a pod of 25 scientists at Mercor who produced and reviewed research-level physics material for training and evaluating frontier language models, and I evaluated where those models' reasoning breaks. From January 2027 I'm in a full-time course in AWS cloud computing and AI at WBS Coding School. Three first-author papers and an invited conference talk.",
  "experience": [
   {
    "role": "Physics Scoping Expert and Pod Lead",
    "org": "Mercor, San Francisco, USA (freelance, remote)",
    "period": "06/2026 – 11/2026",
    "points": [
     "Evaluated whether frontier large language models reason correctly on research-level physics and materials problems. I assessed each step of the reasoning as well as the final answer, and documented every evaluation in a structured review against fixed criteria.",
     "Led a pod of 25 scientists producing and reviewing research material used to train and evaluate frontier models. Onboarded 12 new experts to independent output through line-by-line review of their first submissions.",
     "Promoted twice in three months: subject-matter expert, then physics scoping expert, then pod lead."
    ]
   },
   {
    "role": "Postdoctoral Researcher",
    "org": "University of Duisburg-Essen, Germany",
    "period": "11/2024 – 05/2026",
    "points": [
     "Shortened turnaround on large calculation campaigns by automating input generation and post-processing in Python and pymatgen, running data-intensive workflows on the AmplitUDE and MagnitUDE clusters under SLURM.",
     "Ran three first-principles projects on oxide catalysts and interfaces (V-doped LaCoO3, WO3-x Magnéli phases, strained SrIrO3/SrTiO3), coordinating between the experimental and computational groups.",
     "Managed the group's research data to FAIR principles with FAIRmat (NFDI), preparing metadata and uploading datasets to a NOMAD server."
    ]
   },
   {
    "role": "Doctoral Researcher and Teaching Assistant",
    "org": "Institute of Infrastructure, Technology, Research and Management (IITRAM), Ahmedabad, India",
    "period": "08/2018 – 04/2024",
    "points": [
     "Published three first-author peer-reviewed papers by modelling correlated perovskite oxides from first principles.",
     "Validated the predictions in the laboratory by synthesising the same materials and characterising them with XRD and Rietveld refinement, SEM, EDX, UV-Vis, FTIR and impedance spectroscopy.",
     "Taught undergraduate physics laboratory and tutorials for three years and supervised master's project students."
    ]
   },
   {
    "role": "Assistant Professor and Guest Lecturer (fixed-term); Project Officer",
    "org": "Indian Institute of Teachers Education; Silver Oak University; Vikram A. Sarabhai Community Science Centre, India",
    "period": "02/2022 – 06/2023",
    "points": [
     "Designed and taught pre-PhD courses in physics and research methodology. Led a multidisciplinary team setting up community science centres across Gujarat."
    ]
   }
  ],
  "projects": [
   {
    "name": "funding-qa-de",
    "url": "https://github.com/JeelSwami/funding-qa-de",
    "text": "Answers German questions about 11 official DFG and ERC funding documents and cites the passages it used. On 50 test questions, vector search found the right passage in the top five for 42 of 45 answerable questions, and no answer contained a claim its cited source didn't support. The README states what this test can't show."
   },
   {
    "name": "nrw-physics-bibliometrics",
    "url": "https://github.com/JeelSwami/nrw-physics-bibliometrics",
    "text": "Covers 26,548 physics articles from thirteen institutions in North Rhine-Westphalia, built on OpenAlex. Their citation ranking depends on one methodological choice: whether papers from very large collaborations are counted."
   },
   {
    "name": "battery-arbitrage-backtest",
    "url": "https://github.com/JeelSwami/battery-arbitrage-backtest",
    "text": "What could a 1 MW / 2 MWh battery have earned on the German day-ahead market? A schedule copied from the previous day captured 66 % of the perfect-foresight optimum in 2019 and 84 % in 2025. A price forecast tested walk-forward recovered 48 % to 65 % of the remaining gap in 2025. Every result traces back to its source rows."
   },
   {
    "name": "energiewende-decoded",
    "url": "https://github.com/JeelSwami/energiewende-decoded",
    "text": "A bilingual study of the German power grid, with sourced datasets and an analysis anyone can rerun."
   },
   {
    "name": "nrw-funding-dashboard",
    "url": "https://github.com/JeelSwami/nrw-funding-dashboard",
    "text": "Traces EU research grants to organisations in North Rhine-Westphalia using the official CORDIS datasets."
   },
   {
    "name": "wortschatz-trainer",
    "url": "https://jeelswami.github.io/wortschatz-trainer/",
    "text": "A free German vocabulary trainer that runs in the browser and works offline once installed. More than 1,000 cards from A1 to C2 with spaced repetition, plus 38 grammar topics and a 30-question placement test. Nouns are colour-coded by gender, and progress stays on the learner's device."
   },
   {
    "name": "Materials band gap prediction",
    "url": "https://github.com/JeelSwami/Materials-Band-Gap-Prediction-ML",
    "text": "Supervised pipeline on a synthetic, physically motivated dataset of 400 compounds: dataset generation, feature engineering, comparison of two model families and error analysis. The simpler model wins, and the write-up explains why."
   },
   {
    "name": "Altermagnet screening toolkit",
    "url": "",
    "text": "Python package for screening altermagnetic candidates in ABO3 perovskites: automated VASP input generation, symmetry screening, k-path construction, and staged run directories in which every result records the inputs that produced it. Private repository, walkthrough on request."
   }
  ],
  "publications": [
   {
    "text": "Swami, J., Dixit, A., Tiwari, B. (2024). Impact of Cr-O hybridization in ACrO3 (A = La, Y): a theoretical investigation. Modern Physics Letters B.",
    "url": "https://doi.org/10.1142/S0217984923502287"
   },
   {
    "text": "Swami, J., Dixit, A., Tiwari, B. (2023). Onset of antiferromagnetic insulator to ferromagnetic half-metal to antiferromagnetic metal transitions in La1-xCaxCrO3 and their microscopic origin. physica status solidi (b).",
    "url": "https://doi.org/10.1002/pssb.202300065"
   },
   {
    "text": "Swami, J., Dixit, A., Tiwari, B. (2019). Effect of magnetic ordering on phonon Raman spectra in magnetic systems. In Advances in Spectroscopy: Molecules to Materials (NCASMM 2018). Springer Singapore.",
    "url": "https://doi.org/10.1007/978-981-15-0202-6_21"
   }
  ],
  "skills": [
   {
    "group": "Programming",
    "items": "Python (fluent, daily since 2018) with NumPy, PyTorch, pymatgen, spglib; Julia; C; Bash. Git, GitHub, Linux, Python packaging."
   },
   {
    "group": "Machine learning",
    "items": "Supervised models for property prediction, feature engineering, model comparison, error analysis, benchmarking against reference data, synthetic dataset design."
   },
   {
    "group": "LLM evaluation",
    "items": "Assessing chains of reasoning on research-level problems against fixed criteria, structured written reviews, scoping tasks that separate understanding from pattern matching, onboarding and calibrating expert contributors."
   },
   {
    "group": "HPC",
    "items": "SLURM job orchestration on two university clusters, automated input generation and post-processing for thousands of calculations, staged run directories with provenance, performance tuning (VI-HPS workshop), Monte Carlo and statistical analysis."
   },
   {
    "group": "Physics",
    "items": "Density functional theory (VASP, Quantum ESPRESSO, Wien2k, Wannier90), correlated electron systems, magnetism; XRD with Rietveld refinement, SEM, EDX, UV-Vis, FTIR, impedance spectroscopy."
   },
   {
    "group": "Research data",
    "items": "FAIR data management with FAIRmat (NFDI), metadata preparation, NOMAD uploads, reproducible workflows."
   },
   {
    "group": "Cloud",
    "items": "Terraform code for AWS (S3, CloudFront, Lambda, DynamoDB), GitHub Actions."
   }
  ],
  "languages": "English (C2), German (B2), Hindi (C2), Gujarati (native).",
  "labels": {
   "profile": "Profile",
   "experience": "Experience",
   "projects": "Projects",
   "publications": "Publications",
   "skills": "Skills",
   "languages": "Languages"
  }
 },
 "de": {
  "name": "Dr. Jeel Swami",
  "title": "Physik (Dr.) | LLM-Evaluation, wissenschaftliches Rechnen auf HPC, empirisches maschinelles Lernen",
  "location": "Duisburg, Deutschland",
  "summary": "Promotion in der Physik der kondensierten Materie (2024), jetzt auf dem Weg in Richtung Cloud und KI. Acht Jahre rechnergestützte Forschung: große First-Principles-Simulationskampagnen auf SLURM-Clustern, Workflow-Automatisierung in Python mit lückenloser Provenienz, Überprüfung der Vorhersagen im Labor und überwachte Modelle zur Vorhersage von Materialeigenschaften. Von Juni bis November 2026 habe ich bei Mercor ein Team von 25 Wissenschaftlerinnen und Wissenschaftlern geleitet, das Physikmaterial auf Forschungsniveau für Training und Evaluation führender Sprachmodelle erstellt und geprüft hat, und ich habe untersucht, an welcher Stelle die Argumentation dieser Modelle bricht. Ab Januar 2027 absolviere ich an der WBS Coding School eine Vollzeit-Weiterbildung zur IT-Fachkraft für AWS Cloud Computing & AI. Drei Publikationen in Erstautorschaft und ein eingeladener Konferenzvortrag.",
  "experience": [
   {
    "role": "Physics Scoping Expert und Pod Lead",
    "org": "Mercor, San Francisco, USA (freiberuflich, remote)",
    "period": "06/2026 – 11/2026",
    "points": [
     "Geprüft, ob führende große Sprachmodelle bei Physik- und Materialproblemen auf Forschungsniveau korrekt argumentieren. Bewertet habe ich jeden Schritt der Argumentation und das Endergebnis, dokumentiert in einem strukturierten Gutachten nach festen Kriterien.",
     "Ein Team von 25 Wissenschaftlerinnen und Wissenschaftlern geleitet, das Forschungsmaterial für Training und Evaluation führender Modelle erstellt und prüft. Zwölf neue Fachleute eingearbeitet, bis sie selbstständig lieferten, durch zeilenweise Durchsicht ihrer ersten Beiträge.",
     "Zwei Beförderungen in drei Monaten: zuerst Fachexpertise, dann Physics Scoping Expert, dann Pod Lead."
    ]
   },
   {
    "role": "Postdoc in der Forschung",
    "org": "Universität Duisburg-Essen, Deutschland",
    "period": "11/2024 – 05/2026",
    "points": [
     "Durchlaufzeiten großer Rechenkampagnen verkürzt, indem ich Eingabeerzeugung und Auswertung in Python und pymatgen automatisiert habe. Die datenintensiven Workflows liefen unter SLURM auf den Clustern AmplitUDE und MagnitUDE.",
     "Drei First-Principles-Projekte zu oxidischen Katalysatoren und Grenzflächen durchgeführt (V-dotiertes LaCoO3, WO3-x-Magnéli-Phasen, verspanntes SrIrO3/SrTiO3) und zwischen den experimentellen und theoretischen Gruppen koordiniert.",
     "Die Forschungsdaten der Gruppe nach FAIR-Prinzipien mit FAIRmat (NFDI) verwaltet: Metadaten aufbereitet und Datensätze auf einen NOMAD-Server hochgeladen."
    ]
   },
   {
    "role": "Promotionsforschung und Lehrassistenz",
    "org": "Institute of Infrastructure, Technology, Research and Management (IITRAM), Ahmedabad, Indien",
    "period": "08/2018 – 04/2024",
    "points": [
     "Drei begutachtete Publikationen in Erstautorschaft zur First-Principles-Modellierung korrelierter Perowskitoxide.",
     "Die Vorhersagen im Labor überprüft: dieselben Materialien synthetisiert und mit XRD und Rietveld-Verfeinerung, REM, EDX, UV-Vis, FTIR und Impedanzspektroskopie charakterisiert.",
     "Drei Jahre lang das physikalische Grundpraktikum und Übungen im Bachelorstudium betreut und Masterprojekte begleitet."
    ]
   },
   {
    "role": "Assistenzprofessur und Gastdozentur (befristet); Project Officer",
    "org": "Indian Institute of Teachers Education; Silver Oak University; Vikram A. Sarabhai Community Science Centre, Indien",
    "period": "02/2022 – 06/2023",
    "points": [
     "Vorbereitungskurse für Promovierende in Physik und Forschungsmethodik entworfen und gehalten. Ein fachübergreifendes Team geleitet, das Wissenschaftszentren für die Öffentlichkeit in ganz Gujarat aufgebaut hat."
    ]
   }
  ],
  "projects": [
   {
    "name": "funding-qa-de",
    "url": "https://github.com/JeelSwami/funding-qa-de",
    "text": "Beantwortet deutsche Fragen zu 11 offiziellen Förderdokumenten von DFG und ERC und belegt jede Antwort mit Textstellen. Bei 50 Testfragen fand die Vektorsuche für 42 von 45 beantwortbaren Fragen die richtige Stelle unter den ersten fünf Treffern, und keine Antwort enthielt eine Aussage, die ihre Quelle nicht stützt. Die README nennt die Grenzen dieser Messung."
   },
   {
    "name": "nrw-physics-bibliometrics",
    "url": "https://github.com/JeelSwami/nrw-physics-bibliometrics",
    "text": "Wertet 26.548 Physikartikel aus dreizehn Einrichtungen in Nordrhein-Westfalen aus, auf Basis von OpenAlex. Die Rangfolge nach Zitationen hängt an einer einzigen methodischen Entscheidung: ob Artikel sehr großer Kollaborationen mitgezählt werden."
   },
   {
    "name": "battery-arbitrage-backtest",
    "url": "https://github.com/JeelSwami/battery-arbitrage-backtest",
    "text": "Was hätte ein Batteriespeicher mit 1 MW / 2 MWh am deutschen Day-Ahead-Markt verdient? Ein vom Vortag übernommener Fahrplan erreichte 2019 66 % des Optimums bei perfekter Voraussicht, 2025 waren es 84 %. Eine Preisprognose im Walk-Forward-Test holte 2025 48 % bis 65 % der verbleibenden Lücke zurück. Jedes Ergebnis lässt sich bis zu den Quellzeilen zurückverfolgen."
   },
   {
    "name": "energiewende-decoded",
    "url": "https://github.com/JeelSwami/energiewende-decoded",
    "text": "Eine zweisprachige Studie zum deutschen Stromnetz, mit belegten Datensätzen und einer Analyse, die sich nachrechnen lässt."
   },
   {
    "name": "nrw-funding-dashboard",
    "url": "https://github.com/JeelSwami/nrw-funding-dashboard",
    "text": "Verfolgt EU-Forschungsförderung bis zu den Einrichtungen in Nordrhein-Westfalen, auf Grundlage der offiziellen CORDIS-Datensätze."
   },
   {
    "name": "wortschatz-trainer",
    "url": "https://jeelswami.github.io/wortschatz-trainer/",
    "text": "Ein kostenloser Vokabeltrainer für Deutsch, der im Browser läuft und nach der Installation offline funktioniert. Über 1.000 Karten von A1 bis C2 mit verteilter Wiederholung, dazu 38 Grammatikthemen und ein Einstufungstest mit 30 Fragen. Substantive sind nach Genus farbig markiert, und der Lernstand bleibt auf dem eigenen Gerät."
   },
   {
    "name": "Vorhersage von Bandlücken",
    "url": "https://github.com/JeelSwami/Materials-Band-Gap-Prediction-ML",
    "text": "Überwachte Pipeline auf einem synthetischen, physikalisch motivierten Datensatz mit 400 Verbindungen: Datensatzerzeugung, Feature Engineering, Vergleich zweier Modellfamilien und Fehleranalyse. Das einfachere Modell gewinnt, und die Auswertung erklärt, warum."
   },
   {
    "name": "Screening-Toolkit für Altermagnete",
    "url": "",
    "text": "Python-Paket zum Screening altermagnetischer Kandidaten unter ABO3-Perowskiten: automatische Erzeugung von VASP-Eingaben, Symmetrie-Screening, Konstruktion der k-Pfade und gestufte Laufverzeichnisse, in denen jedes Ergebnis die Eingaben festhält, aus denen es entstanden ist. Privates Repository, Vorführung auf Anfrage."
   }
  ],
  "publications": [
   {
    "text": "Swami, J., Dixit, A., Tiwari, B. (2024). Impact of Cr-O hybridization in ACrO3 (A = La, Y): a theoretical investigation. Modern Physics Letters B.",
    "url": "https://doi.org/10.1142/S0217984923502287"
   },
   {
    "text": "Swami, J., Dixit, A., Tiwari, B. (2023). Onset of antiferromagnetic insulator to ferromagnetic half-metal to antiferromagnetic metal transitions in La1-xCaxCrO3 and their microscopic origin. physica status solidi (b).",
    "url": "https://doi.org/10.1002/pssb.202300065"
   },
   {
    "text": "Swami, J., Dixit, A., Tiwari, B. (2019). Effect of magnetic ordering on phonon Raman spectra in magnetic systems. In Advances in Spectroscopy: Molecules to Materials (NCASMM 2018). Springer Singapore.",
    "url": "https://doi.org/10.1007/978-981-15-0202-6_21"
   }
  ],
  "skills": [
   {
    "group": "Programmierung",
    "items": "Python (fließend, täglich seit 2018) mit NumPy, PyTorch, pymatgen, spglib; Julia; C; Bash. Git, GitHub, Linux, Python-Paketierung."
   },
   {
    "group": "Maschinelles Lernen",
    "items": "Überwachte Modelle zur Eigenschaftsvorhersage, Feature Engineering, Modellvergleich, Fehleranalyse, Benchmarking gegen Referenzdaten, Entwurf synthetischer Datensätze."
   },
   {
    "group": "LLM-Evaluation",
    "items": "Bewertung von Argumentationsketten bei Aufgaben auf Forschungsniveau nach festen Kriterien, strukturierte schriftliche Gutachten, Aufgaben, die Verständnis von Mustererkennung trennen, Einarbeitung und Kalibrierung von Fachleuten."
   },
   {
    "group": "HPC",
    "items": "SLURM-Jobsteuerung auf zwei Universitätsclustern, automatische Eingabeerzeugung und Auswertung für Tausende von Rechnungen, gestufte Laufverzeichnisse mit Provenienz, Performance-Tuning (VI-HPS-Workshop), Monte-Carlo-Verfahren und statistische Auswertung."
   },
   {
    "group": "Physik",
    "items": "Dichtefunktionaltheorie (VASP, Quantum ESPRESSO, Wien2k, Wannier90), korrelierte Elektronensysteme, Magnetismus; XRD mit Rietveld-Verfeinerung, REM, EDX, UV-Vis, FTIR, Impedanzspektroskopie."
   },
   {
    "group": "Forschungsdaten",
    "items": "FAIR-Datenmanagement mit FAIRmat (NFDI), Aufbereitung von Metadaten, NOMAD-Uploads, reproduzierbare Workflows."
   },
   {
    "group": "Cloud",
    "items": "Terraform-Code für AWS (S3, CloudFront, Lambda, DynamoDB), GitHub Actions."
   }
  ],
  "languages": "Englisch (C2), Deutsch (B2), Hindi (C2), Gujarati (Muttersprache).",
  "labels": {
   "profile": "Profil",
   "experience": "Berufserfahrung",
   "projects": "Projekte",
   "publications": "Publikationen",
   "skills": "Kenntnisse",
   "languages": "Sprachen"
  }
 }
};
