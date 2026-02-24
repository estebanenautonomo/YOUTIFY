import type { GoogleAccount, YouTubeVideo } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const mockPrimaryAccount: GoogleAccount = {
  name: 'Primary Account',
  email: 'primary.user@gmail.com',
  avatarUrl: 'https://picsum.photos/seed/primary/40/40',
};

export const mockSecondaryAccount: GoogleAccount = {
  name: 'Secondary Account',
  email: 'secondary.user@gmail.com',
  avatarUrl: 'https://picsum.photos/seed/secondary/40/40',
};

const getVideoThumbnail = (id: string): string => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  return image ? image.imageUrl : 'https://placehold.co/480x270/235DDB/FFFFFF/png?text=Video';
};

export const mockLikedVideos: YouTubeVideo[] = [
  {
    id: 'video1',
    title: 'Getting Started with Next.js 14',
    description: 'A comprehensive tutorial on setting up a new Next.js 14 project, covering routing, data fetching, and deployment.',
    thumbnailUrl: getVideoThumbnail('video1'),
    channelTitle: 'DevExplained',
    publishedAt: '2023-10-26T10:00:00Z',
  },
  {
    id: 'video2',
    title: 'The Ultimate Guide to Tailwind CSS',
    description: 'Master Tailwind CSS from scratch. Learn about utility-first concepts, responsive design, and customizing your theme.',
    thumbnailUrl: getVideoThumbnail('video2'),
    channelTitle: 'CSS Masters',
    publishedAt: '2023-09-15T14:30:00Z',
  },
  {
    id: 'video3',
    title: 'AI in 2024: The Future is Now',
    description: 'A deep dive into the latest advancements in Artificial Intelligence, from large language models to generative art.',
    thumbnailUrl: getVideoThumbnail('video3'),
    channelTitle: 'FutureTech',
    publishedAt: '2024-01-20T18:00:00Z',
  },
  {
    id: 'video4',
    title: 'How to Cook the Perfect Steak',
    description: 'Gordon Ramsay teaches you his method for cooking a flawless medium-rare steak every single time.',
    thumbnailUrl: getVideoThumbnail('video4'),
    channelTitle: 'Kitchen Nightmares',
    publishedAt: '2022-11-05T12:00:00Z',
  },
  {
    id: 'video5',
    title: 'Building a Mechanical Keyboard',
    description: 'A step-by-step guide to choosing parts, soldering, and programming your own custom mechanical keyboard.',
    thumbnailUrl: getVideoThumbnail('video5'),
    channelTitle: 'ClickyKeys',
    publishedAt: '2023-05-30T16:45:00Z',
  },
  {
    id: 'video6',
    title: 'Beginner\'s Guide to 3D Printing',
    description: 'Everything you need to know to start your journey in 3D printing. We cover printers, materials, and slicing software.',
    thumbnailUrl: getVideoThumbnail('video6'),
    channelTitle: 'MakerSpace',
    publishedAt: '2023-08-11T09:20:00Z',
  },
  {
    id: 'video7',
    title: 'React vs. Vue vs. Svelte',
    description: 'An in-depth comparison of the top 3 JavaScript frameworks. We look at performance, ecosystem, and developer experience.',
    thumbnailUrl: getVideoThumbnail('video7'),
    channelTitle: 'JS-Junction',
    publishedAt: '2023-11-01T11:00:00Z',
  },
  {
    id: 'video8',
    title: 'The Physics of Black Holes',
    description: 'Dr. Brian Cox explains the mind-bending physics behind black holes, event horizons, and spacetime.',
    thumbnailUrl: getVideoThumbnail('video8'),
    channelTitle: 'Cosmos',
    publishedAt: '2021-07-19T20:00:00Z',
  },
  {
    id: 'video9',
    title: 'Home Roasting Coffee Beans 101',
    description: 'Learn how to roast your own coffee beans at home for the freshest cup you\'ve ever had.',
    thumbnailUrl: getVideoThumbnail('video9'),
    channelTitle: 'The Coffee Guy',
    publishedAt: '2023-03-22T13:15:00Z',
  },
  {
    id: 'video10',
    title: 'How SpaceX Starship Works',
    description: 'An animated explanation of SpaceX\'s massive new rocket, the Starship, and its mission to colonize Mars.',
    thumbnailUrl: getVideoThumbnail('video10'),
    channelTitle: 'Everyday Astronaut',
    publishedAt: '2023-04-10T21:00:00Z',
  },
  {
    id: 'video11',
    title: 'The Art of Cinematography with Roger Deakins',
    description: 'Legendary cinematographer Roger Deakins breaks down his approach to lighting, composition, and visual storytelling.',
    thumbnailUrl: getVideoThumbnail('video11'),
    channelTitle: 'StudioBinder',
    publishedAt: '2022-06-18T17:00:00Z',
  },
  {
    id: 'video12',
    title: 'Unreal Engine 5 for Beginners',
    description: 'Create your first game in Unreal Engine 5. This tutorial covers the basics of the editor, blueprints, and creating a simple level.',
    thumbnailUrl: getVideoThumbnail('video12'),
    channelTitle: 'GameDev Academy',
    publishedAt: '2024-02-01T15:00:00Z',
  },
];
