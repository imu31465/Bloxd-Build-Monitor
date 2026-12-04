export const id = 97;
export const ids = [97];
export const modules = {
  40038: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => vs,
      c: () => as,
      d: () => Ps,
      h: () => Fs,
      l: () => zs,
      p: () => Ys,
      t: () => bs
    });
    const Ps = 51 == qs.j ? [0, -.55, .15] : null,
      as = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function Ys(ss) {
      return `Car Dash ${ss} Silhouette`
    }

    function bs(ss) {
      return gs(Ys(ss))
    }

    function gs(ss) {
      return `INTERNAL_MESH_Dash ${ss.replace(/^Car Dash /,"")}`
    }
    const vs = 5;

    function Fs(ss) {
      return `Car Dash Driver ${ss}`
    }

    function zs(ss) {
      return gs(Fs(ss))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);