---
title: "Research"
date: 2025-12-15
draft: false
lead: "My research focuses on **AI-accelerated discovery and understanding of materials** for electrochemical energy conversion."
topics:
  - title: "Finding catalysts with machine learning"
    text: "Thousands of possible sites go in. A few good ones come out."
    picture: "Moving picture: many atoms fall through three filters, a neural network, DFT, and stability and price. Few reach the bottom."
    button: ["Make the tests harder", "Make the tests easier"]
    more: "Fast neural networks predict how strongly each surface holds hydrogen or oxygen. DFT then checks the best ones. The last question is whether a surface is stable and cheap enough to use."
    links:
      - { name: "Hydrogen evolution, ACS Catalysis 2025", url: "https://doi.org/10.1021/acscatal.5c04967" }
      - { name: "MatCollect, Digital Discovery 2026", url: "https://doi.org/10.1039/D6DD00735J" }
      - { name: "Oxygen reduction, to be submitted: code and data", url: "https://github.com/isocan/ML-accelerated-ORR" }
      - { name: "Explore 361 surfaces in the Lab", url: "/lab/" }
  - title: "Fuel cells without platinum"
    text: "One metal atom, held by four nitrogen atoms in carbon, turns oxygen into water."
    picture: "Moving picture: an oxygen molecule lands on a single iron atom in a carbon sheet, takes four hydrogen atoms and leaves as two water molecules."
    button: ["Swap iron for tin", "Swap tin for iron"]
    more: "I use DFT to find out which atomic sites do the work and which ones last, side by side with spectroscopy. Iron is the best known metal for this. Tin works too."
    links:
      - { name: "Tin sites, Nature Materials 2020", url: "https://doi.org/10.1038/s41563-020-0717-5" }
      - { name: "Durable iron sites, Nature Catalysis 2021", url: "https://doi.org/10.1038/s41929-020-00545-2" }
      - { name: "Iron in graphene, Molecules 2024", url: "https://doi.org/10.3390/molecules29020479" }
  - title: "Alloys that change under gas"
    text: "A catalyst at work does not look like a catalyst in vacuum."
    picture: "Moving picture: a gold crystal with palladium atoms inside. When carbon monoxide arrives, palladium atoms move up to the surface."
    button: ["Add CO", "Take CO away"]
    more: "Gold likes the surface, so it hides palladium. Carbon monoxide binds to palladium and pulls it back up. DFT energies and statistical models show which surface forms at a given temperature and pressure."
    links:
      - { name: "Au–Pd(100) under CO, J. Phys. Chem. C 2018", url: "https://doi.org/10.1021/acs.jpcc.8b04116" }
      - { name: "Palladium ensembles, J. Chem. Phys. 2018", url: "https://doi.org/10.1063/1.5007247" }
      - { name: "Gold–palladium nanoalloys, J. Chem. Phys. 2015", url: "https://doi.org/10.1063/1.4932685" }
      - { name: "Run the simulation in the Lab", url: "/lab/#monte" }
  - title: "Molecules in liquids"
    text: "The liquid around a molecule changes its energy. How simple can a model of it be?"
    picture: "Moving picture: an acetone molecule in the middle of water or acetonitrile molecules. A dashed line marks the cavity of a simple solvent model."
    button: ["Change water to acetonitrile", "Change acetonitrile to water"]
    more: "Continuum models replace all the solvent molecules by one smooth medium outside the dashed line. That saves a lot of computing. I tested how good such models are, in water and in other solvents."
    links:
      - { name: "Nonaqueous solvents, J. Chem. Theory Comput. 2021", url: "https://doi.org/10.1021/acs.jctc.1c00611" }
      - { name: "Comparing solvent models, Theor. Chem. Acc. 2021", url: "https://doi.org/10.1007/s00214-021-02799-w" }
---


## How I work
I combine:

1. **Physics-based modelling (DFT)** to generate reliable energetics and structure insights  
2. **Machine learning** to generalize patterns and reduce computational cost  
3. **Workflow automation** to scale screening while keeping results reproducible

## Current interests
### 1) Electrocatalysis and interfacial chemistry
- adsorption energetics and activity descriptors  
- stability vs activity trade-offs  
- realistic modelling choices (coverage, solvent approximations, uncertainty)

### 2) ML for atomistic systems (GNN potentials + property prediction)
- structure-aware representations for surfaces and adsorbates  
- in-domain vs out-of-domain detection  
- calibrated ranking for high-throughput screening

### 3) Reproducible, scalable pipelines
- automated dataset curation (deduplication, metadata, provenance)  
- HPC-ready workflows (job arrays, checkpointing, failure recovery)  
- transparent reporting: “what changed and why”

## What I want to build next
I’m excited by teams building **AI4Science** systems that connect:
- data generation (simulation/experiment)
- model training + evaluation
- decision-making (what to test next)
- interpretation (why it works)

If your group works on **materials discovery**, **DFT/ML integration**, or **autonomous/closed-loop research**, I’d love to connect.


