export const id = 98;
export const ids = [98];
export const modules = {
  40642: (xx, px, gx) => {
    gx.d(px, {
      e: () => fx,
      g: () => Px,
      i: () => Zx,
      k: () => zx,
      m: () => kx,
      n: () => Ux,
      q: () => bx
    });
    const Zx = 51 == gx.j ? [0, -.55, .15] : null,
      Px = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function Ux(xx) {
      return `Car Dash ${xx} Silhouette`
    }

    function bx(xx) {
      return Fx(Ux(xx))
    }

    function Fx(xx) {
      return `INTERNAL_MESH_Dash ${xx.replace(/^Car Dash /,"")}`
    }
    const fx = 5;

    function zx(xx) {
      return `Car Dash Driver ${xx}`
    }

    function kx(xx) {
      return Fx(zx(xx))
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);