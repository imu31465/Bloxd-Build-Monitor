export const id = 99;
export const ids = [99];
export const modules = {
  41198: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Gt,
      i: () => Rt,
      m: () => Lt,
      n: () => et,
      o: () => kt,
      q: () => At,
      t: () => bt
    });
    const Lt = 51 == ht.j ? [0, -.55, .15] : null,
      Rt = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function At(tt) {
      return `Car Dash ${tt} Silhouette`
    }

    function bt(tt) {
      return Ut(At(tt))
    }

    function Ut(tt) {
      return `INTERNAL_MESH_Dash ${tt.replace(/^Car Dash /,"")}`
    }
    const Gt = 5;

    function et(tt) {
      return `Car Dash Driver ${tt}`
    }

    function kt(tt) {
      return Ut(et(tt))
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);