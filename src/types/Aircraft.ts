export type SingleAircraft =
  {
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
      _links?: any[];
    }
  | {};
export type AircraftStats =
  {
      readonly maxSpeed: number;
      readonly maxHeight: number;
      readonly maxWeight: number;
      readonly maxWingspan: number;
      readonly maxLength: number;
    }
  | {};

type AircraftProps = {
  readonly icaoCode: string | null;
};
