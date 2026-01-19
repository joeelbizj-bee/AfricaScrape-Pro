
export interface Business {
  id: string;
  name: string;
  industry: string;
  email: string;
  phone: string;
  location: string;
}

export enum TabType {
  COLLECTION = 'collection',
  RECIPE = 'recipe'
}

export interface ScrapingRecipe {
  model: string;
  systemInstruction: string;
  tools: string[];
  extractionFields: string[];
}
