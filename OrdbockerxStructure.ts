import { NodeType, AssetType, SimulationType } from "./Enumeration";
import { Boundary, BoundType, NumberRange } from "./Numerics";

export interface Ordbocker {
  data?: Ordbocker_Data;
  sources: Map<string, Ordbocker_Source>;
  feeders: Map<string, Ordbocker_Feeder>;
  substations: Map<string, Ordbocker_Substation>;
  nodes: Map<string, Ordbocker_Node>;
  nodeConnections: Map<string, Ordbocker_NodeConnection>;
  cables: Map<string, Ordbocker_Cable>;
  transformers: Map<string, Ordbocker_Transformer>;
  assets: Map<string, Ordbocker_Asset>;
  profiles: Map<string, Ordbocker_Profile>;
  errors: { key: string; messages: string[] }[];
}

export interface Ordbocker_Data {
  networkId: string;
  networkName: string;
  scenarioName: string;
  simulationCAT: SimulationType;
  createTime: Date;

  frequency_Hz?: number;
  base_MVA?: number;
  base_kV?: number;
  maxVoltage_pu?: number;
  minVoltage_pu?: number;
  minPowerFactor?: number;
  remarks?: string;
}

export interface Ordbocker_Source {
  name: string;
  feederCount: number;
  substationCount: number;
  nodeCount: number;
  cableCount: number;
  transformerCount: number;
}

export interface Ordbocker_Feeder {
  name: string;
  sources: string[];
  substationCount: number;
  nodeCount: number;
  cableCount: number;
  transformerCount: number;
}

export interface Ordbocker_Substation {
  name: string;
  sources: string[];
  feeders: string[];
  geometry?: string;
  latitude?: number;
  longitude?: number;
  isSource: boolean;
  capacity_MVA: number;
  peakDemand_MVA: number;
  peakDemand_Index: number;
  remarks?: string;
  nodes: string[];
  nodeConnections: string[];
  cables: string[];
  transformers: string[];
  assets: string[];
}

export interface Ordbocker_Node {
  id: string;
  name: string;
  substation: string;
  nodeType: NodeType;
  nominalVoltage_kV?: number;
  remarks?: string;
  nodeConnections: string[];
}

export interface Ordbocker_NodeConnection {
  id: string;
  substation: string;
  originNode: string;
  destinationNode: string;
  status: boolean;
  remarks?: string;
}

export interface Ordbocker_Cable {
  id: string;
  name: string;
  sources: string[];
  feeders: string[];
  originNode: string;
  originSubstation: string;
  destinationNode: string;
  destinationSubstation: string;
  geometry?: string;
  cableType?: string;
  cableSize?: string;
  R_ohm_per_km?: number;
  X_ohm_per_km?: number;
  length_km?: number;
  powerLimit_MVA?: number;
  status: boolean;
  remarks?: string;
  originLatitude?: number;
  originLongitude?: number;
  destinationLatitude?: number;
  destinationLongitude?: number;
}

export interface Ordbocker_Transformer {
  id: string;
  name: string;
  sources: string[];
  feeders: string[];
  substation: string;
  primaryNode: string;
  secondaryNode: string;
  primaryVoltage_kV?: number;
  secondaryVoltage_kV?: number;
  XHL_percent?: number;
  phaseShift_deg?: number;
  rating_MVA?: number;
  peakDemand_MVA?: number;
  status: boolean;
  remarks?: string;
  assets: string[];
}

export interface Ordbocker_Asset {
  id: string;
  name: string;
  node: string;
  substation: string;
  latitude?: number;
  longitude?: number;
  isCoordUserSpecified: boolean;
  category: AssetType;
  grouping?: string;
  profile?: string;
  remarks?: string;
}

export interface Ordbocker_Profile {
  id?: string;
  name: string;
  demands: Ordbocker_Demand[];
}

export interface Ordbocker_Demand {
  timestamp: Date;
  P_kW: number;
  Q_kVAR: number;
}

