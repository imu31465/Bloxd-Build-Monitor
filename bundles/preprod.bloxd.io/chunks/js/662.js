export const id = 662;
export const ids = [662];
export const modules = {
  56686: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      _IESTextureLoader: () => Xs
    });
    var fs = xs(40301);

    function Bs(ss) {
      return ss.split(" ").filter((ss => "" !== ss)).map((ss => parseFloat(ss)))
    }

    function Gs(ss, ds, xs) {
      for (; xs.length !== ds;) {
        const ds = Bs(ss.lines[ss.index++]);
        xs.push(...ds)
      }
    }

    function Ys(ss, ds, xs) {
      let Bs = 0,
        Gs = 0,
        Ys = 0,
        Xs = 0,
        rs = 0,
        Es = 0;
      for (let fs = 0; fs < ss.numberOfHorizontalAngles - 1; fs++)
        if (xs < ss.horizontalAngles[fs + 1] || fs === ss.numberOfHorizontalAngles - 2) {
          Gs = fs, Ys = ss.horizontalAngles[fs], Xs = ss.horizontalAngles[fs + 1];
          break
        } for (let fs = 0; fs < ss.numberOfVerticalAngles - 1; fs++)
        if (ds < ss.verticalAngles[fs + 1] || fs === ss.numberOfVerticalAngles - 2) {
          Bs = fs, rs = ss.verticalAngles[fs], Es = ss.verticalAngles[fs + 1];
          break
        } const qs = Xs - Ys,
        Ns = Es - rs;
      if (0 === Ns) return 0;
      const Ks = 0 === qs ? 0 : (xs - Ys) / qs,
        ws = (ds - rs) / Ns,
        Ls = 0 === qs ? Gs : Gs + 1,
        Vs = (0, fs.Lerp)(ss.candelaValues[Gs][Bs], ss.candelaValues[Ls][Bs], Ks),
        Fs = (0, fs.Lerp)(ss.candelaValues[Gs][Bs + 1], ss.candelaValues[Ls][Bs + 1], Ks);
      return (0, fs.Lerp)(Vs, Fs, ws)
    }
    class Xs {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(ss, ds, xs) {
        const fs = function(ss) {
          const ds = {
              lines: new TextDecoder("utf-8").decode(ss).split("\n"),
              index: 0
            },
            xs = {
              version: ds.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (ds.index = 1; ds.lines.length > 0 && !ds.lines[ds.index].includes("TILT=");) ds.index++;
          ds.lines[ds.index].includes("INCLUDE"), ds.index++;
          const fs = Bs(ds.lines[ds.index++]);
          xs.numberOfLights = fs[0], xs.lumensPerLamp = fs[1], xs.numberOfVerticalAngles = fs[3], xs.numberOfHorizontalAngles = fs[4], xs.photometricType = fs[5], xs.unitsType = fs[6], xs.width = fs[7], xs.length = fs[8], xs.height = fs[9], ds.index++;
          for (let Bs = 0; Bs < xs.numberOfHorizontalAngles; Bs++) xs.candelaValues[Bs] = [];
          Gs(ds, xs.numberOfVerticalAngles, xs.verticalAngles), Gs(ds, xs.numberOfHorizontalAngles, xs.horizontalAngles);
          for (let Bs = 0; Bs < xs.numberOfHorizontalAngles; Bs++) Gs(ds, xs.numberOfVerticalAngles, xs.candelaValues[Bs]);
          let Xs = -1;
          for (let Bs = 0; Bs < xs.numberOfHorizontalAngles; Bs++)
            for (let ss = 0; ss < xs.numberOfVerticalAngles; ss++) Xs = Math.max(Xs, xs.candelaValues[Bs][ss]);
          if (Xs > 0)
            for (let Bs = 0; Bs < xs.numberOfHorizontalAngles; Bs++)
              for (let ss = 0; ss < xs.numberOfVerticalAngles; ss++) xs.candelaValues[Bs][ss] /= Xs;
          const rs = 180,
            Es = 360,
            qs = new Float32Array(64800),
            Ns = xs.horizontalAngles[0],
            Ks = xs.horizontalAngles[xs.numberOfHorizontalAngles - 1];
          for (let Bs = 0; Bs < 64800; Bs++) {
            let ss = Bs % Es;
            const ds = Math.floor(Bs / Es);
            Ks - Ns !== 0 && (ss < Ns || ss >= Ks) && (ss %= 2 * Ks, ss > Ks && (ss = 2 * Ks - ss)), qs[ds + ss * rs] = Ys(xs, ds, ss)
          }
          return {
            width: 180,
            height: 1,
            data: qs
          }
        }(new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength));
        xs(fs.width, fs.height, !!ds.useMipMaps, !1, (() => {
          const ss = ds.IK();
          ds.type = 1, ds.format = 6, ds._gammaSpace = !1, ss._uploadDataToTextureDirectly(ds, fs.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);