import {
  acosD,
  asinD,
  atanD,
  cosD,
  fmtClean,
  fmtEs,
  sinD,
  tanD,
} from '../math/triangleMath';

export type SectionId =
  | 'rectangulos'
  | 'seno'
  | 'coseno'
  | 'doble-tangente'
  | 'problemas';

export type Difficulty = 'basico' | 'intermedio' | 'avanzado';

export interface WorkedStep {
  label: string;
  explanation: string;
  formulaTex: string;
}

export interface SectionTheory {
  summary: string;
  keyFormulas: { title: string; tex: string }[];
  whenToUse: string;
  exampleTitle: string;
  examplePrompt: string;
  exampleDiagram: ExerciseDiagramSpec;
  exampleSteps: WorkedStep[];
  exampleConclusion: string;
}

export type ExerciseDiagramSpec =
  | {
      kind: 'right';
      unit: string;
      a: number;
      b: number;
      c: number;
      B: number;
      C: number;
      aGiven?: string;
      bGiven?: string;
      cGiven?: string;
      angleBGiven?: string;
      angleCGiven?: string;
      unknownKey?: 'a' | 'b' | 'c' | 'B' | 'C';
      extraSolved?: string;
    }
  | {
      kind: 'oblique';
      unit: string;
      a: number;
      b: number;
      c: number;
      A: number;
      aGiven?: string;
      bGiven?: string;
      cGiven?: string;
      AGiven?: string;
      BGiven?: string;
      CGiven?: string;
      highlightSide?: 'a' | 'b' | 'c';
      highlightAngle?: 'A' | 'B' | 'C';
      onlyExtraSolved?: boolean;
      extraSolved?: string;
    }
  | {
      kind: 'double-tangent';
      mode: 'same' | 'opposite';
      unit: string;
      alphaDeg: number;
      betaDeg: number;
      d: number;
      h: number;
      x?: number;
      x1?: number;
      x2?: number;
      dGiven?: string;
      hGiven?: string;
      xGiven?: string;
      alphaGiven: string;
      betaGiven: string;
      unknownKey?: 'h' | 'd' | 'x' | 'x1';
      extraSolved?: string;
    };

export interface ExerciseItem {
  id: string;
  title: string;
  difficulty: Difficulty;
  statement: string;
  statementTex?: string;
  questionLabel: string;
  unit: string;
  answer: number;
  tolerance: number;
  hint: string;
  diagram: ExerciseDiagramSpec;
  steps: WorkedStep[];
}

export interface SectionMeta {
  id: SectionId;
  number: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  theory: SectionTheory;
}

export const SECTIONS: SectionMeta[] = [
  {
    id: 'rectangulos',
    number: '01',
    shortTitle: 'Triángulo rectángulo',
    title: 'Triángulos rectángulos',
    subtitle: 'Razones trigonométricas y teorema de Pitágoras',
    theory: {
      summary:
        'Resolver un triángulo rectángulo consiste en hallar sus tres lados y sus tres ángulos a partir de dos datos (siempre que al menos uno sea un lado). El ángulo recto mide 90° y los dos agudos son complementarios.',
      keyFormulas: [
        {
          title: 'Seno, coseno y tangente',
          tex: '\\operatorname{sen} B = \\dfrac{b}{a}, \\qquad \\cos B = \\dfrac{c}{a}, \\qquad \\operatorname{tg} B = \\dfrac{b}{c}',
        },
        {
          title: 'Teorema de Pitágoras y ángulos',
          tex: 'a = \\sqrt{b^2 + c^2}, \\qquad B + C = 90^\\circ',
        },
      ],
      whenToUse:
        'Aplica directamente estas razones siempre que el triángulo tenga un ángulo de 90°. Para hallar un ángulo conocido el valor de su razón, usa la función inversa (arcsen, arccos o arctg).',
      exampleTitle: 'Ejemplo resuelto: hipotenusa y un ángulo agudo',
      examplePrompt:
        'En un triángulo rectángulo en A, la hipotenusa mide a = 14 cm y el ángulo B = 35°. Calcula los catetos b, c y el ángulo C.',
      exampleDiagram: {
        kind: 'right',
        unit: 'cm',
        a: 14,
        b: 14 * sinD(35),
        c: 14 * cosD(35),
        B: 35,
        C: 55,
        aGiven: '14 cm',
        angleBGiven: '35°',
      },
      exampleSteps: [
        {
          label: 'Paso 1 · Ángulo agudo restante',
          explanation: 'Los ángulos agudos de un triángulo rectángulo suman 90°.',
          formulaTex: 'C = 90^\\circ - 35^\\circ = 55^\\circ',
        },
        {
          label: 'Paso 2 · Cateto opuesto b',
          explanation: 'Relacionamos el cateto opuesto con la hipotenusa mediante el seno.',
          formulaTex: '\\operatorname{sen} 35^\\circ = \\dfrac{b}{14} \\implies b = 14 \\cdot \\operatorname{sen} 35^\\circ \\approx 8{,}03\\text{ cm}',
        },
        {
          label: 'Paso 3 · Cateto contiguo c',
          explanation: 'Relacionamos el cateto contiguo con la hipotenusa mediante el coseno.',
          formulaTex: '\\cos 35^\\circ = \\dfrac{c}{14} \\implies c = 14 \\cdot \\cos 35^\\circ \\approx 11{,}47\\text{ cm}',
        },
      ],
      exampleConclusion: 'Solución: b ≈ 8,03 cm, c ≈ 11,47 cm y C = 55°.',
    },
  },
  {
    id: 'seno',
    number: '02',
    shortTitle: 'Teorema del seno',
    title: 'Teorema del seno',
    subtitle: 'Proporcionalidad entre lados y senos de ángulos opuestos',
    theory: {
      summary:
        'En cualquier triángulo, los lados son proporcionales a los senos de sus ángulos opuestos. Además, esa razón constante coincide con el diámetro 2R de la circunferencia circunscrita.',
      keyFormulas: [
        {
          title: 'Enunciado del teorema',
          tex: '\\dfrac{a}{\\operatorname{sen} A} = \\dfrac{b}{\\operatorname{sen} B} = \\dfrac{c}{\\operatorname{sen} C} = 2R',
        },
        {
          title: 'Suma de ángulos interiores',
          tex: 'A + B + C = 180^\\circ',
        },
      ],
      whenToUse:
        'Ideal cuando conoces un lado y su ángulo opuesto junto con otro ángulo (caso AAL) o junto con otro lado (caso LLA, que puede originar 0, 1 o 2 triángulos distintos).',
      exampleTitle: 'Ejemplo resuelto: dos ángulos y un lado (AAL)',
      examplePrompt:
        'Un triángulo tiene lado a = 12 m, ángulo A = 48° y ángulo B = 67°. Calcula la longitud del lado b.',
      exampleDiagram: {
        kind: 'oblique',
        unit: 'm',
        a: 12,
        b: (12 * sinD(67)) / sinD(48),
        c: (12 * sinD(65)) / sinD(48),
        A: 48,
        aGiven: '12 m',
        AGiven: '48°',
        BGiven: '67°',
        highlightSide: 'b',
      },
      exampleSteps: [
        {
          label: 'Paso 1 · Plantear la proporción',
          explanation: 'Elegimos las dos razones que relacionan los datos conocidos con la incógnita b.',
          formulaTex: '\\dfrac{a}{\\operatorname{sen} A} = \\dfrac{b}{\\operatorname{sen} B} \\implies \\dfrac{12}{\\operatorname{sen} 48^\\circ} = \\dfrac{b}{\\operatorname{sen} 67^\\circ}',
        },
        {
          label: 'Paso 2 · Despejar el lado b',
          explanation: 'Multiplicamos en cruz y aislamos b.',
          formulaTex: 'b = \\dfrac{12 \\cdot \\operatorname{sen} 67^\\circ}{\\operatorname{sen} 48^\\circ} \\approx \\dfrac{12 \\cdot 0{,}9205}{0{,}7431} \\approx 14{,}86\\text{ m}',
        },
        {
          label: 'Paso 3 · Completar si se pide el tercer lado',
          explanation: 'El tercer ángulo es C = 180° − 48° − 67° = 65° y permitiría hallar c de igual modo.',
          formulaTex: 'c = \\dfrac{12 \\cdot \\operatorname{sen} 65^\\circ}{\\operatorname{sen} 48^\\circ} \\approx 14{,}64\\text{ m}',
        },
      ],
      exampleConclusion: 'Solución: b ≈ 14,86 m (y c ≈ 14,64 m, C = 65°).',
    },
  },
  {
    id: 'coseno',
    number: '03',
    shortTitle: 'Teorema del coseno',
    title: 'Teorema del coseno',
    subtitle: 'Generalización del teorema de Pitágoras a cualquier triángulo',
    theory: {
      summary:
        'El cuadrado de un lado es igual a la suma de los cuadrados de los otros dos menos el doble producto de ambos por el coseno del ángulo que forman. Cuando el ángulo es de 90°, cos 90° = 0 y se recupera Pitágoras.',
      keyFormulas: [
        {
          title: 'Para hallar un lado (caso LAL)',
          tex: 'a^2 = b^2 + c^2 - 2bc\\cos A \\implies a = \\sqrt{b^2 + c^2 - 2bc\\cos A}',
        },
        {
          title: 'Para hallar un ángulo (caso LLL)',
          tex: '\\cos A = \\dfrac{b^2 + c^2 - a^2}{2bc}',
        },
      ],
      whenToUse:
        'Imprescindible cuando conoces dos lados y el ángulo comprendido entre ellos (LAL) o cuando dispones de los tres lados (LLL) y buscas un ángulo sin ambigüedad de cuadrante.',
      exampleTitle: 'Ejemplo resuelto: dos lados y ángulo comprendido (LAL)',
      examplePrompt:
        'Dados los lados b = 9 cm, c = 13 cm y el ángulo comprendido A = 52°, determina el lado a.',
      exampleDiagram: {
        kind: 'oblique',
        unit: 'cm',
        a: Math.sqrt(9 ** 2 + 13 ** 2 - 2 * 9 * 13 * cosD(52)),
        b: 9,
        c: 13,
        A: 52,
        bGiven: '9 cm',
        cGiven: '13 cm',
        AGiven: '52°',
        highlightSide: 'a',
      },
      exampleSteps: [
        {
          label: 'Paso 1 · Sustituir en la fórmula del coseno',
          explanation: 'Aplicamos directamente el teorema del coseno para el lado a.',
          formulaTex: 'a^2 = 9^2 + 13^2 - 2 \\cdot 9 \\cdot 13 \\cdot \\cos 52^\\circ',
        },
        {
          label: 'Paso 2 · Operar los términos',
          explanation: 'Calculamos los cuadrados y el producto con el coseno.',
          formulaTex: 'a^2 = 81 + 169 - 234 \\cdot 0{,}6157 \\approx 250 - 144{,}07 = 105{,}93',
        },
        {
          label: 'Paso 3 · Extraer la raíz cuadrada',
          explanation: 'Tomamos la raíz positiva para obtener la longitud del lado.',
          formulaTex: 'a = \\sqrt{105{,}93} \\approx 10{,}29\\text{ cm}',
        },
      ],
      exampleConclusion: 'Solución: el lado opuesto mide a ≈ 10,29 cm.',
    },
  },
  {
    id: 'doble-tangente',
    number: '04',
    shortTitle: 'Doble tangente',
    title: 'Método de la doble tangente',
    subtitle: 'Cálculo de alturas y distancias inaccesibles mediante dos visuales',
    theory: {
      summary:
        'Cuando no podemos medir la distancia hasta la base de un objeto (como una torre, un faro o una montaña), medimos los ángulos de elevación α y β desde dos puntos alineados separados por una distancia conocida d.',
      keyFormulas: [
        {
          title: 'Observadores en el mismo lado (β > α)',
          tex: '\\begin{cases} \\operatorname{tg} \\beta = \\dfrac{h}{x} \\\\ \\operatorname{tg} \\alpha = \\dfrac{h}{x + d} \\end{cases} \\implies h = \\dfrac{d \\cdot \\operatorname{tg} \\alpha \\cdot \\operatorname{tg} \\beta}{\\operatorname{tg} \\beta - \\operatorname{tg} \\alpha}',
        },
        {
          title: 'Observadores en lados opuestos',
          tex: 'x_1 + x_2 = d \\implies \\dfrac{h}{\\operatorname{tg} \\alpha} + \\dfrac{h}{\\operatorname{tg} \\beta} = d \\implies h = \\dfrac{d \\cdot \\operatorname{tg} \\alpha \\cdot \\operatorname{tg} \\beta}{\\operatorname{tg} \\alpha + \\operatorname{tg} \\beta}',
        },
      ],
      whenToUse:
        'Úsalo siempre que dos triángulos rectángulos compartan la misma altura desconocida h y sus bases se relacionen mediante una distancia medida d.',
      exampleTitle: 'Ejemplo resuelto: torre con base inaccesible',
      examplePrompt:
        'Desde un punto se ve lo alto de una torre bajo un ángulo de 32°. Al acercarse d = 40 m en línea recta hacia la torre, el ángulo pasa a ser de 50°. Halla la altura h de la torre.',
      exampleDiagram: {
        kind: 'double-tangent',
        mode: 'same',
        unit: 'm',
        alphaDeg: 32,
        betaDeg: 50,
        d: 40,
        h: (40 * tanD(32) * tanD(50)) / (tanD(50) - tanD(32)),
        x: (40 * tanD(32)) / (tanD(50) - tanD(32)),
        dGiven: '40 m',
        alphaGiven: '32°',
        betaGiven: '50°',
        unknownKey: 'h',
      },
      exampleSteps: [
        {
          label: 'Paso 1 · Plantear el sistema de dos tangentes',
          explanation: 'Llamamos x a la distancia desde el segundo punto a la base de la torre.',
          formulaTex: '\\operatorname{tg} 50^\\circ = \\dfrac{h}{x} \\implies h = x \\cdot \\operatorname{tg} 50^\\circ, \\qquad \\operatorname{tg} 32^\\circ = \\dfrac{h}{x + 40}',
        },
        {
          label: 'Paso 2 · Igualar h y despejar x',
          explanation: 'Sustituimos h de la primera ecuación en la segunda.',
          formulaTex: 'x \\cdot \\operatorname{tg} 50^\\circ = (x + 40) \\cdot \\operatorname{tg} 32^\\circ \\implies x = \\dfrac{40 \\cdot \\operatorname{tg} 32^\\circ}{\\operatorname{tg} 50^\\circ - \\operatorname{tg} 32^\\circ} \\approx 44{,}09\\text{ m}',
        },
        {
          label: 'Paso 3 · Calcular la altura h',
          explanation: 'Sustituimos x en la primera relación trigonométrica.',
          formulaTex: 'h = 44{,}09 \\cdot \\operatorname{tg} 50^\\circ \\approx 52{,}54\\text{ m}',
        },
      ],
      exampleConclusion: 'Solución: la torre mide aproximadamente h ≈ 52,54 m de altura.',
    },
  },
  {
    id: 'problemas',
    number: '05',
    shortTitle: 'Problemas',
    title: 'Problemas de aplicación',
    subtitle: 'Estrategias combinadas en situaciones reales de topografía y navegación',
    theory: {
      summary:
        'En problemas reales hay que traducir el enunciado a un esquema geométrico, identificar qué triángulos aparecen y decidir qué herramienta (razones directas, seno, coseno o doble tangente) resuelve la incógnita con menos pasos.',
      keyFormulas: [
        {
          title: 'Guía rápida de elección',
          tex: '\\text{Rectángulo} \\to \\operatorname{sen},\\cos,\\operatorname{tg} \\quad | \\quad \\text{AAL / LLA} \\to \\text{Seno} \\quad | \\quad \\text{LAL / LLL} \\to \\text{Coseno}',
        },
        {
          title: 'Área trigonométrica y altura',
          tex: 'S = \\dfrac{1}{2} b c \\operatorname{sen} A, \\qquad h_{\\text{total}} = h_{\\text{triángulo}} + h_{\\text{observador}}',
        },
      ],
      whenToUse:
        'Comienza siempre dibujando un croquis con las unidades homogéneas (todas en metros o kilómetros), marca ángulos de elevación o depresión respecto a la horizontal y no olvides sumar la estatura del observador si el enunciado la indica.',
      exampleTitle: 'Ejemplo resuelto: distancia entre dos boyas desde un faro',
      examplePrompt:
        'Desde un observatorio costero P se avistan dos boyas A y B situadas a 420 m y 580 m respectivamente. El ángulo que forman las visuales hacia ambas boyas es de 64°. ¿Qué distancia separa a las dos boyas?',
      exampleDiagram: {
        kind: 'oblique',
        unit: 'm',
        a: Math.sqrt(420 ** 2 + 580 ** 2 - 2 * 420 * 580 * cosD(64)),
        b: 420,
        c: 580,
        A: 64,
        bGiven: '420 m',
        cGiven: '580 m',
        AGiven: '64°',
        highlightSide: 'a',
      },
      exampleSteps: [
        {
          label: 'Paso 1 · Identificar el modelo geométrico',
          explanation: 'Conocemos dos lados del triángulo (b = 420 m, c = 580 m) y el ángulo comprendido (P = 64°). Es un caso LAL.',
          formulaTex: 'd^2 = 420^2 + 580^2 - 2 \\cdot 420 \\cdot 580 \\cdot \\cos 64^\\circ',
        },
        {
          label: 'Paso 2 · Evaluar la expresión',
          explanation: 'Calculamos cada término con precisión antes de redondear.',
          formulaTex: 'd^2 = 176\\,400 + 336\\,400 - 487\\,200 \\cdot 0{,}43837 \\approx 299\\,225{,}6',
        },
        {
          label: 'Paso 3 · Obtener la distancia final',
          explanation: 'Extraemos la raíz cuadrada del resultado.',
          formulaTex: 'd = \\sqrt{299\\,225{,}6} \\approx 547{,}02\\text{ m}',
        },
      ],
      exampleConclusion: 'Solución: las dos boyas se encuentran separadas por 547,02 m.',
    },
  },
];

