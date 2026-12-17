export const id = 19;
export const ids = [19];
export const modules = {
  66788: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => FU
    });
    const nU = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      FU = function(UU, jU, eU) {
        let FU;
        return {
          onCreate: UU => {
            FU = UU
          },
          onPlayerAltAction: (UU, jU, eU, OU, pU, KU) => {
            nU.some((UU => UU[0] === jU && UU[2] === OU)) && FU.openShop(UU, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);