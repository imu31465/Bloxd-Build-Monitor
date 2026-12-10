export const id = 102;
export const ids = [102];
export const modules = {
  41141: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Rr,
      c: () => xr,
      e: () => mr,
      g: () => gr,
      j: () => Xr,
      m: () => Vr,
      p: () => Zr
    });
    const mr = 52 == or.j ? [0, -.55, .15] : null,
      xr = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function Vr(rr) {
      return `Car Dash ${rr} Silhouette`
    }

    function Zr(rr) {
      return dr(Vr(rr))
    }

    function dr(rr) {
      return `INTERNAL_MESH_Dash ${rr.replace(/^Car Dash /,"")}`
    }
    const Rr = 5;

    function gr(rr) {
      return `Car Dash Driver ${rr}`
    }

    function Xr(rr) {
      return dr(gr(rr))
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);