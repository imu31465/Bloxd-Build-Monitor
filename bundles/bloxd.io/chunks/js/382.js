export const id = 382;
export const ids = [382];
export const modules = {
  55951: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      _IESTextureLoader: () => pw
    });
    var Fw = Uw(43094);

    function Dw(ww) {
      return ww.split(" ").filter((ww => "" !== ww)).map((ww => parseFloat(ww)))
    }

    function uw(ww, Pw, Uw) {
      for (; Uw.length !== Pw;) {
        const Pw = Dw(ww.lines[ww.index++]);
        Uw.push(...Pw)
      }
    }

    function jw(ww, Pw, Uw) {
      let Dw = 0,
        uw = 0,
        jw = 0,
        pw = 0,
        ow = 0,
        Lw = 0;
      for (let Fw = 0; Fw < ww.numberOfHorizontalAngles - 1; Fw++)
        if (Uw < ww.horizontalAngles[Fw + 1] || Fw === ww.numberOfHorizontalAngles - 2) {
          uw = Fw, jw = ww.horizontalAngles[Fw], pw = ww.horizontalAngles[Fw + 1];
          break
        } for (let Fw = 0; Fw < ww.numberOfVerticalAngles - 1; Fw++)
        if (Pw < ww.verticalAngles[Fw + 1] || Fw === ww.numberOfVerticalAngles - 2) {
          Dw = Fw, ow = ww.verticalAngles[Fw], Lw = ww.verticalAngles[Fw + 1];
          break
        } const Kw = pw - jw,
        tw = Lw - ow;
      if (0 === tw) return 0;
      const ew = 0 === Kw ? 0 : (Uw - jw) / Kw,
        Qw = (Pw - ow) / tw,
        hw = 0 === Kw ? uw : uw + 1,
        Ew = (0, Fw.p)(ww.candelaValues[uw][Dw], ww.candelaValues[hw][Dw], ew),
        Zw = (0, Fw.p)(ww.candelaValues[uw][Dw + 1], ww.candelaValues[hw][Dw + 1], ew);
      return (0, Fw.p)(Ew, Zw, Qw)
    }
    class pw {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(ww, Pw, Uw) {
        const Fw = function(ww) {
          const Pw = {
              lines: new TextDecoder("utf-8").decode(ww).split("\n"),
              index: 0
            },
            Uw = {
              version: Pw.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (Pw.index = 1; Pw.lines.length > 0 && !Pw.lines[Pw.index].includes("TILT=");) Pw.index++;
          Pw.lines[Pw.index].includes("INCLUDE"), Pw.index++;
          const Fw = Dw(Pw.lines[Pw.index++]);
          Uw.numberOfLights = Fw[0], Uw.lumensPerLamp = Fw[1], Uw.numberOfVerticalAngles = Fw[3], Uw.numberOfHorizontalAngles = Fw[4], Uw.photometricType = Fw[5], Uw.unitsType = Fw[6], Uw.width = Fw[7], Uw.length = Fw[8], Uw.height = Fw[9], Pw.index++;
          for (let Dw = 0; Dw < Uw.numberOfHorizontalAngles; Dw++) Uw.candelaValues[Dw] = [];
          uw(Pw, Uw.numberOfVerticalAngles, Uw.verticalAngles), uw(Pw, Uw.numberOfHorizontalAngles, Uw.horizontalAngles);
          for (let Dw = 0; Dw < Uw.numberOfHorizontalAngles; Dw++) uw(Pw, Uw.numberOfVerticalAngles, Uw.candelaValues[Dw]);
          let pw = -1;
          for (let Dw = 0; Dw < Uw.numberOfHorizontalAngles; Dw++)
            for (let ww = 0; ww < Uw.numberOfVerticalAngles; ww++) pw = Math.max(pw, Uw.candelaValues[Dw][ww]);
          if (pw > 0)
            for (let Dw = 0; Dw < Uw.numberOfHorizontalAngles; Dw++)
              for (let ww = 0; ww < Uw.numberOfVerticalAngles; ww++) Uw.candelaValues[Dw][ww] /= pw;
          const ow = 180,
            Lw = 360,
            Kw = new Float32Array(64800),
            tw = Uw.horizontalAngles[0],
            ew = Uw.horizontalAngles[Uw.numberOfHorizontalAngles - 1];
          for (let Dw = 0; Dw < 64800; Dw++) {
            let ww = Dw % Lw;
            const Pw = Math.floor(Dw / Lw);
            ew - tw !== 0 && (ww < tw || ww >= ew) && (ww %= 2 * ew, ww > ew && (ww = 2 * ew - ww)), Kw[Pw + ww * ow] = jw(Uw, Pw, ww)
          }
          return {
            width: 180,
            height: 1,
            data: Kw
          }
        }(new Uint8Array(ww.buffer, ww.byteOffset, ww.byteLength));
        Uw(Fw.width, Fw.height, !!Pw.useMipMaps, !1, (() => {
          const ww = Pw.jW();
          Pw.type = 1, Pw.format = 6, Pw._gammaSpace = !1, ww._uploadDataToTextureDirectly(Pw, Fw.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);