/* ============================================================================
 * PARAMETRIC EXERCISE GENERATORS (guaranteed exact math + KaTeX resolution)
 * Each section has 3 difficulty levels × 3 distinct exercise types = 9 templates
 * per section (45 curated exercises, plus shiftable parameter variants!).
 * ========================================================================== */

function pick<T>(arr: T[], variant: number): T {
  return arr[((variant % arr.length) + arr.length) % arr.length];
}

export function getExercisesForSection(
  sectionId: SectionId,
  difficulty: Difficulty,
  variant = 0
): ExerciseItem[] {
  switch (sectionId) {
    case 'rectangulos':
      return buildRightExercises(difficulty, variant);
    case 'seno':
      return buildSineExercises(difficulty, variant);
    case 'coseno':
      return buildCosineExercises(difficulty, variant);
    case 'doble-tangente':
      return buildDoubleTangentExercises(difficulty, variant);
    case 'problemas':
      return buildProblemExercises(difficulty, variant);
  }
}

function buildRightExercises(difficulty: Difficulty, v: number): ExerciseItem[] {
  if (difficulty === 'basico') {
    // Ex 1: Hipotenusa y ángulo -> cateto opuesto
    const p1 = pick(
      [
        { a: 16, B: 32 },
        { a: 20, B: 38 },
        { a: 14, B: 42 },
      ],
      v
    );
    const b1 = p1.a * sinD(p1.B);

    // Ex 2: Cateto contiguo y ángulo -> cateto opuesto
    const p2 = pick(
      [
        { c: 12, B: 36 },
        { c: 15, B: 41 },
        { c: 9, B: 53 },
      ],
      v
    );
    const b2 = p2.c * tanD(p2.B);

    // Ex 3: Dos catetos -> hipotenusa
    const p3 = pick(
      [
        { b: 7, c: 11 },
        { b: 9, c: 14 },
        { b: 6, c: 13 },
      ],
      v
    );
    const a3 = Math.hypot(p3.b, p3.c);

    return [
      {
        id: `rect-b1-${v}`,
        title: 'Cateto opuesto desde la hipotenusa',
        difficulty,
        statement: `En un triángulo rectángulo en A, la hipotenusa mide a = ${p1.a} cm y el ángulo agudo es B = ${p1.B}°. Calcula la longitud del cateto opuesto b.`,
        questionLabel: 'Cateto b',
        unit: 'cm',
        answer: b1,
        tolerance: 0.08,
        hint: 'El seno de un ángulo agudo relaciona el cateto opuesto con la hipotenusa.',
        diagram: {
          kind: 'right',
          unit: 'cm',
          a: p1.a,
          b: b1,
          c: p1.a * cosD(p1.B),
          B: p1.B,
          C: 90 - p1.B,
          aGiven: `${p1.a} cm`,
          angleBGiven: `${p1.B}°`,
          unknownKey: 'b',
        },
        steps: [
          {
            label: 'Paso 1 · Elegir la razón trigonométrica',
            explanation: 'Conocemos la hipotenusa a y el ángulo B, y buscamos el cateto opuesto b.',
            formulaTex: `\\operatorname{sen} ${p1.B}^\\circ = \\dfrac{b}{${p1.a}}`,
          },
          {
            label: 'Paso 2 · Despejar y calcular b',
            explanation: 'Multiplicamos la hipotenusa por el seno del ángulo.',
            formulaTex: `b = ${p1.a} \\cdot \\operatorname{sen} ${p1.B}^\\circ \\approx ${p1.a} \\cdot ${fmtEs(sinD(p1.B), 4)} \\approx ${fmtEs(b1, 2)}\\text{ cm}`,
          },
        ],
      },
      {
        id: `rect-b2-${v}`,
        title: 'Cateto opuesto usando la tangente',
        difficulty,
        statement: `Un triángulo rectángulo en A tiene cateto contiguo c = ${p2.c} m y ángulo B = ${p2.B}°. Halla el cateto opuesto b.`,
        questionLabel: 'Cateto b',
        unit: 'm',
        answer: b2,
        tolerance: 0.08,
        hint: 'La tangente relaciona el cateto opuesto b con el cateto contiguo c.',
        diagram: {
          kind: 'right',
          unit: 'm',
          a: p2.c / cosD(p2.B),
          b: b2,
          c: p2.c,
          B: p2.B,
          C: 90 - p2.B,
          cGiven: `${p2.c} m`,
          angleBGiven: `${p2.B}°`,
          unknownKey: 'b',
        },
        steps: [
          {
            label: 'Paso 1 · Plantear la tangente de B',
            explanation: 'Usamos la tangente porque involucra únicamente a los dos catetos.',
            formulaTex: `\\operatorname{tg} ${p2.B}^\\circ = \\dfrac{b}{${p2.c}}`,
          },
          {
            label: 'Paso 2 · Despejar b',
            explanation: 'Multiplicamos el cateto contiguo por la tangente de B.',
            formulaTex: `b = ${p2.c} \\cdot \\operatorname{tg} ${p2.B}^\\circ \\approx ${p2.c} \\cdot ${fmtEs(tanD(p2.B), 4)} \\approx ${fmtEs(b2, 2)}\\text{ m}`,
          },
        ],
      },
      {
        id: `rect-b3-${v}`,
        title: 'Hipotenusa mediante Pitágoras',
        difficulty,
        statement: `Los catetos de un triángulo rectángulo miden b = ${p3.b} cm y c = ${p3.c} cm. Calcula la longitud de la hipotenusa a.`,
        questionLabel: 'Hipotenusa a',
        unit: 'cm',
        answer: a3,
        tolerance: 0.08,
        hint: 'Aplica el teorema de Pitágoras: el cuadrado de la hipotenusa es la suma de los cuadrados de los catetos.',
        diagram: {
          kind: 'right',
          unit: 'cm',
          a: a3,
          b: p3.b,
          c: p3.c,
          B: atanD(p3.b / p3.c),
          C: 90 - atanD(p3.b / p3.c),
          bGiven: `${p3.b} cm`,
          cGiven: `${p3.c} cm`,
          unknownKey: 'a',
        },
        steps: [
          {
            label: 'Paso 1 · Aplicar el teorema de Pitágoras',
            explanation: 'Sustituimos los dos catetos conocidos.',
            formulaTex: `a = \\sqrt{${p3.b}^2 + ${p3.c}^2} = \\sqrt{${p3.b * p3.b} + ${p3.c * p3.c}} = \\sqrt{${p3.b * p3.b + p3.c * p3.c}}`,
          },
          {
            label: 'Paso 2 · Calcular la raíz',
            explanation: 'Redondeamos el resultado a dos decimales.',
            formulaTex: `a \\approx ${fmtEs(a3, 2)}\\text{ cm}`,
          },
        ],
      },
    ];
  }

  if (difficulty === 'intermedio') {
    // Ex 1: Calcular ángulo agudo B a partir de dos catetos
    const p1 = pick(
      [
        { b: 8, c: 13 },
        { b: 11, c: 15 },
        { b: 6, c: 10 },
      ],
      v
    );
    const B1 = atanD(p1.b / p1.c);

    // Ex 2: Calcular hipotenusa dado cateto opuesto y ángulo
    const p2 = pick(
      [
        { b: 11, B: 34 },
        { b: 14, B: 43 },
        { b: 9, B: 28 },
      ],
      v
    );
    const a2 = p2.b / sinD(p2.B);

    // Ex 3: Calcular ángulo C a partir de cateto c e hipotenusa a
    const p3 = pick(
      [
        { c: 9, a: 15 },
        { c: 12, a: 19 },
        { c: 7, a: 13 },
      ],
      v
    );
    const C3 = asinD(p3.c / p3.a);

    return [
      {
        id: `rect-m1-${v}`,
        title: 'Ángulo agudo a partir de dos catetos',
        difficulty,
        statement: `En un triángulo rectángulo en A, los catetos miden b = ${p1.b} cm y c = ${p1.c} cm. Calcula el valor del ángulo B en grados.`,
        questionLabel: 'Ángulo B',
        unit: '°',
        answer: B1,
        tolerance: 0.15,
        hint: 'Calcula tg B = b / c y luego aplica la función inversa arctg.',
        diagram: {
          kind: 'right',
          unit: 'cm',
          a: Math.hypot(p1.b, p1.c),
          b: p1.b,
          c: p1.c,
          B: B1,
          C: 90 - B1,
          bGiven: `${p1.b} cm`,
          cGiven: `${p1.c} cm`,
          unknownKey: 'B',
        },
        steps: [
          {
            label: 'Paso 1 · Relacionar los catetos con la tangente',
            explanation: 'El cateto opuesto a B es b y el contiguo es c.',
            formulaTex: `\\operatorname{tg} B = \\dfrac{${p1.b}}{${p1.c}} \\approx ${fmtEs(p1.b / p1.c, 4)}`,
          },
          {
            label: 'Paso 2 · Aplicar la arcotangente',
            explanation: 'Obtenemos el ángulo B en grados sexagesimales.',
            formulaTex: `B = \\operatorname{arctg}\\!\\left(\\dfrac{${p1.b}}{${p1.c}}\\right) \\approx ${fmtEs(B1, 2)}^\\circ`,
          },
        ],
      },
      {
        id: `rect-m2-${v}`,
        title: 'Hipotenusa desde cateto opuesto y ángulo',
        difficulty,
        statement: `En un triángulo rectángulo en A, el cateto b mide ${p2.b} m y el ángulo opuesto es B = ${p2.B}°. Halla la longitud de la hipotenusa a.`,
        questionLabel: 'Hipotenusa a',
        unit: 'm',
        answer: a2,
        tolerance: 0.08,
        hint: 'Escribe sen B = b / a y recuerda que al despejar el denominador pasa dividiendo el seno.',
        diagram: {
          kind: 'right',
          unit: 'm',
          a: a2,
          b: p2.b,
          c: p2.b / tanD(p2.B),
          B: p2.B,
          C: 90 - p2.B,
          bGiven: `${p2.b} m`,
          angleBGiven: `${p2.B}°`,
          unknownKey: 'a',
        },
        steps: [
          {
            label: 'Paso 1 · Plantear la razón del seno',
            explanation: 'La incógnita a se encuentra en el denominador.',
            formulaTex: `\\operatorname{sen} ${p2.B}^\\circ = \\dfrac{${p2.b}}{a}`,
          },
          {
            label: 'Paso 2 · Despejar a',
            explanation: 'Intercambiamos a con sen B.',
            formulaTex: `a = \\dfrac{${p2.b}}{\\operatorname{sen} ${p2.B}^\\circ} \\approx \\dfrac{${p2.b}}{${fmtEs(sinD(p2.B), 4)}} \\approx ${fmtEs(a2, 2)}\\text{ m}`,
          },
        ],
      },
      {
        id: `rect-m3-${v}`,
        title: 'Ángulo C conocidos un cateto y la hipotenusa',
        difficulty,
        statement: `Un triángulo rectángulo en A tiene hipotenusa a = ${p3.a} cm y cateto c = ${p3.c} cm. Determina la medida del ángulo C (opuesto a c).`,
        questionLabel: 'Ángulo C',
        unit: '°',
        answer: C3,
        tolerance: 0.15,
        hint: 'El cateto c es el opuesto al ángulo C, así que sen C = c / a.',
        diagram: {
          kind: 'right',
          unit: 'cm',
          a: p3.a,
          b: Math.sqrt(p3.a ** 2 - p3.c ** 2),
          c: p3.c,
          B: 90 - C3,
          C: C3,
          aGiven: `${p3.a} cm`,
          cGiven: `${p3.c} cm`,
          unknownKey: 'C',
        },
        steps: [
          {
            label: 'Paso 1 · Plantear el seno de C',
            explanation: 'Dividimos el cateto opuesto a C entre la hipotenusa.',
            formulaTex: `\\operatorname{sen} C = \\dfrac{${p3.c}}{${p3.a}} \\approx ${fmtEs(p3.c / p3.a, 4)}`,
          },
          {
            label: 'Paso 2 · Aplicar el arcoseno',
            explanation: 'Calculamos el ángulo correspondiente.',
            formulaTex: `C = \\operatorname{arcsen}\\!\\left(\\dfrac{${p3.c}}{${p3.a}}\\right) \\approx ${fmtEs(C3, 2)}^\\circ`,
          },
        ],
      },
    ];
  }

  // Avanzado: área / perímetro / altura sobre hipotenusa
  const p1 = pick(
    [
      { a: 18, B: 37 },
      { a: 22, B: 29 },
      { a: 15, B: 41 },
    ],
    v
  );
  const b1 = p1.a * sinD(p1.B);
  const c1 = p1.a * cosD(p1.B);
  const area1 = 0.5 * b1 * c1;

  const p2 = pick(
    [
      { b: 10, C: 58 },
      { b: 12, C: 62 },
      { b: 8, C: 52 },
    ],
    v
  );
  const B2 = 90 - p2.C;
  const c2 = p2.b * tanD(p2.C);
  const a2 = p2.b / cosD(p2.C);
  const perim2 = p2.b + c2 + a2;

  const p3 = pick(
    [
      { b: 9, c: 12 },
      { b: 8, c: 15 },
      { b: 10, c: 16 },
    ],
    v
  );
  const a3 = Math.hypot(p3.b, p3.c);
  const h3 = (p3.b * p3.c) / a3;

  return [
    {
      id: `rect-a1-${v}`,
      title: 'Área a partir de hipotenusa y ángulo',
      difficulty,
      statement: `Un triángulo rectángulo en A tiene hipotenusa a = ${p1.a} cm y ángulo B = ${p1.B}°. Calcula su área en cm².`,
      questionLabel: 'Área S',
      unit: 'cm²',
      answer: area1,
      tolerance: 0.25,
      hint: 'Halla primero ambos catetos (b = a·sen B y c = a·cos B) y luego calcula S = (b·c)/2.',
      diagram: {
        kind: 'right',
        unit: 'cm',
        a: p1.a,
        b: b1,
        c: c1,
        B: p1.B,
        C: 90 - p1.B,
        aGiven: `${p1.a} cm`,
        angleBGiven: `${p1.B}°`,
        extraSolved: `Área S = ${fmtEs(area1, 2)} cm²`,
      },
      steps: [
        {
          label: 'Paso 1 · Calcular los dos catetos',
          explanation: 'Descomponemos la hipotenusa usando seno y coseno.',
          formulaTex: `b = ${p1.a}\\operatorname{sen}${p1.B}^\\circ \\approx ${fmtEs(b1, 2)}\\text{ cm}, \\qquad c = ${p1.a}\\cos${p1.B}^\\circ \\approx ${fmtEs(c1, 2)}\\text{ cm}`,
        },
        {
          label: 'Paso 2 · Calcular el área',
          explanation: 'El área de un triángulo rectángulo es el semiproducto de sus catetos.',
          formulaTex: `S = \\dfrac{b \\cdot c}{2} \\approx \\dfrac{${fmtEs(b1, 2)} \\cdot ${fmtEs(c1, 2)}}{2} \\approx ${fmtEs(area1, 2)}\\text{ cm}^2`,
        },
      ],
    },
    {
      id: `rect-a2-${v}`,
      title: 'Perímetro completo desde un cateto y ángulo C',
      difficulty,
      statement: `En un triángulo rectángulo en A, el cateto b mide ${p2.b} m y el ángulo C mide ${p2.C}°. Calcula el perímetro total del triángulo.`,
      questionLabel: 'Perímetro P',
      unit: 'm',
      answer: perim2,
      tolerance: 0.15,
      hint: 'Como b es contiguo a C, puedes usar cos C = b / a para hallar a y tg C = c / b para hallar c.',
      diagram: {
        kind: 'right',
        unit: 'm',
        a: a2,
        b: p2.b,
        c: c2,
        B: B2,
        C: p2.C,
        bGiven: `${p2.b} m`,
        angleCGiven: `${p2.C}°`,
        extraSolved: `Perímetro P = ${fmtEs(perim2, 2)} m`,
      },
      steps: [
        {
          label: 'Paso 1 · Calcular la hipotenusa a y el cateto c',
          explanation: `El ángulo complementario es B = ${B2}°. Usamos las razones de C = ${p2.C}°.`,
          formulaTex: `a = \\dfrac{${p2.b}}{\\cos ${p2.C}^\\circ} \\approx ${fmtEs(a2, 2)}\\text{ m}, \\qquad c = ${p2.b}\\operatorname{tg}${p2.C}^\\circ \\approx ${fmtEs(c2, 2)}\\text{ m}`,
        },
        {
          label: 'Paso 2 · Sumar los tres lados',
          explanation: 'Sumamos a + b + c para obtener el perímetro.',
          formulaTex: `P = ${fmtEs(a2, 2)} + ${p2.b} + ${fmtEs(c2, 2)} \\approx ${fmtEs(perim2, 2)}\\text{ m}`,
        },
      ],
    },
    {
      id: `rect-a3-${v}`,
      title: 'Altura relativa a la hipotenusa',
      difficulty,
      statement: `En un triángulo rectángulo cuyos catetos son b = ${p3.b} cm y c = ${p3.c} cm, calcula la altura h que cae perpendicularmente sobre la hipotenusa.`,
      questionLabel: 'Altura h',
      unit: 'cm',
      answer: h3,
      tolerance: 0.08,
      hint: 'El área puede calcularse como (b·c)/2 o como (a·h)/2; igualando ambas expresiones obtienes h = (b·c)/a.',
      diagram: {
        kind: 'right',
        unit: 'cm',
        a: a3,
        b: p3.b,
        c: p3.c,
        B: atanD(p3.b / p3.c),
        C: 90 - atanD(p3.b / p3.c),
        bGiven: `${p3.b} cm`,
        cGiven: `${p3.c} cm`,
        extraSolved: `Altura h = ${fmtEs(h3, 2)} cm`,
      },
      steps: [
        {
          label: 'Paso 1 · Hallar la hipotenusa a',
          explanation: 'Aplicamos el teorema de Pitágoras.',
          formulaTex: `a = \\sqrt{${p3.b}^2 + ${p3.c}^2} \\approx ${fmtEs(a3, 2)}\\text{ cm}`,
        },
        {
          label: 'Paso 2 · Igualar las dos expresiones del área',
          explanation: 'El producto de los catetos coincide con el producto de la hipotenusa por su altura.',
          formulaTex: `h = \\dfrac{b \\cdot c}{a} = \\dfrac{${p3.b} \\cdot ${p3.c}}{${fmtEs(a3, 2)}} \\approx ${fmtEs(h3, 2)}\\text{ cm}`,
        },
      ],
    },
  ];
}

