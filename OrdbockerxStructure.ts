import { AssetType } from "./CorexEnumeration";

export interface Ordbocker {
  data: Ordbocker_Data;
  nodes: { [key: string]: Ordbocker_Substation };
  cables: { [key: string]: Ordbocker_Cable };
  transformers: { [key: string]: Ordbocker_Transformer };
  assets: { [key: string]: Ordbocker_Asset };
  profiles: { [key: string]: Ordbocker_Profile };
}

export interface Ordbocker_Data {
  networkId: string;
  networkName: string;
  scenarioName: string;
  isPerformed_PF: boolean;
  createTime: Date;
  frequency_Hz?: string;
  base_MVA?: string;
  base_kV?: string;
  maxVoltage_pu?: string;
  minVoltage_pu?: string;
  minPowerFactor?: string;
  remarks?: string;
}

export interface Ordbocker_Substation {
  name: string;
  nodeType?: string;
  geometry?: string;
  latitude?: string;
  longitude?: string;
  nominalVoltage_kV?: string;
  nominalVoltage_deg?: string;
  status: boolean;
  parent_substation?: string;
  assets: string[];
  transformers: string[];
  remarks?: string;
}

export interface Ordbocker_Cable {
  name: string;
  origin: string;
  destination: string;
  R_ohm_per_km?: string;
  X_ohm_per_km?: string;
  G_S_per_km?: string;
  B_S_per_km?: string;
  length_km?: string;
  powerLimit_MVA?: string;
  status: boolean;
  originLatitude?: string;
  originLongitude?: string;
  destinationLatitude?: string;
  destinationLongitude?: string;
  remarks?: string;
}

export interface Ordbocker_Transformer {
  name: string;
  origin: string;
  destination: string;
  primaryVoltage_kV?: string;
  secondaryVoltage_kV?: string;
  XHL_percent?: string;
  tapSetting?: string;
  phaseShift?: string;
  rating_MVA?: string;
  status: boolean;
  peakLoad_kW?: string;
  assets: string[];
  remarks?: string;
}

export interface Ordbocker_Asset {
  assetName: string;
  latitude?: string;
  longitude?: string;
  isCoordUserSpecified: boolean;
  groupName: string;
  assetCAT: AssetType;
  parentName: string;
  profileName?: string;
  remarks?: string;
  assetId: string;
}

export interface Ordbocker_Profile {
  name: string;
  values: { timestamp: Date; demand_kW: string; demand_kVAR: string }[];
}
