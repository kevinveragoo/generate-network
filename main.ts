//
// To make a 8000 node network: ts-node main.ts 8000 > network.txt
// To make network from punggol list: ts-node main.ts > network.txt
// Make json friendly with: jq . < network.txt > network.json
//

import * as fs from 'fs';
import { NodeType, SimulationType } from './Enumeration';
import { Ordbocker_Data, Ordbocker_Substation, Ordbocker_Cable, Ordbocker_Transformer, Ordbocker_Asset, Ordbocker_Profile, Ordbocker_Node, Ordbocker_NodeConnection, Ordbocker_Feeder, Ordbocker_Source } from './OrdbockerxStructure';
import { Ordbocker } from './OrdbockerxStructure';

function makeId(length: number) {
  let result = '';
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const charactersLength = characters.length;
  let counter = 0;
  while (counter < length) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
    counter += 1;
  }
  return result;
}

const argument = process.argv[2];

const fileData = argument === undefined ? fs.readFileSync('./punggol_postal_codes.csv', 'utf-8') : fs.readFileSync('./aggregated_postal_codes.csv', 'utf-8');
const lines = fileData.split('\r\n');
const dataFromFile = lines.map((line) => {
  const sections = line.split(',');
  return { postcode: sections[0], latitude: sections[1], longitude: sections[2] };
});

//Clean first entry
dataFromFile.splice(1, 1);

//Clean for duplicate postcodes
const uniquePostcodes = new Set<string>();
const uniquePostcodeData: { postcode: string; latitude: string; longitude: string }[] = [];
dataFromFile.forEach((item) => {
  if (uniquePostcodes.has(item.postcode) === false) {
    uniquePostcodes.add(item.postcode);
    uniquePostcodeData.push(item);
  }
});

const nth = argument === undefined ? 1 : Math.floor(122618 / Number(argument));
const subset = uniquePostcodeData.filter((element, index) => index % nth === nth - 1);

const transformers: Ordbocker_Transformer[] = [];
const item = subset.map((entry, index) => {
  const OrdbockerTransformer: Ordbocker_Transformer = { id: String(index), remarks: '-', peakDemand_MVA: 0, feeders: [], sources: ['72-71'], substation: entry.postcode + '-' + String(index + 1), secondaryNode: '--', name: String(index + 1) + 'T', primaryNode: '-', primaryVoltage_kV: 1, secondaryVoltage_kV: 1, XHL_percent: 1, phaseShift_deg: 1, rating_MVA: 1, status: true, assets: [] };
  transformers.push(OrdbockerTransformer);

  const OrdbockerNode: Ordbocker_Substation = { isSource: false, geometry: '-', remarks: '-', cables: [], capacity_MVA: 999, feeders: [], nodeConnections: [], nodes: [], peakDemand_Index: -1, peakDemand_MVA: 0, sources: ['72-71'], name: entry.postcode + '-' + String(index + 1), latitude: Number(entry.latitude), longitude: Number(entry.longitude), transformers: [String(index)], assets: [] };

  return OrdbockerNode;
});

const cables: Ordbocker_Cable[] = [];
item.forEach((value, index) => {
  if (index < item.length - 1) {
    const OrdbockerCable: Ordbocker_Cable = { id: String(index), destinationNode: '-', feeders: [], originNode: '-', sources: [], cableSize: '-', cableType: '-', geometry: '', length_km: 1, powerLimit_MVA: 999, R_ohm_per_km: 0, remarks: '-', X_ohm_per_km: 0, destinationSubstation: item[index + 1].name, name: String(index), originSubstation: value.name, status: true, originLatitude: value.latitude, originLongitude: value.longitude, destinationLatitude: item[index + 1].latitude, destinationLongitude: item[index + 1].longitude };
    cables.push(OrdbockerCable);
  }
});

const data: Ordbocker_Data = {
  networkId: '0afbe152-446f-437c-98b9-5c897cfcb411',
  networkName: 'Network',
  scenarioName: 'Scenario',
  simulationCAT: SimulationType.NONE,
  createTime: new Date(),
  frequency_Hz: 50,
  base_MVA: 100,
  base_kV: 22,
  maxVoltage_pu: 1.06,
  minVoltage_pu: 0.94,
  minPowerFactor: 0.85,
  remarks: '-',
};

