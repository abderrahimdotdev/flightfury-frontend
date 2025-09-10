export type SingleAircraft = {
  readonly icaoCode: string;
  manufacturer: string;
  manufacturerId: number;
  modelFAA: string;
  modelBADA: string;
  physicalClassEngine: string;
  numEngines: number;
  length: number;
  height: number;
  wingspan: number;
  maxSpeed: number;
  weight: number;
  imageUrl: string;
  readonly _links?: {
    self: {
      href: string;
    };
    aircraft: {
      href: string;
    };
  };
};

export type AircraftsList = {
  _embedded: {
    aircrafts: SingleAircraft[];
    _links?: {
      self: {
        href: string;
      };
    };
  },
  page?: {
    size: number;
    totalElements: number;
    totalPages: number;
    number: number;
  };
};

export type AircraftStats =
  | {
      readonly maxSpeed: number;
      readonly maxHeight: number;
      readonly maxWeight: number;
      readonly maxWingspan: number;
      readonly maxLength: number;
    };

  