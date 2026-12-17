export const id = 261;
export const ids = [261];
export const modules = {
  13536: (UU, jU, eU) => {
    eU.r(jU);
    var nU = eU(8051),
      FU = eU(13538),
      OU = eU(13544),
      pU = eU(2344);
    let KU = null;
    (0, pU.c)((UU => {
      KU ??= new nU.Howl({
        src: [...(0, OU.r)("uiClick").src]
      });
      const jU = KU.play(FU.b);
      (0, FU.c)(KU, .5 * UU, jU)
    }))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);