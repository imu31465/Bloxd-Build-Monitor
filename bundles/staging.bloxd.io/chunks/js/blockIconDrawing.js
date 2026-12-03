export const id = 2;
export const ids = [2];
export const modules = {
  39723: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      drawBlockIcon: () => CU,
      drawBlockIconUrl: () => vU,
      getDrawnBlockIcon: () => qU,
      resetBlockIconDrawingForTests: () => LU
    });
    var tU = FU(39732);
    const aU = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      gU = {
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
    const nU = 1e-6;

    function NU(UU, uU, FU, tU) {
      let {
        origin: aU,
        across: gU,
        down: pU,
        texture: NU,
        rect: [dU, AU, oU, WU],
        shade: KU
      } = tU;
      const xU = gU.x * pU.y - gU.y * pU.x;
      if (Math.abs(xU) < 1e-9) return;
      const LU = [aU.x, aU.x + gU.x, aU.x + pU.x, aU.x + gU.x + pU.x],
        eU = [aU.y, aU.y + gU.y, aU.y + pU.y, aU.y + gU.y + pU.y],
        bU = Math.max(0, Math.floor(Math.min(...LU))),
        qU = Math.min(FU - 1, Math.ceil(Math.max(...LU))),
        CU = Math.max(0, Math.floor(Math.min(...eU))),
        vU = Math.min(FU - 1, Math.ceil(Math.max(...eU)));
      for (let iU = CU; iU <= vU; iU++)
        for (let tU = bU; tU <= qU; tU++) {
          const LU = tU + .5 - aU.x,
            eU = iU + .5 - aU.y,
            bU = (LU * pU.y - eU * pU.x) / xU,
            qU = (gU.x * eU - gU.y * LU) / xU;
          if (bU < -nU || bU > 1 + nU || qU < -nU || qU > 1 + nU) continue;
          const CU = iU * FU + tU;
          uU[CU] = 1;
          const vU = dU + Math.min(Math.max(bU, 0), 1) * (oU - dU),
            sU = AU + Math.min(Math.max(qU, 0), 1) * (WU - AU),
            GU = Math.min(NU.width - 1, Math.floor(vU * NU.width)),
            PU = 4 * (Math.min(NU.height - 1, Math.floor(sU * NU.height)) * NU.width + GU),
            hU = NU.pixels[PU + 3] / 255;
          if (0 === hU) continue;
          const EU = 4 * CU,
            yU = UU[EU + 3] / 255 * (1 - hU),
            cU = hU + yU;
          for (let uU = 0; uU < 3; uU++) UU[EU + uU] = (NU.pixels[PU + uU] * KU * hU + UU[EU + uU] * yU) / cU;
          UU[EU + 3] = 255 * cU
        }
    }
    var dU = FU(39737),
      AU = FU(36579);
    const oU = new Map,
      WU = new Map,
      KU = new Map,
      xU = new Map;

    function LU() {
      oU.clear(), WU.clear(), KU.clear(), xU.clear()
    }

    function eU(UU, uU, FU) {
      return `${uU}|${FU}|${UU}`
    }

    function bU(UU, uU, FU) {
      let tU = UU.get(uU);
      return void 0 === tU && (tU = FU().catch((FU => {
        throw UU.delete(uU), FU
      })), UU.set(uU, tU)), tU
    }

    function qU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return WU.get(eU(UU, uU, FU))
    }

    function CU(UU, uU, FU, tU) {
      const aU = eU(UU, uU, FU);
      return bU(oU, aU, (async () => {
        const gU = await iU(tU(UU), uU, FU);
        return WU.set(aU, gU), gU
      }))
    }

    function vU(UU, uU, FU, tU) {
      return bU(KU, eU(UU, uU, FU), (async () => {
        const aU = tU(UU),
          gU = await (0, dU.e)(aU, uU, FU);
        if (null !== gU) return gU;
        const pU = await iU(aU, uU, FU);
        return (0, AU.q)("encodeMs", (() => pU.toDataURL()))
      }))
    }
    async function iU(UU, uU, FU) {
      let {
        top: nU,
        left: dU,
        right: oU,
        itemType: WU
      } = UU;
      const [KU, xU, LU] = await Promise.all([sU(nU), sU(dU), sU(oU)]);
      return (0, AU.m)(!1), (0, AU.q)("rasterMs", (() => {
        const UU = function(UU, uU, FU, aU) {
            const gU = (0, tU.h)(FU, aU),
              pU = gU * tU.c.across,
              nU = gU * tU.c.down,
              dU = gU * tU.c.up,
              AU = Math.max(...uU.boxes.map((UU => UU[4]))),
              oU = FU / 2,
              WU = nU + (FU - nU - nU - AU * dU) / 2,
              KU = (UU, uU, FU) => ({
                x: oU + (UU - FU) * pU,
                y: WU - nU + (UU + FU) * nU + (AU - uU) * dU
              }),
              xU = (UU, FU, tU, aU, gU, pU) => ({
                origin: UU,
                across: {
                  x: FU.x - UU.x,
                  y: FU.y - UU.y
                },
                down: {
                  x: tU.x - UU.x,
                  y: tU.y - UU.y
                },
                texture: aU,
                rect: uU.cropFaces ? gU : [0, 0, 1, 1],
                shade: pU
              }),
              LU = new Uint8ClampedArray(FU * FU * 4),
              eU = new Uint8Array(FU * FU),
              bU = tU.d;
            for (const [tU, qU, CU, vU, iU, sU] of uU.boxes) {
              const uU = xU(KU(vU, iU, sU), KU(vU, iU, CU), KU(vU, qU, sU), UU.right, [1 - sU, 1 - iU, 1 - CU, 1 - qU], bU.right),
                aU = xU(KU(tU, iU, sU), KU(vU, iU, sU), KU(tU, qU, sU), UU.left, [tU, 1 - iU, vU, 1 - qU], bU.left),
                gU = xU(KU(tU, iU, CU), KU(vU, iU, CU), KU(tU, iU, sU), UU.top, [tU, CU, vU, sU], bU.top);
              for (const UU of [uU, aU, gU]) NU(LU, eU, FU, UU)
            }
            return (0, tU.i)(LU, FU, aU, (UU => 1 === eU[UU])), LU
          }({
            top: KU,
            left: xU,
            right: LU
          }, function(UU) {
            return "SlabBlock" === UU ? gU : "StairsBlock" === UU ? pU : aU
          }(WU), uU, FU),
          nU = document.createElement("canvas");
        nU.width = uU, nU.height = uU;
        const dU = nU.getContext("2d", {
          willReadFrequently: !0
        });
        if (!dU) throw new Error("Failed to get 2D context");
        return dU.putImageData(new ImageData(UU, uU, uU), 0, 0), nU
      }))
    }

    function sU(UU) {
      return bU(xU, UU, (async () => {
        const uU = await (0, dU.o)(UU);
        return (0, AU.q)("textureMs", (() => {
          const UU = document.createElement("canvas");
          UU.width = uU.width, UU.height = uU.height;
          const FU = UU.getContext("2d", {
            willReadFrequently: !0
          });
          if (!FU) throw new Error("Failed to get 2D context");
          return FU.drawImage(uU, 0, 0), {
            width: uU.width,
            height: uU.height,
            pixels: FU.getImageData(0, 0, uU.width, uU.height).data
          }
        }))
      }))
    }
  },
  36579: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => xU,
      i: () => KU,
      k: () => AU,
      l: () => oU,
      m: () => NU,
      n: () => dU,
      q: () => nU
    });
    var tU = FU(4437),
      aU = FU(25);
    const gU = {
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

    function pU() {
      return (0, tU.q)("frame")
    }

    function nU(UU, uU) {
      if (!pU()) return uU();
      const FU = performance.now();
      try {
        return uU()
      } finally {
        const uU = performance.now() - FU;
        gU[UU] += uU, gU.maxMs = Math.max(gU.maxMs, uU)
      }
    }

    function NU(UU) {
      pU() && (UU ? gU.modelPageDraws++ : gU.pageDraws++)
    }

    function dU() {
      pU() && gU.workerDraws++
    }

    function AU() {
      pU() && gU.workerAskedMs < 0 && (gU.workerAskedMs = performance.now())
    }

    function oU() {
      pU() && gU.workerStartedMs < 0 && (gU.workerStartedMs = performance.now())
    }
    let WU = null;

    function KU() {
      return WU
    }

    function xU() {
      return {
        ...gU
      }
    }
    aU.h.subscribe("gameJoined", (() => {
      pU() && (gU.maxMs = 0, WU = {
        atJoin: xU(),
        joinedMs: performance.now()
      })
    }))
  },
  39737: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => cU,
      h: () => zU,
      l: () => sU,
      o: () => vU,
      s: () => GU
    });
    var tU = FU(301),
      aU = FU(101);
    const gU = new(FU(39243).d)(new URL(FU.p + FU.u(3), FU.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var pU = FU(888),
      nU = FU(2760),
      NU = FU(36579);
    const dU = 1e4,
      AU = 3e4;
    let oU = null,
      WU = null,
      KU = null,
      xU = !1,
      LU = 0;
    const eU = new Map;
    let bU = null;
    const qU = new Map,
      CU = new Map;

    function vU(UU) {
      const uU = new Promise(((uU, FU) => {
        const tU = new Image;
        tU.crossOrigin = "anonymous", tU.fetchPriority = "high", tU.onload = () => {
          uU(tU)
        }, tU.onerror = () => {
          FU(new Error(`A block icon's texture did not load: ${UU.slice(0,100)}`))
        }, tU.src = UU
      }));
      return (0, nU.h)(uU)
    }

    function iU(UU) {
      var uU, FU;
      xU || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${UU}`), xU = !0, null === (uU = oU) || void 0 === uU || uU.terminate(), oU = null, WU = null, qU.clear(), CU.clear();
      for (const tU of eU.values()) tU(null);
      eU.clear(), null === (FU = bU) || void 0 === FU || FU()
    }

    function sU() {
      return null !== WU
    }

    function GU() {
      return (0, NU.k)(), KU ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === tU.d.ios_icon_worker_v1 && (0, aU.isWebKit)()) return;
        try {
          oU = await async function() {
            return await gU.ready(), gU.start()
          }()
        } catch (nU) {
          return void iU(`did not start (${String(nU)})`)
        }
        let UU = () => {};
        const uU = new Promise((uU => {
          UU = uU
        }));
        oU.onmessage = uU => {
          let {
            data: FU
          } = uU;
          if ("started" === FU.type) WU = oU, (0, NU.l)(), UU();
          else if ("failed" === FU.type) iU(`failed a draw (${FU.message})`);
          else {
            var tU;
            const UU = eU.get(FU.id);
            UU && ((0, NU.n)(), UU(FU.url), eU.delete(FU.id)), null === (tU = bU) || void 0 === tU || tU()
          }
        }, oU.onerror = uU => {
          uU.preventDefault(), iU(`stopped (${uU.message||"its script did not load or run"})`), UU()
        };
        const FU = `did not start in ${AU/1e3} s`;
        await (0, pU.h)(uU, AU, FU).catch((() => {
          iU(FU)
        }))
      }(), KU
    }

    function PU() {
      if (null !== bU || 0 === eU.size) return;
      const UU = new Promise((UU => {
          bU = UU
        })),
        uU = `did not answer in ${dU/1e3} s`;
      (0, pU.h)(UU, dU, uU).then((() => {
        bU = null, PU()
      }), (() => {
        bU = null, iU(uU)
      }))
    }

    function hU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      UU.postMessage(uU, FU)
    }

    function EU(UU, uU, FU, tU) {
      let aU = uU.get(FU);
      return void 0 === aU && (aU = tU().then((async uU => {
        let {
          image: FU,
          request: tU
        } = uU;
        try {
          const uU = await createImageBitmap(FU);
          hU(UU, tU(uU), [uU])
        } catch (aU) {
          iU(`could not take an image (${String(aU)})`)
        }
      })), aU.catch((() => {
        uU.get(FU) === aU && uU.delete(FU)
      })), uU.set(FU, aU)), aU
    }
    async function yU(UU, uU) {
      GU();
      const FU = WU;
      if (null === FU) return null;
      if (await UU(FU), WU !== FU) return null;
      const tU = ++LU;
      return new Promise((UU => {
        eU.set(tU, UU), hU(FU, uU(tU)), PU()
      }))
    }

    function cU(UU, uU, FU) {
      return yU((uU => Promise.all([UU.top, UU.left, UU.right].map((UU => function(UU, uU) {
        return EU(UU, qU, uU, (async () => ({
          image: await vU(uU),
          request: UU => ({
            type: "texture",
            url: uU,
            bitmap: UU
          })
        })))
      }(uU, UU))))), (tU => ({
        type: "draw",
        id: tU,
        ...UU,
        size: uU,
        outlineWidth: FU
      })))
    }

    function zU(UU, uU, FU, tU) {
      return yU((FU => function(UU, uU, FU) {
        return EU(UU, CU, uU, (async () => {
          const {
            texture: UU,
            ...tU
          } = await FU();
          return {
            image: await vU(UU),
            request: UU => ({
              type: "model",
              name: uU,
              bitmap: UU,
              geometry: tU
            })
          }
        }))
      }(FU, UU, uU)), (uU => ({
        type: "drawModel",
        id: uU,
        name: UU,
        size: FU,
        outlineWidth: tU
      })))
    }
  },
  39732: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU,
      d: () => NU,
      h: () => pU,
      i: () => WU,
      k: () => dU
    });
    const tU = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      aU = .6,
      gU = {
        width: 2 * tU.across,
        height: 2 * tU.down + tU.up
      };

    function pU(UU, uU) {
      const FU = uU > 0 ? uU + 1 : 0,
        pU = UU * aU - uU / tU.across;
      return Math.max(0, Math.min(pU, (UU - 2 * FU) / gU.height))
    }
    const nU = [15, 15, 15],
      NU = {
        top: 1,
        left: .85,
        right: .7
      };

    function dU(UU, uU, FU, tU) {
      const {
        vertices: aU,
        uvs: nU,
        indices: NU,
        shades: dU
      } = UU, AU = function(UU, uU) {
        const FU = pU(UU, uU),
          tU = gU.width * FU,
          aU = gU.height * FU;
        return {
          left: (UU - tU) / 2,
          top: (UU - aU) / 2,
          width: tU,
          height: aU
        }
      }(FU, tU), oU = new Float32Array(aU.length);
      for (let gU = 0; gU < aU.length; gU += 3) oU[gU] = AU.left + aU[gU] * AU.width, oU[gU + 1] = AU.top + aU[gU + 1] * AU.height, oU[gU + 2] = aU[gU + 2];
      const KU = new Float32Array(FU * FU).fill(-1 / 0),
        xU = new Uint8ClampedArray(FU * FU * 4),
        LU = 255 * UU.alphaCutoff;
      for (let gU = 0; gU < NU.length; gU += 3) {
        const [UU, tU, aU] = [NU[gU], NU[gU + 1], NU[gU + 2]], [pU, AU, WU] = [3 * UU, 3 * tU, 3 * aU], [eU, bU, qU, CU, vU, iU] = [oU[pU], oU[pU + 1], oU[AU], oU[AU + 1], oU[WU], oU[WU + 1]], sU = (qU - eU) * (iU - bU) - (vU - eU) * (CU - bU);
        if (Math.abs(sU) < 1e-9) continue;
        const GU = dU[gU / 3],
          [PU, hU, EU, yU, cU, zU] = [nU[2 * UU], nU[2 * UU + 1], nU[2 * tU], nU[2 * tU + 1], nU[2 * aU], nU[2 * aU + 1]],
          JU = Math.max(0, Math.floor(Math.min(eU, qU, vU))),
          SU = Math.min(FU - 1, Math.ceil(Math.max(eU, qU, vU))),
          ZU = Math.max(0, Math.floor(Math.min(bU, CU, iU))),
          jU = Math.min(FU - 1, Math.ceil(Math.max(bU, CU, iU)));
        for (let gU = ZU; gU <= jU; gU++)
          for (let UU = JU; UU <= SU; UU++) {
            const [tU, aU] = [UU + .5, gU + .5], nU = ((tU - eU) * (iU - bU) - (vU - eU) * (aU - bU)) / sU, NU = ((qU - eU) * (aU - bU) - (tU - eU) * (CU - bU)) / sU, dU = 1 - nU - NU;
            if (dU < 0 || nU < 0 || NU < 0) continue;
            const JU = dU * oU[pU + 2] + nU * oU[AU + 2] + NU * oU[WU + 2],
              SU = gU * FU + UU;
            if (JU <= KU[SU]) continue;
            const ZU = Math.max(0, Math.min(uU.width - 1, Math.floor((dU * PU + nU * EU + NU * cU) * uU.width))),
              jU = 4 * (Math.max(0, Math.min(uU.height - 1, Math.floor((dU * hU + nU * yU + NU * zU) * uU.height))) * uU.width + ZU);
            uU.pixels[jU + 3] < LU || (KU[SU] = JU, xU[4 * SU] = uU.pixels[jU] * GU, xU[4 * SU + 1] = uU.pixels[jU + 1] * GU, xU[4 * SU + 2] = uU.pixels[jU + 2] * GU, xU[4 * SU + 3] = 255)
          }
      }
      return WU(xU, FU, tU), xU
    }
    let AU = NaN,
      oU = new Int32Array(0);

    function WU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : uU => 0 !== UU[4 * uU + 3];
      const aU = new Uint8Array(uU * uU);
      for (let nU = 0; nU < uU * uU; nU++) aU[nU] = tU(nU) ? 1 : 0;
      const gU = (UU, FU) => UU >= 0 && FU >= 0 && UU < uU && FU < uU && 0 === aU[FU * uU + UU],
        pU = new Float32Array(uU * uU).fill(1 / 0),
        NU = function(UU) {
          if (UU !== AU) {
            const uU = Math.ceil(UU + 1),
              FU = [];
            for (let tU = -uU; tU <= uU; tU++)
              for (let aU = -uU; aU <= uU; aU++) {
                const uU = aU * aU + tU * tU;
                uU > 0 && uU < (UU + 1) ** 2 && FU.push(aU, tU, uU)
              }
            AU = UU, oU = Int32Array.from(FU)
          }
          return oU
        }(FU);
      for (let nU = 0; nU < uU; nU++)
        for (let UU = 0; UU < uU; UU++) {
          if (1 === aU[nU * uU + UU] && (gU(UU - 1, nU) || gU(UU + 1, nU) || gU(UU, nU - 1) || gU(UU, nU + 1)))
            for (let FU = 0; FU < NU.length; FU += 3) {
              const tU = UU + NU[FU],
                aU = nU + NU[FU + 1];
              if (tU >= 0 && aU >= 0 && tU < uU && aU < uU) {
                const UU = aU * uU + tU;
                pU[UU] = Math.min(pU[UU], NU[FU + 2])
              }
            }
        }
      for (let dU = 0; dU < uU * uU; dU++) 1 !== aU[dU] && pU[dU] !== 1 / 0 && (UU.set(nU, 4 * dU), UU[4 * dU + 3] = Math.round(255 * Math.min(1, FU + 1 - Math.sqrt(pU[dU]))))
    }
  },
  39243: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU
    });
    const tU = {
      wait: function(UU) {
        return new Promise((uU => {
          setTimeout(uU, UU)
        }))
      },
      stallMs: 2e4
    };
    class aU {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tU;
        this.url = UU, this.options = uU, this.timing = FU, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = UU
      }
      ready() {
        if (null === this.fetched) {
          const UU = new AbortController;
          this.fetchAbort = UU, this.fetched = this.fetchWithRetries(UU.signal).then((uU => (this.fetchAbort === UU && (this.fetchAbort = null), uU)))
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
      async fetchWithRetries(UU) {
        for (let uU = 0;; uU++) {
          const FU = new URL(this.url);
          if (uU > 0 && FU.searchParams.set("cache-bust", `${Date.now()}-${uU}`), await this.fetchWhole(FU, UU)) return this.scriptUrl = FU, !0;
          if (uU >= 3 || UU.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** uU), UU.aborted) return !1
        }
      }
      async fetchWhole(UU, uU) {
        const FU = new AbortController;
        let tU;
        const aU = () => {
            clearTimeout(tU), tU = setTimeout((() => {
              FU.abort()
            }), this.timing.stallMs)
          },
          gU = () => {
            FU.abort()
          };
        uU.addEventListener("abort", gU, {
          once: !0
        }), aU();
        try {
          var pU;
          const uU = await fetch(UU, {
            signal: FU.signal
          });
          if (!uU.ok) return !1;
          const tU = null === (pU = uU.body) || void 0 === pU ? void 0 : pU.getReader();
          if (!tU) return !1;
          for (;;) {
            const {
              done: UU
            } = await tU.read();
            if (UU) return !0;
            aU()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(tU), uU.removeEventListener("abort", gU)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);