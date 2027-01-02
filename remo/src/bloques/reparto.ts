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
const SIM = (o: Partial<LookB>): LookB => ({simple: true, piel: '#e9b48f', pelo: '#3a2418', peinado: 'lado', iris: '#111111', ropa: 'civil', c1: '#5f8f8a', c2: '#f2ead8', c3: '#f2ead8', pant: '#3a4a66', zap: '#22232b', nombre: 'x', ...o});
export const MANO: Record<string, LookB> = {
  gael: SIM({piel: '#efc6a4', pelo: '#33211f', peinado: 'grena', ropa: 'saco', c1: '#d8d3c8', c2: '#17181d', c3: '#c9a45a', pant: '#23252c', zap: '#15161b', guante: '#14151a', desnuda: 1, ojera: '#7a5a78', nombre: 'GAEL'}),
  gaelG: SIM({piel: '#efc6a4', pelo: '#33211f', peinado: 'grena', ropa: 'saco', c1: '#d8d3c8', c2: '#17181d', c3: '#c9a45a', pant: '#23252c', zap: '#15161b', guante: '#14151a', ojera: '#7a5a78', nombre: 'GAEL'}),
  gaelN: SIM({piel: '#efc6a4', pelo: '#33211f', peinado: 'grena', ropa: 'hoodie', c1: '#4f6f9a', c2: '#e9e2d0', c3: '#e9e2d0', pant: '#3a3f4e', zap: '#e9e2d0', nombre: 'GAE', esc: .70, cabeza: 1.20}),
  nico: SIM({piel: '#efc6a4', pelo: '#4a2c24', peinado: 'revuelto', ropa: 'hoodie', c1: '#b9772f', c2: '#efe4d2', c3: '#efe4d2', pant: '#3f4c5e', zap: '#efe4d2', nombre: 'NICO', esc: .95}),
  nicoN: SIM({piel: '#efc6a4', pelo: '#4a2c24', peinado: 'revuelto', ropa: 'pijama', c1: '#c98a3a', c2: '#f2e6cf', c3: '#f2e6cf', pant: '#c98a3a', zap: '#f2e6cf', nombre: 'NIC', esc: .58, cabeza: 1.24}),
  vera: SIM({piel: '#a86f4c', pelo: '#201a1c', peinado: 'mono', ropa: 'traje', c1: '#4a3b34', c2: '#d9cfc0', c3: '#7a2f34', pant: '#2c2a30', zap: '#17161a', guante: '#5c1f27', nombre: 'VERA', pest: true, cejas: 1.1, esc: 1.03}),
  veraD: SIM({piel: '#a86f4c', pelo: '#201a1c', peinado: 'mono', ropa: 'traje', c1: '#4a3b34', c2: '#d9cfc0', c3: '#7a2f34', pant: '#2c2a30', zap: '#17161a', nombre: 'VERA', pest: true, cejas: 1.1, esc: 1.03}),
  mama: SIM({piel: '#efc6a4', pelo: '#4a2c24', peinado: 'largo', ropa: 'civil', c1: '#8f4a5e', c2: '#f0dccb', c3: '#f0dccb', pant: '#3a3244', zap: '#2a2230', nombre: 'MAMA', pest: true}),
  viuda: SIM({piel: '#f0cdb2', pelo: '#b9b2ac', peinado: 'mono', ropa: 'vestido', c1: '#1b1b22', c2: '#3a3a46', c3: '#3a3a46', pant: '#1b1b22', zap: '#121217', nombre: 'VIUD', pest: true, esc: .96}),
  vecina: SIM({piel: '#f0cdb2', pelo: '#b9b2ac', peinado: 'mono', ropa: 'vestido', c1: '#4f8f8a', c2: '#f2e6cf', c3: '#f2e6cf', pant: '#e9d9c4', zap: '#4f8f8a', nombre: 'VIUD', pest: true, esc: .96}),
  vecino: SIM({piel: '#d99a72', pelo: '#8f8a86', peinado: 'calvo', bigote: '#8f8a86', ropa: 'civil', c1: '#d9643a', c2: '#ffe08a', c3: '#ffe08a', pant: '#4a7a6a', zap: '#7a4a2f', nombre: 'VECIN', esc: .98}),
  asesino: SIM({piel: '#d8a888', pelo: '#1c1a20', peinado: 'cresta', barba: 1, tajo: true, ropa: 'civil', c1: '#26262e', c2: '#5a1f24', c3: '#1b1b22', pant: '#1e1f27', zap: '#101116', nombre: 'ASES', cejas: 1.5, esc: 1.17}),
  ladron: SIM({piel: '#c98a5e', pelo: '#1b1c22', peinado: 'gorro', antifaz: true, ropa: 'preso', c1: '#e8e4da', c2: '#23242c', c3: '#23242c', pant: '#23242c', zap: '#15161b', nombre: 'LADR'}),
  tipo: SIM({piel: '#e9b48f', pelo: '#7a4a2a', peinado: 'lado', ropa: 'traje', c1: '#5a6f9a', c2: '#f4f0e6', c3: '#d9a23a', pant: '#3f4d6e', zap: '#2a2018', nombre: 'TIP', cejas: 1.2}),
  senor: SIM({piel: '#b87a54', pelo: '#2a2020', peinado: 'rizos', ropa: 'civil', c1: '#c98a3a', c2: '#f4ead8', c3: '#f4ead8', nombre: 'SEN'}),
  enfermo: SIM({piel: '#e6c3ac', pelo: '#8a6a4a', peinado: 'lado', ropa: 'pijama', c1: '#a9cdd6', c2: '#eef6f8', c3: '#eef6f8', pant: '#a9cdd6', zap: '#a9cdd6', nombre: 'ENF'}),
  nina: SIM({piel: '#c98a63', pelo: '#33201a', peinado: 'coletas', ropa: 'pijama', c1: '#e8a0b0', c2: '#fff1f2', c3: '#fff1f2', pant: '#e8a0b0', zap: '#fff1f2', nombre: 'SOL', pest: true, esc: .64, cabeza: 1.22}),
  doc1: SIM({piel: '#e9b48f', pelo: '#c9c6c2', peinado: 'lado', ropa: 'saco', c1: '#f2f4f4', c2: '#4f9a98', c3: '#4f9a98', pant: '#4f9a98', zap: '#e8e8e8', nombre: 'DOC', esc: 1.05}), doc2: SIM({piel: '#8a5638', pelo: '#1c1512', peinado: 'mono', ropa: 'saco', c1: '#f2f4f4', c2: '#4f9a98', c3: '#4f9a98', pant: '#4f9a98', zap: '#e8e8e8', nombre: 'DOCT', pest: true}),
  g1: SIM({piel: '#8a5638', pelo: '#1c1512', peinado: 'rizos', c1: '#e0a02c', pest: true, nombre: 'g1'}), g2: SIM({piel: '#f1c7a8', peinado: 'calvo', pelo: '#c9c6c2', c1: '#7f93b8', nombre: 'gg2'}), g3: SIM({pelo: '#a8452c', peinado: 'largo', c1: '#5f9a6a', pest: true, nombre: 'ggg3'}), g4: SIM({piel: '#c98a5e', pelo: '#221a18', c1: '#c9483a', nombre: 'gggg4'}), g5: SIM({pelo: '#e4e0da', peinado: 'mono', c1: '#b7a2c4', pest: true, nombre: 'ggggg5'}), g6: SIM({piel: '#a86f4c', pelo: '#e8b53a', peinado: 'revuelto', c1: '#2f6fae', nombre: 'gggggg6'}),
};
// «Necesito que me creas»: Iván (rico, sin nada y de niño), Samuel (vivo y de vuelta), las dos mamás y la gente
const IVAN = {piel: '#f0c8a6', pelo: '#a8652e', peinado: 'atras', nombre: 'IVAN'} as const, SAMU = {pelo: '#1d191d', peinado: 'revuelto', ropa: 'hoodie', nombre: 'SAMU'} as const;
export const CREE: Record<string, LookB> = {
  ivan: SIM({...IVAN, ropa: 'saco', c1: '#8a2433', c2: '#f1e6d2', c3: '#e0a83a', pant: '#2a2230', zap: '#17131a'}),
  ivanP: SIM({...IVAN, ropa: 'hoodie', c1: '#6f7a86', c2: '#dcd8ce', c3: '#dcd8ce', pant: '#3a4252', zap: '#dcd8ce', ojera: '#7a5a78'}),
  ivanN: SIM({...IVAN, peinado: 'lado', ropa: 'hoodie', c1: '#c9483a', c2: '#f4ead8', c3: '#f4ead8', pant: '#3a4a66', zap: '#f4ead8', nombre: 'IVA', esc: .66, cabeza: 1.22}),
  samuel: SIM({...SAMU, piel: '#c98f68', c1: '#5f8a4a', c2: '#efe4d2', c3: '#efe4d2', pant: '#3f4c5e', zap: '#efe4d2'}),
  samuelM: SIM({...SAMU, piel: '#b3a7a6', c1: '#5a6a58', c2: '#c9c6c0', c3: '#c9c6c0', pant: '#363e4a', zap: '#b9b6b0', ojera: '#3f2f55'}),
  insp: SIM({piel: '#f1cdb0', pelo: '#a8402a', peinado: 'largo', ropa: 'abrigo', c1: '#c2a270', c2: '#3a4456', c3: '#3a4456', pant: '#2c3140', zap: '#1a1c24', nombre: 'INSP', pest: true, cejas: 1.1, esc: 1.02}),
  mamaI: SIM({piel: '#f0c8a6', pelo: '#b98a4e', peinado: 'mono', ropa: 'vestido', c1: '#3f8580', c2: '#f4ead8', c3: '#f4ead8', pant: '#e9d2bc', zap: '#7a4a2f', nombre: 'MAIV', pest: true}),
  mamaIv: SIM({piel: '#eec4a4', pelo: '#c9bfb2', peinado: 'mono', ropa: 'vestido', c1: '#3f8580', c2: '#f4ead8', c3: '#f4ead8', pant: '#e9d2bc', zap: '#7a4a2f', nombre: 'MAIV', pest: true, esc: .97}),
  mamaS: SIM({piel: '#c98f68', pelo: '#57504e', peinado: 'largo', ropa: 'vestido', c1: '#2a2733', c2: '#6a5f78', c3: '#6a5f78', pant: '#2a2733', zap: '#17161c', nombre: 'MASA', pest: true, esc: .97, ojera: '#6a4a5a'}),
  maestra: SIM({piel: '#8a5638', pelo: '#1f1716', peinado: 'mono', ropa: 'civil', c1: '#d99a2e', c2: '#fff1dc', c3: '#fff1dc', pant: '#4a3f5a', zap: '#2a2230', nombre: 'MAES', pest: true}),
  poli: SIM({piel: '#b87a54', pelo: '#1d1a1e', peinado: 'lado', ropa: 'guardia', c1: '#33568a', c2: '#1f2a40', c3: '#e0a83a', pant: '#26324d', zap: '#15161b', nombre: '', cejas: 1.3, esc: 1.05}),
  senor: MANO.senor, tipo: MANO.tipo, vecina: MANO.vecina, vecino: MANO.vecino, g1: MANO.g1, g2: MANO.g2, g3: MANO.g3, g4: MANO.g4, g5: MANO.g5, g6: MANO.g6,
};
// «Todos tienen mi nombre»: Tomás (adulto y de diez años), el otro Tomás (seis años), Elena, su papá, mamá, Bruno y la ciudad
const TOM = {piel: '#e6b48e', pelo: '#2e2422', peinado: 'grena', nombre: 'TOMA'} as const, ELE = {piel: '#b57a52', pelo: '#17141a', nombre: 'ELEN', pest: true} as const;
export const TOMA: Record<string, LookB> = {
  tomas: SIM({...TOM, ropa: 'saco', c1: '#5f6a42', c2: '#e6dcc6', c3: '#c9a45a', pant: '#2b2f3a', zap: '#1a1b21', ojera: '#7a5a6a'}),
  tomasR: SIM({...TOM, ropa: 'saco', c1: '#5f6a42', c2: '#e6dcc6', c3: '#c9a45a', pant: '#2b2f3a', zap: '#1a1b21', ojera: '#7a5a6a', nombre: 'TOMR'}), ninoR: SIM({piel: '#f0c39c', pelo: '#b5652e', peinado: 'rizos', ropa: 'hoodie', c1: '#3f7fb0', c2: '#fff1dc', c3: '#fff1dc', pant: '#4a4f5e', zap: '#c9483a', nombre: 'NIÑR', esc: .60, cabeza: 1.24}),
  tomasN: SIM({...TOM, ropa: 'hoodie', c1: '#5f7a42', c2: '#f0e6d0', c3: '#f0e6d0', pant: '#3a4252', zap: '#f0e6d0', nombre: 'TOM', esc: .72, cabeza: 1.20}),
  nino: SIM({piel: '#f0c39c', pelo: '#b5652e', peinado: 'rizos', ropa: 'hoodie', c1: '#3f7fb0', c2: '#fff1dc', c3: '#fff1dc', pant: '#4a4f5e', zap: '#c9483a', nombre: 'NIÑ', esc: .60, cabeza: 1.24}),
  elena: SIM({...ELE, peinado: 'largo', ropa: 'abrigo', c1: '#7a2f42', c2: '#2b2a35', c3: '#e0b04a', pant: '#262834', zap: '#17171d', esc: 1.0}),
  elenaN: SIM({...ELE, peinado: 'coletas', ropa: 'vestido', c1: '#c9485a', c2: '#fff1dc', c3: '#fff1dc', pant: '#fff1dc', zap: '#7a2f42', nombre: 'ELE', esc: .66, cabeza: 1.22}),
  victor: SIM({piel: '#a86f4a', pelo: '#2a2224', peinado: 'lado', bigote: '#2a2224', ropa: 'civil', c1: '#6f97b0', c2: '#dfe8ee', c3: '#dfe8ee', pant: '#5a4a42', zap: '#2a2220', nombre: 'VICT', esc: 1.07}),
  mama: SIM({piel: '#e9b994', pelo: '#a59a96', peinado: 'mono', ropa: 'civil', c1: '#7f6fa8', c2: '#f4e8dc', c3: '#f4e8dc', pant: '#4a4458', zap: '#3a2f44', nombre: 'MAMÁ', pest: true, esc: .97}),
  mamaJ: SIM({piel: '#e9b994', pelo: '#5a352a', peinado: 'mono', ropa: 'civil', c1: '#7f6fa8', c2: '#f4e8dc', c3: '#f4e8dc', pant: '#4a4458', zap: '#3a2f44', nombre: 'MAMÁ', pest: true}),
  bruno: SIM({piel: '#d9a078', pelo: '#1c181c', peinado: 'atras', barba: .9, ropa: 'civil', c1: '#6a2a2a', c2: '#1f1c22', c3: '#1f1c22', pant: '#2a2c36', zap: '#141318', nombre: 'BRUN', cejas: 1.5, esc: 1.16}),
  cartero: SIM({piel: '#c98f68', pelo: '#2a2020', peinado: 'calvo', bigote: '#2a2020', ropa: 'traje', c1: '#3f629a', c2: '#e9f0f6', c3: '#c9483a', pant: '#2b3f66', zap: '#1a1b21', nombre: 'CART'}),
  senora: SIM({piel: '#f1cdb0', pelo: '#e9e2da', peinado: 'mono', ropa: 'vestido', c1: '#c96a8a', c2: '#fff1dc', c3: '#fff1dc', pant: '#e9d2bc', zap: '#7a3a52', nombre: 'SEÑO', pest: true, esc: .95}),
  azafata: SIM({piel: '#eec4a4', pelo: '#c9853a', peinado: 'mono', ropa: 'traje', c1: '#2f6f7f', c2: '#f4f0e6', c3: '#e0a83a', pant: '#26455a', zap: '#1a2230', nombre: 'AZAF', pest: true}),
  irene: SIM({piel: '#c98a5e', pelo: '#2a1a16', peinado: 'rizos', ropa: 'civil', c1: '#d9853a', c2: '#fff1dc', c3: '#fff1dc', pant: '#3f5570', zap: '#2a2220', nombre: 'IREN', pest: true}),
  rufian: SIM({piel: '#d8a888', pelo: '#16151a', peinado: 'gorro', barba: .8, ropa: 'civil', c1: '#2a2a33', c2: '#141318', c3: '#141318', pant: '#1e1f27', zap: '#101116', nombre: 'RUFI', cejas: 1.4, esc: 1.10}),
  chofer: SIM({piel: '#8a5638', pelo: '#c9c6c2', peinado: 'calvo', bigote: '#c9c6c2', ropa: 'guardia', c1: '#4f7f96', c2: '#26364a', c3: '#e0b04a', pant: '#26364a', zap: '#15161b', nombre: ''}),
  maestra: CREE.maestra, poli: CREE.poli, doc: MANO.doc1, doc2: MANO.doc2, enfermera: SIM({piel: '#f0c8a6', pelo: '#8a4a2a', peinado: 'mono', ropa: 'pijama', c1: '#4f9a98', c2: '#e9f4f4', c3: '#e9f4f4', pant: '#4f9a98', zap: '#e9f4f4', nombre: 'ENFE', pest: true}),
  tipo: MANO.tipo, senor: MANO.senor, vecino: MANO.vecino, g1: MANO.g1, g2: MANO.g2, g3: MANO.g3, g4: MANO.g4, g5: MANO.g5, g6: MANO.g6, ninaC: SIM({piel: '#c98a63', pelo: '#33201a', peinado: 'coletas', ropa: 'vestido', c1: '#e0a02c', c2: '#fff1dc', c3: '#fff1dc', pant: '#fff1dc', zap: '#c9483a', nombre: 'SOL', pest: true, esc: .64, cabeza: 1.22}),
};
// «Yo lo hago volar»: Leo (adulto, muchacho y niño), Ruina, Darío (de civil, muchacho y Cometa), la niña de la torre y la estatua
const LEO_ = {piel: '#dca57e', pelo: '#4a2c20', peinado: 'rizos', nombre: 'LEO', brillo: '#35c4ff'} as const, DAR_ = {piel: '#f2cba8', pelo: '#e0a83e', peinado: 'lado', nombre: 'DARI', cejas: 1.15} as const;
const COM_: Partial<LookB> = {ropa: 'heroe', emblema: 'cometa', c1: '#e9e4d8', c2: '#2f5fd0', c3: '#ffb928', pant: '#e9e4d8', zap: '#ffb928', guante: '#2f5fd0', capa: ['#ffb928', '#ff7a2a']};
const RUI_: Partial<LookB> = {ropa: 'heroe', emblema: 'grieta', c1: '#3b3644', c2: '#25212e', c3: '#b3303a', pant: '#25212e', zap: '#17141d', guante: '#17141d', capa: ['#2c2636', '#7a2330']};
export const COME: Record<string, LookB> = {
  leo: SIM({...LEO_, ropa: 'hoodie', c1: '#2f8078', c2: '#f0e6d0', c3: '#f0e6d0', pant: '#3a4252', zap: '#f0e6d0', esc: .98}),
  leoJ: SIM({...LEO_, ropa: 'hoodie', c1: '#4f9a90', c2: '#f0e6d0', c3: '#f0e6d0', pant: '#4a5266', zap: '#c9483a', esc: .86, cabeza: 1.08}),
  leoN: SIM({...LEO_, ropa: 'pijama', c1: '#6fb0a6', c2: '#f4ead8', c3: '#f4ead8', pant: '#6fb0a6', zap: '#f4ead8', nombre: 'LE', esc: .62, cabeza: 1.24}),
  ruina: SIM({...LEO_, ...RUI_, ojera: '#7a4a5a'}), ruinaR: SIM({...LEO_, ...RUI_, ojera: '#7a4a5a'}), leoR: SIM({...LEO_, ropa: 'hoodie', c1: '#2f8078', c2: '#f0e6d0', c3: '#f0e6d0', pant: '#3a4252', zap: '#f0e6d0', esc: .98}),
  dario: SIM({...DAR_, ropa: 'saco', c1: '#f0ece0', c2: '#2f5fd0', c3: '#ffb928', pant: '#2b3a5a', zap: '#8a5a34', esc: 1.03}),
  darioJ: SIM({...DAR_, ropa: 'civil', c1: '#2f5fd0', c2: '#f4f0e6', c3: '#f4f0e6', pant: '#3a4a66', zap: '#f4f0e6', esc: .89, cabeza: 1.06}),
  cometa: SIM({...DAR_, ...COM_, esc: 1.05, brazo: 1.16}),
  estatua: SIM({...COM_, piel: '#c98f2a', pelo: '#b87a1e', peinado: 'lado', nombre: 'DARI', c1: '#d9a032', c2: '#b87f22', c3: '#e8b84a', pant: '#d9a032', zap: '#b87f22', guante: '#c98f2a', capa: ['#c98f2a', '#a8741e'], esc: 1.55, brazo: 1.16}),
  nina: SIM({piel: '#c98a63', pelo: '#241a1e', peinado: 'largo', ropa: 'vestido', c1: '#7f5fc0', c2: '#fff1dc', c3: '#fff1dc', pant: '#fff1dc', zap: '#e0a83a', nombre: 'NIÑ', pest: true, esc: .64, cabeza: 1.24, brillo: '#35c4ff'}),
  tipo: MANO.tipo, senor: MANO.senor, vecina: MANO.vecina, vecino: MANO.vecino, irene: TOMA.irene, maestra: CREE.maestra, poli: CREE.poli, g1: MANO.g1, g2: MANO.g2, g3: MANO.g3, g4: MANO.g4, g5: MANO.g5, g6: MANO.g6,
  n1: SIM({piel: '#8a5638', pelo: '#1c1512', peinado: 'mono', ropa: 'civil', c1: '#e0a02c', c2: '#fff1dc', c3: '#fff1dc', pant: '#4a4f5e', zap: '#f4ead8', nombre: 'n1', pest: true, esc: .84, cabeza: 1.08}), n2: SIM({piel: '#f0c8a6', pelo: '#a8452c', peinado: 'revuelto', ropa: 'hoodie', c1: '#7a4fa0', c2: '#f4ead8', c3: '#f4ead8', pant: '#3a4a66', zap: '#f4ead8', nombre: 'nn2', esc: .86, cabeza: 1.08}), n3: SIM({piel: '#c98a5e', pelo: '#221a18', peinado: 'largo', ropa: 'vestido', c1: '#c9485a', c2: '#fff1dc', c3: '#fff1dc', pant: '#fff1dc', zap: '#7a2f42', nombre: 'nnn3', pest: true, esc: .84, cabeza: 1.08}),
};
// «Siempre somos 413»: Mateo, Clara, su mamá, Daniel, el Contador, el alcalde y su invitado, don Anselmo, el doctor y el pueblo
const MAT = {piel: '#e6b48c', pelo: '#5e3a22', nombre: 'MATE'} as const, INV = {piel: '#cf9a74', pelo: '#8a6238', peinado: 'grena', barba: 1, nombre: 'INVI'} as const;
export const SOMO: Record<string, LookB> = {
  mateo: SIM({...MAT, peinado: 'revuelto', ropa: 'civil', c1: '#b04a36', c2: '#efe4d0', c3: '#efe4d0', pant: '#39435a', zap: '#5a3a28'}),
  mateoP: SIM({...MAT, peinado: 'revuelto', ropa: 'pijama', c1: '#b86a4a', c2: '#f0e2cc', c3: '#f0e2cc', pant: '#b86a4a', zap: '#f0e2cc'}),
  mateoR: SIM({...MAT, peinado: 'revuelto', ropa: 'civil', c1: '#b04a36', c2: '#efe4d0', c3: '#efe4d0', pant: '#39435a', zap: '#5a3a28', nombre: 'MATR'}),
  mateoN: SIM({...MAT, peinado: 'revuelto', ropa: 'pijama', c1: '#b86a4a', c2: '#f0e2cc', c3: '#f0e2cc', pant: '#b86a4a', zap: '#f0e2cc', nombre: 'MATN', esc: .72, cabeza: 1.18}),
  claraN: SIM({...MAT, peinado: 'largo', ropa: 'pijama', c1: '#d9a040', c2: '#fbf0dc', c3: '#fbf0dc', pant: '#d9a040', zap: '#fbf0dc', nombre: 'CLAN', pest: true, esc: .88, cabeza: 1.05}),
  daniel: SIM({...MAT, peinado: 'revuelto', ropa: 'pijama', c1: '#5f93b8', c2: '#f2ead8', c3: '#f2ead8', pant: '#5f93b8', zap: '#f2ead8', nombre: 'DANI', esc: .62, cabeza: 1.24}),
  clara: SIM({...MAT, peinado: 'largo', ropa: 'vestido', c1: '#d9a040', c2: '#fbf0dc', c3: '#fbf0dc', pant: '#e6b48c', zap: '#7a4a3a', nombre: 'CLAR', pest: true, esc: .98}),
  mama: SIM({piel: '#e3ae86', pelo: '#6f5648', peinado: 'mono', ropa: 'vestido', c1: '#5c7a68', c2: '#f0e6d2', c3: '#f0e6d2', pant: '#e3ae86', zap: '#4a3a34', nombre: 'MAMA', pest: true, esc: .98, ojera: '#8a6a6a'}),
  contador: SIM({sinCara: true, piel: '#c4bbae', pelo: '#c4bbae', peinado: 'calvo', ropa: 'traje', c1: '#15161c', c2: '#24252e', c3: '#5a1f24', pant: '#121318', zap: '#0d0e12', guante: '#c4bbae', nombre: 'CONT', esc: 1.62, brazo: 1.42}),
  alcalde: SIM({piel: '#e9b896', pelo: '#3a2c2a', peinado: 'atras', bigote: '#3a2c2a', ropa: 'traje', c1: '#46406a', c2: '#f2ece0', c3: '#8a2430', pant: '#2f2b46', zap: '#17151c', nombre: 'ALCA', cejas: 1.35, esc: 1.08}),
  invitado: SIM({...INV, ropa: 'civil', c1: '#7f7a4e', c2: '#d8cdb0', c3: '#d8cdb0', pant: '#5a4e42', zap: '#4a3426'}),
  invitadoD: SIM({...INV, ropa: 'civil', c1: '#7f7a4e', c2: '#d8cdb0', c3: '#d8cdb0', pant: '#5a4e42', zap: '#cf9a74', descalzo: true}),
  anselmo: SIM({piel: '#e4bfa6', pelo: '#efece6', peinado: 'calvo', bigote: '#efece6', ropa: 'pijama', c1: '#8c9cac', c2: '#e6e2d8', c3: '#e6e2d8', pant: '#8c9cac', zap: '#e6e2d8', nombre: 'ANSE', ojera: '#8a6a70', cejas: 1.4}),
  doctor: SIM({piel: '#c98f68', pelo: '#9a948e', peinado: 'lado', bigote: '#9a948e', ropa: 'traje', c1: '#6a5844', c2: '#f2ece0', c3: '#4a6a7a', pant: '#4a3f34', zap: '#241c18', nombre: 'DOCT', esc: 1.03}),
  enfermo: MANO.enfermo, panadero: SIM({piel: '#b87a54', pelo: '#2a2224', peinado: 'calvo', bigote: '#2a2224', ropa: 'civil', c1: '#8fb0b8', c2: '#eef2f0', c3: '#eef2f0', pant: '#5a4a42', zap: '#2a2220', nombre: 'PANA', esc: 1.05}),
  maestra: CREE.maestra, viejo: SIM({piel: '#e4bb9c', pelo: '#e2ded8', peinado: 'calvo', bigote: '#e2ded8', ropa: 'civil', c1: '#7a5a44', c2: '#e6dcc6', c3: '#e6dcc6', pant: '#4a4a52', zap: '#2a2220', nombre: 'VIEJ', esc: .96, cejas: 1.4}),
  vieja: MANO.vecina, senora: TOMA.senora, tipo: MANO.tipo, senor: MANO.senor, g1: MANO.g1, g2: MANO.g2, g3: MANO.g3, g4: MANO.g4, g5: MANO.g5, g6: MANO.g6,
  nino: TOMA.nino, ninaC: TOMA.ninaC, n1: COME.n1, n2: COME.n2, embar: SIM({piel: '#a86f4c', pelo: '#231a1c', peinado: 'mono', ropa: 'vestido', c1: '#c96a7a', c2: '#fff1dc', c3: '#fff1dc', pant: '#a86f4c', zap: '#5a3a3a', nombre: 'EMBA', pest: true}),
};
// «Todos tienen poderes menos yo»: Adrián (con delantal, con abrigo y en la planta), Nina y los que tienen poderes
const ADR = {piel: '#dba680', pelo: '#2c2220', peinado: 'lado', nombre: 'ADRI', ojera: '#8a6a6a'} as const;
export const PODE: Record<string, LookB> = {
  adrian: SIM({...ADR, ropa: 'civil', c1: '#7f8a72', c2: '#e6dfcc', c3: '#e6dfcc', pant: '#4a4d54', zap: '#4a3628'}),
  adrianA: SIM({...ADR, ropa: 'abrigo', c1: '#4f5a56', c2: '#2f3336', c3: '#2f3336', pant: '#33363d', zap: '#2a2220'}),
  adrianP: SIM({...ADR, ropa: 'pijama', c1: '#8a97a2', c2: '#e6e2d8', c3: '#e6e2d8', pant: '#8a97a2', zap: '#e6e2d8'}),
  adrianT: SIM({...ADR, ropa: 'civil', c1: '#2f5f7f', c2: '#dfe8ec', c3: '#dfe8ec', pant: '#2a4356', zap: '#1d2126'}),
  adrianN: SIM({...ADR, ojera: undefined, ropa: 'hoodie', c1: '#a8b08a', c2: '#f0e8d4', c3: '#f0e8d4', pant: '#4a4d54', zap: '#4a3628', nombre: 'ADRN', esc: .68, cabeza: 1.22}),
  hueco: SIM({sinCara: true, piel: '#020204', pelo: '#020204', peinado: 'lado', ropa: 'civil', c1: '#020204', c2: '#020204', c3: '#020204', pant: '#020204', zap: '#020204', nombre: 'HUEC'}),
  nina: SIM({...ADR, pelo: '#33231f', peinado: 'largo', ropa: 'abrigo', c1: '#c9583f', c2: '#f4e6cc', c3: '#e0b04a', pant: '#4f3f4a', zap: '#5a3a2a', nombre: 'NINA', pest: true, esc: .95, ojera: undefined}),
  elias: SIM({piel: '#c98f68', pelo: '#d9a23e', peinado: 'atras', ropa: 'hoodie', c1: '#2f7fc0', c2: '#f4f0e6', c3: '#f4f0e6', pant: '#26303f', zap: '#f4f0e6', nombre: 'ELIA', esc: 1.02}),
  ramiro: SIM({piel: '#e0a884', pelo: '#7a3a22', peinado: 'lado', bigote: '#7a3a22', ropa: 'civil', c1: '#b8433a', c2: '#f0dcc0', c3: '#f0dcc0', pant: '#4a4238', zap: '#2f241e', nombre: 'RAMI', cejas: 1.5, esc: 1.17, brazo: 1.34}),
  clemencia: SIM({piel: '#f0cdb2', pelo: '#a89aa8', peinado: 'mono', ropa: 'vestido', c1: '#7a4f9a', c2: '#f4e6d4', c3: '#f4e6d4', pant: '#f0cdb2', zap: '#3a2448', nombre: 'CLEM', pest: true}),
  marta: SIM({piel: '#c98a63', pelo: '#5a2f22', peinado: 'rizos', ropa: 'civil', c1: '#3f8f86', c2: '#f4ead8', c3: '#f4ead8', pant: '#4a3f5a', zap: '#2a2230', nombre: 'MART', pest: true}),
  gaspar: SIM({piel: '#f3dcd0', pelo: '#dfe9f0', peinado: 'grena', ropa: 'abrigo', c1: '#8fbcd6', c2: '#f4f8fa', c3: '#f4f8fa', pant: '#4f6478', zap: '#2f3a48', nombre: 'GASP', esc: 1.03}),
  ines: SIM({piel: '#eec8ac', pelo: '#f0ece6', peinado: 'mono', ropa: 'vestido', c1: '#a85a68', c2: '#f4e6d4', c3: '#f4e6d4', pant: '#eec8ac', zap: '#5a3440', nombre: 'INES', pest: true, lentes: true, esc: .90}),
  estatua: SIM({piel: '#a9aeb2', pelo: '#9a9fa4', peinado: 'atras', ropa: 'heroe', c1: '#a4a9ad', c2: '#969ba0', c3: '#b4b9bc', pant: '#a4a9ad', zap: '#969ba0', capa: ['#9a9fa4', '#a9aeb2'], guante: '#969ba0', nombre: 'ESTA', esc: 1.12, brazo: 1.15}),
  heroA: SIM({piel: '#8a5638', pelo: '#1c1512', peinado: 'atras', ropa: 'heroe', c1: '#c9303a', c2: '#8a1f2a', c3: '#ffd04a', pant: '#c9303a', zap: '#ffd04a', capa: ['#ffd04a', '#c9303a'], guante: '#ffd04a', nombre: 'HERO', esc: 1.1, brazo: 1.15}),
  panadero: SOMO.panadero, viejo: SOMO.viejo, maestra: CREE.maestra, senora: TOMA.senora, tipo: MANO.tipo, senor: MANO.senor, g1: MANO.g1, g2: MANO.g2, g3: MANO.g3, g4: MANO.g4, g5: MANO.g5, g6: MANO.g6, nino: TOMA.nino, ninaC: TOMA.ninaC,
};

