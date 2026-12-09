export const id = 99;
export const ids = [99];
export const modules = {
  40877: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Ye,
      f: () => Me,
      j: () => le,
      n: () => re,
      q: () => oe,
      r: () => ae,
      t: () => Re
    });
    const le = 51 == je.j ? [0, -.55, .15] : null,
      Me = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function ae(ee) {
      return `Car Dash ${ee} Silhouette`
    }

    function Re(ee) {
      return ne(ae(ee))
    }

    function ne(ee) {
      return `INTERNAL_MESH_Dash ${ee.replace(/^Car Dash /,"")}`
    }
    const Ye = 5;

    function re(ee) {
      return `Car Dash Driver ${ee}`
    }

    function oe(ee) {
      return ne(re(ee))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);