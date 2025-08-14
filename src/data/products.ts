export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  description: string;
  rating: number;
  stock: number;
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    name: "T-shirt Premium Bio",
    price: 29.99,
    originalPrice: 39.99,
    category: "Vêtements",
    image: "https://images.pexels.com/photos/5698851/pexels-photo-5698851.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    description: "T-shirt en coton bio, fabriqué selon des normes éthiques et écologiques. Doux au toucher et durable.",
    rating: 4.8,
    stock: 25,
    featured: true
  },
  {
    id: 2,
    name: "Sac à dos urbain",
    price: 79.99,
    originalPrice: 89.99,
    category: "Accessoires",
    image: "https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    description: "Sac à dos moderne avec compartiment pour ordinateur portable et nombreuses poches de rangement.",
    rating: 4.5,
    stock: 18,
    featured: true
  },
  {
    id: 3,
    name: "Montre connectée SportPlus",
    price: 149.99,
    originalPrice: 199.99,
    category: "Électronique",
    image: "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    description: "Montre connectée avec suivi d'activité, notifications et autonomie de 5 jours.",
    rating: 4.7,
    stock: 10,
    featured: true
  },
  {
    id: 4,
    name: "Chaussures de course légères",
    price: 89.99,
    category: "Chaussures",
    image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    description: "Chaussures ultra-légères pour la course à pied, avec semelle amortissante et respirante.",
    rating: 4.6,
    stock: 15
  },
  {
    id: 5,
    name: "Tasse isotherme écologique",
    price: 24.99,
    category: "Maison",
    image: "https://images.pexels.com/photos/6802983/pexels-photo-6802983.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    description: "Tasse isotherme gardant les boissons chaudes pendant 6h et froides pendant 12h.",
    rating: 4.9,
    stock: 30
  },
  {
    id: 6,
    name: "Casque audio sans fil",
    price: 129.99,
    originalPrice: 159.99,
    category: "Électronique",
    image: "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    description: "Casque audio sans fil avec réduction active du bruit et 30h d'autonomie.",
    rating: 4.7,
    stock: 12
  }
];

export const categories = [
  { id: 1, name: "Vêtements", count: 42 },
  { id: 2, name: "Accessoires", count: 37 },
  { id: 3, name: "Électronique", count: 24 },
  { id: 4, name: "Chaussures", count: 18 },
  { id: 5, name: "Maison", count: 29 }
];

export const testimonials = [
  {
    id: 1,
    name: "Marie Dubois",
    role: "Cliente fidèle",
    content: "J'adore cette boutique en ligne ! Les produits sont de qualité, le service client est exceptionnel et les livraisons sont toujours rapides.",
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=150&w=150"
  },
  {
    id: 2,
    name: "Thomas Bernard",
    role: "Client satisfait",
    content: "Après plusieurs commandes, je suis toujours aussi satisfait. Le rapport qualité-prix est excellent et le site est facile à utiliser.",
    avatar: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=150&w=150"
  },
  {
    id: 3,
    name: "Sophie Legrand",
    role: "Nouvelle cliente",
    content: "Ma première commande a été une révélation ! Emballage soigné, livraison rapide et produits conformes aux descriptions.",
    avatar: "https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=150&w=150"
  }
];

export const stats = [
  { id: 1, label: "Clients satisfaits", value: "5000+" },
  { id: 2, label: "Commandes livrées", value: "15000+" },
  { id: 3, label: "Produits disponibles", value: "1200+" },
  { id: 4, label: "Retours gratuits", value: "30 jours" }
];

export const blogPosts = [
  {
    id: 1,
    title: "Les tendances mode de la saison",
    excerpt: "Découvrez les pièces incontournables et les couleurs qui marqueront cette saison.",
    image: "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    date: "10 août 2025"
  },
  {
    id: 2,
    title: "Guide d'achat : Choisir le bon sac à dos",
    excerpt: "Tous nos conseils pour sélectionner un sac à dos adapté à vos besoins quotidiens.",
    image: "https://images.pexels.com/photos/1294731/pexels-photo-1294731.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    date: "2 août 2025"
  },
  {
    id: 3,
    title: "Comment entretenir vos chaussures de sport",
    excerpt: "Astuces et conseils pour prolonger la durée de vie de vos chaussures de sport.",
    image: "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    date: "28 juillet 2025"
  }
];
