/** Each world fills up with words he can tap and hear; a new friend moves in for every three stars. */
export const PLACES: { pic: string; title: string; bg: string; ids: string[] }[] = [
  { pic: '🌷', title: "Bog'", bg: '#bae6fd,#bbf7d0', ids: 'flower butterfly tree bee snail bird strawberry frog ladybird carrot hedgehog ant cat sun rabbit'.split(' ') },
  { pic: '🌲', title: "O'rmon", bg: '#d9f99d,#4d7c0f', ids: 'tree mushroom fox owl bear leaf wolf spider tent mouse fire mountain hedgehog moon bird'.split(' ') },
  { pic: '🐳', title: 'Dengiz', bg: '#a5f3fc,#0369a1', ids: 'sea fish shell crab dolphin ship turtle octopus whale penguin shark duck rainbow boots ball'.split(' ') },
  { pic: '🚀', title: 'Osmon', bg: '#1e3a8a,#7dd3fc', ids: 'cloud star moon balloon plane kite sun bird rocket parrot rainbow helicopter lightning astronaut snow'.split(' ') },
  { pic: '🚜', title: 'Ferma', bg: '#bae6fd,#fde68a', ids: 'house cow hen tractor sheep chick horse corn dog duck farmer milk egg cat apple'.split(' ') },
  { pic: '🦁', title: 'Savanna', bg: '#fed7aa,#f59e0b', ids: 'sun lion zebra elephant tree giraffe monkey tiger camel crocodile turtle bird car mountain water'.split(' ') },
  { pic: '🏙️', title: 'Shahar', bg: '#e0e7ff,#a8a29e', ids: 'house school bus shop mosque taxi bridge light hospital castle car police train ambulance boy'.split(' ') },
  { pic: '🎁', title: 'Bayram', bg: '#fbcfe8,#c4b5fd', ids: 'mosque lantern moon cake gift grandmother balloon sweets kaaba beads tea star juice grandfather baby'.split(' ') },
];
export const STARS_PER = 3, SIZE = 15;
