export const id = 102;
export const ids = [102];
export const modules = {
  42359: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => VY,
      h: () => HY,
      k: () => lY,
      o: () => yY,
      s: () => pY,
      t: () => vY,
      x: () => qY
    });
    const lY = 52 == bY.j ? [0, -.55, .15] : null,
      HY = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function vY(YY) {
      return `Car Dash ${YY} Silhouette`
    }

    function qY(YY) {
      return BY(vY(YY))
    }

    function BY(YY) {
      return `INTERNAL_MESH_Dash ${YY.replace(/^Car Dash /,"")}`
    }
    const VY = 5;

    function yY(YY) {
      return `Car Dash Driver ${YY}`
    }

    function pY(YY) {
      return BY(yY(YY))
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);