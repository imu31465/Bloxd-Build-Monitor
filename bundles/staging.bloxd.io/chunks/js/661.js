export const id = 661;
export const ids = [661];
export const modules = {
  56601: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      _IESTextureLoader: () => iF
    });
    var KF = IF(40104);

    function sF(FF) {
      return FF.split(" ").filter((FF => "" !== FF)).map((FF => parseFloat(FF)))
    }

    function AF(FF, cF, IF) {
      for (; IF.length !== cF;) {
        const cF = sF(FF.lines[FF.index++]);
        IF.push(...cF)
      }
    }

    function uF(FF, cF, IF) {
      let sF = 0,
        AF = 0,
        uF = 0,
        iF = 0,
        bF = 0,
        oF = 0;
      for (let KF = 0; KF < FF.numberOfHorizontalAngles - 1; KF++)
        if (IF < FF.horizontalAngles[KF + 1] || KF === FF.numberOfHorizontalAngles - 2) {
          AF = KF, uF = FF.horizontalAngles[KF], iF = FF.horizontalAngles[KF + 1];
          break
        } for (let KF = 0; KF < FF.numberOfVerticalAngles - 1; KF++)
        if (cF < FF.verticalAngles[KF + 1] || KF === FF.numberOfVerticalAngles - 2) {
          sF = KF, bF = FF.verticalAngles[KF], oF = FF.verticalAngles[KF + 1];
          break
        } const rF = iF - uF,
        GF = oF - bF;
      if (0 === GF) return 0;
      const kF = 0 === rF ? 0 : (IF - uF) / rF,
        QF = (cF - bF) / GF,
        YF = 0 === rF ? AF : AF + 1,
        zF = (0, KF.Lerp)(FF.candelaValues[AF][sF], FF.candelaValues[YF][sF], kF),
        BF = (0, KF.Lerp)(FF.candelaValues[AF][sF + 1], FF.candelaValues[YF][sF + 1], kF);
      return (0, KF.Lerp)(zF, BF, QF)
    }
    class iF {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(FF, cF, IF) {
        const KF = function(FF) {
          const cF = {
              lines: new TextDecoder("utf-8").decode(FF).split("\n"),
              index: 0
            },
            IF = {
              version: cF.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (cF.index = 1; cF.lines.length > 0 && !cF.lines[cF.index].includes("TILT=");) cF.index++;
          cF.lines[cF.index].includes("INCLUDE"), cF.index++;
          const KF = sF(cF.lines[cF.index++]);
          IF.numberOfLights = KF[0], IF.lumensPerLamp = KF[1], IF.numberOfVerticalAngles = KF[3], IF.numberOfHorizontalAngles = KF[4], IF.photometricType = KF[5], IF.unitsType = KF[6], IF.width = KF[7], IF.length = KF[8], IF.height = KF[9], cF.index++;
          for (let sF = 0; sF < IF.numberOfHorizontalAngles; sF++) IF.candelaValues[sF] = [];
          AF(cF, IF.numberOfVerticalAngles, IF.verticalAngles), AF(cF, IF.numberOfHorizontalAngles, IF.horizontalAngles);
          for (let sF = 0; sF < IF.numberOfHorizontalAngles; sF++) AF(cF, IF.numberOfVerticalAngles, IF.candelaValues[sF]);
          let iF = -1;
          for (let sF = 0; sF < IF.numberOfHorizontalAngles; sF++)
            for (let FF = 0; FF < IF.numberOfVerticalAngles; FF++) iF = Math.max(iF, IF.candelaValues[sF][FF]);
          if (iF > 0)
            for (let sF = 0; sF < IF.numberOfHorizontalAngles; sF++)
              for (let FF = 0; FF < IF.numberOfVerticalAngles; FF++) IF.candelaValues[sF][FF] /= iF;
          const bF = 180,
            oF = 360,
            rF = new Float32Array(64800),
            GF = IF.horizontalAngles[0],
            kF = IF.horizontalAngles[IF.numberOfHorizontalAngles - 1];
          for (let sF = 0; sF < 64800; sF++) {
            let FF = sF % oF;
            const cF = Math.floor(sF / oF);
            kF - GF !== 0 && (FF < GF || FF >= kF) && (FF %= 2 * kF, FF > kF && (FF = 2 * kF - FF)), rF[cF + FF * bF] = uF(IF, cF, FF)
          }
          return {
            width: 180,
            height: 1,
            data: rF
          }
        }(new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength));
        IF(KF.width, KF.height, !!cF.useMipMaps, !1, (() => {
          const FF = cF.gY();
          cF.type = 1, cF.format = 6, cF._gammaSpace = !1, FF._uploadDataToTextureDirectly(cF, KF.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);