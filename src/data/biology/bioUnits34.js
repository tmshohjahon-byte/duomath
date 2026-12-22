import { bio } from './bioHelpers.js';

// ============================================================
// III bo‘lim: Hayotiy jarayonlarning kimyoviy asoslari (19—34-§)
// IV bo‘lim: Ko‘payish va individual rivojlanish (35—42-§)
// ============================================================

export const bioUnit3 = {
  id: 'bio3',
  unitLabel: "Section III",
  emoji: '⚗️',
  title: "Chemical bases of life processes",
  titleUz: "Cell composition, protein, ATF and photosynthesis",
  desc: "§ 19–34: elemental composition, biomolecules, nucleic acids, metabolism of matter and energy, photosynthesis (Book pages 53–76)",
  color: 'purple',
  bannerBg: 'bg-gradient-to-r from-[#ce82ff] to-[#a559d9]',
  lessons: [
    {
      id: 'bio3-t',
      title: "Explanation: Cell chemistry and metabolism",
      subtitle: "Theory • read first",
      kind: 'theory',
      xp: 10,
      questions: [],
      sections: [
        {
          heading: "Chemical composition",
          text: "There are more than 80 elements in the cell. Four elements make up 98% of them:",
          bullets: [
            "Organogens: C, O, H, N",
            "In small amounts: K, Na, Ca, Mg, Fe, Cl",
            "Water - more than 90% in a plant cell, on average 80% in a multicellular organism",
            "Water participates in hydrolysis and has a large heat capacity"
          ]
        },
        {
          heading: "Organic substances",
          text: "20-30% of the cell is made up of organic compounds (biomolecules). Small molecules are monomers, and large molecules formed from them are polymers.",
          bullets: [
            "Proteins: made up of amino acids (20 types), enzymes are protein in nature",
            "Carbohydrates: Cn(H2O)m, the main source of energy — 17.6 kJ per 1 g",
            "Lipids: energy reserve, phospholipids in the membrane",
            "Nucleic acids: DNA (A, T, G, C) and RNA (A, U, G, C)"
          ]
        },
        {
          heading: "Plastic and energy exchange",
          text: "Metabolism is divided into two parts:",
          bullets: [
            "Assimilation (plastic exchange) is the synthesis of complex substances from simple substances",
            "Dissimilation (energy exchange) — breakdown of complex substances, energy release",
            "Genetic code — expression of 20 amino acids with 4 nucleotides; each amino acid is encoded by 3 nucleotides (triplet).",
            "ATF is a universal source of energy"
          ]
        },
        {
          heading: "Photosynthesis and chemosynthesis",
          text: "Photosynthesis takes place in chloroplasts, solar energy is converted into energy in organic matter (glucose) bonds.",
          bullets: [
            "The source of oxygen released into the atmosphere is photolysis of water",
            "Chlorophyll pigment absorbs light",
            "Chemosynthesis - bacteria without chlorophyll use the energy of chemical reactions",
            "Autotrophs: phototrophs (light) and chemotrophs (chemical energy)"
          ]
        }
      ]
    },
    {
      id: 'bio3-1',
      title: "Elements, water and biomolecules",
      subtitle: "Stage 1 • Test",
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio3_1_q1', "What elements make up the bulk of cell mass?", 'C, O, H, N', ['Fe, Cu, Zn, I', 'Na, K, Cl, Ca', 'Al, Si, Pb, Hg'], "Organogens — carbon, oxygen, hydrogen, nitrogen."),
        bio('bio3_1_q2', "How much water is in a plant cell?", "More than 90%", ["around 10%", "around 50%", "around 30%"], "Water is more than 90% in a plant cell, and about 10% in tooth enamel."),
        bio('bio3_1_q3', "What reaction is water directly involved in?", "hydrolysis", ["condensation", "polymerization", "broadcasting"], "Under the influence of catalysts, water carries out hydrolysis reactions."),
        bio('bio3_1_q4', "What is a monomer?", "a simple organic molecule with a small molecule", ["very large polymer", "inorganic salt", "enzyme"], "Monomers combine to form a polymer (macromolecule)."),
        bio('bio3_1_q5', "Which organic substance is the most abundant and important in the cell?", "proteins", ["carbohydrates", "lipids", "nucleic acids"], "Proteins are the first among the organic substances in the cell."),
        bio('bio3_1_q6', "What is a monomer of a protein?", "amino acid", ["nucleotide", "glucose", "glycerin"], "Proteins are made up of 20 different amino acids."),
        bio('bio3_1_q7', "What is the nature of enzymes?", "protein", ['lipid', "carbohydrate", "mineral salt"], "All biological catalysts are mainly protein in nature."),
        bio('bio3_1_q8', "How much energy is released when 1 g of carbohydrate is broken down?", '17,6 kJ', ['2,8 kJ', '38,9 kJ', '100 kJ'], "In the book: when 1 g of carbohydrate is broken down, 17.6 kJ of energy is released."),
        bio('bio3_1_q9', "How many different chemical elements are found in the cell?", "More than 80", ['20 ta', '40 ta', '120 ta'], "There are more than 80 elements in the cell, 98% of which are 4 organogens."),
        bio('bio3_1_q10', "What is a monomer of lipids?", "glycerol and fatty acids", ["amino acid", "nucleotide", "glucose"], "Lipids are formed from glycerol and fatty acids."),
        bio('bio3_1_q11', "What is the general formula of carbohydrates?", 'Cn(H2O)m', ['CnH2n', 'CnNmOm', 'C2H5OH'], "Carbohydrates are represented by the general formula Cn(H2O)m."),
        bio('bio3_1_q12', "How much water is in tooth enamel?", "About 10%", ["More than 90%", "around 50%", "around 30%"], "Water is about 10% in tooth enamel, more than 90% in a plant cell.")
      ]
    },
    {
      id: 'bio3-2',
      title: "Nucleic acids and metabolism",
      subtitle: "Stage 2 • Test",
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio3_2_q1', "Who discovered the structure of DNA?", "J. Watson and F. Crick", ['G. Mendel va T. Morgan', "R. Hook and M. Schleiden", "N. Vavilov and I. Michurin"], "The DNA double helix was discovered by Watson and Crick in 1953."),
        bio('bio3_2_q2', "What nitrogen base is different from DNA in RNA?", "uracil", ['timin', "adenine", "guanine"], "RNA contains uracil (U) instead of thymine."),
        bio('bio3_2_q3', "How many nucleotides does the genetic code consist of?", '3 ta (triplet)', ['1 ta', '2 ta', '4 ta'], "Each amino acid is encoded by 3 nucleotides - a triplet."),
        bio('bio3_2_q4', "How many amino acids does the genetic code represent?", '20 ta', ['4 ta', '64 ta', '8 ta'], "20 different amino acids are encoded using 4 different nucleotides."),
        bio('bio3_2_q5', "In which organelle is protein biosynthesis carried out?", "in the ribosome", ["in mitochondria", "in the nucleus", "in the vacuole"], "Translation takes place on the ribosome."),
        bio('bio3_2_q6', "What is assimilation?", "synthesis of complex substances from simple substances", ["decomposition of complex substances", "photolysis of water", "cell division"], "Assimilation — plastic exchange, biosynthesis."),
        bio('bio3_2_q7', "What is the universal source of energy?", 'ATF', ['DNK', "glucose", "starch"], "ATF is synthesized in mitochondria and provides energy."),
        bio('bio3_2_q8', "What is the potential energy in one molecule of glucose?", '2800 kJ', ['17,6 kJ', '600 kJ', '38 kJ'], "The energy of bonds in 180 g of glucose is equal to 2800 kJ."),
        bio('bio3_2_q9', "What nitrogen base does thymine pair with in DNA?", "adenine", ["guanine", "cytosine", "uracil"], "The rule of complementarity: A-T, G-C."),
        bio('bio3_2_q10', "What is transcription?", "synthesis of a copy of RNA from DNA in the nucleus", ["Protein synthesis from RNA", "DNA doubling", "Synthesis of ATF"], "In transcription, messenger RNA is synthesized from the DNA matrix."),
        bio('bio3_2_q11', "How much energy is released when 1 g of lipid is broken down?", '38,9 kJ', ['17,6 kJ', '2,8 kJ', '2800 kJ'], "The energy of lipids is twice as much as that of carbohydrates - 38.9 kJ/g."),
        bio('bio3_2_q12', "What is the monomer of nucleic acids?", "nucleotide", ["amino acid", "glucose", "glycerin"], "DNA and RNA are polymers made of nucleotides.")
      ]
    },
    {
      id: 'bio3-3',
      title: "Section III test",
      subtitle: "Final test • 15 questions",
      kind: 'chest',
      forgiving: true,
      sessionSize: 15,
      xp: 35,
      questions: [
        bio('bio3_3_q1', "Where does photosynthesis take place?", "in chloroplasts", ["in mitochondria", "in the ribosome", "in the nucleus"], "Photosynthesis takes place in chloroplasts with the participation of chlorophyll."),
        bio('bio3_3_q2', "What is the source of oxygen released into the atmosphere during photosynthesis?", 'suv', ["carbon dioxide", "glucose", 'ATF'], "As a result of photolysis of water, molecular oxygen is formed."),
        bio('bio3_3_q3', "In what organisms does chemosynthesis occur?", "in bacteria without chlorophyll", ["in green plants", "in animals", "in fungi"], "Chemosynthesis - in some bacteria without chlorophyll pigment."),
        bio('bio3_3_q4', "Energy exchange is divided into how many stages?", '3 ta', ['2 ta', '4 ta', '5 ta'], "Preparation, oxygen-free (incomplete) and oxygenated stage."),
        bio('bio3_3_q5', "What is the stage of the opening process?", "oxygen-free (incomplete) decomposition", ["preparatory stage", "oxygen phase", "photosynthesis"], "The second stage is incomplete or oxygen-free decomposition (decomposition)."),
        bio('bio3_3_q6', "What energy source do phototrophs use?", "from solar energy", ["from the energy of chemical reactions", "from the ATF", "from the heat"], "Phototrophs - the sun, chemotrophs - chemical reaction energy."),
        bio('bio3_3_q7', "Give an example of fibrous proteins.", "wool, hair, muscle and silk proteins", ["hemoglobin and enzymes", "starch and glycogen", "DNA and RNA"], "Fibrous proteins - wool, hair, muscle, silkworm silk."),
        bio('bio3_3_q8', "Where are phospholipids important?", "in cell membranes", ["in the chromosome", "in cell sap", "in the nucleus"], "Phospholipids participate in the formation of membranes."),
        bio('bio3_3_q9', "Chlorophyll is located in which organoid?", "in the chloroplast", ["in mitochondria", "in the ribosome", "in the vacuole"], "Chlorophyll is found in chloroplast granules."),
        bio('bio3_3_q10', "What happens in the preparatory phase of energy exchange?", "complex substances break down into simple substances", ["glucose is completely oxidized", "ATF is synthesized", "protein is synthesized"], "During the preparation stage, nutrients are broken down into simpler substances."),
        bio('bio3_3_q11', "What is formed from glucose in the absence of oxygen (incomplete) decomposition?", "lactic acid or alcohol", ["carbon dioxide and water", "amino acids", "nucleotides"], "During fermentation, glucose breaks down into lactic acid or alcohol."),
        bio('bio3_3_q12', "What is the primary structure of a protein?", "sequence of amino acids", ["spiral shape", "globule shape", "a combination of several proteins"], "Primary structure is the order of amino acids."),
        bio('bio3_3_q13', "What is denaturation?", "loss of the protein's natural structure", ["protein synthesis", "enzyme activation", "cell division"], "The protein structure is destroyed by heating or under the influence of acid."),
        bio('bio3_3_q14', "How do enzymes change the rate of a reaction?", "accelerates several times", ["does not change", "slows down", "stops"], "Enzymes are biological catalysts that accelerate reactions."),
        bio('bio3_3_q15', "ATF provides energy at the expense of what parks?", "due to phosphate bonds", ["due to hydrogen bonds", "due to peptide bonds", "due to ionic bonds"], "When the phosphate bonds in ATF are broken, energy is released.")
      ]
    }
  ]
};

