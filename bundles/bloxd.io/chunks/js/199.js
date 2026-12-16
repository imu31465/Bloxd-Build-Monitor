export const id = 199;
export const ids = [199];
export const modules = {
  9721: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      encodeBinaryMessageWithMetricsCookies: () => Dw
    });
    var Fw = Uw(3474);

    function Dw(ww) {
      return Fw.f.toBuffer(ww)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);