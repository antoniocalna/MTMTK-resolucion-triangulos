import { ExerciseDiagramSpec } from '../data/sectionsData';
import {
  acosD,
  edgeLabelPos,
  fmtEs,
  layoutTriangleSVG,
  tanD,
} from '../math/triangleMath';

type LabelState = {
  text: string;
  kind: 'given' | 'solved' | 'unknown';
} | null;

function resolveLabel(
  given: string | undefined,
  solvedText: string,
  isUnknown: boolean,
  showSolution: boolean
): LabelState {
  if (given) return { text: given, kind: 'given' };
  if (showSolution) return { text: solvedText, kind: 'solved' };
  if (isUnknown) return { text: '?', kind: 'unknown' };
  return null;
}

function labelClass(kind: 'given' | 'solved' | 'unknown'): string {
  if (kind === 'solved') return 'fill-emerald-700 dark:fill-emerald-400 font-bold';
  if (kind === 'unknown') return 'fill-amber-700 dark:fill-amber-300 font-bold';
  return 'fill-stone-800 dark:fill-slate-200 font-semibold';
}

function angleInwardPos(
  vertex: { x: number; y: number },
  other1: { x: number; y: number },
  other2: { x: number; y: number },
  dist: number
) {
  const dx1 = other1.x - vertex.x;
  const dy1 = other1.y - vertex.y;
  const l1 = Math.hypot(dx1, dy1) || 1;
  const dx2 = other2.x - vertex.x;
  const dy2 = other2.y - vertex.y;
  const l2 = Math.hypot(dx2, dy2) || 1;
  const bx = dx1 / l1 + dx2 / l2;
  const by = dy1 / l1 + dy2 / l2;
  const bl = Math.hypot(bx, by) || 1;
  return {
    x: vertex.x + (bx / bl) * dist,
    y: vertex.y + (by / bl) * dist,
  };
}

