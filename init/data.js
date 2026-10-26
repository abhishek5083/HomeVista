const sampleListings = [
  {
    title: "Modern Apartment in New York",
    description:
      "A stylish modern apartment with a comfortable interior and excellent city access.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1628592102751-ba83b0314276?auto=format&fit=crop&w=800&q=60",
    },
    price: 1500,
    location: "New York City",
    country: "United States",
  },

  {
    title: "Luxury Apartment in Chicago",
    description:
      "Enjoy elegant interiors, modern furniture and beautiful city views in this premium apartment.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=60",
    },
    price: 2200,
    location: "Chicago",
    country: "United States",
  },

  {
    title: "Modern Apartment Building",
    description:
      "A contemporary apartment property featuring spacious balconies and a clean modern exterior.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=60",
    },
    price: 1800,
    location: "Los Angeles",
    country: "United States",
  },

  {
    title: "Premium City Apartment",
    description:
      "A beautiful city apartment designed for comfortable urban living with modern facilities.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=60",
    },
    price: 2000,
    location: "San Francisco",
    country: "United States",
  },

  {
    title: "Luxury Villa with Swimming Pool",
    description:
      "A beautiful luxury villa with a private swimming pool and spacious outdoor lounge area.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=60",
    },
    price: 4500,
    location: "Miami",
    country: "United States",
  },

  {
    title: "Modern White Villa",
    description:
      "Relax in this modern white villa featuring a private pool and stylish outdoor space.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?auto=format&fit=crop&w=800&q=60",
    },
    price: 5000,
    location: "Mykonos",
    country: "Greece",
  },

  {
    title: "Luxury Villa in Bali",
    description:
      "Experience tropical luxury in this spacious villa surrounded by beautiful greenery.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=60",
    },
    price: 3500,
    location: "Bali",
    country: "Indonesia",
  },

  {
    title: "Modern Villa with Garden",
    description:
      "A peaceful modern villa with a large garden, elegant architecture and plenty of space.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=60",
    },
    price: 3200,
    location: "Jakarta",
    country: "Indonesia",
  },

  {
    title: "Luxury House in California",
    description:
      "A spacious luxury home with a beautiful exterior, garden and modern architecture.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800&q=60",
    },
    price: 3800,
    location: "California",
    country: "United States",
  },

  {
    title: "Contemporary Family Home",
    description:
      "A comfortable contemporary home with bright interiors and a peaceful residential setting.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=60",
    },
    price: 2500,
    location: "Austin",
    country: "United States",
  },

  {
    title: "Modern House with Garden",
    description:
      "A beautiful residential property with a spacious lawn and attractive modern exterior.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=800&q=60",
    },
    price: 2300,
    location: "Dallas",
    country: "United States",
  },

  {
    title: "Elegant Family Villa",
    description:
      "A premium family villa offering comfortable rooms, a beautiful garden and modern design.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=60",
    },
    price: 2800,
    location: "Orlando",
    country: "United States",
  },

  {
    title: "Modern Hotel Room",
    description:
      "A comfortable hotel room with a stylish bed, warm lighting and a relaxing atmosphere.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=60",
    },
    price: 900,
    location: "Dubai",
    country: "United Arab Emirates",
  },

  {
    title: "Luxury Hotel Suite",
    description:
      "Stay in a premium hotel suite featuring elegant furniture, modern interiors and comfortable living space.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=60",
    },
    price: 1800,
    location: "Dubai",
    country: "United Arab Emirates",
  },

  {
    title: "Boutique Hotel Room",
    description:
      "A stylish boutique hotel room perfect for travelers looking for comfort and modern design.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=60",
    },
    price: 1200,
    location: "Paris",
    country: "France",
  },

  {
    title: "Premium Hotel Bedroom",
    description:
      "A sophisticated hotel bedroom with a comfortable bed, elegant lighting and premium interiors.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=60",
    },
    price: 1400,
    location: "London",
    country: "United Kingdom",
  },

  {
    title: "Modern Hotel in the City",
    description:
      "A contemporary hotel property offering stylish rooms and convenient access to the city.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=60",
    },
    price: 1600,
    location: "Singapore",
    country: "Singapore",
  },

  {
    title: "Luxury Resort Property",
    description:
      "A beautiful resort surrounded by tropical scenery with premium accommodation and relaxing spaces.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=800&q=60",
    },
    price: 3000,
    location: "Maldives",
    country: "Maldives",
  },

  {
    title: "Beach Resort Villa",
    description:
      "Enjoy a relaxing stay in a beautiful resort villa close to the beach and tropical surroundings.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=60",
    },
    price: 3500,
    location: "Phuket",
    country: "Thailand",
  },

  {
    title: "Premium Resort with Pool",
    description:
      "A luxurious resort property with a large swimming pool and beautiful outdoor areas.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=60",
    },
    price: 4000,
    location: "Bali",
    country: "Indonesia",
  },

  {
    title: "Modern Apartment in Tokyo",
    description:
      "A compact but stylish modern apartment located in a convenient area of Tokyo.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1480796927426-f609979314bd?auto=format&fit=crop&w=800&q=60",
    },
    price: 2000,
    location: "Tokyo",
    country: "Japan",
  },

  {
    title: "Luxury Apartment with Balcony",
    description:
      "Enjoy city living from this elegant apartment featuring large windows and a spacious balcony.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=800&q=60",
    },
    price: 2100,
    location: "Seoul",
    country: "South Korea",
  },

  {
    title: "Modern Apartment Complex",
    description:
      "A contemporary residential property with modern architecture, balconies and comfortable living spaces.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=60",
    },
    price: 1700,
    location: "Kuala Lumpur",
    country: "Malaysia",
  },

  {
    title: "Spacious City Apartment",
    description:
      "A spacious apartment with clean interiors, natural light and modern furniture.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=800&q=60",
    },
    price: 1900,
    location: "Toronto",
    country: "Canada",
  },

  {
    title: "Elegant Residential Apartment",
    description:
      "A modern residential apartment designed for comfortable everyday living in the city.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=60",
    },
    price: 1600,
    location: "Vancouver",
    country: "Canada",
  },

  {
    title: "Luxury Mansion",
    description:
      "A grand luxury property with spacious rooms, elegant architecture and beautifully maintained surroundings.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=60",
    },
    price: 6000,
    location: "Los Angeles",
    country: "United States",
  },

  {
    title: "Modern Dream Home",
    description:
      "A large modern home featuring clean architecture, landscaped surroundings and premium interiors.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1605146769289-440113cc3d00?auto=format&fit=crop&w=800&q=60",
    },
    price: 4200,
    location: "Melbourne",
    country: "Australia",
  },

  {
    title: "Luxury Countryside Villa",
    description:
      "A peaceful countryside villa surrounded by greenery, perfect for a relaxing private stay.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=60",
    },
    price: 3000,
    location: "Tuscany",
    country: "Italy",
  },

  {
    title: "Premium Family House",
    description:
      "A comfortable family house with a spacious exterior, garden and modern residential design.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=60",
    },
    price: 2600,
    location: "Boston",
    country: "United States",
  },

  {
    title: "Modern Property in India",
    description:
      "A stylish modern residential property with comfortable interiors and contemporary architecture.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?auto=format&fit=crop&w=800&q=60",
    },
    price: 1800,
    location: "Goa",
    country: "India",
  },

  {
    title: "Luxury Villa in Goa",
    description:
      "A premium villa in Goa featuring modern architecture, spacious rooms and a relaxing outdoor area.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?auto=format&fit=crop&w=800&q=60",
    },
    price: 3200,
    location: "Goa",
    country: "India",
  },
];

module.exports = { data: sampleListings };