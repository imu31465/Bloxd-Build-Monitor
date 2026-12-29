export const id = 376;
export const ids = [376];
export const modules = {
  55793: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      _IESTextureLoader: () => ik
    });
    var Xk = Ck(44162);

    function Sk(kk) {
      return kk.split(" ").filter((kk => "" !== kk)).map((kk => parseFloat(kk)))
    }

    function Tk(kk, ek, Ck) {
      for (; Ck.length !== ek;) {
        const ek = Sk(kk.lines[kk.index++]);
        Ck.push(...ek)
      }
    }

    function wk(kk, ek, Ck) {
      let Sk = 0,
        Tk = 0,
        wk = 0,
        ik = 0,
        Gk = 0,
        Vk = 0;
      for (let Xk = 0; Xk < kk.numberOfHorizontalAngles - 1; Xk++)
        if (Ck < kk.horizontalAngles[Xk + 1] || Xk === kk.numberOfHorizontalAngles - 2) {
          Tk = Xk, wk = kk.horizontalAngles[Xk], ik = kk.horizontalAngles[Xk + 1];
          break
        } for (let Xk = 0; Xk < kk.numberOfVerticalAngles - 1; Xk++)
        if (ek < kk.verticalAngles[Xk + 1] || Xk === kk.numberOfVerticalAngles - 2) {
          Sk = Xk, Gk = kk.verticalAngles[Xk], Vk = kk.verticalAngles[Xk + 1];
          break
        } const Yk = ik - wk,
        dk = Vk - Gk;
      if (0 === dk) return 0;
      const uk = 0 === Yk ? 0 : (Ck - wk) / Yk,
        Kk = (ek - Gk) / dk,
        Qk = 0 === Yk ? Tk : Tk + 1,
        Jk = (0, Xk.h)(kk.candelaValues[Tk][Sk], kk.candelaValues[Qk][Sk], uk),
        Pk = (0, Xk.h)(kk.candelaValues[Tk][Sk + 1], kk.candelaValues[Qk][Sk + 1], uk);
      return (0, Xk.h)(Jk, Pk, Kk)
    }
    class ik {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(kk, ek, Ck) {
        const Xk = function(kk) {
          const ek = {
              lines: new TextDecoder("utf-8").decode(kk).split("\n"),
              index: 0
            },
            Ck = {
              version: ek.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (ek.index = 1; ek.lines.length > 0 && !ek.lines[ek.index].includes("TILT=");) ek.index++;
          ek.lines[ek.index].includes("INCLUDE"), ek.index++;
          const Xk = Sk(ek.lines[ek.index++]);
          Ck.numberOfLights = Xk[0], Ck.lumensPerLamp = Xk[1], Ck.numberOfVerticalAngles = Xk[3], Ck.numberOfHorizontalAngles = Xk[4], Ck.photometricType = Xk[5], Ck.unitsType = Xk[6], Ck.width = Xk[7], Ck.length = Xk[8], Ck.height = Xk[9], ek.index++;
          for (let Sk = 0; Sk < Ck.numberOfHorizontalAngles; Sk++) Ck.candelaValues[Sk] = [];
          Tk(ek, Ck.numberOfVerticalAngles, Ck.verticalAngles), Tk(ek, Ck.numberOfHorizontalAngles, Ck.horizontalAngles);
          for (let Sk = 0; Sk < Ck.numberOfHorizontalAngles; Sk++) Tk(ek, Ck.numberOfVerticalAngles, Ck.candelaValues[Sk]);
          let ik = -1;
          for (let Sk = 0; Sk < Ck.numberOfHorizontalAngles; Sk++)
            for (let kk = 0; kk < Ck.numberOfVerticalAngles; kk++) ik = Math.max(ik, Ck.candelaValues[Sk][kk]);
          if (ik > 0)
            for (let Sk = 0; Sk < Ck.numberOfHorizontalAngles; Sk++)
              for (let kk = 0; kk < Ck.numberOfVerticalAngles; kk++) Ck.candelaValues[Sk][kk] /= ik;
          const Gk = 180,
            Vk = 360,
            Yk = new Float32Array(64800),
            dk = Ck.horizontalAngles[0],
            uk = Ck.horizontalAngles[Ck.numberOfHorizontalAngles - 1];
          for (let Sk = 0; Sk < 64800; Sk++) {
            let kk = Sk % Vk;
            const ek = Math.floor(Sk / Vk);
            uk - dk !== 0 && (kk < dk || kk >= uk) && (kk %= 2 * uk, kk > uk && (kk = 2 * uk - kk)), Yk[ek + kk * Gk] = wk(Ck, ek, kk)
          }
          return {
            width: 180,
            height: 1,
            data: Yk
          }
        }(new Uint8Array(kk.buffer, kk.byteOffset, kk.byteLength));
        Ck(Xk.width, Xk.height, !!ek.useMipMaps, !1, (() => {
          const kk = ek.xJ();
          ek.type = 1, ek.format = 6, ek._gammaSpace = !1, kk._uploadDataToTextureDirectly(ek, Xk.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);