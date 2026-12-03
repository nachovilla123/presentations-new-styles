import { motion } from 'motion/react';
import { Step, useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, PALETTE, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'gRPC: un archivo .proto',
  seccion: 'Integración · APIs',
  steps: 3,
  transition: 'slide',
  notes: 'Ejemplo simplificado del AddressBook de la documentación de Protobuf (el original también define un enum PhoneType y un message AddressBook con repeated Person people). Los modificadores required/optional son de la sintaxis proto2; en proto3 todos los campos son opcionales y required no existe. Cada campo lleva un número (= 1, = 2…): es lo que viaja en binario en lugar del nombre.',
};

const LINES: readonly { text: string; tag?: 'required' | 'optional' | 'repeated' }[] = [
  { text: 'syntax = "proto2";' },
  { text: '' },
  { text: 'message Person {' },
  { text: '  required string name = 1;', tag: 'required' },
  { text: '  required int32 id = 2;', tag: 'required' },
  { text: '  optional string email = 3;', tag: 'optional' },
  { text: '' },
  { text: '  message PhoneNumber {' },
  { text: '    required string number = 1;', tag: 'required' },
  { text: '    optional string type = 2 [default = "HOME"];', tag: 'optional' },
  { text: '  }' },
  { text: '  repeated PhoneNumber phones = 4;', tag: 'repeated' },
  { text: '}' },
];

const MODIFIERS = [
  { tag: 'required', color: PALETTE.pink, body: 'Es obligatorio asignarle un valor al campo.' },
  { tag: 'optional', color: PALETTE.blue, body: 'Se puede indicar un valor, pero no es necesario.' },
  { tag: 'repeated', color: PALETTE.green, body: 'El campo puede repetirse un número indefinido de veces (incluso ninguna).' },
] as const;

export default function GrpcProto() {
  const step = useStep();
  const active = step > 0 ? MODIFIERS[step - 1] : null;
  return (
    <ThemedSlide theme={THEME} kicker="gRPC · Protobuf" title="El contrato: un archivo .proto" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr', gap: '2.5vw', marginTop: '1.4vw', alignItems: 'start' }}>
        <div className="code-panel">
          <div className="code-bar">
            <i className="dot d1" />
            <i className="dot d2" />
            <i className="dot d3" />
            <span className="path">addressbook.proto</span>
          </div>
          <pre className="code" style={{ fontSize: '1.1vw' }}>
            {LINES.map((line, index) => {
              const isOn = active !== null && line.tag === active.tag;
              return (
                <motion.span
                  key={index}
                  initial={false}
                  animate={{ backgroundColor: isOn ? `${active.color}33` : 'rgba(0,0,0,0)', opacity: active && !isOn && line.tag ? 0.45 : 1 }}
                  style={{ display: 'block', borderRadius: 4, color: isOn ? active.color : undefined }}
                >
                  {line.text || ' '}
                </motion.span>
              );
            })}
          </pre>
        </div>
        <div style={{ display: 'grid', gap: '1vw' }}>
          {MODIFIERS.map((modifier, index) => (
            <Step key={modifier.tag} at={index + 1} effect="right" isDimmedWhenPast>
              <div style={{ padding: '0.9vw 1.1vw', borderRadius: 10, borderLeft: `5px solid ${modifier.color}`, background: C.panel }}>
                <div style={{ fontFamily: C.mono, fontWeight: 700, fontSize: '1.4vw', color: modifier.color }}>{modifier.tag}</div>
                <div style={{ fontSize: '1.3vw', lineHeight: 1.35, marginTop: '0.3vw' }}>{modifier.body}</div>
              </div>
            </Step>
          ))}
        </div>
      </div>
    </ThemedSlide>
  );
}
