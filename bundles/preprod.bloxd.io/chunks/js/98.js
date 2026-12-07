export const id = 98;
export const ids = [98];
export const modules = {
  40597: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => fb,
      f: () => Vb,
      h: () => Yb,
      j: () => mb,
      k: () => Ab,
      o: () => Hb,
      s: () => Sb
    });
    const Yb = 51 == Qb.j ? [0, -.55, .15] : null,
      Vb = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function Hb(bb) {
      return `Car Dash ${bb} Silhouette`
    }

    function Sb(bb) {
      return rb(Hb(bb))
    }

    function rb(bb) {
      return `INTERNAL_MESH_Dash ${bb.replace(/^Car Dash /,"")}`
    }
    const fb = 5;

    function mb(bb) {
      return `Car Dash Driver ${bb}`
    }

    function Ab(bb) {
      return rb(mb(bb))
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);