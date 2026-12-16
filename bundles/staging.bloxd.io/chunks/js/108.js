export const id = 108;
export const ids = [108];
export const modules = {
  43136: (II, JI, iI) => {
    iI.d(JI, {
      d: () => wI,
      h: () => rI,
      j: () => pI,
      n: () => MI,
      q: () => uI,
      u: () => mI,
      x: () => EI
    });
    const pI = 57 == iI.j ? [0, -.55, .15] : null,
      rI = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function mI(II) {
      return `Car Dash ${II} Silhouette`
    }

    function EI(II) {
      return gI(mI(II))
    }

    function gI(II) {
      return `INTERNAL_MESH_Dash ${II.replace(/^Car Dash /,"")}`
    }
    const wI = 5;

    function MI(II) {
      return `Car Dash Driver ${II}`
    }

    function uI(II) {
      return gI(MI(II))
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);