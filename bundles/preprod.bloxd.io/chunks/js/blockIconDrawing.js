export const id = 2;
export const ids = [2];
export const modules = {
  39506: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      drawBlockIcon: () => kI,
      drawBlockIconUrl: () => bI,
      getDrawnBlockIcon: () => EI,
      resetBlockIconDrawingForTests: () => qI
    });
    var WI = sI(39511);
    const QI = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      TI = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      eI = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const gI = 1e-6;

    function MI(II, RI, sI, WI) {
      let {
        origin: QI,
        across: TI,
        down: eI,
        texture: MI,
        rect: [OI, lI, AI, cI],
        shade: zI
      } = WI;
      const JI = TI.x * eI.y - TI.y * eI.x;
      if (Math.abs(JI) < 1e-9) return;
      const qI = [QI.x, QI.x + TI.x, QI.x + eI.x, QI.x + TI.x + eI.x],
        XI = [QI.y, QI.y + TI.y, QI.y + eI.y, QI.y + TI.y + eI.y],
        wI = Math.max(0, Math.floor(Math.min(...qI))),
        EI = Math.min(sI - 1, Math.ceil(Math.max(...qI))),
        kI = Math.max(0, Math.floor(Math.min(...XI))),
        bI = Math.min(sI - 1, Math.ceil(Math.max(...XI)));
      for (let xI = kI; xI <= bI; xI++)
        for (let WI = wI; WI <= EI; WI++) {
          const qI = WI + .5 - QI.x,
            XI = xI + .5 - QI.y,
            wI = (qI * eI.y - XI * eI.x) / JI,
            EI = (TI.x * XI - TI.y * qI) / JI;
          if (wI < -gI || wI > 1 + gI || EI < -gI || EI > 1 + gI) continue;
          const kI = xI * sI + WI;
          RI[kI] = 1;
          const bI = OI + Math.min(Math.max(wI, 0), 1) * (AI - OI),
            SI = lI + Math.min(Math.max(EI, 0), 1) * (cI - lI),
            HI = Math.min(MI.width - 1, Math.floor(bI * MI.width)),
            pI = 4 * (Math.min(MI.height - 1, Math.floor(SI * MI.height)) * MI.width + HI),
            vI = MI.pixels[pI + 3] / 255;
          if (0 === vI) continue;
          const KI = 4 * kI,
            rI = II[KI + 3] / 255 * (1 - vI),
            dI = vI + rI;
          for (let RI = 0; RI < 3; RI++) II[KI + RI] = (MI.pixels[pI + RI] * zI * vI + II[KI + RI] * rI) / dI;
          II[KI + 3] = 255 * dI
        }
    }
    var OI = sI(39520),
      lI = sI(36429);
    const AI = new Map,
      cI = new Map,
      zI = new Map,
      JI = new Map;

    function qI() {
      AI.clear(), cI.clear(), zI.clear(), JI.clear()
    }

    function XI(II, RI, sI) {
      return `${RI}|${sI}|${II}`
    }

    function wI(II, RI, sI) {
      let WI = II.get(RI);
      return void 0 === WI && (WI = sI().catch((sI => {
        throw II.delete(RI), sI
      })), II.set(RI, WI)), WI
    }

    function EI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return cI.get(XI(II, RI, sI))
    }

    function kI(II, RI, sI, WI) {
      const QI = XI(II, RI, sI);
      return wI(AI, QI, (async () => {
        const TI = await xI(WI(II), RI, sI);
        return cI.set(QI, TI), TI
      }))
    }

    function bI(II, RI, sI, WI) {
      return wI(zI, XI(II, RI, sI), (async () => {
        const QI = WI(II),
          TI = await (0, OI.b)(QI, RI, sI);
        if (null !== TI) return TI;
        const eI = await xI(QI, RI, sI);
        return (0, lI.l)("encodeMs", (() => eI.toDataURL()))
      }))
    }
    async function xI(II, RI, sI) {
      let {
        top: gI,
        left: OI,
        right: AI,
        itemType: cI
      } = II;
      const [zI, JI, qI] = await Promise.all([SI(gI), SI(OI), SI(AI)]);
      return (0, lI.i)(!1), (0, lI.l)("rasterMs", (() => {
        const II = function(II, RI, sI, QI) {
            const TI = (0, WI.f)(sI, QI),
              eI = TI * WI.c.across,
              gI = TI * WI.c.down,
              OI = TI * WI.c.up,
              lI = Math.max(...RI.boxes.map((II => II[4]))),
              AI = sI / 2,
              cI = gI + (sI - gI - gI - lI * OI) / 2,
              zI = (II, RI, sI) => ({
                x: AI + (II - sI) * eI,
                y: cI - gI + (II + sI) * gI + (lI - RI) * OI
              }),
              JI = (II, sI, WI, QI, TI, eI) => ({
                origin: II,
                across: {
                  x: sI.x - II.x,
                  y: sI.y - II.y
                },
                down: {
                  x: WI.x - II.x,
                  y: WI.y - II.y
                },
                texture: QI,
                rect: RI.cropFaces ? TI : [0, 0, 1, 1],
                shade: eI
              }),
              qI = new Uint8ClampedArray(sI * sI * 4),
              XI = new Uint8Array(sI * sI),
              wI = WI.d;
            for (const [WI, EI, kI, bI, xI, SI] of RI.boxes) {
              const RI = JI(zI(bI, xI, SI), zI(bI, xI, kI), zI(bI, EI, SI), II.right, [1 - SI, 1 - xI, 1 - kI, 1 - EI], wI.right),
                QI = JI(zI(WI, xI, SI), zI(bI, xI, SI), zI(WI, EI, SI), II.left, [WI, 1 - xI, bI, 1 - EI], wI.left),
                TI = JI(zI(WI, xI, kI), zI(bI, xI, kI), zI(WI, xI, SI), II.top, [WI, kI, bI, SI], wI.top);
              for (const II of [RI, QI, TI]) MI(qI, XI, sI, II)
            }
            return (0, WI.g)(qI, sI, QI, (II => 1 === XI[II])), qI
          }({
            top: zI,
            left: JI,
            right: qI
          }, function(II) {
            return "SlabBlock" === II ? TI : "StairsBlock" === II ? eI : QI
          }(cI), RI, sI),
          gI = document.createElement("canvas");
        gI.width = RI, gI.height = RI;
        const OI = gI.getContext("2d", {
          willReadFrequently: !0
        });
        if (!OI) throw new Error("Failed to get 2D context");
        return OI.putImageData(new ImageData(II, RI, RI), 0, 0), gI
      }))
    }

    function SI(II) {
      return wI(JI, II, (async () => {
        const RI = await (0, OI.e)(II);
        return (0, lI.l)("textureMs", (() => {
          const II = document.createElement("canvas");
          II.width = RI.width, II.height = RI.height;
          const sI = II.getContext("2d", {
            willReadFrequently: !0
          });
          if (!sI) throw new Error("Failed to get 2D context");
          return sI.drawImage(RI, 0, 0), {
            width: RI.width,
            height: RI.height,
            pixels: sI.getImageData(0, 0, RI.width, RI.height).data
          }
        }))
      }))
    }
  },
  36429: (II, RI, sI) => {
    sI.d(RI, {
      d: () => JI,
      f: () => zI,
      g: () => lI,
      h: () => AI,
      i: () => MI,
      j: () => OI,
      l: () => gI
    });
    var WI = sI(4371),
      QI = sI(35);
    const TI = {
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

    function eI() {
      return (0, WI.w)("frame")
    }

    function gI(II, RI) {
      if (!eI()) return RI();
      const sI = performance.now();
      try {
        return RI()
      } finally {
        const RI = performance.now() - sI;
        TI[II] += RI, TI.maxMs = Math.max(TI.maxMs, RI)
      }
    }

    function MI(II) {
      eI() && (II ? TI.modelPageDraws++ : TI.pageDraws++)
    }

    function OI() {
      eI() && TI.workerDraws++
    }

    function lI() {
      eI() && TI.workerAskedMs < 0 && (TI.workerAskedMs = performance.now())
    }

    function AI() {
      eI() && TI.workerStartedMs < 0 && (TI.workerStartedMs = performance.now())
    }
    let cI = null;

    function zI() {
      return cI
    }

    function JI() {
      return {
        ...TI
      }
    }
    QI.m.subscribe("gameJoined", (() => {
      eI() && (TI.maxMs = 0, cI = {
        atJoin: JI(),
        joinedMs: performance.now()
      })
    }))
  },
  39520: (II, RI, sI) => {
    sI.d(RI, {
      b: () => dI,
      c: () => jI,
      d: () => SI,
      e: () => bI,
      f: () => HI
    });
    var WI = sI(329),
      QI = sI(117);
    const TI = new(sI(39111).b)(new URL(sI.p + sI.u(3), sI.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var eI = sI(928),
      gI = sI(2778),
      MI = sI(36429);
    const OI = 1e4,
      lI = 3e4;
    let AI = null,
      cI = null,
      zI = null,
      JI = !1,
      qI = 0;
    const XI = new Map;
    let wI = null;
    const EI = new Map,
      kI = new Map;

    function bI(II) {
      const RI = new Promise(((RI, sI) => {
        const WI = new Image;
        WI.crossOrigin = "anonymous", WI.fetchPriority = "high", WI.onload = () => {
          RI(WI)
        }, WI.onerror = () => {
          sI(new Error(`A block icon's texture did not load: ${II.slice(0,100)}`))
        }, WI.src = II
      }));
      return (0, gI.g)(RI)
    }

    function xI(II) {
      var RI, sI;
      JI || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${II}`), JI = !0, null === (RI = AI) || void 0 === RI || RI.terminate(), AI = null, cI = null, EI.clear(), kI.clear();
      for (const WI of XI.values()) WI(null);
      XI.clear(), null === (sI = wI) || void 0 === sI || sI()
    }

    function SI() {
      return null !== cI
    }

    function HI() {
      return (0, MI.g)(), zI ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === WI.b.ios_icon_worker_v1 && (0, QI.isWebKit)()) return;
        try {
          AI = await async function() {
            return await TI.ready(), TI.start()
          }()
        } catch (gI) {
          return void xI(`did not start (${String(gI)})`)
        }
        let II = () => {};
        const RI = new Promise((RI => {
          II = RI
        }));
        AI.onmessage = RI => {
          let {
            data: sI
          } = RI;
          if ("started" === sI.type) cI = AI, (0, MI.h)(), II();
          else if ("failed" === sI.type) xI(`failed a draw (${sI.message})`);
          else {
            var WI;
            const II = XI.get(sI.id);
            II && ((0, MI.j)(), II(sI.url), XI.delete(sI.id)), null === (WI = wI) || void 0 === WI || WI()
          }
        }, AI.onerror = RI => {
          RI.preventDefault(), xI(`stopped (${RI.message||"its script did not load or run"})`), II()
        };
        const sI = `did not start in ${lI/1e3} s`;
        await (0, eI.o)(RI, lI, sI).catch((() => {
          xI(sI)
        }))
      }(), zI
    }

    function pI() {
      if (null !== wI || 0 === XI.size) return;
      const II = new Promise((II => {
          wI = II
        })),
        RI = `did not answer in ${OI/1e3} s`;
      (0, eI.o)(II, OI, RI).then((() => {
        wI = null, pI()
      }), (() => {
        wI = null, xI(RI)
      }))
    }

    function vI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      II.postMessage(RI, sI)
    }

    function KI(II, RI, sI, WI) {
      let QI = RI.get(sI);
      return void 0 === QI && (QI = WI().then((async RI => {
        let {
          image: sI,
          request: WI
        } = RI;
        try {
          const RI = await createImageBitmap(sI);
          vI(II, WI(RI), [RI])
        } catch (QI) {
          xI(`could not take an image (${String(QI)})`)
        }
      })), QI.catch((() => {
        RI.get(sI) === QI && RI.delete(sI)
      })), RI.set(sI, QI)), QI
    }
    async function rI(II, RI) {
      HI();
      const sI = cI;
      if (null === sI) return null;
      if (await II(sI), cI !== sI) return null;
      const WI = ++qI;
      return new Promise((II => {
        XI.set(WI, II), vI(sI, RI(WI)), pI()
      }))
    }

    function dI(II, RI, sI) {
      return rI((RI => Promise.all([II.top, II.left, II.right].map((II => function(II, RI) {
        return KI(II, EI, RI, (async () => ({
          image: await bI(RI),
          request: II => ({
            type: "texture",
            url: RI,
            bitmap: II
          })
        })))
      }(RI, II))))), (WI => ({
        type: "draw",
        id: WI,
        ...II,
        size: RI,
        outlineWidth: sI
      })))
    }

    function jI(II, RI, sI, WI) {
      return rI((sI => function(II, RI, sI) {
        return KI(II, kI, RI, (async () => {
          const {
            texture: II,
            ...WI
          } = await sI();
          return {
            image: await bI(II),
            request: II => ({
              type: "model",
              name: RI,
              bitmap: II,
              geometry: WI
            })
          }
        }))
      }(sI, II, RI)), (RI => ({
        type: "drawModel",
        id: RI,
        name: II,
        size: sI,
        outlineWidth: WI
      })))
    }
  },
  39511: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI,
      d: () => MI,
      f: () => eI,
      g: () => cI,
      j: () => OI
    });
    const WI = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      QI = .6,
      TI = {
        width: 2 * WI.across,
        height: 2 * WI.down + WI.up
      };

    function eI(II, RI) {
      const sI = RI > 0 ? RI + 1 : 0,
        eI = II * QI - RI / WI.across;
      return Math.max(0, Math.min(eI, (II - 2 * sI) / TI.height))
    }
    const gI = [15, 15, 15],
      MI = {
        top: 1,
        left: .85,
        right: .7
      };

    function OI(II, RI, sI, WI) {
      const {
        vertices: QI,
        uvs: gI,
        indices: MI,
        shades: OI
      } = II, lI = function(II, RI) {
        const sI = eI(II, RI),
          WI = TI.width * sI,
          QI = TI.height * sI;
        return {
          left: (II - WI) / 2,
          top: (II - QI) / 2,
          width: WI,
          height: QI
        }
      }(sI, WI), AI = new Float32Array(QI.length);
      for (let TI = 0; TI < QI.length; TI += 3) AI[TI] = lI.left + QI[TI] * lI.width, AI[TI + 1] = lI.top + QI[TI + 1] * lI.height, AI[TI + 2] = QI[TI + 2];
      const zI = new Float32Array(sI * sI).fill(-1 / 0),
        JI = new Uint8ClampedArray(sI * sI * 4),
        qI = 255 * II.alphaCutoff;
      for (let TI = 0; TI < MI.length; TI += 3) {
        const [II, WI, QI] = [MI[TI], MI[TI + 1], MI[TI + 2]], [eI, lI, cI] = [3 * II, 3 * WI, 3 * QI], [XI, wI, EI, kI, bI, xI] = [AI[eI], AI[eI + 1], AI[lI], AI[lI + 1], AI[cI], AI[cI + 1]], SI = (EI - XI) * (xI - wI) - (bI - XI) * (kI - wI);
        if (Math.abs(SI) < 1e-9) continue;
        const HI = OI[TI / 3],
          [pI, vI, KI, rI, dI, jI] = [gI[2 * II], gI[2 * II + 1], gI[2 * WI], gI[2 * WI + 1], gI[2 * QI], gI[2 * QI + 1]],
          nI = Math.max(0, Math.floor(Math.min(XI, EI, bI))),
          ZI = Math.min(sI - 1, Math.ceil(Math.max(XI, EI, bI))),
          LI = Math.max(0, Math.floor(Math.min(wI, kI, xI))),
          CI = Math.min(sI - 1, Math.ceil(Math.max(wI, kI, xI)));
        for (let TI = LI; TI <= CI; TI++)
          for (let II = nI; II <= ZI; II++) {
            const [WI, QI] = [II + .5, TI + .5], gI = ((WI - XI) * (xI - wI) - (bI - XI) * (QI - wI)) / SI, MI = ((EI - XI) * (QI - wI) - (WI - XI) * (kI - wI)) / SI, OI = 1 - gI - MI;
            if (OI < 0 || gI < 0 || MI < 0) continue;
            const nI = OI * AI[eI + 2] + gI * AI[lI + 2] + MI * AI[cI + 2],
              ZI = TI * sI + II;
            if (nI <= zI[ZI]) continue;
            const LI = Math.max(0, Math.min(RI.width - 1, Math.floor((OI * pI + gI * KI + MI * dI) * RI.width))),
              CI = 4 * (Math.max(0, Math.min(RI.height - 1, Math.floor((OI * vI + gI * rI + MI * jI) * RI.height))) * RI.width + LI);
            RI.pixels[CI + 3] < qI || (zI[ZI] = nI, JI[4 * ZI] = RI.pixels[CI] * HI, JI[4 * ZI + 1] = RI.pixels[CI + 1] * HI, JI[4 * ZI + 2] = RI.pixels[CI + 2] * HI, JI[4 * ZI + 3] = 255)
          }
      }
      return cI(JI, sI, WI), JI
    }
    let lI = NaN,
      AI = new Int32Array(0);

    function cI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : RI => 0 !== II[4 * RI + 3];
      const QI = new Uint8Array(RI * RI);
      for (let gI = 0; gI < RI * RI; gI++) QI[gI] = WI(gI) ? 1 : 0;
      const TI = (II, sI) => II >= 0 && sI >= 0 && II < RI && sI < RI && 0 === QI[sI * RI + II],
        eI = new Float32Array(RI * RI).fill(1 / 0),
        MI = function(II) {
          if (II !== lI) {
            const RI = Math.ceil(II + 1),
              sI = [];
            for (let WI = -RI; WI <= RI; WI++)
              for (let QI = -RI; QI <= RI; QI++) {
                const RI = QI * QI + WI * WI;
                RI > 0 && RI < (II + 1) ** 2 && sI.push(QI, WI, RI)
              }
            lI = II, AI = Int32Array.from(sI)
          }
          return AI
        }(sI);
      for (let gI = 0; gI < RI; gI++)
        for (let II = 0; II < RI; II++) {
          if (1 === QI[gI * RI + II] && (TI(II - 1, gI) || TI(II + 1, gI) || TI(II, gI - 1) || TI(II, gI + 1)))
            for (let sI = 0; sI < MI.length; sI += 3) {
              const WI = II + MI[sI],
                QI = gI + MI[sI + 1];
              if (WI >= 0 && QI >= 0 && WI < RI && QI < RI) {
                const II = QI * RI + WI;
                eI[II] = Math.min(eI[II], MI[sI + 2])
              }
            }
        }
      for (let OI = 0; OI < RI * RI; OI++) 1 !== QI[OI] && eI[OI] !== 1 / 0 && (II.set(gI, 4 * OI), II[4 * OI + 3] = Math.round(255 * Math.min(1, sI + 1 - Math.sqrt(eI[OI]))))
    }
  },
  39111: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI
    });
    const WI = {
      wait: function(II) {
        return new Promise((RI => {
          setTimeout(RI, II)
        }))
      },
      stallMs: 2e4
    };
    class QI {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : WI;
        this.url = II, this.options = RI, this.timing = sI, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = II
      }
      ready() {
        if (null === this.fetched) {
          const II = new AbortController;
          this.fetchAbort = II, this.fetched = this.fetchWithRetries(II.signal).then((RI => (this.fetchAbort === II && (this.fetchAbort = null), RI)))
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
      async fetchWithRetries(II) {
        for (let RI = 0;; RI++) {
          const sI = new URL(this.url);
          if (RI > 0 && sI.searchParams.set("cache-bust", `${Date.now()}-${RI}`), await this.fetchWhole(sI, II)) return this.scriptUrl = sI, !0;
          if (RI >= 3 || II.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** RI), II.aborted) return !1
        }
      }
      async fetchWhole(II, RI) {
        const sI = new AbortController;
        let WI;
        const QI = () => {
            clearTimeout(WI), WI = setTimeout((() => {
              sI.abort()
            }), this.timing.stallMs)
          },
          TI = () => {
            sI.abort()
          };
        RI.addEventListener("abort", TI, {
          once: !0
        }), QI();
        try {
          var eI;
          const RI = await fetch(II, {
            signal: sI.signal
          });
          if (!RI.ok) return !1;
          const WI = null === (eI = RI.body) || void 0 === eI ? void 0 : eI.getReader();
          if (!WI) return !1;
          for (;;) {
            const {
              done: II
            } = await WI.read();
            if (II) return !0;
            QI()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(WI), RI.removeEventListener("abort", TI)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);