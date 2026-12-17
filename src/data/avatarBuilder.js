export const avatarFeatures = [
  { key: 'skin', label: 'Skin tone', options: [
    ['#F9DEC5', 'Light'], ['#EBC09C', 'Peach'], ['#CF9569', 'Golden'], ['#AD714D', 'Tan'], ['#805039', 'Brown'], ['#513326', 'Deep']
  ] },
  { key: 'hairStyle', label: 'Hairstyle', options: [
    ['short', 'Short'], ['long', 'Long'], ['curly', 'Curly'], ['bald', 'No hair']
  ] },
  { key: 'hair', label: 'Hair color', options: [
    ['#292322', 'Black'], ['#684332', 'Chestnut'], ['#B47740', 'Light brown'], ['#E9C36A', 'Blond'], ['#B95132', 'Red hair'], ['#8B69B5', 'Purple']
  ] },
  { key: 'eyes', label: 'Eye color', options: [
    ['#67432D', 'Brown'], ['#293039', 'Black'], ['#4D8DB4', 'Blue'], ['#648657', 'Green'], ['#A47D39', 'Hazel']
  ] }
];

export const defaultCustomAvatar = { type: 'custom', skin: '#EBC09C', hairStyle: 'short', hair: '#684332', eyes: '#67432D' };

export function normalizeCustomAvatar(value) {
  return Object.fromEntries([
    ['type', 'custom'],
    ...avatarFeatures.map(({ key, options }) => [key, options.some(([id]) => id === value?.[key]) ? value[key] : defaultCustomAvatar[key]])
  ]);
}
