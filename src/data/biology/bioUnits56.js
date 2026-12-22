import { bio } from './bioHelpers.js';

// ============================================================
// V bo‘lim: Genetika asoslari (43—59-§)
// VI bo‘lim: Seleksiya asoslari (60—64-§)
// ============================================================

export const bioUnit5 = {
  id: 'bio5',
  unitLabel: "Section V",
  emoji: '⚛️',
  title: "Basics of genetics",
  titleUz: "Mendel's laws, heredity and variation",
  desc: "§ 43–59: heredity, Mendelian laws, cytological basis of meiosis, sex genetics, mutations, human genetics (Book pages 103–140)",
  color: 'green',
  bannerBg: 'bg-gradient-to-r from-[#2563eb] to-[#1e40af]',
  lessons: [
    {
      id: 'bio5-t',
      title: "Explanation: Mendel's laws and heredity",
      subtitle: "Theory • read first",
      kind: 'theory',
      xp: 10,
      questions: [],
      sections: [
        {
          heading: "Basic concepts",
          text: "Genetics is the study of heredity and variation. Heredity is the property of passing traits and characteristics to generations.",
          bullets: [
            "A gene is a hereditary factor responsible for a trait",
            "Genotype - all genes of an organism, phenotype - visible signs",
            "Dominant character — appears in F1 (capital letter A)",
            "Recessive trait — hidden in F1 (lower case a)",
            "Homozygous — AA or aa, heterozygous — Aa"
          ]
        },
        {
          heading: "Mendel's laws",
          text: "G. Mendel observed 7 pairs of characters in the sweet pea plant and used the hybridological method.",
          bullets: [
            "Law I — homogeneity (dominance) of hybrids of the first syllable",
            "Law II is the law of segregation: 3:1 segregation in F2",
            "Law III — independent distribution of symbols: 9:3:3:1 in diduragai",
            "Under-dominance — intermediate (pink) inheritance",
            "Analytical crossing - crossing of a heterozygote with a recessive homozygote (1:1)"
          ]
        },
        {
          heading: "Chromosome and gender genetics",
          text: "Genes are located on chromosomes. Genes on one chromosome are inherited together (T. Morgan).",
          bullets: [
            "Man: 46 chromosomes — 44 autosomes + 2 sex chromosomes",
            "Female - XX (homogametic), male - XY (heterogametic)",
            "Sex is determined by X or Y sperm from the father",
            "Sex-linked diseases: hemophilia, color blindness (on the X chromosome)"
          ]
        },
        {
          heading: "Variability",
          text: "Variation is genetic (genotypic) and non-heritable (phenotypic).",
          bullets: [
            "A mutation is a change in genetic material, often recessive",
            "Generative mutation is transmitted to the offspring in germ cells",
            "Somatic mutation - in body cells, not transmitted to offspring",
            "Modification variation is influenced by the environment and is not inherited",
            "The reaction norm is the limit of change of the sign under the influence of the environment"
          ]
        }
      ]
    },
    {
      id: 'bio5-1',
      title: "Concepts of heredity and Mendel I–II",
      subtitle: "Stage 1 • Test",
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio5_1_q1', "What does genetics study?", "heredity and variability", ["cell structure", "photosynthesis", "selection"], "Genetics is the science of heredity and variation."),
        bio('bio5_1_q2', "What is the name of the symbol that appears in F1?", "dominant sign", ["recessive trait", "homozygous", "modification"], "The dominant character appears in the first syllable."),
        bio('bio5_1_q3', "How is a heterozygous organism spelled?", 'Aa', ['AA', 'aa', 'AABB'], "Different alleles in a heterozygote: Aa."),
        bio('bio5_1_q4', "What plant did Mendel experiment with?", "sweet peas", ["cotton", "wheat", "corn"], "Mendel studied 7 pairs of traits of sweet peas."),
        bio('bio5_1_q5', "What is Mendel's first law?", "the law of homogeneity of hybrids of the first term", ["divorce law", "law of independent distribution", "the law of gamete purity"], "F1 hybrids are identical - the law of dominance."),
        bio('bio5_1_q6', "What is the F2 ratio when crossing heterozygotes?", '3 : 1', ['9 : 3 : 3 : 1', '1 : 1', "1 : 2 : 1 according to phenotype"], "3:1 according to phenotype, 1:2:1 according to genotype."),
        bio('bio5_1_q7', "What is the sign of premature dominance in F1?", "intermediate (pink) symbol", ["only dominant sign", "only a recessive trait", "the icon does not appear at all"], "Intermediate inheritance is observed in Chala dominance."),
        bio('bio5_1_q8', "What is the content of the gamete purity hypothesis?", "in a hybrid, genetic factors do not mix, only one is transferred to the gamete", ["genes are always added", "a gamete contains only a dominant gene", "gametes are diploid"], "Only one allele from a pair is passed to each gamete."),
        bio('bio5_1_q9', "Who introduced the term \"genetics\" to science?", "W. Bateson", ['G. Mendel', 'T. Morgan', 'N.I. Vavilov'], "Introduced in 1906 by the English scientist W. Bateson."),
        bio('bio5_1_q10', "Who are the scientists who rediscovered Mendel's laws in 1900?", "G. de-Fries, E. Chermak, K. Correns", ["R. Hook, M. Schleiden, T. Schwann", "J. Watson and F. Crick", "Morgan and Navashin"], "1900 is the year of the foundation of the science of genetics."),
        bio('bio5_1_q11', "In what cross will a 3:1 segregation in phenotype be obtained in the F2?", "in crossbreeding of heterozygotes (Aa × Aa)", ["when crossing a homozygote with a homozygote", "when crossing a heterozygote with a recessive", "when planting local varieties"], "As a result of Aa × Aa, the F2 phenotype is 3:1, and the genotype is 1:2:1."),
        bio('bio5_1_q12', "What are allele genes?", "to a pair of genes specifying a character", ["to genes that determine different traits", "to a pair of chromosomes", "to the sum of gametes"], "The pea color genes are paired genes - allelic genes.")
      ]
    },
    {
      id: 'bio5-2',
      title: "Interbreeding and variation",
      subtitle: "Stage 2 • Test",
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio5_2_q1', "What ratio is observed in the F2 in a diduragay cross?", '9 : 3 : 3 : 1', ['3 : 1', '1 : 1', '1 : 2 : 1'], "Separation of two pairs of characters is 9:3:3:1."),
        bio('bio5_2_q2', "What does analytical hybridization determine?", "the genotype of a heterozygous organism", ["level of dominance", "number of mutations", "chromosome number"], "The genotype is determined by crossing a heterozygote with a recessive homozygote."),
        bio('bio5_2_q3', "How are genes on one chromosome inherited?", "together", ["independent", "only dominantly", "only recessively"], "Genes on one chromosome are passed on together (Morgan)."),
        bio('bio5_2_q4', "What are sex chromosomes in humans?", "XX in a woman, XY in a man", ["XY in a woman, XX in a man", "both have XX", "XY in both"], "Female homogametic (XX), male heterogametic (XY)."),
        bio('bio5_2_q5', "What determines the sex of a child?", "X or Y sperm from the father", ["an egg cell from the mother", "chromosome number", "ambient temperature"], "There is only X in the egg cell, the sex is determined by the spermatozoa."),
        bio('bio5_2_q6', "What is mutation?", "to the change of genetic material", ["to environmental changes", "to cell division", "to protein synthesis"], "Mutation is a change at the level of DNA (gene, chromosome)."),
        bio('bio5_2_q7', "Is modification variation inherited?", "no, it won't pass", ["yes, it will always pass", "passes only in plants", "it passes only in animals"], "The modification is environmental and not hereditary."),
        bio('bio5_2_q8', "What is the reaction rate?", "the limit of change of the character under the influence of the environment", ["mutation frequency", "chromosome length", "number of genes"], "The reaction rate is the adaptation limit of the organism."),
        bio('bio5_2_q9', "How many phenotypic groups does the F2 divide into in a diduragay cross?", '4 ta', ['2 ta', '3 ta', '8 ta'], "Phenotype 9:3:3:1 — four groups."),
        bio('bio5_2_q10', "Who discovered that genes are inherited together?", 'T. Morgan', ['G. Mendel', 'N.I. Vavilov', 'S.G. Navashin'], "T. Morgan and his students identified."),
        bio('bio5_2_q11', "What kind of sex cells does the female body produce?", "X-chromosomal only", ["X and Y chromosomes", "only with a Y chromosome", "XX and XY chromosomes"], "Since the female has XX, the egg cell carries only X."),
        bio('bio5_2_q12', "What are the two types of genetic variation?", "mutational and combinatorial", ["modification and phenotypic", "somatic and modification", "only mutation"], "Hereditary variation is mutational and combinatorial.")
      ]
    },
    {
      id: 'bio5-3',
      title: "Section V test",
      subtitle: "Final test • 15 questions",
      kind: 'chest',
      forgiving: true,
      sessionSize: 15,
      xp: 35,
      questions: [
        bio('bio5_3_q1', "What is a phenotype?", "the totality of visible signs of an organism", ["the sum of all genes", "number of chromosomes", "number of mutations"], "Phenotype - external and internal signs."),
        bio('bio5_3_q2', "How is hemophilia inherited?", "Attached to the X chromosome", ["Attached to the Y chromosome", "via an autosome", "only from mother to daughters"], "Hemophilia and color blindness are recessive traits linked to the X chromosome."),
        bio('bio5_3_q3', "What is Down syndrome?", "associated with changes in the number of chromosomes", ["only related to nutrition", "viral disease", "immune disease"], "Down, Klinefelter, Shershevsky-Turner - chromosomal diseases."),
        bio('bio5_3_q4', "Which method of studying genetic diseases analyzes family trees?", "geneological method", ["biochemical method", "cytological method", "statistical method"], "The genealogical method studies heredity by genealogy."),
        bio('bio5_3_q5', "Which hormone is deficient in diabetes?", 'insulin', ['adrenalin', "thyroxine", "testosterone"], "If the pancreas secretes less insulin, the amount of sugar in the blood increases."),
        bio('bio5_3_q6', "Where does generative mutation occur?", "in germ cells", ["in skin cells", "in muscle cells", "in blood cells"], "A mutation in a germ cell is passed on to the offspring."),
        bio('bio5_3_q7', "What is pleiotropy?", "effect of one gene on several traits", ["determination of one trait by more than one gene", "exchange of genes", "an increase in the number of chromosomes"], "Pleiotropy — one gene affects many traits."),
        bio('bio5_3_q8', "What is the effect of non-allelic genes on the same trait called?", "polymer", ["complementarity", "crossover", "dominance"], "In the polymorphic effect, several genes amplify one trait."),
        bio('bio5_3_q9', "What is a genotype?", "the sum of all the genes of an organism", ["sum of external characters", "number of chromosomes", "change of one sign"], "Genotype is a set of genetic factors (genes)."),
        bio('bio5_3_q10', "What causes combinatorial variability?", "due to the recombination of genes (crossover, independent distribution).", ["under the influence of the environment", "due to the change in the amount of water", "at the expense of nutrition"], "New combinations of genes are formed in combinatorial variation."),
        bio('bio5_3_q11', "How is color blindness inherited?", "As a recessive trait linked to the X chromosome", ["Attached to the Y chromosome", "only from mother to daughters", "autosomal dominant"], "Color blindness and hemophilia are recessive traits linked to the X chromosome."),
        bio('bio5_3_q12', "What is the chromosome set in Klinefelter syndrome?", 'XXY', ['XO', 'XXX', 'XYY'], "Klinefelter — XXY, Shershevsky-Turner — XO."),
        bio('bio5_3_q13', "What does the biochemical method help to determine?", "disorders in metabolism", ["chromosome structure", "genealogy", "number of mutations"], "The biochemical method detects enzyme and metabolic disorders."),
        bio('bio5_3_q14', "What does the cytological method study?", "the number and structure of chromosomes", ["character development", "blood groups", "protein content"], "In the cytological method, chromosomes are examined under a microscope."),
        bio('bio5_3_q15', "What question does the twins method answer?", "determines the effect of genotype and environment on the character", ["determines the number of chromosomes", "helps to create variety", "causes mutation"], "Environmental effects are studied by comparing identical twins.")
      ]
    }
  ]
};