export class Ordbocker_Attributes {
  public readonly data: Ordbocker_Attribute = {
    key: "data",
    attributes: [
      { key: "networkName", boundary: new Boundary(false, BoundType.StringStrict), isMandatory: true },
      { key: "scenarioName", boundary: new Boundary(false, BoundType.StringStrict), isMandatory: true },
      { key: "simulationCAT", boundary: new Boundary(false, undefined, NumberRange.ZeroPositive), isMandatory: true },
      { key: "frequency_Hz", boundary: new Boundary(true, undefined, NumberRange.NonZeroPositive), isMandatory: false },
      { key: "base_MVA", boundary: new Boundary(true, undefined, NumberRange.NonZeroPositive), isMandatory: false },
      { key: "base_kV", boundary: new Boundary(true, undefined, NumberRange.NonZeroPositive), isMandatory: false },
      { key: "maxVoltage_pu", boundary: new Boundary(true, undefined, NumberRange.NonZeroPositive), isMandatory: false },
      { key: "minVoltage_pu", boundary: new Boundary(true, undefined, NumberRange.NonZeroPositive), isMandatory: false },
      { key: "minPowerFactor", boundary: new Boundary(true, undefined, NumberRange.NonZeroPositive), isMandatory: false },
      { key: "remarks", boundary: new Boundary(false, BoundType.StringRelax), isMandatory: false },
    ],
  };

  public readonly sources: Ordbocker_Attribute = {
    key: "sources",
    attributes: [
      { key: "name", boundary: new Boundary(false, BoundType.StringStrict), isMandatory: true },
      { key: "feederCount", boundary: new Boundary(false, undefined, NumberRange.SelectedIndex), isMandatory: true },
      { key: "substationCount", boundary: new Boundary(false, undefined, NumberRange.SelectedIndex), isMandatory: true },
      { key: "nodeCount", boundary: new Boundary(false, undefined, NumberRange.SelectedIndex), isMandatory: true },
      { key: "cableCount", boundary: new Boundary(false, undefined, NumberRange.SelectedIndex), isMandatory: true },
      { key: "transformerCount", boundary: new Boundary(false, undefined, NumberRange.SelectedIndex), isMandatory: true },
    ],
  };

  public readonly feeders: Ordbocker_Attribute = {
    key: "feeders",
    attributes: [
      { key: "name", boundary: new Boundary(false, BoundType.StringStrict), isMandatory: true },
      { key: "sources", boundary: new Boundary(false, BoundType.ArrayRelax), isMandatory: false },
      { key: "substationCount", boundary: new Boundary(false, undefined, NumberRange.SelectedIndex), isMandatory: true },
      { key: "nodeCount", boundary: new Boundary(false, undefined, NumberRange.SelectedIndex), isMandatory: true },
      { key: "cableCount", boundary: new Boundary(false, undefined, NumberRange.SelectedIndex), isMandatory: true },
      { key: "transformerCount", boundary: new Boundary(false, undefined, NumberRange.SelectedIndex), isMandatory: true },
    ],
  };

  public readonly substations: Ordbocker_Attribute = {
    key: "substations",
    attributes: [
      { key: "name", boundary: new Boundary(false, BoundType.StringStrict), isMandatory: true },
      { key: "sources", boundary: new Boundary(false, BoundType.ArrayRelax), isMandatory: false },
      { key: "feeders", boundary: new Boundary(false, BoundType.ArrayRelax), isMandatory: false },
      { key: "geometry", boundary: new Boundary(false, BoundType.StringRelax), isMandatory: false },
      { key: "latitude", boundary: new Boundary(true, undefined, NumberRange.Latitude), isMandatory: false },
      { key: "longitude", boundary: new Boundary(true, undefined, NumberRange.Longitude), isMandatory: false },
      { key: "isSource", boundary: new Boundary(false, BoundType.Boolean), isMandatory: true },
      { key: "capacity_MVA", boundary: new Boundary(true, undefined, NumberRange.NonZeroPositive), isMandatory: false },
      { key: "peakDemand_MVA", boundary: new Boundary(true, undefined, NumberRange.ZeroPositive), isMandatory: false },
      { key: "peakDemand_Index", boundary: new Boundary(false, BoundType.Lower, undefined, -1.0), isMandatory: false },
      { key: "remarks", boundary: new Boundary(false, BoundType.StringRelax), isMandatory: false },
    ],
  };

