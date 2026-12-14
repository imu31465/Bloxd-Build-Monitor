export const id = 238;
export const ids = [238];
export const modules = {
  12041: (TT, wT, NT) => {
    NT.r(wT);
    var dT = NT(7311),
      yT = NT(12043),
      rT = NT(12045),
      xT = NT(2133);
    let YT = null;
    (0, xT.b)((TT => {
      YT ??= new dT.Howl({
        src: [...(0, rT.q)("uiClick").src]
      });
      const wT = YT.play(yT.b);
      (0, yT.f)(YT, .5 * TT, wT)
    }))
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);