export const id = 18;
export const ids = [18];
export const modules = {
  42908: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => aU
    });
    const tU = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      aU = function(UU, uU, FU) {
        let aU;
        return {
          onCreate: UU => {
            aU = UU
          },
          onPlayerAltAction: (UU, uU, FU, gU, pU, nU) => {
            tU.some((UU => UU[0] === uU && UU[2] === gU)) && aU.openShop(UU, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);