export const bioUnit6 = {
  id: 'bio6',
  unitLabel: "Section VI",
  emoji: '🌾',
  title: "Basis of selection",
  titleUz: "Varieties and breeds, selection methods",
  desc: "§ 60-64: centers of origin, artificial selection, hybridization, polyploidy, Uzbek breeders (Book pages 141-148)",
  color: 'blue',
  bannerBg: 'bg-gradient-to-r from-[#1cb0f6] to-[#0c8ecb]',
  lessons: [
    {
      id: 'bio6-t',
      title: "Explanation: Breeding and breeding",
      subtitle: "Theory • read first",
      kind: 'theory',
      xp: 10,
      questions: [],
      sections: [
        {
          heading: "What is selection?",
          text: "Breeding is the science and practice of creating new varieties, breeds, and strains with beneficial traits by humans.",
          bullets: [
            "A variety is a population of plants created by humans",
            "A breed is a population of animals created by humans",
            "A strain is an artificial population of microorganisms",
            "Each variety and breed has its own reaction norm"
          ]
        },
        {
          heading: "Centers of origin",
          text: "N.I. Vavilov identified the centers of origin of cultivated plants.",
          bullets: [
            "Initially 7, now up to 12 centers have been identified",
            "Abyssinia (Ethiopia) - barley, bananas, coffee",
            "Central America - corn, beans, pepper, cocoa",
            "South America — potatoes, pineapples, tobacco"
          ]
        },
        {
          heading: "Selection methods",
          text: "The main methods are artificial selection and hybridization:",
          bullets: [
            "Artificial selection: public and individual",
            "Hybridization: proximate (within species) and distant (interspecies)",
            "Heterosis is the strong development of the first generation hybrid",
            "Polyploidy - artificial increase in the number of chromosomes (increases fertility)",
            "Mutagenesis is the creation of artificial mutations"
          ]
        },
        {
          heading: "Selection of Uzbekistan",
          text: "Cotton, wheat and fruit varieties have been created in our country.",
          bullets: [
            "\"Ulugbek-600\" and \"Sanzor\" varieties of wheat",
            "Academician J.A. Musayev - cotton genetic collection",
            "People's breeder Mr. Rizamat",
            "Microorganism selection is used in the separation of drugs, proteins, and metals"
          ]
        }
      ]
    },
    {
      id: 'bio6-1',
      title: "Variety, breed and centers of origin",
      subtitle: "Stage 1 • Test",
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio6_1_q1', "What does selection learn and create?", "to create new varieties, breeds and strains", ["cell structure", "the genetic code", "photosynthesis"], "Breeding is the creation of a variety, breed, strain with useful characteristics."),
        bio('bio6_1_q2', "What is the variety?", "man-made plant population", ["wild plant species", "group of animals", "type of microorganism"], "A variety is an artificial population of cultivated plants."),
        bio('bio6_1_q3', "Who identified the centers of origin of cultivated plants?", 'N.I. Vavilov', ['G. Mendel', 'T. Morgan', 'I. Michurin'], "Vavilov identified 7 centers, now there are 12."),
        bio('bio6_1_q4', "Where did the potato come from?", "South America", ["Abyssinia", "Central America", "Mediterranean Sea"], "South America is the homeland of potatoes, pineapples and tobacco."),
        bio('bio6_1_q5', "What center does corn belong to?", "Central America", ["Abyssinia", "South America", "India"], "Central America - corn, beans, pepper, cocoa."),
        bio('bio6_1_q6', "What is the breed and variety defined by?", "will have its own reaction norm", ["lives in the wild", "it will be without heredity", "lives only one year"], "Each breed and variety has its own reaction norm."),
        bio('bio6_1_q7', "What is an artificial population of microorganisms called?", "strain", ["variety", "breed", "population"], "A strain is an artificial population of microorganisms."),
        bio('bio6_1_q8', "What is the white leghorn chicken breed famous for?", "lays many eggs", ["abundance of meat", "large size", "wildness"], "White Leghorn is an egg-laying breed."),
        bio('bio6_1_q9', "How many centers of origin of cultivated plants are there now?", '12 ta', ['7 ta', '5 ta', '20 ta'], "Vavilov first identified 7, then up to 12 centers."),
        bio('bio6_1_q10', "What center does the bean belong to?", "Central America", ["Abyssinia", "South America", "India"], "Central America - corn, beans, pepper, cocoa."),
        bio('bio6_1_q11', "Who is the person known as the people's breeder?", "Thank you father", ['J.A. Musayev', 'N.I. Vavilov', 'S.G. Navashin'], "Father Rizamat is famous as a national breeder."),
        bio('bio6_1_q12', "What is a breed?", "human-created animal populations", ["a group of wild animals", "plant variety", "strain of microorganism"], "A breed is an artificially created population of animals.")
      ]
    },
    {
      id: 'bio6-2',
      title: "Selection methods",
      subtitle: "Stage 2 • Test",
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio6_2_q1', "What are the main methods of selection?", "artificial selection and hybridization", ["photosynthesis and respiration", "mitosis and meiosis", "diffusion and osmosis"], "Breeding is based on selection and hybridization."),
        bio('bio6_2_q2', "What is heterosis?", "strong development of the first generation hybrid", ["hereditary disease", "type of mutation", "a decrease in the number of chromosomes"], "Heterosis - hybrid power (hybrid power)."),
        bio('bio6_2_q3', "What is polyploidy?", "artificial increase in the number of chromosomes", ["decrease in the number of chromosomes", "fusion of genes", "loss mutation"], "Polyploid plants are large and productive."),
        bio('bio6_2_q4', "What are the most common polyploid varieties of plants?", "alfalfa, sugar beet, rye", ["cotton and rice", "potatoes and corn", "apple and pear"], "Alfalfa, sugar beet, rye, buckwheat, oil plants."),
        bio('bio6_2_q5', "What is long hybridization?", "interspecific or intergenerational hybridization", ["interbreeding within the same species", "only self-breeding", "artificial mutation"], "Long range hybridization is the crossing of different species."),
        bio('bio6_2_q6', "Why are artificial mutations used in selection?", "to increase genetic diversity", ["to destroy heredity", "to divide the cell", "to dry the variety"], "Mutagenesis gives the breeder new material."),
        bio('bio6_2_q7', "In which field is selection of microorganisms used?", "in obtaining medicine, protein and beneficiating ores", ["only in food", "only in construction", "only in textiles"], "Microorganisms are used in medicine, metallurgy and food production."),
        bio('bio6_2_q8', "What is the basis of individual selection?", "to select individual organisms based on their characteristics", ["to select the entire population", "not to confuse", "to wait for the mutation"], "In individual selection, each organism is evaluated individually."),
        bio('bio6_2_q9', "What is mass selection based on?", "to select the entire population based on its sign", ["to select only one organism", "hybridization", "to form polyploidy"], "In mass selection, many individuals with the same characteristics are separated."),
        bio('bio6_2_q10', "What is close hybridization?", "hybridization of forms within the same species", ["crossbreeding different species", "creation of artificial mutation", "only self-breeding"], "Close hybridization is carried out within a species."),
        bio('bio6_2_q11', "In which generation is heterosis strongly manifested?", "in the first (F1) generation", ["in the second (F2) generation", "only in later generations", "unknown"], "Heterosis is strong in F1 and decreases in the next generation."),
        bio('bio6_2_q12', "What is mutagenesis?", "creation of artificial mutations", ["natural selection", "Hybridization", "vegetative propagation"], "Mutagenesis is carried out by X-rays, ultraviolet rays and chemicals.")
      ]
    },
    {
      id: 'bio6-3',
      title: "Section VI test",
      subtitle: "Final test • 15 questions",
      kind: 'chest',
      forgiving: true,
      sessionSize: 15,
      xp: 35,
      questions: [
        bio('bio6_3_q1', "What are \"Ulugbek-600\" and \"Sanzor\"?", "High-yielding wheat varieties created in istan", ["cotton varieties", "strains of microorganisms", "animal breeds"], "These varieties are adapted to the conditions of our country."),
        bio('bio6_3_q2', "Who contributed to the creation of the cotton genetic collection?", "Academician J.A. Musayev", ['S.G. Navashin', 'N.I. Vavilov', "R. Hook"], "J.A. Musayev and his students worked in cotton selection."),
        bio('bio6_3_q3', "A pure line (variety) is a population of organisms of what kind?", "artificially created by man", ["formed as a result of natural selection", "only wild", "formed by viruses"], "A breed is an artificially created population with stable properties."),
        bio('bio6_3_q4', "What plants are native to the center of Abyssinia (Ethiopia)?", "barley, banana, coffee", ["potato, pineapple", "corn, beans", "cotton, wheat"], "The center of Abyssinia is barley, banana, coffee tree."),
        bio('bio6_3_q5', "What is the purpose of selection in selection?", "to strengthen profitable economic signs", ["to lose the characters", "to break heredity", "to reduce the number of chromosomes"], "Selection preserves useful characters and excludes unnecessary ones."),
        bio('bio6_3_q6', "What is observed in plants as a result of polyploidy?", "large size and high productivity", ["crushing", "loss of mutation", "chromosome loss"], "Polyploid plants actively synthesize organic matter."),
        bio('bio6_3_q7', "What event is used to introduce new varieties of plants?", "excursion", ["exam", "laboratory", "dictation"], "§ 64 - excursion, study of new varieties."),
        bio('bio6_3_q8', "What is extracted from ores using microorganisms?", "metals", ['suv', "sugar", "starch"], "Microorganisms are used to extract metals in metallurgy."),
        bio('bio6_3_q9', "Who created the theoretical foundations of selection?", 'N.I. Vavilov', ['G. Mendel', "R. Hook", 'S.G. Navashin'], "N.I. Vavilov created the doctrine of centers of origin."),
        bio('bio6_3_q10', "What is the main difference between breed and breed?", "variety - plant, breed - animal population", ["variety - wild, breed - cultivated", "the two are the same", "breed exists only in microorganisms"], "Varieties apply to plants, breeds of animals, strains of microorganisms."),
        bio('bio6_3_q11', "What are the two types of artificial selection?", "public and individual", ["near and far", "mutational and combinatorial", "natural and artificial"], "Selection can be public or individual."),
        bio('bio6_3_q12', "What are the two types of hybridization?", "near and far", ["public and individual", "dry and wet", "artificial and natural"], "Hybridization can be within a species or between species."),
        bio('bio6_3_q13', "What is created in the selection of microorganisms?", "strain", ["variety", "breed", "hybrid"], "A new strain is created in microorganisms."),
        bio('bio6_3_q14', "What crop does the name \"Sanzor\" belong to?", "wheat", ["cotton", "rice", "corn"], "\"Sanzor\" and \"Ulugbek-600\" are wheat varieties."),
        bio('bio6_3_q15', "Potatoes, pineapples and tobacco originated from which center?", "South America", ["Abyssinia", "Central America", "Mediterranean Sea"], "Central South America — potatoes, pineapples, tobacco.")
      ]
    }
  ]
};