function buildSineExercises(difficulty: Difficulty, v: number): ExerciseItem[] {
  if (difficulty === 'basico') {
    const p1 = pick(
      [
        { a: 14, A: 46, B: 64 },
        { a: 18, A: 52, B: 71 },
        { a: 11, A: 39, B: 68 },
      ],
      v
    );
    const C1 = 180 - p1.A - p1.B;
    const b1 = (p1.a * sinD(p1.B)) / sinD(p1.A);
    const c1 = (p1.a * sinD(C1)) / sinD(p1.A);

    const p2 = pick(
      [
        { b: 16, B: 58, C: 44 },
        { b: 21, B: 65, C: 49 },
        { b: 13, B: 54, C: 38 },
      ],
      v
    );
    const A2 = 180 - p2.B - p2.C;
    const a2 = (p2.b * sinD(A2)) / sinD(p2.B);
    const c2 = (p2.b * sinD(p2.C)) / sinD(p2.B);

    const p3 = pick(
      [
        { a: 15, A: 62, b: 12 },
        { a: 19, A: 70, b: 14 },
        { a: 17, A: 66, b: 13 },
      ],
      v
    );
    const B3 = asinD((p3.b * sinD(p3.A)) / p3.a);
    const C3 = 180 - p3.A - B3;
    const c3 = (p3.a * sinD(C3)) / sinD(p3.A);

    return [
      {
        id: `seno-b1-${v}`,
        title: 'Calcular un lado con dos ángulos conocidos',
        difficulty,
        statement: `En un triángulo ABC se conocen a = ${p1.a} cm, A = ${p1.A}° y B = ${p1.B}°. Halla el lado b.`,
        questionLabel: 'Lado b',
        unit: 'cm',
        answer: b1,
        tolerance: 0.08,
        hint: 'Plantea a / sen A = b / sen B y despeja b.',
        diagram: {
          kind: 'oblique',
          unit: 'cm',
          a: p1.a,
          b: b1,
          c: c1,
          A: p1.A,
          aGiven: `${p1.a} cm`,
          AGiven: `${p1.A}°`,
          BGiven: `${p1.B}°`,
          highlightSide: 'b',
        },
        steps: [
          {
            label: 'Paso 1 · Aplicar el teorema del seno',
            explanation: 'Igualamos las razones correspondientes a A y B.',
            formulaTex: `\\dfrac{${p1.a}}{\\operatorname{sen} ${p1.A}^\\circ} = \\dfrac{b}{\\operatorname{sen} ${p1.B}^\\circ}`,
          },
          {
            label: 'Paso 2 · Despejar y evaluar b',
            explanation: 'Multiplicamos en cruz para aislar b.',
            formulaTex: `b = \\dfrac{${p1.a} \\cdot \\operatorname{sen} ${p1.B}^\\circ}{\\operatorname{sen} ${p1.A}^\\circ} \\approx ${fmtEs(b1, 2)}\\text{ cm}`,
          },
        ],
      },
      {
        id: `seno-b2-${v}`,
        title: 'Hallar el lado c directamente',
        difficulty,
        statement: `En un triángulo ABC conocemos b = ${p2.b} m, B = ${p2.B}° y C = ${p2.C}°. Calcula el lado c.`,
        questionLabel: 'Lado c',
        unit: 'm',
        answer: c2,
        tolerance: 0.08,
        hint: 'Relaciona b / sen B con c / sen C.',
        diagram: {
          kind: 'oblique',
          unit: 'm',
          a: a2,
          b: p2.b,
          c: c2,
          A: A2,
          bGiven: `${p2.b} m`,
          BGiven: `${p2.B}°`,
          CGiven: `${p2.C}°`,
          highlightSide: 'c',
        },
        steps: [
          {
            label: 'Paso 1 · Plantear la proporción',
            explanation: 'Usamos las parejas opuestas (b, B) y (c, C).',
            formulaTex: `\\dfrac{${p2.b}}{\\operatorname{sen} ${p2.B}^\\circ} = \\dfrac{c}{\\operatorname{sen} ${p2.C}^\\circ}`,
          },
          {
            label: 'Paso 2 · Despejar c',
            explanation: 'Calculamos el valor final.',
            formulaTex: `c = \\dfrac{${p2.b} \\cdot \\operatorname{sen} ${p2.C}^\\circ}{\\operatorname{sen} ${p2.B}^\\circ} \\approx ${fmtEs(c2, 2)}\\text{ m}`,
          },
        ],
      },
      {
        id: `seno-b3-${v}`,
        title: 'Hallar un ángulo agudo (solución única)',
        difficulty,
        statement: `En un triángulo ABC se tiene a = ${p3.a} cm, b = ${p3.b} cm y A = ${p3.A}°. Como a > b, el ángulo B es único y agudo. Calcúlalo.`,
        questionLabel: 'Ángulo B',
        unit: '°',
        answer: B3,
        tolerance: 0.15,
        hint: 'Despeja sen B = (b · sen A) / a y aplica arcsen.',
        diagram: {
          kind: 'oblique',
          unit: 'cm',
          a: p3.a,
          b: p3.b,
          c: c3,
          A: p3.A,
          aGiven: `${p3.a} cm`,
          bGiven: `${p3.b} cm`,
          AGiven: `${p3.A}°`,
          highlightAngle: 'B',
        },
        steps: [
          {
            label: 'Paso 1 · Despejar sen B',
            explanation: 'Aplicamos el teorema del seno para despejar el seno del ángulo desconocido.',
            formulaTex: `\\operatorname{sen} B = \\dfrac{${p3.b} \\cdot \\operatorname{sen} ${p3.A}^\\circ}{${p3.a}} \\approx ${fmtEs((p3.b * sinD(p3.A)) / p3.a, 4)}`,
          },
          {
            label: 'Paso 2 · Calcular el ángulo B',
            explanation: 'Como b < a, necesariamente B < A y solo existe la solución aguda.',
            formulaTex: `B = \\operatorname{arcsen}(${fmtEs((p3.b * sinD(p3.A)) / p3.a, 4)}) \\approx ${fmtEs(B3, 2)}^\\circ`,
          },
        ],
      },
    ];
  }

  if (difficulty === 'intermedio') {
    // Ex 1: Hay que hallar primero el tercer ángulo
    const p1 = pick(
      [
        { c: 24, A: 47, B: 63 },
        { c: 19, A: 54, B: 58 },
        { c: 28, A: 38, B: 74 },
      ],
      v
    );
    const C1 = 180 - p1.A - p1.B;
    const a1 = (p1.c * sinD(p1.A)) / sinD(C1);
    const b1 = (p1.c * sinD(p1.B)) / sinD(C1);

    // Ex 2: Radio circunferencia circunscrita R
    const p2 = pick(
      [
        { a: 16, A: 50 },
        { a: 22, A: 64 },
        { a: 14, A: 42 },
      ],
      v
    );
    const R2 = p2.a / (2 * sinD(p2.A));
    const B2 = 60;
    const C2 = 180 - p2.A - B2;
    const b2 = (p2.a * sinD(B2)) / sinD(p2.A);
    const c2 = (p2.a * sinD(C2)) / sinD(p2.A);

    // Ex 3: LLA con ángulo obtuso A -> solución única
    const p3 = pick(
      [
        { a: 25, b: 16, A: 108 },
        { a: 22, b: 14, A: 112 },
        { a: 19, b: 11, A: 104 },
      ],
      v
    );
    const B3 = asinD((p3.b * sinD(p3.A)) / p3.a);
    const C3 = 180 - p3.A - B3;
    const c3 = (p3.a * sinD(C3)) / sinD(p3.A);

    return [
      {
        id: `seno-m1-${v}`,
        title: 'Hallar el tercer ángulo antes de aplicar el teorema',
        difficulty,
        statement: `En un triángulo ABC se conoce el lado c = ${p1.c} m y los ángulos adyacentes A = ${p1.A}° y B = ${p1.B}°. Calcula la longitud del lado a.`,
        questionLabel: 'Lado a',
        unit: 'm',
        answer: a1,
        tolerance: 0.1,
        hint: 'Primero calcula el ángulo C = 180° − A − B para tener la pareja completa (c, C).',
        diagram: {
          kind: 'oblique',
          unit: 'm',
          a: a1,
          b: b1,
          c: p1.c,
          A: p1.A,
          cGiven: `${p1.c} m`,
          AGiven: `${p1.A}°`,
          BGiven: `${p1.B}°`,
          highlightSide: 'a',
        },
        steps: [
          {
            label: 'Paso 1 · Calcular el ángulo opuesto a c',
            explanation: 'Los ángulos interiores suman 180°.',
            formulaTex: `C = 180^\\circ - ${p1.A}^\\circ - ${p1.B}^\\circ = ${C1}^\\circ`,
          },
          {
            label: 'Paso 2 · Aplicar el teorema del seno',
            explanation: 'Relacionamos (a, A) con la pareja conocida (c, C).',
            formulaTex: `a = \\dfrac{${p1.c} \\cdot \\operatorname{sen} ${p1.A}^\\circ}{\\operatorname{sen} ${C1}^\\circ} \\approx ${fmtEs(a1, 2)}\\text{ m}`,
          },
        ],
      },
      {
        id: `seno-m2-${v}`,
        title: 'Radio de la circunferencia circunscrita',
        difficulty,
        statement: `Un triángulo tiene un lado a = ${p2.a} cm cuyo ángulo opuesto mide A = ${p2.A}°. Calcula el radio R de la circunferencia circunscrita al triángulo.`,
        questionLabel: 'Radio R',
        unit: 'cm',
        answer: R2,
        tolerance: 0.08,
        hint: 'Recuerda la forma extendida del teorema del seno: a / sen A = 2R.',
        diagram: {
          kind: 'oblique',
          unit: 'cm',
          a: p2.a,
          b: b2,
          c: c2,
          A: p2.A,
          aGiven: `${p2.a} cm`,
          AGiven: `${p2.A}°`,
          onlyExtraSolved: true,
          extraSolved: `Radio circunscrito R = ${fmtEs(R2, 2)} cm`,
        },
        steps: [
          {
            label: 'Paso 1 · Usar la relación con el diámetro 2R',
            explanation: 'La razón del teorema del seno equivale al diámetro de la circunferencia circunscrita.',
            formulaTex: `2R = \\dfrac{a}{\\operatorname{sen} A} = \\dfrac{${p2.a}}{\\operatorname{sen} ${p2.A}^\\circ}`,
          },
          {
            label: 'Paso 2 · Despejar el radio R',
            explanation: 'Dividimos entre 2.',
            formulaTex: `R = \\dfrac{${p2.a}}{2 \\cdot \\operatorname{sen} ${p2.A}^\\circ} \\approx ${fmtEs(R2, 2)}\\text{ cm}`,
          },
        ],
      },
      {
        id: `seno-m3-${v}`,
        title: 'Triángulo obtusángulo: hallar el tercer lado',
        difficulty,
        statement: `En un triángulo ABC se conocen a = ${p3.a} cm, b = ${p3.b} cm y el ángulo obtuso A = ${p3.A}°. Halla la longitud del lado c.`,
        questionLabel: 'Lado c',
        unit: 'cm',
        answer: c3,
        tolerance: 0.12,
        hint: 'Halla primero el ángulo B con el teorema del seno, deduce C = 180° − A − B y calcula c.',
        diagram: {
          kind: 'oblique',
          unit: 'cm',
          a: p3.a,
          b: p3.b,
          c: c3,
          A: p3.A,
          aGiven: `${p3.a} cm`,
          bGiven: `${p3.b} cm`,
          AGiven: `${p3.A}°`,
          highlightSide: 'c',
        },
        steps: [
          {
            label: 'Paso 1 · Calcular el ángulo B',
            explanation: 'Como A es obtuso, B debe ser necesariamente agudo.',
            formulaTex: `\\operatorname{sen} B = \\dfrac{${p3.b} \\cdot \\operatorname{sen} ${p3.A}^\\circ}{${p3.a}} \\implies B \\approx ${fmtEs(B3, 2)}^\\circ`,
          },
          {
            label: 'Paso 2 · Hallar C y aplicar de nuevo el teorema',
            explanation: 'Restamos de 180° y despejamos c.',
            formulaTex: `C = 180^\\circ - ${p3.A}^\\circ - ${fmtEs(B3, 2)}^\\circ \\approx ${fmtEs(C3, 2)}^\\circ \\implies c = \\dfrac{${p3.a} \\cdot \\operatorname{sen} ${fmtEs(C3, 2)}^\\circ}{\\operatorname{sen} ${p3.A}^\\circ} \\approx ${fmtEs(c3, 2)}\\text{ cm}`,
          },
        ],
      },
    ];
  }

  // Avanzado: Caso ambiguo (dos soluciones) y área
  const p1 = pick(
    [
      { A: 35, a: 10, b: 14 },
      { A: 30, a: 8, b: 12 },
      { A: 40, a: 12, b: 15 },
    ],
    v
  );
  const B1Acute = asinD((p1.b * sinD(p1.A)) / p1.a);
  const B1Obtuse = 180 - B1Acute;
  const C1Obtuse = 180 - p1.A - B1Obtuse;
  const c1Small = (p1.a * sinD(C1Obtuse)) / sinD(p1.A);

  const p2 = pick(
    [
      { A: 32, a: 9, b: 13 },
      { A: 38, a: 11, b: 15 },
      { A: 28, a: 7, b: 11 },
    ],
    v
  );
  const B2Acute = asinD((p2.b * sinD(p2.A)) / p2.a);
  const C2Large = 180 - p2.A - B2Acute;
  const c2Large = (p2.a * sinD(C2Large)) / sinD(p2.A);

  const p3 = pick(
    [
      { a: 16, A: 50, B: 68 },
      { a: 20, A: 45, B: 72 },
      { a: 14, A: 55, B: 64 },
    ],
    v
  );
  const C3 = 180 - p3.A - p3.B;
  const b3 = (p3.a * sinD(p3.B)) / sinD(p3.A);
  const c3 = (p3.a * sinD(C3)) / sinD(p3.A);
  const area3 = 0.5 * p3.a * b3 * sinD(C3);

  return [
    {
      id: `seno-a1-${v}`,
      title: 'Caso ambiguo: segunda solución (ángulo obtuso)',
      difficulty,
      statement: `Con A = ${p1.A}°, a = ${p1.a} cm y b = ${p1.b} cm existen dos triángulos posibles (caso ambiguo). Calcula el ángulo B obtuso de la segunda solución.`,
      questionLabel: 'Ángulo B₂ (obtuso)',
      unit: '°',
      answer: B1Obtuse,
      tolerance: 0.15,
      hint: 'Halla primero la solución aguda B₁ = arcsen((b·sen A)/a) y luego su suplementario B₂ = 180° − B₁.',
      diagram: {
        kind: 'oblique',
        unit: 'cm',
        a: p1.a,
        b: p1.b,
        c: c1Small,
        A: p1.A,
        aGiven: `${p1.a} cm`,
        bGiven: `${p1.b} cm`,
        AGiven: `${p1.A}°`,
        highlightAngle: 'B',
        extraSolved: `Solución aguda B₁ = ${fmtEs(B1Acute, 2)}° · Obtusa B₂ = ${fmtEs(B1Obtuse, 2)}°`,
      },
      steps: [
        {
          label: 'Paso 1 · Hallar la solución aguda B₁',
          explanation: 'Usamos el teorema del seno para obtener sen B.',
          formulaTex: `\\operatorname{sen} B = \\dfrac{${p1.b} \\cdot \\operatorname{sen} ${p1.A}^\\circ}{${p1.a}} \\approx ${fmtEs((p1.b * sinD(p1.A)) / p1.a, 4)} \\implies B_1 \\approx ${fmtEs(B1Acute, 2)}^\\circ`,
        },
        {
          label: 'Paso 2 · Hallar la solución suplementaria B₂',
          explanation: 'Dos ángulos suplementarios tienen el mismo seno; comprobamos que A + B₂ < 180°.',
          formulaTex: `B_2 = 180^\\circ - ${fmtEs(B1Acute, 2)}^\\circ \\approx ${fmtEs(B1Obtuse, 2)}^\\circ \\quad (${p1.A}^\\circ + ${fmtEs(B1Obtuse, 2)}^\\circ < 180^\\circ)`,
        },
      ],
    },
    {
      id: `seno-a2-${v}`,
      title: 'Caso ambiguo: mayor valor posible del lado c',
      difficulty,
      statement: `Dados A = ${p2.A}°, a = ${p2.a} m y b = ${p2.b} m, existen dos triángulos. Calcula la longitud mayor posible del tercer lado c (correspondiente al ángulo B agudo).`,
      questionLabel: 'Lado mayor c₁',
      unit: 'm',
      answer: c2Large,
      tolerance: 0.12,
      hint: 'Calcula B₁ agudo, luego C₁ = 180° − A − B₁ y finalmente c₁ = a·sen C₁ / sen A.',
      diagram: {
        kind: 'oblique',
        unit: 'm',
        a: p2.a,
        b: p2.b,
        c: c2Large,
        A: p2.A,
        aGiven: `${p2.a} m`,
        bGiven: `${p2.b} m`,
        AGiven: `${p2.A}°`,
        highlightSide: 'c',
        extraSolved: `Mayor lado c₁ = ${fmtEs(c2Large, 2)} m (con B₁ = ${fmtEs(B2Acute, 2)}°)`,
      },
      steps: [
        {
          label: 'Paso 1 · Obtener B₁ agudo y C₁',
          explanation: 'El lado c máximo corresponde al ángulo C más grande, es decir, a B₁ agudo.',
          formulaTex: `B_1 = \\operatorname{arcsen}\\!\\left(\\dfrac{${p2.b}\\operatorname{sen}${p2.A}^\\circ}{${p2.a}}\\right) \\approx ${fmtEs(B2Acute, 2)}^\\circ \\implies C_1 \\approx ${fmtEs(C2Large, 2)}^\\circ`,
        },
        {
          label: 'Paso 2 · Calcular el lado c₁',
          explanation: 'Aplicamos el teorema del seno con C₁.',
          formulaTex: `c_1 = \\dfrac{${p2.a} \\cdot \\operatorname{sen} ${fmtEs(C2Large, 2)}^\\circ}{\\operatorname{sen} ${p2.A}^\\circ} \\approx ${fmtEs(c2Large, 2)}\\text{ m}`,
        },
      ],
    },
    {
      id: `seno-a3-${v}`,
      title: 'Área de un triángulo mediante el teorema del seno',
      difficulty,
      statement: `En un triángulo ABC se conocen a = ${p3.a} cm, A = ${p3.A}° y B = ${p3.B}°. Calcula el área del triángulo en cm².`,
      questionLabel: 'Área S',
      unit: 'cm²',
      answer: area3,
      tolerance: 0.35,
      hint: 'Halla b con el teorema del seno, calcula C = 180° − A − B y usa S = ½ · a · b · sen C.',
      diagram: {
        kind: 'oblique',
        unit: 'cm',
        a: p3.a,
        b: b3,
        c: c3,
        A: p3.A,
        aGiven: `${p3.a} cm`,
        AGiven: `${p3.A}°`,
        BGiven: `${p3.B}°`,
        extraSolved: `Área S = ${fmtEs(area3, 2)} cm²`,
      },
      steps: [
        {
          label: 'Paso 1 · Calcular el lado b y el ángulo C',
          explanation: 'Obtenemos un segundo lado y el ángulo comprendido entre a y b.',
          formulaTex: `b = \\dfrac{${p3.a}\\operatorname{sen}${p3.B}^\\circ}{\\operatorname{sen}${p3.A}^\\circ} \\approx ${fmtEs(b3, 2)}\\text{ cm}, \\qquad C = 180^\\circ - ${p3.A}^\\circ - ${p3.B}^\\circ = ${C3}^\\circ`,
        },
        {
          label: 'Paso 2 · Aplicar la fórmula trigonométrica del área',
          explanation: 'Multiplicamos la mitad del producto de dos lados por el seno del ángulo comprendido.',
          formulaTex: `S = \\dfrac{1}{2} \\cdot ${p3.a} \\cdot ${fmtEs(b3, 2)} \\cdot \\operatorname{sen} ${C3}^\\circ \\approx ${fmtEs(area3, 2)}\\text{ cm}^2`,
        },
      ],
    },
  ];
}

