export const id = 19;
export const ids = [19];
export const modules = {
  64456: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => yT
    });
    const dT = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      yT = function(TT, wT, NT) {
        let yT;
        return {
          onCreate: TT => {
            yT = TT
          },
          onPlayerAltAction: (TT, wT, NT, rT, xT, YT) => {
            dT.some((TT => TT[0] === wT && TT[2] === rT)) && yT.openShop(TT, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);