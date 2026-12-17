export const id = 379;
export const ids = [379];
export const modules = {
  56297: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      _IESTextureLoader: () => KU
    });
    var nU = eU(43562);

    function FU(UU) {
      return UU.split(" ").filter((UU => "" !== UU)).map((UU => parseFloat(UU)))
    }

    function OU(UU, jU, eU) {
      for (; eU.length !== jU;) {
        const jU = FU(UU.lines[UU.index++]);
        eU.push(...jU)
      }
    }

    function pU(UU, jU, eU) {
      let FU = 0,
        OU = 0,
        pU = 0,
        KU = 0,
        TU = 0,
        wU = 0;
      for (let nU = 0; nU < UU.numberOfHorizontalAngles - 1; nU++)
        if (eU < UU.horizontalAngles[nU + 1] || nU === UU.numberOfHorizontalAngles - 2) {
          OU = nU, pU = UU.horizontalAngles[nU], KU = UU.horizontalAngles[nU + 1];
          break
        } for (let nU = 0; nU < UU.numberOfVerticalAngles - 1; nU++)
        if (jU < UU.verticalAngles[nU + 1] || nU === UU.numberOfVerticalAngles - 2) {
          FU = nU, TU = UU.verticalAngles[nU], wU = UU.verticalAngles[nU + 1];
          break
        } const qU = KU - pU,
        uU = wU - TU;
      if (0 === uU) return 0;
      const AU = 0 === qU ? 0 : (eU - pU) / qU,
        lU = (jU - TU) / uU,
        JU = 0 === qU ? OU : OU + 1,
        WU = (0, nU.p)(UU.candelaValues[OU][FU], UU.candelaValues[JU][FU], AU),
        aU = (0, nU.p)(UU.candelaValues[OU][FU + 1], UU.candelaValues[JU][FU + 1], AU);
      return (0, nU.p)(WU, aU, lU)
    }
    class KU {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(UU, jU, eU) {
        const nU = function(UU) {
          const jU = {
              lines: new TextDecoder("utf-8").decode(UU).split("\n"),
              index: 0
            },
            eU = {
              version: jU.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (jU.index = 1; jU.lines.length > 0 && !jU.lines[jU.index].includes("TILT=");) jU.index++;
          jU.lines[jU.index].includes("INCLUDE"), jU.index++;
          const nU = FU(jU.lines[jU.index++]);
          eU.numberOfLights = nU[0], eU.lumensPerLamp = nU[1], eU.numberOfVerticalAngles = nU[3], eU.numberOfHorizontalAngles = nU[4], eU.photometricType = nU[5], eU.unitsType = nU[6], eU.width = nU[7], eU.length = nU[8], eU.height = nU[9], jU.index++;
          for (let FU = 0; FU < eU.numberOfHorizontalAngles; FU++) eU.candelaValues[FU] = [];
          OU(jU, eU.numberOfVerticalAngles, eU.verticalAngles), OU(jU, eU.numberOfHorizontalAngles, eU.horizontalAngles);
          for (let FU = 0; FU < eU.numberOfHorizontalAngles; FU++) OU(jU, eU.numberOfVerticalAngles, eU.candelaValues[FU]);
          let KU = -1;
          for (let FU = 0; FU < eU.numberOfHorizontalAngles; FU++)
            for (let UU = 0; UU < eU.numberOfVerticalAngles; UU++) KU = Math.max(KU, eU.candelaValues[FU][UU]);
          if (KU > 0)
            for (let FU = 0; FU < eU.numberOfHorizontalAngles; FU++)
              for (let UU = 0; UU < eU.numberOfVerticalAngles; UU++) eU.candelaValues[FU][UU] /= KU;
          const TU = 180,
            wU = 360,
            qU = new Float32Array(64800),
            uU = eU.horizontalAngles[0],
            AU = eU.horizontalAngles[eU.numberOfHorizontalAngles - 1];
          for (let FU = 0; FU < 64800; FU++) {
            let UU = FU % wU;
            const jU = Math.floor(FU / wU);
            AU - uU !== 0 && (UU < uU || UU >= AU) && (UU %= 2 * AU, UU > AU && (UU = 2 * AU - UU)), qU[jU + UU * TU] = pU(eU, jU, UU)
          }
          return {
            width: 180,
            height: 1,
            data: qU
          }
        }(new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength));
        eU(nU.width, nU.height, !!jU.useMipMaps, !1, (() => {
          const UU = jU.ZH();
          jU.type = 1, jU.format = 6, jU._gammaSpace = !1, UU._uploadDataToTextureDirectly(jU, nU.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);