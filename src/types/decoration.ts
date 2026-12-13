export type Ornament = {
  id: number;
  type: "ornament";
  x: number;
  y: number;
  color: string;
};

export type Light = {
  id: number;
  type: "light";
  x: number;
  y: number;
  color: string;
};

export type Ribbon = {
  id: number;
  type: "ribbon";
  path: string;
  color: string;
};

export type Decoration = Ornament | Light | Ribbon;
