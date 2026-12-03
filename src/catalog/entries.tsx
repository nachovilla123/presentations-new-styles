import type { ComponentType, ReactNode } from 'react';
import { MaskWords, NetworkCanvas, Odometer, ParticleText, Step, StepContext } from '../deck';
import {
  BeforeAfter, BendayDots, BrutalCard, ChromeRing, ChromeText, ClayBlob, ClayText, ColumnGuides, DrawnPath, GlassPanel, GlitchText,
  GlowBlobs, GrainOverlay, GridFloor, IsoTowers, LowPolyMesh, Marquee, NeonText, PIXEL_SPRITES, PixelGround, PixelSprite, PopText,
  RetroSun, RisoDots, RisoLayer, Ring3D, RollingWords, ScanlineOverlay, ScrambleText, Sparkle, Spotlight, Squiggle, Starburst,
  Starfield, Tape, TickerStrip, TornPaper, Win95Window, ZigZag,
} from '../kit';
import { Centered, Replay } from './helpers';
import { useEffect, useState } from 'react';

export type FamilyId =
  | 'efectos' | 'texto' | 'neon' | 'chrome' | 'glitch' | 'glass' | 'pop' | 'risograph'
  | 'paper' | 'clay' | 'brutal' | 'pixel' | 'geometric' | 'isometric';

export interface Family {
  id: FamilyId;
  title: string;
  summary: string;
}

export const FAMILIES: readonly Family[] = [
  { id: 'efectos', title: 'Efectos de movimiento', summary: 'Piezas con comportamiento propio: cintas, carruseles, linternas, comparadores.' },
  { id: 'texto', title: 'Texto y datos animados', summary: 'Titulares que suben, números que ruedan, partículas y builds por paso.' },
  { id: 'neon', title: 'Neon · Synthwave', summary: 'Tubos de neón, pisos en perspectiva, soles retro y cielos estrellados.' },
  { id: 'chrome', title: 'Chrome · Y2K', summary: 'Metal pulido, anillos que giran y destellos.' },
  { id: 'glitch', title: 'Glitch', summary: 'Señal rota: texto partido en canales y líneas de escaneo.' },
  { id: 'glass', title: 'Glass', summary: 'Vidrio esmerilado sobre manchas de color en movimiento.' },
  { id: 'pop', title: 'Pop art', summary: 'Puntos de imprenta, explosiones y letras de cómic.' },
  { id: 'risograph', title: 'Risograph', summary: 'Tintas que se superponen, trama de puntos y grano de papel.' },
  { id: 'paper', title: 'Paper collage', summary: 'Papeles rotos y cinta adhesiva.' },
  { id: 'clay', title: 'Clay 3D', summary: 'Formas de plastilina que rebotan y letras extruidas.' },
  { id: 'brutal', title: 'Neobrutalism', summary: 'Bordes gruesos, sombras duras y cintas de texto.' },
  { id: 'pixel', title: 'Pixel · Retro OS', summary: 'Sprites 8-bit, suelo de plataformas y ventanas de los 90.' },
  { id: 'geometric', title: 'Geométrico · Memphis · Swiss', summary: 'Garabatos, zigzags y guías de grilla.' },
  { id: 'isometric', title: 'Isométrico · Low poly · Line art', summary: 'Ciudades de bloques, mallas de triángulos y trazos que se dibujan.' },
];

export interface CatalogEntry {
  family: FamilyId;
  name: string;
  summary: string;
  /** Usage snippet shown next to the live demo. */
  code: string;
  /** Background of the demo box; `tone` picks readable default text colours for it. */
  background: string;
  tone: 'dark' | 'light';
  /** Scale applied to the demo (for pieces sized for a full slide). */
  scale?: number;
  Demo: ComponentType;
}

const PanelDemo = ({ isPolished }: { isPolished: boolean }) => (
  <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', background: isPolished ? '#14120e' : '#fbf9f4', color: isPolished ? '#f6f1e7' : '#9a948a', fontWeight: 800, fontSize: '2.4vw', fontFamily: 'Inter, sans-serif' }}>
    {isPolished ? 'Después' : 'Antes'}
  </div>
);

