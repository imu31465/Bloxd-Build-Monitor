export const id = 363;
export const ids = [363];
export const modules = {
  54995: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      _IESTextureLoader: () => dO
    });
    var kO = EO(42229);

    function LO(OO) {
      return OO.split(" ").filter((OO => "" !== OO)).map((OO => parseFloat(OO)))
    }

    function zO(OO, yO, EO) {
      for (; EO.length !== yO;) {
        const yO = LO(OO.lines[OO.index++]);
        EO.push(...yO)
      }
    }

    function nO(OO, yO, EO) {
      let LO = 0,
        zO = 0,
        nO = 0,
        dO = 0,
        BO = 0,
        HO = 0;
      for (let kO = 0; kO < OO.numberOfHorizontalAngles - 1; kO++)
        if (EO < OO.horizontalAngles[kO + 1] || kO === OO.numberOfHorizontalAngles - 2) {
          zO = kO, nO = OO.horizontalAngles[kO], dO = OO.horizontalAngles[kO + 1];
          break
        } for (let kO = 0; kO < OO.numberOfVerticalAngles - 1; kO++)
        if (yO < OO.verticalAngles[kO + 1] || kO === OO.numberOfVerticalAngles - 2) {
          LO = kO, BO = OO.verticalAngles[kO], HO = OO.verticalAngles[kO + 1];
          break
        } const QO = dO - nO,
        hO = HO - BO;
      if (0 === hO) return 0;
      const VO = 0 === QO ? 0 : (EO - nO) / QO,
        tO = (yO - BO) / hO,
        gO = 0 === QO ? zO : zO + 1,
        wO = (0, kO.h)(OO.candelaValues[zO][LO], OO.candelaValues[gO][LO], VO),
        bO = (0, kO.h)(OO.candelaValues[zO][LO + 1], OO.candelaValues[gO][LO + 1], VO);
      return (0, kO.h)(wO, bO, tO)
    }
    class dO {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(OO, yO, EO) {
        const kO = function(OO) {
          const yO = {
              lines: new TextDecoder("utf-8").decode(OO).split("\n"),
              index: 0
            },
            EO = {
              version: yO.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (yO.index = 1; yO.lines.length > 0 && !yO.lines[yO.index].includes("TILT=");) yO.index++;
          yO.lines[yO.index].includes("INCLUDE"), yO.index++;
          const kO = LO(yO.lines[yO.index++]);
          EO.numberOfLights = kO[0], EO.lumensPerLamp = kO[1], EO.numberOfVerticalAngles = kO[3], EO.numberOfHorizontalAngles = kO[4], EO.photometricType = kO[5], EO.unitsType = kO[6], EO.width = kO[7], EO.length = kO[8], EO.height = kO[9], yO.index++;
          for (let LO = 0; LO < EO.numberOfHorizontalAngles; LO++) EO.candelaValues[LO] = [];
          zO(yO, EO.numberOfVerticalAngles, EO.verticalAngles), zO(yO, EO.numberOfHorizontalAngles, EO.horizontalAngles);
          for (let LO = 0; LO < EO.numberOfHorizontalAngles; LO++) zO(yO, EO.numberOfVerticalAngles, EO.candelaValues[LO]);
          let dO = -1;
          for (let LO = 0; LO < EO.numberOfHorizontalAngles; LO++)
            for (let OO = 0; OO < EO.numberOfVerticalAngles; OO++) dO = Math.max(dO, EO.candelaValues[LO][OO]);
          if (dO > 0)
            for (let LO = 0; LO < EO.numberOfHorizontalAngles; LO++)
              for (let OO = 0; OO < EO.numberOfVerticalAngles; OO++) EO.candelaValues[LO][OO] /= dO;
          const BO = 180,
            HO = 360,
            QO = new Float32Array(64800),
            hO = EO.horizontalAngles[0],
            VO = EO.horizontalAngles[EO.numberOfHorizontalAngles - 1];
          for (let LO = 0; LO < 64800; LO++) {
            let OO = LO % HO;
            const yO = Math.floor(LO / HO);
            VO - hO !== 0 && (OO < hO || OO >= VO) && (OO %= 2 * VO, OO > VO && (OO = 2 * VO - OO)), QO[yO + OO * BO] = nO(EO, yO, OO)
          }
          return {
            width: 180,
            height: 1,
            data: QO
          }
        }(new Uint8Array(OO.buffer, OO.byteOffset, OO.byteLength));
        EO(kO.width, kO.height, !!yO.useMipMaps, !1, (() => {
          const OO = yO.IU();
          yO.type = 1, yO.format = 6, yO._gammaSpace = !1, OO._uploadDataToTextureDirectly(yO, kO.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);