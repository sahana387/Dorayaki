export const ROLES = [
  {
    id: 'donor',
    title: 'Food Donor',
    shortLabel: 'Donor',
    subtitle: 'Restaurants, canteens & event kitchens',
    description:
      'Post surplus edible food in under two minutes, set safe pickup windows, and track verified NGO claims.',
    capabilities: [
      'Publish surplus food listings with quantity and deadline',
      'Review and approve NGO pickup requests',
      'Track redistributed meal history',
    ],
  },
  {
    id: 'ngo',
    title: 'NGO / Food Recovery',
    shortLabel: 'NGO',
    subtitle: 'Verified community kitchens & shelters',
    description:
      'Browse nearby surplus listings, claim batches that fit your capacity, and coordinate volunteer collection.',
    capabilities: [
      'Filter real-time surplus by dietary type and distance',
      'Claim food batches with instant donor confirmation',
      'Assign or request volunteer couriers',
    ],
  },
  {
    id: 'volunteer',
    title: 'Volunteer Courier',
    shortLabel: 'Volunteer',
    subtitle: 'Community riders & drivers',
    description:
      'Pick up claimed food batches from donor kitchens and deliver them safely to local NGO drop-off points.',
    capabilities: [
      'View open pickup routes near your neighbourhood',
      'Update live transit status from pickup to handoff',
      'Log completed community deliveries',
    ],
  },
];

export const INITIAL_NGO_CLAIMS = [
  {
    id: 'CLM-201',
    donationId: 'DRY-123',
    foodName: 'Herb Roast Chicken & Penne Trays',
    donorName: 'Terrace Events & Catering',
    quantity: '24 servings',
    pickupWindow: 'Today, 8:30 PM',
    volunteer: 'Aarav M. (Assigned)',
    status: 'In Transit',
  },
  {
    id: 'CLM-198',
    donationId: 'DRY-094',
    foodName: 'Whole-Wheat Chapati & Dal Packs',
    donorName: 'Sunrise Tech Park Mess',
    quantity: '50 servings',
    pickupWindow: 'Yesterday, 7:00 PM',
    volunteer: 'Meera K.',
    status: 'Delivered',
  },
];

export const INITIAL_VOLUNTEER_TASKS = [
  {
    id: 'TSK-41',
    foodName: 'Herb Roast Chicken & Penne Trays',
    from: 'Terrace Events & Catering, Ulsoor Lake Rd',
    to: 'Asha Community Kitchen, Shivajinagar',
    distance: '2.6 km',
    quantity: '24 servings (2 foil trays)',
    deadline: 'Pickup by 8:30 PM',
    status: 'Assigned',
  },
  {
    id: 'TSK-42',
    foodName: 'Artisan Sourdough & Morning Pastries',
    from: 'Koma Boulangerie, Koramangala 4th Block',
    to: 'Seva Shelter Home, Ejipura',
    distance: '1.9 km',
    quantity: '28 units (2 kraft crates)',
    deadline: 'Pickup by 6:15 PM',
    status: 'Open Route',
  },
  {
    id: 'TSK-39',
    foodName: 'Vegetable Pulao & Curd Boxes',
    from: 'Nalanda Campus Canteen',
    to: 'Hope Collective, Domlur',
    distance: '1.5 km',
    quantity: '35 boxes',
    deadline: 'Completed Today, 2:10 PM',
    status: 'Delivered',
  },
];
