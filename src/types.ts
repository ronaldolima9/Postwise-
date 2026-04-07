export interface Template {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  prompt: string;
  type?: 'text' | 'image';
  inputs: {
    label: string;
    placeholder?: string;
    name: string;
    type: 'text' | 'textarea' | 'select';
    options?: string[];
  }[];
}

export interface GeneratedContent {
  id: string;
  templateId: string;
  content: string;
  type: 'text' | 'image';
  timestamp: number;
}
