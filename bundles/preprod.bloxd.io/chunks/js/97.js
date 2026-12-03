export const id = 97;
export const ids = [97];
export const modules = {
  40223: (II, RI, sI) => {
    sI.d(RI, {
      b: () => MI,
      c: () => QI,
      d: () => WI,
      g: () => OI,
      h: () => lI,
      i: () => TI,
      m: () => eI
    });
    const WI = 51 == sI.j ? [0, -.55, .15] : null,
      QI = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function TI(II) {
      return `Car Dash ${II} Silhouette`
    }

    function eI(II) {
      return gI(TI(II))
    }

    function gI(II) {
      return `INTERNAL_MESH_Dash ${II.replace(/^Car Dash /,"")}`
    }
    const MI = 5;

    function OI(II) {
      return `Car Dash Driver ${II}`
    }

    function lI(II) {
      return gI(OI(II))
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);