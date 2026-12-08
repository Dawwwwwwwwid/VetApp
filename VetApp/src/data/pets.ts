// SAMPLE DATA shared by the Profile and PetProfile pages.
// Replace with this user's pets from the database.
import Milo from '../assets/Milo.png';
import Kingas from '../assets/Kingas.png';

const emptyRecord = {
    species: '', breed: '', sex: '', age: '', weight: '', microchip: '', insurance: '',
    attention: [] as { title: string; detail: string; action: string }[],
    vaccinations: [] as { vaccine: string; given: string; due: string; vet: string }[],
    medication: [] as { name: string; detail: string; status: string }[],
    history: [] as { date: string; title: string; type: string }[],
    appointment: null as { when: string; detail: string } | null,
    care: [] as { label: string; value: string }[],
    vet: null as { practice: string; contact: string } | null,
};

export const pets = [
    {
        ...emptyRecord,
        name: 'Milo',
        photo: Milo,
        species: 'Rabbit',
        breed: 'Mini Lop',
        sex: 'Male, neutered',
        age: '3 years 2 months',
        weight: '1.9 kg',
        microchip: '[SAMPLE NUMBER]',
        insurance: '[PROVIDER], policy [NUMBER]',
        attention: [
            { title: 'Myxomatosis and RHD-2 booster', detail: 'Due 20 Dec 2026', action: 'Book now' },
            { title: 'Meloxicam: 5 days of supply left', detail: 'Next dose today, 6:00 pm', action: 'Request refill' },
        ],
        vaccinations: [
            { vaccine: 'Myxomatosis + RHD-2', given: '20 Dec 2025', due: '20 Dec 2026', vet: '[VET NAME]' },
            { vaccine: 'RHD-1', given: '04 Mar 2026', due: '04 Mar 2027', vet: '[VET NAME]' },
        ],
        medication: [
            { name: 'Meloxicam [DOSE]', detail: 'Once daily · Prescribed by [VET NAME]', status: 'Active' },
            { name: 'Parasite treatment', detail: 'Every 3 months · last given 01 Oct', status: 'Next 01 Jan' },
        ],
        history: [
            { date: '18 Nov 2026', title: 'Short online consultation: limping', type: 'Short · 10 min' },
            { date: '04 Mar 2026', title: 'In-person: vaccination and health check', type: 'In person' },
        ],
        appointment: { when: 'Tue 15 Dec, 10:30', detail: 'Long online consultation · Dr [VET NAME]' },
        care: [
            { label: 'Housing', value: 'Indoor hutch with run' },
            { label: 'Diet', value: 'Hay, pellets, leafy greens' },
            { label: 'Allergies / conditions', value: 'None recorded' },
        ],
        vet: { practice: '[PRACTICE NAME]', contact: '[Address] · [Phone]' },
    },
    { ...emptyRecord, name: 'Kingas', photo: Kingas },
];

export type Pet = (typeof pets)[number];

export const getPet = (name: string | null | undefined) => pets.find((p) => p.name === name);
