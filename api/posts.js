export default function handler(req, res) {
  res.status(200).json([
    {
      id: 0,
      state: "CDMX",
      author: {
        name: "fer pa mexico",
        image: "🇲🇽",
        userSince: "2024",
        channel: "travel blog"
      },
      images: [
        {
          name: "Torta in CDMX",
          dateTaken: "2026-02-01",
          thumbnail: "https://culturestraveled.com/wp-content/uploads/2026/02/torta-mexico-city-street-food-918x1024.jpg",
          full: "https://culturestraveled.com/wp-content/uploads/2026/02/torta-mexico-city-street-food-918x1024.jpg"
        },
        {
          name: "Street food stand",
          dateTaken: "2026-02-02",
          thumbnail: "https://www.pelago.com/img/products/MX-Mexico/mexico-city-street-food-a-beginner-s-guide/8d7f7cd4-a200-424f-b31f-8b7e62cbf291_mexico-city-street-food-a-beginner-s-guide.jpg",
          full: "https://www.pelago.com/img/products/MX-Mexico/mexico-city-street-food-a-beginner-s-guide/8d7f7cd4-a200-424f-b31f-8b7e62cbf291_mexico-city-street-food-a-beginner-s-guide.jpg"
        },
        {
          name: "Fresh juice",
          dateTaken: "2026-02-03",
          thumbnail: "https://culturestraveled.com/wp-content/uploads/2026/02/fresh-fruit-juice-cdmx-street-food-1024x785.jpg",
          full: "https://culturestraveled.com/wp-content/uploads/2026/02/fresh-fruit-juice-cdmx-street-food-1024x785.jpg"
        },
        {
          name: "Elote in the city",
          dateTaken: "2026-02-04",
          thumbnail: "https://culturestraveled.com/wp-content/uploads/2026/02/elote-street-food-mexico-city-962x1024.jpg",
          full: "https://culturestraveled.com/wp-content/uploads/2026/02/elote-street-food-mexico-city-962x1024.jpg"
        }
      ],
      caption: "cdmx has some of the best street food no joke 🌮🇲🇽"
    },
    {
      id: 1,
      state: "Monterrey",
      author: {
        name: "fer pa mexico",
        image: "🇲🇽",
        userSince: "2024",
        channel: "travel blog"
      },
      images: [
        {
          name: "Monterrey skyline",
          dateTaken: "2026-02-05",
          thumbnail: "https://www.atractivosturisticos.com.mx/wp-content/uploads/2017/10/monterrey-1.jpg",
          full: "https://www.atractivosturisticos.com.mx/wp-content/uploads/2017/10/monterrey-1.jpg"
        },
        {
          name: "Santiago Pueblo Mágico",
          dateTaken: "2026-02-06",
          thumbnail: "https://cdn.forbes.com.mx/2022/01/Santiago-Pueblo-Magico.jpg",
          full: "https://cdn.forbes.com.mx/2022/01/Santiago-Pueblo-Magico.jpg"
        },
        {
          name: "Mountain view",
          dateTaken: "2026-02-07",
          thumbnail: "https://zannavandijk.co.uk/wp-content/uploads/2025/05/Monterrey-Landscape-2-1440x1080-1024x768.jpg",
          full: "https://zannavandijk.co.uk/wp-content/uploads/2025/05/Monterrey-Landscape-2-1440x1080-1024x768.jpg"
        },
        {
          name: "San Pedro",
          dateTaken: "2026-02-08",
          thumbnail: "https://images.skyscrapercenter.com/uploads/San-Pedro-Garza-Garc%C3%ADa_-2016_(CC__BY)Rick__Gonz%C3%A1lez210126-050131.jpg",
          full: "https://images.skyscrapercenter.com/uploads/San-Pedro-Garza-Garc%C3%ADa_-2016_(CC__BY)Rick__Gonz%C3%A1lez210126-050131.jpg"
        }
      ],
      caption: "my hometown monterrey ⛰️🇲🇽 la ciudad montañosa"
    },
    {
      id: 2,
      state: "Oaxaca",
      author: {
        name: "fer pa mexico",
        image: "🇲🇽",
        userSince: "2024",
        channel: "travel blog"
      },
      images: [
        {
          name: "Oaxaca city",
          dateTaken: "2026-02-09",
          thumbnail: "https://www.tracedirecte.com/media/original_images/oaxaca.jpg.1920x0_q85.jpg",
          full: "https://www.tracedirecte.com/media/original_images/oaxaca.jpg.1920x0_q85.jpg"
        },
        {
          name: "Oaxaca street",
          dateTaken: "2026-02-10",
          thumbnail: "https://i.pinimg.com/originals/21/63/84/216384084c1c6ab0ffc06a44bba40be0.jpg",
          full: "https://i.pinimg.com/originals/21/63/84/216384084c1c6ab0ffc06a44bba40be0.jpg"
        },
        {
          name: "Puerto Escondido",
          dateTaken: "2026-02-11",
          thumbnail: "https://thumbs.dreamstime.com/b/extremely-beautiful-huge-big-surfer-waves-rocks-beach-zicatela-puerto-escondido-oaxaca-mexico-266043050.jpg",
          full: "https://thumbs.dreamstime.com/b/extremely-beautiful-huge-big-surfer-waves-rocks-beach-zicatela-puerto-escondido-oaxaca-mexico-266043050.jpg"
        },
        {
          name: "Mole",
          dateTaken: "2026-02-12",
          thumbnail: "https://revistaquixe.com/wp-content/uploads/2022/04/comidas-tipicas-de-oaxaca-mole.jpg",
          full: "https://revistaquixe.com/wp-content/uploads/2022/04/comidas-tipicas-de-oaxaca-mole.jpg"
        }
      ],
      caption: "oaxaca 🇲🇽 ancient history, indigenous roots & unreal food culture"
    },
    {
      id: 3,
      state: "Baja California",
      author: {
        name: "fer pa mexico",
        image: "🇲🇽",
        userSince: "2024",
        channel: "travel blog"
      },
      images: [
        {
          name: "Baja coast",
          dateTaken: "2026-02-13",
          thumbnail: "https://s-i.huffpost.com/gen/1007770/images/o-BAJA-TRAVEL-facebook.jpg",
          full: "https://s-i.huffpost.com/gen/1007770/images/o-BAJA-TRAVEL-facebook.jpg"
        },
        {
          name: "Sea view",
          dateTaken: "2026-02-14",
          thumbnail: "https://www.visit-mexico.mx/wp-content/uploads/2020/12/BCS-Cover-01.jpg",
          full: "https://www.visit-mexico.mx/wp-content/uploads/2020/12/BCS-Cover-01.jpg"
        },
        {
          name: "Eco tourism",
          dateTaken: "2026-02-15",
          thumbnail: "https://tipsparatuviaje.com/wp-content/uploads/2019/02/lugares-ecoturisticos-en-baja-california-sur.jpg",
          full: "https://tipsparatuviaje.com/wp-content/uploads/2019/02/lugares-ecoturisticos-en-baja-california-sur.jpg"
        },
        {
          name: "Seafood dish",
          dateTaken: "2026-02-16",
          thumbnail: "https://cdn.tasteatlas.com/images/dishes/2965c6ec86084365a885a34defd7bc6d.jpg?mw=1300",
          full: "https://cdn.tasteatlas.com/images/dishes/2965c6ec86084365a885a34defd7bc6d.jpg?mw=1300"
        },
        {
          name: "Clams",
          dateTaken: "2026-02-17",
          thumbnail: "https://tipsparatuviaje.com/wp-content/uploads/2019/12/almejas-chocolatas-tatemadas.jpg",
          full: "https://tipsparatuviaje.com/wp-content/uploads/2019/12/almejas-chocolatas-tatemadas.jpg"
        }
      ],
      caption: "baja california 🌊🇲🇽 some of the best seafood you’ll ever try"
    },
    {
      id: 4,
      state: "Cancun",
      author: {
        name: "fer pa mexico",
        image: "🇲🇽",
        userSince: "2024",
        channel: "travel blog"
      },
      images: [
        {
          name: "Cancun beach",
          dateTaken: "2026-02-18",
          thumbnail: "https://expertvagabond.com/wp-content/uploads/cancun-things-to-do-guide.jpg",
          full: "https://expertvagabond.com/wp-content/uploads/cancun-things-to-do-guide.jpg"
        },
        {
          name: "Blue water",
          dateTaken: "2026-02-19",
          thumbnail: "https://images.pexels.com/photos/12333806/pexels-photo-12333806.jpeg",
          full: "https://images.pexels.com/photos/12333806/pexels-photo-12333806.jpeg"
        },
        {
          name: "Cancun food",
          dateTaken: "2026-02-20",
          thumbnail: "https://images.contentstack.io/v3/assets/blt06f605a34f1194ff/bltf8c4b14b72a838d5/67ab2a256a26d61b7653ff58/BCC-2024-EXPLORER-CANCUN-FOOD-IN-HEADER_DESKTOP.jpg",
          full: "https://images.contentstack.io/v3/assets/blt06f605a34f1194ff/bltf8c4b14b72a838d5/67ab2a256a26d61b7653ff58/BCC-2024-EXPLORER-CANCUN-FOOD-IN-HEADER_DESKTOP.jpg"
        },
        {
          name: "Restaurant",
          dateTaken: "2026-02-21",
          thumbnail: "https://www.islandlifemexico.com/wp-content/uploads/2021/02/cancun-restaurant-captains-cove.jpg",
          full: "https://www.islandlifemexico.com/wp-content/uploads/2021/02/cancun-restaurant-captains-cove.jpg"
        }
      ],
      caption: "cancun 🌴🇲🇽 most basic place in mexico"
    },
    {
      id: 5,
      state: "Queretaro",
      author: {
        name: "fer pa mexico",
        image: "🇲🇽",
        userSince: "2024",
        channel: "travel blog"
      },
      images: [
        {
          name: "Queretaro street",
          dateTaken: "2026-02-22",
          thumbnail: "https://www.turimexico.com/wp-content/uploads/2015/07/queretaro.jpg",
          full: "https://www.turimexico.com/wp-content/uploads/2015/07/queretaro.jpg"
        },
        {
          name: "City center",
          dateTaken: "2026-02-23",
          thumbnail: "https://www.tripsavvy.com/thmb/s0hB_yqGZztqNS3GlWwz-_m5Cts=/960x0/queretero-city-main.jpg",
          full: "https://www.tripsavvy.com/thmb/s0hB_yqGZztqNS3GlWwz-_m5Cts=/960x0/queretero-city-main.jpg"
        },
        {
          name: "Architecture",
          dateTaken: "2026-02-24",
          thumbnail: "https://megaconstrucciones.net/images/urbanismo/foto16/queretaro-59.jpg",
          full: "https://megaconstrucciones.net/images/urbanismo/foto16/queretaro-59.jpg"
        },
        {
          name: "Cafe",
          dateTaken: "2026-02-25",
          thumbnail: "https://www.willflyforfood.net/wp-content/uploads/2022/07/queretaro-restaurants-la-biznaga-arte-y-cafe1.jpg.webp",
          full: "https://www.willflyforfood.net/wp-content/uploads/2022/07/queretaro-restaurants-la-biznaga-arte-y-cafe1.jpg.webp"
        }
      ],
      caption: "queretaro 🇲🇽 one of the prettiest cities"
    }
  ]);
}