// «Tengo un solo seguidor»: Nico, Bruno y mamá comparten piel, rizos y ojos (es la pista); Lía, Dante, la Agencia y la gente
const FAM = {piel: '#d9a078', pelo: '#2b1b17', iris: '#5a3a22'} as const;
export const SEGU: Record<string, LookB> = {
  nico: SIM({...FAM, peinado: 'rizos', ropa: 'hoodie', c1: '#ece6d8', c2: '#c9443a', c3: '#c9443a', pant: '#33425e', zap: '#c9443a', nombre: 'NICO', ojera: '#9a6a6a'}),
  bruno: SIM({...FAM, peinado: 'rizos', barba: .85, ropa: 'heroe', emblema: 'persona', c1: '#22397f', c2: '#182a60', c3: '#f0b43a', pant: '#22397f', zap: '#f0b43a', capa: ['#f4eedd', '#f0b43a'], guante: '#f0b43a', nombre: 'BRUN', cejas: 1.35, esc: 1.17, brazo: 1.26}),
  brunoP: SIM({...FAM, peinado: 'rizos', barba: .85, ropa: 'pijama', c1: '#8fa4d0', c2: '#f4eedd', c3: '#f4eedd', pant: '#8fa4d0', zap: '#f4eedd', nombre: 'BRUP', cejas: 1.35, esc: 1.17, brazo: 1.26, ojera: '#7a5a78'}),
  mama: SIM({...FAM, pelo: '#4a3a36', pelo2: '#8f8682', peinado: 'mono', ropa: 'civil', c1: '#6f8fc0', c2: '#f4eedd', c3: '#f0b43a', pant: '#4f6fa0', zap: '#f4eedd', nombre: 'MAMÁ', pest: true, esc: .97, ojera: '#7a5060'}),
  mamaJ: SIM({...FAM, peinado: 'mono', ropa: 'vestido', c1: '#d9785a', c2: '#fff1dc', c3: '#fff1dc', pant: '#d9a078', zap: '#7a3a2f', nombre: 'MAMJ', pest: true, esc: .97}),
  mamaH: SIM({...FAM, peinado: 'largo', ropa: 'pijama', c1: '#cfe0e6', c2: '#ffffff', c3: '#ffffff', pant: '#cfe0e6', zap: '#d9a078', nombre: 'MAMH', pest: true, esc: .97}),
  lia: SIM({piel: '#f3cdb0', pelo: '#a8442a', peinado: 'largo', iris: '#3f7a5a', ropa: 'saco', c1: '#3f6fa0', c2: '#f2c04a', c3: '#f2c04a', pant: '#2f3444', zap: '#f4eedd', nombre: 'LÍA', pest: true, pecas: true, esc: .98}),
  dante: SIM({piel: '#efc6a4', pelo: '#1f1a22', peinado: 'atras', ropa: 'saco', c1: '#2f8a5a', c2: '#f4eedd', c3: '#f4eedd', pant: '#23252c', zap: '#f4eedd', nombre: 'DANT', cejas: 1.35, esc: 1.08}),
  a1: SIM({piel: '#c98a5e', pelo: '#221a18', peinado: 'cresta', c1: '#7a4fa0', nombre: 'A1'}), a2: SIM({piel: '#f1c7a8', pelo: '#e8b53a', peinado: 'grena', c1: '#d97a3a', nombre: 'AA2', esc: .97}), a3: SIM({piel: '#a86f4c', pelo: '#17141a', peinado: 'coletas', c1: '#e0607a', pest: true, nombre: 'AAA3', esc: .95}),
  vecino: SIM({piel: '#e6b494', pelo: '#8f8a86', peinado: 'calvo', bigote: '#8f8a86', ropa: 'civil', c1: '#e8e4da', c2: '#c9443a', c3: '#e8e4da', pant: '#5f7a4a', zap: '#7a4a2f', nombre: 'VECIN', cejas: 1.3}),
  rosa: SIM({piel: '#f0cdb2', pelo: '#ded6ce', peinado: 'mono', ropa: 'vestido', c1: '#c9507a', c2: '#fff1dc', c3: '#fff1dc', pant: '#f0cdb2', zap: '#7a3a52', nombre: 'ROSA', pest: true, lentes: true, esc: .90}),
  nieto: SIM({piel: '#f0c39c', pelo: '#b5652e', peinado: 'revuelto', ropa: 'hoodie', c1: '#3fa0c0', c2: '#fff1dc', c3: '#fff1dc', pant: '#4a4f5e', zap: '#d9493a', nombre: 'NIET', esc: .60, cabeza: 1.26, pecas: true}),
  forzudo: SIM({piel: '#b87a54', pelo: '#1d1a1e', peinado: 'cresta', bigote: '#1d1a1e', ropa: 'civil', c1: '#f4eedd', c2: '#c9443a', c3: '#c9443a', pant: '#2b2f3a', zap: '#15161b', nombre: 'FORZ', cejas: 1.4, esc: 1.12, brazo: 1.2}),
  agente: SIM({piel: '#e9b48f', pelo: '#c9c6c2', peinado: 'atras', ropa: 'traje', c1: '#22397f', c2: '#f4f0e6', c3: '#f0b43a', pant: '#22397f', zap: '#15161b', lentes: true, nombre: 'AGEN'}),
  doc1: MANO.doc1, doc2: MANO.doc2, senor: MANO.senor, tipo: MANO.tipo, g1: MANO.g1, g2: MANO.g2, g3: MANO.g3, g4: MANO.g4, g5: MANO.g5, g6: MANO.g6, irene: TOMA.irene, cartero: TOMA.cartero,
};
// partes 2 y 3 de «Tengo un solo seguidor»: Bruno niño, la dueña de la Agencia, los hombres de negro y los niños de la fila
export const SEGU2: Record<string, LookB> = {...SEGU,
  brunoN: SIM({...FAM, peinado: 'rizos', ropa: 'hoodie', c1: '#d9a03a', c2: '#7a3f2a', c3: '#7a3f2a', pant: '#4a5a78', zap: '#7a3f2a', nombre: 'BRNI', esc: .66, cabeza: 1.24}),
  brunoK: SIM({...FAM, peinado: 'rizos', ropa: 'heroe', emblema: 'persona', c1: '#22397f', c2: '#182a60', c3: '#f0b43a', pant: '#22397f', zap: '#f0b43a', capa: ['#f4eedd', '#f0b43a'], guante: '#f0b43a', nombre: 'BRKI', esc: .68, cabeza: 1.24}),
  duena: SIM({piel: '#ecc9ae', pelo: '#1c171d', peinado: 'atras', ropa: 'traje', c1: '#8a1f33', c2: '#efe6d8', c3: '#f0b43a', pant: '#8a1f33', zap: '#15161b', labios: '#a81f2e', pest: true, cejas: 1.25, esc: 1.08, nombre: 'DUEN'}),
  h1: SIM({piel: '#e0a884', pelo: '#1b1a1f', peinado: 'atras', ropa: 'traje', c1: '#191a21', c2: '#e4dfd4', c3: '#191a21', pant: '#14151b', zap: '#0d0e12', lentes: true, guante: '#14151b', nombre: 'H1', esc: 1.10, brazo: 1.15}),
  h2: SIM({piel: '#a86f4c', pelo: '#17141a', peinado: 'calvo', ropa: 'traje', c1: '#191a21', c2: '#e4dfd4', c3: '#191a21', pant: '#14151b', zap: '#0d0e12', lentes: true, guante: '#14151b', nombre: 'H2', esc: 1.14, brazo: 1.2}),
  h3: SIM({piel: '#f0cdb2', pelo: '#7a4a2a', peinado: 'lado', bigote: '#7a4a2a', ropa: 'traje', c1: '#191a21', c2: '#e4dfd4', c3: '#191a21', pant: '#14151b', zap: '#0d0e12', lentes: true, guante: '#14151b', nombre: 'H3', esc: 1.08, brazo: 1.15}),
  n1: SIM({piel: '#a86f4c', pelo: '#17141a', peinado: 'coletas', c1: '#e0607a', pest: true, nombre: 'NN1', esc: .62, cabeza: 1.24}), n2: SIM({piel: '#f1c7a8', pelo: '#e8b53a', peinado: 'grena', c1: '#4f9a8a', nombre: 'NN2', esc: .66, cabeza: 1.24}), n3: SIM({piel: '#c98a5e', pelo: '#221a18', peinado: 'cresta', c1: '#7a4fa0', nombre: 'NN3', esc: .60, cabeza: 1.26}),
};
export const SEGU3: Record<string, LookB> = {...SEGU2,
  nicoH: SIM({...FAM, peinado: 'rizos', ropa: 'heroe', emblema: 'persona', c1: '#1a1b24', c2: '#101118', c3: '#c9443a', pant: '#1a1b24', zap: '#c9443a', capa: ['#a8322c', '#1a1b24'], guante: '#c9443a', nombre: 'NICH', ojera: '#6a4a60', cejas: 1.15, esc: 1.04, brazo: 1.12}),
  liaN: SIM({piel: '#f3cdb0', pelo: '#a8442a', peinado: 'coletas', c1: '#f2c04a', c2: '#f4eedd', c3: '#3f6fa0', pant: '#3f6fa0', zap: '#f4eedd', nombre: 'LIAN', pest: true, pecas: true, esc: .64, cabeza: 1.24}),
  mamaL: SIM({piel: '#eec6ab', pelo: '#8f3a26', pelo2: '#b9a69a', peinado: 'mono', ropa: 'vestido', c1: '#4f8f8a', c2: '#fff1dc', c3: '#fff1dc', pant: '#eec6ab', zap: '#7a5a42', nombre: 'MAML', pest: true, pecas: true, ojera: '#8a5a70', esc: .98}),
  brunoC: SIM({...FAM, peinado: 'rizos', barba: 1, ropa: 'civil', c1: '#6f7a5a', c2: '#f4eedd', c3: '#f4eedd', pant: '#4a4238', zap: '#3a2a20', nombre: 'BRUC', cejas: 1.35, esc: 1.17, brazo: 1.26, ojera: '#7a5a60'}),
};

