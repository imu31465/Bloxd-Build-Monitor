export const id = 661;
export const ids = [661];
export const modules = {
  56657: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      _IESTextureLoader: () => Os
    });
    var ks = ts(40206);

    function os(ss) {
      return ss.split(" ").filter((ss => "" !== ss)).map((ss => parseFloat(ss)))
    }

    function Es(ss, Cs, ts) {
      for (; ts.length !== Cs;) {
        const Cs = os(ss.lines[ss.index++]);
        ts.push(...Cs)
      }
    }

    function Ps(ss, Cs, ts) {
      let os = 0,
        Es = 0,
        Ps = 0,
        Os = 0,
        zs = 0,
        hs = 0;
      for (let ks = 0; ks < ss.numberOfHorizontalAngles - 1; ks++)
        if (ts < ss.horizontalAngles[ks + 1] || ks === ss.numberOfHorizontalAngles - 2) {
          Es = ks, Ps = ss.horizontalAngles[ks], Os = ss.horizontalAngles[ks + 1];
          break
        } for (let ks = 0; ks < ss.numberOfVerticalAngles - 1; ks++)
        if (Cs < ss.verticalAngles[ks + 1] || ks === ss.numberOfVerticalAngles - 2) {
          os = ks, zs = ss.verticalAngles[ks], hs = ss.verticalAngles[ks + 1];
          break
        } const ps = Os - Ps,
        xs = hs - zs;
      if (0 === xs) return 0;
      const Ds = 0 === ps ? 0 : (ts - Ps) / ps,
        qs = (Cs - zs) / xs,
        fs = 0 === ps ? Es : Es + 1,
        Hs = (0, ks.Lerp)(ss.candelaValues[Es][os], ss.candelaValues[fs][os], Ds),
        Ts = (0, ks.Lerp)(ss.candelaValues[Es][os + 1], ss.candelaValues[fs][os + 1], Ds);
      return (0, ks.Lerp)(Hs, Ts, qs)
    }
    class Os {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(ss, Cs, ts) {
        const ks = function(ss) {
          const Cs = {
              lines: new TextDecoder("utf-8").decode(ss).split("\n"),
              index: 0
            },
            ts = {
              version: Cs.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (Cs.index = 1; Cs.lines.length > 0 && !Cs.lines[Cs.index].includes("TILT=");) Cs.index++;
          Cs.lines[Cs.index].includes("INCLUDE"), Cs.index++;
          const ks = os(Cs.lines[Cs.index++]);
          ts.numberOfLights = ks[0], ts.lumensPerLamp = ks[1], ts.numberOfVerticalAngles = ks[3], ts.numberOfHorizontalAngles = ks[4], ts.photometricType = ks[5], ts.unitsType = ks[6], ts.width = ks[7], ts.length = ks[8], ts.height = ks[9], Cs.index++;
          for (let os = 0; os < ts.numberOfHorizontalAngles; os++) ts.candelaValues[os] = [];
          Es(Cs, ts.numberOfVerticalAngles, ts.verticalAngles), Es(Cs, ts.numberOfHorizontalAngles, ts.horizontalAngles);
          for (let os = 0; os < ts.numberOfHorizontalAngles; os++) Es(Cs, ts.numberOfVerticalAngles, ts.candelaValues[os]);
          let Os = -1;
          for (let os = 0; os < ts.numberOfHorizontalAngles; os++)
            for (let ss = 0; ss < ts.numberOfVerticalAngles; ss++) Os = Math.max(Os, ts.candelaValues[os][ss]);
          if (Os > 0)
            for (let os = 0; os < ts.numberOfHorizontalAngles; os++)
              for (let ss = 0; ss < ts.numberOfVerticalAngles; ss++) ts.candelaValues[os][ss] /= Os;
          const zs = 180,
            hs = 360,
            ps = new Float32Array(64800),
            xs = ts.horizontalAngles[0],
            Ds = ts.horizontalAngles[ts.numberOfHorizontalAngles - 1];
          for (let os = 0; os < 64800; os++) {
            let ss = os % hs;
            const Cs = Math.floor(os / hs);
            Ds - xs !== 0 && (ss < xs || ss >= Ds) && (ss %= 2 * Ds, ss > Ds && (ss = 2 * Ds - ss)), ps[Cs + ss * zs] = Ps(ts, Cs, ss)
          }
          return {
            width: 180,
            height: 1,
            data: ps
          }
        }(new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength));
        ts(ks.width, ks.height, !!Cs.useMipMaps, !1, (() => {
          const ss = Cs.zH();
          Cs.type = 1, Cs.format = 6, Cs._gammaSpace = !1, ss._uploadDataToTextureDirectly(Cs, ks.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);