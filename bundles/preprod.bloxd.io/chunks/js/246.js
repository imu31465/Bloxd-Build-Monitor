export const id = 246;
export const ids = [246];
export const modules = {
  12608: (DD, JD, FD) => {
    FD.r(JD);
    var kD = FD(7616),
      sD = FD(12612),
      UD = FD(12619),
      xD = FD(2202);
    let dD = null;
    (0, xD.e)((DD => {
      dD ??= new kD.Howl({
        src: [...(0, UD.z)("uiClick").src]
      });
      const JD = dD.play(sD.c);
      (0, sD.e)(dD, .5 * DD, JD)
    }))
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);