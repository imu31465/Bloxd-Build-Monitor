export const id = 97;
export const ids = [97];
export const modules = {
  40049: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => bF,
      f: () => sF,
      g: () => KF,
      h: () => oF,
      l: () => rF,
      p: () => AF,
      s: () => uF
    });
    const KF = 51 == IF.j ? [0, -.55, .15] : null,
      sF = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function AF(FF) {
      return `Car Dash ${FF} Silhouette`
    }

    function uF(FF) {
      return iF(AF(FF))
    }

    function iF(FF) {
      return `INTERNAL_MESH_Dash ${FF.replace(/^Car Dash /,"")}`
    }
    const bF = 5;

    function oF(FF) {
      return `Car Dash Driver ${FF}`
    }

    function rF(FF) {
      return iF(oF(FF))
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);