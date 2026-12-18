export const id = 108;
export const ids = [108];
export const modules = {
  9936: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => le,
      d: () => qe,
      f: () => Me,
      i: () => se,
      l: () => Qe,
      p: () => ye,
      s: () => Ye
    });
    const Me = 57 == Ne.j ? [0, -.55, .15] : null,
      qe = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function ye(ee) {
      return `Car Dash ${ee} Silhouette`
    }

    function Ye(ee) {
      return te(ye(ee))
    }

    function te(ee) {
      return `INTERNAL_MESH_Dash ${ee.replace(/^Car Dash /,"")}`
    }
    const le = 5;

    function se(ee) {
      return `Car Dash Driver ${ee}`
    }

    function Qe(ee) {
      return te(se(ee))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);