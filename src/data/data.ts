import { AnimationObject } from 'lottie-react-native';

export interface OnboardingData {
  id: number;
  animation: AnimationObject;
  text: string;
  textColor: string;
  backgroundColor: string;
}

const data: OnboardingData[] = [
  {
    id: 1,
    // Ajuste o caminho se necessário; os arquivos devem existir em assets/animations
    animation: require('../../assets/animations/lottieonboarding1.json'),
    text: 'Pequenas ações, \ngrandes resultados.',
    textColor: '#005b4f',
    backgroundColor: '#53ba83',
  },
  {
    id: 2,
    animation: require('../../assets/animations/lottieonboarding2.json'),
    text: 'Metas claras, \nhábitos consistentes.',
    textColor: '#1e2169',
    backgroundColor: '#9fd86b',
  },
  {
    id: 3,
    animation: require('../../assets/animations/lottieonboarding3.json'),
    text: 'Foque no essencial, \nevolua sempre.',
    textColor: '#ffffff',
    backgroundColor: '#0c0636',
  },
];

export default data;


