export const id = 259;
export const ids = [259];
export const modules = {
  13230: (kk, Rk, jk) => {
    jk.r(Rk);
    var rk = jk(7872),
      Yk = jk(13239),
      Qk = jk(13244),
      wk = jk(2305);
    let Tk = null;
    (0, wk.c)((kk => {
      Tk ??= new rk.Howl({
        src: [...(0, Qk.u)("uiClick").src]
      });
      const Rk = Tk.play(Yk.d);
      (0, Yk.f)(Tk, .5 * kk, Rk)
    }))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);