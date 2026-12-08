export const id = 671;
export const ids = [671];
export const modules = {
  57823: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      _IESTextureLoader: () => GP
    });
    var AP = RP(41003);

    function fP(PP) {
      return PP.split(" ").filter((PP => "" !== PP)).map((PP => parseFloat(PP)))
    }

    function sP(PP, JP, RP) {
      for (; RP.length !== JP;) {
        const JP = fP(PP.lines[PP.index++]);
        RP.push(...JP)
      }
    }

    function SP(PP, JP, RP) {
      let fP = 0,
        sP = 0,
        SP = 0,
        GP = 0,
        lP = 0,
        wP = 0;
      for (let AP = 0; AP < PP.numberOfHorizontalAngles - 1; AP++)
        if (RP < PP.horizontalAngles[AP + 1] || AP === PP.numberOfHorizontalAngles - 2) {
          sP = AP, SP = PP.horizontalAngles[AP], GP = PP.horizontalAngles[AP + 1];
          break
        } for (let AP = 0; AP < PP.numberOfVerticalAngles - 1; AP++)
        if (JP < PP.verticalAngles[AP + 1] || AP === PP.numberOfVerticalAngles - 2) {
          fP = AP, lP = PP.verticalAngles[AP], wP = PP.verticalAngles[AP + 1];
          break
        } const IP = GP - SP,
        gP = wP - lP;
      if (0 === gP) return 0;
      const jP = 0 === IP ? 0 : (RP - SP) / IP,
        vP = (JP - lP) / gP,
        yP = 0 === IP ? sP : sP + 1,
        zP = (0, AP.Lerp)(PP.candelaValues[sP][fP], PP.candelaValues[yP][fP], jP),
        pP = (0, AP.Lerp)(PP.candelaValues[sP][fP + 1], PP.candelaValues[yP][fP + 1], jP);
      return (0, AP.Lerp)(zP, pP, vP)
    }
    class GP {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(PP, JP, RP) {
        const AP = function(PP) {
          const JP = {
              lines: new TextDecoder("utf-8").decode(PP).split("\n"),
              index: 0
            },
            RP = {
              version: JP.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (JP.index = 1; JP.lines.length > 0 && !JP.lines[JP.index].includes("TILT=");) JP.index++;
          JP.lines[JP.index].includes("INCLUDE"), JP.index++;
          const AP = fP(JP.lines[JP.index++]);
          RP.numberOfLights = AP[0], RP.lumensPerLamp = AP[1], RP.numberOfVerticalAngles = AP[3], RP.numberOfHorizontalAngles = AP[4], RP.photometricType = AP[5], RP.unitsType = AP[6], RP.width = AP[7], RP.length = AP[8], RP.height = AP[9], JP.index++;
          for (let fP = 0; fP < RP.numberOfHorizontalAngles; fP++) RP.candelaValues[fP] = [];
          sP(JP, RP.numberOfVerticalAngles, RP.verticalAngles), sP(JP, RP.numberOfHorizontalAngles, RP.horizontalAngles);
          for (let fP = 0; fP < RP.numberOfHorizontalAngles; fP++) sP(JP, RP.numberOfVerticalAngles, RP.candelaValues[fP]);
          let GP = -1;
          for (let fP = 0; fP < RP.numberOfHorizontalAngles; fP++)
            for (let PP = 0; PP < RP.numberOfVerticalAngles; PP++) GP = Math.max(GP, RP.candelaValues[fP][PP]);
          if (GP > 0)
            for (let fP = 0; fP < RP.numberOfHorizontalAngles; fP++)
              for (let PP = 0; PP < RP.numberOfVerticalAngles; PP++) RP.candelaValues[fP][PP] /= GP;
          const lP = 180,
            wP = 360,
            IP = new Float32Array(64800),
            gP = RP.horizontalAngles[0],
            jP = RP.horizontalAngles[RP.numberOfHorizontalAngles - 1];
          for (let fP = 0; fP < 64800; fP++) {
            let PP = fP % wP;
            const JP = Math.floor(fP / wP);
            jP - gP !== 0 && (PP < gP || PP >= jP) && (PP %= 2 * jP, PP > jP && (PP = 2 * jP - PP)), IP[JP + PP * lP] = SP(RP, JP, PP)
          }
          return {
            width: 180,
            height: 1,
            data: IP
          }
        }(new Uint8Array(PP.buffer, PP.byteOffset, PP.byteLength));
        RP(AP.width, AP.height, !!JP.useMipMaps, !1, (() => {
          const PP = JP.Ky();
          JP.type = 1, JP.format = 6, JP._gammaSpace = !1, PP._uploadDataToTextureDirectly(JP, AP.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);