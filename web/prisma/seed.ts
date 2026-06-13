import { PrismaClient, Gearbox, Fuel } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Categories with their caution + driver rules
  const categories = [
    { name: "Citadine", slug: "citadine", minAge: 21, minLicenseYears: 2, cautionAmount: 3000 },
    { name: "Berline", slug: "berline", minAge: 23, minLicenseYears: 2, cautionAmount: 5000 },
    { name: "SUV", slug: "suv", minAge: 23, minLicenseYears: 3, cautionAmount: 8000 },
    { name: "Luxe", slug: "luxe", minAge: 25, minLicenseYears: 3, cautionAmount: 15000 },
  ];
  const cat: Record<string, string> = {};
  for (const c of categories) {
    const row = await prisma.category.upsert({ where: { slug: c.slug }, update: c, create: c });
    cat[c.slug] = row.id;
  }

  // Duration tiers per category (MAD/day, decreasing with length)
  const tiers: Record<string, Array<[number, number | null, number]>> = {
    citadine: [[1, 3, 250], [4, 7, 220], [8, 15, 200], [16, 29, 180], [30, null, 160]],
    berline: [[1, 3, 320], [4, 7, 290], [8, 15, 260], [16, 29, 230], [30, null, 210]],
    suv: [[1, 3, 450], [4, 7, 400], [8, 15, 360], [16, 29, 320], [30, null, 290]],
    luxe: [[1, 3, 900], [4, 7, 820], [8, 15, 750], [16, 29, 680], [30, null, 600]],
  };
  for (const [slug, rows] of Object.entries(tiers)) {
    for (const [minDays, maxDays, pricePerDay] of rows) {
      await prisma.rateTier.create({
        data: { categoryId: cat[slug], minDays, maxDays, pricePerDay },
      });
    }
  }

  // Seasons
  await prisma.season.createMany({
    data: [
      { name: "Basse saison", startMonth: 1, startDay: 6, endMonth: 6, endDay: 14, multiplier: 1.0 },
      { name: "Haute saison", startMonth: 6, startDay: 15, endMonth: 9, endDay: 15, multiplier: 1.4 },
      { name: "Fêtes & fin d'année", startMonth: 12, startDay: 15, endMonth: 1, endDay: 5, multiplier: 1.6 },
    ],
  });

  // Extras
  await prisma.extra.createMany({
    data: [
      { name: "Siège bébé", slug: "siege-bebe", priceType: "PER_DAY", price: 30 },
      { name: "Rehausseur enfant", slug: "rehausseur", priceType: "PER_DAY", price: 20 },
      { name: "GPS", slug: "gps", priceType: "PER_DAY", price: 25 },
      { name: "Conducteur additionnel", slug: "conducteur-additionnel", priceType: "PER_DAY", price: 40 },
      { name: "Assurance tous risques sans franchise", slug: "assurance-tous-risques", priceType: "PER_DAY", price: 80 },
      { name: "Livraison à l'hôtel", slug: "livraison-hotel", priceType: "FLAT", price: 150 },
    ],
  });

  // Locations
  await prisma.location.createMany({
    data: [
      { name: "Agence Guéliz, Marrakech", type: "AGENCY", fee: 0 },
      { name: "Aéroport Marrakech Menara", type: "AIRPORT", fee: 0 },
      { name: "Livraison à l'hôtel", type: "HOTEL", fee: 150 },
    ],
  });

  // Cars
  const cars = [
    { make: "Dacia", model: "Logan", slug: "dacia-logan", plate: "12345-A-40", category: "berline", gearbox: Gearbox.MANUAL, fuel: Fuel.DIESEL },
    { make: "Hyundai", model: "i10", slug: "hyundai-i10", plate: "12346-A-40", category: "citadine", gearbox: Gearbox.MANUAL, fuel: Fuel.PETROL },
    { make: "Renault", model: "Clio", slug: "renault-clio", plate: "12347-A-40", category: "citadine", gearbox: Gearbox.MANUAL, fuel: Fuel.DIESEL },
    { make: "Dacia", model: "Duster", slug: "dacia-duster", plate: "12348-A-40", category: "suv", gearbox: Gearbox.MANUAL, fuel: Fuel.DIESEL },
    { make: "Kia", model: "Picanto", slug: "kia-picanto", plate: "12349-A-40", category: "citadine", gearbox: Gearbox.AUTOMATIC, fuel: Fuel.PETROL },
    { make: "Hyundai", model: "Tucson", slug: "hyundai-tucson", plate: "12350-A-40", category: "suv", gearbox: Gearbox.AUTOMATIC, fuel: Fuel.DIESEL },
  ];
  for (const c of cars) {
    await prisma.car.upsert({
      where: { slug: c.slug },
      update: {},
      create: {
        make: c.make,
        model: c.model,
        slug: c.slug,
        plate: c.plate,
        year: 2024,
        categoryId: cat[c.category],
        gearbox: c.gearbox,
        fuel: c.fuel,
        seats: 5,
        doors: 5,
        airCon: true,
        mileage: 30000,
        photos: [],
        features: ["Bluetooth", "Climatisation"],
      },
    });
  }

  // Staff
  await prisma.user.upsert({
    where: { phone: "+212600000001" },
    update: {},
    create: { name: "Ahmed", phone: "+212600000001", role: "OWNER" },
  });

  console.log("Seed terminé.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
