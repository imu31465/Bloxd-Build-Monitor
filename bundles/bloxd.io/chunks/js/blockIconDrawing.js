export const id = 2;
export const ids = [2];
export const modules = {
  66143: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      drawBlockIcon: () => LD,
      drawBlockIconUrl: () => SD,
      getDrawnBlockIcon: () => BD,
      resetBlockIconDrawingForTests: () => hD
    });
    var kD = FD(55832);
    const sD = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      UD = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      xD = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const dD = 1e-6;

    function uD(DD, JD, FD, kD) {
      let {
        origin: sD,
        across: UD,
        down: xD,
        texture: uD,
        rect: [pD, zD, jD, tD],
        shade: eD
      } = kD;
      const yD = UD.x * xD.y - UD.y * xD.x;
      if (Math.abs(yD) < 1e-9) return;
      const hD = [sD.x, sD.x + UD.x, sD.x + xD.x, sD.x + UD.x + xD.x],
        rD = [sD.y, sD.y + UD.y, sD.y + xD.y, sD.y + UD.y + xD.y],
        GD = Math.max(0, Math.floor(Math.min(...hD))),
        BD = Math.min(FD - 1, Math.ceil(Math.max(...hD))),
        LD = Math.max(0, Math.floor(Math.min(...rD))),
        SD = Math.min(FD - 1, Math.ceil(Math.max(...rD)));
      for (let fD = LD; fD <= SD; fD++)
        for (let kD = GD; kD <= BD; kD++) {
          const hD = kD + .5 - sD.x,
            rD = fD + .5 - sD.y,
            GD = (hD * xD.y - rD * xD.x) / yD,
            BD = (UD.x * rD - UD.y * hD) / yD;
          if (GD < -dD || GD > 1 + dD || BD < -dD || BD > 1 + dD) continue;
          const LD = fD * FD + kD;
          JD[LD] = 1;
          const SD = pD + Math.min(Math.max(GD, 0), 1) * (jD - pD),
            nD = zD + Math.min(Math.max(BD, 0), 1) * (tD - zD),
            qD = Math.min(uD.width - 1, Math.floor(SD * uD.width)),
            ID = 4 * (Math.min(uD.height - 1, Math.floor(nD * uD.height)) * uD.width + qD),
            cD = uD.pixels[ID + 3] / 255;
          if (0 === cD) continue;
          const CD = 4 * LD,
            ZD = DD[CD + 3] / 255 * (1 - cD),
            VD = cD + ZD;
          for (let JD = 0; JD < 3; JD++) DD[CD + JD] = (uD.pixels[ID + JD] * eD * cD + DD[CD + JD] * ZD) / VD;
          DD[CD + 3] = 255 * VD
        }
    }
    var pD = FD(44186),
      zD = FD(38188);
    const jD = new Map,
      tD = new Map,
      eD = new Map,
      yD = new Map;

    function hD() {
      jD.clear(), tD.clear(), eD.clear(), yD.clear()
    }

    function rD(DD, JD, FD) {
      return `${JD}|${FD}|${DD}`
    }

    function GD(DD, JD, FD) {
      let kD = DD.get(JD);
      return void 0 === kD && (kD = FD().catch((FD => {
        throw DD.delete(JD), FD
      })), DD.set(JD, kD)), kD
    }

    function BD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return tD.get(rD(DD, JD, FD))
    }

    function LD(DD, JD, FD, kD) {
      const sD = rD(DD, JD, FD);
      return GD(jD, sD, (async () => {
        const UD = await fD(kD(DD), JD, FD);
        return tD.set(sD, UD), UD
      }))
    }

    function SD(DD, JD, FD, kD) {
      return GD(eD, rD(DD, JD, FD), (async () => {
        const sD = kD(DD),
          UD = await (0, pD.e)(sD, JD, FD);
        if (null !== UD) return UD;
        const xD = await fD(sD, JD, FD);
        return (0, zD.s)("encodeMs", (() => xD.toDataURL()))
      }))
    }
    async function fD(DD, JD, FD) {
      let {
        top: dD,
        left: pD,
        right: jD,
        itemType: tD
      } = DD;
      const [eD, yD, hD] = await Promise.all([nD(dD), nD(pD), nD(jD)]);
      return (0, zD.n)(!1), (0, zD.s)("rasterMs", (() => {
        const DD = function(DD, JD, FD, sD) {
            const UD = (0, kD.l)(FD, sD),
              xD = UD * kD.e.across,
              dD = UD * kD.e.down,
              pD = UD * kD.e.up,
              zD = Math.max(...JD.boxes.map((DD => DD[4]))),
              jD = FD / 2,
              tD = dD + (FD - dD - dD - zD * pD) / 2,
              eD = (DD, JD, FD) => ({
                x: jD + (DD - FD) * xD,
                y: tD - dD + (DD + FD) * dD + (zD - JD) * pD
              }),
              yD = (DD, FD, kD, sD, UD, xD) => ({
                origin: DD,
                across: {
                  x: FD.x - DD.x,
                  y: FD.y - DD.y
                },
                down: {
                  x: kD.x - DD.x,
                  y: kD.y - DD.y
                },
                texture: sD,
                rect: JD.cropFaces ? UD : [0, 0, 1, 1],
                shade: xD
              }),
              hD = new Uint8ClampedArray(FD * FD * 4),
              rD = new Uint8Array(FD * FD),
              GD = kD.i;
            for (const [kD, BD, LD, SD, fD, nD] of JD.boxes) {
              const JD = yD(eD(SD, fD, nD), eD(SD, fD, LD), eD(SD, BD, nD), DD.right, [1 - nD, 1 - fD, 1 - LD, 1 - BD], GD.right),
                sD = yD(eD(kD, fD, nD), eD(SD, fD, nD), eD(kD, BD, nD), DD.left, [kD, 1 - fD, SD, 1 - BD], GD.left),
                UD = yD(eD(kD, fD, LD), eD(SD, fD, LD), eD(kD, fD, nD), DD.top, [kD, LD, SD, nD], GD.top);
              for (const DD of [JD, sD, UD]) uD(hD, rD, FD, DD)
            }
            return (0, kD.o)(hD, FD, sD, (DD => 1 === rD[DD])), hD
          }({
            top: eD,
            left: yD,
            right: hD
          }, function(DD) {
            return "SlabBlock" === DD ? UD : "StairsBlock" === DD ? xD : sD
          }(tD), JD, FD),
          dD = document.createElement("canvas");
        dD.width = JD, dD.height = JD;
        const pD = dD.getContext("2d", {
          willReadFrequently: !0
        });
        if (!pD) throw new Error("Failed to get 2D context");
        return pD.putImageData(new ImageData(DD, JD, JD), 0, 0), dD
      }))
    }

    function nD(DD) {
      return GD(yD, DD, (async () => {
        const JD = await (0, pD.k)(DD);
        return (0, zD.s)("textureMs", (() => {
          const DD = document.createElement("canvas");
          DD.width = JD.width, DD.height = JD.height;
          const FD = DD.getContext("2d", {
            willReadFrequently: !0
          });
          if (!FD) throw new Error("Failed to get 2D context");
          return FD.drawImage(JD, 0, 0), {
            width: JD.width,
            height: JD.height,
            pixels: FD.getImageData(0, 0, JD.width, JD.height).data
          }
        }))
      }))
    }
  },
  55832: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => kD,
      i: () => uD,
      l: () => xD,
      o: () => tD,
      r: () => pD
    });
    const kD = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      sD = .6,
      UD = {
        width: 2 * kD.across,
        height: 2 * kD.down + kD.up
      };

    function xD(DD, JD) {
      const FD = JD > 0 ? JD + 1 : 0,
        xD = DD * sD - JD / kD.across;
      return Math.max(0, Math.min(xD, (DD - 2 * FD) / UD.height))
    }
    const dD = [15, 15, 15],
      uD = {
        top: 1,
        left: .85,
        right: .7
      };

    function pD(DD, JD, FD, kD) {
      const {
        vertices: sD,
        uvs: dD,
        indices: uD,
        shades: pD
      } = DD, zD = function(DD, JD) {
        const FD = xD(DD, JD),
          kD = UD.width * FD,
          sD = UD.height * FD;
        return {
          left: (DD - kD) / 2,
          top: (DD - sD) / 2,
          width: kD,
          height: sD
        }
      }(FD, kD), jD = new Float32Array(sD.length);
      for (let UD = 0; UD < sD.length; UD += 3) jD[UD] = zD.left + sD[UD] * zD.width, jD[UD + 1] = zD.top + sD[UD + 1] * zD.height, jD[UD + 2] = sD[UD + 2];
      const eD = new Float32Array(FD * FD).fill(-1 / 0),
        yD = new Uint8ClampedArray(FD * FD * 4),
        hD = 255 * DD.alphaCutoff;
      for (let UD = 0; UD < uD.length; UD += 3) {
        const [DD, kD, sD] = [uD[UD], uD[UD + 1], uD[UD + 2]], [xD, zD, tD] = [3 * DD, 3 * kD, 3 * sD], [rD, GD, BD, LD, SD, fD] = [jD[xD], jD[xD + 1], jD[zD], jD[zD + 1], jD[tD], jD[tD + 1]], nD = (BD - rD) * (fD - GD) - (SD - rD) * (LD - GD);
        if (Math.abs(nD) < 1e-9) continue;
        const qD = pD[UD / 3],
          [ID, cD, CD, ZD, VD, bD] = [dD[2 * DD], dD[2 * DD + 1], dD[2 * kD], dD[2 * kD + 1], dD[2 * sD], dD[2 * sD + 1]],
          TD = Math.max(0, Math.floor(Math.min(rD, BD, SD))),
          iD = Math.min(FD - 1, Math.ceil(Math.max(rD, BD, SD))),
          mD = Math.max(0, Math.floor(Math.min(GD, LD, fD))),
          KD = Math.min(FD - 1, Math.ceil(Math.max(GD, LD, fD)));
        for (let UD = mD; UD <= KD; UD++)
          for (let DD = TD; DD <= iD; DD++) {
            const [kD, sD] = [DD + .5, UD + .5], dD = ((kD - rD) * (fD - GD) - (SD - rD) * (sD - GD)) / nD, uD = ((BD - rD) * (sD - GD) - (kD - rD) * (LD - GD)) / nD, pD = 1 - dD - uD;
            if (pD < 0 || dD < 0 || uD < 0) continue;
            const TD = pD * jD[xD + 2] + dD * jD[zD + 2] + uD * jD[tD + 2],
              iD = UD * FD + DD;
            if (TD <= eD[iD]) continue;
            const mD = Math.max(0, Math.min(JD.width - 1, Math.floor((pD * ID + dD * CD + uD * VD) * JD.width))),
              KD = 4 * (Math.max(0, Math.min(JD.height - 1, Math.floor((pD * cD + dD * ZD + uD * bD) * JD.height))) * JD.width + mD);
            JD.pixels[KD + 3] < hD || (eD[iD] = TD, yD[4 * iD] = JD.pixels[KD] * qD, yD[4 * iD + 1] = JD.pixels[KD + 1] * qD, yD[4 * iD + 2] = JD.pixels[KD + 2] * qD, yD[4 * iD + 3] = 255)
          }
      }
      return tD(yD, FD, kD), yD
    }
    let zD = NaN,
      jD = new Int32Array(0);

    function tD(DD, JD, FD) {
      let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : JD => 0 !== DD[4 * JD + 3];
      const sD = new Uint8Array(JD * JD);
      for (let dD = 0; dD < JD * JD; dD++) sD[dD] = kD(dD) ? 1 : 0;
      const UD = (DD, FD) => DD >= 0 && FD >= 0 && DD < JD && FD < JD && 0 === sD[FD * JD + DD],
        xD = new Float32Array(JD * JD).fill(1 / 0),
        uD = function(DD) {
          if (DD !== zD) {
            const JD = Math.ceil(DD + 1),
              FD = [];
            for (let kD = -JD; kD <= JD; kD++)
              for (let sD = -JD; sD <= JD; sD++) {
                const JD = sD * sD + kD * kD;
                JD > 0 && JD < (DD + 1) ** 2 && FD.push(sD, kD, JD)
              }
            zD = DD, jD = Int32Array.from(FD)
          }
          return jD
        }(FD);
      for (let dD = 0; dD < JD; dD++)
        for (let DD = 0; DD < JD; DD++) {
          if (1 === sD[dD * JD + DD] && (UD(DD - 1, dD) || UD(DD + 1, dD) || UD(DD, dD - 1) || UD(DD, dD + 1)))
            for (let FD = 0; FD < uD.length; FD += 3) {
              const kD = DD + uD[FD],
                sD = dD + uD[FD + 1];
              if (kD >= 0 && sD >= 0 && kD < JD && sD < JD) {
                const DD = sD * JD + kD;
                xD[DD] = Math.min(xD[DD], uD[FD + 2])
              }
            }
        }
      for (let pD = 0; pD < JD * JD; pD++) 1 !== sD[pD] && xD[pD] !== 1 / 0 && (DD.set(dD, 4 * pD), DD[4 * pD + 3] = Math.round(255 * Math.min(1, FD + 1 - Math.sqrt(xD[pD]))))
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);