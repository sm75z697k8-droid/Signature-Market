export const discovery = [
  { id: 'all', label: 'Shop all products' },
  { id: 'bestsellers', label: 'Bestsellers' },
  { id: 'new', label: 'New arrivals' },
  { id: 'offers', label: 'Special offers' },
] as const;

export const categories = [
  { id: 'nuts', label: 'Nuts, seeds & trail mixes', children: ['Nuts', 'Seeds', 'Trail mixes'] },
  { id: 'snacks', label: 'Healthy snacks', children: ['Crisps & crackers', 'Snack bites', 'Other snacks'] },
  { id: 'fruits', label: 'Dried fruits', children: ['Dried fruits', 'Fruit mixes'] },
  { id: 'pantry', label: 'Breakfast & pantry', children: ['Granola & oats', 'Breakfast', 'Pantry essentials'] },
  { id: 'beverages', label: 'Beverages', children: ['Tea', 'Coffee', 'Other drinks'] },
  { id: 'plant-origins', label: 'Plant Origins', children: ['Aromatherapy', 'Personal care', 'Home & wellness'] },
  { id: 'gifts', label: 'Bundles & gift sets', children: ['Bundles', 'Gift sets'] },
] as const;
