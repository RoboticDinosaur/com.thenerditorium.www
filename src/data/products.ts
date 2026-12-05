import type { ImageMetadata } from 'astro';
import mug from '../assets/mug.webp';
import keyring from '../assets/keyring.webp';
import beanie from '../assets/beanie.webp';
import hoodie from '../assets/hoodie.webp';

interface Product {
  slug: string;
  name: string;
  category: 'Desk' | 'Accessories' | 'Clothing';
  description: string;
  image: ImageMetadata;
  alt: string;
}

export const products = [
  {
    slug: 'mug',
    name: 'The Nerditorium Mug',
    category: 'Desk',
    description: 'A mug concept for the first brew of a long session, with a stripe borrowed from the Nerditorium palette.',
    image: mug,
    alt: 'Concept image of a cream mug with four muted stripes',
  },
  {
    slug: 'keyring',
    name: 'The Computer Keyring',
    category: 'Accessories',
    description: 'A pocket-sized nod to the desktop computers that made a generation curious.',
    image: keyring,
    alt: 'Concept image of a computer-shaped keyring with a metal ring',
  },
  {
    slug: 'beanie',
    name: 'The Nerditorium Beanie',
    category: 'Clothing',
    description: 'A knitted beanie concept with a muted colour and a small patch.',
    image: beanie,
    alt: 'Concept image of a dark green knitted beanie with a small patch',
  },
  {
    slug: 'hoodie',
    name: 'The Nerditorium Hoodie',
    category: 'Clothing',
    description: 'A charcoal hoodie concept with a small four-colour accent inspired by vintage hardware.',
    image: hoodie,
    alt: 'Concept image of a folded charcoal hoodie with a small striped accent',
  },
] satisfies Product[];

export const productPath = (slug: string) => `/shop/${slug}/`;
