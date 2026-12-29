export const id = 105;
export const ids = [105];
export const modules = {
  10716: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Gk,
      f: () => Sk,
      j: () => Xk,
      l: () => Vk,
      p: () => Yk,
      s: () => Tk,
      u: () => wk
    });
    const Xk = 56 == Ck.j ? [0, -.55, .15] : null,
      Sk = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function Tk(kk) {
      return `Car Dash ${kk} Silhouette`
    }

    function wk(kk) {
      return ik(Tk(kk))
    }

    function ik(kk) {
      return `INTERNAL_MESH_Dash ${kk.replace(/^Car Dash /,"")}`
    }
    const Gk = 5;

    function Vk(kk) {
      return `Car Dash Driver ${kk}`
    }

    function Yk(kk) {
      return ik(Vk(kk))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);