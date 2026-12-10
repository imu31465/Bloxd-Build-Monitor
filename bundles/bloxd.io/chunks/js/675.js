export const id = 675;
export const ids = [675];
export const modules = {
  58016: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      _IESTextureLoader: () => KN
    });
    var tN = eN(41289);

    function ON(NN) {
      return NN.split(" ").filter((NN => "" !== NN)).map((NN => parseFloat(NN)))
    }

    function VN(NN, nN, eN) {
      for (; eN.length !== nN;) {
        const nN = ON(NN.lines[NN.index++]);
        eN.push(...nN)
      }
    }

    function uN(NN, nN, eN) {
      let ON = 0,
        VN = 0,
        uN = 0,
        KN = 0,
        HN = 0,
        FN = 0;
      for (let tN = 0; tN < NN.numberOfHorizontalAngles - 1; tN++)
        if (eN < NN.horizontalAngles[tN + 1] || tN === NN.numberOfHorizontalAngles - 2) {
          VN = tN, uN = NN.horizontalAngles[tN], KN = NN.horizontalAngles[tN + 1];
          break
        } for (let tN = 0; tN < NN.numberOfVerticalAngles - 1; tN++)
        if (nN < NN.verticalAngles[tN + 1] || tN === NN.numberOfVerticalAngles - 2) {
          ON = tN, HN = NN.verticalAngles[tN], FN = NN.verticalAngles[tN + 1];
          break
        } const fN = KN - uN,
        rN = FN - HN;
      if (0 === rN) return 0;
      const dN = 0 === fN ? 0 : (eN - uN) / fN,
        LN = (nN - HN) / rN,
        BN = 0 === fN ? VN : VN + 1,
        jN = (0, tN.Lerp)(NN.candelaValues[VN][ON], NN.candelaValues[BN][ON], dN),
        TN = (0, tN.Lerp)(NN.candelaValues[VN][ON + 1], NN.candelaValues[BN][ON + 1], dN);
      return (0, tN.Lerp)(jN, TN, LN)
    }
    class KN {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(NN, nN, eN) {
        const tN = function(NN) {
          const nN = {
              lines: new TextDecoder("utf-8").decode(NN).split("\n"),
              index: 0
            },
            eN = {
              version: nN.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (nN.index = 1; nN.lines.length > 0 && !nN.lines[nN.index].includes("TILT=");) nN.index++;
          nN.lines[nN.index].includes("INCLUDE"), nN.index++;
          const tN = ON(nN.lines[nN.index++]);
          eN.numberOfLights = tN[0], eN.lumensPerLamp = tN[1], eN.numberOfVerticalAngles = tN[3], eN.numberOfHorizontalAngles = tN[4], eN.photometricType = tN[5], eN.unitsType = tN[6], eN.width = tN[7], eN.length = tN[8], eN.height = tN[9], nN.index++;
          for (let ON = 0; ON < eN.numberOfHorizontalAngles; ON++) eN.candelaValues[ON] = [];
          VN(nN, eN.numberOfVerticalAngles, eN.verticalAngles), VN(nN, eN.numberOfHorizontalAngles, eN.horizontalAngles);
          for (let ON = 0; ON < eN.numberOfHorizontalAngles; ON++) VN(nN, eN.numberOfVerticalAngles, eN.candelaValues[ON]);
          let KN = -1;
          for (let ON = 0; ON < eN.numberOfHorizontalAngles; ON++)
            for (let NN = 0; NN < eN.numberOfVerticalAngles; NN++) KN = Math.max(KN, eN.candelaValues[ON][NN]);
          if (KN > 0)
            for (let ON = 0; ON < eN.numberOfHorizontalAngles; ON++)
              for (let NN = 0; NN < eN.numberOfVerticalAngles; NN++) eN.candelaValues[ON][NN] /= KN;
          const HN = 180,
            FN = 360,
            fN = new Float32Array(64800),
            rN = eN.horizontalAngles[0],
            dN = eN.horizontalAngles[eN.numberOfHorizontalAngles - 1];
          for (let ON = 0; ON < 64800; ON++) {
            let NN = ON % FN;
            const nN = Math.floor(ON / FN);
            dN - rN !== 0 && (NN < rN || NN >= dN) && (NN %= 2 * dN, NN > dN && (NN = 2 * dN - NN)), fN[nN + NN * HN] = uN(eN, nN, NN)
          }
          return {
            width: 180,
            height: 1,
            data: fN
          }
        }(new Uint8Array(NN.buffer, NN.byteOffset, NN.byteLength));
        eN(tN.width, tN.height, !!nN.useMipMaps, !1, (() => {
          const NN = nN.zB();
          nN.type = 1, nN.format = 6, nN._gammaSpace = !1, NN._uploadDataToTextureDirectly(nN, tN.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);