import { CANONICAL_MODELS, ModelId } from './models';

export interface SpecRow {
  label: string;
  footnoteId?: number;
  getValue: (modelId: ModelId) => string;
}

export interface SpecGroup {
  groupName: string;
  rows: SpecRow[];
}

export const COMPARE_GROUPS: SpecGroup[] = [
  {
    groupName: 'Imaging',
    rows: [
      {
        label: 'Sensor',
        getValue: (m) => CANONICAL_MODELS[m].sensor,
      },
      {
        label: 'Readout (full frame)',
        footnoteId: 4,
        getValue: (m) => CANONICAL_MODELS[m].readout,
      },
      {
        label: 'Max usable ISO',
        footnoteId: 6,
        getValue: (m) => CANONICAL_MODELS[m].maxIso.toLocaleString('en-IN'),
      },
      {
        label: 'Stabilisation',
        footnoteId: 7,
        getValue: (m) => CANONICAL_MODELS[m].stabilisation,
      },
    ],
  },
  {
    groupName: 'Speed & Tracking',
    rows: [
      {
        label: 'Burst (electronic)',
        footnoteId: 5,
        getValue: (m) => CANONICAL_MODELS[m].burst,
      },
      {
        label: 'Subject lock vs Gen 1',
        footnoteId: 1,
        getValue: (m) => `${CANONICAL_MODELS[m].subjectLockVsGen1}×`,
      },
      {
        label: 'Readout speed vs S',
        footnoteId: 2,
        getValue: (m) => `${CANONICAL_MODELS[m].readoutSpeedVsS}×`,
      },
    ],
  },
  {
    groupName: 'Video & Viewfinder',
    rows: [
      {
        label: 'Video',
        getValue: (m) => CANONICAL_MODELS[m].video,
      },
      {
        label: 'Viewfinder (peak)',
        footnoteId: 9,
        getValue: (m) => CANONICAL_MODELS[m].viewfinder,
      },
    ],
  },
  {
    groupName: 'Endurance & Build',
    rows: [
      {
        label: 'Battery (shots/charge)',
        footnoteId: 8,
        getValue: (m) => `${CANONICAL_MODELS[m].batteryShots} shots`,
      },
      {
        label: 'Charge to 60%',
        getValue: (m) => `${CANONICAL_MODELS[m].chargeTimeMin} min`,
      },
      {
        label: 'Weight (with battery)',
        footnoteId: 10,
        getValue: (m) => `${CANONICAL_MODELS[m].weightGrams} g`,
      },
    ],
  },
  {
    groupName: 'Storage & I/O',
    rows: [
      {
        label: 'Cards',
        getValue: (m) => CANONICAL_MODELS[m].cards,
      },
      {
        label: 'Data port',
        getValue: (m) => CANONICAL_MODELS[m].dataPort,
      },
      {
        label: 'Video out',
        getValue: (m) => CANONICAL_MODELS[m].videoOut,
      },
      {
        label: 'Wireless',
        getValue: (m) => CANONICAL_MODELS[m].wireless,
      },
    ],
  },
  {
    groupName: 'Finishes & Price',
    rows: [
      {
        label: 'Finishes',
        getValue: (m) =>
          CANONICAL_MODELS[m].finishes
            .map((f) => f.charAt(0).toUpperCase() + f.slice(1))
            .join(', '),
      },
      {
        label: 'Starting Price (₹)',
        getValue: (m) => `₹${CANONICAL_MODELS[m].price.toLocaleString('en-IN')}`,
      },
    ],
  },
];
