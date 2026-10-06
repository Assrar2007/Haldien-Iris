export interface LensItem {
  id: string;
  name: string;
  focalLength: string;
  aperture: string;
  weight: string;
  weightGrams: number;
  useCase: string;
  illustrative: true;
}

export const CANONICAL_LENSES: LensItem[] = [
  {
    id: 'prime-24',
    name: 'Prime 24 f/1.4',
    focalLength: '24mm',
    aperture: 'f/1.4',
    weight: '520 g',
    weightGrams: 520,
    useCase: 'Interiors, landscapes, street',
    illustrative: true,
  },
  {
    id: 'prime-35',
    name: 'Prime 35 f/1.4',
    focalLength: '35mm',
    aperture: 'f/1.4',
    weight: '480 g',
    weightGrams: 480,
    useCase: 'Documentary, travel',
    illustrative: true,
  },
  {
    id: 'prime-50',
    name: 'Prime 50 f/1.2',
    focalLength: '50mm',
    aperture: 'f/1.2',
    weight: '690 g',
    weightGrams: 690,
    useCase: 'Portraits, low light',
    illustrative: true,
  },
  {
    id: 'prime-85',
    name: 'Prime 85 f/1.4',
    focalLength: '85mm',
    aperture: 'f/1.4',
    weight: '640 g',
    weightGrams: 640,
    useCase: 'Portraits, events',
    illustrative: true,
  },
  {
    id: 'zoom-24-70',
    name: 'Zoom 24–70 f/2.8',
    focalLength: '24–70mm',
    aperture: 'f/2.8',
    weight: '810 g',
    weightGrams: 810,
    useCase: 'One-lens days',
    illustrative: true,
  },
  {
    id: 'tele-70-200',
    name: 'Tele 70–200 f/2.8',
    focalLength: '70–200mm',
    aperture: 'f/2.8',
    weight: '1,320 g',
    weightGrams: 1320,
    useCase: 'Sport, wildlife',
    illustrative: true,
  },
];
