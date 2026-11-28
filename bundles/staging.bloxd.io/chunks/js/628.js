export const id = 628;
export const ids = [628];
export const modules = {
  54154: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      _IESTextureLoader: () => Dt
    });
    var dt = bt(38584);

    function qt(tt) {
      return tt.split(" ").filter((tt => "" !== tt)).map((tt => parseFloat(tt)))
    }

    function Kt(tt, jt, bt) {
      for (; bt.length !== jt;) {
        const jt = qt(tt.lines[tt.index++]);
        bt.push(...jt)
      }
    }

    function Wt(tt, jt, bt) {
      let qt = 0,
        Kt = 0,
        Wt = 0,
        Dt = 0,
        Qt = 0,
        Ct = 0;
      for (let dt = 0; dt < tt.numberOfHorizontalAngles - 1; dt++)
        if (bt < tt.horizontalAngles[dt + 1] || dt === tt.numberOfHorizontalAngles - 2) {
          Kt = dt, Wt = tt.horizontalAngles[dt], Dt = tt.horizontalAngles[dt + 1];
          break
        } for (let dt = 0; dt < tt.numberOfVerticalAngles - 1; dt++)
        if (jt < tt.verticalAngles[dt + 1] || dt === tt.numberOfVerticalAngles - 2) {
          qt = dt, Qt = tt.verticalAngles[dt], Ct = tt.verticalAngles[dt + 1];
          break
        } const Jt = Dt - Wt,
        Vt = Ct - Qt;
      if (0 === Vt) return 0;
      const pt = 0 === Jt ? 0 : (bt - Wt) / Jt,
        It = (jt - Qt) / Vt,
        Tt = 0 === Jt ? Kt : Kt + 1,
        nt = (0, dt.Lerp)(tt.candelaValues[Kt][qt], tt.candelaValues[Tt][qt], pt),
        ot = (0, dt.Lerp)(tt.candelaValues[Kt][qt + 1], tt.candelaValues[Tt][qt + 1], pt);
      return (0, dt.Lerp)(nt, ot, It)
    }
    class Dt {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(tt, jt, bt) {
        const dt = function(tt) {
          const jt = {
              lines: new TextDecoder("utf-8").decode(tt).split("\n"),
              index: 0
            },
            bt = {
              version: jt.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (jt.index = 1; jt.lines.length > 0 && !jt.lines[jt.index].includes("TILT=");) jt.index++;
          jt.lines[jt.index].includes("INCLUDE"), jt.index++;
          const dt = qt(jt.lines[jt.index++]);
          bt.numberOfLights = dt[0], bt.lumensPerLamp = dt[1], bt.numberOfVerticalAngles = dt[3], bt.numberOfHorizontalAngles = dt[4], bt.photometricType = dt[5], bt.unitsType = dt[6], bt.width = dt[7], bt.length = dt[8], bt.height = dt[9], jt.index++;
          for (let qt = 0; qt < bt.numberOfHorizontalAngles; qt++) bt.candelaValues[qt] = [];
          Kt(jt, bt.numberOfVerticalAngles, bt.verticalAngles), Kt(jt, bt.numberOfHorizontalAngles, bt.horizontalAngles);
          for (let qt = 0; qt < bt.numberOfHorizontalAngles; qt++) Kt(jt, bt.numberOfVerticalAngles, bt.candelaValues[qt]);
          let Dt = -1;
          for (let qt = 0; qt < bt.numberOfHorizontalAngles; qt++)
            for (let tt = 0; tt < bt.numberOfVerticalAngles; tt++) Dt = Math.max(Dt, bt.candelaValues[qt][tt]);
          if (Dt > 0)
            for (let qt = 0; qt < bt.numberOfHorizontalAngles; qt++)
              for (let tt = 0; tt < bt.numberOfVerticalAngles; tt++) bt.candelaValues[qt][tt] /= Dt;
          const Qt = 180,
            Ct = 360,
            Jt = new Float32Array(64800),
            Vt = bt.horizontalAngles[0],
            pt = bt.horizontalAngles[bt.numberOfHorizontalAngles - 1];
          for (let qt = 0; qt < 64800; qt++) {
            let tt = qt % Ct;
            const jt = Math.floor(qt / Ct);
            pt - Vt !== 0 && (tt < Vt || tt >= pt) && (tt %= 2 * pt, tt > pt && (tt = 2 * pt - tt)), Jt[jt + tt * Qt] = Wt(bt, jt, tt)
          }
          return {
            width: 180,
            height: 1,
            data: Jt
          }
        }(new Uint8Array(tt.buffer, tt.byteOffset, tt.byteLength));
        bt(dt.width, dt.height, !!jt.useMipMaps, !1, (() => {
          const tt = jt.HI();
          jt.type = 1, jt.format = 6, jt._gammaSpace = !1, tt._uploadDataToTextureDirectly(jt, dt.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);