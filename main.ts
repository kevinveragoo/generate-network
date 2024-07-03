//
// To make a 8000 node network: ts-node main.ts 8000 > network.txt
// To make network from punggol list: ts-node main.ts > network.txt
// Make json friendly with: jq . < network.txt > network.json
//

import * as fs from "fs";
import { Ordbocker_Data, Ordbocker_Substation, Ordbocker_Cable, Ordbocker_Transformer, Ordbocker_Asset, Ordbocker_Profile } from "./OrdbockerxStructure";
import { Ordbocker } from "./OrdbockerxStructure";

function makeId(length: number) {
  let result = "";
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const charactersLength = characters.length;
  let counter = 0;
  while (counter < length) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
    counter += 1;
  }
  return result;
}

const argument = process.argv[2];

const fileData = argument === undefined ? fs.readFileSync('./punggol_postal_codes.csv', 'utf-8') : fs.readFileSync("./aggregated_postal_codes.csv", "utf-8");
const lines = fileData.split("\r\n");
const dataFromFile = lines.map((line) => {
  const sections = line.split(",");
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

const nth = argument === undefined ? 1 : Math.floor(122618/Number(argument));
const subset = uniquePostcodeData.filter((element, index) => index % nth === nth - 1);

const transformers: Ordbocker_Transformer[] = [];
const nodes = subset.map((entry, index) => {
  const OrdbockerTransformer: Ordbocker_Transformer = { destination: String(index + 1) + "T", name: String(index + 1) + "T", origin: entry.postcode + "-" + String(index + 1), primaryVoltage_kV: "1", secondaryVoltage_kV: "1", XHL_percent: "1", tapSetting: "1", phaseShift: "1", rating_MVA: "1", status: true, assets: [] };
  transformers.push(OrdbockerTransformer);

  const OrdbockerNode: Ordbocker_Substation = { name: entry.postcode + "-" + String(index + 1), parent_substation: entry.postcode + "-" + String(index + 1), nodeType: "PQ", nominalVoltage_kV: "1", nominalVoltage_deg: "1", status: true, latitude: entry.latitude, longitude: entry.longitude, transformers: [OrdbockerTransformer.destination], assets: [] };
  return OrdbockerNode;
});

const cables: Ordbocker_Cable[] = [];
nodes.forEach((value, index) => {
  if (index < nodes.length - 1) {
    const OrdbockerCable: Ordbocker_Cable = { destination: nodes[index + 1].name, name: String(index), origin: value.name, status: true, originLatitude: value.latitude, originLongitude: value.longitude, destinationLatitude: nodes[index + 1].latitude, destinationLongitude: nodes[index + 1].longitude };
    cables.push(OrdbockerCable);
  }
});

const data: Ordbocker_Data = {
  networkId: "0afbe152-446f-437c-98b9-5c897cfcb411",
  networkName: "Network",
  scenarioName: "Scenario",
  isPerformed_PF: false,
  createTime: new Date(),
  frequency_Hz: "50",
  base_MVA: "100",
  base_kV: "22",
  maxVoltage_pu: "1.06",
  minVoltage_pu: "0.94",
  minPowerFactor: "0.85",
};

const nodeDict: { [key: string]: Ordbocker_Substation } = {};
nodes.forEach((node) => (nodeDict[node.name] = node));

const transformerDict: { [key: string]: Ordbocker_Transformer } = {};
transformers.forEach((transformer) => (transformerDict[transformer.destination] = transformer));

const cableDict: { [key: string]: Ordbocker_Cable } = {};
cables.forEach((cable) => (cableDict[cable.name] = cable));

const network: Ordbocker = { data: data, nodes: nodeDict, cables: cableDict, transformers: transformerDict, assets: {}, profiles: {} };

if (argument === undefined) {
  const cableFileData = fs.readFileSync('./punggol_cables.csv', 'utf-8');
  const lines = cableFileData.split('\n');
  const cableOriginDestinations = lines.map((line) => {
    const sections = line.split(',');
    return { origin: sections[0], destination: sections[1] };
  });

  const cables: Ordbocker_Cable[] = [];
  cableOriginDestinations.forEach((value, index) => {
    if (index < cableOriginDestinations.length - 1) {
      const originNode = network.nodes[value.origin];
      const destinationNode = network.nodes[value.destination];
      const OrdbockerCable: Ordbocker_Cable = { destination: value.destination, name: String(index), origin: value.origin, status: true, originLatitude: originNode.latitude, originLongitude: originNode.longitude, destinationLatitude: destinationNode.latitude, destinationLongitude: destinationNode.longitude };
      cables.push(OrdbockerCable);
    }
  });

  const cableDict: { [key: string]: Ordbocker_Cable } = {};
  cables.forEach((cable) => (cableDict[cable.name] = cable));

  network.cables = cableDict;
}

console.log(JSON.stringify(network));