// «El mundo está arreglado»: tú (el Sol), Gael (la antimateria) y la gente de su ciudad
const TUY = {piel: '#eebd94', pelo: '#a8642a', peinado: 'revuelto', brillo: '#ffe08a', nombre: 'TUYO'} as const, GAE = {piel: '#e3b596', pelo: '#17151d', peinado: 'asim', brillo: '#b99aff', ojera: '#5a4a72', nombre: 'GAELX', cejas: 1.2} as const;
export const ARRE: Record<string, LookB> = {
  tu: SIM({...TUY, ropa: 'hoodie', c1: '#e0a02c', c2: '#fff1dc', c3: '#fff1dc', pant: '#3f5578', zap: '#f4eedd'}),
  gael: SIM({...GAE, ropa: 'hoodie', c1: '#343a4e', c2: '#b9a8e0', c3: '#b9a8e0', pant: '#23252e', zap: '#15161b'}),
  sol: SIM({...TUY, ropa: 'heroe', emblema: 'sol', c1: '#f3e7cf', c2: '#e0781e', c3: '#ffb928', pant: '#f3e7cf', zap: '#e0781e', guante: '#e0781e', capa: ['#e06a1a', '#ffc24a'], nombre: 'SOLT'}),
  anti: SIM({...GAE, ropa: 'saco', c1: '#1c1a26', c2: '#4a3478', c3: '#4a3478', pant: '#15141c', zap: '#0d0c12', nombre: 'ANTIG', esc: 1.03}),
  tuN: SIM({...TUY, ropa: 'hoodie', c1: '#e0a02c', c2: '#fff1dc', c3: '#fff1dc', pant: '#4a6a9a', zap: '#d9493a', nombre: 'TUYN', esc: .62, cabeza: 1.26}),
  gaelN: SIM({...GAE, ropa: 'civil', c1: '#5a6a8a', c2: '#d9dce6', c3: '#d9dce6', pant: '#3a3a44', zap: '#22232b', nombre: 'GAEN', esc: .60, cabeza: 1.26}),
  nino: SIM({piel: '#c98a5e', pelo: '#2a1a16', peinado: 'rizos', ropa: 'hoodie', c1: '#c9503a', c2: '#fff1dc', c3: '#fff1dc', pant: '#4a5a78', zap: '#f4eedd', brillo: '#ffe08a', nombre: 'NINOF', esc: .60, cabeza: 1.26, pecas: true}),
  mamaG: SIM({piel: '#e6bb9c', pelo: '#2a242c', pelo2: '#8f8a92', peinado: 'mono', ropa: 'vestido', c1: '#6f5a9a', c2: '#fff1dc', c3: '#fff1dc', pant: '#e6bb9c', zap: '#5a3a4a', pest: true, nombre: 'MAMG', esc: .95}),
  ladron: SIM({piel: '#d9a884', pelo: '#2b211e', peinado: 'gorro', pelo2: '#3a4a3f', barba: 1, ropa: 'hoodie', c1: '#4f5a48', c2: '#2b2f28', c3: '#2b2f28', pant: '#2f2f36', zap: '#17171c', nombre: 'LADRO', cejas: 1.3, ojera: '#6a5a4a'}),
  pol1: SIM({piel: '#e9b48f', pelo: '#4a3226', peinado: 'lado', ropa: 'guardia', c1: '#39537f', c2: '#1b2433', c3: '#1b2433', pant: '#1f2b45', zap: '#111218', nombre: 'POL1', esc: 1.05}), pol2: SIM({piel: '#a86f4c', pelo: '#17141a', peinado: 'mono', ropa: 'guardia', c1: '#39537f', c2: '#1b2433', c3: '#1b2433', pant: '#1f2b45', zap: '#111218', nombre: 'POL2', pest: true}),
  juez: SIM({piel: '#ecc6a8', pelo: '#c9c6c2', peinado: 'atras', ropa: 'saco', c1: '#16161c', c2: '#f4f0e6', c3: '#f4f0e6', pant: '#16161c', zap: '#0d0e12', lentes: true, nombre: 'JUEZ', cejas: 1.3}), juez2: SIM({piel: '#b87a54', pelo: '#4a4248', peinado: 'mono', ropa: 'saco', c1: '#16161c', c2: '#f4f0e6', c3: '#f4f0e6', pant: '#16161c', zap: '#0d0e12', pest: true, nombre: 'JUE2'}),
  camio: SIM({piel: '#dca07a', pelo: '#8f8a86', peinado: 'calvo', bigote: '#8f8a86', ropa: 'civil', c1: '#8a4f3a', c2: '#e8e0cc', c3: '#e8e0cc', pant: '#3a4a66', zap: '#3a2a20', nombre: 'CAMIO', cejas: 1.3}),
  n1: SEGU2.n1, n2: SEGU2.n2, tipo: MANO.tipo, senor: MANO.senor, g1: MANO.g1, g2: MANO.g2, g3: MANO.g3, g4: MANO.g4, g5: MANO.g5, g6: MANO.g6, irene: TOMA.irene, vecina: SEGU.rosa,
};
