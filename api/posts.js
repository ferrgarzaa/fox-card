export default function handler(req, res) {
  res.status(200).json([
    {
      id: 0,
      images: [
        "https://culturestraveled.com/wp-content/uploads/2026/02/torta-mexico-city-street-food-918x1024.jpg",
        "https://www.pelago.com/img/products/MX-Mexico/mexico-city-street-food-a-beginner-s-guide/8d7f7cd4-a200-424f-b31f-8b7e62cbf291_mexico-city-street-food-a-beginner-s-guide.jpg",
        "https://culturestraveled.com/wp-content/uploads/2026/02/fresh-fruit-juice-cdmx-street-food-1024x785.jpg",
        "https://culturestraveled.com/wp-content/uploads/2026/02/elote-street-food-mexico-city-962x1024.jpg",
        "https://eating.nyc/wp-content/uploads/2019/08/IMG_0784.jpg",
        "https://saltandwind.com/wp-content/uploads/2021/08/Tlacoyos-Mexico-City-Street-Food-740x493.jpg"
      ],
      caption: "cdmx has some of the best street food 🌮🇲🇽"
    }
  ]);
}