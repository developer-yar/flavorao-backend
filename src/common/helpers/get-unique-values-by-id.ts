type ObjectWithIdProp = {
  id: number;
};

export const getUniqueValuesById = <T extends ObjectWithIdProp>(data: T[]): T[] =>
  Array.from(new Map(data.map((item) => [item.id, item])).values());
