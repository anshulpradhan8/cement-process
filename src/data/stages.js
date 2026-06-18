export const stages = [
  {
    id: 1,
    title: "Limestone Mining",
    subtitle: "Stage 01",
    color: "#ff7a45",
    bgDark: "#0d1a2e",
    shortDesc:
      "We extract limestone from the earth using NONEL (Shock Tube) eco-friendly blasting technology. The limestone is transported to the dump hopper using dumpers and shovels, then carried by apron feeder to the Wobbler for screening and sizing by crushing.",
    detailDesc:
      "Limestone is mostly mined using bench mining, where holes are drilled and filled with ammonium nitrate and fuel oil explosives, then detonated. The rock is dug out using 10m³ capacity front-end loaders, loaded onto 55–60 ton trucks, and taken to the crusher. Clay and shale are extracted using front-end loaders and loaded onto haul trucks. When they appear as waste, they are saved and often reused to reclaim mined-out areas of the quarry.",
    stats: [
      { label: "Truck Capacity", value: "55–60T" },
      { label: "Loader Volume", value: "10m³" },
      { label: "Technology", value: "NONEL" },
    ],
  },
  {
    id: 2,
    title: "Limestone Crushing",
    subtitle: "Stage 02",
    color: "#e74c3c",
    bgDark: "#1a0d0d",
    shortDesc:
      "Our state-of-the-art crusher reduces limestone boulders to the desired size for Raw Mill input. Chittorgarh in Rajasthan is well-known for its superior quality limestone deposits with high lime content yielding high early and long-term strength.",
    detailDesc:
      "The Wobbler separates limestone particles smaller than 50mm, which are then screened by secondary vibrating equipment. Particles smaller than 10mm are rejected and removed. Limestone larger than 50mm goes to a Rotary impact crusher where it is reduced to under 75mm, then sent to a surge hopper via belt conveyor for pile preparation. The limestone larger than 10mm from the secondary screen plant is then added to this mixture.",
    stats: [
      { label: "Input Size", value: ">50mm" },
      { label: "Output Size", value: "<75mm" },
      { label: "Reject Size", value: "<10mm" },
    ],
  },
  {
    id: 3,
    title: "Limestone Grinding",
    subtitle: "Stage 03",
    color: "#2ecc71",
    bgDark: "#0d1a14",
    shortDesc:
      "The Vertical Roller Mill works like a cyclone to grind limestone into fine, evenly-sized particles. Hot air rises from below lifting the smallest particles, while the finest pass through a separator — heavier ones return for more grinding.",
    detailDesc:
      "The plant employs advanced technology, including a Vertical Roller Mill from Pfeiffer, Germany, to grind raw materials with optimal fineness and controlled particle size distribution. The mill grinds limestone and additives between a horizontal table and three rollers pressing against it, with hot air rising from below creating a whirlwind of particles. The finest particles pass through a separator to the top compartment, while heavier particles return to the table for more grinding.",
    stats: [
      { label: "Mill Origin", value: "Germany" },
      { label: "Rollers", value: "3×" },
      { label: "Supplier", value: "Pfeiffer" },
    ],
  },
  {
    id: 4,
    title: "Pre-Heating & Clinkerization",
    subtitle: "Stage 04",
    color: "#9b59b6",
    bgDark: "#160d1a",
    shortDesc:
      "The mixture undergoes chemical transformation through extreme heat, creating clinker minerals. Raw material passes through a 6-stage ILC preheater, then into the rotary kiln where it reaches its ignition point of 1450°C.",
    detailDesc:
      "Wonder Cement's plant features a 75-meter-long, 5-meter diameter rotary kiln supplied by Polysius Thyssenkrupp of Germany for manufacturing clinker. Raw materials are finely ground and burned in the kiln, reaching 1400–1450°C in the burning zone with a residence time of 15 minutes. The kiln system undergoes temperature-driven decomposition of raw material minerals, followed by recombination of free reactives into new mineral phases: Alite (C₃S), Belite (C₂S), Aluminate (C₃A) and Ferrite (C₄AF).",
    stats: [
      { label: "Kiln Length", value: "75m" },
      { label: "Temperature", value: "1450°C" },
      { label: "Residence", value: "15 min" },
    ],
  },
  {
    id: 5,
    title: "Cement Grinding",
    subtitle: "Stage 05",
    color: "#3498db",
    bgDark: "#0d1220",
    shortDesc:
      "In the final manufacturing stage, gypsum is measured and added to the clinker to yield the final product. After passing through a roller press, it is reduced into fine powder with a single chamber ball mill.",
    detailDesc:
      "The final stage of manufacturing occurs in our two combi-circuit grinding ball mills where clinker is blended with 4–6% gypsum to form a fine powder. Gypsum retards setting time and enhances cement workability. After being processed through a roller press, the mixture enters a single chamber ball mill where 155 metric tons of steel balls facilitate fine grinding. The finished product is separated into finished cement when passed through multiclones and stored in cement silos using mechanical conveyors.",
    stats: [
      { label: "Gypsum Mix", value: "4–6%" },
      { label: "Steel Balls", value: "155T" },
      { label: "Ball Mills", value: "2×" },
    ],
  },
  {
    id: 6,
    title: "Cement Packing",
    subtitle: "Stage 06",
    color: "#f39c12",
    bgDark: "#1a160d",
    shortDesc:
      "Our cement is stored in four silos, then extracted and bagged by eight high-accuracy electronic roto packers. The packaged product is finally transported by trucks and railway wagons into the hands of satisfied customers.",
    detailDesc:
      "To ensure the highest standard of production, our POLAB Advance Module Technology uses a series of analyzer units such as pneumatic tube, fluorescence spectrometer, diffractometer, laser granulometer and color difference analyzer. Samples are automatically taken from various stages of production to guarantee top-quality cement. Four storage silos feed eight precision roto packers that fill and seal each bag with consistent weight and quality before dispatch.",
    stats: [
      { label: "Storage Silos", value: "4×" },
      { label: "Roto Packers", value: "8×" },
      { label: "QC System", value: "POLAB" },
    ],
  },
];