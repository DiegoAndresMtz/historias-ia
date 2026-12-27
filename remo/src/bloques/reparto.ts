import {LookB} from './muneco';
const M = {piel: '#e9b48f', pelo: '#4a2c1c', peinado: 'lado', iris: '#5a3a22', nombre: 'MARCOS', barba: .8, cicatriz: true, cejas: 1.15} as const;
export const REPARTO: Record<string, LookB> = {
  yo: {...M, ropa: 'guardia', c1: '#3d6096', c2: '#1f2a40', c3: '#f08a2c', pant: '#26324d', zap: '#1a1f2b'},
  marcos: {...M, ropa: 'preso', c1: '#e9ecef', c2: '#c9ced6', c3: '#f08a2c', pant: '#e9ecef', zap: '#c9ced6'},
  c1: {piel: '#8a5638', pelo: '#1c1512', peinado: 'rizos', iris: '#3a2416', ropa: 'preso', c1: '#e9ecef', c2: '#c9ced6', c3: '#f08a2c', pant: '#e9ecef', zap: '#c9ced6', pest: true, labios: '#a8434a', nombre: 'a'},
  c2: {piel: '#f1c7a8', pelo: '#c9c6c2', peinado: 'calvo', bigote: '#c9c6c2', iris: '#4f7fa8', ropa: 'preso', c1: '#e9ecef', c2: '#c9ced6', c3: '#f08a2c', pant: '#e9ecef', zap: '#c9ced6', lentes: true, nombre: 'bb', cejas: 1.3},
  c3: {piel: '#f6cfb4', pelo: '#c8452c', peinado: 'largo', iris: '#3f8f5a', ropa: 'preso', c1: '#e9ecef', c2: '#c9ced6', c3: '#f08a2c', pant: '#e9ecef', zap: '#c9ced6', pest: true, labios: '#d1545a', pecas: true, nombre: 'ccc'},
  c4: {piel: '#c98a5e', pelo: '#e8b53a', peinado: 'cresta', iris: '#2a6fb0', ropa: 'preso', c1: '#e9ecef', c2: '#c9ced6', c3: '#f08a2c', pant: '#e9ecef', zap: '#c9ced6', nombre: 'dddd'},
  c5: {piel: '#eec3a2', pelo: '#e4e0da', peinado: 'mono', iris: '#6a5a8f', ropa: 'preso', c1: '#e9ecef', c2: '#c9ced6', c3: '#f08a2c', pant: '#e9ecef', zap: '#c9ced6', pest: true, labios: '#c25a62', nombre: 'eeeee'},
  arc: {piel: '#a9adb3', pelo: '#a9adb3', peinado: 'calvo', iris: '#ffb01f', ropa: 'preso', c1: '#e9ecef', c2: '#c9ced6', c3: '#f08a2c', pant: '#e9ecef', zap: '#c9ced6', nombre: 'ffffff'},
};
