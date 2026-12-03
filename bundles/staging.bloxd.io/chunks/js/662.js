export const id = 662;
export const ids = [662];
export const modules = {
  56842: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      _IESTextureLoader: () => nU
    });
    var tU = FU(40429);

    function aU(UU) {
      return UU.split(" ").filter((UU => "" !== UU)).map((UU => parseFloat(UU)))
    }

    function gU(UU, uU, FU) {
      for (; FU.length !== uU;) {
        const uU = aU(UU.lines[UU.index++]);
        FU.push(...uU)
      }
    }

    function pU(UU, uU, FU) {
      let aU = 0,
        gU = 0,
        pU = 0,
        nU = 0,
        NU = 0,
        dU = 0;
      for (let tU = 0; tU < UU.numberOfHorizontalAngles - 1; tU++)
        if (FU < UU.horizontalAngles[tU + 1] || tU === UU.numberOfHorizontalAngles - 2) {
          gU = tU, pU = UU.horizontalAngles[tU], nU = UU.horizontalAngles[tU + 1];
          break
        } for (let tU = 0; tU < UU.numberOfVerticalAngles - 1; tU++)
        if (uU < UU.verticalAngles[tU + 1] || tU === UU.numberOfVerticalAngles - 2) {
          aU = tU, NU = UU.verticalAngles[tU], dU = UU.verticalAngles[tU + 1];
          break
        } const AU = nU - pU,
        oU = dU - NU;
      if (0 === oU) return 0;
      const WU = 0 === AU ? 0 : (FU - pU) / AU,
        KU = (uU - NU) / oU,
        xU = 0 === AU ? gU : gU + 1,
        LU = (0, tU.Lerp)(UU.candelaValues[gU][aU], UU.candelaValues[xU][aU], WU),
        eU = (0, tU.Lerp)(UU.candelaValues[gU][aU + 1], UU.candelaValues[xU][aU + 1], WU);
      return (0, tU.Lerp)(LU, eU, KU)
    }
    class nU {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(UU, uU, FU) {
        const tU = function(UU) {
          const uU = {
              lines: new TextDecoder("utf-8").decode(UU).split("\n"),
              index: 0
            },
            FU = {
              version: uU.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (uU.index = 1; uU.lines.length > 0 && !uU.lines[uU.index].includes("TILT=");) uU.index++;
          uU.lines[uU.index].includes("INCLUDE"), uU.index++;
          const tU = aU(uU.lines[uU.index++]);
          FU.numberOfLights = tU[0], FU.lumensPerLamp = tU[1], FU.numberOfVerticalAngles = tU[3], FU.numberOfHorizontalAngles = tU[4], FU.photometricType = tU[5], FU.unitsType = tU[6], FU.width = tU[7], FU.length = tU[8], FU.height = tU[9], uU.index++;
          for (let aU = 0; aU < FU.numberOfHorizontalAngles; aU++) FU.candelaValues[aU] = [];
          gU(uU, FU.numberOfVerticalAngles, FU.verticalAngles), gU(uU, FU.numberOfHorizontalAngles, FU.horizontalAngles);
          for (let aU = 0; aU < FU.numberOfHorizontalAngles; aU++) gU(uU, FU.numberOfVerticalAngles, FU.candelaValues[aU]);
          let nU = -1;
          for (let aU = 0; aU < FU.numberOfHorizontalAngles; aU++)
            for (let UU = 0; UU < FU.numberOfVerticalAngles; UU++) nU = Math.max(nU, FU.candelaValues[aU][UU]);
          if (nU > 0)
            for (let aU = 0; aU < FU.numberOfHorizontalAngles; aU++)
              for (let UU = 0; UU < FU.numberOfVerticalAngles; UU++) FU.candelaValues[aU][UU] /= nU;
          const NU = 180,
            dU = 360,
            AU = new Float32Array(64800),
            oU = FU.horizontalAngles[0],
            WU = FU.horizontalAngles[FU.numberOfHorizontalAngles - 1];
          for (let aU = 0; aU < 64800; aU++) {
            let UU = aU % dU;
            const uU = Math.floor(aU / dU);
            WU - oU !== 0 && (UU < oU || UU >= WU) && (UU %= 2 * WU, UU > WU && (UU = 2 * WU - UU)), AU[uU + UU * NU] = pU(FU, uU, UU)
          }
          return {
            width: 180,
            height: 1,
            data: AU
          }
        }(new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength));
        FU(tU.width, tU.height, !!uU.useMipMaps, !1, (() => {
          const UU = uU.uL();
          uU.type = 1, uU.format = 6, uU._gammaSpace = !1, UU._uploadDataToTextureDirectly(uU, tU.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);