function buildCosineExercises(difficulty: Difficulty, v: number): ExerciseItem[] {
  if (difficulty === 'basico') {
    const p1 = pick(
      [
        { b: 8, c: 11, A: 48 },
        { b: 10, c: 14, A: 54 },
        { b: 7, c: 12, A: 62 },
      ],
      v
    );
    const a1 = Math.sqrt(p1.b ** 2 + p1.c ** 2 - 2 * p1.b * p1.c * cosD(p1.A));

    const p2 = pick(
      [
        { b: 9, c: 13, A: 110 },
        { b: 12, c: 15, A: 118 },
        { b: 8, c: 10, A: 105 },
      ],
      v
    );
    const a2 = Math.sqrt(p2.b ** 2 + p2.c ** 2 - 2 * p2.b * p2.c * cosD(p2.A));

    const p3 = pick(
      [
        { a: 9, b: 11, c: 13 },
        { a: 8, b: 10, c: 12 },
        { a: 10, b: 12, c: 15 },
      ],
      v
    );
    const A3 = acosD((p3.b ** 2 + p3.c ** 2 - p3.a ** 2) / (2 * p3.b * p3.c));

    return [
      {
        id: `cos-b1-${v}`,
        title: 'Tercer lado con ángulo agudo (LAL)',
        difficulty,
        statement: `En un triángulo ABC se conocen b = ${p1.b} cm, c = ${p1.c} cm y el ángulo comprendido A = ${p1.A}°. Calcula el lado a.`,
        questionLabel: 'Lado a',
        unit: 'cm',
        answer: a1,
        tolerance: 0.08,
        hint: 'Aplica a = √(b² + c² − 2bc·cos A).',
        diagram: {
          kind: 'oblique',
          unit: 'cm',
          a: a1,
          b: p1.b,
          c: p1.c,
          A: p1.A,
          bGiven: `${p1.b} cm`,
          cGiven: `${p1.c} cm`,
          AGiven: `${p1.A}°`,
          highlightSide: 'a',
        },
        steps: [
          {
            label: 'Paso 1 · Sustituir en el teorema del coseno',
            explanation: 'Introducimos b, c y cos A.',
            formulaTex: `a^2 = ${p1.b}^2 + ${p1.c}^2 - 2 \\cdot ${p1.b} \\cdot ${p1.c} \\cdot \\cos ${p1.A}^\\circ \\approx ${fmtEs(a1 * a1, 2)}`,
          },
          {
            label: 'Paso 2 · Extraer la raíz cuadrada',
            explanation: 'Tomamos la raíz positiva.',
            formulaTex: `a = \\sqrt{${fmtEs(a1 * a1, 2)}} \\approx ${fmtEs(a1, 2)}\\text{ cm}`,
          },
        ],
      },
      {
        id: `cos-b2-${v}`,
        title: 'Tercer lado con ángulo obtuso (LAL)',
        difficulty,
        statement: `Dados los lados b = ${p2.b} m, c = ${p2.c} m y el ángulo obtuso A = ${p2.A}°, calcula el lado a.`,
        questionLabel: 'Lado a',
        unit: 'm',
        answer: a2,
        tolerance: 0.08,
        hint: 'Recuerda que el coseno de un ángulo obtuso es negativo, por lo que −2bc·cos A sumará positivo.',
        diagram: {
          kind: 'oblique',
          unit: 'm',
          a: a2,
          b: p2.b,
          c: p2.c,
          A: p2.A,
          bGiven: `${p2.b} m`,
          cGiven: `${p2.c} m`,
          AGiven: `${p2.A}°`,
          highlightSide: 'a',
        },
        steps: [
          {
            label: 'Paso 1 · Evaluar con coseno negativo',
            explanation: `cos ${p2.A}° ≈ ${fmtEs(cosD(p2.A), 4)} < 0, por lo que el término final suma.`,
            formulaTex: `a^2 = ${p2.b}^2 + ${p2.c}^2 - 2 \\cdot ${p2.b} \\cdot ${p2.c} \\cdot (${fmtEs(cosD(p2.A), 4)}) \\approx ${fmtEs(a2 * a2, 2)}`,
          },
          {
            label: 'Paso 2 · Raíz cuadrada',
            explanation: 'Calculamos la longitud del lado opuesto al ángulo obtuso.',
            formulaTex: `a = \\sqrt{${fmtEs(a2 * a2, 2)}} \\approx ${fmtEs(a2, 2)}\\text{ m}`,
          },
        ],
      },
      {
        id: `cos-b3-${v}`,
        title: 'Ángulo A conocidos los tres lados (LLL)',
        difficulty,
        statement: `Los lados de un triángulo miden a = ${p3.a} cm, b = ${p3.b} cm y c = ${p3.c} cm. Calcula la medida del ángulo A.`,
        questionLabel: 'Ángulo A',
        unit: '°',
        answer: A3,
        tolerance: 0.15,
        hint: 'Despeja cos A = (b² + c² − a²) / (2bc) y aplica arccos.',
        diagram: {
          kind: 'oblique',
          unit: 'cm',
          a: p3.a,
          b: p3.b,
          c: p3.c,
          A: A3,
          aGiven: `${p3.a} cm`,
          bGiven: `${p3.b} cm`,
          cGiven: `${p3.c} cm`,
          highlightAngle: 'A',
        },
        steps: [
          {
            label: 'Paso 1 · Calcular cos A',
            explanation: 'El lado que resta en el numerador es siempre el opuesto al ángulo buscado.',
            formulaTex: `\\cos A = \\dfrac{${p3.b}^2 + ${p3.c}^2 - ${p3.a}^2}{2 \\cdot ${p3.b} \\cdot ${p3.c}} = \\dfrac{${p3.b ** 2 + p3.c ** 2 - p3.a ** 2}}{${2 * p3.b * p3.c}} \\approx ${fmtEs((p3.b ** 2 + p3.c ** 2 - p3.a ** 2) / (2 * p3.b * p3.c), 4)}`,
          },
          {
            label: 'Paso 2 · Aplicar arcocoseno',
            explanation: 'Obtenemos el ángulo en grados.',
            formulaTex: `A = \\arccos(${fmtEs((p3.b ** 2 + p3.c ** 2 - p3.a ** 2) / (2 * p3.b * p3.c), 4)}) \\approx ${fmtEs(A3, 2)}^\\circ`,
          },
        ],
      },
    ];
  }

  if (difficulty === 'intermedio') {
    // Ex 1: Mayor ángulo (obtuso) en LLL
    const p1 = pick(
      [
        { a: 15, b: 8, c: 10 },
        { a: 17, b: 9, c: 11 },
        { a: 14, b: 7, c: 9 },
      ],
      v
    );
    const A1 = acosD((p1.b ** 2 + p1.c ** 2 - p1.a ** 2) / (2 * p1.b * p1.c));

    // Ex 2: Hallar ángulo B tras hallar a en LAL
    const p2 = pick(
      [
        { b: 12, c: 16, A: 50 },
        { b: 10, c: 15, A: 58 },
        { b: 9, c: 14, A: 44 },
      ],
      v
    );
    const a2 = Math.sqrt(p2.b ** 2 + p2.c ** 2 - 2 * p2.b * p2.c * cosD(p2.A));
    const B2 = acosD((a2 * a2 + p2.c ** 2 - p2.b ** 2) / (2 * a2 * p2.c));

    // Ex 3: Diagonal mayor de un paralelogramo
    const p3 = pick(
      [
        { b: 10, c: 16, ang: 65 },
        { b: 12, c: 18, ang: 58 },
        { b: 9, c: 14, ang: 70 },
      ],
      v
    );
    const obtuse = 180 - p3.ang;
    const diag = Math.sqrt(p3.b ** 2 + p3.c ** 2 - 2 * p3.b * p3.c * cosD(obtuse));

    return [
      {
        id: `cos-m1-${v}`,
        title: 'Mayor ángulo de un triángulo (LLL)',
        difficulty,
        statement: `Un triángulo tiene lados a = ${p1.a} m, b = ${p1.b} m y c = ${p1.c} m. Calcula la medida de su ángulo mayor (opuesto al lado mayor a).`,
        questionLabel: 'Ángulo mayor A',
        unit: '°',
        answer: A1,
        tolerance: 0.15,
        hint: 'El mayor ángulo se opone siempre al lado más largo. Un coseno negativo indica que el ángulo es obtuso.',
        diagram: {
          kind: 'oblique',
          unit: 'm',
          a: p1.a,
          b: p1.b,
          c: p1.c,
          A: A1,
          aGiven: `${p1.a} m`,
          bGiven: `${p1.b} m`,
          cGiven: `${p1.c} m`,
          highlightAngle: 'A',
        },
        steps: [
          {
            label: 'Paso 1 · Calcular cos A',
            explanation: 'Sustituimos los tres lados dejando a² restando.',
            formulaTex: `\\cos A = \\dfrac{${p1.b}^2 + ${p1.c}^2 - ${p1.a}^2}{2 \\cdot ${p1.b} \\cdot ${p1.c}} = \\dfrac{${p1.b ** 2 + p1.c ** 2 - p1.a ** 2}}{${2 * p1.b * p1.c}} \\approx ${fmtEs((p1.b ** 2 + p1.c ** 2 - p1.a ** 2) / (2 * p1.b * p1.c), 4)}`,
          },
          {
            label: 'Paso 2 · Aplicar arccos',
            explanation: 'Como el coseno es negativo, el ángulo resulta obtuso (> 90°).',
            formulaTex: `A = \\arccos(${fmtEs((p1.b ** 2 + p1.c ** 2 - p1.a ** 2) / (2 * p1.b * p1.c), 4)}) \\approx ${fmtEs(A1, 2)}^\\circ`,
          },
        ],
      },
      {
        id: `cos-m2-${v}`,
        title: 'Resolver en dos pasos: de LAL al ángulo B',
        difficulty,
        statement: `En un triángulo ABC se conocen b = ${p2.b} cm, c = ${p2.c} cm y A = ${p2.A}°. Calcula el ángulo B.`,
        questionLabel: 'Ángulo B',
        unit: '°',
        answer: B2,
        tolerance: 0.18,
        hint: 'Primero calcula el lado a con el teorema del coseno y después halla B con coseno o seno.',
        diagram: {
          kind: 'oblique',
          unit: 'cm',
          a: a2,
          b: p2.b,
          c: p2.c,
          A: p2.A,
          bGiven: `${p2.b} cm`,
          cGiven: `${p2.c} cm`,
          AGiven: `${p2.A}°`,
          highlightAngle: 'B',
        },
        steps: [
          {
            label: 'Paso 1 · Calcular el lado a',
            explanation: 'Usamos el teorema del coseno con b, c y A.',
            formulaTex: `a = \\sqrt{${p2.b}^2 + ${p2.c}^2 - 2 \\cdot ${p2.b} \\cdot ${p2.c} \\cdot \\cos ${p2.A}^\\circ} \\approx ${fmtEs(a2, 2)}\\text{ cm}`,
          },
          {
            label: 'Paso 2 · Calcular el ángulo B',
            explanation: 'Aplicamos de nuevo el teorema del coseno (o el del seno).',
            formulaTex: `\\cos B = \\dfrac{${fmtEs(a2, 2)}^2 + ${p2.c}^2 - ${p2.b}^2}{2 \\cdot ${fmtEs(a2, 2)} \\cdot ${p2.c}} \\implies B \\approx ${fmtEs(B2, 2)}^\\circ`,
          },
        ],
      },
      {
        id: `cos-m3-${v}`,
        title: 'Diagonal mayor de un paralelogramo',
        difficulty,
        statement: `Un paralelogramo tiene lados de ${p3.b} cm y ${p3.c} cm que forman un ángulo agudo de ${p3.ang}°. Calcula la longitud de su diagonal mayor.`,
        questionLabel: 'Diagonal mayor',
        unit: 'cm',
        answer: diag,
        tolerance: 0.1,
        hint: 'La diagonal mayor se opone al ángulo obtuso del paralelogramo, que mide 180° − ángulo agudo.',
        diagram: {
          kind: 'oblique',
          unit: 'cm',
          a: diag,
          b: p3.b,
          c: p3.c,
          A: obtuse,
          bGiven: `${p3.b} cm`,
          cGiven: `${p3.c} cm`,
          highlightSide: 'a',
          extraSolved: `Ángulo obtuso = 180° − ${p3.ang}° = ${obtuse}° · Diagonal D = ${fmtEs(diag, 2)} cm`,
        },
        steps: [
          {
            label: 'Paso 1 · Determinar el ángulo obtuso',
            explanation: 'En un paralelogramo los ángulos consecutivos son suplementarios.',
            formulaTex: `\\theta = 180^\\circ - ${p3.ang}^\\circ = ${obtuse}^\\circ`,
          },
          {
            label: 'Paso 2 · Aplicar el teorema del coseno',
            explanation: 'La diagonal mayor cierra el triángulo formado por los lados y el ángulo obtuso.',
            formulaTex: `D = \\sqrt{${p3.b}^2 + ${p3.c}^2 - 2 \\cdot ${p3.b} \\cdot ${p3.c} \\cdot \\cos ${obtuse}^\\circ} \\approx ${fmtEs(diag, 2)}\\text{ cm}`,
          },
        ],
      },
    ];
  }

  // Avanzado: Mediana, área desde LLL, distancia con rumbos
  const p1 = pick(
    [
      { a: 12, b: 14, c: 16 },
      { a: 10, b: 13, c: 15 },
      { a: 9, b: 12, c: 14 },
    ],
    v
  );
  const A1 = acosD((p1.b ** 2 + p1.c ** 2 - p1.a ** 2) / (2 * p1.b * p1.c));
  const area1 = 0.5 * p1.b * p1.c * sinD(A1);

  const p2 = pick(
    [
      { b: 14, c: 18, A: 64 },
      { b: 12, c: 16, A: 56 },
      { b: 10, c: 14, A: 72 },
    ],
    v
  );
  const a2 = Math.sqrt(p2.b ** 2 + p2.c ** 2 - 2 * p2.b * p2.c * cosD(p2.A));
  // Mediana desde C al punto medio de c (lado AB): m_c = sqrt((2a² + 2b² - c²)/4)
  // Actually let's compute median from B to midpoint of b (so triangle with sides c, b/2 and angle A!)
  const halfB = p2.b / 2;
  const med = Math.sqrt(halfB ** 2 + p2.c ** 2 - 2 * halfB * p2.c * cosD(p2.A));

  const p3 = pick(
    [
      { v1: 24, v2: 30, t: 2, ang: 112 },
      { v1: 18, v2: 26, t: 2.5, ang: 104 },
      { v1: 20, v2: 28, t: 1.5, ang: 120 },
    ],
    v
  );
  const d1 = p3.v1 * p3.t;
  const d2 = p3.v2 * p3.t;
  const sep = Math.sqrt(d1 ** 2 + d2 ** 2 - 2 * d1 * d2 * cosD(p3.ang));

  return [
    {
      id: `cos-a1-${v}`,
      title: 'Área de un triángulo conociendo sus tres lados',
      difficulty,
      statement: `Una parcela triangular tiene lados a = ${p1.a} m, b = ${p1.b} m y c = ${p1.c} m. Calcula su área en m² hallando primero un ángulo con el teorema del coseno.`,
      questionLabel: 'Área S',
      unit: 'm²',
      answer: area1,
      tolerance: 0.35,
      hint: 'Halla el ángulo A con el teorema del coseno y después calcula S = ½ · b · c · sen A.',
      diagram: {
        kind: 'oblique',
        unit: 'm',
        a: p1.a,
        b: p1.b,
        c: p1.c,
        A: A1,
        aGiven: `${p1.a} m`,
        bGiven: `${p1.b} m`,
        cGiven: `${p1.c} m`,
        extraSolved: `Área S = ${fmtEs(area1, 2)} m²`,
      },
      steps: [
        {
          label: 'Paso 1 · Hallar el ángulo A',
          explanation: 'Usamos el teorema del coseno en forma inversa.',
          formulaTex: `\\cos A = \\dfrac{${p1.b}^2 + ${p1.c}^2 - ${p1.a}^2}{2 \\cdot ${p1.b} \\cdot ${p1.c}} \\implies A \\approx ${fmtEs(A1, 2)}^\\circ`,
        },
        {
          label: 'Paso 2 · Calcular el área',
          explanation: 'Aplicamos la fórmula trigonométrica del área.',
          formulaTex: `S = \\dfrac{1}{2} \\cdot ${p1.b} \\cdot ${p1.c} \\cdot \\operatorname{sen} ${fmtEs(A1, 2)}^\\circ \\approx ${fmtEs(area1, 2)}\\text{ m}^2`,
        },
      ],
    },
    {
      id: `cos-a2-${v}`,
      title: 'Longitud de una mediana del triángulo',
      difficulty,
      statement: `En un triángulo ABC se conocen b = ${p2.b} cm, c = ${p2.c} cm y A = ${p2.A}°. Calcula la longitud de la mediana que une el vértice B con el punto medio M del lado b.`,
      questionLabel: 'Mediana BM',
      unit: 'cm',
      answer: med,
      tolerance: 0.1,
      hint: 'En el subtriángulo ABM conoces AM = b/2, AB = c y el ángulo comprendido A.',
      diagram: {
        kind: 'oblique',
        unit: 'cm',
        a: a2,
        b: p2.b,
        c: p2.c,
        A: p2.A,
        bGiven: `${p2.b} cm`,
        cGiven: `${p2.c} cm`,
        AGiven: `${p2.A}°`,
        extraSolved: `AM = ${fmtClean(halfB)} cm · Mediana BM = ${fmtEs(med, 2)} cm`,
      },
      steps: [
        {
          label: 'Paso 1 · Identificar el subtriángulo ABM',
          explanation: `Como M es el punto medio de b, el segmento AM mide ${fmtClean(halfB)} cm.`,
          formulaTex: `AM = \\dfrac{${p2.b}}{2} = ${fmtClean(halfB)}\\text{ cm}, \\qquad AB = ${p2.c}\\text{ cm}, \\qquad \\widehat{A} = ${p2.A}^\\circ`,
        },
        {
          label: 'Paso 2 · Aplicar el teorema del coseno en ABM',
          explanation: 'Calculamos el lado BM opuesto al ángulo A.',
          formulaTex: `BM = \\sqrt{${fmtClean(halfB)}^2 + ${p2.c}^2 - 2 \\cdot ${fmtClean(halfB)} \\cdot ${p2.c} \\cdot \\cos ${p2.A}^\\circ} \\approx ${fmtEs(med, 2)}\\text{ cm}`,
        },
      ],
    },
    {
      id: `cos-a3-${v}`,
      title: 'Separación entre dos barcos tras navegar',
      difficulty,
      statement: `Dos barcos salen simultáneamente del mismo puerto con rumbos que forman ${p3.ang}° entre sí. El primero navega a ${p3.v1} km/h y el segundo a ${p3.v2} km/h. ¿Qué distancia los separa al cabo de ${fmtClean(p3.t)} horas?`,
      questionLabel: 'Distancia',
      unit: 'km',
      answer: sep,
      tolerance: 0.15,
      hint: 'Multiplica cada velocidad por el tiempo para obtener los dos lados y luego aplica el teorema del coseno.',
      diagram: {
        kind: 'oblique',
        unit: 'km',
        a: sep,
        b: d1,
        c: d2,
        A: p3.ang,
        bGiven: `${p3.v1} km/h · ${fmtClean(p3.t)} h`,
        cGiven: `${p3.v2} km/h · ${fmtClean(p3.t)} h`,
        AGiven: `${p3.ang}°`,
        highlightSide: 'a',
        extraSolved: `d₁ = ${fmtClean(d1)} km · d₂ = ${fmtClean(d2)} km · Separación d = ${fmtEs(sep, 2)} km`,
      },
      steps: [
        {
          label: 'Paso 1 · Calcular las distancias recorridas',
          explanation: 'Multiplicamos velocidad por tiempo en cada barco.',
          formulaTex: `d_1 = ${p3.v1} \\cdot ${fmtClean(p3.t)} = ${fmtClean(d1)}\\text{ km}, \\qquad d_2 = ${p3.v2} \\cdot ${fmtClean(p3.t)} = ${fmtClean(d2)}\\text{ km}`,
        },
        {
          label: 'Paso 2 · Aplicar el teorema del coseno',
          explanation: 'Conocemos dos lados y el ángulo de salida comprendido.',
          formulaTex: `d = \\sqrt{${fmtClean(d1)}^2 + ${fmtClean(d2)}^2 - 2 \\cdot ${fmtClean(d1)} \\cdot ${fmtClean(d2)} \\cdot \\cos ${p3.ang}^\\circ} \\approx ${fmtEs(sep, 2)}\\text{ km}`,
        },
      ],
    },
  ];
}

