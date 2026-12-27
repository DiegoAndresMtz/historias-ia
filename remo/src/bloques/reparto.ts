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
// «Mi papá cree que todavía tiene poderes»
const CIV = (o: Partial<LookB>): LookB => ({piel: '#e9b48f', pelo: '#3a2418', peinado: 'lado', iris: '#4a3222', ropa: 'civil', c1: '#5f8f8a', c2: '#f2ead8', c3: '#f2ead8', pant: '#3a4a66', zap: '#2a2a33', nombre: 'x', ...o});
export const HEROE: Record<string, LookB> = {
  papa: {piel: '#dfa27c', pelo: '#3b2a22', pelo2: '#a9a6a2', peinado: 'lado', bigote: '#4a362c', iris: '#5a3d24', ropa: 'heroe', c1: '#1f6f72', c2: '#154f58', c3: '#f6b83a', pant: '#1f6f72', zap: '#f6b83a', capa: ['#e9783a', '#f6b83a'], guante: '#f6b83a', nombre: 'FARO', cejas: 1.35, esc: 1.13, brazo: 1.16, barba: .35},
  leo: {piel: '#e3a983', pelo: '#2f211c', peinado: 'revuelto', iris: '#6a4526', ropa: 'hoodie', c1: '#7a3f63', c2: '#efe6dc', c3: '#efe6dc', pant: '#3a4a66', zap: '#efe6dc', nombre: 'LEO', audif: '#2a2f3c', esc: .94, brazo: 1.05, pecas: true},
  leoN: {piel: '#e8b28d', pelo: '#2f211c', peinado: 'revuelto', iris: '#6a4526', ropa: 'pijama', c1: '#6fa3d0', c2: '#eef4fa', c3: '#eef4fa', pant: '#6fa3d0', zap: '#eef4fa', nombre: 'NIÑO', esc: .64, cabeza: 1.22, pecas: true},
  apa: {piel: '#d9b7a6', pelo: '#d9dbe6', peinado: 'asim', iris: '#8f7bd8', ropa: 'villana', c1: '#2a2338', c2: '#5a3f86', c3: '#8f7bd8', pant: '#1c1826', zap: '#15121c', guante: '#1c1826', nombre: 'APAGÓN', pest: true, labios: '#5a2a4a', sombra: '#4a3566', quemadura: true, cejas: .9, esc: 1.05, brazo: 1.12},
  nina: {piel: '#c98a63', pelo: '#33201a', peinado: 'coletas', iris: '#4a2f1e', ropa: 'vestido', c1: '#e2554a', c2: '#fff1dc', c3: '#fff1dc', pant: '#fff1dc', zap: '#3a2a2a', nombre: 'SOL', pest: true, esc: .66, cabeza: 1.2},
  g1: CIV({piel: '#8a5638', pelo: '#1c1512', peinado: 'rizos', c1: '#e0a02c', pest: true, nombre: 'g1'}), g2: CIV({piel: '#f1c7a8', peinado: 'calvo', pelo: '#c9c6c2', bigote: '#c9c6c2', lentes: true, c1: '#7f93b8', nombre: 'gg2'}), g3: CIV({pelo: '#c8452c', peinado: 'largo', c1: '#5f9a6a', pest: true, labios: '#c25a62', nombre: 'ggg3'}),
  g4: CIV({piel: '#c98a5e', pelo: '#221a18', c1: '#c9483a', nombre: 'gggg4'}), g5: CIV({pelo: '#e4e0da', peinado: 'mono', c1: '#b7a2c4', pest: true, nombre: 'ggggg5'}), g6: CIV({piel: '#a86f4c', pelo: '#e8b53a', peinado: 'revuelto', c1: '#2f6fae', nombre: 'gggggg6'}),
};
// «Nunca me des la mano» — cara sencilla, manos de bloque con pulgar, tela con pliegues
export const MANO: Record<string, LookB> = {
  gael: {simple: true, piel: '#efc6a4', pelo: '#33211f', peinado: 'grena', iris: '#111111', ropa: 'saco', c1: '#d8d3c8', c2: '#17181d', c3: '#c9a45a', pant: '#23252c', zap: '#15161b', guante: '#14151a', desnuda: 1, ojera: '#7a5a78', nombre: 'GAEL', esc: 1.0},
  nico: {simple: true, piel: '#efc6a4', pelo: '#4a2c24', peinado: 'revuelto', iris: '#111111', ropa: 'hoodie', c1: '#b9772f', c2: '#efe4d2', c3: '#efe4d2', pant: '#3f4c5e', zap: '#efe4d2', nombre: 'NICO', esc: .95},
  vera: {simple: true, piel: '#a86f4c', pelo: '#201a1c', peinado: 'mono', iris: '#111111', ropa: 'traje', c1: '#4a3b34', c2: '#d9cfc0', c3: '#7a2f34', pant: '#2c2a30', zap: '#17161a', guante: '#5c1f27', nombre: 'VERA', pest: true, cejas: 1.1, esc: 1.03, labios: '#8a3f3f'},
};
