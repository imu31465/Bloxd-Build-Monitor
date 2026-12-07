export const id = 96;
export const ids = [96];
export const modules = {
  40621: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx,
      f: () => Px
    });
    const Zx = ["Boat", "Obsidian Boat", "Hovercraft", "Yellow Kart", "White Kart", "Red Kart", "Purple Kart", "Pink Kart", "Orange Kart", "Magenta Kart", "Lime Kart", "Light Gray Kart", "Light Blue Kart", "Green Kart", "Gray Kart", "Cyan Kart", "Brown Kart", "Blue Kart", "Black Kart", "Off Roader", "Gold Mining Drill", "Iron Mining Drill", "Diamond Mining Drill", "Moonstone Mining Drill", "Armored Car", "Light Blue Car", "Speedboat", "City Mini", "Muscle Car", "Police Car", "F1 Racer", "Truck", "Monster Truck", "Amphibious Buggy", "Motorcycle"],
      Px = 51 == gx.j ? ["canAutoStep", "speedMultiplier"] : null
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);