function buildDoubleTangentExercises(difficulty: Difficulty, v: number): ExerciseItem[] {
  if (difficulty === 'basico') {
    const p1 = pick(
      [
        { alpha: 30, beta: 45, d: 30 },
        { alpha: 35, beta: 50, d: 40 },
        { alpha: 28, beta: 44, d: 35 },
      ],
      v
    );
    const x1 = (p1.d * tanD(p1.alpha)) / (tanD(p1.beta) - tanD(p1.alpha));
    const h1 = x1 * tanD(p1.beta);

    const p2 = pick(
      [
        { alpha: 32, beta: 54, d: 50 },
        { alpha: 26, beta: 48, d: 45 },
        { alpha: 34, beta: 56, d: 60 },
      ],
      v
    );
    const x2 = (p2.d * tanD(p2.alpha)) / (tanD(p2.beta) - tanD(p2.alpha));
    const h2 = x2 * tanD(p2.beta);

    const p3 = pick(
      [
        { alpha: 36, beta: 52, d: 80 },
        { alpha: 40, beta: 55, d: 70 },
        { alpha: 30, beta: 48, d: 90 },
      ],
      v
    );
    const h3 = (p3.d * tanD(p3.alpha) * tanD(p3.beta)) / (tanD(p3.alpha) + tanD(p3.beta));

    return [
      {
        id: `dt-b1-${v}`,
        title: 'Altura de una torre desde el mismo lado',
        difficulty,
        statement: `Desde un punto A se observa lo alto de una torre con ángulo de elevación α = ${p1.alpha}°. Al avanzar d = ${p1.d} m hacia la torre hasta B, el ángulo pasa a β = ${p1.beta}°. Halla la altura h de la torre.`,
        questionLabel: 'Altura h',
        unit: 'm',
        answer: h1,
        tolerance: 0.15,
        hint: 'Plantea h = x·tg β y h = (x + d)·tg α, iguala ambas ecuaciones y despeja x primero.',
        diagram: {
          kind: 'double-tangent',
          mode: 'same',
          unit: 'm',
          alphaDeg: p1.alpha,
          betaDeg: p1.beta,
          d: p1.d,
          h: h1,
          x: x1,
          dGiven: `${p1.d} m`,
          alphaGiven: `${p1.alpha}°`,
          betaGiven: `${p1.beta}°`,
          unknownKey: 'h',
        },
        steps: [
          {
            label: 'Paso 1 · Plantear el sistema',
            explanation: 'Expresamos h en ambos triángulos rectángulos.',
            formulaTex: `h = x \\operatorname{tg} ${p1.beta}^\\circ, \\qquad h = (x + ${p1.d}) \\operatorname{tg} ${p1.alpha}^\\circ`,
          },
          {
            label: 'Paso 2 · Despejar x',
            explanation: 'Igualamos ambas expresiones de h y agrupamos los términos con x.',
            formulaTex: `x = \\dfrac{${p1.d} \\cdot \\operatorname{tg} ${p1.alpha}^\\circ}{\\operatorname{tg} ${p1.beta}^\\circ - \\operatorname{tg} ${p1.alpha}^\\circ} \\approx ${fmtEs(x1, 2)}\\text{ m}`,
          },
          {
            label: 'Paso 3 · Obtener la altura h',
            explanation: 'Multiplicamos x por la tangente del ángulo mayor.',
            formulaTex: `h = ${fmtEs(x1, 2)} \\cdot \\operatorname{tg} ${p1.beta}^\\circ \\approx ${fmtEs(h1, 2)}\\text{ m}`,
          },
        ],
      },
      {
        id: `dt-b2-${v}`,
        title: 'Distancia horizontal hasta la base',
        difficulty,
        statement: `Dos puntos alineados al mismo lado de un edificio, separados por d = ${p2.d} m, observan su azotea bajo ángulos de ${p2.alpha}° y ${p2.beta}°. Calcula la distancia x desde el punto más cercano hasta la base del edificio.`,
        questionLabel: 'Distancia x',
        unit: 'm',
        answer: x2,
        tolerance: 0.15,
        hint: 'Iguala x·tg β = (x + d)·tg α y despeja directamente x.',
        diagram: {
          kind: 'double-tangent',
          mode: 'same',
          unit: 'm',
          alphaDeg: p2.alpha,
          betaDeg: p2.beta,
          d: p2.d,
          h: h2,
          x: x2,
          dGiven: `${p2.d} m`,
          alphaGiven: `${p2.alpha}°`,
          betaGiven: `${p2.beta}°`,
          unknownKey: 'x',
        },
        steps: [
          {
            label: 'Paso 1 · Igualar la altura en ambos triángulos',
            explanation: 'Ambos triángulos rectángulos comparten la altura h.',
            formulaTex: `x \\operatorname{tg} ${p2.beta}^\\circ = (x + ${p2.d}) \\operatorname{tg} ${p2.alpha}^\\circ`,
          },
          {
            label: 'Paso 2 · Despejar x',
            explanation: 'Pasamos los términos en x al primer miembro.',
            formulaTex: `x = \\dfrac{${p2.d} \\cdot \\operatorname{tg} ${p2.alpha}^\\circ}{\\operatorname{tg} ${p2.beta}^\\circ - \\operatorname{tg} ${p2.alpha}^\\circ} \\approx ${fmtEs(x2, 2)}\\text{ m}`,
          },
        ],
      },
      {
        id: `dt-b3-${v}`,
        title: 'Globo observado desde lados opuestos',
        difficulty,
        statement: `Dos observadores situados en lados opuestos respecto a la vertical de un globo, separados entre sí por d = ${p3.d} m, lo ven con ángulos de elevación de ${p3.alpha}° y ${p3.beta}°. ¿A qué altura h se encuentra el globo?`,
        questionLabel: 'Altura h',
        unit: 'm',
        answer: h3,
        tolerance: 0.15,
        hint: 'Al estar en lados opuestos, las dos bases suman d: x₁ + x₂ = d, con x₁ = h/tg α y x₂ = h/tg β.',
        diagram: {
          kind: 'double-tangent',
          mode: 'opposite',
          unit: 'm',
          alphaDeg: p3.alpha,
          betaDeg: p3.beta,
          d: p3.d,
          h: h3,
          x1: h3 / tanD(p3.alpha),
          x2: h3 / tanD(p3.beta),
          dGiven: `${p3.d} m`,
          alphaGiven: `${p3.alpha}°`,
          betaGiven: `${p3.beta}°`,
          unknownKey: 'h',
        },
        steps: [
          {
            label: 'Paso 1 · Sumar las proyecciones horizontales',
            explanation: 'La distancia total d es la suma de las dos bases.',
            formulaTex: `\\dfrac{h}{\\operatorname{tg} ${p3.alpha}^\\circ} + \\dfrac{h}{\\operatorname{tg} ${p3.beta}^\\circ} = ${p3.d}`,
          },
          {
            label: 'Paso 2 · Despejar la altura h',
            explanation: 'Sacamos factor común h y despejamos.',
            formulaTex: `h = \\dfrac{${p3.d} \\cdot \\operatorname{tg} ${p3.alpha}^\\circ \\cdot \\operatorname{tg} ${p3.beta}^\\circ}{\\operatorname{tg} ${p3.alpha}^\\circ + \\operatorname{tg} ${p3.beta}^\\circ} \\approx ${fmtEs(h3, 2)}\\text{ m}`,
          },
        ],
      },
    ];
  }

  if (difficulty === 'intermedio') {
    // Ex 1: Incluye altura del teodolito / observador
    const p1 = pick(
      [
        { alpha: 29, beta: 46, d: 35, eye: 1.6 },
        { alpha: 33, beta: 51, d: 28, eye: 1.7 },
        { alpha: 27, beta: 42, d: 42, eye: 1.5 },
      ],
      v
    );
    const hTri1 = (p1.d * tanD(p1.alpha) * tanD(p1.beta)) / (tanD(p1.beta) - tanD(p1.alpha));
    const hTotal1 = hTri1 + p1.eye;

    // Ex 2: Conocida la altura y dos ángulos, hallar separación d entre observadores (mismo lado)
    const p2 = pick(
      [
        { alpha: 24, beta: 48, h: 65 },
        { alpha: 28, beta: 52, h: 80 },
        { alpha: 22, beta: 45, h: 55 },
      ],
      v
    );
    const xFar2 = p2.h / tanD(p2.alpha);
    const xNear2 = p2.h / tanD(p2.beta);
    const d2 = xFar2 - xNear2;

    // Ex 3: Lados opuestos pidiendo distancia a la vertical del primer observador
    const p3 = pick(
      [
        { alpha: 38, beta: 54, d: 120 },
        { alpha: 35, beta: 58, d: 100 },
        { alpha: 42, beta: 60, d: 140 },
      ],
      v
    );
    const h3 = (p3.d * tanD(p3.alpha) * tanD(p3.beta)) / (tanD(p3.alpha) + tanD(p3.beta));
    const x1_3 = h3 / tanD(p3.alpha);

    return [
      {
        id: `dt-m1-${v}`,
        title: 'Altura de un campanario con teodolito',
        difficulty,
        statement: `Con un teodolito situado a ${fmtClean(p1.eye)} m del suelo se mide un ángulo de ${p1.alpha}° hacia lo alto de un campanario. Al acercarse ${p1.d} m en línea recta, el ángulo es de ${p1.beta}°. Calcula la altura total del campanario desde el suelo.`,
        questionLabel: 'Altura total',
        unit: 'm',
        answer: hTotal1,
        tolerance: 0.15,
        hint: 'Resuelve primero la altura sobre la horizontal del teodolito con la doble tangente y suma al final la altura del instrumento.',
        diagram: {
          kind: 'double-tangent',
          mode: 'same',
          unit: 'm',
          alphaDeg: p1.alpha,
          betaDeg: p1.beta,
          d: p1.d,
          h: hTri1,
          x: hTri1 / tanD(p1.beta),
          dGiven: `${p1.d} m`,
          alphaGiven: `${p1.alpha}°`,
          betaGiven: `${p1.beta}°`,
          unknownKey: 'h',
          extraSolved: `Altura total = ${fmtEs(hTri1, 2)} + ${fmtClean(p1.eye)} = ${fmtEs(hTotal1, 2)} m`,
        },
        steps: [
          {
            label: 'Paso 1 · Calcular la altura sobre el nivel del teodolito',
            explanation: 'Aplicamos el método de la doble tangente en el mismo lado.',
            formulaTex: `h = \\dfrac{${p1.d} \\cdot \\operatorname{tg} ${p1.alpha}^\\circ \\cdot \\operatorname{tg} ${p1.beta}^\\circ}{\\operatorname{tg} ${p1.beta}^\\circ - \\operatorname{tg} ${p1.alpha}^\\circ} \\approx ${fmtEs(hTri1, 2)}\\text{ m}`,
          },
          {
            label: 'Paso 2 · Sumar la altura del teodolito',
            explanation: 'Añadimos la elevación inicial respecto al suelo.',
            formulaTex: `H_{\\text{total}} = ${fmtEs(hTri1, 2)} + ${fmtClean(p1.eye)} \\approx ${fmtEs(hTotal1, 2)}\\text{ m}`,
          },
        ],
      },
      {
        id: `dt-m2-${v}`,
        title: 'Distancia entre dos barcos desde un faro',
        difficulty,
        statement: `Desde lo alto de un faro de ${p2.h} m sobre el nivel del mar se observan dos barcos alineados al mismo lado con ángulos de depresión de ${p2.alpha}° y ${p2.beta}°. ¿Qué distancia d separa ambos barcos?`,
        questionLabel: 'Distancia d',
        unit: 'm',
        answer: d2,
        tolerance: 0.2,
        hint: 'Por ángulos alternos internos, los ángulos desde cada barco hacia el faro coinciden con los de depresión. Calcula cada base y réstalas.',
        diagram: {
          kind: 'double-tangent',
          mode: 'same',
          unit: 'm',
          alphaDeg: p2.alpha,
          betaDeg: p2.beta,
          d: d2,
          h: p2.h,
          x: xNear2,
          hGiven: `${p2.h} m`,
          alphaGiven: `${p2.alpha}°`,
          betaGiven: `${p2.beta}°`,
          unknownKey: 'd',
        },
        steps: [
          {
            label: 'Paso 1 · Calcular la distancia de cada barco al faro',
            explanation: 'Usamos la tangente en cada triángulo rectángulo.',
            formulaTex: `x_1 = \\dfrac{${p2.h}}{\\operatorname{tg} ${p2.beta}^\\circ} \\approx ${fmtEs(xNear2, 2)}\\text{ m}, \\qquad x_2 = \\dfrac{${p2.h}}{\\operatorname{tg} ${p2.alpha}^\\circ} \\approx ${fmtEs(xFar2, 2)}\\text{ m}`,
          },
          {
            label: 'Paso 2 · Restar las distancias',
            explanation: 'La separación entre los barcos es la diferencia de sus bases.',
            formulaTex: `d = x_2 - x_1 \\approx ${fmtEs(xFar2, 2)} - ${fmtEs(xNear2, 2)} \\approx ${fmtEs(d2, 2)}\\text{ m}`,
          },
        ],
      },
      {
        id: `dt-m3-${v}`,
        title: 'Posición horizontal de un dron entre dos estaciones',
        difficulty,
        statement: `Dos estaciones A y B separadas por d = ${p3.d} m siguen un dron que vuela entre ambas con ángulos de elevación de ${p3.alpha}° desde A y ${p3.beta}° desde B. Calcula la distancia horizontal desde A hasta la vertical del dron.`,
        questionLabel: 'Distancia x₁',
        unit: 'm',
        answer: x1_3,
        tolerance: 0.18,
        hint: 'Halla primero la altura h del dron con la doble tangente en lados opuestos y luego calcula x₁ = h / tg α.',
        diagram: {
          kind: 'double-tangent',
          mode: 'opposite',
          unit: 'm',
          alphaDeg: p3.alpha,
          betaDeg: p3.beta,
          d: p3.d,
          h: h3,
          x1: x1_3,
          x2: p3.d - x1_3,
          dGiven: `${p3.d} m`,
          alphaGiven: `${p3.alpha}°`,
          betaGiven: `${p3.beta}°`,
          unknownKey: 'x1',
        },
        steps: [
          {
            label: 'Paso 1 · Hallar la altura h del dron',
            explanation: 'Como las estaciones están en lados opuestos, sumamos las tangentes en el denominador.',
            formulaTex: `h = \\dfrac{${p3.d} \\cdot \\operatorname{tg} ${p3.alpha}^\\circ \\cdot \\operatorname{tg} ${p3.beta}^\\circ}{\\operatorname{tg} ${p3.alpha}^\\circ + \\operatorname{tg} ${p3.beta}^\\circ} \\approx ${fmtEs(h3, 2)}\\text{ m}`,
          },
          {
            label: 'Paso 2 · Calcular la distancia horizontal desde A',
            explanation: 'Despejamos el cateto contiguo del primer triángulo.',
            formulaTex: `x_1 = \\dfrac{h}{\\operatorname{tg} ${p3.alpha}^\\circ} \\approx ${fmtEs(x1_3, 2)}\\text{ m}`,
          },
        ],
      },
    ];
  }

  // Avanzado: Antena sobre edificio, montaña con avance medido en km, línea visual inclinada
  const p1 = pick(
    [
      { baseH: 36, alpha: 42, beta: 54 },
      { baseH: 45, alpha: 38, beta: 49 },
      { baseH: 30, alpha: 40, beta: 55 },
    ],
    v
  );
  const dist1 = p1.baseH / tanD(p1.alpha);
  const totalH1 = dist1 * tanD(p1.beta);
  const antenna1 = totalH1 - p1.baseH;

  const p2 = pick(
    [
      { alpha: 24, beta: 38, d: 250 },
      { alpha: 21, beta: 34, d: 300 },
      { alpha: 26, beta: 41, d: 200 },
    ],
    v
  );
  const h2 = (p2.d * tanD(p2.alpha) * tanD(p2.beta)) / (tanD(p2.beta) - tanD(p2.alpha));
  const visual2 = h2 / sinD(p2.beta);

  const p3 = pick(
    [
      { alpha: 28, beta: 46, d: 180 },
      { alpha: 32, beta: 52, d: 150 },
      { alpha: 25, beta: 43, d: 210 },
    ],
    v
  );
  const h3 = (p3.d * tanD(p3.alpha) * tanD(p3.beta)) / (tanD(p3.alpha) + tanD(p3.beta));
  const distA3 = h3 / sinD(p3.alpha);

  return [
    {
      id: `dt-a1-${v}`,
      title: 'Altura de una antena sobre un edificio',
      difficulty,
      statement: `Sobre un edificio de ${p1.baseH} m de altura se levanta una antena. Desde un punto del suelo se observa la base de la antena bajo un ángulo de ${p1.alpha}° y su extremo superior bajo ${p1.beta}°. Calcula la altura de la antena.`,
      questionLabel: 'Altura antena',
      unit: 'm',
      answer: antenna1,
      tolerance: 0.15,
      hint: 'Halla primero la distancia x al edificio usando el ángulo de la base (tg α = H_edificio / x), y después la altura total con tg β.',
      diagram: {
        kind: 'right',
        unit: 'm',
        a: Math.hypot(dist1, totalH1),
        b: totalH1,
        c: dist1,
        B: p1.beta,
        C: 90 - p1.beta,
        bGiven: `${p1.baseH} m`,
        angleBGiven: `${p1.alpha}° / ${p1.beta}°`,
        unknownKey: 'b',
        extraSolved: `H total = ${fmtEs(totalH1, 2)} m · Antena = ${fmtEs(antenna1, 2)} m`,
      },
      steps: [
        {
          label: 'Paso 1 · Calcular la distancia horizontal al edificio',
          explanation: 'El ángulo menor apunta a la azotea del edificio.',
          formulaTex: `x = \\dfrac{${p1.baseH}}{\\operatorname{tg} ${p1.alpha}^\\circ} \\approx ${fmtEs(dist1, 2)}\\text{ m}`,
        },
        {
          label: 'Paso 2 · Calcular la altura total y restar el edificio',
          explanation: 'Con el ángulo mayor obtenemos la altura hasta la punta de la antena.',
          formulaTex: `H_{\\text{total}} = ${fmtEs(dist1, 2)} \\cdot \\operatorname{tg} ${p1.beta}^\\circ \\approx ${fmtEs(totalH1, 2)}\\text{ m} \\implies h_{\\text{antena}} = ${fmtEs(totalH1, 2)} - ${p1.baseH} \\approx ${fmtEs(antenna1, 2)}\\text{ m}`,
        },
      ],
    },
    {
      id: `dt-a2-${v}`,
      title: 'Longitud del teleférico hasta la cima',
      difficulty,
      statement: `Desde un punto A de un valle se ve una cima con ángulo de elevación de ${p2.alpha}°. Al acercarse ${p2.d} m hasta la estación B, el ángulo es de ${p2.beta}°. Calcula la longitud en línea recta del cable del teleférico desde B hasta la cima.`,
      questionLabel: 'Longitud cable',
      unit: 'm',
      answer: visual2,
      tolerance: 0.25,
      hint: 'Usa la doble tangente para hallar la altura h de la cima y luego calcula la hipotenusa del segundo triángulo: L = h / sen β.',
      diagram: {
        kind: 'double-tangent',
        mode: 'same',
        unit: 'm',
        alphaDeg: p2.alpha,
        betaDeg: p2.beta,
        d: p2.d,
        h: h2,
        x: h2 / tanD(p2.beta),
        dGiven: `${p2.d} m`,
        alphaGiven: `${p2.alpha}°`,
        betaGiven: `${p2.beta}°`,
        extraSolved: `Cable desde B: L = ${fmtEs(visual2, 2)} m`,
      },
      steps: [
        {
          label: 'Paso 1 · Hallar la altura h de la cima',
          explanation: 'Aplicamos el método de la doble tangente.',
          formulaTex: `h = \\dfrac{${p2.d} \\cdot \\operatorname{tg} ${p2.alpha}^\\circ \\cdot \\operatorname{tg} ${p2.beta}^\\circ}{\\operatorname{tg} ${p2.beta}^\\circ - \\operatorname{tg} ${p2.alpha}^\\circ} \\approx ${fmtEs(h2, 2)}\\text{ m}`,
        },
        {
          label: 'Paso 2 · Calcular la longitud del cable desde B',
          explanation: 'El cable es la hipotenusa del triángulo rectángulo con ángulo β.',
          formulaTex: `L = \\dfrac{h}{\\operatorname{sen} ${p2.beta}^\\circ} \\approx \\dfrac{${fmtEs(h2, 2)}}{\\operatorname{sen} ${p2.beta}^\\circ} \\approx ${fmtEs(visual2, 2)}\\text{ m}`,
        },
      ],
    },
    {
      id: `dt-a3-${v}`,
      title: 'Distancia visual desde el primer puesto de control',
      difficulty,
      statement: `Dos radares A y B separados por ${p3.d} m detectan un avión entre ambos con ángulos de elevación de ${p3.alpha}° desde A y ${p3.beta}° desde B. Calcula la distancia en línea recta desde el radar A hasta el avión.`,
      questionLabel: 'Distancia visual',
      unit: 'm',
      answer: distA3,
      tolerance: 0.25,
      hint: 'Puedes hallar h con doble tangente y luego d = h / sen α, o aplicar directamente el teorema del seno al triángulo completo.',
      diagram: {
        kind: 'double-tangent',
        mode: 'opposite',
        unit: 'm',
        alphaDeg: p3.alpha,
        betaDeg: p3.beta,
        d: p3.d,
        h: h3,
        x1: h3 / tanD(p3.alpha),
        x2: h3 / tanD(p3.beta),
        dGiven: `${p3.d} m`,
        alphaGiven: `${p3.alpha}°`,
        betaGiven: `${p3.beta}°`,
        extraSolved: `Distancia visual desde A: d_A = ${fmtEs(distA3, 2)} m`,
      },
      steps: [
        {
          label: 'Paso 1 · Calcular la altura h del avión',
          explanation: 'Resolvemos con doble tangente en lados opuestos.',
          formulaTex: `h = \\dfrac{${p3.d} \\cdot \\operatorname{tg} ${p3.alpha}^\\circ \\cdot \\operatorname{tg} ${p3.beta}^\\circ}{\\operatorname{tg} ${p3.alpha}^\\circ + \\operatorname{tg} ${p3.beta}^\\circ} \\approx ${fmtEs(h3, 2)}\\text{ m}`,
        },
        {
          label: 'Paso 2 · Hallar la distancia visual desde A',
          explanation: 'Dividimos la altura entre el seno del ángulo en A.',
          formulaTex: `d_A = \\dfrac{h}{\\operatorname{sen} ${p3.alpha}^\\circ} \\approx ${fmtEs(distA3, 2)}\\text{ m}`,
        },
      ],
    },
  ];
}

