export const id = 240;
export const ids = [240];
export const modules = {
  12314: (pp, op, gp) => {
    gp.r(op);
    var Zp = gp(7501),
      Tp = gp(12316),
      zp = gp(12324),
      Op = gp(2271);
    let Dp = null;
    (0, Op.e)((pp => {
      Dp ??= new Zp.Howl({
        src: [...(0, zp.u)("uiClick").src]
      });
      const op = Dp.play(Tp.e);
      (0, Tp.h)(Dp, .5 * pp, op)
    }))
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);