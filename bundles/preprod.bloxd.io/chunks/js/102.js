export const id = 102;
export const ids = [102];
export const modules = {
  42094: (pp, op, gp) => {
    gp.d(op, {
      e: () => ap,
      g: () => Tp,
      i: () => Zp,
      m: () => Bp,
      q: () => Ip,
      r: () => zp,
      s: () => Op
    });
    const Zp = 52 == gp.j ? [0, -.55, .15] : null,
      Tp = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function zp(pp) {
      return `Car Dash ${pp} Silhouette`
    }

    function Op(pp) {
      return Dp(zp(pp))
    }

    function Dp(pp) {
      return `INTERNAL_MESH_Dash ${pp.replace(/^Car Dash /,"")}`
    }
    const ap = 5;

    function Bp(pp) {
      return `Car Dash Driver ${pp}`
    }

    function Ip(pp) {
      return Dp(Bp(pp))
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);