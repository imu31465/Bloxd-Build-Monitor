export const id = 2;
export const ids = [2];
export const modules = {
  37958: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      drawBlockIcon: () => qJ,
      drawBlockIconUrl: () => jJ,
      getDrawnBlockIcon: () => pJ,
      resetBlockIconDrawingForTests: () => CJ
    });
    var eJ = cJ(37963);
    const sJ = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      nJ = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      WJ = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const PJ = 1e-6;

    function xJ(JJ, ZJ, cJ, eJ) {
      let {
        origin: sJ,
        across: nJ,
        down: WJ,
        texture: xJ,
        rect: [FJ, iJ, hJ, SJ],
        shade: RJ
      } = eJ;
      const CJ = nJ.x * WJ.y - nJ.y * WJ.x;
      if (Math.abs(CJ) < 1e-9) return;
      const tJ = [sJ.x, sJ.x + nJ.x, sJ.x + WJ.x, sJ.x + nJ.x + WJ.x],
        gJ = [sJ.y, sJ.y + nJ.y, sJ.y + WJ.y, sJ.y + nJ.y + WJ.y],
        pJ = Math.max(0, Math.floor(Math.min(...tJ))),
        qJ = Math.min(cJ - 1, Math.ceil(Math.max(...tJ))),
        jJ = Math.max(0, Math.floor(Math.min(...gJ))),
        IJ = Math.min(cJ - 1, Math.ceil(Math.max(...gJ)));
      for (let wJ = jJ; wJ <= IJ; wJ++)
        for (let eJ = pJ; eJ <= qJ; eJ++) {
          const tJ = eJ + .5 - sJ.x,
            gJ = wJ + .5 - sJ.y,
            pJ = (tJ * WJ.y - gJ * WJ.x) / CJ,
            qJ = (nJ.x * gJ - nJ.y * tJ) / CJ;
          if (pJ < -PJ || pJ > 1 + PJ || qJ < -PJ || qJ > 1 + PJ) continue;
          const jJ = wJ * cJ + eJ;
          ZJ[jJ] = 1;
          const IJ = FJ + Math.min(Math.max(pJ, 0), 1) * (hJ - FJ),
            LJ = iJ + Math.min(Math.max(qJ, 0), 1) * (SJ - iJ),
            AJ = Math.min(xJ.width - 1, Math.floor(IJ * xJ.width)),
            bJ = 4 * (Math.min(xJ.height - 1, Math.floor(LJ * xJ.height)) * xJ.width + AJ),
            EJ = xJ.pixels[bJ + 3] / 255;
          if (0 === EJ) continue;
          const HJ = 4 * jJ,
            aJ = JJ[HJ + 3] / 255 * (1 - EJ),
            vJ = EJ + aJ;
          for (let ZJ = 0; ZJ < 3; ZJ++) JJ[HJ + ZJ] = (xJ.pixels[bJ + ZJ] * RJ * EJ + JJ[HJ + ZJ] * aJ) / vJ;
          JJ[HJ + 3] = 255 * vJ
        }
    }
    var FJ = cJ(37968);
    const iJ = new Map,
      hJ = new Map,
      SJ = new Map,
      RJ = new Map;

    function CJ() {
      iJ.clear(), hJ.clear(), SJ.clear(), RJ.clear()
    }

    function tJ(JJ, ZJ, cJ) {
      return `${ZJ}|${cJ}|${JJ}`
    }

    function gJ(JJ, ZJ, cJ) {
      let eJ = JJ.get(ZJ);
      return void 0 === eJ && (eJ = cJ().catch((cJ => {
        throw JJ.delete(ZJ), cJ
      })), JJ.set(ZJ, eJ)), eJ
    }

    function pJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return hJ.get(tJ(JJ, ZJ, cJ))
    }

    function qJ(JJ, ZJ, cJ, eJ) {
      const sJ = tJ(JJ, ZJ, cJ);
      return gJ(iJ, sJ, (async () => {
        const nJ = await IJ(eJ(JJ), ZJ, cJ);
        return hJ.set(sJ, nJ), nJ
      }))
    }

    function jJ(JJ, ZJ, cJ, eJ) {
      return gJ(SJ, tJ(JJ, ZJ, cJ), (async () => {
        var sJ;
        const nJ = eJ(JJ);
        return null !== (sJ = await (0, FJ.b)(nJ, ZJ, cJ)) && void 0 !== sJ ? sJ : (await IJ(nJ, ZJ, cJ)).toDataURL()
      }))
    }
    async function IJ(JJ, ZJ, cJ) {
      let {
        top: PJ,
        left: FJ,
        right: iJ,
        itemType: hJ
      } = JJ;
      const [SJ, RJ, CJ] = await Promise.all([wJ(PJ), wJ(FJ), wJ(iJ)]), tJ = function(JJ, ZJ, cJ, sJ) {
        const nJ = (0, eJ.h)(cJ, sJ),
          WJ = nJ * eJ.e.across,
          PJ = nJ * eJ.e.down,
          FJ = nJ * eJ.e.up,
          iJ = Math.max(...ZJ.boxes.map((JJ => JJ[4]))),
          hJ = cJ / 2,
          SJ = PJ + (cJ - PJ - PJ - iJ * FJ) / 2,
          RJ = (JJ, ZJ, cJ) => ({
            x: hJ + (JJ - cJ) * WJ,
            y: SJ - PJ + (JJ + cJ) * PJ + (iJ - ZJ) * FJ
          }),
          CJ = (JJ, cJ, eJ, sJ, nJ, WJ) => ({
            origin: JJ,
            across: {
              x: cJ.x - JJ.x,
              y: cJ.y - JJ.y
            },
            down: {
              x: eJ.x - JJ.x,
              y: eJ.y - JJ.y
            },
            texture: sJ,
            rect: ZJ.cropFaces ? nJ : [0, 0, 1, 1],
            shade: WJ
          }),
          tJ = new Uint8ClampedArray(cJ * cJ * 4),
          gJ = new Uint8Array(cJ * cJ),
          pJ = eJ.f;
        for (const [eJ, qJ, jJ, IJ, wJ, LJ] of ZJ.boxes) {
          const ZJ = CJ(RJ(IJ, wJ, LJ), RJ(IJ, wJ, jJ), RJ(IJ, qJ, LJ), JJ.right, [1 - LJ, 1 - wJ, 1 - jJ, 1 - qJ], pJ.right),
            sJ = CJ(RJ(eJ, wJ, LJ), RJ(IJ, wJ, LJ), RJ(eJ, qJ, LJ), JJ.left, [eJ, 1 - wJ, IJ, 1 - qJ], pJ.left),
            nJ = CJ(RJ(eJ, wJ, jJ), RJ(IJ, wJ, jJ), RJ(eJ, wJ, LJ), JJ.top, [eJ, jJ, IJ, LJ], pJ.top);
          for (const JJ of [ZJ, sJ, nJ]) xJ(tJ, gJ, cJ, JJ)
        }
        return (0, eJ.i)(tJ, cJ, sJ, (JJ => 1 === gJ[JJ])), tJ
      }({
        top: SJ,
        left: RJ,
        right: CJ
      }, function(JJ) {
        return "SlabBlock" === JJ ? nJ : "StairsBlock" === JJ ? WJ : sJ
      }(hJ), ZJ, cJ), gJ = document.createElement("canvas");
      gJ.width = ZJ, gJ.height = ZJ;
      const pJ = gJ.getContext("2d");
      if (!pJ) throw new Error("Failed to get 2D context");
      return pJ.putImageData(new ImageData(tJ, ZJ, ZJ), 0, 0), gJ
    }

    function wJ(JJ) {
      return gJ(RJ, JJ, (async () => {
        const ZJ = await (0, FJ.h)(JJ),
          cJ = document.createElement("canvas");
        cJ.width = ZJ.width, cJ.height = ZJ.height;
        const eJ = cJ.getContext("2d");
        if (!eJ) throw new Error("Failed to get 2D context");
        return eJ.drawImage(ZJ, 0, 0), {
          width: ZJ.width,
          height: ZJ.height,
          pixels: eJ.getImageData(0, 0, ZJ.width, ZJ.height).data
        }
      }))
    }
  },
  37968: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => aJ,
      c: () => vJ,
      g: () => wJ,
      h: () => jJ,
      i: () => LJ
    });
    var eJ = cJ(289),
      sJ = cJ(80);
    const nJ = new(cJ(37972).d)(new URL(cJ.p + cJ.u(3), cJ.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var WJ = cJ(1777),
      PJ = cJ(2318);
    const xJ = 1e4,
      FJ = 3e4;
    let iJ = null,
      hJ = null,
      SJ = null,
      RJ = !1,
      CJ = 0;
    const tJ = new Map;
    let gJ = null;
    const pJ = new Map,
      qJ = new Map;

    function jJ(JJ) {
      const ZJ = new Promise(((ZJ, cJ) => {
        const eJ = new Image;
        eJ.crossOrigin = "anonymous", eJ.fetchPriority = "high", eJ.onload = () => {
          ZJ(eJ)
        }, eJ.onerror = () => {
          cJ(new Error(`A block icon's texture did not load: ${JJ.slice(0,100)}`))
        }, eJ.src = JJ
      }));
      return (0, PJ.e)(ZJ)
    }

    function IJ(JJ) {
      var ZJ, cJ;
      RJ || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${JJ}`), RJ = !0, null === (ZJ = iJ) || void 0 === ZJ || ZJ.terminate(), iJ = null, hJ = null, pJ.clear(), qJ.clear();
      for (const eJ of tJ.values()) eJ(null);
      tJ.clear(), null === (cJ = gJ) || void 0 === cJ || cJ()
    }

    function wJ() {
      return null !== hJ
    }

    function LJ() {
      return SJ ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === eJ.e.ios_icon_worker_v1 && (0, sJ.isWebKit)()) return;
        try {
          iJ = await async function() {
            return await nJ.ready(), nJ.start()
          }()
        } catch (PJ) {
          return void IJ(`did not start (${String(PJ)})`)
        }
        let JJ = () => {};
        const ZJ = new Promise((ZJ => {
          JJ = ZJ
        }));
        iJ.onmessage = ZJ => {
          let {
            data: cJ
          } = ZJ;
          if ("started" === cJ.type) hJ = iJ, JJ();
          else if ("failed" === cJ.type) IJ(`failed a draw (${cJ.message})`);
          else {
            var eJ, sJ;
            null === (eJ = tJ.get(cJ.id)) || void 0 === eJ || eJ(cJ.url), tJ.delete(cJ.id), null === (sJ = gJ) || void 0 === sJ || sJ()
          }
        }, iJ.onerror = ZJ => {
          ZJ.preventDefault(), IJ(`stopped (${ZJ.message||"its script did not load or run"})`), JJ()
        };
        const cJ = `did not start in ${FJ/1e3} s`;
        await (0, WJ.f)(ZJ, FJ, cJ).catch((() => {
          IJ(cJ)
        }))
      }(), SJ
    }

    function AJ() {
      if (null !== gJ || 0 === tJ.size) return;
      const JJ = new Promise((JJ => {
          gJ = JJ
        })),
        ZJ = `did not answer in ${xJ/1e3} s`;
      (0, WJ.f)(JJ, xJ, ZJ).then((() => {
        gJ = null, AJ()
      }), (() => {
        gJ = null, IJ(ZJ)
      }))
    }

    function bJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      JJ.postMessage(ZJ, cJ)
    }

    function EJ(JJ, ZJ, cJ, eJ) {
      let sJ = ZJ.get(cJ);
      return void 0 === sJ && (sJ = eJ().then((async ZJ => {
        let {
          image: cJ,
          request: eJ
        } = ZJ;
        try {
          const ZJ = await createImageBitmap(cJ);
          bJ(JJ, eJ(ZJ), [ZJ])
        } catch (sJ) {
          IJ(`could not take an image (${String(sJ)})`)
        }
      })), sJ.catch((() => {
        ZJ.get(cJ) === sJ && ZJ.delete(cJ)
      })), ZJ.set(cJ, sJ)), sJ
    }
    async function HJ(JJ, ZJ) {
      LJ();
      const cJ = hJ;
      if (null === cJ) return null;
      if (await JJ(cJ), hJ !== cJ) return null;
      const eJ = ++CJ;
      return new Promise((JJ => {
        tJ.set(eJ, JJ), bJ(cJ, ZJ(eJ)), AJ()
      }))
    }

    function aJ(JJ, ZJ, cJ) {
      return HJ((ZJ => Promise.all([JJ.top, JJ.left, JJ.right].map((JJ => function(JJ, ZJ) {
        return EJ(JJ, pJ, ZJ, (async () => ({
          image: await jJ(ZJ),
          request: JJ => ({
            type: "texture",
            url: ZJ,
            bitmap: JJ
          })
        })))
      }(ZJ, JJ))))), (eJ => ({
        type: "draw",
        id: eJ,
        ...JJ,
        size: ZJ,
        outlineWidth: cJ
      })))
    }

    function vJ(JJ, ZJ, cJ, eJ) {
      return HJ((cJ => function(JJ, ZJ, cJ) {
        return EJ(JJ, qJ, ZJ, (async () => {
          const {
            texture: JJ,
            ...eJ
          } = await cJ();
          return {
            image: await jJ(JJ),
            request: JJ => ({
              type: "model",
              name: ZJ,
              bitmap: JJ,
              geometry: eJ
            })
          }
        }))
      }(cJ, JJ, ZJ)), (ZJ => ({
        type: "drawModel",
        id: ZJ,
        name: JJ,
        size: cJ,
        outlineWidth: eJ
      })))
    }
  },
  37963: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ,
      f: () => xJ,
      h: () => WJ,
      i: () => SJ,
      j: () => FJ
    });
    const eJ = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      sJ = .6,
      nJ = {
        width: 2 * eJ.across,
        height: 2 * eJ.down + eJ.up
      };

    function WJ(JJ, ZJ) {
      const cJ = ZJ > 0 ? ZJ + 1 : 0,
        WJ = JJ * sJ - ZJ / eJ.across;
      return Math.max(0, Math.min(WJ, (JJ - 2 * cJ) / nJ.height))
    }
    const PJ = [15, 15, 15],
      xJ = {
        top: 1,
        left: .85,
        right: .7
      };

    function FJ(JJ, ZJ, cJ, eJ) {
      const {
        vertices: sJ,
        uvs: PJ,
        indices: xJ,
        shades: FJ
      } = JJ, iJ = function(JJ, ZJ) {
        const cJ = WJ(JJ, ZJ),
          eJ = nJ.width * cJ,
          sJ = nJ.height * cJ;
        return {
          left: (JJ - eJ) / 2,
          top: (JJ - sJ) / 2,
          width: eJ,
          height: sJ
        }
      }(cJ, eJ), hJ = new Float32Array(sJ.length);
      for (let nJ = 0; nJ < sJ.length; nJ += 3) hJ[nJ] = iJ.left + sJ[nJ] * iJ.width, hJ[nJ + 1] = iJ.top + sJ[nJ + 1] * iJ.height, hJ[nJ + 2] = sJ[nJ + 2];
      const RJ = new Float32Array(cJ * cJ).fill(-1 / 0),
        CJ = new Uint8ClampedArray(cJ * cJ * 4),
        tJ = 255 * JJ.alphaCutoff;
      for (let nJ = 0; nJ < xJ.length; nJ += 3) {
        const [JJ, eJ, sJ] = [xJ[nJ], xJ[nJ + 1], xJ[nJ + 2]], [WJ, iJ, SJ] = [3 * JJ, 3 * eJ, 3 * sJ], [gJ, pJ, qJ, jJ, IJ, wJ] = [hJ[WJ], hJ[WJ + 1], hJ[iJ], hJ[iJ + 1], hJ[SJ], hJ[SJ + 1]], LJ = (qJ - gJ) * (wJ - pJ) - (IJ - gJ) * (jJ - pJ);
        if (Math.abs(LJ) < 1e-9) continue;
        const AJ = FJ[nJ / 3],
          [bJ, EJ, HJ, aJ, vJ, zJ] = [PJ[2 * JJ], PJ[2 * JJ + 1], PJ[2 * eJ], PJ[2 * eJ + 1], PJ[2 * sJ], PJ[2 * sJ + 1]],
          QJ = Math.max(0, Math.floor(Math.min(gJ, qJ, IJ))),
          VJ = Math.min(cJ - 1, Math.ceil(Math.max(gJ, qJ, IJ))),
          GJ = Math.max(0, Math.floor(Math.min(pJ, jJ, wJ))),
          kJ = Math.min(cJ - 1, Math.ceil(Math.max(pJ, jJ, wJ)));
        for (let nJ = GJ; nJ <= kJ; nJ++)
          for (let JJ = QJ; JJ <= VJ; JJ++) {
            const [eJ, sJ] = [JJ + .5, nJ + .5], PJ = ((eJ - gJ) * (wJ - pJ) - (IJ - gJ) * (sJ - pJ)) / LJ, xJ = ((qJ - gJ) * (sJ - pJ) - (eJ - gJ) * (jJ - pJ)) / LJ, FJ = 1 - PJ - xJ;
            if (FJ < 0 || PJ < 0 || xJ < 0) continue;
            const QJ = FJ * hJ[WJ + 2] + PJ * hJ[iJ + 2] + xJ * hJ[SJ + 2],
              VJ = nJ * cJ + JJ;
            if (QJ <= RJ[VJ]) continue;
            const GJ = Math.max(0, Math.min(ZJ.width - 1, Math.floor((FJ * bJ + PJ * HJ + xJ * vJ) * ZJ.width))),
              kJ = 4 * (Math.max(0, Math.min(ZJ.height - 1, Math.floor((FJ * EJ + PJ * aJ + xJ * zJ) * ZJ.height))) * ZJ.width + GJ);
            ZJ.pixels[kJ + 3] < tJ || (RJ[VJ] = QJ, CJ[4 * VJ] = ZJ.pixels[kJ] * AJ, CJ[4 * VJ + 1] = ZJ.pixels[kJ + 1] * AJ, CJ[4 * VJ + 2] = ZJ.pixels[kJ + 2] * AJ, CJ[4 * VJ + 3] = 255)
          }
      }
      return SJ(CJ, cJ, eJ), CJ
    }
    let iJ = NaN,
      hJ = new Int32Array(0);

    function SJ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ZJ => 0 !== JJ[4 * ZJ + 3];
      const sJ = new Uint8Array(ZJ * ZJ);
      for (let PJ = 0; PJ < ZJ * ZJ; PJ++) sJ[PJ] = eJ(PJ) ? 1 : 0;
      const nJ = (JJ, cJ) => JJ >= 0 && cJ >= 0 && JJ < ZJ && cJ < ZJ && 0 === sJ[cJ * ZJ + JJ],
        WJ = new Float32Array(ZJ * ZJ).fill(1 / 0),
        xJ = function(JJ) {
          if (JJ !== iJ) {
            const ZJ = Math.ceil(JJ + 1),
              cJ = [];
            for (let eJ = -ZJ; eJ <= ZJ; eJ++)
              for (let sJ = -ZJ; sJ <= ZJ; sJ++) {
                const ZJ = sJ * sJ + eJ * eJ;
                ZJ > 0 && ZJ < (JJ + 1) ** 2 && cJ.push(sJ, eJ, ZJ)
              }
            iJ = JJ, hJ = Int32Array.from(cJ)
          }
          return hJ
        }(cJ);
      for (let PJ = 0; PJ < ZJ; PJ++)
        for (let JJ = 0; JJ < ZJ; JJ++) {
          if (1 === sJ[PJ * ZJ + JJ] && (nJ(JJ - 1, PJ) || nJ(JJ + 1, PJ) || nJ(JJ, PJ - 1) || nJ(JJ, PJ + 1)))
            for (let cJ = 0; cJ < xJ.length; cJ += 3) {
              const eJ = JJ + xJ[cJ],
                sJ = PJ + xJ[cJ + 1];
              if (eJ >= 0 && sJ >= 0 && eJ < ZJ && sJ < ZJ) {
                const JJ = sJ * ZJ + eJ;
                WJ[JJ] = Math.min(WJ[JJ], xJ[cJ + 2])
              }
            }
        }
      for (let FJ = 0; FJ < ZJ * ZJ; FJ++) 1 !== sJ[FJ] && WJ[FJ] !== 1 / 0 && (JJ.set(PJ, 4 * FJ), JJ[4 * FJ + 3] = Math.round(255 * Math.min(1, cJ + 1 - Math.sqrt(WJ[FJ]))))
    }
  },
  37972: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => sJ
    });
    const eJ = {
      wait: function(JJ) {
        return new Promise((ZJ => {
          setTimeout(ZJ, JJ)
        }))
      },
      stallMs: 2e4
    };
    class sJ {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eJ;
        this.url = JJ, this.options = ZJ, this.timing = cJ, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = JJ
      }
      ready() {
        if (null === this.fetched) {
          const JJ = new AbortController;
          this.fetchAbort = JJ, this.fetched = this.fetchWithRetries(JJ.signal).then((ZJ => (this.fetchAbort === JJ && (this.fetchAbort = null), ZJ)))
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
      async fetchWithRetries(JJ) {
        for (let ZJ = 0;; ZJ++) {
          const cJ = new URL(this.url);
          if (ZJ > 0 && cJ.searchParams.set("cache-bust", `${Date.now()}-${ZJ}`), await this.fetchWhole(cJ, JJ)) return this.scriptUrl = cJ, !0;
          if (ZJ >= 3 || JJ.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** ZJ), JJ.aborted) return !1
        }
      }
      async fetchWhole(JJ, ZJ) {
        const cJ = new AbortController;
        let eJ;
        const sJ = () => {
            clearTimeout(eJ), eJ = setTimeout((() => {
              cJ.abort()
            }), this.timing.stallMs)
          },
          nJ = () => {
            cJ.abort()
          };
        ZJ.addEventListener("abort", nJ, {
          once: !0
        }), sJ();
        try {
          var WJ;
          const ZJ = await fetch(JJ, {
            signal: cJ.signal
          });
          if (!ZJ.ok) return !1;
          const eJ = null === (WJ = ZJ.body) || void 0 === WJ ? void 0 : WJ.getReader();
          if (!eJ) return !1;
          for (;;) {
            const {
              done: JJ
            } = await eJ.read();
            if (JJ) return !0;
            sJ()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(eJ), ZJ.removeEventListener("abort", nJ)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);