import { lodgeWalk, type Point } from './plan.ts';
import { type Support, support } from './alignment.ts';
import { Groundwork, divided, strip } from './outdoors.ts';
import { outdoors, palings, type Scenery } from './scenery.ts';
import { paint, rectangle } from './structures.ts';
import { surface } from './geometry.ts';
import { porticoLight } from './fixtures.ts';

// O035, ГАЯО A06_5553. The light crossed rail on the lip of the
// terrace is distinct from the short run by the parish house (P31).
const brow: Point[] = [
  [531.208, -319.481],
  [551.921, -325.641],
  [575.674, -333.083],
];

// D03, Z04-P6 and Z11-L01. The gate axes refer to the reconstructed
// facades. Inside the lots the worn ground and garden edges are conjectural.
export const bankCourts: Point[][] = [
  [
    [465, -290],
    [463, -264],
    [492, -257],
    [518, -268],
    [528, -295],
    [515, -307],
    [488, -299],
  ],
  [
    [523, -268],
    [546, -253],
    [583, -267],
    [589, -311],
    [579, -322],
    [533, -311],
  ],
  [
    [578, -263],
    [591, -245],
    [622, -256],
    [640, -272],
    [620, -332],
    [585, -311],
  ],
  [
    [625, -309],
    [668, -325],
    [705, -352],
    [696, -374],
    [646, -347],
    [619, -336],
  ],
];
export const bankGardens: Point[][] = [
  [
    [501, -259],
    [519, -266],
    [533, -282],
    [528, -302],
    [513, -298],
    [506, -281],
  ],
  [
    [552, -267],
    [576, -258],
    [591, -273],
    [585, -291],
    [564, -287],
    [552, -280],
  ],
  [
    [587, -300],
    [607, -307],
    [614, -330],
    [601, -333],
    [583, -324],
  ],
  [
    [635, -332],
    [654, -319],
    [674, -331],
    [688, -345],
    [696, -369],
    [663, -353],
  ],
];
export const gateTracks: Point[][] = [
  [
    [552, -320],
    [555, -307],
    [557, -294],
    [553, -284.3],
    [550.3, -283.42],
  ],
  [
    [553, -284.3],
    [553, -278],
    [551, -266],
  ],
  [
    [580, -328],
    [586, -313],
    [587, -299],
    [582, -284],
    [575, -291],
  ],
  [
    [632, -300.5],
    [627.04, -297.17],
  ],
];
export const gardenWalks: Point[][] = [
  [...lodgeWalk, [664, -345], [657, -356]],
  [
    [484, -301],
    [488, -293],
    [489, -291.5],
  ],
  [
    [516, -310],
    [522, -299],
    [519, -285],
    [512, -277],
  ],
  [
    [587, -299],
    [596, -304],
    [601, -313],
    [603, -322],
    [601, -339],
  ],
  [
    [610, -321.4],
    [614, -325],
    [620, -330],
  ],
  [
    [664, -345],
    [670, -343],
    [678, -341],
  ],
];

// The city lighting contract (O240) gives no pole survey. Use isolated
// entrance lights, leaving the river slope and the open square unlit.
export const yardLanterns: Point[] = [
  [531.4, -308.8],
  [557.2, -314.4],
  [588.7, -328.1],
  [630.5, -310.6],
  [663, -355],
];

export function bankEnclosures(level: Support) {
  const work = new Groundwork([569, -298], level);
  const posts = divided(brow, 3.2);
  const { chalk, plaster } = paint;
  for (const [i, p] of posts.entries()) {
    const [x, y, z] = work.at(p);
    work.mesh.box([x, y, z + 0.46], [0.18, 0.18, 1.21], plaster, surface.wood);
    work.mesh.box([x, y, z + 1.09], [0.23, 0.23, 0.1], chalk, surface.wood);
    if (!i) continue;
    const a = posts[i - 1];
    work.rod(work.at(a, 0.99), work.at(p, 0.99), 0.079, chalk, surface.wood);
    for (const end of [0.16, 0.94])
      work.rod(work.at(a, end), work.at(p, 1.1 - end), 0.056, plaster, surface.wood);
    work.walls.push(strip(a, p, 0.18));
  }

  // Set high boards between yards and a lighter rail towards the road.
  // Keep the approaches to the closed carriage gates and the garden gaps clear.
  palings(
    work,
    [
      [525, -274],
      [530, -292],
      [534, -306],
      [548, -313],
    ],
    1.74
  );
  palings(
    work,
    [
      [557, -315],
      [569, -318],
      [578, -321],
    ],
    1.13,
    true
  );
  palings(
    work,
    [
      [559, -289],
      [556.6, -274],
      [554.7, -269],
    ],
    1.66
  );
  palings(
    work,
    [
      [589, -302],
      [590, -316],
      [592, -326],
      [599, -330],
    ],
    1.76
  );
  palings(
    work,
    [
      [605, -332],
      [612, -334],
      [609, -320],
    ],
    1.18,
    true
  );
  palings(
    work,
    [
      [585, -289],
      [580, -273],
      [576, -267],
    ],
    1.74
  );
  palings(
    work,
    [
      [622, -293],
      [620, -286],
      [618, -278],
      [613, -269.5],
    ],
    1.62
  );
  palings(
    work,
    [
      [587, -269],
      [594, -261],
    ],
    1.17,
    true
  );

  const lodge = new Groundwork([663, -335], level);
  palings(
    lodge,
    [
      [640, -334],
      [651, -341],
      [660, -345],
    ],
    1.17,
    true
  );
  palings(
    lodge,
    [
      [668, -347],
      [681, -353],
      [693, -360],
    ],
    1.14,
    true
  );
  palings(
    lodge,
    [
      [670, -317],
      [670, -328],
      [672, -337],
    ],
    1.59
  );
  palings(
    lodge,
    [
      [674, -317],
      [681, -315],
      [694, -320],
      [698, -332],
    ],
    1.14,
    true
  );
  return [outdoors(work), outdoors(lodge)];
}

// The atlas supplies poles and night lights via streetPlan. The walking
// client uses the existing four-pane model and the same ground positions.
export function walkYardLights(level: Support): Scenery[] {
  const data = porticoLight().data;
  return yardLanterns.map((centre) => ({
    data,
    centre,
    floor: support(level, centre),
    angle: 0,
    walls: [rectangle(centre, 0, 0.36, 0.36)],
  }));
}
