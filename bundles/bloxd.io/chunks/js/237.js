export const id = 237;
export const ids = [237];
export const modules = {
  12020: (xx, Ex, Hx) => {
    Hx.r(Ex);
    var Kx = Hx(7234),
      rx = Hx(12026),
      vx = Hx(12032),
      Bx = Hx(2100);
    let ox = null;
    (0, Bx.b)((xx => {
      ox ??= new Kx.Howl({
        src: [...(0, vx.s)("uiClick").src]
      });
      const Ex = ox.play(rx.d);
      ox.volume(.5 * xx, Ex)
    }))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);