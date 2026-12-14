export const id = 102;
export const ids = [102];
export const modules = {
  41090: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => GT,
      g: () => yT,
      j: () => dT,
      m: () => oT,
      o: () => VT,
      q: () => rT,
      r: () => xT
    });
    const dT = 52 == NT.j ? [0, -.55, .15] : null,
      yT = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function rT(TT) {
      return `Car Dash ${TT} Silhouette`
    }

    function xT(TT) {
      return YT(rT(TT))
    }

    function YT(TT) {
      return `INTERNAL_MESH_Dash ${TT.replace(/^Car Dash /,"")}`
    }
    const GT = 5;

    function oT(TT) {
      return `Car Dash Driver ${TT}`
    }

    function VT(TT) {
      return YT(oT(TT))
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);