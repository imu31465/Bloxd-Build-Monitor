export const id = 376;
export const ids = [376];
export const modules = {
  56022: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      _IESTextureLoader: () => dD
    });
    var kD = FD(43292);

    function sD(DD) {
      return DD.split(" ").filter((DD => "" !== DD)).map((DD => parseFloat(DD)))
    }

    function UD(DD, JD, FD) {
      for (; FD.length !== JD;) {
        const JD = sD(DD.lines[DD.index++]);
        FD.push(...JD)
      }
    }

    function xD(DD, JD, FD) {
      let sD = 0,
        UD = 0,
        xD = 0,
        dD = 0,
        uD = 0,
        pD = 0;
      for (let kD = 0; kD < DD.numberOfHorizontalAngles - 1; kD++)
        if (FD < DD.horizontalAngles[kD + 1] || kD === DD.numberOfHorizontalAngles - 2) {
          UD = kD, xD = DD.horizontalAngles[kD], dD = DD.horizontalAngles[kD + 1];
          break
        } for (let kD = 0; kD < DD.numberOfVerticalAngles - 1; kD++)
        if (JD < DD.verticalAngles[kD + 1] || kD === DD.numberOfVerticalAngles - 2) {
          sD = kD, uD = DD.verticalAngles[kD], pD = DD.verticalAngles[kD + 1];
          break
        } const zD = dD - xD,
        jD = pD - uD;
      if (0 === jD) return 0;
      const tD = 0 === zD ? 0 : (FD - xD) / zD,
        eD = (JD - uD) / jD,
        yD = 0 === zD ? UD : UD + 1,
        hD = (0, kD.l)(DD.candelaValues[UD][sD], DD.candelaValues[yD][sD], tD),
        rD = (0, kD.l)(DD.candelaValues[UD][sD + 1], DD.candelaValues[yD][sD + 1], tD);
      return (0, kD.l)(hD, rD, eD)
    }
    class dD {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(DD, JD, FD) {
        const kD = function(DD) {
          const JD = {
              lines: new TextDecoder("utf-8").decode(DD).split("\n"),
              index: 0
            },
            FD = {
              version: JD.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (JD.index = 1; JD.lines.length > 0 && !JD.lines[JD.index].includes("TILT=");) JD.index++;
          JD.lines[JD.index].includes("INCLUDE"), JD.index++;
          const kD = sD(JD.lines[JD.index++]);
          FD.numberOfLights = kD[0], FD.lumensPerLamp = kD[1], FD.numberOfVerticalAngles = kD[3], FD.numberOfHorizontalAngles = kD[4], FD.photometricType = kD[5], FD.unitsType = kD[6], FD.width = kD[7], FD.length = kD[8], FD.height = kD[9], JD.index++;
          for (let sD = 0; sD < FD.numberOfHorizontalAngles; sD++) FD.candelaValues[sD] = [];
          UD(JD, FD.numberOfVerticalAngles, FD.verticalAngles), UD(JD, FD.numberOfHorizontalAngles, FD.horizontalAngles);
          for (let sD = 0; sD < FD.numberOfHorizontalAngles; sD++) UD(JD, FD.numberOfVerticalAngles, FD.candelaValues[sD]);
          let dD = -1;
          for (let sD = 0; sD < FD.numberOfHorizontalAngles; sD++)
            for (let DD = 0; DD < FD.numberOfVerticalAngles; DD++) dD = Math.max(dD, FD.candelaValues[sD][DD]);
          if (dD > 0)
            for (let sD = 0; sD < FD.numberOfHorizontalAngles; sD++)
              for (let DD = 0; DD < FD.numberOfVerticalAngles; DD++) FD.candelaValues[sD][DD] /= dD;
          const uD = 180,
            pD = 360,
            zD = new Float32Array(64800),
            jD = FD.horizontalAngles[0],
            tD = FD.horizontalAngles[FD.numberOfHorizontalAngles - 1];
          for (let sD = 0; sD < 64800; sD++) {
            let DD = sD % pD;
            const JD = Math.floor(sD / pD);
            tD - jD !== 0 && (DD < jD || DD >= tD) && (DD %= 2 * tD, DD > tD && (DD = 2 * tD - DD)), zD[JD + DD * uD] = xD(FD, JD, DD)
          }
          return {
            width: 180,
            height: 1,
            data: zD
          }
        }(new Uint8Array(DD.buffer, DD.byteOffset, DD.byteLength));
        FD(kD.width, kD.height, !!JD.useMipMaps, !1, (() => {
          const DD = JD.vG();
          JD.type = 1, JD.format = 6, JD._gammaSpace = !1, DD._uploadDataToTextureDirectly(JD, kD.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);