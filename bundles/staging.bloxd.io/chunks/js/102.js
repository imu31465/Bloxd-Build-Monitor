export const id = 102;
export const ids = [102];
export const modules = {
  41303: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => fx,
      g: () => rx,
      i: () => Kx,
      j: () => cx,
      m: () => Tx,
      o: () => vx,
      r: () => Bx
    });
    const Kx = 52 == Hx.j ? [0, -.55, .15] : null,
      rx = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function vx(xx) {
      return `Car Dash ${xx} Silhouette`
    }

    function Bx(xx) {
      return ox(vx(xx))
    }

    function ox(xx) {
      return `INTERNAL_MESH_Dash ${xx.replace(/^Car Dash /,"")}`
    }
    const fx = 5;

    function cx(xx) {
      return `Car Dash Driver ${xx}`
    }

    function Tx(xx) {
      return ox(cx(xx))
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);