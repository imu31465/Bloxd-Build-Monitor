export const id = 643;
export const ids = [643];
export const modules = {
  55180: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      _IESTextureLoader: () => tF
    });
    var HF = pF(39433);

    function oF(FF) {
      return FF.split(" ").filter((FF => "" !== FF)).map((FF => parseFloat(FF)))
    }

    function vF(FF, jF, pF) {
      for (; pF.length !== jF;) {
        const jF = oF(FF.lines[FF.index++]);
        pF.push(...jF)
      }
    }

    function WF(FF, jF, pF) {
      let oF = 0,
        vF = 0,
        WF = 0,
        tF = 0,
        KF = 0,
        zF = 0;
      for (let HF = 0; HF < FF.numberOfHorizontalAngles - 1; HF++)
        if (pF < FF.horizontalAngles[HF + 1] || HF === FF.numberOfHorizontalAngles - 2) {
          vF = HF, WF = FF.horizontalAngles[HF], tF = FF.horizontalAngles[HF + 1];
          break
        } for (let HF = 0; HF < FF.numberOfVerticalAngles - 1; HF++)
        if (jF < FF.verticalAngles[HF + 1] || HF === FF.numberOfVerticalAngles - 2) {
          oF = HF, KF = FF.verticalAngles[HF], zF = FF.verticalAngles[HF + 1];
          break
        } const CF = tF - WF,
        qF = zF - KF;
      if (0 === qF) return 0;
      const gF = 0 === CF ? 0 : (pF - WF) / CF,
        iF = (jF - KF) / qF,
        lF = 0 === CF ? vF : vF + 1,
        sF = (0, HF.Lerp)(FF.candelaValues[vF][oF], FF.candelaValues[lF][oF], gF),
        ZF = (0, HF.Lerp)(FF.candelaValues[vF][oF + 1], FF.candelaValues[lF][oF + 1], gF);
      return (0, HF.Lerp)(sF, ZF, iF)
    }
    class tF {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(FF, jF, pF) {
        const HF = function(FF) {
          const jF = {
              lines: new TextDecoder("utf-8").decode(FF).split("\n"),
              index: 0
            },
            pF = {
              version: jF.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (jF.index = 1; jF.lines.length > 0 && !jF.lines[jF.index].includes("TILT=");) jF.index++;
          jF.lines[jF.index].includes("INCLUDE"), jF.index++;
          const HF = oF(jF.lines[jF.index++]);
          pF.numberOfLights = HF[0], pF.lumensPerLamp = HF[1], pF.numberOfVerticalAngles = HF[3], pF.numberOfHorizontalAngles = HF[4], pF.photometricType = HF[5], pF.unitsType = HF[6], pF.width = HF[7], pF.length = HF[8], pF.height = HF[9], jF.index++;
          for (let oF = 0; oF < pF.numberOfHorizontalAngles; oF++) pF.candelaValues[oF] = [];
          vF(jF, pF.numberOfVerticalAngles, pF.verticalAngles), vF(jF, pF.numberOfHorizontalAngles, pF.horizontalAngles);
          for (let oF = 0; oF < pF.numberOfHorizontalAngles; oF++) vF(jF, pF.numberOfVerticalAngles, pF.candelaValues[oF]);
          let tF = -1;
          for (let oF = 0; oF < pF.numberOfHorizontalAngles; oF++)
            for (let FF = 0; FF < pF.numberOfVerticalAngles; FF++) tF = Math.max(tF, pF.candelaValues[oF][FF]);
          if (tF > 0)
            for (let oF = 0; oF < pF.numberOfHorizontalAngles; oF++)
              for (let FF = 0; FF < pF.numberOfVerticalAngles; FF++) pF.candelaValues[oF][FF] /= tF;
          const KF = 180,
            zF = 360,
            CF = new Float32Array(64800),
            qF = pF.horizontalAngles[0],
            gF = pF.horizontalAngles[pF.numberOfHorizontalAngles - 1];
          for (let oF = 0; oF < 64800; oF++) {
            let FF = oF % zF;
            const jF = Math.floor(oF / zF);
            gF - qF !== 0 && (FF < qF || FF >= gF) && (FF %= 2 * gF, FF > gF && (FF = 2 * gF - FF)), CF[jF + FF * KF] = WF(pF, jF, FF)
          }
          return {
            width: 180,
            height: 1,
            data: CF
          }
        }(new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength));
        pF(HF.width, HF.height, !!jF.useMipMaps, !1, (() => {
          const FF = jF.Gl();
          jF.type = 1, jF.format = 6, jF._gammaSpace = !1, FF._uploadDataToTextureDirectly(jF, HF.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);