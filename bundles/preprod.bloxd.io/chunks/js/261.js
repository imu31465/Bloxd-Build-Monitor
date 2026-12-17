export const id = 261;
export const ids = [261];
export const modules = {
  13250: (OO, DO, MO) => {
    MO.r(DO);
    var TO = MO(7799),
      SO = MO(13258),
      HO = MO(13260),
      IO = MO(2229);
    let uO = null;
    (0, IO.b)((OO => {
      uO ??= new TO.Howl({
        src: [...(0, HO.x)("uiClick").src]
      });
      const DO = uO.play(SO.e);
      (0, SO.h)(uO, .5 * OO, DO)
    }))
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);