  public readonly nodes: Ordbocker_Attribute = {
    key: "nodes",
    attributes: [
      { key: "name", boundary: new Boundary(false, BoundType.StringStrict), isMandatory: true },
      { key: "substation", boundary: new Boundary(false, BoundType.StringStrict), isMandatory: true },
      { key: "nodeType", boundary: new Boundary(false, undefined, NumberRange.NonZeroPositive), isMandatory: false },
      { key: "nominalVoltage_kV", boundary: new Boundary(true, undefined, NumberRange.NonZeroPositive), isMandatory: false },
      { key: "remarks", boundary: new Boundary(false, BoundType.StringRelax), isMandatory: false },
    ],
  };

  public readonly nodeConnections: Ordbocker_Attribute = {
    key: "nodeConnections",
    attributes: [
      { key: "substation", boundary: new Boundary(false, BoundType.StringStrict), isMandatory: true },
      { key: "originNode", boundary: new Boundary(false, BoundType.StringStrict), isMandatory: true },
      { key: "destinationNode", boundary: new Boundary(false, BoundType.StringStrict), isMandatory: true },
      { key: "status", boundary: new Boundary(false, BoundType.Boolean), isMandatory: true },
      { key: "remarks", boundary: new Boundary(false, BoundType.StringRelax), isMandatory: false },
    ],
  };

  public readonly cables: Ordbocker_Attribute = {
    key: "cables",
    attributes: [
      { key: "name", boundary: new Boundary(false, BoundType.StringStrict), isMandatory: true },
      { key: "sources", boundary: new Boundary(false, BoundType.ArrayRelax), isMandatory: false },
      { key: "feeders", boundary: new Boundary(false, BoundType.ArrayRelax), isMandatory: false },
      { key: "originNode", boundary: new Boundary(false, BoundType.StringStrict), isMandatory: true },
      { key: "originSubstation", boundary: new Boundary(false, BoundType.StringStrict), isMandatory: true },
      { key: "destinationNode", boundary: new Boundary(false, BoundType.StringStrict), isMandatory: true },
      { key: "destinationSubstation", boundary: new Boundary(false, BoundType.StringStrict), isMandatory: true },
      { key: "geometry", boundary: new Boundary(false, BoundType.StringRelax), isMandatory: false },
      { key: "cableType", boundary: new Boundary(false, BoundType.StringRelax), isMandatory: false },
      { key: "cableSize", boundary: new Boundary(false, BoundType.StringRelax), isMandatory: false },
      { key: "R_ohm_per_km", boundary: new Boundary(true, undefined, NumberRange.NonZeroPositive), isMandatory: false },
      { key: "X_ohm_per_km", boundary: new Boundary(true, undefined, NumberRange.Real), isMandatory: false },
      { key: "length_km", boundary: new Boundary(true, undefined, NumberRange.NonZeroPositive), isMandatory: false },
      { key: "powerLimit_MVA", boundary: new Boundary(true, undefined, NumberRange.NonZeroPositive), isMandatory: false },
      { key: "status", boundary: new Boundary(false, BoundType.Boolean), isMandatory: true },
      { key: "remarks", boundary: new Boundary(false, BoundType.StringRelax), isMandatory: false },
    ],
  };

