// Hardcoded demo data shared by the vet profile and the appointment card pages.
// Replace with database lookups once vets are stored in Astro DB.

export type ConsultationType = 'long' | 'short' | 'written';

export type Consultation = {
  type: ConsultationType;
  pricePence: number;
  durationMinutes: number; // 0 for written advice
};

export type Vet = {
  id: string;
  firstName: string;
  lastName: string;
  role: 'vet' | 'nurse' | 'expert';
  specialty: string;
  bio: string;
  animalsTreated: string; // comma-separated
  registrationNumber: string;
  imageUrl: string;
  clinicName: string;
  clinicAddress: string;
  openingHours: string;
  email: string;
  phone: string;
  website: string;
  consultations: Consultation[];
};

export const vets: Vet[] = [
  {
    id: 'sarah-miller',
    firstName: 'Sarah',
    lastName: 'Miller',
    role: 'vet',
    specialty: 'General Practice',
    bio: 'Sarah has worked in small-animal practice for over ten years and enjoys helping owners understand what is normal for their pet, and what needs a closer look.',
    animalsTreated: 'Dogs, Cats, Rabbits, Guinea pigs',
    registrationNumber: 'DEMO-0001',
    imageUrl: '',
    clinicName: 'PetNest Demo Clinic',
    clinicAddress: '1 Example Street, Sampletown, AB1 2CD',
    openingHours: 'Mon–Fri 8:00–18:00, Sat 9:00–13:00',
    email: 'sarah.miller@example.com',
    phone: '555-0200',
    website: '',
    consultations: [
      { type: 'long', pricePence: 3500, durationMinutes: 20 },
      { type: 'short', pricePence: 1800, durationMinutes: 10 },
      { type: 'written', pricePence: 1200, durationMinutes: 0 },
    ],
  },
];

export const consultationInfo: Record<ConsultationType, { title: string; text: string }> = {
  long: { title: 'Long consultation', text: 'A full video appointment for problems that need a proper look.' },
  short: { title: 'Short consultation', text: 'A quick video check for simple questions.' },
  written: { title: 'Written advice', text: 'Send your question and photos, and get a written reply.' },
};

export const consultationOrder: ConsultationType[] = ['long', 'short', 'written'];

export const getVet = (id: string | null | undefined) => vets.find((v) => v.id === id);

export const vetDisplayName = (vet: Vet) =>
  vet.role === 'vet' ? `Dr ${vet.firstName} ${vet.lastName}` : `${vet.firstName} ${vet.lastName}`;

export const formatPrice = (pence: number) => `£${(pence / 100).toFixed(2)}`;
