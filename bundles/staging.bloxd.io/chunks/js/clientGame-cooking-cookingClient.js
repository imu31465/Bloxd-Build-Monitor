export const id = 16;
export const ids = [16];
export const modules = {
  41478: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => ws
    });
    const Ts = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      ws = function(ss, Qs, fs) {
        let ws;
        return {
          onCreate: ss => {
            ws = ss
          },
          onPlayerAltAction: (ss, Qs, fs, Ds, Ks, ls) => {
            Ts.some((ss => ss[0] === Qs && ss[2] === Ds)) && ws.openShop(ss, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);