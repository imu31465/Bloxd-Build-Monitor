export const id = 105;
export const ids = [105];
export const modules = {
  42775: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => uD,
      f: () => sD,
      j: () => kD,
      m: () => pD,
      p: () => zD,
      s: () => UD,
      v: () => xD
    });
    const kD = 55 == FD.j ? [0, -.55, .15] : null,
      sD = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function UD(DD) {
      return `Car Dash ${DD} Silhouette`
    }

    function xD(DD) {
      return dD(UD(DD))
    }

    function dD(DD) {
      return `INTERNAL_MESH_Dash ${DD.replace(/^Car Dash /,"")}`
    }
    const uD = 5;

    function pD(DD) {
      return `Car Dash Driver ${DD}`
    }

    function zD(DD) {
      return dD(pD(DD))
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);