export const id = 108;
export const ids = [108];
export const modules = {
  10137: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => TU,
      d: () => FU,
      f: () => nU,
      h: () => wU,
      j: () => qU,
      l: () => OU,
      o: () => pU
    });
    const nU = 57 == eU.j ? [0, -.55, .15] : null,
      FU = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function OU(UU) {
      return `Car Dash ${UU} Silhouette`
    }

    function pU(UU) {
      return KU(OU(UU))
    }

    function KU(UU) {
      return `INTERNAL_MESH_Dash ${UU.replace(/^Car Dash /,"")}`
    }
    const TU = 5;

    function wU(UU) {
      return `Car Dash Driver ${UU}`
    }

    function qU(UU) {
      return KU(wU(UU))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);