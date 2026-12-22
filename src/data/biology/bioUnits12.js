import { bio } from './bioHelpers.js';

// ============================================================
// Biologiya 9-sinf (A.Zikiryayev, A.To‘xtayev, 2014)
// I bo‘lim: Organik olamning xilma-xilligi (1—8-§)
// II bo‘lim: Hujayra haqidagi ta’limot (9—18-§)
// Har bir bo'lim nazariya darsi bilan boshlanadi, keyin testlar.
// ============================================================

export const bioUnit1 = {
  id: 'bio1',
  unitLabel: "Section I",
  emoji: '🌍',
  title: "The diversity of the organic world",
  titleUz: "Living and inanimate nature, the world of organisms",
  desc: "§ 1–8: signs of life, levels of structure, viruses, prokaryotes and eukaryotes (Book pp. 5–32)",
  color: 'green',
  bannerBg: 'bg-gradient-to-r from-[#2563eb] to-[#1e40af]',
  lessons: [
    {
      id: 'bio1-t',
      title: "Explanation: Signs of vitality and levels of structure",
      subtitle: "Theory • read first",
      kind: 'theory',
      xp: 10,
      questions: [],
      sections: [
        {
          heading: "Living and inanimate nature",
          text: "An organism is an independent living entity. An inanimate object (rock, metal) decays under the influence of the external environment, and in a living organism, protein is restored - this is the main factor of life.",
          bullets: [
            "All living organisms have a cellular structure",
            "Both the whale and the fly are made of cells",
            "A cell is the smallest unit that embodies all the properties of life"
          ]
        },
        {
          heading: "The main characteristics of living organisms",
          text: "Remember the symbols in Figure 1—this is exactly what the test asks:",
          bullets: [
            "Substance and energy exchange (metabolism)",
            "Nutrition, respiration, excretion",
            "Excitability and movement",
            "Reproduction, growth and development",
            "Homeostasis is keeping the internal environment at the same level"
          ]
        },
        {
          heading: "Levels of structure of life",
          text: "Biological systems go from lower to higher levels:",
          bullets: [
            "Molecule → cell → tissue → organ",
            "Organism → population → biogeocenosis (ecosystem) → biosphere",
            "A tissue is a collection of cells of similar origin, structure and function",
            "Initial evolutionary changes begin in the population"
          ]
        },
        {
          heading: "Diversity of organisms",
          text: "All living things are divided into two large groups:",
          bullets: [
            "Prokaryotes - nucleus incompletely formed (bacteria, blue-green algae)",
            "Eukaryotes - have a true nucleus (plant, fungus, animal)",
            "Viruses are non-cellular form: they live only inside the cell, they store DNA or RNA",
            "Fungi and animals are heterotrophs, plants are mainly autotrophs"
          ]
        }
      ]
    },
    {
      id: 'bio1-1',
      title: "Life signs and degrees",
      subtitle: "Stage 1 • Test",
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio1_1_q1', "What process takes place in a living organism as opposed to an inanimate one?", "protein recovery", ["rock erosion", "metal rust", "water freezing"], "The main factor of life is protein regeneration."),
        bio('bio1_1_q2', "What is the smallest unit of life?", "cell", ["molecule", "tissue", 'organ'], "A cell is the smallest unit that embodies all the properties of life."),
        bio('bio1_1_q3', "What is a collection of cells of similar origin, structure and function called?", "tissue", ['organ', "organism", "population"], "A tissue is a collection of similar cells."),
        bio('bio1_1_q4', "In which row are the structural levels in the correct order?", "molecule → cell → tissue → organ", ["cell → molecule → organ → tissue", "organ → tissue → cell → molecule", "tissue → molecule → cell → organ"], "Levels from lower to higher: molecule, cell, tissue, organ."),
        bio('bio1_1_q5', "What is the main function of biogeocenosis?", "energy storage and distribution", ["maintenance of chromosomes", "control of protein synthesis", "cell division"], "Biogeocenosis is an open, self-regulating system that collects and distributes energy."),
        bio('bio1_1_q6', "What is the name of keeping the internal environment at the same level?", "homeostasis", ["metamorphosis", "osmosis", "diffusion"], "Homeostasis is the constancy of the body's internal environment."),
        bio('bio1_1_q7', "Which organisms feed on heterotrophs?", "fungi and animals", ["green plants", "blue-green algae", "all bacteria"], "Fungi and animals feed on ready-made organic matter."),
        bio('bio1_1_q8', "Why is the movement of plants almost invisible?", "because it's too slow", ["for not moving at all", "only because it moves at night", "as it does not move without water"], "Plants move, but very slowly."),
        bio('bio1_1_q9', "What is the most necessary factor of life, which ensures the continuation of life on our planet?", "increase", ["breathing", "movement", "separate"], "Reproduction is the most necessary factor of life."),
        bio('bio1_1_q10', "What is provided by heredity?", "species stagnation", ["species diversity", "an increase in the number of cells", "acceleration of protein synthesis"], "Heredity ensures the stability of the species."),
        bio('bio1_1_q11', "What increases as a result of volatility?", "species diversity", ["species stagnation", "cell size", "amount of water"], "Variation increases species diversity."),
        bio('bio1_1_q12', "What two processes form the basis of metabolism?", "assimilation and dissimilation", ["mitosis and meiosis", "heredity and variability", "photosynthesis and evaporation"], "Assimilation — synthesis, dissimilation — decomposition.")
      ]
    },
    {
      id: 'bio1-2',
      title: "Viruses, prokaryotes and eukaryotes",
      subtitle: "Stage 2 • Test",
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio1_2_q1', "Where do viruses multiply?", "just inside another cell", ["in the soil", "in the water", "in the air"], "Viruses are intracellular parasites; does not multiply outside the cell."),
        bio('bio1_2_q2', "Which of the nucleic acids are in the composition of viruses?", "only DNA or only RNA", ["both DNA and RNA together", "it won't happen at all", "only protein"], "Viruses are divided into DNA-containing or RNA-containing groups."),
        bio('bio1_2_q3', "What does tobacco mosaic virus contain?", "RNA and protein shell", ["DNA and chitin", "only protein", "nucleus and mitochondria"], "Figure 3: 1 — protein shell, 2 — RNA."),
        bio('bio1_2_q4', "Which organoid is not present in a prokaryotic cell?", "core", ["ribosome", "cytoplasmic membrane", "cell membrane"], "Prokaryotes do not have a formed nucleus, DNA is circular."),
        bio('bio1_2_q5', "What substance is the bacterial cell shell made of?", 'murein', ["chitin", "cellulose", "pectin"], "Prokaryotic cell envelope consists of murein substance."),
        bio('bio1_2_q6', "What does the bacteriophage enter the cell?", "The DNA (or RNA) remains outside the capsid", ["the entire capsid", "only protein", "khivchinini"], "The bacteriophage pushes its genome through a hollow rod."),
        bio('bio1_2_q7', "Blue-green algae belong to which group?", "prokaryotes", ["eukaryotes", "viruses", "fungi"], "Bacteria and blue-green algae are prokaryotes."),
        bio('bio1_2_q8', "What is the process of division in a eukaryotic cell?", "by mitosis", ["by amitosis", "is not divided", "budded"], "In eukaryotes, there is a cell center and a mitotic thread, and division takes place by mitosis."),
        bio('bio1_2_q9', "What is the name of the science that studies viruses?", "virology", ["mycology", "cytology", "genetics"], "Virology is the science of viruses."),
        bio('bio1_2_q10', "Who was the first to identify the causative agent of tobacco mosaic disease?", "D.I. Ivanovsky", ["F. d'Erell", 'L. Paster', "R. Cock"], "In 1892, the Russian scientist D.I. Ivanovsky discovered the tobacco mosaic virus."),
        bio('bio1_2_q11', "What is the name of a virus that infects bacteria?", "bacteriophage", ["bacteroid", "capsid", "vibrio"], "In 1917, F. d'Erell discovered the bacteriophage."),
        bio('bio1_2_q12', "What disease is caused by viruses?", "flu", ["diabetes", "rickets", "to rust"], "Influenza, rabies, rubella are viral diseases.")
      ]
    },
    {
      id: 'bio1-3',
      title: "Part I test",
      subtitle: "Final test • 15 questions",
      kind: 'chest',
      forgiving: true,
      sessionSize: 15,
      xp: 35,
      questions: [
        bio('bio1_3_q1', "What groups are the plant world divided into?", "bottom and high plants", ["unicellular and viruses", "prokaryotes and fungi", "autotrophs and viruses"], "Plants are divided into bottom (water plants) and high (stem) plants."),
        bio('bio1_3_q2', "What is the importance of chitin in the fungal cell?", "is part of the cell membrane", ["carries out photosynthesis", "whitens the blood", "releases oxygen"], "Chitin is found in the structure of the fungal cell shell."),
        bio('bio1_3_q3', "What changes will begin at the population level?", "initial evolutionary changes", ["cell division", "protein synthesis", "photosynthesis"], "Population is the level at which initial evolutionary changes are observed."),
        bio('bio1_3_q4', "What is the biosphere?", "A system that encompasses all forms of life on Earth", ["one cell", "one organ", "one tissue"], "The biosphere is the highest level natural system."),
        bio('bio1_3_q5', "What does blue-green algae enrich the soil with?", "with nitrogen", ["with iron", "with oxygen", "with phosphorus"], "They absorb free nitrogen from the atmosphere and enrich the soil with nitrogen."),
        bio('bio1_3_q6', "What is an organism?", "an independent living being", ["multicellular system only", "cell organoid", "plant variety"], "An organism is an independent living system."),
        bio('bio1_3_q7', "What are the organisms that spread plague?", "fleas on mice and rats", ["mosquitoes", "ticks", "algae"], "Plague bacteria are spread by rodent fleas."),
        bio('bio1_3_q8', "What organisms are eukaryotes?", "plants, fungi, animals", ["only bacteria", "viruses and phages", "only blue-green algae"], "Eukaryotes are plants, fungi and animals."),
        bio('bio1_3_q9', "How do fungi feed?", "at the expense of finished organic matter", ["as a result of photosynthesis", "only at the expense of mineral salts", "only at the expense of water"], "Fungi are heterotrophic and feed on ready-made organic matter."),
        bio('bio1_3_q10', "What is lichen composed of?", "from the symbiosis of fungus and algae", ["from two fungi", "from viruses and bacteria", "from moss and roots"], "Lichen is a symbiosis of fungus and algae (or blue-green algae)."),
        bio('bio1_3_q11', "What is the name of the bacteria that decompose plant and animal remains in the soil?", "putrefactive (saprotrophic) bacteria", ["pathogenic bacteria", "nodular bacteria", "lactic acid bacteria"], "Decomposing bacteria convert the residues into mineral substances."),
        bio('bio1_3_q12', "Where are lactic acid bacteria widely used?", "in the preparation of dairy products", ["in oil refining", "in paper bleaching", "in metal smelting"], "Lactic acid bacteria prepare products such as yogurt and cottage cheese."),
        bio('bio1_3_q13', "Which organisms belong to bottom plants?", "algae", ["mosses", "shears", "flowering plants"], "Bottom plants - algae, high plants - leguminous plants."),
        bio('bio1_3_q14', "How are viruses outside the cell?", "in the crystalline (inactive) state", ["in active motion", "in the state of division", "in budding state"], "Outside the cell, the virus is inactive, stored in a crystalline state."),
        bio('bio1_3_q15', "What are pathogenic bacteria called?", "pathogenic bacteria", ["saprotrophic bacteria", "nodular bacteria", "lactic acid bacteria"], "Pathogenic bacteria cause disease in humans, animals and plants.")
      ]
    }
  ]
};

