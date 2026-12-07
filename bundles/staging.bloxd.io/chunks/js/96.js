export const id = 96;
export const ids = [96];
export const modules = {
  40575: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Yb,
      d: () => Vb
    });
    const Yb = ["Boat", "Obsidian Boat", "Hovercraft", "Yellow Kart", "White Kart", "Red Kart", "Purple Kart", "Pink Kart", "Orange Kart", "Magenta Kart", "Lime Kart", "Light Gray Kart", "Light Blue Kart", "Green Kart", "Gray Kart", "Cyan Kart", "Brown Kart", "Blue Kart", "Black Kart", "Off Roader", "Gold Mining Drill", "Iron Mining Drill", "Diamond Mining Drill", "Moonstone Mining Drill", "Armored Car", "Light Blue Car", "Speedboat", "City Mini", "Muscle Car", "Police Car", "F1 Racer", "Truck", "Monster Truck", "Amphibious Buggy", "Motorcycle"],
      Vb = 51 == Qb.j ? ["canAutoStep", "speedMultiplier"] : null
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);