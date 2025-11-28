// app/data/items.ts

export type Item = {
  id: string;
  title: string;
  description: string;
  category: "Food" | "Clothes" | "Electronics" | "Other";
  location: string;
  imageUrl: string;
  condition: "New" | "Good" | "Used";
  postedBy: string;
  postedAt: string;
};

export const items: Item[] = [
  {
    id: "1",
    title: "Kids Winter Jacket (Size 8)",
    description:
      "Gently used jacket, still warm and clean. My kid outgrew it. Free for pickup.",
    category: "Clothes",
    location: "Leander, TX",
    imageUrl:
      "https://images.pexels.com/photos/3758856/pexels-photo-3758856.jpeg?auto=compress&cs=tinysrgb&w=600",
    condition: "Good",
    postedBy: "Asha",
    postedAt: "10 min ago",
  },
{
  id: "2",
  title: "Step Ladder for Home",
  description:
    "Sturdy step ladder used for indoor home projects. Still in good condition, just upgraded to a taller one.",
  category: "Other",
  location: "Austin, TX",
  imageUrl:
    "https://www.pexels.com/photo/empty-corridor-with-ladder-and-lamps-on-ceiling-4947007/",
  condition: "Good",
  postedBy: "Carlos",
  postedAt: "1 hour ago",
},
  {
    id: "3",
    title: "Home-cooked Veg Meals (Today Only)",
    description:
      "Extra portions from today’s lunch. Veg only, no eggs. Bring your own containers.",
    category: "Food",
    location: "Cedar Park, TX",
    imageUrl:
      "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600",
    condition: "New",
    postedBy: "Meera",
    postedAt: "Just now",
  },
  {
    id: "4",
    title: "Assorted Story Books for Kids",
    description:
      "Bundle of 10–12 story books. English, good condition. Free for anyone who wants to encourage reading.",
    category: "Other",
    location: "Round Rock, TX",
    imageUrl:
      "https://images.pexels.com/photos/46274/pexels-photo-46274.jpeg?auto=compress&cs=tinysrgb&w=600",
    condition: "Good",
    postedBy: "Sam",
    postedAt: "Yesterday",
  },
];
