import type { Locale } from "./i18n";

export type Localized = Record<Locale, string>;
export type ProductStatus = "available" | "made-to-order" | "concept";
export type GroupKey = "arms" | "platforms" | "drones" | "components";
export type ProductType =
  "kit" | "platform" | "airframe" | "component" | "replacement" | "enclosure";
export type Spec = { label: Localized; value: Localized };

export type RoboticsProduct = {
  id: string;
  slug: string;
  group: GroupKey;
  name: Localized;
  description: Localized;
  priceSek: number;
  priceVerified: boolean;
  status: ProductStatus;
  productType: ProductType;
  images: string[];
  imagesAreConcept: boolean;
  specs: Spec[];
  material?: Localized;
  dimensions?: string;
  isSample: boolean;
  introduced: number;
};

export const groupOrder: GroupKey[] = [
  "arms",
  "platforms",
  "drones",
  "components",
];

type Seed = {
  slug: string;
  name: Localized;
  description: Localized;
  priceSek: number;
  status: ProductStatus;
  productType: ProductType;
};

const seeds: Record<GroupKey, Seed[]> = {
  arms: [
    {
      slug: "desktop-robotic-arm-kit",
      name: {
        en: "Desktop Robotic Arm Kit",
        sv: "Robotarm för skrivbordet – byggsats",
      },
      description: {
        en: "Explore an articulated desktop assembly.",
        sv: "Utforska en ledad skrivbordsmontering.",
      },
      priceSek: 1490,
      status: "concept",
      productType: "kit",
    },
    {
      slug: "6-axis-robotic-arm",
      name: { en: "6-Axis Robotic Arm", sv: "Sexaxlig robotarm" },
      description: {
        en: "Study joint layout in a multi-axis arm concept.",
        sv: "Studera ledernas placering i ett fleraxligt armkoncept.",
      },
      priceSek: 3290,
      status: "concept",
      productType: "platform",
    },
    {
      slug: "educational-robotic-arm",
      name: { en: "Educational Robotic Arm", sv: "Robotarm för undervisning" },
      description: {
        en: "A classroom concept for exploring mechanical motion.",
        sv: "Ett klassrumskoncept för att utforska mekanisk rörelse.",
      },
      priceSek: 990,
      status: "concept",
      productType: "kit",
    },
    {
      slug: "programmable-robotic-arm",
      name: { en: "Programmable Robotic Arm", sv: "Programmerbar robotarm" },
      description: {
        en: "An arm platform concept for control experiments.",
        sv: "Ett armkoncept för experiment med styrning.",
      },
      priceSek: 2190,
      status: "concept",
      productType: "platform",
    },
    {
      slug: "robotic-gripper-kit",
      name: { en: "Robotic Gripper Kit", sv: "Robotgripdon – byggsats" },
      description: {
        en: "Explore finger geometry and gripping interfaces.",
        sv: "Utforska fingergeometri och gripytor.",
      },
      priceSek: 490,
      status: "concept",
      productType: "kit",
    },
    {
      slug: "robotic-arm-replacement-parts",
      name: {
        en: "Robotic Arm Replacement Parts",
        sv: "Reservdelar till robotarm",
      },
      description: {
        en: "Discuss replacement links for your existing design.",
        sv: "Diskutera ersättningslänkar för din befintliga konstruktion.",
      },
      priceSek: 250,
      status: "made-to-order",
      productType: "replacement",
    },
  ],
  platforms: [
    {
      slug: "educational-mobile-robot-kit",
      name: {
        en: "Educational Mobile Robot Kit",
        sv: "Mobil robot för undervisning – byggsats",
      },
      description: {
        en: "Explore chassis layout for a learning platform.",
        sv: "Utforska chassits uppbyggnad för en lärplattform.",
      },
      priceSek: 890,
      status: "concept",
      productType: "kit",
    },
    {
      slug: "autonomous-robot-platform",
      name: { en: "Autonomous Robot Platform", sv: "Autonom robotplattform" },
      description: {
        en: "A mobile research chassis concept.",
        sv: "Ett koncept för ett mobilt forskningschassi.",
      },
      priceSek: 1990,
      status: "concept",
      productType: "platform",
    },
    {
      slug: "line-following-robot",
      name: { en: "Line Following Robot", sv: "Linjeföljande robot" },
      description: {
        en: "A compact platform concept for path-following experiments.",
        sv: "Ett kompakt plattformskoncept för experiment med linjeföljning.",
      },
      priceSek: 690,
      status: "concept",
      productType: "platform",
    },
    {
      slug: "smart-obstacle-avoidance-robot",
      name: {
        en: "Smart Obstacle Avoidance Robot",
        sv: "Robot som undviker hinder",
      },
      description: {
        en: "Study sensing layouts on a mobile platform.",
        sv: "Studera sensorplacering på en mobil plattform.",
      },
      priceSek: 950,
      status: "concept",
      productType: "platform",
    },
    {
      slug: "robot-chassis-kit",
      name: { en: "Robot Chassis Kit", sv: "Robotchassi – byggsats" },
      description: {
        en: "Explore a modular base for a robot assembly.",
        sv: "Utforska en modulär bas för en robotmontering.",
      },
      priceSek: 390,
      status: "concept",
      productType: "kit",
    },
    {
      slug: "robotic-sensor-and-controller-kit",
      name: {
        en: "Robotic Sensor and Controller Kit",
        sv: "Sensor- och styrsats för robotar",
      },
      description: {
        en: "Discuss a sensing and control concept for your platform.",
        sv: "Diskutera ett koncept för sensorer och styrning till din plattform.",
      },
      priceSek: 590,
      status: "concept",
      productType: "kit",
    },
  ],
  drones: [
    {
      slug: "mini-quadcopter",
      name: { en: "Mini Quadcopter", sv: "Mini-quadkopter" },
      description: {
        en: "A compact civilian quadcopter design study.",
        sv: "En designstudie av en kompakt civil quadkopter.",
      },
      priceSek: 990,
      status: "concept",
      productType: "airframe",
    },
    {
      slug: "fpv-drone-frame",
      name: { en: "FPV Drone Frame", sv: "FPV-drönarram" },
      description: {
        en: "An open frame concept for examining component fit.",
        sv: "Ett öppet ramkoncept för att pröva hur komponenter passar.",
      },
      priceSek: 690,
      status: "concept",
      productType: "airframe",
    },
    {
      slug: "educational-drone-kit",
      name: {
        en: "Educational Drone Kit",
        sv: "Drönare för undervisning – byggsats",
      },
      description: {
        en: "A classroom assembly concept for exploring airframes.",
        sv: "Ett monteringskoncept för klassrummet för att utforska drönarramar.",
      },
      priceSek: 1190,
      status: "concept",
      productType: "kit",
    },
    {
      slug: "custom-drone-frame",
      name: { en: "Custom Drone Frame", sv: "Specialanpassad drönarram" },
      description: {
        en: "Discuss frame geometry for your own design.",
        sv: "Diskutera ramgeometri för din egen konstruktion.",
      },
      priceSek: 890,
      status: "made-to-order",
      productType: "airframe",
    },
    {
      slug: "drone-propeller-and-mounting-kit",
      name: {
        en: "Drone Propeller and Mounting Kit",
        sv: "Propeller- och monteringssats för drönare",
      },
      description: {
        en: "A mounting interface and propeller concept.",
        sv: "Ett koncept för monteringsgränssnitt och propellrar.",
      },
      priceSek: 290,
      status: "concept",
      productType: "kit",
    },
    {
      slug: "drone-replacement-components",
      name: {
        en: "Drone Replacement Components",
        sv: "Reservkomponenter för drönare",
      },
      description: {
        en: "Explore replacement forms against a supplied design.",
        sv: "Utforska ersättningsdelar utifrån en tillhandahållen konstruktion.",
      },
      priceSek: 250,
      status: "made-to-order",
      productType: "replacement",
    },
  ],
  components: [
    {
      slug: "servo-motor-mounts",
      name: { en: "Servo Motor Mounts", sv: "Fästen för servomotorer" },
      description: {
        en: "A mounting cradle concept for servo integration.",
        sv: "Ett hållarkoncept för att integrera servon.",
      },
      priceSek: 190,
      status: "made-to-order",
      productType: "component",
    },
    {
      slug: "robot-wheels",
      name: { en: "Robot Wheels", sv: "Robothjul" },
      description: {
        en: "Explore wheel and hub interfaces.",
        sv: "Utforska gränssnitt för hjul och nav.",
      },
      priceSek: 250,
      status: "made-to-order",
      productType: "component",
    },
    {
      slug: "mechanical-gear-sets",
      name: { en: "Mechanical Gear Sets", sv: "Mekaniska kugghjulssatser" },
      description: {
        en: "Gear forms for mechanical layout studies.",
        sv: "Kugghjulsformer för studier av mekanisk uppbyggnad.",
      },
      priceSek: 390,
      status: "made-to-order",
      productType: "component",
    },
    {
      slug: "sensor-mounting-brackets",
      name: {
        en: "Sensor Mounting Brackets",
        sv: "Monteringskonsoler för sensorer",
      },
      description: {
        en: "Discuss bracket shapes and mounting points.",
        sv: "Diskutera konsolernas form och fästpunkter.",
      },
      priceSek: 190,
      status: "made-to-order",
      productType: "component",
    },
    {
      slug: "custom-3d-printed-robot-enclosures",
      name: {
        en: "Custom 3D Printed Robot Enclosures",
        sv: "Specialanpassade 3D-printade robotkapslingar",
      },
      description: {
        en: "An enclosure concept for packaging your design.",
        sv: "Ett kapslingskoncept som rymmer din konstruktion.",
      },
      priceSek: 490,
      status: "made-to-order",
      productType: "enclosure",
    },
    {
      slug: "robotic-grippers-and-brackets",
      name: {
        en: "Robotic Grippers and Brackets",
        sv: "Robotgripdon och konsoler",
      },
      description: {
        en: "End-effector and mounting concepts for an assembly.",
        sv: "Koncept för gripdon och fästen till en montering.",
      },
      priceSek: 450,
      status: "made-to-order",
      productType: "component",
    },
  ],
};

export const robotics: RoboticsProduct[] = groupOrder.flatMap((group, g) =>
  seeds[group].map((seed, i) => ({
    ...seed,
    id: "concept-" + seed.slug,
    group,
    priceVerified: false,
    images: [`/images/robot-${group}${i}.webp`],
    imagesAreConcept: true,
    specs: [],
    isSample: true,
    introduced: g * 6 + i,
  })),
);

export const roboticsBySlug = (slug: string) =>
  robotics.find((p) => p.slug === slug);

export const isPurchasable = (productId: string) => {
  const product = robotics.find((p) => p.id === productId);
  return !product || product.status === "available";
};

export const enquiryHref = (p: RoboticsProduct) =>
  `/robotics?product=${p.slug}&intent=${p.status === "made-to-order" ? "quote" : "enquiry"}#enquiry`;
