export interface OnboardingSlide {
  id: string;
  eyebrow?: string;
  title: string;
  description: string;
  image: string;
  showCardOverlay?: boolean;
}

export const onboardingSlides: OnboardingSlide[] = [
  {
    id: 'access',
    eyebrow: 'WELCOME',
    title: 'YOUR ACCESS TO PARK',
    description: 'RSVP to exclusive events and get in faster with digital tickets.',
    image: 'https://blackrestaurantweeks.com/wp-content/uploads/2022/07/A7I07584.jpg',
  },
  {
    id: 'members',
    eyebrow: 'MEMBERSHIP',
    title: 'MEMBERS GET MORE',
    description: 'Book tables, invite guests, and unlock premium perks — all in one place.',
    image: 'https://park14.com/wp-content/uploads/2023/02/Blocks_2-1024x1024.jpg',
  },
  {
    id: 'pocket',
    eyebrow: 'ALL-IN-ONE',
    title: 'EVERYTHING IN YOUR POCKET',
    description: 'Your membership, tickets, and perks — ready whenever you are.',
    image:
      'https://images.pexels.com/photos/278430/pexels-photo-278430.jpeg?auto=compress&cs=tinysrgb&w=1400&h=2800&dpr=1',
    showCardOverlay: true,
  },
  {
    id: 'tonight',
    eyebrow: 'TONIGHT',
    title: 'TONIGHT STARTS HERE',
    description: 'See what’s happening now and be ready in seconds.',
    image:
      'https://s3.amazonaws.com/cuag/gallery_resources/000/001/509/original-be0c13174c8d22cbf0ef5a2c05f6f668.jpg',
  },
];
