type BaseDecoration = {
  id: number;
  color: string;
};

type PositionedDecoration = BaseDecoration & {
  x: number;
  y: number;
};

export type Ornament = PositionedDecoration & {
  type: "ornament";
};

export type Light = PositionedDecoration & {
  type: "light";
};

export type Bell = PositionedDecoration & {
  type: "bell";
};

export type Gift = PositionedDecoration & {
  type: "gift";
};

export type Ribbon = BaseDecoration & {
  type: "ribbon";
  path: string;
};

export type Decoration = Ornament | Light | Bell | Gift | Ribbon;
