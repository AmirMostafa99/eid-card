
export interface CardData {
  id: string;
  senderName: string;
  employeeName: string;
  companyName: string;
  message: string;
  template: number;
  slug: string;
  createdAt: string;
}

const STORAGE_KEY = 'eid-cards';
const POPULARITY_KEY = 'eid-templates-popularity-v2';

// Default popularity counts if nothing exists
const DEFAULT_POPULARITY = {
  "0": 0,
  "1": 0,
  "2": 0
};

export function getTemplatePopularity(): Record<string, number> {
  try {
    const stored = localStorage.getItem(POPULARITY_KEY);
    if (!stored) {
      localStorage.setItem(POPULARITY_KEY, JSON.stringify(DEFAULT_POPULARITY));
      return DEFAULT_POPULARITY;
    }
    return JSON.parse(stored);
  } catch {
    return DEFAULT_POPULARITY;
  }
}

export function incrementTemplatePopularity(templateId: number) {
  const popularity = getTemplatePopularity();
  const idStr = templateId.toString();
  popularity[idStr] = (popularity[idStr] || 0) + 1;
  localStorage.setItem(POPULARITY_KEY, JSON.stringify(popularity));
}

export function saveCard(data: Omit<CardData, 'id' | 'slug' | 'createdAt'>): CardData {
  const card: CardData = {
    ...data,
    id: crypto.randomUUID(),
    slug: generateSlug(data.employeeName),
    createdAt: new Date().toISOString(),
  };
  
  // Save to local history
  const cards = getAllCards();
  cards.push(card);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
  
  // Increment template popularity
  incrementTemplatePopularity(data.template);
  
  return card;
}

function generateSlug(employeeName: string): string {
  const base = employeeName.trim().replace(/\s+/g, '-');
  const rand = Math.random().toString(36).substring(2, 8);
  return `${base}-${rand}`;
}

export function getAllCards(): CardData[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

export async function getCardBySlug(slug: string): Promise<CardData | undefined> {
  return getAllCards().find(c => c.slug === slug);
}

/**
 * Encodes card data into a base64 string for URL sharing
 */
export function encodeCardData(card: CardData): string {
  const data = JSON.stringify({
    s: card.senderName,
    e: card.employeeName,
    c: card.companyName,
    m: card.message,
    t: card.template
  });
  return btoa(unescape(encodeURIComponent(data)));
}

/**
 * Decodes card data from a base64 string
 */
export function decodeCardData(encoded: string): Partial<CardData> | null {
  try {
    const data = JSON.parse(decodeURIComponent(escape(atob(encoded))));
    return {
      senderName: data.s,
      employeeName: data.e,
      companyName: data.c,
      message: data.m,
      template: data.t
    };
  } catch (e) {
    console.error("Failed to decode card data", e);
    return null;
  }
}

// These are no longer needed but kept for backward compatibility if any imports remain
export function hasPurchased(cardId: string): boolean {
  return true; // Everything is free now
}
