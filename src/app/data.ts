import seed from "../../server/catalogue-seed.json"
export type ProductGroup = { name: string; items: string[] }
export type Category = {
  id: string
  title: string
  shortTitle: string
  description: string
  image: string
  imageAlt: string
  imageCaption: string
  groups: ProductGroup[]
  note?: string
}

const images = {
  fruit: "/images/fruit.webp",
  companyStory: "/images/selected/dried-fruit.jpg",
  companyHero: "https://i.pinimg.com/originals/bf/1b/39/bf1b397f644194f35b7343854a5464fc.jpg",
  applicationsHero: "/images/editorial/applications-hero.jpg",
  applicationBakery: "/images/editorial/application-bakery.jpg",
  homeCoffee: "https://i.pinimg.com/originals/21/e4/41/21e441d6af58f64c8d082ffc69fbd3b0.jpg",
  homeCoconut: "https://i.pinimg.com/originals/d3/12/7a/d3127a4c7ae25b0714db929cf31b40ad.jpg",
  homeFruit: "/images/berries.webp",
  homeConnection: "https://i.pinimg.com/736x/64/aa/f7/64aaf7de33a3795d4a82453b3a6bd0d0.jpg",
  homeApplications: "/images/editorial/home-applications.jpg",
  foodColours: "https://i.pinimg.com/736x/7d/fd/c3/7dfdc361e861d992c282767b4a5462b4.jpg",
  fruitPreparations: "https://i.pinimg.com/736x/b2/e7/b1/b2e7b14b8ccc364acd9357c5d11db571.jpg",
  dairyIngredients: "/images/selected/dairy-ingredients.jpg",
  sprayDriedPowders: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSF8WEtKoWPszVex-Tr9CnrJhayh-qnPvID0sFtoKs5pw&s=10",
  culinarySauces: "/images/selected/culinary-sauces.jpg",
  globalNetwork: "/images/selected/global-network.jpg",
  citrus: "/images/citrus.webp",
  mango: "/images/mango.webp",
  coconut: "/images/coconut.webp",
  coffee: "/images/coffee.webp",
  dairy: "/images/editorial/application-dairy.jpg",
  berries: "/images/berries.webp",
  powder: "/images/powder.webp",
  colors: "/images/colors.webp",
  cocoa: "/images/cocoa.webp",
  tomato: "/images/tomato.webp",
  patisserie: "/images/patisserie.webp",
  dessert: "/images/dessert.webp",
  blueberries: "/images/blueberries.webp",
}

export { images }

export const categories: Category[] = seed

export const offices = [
  {
    country: "United Arab Emirates",
    flagCode: "ae",
    city: "SPC Free Zone, Sharjah, UAE",
    email: "mohamed@lycafoods.com",
  },
  {
    country: "Kuwait",
    flagCode: "kw",
    city: "Business Plaza, Kuwait City, Kuwait",
    email: "sales@lycafoods.com",
  },
  {
    country: "India",
    flagCode: "in",
    city: "Tamil Nadu, India",
    mapLocation: "Erode, Tamil Nadu, India",
    email: "sales2@lycafoods.com",
  },
  {
    country: "Egypt",
    flagCode: "eg",
    city: "Cairo, Egypt",
    email: "ruaa.k@lycafoods.com",
  },
  {
    country: "Tanzania",
    flagCode: "tz",
    city: "Dar es Salaam, Tanzania",
    email: "marcelina.m@lycafoods.com",
  },
  {
    country: "Sri Lanka",
    flagCode: "lk",
    city: "Nittambuwa, Sri Lanka",
    email: "mano.p@lycafoods.com",
  },
]
