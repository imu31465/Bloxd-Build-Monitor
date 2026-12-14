export const id = 363;
export const ids = [363];
export const modules = {
  55318: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      _IESTextureLoader: () => BY
    });
    var lY = bY(42597);

    function HY(YY) {
      return YY.split(" ").filter((YY => "" !== YY)).map((YY => parseFloat(YY)))
    }

    function vY(YY, QY, bY) {
      for (; bY.length !== QY;) {
        const QY = HY(YY.lines[YY.index++]);
        bY.push(...QY)
      }
    }

    function qY(YY, QY, bY) {
      let HY = 0,
        vY = 0,
        qY = 0,
        BY = 0,
        VY = 0,
        yY = 0;
      for (let lY = 0; lY < YY.numberOfHorizontalAngles - 1; lY++)
        if (bY < YY.horizontalAngles[lY + 1] || lY === YY.numberOfHorizontalAngles - 2) {
          vY = lY, qY = YY.horizontalAngles[lY], BY = YY.horizontalAngles[lY + 1];
          break
        } for (let lY = 0; lY < YY.numberOfVerticalAngles - 1; lY++)
        if (QY < YY.verticalAngles[lY + 1] || lY === YY.numberOfVerticalAngles - 2) {
          HY = lY, VY = YY.verticalAngles[lY], yY = YY.verticalAngles[lY + 1];
          break
        } const pY = BY - qY,
        ZY = yY - VY;
      if (0 === ZY) return 0;
      const fY = 0 === pY ? 0 : (bY - qY) / pY,
        CY = (QY - VY) / ZY,
        oY = 0 === pY ? vY : vY + 1,
        FY = (0, lY.n)(YY.candelaValues[vY][HY], YY.candelaValues[oY][HY], fY),
        xY = (0, lY.n)(YY.candelaValues[vY][HY + 1], YY.candelaValues[oY][HY + 1], fY);
      return (0, lY.n)(FY, xY, CY)
    }
    class BY {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(YY, QY, bY) {
        const lY = function(YY) {
          const QY = {
              lines: new TextDecoder("utf-8").decode(YY).split("\n"),
              index: 0
            },
            bY = {
              version: QY.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (QY.index = 1; QY.lines.length > 0 && !QY.lines[QY.index].includes("TILT=");) QY.index++;
          QY.lines[QY.index].includes("INCLUDE"), QY.index++;
          const lY = HY(QY.lines[QY.index++]);
          bY.numberOfLights = lY[0], bY.lumensPerLamp = lY[1], bY.numberOfVerticalAngles = lY[3], bY.numberOfHorizontalAngles = lY[4], bY.photometricType = lY[5], bY.unitsType = lY[6], bY.width = lY[7], bY.length = lY[8], bY.height = lY[9], QY.index++;
          for (let HY = 0; HY < bY.numberOfHorizontalAngles; HY++) bY.candelaValues[HY] = [];
          vY(QY, bY.numberOfVerticalAngles, bY.verticalAngles), vY(QY, bY.numberOfHorizontalAngles, bY.horizontalAngles);
          for (let HY = 0; HY < bY.numberOfHorizontalAngles; HY++) vY(QY, bY.numberOfVerticalAngles, bY.candelaValues[HY]);
          let BY = -1;
          for (let HY = 0; HY < bY.numberOfHorizontalAngles; HY++)
            for (let YY = 0; YY < bY.numberOfVerticalAngles; YY++) BY = Math.max(BY, bY.candelaValues[HY][YY]);
          if (BY > 0)
            for (let HY = 0; HY < bY.numberOfHorizontalAngles; HY++)
              for (let YY = 0; YY < bY.numberOfVerticalAngles; YY++) bY.candelaValues[HY][YY] /= BY;
          const VY = 180,
            yY = 360,
            pY = new Float32Array(64800),
            ZY = bY.horizontalAngles[0],
            fY = bY.horizontalAngles[bY.numberOfHorizontalAngles - 1];
          for (let HY = 0; HY < 64800; HY++) {
            let YY = HY % yY;
            const QY = Math.floor(HY / yY);
            fY - ZY !== 0 && (YY < ZY || YY >= fY) && (YY %= 2 * fY, YY > fY && (YY = 2 * fY - YY)), pY[QY + YY * VY] = qY(bY, QY, YY)
          }
          return {
            width: 180,
            height: 1,
            data: pY
          }
        }(new Uint8Array(YY.buffer, YY.byteOffset, YY.byteLength));
        bY(lY.width, lY.height, !!QY.useMipMaps, !1, (() => {
          const YY = QY.GK();
          QY.type = 1, QY.format = 6, QY._gammaSpace = !1, YY._uploadDataToTextureDirectly(QY, lY.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);