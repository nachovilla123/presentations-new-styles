import { MaskWords, type SlideMeta } from '../../deck';
import { Marquee, ThemedChip, ThemedSlide } from '../../kit';

export const meta: SlideMeta = { title: 'Portada', seccion: 'Kafka', transition: 'fade' };

export default function Portada() {
  return (
    <ThemedSlide theme="isometric" kicker="Aprendiendo Kafka · práctica" title={<MaskWords text="Kafka, en movimiento" delay={0.3} accentFrom={1} />}>
      <p className="sub reveal mt-m" style={{ maxWidth: '44ch', fontFamily: 'var(--font-body)' }}>
        Los 14 conceptos que hay que conocer, animados: del log a los consumer groups, y cómo se conectan con los PRs #195 y #200.
      </p>
      <div className="chips reveal mt-m">
        <ThemedChip>Particiones</ThemedChip>
        <ThemedChip>Consumer groups</ThemedChip>
        <ThemedChip>Offsets y commits</ThemedChip>
        <ThemedChip>Autoevaluación</ThemedChip>
      </div>
      <div className="mt-l" style={{ opacity: 0.8 }}>
        <Marquee words={['topic', 'partition', 'offset', 'producer', 'consumer group', 'broker', 'commit', 'rebalance', 'lag']} />
      </div>
    </ThemedSlide>
  );
}
