export const id = 102;
export const ids = [102];
export const modules = {
  42e3: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => BO,
      d: () => LO,
      g: () => kO,
      h: () => HO,
      k: () => QO,
      o: () => zO,
      s: () => nO
    });
    const kO = 52 == EO.j ? [0, -.55, .15] : null,
      LO = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function zO(OO) {
      return `Car Dash ${OO} Silhouette`
    }

    function nO(OO) {
      return dO(zO(OO))
    }

    function dO(OO) {
      return `INTERNAL_MESH_Dash ${OO.replace(/^Car Dash /,"")}`
    }
    const BO = 5;

    function HO(OO) {
      return `Car Dash Driver ${OO}`
    }

    function QO(OO) {
      return dO(HO(OO))
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);