export const bioUnit4 = {
  id: 'bio4',
  unitLabel: "Section IV",
  emoji: '🧬',
  title: "Reproduction and individual development",
  titleUz: "Mitosis, meiosis, fertilization and ontogenesis",
  desc: "§ 35–42: cell cycle, mitosis, types of reproduction, germ cells, meiosis, embryonic and postembryonic development (Book pages 77–102)",
  color: 'yellow',
  bannerBg: 'bg-gradient-to-r from-[#ffc800] to-[#e6a800]',
  lessons: [
    {
      id: 'bio4-t',
      title: "Explanation: Mitosis, meiosis and development",
      subtitle: "Theory • read first",
      kind: 'theory',
      xp: 10,
      questions: [],
      sections: [
        {
          heading: "Cell cycle and mitosis",
          text: "The cell cycle consists of interphase and division. Interphase stages: G1 (protein and RNA synthesis), S (DNA reduplication), G2.",
          bullets: [
            "Stages of mitosis: prophase → metaphase → anaphase → telophase",
            "In metaphase, the chromosomes are arranged evenly in the equatorial plane",
            "In anaphase, chromatids move towards the poles",
            "As a result of mitosis, 2 identical (diploid) cells are formed"
          ]
        },
        {
          heading: "Types of reproduction",
          text: "In asexual reproduction, a new organism develops from one or more somatic cells, the genotype is the same.",
          bullets: [
            "Division: amoeba, euglena, infusoria",
            "Budding: yeast, hydra",
            "Fragmentation: white planaria",
            "Vegetative reproduction: strawberry (creeping stem), potato (nodule), onion (bulb)"
          ]
        },
        {
          heading: "Sexual reproduction and meiosis",
          text: "Meiosis is a reduction division: 4 haploid cells are formed from one diploid cell, consists of two divisions.",
          bullets: [
            "In division I of meiosis, homologous chromosomes are paired (conjugation)",
            "Crossing over is the exchange of parts of homologous chromosomes",
            "During fertilization, the diploid set is restored, a zygote is formed",
            "Double fertilization in flowering plants (discovered by S.G. Navashin)"
          ]
        },
        {
          heading: "Ontogenesis",
          text: "Ontogeny is the individual development of an organism. Embryonic period: cleavage → blastula → gastrula → organogenesis.",
          bullets: [
            "Cell sheets: ectoderm, endoderm, mesoderm",
            "Postembryonic Development: True or False (Metamorphosis)",
            "Metamorphosis — frog, butterfly, ascidian",
            "Biogenetic law: ontogeny is a short repetition of phylogeny"
          ]
        }
      ]
    },
    {
      id: 'bio4-1',
      title: "Types of mitosis and reproduction",
      subtitle: "Stage 1 • Test",
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio4_1_q1', "In which row are the stages of mitosis correct?", "prophase → metaphase → anaphase → telophase", ["anaphase → prophase → telophase → metaphase", "metaphase → telophase → prophase → anaphase", "telophase → anaphase → metaphase → prophase"], "Mitosis takes place in these four stages."),
        bio('bio4_1_q2', "At what stage of interphase does DNA reduplication take place?", "In the C stage", ["in the G1 phase", "in the G2 phase", "in telophase"], "G1 — protein synthesis, S — DNA synthesis (reduplication)."),
        bio('bio4_1_q3', "How many cells are formed as a result of mitosis?", "2 identical cells", ["4 haploid cells", "1 cell", "8 cells"], "Mitosis - gives 2 cells, keeping the diploid set."),
        bio('bio4_1_q4', "How does yeast grow?", "budded", ["divided", "vegetative", "fertilized"], "Yeast grows by budding."),
        bio('bio4_1_q5', "With which organ does the potato reproduce vegetatively?", "with a knot", ["with onion head", "with rhizome", "with seeds"], "Propagate by potato nodules."),
        bio('bio4_1_q6', "What is the genotype in asexual reproduction?", "identical (similar to the parent organism)", ["always different", "haploid", "mutated"], "In asexual reproduction, the offspring have the same genotype."),
        bio('bio4_1_q7', "How does amoeba reproduce?", "with equal division into two", ["budded", "fertilized", "vegetative"], "Simple unicellular animals are divided into two equal parts."),
        bio('bio4_1_q8', "What is the biological significance of mitosis?", "restores the number of cells in the body and maintains the same heredity", ["produce haploid cells", "redistributes genes", "causes mutation"], "Mitosis ensures growth, repair and continuity of heredity."),
        bio('bio4_1_q9', "What happens in the G2 phase of interphase?", "the cell prepares to divide", ["DNA doubles", "chromosomes go to the poles", "the nucleus splits"], "G2 is the stage of preparation for division."),
        bio('bio4_1_q10', "How does a hydra reproduce?", "budded", ["divided", "fertilized", "vegetative"], "A bud is formed in the body of a hydra, which turns into a new organism."),
        bio('bio4_1_q11', "With which organ does strawberry reproduce vegetatively?", "with a creeping stem", ["with a knot", "with onion head", "with rhizome"], "Strawberries are propagated by creeping stems."),
        bio('bio4_1_q12', "How do white planaria reproduce?", "divided into pieces", ["budded", "fertilized", "with onion head"], "The body of the planaria is divided into pieces, and a new organism emerges from each piece.")
      ]
    },
    {
      id: 'bio4-2',
      title: "Meiosis, fertilization and ontogenesis",
      subtitle: "Stage 2 • Test",
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio4_2_q1', "How many cells are formed as a result of meiosis?", "4 haploid cells", ["2 diploid cells", "1 zygote", "8 diploid cells"], "Meiosis is 2 divisions resulting in 4 haploid cells."),
        bio('bio4_2_q2', "How many divisions does meiosis consist of?", '2 ta', ['1 ta', '3 ta', '4 ta'], "It consists of meiosis I and meiosis II divisions."),
        bio('bio4_2_q3', "How many chromosomes are there in a human germ cell?", '23 ta', ['46 ta', '92 ta', '48 ta'], "Diploid 46, haploid gamete 23."),
        bio('bio4_2_q4', "What happens as a result of fertilization?", "zygote", ['blastula', 'gastrula', "gamete"], "Sperm and egg cell unite to form a zygote."),
        bio('bio4_2_q5', "What are the leaf blades?", "ectoderm, endoderm, mesoderm", ["blastula, gastrula, zygote", "prophase, metaphase, anaphase", "sperm, egg, zygote"], "Three leaflets are formed during gastrulation."),
        bio('bio4_2_q6', "How is development in Baga?", "false (with metamorphosis)", ["right, unchanged", "sexless", "with parthenogenesis"], "A frog goes through a metamorphosis stage."),
        bio('bio4_2_q7', "Who discovered double fertilization in flowering plants?", 'S.G. Navashin', ['G. Mendel', 'T. Morgan', 'N. Vavajlov'], "S.G. double fertilization Navashin discovered."),
        bio('bio4_2_q8', "What is the essence of biogenetic law?", "ontogeny is a short repetition of phylogeny", ["ontogeny does not depend on phylogeny", "every organism develops the same", "meiosis replicates mitosis"], "During the development of the organism, the history of the ancestors is briefly repeated."),
        bio('bio4_2_q9', "What is the pairing of homologous chromosomes called in meiosis I?", "conjugation", ["crossover", "reduplication", "transcription"], "Homologous chromosomes are paired in conjugation."),
        bio('bio4_2_q10', "How does the set of chromosomes change in meiosis?", "decreases from diploid to haploid", ["increases from haploid to diploid", "does not change", "doubles"], "Meiosis is a reduction division: n is formed from 2n."),
        bio('bio4_2_q11', "What is the first process that begins in the zygote after fertilization?", "crushing", ["gastrulation", "organogenesis", "metamorphosis"], "The zygote breaks down to form a blastula."),
        bio('bio4_2_q12', "How many leaflets are formed at the gastrula stage?", '3 ta', ['1 ta', '2 ta', '4 ta'], "Ectoderm, endoderm and mesoderm - three folds.")
      ]
    },
    {
      id: 'bio4-3',
      title: "Section IV test",
      subtitle: "Final test • 15 questions",
      kind: 'chest',
      forgiving: true,
      sessionSize: 15,
      xp: 35,
      questions: [
        bio('bio4_3_q1', "How are chromosomes arranged in metaphase?", "flat in the equatorial plane", ["accumulates at the poles", "in the nucleus", "scattered in the cytoplasm"], "In metaphase, the chromosomes are equidistant from the equator."),
        bio('bio4_3_q2', "What is a crossover?", "exchange of parts of homologous chromosomes", ["DNA reduplication", "cell division", "protein synthesis"], "In conjugation, chromosomes exchange parts - crossing over."),
        bio('bio4_3_q3', "What is separated in anaphase of meiosis I?", "homologous chromosomes", ["chromatids", "nucleus", "centriole"], "In anaphase I, homologous chromosomes go to the poles, chromatids do not separate."),
        bio('bio4_3_q4', "What is the main difference between an egg cell and a sperm cell?", "size and nutrient content", ["mobility", "the presence of the khivchini", "chromosome number"], "Egg cell is large and rich in nutrients, inactive."),
        bio('bio4_3_q5', "What structure is formed as a result of crushing?", 'blastula', ['gastrula', "zygote", "organism"], "The zygote breaks down to form a blastula."),
        bio('bio4_3_q6', "What is the biological significance of metamorphosis?", "Larvae and adults live in different conditions and competition is reduced", ["development accelerates", "the number of chromosomes increases", "the genotype changes"], "Larvae and adults live in different environments—competition for food is reduced."),
        bio('bio4_3_q7', "What happens in the G1 phase of the cell cycle?", "protein and RNA are synthesized rapidly", ["DNA doubles", "chromosomes go to the poles", "the cell divides"], "G1 — preparation for DNA synthesis, protein and RNA synthesis."),
        bio('bio4_3_q8', "What is Partogenesis?", "reproduction without fertilization", ["split into two", "budding", "vegetative reproduction"], "Eukaryotes sometimes reproduce without fertilization - parthenogenesis."),
        bio('bio4_3_q9', "What stages does interphase in the cell cycle include?", 'G1, S va G2', ["prophase, metaphase, anaphase", "meiosis I and meiosis II", "blastula and gastrula"], "Interphase consists of three phases: G1, S, G2."),
        bio('bio4_3_q10', "What happens in telophase?", "the nuclear envelope is restored and two nuclei are formed", ["chromosomes are located at the equator", "DNA doubles", "cell budding"], "In telophase, chromosomes are separated, the nuclear envelope is restored."),
        bio('bio4_3_q11', "What is the biological significance of meiosis?", "creating genetic diversity by forming haploid gametes", ["doubles the number of cells", "does not change heredity", "accelerates protein synthesis"], "Meiosis maintains chromosome number and provides combinatorial diversity."),
        bio('bio4_3_q12', "What kind of sex chromosome does a sperm have?", "X or Y", ["only X", "only Y", 'XX'], "The sperm carries X or Y, the egg has only X."),
        bio('bio4_3_q13', "What is ontogeny?", "individual development of the organism", ["historical development of the species", "cell division", "chromosomal change"], "Ontogeny - development from fertilization to the end of life."),
        bio('bio4_3_q14', "What is the correct sequence of stages of embryonic development?", "cleavage → blastula → gastrula → organogenesis", ["blastula → crushing → organogenesis → gastrula", "gastrula → blastula → crushing → organogenesis", "organogenesis → gastrula → blastula → crushing"], "The embryonic period passes in this order."),
        bio('bio4_3_q15', "What is the function of the S phase in the cell cycle?", "DNA reduplication", ["completion of protein synthesis", "nuclear fission", "cell growth arrest"], "In the C phase, DNA doubles.")
      ]
    }
  ]
};
