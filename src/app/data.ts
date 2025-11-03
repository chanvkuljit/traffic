export interface ViolationDetailsProps {
  owner: string;
  pickupLocation: string;
  towedLocation: string;
  penalty: number;
}

export const mockViolationData: { [key: string]: ViolationDetailsProps } = {
  'ABC-123': {
    owner: 'John Doe',
    pickupLocation: '123 Main St, Anytown, USA',
    towedLocation: 'City Impound Lot, 456 Tow Rd',
    penalty: 150.0,
  },
  'XYZ-789': {
    owner: 'Jane Smith',
    pickupLocation: '789 Oak Ave, Sometown, USA',
    towedLocation: 'City Impound Lot, 456 Tow Rd',
    penalty: 250.5,
  },
  'PLATE-01': {
    owner: 'Peter Jones',
    pickupLocation: '555 Pine Ln, Yourtown, USA',
    towedLocation: 'Westside Towing, 999 West St',
    penalty: 75.0,
  },
};

export type Status = 'pending' | 'loading' | 'success' | 'error' | 'warning';

export interface Step {
  title: string;
  status: Status;
  message?: string;
}

export const initialSteps: Step[] = [
  { title: 'Image Validation', status: 'pending' },
  { title: '"No Parking" Sign Detection', status: 'pending' },
  { title: 'OCR Text Extraction', status: 'pending' },
  { title: 'Data Matching', status: 'pending' },
  { title: 'Vehicle Identity Confirmation', status: 'pending' },
];
