export const HERO = { top: 'hoodie', color: '#d64a33', head: 'curly' };
export const GIRL = { top: 'tshirt', color: '#b07ad8', head: 'ponytail', legs: '#e8a0c8' };
export const DAD = { top: 'trench', color: '#6a7ab0', head: 'none', face: 'glasses' };
export const KID = (i) => ({ top: ['tshirt', 'hoodie', 'jersey', 'dress'][i % 4], color: ['#5aa8e0', '#f0b040', '#40b890', '#e05a8a', '#8a5ad8'][i % 5], head: ['spiky', 'ponytail', 'cap', 'bun', 'curly'][i % 5] });
export const HEART = '#ff4d6d', BLUSH = '#ff7aa8';
export const CAST = [HERO, GIRL, DAD];
