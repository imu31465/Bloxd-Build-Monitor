export const id = 97;
export const ids = [97];
export const modules = {
  40149: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => zs,
      e: () => os,
      g: () => ks,
      i: () => hs,
      m: () => ps,
      q: () => Es,
      u: () => Ps
    });
    const ks = 51 == ts.j ? [0, -.55, .15] : null,
      os = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function Es(ss) {
      return `Car Dash ${ss} Silhouette`
    }

    function Ps(ss) {
      return Os(Es(ss))
    }

    function Os(ss) {
      return `INTERNAL_MESH_Dash ${ss.replace(/^Car Dash /,"")}`
    }
    const zs = 5;

    function hs(ss) {
      return `Car Dash Driver ${ss}`
    }

    function ps(ss) {
      return Os(hs(ss))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);