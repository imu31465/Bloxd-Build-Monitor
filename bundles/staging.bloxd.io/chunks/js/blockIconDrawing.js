export const id = 2;
export const ids = [2];
export const modules = {
  37908: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      drawBlockIcon: () => QX,
      drawBlockIconUrl: () => TX,
      getDrawnBlockIcon: () => bX,
      resetBlockIconDrawingForTests: () => GX
    });
    var fX = CX(37910);
    const aX = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      nX = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      AX = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const oX = 1e-6;

    function iX(XX, RX, CX, fX) {
      let {
        origin: aX,
        across: nX,
        down: AX,
        texture: iX,
        rect: [LX, cX, dX, hX],
        shade: PX
      } = fX;
      const GX = nX.x * AX.y - nX.y * AX.x;
      if (Math.abs(GX) < 1e-9) return;
      const NX = [aX.x, aX.x + nX.x, aX.x + AX.x, aX.x + nX.x + AX.x],
        eX = [aX.y, aX.y + nX.y, aX.y + AX.y, aX.y + nX.y + AX.y],
        bX = Math.max(0, Math.floor(Math.min(...NX))),
        QX = Math.min(CX - 1, Math.ceil(Math.max(...NX))),
        TX = Math.max(0, Math.floor(Math.min(...eX))),
        uX = Math.min(CX - 1, Math.ceil(Math.max(...eX)));
      for (let jX = TX; jX <= uX; jX++)
        for (let fX = bX; fX <= QX; fX++) {
          const NX = fX + .5 - aX.x,
            eX = jX + .5 - aX.y,
            bX = (NX * AX.y - eX * AX.x) / GX,
            QX = (nX.x * eX - nX.y * NX) / GX;
          if (bX < -oX || bX > 1 + oX || QX < -oX || QX > 1 + oX) continue;
          const TX = jX * CX + fX;
          RX[TX] = 1;
          const uX = LX + Math.min(Math.max(bX, 0), 1) * (dX - LX),
            SX = cX + Math.min(Math.max(QX, 0), 1) * (hX - cX),
            zX = Math.min(iX.width - 1, Math.floor(uX * iX.width)),
            WX = 4 * (Math.min(iX.height - 1, Math.floor(SX * iX.height)) * iX.width + zX),
            ZX = iX.pixels[WX + 3] / 255;
          if (0 === ZX) continue;
          const JX = 4 * TX,
            pX = XX[JX + 3] / 255 * (1 - ZX),
            BX = ZX + pX;
          for (let RX = 0; RX < 3; RX++) XX[JX + RX] = (iX.pixels[WX + RX] * PX * ZX + XX[JX + RX] * pX) / BX;
          XX[JX + 3] = 255 * BX
        }
    }
    var LX = CX(37918);
    const cX = new Map,
      dX = new Map,
      hX = new Map,
      PX = new Map;

    function GX() {
      cX.clear(), dX.clear(), hX.clear(), PX.clear()
    }

    function NX(XX, RX, CX) {
      return `${RX}|${CX}|${XX}`
    }

    function eX(XX, RX, CX) {
      let fX = XX.get(RX);
      return void 0 === fX && (fX = CX().catch((CX => {
        throw XX.delete(RX), CX
      })), XX.set(RX, fX)), fX
    }

    function bX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return dX.get(NX(XX, RX, CX))
    }

    function QX(XX, RX, CX, fX) {
      const aX = NX(XX, RX, CX);
      return eX(cX, aX, (async () => {
        const nX = await uX(fX(XX), RX, CX);
        return dX.set(aX, nX), nX
      }))
    }

    function TX(XX, RX, CX, fX) {
      return eX(hX, NX(XX, RX, CX), (async () => {
        var aX;
        const nX = fX(XX);
        return null !== (aX = await (0, LX.d)(nX, RX, CX)) && void 0 !== aX ? aX : (await uX(nX, RX, CX)).toDataURL()
      }))
    }
    async function uX(XX, RX, CX) {
      let {
        top: oX,
        left: LX,
        right: cX,
        itemType: dX
      } = XX;
      const [hX, PX, GX] = await Promise.all([jX(oX), jX(LX), jX(cX)]), NX = function(XX, RX, CX, aX) {
        const nX = (0, fX.i)(CX, aX),
          AX = nX * fX.d.across,
          oX = nX * fX.d.down,
          LX = nX * fX.d.up,
          cX = Math.max(...RX.boxes.map((XX => XX[4]))),
          dX = CX / 2,
          hX = oX + (CX - oX - oX - cX * LX) / 2,
          PX = (XX, RX, CX) => ({
            x: dX + (XX - CX) * AX,
            y: hX - oX + (XX + CX) * oX + (cX - RX) * LX
          }),
          GX = (XX, CX, fX, aX, nX, AX) => ({
            origin: XX,
            across: {
              x: CX.x - XX.x,
              y: CX.y - XX.y
            },
            down: {
              x: fX.x - XX.x,
              y: fX.y - XX.y
            },
            texture: aX,
            rect: RX.cropFaces ? nX : [0, 0, 1, 1],
            shade: AX
          }),
          NX = new Uint8ClampedArray(CX * CX * 4),
          eX = new Uint8Array(CX * CX),
          bX = fX.g;
        for (const [fX, QX, TX, uX, jX, SX] of RX.boxes) {
          const RX = GX(PX(uX, jX, SX), PX(uX, jX, TX), PX(uX, QX, SX), XX.right, [1 - SX, 1 - jX, 1 - TX, 1 - QX], bX.right),
            aX = GX(PX(fX, jX, SX), PX(uX, jX, SX), PX(fX, QX, SX), XX.left, [fX, 1 - jX, uX, 1 - QX], bX.left),
            nX = GX(PX(fX, jX, TX), PX(uX, jX, TX), PX(fX, jX, SX), XX.top, [fX, TX, uX, SX], bX.top);
          for (const XX of [RX, aX, nX]) iX(NX, eX, CX, XX)
        }
        return (0, fX.m)(NX, CX, aX, (XX => 1 === eX[XX])), NX
      }({
        top: hX,
        left: PX,
        right: GX
      }, function(XX) {
        return "SlabBlock" === XX ? nX : "StairsBlock" === XX ? AX : aX
      }(dX), RX, CX), eX = document.createElement("canvas");
      eX.width = RX, eX.height = RX;
      const bX = eX.getContext("2d");
      if (!bX) throw new Error("Failed to get 2D context");
      return bX.putImageData(new ImageData(NX, RX, RX), 0, 0), eX
    }

    function jX(XX) {
      return eX(PX, XX, (async () => {
        const RX = await (0, LX.k)(XX),
          CX = document.createElement("canvas");
        CX.width = RX.width, CX.height = RX.height;
        const fX = CX.getContext("2d");
        if (!fX) throw new Error("Failed to get 2D context");
        return fX.drawImage(RX, 0, 0), {
          width: RX.width,
          height: RX.height,
          pixels: fX.getImageData(0, 0, RX.width, RX.height).data
        }
      }))
    }
  },
  37918: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => pX,
      e: () => BX,
      h: () => jX,
      k: () => TX,
      l: () => SX
    });
    var fX = CX(305),
      aX = CX(104);
    const nX = new(CX(37920).e)(new URL(CX.p + CX.u(3), CX.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var AX = CX(1837),
      oX = CX(2371);
    const iX = 1e4,
      LX = 3e4;
    let cX = null,
      dX = null,
      hX = null,
      PX = !1,
      GX = 0;
    const NX = new Map;
    let eX = null;
    const bX = new Map,
      QX = new Map;

    function TX(XX) {
      const RX = new Promise(((RX, CX) => {
        const fX = new Image;
        fX.crossOrigin = "anonymous", fX.fetchPriority = "high", fX.onload = () => {
          RX(fX)
        }, fX.onerror = () => {
          CX(new Error(`A block icon's texture did not load: ${XX.slice(0,100)}`))
        }, fX.src = XX
      }));
      return (0, oX.i)(RX)
    }

    function uX(XX) {
      var RX, CX;
      PX || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${XX}`), PX = !0, null === (RX = cX) || void 0 === RX || RX.terminate(), cX = null, dX = null, bX.clear(), QX.clear();
      for (const fX of NX.values()) fX(null);
      NX.clear(), null === (CX = eX) || void 0 === CX || CX()
    }

    function jX() {
      return null !== dX
    }

    function SX() {
      return hX ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === fX.d.ios_icon_worker_v1 && (0, aX.isWebKit)()) return;
        try {
          cX = await async function() {
            return await nX.ready(), nX.start()
          }()
        } catch (oX) {
          return void uX(`did not start (${String(oX)})`)
        }
        let XX = () => {};
        const RX = new Promise((RX => {
          XX = RX
        }));
        cX.onmessage = RX => {
          let {
            data: CX
          } = RX;
          if ("started" === CX.type) dX = cX, XX();
          else if ("failed" === CX.type) uX(`failed a draw (${CX.message})`);
          else {
            var fX, aX;
            null === (fX = NX.get(CX.id)) || void 0 === fX || fX(CX.url), NX.delete(CX.id), null === (aX = eX) || void 0 === aX || aX()
          }
        }, cX.onerror = RX => {
          RX.preventDefault(), uX(`stopped (${RX.message||"its script did not load or run"})`), XX()
        };
        const CX = `did not start in ${LX/1e3} s`;
        await (0, AX.j)(RX, LX, CX).catch((() => {
          uX(CX)
        }))
      }(), hX
    }

    function zX() {
      if (null !== eX || 0 === NX.size) return;
      const XX = new Promise((XX => {
          eX = XX
        })),
        RX = `did not answer in ${iX/1e3} s`;
      (0, AX.j)(XX, iX, RX).then((() => {
        eX = null, zX()
      }), (() => {
        eX = null, uX(RX)
      }))
    }

    function WX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      XX.postMessage(RX, CX)
    }

    function ZX(XX, RX, CX, fX) {
      let aX = RX.get(CX);
      return void 0 === aX && (aX = fX().then((async RX => {
        let {
          image: CX,
          request: fX
        } = RX;
        try {
          const RX = await createImageBitmap(CX);
          WX(XX, fX(RX), [RX])
        } catch (aX) {
          uX(`could not take an image (${String(aX)})`)
        }
      })), aX.catch((() => {
        RX.get(CX) === aX && RX.delete(CX)
      })), RX.set(CX, aX)), aX
    }
    async function JX(XX, RX) {
      SX();
      const CX = dX;
      if (null === CX) return null;
      if (await XX(CX), dX !== CX) return null;
      const fX = ++GX;
      return new Promise((XX => {
        NX.set(fX, XX), WX(CX, RX(fX)), zX()
      }))
    }

    function pX(XX, RX, CX) {
      return JX((RX => Promise.all([XX.top, XX.left, XX.right].map((XX => function(XX, RX) {
        return ZX(XX, bX, RX, (async () => ({
          image: await TX(RX),
          request: XX => ({
            type: "texture",
            url: RX,
            bitmap: XX
          })
        })))
      }(RX, XX))))), (fX => ({
        type: "draw",
        id: fX,
        ...XX,
        size: RX,
        outlineWidth: CX
      })))
    }

    function BX(XX, RX, CX, fX) {
      return JX((CX => function(XX, RX, CX) {
        return ZX(XX, QX, RX, (async () => {
          const {
            texture: XX,
            ...fX
          } = await CX();
          return {
            image: await TX(XX),
            request: XX => ({
              type: "model",
              name: RX,
              bitmap: XX,
              geometry: fX
            })
          }
        }))
      }(CX, XX, RX)), (RX => ({
        type: "drawModel",
        id: RX,
        name: XX,
        size: CX,
        outlineWidth: fX
      })))
    }
  },
  37910: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => fX,
      g: () => iX,
      i: () => AX,
      m: () => hX,
      q: () => LX
    });
    const fX = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      aX = .6,
      nX = {
        width: 2 * fX.across,
        height: 2 * fX.down + fX.up
      };

    function AX(XX, RX) {
      const CX = RX > 0 ? RX + 1 : 0,
        AX = XX * aX - RX / fX.across;
      return Math.max(0, Math.min(AX, (XX - 2 * CX) / nX.height))
    }
    const oX = [15, 15, 15],
      iX = {
        top: 1,
        left: .85,
        right: .7
      };

    function LX(XX, RX, CX, fX) {
      const {
        vertices: aX,
        uvs: oX,
        indices: iX,
        shades: LX
      } = XX, cX = function(XX, RX) {
        const CX = AX(XX, RX),
          fX = nX.width * CX,
          aX = nX.height * CX;
        return {
          left: (XX - fX) / 2,
          top: (XX - aX) / 2,
          width: fX,
          height: aX
        }
      }(CX, fX), dX = new Float32Array(aX.length);
      for (let nX = 0; nX < aX.length; nX += 3) dX[nX] = cX.left + aX[nX] * cX.width, dX[nX + 1] = cX.top + aX[nX + 1] * cX.height, dX[nX + 2] = aX[nX + 2];
      const PX = new Float32Array(CX * CX).fill(-1 / 0),
        GX = new Uint8ClampedArray(CX * CX * 4),
        NX = 255 * XX.alphaCutoff;
      for (let nX = 0; nX < iX.length; nX += 3) {
        const [XX, fX, aX] = [iX[nX], iX[nX + 1], iX[nX + 2]], [AX, cX, hX] = [3 * XX, 3 * fX, 3 * aX], [eX, bX, QX, TX, uX, jX] = [dX[AX], dX[AX + 1], dX[cX], dX[cX + 1], dX[hX], dX[hX + 1]], SX = (QX - eX) * (jX - bX) - (uX - eX) * (TX - bX);
        if (Math.abs(SX) < 1e-9) continue;
        const zX = LX[nX / 3],
          [WX, ZX, JX, pX, BX, VX] = [oX[2 * XX], oX[2 * XX + 1], oX[2 * fX], oX[2 * fX + 1], oX[2 * aX], oX[2 * aX + 1]],
          MX = Math.max(0, Math.floor(Math.min(eX, QX, uX))),
          UX = Math.min(CX - 1, Math.ceil(Math.max(eX, QX, uX))),
          FX = Math.max(0, Math.floor(Math.min(bX, TX, jX))),
          xX = Math.min(CX - 1, Math.ceil(Math.max(bX, TX, jX)));
        for (let nX = FX; nX <= xX; nX++)
          for (let XX = MX; XX <= UX; XX++) {
            const [fX, aX] = [XX + .5, nX + .5], oX = ((fX - eX) * (jX - bX) - (uX - eX) * (aX - bX)) / SX, iX = ((QX - eX) * (aX - bX) - (fX - eX) * (TX - bX)) / SX, LX = 1 - oX - iX;
            if (LX < 0 || oX < 0 || iX < 0) continue;
            const MX = LX * dX[AX + 2] + oX * dX[cX + 2] + iX * dX[hX + 2],
              UX = nX * CX + XX;
            if (MX <= PX[UX]) continue;
            const FX = Math.max(0, Math.min(RX.width - 1, Math.floor((LX * WX + oX * JX + iX * BX) * RX.width))),
              xX = 4 * (Math.max(0, Math.min(RX.height - 1, Math.floor((LX * ZX + oX * pX + iX * VX) * RX.height))) * RX.width + FX);
            RX.pixels[xX + 3] < NX || (PX[UX] = MX, GX[4 * UX] = RX.pixels[xX] * zX, GX[4 * UX + 1] = RX.pixels[xX + 1] * zX, GX[4 * UX + 2] = RX.pixels[xX + 2] * zX, GX[4 * UX + 3] = 255)
          }
      }
      return hX(GX, CX, fX), GX
    }
    let cX = NaN,
      dX = new Int32Array(0);

    function hX(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : RX => 0 !== XX[4 * RX + 3];
      const aX = new Uint8Array(RX * RX);
      for (let oX = 0; oX < RX * RX; oX++) aX[oX] = fX(oX) ? 1 : 0;
      const nX = (XX, CX) => XX >= 0 && CX >= 0 && XX < RX && CX < RX && 0 === aX[CX * RX + XX],
        AX = new Float32Array(RX * RX).fill(1 / 0),
        iX = function(XX) {
          if (XX !== cX) {
            const RX = Math.ceil(XX + 1),
              CX = [];
            for (let fX = -RX; fX <= RX; fX++)
              for (let aX = -RX; aX <= RX; aX++) {
                const RX = aX * aX + fX * fX;
                RX > 0 && RX < (XX + 1) ** 2 && CX.push(aX, fX, RX)
              }
            cX = XX, dX = Int32Array.from(CX)
          }
          return dX
        }(CX);
      for (let oX = 0; oX < RX; oX++)
        for (let XX = 0; XX < RX; XX++) {
          if (1 === aX[oX * RX + XX] && (nX(XX - 1, oX) || nX(XX + 1, oX) || nX(XX, oX - 1) || nX(XX, oX + 1)))
            for (let CX = 0; CX < iX.length; CX += 3) {
              const fX = XX + iX[CX],
                aX = oX + iX[CX + 1];
              if (fX >= 0 && aX >= 0 && fX < RX && aX < RX) {
                const XX = aX * RX + fX;
                AX[XX] = Math.min(AX[XX], iX[CX + 2])
              }
            }
        }
      for (let LX = 0; LX < RX * RX; LX++) 1 !== aX[LX] && AX[LX] !== 1 / 0 && (XX.set(oX, 4 * LX), XX[4 * LX + 3] = Math.round(255 * Math.min(1, CX + 1 - Math.sqrt(AX[LX]))))
    }
  },
  37920: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => aX
    });
    const fX = {
      wait: function(XX) {
        return new Promise((RX => {
          setTimeout(RX, XX)
        }))
      },
      stallMs: 2e4
    };
    class aX {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fX;
        this.url = XX, this.options = RX, this.timing = CX, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = XX
      }
      ready() {
        if (null === this.fetched) {
          const XX = new AbortController;
          this.fetchAbort = XX, this.fetched = this.fetchWithRetries(XX.signal).then((RX => (this.fetchAbort === XX && (this.fetchAbort = null), RX)))
        }
        return this.fetched
      }
      cancel() {
        null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
      }
      forgetFailedFetch() {
        this.fetched = null
      }
      get href() {
        return this.url.href
      }
      start() {
        return new Worker(this.scriptUrl, this.options)
      }
      async fetchWithRetries(XX) {
        for (let RX = 0;; RX++) {
          const CX = new URL(this.url);
          if (RX > 0 && CX.searchParams.set("cache-bust", `${Date.now()}-${RX}`), await this.fetchWhole(CX, XX)) return this.scriptUrl = CX, !0;
          if (RX >= 3 || XX.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** RX), XX.aborted) return !1
        }
      }
      async fetchWhole(XX, RX) {
        const CX = new AbortController;
        let fX;
        const aX = () => {
            clearTimeout(fX), fX = setTimeout((() => {
              CX.abort()
            }), this.timing.stallMs)
          },
          nX = () => {
            CX.abort()
          };
        RX.addEventListener("abort", nX, {
          once: !0
        }), aX();
        try {
          var AX;
          const RX = await fetch(XX, {
            signal: CX.signal
          });
          if (!RX.ok) return !1;
          const fX = null === (AX = RX.body) || void 0 === AX ? void 0 : AX.getReader();
          if (!fX) return !1;
          for (;;) {
            const {
              done: XX
            } = await fX.read();
            if (XX) return !0;
            aX()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(fX), RX.removeEventListener("abort", nX)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);