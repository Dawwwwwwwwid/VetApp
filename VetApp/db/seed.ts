import { db, Owner, Vet, Consultation, Pet } from 'astro:db';

export default async function seed() {
  await db.insert(Owner).values([
    { id: 1, firstName: 'John', lastName: 'Doe', email: 'john.doe@example.com', phone: '555-0100' },
  ]);

  await db.insert(Vet).values([
    {
      id: 1,
      firstName: 'Sarah',
      lastName: 'Miller',
      role: 'vet',
      specialty: 'General Practice',
      bio: 'Sarah has worked in small-animal practice for over ten years and enjoys helping owners understand what is normal for their pet, and what needs a closer look.',
      animalsTreated: 'Dogs, Cats, Rabbits, Guinea pigs',
      registrationNumber: 'DEMO-0001',
      clinicName: 'PetNest Demo Clinic',
      clinicAddress: '1 Example Street, Sampletown, AB1 2CD',
      openingHours: 'Mon–Fri 8:00–18:00, Sat 9:00–13:00',
      email: 'sarah.miller@example.com',
      phone: '555-0200',
    },
    {
      id: 2,
      firstName: 'James',
      lastName: 'Carter',
      role: 'vet',
      specialty: 'Exotics & Dermatology',
      bio: 'James sees reptiles, birds and small mammals, and has a particular interest in skin and coat problems.',
      animalsTreated: 'Lizards, Snakes, Tortoises, Birds, Cats, Dogs',
      registrationNumber: 'DEMO-0002',
      clinicName: 'PetNest Demo Clinic',
      clinicAddress: '1 Example Street, Sampletown, AB1 2CD',
      openingHours: 'Tue–Sat 9:00–17:00',
      email: 'james.carter@example.com',
    },
    {
      id: 3,
      firstName: 'Chas',
      lastName: 'Johnson',
      role: 'expert',
      specialty: 'Arachnid keeping',
      bio: 'Chas is an experienced keeper who gives husbandry advice on tarantulas and other invertebrates. He is not a vet.',
      animalsTreated: 'Tarantulas, Scorpions, Invertebrates',
    },
  ]);

  await db.insert(Consultation).values([
    { id: 1, vetId: 1, type: 'long', pricePence: 3500, durationMinutes: 20 },
    { id: 2, vetId: 1, type: 'short', pricePence: 1800, durationMinutes: 10 },
    { id: 3, vetId: 1, type: 'written', pricePence: 1200 },
    { id: 4, vetId: 2, type: 'long', pricePence: 4000, durationMinutes: 20 },
    { id: 5, vetId: 2, type: 'written', pricePence: 1500 },
    { id: 6, vetId: 3, type: 'written', pricePence: 800 },
  ]);

  await db.insert(Pet).values([
    { id: 1, ownerId: 1, vetId: 1, name: 'Homer', species: 'Dog', imageUrl: '/images/dog.png' },
    { id: 2, ownerId: 1, vetId: 1, name: 'Lisa', species: 'Cat', imageUrl: '/images/cat.png' },
    { id: 3, ownerId: 1, vetId: 2, name: 'Bart', species: 'Cat', imageUrl: '/images/cat.png' },
  ]);
}
