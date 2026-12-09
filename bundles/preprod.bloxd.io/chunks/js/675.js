export const id = 675;
export const ids = [675];
export const modules = {
  57942: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      _IESTextureLoader: () => Ut
    });
    var Lt = ht(41267);

    function Rt(tt) {
      return tt.split(" ").filter((tt => "" !== tt)).map((tt => parseFloat(tt)))
    }

    function At(tt, pt, ht) {
      for (; ht.length !== pt;) {
        const pt = Rt(tt.lines[tt.index++]);
        ht.push(...pt)
      }
    }

    function bt(tt, pt, ht) {
      let Rt = 0,
        At = 0,
        bt = 0,
        Ut = 0,
        Gt = 0,
        et = 0;
      for (let Lt = 0; Lt < tt.numberOfHorizontalAngles - 1; Lt++)
        if (ht < tt.horizontalAngles[Lt + 1] || Lt === tt.numberOfHorizontalAngles - 2) {
          At = Lt, bt = tt.horizontalAngles[Lt], Ut = tt.horizontalAngles[Lt + 1];
          break
        } for (let Lt = 0; Lt < tt.numberOfVerticalAngles - 1; Lt++)
        if (pt < tt.verticalAngles[Lt + 1] || Lt === tt.numberOfVerticalAngles - 2) {
          Rt = Lt, Gt = tt.verticalAngles[Lt], et = tt.verticalAngles[Lt + 1];
          break
        } const kt = Ut - bt,
        mt = et - Gt;
      if (0 === mt) return 0;
      const Tt = 0 === kt ? 0 : (ht - bt) / kt,
        Ot = (pt - Gt) / mt,
        rt = 0 === kt ? At : At + 1,
        ft = (0, Lt.Lerp)(tt.candelaValues[At][Rt], tt.candelaValues[rt][Rt], Tt),
        Kt = (0, Lt.Lerp)(tt.candelaValues[At][Rt + 1], tt.candelaValues[rt][Rt + 1], Tt);
      return (0, Lt.Lerp)(ft, Kt, Ot)
    }
    class Ut {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(tt, pt, ht) {
        const Lt = function(tt) {
          const pt = {
              lines: new TextDecoder("utf-8").decode(tt).split("\n"),
              index: 0
            },
            ht = {
              version: pt.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (pt.index = 1; pt.lines.length > 0 && !pt.lines[pt.index].includes("TILT=");) pt.index++;
          pt.lines[pt.index].includes("INCLUDE"), pt.index++;
          const Lt = Rt(pt.lines[pt.index++]);
          ht.numberOfLights = Lt[0], ht.lumensPerLamp = Lt[1], ht.numberOfVerticalAngles = Lt[3], ht.numberOfHorizontalAngles = Lt[4], ht.photometricType = Lt[5], ht.unitsType = Lt[6], ht.width = Lt[7], ht.length = Lt[8], ht.height = Lt[9], pt.index++;
          for (let Rt = 0; Rt < ht.numberOfHorizontalAngles; Rt++) ht.candelaValues[Rt] = [];
          At(pt, ht.numberOfVerticalAngles, ht.verticalAngles), At(pt, ht.numberOfHorizontalAngles, ht.horizontalAngles);
          for (let Rt = 0; Rt < ht.numberOfHorizontalAngles; Rt++) At(pt, ht.numberOfVerticalAngles, ht.candelaValues[Rt]);
          let Ut = -1;
          for (let Rt = 0; Rt < ht.numberOfHorizontalAngles; Rt++)
            for (let tt = 0; tt < ht.numberOfVerticalAngles; tt++) Ut = Math.max(Ut, ht.candelaValues[Rt][tt]);
          if (Ut > 0)
            for (let Rt = 0; Rt < ht.numberOfHorizontalAngles; Rt++)
              for (let tt = 0; tt < ht.numberOfVerticalAngles; tt++) ht.candelaValues[Rt][tt] /= Ut;
          const Gt = 180,
            et = 360,
            kt = new Float32Array(64800),
            mt = ht.horizontalAngles[0],
            Tt = ht.horizontalAngles[ht.numberOfHorizontalAngles - 1];
          for (let Rt = 0; Rt < 64800; Rt++) {
            let tt = Rt % et;
            const pt = Math.floor(Rt / et);
            Tt - mt !== 0 && (tt < mt || tt >= Tt) && (tt %= 2 * Tt, tt > Tt && (tt = 2 * Tt - tt)), kt[pt + tt * Gt] = bt(ht, pt, tt)
          }
          return {
            width: 180,
            height: 1,
            data: kt
          }
        }(new Uint8Array(tt.buffer, tt.byteOffset, tt.byteLength));
        ht(Lt.width, Lt.height, !!pt.useMipMaps, !1, (() => {
          const tt = pt.Vr();
          pt.type = 1, pt.format = 6, pt._gammaSpace = !1, tt._uploadDataToTextureDirectly(pt, Lt.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);