function buildProblemExercises(difficulty: Difficulty, v: number): ExerciseItem[] {
  if (difficulty === 'basico') {
    // Ex 1: Escalera apoyada en pared
    const p1 = pick(
      [
        { L: 6.5, ang: 68 },
        { L: 8, ang: 64 },
        { L: 5.5, ang: 72 },
      ],
      v
    );
    const h1 = p1.L * sinD(p1.ang);

    // Ex 2: Sombra de un árbol
    const p2 = pick(
      [
        { s: 14, ang: 41 },
        { s: 18, ang: 36 },
        { s: 11, ang: 48 },
      ],
      v
    );
    const h2 = p2.s * tanD(p2.ang);

    // Ex 3: Anchura de un río con triángulo rectángulo
    const p3 = pick(
      [
        { base: 45, ang: 52 },
        { base: 60, ang: 47 },
        { base: 38, ang: 58 },
      ],
      v
    );
    const w3 = p3.base * tanD(p3.ang);

    return [
      {
        id: `prob-b1-${v}`,
        title: 'Altura alcanzada por una escalera',
        difficulty,
        statement: `Una escalera de ${fmtClean(p1.L)} m se apoya sobre una pared vertical formando un ángulo de ${p1.ang}° con el suelo horizontal. ¿A qué altura de la pared llega su extremo superior?`,
        questionLabel: 'Altura alcanzada',
        unit: 'm',
        answer: h1,
        tolerance: 0.08,
        hint: 'La escalera es la hipotenusa y la altura sobre la pared es el cateto opuesto al ángulo con el suelo.',
        diagram: {
          kind: 'right',
          unit: 'm',
          a: p1.L,
          b: h1,
          c: p1.L * cosD(p1.ang),
          B: p1.ang,
          C: 90 - p1.ang,
          aGiven: `${fmtClean(p1.L)} m`,
          angleBGiven: `${p1.ang}°`,
          unknownKey: 'b',
        },
        steps: [
          {
            label: 'Paso 1 · Modelar con un triángulo rectángulo',
            explanation: 'Pared y suelo forman 90°; la escalera es la hipotenusa.',
            formulaTex: `\\operatorname{sen} ${p1.ang}^\\circ = \\dfrac{h}{${fmtClean(p1.L)}}`,
          },
          {
            label: 'Paso 2 · Despejar la altura h',
            explanation: 'Multiplicamos la longitud de la escalera por el seno del ángulo.',
            formulaTex: `h = ${fmtClean(p1.L)} \\cdot \\operatorname{sen} ${p1.ang}^\\circ \\approx ${fmtEs(h1, 2)}\\text{ m}`,
          },
        ],
      },
      {
        id: `prob-b2-${v}`,
        title: 'Altura de un árbol por su sombra',
        difficulty,
        statement: `Un árbol proyecta una sombra horizontal de ${p2.s} m cuando los rayos del sol inciden con un ángulo de ${p2.ang}° respecto al suelo. Calcula la altura del árbol.`,
        questionLabel: 'Altura del árbol',
        unit: 'm',
        answer: h2,
        tolerance: 0.08,
        hint: 'Relaciona la altura (opuesto) con la sombra (contiguo) mediante la tangente.',
        diagram: {
          kind: 'right',
          unit: 'm',
          a: p2.s / cosD(p2.ang),
          b: h2,
          c: p2.s,
          B: p2.ang,
          C: 90 - p2.ang,
          cGiven: `${p2.s} m`,
          angleBGiven: `${p2.ang}°`,
          unknownKey: 'b',
        },
        steps: [
          {
            label: 'Paso 1 · Plantear la tangente',
            explanation: 'La sombra es el cateto contiguo y la altura del árbol el opuesto.',
            formulaTex: `\\operatorname{tg} ${p2.ang}^\\circ = \\dfrac{h}{${p2.s}}`,
          },
          {
            label: 'Paso 2 · Calcular h',
            explanation: 'Multiplicamos la longitud de la sombra por la tangente.',
            formulaTex: `h = ${p2.s} \\cdot \\operatorname{tg} ${p2.ang}^\\circ \\approx ${fmtEs(h2, 2)}\\text{ m}`,
          },
        ],
      },
      {
        id: `prob-b3-${v}`,
        title: 'Anchura de un río desde la orilla',
        difficulty,
        statement: `Para medir la anchura de un río, un topógrafo se sitúa frente a un árbol en la orilla opuesta, camina ${p3.base} m paralelo a la orilla y mide un ángulo de ${p3.ang}° hacia el árbol. Calcula la anchura del río.`,
        questionLabel: 'Anchura del río',
        unit: 'm',
        answer: w3,
        tolerance: 0.12,
        hint: 'El recorrido por la orilla y la anchura forman un ángulo recto.',
        diagram: {
          kind: 'right',
          unit: 'm',
          a: p3.base / cosD(p3.ang),
          b: w3,
          c: p3.base,
          B: p3.ang,
          C: 90 - p3.ang,
          cGiven: `${p3.base} m`,
          angleBGiven: `${p3.ang}°`,
          unknownKey: 'b',
        },
        steps: [
          {
            label: 'Paso 1 · Relacionar anchura y base',
            explanation: 'La anchura w es opuesta al ángulo medido y la base es contigua.',
            formulaTex: `\\operatorname{tg} ${p3.ang}^\\circ = \\dfrac{w}{${p3.base}}`,
          },
          {
            label: 'Paso 2 · Obtener la anchura',
            explanation: 'Despejamos w.',
            formulaTex: `w = ${p3.base} \\cdot \\operatorname{tg} ${p3.ang}^\\circ \\approx ${fmtEs(w3, 2)}\\text{ m}`,
          },
        ],
      },
    ];
  }

  if (difficulty === 'intermedio') {
    // Ex 1: Distancia entre dos árboles al otro lado de un lago (Teorema del coseno)
    const p1 = pick(
      [
        { b: 140, c: 190, A: 68 },
        { b: 120, c: 175, A: 74 },
        { b: 160, c: 210, A: 62 },
      ],
      v
    );
    const d1 = Math.sqrt(p1.b ** 2 + p1.c ** 2 - 2 * p1.b * p1.c * cosD(p1.A));

    // Ex 2: Triangulación de un barco desde dos faros (Teorema del seno)
    const p2 = pick(
      [
        { c: 8, A: 54, B: 68 },
        { c: 12, A: 48, B: 73 },
        { c: 10, A: 61, B: 59 },
      ],
      v
    );
    const C2 = 180 - p2.A - p2.B;
    const b2 = (p2.c * sinD(p2.B)) / sinD(C2); // distancia desde faro A al barco
    const a2 = (p2.c * sinD(p2.A)) / sinD(C2);

    // Ex 3: Ángulo de inclinación de un túnel (Teorema del coseno LLL)
    const p3 = pick(
      [
        { a: 320, b: 250, c: 210 },
        { a: 280, b: 220, c: 190 },
        { a: 350, b: 260, c: 230 },
      ],
      v
    );
    const A3 = acosD((p3.b ** 2 + p3.c ** 2 - p3.a ** 2) / (2 * p3.b * p3.c));

    return [
      {
        id: `prob-m1-${v}`,
        title: 'Anchura de un lago entre dos embarcaderos',
        difficulty,
        statement: `Desde un mirador O se miden las distancias a dos embarcaderos A y B situados en orillas opuestas de un lago: OA = ${p1.b} m y OB = ${p1.c} m. Si el ángulo entre ambas visuales es de ${p1.A}°, ¿qué distancia separa los embarcaderos?`,
        questionLabel: 'Distancia AB',
        unit: 'm',
        answer: d1,
        tolerance: 0.25,
        hint: 'Conoces dos lados y el ángulo comprendido: aplica el teorema del coseno.',
        diagram: {
          kind: 'oblique',
          unit: 'm',
          a: d1,
          b: p1.b,
          c: p1.c,
          A: p1.A,
          bGiven: `${p1.b} m`,
          cGiven: `${p1.c} m`,
          AGiven: `${p1.A}°`,
          highlightSide: 'a',
        },
        steps: [
          {
            label: 'Paso 1 · Aplicar el teorema del coseno',
            explanation: 'El segmento AB es el lado opuesto al ángulo medido en el mirador.',
            formulaTex: `AB^2 = ${p1.b}^2 + ${p1.c}^2 - 2 \\cdot ${p1.b} \\cdot ${p1.c} \\cdot \\cos ${p1.A}^\\circ \\approx ${fmtEs(d1 * d1, 2)}`,
          },
          {
            label: 'Paso 2 · Extraer la raíz cuadrada',
            explanation: 'Obtenemos la distancia entre ambos embarcaderos.',
            formulaTex: `AB = \\sqrt{${fmtEs(d1 * d1, 2)}} \\approx ${fmtEs(d1, 2)}\\text{ m}`,
          },
        ],
      },
      {
        id: `prob-m2-${v}`,
        title: 'Distancia de un barco al faro A',
        difficulty,
        statement: `Dos faros A y B distan ${p2.c} km en línea recta. Un barco C es avistado desde A con un ángulo de ${p2.A}° respecto a la línea AB, y desde B con un ángulo de ${p2.B}°. Calcula la distancia del barco al faro A (lado b).`,
        questionLabel: 'Distancia AC',
        unit: 'km',
        answer: b2,
        tolerance: 0.08,
        hint: 'Calcula primero el ángulo en el barco C = 180° − A − B y luego aplica el teorema del seno.',
        diagram: {
          kind: 'oblique',
          unit: 'km',
          a: a2,
          b: b2,
          c: p2.c,
          A: p2.A,
          cGiven: `${p2.c} km`,
          AGiven: `${p2.A}°`,
          BGiven: `${p2.B}°`,
          highlightSide: 'b',
        },
        steps: [
          {
            label: 'Paso 1 · Calcular el ángulo C en el barco',
            explanation: 'Restamos los dos ángulos conocidos de 180°.',
            formulaTex: `C = 180^\\circ - ${p2.A}^\\circ - ${p2.B}^\\circ = ${C2}^\\circ`,
          },
          {
            label: 'Paso 2 · Aplicar el teorema del seno',
            explanation: 'El lado AC (b) se opone al ángulo B.',
            formulaTex: `AC = \\dfrac{${p2.c} \\cdot \\operatorname{sen} ${p2.B}^\\circ}{\\operatorname{sen} ${C2}^\\circ} \\approx ${fmtEs(b2, 2)}\\text{ km}`,
          },
        ],
      },
      {
        id: `prob-m3-${v}`,
        title: 'Ángulo de visión de una parcela triangular',
        difficulty,
        statement: `Tres balizas forman un triángulo con distancias a = ${p3.a} m, b = ${p3.b} m y c = ${p3.c} m. Calcula el ángulo A formado en el vértice opuesto al lado de ${p3.a} m.`,
        questionLabel: 'Ángulo A',
        unit: '°',
        answer: A3,
        tolerance: 0.15,
        hint: 'Con los tres lados conocidos, aplica cos A = (b² + c² − a²) / (2bc).',
        diagram: {
          kind: 'oblique',
          unit: 'm',
          a: p3.a,
          b: p3.b,
          c: p3.c,
          A: A3,
          aGiven: `${p3.a} m`,
          bGiven: `${p3.b} m`,
          cGiven: `${p3.c} m`,
          highlightAngle: 'A',
        },
        steps: [
          {
            label: 'Paso 1 · Calcular el coseno del ángulo A',
            explanation: 'Sustituimos los tres lados en la fórmula del coseno.',
            formulaTex: `\\cos A = \\dfrac{${p3.b}^2 + ${p3.c}^2 - ${p3.a}^2}{2 \\cdot ${p3.b} \\cdot ${p3.c}} \\approx ${fmtEs((p3.b ** 2 + p3.c ** 2 - p3.a ** 2) / (2 * p3.b * p3.c), 4)}`,
          },
          {
            label: 'Paso 2 · Obtener A con arccos',
            explanation: 'Determinamos el ángulo en grados.',
            formulaTex: `A = \\arccos(${fmtEs((p3.b ** 2 + p3.c ** 2 - p3.a ** 2) / (2 * p3.b * p3.c), 4)}) \\approx ${fmtEs(A3, 2)}^\\circ`,
          },
        ],
      },
    ];
  }

  // Avanzado: Torre inclinada, altura de montaña desde dos puntos + desnivel, distancia entre dos barcos desde faro con ángulos horizontales
  const p1 = pick(
    [
      { dist: 38, elev: 44, lean: 7 },
      { dist: 45, elev: 41, lean: 6 },
      { dist: 32, elev: 48, lean: 8 },
    ],
    v
  );
  // Torre inclinada alejándose del observador -> ángulo interior en la base = 90 + lean
  const baseAngle1 = 90 + p1.lean;
  const topAngle1 = 180 - p1.elev - baseAngle1;
  const towerL1 = (p1.dist * sinD(p1.elev)) / sinD(topAngle1);

  const p2 = pick(
    [
      { d: 350, alpha: 26, beta: 42 },
      { d: 420, alpha: 23, beta: 39 },
      { d: 280, alpha: 29, beta: 46 },
    ],
    v
  );
  const mountainH2 =
    (p2.d * tanD(p2.alpha) * tanD(p2.beta)) / (tanD(p2.beta) - tanD(p2.alpha));

  // Ex 3: Altura de una colina con dos observaciones y suma de cota base
  const p3 = pick(
    [
      { c: 600, A: 48, B: 64, elevC: 28 },
      { c: 500, A: 52, B: 58, elevC: 32 },
      { c: 700, A: 44, B: 66, elevC: 25 },
    ],
    v
  );
  // Two points A, B at distance c on flat ground see base P of tower with angles A, B; from A elevation to top is elevC
  const P3 = 180 - p3.A - p3.B;
  const AP3 = (p3.c * sinD(p3.B)) / sinD(P3);
  const BP3 = (p3.c * sinD(p3.A)) / sinD(P3);
  const towerH3 = AP3 * tanD(p3.elevC);

  return [
    {
      id: `prob-a1-${v}`,
      title: 'Longitud de una torre inclinada',
      difficulty,
      statement: `Una torre está inclinada ${p1.lean}° alejándose de un observador situado a ${p1.dist} m de su base en terreno llano. Si el ángulo de elevación hasta la cúspide es de ${p1.elev}°, calcula la longitud real de la torre.`,
      questionLabel: 'Longitud de la torre',
      unit: 'm',
      answer: towerL1,
      tolerance: 0.15,
      hint: 'Al alejarse de la vertical, el ángulo interior en la base de la torre es 90° + inclinación. Halla el ángulo en la cúspide y aplica el teorema del seno.',
      diagram: {
        kind: 'oblique',
        unit: 'm',
        a: towerL1,
        b: (p1.dist * sinD(baseAngle1)) / sinD(topAngle1),
        c: p1.dist,
        A: p1.elev,
        cGiven: `${p1.dist} m`,
        AGiven: `${p1.elev}°`,
        highlightSide: 'a',
        extraSolved: `Inclinación ${p1.lean}° → B = ${baseAngle1}° · C = ${topAngle1}° · L = ${fmtEs(towerL1, 2)} m`,
      },
      steps: [
        {
          label: 'Paso 1 · Determinar los ángulos del triángulo',
          explanation: 'El ángulo en la base mide 90° + inclinación, y el ángulo en la cima completa 180°.',
          formulaTex: `B = 90^\\circ + ${p1.lean}^\\circ = ${baseAngle1}^\\circ, \\qquad C = 180^\\circ - ${p1.elev}^\\circ - ${baseAngle1}^\\circ = ${topAngle1}^\\circ`,
        },
        {
          label: 'Paso 2 · Aplicar el teorema del seno',
          explanation: 'Relacionamos la longitud L de la torre con la distancia en el suelo.',
          formulaTex: `L = \\dfrac{${p1.dist} \\cdot \\operatorname{sen} ${p1.elev}^\\circ}{\\operatorname{sen} ${topAngle1}^\\circ} \\approx ${fmtEs(towerL1, 2)}\\text{ m}`,
        },
      ],
    },
    {
      id: `prob-a2-${v}`,
      title: 'Altitud de una cumbre inaccesible',
      difficulty,
      statement: `Un montañero mide un ángulo de elevación de ${p2.alpha}° hacia una cumbre. Tras avanzar ${p2.d} m en línea recta hacia la montaña por una llanura horizontal, el nuevo ángulo es de ${p2.beta}°. ¿Qué altura tiene la montaña sobre la llanura?`,
      questionLabel: 'Altura cumbre',
      unit: 'm',
      answer: mountainH2,
      tolerance: 0.35,
      hint: 'Aplica el método de la doble tangente en el mismo lado.',
      diagram: {
        kind: 'double-tangent',
        mode: 'same',
        unit: 'm',
        alphaDeg: p2.alpha,
        betaDeg: p2.beta,
        d: p2.d,
        h: mountainH2,
        x: mountainH2 / tanD(p2.beta),
        dGiven: `${p2.d} m`,
        alphaGiven: `${p2.alpha}°`,
        betaGiven: `${p2.beta}°`,
        unknownKey: 'h',
      },
      steps: [
        {
          label: 'Paso 1 · Plantear la fórmula de la doble tangente',
          explanation: 'Los dos puntos de observación están alineados al mismo lado de la montaña.',
          formulaTex: `h = \\dfrac{${p2.d} \\cdot \\operatorname{tg} ${p2.alpha}^\\circ \\cdot \\operatorname{tg} ${p2.beta}^\\circ}{\\operatorname{tg} ${p2.beta}^\\circ - \\operatorname{tg} ${p2.alpha}^\\circ}`,
        },
        {
          label: 'Paso 2 · Evaluar la altura',
          explanation: 'Calculamos numerador y denominador con cuatro decimales.',
          formulaTex: `h \\approx ${fmtEs(mountainH2, 2)}\\text{ m}`,
        },
      ],
    },
    {
      id: `prob-a3-${v}`,
      title: 'Triangulación en el plano y altura vertical (3D)',
      difficulty,
      statement: `Desde dos hitos A y B en terreno llano separados ${p3.c} m se divisa la base P de una antena con ángulos ∠PAB = ${p3.A}° y ∠PBA = ${p3.B}°. Además, desde A el ángulo de elevación hasta la punta de la antena es de ${p3.elevC}°. Halla la altura de la antena.`,
      questionLabel: 'Altura antena',
      unit: 'm',
      answer: towerH3,
      tolerance: 0.4,
      hint: 'Primero resuelve el triángulo horizontal ABP con el teorema del seno para hallar AP; luego usa tg(elevación) = h / AP.',
      diagram: {
        kind: 'oblique',
        unit: 'm',
        a: BP3,
        b: AP3,
        c: p3.c,
        A: p3.A,
        cGiven: `${p3.c} m`,
        AGiven: `${p3.A}°`,
        BGiven: `${p3.B}°`,
        highlightSide: 'b',
        extraSolved: `AP = ${fmtEs(AP3, 2)} m · Altura antena h = ${fmtEs(towerH3, 2)} m`,
      },
      steps: [
        {
          label: 'Paso 1 · Calcular la distancia horizontal AP',
          explanation: `En el triángulo horizontal ABP, el ángulo en P vale 180° − ${p3.A}° − ${p3.B}° = ${P3}°.`,
          formulaTex: `AP = \\dfrac{${p3.c} \\cdot \\operatorname{sen} ${p3.B}^\\circ}{\\operatorname{sen} ${P3}^\\circ} \\approx ${fmtEs(AP3, 2)}\\text{ m}`,
        },
        {
          label: 'Paso 2 · Hallar la altura en el triángulo vertical',
          explanation: 'Con la distancia AP y el ángulo de elevación desde A aplicamos la tangente.',
          formulaTex: `h = AP \\cdot \\operatorname{tg} ${p3.elevC}^\\circ \\approx ${fmtEs(AP3, 2)} \\cdot \\operatorname{tg} ${p3.elevC}^\\circ \\approx ${fmtEs(towerH3, 2)}\\text{ m}`,
        },
      ],
    },
  ];
}