/** Loops the build step 0→3→0 so `Step` effects can be seen without keyboard input. */
function StepDemo(): ReactNode {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setStep((current) => (current + 1) % 5), 1100);
    return () => clearInterval(timer);
  }, []);
  const pill = { padding: '0.8vw 1.6vw', border: '2px solid #f6f1e7', borderRadius: 999, fontWeight: 700, fontSize: '1.6vw', color: '#f6f1e7' } as const;
  return (
    <StepContext.Provider value={step}>
      <Centered style={{ gridAutoFlow: 'column', gap: '1.6vw', placeContent: 'center' }}>
        <Step at={1} effect="rise"><div style={pill}>rise</div></Step>
        <Step at={2} effect="pop"><div style={pill}>pop</div></Step>
        <Step at={3} effect="drop"><div style={pill}>drop</div></Step>
        <Step at={4} effect="stamp"><div style={{ ...pill, borderColor: '#e8482b', color: '#e8482b' }}>stamp</div></Step>
      </Centered>
    </StepContext.Provider>
  );
}

const sprites = (
  <div style={{ display: 'flex', gap: '2vw', alignItems: 'flex-end' }}>
    <PixelSprite sprite={PIXEL_SPRITES.heart} size="4vw" />
    <PixelSprite sprite={PIXEL_SPRITES.ghost} size="6vw" isHopping />
    <PixelSprite sprite={PIXEL_SPRITES.coin} size="4vw" isHopping />
  </div>
);

