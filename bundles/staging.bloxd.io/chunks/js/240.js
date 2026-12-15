export const id = 240;
export const ids = [240];
export const modules = {
  12267: (OO, yO, EO) => {
    EO.r(yO);
    var kO = EO(7338),
      LO = EO(12273),
      zO = EO(12277),
      nO = EO(2081);
    let dO = null;
    (0, nO.c)((OO => {
      dO ??= new kO.Howl({
        src: [...(0, zO.x)("uiClick").src]
      });
      const yO = dO.play(LO.e);
      (0, LO.g)(dO, .5 * OO, yO)
    }))
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);