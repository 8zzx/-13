export interface Fault {
  fault: string;
  solution: string;
  arabicFault: string;
  arabicSolution: string;
}

export interface DevicePart {
  partName: string;
  arabicPartName: string;
  faults: Fault[];
}

export interface MedicalDevice {
  id: number;
  name: string;
  arabicName: string;
  category: string;
  arabicCategory: string;
  imageUrl: string;
  description: string;
  arabicDescription: string;
  howItWorks: string;
  arabicHowItWorks: string;
  deviceParts: DevicePart[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: string;
}

export interface Article {
  id: number;
  title: string;
  arabicTitle: string;
  source: string;
  arabicSource: string;
  date: string;
  arabicDate: string;
  url: string;
  imageUrl: string;
}

export interface Book {
  id: number;
  title: string;
  arabicTitle: string;
  author: string;
  arabicAuthor: string;
  publicationYear: string;
  arabicPublicationYear: string;
  imageUrl: string;
  description: string;
  arabicDescription: string;
  tableOfContents: string[];
  arabicTableOfContents: string[];
}