export const ENTRIES: readonly CatalogEntry[] = [
  // ---- efectos
  { family: 'efectos', name: 'Marquee', summary: 'Fila de palabras que corre sin cortes. Apilá varias a distinta velocidad.', background: '#14120e', tone: 'dark',
    code: `<Marquee\n  words={['idea', 'prompt', 'prototipo']}\n  durationSeconds={22}\n  isReversed\n/>`,
    Demo: () => (<Centered><div style={{ width: '100%' }}><Marquee words={['idea', 'prompt', 'prototipo']} durationSeconds={22} /><Marquee words={['mover', 'probar']} durationSeconds={30} isReversed /></div></Centered>) },
  { family: 'efectos', name: 'RollingWords', summary: 'Una ranura que va cambiando de palabra.', background: '#f3efe6', tone: 'light',
    code: `Diseñar <RollingWords\n  words={['rápido', 'mejor', 'en equipo']}\n  intervalMs={1800}\n/>`,
    Demo: () => (<Centered><span style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: '4.4vw', letterSpacing: '-0.03em', color: '#14120e' }}>Diseñar <RollingWords words={['rápido', 'mejor', 'en equipo']} /></span></Centered>) },
  { family: 'efectos', name: 'ScrambleText', summary: 'Texto que se descifra de izquierda a derecha.', background: '#0c1326', tone: 'dark',
    code: `<ScrambleText\n  text="> decodificando la idea"\n  delayMs={400}\n  perCharMs={40}\n/>`,
    Demo: () => (<Replay everyMs={5000}><Centered><ScrambleText text="> decodificando la idea…" delayMs={300} style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '2.4vw', color: '#9de86b' }} /></Centered></Replay>) },
  { family: 'efectos', name: 'Ring3D', summary: 'Tarjetas sobre un anillo en perspectiva.', background: '#f3efe6', tone: 'light', scale: 0.85,
    code: `<Ring3D\n  items={cards}\n  durationSeconds={36}\n  radius="17vw"\n/>`,
    Demo: () => (<Centered><div style={{ width: '60vw' }}><Ring3D items={['Investigar', 'Definir', 'Idear', 'Prototipar', 'Probar', 'Entregar'].map((label) => <span key={label} className="c-title">{label}</span>)} durationSeconds={24} /></div></Centered>) },
  { family: 'efectos', name: 'Spotlight', summary: 'Contenido tenue que solo se ilumina bajo una luz que sigue al mouse.', background: '#14120e', tone: 'dark',
    code: `<Spotlight>\n  <p className="spot-text">\n    Lo importante aparece\n    donde mirás.\n  </p>\n</Spotlight>`,
    Demo: () => (<Centered><Spotlight><p className="spot-text" style={{ fontSize: '4.2vw', color: '#f6f1e7' }}>Lo importante<br />aparece donde mirás.</p></Spotlight></Centered>) },
  { family: 'efectos', name: 'BeforeAfter', summary: 'Divisor que barre revelando el "después".', background: '#f3efe6', tone: 'light',
    code: `<BeforeAfter\n  before={<Boceto />}\n  after={<Final />}\n  beforeLabel="Boceto"\n  afterLabel="Final"\n/>`,
    Demo: () => (<Centered><div style={{ width: '62%' }}><BeforeAfter before={<PanelDemo isPolished={false} />} after={<PanelDemo isPolished />} /></div></Centered>) },
  // ---- texto
  { family: 'texto', name: 'MaskWords', summary: 'Cada palabra sube desde su propia máscara.', background: '#f3efe6', tone: 'light',
    code: `<MaskWords\n  text="Ideas que se mueven"\n  delay={0.3}\n  accentFrom={2}\n/>`,
    Demo: () => (<Replay everyMs={4500}><Centered><span style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: '4.6vw', letterSpacing: '-0.035em', color: '#14120e' }}><MaskWords text="Ideas que se mueven" delay={0.2} accentFrom={2} /></span></Centered></Replay>) },
  { family: 'texto', name: 'Odometer', summary: 'Contador mecánico: cada dígito es una tira que rueda.', background: '#14120e', tone: 'dark',
    code: `{step >= 1 && (\n  <Odometer value="12,840" />\n)}`,
    Demo: () => (<Replay everyMs={5000}><Centered><span style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: '7vw', color: '#e8482b' }}><Odometer value="12,840" /></span></Centered></Replay>) },
  { family: 'texto', name: 'Step', summary: 'Revela contenido a medida que se presiona "siguiente". 9 efectos de entrada.', background: '#14120e', tone: 'dark',
    code: `// meta: { steps: 4 }\n<Step at={1} effect="rise">…</Step>\n<Step at={2} effect="pop">…</Step>\n<Step at={3} effect="drop">…</Step>\n<Step at={4} effect="stamp">…</Step>`,
    Demo: StepDemo as ComponentType },
  { family: 'texto', name: 'NetworkCanvas', summary: 'Red de partículas que se curva hacia el mouse.', background: '#0a0916', tone: 'dark',
    code: `<div style={{ position: 'absolute', inset: 0 }}>\n  <NetworkCanvas />\n</div>`,
    Demo: () => (<NetworkCanvas />) },
  { family: 'texto', name: 'ParticleText', summary: 'Una palabra hecha de partículas que huyen del mouse y se rearman.', background: '#0a0916', tone: 'dark',
    code: `<ParticleText text="HOLA" density={5} />`,
    Demo: () => (<ParticleText text="HOLA" density={5} />) },
  // ---- neon
  { family: 'neon', name: 'NeonText', summary: 'Texto de tubo de neón con núcleo blanco y brillo de color.', background: '#0d0221', tone: 'dark',
    code: `<NeonText color="#ff2bd6" isFlickering>\n  SYNTHWAVE\n</NeonText>`,
    Demo: () => (<Centered><NeonText isFlickering style={{ fontSize: '5.4vw', letterSpacing: '0.1em' }}>SYNTHWAVE</NeonText></Centered>) },
  { family: 'neon', name: 'GridFloor', summary: 'Piso de grilla en perspectiva que avanza hacia vos.', background: 'linear-gradient(180deg, #0d0221, #3b0a6e 60%, #c2185b)', tone: 'dark',
    code: `<GridFloor\n  lineColor="#ff2bd6"\n  heightPercent={45}\n  speedSeconds={1.2}\n/>`,
    Demo: () => (<GridFloor heightPercent={55} />) },
  { family: 'neon', name: 'RetroSun', summary: 'Sol degradado con rayas, estilo synthwave. Sin rayas queda vaporwave.', background: '#1a0638', tone: 'dark',
    code: `<RetroSun sizeVw={14} isStriped />\n<RetroSun\n  colors={['#fffb96', '#ff71ce', '#b967ff']}\n  isStriped={false}\n/>`,
    Demo: () => (<Centered><div style={{ display: 'flex', gap: '3vw' }}><RetroSun sizeVw={13} /><RetroSun sizeVw={13} isStriped={false} colors={['#fffb96', '#ff71ce', '#b967ff']} /></div></Centered>) },
  { family: 'neon', name: 'Starfield', summary: 'Estrellas que titilan, dispuestas de forma estable.', background: '#0d0221', tone: 'dark',
    code: `<Starfield count={40} heightPercent={60} />`,
    Demo: () => (<Starfield count={50} heightPercent={90} />) },
  // ---- chrome
  { family: 'chrome', name: 'ChromeText', summary: 'Degradé metálico con un brillo que barre el texto.', background: 'radial-gradient(circle at 50% 40%, #e9f3ff, #9aa8ff)', tone: 'light',
    code: `<ChromeText>CHROME</ChromeText>`,
    Demo: () => (<Centered><ChromeText style={{ fontSize: '8vw' }}>CHROME</ChromeText></Centered>) },
  { family: 'chrome', name: 'ChromeRing', summary: 'Anillo cromado que gira lentamente.', background: 'radial-gradient(circle at 50% 40%, #e9f3ff, #9aa8ff)', tone: 'light',
    code: `<ChromeRing sizeVw={18} />\n<ChromeRing sizeVw={12} isReversed />`,
    Demo: () => (<Centered><div style={{ display: 'flex', gap: '3vw', alignItems: 'center' }}><div style={{ position: 'relative', width: '14vw', height: '14vw' }}><ChromeRing sizeVw={14} style={{ position: 'absolute', inset: 0 }} /></div><div style={{ position: 'relative', width: '9vw', height: '9vw' }}><ChromeRing sizeVw={9} isReversed style={{ position: 'absolute', inset: 0 }} /></div></div></Centered>) },
  { family: 'chrome', name: 'Sparkle', summary: 'Estrella de cuatro puntas que titila.', background: 'radial-gradient(circle at 50% 40%, #e9f3ff, #9aa8ff)', tone: 'light',
    code: `<Sparkle sizeVw={5} delay={0.4} />`,
    Demo: () => (<Centered><div style={{ display: 'flex', gap: '3vw', alignItems: 'center' }}><Sparkle sizeVw={6} /><Sparkle sizeVw={4} delay={0.7} /><Sparkle sizeVw={8} delay={1.4} /></div></Centered>) },
  // ---- glitch
  { family: 'glitch', name: 'GlitchText', summary: 'Texto dividido en canales blanco/rojo/cian cuyas rebanadas tiemblan.', background: '#050505', tone: 'dark',
    code: `<GlitchText style={{ fontSize: '9vw' }}>\n  GLITCH\n</GlitchText>`,
    Demo: () => (<Centered><GlitchText style={{ fontSize: '8vw' }}>GLITCH</GlitchText></Centered>) },
  { family: 'glitch', name: 'ScanlineOverlay', summary: 'Líneas de monitor CRT y barras que barren de arriba a abajo.', background: '#101820', tone: 'dark',
    code: `<div style={{ position: 'relative' }}>\n  {content}\n  <ScanlineOverlay tearCount={3} />\n</div>`,
    Demo: () => (<><Centered><span style={{ fontFamily: 'IBM Plex Mono, monospace', color: '#22e8ff', fontSize: '2.4vw' }}>SIGNAL_LOST // 0xDEADBEEF</span></Centered><ScanlineOverlay tearCount={3} /></>) },
  // ---- glass
  { family: 'glass', name: 'GlowBlobs', summary: 'Manchas de color difuminadas que vagan: el fondo que necesita el vidrio.', background: 'linear-gradient(135deg, #1b1442, #0d0b26)', tone: 'dark',
    code: `<GlowBlobs colors={['#ff4ecd', '#4d7cff', '#22e1c0']} />`,
    Demo: () => (<GlowBlobs />) },
  { family: 'glass', name: 'GlassPanel', summary: 'Panel de vidrio esmerilado con borde de luz.', background: 'linear-gradient(135deg, #1b1442, #0d0b26)', tone: 'dark',
    code: `<GlowBlobs />\n<GlassPanel style={{ padding: '2vw' }}>\n  Contenido\n</GlassPanel>`,
    Demo: () => (<><GlowBlobs /><Centered><GlassPanel style={{ padding: '2vw 3vw', fontSize: '2.4vw', fontWeight: 700 }}>Glassmorphism</GlassPanel></Centered></>) },
  // ---- pop
  { family: 'pop', name: 'BendayDots', summary: 'Trama de puntos de imprenta de cómic.', background: '#ffd400', tone: 'light',
    code: `<div style={{ position: 'relative' }}>\n  <BendayDots dotColor="#e4002b" />\n  {content}\n</div>`,
    Demo: () => (<><BendayDots /><Centered><PopText style={{ fontSize: '8vw' }}>POW!</PopText></Centered></>) },
  { family: 'pop', name: 'Starburst', summary: 'Explosión de cómic con contenido centrado.', background: '#ffd400', tone: 'light', scale: 0.9,
    code: `<Starburst sizeVw={26} spikes={24}>\n  <PopText>BAM!</PopText>\n</Starburst>`,
    Demo: () => (<><BendayDots /><Centered><Starburst sizeVw={26}><PopText style={{ fontSize: '5vw' }}>BAM!</PopText></Starburst></Centered></>) },
  { family: 'pop', name: 'PopText', summary: 'Letras de efecto de sonido: contorno grueso y sombra dura.', background: '#ffd400', tone: 'light',
    code: `<PopText isShaking>BOOM!</PopText>`,
    Demo: () => (<><BendayDots opacity={0.5} /><Centered><PopText isShaking style={{ fontSize: '9vw' }}>BOOM!</PopText></Centered></>) },
  // ---- risograph
  { family: 'risograph', name: 'RisoDots', summary: 'Parche de trama que se desvanece, impreso en multiplicación.', background: '#f1ead8', tone: 'light',
    code: `<RisoDots ink="#ff48b0" widthVw={24} heightVw={10} />\n<RisoDots ink="#2b59c3" isMirrored />`,
    Demo: () => (<Centered><div style={{ position: 'relative', width: '30vw', height: '12vw' }}><RisoDots ink="#ff48b0" widthVw={26} heightVw={10} style={{ position: 'absolute', left: 0, top: 0 }} /><RisoDots ink="#2b59c3" widthVw={22} heightVw={10} isMirrored style={{ position: 'absolute', right: 0, bottom: 0 }} /></div></Centered>) },
  { family: 'risograph', name: 'RisoLayer', summary: 'Una "tinta": multiplica con las de abajo y se desalinea apenas.', background: '#f1ead8', tone: 'light',
    code: `<RisoLayer style={{ left: '10vw', width: '14vw', height: '14vw', background: '#ff48b0', borderRadius: '50%' }}>\n  <span />\n</RisoLayer>\n<RisoLayer durationSeconds={4.4} isReversed style={{ background: '#2b59c3' }}>…</RisoLayer>`,
    Demo: () => (<Centered><div style={{ position: 'relative', width: '24vw', height: '14vw' }}><RisoLayer style={{ left: 0, top: 0, width: '14vw', height: '14vw', borderRadius: '50%', background: '#ff48b0' }}><span /></RisoLayer><RisoLayer durationSeconds={4.4} isReversed style={{ left: '8vw', top: '1vw', width: '15vw', height: '11vw', background: '#2b59c3' }}><span /></RisoLayer></div></Centered>) },
  { family: 'risograph', name: 'GrainOverlay', summary: 'Grano de papel sobre todo lo que tiene debajo.', background: '#f1ead8', tone: 'light',
    code: `<div style={{ position: 'relative' }}>\n  {content}\n  <GrainOverlay opacity={0.45} />\n</div>`,
    Demo: () => (<><Centered><span style={{ fontFamily: 'Rubik Mono One, sans-serif', fontSize: '5vw', color: '#2b59c3' }}>PAPEL</span></Centered><GrainOverlay /></>) },
  // ---- paper
  { family: 'paper', name: 'TornPaper', summary: 'Papel con bordes rotos y sombra de recorte.', background: '#cdb892', tone: 'light',
    code: `<TornPaper\n  color="#f6efe0"\n  edge="rough"\n  rotationDeg={-3}\n  isWobbling\n  style={{ width: '20vw', height: '12vw' }}\n>\n  Hola\n</TornPaper>`,
    Demo: () => (<Centered><div style={{ display: 'flex', gap: '2vw' }}><TornPaper isWobbling rotationDeg={-3} style={{ width: '17vw', height: '12vw' }}><span style={{ fontFamily: 'Permanent Marker, cursive', fontSize: '2.4vw' }}>Hola</span></TornPaper><TornPaper color="#ef7b9b" edge="straight" rotationDeg={4} style={{ width: '14vw', height: '12vw' }} /></div></Centered>) },
  { family: 'paper', name: 'Tape', summary: 'Tira de cinta adhesiva translúcida.', background: '#cdb892', tone: 'light',
    code: `<Tape rotationDeg={-6} style={{ position: 'absolute', top: 0 }} />`,
    Demo: () => (<Centered><div style={{ position: 'relative' }}><TornPaper style={{ width: '18vw', height: '11vw' }}><span style={{ fontFamily: 'Special Elite, serif', fontSize: '1.6vw' }}>Pegado con cinta</span></TornPaper><Tape rotationDeg={-6} style={{ position: 'absolute', top: '-1vw', left: '5vw' }} /></div></Centered>) },
  // ---- clay
  { family: 'clay', name: 'ClayBlob', summary: 'Forma de plastilina con luces internas que se aplasta al rebotar.', background: 'radial-gradient(circle at 30% 20%, #fde7d8, #f6c7b0)', tone: 'light',
    code: `<ClayBlob color="#f4a6c0" sizeVw={9} />\n<ClayBlob color="#7fd6c2" radius="2vw" bobSeconds={5} />`,
    Demo: () => (<Centered><div style={{ display: 'flex', gap: '3vw', alignItems: 'center' }}><ClayBlob color="#f4a6c0" sizeVw={9} /><ClayBlob color="#7fd6c2" sizeVw={8} radius="2vw" bobSeconds={5} tiltDeg={10} /><ClayBlob color="#ffd166" sizeVw={6} bobSeconds={3.4} /></div></Centered>) },
  { family: 'clay', name: 'ClayText', summary: 'Letras gruesas y extruidas.', background: 'radial-gradient(circle at 30% 20%, #fde7d8, #f6c7b0)', tone: 'light',
    code: `<ClayText>Clay 3D</ClayText>`,
    Demo: () => (<Centered><ClayText style={{ fontSize: '8vw' }}>Clay 3D</ClayText></Centered>) },
  // ---- brutal
  { family: 'brutal', name: 'BrutalCard', summary: 'Caja con borde grueso, sombra dura y relleno plano.', background: '#fff4d6', tone: 'light',
    code: `<BrutalCard background="#ff90e8" rotationDeg={-2}>\n  Sin filtros\n</BrutalCard>`,
    Demo: () => (<Centered><div style={{ display: 'flex', gap: '2.4vw' }}><BrutalCard rotationDeg={-2} style={{ fontSize: '2vw' }}>Sin filtros</BrutalCard><BrutalCard background="#7cf5d4" rotationDeg={2} style={{ fontSize: '2vw' }}>Sombras duras</BrutalCard></div></Centered>) },
  { family: 'brutal', name: 'TickerStrip', summary: 'Cinta negra con texto amarillo que corre sin parar.', background: '#fff4d6', tone: 'light',
    code: `<TickerStrip text="SIN FILTROS ✱ SOMBRAS DURAS" />`,
    Demo: () => (<Centered><div style={{ width: '100%' }}><TickerStrip text="SIN FILTROS ✱ SOMBRAS DURAS" /></div></Centered>) },
  // ---- pixel
  { family: 'pixel', name: 'PixelSprite', summary: 'Dibuja un bitmap definido como filas de texto. Trae corazón, fantasma y moneda.', background: '#1a1c2c', tone: 'dark',
    code: `<PixelSprite sprite={PIXEL_SPRITES.ghost} size="6vw" isHopping />\n\n// bitmap propio\n{ rows: ['.##.', '####'], palette: { '#': '#f00' } }`,
    Demo: () => (<Centered>{sprites}</Centered>) },
  { family: 'pixel', name: 'PixelGround', summary: 'Suelo de plataformas que se desplaza.', background: '#1a1c2c', tone: 'dark',
    code: `<PixelGround height="6vw" speedSeconds={1.2} />`,
    Demo: () => (<><Centered style={{ placeItems: 'start center', paddingTop: '4vw' }}>{sprites}</Centered><PixelGround height="6vw" /></>) },
  { family: 'pixel', name: 'Win95Window', summary: 'Ventana retro con barra de título azul.', background: 'linear-gradient(180deg, #b967ff, #ff71ce)', tone: 'dark',
    code: `<Win95Window title="aesthetic.exe">\n  Instalando nostalgia…\n</Win95Window>`,
    Demo: () => (<Centered><Win95Window style={{ width: '24vw' }}>Instalando nostalgia…</Win95Window></Centered>) },
  // ---- geometric
  { family: 'geometric', name: 'Squiggle', summary: 'Línea ondulada hecha a mano.', background: '#ffc7dd', tone: 'light',
    code: `<Squiggle color="#00b3a4" sizeVw={10} />`,
    Demo: () => (<Centered><Squiggle sizeVw={14} /></Centered>) },
  { family: 'geometric', name: 'ZigZag', summary: 'Zigzag grueso.', background: '#ffc7dd', tone: 'light',
    code: `<ZigZag sizeVw={12} color="#111" />`,
    Demo: () => (<Centered><ZigZag sizeVw={16} /></Centered>) },
  { family: 'geometric', name: 'ColumnGuides', summary: 'Líneas de columnas que dejan ver la grilla (Swiss).', background: '#f2f1ec', tone: 'light',
    code: `<ColumnGuides columns={12} />`,
    Demo: () => (<><ColumnGuides columns={12} color="rgb(0 0 0 / 0.18)" /><Centered><span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900, fontSize: '6vw', letterSpacing: '-0.05em', color: '#111' }}>Grilla</span></Centered></>) },
  // ---- isometric
  { family: 'isometric', name: 'IsoTowers', summary: 'Ciudad isométrica de torres dibujadas con tres polígonos.', background: 'linear-gradient(160deg, #1f2a44, #0f1626)', tone: 'dark',
    code: `<IsoTowers\n  heights={[[40, 90], [110, 50]]}\n  isBreathing\n/>`,
    Demo: () => (<IsoTowers />) },
  { family: 'isometric', name: 'LowPolyMesh', summary: 'Malla de triángulos con brillo por cara.', background: '#0b1a45', tone: 'dark',
    code: `<div style={{ position: 'relative' }}>\n  <LowPolyMesh />\n  {content}\n</div>`,
    Demo: () => (<LowPolyMesh />) },
  { family: 'isometric', name: 'DrawnPath', summary: 'Un trazo que se dibuja solo. Encadená varios con distinto delay.', background: '#fbfaf6', tone: 'light',
    code: `<svg viewBox="0 0 200 120">\n  <DrawnPath d="M20 100 H180" />\n  <DrawnPath d="M100 100 C 90 60, 110 40, 100 20" delay={0.6} />\n</svg>`,
    Demo: () => (<Replay everyMs={5000}><Centered><svg viewBox="0 0 200 120" style={{ width: '22vw' }}><DrawnPath d="M20 105 H180" /><DrawnPath d="M70 105 L80 75 H120 L130 105" delay={0.6} /><DrawnPath d="M100 75 C 90 50, 110 35, 100 15" delay={1.2} /><DrawnPath d="M100 40 C 120 30, 130 40, 122 50 C 115 52, 105 48, 100 40" delay={1.8} /></svg></Centered></Replay>) },
];

export function entriesOf(family: FamilyId): readonly CatalogEntry[] {
  return ENTRIES.filter((entry) => entry.family === family);
}
