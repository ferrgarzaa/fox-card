export default function handler(req, res) {
  res.status(200).json([
    {
      "id": 0,
      "state": "CDMX",
      "images": [
        { "full": "https://culturestraveled.com/wp-content/uploads/2026/02/torta-mexico-city-street-food-918x1024.jpg" },
        { "full": "https://www.pelago.com/img/products/MX-Mexico/mexico-city-street-food-a-beginner-s-guide/8d7f7cd4-a200-424f-b31f-8b7e62cbf291_mexico-city-street-food-a-beginner-s-guide.jpg" },
        { "full": "https://culturestraveled.com/wp-content/uploads/2026/02/fresh-fruit-juice-cdmx-street-food-1024x785.jpg" },
        { "full": "https://culturestraveled.com/wp-content/uploads/2026/02/elote-street-food-mexico-city-962x1024.jpg" }
      ],
      "caption": "cdmx has some of the best street food no joke 🌮🇲🇽"
    },
    {
      "id": 1,
      "state": "Monterrey",
      "images": [
        { "full": "https://www.atractivosturisticos.com.mx/wp-content/uploads/2017/10/monterrey-1.jpg" },
        { "full": "https://cdn.forbes.com.mx/2022/01/Santiago-Pueblo-Magico.jpg" },
        { "full": "https://zannavandijk.co.uk/wp-content/uploads/2025/05/Monterrey-Landscape-2-1440x1080-1024x768.jpg" },
        { "full": "https://images.skyscrapercenter.com/uploads/San-Pedro-Garza-Garc%C3%ADa_-2016_(CC__BY)Rick__Gonz%C3%A1lez210126-050131.jpg" }
      ],
      "caption": "my hometown monterrey ⛰️🇲🇽 la ciudad montañosa"
    },
    {
      "id": 2,
      "state": "Oaxaca",
      "images": [
        { "full": "https://www.tracedirecte.com/media/original_images/oaxaca.jpg.1920x0_q85.jpg" },
        { "full": "https://i.pinimg.com/originals/21/63/84/216384084c1c6ab0ffc06a44bba40be0.jpg" },
        { "full": "https://thumbs.dreamstime.com/b/extremely-beautiful-huge-big-surfer-waves-rocks-beach-zicatela-puerto-escondido-oaxaca-mexico-266043050.jpg" },
        { "full": "https://revistaquixe.com/wp-content/uploads/2022/04/comidas-tipicas-de-oaxaca-mole.jpg" }
      ],
      "caption": "oaxaca 🇲🇽 ancient history, indigenous roots & unreal food culture"
    },
    {
      "id": 3,
      "state": "Baja California",
      "images": [
        { "full": "https://s-i.huffpost.com/gen/1007770/images/o-BAJA-TRAVEL-facebook.jpg" },
        { "full": "https://www.visit-mexico.mx/wp-content/uploads/2020/12/BCS-Cover-01.jpg" },
        { "full": "https://tipsparatuviaje.com/wp-content/uploads/2019/02/lugares-ecoturisticos-en-baja-california-sur.jpg" },
        { "full": "https://cdn.tasteatlas.com/images/dishes/2965c6ec86084365a885a34defd7bc6d.jpg?mw=1300" },
        { "full": "https://tipsparatuviaje.com/wp-content/uploads/2019/12/almejas-chocolatas-tatemadas.jpg" }
      ],
      "caption": "baja california 🌊🇲🇽 some of the best seafood you’ll ever try"
    },
    {
      "id": 4,
      "state": "Cancun",
      "images": [
        { "full": "https://expertvagabond.com/wp-content/uploads/cancun-things-to-do-guide.jpg" },
        { "full": "https://images.pexels.com/photos/12333806/pexels-photo-12333806.jpeg" },
        { "full": "https://images.contentstack.io/v3/assets/blt06f605a34f1194ff/bltf8c4b14b72a838d5/67ab2a256a26d61b7653ff58/BCC-2024-EXPLORER-CANCUN-FOOD-IN-HEADER_DESKTOP.jpg" },
        { "full": "https://www.islandlifemexico.com/wp-content/uploads/2021/02/cancun-restaurant-captains-cove.jpg" }
      ],
      "caption": "cancun 🌴🇲🇽 most basic place in mexico"
    },
    {
      "id": 5,
      "state": "Queretaro",
      "images": [
        { "full": "https://www.turimexico.com/wp-content/uploads/2015/07/queretaro.jpg" },
        { "full": "https://www.tripsavvy.com/thmb/s0hB_yqGZztqNS3GlWwz-_m5Cts=/960x0/queretero-city-main.jpg" },
        { "full": "https://megaconstrucciones.net/images/urbanismo/foto16/queretaro-59.jpg" },
        { "full": "https://www.willflyforfood.net/wp-content/uploads/2022/07/queretaro-restaurants-la-biznaga-arte-y-cafe1.jpg.webp" }
      ],
      "caption": "queretaro 🇲🇽 one of the prettiest cities"
    }
  ]);
}