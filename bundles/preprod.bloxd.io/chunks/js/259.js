export const id = 259;
export const ids = [259];
export const modules = {
  13342: (ee, Pe, Ne) => {
    Ne.r(Pe);
    var Me = Ne(7918),
      qe = Ne(13347),
      ye = Ne(13351),
      Ye = Ne(2320);
    let te = null;
    (0, Ye.c)((ee => {
      te ??= new Me.Howl({
        src: [...(0, ye.q)("uiClick").src]
      });
      const Pe = te.play(qe.d);
      (0, qe.f)(te, .5 * ee, Pe)
    }))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);