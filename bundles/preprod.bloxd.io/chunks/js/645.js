export const id = 645;
export const ids = [645];
export const modules = {
  55524: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      _IESTextureLoader: () => SV
    });
    var tV = PV(40003);

    function pV(VV) {
      return VV.split(" ").filter((VV => "" !== VV)).map((VV => parseFloat(VV)))
    }

    function fV(VV, XV, PV) {
      for (; PV.length !== XV;) {
        const XV = pV(VV.lines[VV.index++]);
        PV.push(...XV)
      }
    }

    function IV(VV, XV, PV) {
      let pV = 0,
        fV = 0,
        IV = 0,
        SV = 0,
        gV = 0,
        jV = 0;
      for (let tV = 0; tV < VV.numberOfHorizontalAngles - 1; tV++)
        if (PV < VV.horizontalAngles[tV + 1] || tV === VV.numberOfHorizontalAngles - 2) {
          fV = tV, IV = VV.horizontalAngles[tV], SV = VV.horizontalAngles[tV + 1];
          break
        } for (let tV = 0; tV < VV.numberOfVerticalAngles - 1; tV++)
        if (XV < VV.verticalAngles[tV + 1] || tV === VV.numberOfVerticalAngles - 2) {
          pV = tV, gV = VV.verticalAngles[tV], jV = VV.verticalAngles[tV + 1];
          break
        } const ZV = SV - IV,
        cV = jV - gV;
      if (0 === cV) return 0;
      const bV = 0 === ZV ? 0 : (PV - IV) / ZV,
        kV = (XV - gV) / cV,
        LV = 0 === ZV ? fV : fV + 1,
        TV = (0, tV.Lerp)(VV.candelaValues[fV][pV], VV.candelaValues[LV][pV], bV),
        wV = (0, tV.Lerp)(VV.candelaValues[fV][pV + 1], VV.candelaValues[LV][pV + 1], bV);
      return (0, tV.Lerp)(TV, wV, kV)
    }
    class SV {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(VV, XV, PV) {
        const tV = function(VV) {
          const XV = {
              lines: new TextDecoder("utf-8").decode(VV).split("\n"),
              index: 0
            },
            PV = {
              version: XV.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (XV.index = 1; XV.lines.length > 0 && !XV.lines[XV.index].includes("TILT=");) XV.index++;
          XV.lines[XV.index].includes("INCLUDE"), XV.index++;
          const tV = pV(XV.lines[XV.index++]);
          PV.numberOfLights = tV[0], PV.lumensPerLamp = tV[1], PV.numberOfVerticalAngles = tV[3], PV.numberOfHorizontalAngles = tV[4], PV.photometricType = tV[5], PV.unitsType = tV[6], PV.width = tV[7], PV.length = tV[8], PV.height = tV[9], XV.index++;
          for (let pV = 0; pV < PV.numberOfHorizontalAngles; pV++) PV.candelaValues[pV] = [];
          fV(XV, PV.numberOfVerticalAngles, PV.verticalAngles), fV(XV, PV.numberOfHorizontalAngles, PV.horizontalAngles);
          for (let pV = 0; pV < PV.numberOfHorizontalAngles; pV++) fV(XV, PV.numberOfVerticalAngles, PV.candelaValues[pV]);
          let SV = -1;
          for (let pV = 0; pV < PV.numberOfHorizontalAngles; pV++)
            for (let VV = 0; VV < PV.numberOfVerticalAngles; VV++) SV = Math.max(SV, PV.candelaValues[pV][VV]);
          if (SV > 0)
            for (let pV = 0; pV < PV.numberOfHorizontalAngles; pV++)
              for (let VV = 0; VV < PV.numberOfVerticalAngles; VV++) PV.candelaValues[pV][VV] /= SV;
          const gV = 180,
            jV = 360,
            ZV = new Float32Array(64800),
            cV = PV.horizontalAngles[0],
            bV = PV.horizontalAngles[PV.numberOfHorizontalAngles - 1];
          for (let pV = 0; pV < 64800; pV++) {
            let VV = pV % jV;
            const XV = Math.floor(pV / jV);
            bV - cV !== 0 && (VV < cV || VV >= bV) && (VV %= 2 * bV, VV > bV && (VV = 2 * bV - VV)), ZV[XV + VV * gV] = IV(PV, XV, VV)
          }
          return {
            width: 180,
            height: 1,
            data: ZV
          }
        }(new Uint8Array(VV.buffer, VV.byteOffset, VV.byteLength));
        PV(tV.width, tV.height, !!XV.useMipMaps, !1, (() => {
          const VV = XV.QL();
          XV.type = 1, XV.format = 6, XV._gammaSpace = !1, VV._uploadDataToTextureDirectly(XV, tV.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);