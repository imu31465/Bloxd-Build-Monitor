export const id = 93;
export const ids = [93];
export const modules = {
  5466: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      reportCarriedGlLossWait: () => aX
    });
    var fX = CX(5080);

    function aX(XX) {
      try {
        (0, fX.d)(XX.message, XX.code, void 0, {}, {})
      } catch (RX) {
        console.warn("Couldn't report the last page's WebGL context wait", RX)
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);