export const id = 2;
export const ids = [2];
export const modules = {
  66242: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      drawBlockIcon: () => tU,
      drawBlockIconUrl: () => HU,
      getDrawnBlockIcon: () => fU,
      resetBlockIconDrawingForTests: () => WU
    });
    var nU = eU(56157);
    const FU = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      OU = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      pU = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const KU = 1e-6;

    function TU(UU, jU, eU, nU) {
      let {
        origin: FU,
        across: OU,
        down: pU,
        texture: TU,
        rect: [wU, qU, uU, AU],
        shade: lU
      } = nU;
      const JU = OU.x * pU.y - OU.y * pU.x;
      if (Math.abs(JU) < 1e-9) return;
      const WU = [FU.x, FU.x + OU.x, FU.x + pU.x, FU.x + OU.x + pU.x],
        aU = [FU.y, FU.y + OU.y, FU.y + pU.y, FU.y + OU.y + pU.y],
        zU = Math.max(0, Math.floor(Math.min(...WU))),
        fU = Math.min(eU - 1, Math.ceil(Math.max(...WU))),
        tU = Math.max(0, Math.floor(Math.min(...aU))),
        HU = Math.min(eU - 1, Math.ceil(Math.max(...aU)));
      for (let DU = tU; DU <= HU; DU++)
        for (let nU = zU; nU <= fU; nU++) {
          const WU = nU + .5 - FU.x,
            aU = DU + .5 - FU.y,
            zU = (WU * pU.y - aU * pU.x) / JU,
            fU = (OU.x * aU - OU.y * WU) / JU;
          if (zU < -KU || zU > 1 + KU || fU < -KU || fU > 1 + KU) continue;
          const tU = DU * eU + nU;
          jU[tU] = 1;
          const HU = wU + Math.min(Math.max(zU, 0), 1) * (uU - wU),
            RU = qU + Math.min(Math.max(fU, 0), 1) * (AU - qU),
            LU = Math.min(TU.width - 1, Math.floor(HU * TU.width)),
            SU = 4 * (Math.min(TU.height - 1, Math.floor(RU * TU.height)) * TU.width + LU),
            cU = TU.pixels[SU + 3] / 255;
          if (0 === cU) continue;
          const NU = 4 * tU,
            XU = UU[NU + 3] / 255 * (1 - cU),
            oU = cU + XU;
          for (let jU = 0; jU < 3; jU++) UU[NU + jU] = (TU.pixels[SU + jU] * lU * cU + UU[NU + jU] * XU) / oU;
          UU[NU + 3] = 255 * oU
        }
    }
    var wU = eU(44486),
      qU = eU(39093);
    const uU = new Map,
      AU = new Map,
      lU = new Map,
      JU = new Map;

    function WU() {
      uU.clear(), AU.clear(), lU.clear(), JU.clear()
    }

    function aU(UU, jU, eU) {
      return `${jU}|${eU}|${UU}`
    }

    function zU(UU, jU, eU) {
      let nU = UU.get(jU);
      return void 0 === nU && (nU = eU().catch((eU => {
        throw UU.delete(jU), eU
      })), UU.set(jU, nU)), nU
    }

    function fU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return AU.get(aU(UU, jU, eU))
    }

    function tU(UU, jU, eU, nU) {
      const FU = aU(UU, jU, eU);
      return zU(uU, FU, (async () => {
        const OU = await DU(nU(UU), jU, eU);
        return AU.set(FU, OU), OU
      }))
    }

    function HU(UU, jU, eU, nU) {
      return zU(lU, aU(UU, jU, eU), (async () => {
        const FU = nU(UU),
          OU = await (0, wU.d)(FU, jU, eU);
        if (null !== OU) return OU;
        const pU = await DU(FU, jU, eU);
        return (0, qU.p)("encodeMs", (() => pU.toDataURL()))
      }))
    }
    async function DU(UU, jU, eU) {
      let {
        top: KU,
        left: wU,
        right: uU,
        itemType: AU
      } = UU;
      const [lU, JU, WU] = await Promise.all([RU(KU), RU(wU), RU(uU)]);
      return (0, qU.l)(!1), (0, qU.p)("rasterMs", (() => {
        const UU = function(UU, jU, eU, FU) {
            const OU = (0, nU.g)(eU, FU),
              pU = OU * nU.d.across,
              KU = OU * nU.d.down,
              wU = OU * nU.d.up,
              qU = Math.max(...jU.boxes.map((UU => UU[4]))),
              uU = eU / 2,
              AU = KU + (eU - KU - KU - qU * wU) / 2,
              lU = (UU, jU, eU) => ({
                x: uU + (UU - eU) * pU,
                y: AU - KU + (UU + eU) * KU + (qU - jU) * wU
              }),
              JU = (UU, eU, nU, FU, OU, pU) => ({
                origin: UU,
                across: {
                  x: eU.x - UU.x,
                  y: eU.y - UU.y
                },
                down: {
                  x: nU.x - UU.x,
                  y: nU.y - UU.y
                },
                texture: FU,
                rect: jU.cropFaces ? OU : [0, 0, 1, 1],
                shade: pU
              }),
              WU = new Uint8ClampedArray(eU * eU * 4),
              aU = new Uint8Array(eU * eU),
              zU = nU.e;
            for (const [nU, fU, tU, HU, DU, RU] of jU.boxes) {
              const jU = JU(lU(HU, DU, RU), lU(HU, DU, tU), lU(HU, fU, RU), UU.right, [1 - RU, 1 - DU, 1 - tU, 1 - fU], zU.right),
                FU = JU(lU(nU, DU, RU), lU(HU, DU, RU), lU(nU, fU, RU), UU.left, [nU, 1 - DU, HU, 1 - fU], zU.left),
                OU = JU(lU(nU, DU, tU), lU(HU, DU, tU), lU(nU, DU, RU), UU.top, [nU, tU, HU, RU], zU.top);
              for (const UU of [jU, FU, OU]) TU(WU, aU, eU, UU)
            }
            return (0, nU.i)(WU, eU, FU, (UU => 1 === aU[UU])), WU
          }({
            top: lU,
            left: JU,
            right: WU
          }, function(UU) {
            return "SlabBlock" === UU ? OU : "StairsBlock" === UU ? pU : FU
          }(AU), jU, eU),
          KU = document.createElement("canvas");
        KU.width = jU, KU.height = jU;
        const wU = KU.getContext("2d", {
          willReadFrequently: !0
        });
        if (!wU) throw new Error("Failed to get 2D context");
        return wU.putImageData(new ImageData(UU, jU, jU), 0, 0), KU
      }))
    }

    function RU(UU) {
      return zU(JU, UU, (async () => {
        const jU = await (0, wU.i)(UU);
        return (0, qU.p)("textureMs", (() => {
          const UU = document.createElement("canvas");
          UU.width = jU.width, UU.height = jU.height;
          const eU = UU.getContext("2d", {
            willReadFrequently: !0
          });
          if (!eU) throw new Error("Failed to get 2D context");
          return eU.drawImage(jU, 0, 0), {
            width: jU.width,
            height: jU.height,
            pixels: eU.getImageData(0, 0, jU.width, jU.height).data
          }
        }))
      }))
    }
  },
  56157: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => nU,
      e: () => TU,
      g: () => pU,
      i: () => AU,
      j: () => wU
    });
    const nU = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      FU = .6,
      OU = {
        width: 2 * nU.across,
        height: 2 * nU.down + nU.up
      };

    function pU(UU, jU) {
      const eU = jU > 0 ? jU + 1 : 0,
        pU = UU * FU - jU / nU.across;
      return Math.max(0, Math.min(pU, (UU - 2 * eU) / OU.height))
    }
    const KU = [15, 15, 15],
      TU = {
        top: 1,
        left: .85,
        right: .7
      };

    function wU(UU, jU, eU, nU) {
      const {
        vertices: FU,
        uvs: KU,
        indices: TU,
        shades: wU
      } = UU, qU = function(UU, jU) {
        const eU = pU(UU, jU),
          nU = OU.width * eU,
          FU = OU.height * eU;
        return {
          left: (UU - nU) / 2,
          top: (UU - FU) / 2,
          width: nU,
          height: FU
        }
      }(eU, nU), uU = new Float32Array(FU.length);
      for (let OU = 0; OU < FU.length; OU += 3) uU[OU] = qU.left + FU[OU] * qU.width, uU[OU + 1] = qU.top + FU[OU + 1] * qU.height, uU[OU + 2] = FU[OU + 2];
      const lU = new Float32Array(eU * eU).fill(-1 / 0),
        JU = new Uint8ClampedArray(eU * eU * 4),
        WU = 255 * UU.alphaCutoff;
      for (let OU = 0; OU < TU.length; OU += 3) {
        const [UU, nU, FU] = [TU[OU], TU[OU + 1], TU[OU + 2]], [pU, qU, AU] = [3 * UU, 3 * nU, 3 * FU], [aU, zU, fU, tU, HU, DU] = [uU[pU], uU[pU + 1], uU[qU], uU[qU + 1], uU[AU], uU[AU + 1]], RU = (fU - aU) * (DU - zU) - (HU - aU) * (tU - zU);
        if (Math.abs(RU) < 1e-9) continue;
        const LU = wU[OU / 3],
          [SU, cU, NU, XU, oU, EU] = [KU[2 * UU], KU[2 * UU + 1], KU[2 * nU], KU[2 * nU + 1], KU[2 * FU], KU[2 * FU + 1]],
          BU = Math.max(0, Math.floor(Math.min(aU, fU, HU))),
          ZU = Math.min(eU - 1, Math.ceil(Math.max(aU, fU, HU))),
          rU = Math.max(0, Math.floor(Math.min(zU, tU, DU))),
          YU = Math.min(eU - 1, Math.ceil(Math.max(zU, tU, DU)));
        for (let OU = rU; OU <= YU; OU++)
          for (let UU = BU; UU <= ZU; UU++) {
            const [nU, FU] = [UU + .5, OU + .5], KU = ((nU - aU) * (DU - zU) - (HU - aU) * (FU - zU)) / RU, TU = ((fU - aU) * (FU - zU) - (nU - aU) * (tU - zU)) / RU, wU = 1 - KU - TU;
            if (wU < 0 || KU < 0 || TU < 0) continue;
            const BU = wU * uU[pU + 2] + KU * uU[qU + 2] + TU * uU[AU + 2],
              ZU = OU * eU + UU;
            if (BU <= lU[ZU]) continue;
            const rU = Math.max(0, Math.min(jU.width - 1, Math.floor((wU * SU + KU * NU + TU * oU) * jU.width))),
              YU = 4 * (Math.max(0, Math.min(jU.height - 1, Math.floor((wU * cU + KU * XU + TU * EU) * jU.height))) * jU.width + rU);
            jU.pixels[YU + 3] < WU || (lU[ZU] = BU, JU[4 * ZU] = jU.pixels[YU] * LU, JU[4 * ZU + 1] = jU.pixels[YU + 1] * LU, JU[4 * ZU + 2] = jU.pixels[YU + 2] * LU, JU[4 * ZU + 3] = 255)
          }
      }
      return AU(JU, eU, nU), JU
    }
    let qU = NaN,
      uU = new Int32Array(0);

    function AU(UU, jU, eU) {
      let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jU => 0 !== UU[4 * jU + 3];
      const FU = new Uint8Array(jU * jU);
      for (let KU = 0; KU < jU * jU; KU++) FU[KU] = nU(KU) ? 1 : 0;
      const OU = (UU, eU) => UU >= 0 && eU >= 0 && UU < jU && eU < jU && 0 === FU[eU * jU + UU],
        pU = new Float32Array(jU * jU).fill(1 / 0),
        TU = function(UU) {
          if (UU !== qU) {
            const jU = Math.ceil(UU + 1),
              eU = [];
            for (let nU = -jU; nU <= jU; nU++)
              for (let FU = -jU; FU <= jU; FU++) {
                const jU = FU * FU + nU * nU;
                jU > 0 && jU < (UU + 1) ** 2 && eU.push(FU, nU, jU)
              }
            qU = UU, uU = Int32Array.from(eU)
          }
          return uU
        }(eU);
      for (let KU = 0; KU < jU; KU++)
        for (let UU = 0; UU < jU; UU++) {
          if (1 === FU[KU * jU + UU] && (OU(UU - 1, KU) || OU(UU + 1, KU) || OU(UU, KU - 1) || OU(UU, KU + 1)))
            for (let eU = 0; eU < TU.length; eU += 3) {
              const nU = UU + TU[eU],
                FU = KU + TU[eU + 1];
              if (nU >= 0 && FU >= 0 && nU < jU && FU < jU) {
                const UU = FU * jU + nU;
                pU[UU] = Math.min(pU[UU], TU[eU + 2])
              }
            }
        }
      for (let wU = 0; wU < jU * jU; wU++) 1 !== FU[wU] && pU[wU] !== 1 / 0 && (UU.set(KU, 4 * wU), UU[4 * wU + 3] = Math.round(255 * Math.min(1, eU + 1 - Math.sqrt(pU[wU]))))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);