const substationDict: Map<string, Ordbocker_Substation> = new Map();
const nodeDict: Map<string, Ordbocker_Node> = new Map();
item.forEach((substation, index) => {
  substationDict.set(substation.name, substation);
  nodeDict.set(substation.name + ' ++ -', { id: String(index), name: '-', substation: substation.name, nodeType: NodeType.PQ, nominalVoltage_kV: 22, nodeConnections: [] });
  nodeDict.set(substation.name + ' ++ --', { id: String(index), name: '--', substation: substation.name, nodeType: NodeType.PQ, nominalVoltage_kV: 22, nodeConnections: [] });
});

const transformerDict: Map<string, Ordbocker_Transformer> = new Map();
transformers.forEach((transformer) => transformerDict.set(transformer.substation + ' ++ ' + transformer.name, transformer));

const cableDict: Map<string, Ordbocker_Cable> = new Map();
cables.forEach((cable) => cableDict.set(cable.originSubstation + ' ++ ' + cable.destinationSubstation + ' ++ ' + cable.name, cable));

const network: Ordbocker = { sources: new Map<string, Ordbocker_Source>(), feeders: new Map<string, Ordbocker_Feeder>(), data: data, substations: substationDict, cables: cableDict, transformers: transformerDict, assets: new Map<string, Ordbocker_Asset>(), profiles: new Map<string, Ordbocker_Profile>(), nodes: nodeDict, nodeConnections: new Map<string, Ordbocker_NodeConnection>(), errors: [] };

if (argument === undefined) {
  const cableFileData = fs.readFileSync('./punggol_cables.csv', 'utf-8');
  const lines = cableFileData.split('\n');
  const cableOriginDestinations = lines.map((line) => {
    const sections = line.split(',');
    return { origin: sections[0], destination: sections[1], ring: sections[2] };
  });

  const cables: Ordbocker_Cable[] = [];
  cableOriginDestinations.forEach((value, index) => {
    if (index < cableOriginDestinations.length - 1) {
      const originNode = network.substations.get(value.origin);
      const destinationNode = network.substations.get(value.destination);
      const OrdbockerCable: Ordbocker_Cable = { id: String(index), destinationNode: '-', feeders: [], originNode: '-', sources: [], cableSize: '1', cableType: '-', geometry: '-', length_km: 1, powerLimit_MVA: 999, R_ohm_per_km: 0.1, remarks: '-', X_ohm_per_km: 0, destinationSubstation: value.destination, name: String(index), originSubstation: value.origin, status: true, originLatitude: originNode?.latitude, originLongitude: originNode?.longitude, destinationLatitude: destinationNode?.latitude, destinationLongitude: destinationNode?.longitude };
      cables.push(OrdbockerCable);
    }
  });

  const cableDict: Map<string, Ordbocker_Cable> = new Map();
  cables.forEach((cable) => cableDict.set(cable.originSubstation + ' ++ ' + cable.destinationSubstation + ' ++ ' + cable.name, cable));

  network.cables = cableDict;

  const feeders: Set<string> = new Set<string>();
  const substation2Ring: Map<string, string[]> = new Map<string, string[]>();
  cableOriginDestinations.forEach((x) => {
    feeders.add(x.ring);
    const a: string[] | undefined = substation2Ring.get(x.origin);
    if (a === undefined) {
      substation2Ring.set(x.origin, [x.ring]);
    } else {
      a.push(x.ring);
    }
    const b: string[] | undefined = substation2Ring.get(x.destination);
    if (b === undefined) {
      substation2Ring.set(x.destination, [x.ring]);
    } else {
      b.push(x.ring);
    }
  });

  feeders.forEach((x: string) => {
    network.feeders.set(x, { name: x, substationCount: 0, nodeCount: 0, cableCount: 0, transformerCount: 0, sources: [] });
  });
  network.sources.set('72-71', { name: '72-71', substationCount: 0, nodeCount: 0, cableCount: 0, transformerCount: 0, feederCount: 0 });

  network.substations.forEach((substation) => {
    const uniqueRings = new Set(substation2Ring.get(substation.name) ?? []);
    substation.feeders = Array.from(uniqueRings);
  });
}

console.log(JSON.stringify({ data: network.data, sources: Object.fromEntries(network.sources.entries()), feeders: Object.fromEntries(network.feeders.entries()), substations: Object.fromEntries(network.substations.entries()), nodes: Object.fromEntries(network.nodes.entries()), nodeConnections: Object.fromEntries(network.nodeConnections.entries()), cables: Object.fromEntries(network.cables.entries()), transformers: Object.fromEntries(network.transformers.entries()), assets: Object.fromEntries(network.assets.entries()), profiles: Object.fromEntries(network.profiles.entries()), errors: network.errors }));
