export const id = 252;
export const ids = [252];
export const modules = {
  12950: (II, JI, iI) => {
    iI.r(JI);
    var pI = iI(7927),
      rI = iI(12952),
      mI = iI(12961),
      EI = iI(2342);
    let gI = null;
    (0, EI.c)((II => {
      gI ??= new pI.Howl({
        src: [...(0, mI.w)("uiClick").src]
      });
      const JI = gI.play(rI.c);
      (0, rI.g)(gI, .5 * II, JI)
    }))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);