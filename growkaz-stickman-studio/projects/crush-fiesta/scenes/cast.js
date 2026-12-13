export const HERO = { top: 'hoodie', color: '#d64a33', head: 'curly' };
export const GIRL = { top: 'dress', color: '#b07ad8', head: 'ponytail' };
export const TONO = { top: 'jersey', color: '#2f9ad0', head: 'cap', legs: '#2a3050' };
export const DJ = { top: 'tshirt', color: '#20202a', head: 'beanie', headColor: '#ff4d8d', face: 'sunglasses' };
export const KID = (i) => ({ top: ['tshirt', 'hoodie', 'jersey', 'dress', 'tracksuit', 'dress'][i % 6], color: ['#5aa8e0', '#f0b040', '#40b890', '#e05a8a', '#8a5ad8', '#ff9a7a', '#c8a0f0'][(i * 3) % 7], head: ['spiky', 'ponytail', 'cap', 'bun', 'curly', 'headband', 'beanie'][(i * 5) % 7], headColor: ['#ffd040', '#4ad0ff', '#ff4d8d'][i % 3] });
export const HEART = '#ff4d6d', BLUSH = '#ff7aa8';
export const CAST = [HERO, GIRL, TONO, DJ];
