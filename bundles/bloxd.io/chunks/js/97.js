export const id = 97;
export const ids = [97];
export const modules = {
  40369: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => NU,
      h: () => aU,
      j: () => tU,
      k: () => dU,
      m: () => AU,
      p: () => gU,
      q: () => pU
    });
    const tU = 51 == FU.j ? [0, -.55, .15] : null,
      aU = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function gU(UU) {
      return `Car Dash ${UU} Silhouette`
    }

    function pU(UU) {
      return nU(gU(UU))
    }

    function nU(UU) {
      return `INTERNAL_MESH_Dash ${UU.replace(/^Car Dash /,"")}`
    }
    const NU = 5;

    function dU(UU) {
      return `Car Dash Driver ${UU}`
    }

    function AU(UU) {
      return nU(dU(UU))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);