export const id = 662;
export const ids = [662];
export const modules = {
  56660: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      _IESTextureLoader: () => gI
    });
    var WI = sI(40271);

    function QI(II) {
      return II.split(" ").filter((II => "" !== II)).map((II => parseFloat(II)))
    }

    function TI(II, RI, sI) {
      for (; sI.length !== RI;) {
        const RI = QI(II.lines[II.index++]);
        sI.push(...RI)
      }
    }

    function eI(II, RI, sI) {
      let QI = 0,
        TI = 0,
        eI = 0,
        gI = 0,
        MI = 0,
        OI = 0;
      for (let WI = 0; WI < II.numberOfHorizontalAngles - 1; WI++)
        if (sI < II.horizontalAngles[WI + 1] || WI === II.numberOfHorizontalAngles - 2) {
          TI = WI, eI = II.horizontalAngles[WI], gI = II.horizontalAngles[WI + 1];
          break
        } for (let WI = 0; WI < II.numberOfVerticalAngles - 1; WI++)
        if (RI < II.verticalAngles[WI + 1] || WI === II.numberOfVerticalAngles - 2) {
          QI = WI, MI = II.verticalAngles[WI], OI = II.verticalAngles[WI + 1];
          break
        } const lI = gI - eI,
        AI = OI - MI;
      if (0 === AI) return 0;
      const cI = 0 === lI ? 0 : (sI - eI) / lI,
        zI = (RI - MI) / AI,
        JI = 0 === lI ? TI : TI + 1,
        qI = (0, WI.Lerp)(II.candelaValues[TI][QI], II.candelaValues[JI][QI], cI),
        XI = (0, WI.Lerp)(II.candelaValues[TI][QI + 1], II.candelaValues[JI][QI + 1], cI);
      return (0, WI.Lerp)(qI, XI, zI)
    }
    class gI {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(II, RI, sI) {
        const WI = function(II) {
          const RI = {
              lines: new TextDecoder("utf-8").decode(II).split("\n"),
              index: 0
            },
            sI = {
              version: RI.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (RI.index = 1; RI.lines.length > 0 && !RI.lines[RI.index].includes("TILT=");) RI.index++;
          RI.lines[RI.index].includes("INCLUDE"), RI.index++;
          const WI = QI(RI.lines[RI.index++]);
          sI.numberOfLights = WI[0], sI.lumensPerLamp = WI[1], sI.numberOfVerticalAngles = WI[3], sI.numberOfHorizontalAngles = WI[4], sI.photometricType = WI[5], sI.unitsType = WI[6], sI.width = WI[7], sI.length = WI[8], sI.height = WI[9], RI.index++;
          for (let QI = 0; QI < sI.numberOfHorizontalAngles; QI++) sI.candelaValues[QI] = [];
          TI(RI, sI.numberOfVerticalAngles, sI.verticalAngles), TI(RI, sI.numberOfHorizontalAngles, sI.horizontalAngles);
          for (let QI = 0; QI < sI.numberOfHorizontalAngles; QI++) TI(RI, sI.numberOfVerticalAngles, sI.candelaValues[QI]);
          let gI = -1;
          for (let QI = 0; QI < sI.numberOfHorizontalAngles; QI++)
            for (let II = 0; II < sI.numberOfVerticalAngles; II++) gI = Math.max(gI, sI.candelaValues[QI][II]);
          if (gI > 0)
            for (let QI = 0; QI < sI.numberOfHorizontalAngles; QI++)
              for (let II = 0; II < sI.numberOfVerticalAngles; II++) sI.candelaValues[QI][II] /= gI;
          const MI = 180,
            OI = 360,
            lI = new Float32Array(64800),
            AI = sI.horizontalAngles[0],
            cI = sI.horizontalAngles[sI.numberOfHorizontalAngles - 1];
          for (let QI = 0; QI < 64800; QI++) {
            let II = QI % OI;
            const RI = Math.floor(QI / OI);
            cI - AI !== 0 && (II < AI || II >= cI) && (II %= 2 * cI, II > cI && (II = 2 * cI - II)), lI[RI + II * MI] = eI(sI, RI, II)
          }
          return {
            width: 180,
            height: 1,
            data: lI
          }
        }(new Uint8Array(II.buffer, II.byteOffset, II.byteLength));
        sI(WI.width, WI.height, !!RI.useMipMaps, !1, (() => {
          const II = RI.iJ();
          RI.type = 1, RI.format = 6, RI._gammaSpace = !1, II._uploadDataToTextureDirectly(RI, WI.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);