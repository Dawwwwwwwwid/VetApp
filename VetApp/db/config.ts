import { defineDb, defineTable, column } from 'astro:db';

const Owner = defineTable({
  columns: {
    id: column.number({ primaryKey: true }),
    firstName: column.text(),
    lastName: column.text(),
    email: column.text({ unique: true }),
    phone: column.text({ optional: true }),
    address: column.text({ optional: true }),
  },
});

const Vet = defineTable({
  columns: {
    id: column.number({ primaryKey: true }),
    firstName: column.text(),
    lastName: column.text(),
    // 'vet' = registered veterinary surgeon; 'nurse' and 'expert' are labelled differently on profiles.
    role: column.text({ default: 'vet' }),
    specialty: column.text({ optional: true }),
    bio: column.text({ optional: true }),
    // Comma-separated, e.g. "Dogs, Cats, Rabbits".
    animalsTreated: column.text({ optional: true }),
    // Registration number (e.g. RCVS). Only shown as "verified" when set.
    registrationNumber: column.text({ optional: true }),
    imageUrl: column.text({ optional: true }),
    clinicName: column.text({ optional: true }),
    clinicAddress: column.text({ optional: true }),
    openingHours: column.text({ optional: true }),
    email: column.text({ optional: true }),
    phone: column.text({ optional: true }),
    website: column.text({ optional: true }),
  },
});

// Consultation types a vet offers. The vet sets the price.
const Consultation = defineTable({
  columns: {
    id: column.number({ primaryKey: true }),
    vetId: column.number({ references: () => Vet.columns.id }),
    // 'long' | 'short' | 'written'
    type: column.text(),
    pricePence: column.number(),
    durationMinutes: column.number({ optional: true }),
  },
});

const Pet = defineTable({
  columns: {
    id: column.number({ primaryKey: true }),
    ownerId: column.number({ references: () => Owner.columns.id }),
    vetId: column.number({ references: () => Vet.columns.id, optional: true }),
    name: column.text(),
    species: column.text(),
    breed: column.text({ optional: true }),
    birthDate: column.date({ optional: true }),
    imageUrl: column.text({ optional: true }),
  },
});

export default defineDb({
  tables: { Owner, Vet, Consultation, Pet },
});
