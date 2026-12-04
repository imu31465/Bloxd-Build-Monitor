export const id = 95;
export const ids = [95];
export const modules = {
  40206: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => fs,
      f: () => Bs
    });
    const fs = ["Boat", "Obsidian Boat", "Hovercraft", "Yellow Kart", "White Kart", "Red Kart", "Purple Kart", "Pink Kart", "Orange Kart", "Magenta Kart", "Lime Kart", "Light Gray Kart", "Light Blue Kart", "Green Kart", "Gray Kart", "Cyan Kart", "Brown Kart", "Blue Kart", "Black Kart", "Off Roader", "Gold Mining Drill", "Iron Mining Drill", "Diamond Mining Drill", "Moonstone Mining Drill", "Armored Car", "Light Blue Car", "Speedboat", "City Mini", "Muscle Car", "Police Car", "F1 Racer", "Truck", "Monster Truck", "Amphibious Buggy", "Motorcycle"],
      Bs = 51 == xs.j ? ["canAutoStep", "speedMultiplier"] : null
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);