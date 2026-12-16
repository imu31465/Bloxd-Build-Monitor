export const id = 108;
export const ids = [108];
export const modules = {
  42635: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => ow,
      h: () => Dw,
      i: () => Fw,
      j: () => Lw,
      k: () => Kw,
      l: () => uw,
      p: () => jw
    });
    const Fw = 57 == Uw.j ? [0, -.55, .15] : null,
      Dw = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function uw(ww) {
      return `Car Dash ${ww} Silhouette`
    }

    function jw(ww) {
      return pw(uw(ww))
    }

    function pw(ww) {
      return `INTERNAL_MESH_Dash ${ww.replace(/^Car Dash /,"")}`
    }
    const ow = 5;

    function Lw(ww) {
      return `Car Dash Driver ${ww}`
    }

    function Kw(ww) {
      return pw(Lw(ww))
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);