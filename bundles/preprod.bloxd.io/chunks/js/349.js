export const id = 349;
export const ids = [349];
export const modules = {
  53923: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      _IESTextureLoader: () => YT
    });
    var dT = NT(41297);

    function yT(TT) {
      return TT.split(" ").filter((TT => "" !== TT)).map((TT => parseFloat(TT)))
    }

    function rT(TT, wT, NT) {
      for (; NT.length !== wT;) {
        const wT = yT(TT.lines[TT.index++]);
        NT.push(...wT)
      }
    }

    function xT(TT, wT, NT) {
      let yT = 0,
        rT = 0,
        xT = 0,
        YT = 0,
        GT = 0,
        oT = 0;
      for (let dT = 0; dT < TT.numberOfHorizontalAngles - 1; dT++)
        if (NT < TT.horizontalAngles[dT + 1] || dT === TT.numberOfHorizontalAngles - 2) {
          rT = dT, xT = TT.horizontalAngles[dT], YT = TT.horizontalAngles[dT + 1];
          break
        } for (let dT = 0; dT < TT.numberOfVerticalAngles - 1; dT++)
        if (wT < TT.verticalAngles[dT + 1] || dT === TT.numberOfVerticalAngles - 2) {
          yT = dT, GT = TT.verticalAngles[dT], oT = TT.verticalAngles[dT + 1];
          break
        } const VT = YT - xT,
        hT = oT - GT;
      if (0 === hT) return 0;
      const mT = 0 === VT ? 0 : (NT - xT) / VT,
        WT = (wT - GT) / hT,
        BT = 0 === VT ? rT : rT + 1,
        FT = (0, dT.i)(TT.candelaValues[rT][yT], TT.candelaValues[BT][yT], mT),
        RT = (0, dT.i)(TT.candelaValues[rT][yT + 1], TT.candelaValues[BT][yT + 1], mT);
      return (0, dT.i)(FT, RT, WT)
    }
    class YT {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(TT, wT, NT) {
        const dT = function(TT) {
          const wT = {
              lines: new TextDecoder("utf-8").decode(TT).split("\n"),
              index: 0
            },
            NT = {
              version: wT.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (wT.index = 1; wT.lines.length > 0 && !wT.lines[wT.index].includes("TILT=");) wT.index++;
          wT.lines[wT.index].includes("INCLUDE"), wT.index++;
          const dT = yT(wT.lines[wT.index++]);
          NT.numberOfLights = dT[0], NT.lumensPerLamp = dT[1], NT.numberOfVerticalAngles = dT[3], NT.numberOfHorizontalAngles = dT[4], NT.photometricType = dT[5], NT.unitsType = dT[6], NT.width = dT[7], NT.length = dT[8], NT.height = dT[9], wT.index++;
          for (let yT = 0; yT < NT.numberOfHorizontalAngles; yT++) NT.candelaValues[yT] = [];
          rT(wT, NT.numberOfVerticalAngles, NT.verticalAngles), rT(wT, NT.numberOfHorizontalAngles, NT.horizontalAngles);
          for (let yT = 0; yT < NT.numberOfHorizontalAngles; yT++) rT(wT, NT.numberOfVerticalAngles, NT.candelaValues[yT]);
          let YT = -1;
          for (let yT = 0; yT < NT.numberOfHorizontalAngles; yT++)
            for (let TT = 0; TT < NT.numberOfVerticalAngles; TT++) YT = Math.max(YT, NT.candelaValues[yT][TT]);
          if (YT > 0)
            for (let yT = 0; yT < NT.numberOfHorizontalAngles; yT++)
              for (let TT = 0; TT < NT.numberOfVerticalAngles; TT++) NT.candelaValues[yT][TT] /= YT;
          const GT = 180,
            oT = 360,
            VT = new Float32Array(64800),
            hT = NT.horizontalAngles[0],
            mT = NT.horizontalAngles[NT.numberOfHorizontalAngles - 1];
          for (let yT = 0; yT < 64800; yT++) {
            let TT = yT % oT;
            const wT = Math.floor(yT / oT);
            mT - hT !== 0 && (TT < hT || TT >= mT) && (TT %= 2 * mT, TT > mT && (TT = 2 * mT - TT)), VT[wT + TT * GT] = xT(NT, wT, TT)
          }
          return {
            width: 180,
            height: 1,
            data: VT
          }
        }(new Uint8Array(TT.buffer, TT.byteOffset, TT.byteLength));
        NT(dT.width, dT.height, !!wT.useMipMaps, !1, (() => {
          const TT = wT.bS();
          wT.type = 1, wT.format = 6, wT._gammaSpace = !1, TT._uploadDataToTextureDirectly(wT, dT.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);