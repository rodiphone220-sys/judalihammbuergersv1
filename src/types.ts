export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  availableModifiers?: string[];
  details?: string; // For things like "300 GR", "1 LT", etc.
}

export interface CartItem extends MenuItem {
  quantity: number;
  selectedModifier?: string;
}

export const MENU_DATA: MenuItem[] = [
  // BURGERS
  {
    id: 'b_cl',
    name: 'CLÁSICA',
    price: 135,
    description: '150 GR DE CARNE DE RES, QUESO AMERICANO, JITOMATE, PEPINILLOS, CEBOLLA Y LECHUGA ITALIANA',
    category: 'BURGERS',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'b_al',
    name: 'ALOHA',
    price: 141,
    description: '150 GR DE CARNE DE RES, QUESO OAXACA, JAMÓN, JITOMATE, PIÑA, CEBOLLA MORADA Y LECHUGA',
    category: 'BURGERS',
    image: 'https://images.unsplash.com/photo-1550317144-b3bfc204fd72?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'b_bbq',
    name: 'BBQ',
    price: 157,
    description: '150 GR DE CARNE DE RES, QUESO MANCHEGO, JAMÓN, TOCINO, AROS DE CEBOLLA, CEBOLLA CARAMELIZADA Y LECHUGA ITALIANA',
    category: 'BURGERS',
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'b_jr',
    name: 'COMBO JUNIOR',
    price: 142,
    description: '150 GR DE CARNE DE RES, QUESO AMERICANO, 70 GR DE PAPAS A LA FRANCESA Y JUGO DE 325 ML',
    category: 'BURGERS',
    image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'b_hc',
    name: 'HAZLO COMBO',
    price: 43,
    description: 'PAPAS A LA FRANCESA (120 GR) Y REFRESCO',
    category: 'BURGERS',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800'
  },

  // BURGERS ESPECIALIDADES
  {
    id: 'be_pr',
    name: 'JUDALI PREMIUM',
    price: 210,
    description: '200 GR DE CARNE SIRLOIN, QUESO MANCHEGO, JAMÓN, TOCINO, AROS DE CEBOLLA, CEBOLLA CARAMELIZADA Y LECHUGA ITALIANA',
    category: 'ESPECIALIDADES',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'be_no',
    name: 'NORTEÑA',
    price: 215,
    description: '200 GR DE CARNE SIRLOIN, QUESO MANCHEGO, SALCHICHÓN, TOCINO, CEBOLLA CARAMELIZADA, GUACAMOLE, JALAPEÑOS Y LECHUGA ITALIANA',
    category: 'ESPECIALIDADES',
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'be_ar',
    name: 'ARRACHERA',
    price: 220,
    description: '200 GR DE CARNE ARRACHERA, QUESO MANCHEGO, TOCINO, GUACAMOLE Y LECHUGA ITALIANA',
    category: 'ESPECIALIDADES',
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'be_sc',
    name: 'SPICY CHEESE',
    price: 215,
    description: '150 GR DE CARNE SIRLOIN, QUESO MANCHEGO, QUESO AMARILLO, TOCINO, ADEREZO CHIPOTLE, JALAPEÑO, DEDOS DE QUESO',
    category: 'ESPECIALIDADES',
    image: 'https://images.unsplash.com/photo-1521305916504-4a1121188589?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'be_pc',
    name: 'POLLO CRUJIENTE',
    price: 218,
    description: 'PECHUGA DE POLLO CRUJIENTE, QUESO AMERICANO, ADEREZO CHIPOTLE, TOMATE, CEBOLLA, PEPINILLOS Y LECHUGA ITALIANA',
    category: 'ESPECIALIDADES',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'be_bt',
    name: 'BUFFALO CHICKEN TENDER',
    price: 218,
    description: '150 GR DE TIRAS DE POLLO EN SALSA BUFFALO, QUESO MANCHEGO, QUESO AMERICANO, JITOMATE, CEBOLLA MORADO Y LECHUGA ITALIANA',
    category: 'ESPECIALIDADES',
    image: 'https://images.unsplash.com/photo-1525164286253-04e68b9d94c6?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'be_dc',
    name: 'DOBLE CLÁSICA AMERICANA',
    price: 220,
    description: 'DOBLE CARNE DE RES, QUESO AMERICANO, JITOMATE, PEPINILLOS, CEBOLLA MORADA Y LECHUGA ITALIANA',
    category: 'ESPECIALIDADES',
    image: 'https://images.unsplash.com/photo-1586816001966-79b736744398?auto=format&fit=crop&q=80&w=800'
  },

  // JUDALITAS (Alitas)
  {
    id: 'j_8',
    name: 'JUDALITAS (8 piezas)',
    price: 160,
    description: '8 piezas de alitas crujientes. ¡Elige tu salsa favorita!',
    category: 'JUDALITAS',
    image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&q=80&w=800',
    availableModifiers: ['MANGO HABANERO', 'PIÑA HABANERO', 'TAMARINDO HABANERO', 'SPICY WINGS', 'BUFFALO HOT', 'BUFFALO WINGS', 'BUFFALO MANGO', 'BBQ CHIPOTLE', 'BBQ', 'LEMON PEPPER', 'AJO PARMESANO']
  },
  {
    id: 'j_12',
    name: 'JUDALITAS (12 piezas)',
    price: 218,
    description: '12 piezas de alitas crujientes. ¡Elige tu salsa favorita!',
    category: 'JUDALITAS',
    image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&q=80&w=800',
    availableModifiers: ['MANGO HABANERO', 'PIÑA HABANERO', 'TAMARINDO HABANERO', 'SPICY WINGS', 'BUFFALO HOT', 'BUFFALO WINGS', 'BUFFALO MANGO', 'BBQ CHIPOTLE', 'BBQ', 'LEMON PEPPER', 'AJO PARMESANO']
  },
  {
    id: 'j_16',
    name: 'JUDALITAS (16 piezas)',
    price: 232,
    description: '16 piezas de alitas crujientes. ¡Elige tu salsa favorita!',
    category: 'JUDALITAS',
    image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&q=80&w=800',
    availableModifiers: ['MANGO HABANERO', 'PIÑA HABANERO', 'TAMARINDO HABANERO', 'SPICY WINGS', 'BUFFALO HOT', 'BUFFALO WINGS', 'BUFFALO MANGO', 'BBQ CHIPOTLE', 'BBQ', 'LEMON PEPPER', 'AJO PARMESANO']
  },
  {
    id: 'j_24',
    name: 'JUDALITAS (24 piezas)',
    price: 375,
    description: '24 piezas de alitas crujientes. ¡Elige tu salsa favorita!',
    category: 'JUDALITAS',
    image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&q=80&w=800',
    availableModifiers: ['MANGO HABANERO', 'PIÑA HABANERO', 'TAMARINDO HABANERO', 'SPICY WINGS', 'BUFFALO HOT', 'BUFFALO WINGS', 'BUFFALO MANGO', 'BBQ CHIPOTLE', 'BBQ', 'LEMON PEPPER', 'AJO PARMESANO']
  },

  // BONELESS
  {
    id: 'bo_300',
    name: 'BONELESS (300 GR)',
    price: 165,
    description: '300 GR de trozos de pechuga de pollo crujientes.',
    category: 'BONELESS',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=800',
    availableModifiers: ['MANGO HABANERO', 'PIÑA HABANERO', 'TAMARINDO HABANERO', 'SPICY WINGS', 'BUFFALO HOT', 'BUFFALO WINGS', 'BUFFALO MANGO', 'BBQ CHIPOTLE', 'BBQ', 'LEMON PEPPER', 'AJO PARMESANO']
  },
  {
    id: 'bo_500',
    name: 'BONELESS (500 GR)',
    price: 225,
    description: '500 GR de trozos de pechuga de pollo crujientes.',
    category: 'BONELESS',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=800',
    availableModifiers: ['MANGO HABANERO', 'PIÑA HABANERO', 'TAMARINDO HABANERO', 'SPICY WINGS', 'BUFFALO HOT', 'BUFFALO WINGS', 'BUFFALO MANGO', 'BBQ CHIPOTLE', 'BBQ', 'LEMON PEPPER', 'AJO PARMESANO']
  },

  // JOCHOS
  {
    id: 'j_cl',
    name: 'CLÁSICO + PAPAS',
    price: 145,
    description: 'Hot dog clásico acompañado de papas a la francesa.',
    category: 'JOCHOS',
    image: 'https://images.unsplash.com/photo-1541214113241-21578d2d9b62?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'j_bbq',
    name: 'BBQ + PAPAS',
    price: 150,
    description: 'Hot dog con salsa BBQ acompañado de papas a la francesa.',
    category: 'JOCHOS',
    image: 'https://images.unsplash.com/photo-1541214113241-21578d2d9b62?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'j_al',
    name: 'ALOHA + PAPAS',
    price: 150,
    description: 'Hot dog estilo Aloha acompañado de papas a la francesa.',
    category: 'JOCHOS',
    image: 'https://images.unsplash.com/photo-1541214113241-21578d2d9b62?auto=format&fit=crop&q=80&w=800'
  },

  // COMPLEMENTOS
  {
    id: 'c_pf',
    name: 'PAPAS A LA FRANCESA',
    price: 95,
    description: '400 GR de papas fritas clásicas.',
    category: 'COMPLEMENTOS',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'c_pqa',
    name: 'PAPAS CON QUESO AMARILLO',
    price: 98,
    description: 'Papas a la francesa bañadas en queso amarillo fundido.',
    category: 'COMPLEMENTOS',
    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'c_plp',
    name: 'PAPAS CON LEMON PEPPER',
    price: 98,
    description: 'Papas a la francesa sazonadas con lemon pepper.',
    category: 'COMPLEMENTOS',
    image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'c_pg',
    name: 'PAPAS GAJO',
    price: 98,
    description: '400 GR de papas gajo sazonadas.',
    category: 'COMPLEMENTOS',
    image: 'https://images.unsplash.com/photo-1623238913973-21e45cced554?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'c_ac',
    name: 'AROS DE CEBOLLA',
    price: 95,
    description: '12 piezas de aros de cebolla crujientes.',
    category: 'COMPLEMENTOS',
    image: 'https://images.unsplash.com/photo-1639024471283-035188835118?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'c_dq',
    name: 'DEDOS DE QUESO',
    price: 89,
    description: '5 piezas de dedos de queso mozzarella.',
    category: 'COMPLEMENTOS',
    image: 'https://images.unsplash.com/photo-1531496730074-83b638c0a7ac?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'c_jp',
    name: 'JALAPEÑO POPPERS',
    price: 89,
    description: '5 piezas de jalapeños rellenos de queso.',
    category: 'COMPLEMENTOS',
    image: 'https://images.unsplash.com/photo-1592119747782-7e91f71ff348?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'c_np',
    name: 'NUGGETS DE POLLO',
    price: 89,
    description: 'Nuggets de pollo crujientes.',
    category: 'COMPLEMENTOS',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=800'
  },

  // BEBIDAS
  {
    id: 'd_wa',
    name: 'BOTELLA DE AGUA',
    price: 35,
    description: 'Botella de agua natural.',
    category: 'BEBIDAS',
    image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'd_cc',
    name: 'COCA COLA (355 ML)',
    price: 38,
    description: 'Refresco Coca Cola original.',
    category: 'BEBIDAS',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'd_es',
    name: 'ESCUIS FRESA/PIÑA/MANZANA',
    price: 36,
    description: 'Refresco Escuis de sabor.',
    category: 'BEBIDAS',
    image: 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'd_am',
    name: 'AGUA MINERAL',
    price: 35,
    description: 'Agua mineral refrescante.',
    category: 'BEBIDAS',
    image: 'https://images.unsplash.com/photo-1551731589-cee040c8d612?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'd_jh',
    name: 'JAMAICA/HORCHATA',
    price: 33,
    description: 'Aguas frescas tradicionales.',
    category: 'BEBIDAS',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'd_nn',
    name: 'NARANJA NATURAL/MINERAL',
    price: 36,
    description: 'Naranjada natural o mineral.',
    category: 'BEBIDAS',
    image: 'https://images.unsplash.com/photo-1557800636-894a64c1696f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'd_li',
    name: 'LIMONADA',
    price: 56,
    description: 'Limonada fresca.',
    category: 'BEBIDAS',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'd_lr',
    name: 'LIMONADA ROSA',
    price: 65,
    description: 'Limonada rosa con un toque especial.',
    category: 'BEBIDAS',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'd_la',
    name: 'LIMONADA AZUL',
    price: 65,
    description: 'Limonada azul refrescante.',
    category: 'BEBIDAS',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'd_lf',
    name: 'LIMONADA FRUTOS ROJOS',
    price: 75,
    description: 'Limonada con mezcla de frutos rojos.',
    category: 'BEBIDAS',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800'
  },

  // CHELAS
  {
    id: 'ch_tc',
    name: 'TARRO CORONA / VICTORIA (355 ML)',
    price: 45,
    description: 'Cerveza de barril en tarro.',
    category: 'CHELAS',
    image: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ch_cv',
    name: 'CORONA VICTORIA (1/2)',
    price: 49,
    description: 'Cerveza Corona o Victoria de media.',
    category: 'CHELAS',
    image: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ch_cv1',
    name: 'CORONA / VICTORIA (1 LT)',
    price: 110,
    description: 'Cerveza Corona o Victoria de litro.',
    category: 'CHELAS',
    image: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ch_mu',
    name: 'MICHELOB ULTRA',
    price: 49,
    description: 'Cerveza Michelob Ultra.',
    category: 'CHELAS',
    image: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ch_nm',
    name: 'NEGRA MODELO O MODELO ESPECIAL',
    price: 65,
    description: 'Cerveza Negra Modelo o Modelo Especial.',
    category: 'CHELAS',
    image: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ch_mf',
    name: 'MICHELADA DE FRESA (1 LT)',
    price: 149,
    description: 'Michelada preparada con sabor fresa.',
    category: 'CHELAS',
    image: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ch_mt',
    name: 'MICHELADA DE TAMARINDO (1 LT)',
    price: 145,
    description: 'Michelada preparada con sabor tamarindo.',
    category: 'CHELAS',
    image: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ch_mm',
    name: 'MICHELADA DE MANGO (1 LT)',
    price: 147,
    description: 'Michelada preparada con sabor mango.',
    category: 'CHELAS',
    image: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ch_cr',
    name: 'CHAMOROCKER (1 LT)',
    price: 142,
    description: 'Nuestra especialidad de la casa.',
    category: 'CHELAS',
    image: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ch_ip',
    name: 'IGGY POP',
    price: 115,
    description: 'Cerveza preparada estilo Iggy Pop.',
    category: 'CHELAS',
    image: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ch_mr',
    name: 'MICHEROCKER',
    price: 138,
    description: 'Michelada estilo Rocker.',
    category: 'CHELAS',
    image: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ch_ma',
    name: 'MARLEY',
    price: 151,
    description: 'Cerveza preparada estilo Marley.',
    category: 'CHELAS',
    image: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ch_tr',
    name: 'TRITÓN',
    price: 347,
    description: 'Tritón de cerveza para compartir.',
    category: 'CHELAS',
    image: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&q=80&w=800'
  },

  // MARGARITAS Y DAIQUIRIS
  {
    id: 'md_mt',
    name: 'MARGARITA DE TAMARINDO (1 LT)',
    price: 185,
    description: 'TEQUILA BLANCO, LICOR DE NARANJA, JARABE TAMARINDO, 1 DASH DE JUGO DE LIMÓN, 1 DASH DE JARABE NATURAL, HIELO, TAJÍN ESCARCHADO',
    category: 'COCTELES',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'md_mm',
    name: 'MARGARITA DE MANGO (1 LT)',
    price: 185,
    description: 'TEQUILA BLANCO, LICOR DE NARANJA, JUGO DE LIMÓN, NECTAR DE MANGO, PULPA DE MANGO, JARABE NATURAL, HIELO, TAJÍN',
    category: 'COCTELES',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'md_mf',
    name: 'MARGARITA FRESA (1 LT)',
    price: 185,
    description: 'TEQUILA BLANCO, LICOR DE NARANJA, JUGO DE LIMÓN, LICOR DE FRESA, JUGO DE FRESA, JARABE NATURAL, TAJÍN ESCARCHADO',
    category: 'COCTELES',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'md_mfr',
    name: 'MARGARITA FRUTOS ROJOS (1 LT)',
    price: 185,
    description: 'TEQUILA BLANCO, LICOR DE NARANJA, GRANADINA, LIMÓN, FRUTOS ROJOS',
    category: 'COCTELES',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'md_mb',
    name: 'MARGARITA BLUE (1 LT)',
    price: 185,
    description: 'TEQUILA BLANCO, LICOR DE NARANJA, JARABE NATURAL, LIMÓN, BLUE CURASAO',
    category: 'COCTELES',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'md_cp',
    name: 'CAIPIRIÑA DE PIÑA',
    price: 97,
    description: 'RON BLANCO, PULPA DE PIÑA, FRESCA, 1 CDA DE AZUCAR, 1 LIMÓN, JUGO DE PIÑA',
    category: 'COCTELES',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'md_dt',
    name: 'DAIQUIRI DE TAMARINDO',
    price: 97,
    description: 'RON BLANCO, PULPA DE TAMARINDO, JARABE NATURAL, JUGO DE LIMÓN',
    category: 'COCTELES',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'md_dm',
    name: 'DAIQUIRI DE MANGO',
    price: 97,
    description: 'RON BLANCO, PULPA DE MANGO, JUGO DE LIMÓN',
    category: 'COCTELES',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'md_df',
    name: 'DAIQUIRI DE FRESA',
    price: 97,
    description: 'RON BLANCO, JUGO DE LIMÓN, JUGO DE FRESA, GRANADINA',
    category: 'COCTELES',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800'
  },

  // COCTELES
  {
    id: 'co_me',
    name: 'MEZCALINA',
    price: 97,
    description: 'JAMAICA / MANGO / FRESA / PIÑA / TAMARINDO',
    category: 'COCTELES',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'co_az',
    name: 'AZULITO (1 LT)',
    price: 155,
    description: 'Bebida azul refrescante de litro.',
    category: 'COCTELES',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'co_pc',
    name: 'PIÑA COLADA (1 LT)',
    price: 168,
    description: '2 OZ DE RON BLANCO, 4 OZ DE CREMA DE COCO, 5 OZ DE LECHE DE COCO, 5 OZ DE JUGO DE PIÑA, JARABE NATURAL, HIELO',
    category: 'COCTELES',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'co_fc',
    name: 'FRESA COLADA (1 LT)',
    price: 169,
    description: '2 OZ DE RON BLANCO, 4 OZ DE CREMA DE COCO, 4 OZ DE LECHE DE COCO, 4 OZ DE JUGO DE FRESA, ARABE NATURAL, HIELO',
    category: 'COCTELES',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'co_hb',
    name: 'HORCHATA BAILEYS',
    price: 122,
    description: 'Agua de horchata con un toque de Baileys.',
    category: 'COCTELES',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'co_va',
    name: 'VAMPIRO (500 ML)',
    price: 97,
    description: '2 OZ DE TEQUILA, 1 OZ JUGO DE LIMÓN, 2 OZ DE SANGRITA, 4 OZ DE REFRESCO DE TORONDA, HIELO, CHAMOY, Y TAJIN ESCARCHADO',
    category: 'COCTELES',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'co_pa',
    name: 'PALOMA (500 ML)',
    price: 97,
    description: '2 OZ DE TEQUILA, 1 OZ JUGO DE LIMÓN, REFRESCO DE TORONJA, SAL ESCARCHADA',
    category: 'COCTELES',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'co_pf',
    name: 'PALOMA DE FRESA (500 ML)',
    price: 97,
    description: 'TEQUILA, LIMON, REFRESCO DE TORONJA, FRESA Y GRANADINA',
    category: 'COCTELES',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'co_mk',
    name: 'MOJITO DE KIWI',
    price: 98,
    description: 'RON, ENDULZANTE, MENTA, KIWI, LIMÓN, AGUA MINERAL Y SPRITE',
    category: 'COCTELES',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'co_mf',
    name: 'MOJITO DE FRESA',
    price: 98,
    description: 'RON, ENDULZANTE, MENTA, FRESA, LIMÓN, AGUA MINERAL Y SPRITE',
    category: 'COCTELES',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'co_mj',
    name: 'MOJITO DE JAMAICA',
    price: 98,
    description: 'RON, ENDULZANTE, MENTA, JAMAICA, LIMÓN, AGUA MINERAL Y SPRITE',
    category: 'COCTELES',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'co_mc',
    name: 'MOJITO CUBANO',
    price: 96,
    description: '2 OZ DE RON BLANCO, 1 LIMÓN, 2 CDAS DE AZUCAR MORENA, HOJAS DE MENTA, DASH DE AGUA MINERAL, TOP DE SPRITE',
    category: 'COCTELES',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'co_mfr',
    name: 'MOJITO DE FRUTOS ROJOS',
    price: 98,
    description: '2 OZ DE RON BLANCO, MIX DE FRUTOS ROJOS, 1 OZ DE LIMÓN, 1 CDA DE AZÚCAR MORENA, DASH DE AGUA MINERAL, TOP DE SPRITE',
    category: 'COCTELES',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'co_wh',
    name: 'WHISKY',
    price: 175,
    description: 'EN LAS ROCAS, SPRITE Y AGUA MINERAL',
    category: 'COCTELES',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800'
  },

  // SHOTS
  {
    id: 'sh_lm',
    name: 'LA MAMADA',
    price: 60,
    description: 'Shot especial de la casa.',
    category: 'SHOTS',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'sh_bm',
    name: 'BABY MANGO',
    price: 55,
    description: 'Shot de mango con alcohol.',
    category: 'SHOTS',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'sh_dc',
    name: 'DERRAME CEREBRAL',
    price: 60,
    description: 'Shot visualmente impactante.',
    category: 'SHOTS',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'sh_an',
    name: 'ALMA NEGRA',
    price: 60,
    description: 'Shot fuerte y oscuro.',
    category: 'SHOTS',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800'
  },

  // JUDALITROS
  {
    id: 'jl_v',
    name: 'JUDALITRO VODKA',
    price: 118,
    description: 'PIÑA/UVA/ARANDANO',
    category: 'JUDALITROS',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'jl_w',
    name: 'JUDALITRO WHISKY',
    price: 118,
    description: 'AGUA MINERAL/SPRITE',
    category: 'JUDALITROS',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'jl_t',
    name: 'JUDALITRO TEQUILA',
    price: 118,
    description: 'REFRESCO TORONJA',
    category: 'JUDALITROS',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800'
  }
];
