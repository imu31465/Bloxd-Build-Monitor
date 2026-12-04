export const id = 97;
export const ids = [97];
export const modules = {
  40239: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => rs,
      f: () => Bs,
      g: () => fs,
      j: () => Es,
      k: () => qs,
      n: () => Gs,
      p: () => Ys
    });
    const fs = 51 == xs.j ? [0, -.55, .15] : null,
      Bs = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function Gs(ss) {
      return `Car Dash ${ss} Silhouette`
    }

    function Ys(ss) {
      return Xs(Gs(ss))
    }

    function Xs(ss) {
      return `INTERNAL_MESH_Dash ${ss.replace(/^Car Dash /,"")}`
    }
    const rs = 5;

    function Es(ss) {
      return `Car Dash Driver ${ss}`
    }

    function qs(ss) {
      return Xs(Es(ss))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);