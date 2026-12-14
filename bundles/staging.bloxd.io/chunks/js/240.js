export const id = 240;
export const ids = [240];
export const modules = {
  12503: (YY, QY, bY) => {
    bY.r(QY);
    var lY = bY(7544),
      HY = bY(12510),
      vY = bY(12515),
      qY = bY(2205);
    let BY = null;
    (0, qY.b)((YY => {
      BY ??= new lY.Howl({
        src: [...(0, vY.s)("uiClick").src]
      });
      const QY = BY.play(HY.c);
      (0, HY.d)(BY, .5 * YY, QY)
    }))
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);