const quizData = [
  {
    "question": "What is a solution?",
    "options": ["Pure substance", "Homogeneous mixture of two or more substances", "Heterogeneous mixture", "Compound"],
    "correct": "Homogeneous mixture of two or more substances"
  },
  {
    "question": "In a solution, the substance that dissolves is called the:",
    "options": ["Solvent", "Solute", "Precipitate", "Reactant"],
    "correct": "Solute"
  },
  {
    "question": "A solution in which more solute can still be dissolved is called:",
    "options": ["Saturated solution", "Unsaturated solution", "Supersaturated solution", "Dilute solution"],
    "correct": "Dilute solution"
  },
  {
    "question": "What is the term for a solution that contains the maximum amount of solute that can dissolve at a given temperature?",
    "options": ["Dilute solution", "Saturated solution", "Supersaturated solution", "Unsaturated solution"],
    "correct": "Saturated solution"
  },
  {
    "question": "What is the pOH of a solution with a pH of 3?",
    "options": ["3", "7", "11", "14"],
    "correct": "11"
  },
  {
    "question": "Which of the following is NOT a property of acids?",
    "options": ["Sour taste", "Turns blue litmus red", "Reacts with bases to form salt and water", "Slippery texture"],
    "correct": "Slippery texture"
  },
  {
    "question": "If more solute is added to a saturated solution, what will happen?",
    "options": ["The solute will dissolve completely", "The solute will remain undissolved", "The solution will become dilute", "The solvent will evaporate"],
    "correct": "The solute will remain undissolved"
  },
  {
    "question": "Which of the following correctly defines molality?",
    "options": ["Moles of solute per litre of solution", "Moles of solute per kilogram of solvent", "Moles of solute per gram of solvent", "Moles of solute per millilitre of solution"],
    "correct": "Moles of solute per kilogram of solvent"
  },
  {
    "question": "Which unit is used to express molality?",
    "options": ["mol/L", "mol/kg", "g/L", "g/kg"],
    "correct": "mol/kg"
  },
  {
    "question": "A solution contains 0.2 moles of solute in 400 mL of solution. What is its molarity?",
    "options": ["0.5 M", "1 M", "2 M", "5 M"],
    "correct": "0.5 M"
  },
  {
    "question": "Which of the following statements is true about normality?",
    "options": ["It is always equal to molarity", "It depends on the number of equivalents of solute", "It is independent of the solute’s valency", "It is expressed in mol/kg"],
    "correct": "It depends on the number of equivalents of solute"
  },
  {
    "question": "What is the molality of a solution containing 10 g of NaCl in 500 g of water?",
    "options": ["0.34 m", "0.68 m", "1.2 m", "2.5 m"],
    "correct": "0.34 m"
  },
  {
    "question": "Which of the following is a property of acids?",
    "options": ["Bitter taste", "Turns red litmus blue", "Reacts with metals to produce hydrogen gas", "Slippery texture"],
    "correct": "Reacts with metals to produce hydrogen gas"
  },
  {
    "question": "Which of the following is a Lewis acid?",
    "options": ["NH₃", "BF₃", "OH⁻", "Cl⁻"],
    "correct": "BF₃"
  },
  {
    "question": "What is the pH of a neutral solution?",
    "options": ["0", "7", "14", "1"],
    "correct": "7"
  },
  {
    "question": "What is the relationship between pH and pOH in an aqueous solution?",
    "options": ["pH + pOH = 7", "pH + pOH = 14", "pH × pOH = 14", "pH - pOH = 7"],
    "correct": "pH + pOH = 14"
  },
  {
    "question": "Which of the following is an advantage of the Lewis concept of acids and bases?",
    "options": ["It only applies to aqueous solutions", "It explains acid-base behaviour in non-aqueous solutions", "It does not consider electron transfer", "It is limited to strong acids and bases"],
    "correct": "It explains acid-base behaviour in non-aqueous solutions"
  },
  {
    "question": "Buffer solution is:",
    "options": ["A solution that speeds up a reaction", "A solution that resists changes in pH", "A solution that neutralizes acids", "A solution that dissolves salts"],
    "correct": "A solution that resists changes in pH"
  },
  {
    "question": "Which of the following is a strong base?",
    "options": ["NH₃", "NaOH", "CH₃COOH", "H₂SO₄"],
    "correct": "NaOH"
  },
  {
    "question": "Which of the following is an example of a natural indicator?",
    "options": ["Phenolphthalein", "Litmus", "Methyl orange", "Bromothymol blue"],
    "correct": "Litmus"
  },
  {
    "question": "Which of the following is an example of a basic buffer?",
    "options": ["Acetic acid and sodium acetate", "Ammonium hydroxide and ammonium chloride", "Hydrochloric acid and sodium chloride", "Sulfuric acid and sodium sulphate"],
    "correct": "Ammonium hydroxide and ammonium chloride"
  },
  {
    "question": "What is the function of a buffer solution in biological systems?",
    "options": ["To speed up reactions", "To maintain a stable pH", "To dissolve salts", "To neutralize acids"],
    "correct": "To maintain a stable pH"
  },
  {
    "question": "Which of the following is NOT a property of a buffer solution?",
    "options": ["It resists changes in pH", "It completely neutralizes strong acids and bases", "It consists of a weak acid and its conjugate base or weak base and its conjugate acid", "It is used in biological systems"],
    "correct": "It completely neutralizes strong acids and bases"
  },
  {
    "question": "Which chemical is commonly used to adjust pH in sugar refining?",
    "options": ["Sodium hydroxide", "Sulfuric acid", "Lime (Calcium hydroxide)", "Ammonia"],
    "correct": "Lime (Calcium hydroxide)"
  },
  {
    "question": "Which of the following is an example of an acidic buffer?",
    "options": ["Ammonium hydroxide and ammonium chloride", "Acetic acid and sodium acetate", "Sodium hydroxide and sodium chloride", "Hydrochloric acid and sodium chloride"],
    "correct": "Acetic acid and sodium acetate"
  },
  
  {
    "question": "Which of the following is a characteristic of true solutions?",
    "options": ["Particles scatter light significantly", "Particles are uniformly distributed", "Particles settle upon standing", "Particles can be seen with the naked eye"],
    "correct": "Particles are uniformly distributed"
  },
  {
    "question": "Which of these is an example of a colloidal solution?",
    "options": ["Air in a balloon", "Milk in water", "Sugar dissolved in water", "Saltwater solution"],
    "correct": "Milk in water"
  },
  {
    "question": "True solutions differ from colloidal solutions in that they:",
    "options": ["Are always colored solutions", "Do not scatter light", "Have particles that can be filtered out", "Have larger particle sizes"],
    "correct": "Do not scatter light"
  },
  {
    "question": "What happens when light passes through a colloidal solution?",
    "options": ["It reflects off the surface only", "It is completely absorbed", "It passes through with no change", "It is scattered by the particles"],
    "correct": "It is scattered by the particles"
  },
  {
    "question": "Which of the following can be classified as a true solution?",
    "options": ["Saltwater", "Paint", "Fog in the air", "Butter"],
    "correct": "Saltwater"
  },
  {
    "question": "What is the Tyndall effect associated with?",
    "options": ["True solutions only", "Both true and colloidal solutions", "None of the above", "Colloidal solutions only"],
    "correct": "Colloidal solutions only"
  },
  {
    "question": "What is Cottrell's method primarily used for?",
    "options": ["Separating oil from water", "Enhancing the flavor of beverages", "Removing excess acidity from water", "Precipitating smoke particles from air"],
    "correct": "Precipitating smoke particles from air"
  },
  {
    "question": "Which of the following statements about colloids is true?",
    "options": ["Colloids cannot scatter light", "Colloids can be separated by centrifugation", "Colloids do not require a medium", "Colloids are always liquid"],
    "correct": "Colloids can be separated by centrifugation"
  },
  {
    "question": "Which of the following is a property of lyophilic colloids?",
    "options": ["They have a strong affinity for the dispersion medium", "They are unstable and precipitate easily", "They do not scatter light", "They are formed only by ionic compounds"],
    "correct": "They have a strong affinity for the dispersion medium"
  },
  {
    "question": "What is the Tyndall effect?",
    "options": ["The evaporation of a liquid solvent", "The scattering of light by particles in a colloid", "The absorption of light by a solution", "The settling of particles in a suspension"],
    "correct": "The scattering of light by particles in a colloid"
  },
  {
    "question": "Brownian movement is caused by what phenomenon?",
    "options": ["The settling of particles in a solid", "The random motion of colloidal particles due to collisions with molecules", "The crystallization of a solute", "The constant motion of larger particles"],
    "correct": "The random motion of colloidal particles due to collisions with molecules"
  },
  {
    "question": "In which type of colloid does the Tyndall effect occur more prominently?",
    "options": ["True solutions", "Gases", "Lyophilic colloids", "Lyophobic colloids"],
    "correct": "Lyophobic colloids"
  },
  {
    "question": "Which of the following is true about lyophilic colloids?",
    "options": ["They are easily formed and stable in their solvent", "They do not exhibit the Tyndall effect", "They require a larger amount of energy to disperse", "They cannot be formed by organic substances"],
    "correct": "They are easily formed and stable in their solvent"
  },
  {
    "question": "Which of the following is an example of a colloid?",
    "options": ["Sugar solution", "Milk", "Saltwater", "Carbonated water"],
    "correct": "Milk"
  },
  {
    "question": "Which statement about catalysts is true?",
    "options": ["They can only be solids", "They change the products of the reaction", "They are consumed in the reaction", "They are not consumed in the reaction"],
    "correct": "They are not consumed in the reaction"
  },
  {
    "question": "What effect does a positive catalyst have on activation energy?",
    "options": ["Has no effect on activation energy", "Makes activation energy unpredictable", "Lowers activation energy", "Increases activation energy"],
    "correct": "Lowers activation energy"
  },
  {
    "question": "What is a catalyst?",
    "options": ["A substance that slows down a reaction", "A substance that absorbs heat during a reaction", "A substance that changes color during a reaction", "A substance that speeds up a reaction"],
    "correct": "A substance that speeds up a reaction"
  },
  {
    "question": "Which of the following best describes a positive catalyst?",
    "options": ["Increases the rate of a chemical reaction", "Has no effect on the reaction rate", "Decreases the rate of a chemical reaction", "Causes a reaction to become irreversible"],
    "correct": "Increases the rate of a chemical reaction"
  },
  {
    "question": "What is a negative catalyst also known as?",
    "options": ["Inhibitor", "Reactant", "Promoter", "Accelerator"],
    "correct": "Inhibitor"
  },
  {
    "question": "Which of the following is a common industrial catalyst used in the Haber process?",
    "options": ["Platinum", "Nickel", "Copper", "Iron"],
    "correct": "Iron"
  },
  {
    "question": "What is the effect of a catalyst on the rate of a chemical reaction?",
    "options": ["It speeds up the reaction", "It slows down the reaction", "It has no effect on the reaction rate", "It stops the reaction from occurring"],
    "correct": "It speeds up the reaction"
  },
  {
    "question": "What is homogeneous catalysis?",
    "options": ["Catalysis that requires multiple phases", "Catalysis that requires high temperature", "Catalysis that occurs only in solids", "Catalysis that occurs in a single phase"],
    "correct": "Catalysis that occurs in a single phase"
  },
  {
    "question": "In which type of catalysis do the reactants and catalyst exist in the same phase?",
    "options": ["Homogeneous catalysis", "Electrocatalysis", "Biocatalysis", "Heterogeneous catalysis"],
    "correct": "Homogeneous catalysis"
  },
  {
    "question": "Which of these reactions typically involves heterogeneous catalysis?",
    "options": ["Synthesis of ammonia", "Hydrolysis of sucrose", "Decomposition of hydrogen peroxide", "Fermentation of sugars"],
    "correct": "Synthesis of ammonia"
  },
  {
    "question": "A common heterogeneous catalyst used in industry is:",
    "options": ["Platinum in catalytic converters", "Water in hydrolysis reactions", "Ammonia in fertilizer production", "Yeast in baking"],
    "correct": "Platinum in catalytic converters"
  },
    {
    "question": "What is the primary characteristic of addition polymerization?",
    "options": ["It always involves water as a byproduct", "It forms by joining monomers with no byproducts", "It produces a single type of polymer only", "It requires energy to break down polymers"],
    "correct": "It forms by joining monomers with no byproducts"
  },
  {
    "question": "Which of the following is an example of a condensation polymer?",
    "options": ["Polyethylene", "Nylon", "Polystyrene", "Polyvinyl chloride"],
    "correct": "Nylon"
  },
  {
    "question": "Which of the following is a characteristic of thermosetting plastics?",
    "options": ["They can be remolded easily", "They maintain shape when heated", "They are always flexible", "They dissolve in organic solvents"],
    "correct": "They maintain shape when heated"
  },
  {
    "question": "Which of the following is an example of thermoplastic?",
    "options": ["Polyurethane", "Bakelite", "Epoxy resin", "Polyethylene"],
    "correct": "Polyethylene"
  },
  {
    "question": "Which chemical is commonly used as a vulcanizing agent?",
    "options": ["Oxygen", "Carbon", "Nitrogen", "Sulfur"],
    "correct": "Sulfur"
  },
  {
    "question": "Which of the following statements is true about the mechanical properties of thermoplastics?",
    "options": ["They are generally more brittle than thermosets", "They can absorb shock and resist impact well", "They are not suitable for high temperature applications", "They lose shape under stress immediately"],
    "correct": "They are generally more brittle than thermosets"
  },
  {
    "question": "What is a key advantage of thermoplastics over thermosets?",
    "options": ["They can be easily processed and recycled", "They are always more expensive", "They are used in all construction materials", "They have better heat resistance"],
    "correct": "They can be easily processed and recycled"
  },
  {
    "question": "What is a common application of vulcanized rubber?",
    "options": ["Producing paper", "Manufacturing glass", "Making tires", "Creating plastic bags"],
    "correct": "Making tires"
  },
  {
    "question": "Which form of rubber is most commonly vulcanized?",
    "options": ["Silicone rubber", "SBR rubber", "Neoprene rubber", "Natural rubber"],
    "correct": "Natural rubber"
  },
  {
    "question": "How do plastics contribute to reducing waste?",
    "options": ["Plastics decompose faster than organic materials", "Plastics can be recycled multiple times", "Plastics are made from renewable resources", "Plastics are always biodegradable"],
    "correct": "Plastics can be recycled multiple times"
  },
  {
    "question": "What is a significant advantage of using plastics in electronics?",
    "options": ["Plastics can insulate against electricity", "Plastics have high electrical conductivity", "Plastics are always non-toxic", "Plastics are more challenging to mold than metals"],
    "correct": "Plastics can insulate against electricity"
  },
  {
    "question": "What is the main purpose of sulfur in rubber compounding?",
    "options": ["Acts as a plasticizer", "Enhances color", "Causes vulcanization", "Acts as an antioxidant"],
    "correct": "Causes vulcanization"
  },
  {
    "question": "What is a common use of plastics in household items?",
    "options": ["Plastics are used for making furniture only", "Plastics are only used in industrial applications", "Plastics are used for containers and bottles", "Plastics are not used in household items"],
    "correct": "Plastics are used for containers and bottles"
  },
  {
    "question": "What is the primary source of natural rubber?",
    "options": ["Mineral oils", "Synthetic chemicals", "Animal fat", "Rubber tree latex"],
    "correct": "Rubber tree latex"
  },
  {
    "question": "What process is used to collect latex from rubber trees?",
    "options": ["Crushing the roots", "Burning the trunk", "Boiling the leaves", "Slicing the bark"],
    "correct": "Slicing the bark"
  },
  {
    "question": "What is the main component of natural rubber?",
    "options": ["Poly isoprene", "Starch", "Cellulose", "Proteins"],
    "correct": "Poly isoprene"
  },
  {
    "question": "Which of the following uses rubber extracted from latex?",
    "options": ["Glass production", "Woodworking", "Shoe manufacturing", "Metal refining"],
    "correct": "Shoe manufacturing"
  },
  {
    "question": "What is the first step in processing raw latex?",
    "options": ["Filtration", "Coagulation", "Mixing with oils", "Heating"],
    "correct": "Filtration"
  },
  {
    "question": "Why is rubber considered a natural polymer?",
    "options": ["It contains metals", "It is created from synthetic processes", "It is artificially manufactured", "It is derived from plant sources"],
    "correct": "It is derived from plant sources"
  },
  {
    "question": "What happens to latex when it is exposed to air?",
    "options": ["It increases in volume", "It solidifies", "It remains unchanged", "It evaporates"],
    "correct": "It solidifies"
  },
  {
    "question": "What is a common use for rubber in everyday life?",
    "options": ["Tires", "Pencils", "Batteries", "Furniture"],
    "correct": "Tires"
  },
  {
    "question": "What is vulcanization primarily used for in rubber processing?",
    "options": ["To improve the color of rubber", "To enhance elasticity and strength", "To reduce the weight of rubber", "To make rubber water-resistant"],
    "correct": "To enhance elasticity and strength"
  },
  {
    "question": "What is the role of fillers in vulcanized rubber?",
    "options": ["To decrease weight", "To improve flexibility", "To enhance color", "To increase strength and reduce cost"],
    "correct": "To increase strength and reduce cost"
  },
  {
    "question": "What is one major defect of natural rubber?",
    "options": ["Low tensile strength", "Excellent flexibility", "High durability", "High temperature resistance"],
    "correct": "Low tensile strength"
  },
  {
    "question": "What happens to rubber during the vulcanization process?",
    "options": ["It loses its elasticity", "It becomes softer", "It becomes more rigid", "It remains unchanged"],
    "correct": "It becomes more rigid"
  },
    {
    "question": "According to the electronic concept, oxidation involves:",
    "options": ["Gain of electrons", "Loss of electrons", "Gain of protons", "Loss of neutrons"],
    "correct": "Loss of electrons"
  },
  {
    "question": "Reduction is defined as:",
    "options": ["Gain of neutrons", "Loss of protons", "Gain of electrons", "Loss of electrons"],
    "correct": "Gain of electrons"
  },
  {
    "question": "Which of the following is a strong electrolyte?",
    "options": ["Acetic acid", "NaCl", "NH₄OH", "H₂O"],
    "correct": "NaCl"
  },
  {
    "question": "A weak electrolyte is:",
    "options": ["NaCl", "KNO₃", "CH₃COOH", "HCl"],
    "correct": "CH₃COOH"
  },
  {
    "question": "Which of the following is a non-electrolyte?",
    "options": ["Glucose", "H₂SO₄", "NaOH", "KCl"],
    "correct": "Glucose"
  },
  {
    "question": "Which of the following undergoes oxidation in the reaction: Zn + CuSO₄ → ZnSO₄ + Cu?",
    "options": ["Cu", "Zn", "SO₄²⁻", "Cu²⁺"],
    "correct": "Zn"
  },
  {
    "question": "Which of the following statements is true?",
    "options": ["Strong electrolytes completely dissociate in water.", "Weak electrolytes do not conduct electricity at all.", "Non-electrolytes form ions in water.", "Weak electrolytes completely ionize in water."],
    "correct": "Strong electrolytes completely dissociate in water."
  },
  {
    "question": "Which one is an example of a secondary battery?",
    "options": ["Mercury cell", "Lithium-ion battery", "Zinc-carbon battery", "Alkaline battery"],
    "correct": "Lithium-ion battery"
  },
  {
    "question": "During electrolysis, reduction always occurs at the:",
    "options": ["Electrolyte", "Anode", "Cathode", "Salt bridge"],
    "correct": "Cathode"
  },
  {
    "question": "Which of the following is used as the electrolyte in chrome plating?",
    "options": ["Sodium chloride solution", "Copper sulphate solution", "Chromic acid", "Hydrochloric acid"],
    "correct": "Chromic acid"
  },
  {
    "question": "In chrome plating, the object to be plated is made the:",
    "options": ["Electrolyte", "Anode", "Cathode", "Solution"],
    "correct": "Cathode"
  },
  {
    "question": "What is deposited on the object during chrome plating?",
    "options": ["Zinc", "Silver", "Chromium", "Iron"],
    "correct": "Chromium"
  },
  {
    "question": "One major industrial application of electrolysis is:",
    "options": ["Coal mining", "Chrome plating", "Cement production", "Steel rolling"],
    "correct": "Chrome plating"
  },
  {
    "question": "A primary battery is:",
    "options": ["Rechargeable", "Non-rechargeable", "Used in vehicles", "Always dry cell type"],
    "correct": "Non-rechargeable"
  },
  {
    "question": "Which of the following is a primary battery?",
    "options": ["Lead-acid battery", "Nickel-cadmium battery", "Dry cell", "Lithium-ion battery"],
    "correct": "Dry cell"
  },
  {
    "question": "A secondary battery is:",
    "options": ["Used only once", "Non-rechargeable", "Rechargeable", "Disposable after single use"],
    "correct": "Rechargeable"
  },
  {
    "question": "The rate of corrosion is affected by:",
    "options": ["Color of the metal", "Shape of the metal", "Nature and surface condition of the metal", "Brand name of the metal"],
    "correct": "Nature and surface condition of the metal"
  },
  {
    "question": "Corrosion is defined as:",
    "options": ["Polishing of metals by chemicals", "Hardening of metals due to heat", "Gradual destruction of metals due to chemical or electrochemical reaction with the environment", "Melting of metals under high pressure"],
    "correct": "Gradual destruction of metals due to chemical or electrochemical reaction with the environment"
  },
  {
    "question": "Which of the following explains the cause of corrosion under Differential Aeration Theory?",
    "options": ["Variation in temperature on the metal surface", "Unequal oxygen concentration at different parts of the metal surface", "Change in pH of the surrounding environment", "Difference in metal composition"],
    "correct": "Unequal oxygen concentration at different parts of the metal surface"
  },
  {
    "question": "In differential aeration corrosion, the region exposed to less oxygen acts as the:",
    "options": ["Cathode", "Anode", "Electrolyte", "Salt bridge"],
    "correct": "Anode"
  },
  {
    "question": "In differential aeration theory, corrosion occurs more rapidly at the area of:",
    "options": ["Higher oxygen concentration", "Equal oxygen concentration", "Lower oxygen concentration", "No oxygen"],
    "correct": "Lower oxygen concentration"
  },
  {
    "question": "Galvanization is the process of coating iron with:",
    "options": ["Copper", "Zinc", "Chromium", "Tin"],
    "correct": "Zinc"
  },
  {
    "question": "Which of the following factors increases the rate of corrosion?",
    "options": ["Dry air", "Presence of moisture and electrolytes", "Polished metal surface", "Use of non-reactive metals"],
    "correct": "Presence of moisture and electrolytes"
  },
  {
    "question": "Which of the following is a method to prevent corrosion?",
    "options": ["Scratching the metal surface", "Increasing metal exposure to moisture", "Coating the metal with paint or oil", "Storing metal in acidic conditions"],
    "correct": "Coating the metal with paint or oil"
  },
  {
    "question": "How does temperature affect the rate of corrosion?",
    "options": ["It has no effect", "Higher temperature decreases corrosion", "Higher temperature increases the rate of corrosion", "Only very low temperatures cause corrosion"],
    "correct": "Higher temperature increases the rate of corrosion"
  },
    {
    "question": "Which gas is responsible for acid rain?",
    "options": ["O₂", "H₂", "SO₂", "N₂"],
    "correct": "SO₂"
  },
  {
    "question": "Catalytic converters help in:",
    "options": ["Fuel consumption", "Reducing automobile emissions", "Increasing CO₂", "Dust control"],
    "correct": "Reducing automobile emissions"
  },
  {
    "question": "Dust from industries mainly causes:",
    "options": ["Eye infection", "Water pollution", "Respiratory disease", "Tooth decay"],
    "correct": "Respiratory disease"
  },
  {
    "question": "Acid rain is caused by:",
    "options": ["Ozone", "NOx and SOx gases", "Methane", "HF"],
    "correct": "NOx and SOx gases"
  },
  {
    "question": "Which acid is formed from SO₂ in acid rain?",
    "options": ["HCl", "HNO₃", "H₂SO₄", "HF"],
    "correct": "H₂SO₄"
  },
  {
    "question": "Cottrell precipitator is used to remove:",
    "options": ["Smoke", "CO₂", "Acid", "Chlorine"],
    "correct": "Smoke"
  },
  {
    "question": "Which of the following is a natural pollutant source?",
    "options": ["Cement industry", "Volcanic eruption", "Automobiles", "Plastic factories"],
    "correct": "Volcanic eruption"
  },
  {
    "question": "Hydrogen sulfide (H₂S) mainly comes from:",
    "options": ["Plastic waste", "Refrigerators", "Sewage treatment", "Vehicles"],
    "correct": "Sewage treatment"
  },
  {
    "question": "Ozone layer protects us from:",
    "options": ["CO", "UV radiation", "Visible light", "IR radiation"],
    "correct": "UV radiation"
  },
  {
    "question": "Which is not a greenhouse gas?",
    "options": ["CO₂", "CH₄", "O₂", "CFC"],
    "correct": "O₂"
  },
  {
    "question": "What is the full form of CFC?",
    "options": ["Carbon fluoride compound", "Chlorofluorocarbon", "Chloride fluorine chemical", "Chloride fire compound"],
    "correct": "Chlorofluorocarbon"
  },
  {
    "question": "Main cause of global warming:",
    "options": ["Ozone layer", "Greenhouse gases", "Recycling", "Water vapor"],
    "correct": "Greenhouse gases"
  },
  {
    "question": "Green chemistry aims to:",
    "options": ["Increase pollution", "Use toxic chemicals", "Reduce hazardous substances", "Produce more plastic"],
    "correct": "Reduce hazardous substances"
  },
  {
    "question": "Goal of green chemistry includes:",
    "options": ["Use of toxic chemicals", "Maximum use of fossil fuels", "Safer processes and products", "More plastic use"],
    "correct": "Safer processes and products"
  },
  {
    "question": "Global warming leads to:",
    "options": ["Glacier melting", "Metal corrosion", "Water purification", "Cooling of Earth"],
    "correct": "Glacier melting"
  },
  {
    "question": "Main cause of increase in Earth's temperature:",
    "options": ["Water", "Greenhouse gases", "Air", "Rocks"],
    "correct": "Greenhouse gases"
  },
  {
    "question": "Global warming increases:",
    "options": ["Fertility of soil", "Production of food", "Evaporation of surface water", "Groundwater level"],
    "correct": "Evaporation of surface water"
  },
  {
    "question": "Solid waste includes:",
    "options": ["Sewage", "Gases", "Used materials thrown away", "Clean water"],
    "correct": "Used materials thrown away"
  },
  {
    "question": "Blood-stained cotton is an example of:",
    "options": ["Domestic waste", "Plastic waste", "Medicinal waste", "Agricultural waste"],
    "correct": "Medicinal waste"
  },
  {
    "question": "Which is an example of domestic waste?",
    "options": ["Syringes", "Crop residue", "Food waste", "Bricks"],
    "correct": "Food waste"
  },
  {
    "question": "Chlorofluorocarbons are found in:",
    "options": ["Vehicles", "Fertilizers", "Refrigerators", "Dust"],
    "correct": "Refrigerators"
  },
  {
    "question": "Acid rain increases:",
    "options": ["Soil fertility", "Water clarity", "Corrosion rate", "Oxygen levels"],
    "correct": "Corrosion rate"
  },
  {
    "question": "Green chemistry promotes:",
    "options": ["Conventional energy", "Non-conventional energy", "Use of mercury", "High temperature reactions"],
    "correct": "Non-conventional energy"
  },
  {
    "question": "Which is an example of recycling?",
    "options": ["Melting ice", "Burning paper", "Making new paper from old paper", "Tearing a book"],
    "correct": "Making new paper from old paper"
  },
  {
    "question": "Main benefit of incineration:",
    "options": ["Creates CO₂", "Produces electricity", "Increases pollution", "Makes soil acidic"],
    "correct": "Produces electricity"
  }

]
