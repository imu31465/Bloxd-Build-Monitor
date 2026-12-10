export const id = 99;
export const ids = [99];
export const modules = {
  41067: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => bs,
      e: () => ns,
      i: () => us,
      l: () => os,
      n: () => Zs,
      p: () => cs,
      r: () => Es
    });
    const us = 51 == Gs.j ? [0, -.55, .15] : null,
      ns = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function cs(ss) {
      return `Car Dash ${ss} Silhouette`
    }

    function Es(ss) {
      return Ks(cs(ss))
    }

    function Ks(ss) {
      return `INTERNAL_MESH_Dash ${ss.replace(/^Car Dash /,"")}`
    }
    const bs = 5;

    function os(ss) {
      return `Car Dash Driver ${ss}`
    }

    function Zs(ss) {
      return Ks(os(ss))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);