import { shortMantra, ring } from './shared.js';

export default shortMantra({
  id: 'vajravidarana',
  name: 'Vajravidarana',
  tibetanName: 'རྡོ་རྗེ་རྣམ་པར་འཇོམས་པ།',
  subtitle: 'Vajravidarana mantra around HUNG',
  palette: 'darkGreen',
  seats: { lotus: true, moon: true, sun: false },
  seed: { text: 'ཧཱུྃ', phonetics: 'hung', opacity: 0.95, blur: 0.16 },
  rings: [ring({
    text: 'ན་མཤྕཎྜ་བཛྲ་ཀྲོ་དྷཱ་ཡ། ཧུ་ལུ་ཧུ་ལུ། ཏིཥྛ་ཏིཥྛ། བྷནྡྷ་བྷནྡྷ། ཧ་ན་ཧ་ན། ཨ་མྲྀ་ཏེ་ཧཱུྃ་ཕཊ།',
    phonetics: [
      'na', 'mash tsenda', 'benza', 'kro', 'dha', 'ya',
      'hu', 'lu', 'hu', 'lu', 'tishtha', 'tishtha', 'bhendha', 'bhendha',
      'ha', 'na', 'ha', 'na', 'a', 'mri', 'té', 'hung', 'pé',
    ],
    fill: 0.7,
    blur: 0.16,
    opacity: { min: 0.42, max: 0.96, exp: 1.5, tilt: true },
  })],
  motion: { period: 12 },
  view: { angle: 32 },
});
