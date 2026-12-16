export const id = 2;
export const ids = [2];
export const modules = {
  66628: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      drawBlockIcon: () => qI,
      drawBlockIconUrl: () => hI,
      getDrawnBlockIcon: () => HI,
      resetBlockIconDrawingForTests: () => DI
    });
    var pI = iI(56538);
    const rI = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      mI = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      EI = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const gI = 1e-6;

    function wI(II, JI, iI, pI) {
      let {
        origin: rI,
        across: mI,
        down: EI,
        texture: wI,
        rect: [MI, uI, xI, kI],
        shade: eI
      } = pI;
      const PI = mI.x * EI.y - mI.y * EI.x;
      if (Math.abs(PI) < 1e-9) return;
      const DI = [rI.x, rI.x + mI.x, rI.x + EI.x, rI.x + mI.x + EI.x],
        LI = [rI.y, rI.y + mI.y, rI.y + EI.y, rI.y + mI.y + EI.y],
        XI = Math.max(0, Math.floor(Math.min(...DI))),
        HI = Math.min(iI - 1, Math.ceil(Math.max(...DI))),
        qI = Math.max(0, Math.floor(Math.min(...LI))),
        hI = Math.min(iI - 1, Math.ceil(Math.max(...LI)));
      for (let ZI = qI; ZI <= hI; ZI++)
        for (let pI = XI; pI <= HI; pI++) {
          const DI = pI + .5 - rI.x,
            LI = ZI + .5 - rI.y,
            XI = (DI * EI.y - LI * EI.x) / PI,
            HI = (mI.x * LI - mI.y * DI) / PI;
          if (XI < -gI || XI > 1 + gI || HI < -gI || HI > 1 + gI) continue;
          const qI = ZI * iI + pI;
          JI[qI] = 1;
          const hI = MI + Math.min(Math.max(XI, 0), 1) * (xI - MI),
            KI = uI + Math.min(Math.max(HI, 0), 1) * (kI - uI),
            yI = Math.min(wI.width - 1, Math.floor(hI * wI.width)),
            cI = 4 * (Math.min(wI.height - 1, Math.floor(KI * wI.height)) * wI.width + yI),
            nI = wI.pixels[cI + 3] / 255;
          if (0 === nI) continue;
          const CI = 4 * qI,
            FI = II[CI + 3] / 255 * (1 - nI),
            NI = nI + FI;
          for (let JI = 0; JI < 3; JI++) II[CI + JI] = (wI.pixels[cI + JI] * eI * nI + II[CI + JI] * FI) / NI;
          II[CI + 3] = 255 * NI
        }
    }
    var MI = iI(44564),
      uI = iI(38549);
    const xI = new Map,
      kI = new Map,
      eI = new Map,
      PI = new Map;

    function DI() {
      xI.clear(), kI.clear(), eI.clear(), PI.clear()
    }

    function LI(II, JI, iI) {
      return `${JI}|${iI}|${II}`
    }

    function XI(II, JI, iI) {
      let pI = II.get(JI);
      return void 0 === pI && (pI = iI().catch((iI => {
        throw II.delete(JI), iI
      })), II.set(JI, pI)), pI
    }

    function HI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return kI.get(LI(II, JI, iI))
    }

    function qI(II, JI, iI, pI) {
      const rI = LI(II, JI, iI);
      return XI(xI, rI, (async () => {
        const mI = await ZI(pI(II), JI, iI);
        return kI.set(rI, mI), mI
      }))
    }

    function hI(II, JI, iI, pI) {
      return XI(eI, LI(II, JI, iI), (async () => {
        const rI = pI(II),
          mI = await (0, MI.c)(rI, JI, iI);
        if (null !== mI) return mI;
        const EI = await ZI(rI, JI, iI);
        return (0, uI.r)("encodeMs", (() => EI.toDataURL()))
      }))
    }
    async function ZI(II, JI, iI) {
      let {
        top: gI,
        left: MI,
        right: xI,
        itemType: kI
      } = II;
      const [eI, PI, DI] = await Promise.all([KI(gI), KI(MI), KI(xI)]);
      return (0, uI.n)(!1), (0, uI.r)("rasterMs", (() => {
        const II = function(II, JI, iI, rI) {
            const mI = (0, pI.i)(iI, rI),
              EI = mI * pI.d.across,
              gI = mI * pI.d.down,
              MI = mI * pI.d.up,
              uI = Math.max(...JI.boxes.map((II => II[4]))),
              xI = iI / 2,
              kI = gI + (iI - gI - gI - uI * MI) / 2,
              eI = (II, JI, iI) => ({
                x: xI + (II - iI) * EI,
                y: kI - gI + (II + iI) * gI + (uI - JI) * MI
              }),
              PI = (II, iI, pI, rI, mI, EI) => ({
                origin: II,
                across: {
                  x: iI.x - II.x,
                  y: iI.y - II.y
                },
                down: {
                  x: pI.x - II.x,
                  y: pI.y - II.y
                },
                texture: rI,
                rect: JI.cropFaces ? mI : [0, 0, 1, 1],
                shade: EI
              }),
              DI = new Uint8ClampedArray(iI * iI * 4),
              LI = new Uint8Array(iI * iI),
              XI = pI.h;
            for (const [pI, HI, qI, hI, ZI, KI] of JI.boxes) {
              const JI = PI(eI(hI, ZI, KI), eI(hI, ZI, qI), eI(hI, HI, KI), II.right, [1 - KI, 1 - ZI, 1 - qI, 1 - HI], XI.right),
                rI = PI(eI(pI, ZI, KI), eI(hI, ZI, KI), eI(pI, HI, KI), II.left, [pI, 1 - ZI, hI, 1 - HI], XI.left),
                mI = PI(eI(pI, ZI, qI), eI(hI, ZI, qI), eI(pI, ZI, KI), II.top, [pI, qI, hI, KI], XI.top);
              for (const II of [JI, rI, mI]) wI(DI, LI, iI, II)
            }
            return (0, pI.m)(DI, iI, rI, (II => 1 === LI[II])), DI
          }({
            top: eI,
            left: PI,
            right: DI
          }, function(II) {
            return "SlabBlock" === II ? mI : "StairsBlock" === II ? EI : rI
          }(kI), JI, iI),
          gI = document.createElement("canvas");
        gI.width = JI, gI.height = JI;
        const MI = gI.getContext("2d", {
          willReadFrequently: !0
        });
        if (!MI) throw new Error("Failed to get 2D context");
        return MI.putImageData(new ImageData(II, JI, JI), 0, 0), gI
      }))
    }

    function KI(II) {
      return XI(PI, II, (async () => {
        const JI = await (0, MI.l)(II);
        return (0, uI.r)("textureMs", (() => {
          const II = document.createElement("canvas");
          II.width = JI.width, II.height = JI.height;
          const iI = II.getContext("2d", {
            willReadFrequently: !0
          });
          if (!iI) throw new Error("Failed to get 2D context");
          return iI.drawImage(JI, 0, 0), {
            width: JI.width,
            height: JI.height,
            pixels: iI.getImageData(0, 0, JI.width, JI.height).data
          }
        }))
      }))
    }
  },
  56538: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI,
      h: () => wI,
      i: () => EI,
      m: () => kI,
      o: () => MI
    });
    const pI = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      rI = .6,
      mI = {
        width: 2 * pI.across,
        height: 2 * pI.down + pI.up
      };

    function EI(II, JI) {
      const iI = JI > 0 ? JI + 1 : 0,
        EI = II * rI - JI / pI.across;
      return Math.max(0, Math.min(EI, (II - 2 * iI) / mI.height))
    }
    const gI = [15, 15, 15],
      wI = {
        top: 1,
        left: .85,
        right: .7
      };

    function MI(II, JI, iI, pI) {
      const {
        vertices: rI,
        uvs: gI,
        indices: wI,
        shades: MI
      } = II, uI = function(II, JI) {
        const iI = EI(II, JI),
          pI = mI.width * iI,
          rI = mI.height * iI;
        return {
          left: (II - pI) / 2,
          top: (II - rI) / 2,
          width: pI,
          height: rI
        }
      }(iI, pI), xI = new Float32Array(rI.length);
      for (let mI = 0; mI < rI.length; mI += 3) xI[mI] = uI.left + rI[mI] * uI.width, xI[mI + 1] = uI.top + rI[mI + 1] * uI.height, xI[mI + 2] = rI[mI + 2];
      const eI = new Float32Array(iI * iI).fill(-1 / 0),
        PI = new Uint8ClampedArray(iI * iI * 4),
        DI = 255 * II.alphaCutoff;
      for (let mI = 0; mI < wI.length; mI += 3) {
        const [II, pI, rI] = [wI[mI], wI[mI + 1], wI[mI + 2]], [EI, uI, kI] = [3 * II, 3 * pI, 3 * rI], [LI, XI, HI, qI, hI, ZI] = [xI[EI], xI[EI + 1], xI[uI], xI[uI + 1], xI[kI], xI[kI + 1]], KI = (HI - LI) * (ZI - XI) - (hI - LI) * (qI - XI);
        if (Math.abs(KI) < 1e-9) continue;
        const yI = MI[mI / 3],
          [cI, nI, CI, FI, NI, AI] = [gI[2 * II], gI[2 * II + 1], gI[2 * pI], gI[2 * pI + 1], gI[2 * rI], gI[2 * rI + 1]],
          VI = Math.max(0, Math.floor(Math.min(LI, HI, hI))),
          bI = Math.min(iI - 1, Math.ceil(Math.max(LI, HI, hI))),
          WI = Math.max(0, Math.floor(Math.min(XI, qI, ZI))),
          GI = Math.min(iI - 1, Math.ceil(Math.max(XI, qI, ZI)));
        for (let mI = WI; mI <= GI; mI++)
          for (let II = VI; II <= bI; II++) {
            const [pI, rI] = [II + .5, mI + .5], gI = ((pI - LI) * (ZI - XI) - (hI - LI) * (rI - XI)) / KI, wI = ((HI - LI) * (rI - XI) - (pI - LI) * (qI - XI)) / KI, MI = 1 - gI - wI;
            if (MI < 0 || gI < 0 || wI < 0) continue;
            const VI = MI * xI[EI + 2] + gI * xI[uI + 2] + wI * xI[kI + 2],
              bI = mI * iI + II;
            if (VI <= eI[bI]) continue;
            const WI = Math.max(0, Math.min(JI.width - 1, Math.floor((MI * cI + gI * CI + wI * NI) * JI.width))),
              GI = 4 * (Math.max(0, Math.min(JI.height - 1, Math.floor((MI * nI + gI * FI + wI * AI) * JI.height))) * JI.width + WI);
            JI.pixels[GI + 3] < DI || (eI[bI] = VI, PI[4 * bI] = JI.pixels[GI] * yI, PI[4 * bI + 1] = JI.pixels[GI + 1] * yI, PI[4 * bI + 2] = JI.pixels[GI + 2] * yI, PI[4 * bI + 3] = 255)
          }
      }
      return kI(PI, iI, pI), PI
    }
    let uI = NaN,
      xI = new Int32Array(0);

    function kI(II, JI, iI) {
      let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : JI => 0 !== II[4 * JI + 3];
      const rI = new Uint8Array(JI * JI);
      for (let gI = 0; gI < JI * JI; gI++) rI[gI] = pI(gI) ? 1 : 0;
      const mI = (II, iI) => II >= 0 && iI >= 0 && II < JI && iI < JI && 0 === rI[iI * JI + II],
        EI = new Float32Array(JI * JI).fill(1 / 0),
        wI = function(II) {
          if (II !== uI) {
            const JI = Math.ceil(II + 1),
              iI = [];
            for (let pI = -JI; pI <= JI; pI++)
              for (let rI = -JI; rI <= JI; rI++) {
                const JI = rI * rI + pI * pI;
                JI > 0 && JI < (II + 1) ** 2 && iI.push(rI, pI, JI)
              }
            uI = II, xI = Int32Array.from(iI)
          }
          return xI
        }(iI);
      for (let gI = 0; gI < JI; gI++)
        for (let II = 0; II < JI; II++) {
          if (1 === rI[gI * JI + II] && (mI(II - 1, gI) || mI(II + 1, gI) || mI(II, gI - 1) || mI(II, gI + 1)))
            for (let iI = 0; iI < wI.length; iI += 3) {
              const pI = II + wI[iI],
                rI = gI + wI[iI + 1];
              if (pI >= 0 && rI >= 0 && pI < JI && rI < JI) {
                const II = rI * JI + pI;
                EI[II] = Math.min(EI[II], wI[iI + 2])
              }
            }
        }
      for (let MI = 0; MI < JI * JI; MI++) 1 !== rI[MI] && EI[MI] !== 1 / 0 && (II.set(gI, 4 * MI), II[4 * MI + 3] = Math.round(255 * Math.min(1, iI + 1 - Math.sqrt(EI[MI]))))
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);