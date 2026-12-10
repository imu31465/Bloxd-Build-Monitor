export const id = 675;
export const ids = [675];
export const modules = {
  57665: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      _IESTextureLoader: () => Ks
    });
    var us = Gs(41124);

    function ns(ss) {
      return ss.split(" ").filter((ss => "" !== ss)).map((ss => parseFloat(ss)))
    }

    function cs(ss, ws, Gs) {
      for (; Gs.length !== ws;) {
        const ws = ns(ss.lines[ss.index++]);
        Gs.push(...ws)
      }
    }

    function Es(ss, ws, Gs) {
      let ns = 0,
        cs = 0,
        Es = 0,
        Ks = 0,
        bs = 0,
        os = 0;
      for (let us = 0; us < ss.numberOfHorizontalAngles - 1; us++)
        if (Gs < ss.horizontalAngles[us + 1] || us === ss.numberOfHorizontalAngles - 2) {
          cs = us, Es = ss.horizontalAngles[us], Ks = ss.horizontalAngles[us + 1];
          break
        } for (let us = 0; us < ss.numberOfVerticalAngles - 1; us++)
        if (ws < ss.verticalAngles[us + 1] || us === ss.numberOfVerticalAngles - 2) {
          ns = us, bs = ss.verticalAngles[us], os = ss.verticalAngles[us + 1];
          break
        } const Zs = Ks - Es,
        Us = os - bs;
      if (0 === Us) return 0;
      const Ps = 0 === Zs ? 0 : (Gs - Es) / Zs,
        xs = (ws - bs) / Us,
        qs = 0 === Zs ? cs : cs + 1,
        ks = (0, us.Lerp)(ss.candelaValues[cs][ns], ss.candelaValues[qs][ns], Ps),
        Qs = (0, us.Lerp)(ss.candelaValues[cs][ns + 1], ss.candelaValues[qs][ns + 1], Ps);
      return (0, us.Lerp)(ks, Qs, xs)
    }
    class Ks {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(ss, ws, Gs) {
        const us = function(ss) {
          const ws = {
              lines: new TextDecoder("utf-8").decode(ss).split("\n"),
              index: 0
            },
            Gs = {
              version: ws.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (ws.index = 1; ws.lines.length > 0 && !ws.lines[ws.index].includes("TILT=");) ws.index++;
          ws.lines[ws.index].includes("INCLUDE"), ws.index++;
          const us = ns(ws.lines[ws.index++]);
          Gs.numberOfLights = us[0], Gs.lumensPerLamp = us[1], Gs.numberOfVerticalAngles = us[3], Gs.numberOfHorizontalAngles = us[4], Gs.photometricType = us[5], Gs.unitsType = us[6], Gs.width = us[7], Gs.length = us[8], Gs.height = us[9], ws.index++;
          for (let ns = 0; ns < Gs.numberOfHorizontalAngles; ns++) Gs.candelaValues[ns] = [];
          cs(ws, Gs.numberOfVerticalAngles, Gs.verticalAngles), cs(ws, Gs.numberOfHorizontalAngles, Gs.horizontalAngles);
          for (let ns = 0; ns < Gs.numberOfHorizontalAngles; ns++) cs(ws, Gs.numberOfVerticalAngles, Gs.candelaValues[ns]);
          let Ks = -1;
          for (let ns = 0; ns < Gs.numberOfHorizontalAngles; ns++)
            for (let ss = 0; ss < Gs.numberOfVerticalAngles; ss++) Ks = Math.max(Ks, Gs.candelaValues[ns][ss]);
          if (Ks > 0)
            for (let ns = 0; ns < Gs.numberOfHorizontalAngles; ns++)
              for (let ss = 0; ss < Gs.numberOfVerticalAngles; ss++) Gs.candelaValues[ns][ss] /= Ks;
          const bs = 180,
            os = 360,
            Zs = new Float32Array(64800),
            Us = Gs.horizontalAngles[0],
            Ps = Gs.horizontalAngles[Gs.numberOfHorizontalAngles - 1];
          for (let ns = 0; ns < 64800; ns++) {
            let ss = ns % os;
            const ws = Math.floor(ns / os);
            Ps - Us !== 0 && (ss < Us || ss >= Ps) && (ss %= 2 * Ps, ss > Ps && (ss = 2 * Ps - ss)), Zs[ws + ss * bs] = Es(Gs, ws, ss)
          }
          return {
            width: 180,
            height: 1,
            data: Zs
          }
        }(new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength));
        Gs(us.width, us.height, !!ws.useMipMaps, !1, (() => {
          const ss = ws.NP();
          ws.type = 1, ws.format = 6, ws._gammaSpace = !1, ss._uploadDataToTextureDirectly(ws, us.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);