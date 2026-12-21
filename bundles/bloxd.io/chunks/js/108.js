export const id = 108;
export const ids = [108];
export const modules = {
  9841: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => ck,
      i: () => Yk,
      j: () => rk,
      k: () => yk,
      m: () => Uk,
      q: () => Qk,
      t: () => wk
    });
    const rk = 57 == jk.j ? [0, -.55, .15] : null,
      Yk = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function Qk(kk) {
      return `Car Dash ${kk} Silhouette`
    }

    function wk(kk) {
      return Tk(Qk(kk))
    }

    function Tk(kk) {
      return `INTERNAL_MESH_Dash ${kk.replace(/^Car Dash /,"")}`
    }
    const ck = 5;

    function yk(kk) {
      return `Car Dash Driver ${kk}`
    }

    function Uk(kk) {
      return Tk(yk(kk))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);