export const id = 633;
export const ids = [633];
export const modules = {
  54629: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      _IESTextureLoader: () => ls
    });
    var Ts = fs(39085);

    function ws(ss) {
      return ss.split(" ").filter((ss => "" !== ss)).map((ss => parseFloat(ss)))
    }

    function Ds(ss, Qs, fs) {
      for (; fs.length !== Qs;) {
        const Qs = ws(ss.lines[ss.index++]);
        fs.push(...Qs)
      }
    }

    function Ks(ss, Qs, fs) {
      let ws = 0,
        Ds = 0,
        Ks = 0,
        ls = 0,
        Fs = 0,
        vs = 0;
      for (let Ts = 0; Ts < ss.numberOfHorizontalAngles - 1; Ts++)
        if (fs < ss.horizontalAngles[Ts + 1] || Ts === ss.numberOfHorizontalAngles - 2) {
          Ds = Ts, Ks = ss.horizontalAngles[Ts], ls = ss.horizontalAngles[Ts + 1];
          break
        } for (let Ts = 0; Ts < ss.numberOfVerticalAngles - 1; Ts++)
        if (Qs < ss.verticalAngles[Ts + 1] || Ts === ss.numberOfVerticalAngles - 2) {
          ws = Ts, Fs = ss.verticalAngles[Ts], vs = ss.verticalAngles[Ts + 1];
          break
        } const Us = ls - Ks,
        Hs = vs - Fs;
      if (0 === Hs) return 0;
      const as = 0 === Us ? 0 : (fs - Ks) / Us,
        Bs = (Qs - Fs) / Hs,
        Os = 0 === Us ? Ds : Ds + 1,
        As = (0, Ts.Lerp)(ss.candelaValues[Ds][ws], ss.candelaValues[Os][ws], as),
        Ms = (0, Ts.Lerp)(ss.candelaValues[Ds][ws + 1], ss.candelaValues[Os][ws + 1], as);
      return (0, Ts.Lerp)(As, Ms, Bs)
    }
    class ls {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(ss, Qs, fs) {
        const Ts = function(ss) {
          const Qs = {
              lines: new TextDecoder("utf-8").decode(ss).split("\n"),
              index: 0
            },
            fs = {
              version: Qs.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (Qs.index = 1; Qs.lines.length > 0 && !Qs.lines[Qs.index].includes("TILT=");) Qs.index++;
          Qs.lines[Qs.index].includes("INCLUDE"), Qs.index++;
          const Ts = ws(Qs.lines[Qs.index++]);
          fs.numberOfLights = Ts[0], fs.lumensPerLamp = Ts[1], fs.numberOfVerticalAngles = Ts[3], fs.numberOfHorizontalAngles = Ts[4], fs.photometricType = Ts[5], fs.unitsType = Ts[6], fs.width = Ts[7], fs.length = Ts[8], fs.height = Ts[9], Qs.index++;
          for (let ws = 0; ws < fs.numberOfHorizontalAngles; ws++) fs.candelaValues[ws] = [];
          Ds(Qs, fs.numberOfVerticalAngles, fs.verticalAngles), Ds(Qs, fs.numberOfHorizontalAngles, fs.horizontalAngles);
          for (let ws = 0; ws < fs.numberOfHorizontalAngles; ws++) Ds(Qs, fs.numberOfVerticalAngles, fs.candelaValues[ws]);
          let ls = -1;
          for (let ws = 0; ws < fs.numberOfHorizontalAngles; ws++)
            for (let ss = 0; ss < fs.numberOfVerticalAngles; ss++) ls = Math.max(ls, fs.candelaValues[ws][ss]);
          if (ls > 0)
            for (let ws = 0; ws < fs.numberOfHorizontalAngles; ws++)
              for (let ss = 0; ss < fs.numberOfVerticalAngles; ss++) fs.candelaValues[ws][ss] /= ls;
          const Fs = 180,
            vs = 360,
            Us = new Float32Array(64800),
            Hs = fs.horizontalAngles[0],
            as = fs.horizontalAngles[fs.numberOfHorizontalAngles - 1];
          for (let ws = 0; ws < 64800; ws++) {
            let ss = ws % vs;
            const Qs = Math.floor(ws / vs);
            as - Hs !== 0 && (ss < Hs || ss >= as) && (ss %= 2 * as, ss > as && (ss = 2 * as - ss)), Us[Qs + ss * Fs] = Ks(fs, Qs, ss)
          }
          return {
            width: 180,
            height: 1,
            data: Us
          }
        }(new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength));
        fs(Ts.width, Ts.height, !!Qs.useMipMaps, !1, (() => {
          const ss = Qs.tO();
          Qs.type = 1, Qs.format = 6, Qs._gammaSpace = !1, ss._uploadDataToTextureDirectly(Qs, Ts.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);