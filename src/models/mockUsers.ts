export const mockUsers = [
  {
    id: "1",
    email: "admin@retrust.com",
    name: "Admin ReTrust",
    password: "admin123", // en clair pour mock uniquement
    role: "ADMIN",
    reputationScore: 0,
  },
  {
    id: "2",
    email: "livreur@retrust.com",
    name: "John Livreur",
    password: "livreur123",
    role: "DELIVERY",
    reputationScore: 0,
  },
  {
    id: "3",
    email: "seller@retrust.com",
    name: "Vendeur Officiel",
    password: "seller123",
    role: "SELLER",
    reputationScore: 85, // exemple vendeur bien noté
  },
  {
    id: "4",
    email: "buyer@retrust.com",
    name: "Client Test",
    password: "buyer123",
    role: "BUYER",
    reputationScore: 0,
  },
];