export function TriangleDiagram({
  spec,
  showSolution,
}: {
  spec: ExerciseDiagramSpec;
  showSolution: boolean;
}) {
  const w = 320;
  const h = 205;

  if (spec.kind === 'right') {
    const pA = { x: 76, y: 158 };
    const pB = { x: 256, y: 158 };
    const pC = { x: 76, y: 38 };

    const lblA = resolveLabel(
      spec.aGiven,
      `${fmtEs(spec.a, 2)} ${spec.unit}`,
      spec.unknownKey === 'a',
      showSolution
    );
    const lblB = resolveLabel(
      spec.bGiven,
      `${fmtEs(spec.b, 2)} ${spec.unit}`,
      spec.unknownKey === 'b',
      showSolution
    );
    const lblC = resolveLabel(
      spec.cGiven,
      `${fmtEs(spec.c, 2)} ${spec.unit}`,
      spec.unknownKey === 'c',
      showSolution
    );
    const lblAngB = resolveLabel(
      spec.angleBGiven,
      `${fmtEs(spec.B, 1)}°`,
      spec.unknownKey === 'B',
      showSolution
    );
    const lblAngC = resolveLabel(
      spec.angleCGiven,
      `${fmtEs(spec.C, 1)}°`,
      spec.unknownKey === 'C',
      showSolution
    );

    const sideStroke = (key: 'a' | 'b' | 'c', defaultClass: string) => {
      if (spec.unknownKey === key) {
        return showSolution
          ? 'stroke-emerald-600 dark:stroke-emerald-400'
          : 'stroke-amber-600 dark:stroke-amber-400';
      }
      return defaultClass;
    };

    return (
      <div className="space-y-2">
        <svg
          viewBox={`0 0 ${w} ${h}`}
          className="w-full h-auto max-h-[205px] select-none"
          role="img"
          aria-label="Esquema del triángulo rectángulo"
        >
          <polygon
            points={`${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y}`}
            className="fill-[#1c2b8c]/[0.07] dark:fill-[#7c94ff]/[0.14]"
          />
          <path
            d={`M ${pA.x} ${pA.y - 12} L ${pA.x + 12} ${pA.y - 12} L ${pA.x + 12} ${pA.y}`}
            fill="none"
            className="stroke-[#1c2b8c] dark:stroke-[#9cb0ff]"
            strokeWidth="1.5"
          />
          <line
            x1={pA.x}
            y1={pA.y}
            x2={pB.x}
            y2={pB.y}
            className={sideStroke('c', 'stroke-stone-700 dark:stroke-slate-300')}
            strokeWidth={spec.unknownKey === 'c' ? 2.6 : 2}
          />
          <line
            x1={pA.x}
            y1={pA.y}
            x2={pC.x}
            y2={pC.y}
            className={sideStroke('b', 'stroke-stone-700 dark:stroke-slate-300')}
            strokeWidth={spec.unknownKey === 'b' ? 2.6 : 2}
          />
          <line
            x1={pB.x}
            y1={pB.y}
            x2={pC.x}
            y2={pC.y}
            className={sideStroke('a', 'stroke-[#1c2b8c] dark:stroke-[#7c94ff]')}
            strokeWidth={spec.unknownKey === 'a' ? 2.8 : 2.2}
          />

          <text x={pA.x - 10} y={pA.y + 13} textAnchor="middle" className="fill-stone-800 dark:fill-slate-200 text-[11px] font-bold">
            A
          </text>
          <text x={pB.x + 11} y={pB.y + 13} textAnchor="middle" className="fill-stone-800 dark:fill-slate-200 text-[11px] font-bold">
            B
          </text>
          <text x={pC.x - 10} y={pC.y - 7} textAnchor="middle" className="fill-stone-800 dark:fill-slate-200 text-[11px] font-bold">
            C
          </text>

          {lblB && (
            <text
              x={pA.x - 10}
              y={(pA.y + pC.y) / 2 + 4}
              textAnchor="end"
              className={`font-mono-math text-[11px] ${labelClass(lblB.kind)}`}
            >
              {lblB.text}
            </text>
          )}
          {lblC && (
            <text
              x={(pA.x + pB.x) / 2}
              y={pA.y + 19}
              textAnchor="middle"
              className={`font-mono-math text-[11px] ${labelClass(lblC.kind)}`}
            >
              {lblC.text}
            </text>
          )}
          {lblA && (
            <text
              x={(pB.x + pC.x) / 2 + 12}
              y={(pB.y + pC.y) / 2 - 8}
              textAnchor="start"
              className={`font-mono-math text-[11px] ${labelClass(lblA.kind)}`}
            >
              {lblA.text}
            </text>
          )}

          {lblAngB && (
            <text
              x={pB.x - 24}
              y={pB.y - 8}
              textAnchor="end"
              className={`font-mono-math text-[10.5px] ${labelClass(lblAngB.kind)}`}
            >
              {lblAngB.text}
            </text>
          )}
          {lblAngC && (
            <text
              x={pC.x + 13}
              y={pC.y + 24}
              textAnchor="start"
              className={`font-mono-math text-[10.5px] ${labelClass(lblAngC.kind)}`}
            >
              {lblAngC.text}
            </text>
          )}
        </svg>
        {showSolution && spec.extraSolved && (
          <div className="rounded-lg bg-emerald-50/90 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/60 px-3 py-1.5 text-center font-mono-math text-[11.5px] font-semibold text-emerald-800 dark:text-emerald-300">
            {spec.extraSolved}
          </div>
        )}
      </div>
    );
  }

  if (spec.kind === 'oblique') {
    const B = acosD((spec.a * spec.a + spec.c * spec.c - spec.b * spec.b) / (2 * spec.a * spec.c));
    const C = 180 - spec.A - B;

    const { pA, pB, pC } = layoutTriangleSVG(spec.a, spec.b, spec.c, spec.A, w, h, 58, 32, 36);
    const lblPosA = edgeLabelPos(pB, pC, pA, 16);
    const lblPosB = edgeLabelPos(pA, pC, pB, 16);
    const lblPosC = edgeLabelPos(pA, pB, pC, 17);

    const angPosA = angleInwardPos(pA, pB, pC, 24);
    const angPosB = angleInwardPos(pB, pA, pC, 24);
    const angPosC = angleInwardPos(pC, pA, pB, 22);

    const revealDims = showSolution && !spec.onlyExtraSolved;

    const sideA = resolveLabel(
      spec.aGiven,
      `${fmtEs(spec.a, 2)} ${spec.unit}`,
      spec.highlightSide === 'a',
      revealDims
    );
    const sideB = resolveLabel(
      spec.bGiven,
      `${fmtEs(spec.b, 2)} ${spec.unit}`,
      spec.highlightSide === 'b',
      revealDims
    );
    const sideC = resolveLabel(
      spec.cGiven,
      `${fmtEs(spec.c, 2)} ${spec.unit}`,
      spec.highlightSide === 'c',
      revealDims
    );

    const angA = resolveLabel(
      spec.AGiven,
      `${fmtEs(spec.A, 1)}°`,
      spec.highlightAngle === 'A',
      revealDims
    );
    const angB = resolveLabel(
      spec.BGiven,
      `${fmtEs(B, 1)}°`,
      spec.highlightAngle === 'B',
      revealDims
    );
    const angC = resolveLabel(
      spec.CGiven,
      `${fmtEs(C, 1)}°`,
      spec.highlightAngle === 'C',
      revealDims
    );

    const sideStroke = (key: 'a' | 'b' | 'c', defaultClass: string) => {
      if (spec.highlightSide === key) {
        return showSolution
          ? 'stroke-emerald-600 dark:stroke-emerald-400'
          : 'stroke-amber-600 dark:stroke-amber-400';
      }
      return defaultClass;
    };

    return (
      <div className="space-y-2">
        <svg
          viewBox={`0 0 ${w} ${h}`}
          className="w-full h-auto max-h-[205px] select-none"
          role="img"
          aria-label="Esquema del triángulo"
        >
          <polygon
            points={`${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y}`}
            className="fill-[#1c2b8c]/[0.07] dark:fill-[#7c94ff]/[0.14]"
          />
          <line
            x1={pB.x}
            y1={pB.y}
            x2={pC.x}
            y2={pC.y}
            className={sideStroke('a', 'stroke-[#1c2b8c] dark:stroke-[#7c94ff]')}
            strokeWidth={spec.highlightSide === 'a' ? 2.6 : 2}
          />
          <line
            x1={pA.x}
            y1={pA.y}
            x2={pC.x}
            y2={pC.y}
            className={sideStroke('b', 'stroke-stone-700 dark:stroke-slate-300')}
            strokeWidth={spec.highlightSide === 'b' ? 2.6 : 2}
          />
          <line
            x1={pA.x}
            y1={pA.y}
            x2={pB.x}
            y2={pB.y}
            className={sideStroke('c', 'stroke-stone-700 dark:stroke-slate-300')}
            strokeWidth={spec.highlightSide === 'c' ? 2.6 : 2}
          />

          <circle cx={pA.x} cy={pA.y} r="3.5" className="fill-[#1c2b8c] dark:fill-[#9cb0ff]" />
          <circle cx={pB.x} cy={pB.y} r="3.5" className="fill-[#1c2b8c] dark:fill-[#9cb0ff]" />
          <circle cx={pC.x} cy={pC.y} r="3.5" className="fill-[#1c2b8c] dark:fill-[#9cb0ff]" />

          <text x={pA.x - 10} y={pA.y + 13} textAnchor="middle" className="fill-stone-800 dark:fill-slate-200 text-[10.5px] font-bold">
            A
          </text>
          <text x={pB.x + 10} y={pB.y + 13} textAnchor="middle" className="fill-stone-800 dark:fill-slate-200 text-[10.5px] font-bold">
            B
          </text>
          <text x={pC.x} y={pC.y - 10} textAnchor="middle" className="fill-stone-800 dark:fill-slate-200 text-[10.5px] font-bold">
            C
          </text>

          {sideA && (
            <text
              x={lblPosA.x}
              y={lblPosA.y}
              textAnchor="middle"
              className={`font-mono-math text-[10.5px] ${labelClass(sideA.kind)}`}
            >
              {sideA.text}
            </text>
          )}
          {sideB && (
            <text
              x={lblPosB.x}
              y={lblPosB.y}
              textAnchor="middle"
              className={`font-mono-math text-[10.5px] ${labelClass(sideB.kind)}`}
            >
              {sideB.text}
            </text>
          )}
          {sideC && (
            <text
              x={lblPosC.x}
              y={lblPosC.y}
              textAnchor="middle"
              className={`font-mono-math text-[10.5px] ${labelClass(sideC.kind)}`}
            >
              {sideC.text}
            </text>
          )}

          {angA && (
            <text
              x={angPosA.x}
              y={angPosA.y + 3}
              textAnchor="middle"
              className={`font-mono-math text-[9.5px] ${labelClass(angA.kind)}`}
            >
              {angA.text}
            </text>
          )}
          {angB && (
            <text
              x={angPosB.x}
              y={angPosB.y + 3}
              textAnchor="middle"
              className={`font-mono-math text-[9.5px] ${labelClass(angB.kind)}`}
            >
              {angB.text}
            </text>
          )}
          {angC && (
            <text
              x={angPosC.x}
              y={angPosC.y + 3}
              textAnchor="middle"
              className={`font-mono-math text-[9.5px] ${labelClass(angC.kind)}`}
            >
              {angC.text}
            </text>
          )}
        </svg>
        {showSolution && spec.extraSolved && (
          <div className="rounded-lg bg-emerald-50/90 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/60 px-3 py-1.5 text-center font-mono-math text-[11.5px] font-semibold text-emerald-800 dark:text-emerald-300">
            {spec.extraSolved}
          </div>
        )}
      </div>
    );
  }

  // Double tangent mini diagram
  const gY = 148;
  const tA = tanD(spec.alphaDeg);
  const tB = tanD(spec.betaDeg);
  const topY = 32;
  let pA: { x: number; y: number };
  let pB: { x: number; y: number };
  let pBase: { x: number; y: number };

  if (spec.mode === 'same') {
    pA = { x: 34, y: gY };
    pBase = { x: 242, y: gY };
    const ratio = tA / Math.max(tB, tA + 0.1);
    pB = { x: pBase.x - (pBase.x - pA.x) * ratio, y: gY };
  } else {
    pA = { x: 32, y: gY };
    pB = { x: 288, y: gY };
    const frac = (1 / tA) / (1 / tA + 1 / tB);
    pBase = { x: pA.x + (pB.x - pA.x) * frac, y: gY };
  }
  const pTop = { x: pBase.x, y: topY };

  const lblD = resolveLabel(
    spec.dGiven ? `d = ${spec.dGiven}` : undefined,
    `d = ${fmtEs(spec.d, 2)} ${spec.unit}`,
    spec.unknownKey === 'd',
    showSolution
  );
  const lblH = resolveLabel(
    spec.hGiven ? `h = ${spec.hGiven}` : undefined,
    `h = ${fmtEs(spec.h, 2)} ${spec.unit}`,
    spec.unknownKey === 'h',
    showSolution
  );
  const lblX =
    spec.mode === 'same'
      ? resolveLabel(
          spec.xGiven ? `x = ${spec.xGiven}` : undefined,
          spec.x !== undefined ? `x = ${fmtEs(spec.x, 2)} ${spec.unit}` : '',
          spec.unknownKey === 'x',
          showSolution && spec.x !== undefined
        )
      : null;

  return (
    <div className="space-y-2">
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full h-auto max-h-[205px] select-none"
        role="img"
        aria-label="Esquema del método de la doble tangente"
      >
        <line x1="16" y1={gY} x2={w - 16} y2={gY} className="stroke-stone-400 dark:stroke-slate-600" strokeWidth="1.6" />
        <polygon
          points={`${pA.x},${pA.y} ${pBase.x},${pBase.y} ${pTop.x},${pTop.y}`}
          className="fill-[#1c2b8c]/[0.07] dark:fill-[#7c94ff]/[0.14]"
        />
        {spec.mode === 'opposite' && (
          <polygon
            points={`${pB.x},${pB.y} ${pBase.x},${pBase.y} ${pTop.x},${pTop.y}`}
            className="fill-[#1c2b8c]/[0.05] dark:fill-[#7c94ff]/[0.1]"
          />
        )}
        <line x1={pBase.x} y1={pBase.y} x2={pTop.x} y2={pTop.y} className="stroke-[#1c2b8c] dark:stroke-[#9cb0ff]" strokeWidth="3.5" strokeLinecap="round" />
        <line x1={pA.x} y1={pA.y} x2={pTop.x} y2={pTop.y} className="stroke-[#1c2b8c] dark:stroke-[#7c94ff]" strokeWidth="1.9" />
        <line x1={pB.x} y1={pB.y} x2={pTop.x} y2={pTop.y} className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.9" />

        <circle cx={pA.x} cy={pA.y} r="3.5" className="fill-[#1c2b8c] dark:fill-[#9cb0ff]" />
        <circle cx={pB.x} cy={pB.y} r="3.5" className="fill-amber-600 dark:fill-amber-400" />

        {/* Given angles */}
        <text x={pA.x + 14} y={gY - 6} className="fill-stone-800 dark:fill-slate-200 font-mono-math text-[10px] font-semibold">
          {spec.alphaGiven}
        </text>
        <text
          x={spec.mode === 'same' ? pB.x + 14 : pB.x - 14}
          y={gY - 6}
          textAnchor={spec.mode === 'same' ? 'start' : 'end'}
          className="fill-stone-800 dark:fill-slate-200 font-mono-math text-[10px] font-semibold"
        >
          {spec.betaGiven}
        </text>

        {/* Height h */}
        {lblH && (
          <text
            x={pBase.x + 8}
            y={(pTop.y + gY) / 2 + 4}
            textAnchor="start"
            className={`font-mono-math text-[10.5px] ${labelClass(lblH.kind)}`}
          >
            {lblH.text}
          </text>
        )}

        {/* Horizontal segments */}
        {spec.mode === 'same' ? (
          <>
            {lblD && (
              <text
                x={(pA.x + pB.x) / 2}
                y={gY + 20}
                textAnchor="middle"
                className={`font-mono-math text-[10.5px] ${labelClass(lblD.kind)}`}
              >
                {lblD.text}
              </text>
            )}
            {lblX && (
              <text
                x={(pB.x + pBase.x) / 2}
                y={gY + 34}
                textAnchor="middle"
                className={`font-mono-math text-[10px] ${labelClass(lblX.kind)}`}
              >
                {lblX.text}
              </text>
            )}
          </>
        ) : (
          <>
            {showSolution && spec.x1 !== undefined && spec.x2 !== undefined ? (
              <>
                <text
                  x={(pA.x + pBase.x) / 2}
                  y={gY + 16}
                  textAnchor="middle"
                  className="fill-emerald-700 dark:fill-emerald-400 font-mono-math text-[9.5px] font-bold"
                >
                  x₁ = {fmtEs(spec.x1, 1)} {spec.unit}
                </text>
                <text
                  x={(pBase.x + pB.x) / 2}
                  y={gY + 16}
                  textAnchor="middle"
                  className="fill-emerald-700 dark:fill-emerald-400 font-mono-math text-[9.5px] font-bold"
                >
                  x₂ = {fmtEs(spec.x2, 1)} {spec.unit}
                </text>
              </>
            ) : (
              spec.unknownKey === 'x1' && (
                <text
                  x={(pA.x + pBase.x) / 2}
                  y={gY + 16}
                  textAnchor="middle"
                  className="fill-amber-700 dark:fill-amber-300 font-mono-math text-[10px] font-bold"
                >
                  x₁ = ?
                </text>
              )
            )}
            {lblD && (
              <text
                x={(pA.x + pB.x) / 2}
                y={showSolution || spec.unknownKey === 'x1' ? gY + 34 : gY + 22}
                textAnchor="middle"
                className={`font-mono-math text-[10.5px] ${labelClass(lblD.kind)}`}
              >
                {lblD.text}
              </text>
            )}
          </>
        )}
      </svg>
      {showSolution && spec.extraSolved && (
        <div className="rounded-lg bg-emerald-50/90 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/60 px-3 py-1.5 text-center font-mono-math text-[11.5px] font-semibold text-emerald-800 dark:text-emerald-300">
          {spec.extraSolved}
        </div>
      )}
    </div>
  );
}
