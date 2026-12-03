import { motion } from 'motion/react';
import { useState } from 'react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { BdBullets, Toggle } from './parts/bdkafka';
import { C, Cell, PALETTE, THEME, useTick } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Kafka: política de retención',
  seccion: 'Kafka',
  steps: 3,
  transition: 'slide',
  notes: 'La política de retención decide cuánto tiempo queremos almacenar los datos/eventos. El valor predeterminado es 1 semana. Se puede configurar globalmente o por topic. Es una decisión empresarial: hay que analizar el factor de costo si necesitamos retener por largos períodos, y los factores de cumplimiento de regulaciones sobre datos personales (PII) o GDPR. Los botones cambian la retención en vivo: cada celda es un día de eventos.',
};

type Retention = '1' | '7' | '30' | 'inf';
const DAYS: Record<Retention, number> = { '1': 1, '7': 7, '30': 30, inf: Infinity };
const VISIBLE = 16;

const ITEMS = [
  { k: 'POR DEFECTO: 1 SEMANA', text: 'Configurable globalmente o por topic.' },
  { k: 'DECISIÓN EMPRESARIAL', text: 'Retener mucho tiempo cuesta: analizar el costo.', color: PALETTE.orange },
  { k: 'REGULACIONES', text: 'Datos personales (PII) y GDPR: ¿cuánto se puede guardar?', color: PALETTE.pink },
] as const;

export default function KafkaRetencion() {
  const step = useStep();
  const [retention, setRetention] = useState<Retention>('7');
  const tick = useTick(700);
  const today = 10 + tick;
  const keep = DAYS[retention];
  const firstVisible = Math.max(1, today - VISIBLE + 1);
  const days = Array.from({ length: today - firstVisible + 1 }, (_, index) => firstVisible + index);
  const kept = Math.min(today, keep);
  const cost = Math.min(100, (kept / 40) * 100);
  const isRisky = keep >= 30;
  return (
    <ThemedSlide theme={THEME} kicker="Apache Kafka" title="Política de retención" align="start">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.2vw', marginTop: '1vw' }}>
        <span style={{ fontFamily: C.mono, fontSize: '1vw', color: C.dim }}>retention =</span>
        <Toggle<Retention> options={[{ id: '1', label: '1 día' }, { id: '7', label: '1 semana (default)', color: PALETTE.green }, { id: '30', label: '1 mes', color: PALETTE.orange }, { id: 'inf', label: 'para siempre', color: PALETTE.pink }]} value={retention} onChange={setRetention} />
      </div>
      <div style={{ marginTop: '1.6vw' }}>
        <div style={{ fontFamily: C.mono, fontSize: '0.95vw', color: C.dim, marginBottom: '0.5vw' }}>topic pedidos · cada celda = un día de eventos · hoy = día {today}</div>
        <div style={{ display: 'flex', gap: '0.45vw', height: '3.4vw' }}>
          {days.map((day) => {
            const isDeleted = day <= today - keep;
            return (
              <div key={day} style={{ position: 'relative' }}>
                <Cell label={String(day)} color={isDeleted ? '#5a6275' : day === today ? C.accent : PALETTE.green} size="3.4vw" isFaded={isDeleted} isGlowing={day === today} />
              </div>
            );
          })}
        </div>
        <div style={{ display: 'flex', gap: '2vw', marginTop: '0.9vw', fontFamily: C.mono, fontSize: '1vw' }}>
          <span style={{ color: C.dim }}>▢ gris = borrado por retención (se haya leído o no)</span>
          <span>días guardados: <b style={{ color: C.accent }}>{kept}</b></span>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '2.5vw', marginTop: '1.6vw' }}>
        <BdBullets items={ITEMS} fontSize="1.15vw" gap="0.5vw" />
        <div>
          <motion.div initial={false} animate={{ opacity: step >= 2 ? 1 : 0.15 }}>
            <div style={{ fontFamily: C.mono, fontSize: '1vw', marginBottom: '0.4vw' }}>costo de almacenamiento</div>
            <div style={{ height: '1.2vw', borderRadius: 6, background: C.panel }}>
              <div style={{ width: `${cost}%`, height: '100%', borderRadius: 6, background: cost > 60 ? C.bad : cost > 25 ? PALETTE.orange : C.ok, transition: 'width 0.6s, background 0.6s' }} />
            </div>
            <div style={{ fontFamily: C.mono, fontSize: '0.9vw', color: C.dim, marginTop: '0.3vw' }}>{retention === 'inf' ? 'crece sin límite ↑' : `${kept} días × réplicas × volumen`}</div>
          </motion.div>
          <motion.div initial={false} animate={{ opacity: step >= 3 ? 1 : 0, y: step >= 3 ? 0 : 10 }} style={{ marginTop: '1.2vw', padding: '0.7vw 1vw', borderRadius: 8, border: `2px solid ${isRisky ? PALETTE.pink : C.ok}`, fontSize: '1.1vw' }}>
            {isRisky ? '⚠ ¿Datos personales guardados más de lo necesario? Revisar PII / GDPR.' : '✓ Retención corta: menos exposición de datos personales.'}
          </motion.div>
        </div>
      </div>
    </ThemedSlide>
  );
}
