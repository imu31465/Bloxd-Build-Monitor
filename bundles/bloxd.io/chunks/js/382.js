export const id = 382;
export const ids = [382];
export const modules = {
  56718: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      _IESTextureLoader: () => gI
    });
    var pI = iI(43620);

    function rI(II) {
      return II.split(" ").filter((II => "" !== II)).map((II => parseFloat(II)))
    }

    function mI(II, JI, iI) {
      for (; iI.length !== JI;) {
        const JI = rI(II.lines[II.index++]);
        iI.push(...JI)
      }
    }

    function EI(II, JI, iI) {
      let rI = 0,
        mI = 0,
        EI = 0,
        gI = 0,
        wI = 0,
        MI = 0;
      for (let pI = 0; pI < II.numberOfHorizontalAngles - 1; pI++)
        if (iI < II.horizontalAngles[pI + 1] || pI === II.numberOfHorizontalAngles - 2) {
          mI = pI, EI = II.horizontalAngles[pI], gI = II.horizontalAngles[pI + 1];
          break
        } for (let pI = 0; pI < II.numberOfVerticalAngles - 1; pI++)
        if (JI < II.verticalAngles[pI + 1] || pI === II.numberOfVerticalAngles - 2) {
          rI = pI, wI = II.verticalAngles[pI], MI = II.verticalAngles[pI + 1];
          break
        } const uI = gI - EI,
        xI = MI - wI;
      if (0 === xI) return 0;
      const kI = 0 === uI ? 0 : (iI - EI) / uI,
        eI = (JI - wI) / xI,
        PI = 0 === uI ? mI : mI + 1,
        DI = (0, pI.l)(II.candelaValues[mI][rI], II.candelaValues[PI][rI], kI),
        LI = (0, pI.l)(II.candelaValues[mI][rI + 1], II.candelaValues[PI][rI + 1], kI);
      return (0, pI.l)(DI, LI, eI)
    }
    class gI {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(II, JI, iI) {
        const pI = function(II) {
          const JI = {
              lines: new TextDecoder("utf-8").decode(II).split("\n"),
              index: 0
            },
            iI = {
              version: JI.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (JI.index = 1; JI.lines.length > 0 && !JI.lines[JI.index].includes("TILT=");) JI.index++;
          JI.lines[JI.index].includes("INCLUDE"), JI.index++;
          const pI = rI(JI.lines[JI.index++]);
          iI.numberOfLights = pI[0], iI.lumensPerLamp = pI[1], iI.numberOfVerticalAngles = pI[3], iI.numberOfHorizontalAngles = pI[4], iI.photometricType = pI[5], iI.unitsType = pI[6], iI.width = pI[7], iI.length = pI[8], iI.height = pI[9], JI.index++;
          for (let rI = 0; rI < iI.numberOfHorizontalAngles; rI++) iI.candelaValues[rI] = [];
          mI(JI, iI.numberOfVerticalAngles, iI.verticalAngles), mI(JI, iI.numberOfHorizontalAngles, iI.horizontalAngles);
          for (let rI = 0; rI < iI.numberOfHorizontalAngles; rI++) mI(JI, iI.numberOfVerticalAngles, iI.candelaValues[rI]);
          let gI = -1;
          for (let rI = 0; rI < iI.numberOfHorizontalAngles; rI++)
            for (let II = 0; II < iI.numberOfVerticalAngles; II++) gI = Math.max(gI, iI.candelaValues[rI][II]);
          if (gI > 0)
            for (let rI = 0; rI < iI.numberOfHorizontalAngles; rI++)
              for (let II = 0; II < iI.numberOfVerticalAngles; II++) iI.candelaValues[rI][II] /= gI;
          const wI = 180,
            MI = 360,
            uI = new Float32Array(64800),
            xI = iI.horizontalAngles[0],
            kI = iI.horizontalAngles[iI.numberOfHorizontalAngles - 1];
          for (let rI = 0; rI < 64800; rI++) {
            let II = rI % MI;
            const JI = Math.floor(rI / MI);
            kI - xI !== 0 && (II < xI || II >= kI) && (II %= 2 * kI, II > kI && (II = 2 * kI - II)), uI[JI + II * wI] = EI(iI, JI, II)
          }
          return {
            width: 180,
            height: 1,
            data: uI
          }
        }(new Uint8Array(II.buffer, II.byteOffset, II.byteLength));
        iI(pI.width, pI.height, !!JI.useMipMaps, !1, (() => {
          const II = JI.DH();
          JI.type = 1, JI.format = 6, JI._gammaSpace = !1, II._uploadDataToTextureDirectly(JI, pI.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);