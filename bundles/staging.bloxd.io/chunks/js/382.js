export const id = 382;
export const ids = [382];
export const modules = {
  55863: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      _IESTextureLoader: () => Tk
    });
    var rk = jk(43326);

    function Yk(kk) {
      return kk.split(" ").filter((kk => "" !== kk)).map((kk => parseFloat(kk)))
    }

    function Qk(kk, Rk, jk) {
      for (; jk.length !== Rk;) {
        const Rk = Yk(kk.lines[kk.index++]);
        jk.push(...Rk)
      }
    }

    function wk(kk, Rk, jk) {
      let Yk = 0,
        Qk = 0,
        wk = 0,
        Tk = 0,
        ck = 0,
        yk = 0;
      for (let rk = 0; rk < kk.numberOfHorizontalAngles - 1; rk++)
        if (jk < kk.horizontalAngles[rk + 1] || rk === kk.numberOfHorizontalAngles - 2) {
          Qk = rk, wk = kk.horizontalAngles[rk], Tk = kk.horizontalAngles[rk + 1];
          break
        } for (let rk = 0; rk < kk.numberOfVerticalAngles - 1; rk++)
        if (Rk < kk.verticalAngles[rk + 1] || rk === kk.numberOfVerticalAngles - 2) {
          Yk = rk, ck = kk.verticalAngles[rk], yk = kk.verticalAngles[rk + 1];
          break
        } const Uk = Tk - wk,
        Ak = yk - ck;
      if (0 === Ak) return 0;
      const Ck = 0 === Uk ? 0 : (jk - wk) / Uk,
        Ek = (Rk - ck) / Ak,
        Gk = 0 === Uk ? Qk : Qk + 1,
        Lk = (0, rk.l)(kk.candelaValues[Qk][Yk], kk.candelaValues[Gk][Yk], Ck),
        Dk = (0, rk.l)(kk.candelaValues[Qk][Yk + 1], kk.candelaValues[Gk][Yk + 1], Ck);
      return (0, rk.l)(Lk, Dk, Ek)
    }
    class Tk {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(kk, Rk, jk) {
        const rk = function(kk) {
          const Rk = {
              lines: new TextDecoder("utf-8").decode(kk).split("\n"),
              index: 0
            },
            jk = {
              version: Rk.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (Rk.index = 1; Rk.lines.length > 0 && !Rk.lines[Rk.index].includes("TILT=");) Rk.index++;
          Rk.lines[Rk.index].includes("INCLUDE"), Rk.index++;
          const rk = Yk(Rk.lines[Rk.index++]);
          jk.numberOfLights = rk[0], jk.lumensPerLamp = rk[1], jk.numberOfVerticalAngles = rk[3], jk.numberOfHorizontalAngles = rk[4], jk.photometricType = rk[5], jk.unitsType = rk[6], jk.width = rk[7], jk.length = rk[8], jk.height = rk[9], Rk.index++;
          for (let Yk = 0; Yk < jk.numberOfHorizontalAngles; Yk++) jk.candelaValues[Yk] = [];
          Qk(Rk, jk.numberOfVerticalAngles, jk.verticalAngles), Qk(Rk, jk.numberOfHorizontalAngles, jk.horizontalAngles);
          for (let Yk = 0; Yk < jk.numberOfHorizontalAngles; Yk++) Qk(Rk, jk.numberOfVerticalAngles, jk.candelaValues[Yk]);
          let Tk = -1;
          for (let Yk = 0; Yk < jk.numberOfHorizontalAngles; Yk++)
            for (let kk = 0; kk < jk.numberOfVerticalAngles; kk++) Tk = Math.max(Tk, jk.candelaValues[Yk][kk]);
          if (Tk > 0)
            for (let Yk = 0; Yk < jk.numberOfHorizontalAngles; Yk++)
              for (let kk = 0; kk < jk.numberOfVerticalAngles; kk++) jk.candelaValues[Yk][kk] /= Tk;
          const ck = 180,
            yk = 360,
            Uk = new Float32Array(64800),
            Ak = jk.horizontalAngles[0],
            Ck = jk.horizontalAngles[jk.numberOfHorizontalAngles - 1];
          for (let Yk = 0; Yk < 64800; Yk++) {
            let kk = Yk % yk;
            const Rk = Math.floor(Yk / yk);
            Ck - Ak !== 0 && (kk < Ak || kk >= Ck) && (kk %= 2 * Ck, kk > Ck && (kk = 2 * Ck - kk)), Uk[Rk + kk * ck] = wk(jk, Rk, kk)
          }
          return {
            width: 180,
            height: 1,
            data: Uk
          }
        }(new Uint8Array(kk.buffer, kk.byteOffset, kk.byteLength));
        jk(rk.width, rk.height, !!Rk.useMipMaps, !1, (() => {
          const kk = Rk.YB();
          Rk.type = 1, Rk.format = 6, Rk._gammaSpace = !1, kk._uploadDataToTextureDirectly(Rk, rk.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);