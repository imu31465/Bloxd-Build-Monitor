export const id = 633;
export const ids = [633];
export const modules = {
  54654: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      _IESTextureLoader: () => KC
    });
    var oC = lC(39177);

    function aC(CC) {
      return CC.split(" ").filter((CC => "" !== CC)).map((CC => parseFloat(CC)))
    }

    function PC(CC, DC, lC) {
      for (; lC.length !== DC;) {
        const DC = aC(CC.lines[CC.index++]);
        lC.push(...DC)
      }
    }

    function AC(CC, DC, lC) {
      let aC = 0,
        PC = 0,
        AC = 0,
        KC = 0,
        LC = 0,
        vC = 0;
      for (let oC = 0; oC < CC.numberOfHorizontalAngles - 1; oC++)
        if (lC < CC.horizontalAngles[oC + 1] || oC === CC.numberOfHorizontalAngles - 2) {
          PC = oC, AC = CC.horizontalAngles[oC], KC = CC.horizontalAngles[oC + 1];
          break
        } for (let oC = 0; oC < CC.numberOfVerticalAngles - 1; oC++)
        if (DC < CC.verticalAngles[oC + 1] || oC === CC.numberOfVerticalAngles - 2) {
          aC = oC, LC = CC.verticalAngles[oC], vC = CC.verticalAngles[oC + 1];
          break
        } const bC = KC - AC,
        cC = vC - LC;
      if (0 === cC) return 0;
      const hC = 0 === bC ? 0 : (lC - AC) / bC,
        kC = (DC - LC) / cC,
        QC = 0 === bC ? PC : PC + 1,
        rC = (0, oC.Lerp)(CC.candelaValues[PC][aC], CC.candelaValues[QC][aC], hC),
        yC = (0, oC.Lerp)(CC.candelaValues[PC][aC + 1], CC.candelaValues[QC][aC + 1], hC);
      return (0, oC.Lerp)(rC, yC, kC)
    }
    class KC {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(CC, DC, lC) {
        const oC = function(CC) {
          const DC = {
              lines: new TextDecoder("utf-8").decode(CC).split("\n"),
              index: 0
            },
            lC = {
              version: DC.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (DC.index = 1; DC.lines.length > 0 && !DC.lines[DC.index].includes("TILT=");) DC.index++;
          DC.lines[DC.index].includes("INCLUDE"), DC.index++;
          const oC = aC(DC.lines[DC.index++]);
          lC.numberOfLights = oC[0], lC.lumensPerLamp = oC[1], lC.numberOfVerticalAngles = oC[3], lC.numberOfHorizontalAngles = oC[4], lC.photometricType = oC[5], lC.unitsType = oC[6], lC.width = oC[7], lC.length = oC[8], lC.height = oC[9], DC.index++;
          for (let aC = 0; aC < lC.numberOfHorizontalAngles; aC++) lC.candelaValues[aC] = [];
          PC(DC, lC.numberOfVerticalAngles, lC.verticalAngles), PC(DC, lC.numberOfHorizontalAngles, lC.horizontalAngles);
          for (let aC = 0; aC < lC.numberOfHorizontalAngles; aC++) PC(DC, lC.numberOfVerticalAngles, lC.candelaValues[aC]);
          let KC = -1;
          for (let aC = 0; aC < lC.numberOfHorizontalAngles; aC++)
            for (let CC = 0; CC < lC.numberOfVerticalAngles; CC++) KC = Math.max(KC, lC.candelaValues[aC][CC]);
          if (KC > 0)
            for (let aC = 0; aC < lC.numberOfHorizontalAngles; aC++)
              for (let CC = 0; CC < lC.numberOfVerticalAngles; CC++) lC.candelaValues[aC][CC] /= KC;
          const LC = 180,
            vC = 360,
            bC = new Float32Array(64800),
            cC = lC.horizontalAngles[0],
            hC = lC.horizontalAngles[lC.numberOfHorizontalAngles - 1];
          for (let aC = 0; aC < 64800; aC++) {
            let CC = aC % vC;
            const DC = Math.floor(aC / vC);
            hC - cC !== 0 && (CC < cC || CC >= hC) && (CC %= 2 * hC, CC > hC && (CC = 2 * hC - CC)), bC[DC + CC * LC] = AC(lC, DC, CC)
          }
          return {
            width: 180,
            height: 1,
            data: bC
          }
        }(new Uint8Array(CC.buffer, CC.byteOffset, CC.byteLength));
        lC(oC.width, oC.height, !!DC.useMipMaps, !1, (() => {
          const CC = DC.eQ();
          DC.type = 1, DC.format = 6, DC._gammaSpace = !1, CC._uploadDataToTextureDirectly(DC, oC.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);