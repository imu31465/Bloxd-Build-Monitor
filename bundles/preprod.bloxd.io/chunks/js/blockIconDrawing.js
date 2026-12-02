export const id = 2;
export const ids = [2];
export const modules = {
  39286: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      drawBlockIcon: () => sV,
      drawBlockIconUrl: () => YV,
      getDrawnBlockIcon: () => eV,
      resetBlockIconDrawingForTests: () => TV
    });
    var tV = PV(39291);
    const pV = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      fV = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      IV = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const SV = 1e-6;

    function gV(VV, XV, PV, tV) {
      let {
        origin: pV,
        across: fV,
        down: IV,
        texture: gV,
        rect: [jV, ZV, cV, bV],
        shade: kV
      } = tV;
      const LV = fV.x * IV.y - fV.y * IV.x;
      if (Math.abs(LV) < 1e-9) return;
      const TV = [pV.x, pV.x + fV.x, pV.x + IV.x, pV.x + fV.x + IV.x],
        wV = [pV.y, pV.y + fV.y, pV.y + IV.y, pV.y + fV.y + IV.y],
        nV = Math.max(0, Math.floor(Math.min(...TV))),
        eV = Math.min(PV - 1, Math.ceil(Math.max(...TV))),
        sV = Math.max(0, Math.floor(Math.min(...wV))),
        YV = Math.min(PV - 1, Math.ceil(Math.max(...wV)));
      for (let UV = sV; UV <= YV; UV++)
        for (let tV = nV; tV <= eV; tV++) {
          const TV = tV + .5 - pV.x,
            wV = UV + .5 - pV.y,
            nV = (TV * IV.y - wV * IV.x) / LV,
            eV = (fV.x * wV - fV.y * TV) / LV;
          if (nV < -SV || nV > 1 + SV || eV < -SV || eV > 1 + SV) continue;
          const sV = UV * PV + tV;
          XV[sV] = 1;
          const YV = jV + Math.min(Math.max(nV, 0), 1) * (cV - jV),
            CV = ZV + Math.min(Math.max(eV, 0), 1) * (bV - ZV),
            lV = Math.min(gV.width - 1, Math.floor(YV * gV.width)),
            EV = 4 * (Math.min(gV.height - 1, Math.floor(CV * gV.height)) * gV.width + lV),
            OV = gV.pixels[EV + 3] / 255;
          if (0 === OV) continue;
          const FV = 4 * sV,
            KV = VV[FV + 3] / 255 * (1 - OV),
            rV = OV + KV;
          for (let XV = 0; XV < 3; XV++) VV[FV + XV] = (gV.pixels[EV + XV] * kV * OV + VV[FV + XV] * KV) / rV;
          VV[FV + 3] = 255 * rV
        }
    }
    var jV = PV(39297),
      ZV = PV(36275);
    const cV = new Map,
      bV = new Map,
      kV = new Map,
      LV = new Map;

    function TV() {
      cV.clear(), bV.clear(), kV.clear(), LV.clear()
    }

    function wV(VV, XV, PV) {
      return `${XV}|${PV}|${VV}`
    }

    function nV(VV, XV, PV) {
      let tV = VV.get(XV);
      return void 0 === tV && (tV = PV().catch((PV => {
        throw VV.delete(XV), PV
      })), VV.set(XV, tV)), tV
    }

    function eV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return bV.get(wV(VV, XV, PV))
    }

    function sV(VV, XV, PV, tV) {
      const pV = wV(VV, XV, PV);
      return nV(cV, pV, (async () => {
        const fV = await UV(tV(VV), XV, PV);
        return bV.set(pV, fV), fV
      }))
    }

    function YV(VV, XV, PV, tV) {
      return nV(kV, wV(VV, XV, PV), (async () => {
        const pV = tV(VV),
          fV = await (0, jV.e)(pV, XV, PV);
        if (null !== fV) return fV;
        const IV = await UV(pV, XV, PV);
        return (0, ZV.p)("encodeMs", (() => IV.toDataURL()))
      }))
    }
    async function UV(VV, XV, PV) {
      let {
        top: SV,
        left: jV,
        right: cV,
        itemType: bV
      } = VV;
      const [kV, LV, TV] = await Promise.all([CV(SV), CV(jV), CV(cV)]);
      return (0, ZV.k)(!1), (0, ZV.p)("rasterMs", (() => {
        const VV = function(VV, XV, PV, pV) {
            const fV = (0, tV.m)(PV, pV),
              IV = fV * tV.e.across,
              SV = fV * tV.e.down,
              jV = fV * tV.e.up,
              ZV = Math.max(...XV.boxes.map((VV => VV[4]))),
              cV = PV / 2,
              bV = SV + (PV - SV - SV - ZV * jV) / 2,
              kV = (VV, XV, PV) => ({
                x: cV + (VV - PV) * IV,
                y: bV - SV + (VV + PV) * SV + (ZV - XV) * jV
              }),
              LV = (VV, PV, tV, pV, fV, IV) => ({
                origin: VV,
                across: {
                  x: PV.x - VV.x,
                  y: PV.y - VV.y
                },
                down: {
                  x: tV.x - VV.x,
                  y: tV.y - VV.y
                },
                texture: pV,
                rect: XV.cropFaces ? fV : [0, 0, 1, 1],
                shade: IV
              }),
              TV = new Uint8ClampedArray(PV * PV * 4),
              wV = new Uint8Array(PV * PV),
              nV = tV.i;
            for (const [tV, eV, sV, YV, UV, CV] of XV.boxes) {
              const XV = LV(kV(YV, UV, CV), kV(YV, UV, sV), kV(YV, eV, CV), VV.right, [1 - CV, 1 - UV, 1 - sV, 1 - eV], nV.right),
                pV = LV(kV(tV, UV, CV), kV(YV, UV, CV), kV(tV, eV, CV), VV.left, [tV, 1 - UV, YV, 1 - eV], nV.left),
                fV = LV(kV(tV, UV, sV), kV(YV, UV, sV), kV(tV, UV, CV), VV.top, [tV, sV, YV, CV], nV.top);
              for (const VV of [XV, pV, fV]) gV(TV, wV, PV, VV)
            }
            return (0, tV.q)(TV, PV, pV, (VV => 1 === wV[VV])), TV
          }({
            top: kV,
            left: LV,
            right: TV
          }, function(VV) {
            return "SlabBlock" === VV ? fV : "StairsBlock" === VV ? IV : pV
          }(bV), XV, PV),
          SV = document.createElement("canvas");
        SV.width = XV, SV.height = XV;
        const jV = SV.getContext("2d", {
          willReadFrequently: !0
        });
        if (!jV) throw new Error("Failed to get 2D context");
        return jV.putImageData(new ImageData(VV, XV, XV), 0, 0), SV
      }))
    }

    function CV(VV) {
      return nV(LV, VV, (async () => {
        const XV = await (0, jV.m)(VV);
        return (0, ZV.p)("textureMs", (() => {
          const VV = document.createElement("canvas");
          VV.width = XV.width, VV.height = XV.height;
          const PV = VV.getContext("2d", {
            willReadFrequently: !0
          });
          if (!PV) throw new Error("Failed to get 2D context");
          return PV.drawImage(XV, 0, 0), {
            width: XV.width,
            height: XV.height,
            pixels: PV.getImageData(0, 0, XV.width, XV.height).data
          }
        }))
      }))
    }
  },
  36275: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => LV,
      f: () => kV,
      g: () => ZV,
      j: () => cV,
      k: () => gV,
      n: () => jV,
      p: () => SV
    });
    var tV = PV(4265),
      pV = PV(32);
    const fV = {
      pageDraws: 0,
      modelPageDraws: 0,
      textureMs: 0,
      rasterMs: 0,
      encodeMs: 0,
      modelMs: 0,
      maxMs: 0,
      workerDraws: 0,
      workerAskedMs: -1,
      workerStartedMs: -1
    };

    function IV() {
      return (0, tV.o)("frame")
    }

    function SV(VV, XV) {
      if (!IV()) return XV();
      const PV = performance.now();
      try {
        return XV()
      } finally {
        const XV = performance.now() - PV;
        fV[VV] += XV, fV.maxMs = Math.max(fV.maxMs, XV)
      }
    }

    function gV(VV) {
      IV() && (VV ? fV.modelPageDraws++ : fV.pageDraws++)
    }

    function jV() {
      IV() && fV.workerDraws++
    }

    function ZV() {
      IV() && fV.workerAskedMs < 0 && (fV.workerAskedMs = performance.now())
    }

    function cV() {
      IV() && fV.workerStartedMs < 0 && (fV.workerStartedMs = performance.now())
    }
    let bV = null;

    function kV() {
      return bV
    }

    function LV() {
      return {
        ...fV
      }
    }
    pV.j.subscribe("gameJoined", (() => {
      IV() && (fV.maxMs = 0, bV = {
        atJoin: LV(),
        joinedMs: performance.now()
      })
    }))
  },
  39297: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => rV,
      i: () => WV,
      l: () => CV,
      m: () => YV,
      o: () => lV
    });
    var tV = PV(306),
      pV = PV(112);
    const fV = new(PV(38920).b)(new URL(PV.p + PV.u(3), PV.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var IV = PV(873),
      SV = PV(2627),
      gV = PV(36275);
    const jV = 1e4,
      ZV = 3e4;
    let cV = null,
      bV = null,
      kV = null,
      LV = !1,
      TV = 0;
    const wV = new Map;
    let nV = null;
    const eV = new Map,
      sV = new Map;

    function YV(VV) {
      const XV = new Promise(((XV, PV) => {
        const tV = new Image;
        tV.crossOrigin = "anonymous", tV.fetchPriority = "high", tV.onload = () => {
          XV(tV)
        }, tV.onerror = () => {
          PV(new Error(`A block icon's texture did not load: ${VV.slice(0,100)}`))
        }, tV.src = VV
      }));
      return (0, SV.e)(XV)
    }

    function UV(VV) {
      var XV, PV;
      LV || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${VV}`), LV = !0, null === (XV = cV) || void 0 === XV || XV.terminate(), cV = null, bV = null, eV.clear(), sV.clear();
      for (const tV of wV.values()) tV(null);
      wV.clear(), null === (PV = nV) || void 0 === PV || PV()
    }

    function CV() {
      return null !== bV
    }

    function lV() {
      return (0, gV.g)(), kV ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === tV.d.ios_icon_worker_v1 && (0, pV.isWebKit)()) return;
        try {
          cV = await async function() {
            return await fV.ready(), fV.start()
          }()
        } catch (SV) {
          return void UV(`did not start (${String(SV)})`)
        }
        let VV = () => {};
        const XV = new Promise((XV => {
          VV = XV
        }));
        cV.onmessage = XV => {
          let {
            data: PV
          } = XV;
          if ("started" === PV.type) bV = cV, (0, gV.j)(), VV();
          else if ("failed" === PV.type) UV(`failed a draw (${PV.message})`);
          else {
            var tV;
            const VV = wV.get(PV.id);
            VV && ((0, gV.n)(), VV(PV.url), wV.delete(PV.id)), null === (tV = nV) || void 0 === tV || tV()
          }
        }, cV.onerror = XV => {
          XV.preventDefault(), UV(`stopped (${XV.message||"its script did not load or run"})`), VV()
        };
        const PV = `did not start in ${ZV/1e3} s`;
        await (0, IV.i)(XV, ZV, PV).catch((() => {
          UV(PV)
        }))
      }(), kV
    }

    function EV() {
      if (null !== nV || 0 === wV.size) return;
      const VV = new Promise((VV => {
          nV = VV
        })),
        XV = `did not answer in ${jV/1e3} s`;
      (0, IV.i)(VV, jV, XV).then((() => {
        nV = null, EV()
      }), (() => {
        nV = null, UV(XV)
      }))
    }

    function OV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      VV.postMessage(XV, PV)
    }

    function FV(VV, XV, PV, tV) {
      let pV = XV.get(PV);
      return void 0 === pV && (pV = tV().then((async XV => {
        let {
          image: PV,
          request: tV
        } = XV;
        try {
          const XV = await createImageBitmap(PV);
          OV(VV, tV(XV), [XV])
        } catch (pV) {
          UV(`could not take an image (${String(pV)})`)
        }
      })), pV.catch((() => {
        XV.get(PV) === pV && XV.delete(PV)
      })), XV.set(PV, pV)), pV
    }
    async function KV(VV, XV) {
      lV();
      const PV = bV;
      if (null === PV) return null;
      if (await VV(PV), bV !== PV) return null;
      const tV = ++TV;
      return new Promise((VV => {
        wV.set(tV, VV), OV(PV, XV(tV)), EV()
      }))
    }

    function rV(VV, XV, PV) {
      return KV((XV => Promise.all([VV.top, VV.left, VV.right].map((VV => function(VV, XV) {
        return FV(VV, eV, XV, (async () => ({
          image: await YV(XV),
          request: VV => ({
            type: "texture",
            url: XV,
            bitmap: VV
          })
        })))
      }(XV, VV))))), (tV => ({
        type: "draw",
        id: tV,
        ...VV,
        size: XV,
        outlineWidth: PV
      })))
    }

    function WV(VV, XV, PV, tV) {
      return KV((PV => function(VV, XV, PV) {
        return FV(VV, sV, XV, (async () => {
          const {
            texture: VV,
            ...tV
          } = await PV();
          return {
            image: await YV(VV),
            request: VV => ({
              type: "model",
              name: XV,
              bitmap: VV,
              geometry: tV
            })
          }
        }))
      }(PV, VV, XV)), (XV => ({
        type: "drawModel",
        id: XV,
        name: VV,
        size: PV,
        outlineWidth: tV
      })))
    }
  },
  39291: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => tV,
      i: () => gV,
      m: () => IV,
      q: () => bV,
      r: () => jV
    });
    const tV = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      pV = .6,
      fV = {
        width: 2 * tV.across,
        height: 2 * tV.down + tV.up
      };

    function IV(VV, XV) {
      const PV = XV > 0 ? XV + 1 : 0,
        IV = VV * pV - XV / tV.across;
      return Math.max(0, Math.min(IV, (VV - 2 * PV) / fV.height))
    }
    const SV = [15, 15, 15],
      gV = {
        top: 1,
        left: .85,
        right: .7
      };

    function jV(VV, XV, PV, tV) {
      const {
        vertices: pV,
        uvs: SV,
        indices: gV,
        shades: jV
      } = VV, ZV = function(VV, XV) {
        const PV = IV(VV, XV),
          tV = fV.width * PV,
          pV = fV.height * PV;
        return {
          left: (VV - tV) / 2,
          top: (VV - pV) / 2,
          width: tV,
          height: pV
        }
      }(PV, tV), cV = new Float32Array(pV.length);
      for (let fV = 0; fV < pV.length; fV += 3) cV[fV] = ZV.left + pV[fV] * ZV.width, cV[fV + 1] = ZV.top + pV[fV + 1] * ZV.height, cV[fV + 2] = pV[fV + 2];
      const kV = new Float32Array(PV * PV).fill(-1 / 0),
        LV = new Uint8ClampedArray(PV * PV * 4),
        TV = 255 * VV.alphaCutoff;
      for (let fV = 0; fV < gV.length; fV += 3) {
        const [VV, tV, pV] = [gV[fV], gV[fV + 1], gV[fV + 2]], [IV, ZV, bV] = [3 * VV, 3 * tV, 3 * pV], [wV, nV, eV, sV, YV, UV] = [cV[IV], cV[IV + 1], cV[ZV], cV[ZV + 1], cV[bV], cV[bV + 1]], CV = (eV - wV) * (UV - nV) - (YV - wV) * (sV - nV);
        if (Math.abs(CV) < 1e-9) continue;
        const lV = jV[fV / 3],
          [EV, OV, FV, KV, rV, WV] = [SV[2 * VV], SV[2 * VV + 1], SV[2 * tV], SV[2 * tV + 1], SV[2 * pV], SV[2 * pV + 1]],
          dV = Math.max(0, Math.floor(Math.min(wV, eV, YV))),
          aV = Math.min(PV - 1, Math.ceil(Math.max(wV, eV, YV))),
          iV = Math.max(0, Math.floor(Math.min(nV, sV, UV))),
          zV = Math.min(PV - 1, Math.ceil(Math.max(nV, sV, UV)));
        for (let fV = iV; fV <= zV; fV++)
          for (let VV = dV; VV <= aV; VV++) {
            const [tV, pV] = [VV + .5, fV + .5], SV = ((tV - wV) * (UV - nV) - (YV - wV) * (pV - nV)) / CV, gV = ((eV - wV) * (pV - nV) - (tV - wV) * (sV - nV)) / CV, jV = 1 - SV - gV;
            if (jV < 0 || SV < 0 || gV < 0) continue;
            const dV = jV * cV[IV + 2] + SV * cV[ZV + 2] + gV * cV[bV + 2],
              aV = fV * PV + VV;
            if (dV <= kV[aV]) continue;
            const iV = Math.max(0, Math.min(XV.width - 1, Math.floor((jV * EV + SV * FV + gV * rV) * XV.width))),
              zV = 4 * (Math.max(0, Math.min(XV.height - 1, Math.floor((jV * OV + SV * KV + gV * WV) * XV.height))) * XV.width + iV);
            XV.pixels[zV + 3] < TV || (kV[aV] = dV, LV[4 * aV] = XV.pixels[zV] * lV, LV[4 * aV + 1] = XV.pixels[zV + 1] * lV, LV[4 * aV + 2] = XV.pixels[zV + 2] * lV, LV[4 * aV + 3] = 255)
          }
      }
      return bV(LV, PV, tV), LV
    }
    let ZV = NaN,
      cV = new Int32Array(0);

    function bV(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : XV => 0 !== VV[4 * XV + 3];
      const pV = new Uint8Array(XV * XV);
      for (let SV = 0; SV < XV * XV; SV++) pV[SV] = tV(SV) ? 1 : 0;
      const fV = (VV, PV) => VV >= 0 && PV >= 0 && VV < XV && PV < XV && 0 === pV[PV * XV + VV],
        IV = new Float32Array(XV * XV).fill(1 / 0),
        gV = function(VV) {
          if (VV !== ZV) {
            const XV = Math.ceil(VV + 1),
              PV = [];
            for (let tV = -XV; tV <= XV; tV++)
              for (let pV = -XV; pV <= XV; pV++) {
                const XV = pV * pV + tV * tV;
                XV > 0 && XV < (VV + 1) ** 2 && PV.push(pV, tV, XV)
              }
            ZV = VV, cV = Int32Array.from(PV)
          }
          return cV
        }(PV);
      for (let SV = 0; SV < XV; SV++)
        for (let VV = 0; VV < XV; VV++) {
          if (1 === pV[SV * XV + VV] && (fV(VV - 1, SV) || fV(VV + 1, SV) || fV(VV, SV - 1) || fV(VV, SV + 1)))
            for (let PV = 0; PV < gV.length; PV += 3) {
              const tV = VV + gV[PV],
                pV = SV + gV[PV + 1];
              if (tV >= 0 && pV >= 0 && tV < XV && pV < XV) {
                const VV = pV * XV + tV;
                IV[VV] = Math.min(IV[VV], gV[PV + 2])
              }
            }
        }
      for (let jV = 0; jV < XV * XV; jV++) 1 !== pV[jV] && IV[jV] !== 1 / 0 && (VV.set(SV, 4 * jV), VV[4 * jV + 3] = Math.round(255 * Math.min(1, PV + 1 - Math.sqrt(IV[jV]))))
    }
  },
  38920: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => pV
    });
    const tV = {
      wait: function(VV) {
        return new Promise((XV => {
          setTimeout(XV, VV)
        }))
      },
      stallMs: 2e4
    };
    class pV {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tV;
        this.url = VV, this.options = XV, this.timing = PV, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = VV
      }
      ready() {
        if (null === this.fetched) {
          const VV = new AbortController;
          this.fetchAbort = VV, this.fetched = this.fetchWithRetries(VV.signal).then((XV => (this.fetchAbort === VV && (this.fetchAbort = null), XV)))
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
      async fetchWithRetries(VV) {
        for (let XV = 0;; XV++) {
          const PV = new URL(this.url);
          if (XV > 0 && PV.searchParams.set("cache-bust", `${Date.now()}-${XV}`), await this.fetchWhole(PV, VV)) return this.scriptUrl = PV, !0;
          if (XV >= 3 || VV.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** XV), VV.aborted) return !1
        }
      }
      async fetchWhole(VV, XV) {
        const PV = new AbortController;
        let tV;
        const pV = () => {
            clearTimeout(tV), tV = setTimeout((() => {
              PV.abort()
            }), this.timing.stallMs)
          },
          fV = () => {
            PV.abort()
          };
        XV.addEventListener("abort", fV, {
          once: !0
        }), pV();
        try {
          var IV;
          const XV = await fetch(VV, {
            signal: PV.signal
          });
          if (!XV.ok) return !1;
          const tV = null === (IV = XV.body) || void 0 === IV ? void 0 : IV.getReader();
          if (!tV) return !1;
          for (;;) {
            const {
              done: VV
            } = await tV.read();
            if (VV) return !0;
            pV()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(tV), XV.removeEventListener("abort", fV)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);