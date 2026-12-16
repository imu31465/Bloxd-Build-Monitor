export const id = 19;
export const ids = [19];
export const modules = {
  66605: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => Dw
    });
    const Fw = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      Dw = function(ww, Pw, Uw) {
        let Dw;
        return {
          onCreate: ww => {
            Dw = ww
          },
          onPlayerAltAction: (ww, Pw, Uw, uw, jw, pw) => {
            Fw.some((ww => ww[0] === Pw && ww[2] === uw)) && Dw.openShop(ww, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);