export const bioUnit2 = {
  id: 'bio2',
  unitLabel: "Part II",
  emoji: '🔬',
  title: "The doctrine of the cell",
  titleUz: "Cytology, cell structure and organoids",
  desc: "§ 9–18: cell theory, prokaryotic and eukaryotic cell, organoids, nucleus, plant cell (Book pages 33–52)",
  color: 'blue',
  bannerBg: 'bg-gradient-to-r from-[#1cb0f6] to-[#0c8ecb]',
  lessons: [
    {
      id: 'bio2-t',
      title: "Explanation: The cell and its organoids",
      subtitle: "Theory • read first",
      kind: 'theory',
      xp: 10,
      questions: [],
      sections: [
        {
          heading: "Cell theory",
          text: "In 1665, the English scientist Robert Hooke saw cells in a section of tree bark and called them \"cellula\". In the 19th century, M. Schleiden and T. Schwann founded the cell theory.",
          bullets: [
            "All living organisms are made up of cells",
            "New cells are formed only by the division of existing cells",
            "The cellular structure of organisms shows that they have the same origin"
          ]
        },
        {
          heading: "Prokaryotic and eukaryotic cells",
          text: "According to the cell structure, organisms are divided into two groups:",
          bullets: [
            "Prokaryote: no nucleus, circular DNA, no mitochondria and plastids, shell - murein",
            "Eukaryote: has a true nucleus, chromosomes, mitochondria and plastids",
            "Cytoplasmic membrane conducts selectively - semi-permeability",
            "Pinocytosis - liquid, phagocytosis - ingestion of solid particles"
          ]
        },
        {
          heading: "Main organoids and functions",
          text: "Learn the function of each organelle—the test often asks:",
          bullets: [
            "Endoplasmic reticulum - channels for transport of substances",
            "Ribosome - protein synthesis",
            "Golgi complex - collection and transport of substances",
            "Lysosome - digestive enzymes, decomposition",
            "Mitochondria - ATF synthesis, crystals, have their own DNA",
            "Cell center (centriole) - forms threads during division"
          ]
        },
        {
          heading: "Nucleus and plant cell",
          text: "The nucleus stores DNA and controls metabolism. The nucleus contains chromatin (DNA + protein) and nucleolus.",
          bullets: [
            "Diploid set — 2n (46 in humans), haploid — n (23 in gametes)",
            "Homologous chromosomes are pairs of chromosomes that have the same shape, size, and strands",
            "Plant cell: thick shell, plastids, well-developed vacuole",
            "Vacuolar juice provides turgor"
          ]
        }
      ]
    },
    {
      id: 'bio2-1',
      title: "Cell theory and structure",
      subtitle: "Stage 1 • Test",
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio2_1_q1', "Who first observed the cell and called it \"cellula\"?", "Robert Hooke", ["Anton van Leeuwenhoek", "M. Schleiden", "T. Schwann"], "In 1665, R. Hooke saw cells in a cross-section of skin tissue."),
        bio('bio2_1_q2', "Who founded the cell theory?", "M. Schleiden and T. Schwann", ["J. Watson and F. Crick", 'G. Mendel va T. Morgan', "N. Vavilov and I. Michurin"], "In the 19th century, Schleiden and Schwann founded the cell theory."),
        bio('bio2_1_q3', "How are new cells formed?", "as a result of the division of existing cells", ["from water by itself", "from protein aggregation", "from viruses"], "This is the second law of cell theory."),
        bio('bio2_1_q4', "Where is genetic information located in a prokaryotic cell?", "in a circular DNA nucleotide", ["inside the nucleus", "in mitochondria", "in the chloroplast"], "In prokaryotes, DNA is circular."),
        bio('bio2_1_q5', "How is the limit of the microscope's visual power determined?", "half the wavelength of light", ["equal to the size of the object", "is equal to the distance between two cells", "depends on the weight of the microscope"], "According to the theory, the limit is half the wavelength of light — 200-300 µm."),
        bio('bio2_1_q6', "What is the selection feature of the cytoplasmic membrane called?", "semi-conductivity", ["phagocytosis", "homeostasis", "diffusion"], "The membrane passes some substances and does not pass some - semi-permeability."),
        bio('bio2_1_q7', "What is the absorption of liquids into cells called?", "pinocytosis", ["phagocytosis", "broadcasting", "transcription"], "Pinocytosis - liquid, phagocytosis - ingestion of solid particles."),
        bio('bio2_1_q8', "What determines the size and shape of a eukaryotic cell?", "to the task he performs", ["to the number of cores", "to the color of the shell", "at age"], "Depending on their function, the cells take a round, star-shaped, tumor-like shape."),
        bio('bio2_1_q9', "Who was the first scientist to observe a living cell under his microscope?", "A. van Leeuwenhoek", ["R. Hook", "M. Schleiden", "R. Virkhov"], "Levenguk saw living cells in a microscope he made."),
        bio('bio2_1_q10', "Who filled the cell theory with the rule \"every cell is from a cell\"?", "R. Virkhov", ["R. Hook", "A. van Leeuwenhoek", 'G. Mendel'], "R. Virkhov added this rule to the cell theory."),
        bio('bio2_1_q11', "What is phagocytosis?", "absorption of solid particles into cells", ["liquid absorption", "cell division", "protein synthesis"], "Phagocytosis - solid particles, pinocytosis - liquid absorption."),
        bio('bio2_1_q12', "What is the cytoplasmic membrane mainly made of?", "of proteins and lipids", ["of carbohydrate and salt", "From DNA and RNA", "from chitin and murein"], "The basis of the membrane is made up of protein and lipid molecules.")
      ]
    },
    {
      id: 'bio2-2',
      title: "Organoids and nucleus",
      subtitle: "Stage 2 • Test",
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio2_2_q1', "Protein synthesis takes place in which organoid?", "in the ribosome", ["in mitochondria", "in the lysosome", "In the Golgi complex"], "A ribosome is a protein-synthesizing organelle."),
        bio('bio2_2_q2', "What is the main function of mitochondria?", "Synthesis of ATF", ["protein synthesis", "transportation of substances", "cell division"], "Mitochondria synthesize ATF, a universal source of energy."),
        bio('bio2_2_q3', "What are the folds of the mitochondrial inner membrane called?", "crystals", ["cisterns", "golds", "grenades"], "The folds of the inner membrane are crystals, there are many enzymes in them."),
        bio('bio2_2_q4', "What is the function of a lysosome?", "break down substances (digestion)", ["protein synthesis", "synthesis of ATF", "core protection"], "There are digestive enzymes in the lysosome."),
        bio('bio2_2_q5', "What are the two main functions of the nucleus?", "stores genetic information and controls metabolism", ["digests and breaks down protein", "releases oxygen and decomposes water", "divides and nourishes the cell"], "The nucleus stores DNA, reproduces and controls metabolism."),
        bio('bio2_2_q6', "How is a diploid set determined?", '2n', ['n', '3n', '4n'], "Diploid — 2n, haploid — n."),
        bio('bio2_2_q7', "How many chromosomes are there in a human somatic cell?", '46', ['23', '48', '104'], "In humans, there are 46 diploid sets, and 23 in gametes."),
        bio('bio2_2_q8', "What is chromatin?", "of DNA and protein", ["of RNA and lipids", "of carbohydrate and salt", "of water and enzyme"], "Chromatin is a combination of DNA and protein, an extended part of a chromosome."),
        bio('bio2_2_q9', "What is located in the granular endoplasmic reticulum?", "ribosomes", ["lysosomes", "crystals", "nuclei"], "Granular EPS contains ribosome particles on its surface."),
        bio('bio2_2_q10', "What does the center of the cell produce during division?", "division threads", ["nuclear skin", "vacuole juice", "protein shell"], "Centrioles form a division thread and pull chromosomes to the poles."),
        bio('bio2_2_q11', "Which organoid is best developed in a plant cell?", "vacuole", ["centriole", "cell center", "lysosome"], "Large vacuoles and plastids are well developed in the plant cell."),
        bio('bio2_2_q12', "What is the pigment in the chloroplast?", "chlorophyll", ["hemoglobin", 'melanin', "chitin"], "Chlorophyll absorbs light and provides photosynthesis.")
      ]
    },
    {
      id: 'bio2-3',
      title: "Section II test",
      subtitle: "Final test • 15 questions",
      kind: 'chest',
      forgiving: true,
      sessionSize: 15,
      xp: 35,
      questions: [
        bio('bio2_3_q1', "What is the main difference between a plant cell and an animal cell?", "have plastids and a thick shell", ["there is no core at all", "no ribosome", "there is no membrane"], "A plant cell has plastids, a thick membrane, and a large vacuole."),
        bio('bio2_3_q2', "What process takes place in the chloroplast?", "photosynthesis", ["protein digestion", "ATF breakdown", "DNA replication"], "Organic matter is formed in plastids at the expense of light energy."),
        bio('bio2_3_q3', "What does the vacuole produce?", "osmotic pressure and turgor state", ["genetic code", "protein shell", "crystals"], "Vacuolar juice creates osmotic pressure and keeps the cell in a tense (turgor) state."),
        bio('bio2_3_q4', "What chromosomes are called homologous chromosomes?", "a pair of chromosomes of the same shape, size and strands", ["chromosomes of different shapes", "only sex chromosomes", "only one chromosome"], "A pair of chromosomes of the same shape, size and strand is homologous."),
        bio('bio2_3_q5', "What is the set of chromosomes of a gamete?", "haploid", ['diploid (2n)', 'triploid (3n)', 'tetraploid (4n)'], "Only one of the pair becomes a gamete - the haploid set."),
        bio('bio2_3_q6', "According to the symbiosis hypothesis, mitochondria originated from which cell?", "from an aerobic prokaryote", ["from the nucleus", "from the Golgi complex", "from the virus"], "Mitochondria and chloroplasts are thought to be prokaryotes of independent origin."),
        bio('bio2_3_q7', "What is the role of the endoplasmic reticulum?", "transportation of substances", ["Synthesis of ATF", "storage of genetic information", "protein digestion"], "EPS are membrane channels that transport substances."),
        bio('bio2_3_q8', "What does the Golgi complex do?", "collects and transports substances", ["divides the cell", "releases oxygen", "stores chromosomes"], "Substances formed in EPS are transported to the Golgi complex and processed."),
        bio('bio2_3_q9', "Lysosomes are formed from which organoid?", "from the Golgi complex", ["from mitochondria", "from the nucleus", "from the ribosome"], "Lysosomes are formed from the swelling of the Golgi complex."),
        bio('bio2_3_q10', "What are the three types of plastids?", "chloroplast, chromoplast, leucoplast", ["ribosome, lysosome, vacuole", "mitochondria, nucleus, centriole", "EPS, Golgi, nucleolus"], "Plastids are divided into three types according to their color and function."),
        bio('bio2_3_q11', "How many layers of membrane does the nuclear shell consist of?", '2 ta', ['1 ta', '3 ta', '4 ta'], "The nuclear shell is a two-layer membrane; it has holes in it."),
        bio('bio2_3_q12', "What does the nucleus produce?", "ribosomal RNA and ribosomal particles", ["DNA copy", "ATF molecules", "digestive enzymes"], "The nucleus synthesizes ribosomal RNA."),
        bio('bio2_3_q13', "What does the fact that mitochondria and chloroplasts have their own DNA?", "they originated from independent prokaryotes", ["they are caused by a virus", "they do not depend on the nucleus", "they are indivisible"], "According to the symbiosis hypothesis, they were previously independent prokaryotes."),
        bio('bio2_3_q14', "What is the smallest cell organelle?", "ribosome", ["mitochondria", "core", "lysosome"], "The ribosome is the smallest but most abundant organelle."),
        bio('bio2_3_q15', "Where are dissolved substances collected and stored in the cell?", "in the vacuole", ["in the nucleus", "in the ribosome", "in mitochondria"], "Vacuolar juice accumulates substances and provides turgor.")
      ]
    }
  ]
};
