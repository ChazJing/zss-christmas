// Adapted from the MIT-licensed branch/canopy distribution in VvCrsi/christmas
// (index.html, makeTree). Coordinates are normalized to Octy-10/xmas's world.
// This module is inserted into the existing WebGL scene at build time.
function ZSSCanopy(N, rand) {
  const TAU = 2 * Math.PI, branches = [];
  const envelope = h => N.radius * Math.pow(Math.max(0, 1 - h), .84);
  for (let tier = 0; tier < 13; tier++) {
    const height = .018 + tier * .071;
    const count = Math.round(19 - tier * 1.12);
    for (let j = 0; j < count; j++) {
      branches.push({
        height: height + (rand() - .5) * .034,
        radius: envelope(height) * (.86 + .17 * rand()),
        angle: (j + (rand() - .5) * .73) * TAU / count + tier * 1.41,
        bend: .10 + .09 * rand()
      });
    }
  }
  const branch = () => {
    const b = branches[Math.floor(rand() * branches.length)];
    const length = .24 + .76 * rand() ** .73;
    const spread = b.radius * (.70 - length * .56);
    const side = (rand() + rand() - 1) * spread * .52;
    const tuft = (rand() + rand() - 1) * spread * .092;
    const angle = b.angle + (1 - length) * .22 * Math.sin(b.angle * 3);
    const h = Math.min(.99, Math.max(.008, b.height + b.bend * (1 - length) ** 1.6 + .020 * length ** 5));
    const along = b.radius * length;
    return {h, point: [Math.cos(angle) * along - Math.sin(angle) * side,
      N.base + N.height * h + tuft,
      Math.sin(angle) * along + Math.cos(angle) * side]};
  };
  const fill = upper => {
    const h = upper ? .490 + .464 * (1 - (1 - rand()) ** .69) : .012 + .55 * rand() ** .82;
    const angle = TAU * rand();
    const pocket = rand() < .65 ? .64 + .30 * rand() ** .84 : .20 + .57 * Math.sqrt(rand());
    const radius = envelope(h) * pocket * (.976 + .023 * Math.sin(angle * 9 + h * 49));
    return {h, point: [Math.cos(angle) * radius, N.base + N.height * h, Math.sin(angle) * radius]};
  };
  return {branch, fill};
}
