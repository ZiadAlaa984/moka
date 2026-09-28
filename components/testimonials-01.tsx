import type { TestimonialType } from "@/components/testimonial-list"
import { TestimonialList } from "@/components/testimonial-list"

export default function Testimonials01() {
  return (
    <div className="flex flex-col gap-2 [&_.rfm-initial-child-container]:items-stretch! [&_.rfm-marquee]:items-stretch!">
      <TestimonialList data={TESTIMONIALS_1} />
      <TestimonialList data={TESTIMONIALS_2} direction="right" />
    </div>
  )
}

// Demo data only. Replace names, avatars and links with real reviews when you have them.
const TESTIMONIALS_1: TestimonialType[] = [
  {
    authorAvatar: "https://i.pravatar.cc/128?img=47",
    authorName: "Emma Collins",
    authorTagline: "Regular since 2023",
    url: "#",
    quote:
      "Honestly the best flat white in town. Warm, cozy, and the staff remember my order.",
  },
  {
    authorAvatar: "https://i.pravatar.cc/128?img=12",
    authorName: "Daniel Reyes",
    authorTagline: "Remote worker",
    url: "#",
    quote:
      "Great wifi, plenty of outlets and never too loud. I basically work from here twice a week.",
  },
  {
    authorAvatar: "https://i.pravatar.cc/128?img=32",
    authorName: "Sofia Marchetti",
    authorTagline: "Local Guide",
    url: "#",
    quote: "Such a nice place! The croissants are flaky, buttery and still warm.",
  },
  {
    authorAvatar: "https://i.pravatar.cc/128?img=15",
    authorName: "Tom Hughes",
    authorTagline: "Weekend brunch fan",
    url: "#",
    quote:
      "Had a really good time here with friends. Lovely food, relaxed vibe, we stayed for hours.",
  },
  {
    authorAvatar: "https://i.pravatar.cc/128?img=44",
    authorName: "Priya Nair",
    authorTagline: "Vegan foodie",
    url: "#",
    quote:
      "Finally a cafe with proper vegan options that actually taste amazing. The oat latte is perfect.",
  },
  {
    authorAvatar: "https://i.pravatar.cc/128?img=5",
    authorName: "Lucas Bennett",
    authorTagline: "Coffee nerd",
    url: "#",
    quote: "You can tell they care about the beans. Smooth, balanced, no bitterness.",
  },
  {
    authorAvatar: "https://i.pravatar.cc/128?img=26",
    authorName: "Hannah Weber",
    authorTagline: "Visited with family",
    url: "#",
    quote:
      "Kid-friendly without being chaotic. The staff were so kind and the desserts were a hit.",
  },
  {
    authorAvatar: "https://i.pravatar.cc/128?img=68",
    authorName: "Marcus Lee",
    authorTagline: "First-time visitor",
    url: "#",
    quote: "Walked in by chance, now it's my go-to spot. Beautiful interior too.",
  },
]

const TESTIMONIALS_2: TestimonialType[] = [
  {
    authorAvatar: "https://i.pravatar.cc/128?img=49",
    authorName: "Chloe Martin",
    authorTagline: "Dessert lover",
    url: "#",
    quote: "The cheesecake is unreal. Come hungry!",
  },
  {
    authorAvatar: "https://i.pravatar.cc/128?img=33",
    authorName: "Omar Haddad",
    authorTagline: "Morning regular",
    url: "#",
    quote:
      "Quick service even at rush hour, and the coffee is always consistent. Love this place.",
  },
  {
    authorAvatar: "https://i.pravatar.cc/128?img=23",
    authorName: "Isabella Rossi",
    authorTagline: "Date night, twice",
    url: "#",
    quote:
      "Cozy lighting, good music and great cocktails. Perfect for a relaxed evening.",
  },
  {
    authorAvatar: "https://i.pravatar.cc/128?img=59",
    authorName: "Jack Sullivan",
    authorTagline: "Freelance designer",
    url: "#",
    quote: "Such a nice atmosphere. Good for focus, good for catching up. 10/10.",
  },
  {
    authorAvatar: "https://i.pravatar.cc/128?img=9",
    authorName: "Aiko Tanaka",
    authorTagline: "Traveler",
    url: "#",
    quote:
      "Found this on my trip and I'm so glad I did. Friendly team and delicious food.",
  },
  {
    authorAvatar: "https://i.pravatar.cc/128?img=60",
    authorName: "Ben Carter",
    authorTagline: "Lunch crowd",
    url: "#",
    quote: "The sandwiches are huge and fresh. Great value too.",
  },
  {
    authorAvatar: "https://i.pravatar.cc/128?img=38",
    authorName: "Grace O'Neill",
    authorTagline: "Book club host",
    url: "#",
    quote:
      "We hold our monthly book club here. They always save us the big table and never rush us.",
  },
  {
    authorAvatar: "https://i.pravatar.cc/128?img=53",
    authorName: "Nate Williams",
    authorTagline: "Gluten-free guest",
    url: "#",
    quote: "Clear labelling and lots of gluten-free choices. Felt really looked after!",
  },
]