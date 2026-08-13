import { ExpenseCategory } from '@/types/expense';

export type AiParseResult = {
    merchant: string;
    amount: number;
    category: ExpenseCategory;
    confidence: number;
    aiNote: string;
    description?: string;
};

const CATEGORY_KEYWORDS: Record<ExpenseCategory, string[]> = {
    food: [
        'starbucks', 'coffee', 'cafe', 'restaurant', 'dinner', 'lunch', 'breakfast',
        'rappi', 'uber eats', 'tacotales', 'pizza', 'tacos', 'bistro', 'food',
        'supermarket', 'walmart', 'costco', 'grocery', 'bakery', 'mcdonalds'
    ],
    transport: [
        'uber', 'lyft', 'didi', 'cab', 'taxi', 'gas', 'gasoline', 'pemex', 'shell',
        'metro', 'bus', 'parking', 'toll', 'flight', 'airline', 'volaris', 'aeromexico'
    ],
    shopping: [
        'amazon', 'zara', 'nike', 'apple', 'shein', 'clothes', 'shoes', 'electronics',
        'gadget', 'target', 'mercadolibre', 'h&m', 'store', 'mall', 'shopping'
    ],
    entertainment: [
        'cinema', 'movies', 'concert', 'tickets', 'bowling', 'party', 'bar', 'club',
        'game', 'playstation', 'xbox', 'steam', 'spotify'
    ],
    health: [
        'pharmacy', 'farmacia', 'doctor', 'clinic', 'dentist', 'gym', 'workout',
        'fitness', 'supplement', 'medicine', 'hospital'
    ],
    housing: [
        'rent', 'electricity', 'cfe', 'water', 'gas bill', 'internet', 'telmex',
        'furniture', 'maintenance', 'repairs'
    ],
    subscriptions: [
        'netflix', 'spotify', 'disney+', 'chatgpt', 'claude', 'youtube premium',
        'icloud', 'google one', 'hbo', 'prime video', 'subscription', 'monthly plan'
    ],
    other: [],
};

export function aiCategorizeExpense(inputText: string, rawAmount?: number): AiParseResult {
    const textLower = inputText.toLowerCase();

    // Extract amount if not explicitly provided
    let extractedAmount = rawAmount || 0;
    if (!extractedAmount) {
        // Look for numbers like 150, 150.00, $150, 150 MXN
        const amountMatch = textLower.match(/\$?\s*(\d+(?:\.\d{1,2})?)/);
        if (amountMatch) {
            extractedAmount = parseFloat(amountMatch[1]);
        }
    }

    // Determine category based on keyword matching
    let bestCategory: ExpenseCategory = 'other';
    let maxMatches = 0;
    let confidence = 75;

    for (const [cat, keywords] of Object.entries(CATEGORY_KEYWORDS) as [ExpenseCategory, string[]][]) {
        let matches = 0;
        for (const kw of keywords) {
            if (textLower.includes(kw)) {
                matches += 1;
                // Direct brand match gets high score
                if (textLower.startsWith(kw) || textLower.includes(` ${kw} `)) {
                    matches += 2;
                }
            }
        }
        if (matches > maxMatches) {
            maxMatches = matches;
            bestCategory = cat;
        }
    }

    if (maxMatches > 2) {
        confidence = 98;
    } else if (maxMatches > 0) {
        confidence = 92;
    } else {
        confidence = 80;
    }

    // Clean merchant name by removing amounts and currency symbols
    let merchantClean = inputText
        .replace(/\$?\s*\d+(?:\.\d{1,2})?/g, '')
        .replace(/\b(mxn|usd|dollars|pesos|for|at|the|a|an)\b/gi, '')
        .trim();

    if (!merchantClean) {
        merchantClean = 'Quick Expense';
    }

    // Capitalize first letter of merchant
    merchantClean = merchantClean.charAt(0).toUpperCase() + merchantClean.slice(1);

    // AI Insight note generation
    let aiNote = `Categorized as ${bestCategory.toUpperCase()} (${confidence}% AI confidence).`;
    if (bestCategory === 'subscriptions') {
        aiNote += ` 💡 AI Tip: Subscriptions recur monthly. Check if active usage justifies cost.`;
    } else if (bestCategory === 'food' && extractedAmount > 300) {
        aiNote += ` 💡 AI Tip: High food transaction detected. Cooking at home could save up to 60%.`;
    } else if (bestCategory === 'transport') {
        aiNote += ` 💡 AI Tip: Grouping rides or using public transit can reduce monthly transport spend by ~25%.`;
    }

    return {
        merchant: merchantClean,
        amount: extractedAmount > 0 ? extractedAmount : 150,
        category: bestCategory,
        confidence,
        aiNote,
        description: `Auto-categorized via AI Assistant`,
    };
}
