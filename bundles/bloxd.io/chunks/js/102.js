export const id = 102;
export const ids = [102];
export const modules = {
  41106: (ff, tf, If) => {
    If.d(tf, {
      d: () => af,
      g: () => ef,
      h: () => bf,
      i: () => df,
      l: () => sf,
      n: () => Lf,
      p: () => nf
    });
    const bf = 52 == If.j ? [0, -.55, .15] : null,
      ef = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function Lf(ff) {
      return `Car Dash ${ff} Silhouette`
    }

    function nf(ff) {
      return Ef(Lf(ff))
    }

    function Ef(ff) {
      return `INTERNAL_MESH_Dash ${ff.replace(/^Car Dash /,"")}`
    }
    const af = 5;

    function df(ff) {
      return `Car Dash Driver ${ff}`
    }

    function sf(ff) {
      return Ef(df(ff))
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);