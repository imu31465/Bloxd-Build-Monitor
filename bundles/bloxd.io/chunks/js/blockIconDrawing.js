export const id = 2;
export const ids = [2];
export const modules = {
  65e3: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      drawBlockIcon: () => RO,
      drawBlockIconUrl: () => KO,
      getDrawnBlockIcon: () => UO,
      resetBlockIconDrawingForTests: () => wO
    });
    var kO = EO(54837);
    const LO = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      zO = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      nO = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const dO = 1e-6;

    function BO(OO, yO, EO, kO) {
      let {
        origin: LO,
        across: zO,
        down: nO,
        texture: BO,
        rect: [HO, QO, hO, VO],
        shade: tO
      } = kO;
      const gO = zO.x * nO.y - zO.y * nO.x;
      if (Math.abs(gO) < 1e-9) return;
      const wO = [LO.x, LO.x + zO.x, LO.x + nO.x, LO.x + zO.x + nO.x],
        bO = [LO.y, LO.y + zO.y, LO.y + nO.y, LO.y + zO.y + nO.y],
        DO = Math.max(0, Math.floor(Math.min(...wO))),
        UO = Math.min(EO - 1, Math.ceil(Math.max(...wO))),
        RO = Math.max(0, Math.floor(Math.min(...bO))),
        KO = Math.min(EO - 1, Math.ceil(Math.max(...bO)));
      for (let cO = RO; cO <= KO; cO++)
        for (let kO = DO; kO <= UO; kO++) {
          const wO = kO + .5 - LO.x,
            bO = cO + .5 - LO.y,
            DO = (wO * nO.y - bO * nO.x) / gO,
            UO = (zO.x * bO - zO.y * wO) / gO;
          if (DO < -dO || DO > 1 + dO || UO < -dO || UO > 1 + dO) continue;
          const RO = cO * EO + kO;
          yO[RO] = 1;
          const KO = HO + Math.min(Math.max(DO, 0), 1) * (hO - HO),
            FO = QO + Math.min(Math.max(UO, 0), 1) * (VO - QO),
            fO = Math.min(BO.width - 1, Math.floor(KO * BO.width)),
            GO = 4 * (Math.min(BO.height - 1, Math.floor(FO * BO.height)) * BO.width + fO),
            ZO = BO.pixels[GO + 3] / 255;
          if (0 === ZO) continue;
          const vO = 4 * RO,
            JO = OO[vO + 3] / 255 * (1 - ZO),
            pO = ZO + JO;
          for (let yO = 0; yO < 3; yO++) OO[vO + yO] = (BO.pixels[GO + yO] * tO * ZO + OO[vO + yO] * JO) / pO;
          OO[vO + 3] = 255 * pO
        }
    }
    var HO = EO(43203),
      QO = EO(37650);
    const hO = new Map,
      VO = new Map,
      tO = new Map,
      gO = new Map;

    function wO() {
      hO.clear(), VO.clear(), tO.clear(), gO.clear()
    }

    function bO(OO, yO, EO) {
      return `${yO}|${EO}|${OO}`
    }

    function DO(OO, yO, EO) {
      let kO = OO.get(yO);
      return void 0 === kO && (kO = EO().catch((EO => {
        throw OO.delete(yO), EO
      })), OO.set(yO, kO)), kO
    }

    function UO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return VO.get(bO(OO, yO, EO))
    }

    function RO(OO, yO, EO, kO) {
      const LO = bO(OO, yO, EO);
      return DO(hO, LO, (async () => {
        const zO = await cO(kO(OO), yO, EO);
        return VO.set(LO, zO), zO
      }))
    }

    function KO(OO, yO, EO, kO) {
      return DO(tO, bO(OO, yO, EO), (async () => {
        const LO = kO(OO),
          zO = await (0, HO.c)(LO, yO, EO);
        if (null !== zO) return zO;
        const nO = await cO(LO, yO, EO);
        return (0, QO.r)("encodeMs", (() => nO.toDataURL()))
      }))
    }
    async function cO(OO, yO, EO) {
      let {
        top: dO,
        left: HO,
        right: hO,
        itemType: VO
      } = OO;
      const [tO, gO, wO] = await Promise.all([FO(dO), FO(HO), FO(hO)]);
      return (0, QO.k)(!1), (0, QO.r)("rasterMs", (() => {
        const OO = function(OO, yO, EO, LO) {
            const zO = (0, kO.i)(EO, LO),
              nO = zO * kO.e.across,
              dO = zO * kO.e.down,
              HO = zO * kO.e.up,
              QO = Math.max(...yO.boxes.map((OO => OO[4]))),
              hO = EO / 2,
              VO = dO + (EO - dO - dO - QO * HO) / 2,
              tO = (OO, yO, EO) => ({
                x: hO + (OO - EO) * nO,
                y: VO - dO + (OO + EO) * dO + (QO - yO) * HO
              }),
              gO = (OO, EO, kO, LO, zO, nO) => ({
                origin: OO,
                across: {
                  x: EO.x - OO.x,
                  y: EO.y - OO.y
                },
                down: {
                  x: kO.x - OO.x,
                  y: kO.y - OO.y
                },
                texture: LO,
                rect: yO.cropFaces ? zO : [0, 0, 1, 1],
                shade: nO
              }),
              wO = new Uint8ClampedArray(EO * EO * 4),
              bO = new Uint8Array(EO * EO),
              DO = kO.h;
            for (const [kO, UO, RO, KO, cO, FO] of yO.boxes) {
              const yO = gO(tO(KO, cO, FO), tO(KO, cO, RO), tO(KO, UO, FO), OO.right, [1 - FO, 1 - cO, 1 - RO, 1 - UO], DO.right),
                LO = gO(tO(kO, cO, FO), tO(KO, cO, FO), tO(kO, UO, FO), OO.left, [kO, 1 - cO, KO, 1 - UO], DO.left),
                zO = gO(tO(kO, cO, RO), tO(KO, cO, RO), tO(kO, cO, FO), OO.top, [kO, RO, KO, FO], DO.top);
              for (const OO of [yO, LO, zO]) BO(wO, bO, EO, OO)
            }
            return (0, kO.l)(wO, EO, LO, (OO => 1 === bO[OO])), wO
          }({
            top: tO,
            left: gO,
            right: wO
          }, function(OO) {
            return "SlabBlock" === OO ? zO : "StairsBlock" === OO ? nO : LO
          }(VO), yO, EO),
          dO = document.createElement("canvas");
        dO.width = yO, dO.height = yO;
        const HO = dO.getContext("2d", {
          willReadFrequently: !0
        });
        if (!HO) throw new Error("Failed to get 2D context");
        return HO.putImageData(new ImageData(OO, yO, yO), 0, 0), dO
      }))
    }

    function FO(OO) {
      return DO(gO, OO, (async () => {
        const yO = await (0, HO.l)(OO);
        return (0, QO.r)("textureMs", (() => {
          const OO = document.createElement("canvas");
          OO.width = yO.width, OO.height = yO.height;
          const EO = OO.getContext("2d", {
            willReadFrequently: !0
          });
          if (!EO) throw new Error("Failed to get 2D context");
          return EO.drawImage(yO, 0, 0), {
            width: yO.width,
            height: yO.height,
            pixels: EO.getImageData(0, 0, yO.width, yO.height).data
          }
        }))
      }))
    }
  },
  54837: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => kO,
      h: () => BO,
      i: () => nO,
      l: () => VO,
      n: () => HO
    });
    const kO = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      LO = .6,
      zO = {
        width: 2 * kO.across,
        height: 2 * kO.down + kO.up
      };

    function nO(OO, yO) {
      const EO = yO > 0 ? yO + 1 : 0,
        nO = OO * LO - yO / kO.across;
      return Math.max(0, Math.min(nO, (OO - 2 * EO) / zO.height))
    }
    const dO = [15, 15, 15],
      BO = {
        top: 1,
        left: .85,
        right: .7
      };

    function HO(OO, yO, EO, kO) {
      const {
        vertices: LO,
        uvs: dO,
        indices: BO,
        shades: HO
      } = OO, QO = function(OO, yO) {
        const EO = nO(OO, yO),
          kO = zO.width * EO,
          LO = zO.height * EO;
        return {
          left: (OO - kO) / 2,
          top: (OO - LO) / 2,
          width: kO,
          height: LO
        }
      }(EO, kO), hO = new Float32Array(LO.length);
      for (let zO = 0; zO < LO.length; zO += 3) hO[zO] = QO.left + LO[zO] * QO.width, hO[zO + 1] = QO.top + LO[zO + 1] * QO.height, hO[zO + 2] = LO[zO + 2];
      const tO = new Float32Array(EO * EO).fill(-1 / 0),
        gO = new Uint8ClampedArray(EO * EO * 4),
        wO = 255 * OO.alphaCutoff;
      for (let zO = 0; zO < BO.length; zO += 3) {
        const [OO, kO, LO] = [BO[zO], BO[zO + 1], BO[zO + 2]], [nO, QO, VO] = [3 * OO, 3 * kO, 3 * LO], [bO, DO, UO, RO, KO, cO] = [hO[nO], hO[nO + 1], hO[QO], hO[QO + 1], hO[VO], hO[VO + 1]], FO = (UO - bO) * (cO - DO) - (KO - bO) * (RO - DO);
        if (Math.abs(FO) < 1e-9) continue;
        const fO = HO[zO / 3],
          [GO, ZO, vO, JO, pO, mO] = [dO[2 * OO], dO[2 * OO + 1], dO[2 * kO], dO[2 * kO + 1], dO[2 * LO], dO[2 * LO + 1]],
          jO = Math.max(0, Math.floor(Math.min(bO, UO, KO))),
          sO = Math.min(EO - 1, Math.ceil(Math.max(bO, UO, KO))),
          oO = Math.max(0, Math.floor(Math.min(DO, RO, cO))),
          iO = Math.min(EO - 1, Math.ceil(Math.max(DO, RO, cO)));
        for (let zO = oO; zO <= iO; zO++)
          for (let OO = jO; OO <= sO; OO++) {
            const [kO, LO] = [OO + .5, zO + .5], dO = ((kO - bO) * (cO - DO) - (KO - bO) * (LO - DO)) / FO, BO = ((UO - bO) * (LO - DO) - (kO - bO) * (RO - DO)) / FO, HO = 1 - dO - BO;
            if (HO < 0 || dO < 0 || BO < 0) continue;
            const jO = HO * hO[nO + 2] + dO * hO[QO + 2] + BO * hO[VO + 2],
              sO = zO * EO + OO;
            if (jO <= tO[sO]) continue;
            const oO = Math.max(0, Math.min(yO.width - 1, Math.floor((HO * GO + dO * vO + BO * pO) * yO.width))),
              iO = 4 * (Math.max(0, Math.min(yO.height - 1, Math.floor((HO * ZO + dO * JO + BO * mO) * yO.height))) * yO.width + oO);
            yO.pixels[iO + 3] < wO || (tO[sO] = jO, gO[4 * sO] = yO.pixels[iO] * fO, gO[4 * sO + 1] = yO.pixels[iO + 1] * fO, gO[4 * sO + 2] = yO.pixels[iO + 2] * fO, gO[4 * sO + 3] = 255)
          }
      }
      return VO(gO, EO, kO), gO
    }
    let QO = NaN,
      hO = new Int32Array(0);

    function VO(OO, yO, EO) {
      let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : yO => 0 !== OO[4 * yO + 3];
      const LO = new Uint8Array(yO * yO);
      for (let dO = 0; dO < yO * yO; dO++) LO[dO] = kO(dO) ? 1 : 0;
      const zO = (OO, EO) => OO >= 0 && EO >= 0 && OO < yO && EO < yO && 0 === LO[EO * yO + OO],
        nO = new Float32Array(yO * yO).fill(1 / 0),
        BO = function(OO) {
          if (OO !== QO) {
            const yO = Math.ceil(OO + 1),
              EO = [];
            for (let kO = -yO; kO <= yO; kO++)
              for (let LO = -yO; LO <= yO; LO++) {
                const yO = LO * LO + kO * kO;
                yO > 0 && yO < (OO + 1) ** 2 && EO.push(LO, kO, yO)
              }
            QO = OO, hO = Int32Array.from(EO)
          }
          return hO
        }(EO);
      for (let dO = 0; dO < yO; dO++)
        for (let OO = 0; OO < yO; OO++) {
          if (1 === LO[dO * yO + OO] && (zO(OO - 1, dO) || zO(OO + 1, dO) || zO(OO, dO - 1) || zO(OO, dO + 1)))
            for (let EO = 0; EO < BO.length; EO += 3) {
              const kO = OO + BO[EO],
                LO = dO + BO[EO + 1];
              if (kO >= 0 && LO >= 0 && kO < yO && LO < yO) {
                const OO = LO * yO + kO;
                nO[OO] = Math.min(nO[OO], BO[EO + 2])
              }
            }
        }
      for (let HO = 0; HO < yO * yO; HO++) 1 !== LO[HO] && nO[HO] !== 1 / 0 && (OO.set(dO, 4 * HO), OO[4 * HO + 3] = Math.round(255 * Math.min(1, EO + 1 - Math.sqrt(nO[HO]))))
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);