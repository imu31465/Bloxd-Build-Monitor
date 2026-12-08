export const id = 99;
export const ids = [99];
export const modules = {
  40946: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => lP,
      e: () => fP,
      i: () => AP,
      m: () => wP,
      p: () => IP,
      t: () => sP,
      u: () => SP
    });
    const AP = 51 == RP.j ? [0, -.55, .15] : null,
      fP = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function sP(PP) {
      return `Car Dash ${PP} Silhouette`
    }

    function SP(PP) {
      return GP(sP(PP))
    }

    function GP(PP) {
      return `INTERNAL_MESH_Dash ${PP.replace(/^Car Dash /,"")}`
    }
    const lP = 5;

    function wP(PP) {
      return `Car Dash Driver ${PP}`
    }

    function IP(PP) {
      return GP(wP(PP))
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);