  public readonly transformers: Ordbocker_Attribute = {
    key: "transformers",
    attributes: [
      { key: "name", boundary: new Boundary(false, BoundType.StringStrict), isMandatory: true },
      { key: "sources", boundary: new Boundary(false, BoundType.ArrayRelax), isMandatory: false },
      { key: "feeders", boundary: new Boundary(false, BoundType.ArrayRelax), isMandatory: false },
      { key: "substation", boundary: new Boundary(false, BoundType.StringStrict), isMandatory: true },
      { key: "primaryNode", boundary: new Boundary(false, BoundType.StringStrict), isMandatory: true },
      { key: "secondaryNode", boundary: new Boundary(false, BoundType.StringStrict), isMandatory: true },
      { key: "primaryVoltage_kV", boundary: new Boundary(true, undefined, NumberRange.NonZeroPositive), isMandatory: false },
      { key: "secondaryVoltage_kV", boundary: new Boundary(true, undefined, NumberRange.NonZeroPositive), isMandatory: false },
      { key: "XHL_percent", boundary: new Boundary(true, undefined, NumberRange.ZeroPositive), isMandatory: false },
      { key: "phaseShift_deg", boundary: new Boundary(true, undefined, NumberRange.FullCircle), isMandatory: false },
      { key: "rating_MVA", boundary: new Boundary(true, undefined, NumberRange.NonZeroPositive), isMandatory: false },
      { key: "peakDemand_MVA", boundary: new Boundary(true, undefined, NumberRange.ZeroPositive), isMandatory: false },
      { key: "status", boundary: new Boundary(false, BoundType.Boolean), isMandatory: true },
      { key: "remarks", boundary: new Boundary(false, BoundType.StringRelax), isMandatory: false },
    ],
  };

  public readonly assets: Ordbocker_Attribute = {
    key: "assets",
    attributes: [
      { key: "name", boundary: new Boundary(false, BoundType.StringStrict), isMandatory: true },
      { key: "node", boundary: new Boundary(false, BoundType.StringStrict), isMandatory: true },
      { key: "substation", boundary: new Boundary(false, BoundType.StringStrict), isMandatory: true },
      { key: "latitude", boundary: new Boundary(true, undefined, NumberRange.Latitude), isMandatory: false },
      { key: "longitude", boundary: new Boundary(true, undefined, NumberRange.Longitude), isMandatory: false },
      { key: "isCoordUserSpecified", boundary: new Boundary(false, BoundType.Boolean), isMandatory: false },
      { key: "category", boundary: new Boundary(true, undefined, NumberRange.ZeroPositive), isMandatory: false },
      { key: "grouping", boundary: new Boundary(false, BoundType.StringRelax), isMandatory: false },
      { key: "profile", boundary: new Boundary(false, BoundType.StringRelax), isMandatory: false },
      { key: "remarks", boundary: new Boundary(false, BoundType.StringRelax), isMandatory: false },
    ],
  };

  public readonly profiles: Ordbocker_Attribute = {
    key: "profiles",
    attributes: [
      { key: "profileId", boundary: new Boundary(false, BoundType.StringRelax), isMandatory: false },
      { key: "name", boundary: new Boundary(false, BoundType.StringStrict), isMandatory: true },
      { key: "demands", boundary: new Boundary(false, BoundType.ArrayStrict), isMandatory: true },
    ],
  };

  public readonly demands: Ordbocker_Attribute = {
    key: "demands",
    attributes: [
      { key: "timestamp", boundary: new Boundary(false, BoundType.DateTime), isMandatory: true },
      { key: "P_kW", boundary: new Boundary(true, undefined, NumberRange.Real), isMandatory: true },
      { key: "Q_kVAR", boundary: new Boundary(true, undefined, NumberRange.Real), isMandatory: true },
    ],
  };
}

export interface Ordbocker_Attribute {
  key: string;
  attributes: Ordbocker_Attribute_Item[];
}

export interface Ordbocker_Attribute_Item {
  key: string;
  boundary: Boundary;
  isMandatory: boolean;
}

export interface Ordbocker_Verified {
  key: string;
  messages: string[];
}
