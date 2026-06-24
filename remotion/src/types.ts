export interface Visual {
  type: 'text_label' | 'array' | 'arrow' | 'box' | 'code';
  text?: string;
  x?: number;
  y?: number;
  values?: (string | number)[];
  highlight?: number;
  x1?: number;
  y1?: number;
  x2?: number;
  y2?: number;
  w?: number;
  h?: number;
  lines?: string[];
}

export interface Scene {
  title: string;
  narration: string;
  stick_man_action: string;
  duration_seconds: number;
  visuals: Visual[];
}

export interface Script {
  topic: string;
  scenes: Scene[];
}

export interface VideoProps extends Record<string, unknown> {
  script: Script;
}
