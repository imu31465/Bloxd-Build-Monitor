export const id = 661;
export const ids = [661];
export const modules = {
  56682: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      _IESTextureLoader: () => gs
    });
    var Ps = qs(40101);

    function as(ss) {
      return ss.split(" ").filter((ss => "" !== ss)).map((ss => parseFloat(ss)))
    }

    function Ys(ss, Ms, qs) {
      for (; qs.length !== Ms;) {
        const Ms = as(ss.lines[ss.index++]);
        qs.push(...Ms)
      }
    }

    function bs(ss, Ms, qs) {
      let as = 0,
        Ys = 0,
        bs = 0,
        gs = 0,
        vs = 0,
        Fs = 0;
      for (let Ps = 0; Ps < ss.numberOfHorizontalAngles - 1; Ps++)
        if (qs < ss.horizontalAngles[Ps + 1] || Ps === ss.numberOfHorizontalAngles - 2) {
          Ys = Ps, bs = ss.horizontalAngles[Ps], gs = ss.horizontalAngles[Ps + 1];
          break
        } for (let Ps = 0; Ps < ss.numberOfVerticalAngles - 1; Ps++)
        if (Ms < ss.verticalAngles[Ps + 1] || Ps === ss.numberOfVerticalAngles - 2) {
          as = Ps, vs = ss.verticalAngles[Ps], Fs = ss.verticalAngles[Ps + 1];
          break
        } const zs = gs - bs,
        Xs = Fs - vs;
      if (0 === Xs) return 0;
      const ds = 0 === zs ? 0 : (qs - bs) / zs,
        os = (Ms - vs) / Xs,
        Bs = 0 === zs ? Ys : Ys + 1,
        Os = (0, Ps.Lerp)(ss.candelaValues[Ys][as], ss.candelaValues[Bs][as], ds),
        is = (0, Ps.Lerp)(ss.candelaValues[Ys][as + 1], ss.candelaValues[Bs][as + 1], ds);
      return (0, Ps.Lerp)(Os, is, os)
    }
    class gs {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(ss, Ms, qs) {
        const Ps = function(ss) {
          const Ms = {
              lines: new TextDecoder("utf-8").decode(ss).split("\n"),
              index: 0
            },
            qs = {
              version: Ms.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (Ms.index = 1; Ms.lines.length > 0 && !Ms.lines[Ms.index].includes("TILT=");) Ms.index++;
          Ms.lines[Ms.index].includes("INCLUDE"), Ms.index++;
          const Ps = as(Ms.lines[Ms.index++]);
          qs.numberOfLights = Ps[0], qs.lumensPerLamp = Ps[1], qs.numberOfVerticalAngles = Ps[3], qs.numberOfHorizontalAngles = Ps[4], qs.photometricType = Ps[5], qs.unitsType = Ps[6], qs.width = Ps[7], qs.length = Ps[8], qs.height = Ps[9], Ms.index++;
          for (let as = 0; as < qs.numberOfHorizontalAngles; as++) qs.candelaValues[as] = [];
          Ys(Ms, qs.numberOfVerticalAngles, qs.verticalAngles), Ys(Ms, qs.numberOfHorizontalAngles, qs.horizontalAngles);
          for (let as = 0; as < qs.numberOfHorizontalAngles; as++) Ys(Ms, qs.numberOfVerticalAngles, qs.candelaValues[as]);
          let gs = -1;
          for (let as = 0; as < qs.numberOfHorizontalAngles; as++)
            for (let ss = 0; ss < qs.numberOfVerticalAngles; ss++) gs = Math.max(gs, qs.candelaValues[as][ss]);
          if (gs > 0)
            for (let as = 0; as < qs.numberOfHorizontalAngles; as++)
              for (let ss = 0; ss < qs.numberOfVerticalAngles; ss++) qs.candelaValues[as][ss] /= gs;
          const vs = 180,
            Fs = 360,
            zs = new Float32Array(64800),
            Xs = qs.horizontalAngles[0],
            ds = qs.horizontalAngles[qs.numberOfHorizontalAngles - 1];
          for (let as = 0; as < 64800; as++) {
            let ss = as % Fs;
            const Ms = Math.floor(as / Fs);
            ds - Xs !== 0 && (ss < Xs || ss >= ds) && (ss %= 2 * ds, ss > ds && (ss = 2 * ds - ss)), zs[Ms + ss * vs] = bs(qs, Ms, ss)
          }
          return {
            width: 180,
            height: 1,
            data: zs
          }
        }(new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength));
        qs(Ps.width, Ps.height, !!Ms.useMipMaps, !1, (() => {
          const ss = Ms.hB();
          Ms.type = 1, Ms.format = 6, Ms._gammaSpace = !1, ss._uploadDataToTextureDirectly(Ms, Ps.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);