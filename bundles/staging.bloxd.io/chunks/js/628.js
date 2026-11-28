export const id = 628;
export const ids = [628];
export const modules = {
  54370: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      _IESTextureLoader: () => PJ
    });
    var eJ = cJ(38615);

    function sJ(JJ) {
      return JJ.split(" ").filter((JJ => "" !== JJ)).map((JJ => parseFloat(JJ)))
    }

    function nJ(JJ, ZJ, cJ) {
      for (; cJ.length !== ZJ;) {
        const ZJ = sJ(JJ.lines[JJ.index++]);
        cJ.push(...ZJ)
      }
    }

    function WJ(JJ, ZJ, cJ) {
      let sJ = 0,
        nJ = 0,
        WJ = 0,
        PJ = 0,
        xJ = 0,
        FJ = 0;
      for (let eJ = 0; eJ < JJ.numberOfHorizontalAngles - 1; eJ++)
        if (cJ < JJ.horizontalAngles[eJ + 1] || eJ === JJ.numberOfHorizontalAngles - 2) {
          nJ = eJ, WJ = JJ.horizontalAngles[eJ], PJ = JJ.horizontalAngles[eJ + 1];
          break
        } for (let eJ = 0; eJ < JJ.numberOfVerticalAngles - 1; eJ++)
        if (ZJ < JJ.verticalAngles[eJ + 1] || eJ === JJ.numberOfVerticalAngles - 2) {
          sJ = eJ, xJ = JJ.verticalAngles[eJ], FJ = JJ.verticalAngles[eJ + 1];
          break
        } const iJ = PJ - WJ,
        hJ = FJ - xJ;
      if (0 === hJ) return 0;
      const SJ = 0 === iJ ? 0 : (cJ - WJ) / iJ,
        RJ = (ZJ - xJ) / hJ,
        CJ = 0 === iJ ? nJ : nJ + 1,
        tJ = (0, eJ.Lerp)(JJ.candelaValues[nJ][sJ], JJ.candelaValues[CJ][sJ], SJ),
        gJ = (0, eJ.Lerp)(JJ.candelaValues[nJ][sJ + 1], JJ.candelaValues[CJ][sJ + 1], SJ);
      return (0, eJ.Lerp)(tJ, gJ, RJ)
    }
    class PJ {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(JJ, ZJ, cJ) {
        const eJ = function(JJ) {
          const ZJ = {
              lines: new TextDecoder("utf-8").decode(JJ).split("\n"),
              index: 0
            },
            cJ = {
              version: ZJ.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (ZJ.index = 1; ZJ.lines.length > 0 && !ZJ.lines[ZJ.index].includes("TILT=");) ZJ.index++;
          ZJ.lines[ZJ.index].includes("INCLUDE"), ZJ.index++;
          const eJ = sJ(ZJ.lines[ZJ.index++]);
          cJ.numberOfLights = eJ[0], cJ.lumensPerLamp = eJ[1], cJ.numberOfVerticalAngles = eJ[3], cJ.numberOfHorizontalAngles = eJ[4], cJ.photometricType = eJ[5], cJ.unitsType = eJ[6], cJ.width = eJ[7], cJ.length = eJ[8], cJ.height = eJ[9], ZJ.index++;
          for (let sJ = 0; sJ < cJ.numberOfHorizontalAngles; sJ++) cJ.candelaValues[sJ] = [];
          nJ(ZJ, cJ.numberOfVerticalAngles, cJ.verticalAngles), nJ(ZJ, cJ.numberOfHorizontalAngles, cJ.horizontalAngles);
          for (let sJ = 0; sJ < cJ.numberOfHorizontalAngles; sJ++) nJ(ZJ, cJ.numberOfVerticalAngles, cJ.candelaValues[sJ]);
          let PJ = -1;
          for (let sJ = 0; sJ < cJ.numberOfHorizontalAngles; sJ++)
            for (let JJ = 0; JJ < cJ.numberOfVerticalAngles; JJ++) PJ = Math.max(PJ, cJ.candelaValues[sJ][JJ]);
          if (PJ > 0)
            for (let sJ = 0; sJ < cJ.numberOfHorizontalAngles; sJ++)
              for (let JJ = 0; JJ < cJ.numberOfVerticalAngles; JJ++) cJ.candelaValues[sJ][JJ] /= PJ;
          const xJ = 180,
            FJ = 360,
            iJ = new Float32Array(64800),
            hJ = cJ.horizontalAngles[0],
            SJ = cJ.horizontalAngles[cJ.numberOfHorizontalAngles - 1];
          for (let sJ = 0; sJ < 64800; sJ++) {
            let JJ = sJ % FJ;
            const ZJ = Math.floor(sJ / FJ);
            SJ - hJ !== 0 && (JJ < hJ || JJ >= SJ) && (JJ %= 2 * SJ, JJ > SJ && (JJ = 2 * SJ - JJ)), iJ[ZJ + JJ * xJ] = WJ(cJ, ZJ, JJ)
          }
          return {
            width: 180,
            height: 1,
            data: iJ
          }
        }(new Uint8Array(JJ.buffer, JJ.byteOffset, JJ.byteLength));
        cJ(eJ.width, eJ.height, !!ZJ.useMipMaps, !1, (() => {
          const JJ = ZJ.TC();
          ZJ.type = 1, ZJ.format = 6, ZJ._gammaSpace = !1, JJ._uploadDataToTextureDirectly(ZJ, eJ.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);