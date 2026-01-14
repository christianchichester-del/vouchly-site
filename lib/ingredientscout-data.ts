export interface PricePoint {
  date: string
  price: number
}

export interface Supplier {
  id: string
  name: string
  location: string
  rating: number
  minOrder: string
  leadTime: string
}

export interface Ingredient {
  id: string
  name: string
  category: string
  currentPrice: number
  unit: string
  changePercent: number
  priceHistory: PricePoint[]
  suppliers: Supplier[]
  alertThreshold?: number
  alertEnabled?: boolean
}

// Generate realistic price fluctuations for the last 30 days
function generatePriceHistory(basePrice: number, volatility: number): PricePoint[] {
  const history: PricePoint[] = []
  const today = new Date()
  let price = basePrice * 0.95 // Start slightly lower

  for (let i = 29; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)

    // Add random fluctuation
    const change = (Math.random() - 0.5) * volatility
    price = price * (1 + change)

    history.push({
      date: date.toISOString().split('T')[0],
      price: Math.round(price * 100) / 100
    })
  }

  return history
}

export const mockIngredients: Ingredient[] = [
  {
    id: '1',
    name: 'Organic Cocoa Powder',
    category: 'Chocolate & Cocoa',
    currentPrice: 12.45,
    unit: 'per kg',
    changePercent: 8.3,
    priceHistory: generatePriceHistory(12.45, 0.03),
    suppliers: [
      {
        id: 's1',
        name: 'Global Organics',
        location: 'Netherlands',
        rating: 4.8,
        minOrder: '500 kg',
        leadTime: '14-21 days'
      },
      {
        id: 's2',
        name: 'EcoBulk Trading',
        location: 'Belgium',
        rating: 4.6,
        minOrder: '250 kg',
        leadTime: '10-14 days'
      },
      {
        id: 's3',
        name: 'PureSource Co.',
        location: 'Ecuador',
        rating: 4.9,
        minOrder: '1000 kg',
        leadTime: '21-28 days'
      }
    ]
  },
  {
    id: '2',
    name: 'Pea Protein Isolate',
    category: 'Proteins',
    currentPrice: 8.92,
    unit: 'per kg',
    changePercent: -3.2,
    priceHistory: generatePriceHistory(8.92, 0.025),
    suppliers: [
      {
        id: 's4',
        name: 'Global Organics',
        location: 'France',
        rating: 4.7,
        minOrder: '500 kg',
        leadTime: '14-21 days'
      },
      {
        id: 's5',
        name: 'PlantProtein Ltd',
        location: 'Canada',
        rating: 4.5,
        minOrder: '250 kg',
        leadTime: '7-14 days'
      },
      {
        id: 's6',
        name: 'PureSource Co.',
        location: 'USA',
        rating: 4.8,
        minOrder: '750 kg',
        leadTime: '10-14 days'
      }
    ]
  },
  {
    id: '3',
    name: 'Magnesium Citrate',
    category: 'Minerals & Supplements',
    currentPrice: 15.67,
    unit: 'per kg',
    changePercent: 12.1,
    priceHistory: generatePriceHistory(15.67, 0.04),
    suppliers: [
      {
        id: 's7',
        name: 'MineralSource Pro',
        location: 'Germany',
        rating: 4.9,
        minOrder: '100 kg',
        leadTime: '14-21 days'
      },
      {
        id: 's8',
        name: 'EcoBulk Trading',
        location: 'Switzerland',
        rating: 4.6,
        minOrder: '50 kg',
        leadTime: '7-10 days'
      },
      {
        id: 's9',
        name: 'PureElement Corp',
        location: 'USA',
        rating: 4.7,
        minOrder: '200 kg',
        leadTime: '10-14 days'
      }
    ]
  },
  {
    id: '4',
    name: 'Monk Fruit Extract',
    category: 'Sweeteners',
    currentPrice: 45.30,
    unit: 'per kg',
    changePercent: -1.8,
    priceHistory: generatePriceHistory(45.30, 0.035),
    suppliers: [
      {
        id: 's10',
        name: 'SweetNature Inc',
        location: 'China',
        rating: 4.8,
        minOrder: '100 kg',
        leadTime: '21-28 days'
      },
      {
        id: 's11',
        name: 'Global Organics',
        location: 'Thailand',
        rating: 4.7,
        minOrder: '50 kg',
        leadTime: '14-21 days'
      },
      {
        id: 's12',
        name: 'PureSource Co.',
        location: 'Vietnam',
        rating: 4.6,
        minOrder: '150 kg',
        leadTime: '21-28 days'
      }
    ]
  },
  {
    id: '5',
    name: 'Organic Cane Sugar',
    category: 'Sweeteners',
    currentPrice: 1.85,
    unit: 'per kg',
    changePercent: 5.4,
    priceHistory: generatePriceHistory(1.85, 0.02),
    suppliers: [
      {
        id: 's13',
        name: 'SugarCane Direct',
        location: 'Brazil',
        rating: 4.9,
        minOrder: '1000 kg',
        leadTime: '28-35 days'
      },
      {
        id: 's14',
        name: 'EcoBulk Trading',
        location: 'Paraguay',
        rating: 4.5,
        minOrder: '500 kg',
        leadTime: '21-28 days'
      },
      {
        id: 's15',
        name: 'OrganicSugar Co',
        location: 'Colombia',
        rating: 4.8,
        minOrder: '750 kg',
        leadTime: '21-28 days'
      }
    ]
  },
  {
    id: '6',
    name: 'Almond Flour',
    category: 'Flours & Grains',
    currentPrice: 9.20,
    unit: 'per kg',
    changePercent: -4.5,
    priceHistory: generatePriceHistory(9.20, 0.03),
    suppliers: [
      {
        id: 's16',
        name: 'NutSource Global',
        location: 'California, USA',
        rating: 4.9,
        minOrder: '500 kg',
        leadTime: '7-14 days'
      },
      {
        id: 's17',
        name: 'Global Organics',
        location: 'Spain',
        rating: 4.7,
        minOrder: '250 kg',
        leadTime: '14-21 days'
      },
      {
        id: 's18',
        name: 'AlmondCo',
        location: 'Australia',
        rating: 4.6,
        minOrder: '300 kg',
        leadTime: '21-28 days'
      }
    ]
  },
  {
    id: '7',
    name: 'MCT Oil',
    category: 'Oils & Fats',
    currentPrice: 18.75,
    unit: 'per liter',
    changePercent: 6.7,
    priceHistory: generatePriceHistory(18.75, 0.035),
    suppliers: [
      {
        id: 's19',
        name: 'CoconutOil Pro',
        location: 'Philippines',
        rating: 4.8,
        minOrder: '200 liters',
        leadTime: '21-28 days'
      },
      {
        id: 's20',
        name: 'PureSource Co.',
        location: 'Malaysia',
        rating: 4.7,
        minOrder: '500 liters',
        leadTime: '28-35 days'
      },
      {
        id: 's21',
        name: 'EcoBulk Trading',
        location: 'Indonesia',
        rating: 4.6,
        minOrder: '300 liters',
        leadTime: '21-28 days'
      }
    ]
  },
  {
    id: '8',
    name: 'Chia Seeds',
    category: 'Seeds & Nuts',
    currentPrice: 6.40,
    unit: 'per kg',
    changePercent: -2.1,
    priceHistory: generatePriceHistory(6.40, 0.025),
    suppliers: [
      {
        id: 's22',
        name: 'SeedSource Direct',
        location: 'Argentina',
        rating: 4.9,
        minOrder: '500 kg',
        leadTime: '21-28 days'
      },
      {
        id: 's23',
        name: 'Global Organics',
        location: 'Bolivia',
        rating: 4.8,
        minOrder: '250 kg',
        leadTime: '21-28 days'
      },
      {
        id: 's24',
        name: 'PureSource Co.',
        location: 'Paraguay',
        rating: 4.7,
        minOrder: '400 kg',
        leadTime: '28-35 days'
      }
    ]
  }
]

// Alert storage helpers
export function saveAlertSettings(ingredientId: string, threshold: number, enabled: boolean) {
  const alerts = getAlertSettings()
  alerts[ingredientId] = { threshold, enabled }
  localStorage.setItem('ingredientscout_alerts', JSON.stringify(alerts))
}

export function getAlertSettings(): Record<string, { threshold: number; enabled: boolean }> {
  if (typeof window === 'undefined') return {}
  const stored = localStorage.getItem('ingredientscout_alerts')
  return stored ? JSON.parse(stored) : {}
}

export function getIngredientWithAlerts(ingredient: Ingredient): Ingredient {
  const alerts = getAlertSettings()
  const alert = alerts[ingredient.id]
  return {
    ...ingredient,
    alertThreshold: alert?.threshold,
    alertEnabled: alert?.enabled
  }
}
