export const id = 628;
export const ids = [628];
export const modules = {
  54165: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      _IESTextureLoader: () => oX
    });
    var fX = CX(38584);

    function aX(XX) {
      return XX.split(" ").filter((XX => "" !== XX)).map((XX => parseFloat(XX)))
    }

    function nX(XX, RX, CX) {
      for (; CX.length !== RX;) {
        const RX = aX(XX.lines[XX.index++]);
        CX.push(...RX)
      }
    }

    function AX(XX, RX, CX) {
      let aX = 0,
        nX = 0,
        AX = 0,
        oX = 0,
        iX = 0,
        LX = 0;
      for (let fX = 0; fX < XX.numberOfHorizontalAngles - 1; fX++)
        if (CX < XX.horizontalAngles[fX + 1] || fX === XX.numberOfHorizontalAngles - 2) {
          nX = fX, AX = XX.horizontalAngles[fX], oX = XX.horizontalAngles[fX + 1];
          break
        } for (let fX = 0; fX < XX.numberOfVerticalAngles - 1; fX++)
        if (RX < XX.verticalAngles[fX + 1] || fX === XX.numberOfVerticalAngles - 2) {
          aX = fX, iX = XX.verticalAngles[fX], LX = XX.verticalAngles[fX + 1];
          break
        } const cX = oX - AX,
        dX = LX - iX;
      if (0 === dX) return 0;
      const hX = 0 === cX ? 0 : (CX - AX) / cX,
        PX = (RX - iX) / dX,
        GX = 0 === cX ? nX : nX + 1,
        NX = (0, fX.Lerp)(XX.candelaValues[nX][aX], XX.candelaValues[GX][aX], hX),
        eX = (0, fX.Lerp)(XX.candelaValues[nX][aX + 1], XX.candelaValues[GX][aX + 1], hX);
      return (0, fX.Lerp)(NX, eX, PX)
    }
    class oX {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(XX, RX, CX) {
        const fX = function(XX) {
          const RX = {
              lines: new TextDecoder("utf-8").decode(XX).split("\n"),
              index: 0
            },
            CX = {
              version: RX.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (RX.index = 1; RX.lines.length > 0 && !RX.lines[RX.index].includes("TILT=");) RX.index++;
          RX.lines[RX.index].includes("INCLUDE"), RX.index++;
          const fX = aX(RX.lines[RX.index++]);
          CX.numberOfLights = fX[0], CX.lumensPerLamp = fX[1], CX.numberOfVerticalAngles = fX[3], CX.numberOfHorizontalAngles = fX[4], CX.photometricType = fX[5], CX.unitsType = fX[6], CX.width = fX[7], CX.length = fX[8], CX.height = fX[9], RX.index++;
          for (let aX = 0; aX < CX.numberOfHorizontalAngles; aX++) CX.candelaValues[aX] = [];
          nX(RX, CX.numberOfVerticalAngles, CX.verticalAngles), nX(RX, CX.numberOfHorizontalAngles, CX.horizontalAngles);
          for (let aX = 0; aX < CX.numberOfHorizontalAngles; aX++) nX(RX, CX.numberOfVerticalAngles, CX.candelaValues[aX]);
          let oX = -1;
          for (let aX = 0; aX < CX.numberOfHorizontalAngles; aX++)
            for (let XX = 0; XX < CX.numberOfVerticalAngles; XX++) oX = Math.max(oX, CX.candelaValues[aX][XX]);
          if (oX > 0)
            for (let aX = 0; aX < CX.numberOfHorizontalAngles; aX++)
              for (let XX = 0; XX < CX.numberOfVerticalAngles; XX++) CX.candelaValues[aX][XX] /= oX;
          const iX = 180,
            LX = 360,
            cX = new Float32Array(64800),
            dX = CX.horizontalAngles[0],
            hX = CX.horizontalAngles[CX.numberOfHorizontalAngles - 1];
          for (let aX = 0; aX < 64800; aX++) {
            let XX = aX % LX;
            const RX = Math.floor(aX / LX);
            hX - dX !== 0 && (XX < dX || XX >= hX) && (XX %= 2 * hX, XX > hX && (XX = 2 * hX - XX)), cX[RX + XX * iX] = AX(CX, RX, XX)
          }
          return {
            width: 180,
            height: 1,
            data: cX
          }
        }(new Uint8Array(XX.buffer, XX.byteOffset, XX.byteLength));
        CX(fX.width, fX.height, !!RX.useMipMaps, !1, (() => {
          const XX = RX.gG();
          RX.type = 1, RX.format = 6, RX._gammaSpace = !1, XX._uploadDataToTextureDirectly(RX, fX.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);