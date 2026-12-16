export const id = 252;
export const ids = [252];
export const modules = {
  12765: (ww, Pw, Uw) => {
    Uw.r(Pw);
    var Fw = Uw(7858),
      Dw = Uw(12773),
      uw = Uw(12782),
      jw = Uw(2285);
    let pw = null;
    (0, jw.b)((ww => {
      pw ??= new Fw.Howl({
        src: [...(0, uw.r)("uiClick").src]
      });
      const Pw = pw.play(Dw.c);
      (0, Dw.g)(pw, .5 * ww, Pw)
    }))
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);