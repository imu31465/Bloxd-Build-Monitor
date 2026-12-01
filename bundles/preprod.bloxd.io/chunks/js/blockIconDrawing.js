export const id = 2;
export const ids = [2];
export const modules = {
  38799: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      drawBlockIcon: () => RF,
      drawBlockIconUrl: () => DF,
      getDrawnBlockIcon: () => JF,
      resetBlockIconDrawingForTests: () => sF
    });
    var HF = pF(38805);
    const oF = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      vF = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      WF = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const tF = 1e-6;

    function KF(FF, jF, pF, HF) {
      let {
        origin: oF,
        across: vF,
        down: WF,
        texture: KF,
        rect: [zF, CF, qF, gF],
        shade: iF
      } = HF;
      const lF = vF.x * WF.y - vF.y * WF.x;
      if (Math.abs(lF) < 1e-9) return;
      const sF = [oF.x, oF.x + vF.x, oF.x + WF.x, oF.x + vF.x + WF.x],
        ZF = [oF.y, oF.y + vF.y, oF.y + WF.y, oF.y + vF.y + WF.y],
        yF = Math.max(0, Math.floor(Math.min(...sF))),
        JF = Math.min(pF - 1, Math.ceil(Math.max(...sF))),
        RF = Math.max(0, Math.floor(Math.min(...ZF))),
        DF = Math.min(pF - 1, Math.ceil(Math.max(...ZF)));
      for (let hF = RF; hF <= DF; hF++)
        for (let HF = yF; HF <= JF; HF++) {
          const sF = HF + .5 - oF.x,
            ZF = hF + .5 - oF.y,
            yF = (sF * WF.y - ZF * WF.x) / lF,
            JF = (vF.x * ZF - vF.y * sF) / lF;
          if (yF < -tF || yF > 1 + tF || JF < -tF || JF > 1 + tF) continue;
          const RF = hF * pF + HF;
          jF[RF] = 1;
          const DF = zF + Math.min(Math.max(yF, 0), 1) * (qF - zF),
            bF = CF + Math.min(Math.max(JF, 0), 1) * (gF - CF),
            OF = Math.min(KF.width - 1, Math.floor(DF * KF.width)),
            YF = 4 * (Math.min(KF.height - 1, Math.floor(bF * KF.height)) * KF.width + OF),
            XF = KF.pixels[YF + 3] / 255;
          if (0 === XF) continue;
          const QF = 4 * RF,
            mF = FF[QF + 3] / 255 * (1 - XF),
            IF = XF + mF;
          for (let jF = 0; jF < 3; jF++) FF[QF + jF] = (KF.pixels[YF + jF] * iF * XF + FF[QF + jF] * mF) / IF;
          FF[QF + 3] = 255 * IF
        }
    }
    var zF = pF(38809),
      CF = pF(35888);
    const qF = new Map,
      gF = new Map,
      iF = new Map,
      lF = new Map;

    function sF() {
      qF.clear(), gF.clear(), iF.clear(), lF.clear()
    }

    function ZF(FF, jF, pF) {
      return `${jF}|${pF}|${FF}`
    }

    function yF(FF, jF, pF) {
      let HF = FF.get(jF);
      return void 0 === HF && (HF = pF().catch((pF => {
        throw FF.delete(jF), pF
      })), FF.set(jF, HF)), HF
    }

    function JF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return gF.get(ZF(FF, jF, pF))
    }

    function RF(FF, jF, pF, HF) {
      const oF = ZF(FF, jF, pF);
      return yF(qF, oF, (async () => {
        const vF = await hF(HF(FF), jF, pF);
        return gF.set(oF, vF), vF
      }))
    }

    function DF(FF, jF, pF, HF) {
      return yF(iF, ZF(FF, jF, pF), (async () => {
        const oF = HF(FF),
          vF = await (0, zF.e)(oF, jF, pF);
        if (null !== vF) return vF;
        const WF = await hF(oF, jF, pF);
        return (0, CF.t)("encodeMs", (() => WF.toDataURL()))
      }))
    }
    async function hF(FF, jF, pF) {
      let {
        top: tF,
        left: zF,
        right: qF,
        itemType: gF
      } = FF;
      const [iF, lF, sF] = await Promise.all([bF(tF), bF(zF), bF(qF)]);
      return (0, CF.o)(!1), (0, CF.t)("rasterMs", (() => {
        const FF = function(FF, jF, pF, oF) {
            const vF = (0, HF.h)(pF, oF),
              WF = vF * HF.c.across,
              tF = vF * HF.c.down,
              zF = vF * HF.c.up,
              CF = Math.max(...jF.boxes.map((FF => FF[4]))),
              qF = pF / 2,
              gF = tF + (pF - tF - tF - CF * zF) / 2,
              iF = (FF, jF, pF) => ({
                x: qF + (FF - pF) * WF,
                y: gF - tF + (FF + pF) * tF + (CF - jF) * zF
              }),
              lF = (FF, pF, HF, oF, vF, WF) => ({
                origin: FF,
                across: {
                  x: pF.x - FF.x,
                  y: pF.y - FF.y
                },
                down: {
                  x: HF.x - FF.x,
                  y: HF.y - FF.y
                },
                texture: oF,
                rect: jF.cropFaces ? vF : [0, 0, 1, 1],
                shade: WF
              }),
              sF = new Uint8ClampedArray(pF * pF * 4),
              ZF = new Uint8Array(pF * pF),
              yF = HF.g;
            for (const [HF, JF, RF, DF, hF, bF] of jF.boxes) {
              const jF = lF(iF(DF, hF, bF), iF(DF, hF, RF), iF(DF, JF, bF), FF.right, [1 - bF, 1 - hF, 1 - RF, 1 - JF], yF.right),
                oF = lF(iF(HF, hF, bF), iF(DF, hF, bF), iF(HF, JF, bF), FF.left, [HF, 1 - hF, DF, 1 - JF], yF.left),
                vF = lF(iF(HF, hF, RF), iF(DF, hF, RF), iF(HF, hF, bF), FF.top, [HF, RF, DF, bF], yF.top);
              for (const FF of [jF, oF, vF]) KF(sF, ZF, pF, FF)
            }
            return (0, HF.i)(sF, pF, oF, (FF => 1 === ZF[FF])), sF
          }({
            top: iF,
            left: lF,
            right: sF
          }, function(FF) {
            return "SlabBlock" === FF ? vF : "StairsBlock" === FF ? WF : oF
          }(gF), jF, pF),
          tF = document.createElement("canvas");
        tF.width = jF, tF.height = jF;
        const zF = tF.getContext("2d", {
          willReadFrequently: !0
        });
        if (!zF) throw new Error("Failed to get 2D context");
        return zF.putImageData(new ImageData(FF, jF, jF), 0, 0), tF
      }))
    }

    function bF(FF) {
      return yF(lF, FF, (async () => {
        const jF = await (0, zF.p)(FF);
        return (0, CF.t)("textureMs", (() => {
          const FF = document.createElement("canvas");
          FF.width = jF.width, FF.height = jF.height;
          const pF = FF.getContext("2d", {
            willReadFrequently: !0
          });
          if (!pF) throw new Error("Failed to get 2D context");
          return pF.drawImage(jF, 0, 0), {
            width: jF.width,
            height: jF.height,
            pixels: pF.getImageData(0, 0, jF.width, jF.height).data
          }
        }))
      }))
    }
  },
  35888: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => lF,
      d: () => iF,
      g: () => CF,
      k: () => qF,
      o: () => KF,
      q: () => zF,
      t: () => tF
    });
    var HF = pF(4155),
      oF = pF(23);
    const vF = {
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

    function WF() {
      return (0, HF.r)("frame")
    }

    function tF(FF, jF) {
      if (!WF()) return jF();
      const pF = performance.now();
      try {
        return jF()
      } finally {
        const jF = performance.now() - pF;
        vF[FF] += jF, vF.maxMs = Math.max(vF.maxMs, jF)
      }
    }

    function KF(FF) {
      WF() && (FF ? vF.modelPageDraws++ : vF.pageDraws++)
    }

    function zF() {
      WF() && vF.workerDraws++
    }

    function CF() {
      WF() && vF.workerAskedMs < 0 && (vF.workerAskedMs = performance.now())
    }

    function qF() {
      WF() && vF.workerStartedMs < 0 && (vF.workerStartedMs = performance.now())
    }
    let gF = null;

    function iF() {
      return gF
    }

    function lF() {
      return {
        ...vF
      }
    }
    oF.l.subscribe("gameJoined", (() => {
      WF() && (vF.maxMs = 0, gF = {
        atJoin: lF(),
        joinedMs: performance.now()
      })
    }))
  },
  38809: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => IF,
      i: () => MF,
      m: () => bF,
      p: () => DF,
      t: () => OF
    });
    var HF = pF(271),
      oF = pF(84);
    const vF = new(pF(38446).e)(new URL(pF.p + pF.u(3), pF.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var WF = pF(1897),
      tF = pF(2426),
      KF = pF(35888);
    const zF = 1e4,
      CF = 3e4;
    let qF = null,
      gF = null,
      iF = null,
      lF = !1,
      sF = 0;
    const ZF = new Map;
    let yF = null;
    const JF = new Map,
      RF = new Map;

    function DF(FF) {
      const jF = new Promise(((jF, pF) => {
        const HF = new Image;
        HF.crossOrigin = "anonymous", HF.fetchPriority = "high", HF.onload = () => {
          jF(HF)
        }, HF.onerror = () => {
          pF(new Error(`A block icon's texture did not load: ${FF.slice(0,100)}`))
        }, HF.src = FF
      }));
      return (0, tF.e)(jF)
    }

    function hF(FF) {
      var jF, pF;
      lF || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${FF}`), lF = !0, null === (jF = qF) || void 0 === jF || jF.terminate(), qF = null, gF = null, JF.clear(), RF.clear();
      for (const HF of ZF.values()) HF(null);
      ZF.clear(), null === (pF = yF) || void 0 === pF || pF()
    }

    function bF() {
      return null !== gF
    }

    function OF() {
      return (0, KF.g)(), iF ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === HF.d.ios_icon_worker_v1 && (0, oF.isWebKit)()) return;
        try {
          qF = await async function() {
            return await vF.ready(), vF.start()
          }()
        } catch (tF) {
          return void hF(`did not start (${String(tF)})`)
        }
        let FF = () => {};
        const jF = new Promise((jF => {
          FF = jF
        }));
        qF.onmessage = jF => {
          let {
            data: pF
          } = jF;
          if ("started" === pF.type) gF = qF, (0, KF.k)(), FF();
          else if ("failed" === pF.type) hF(`failed a draw (${pF.message})`);
          else {
            var HF;
            const FF = ZF.get(pF.id);
            FF && ((0, KF.q)(), FF(pF.url), ZF.delete(pF.id)), null === (HF = yF) || void 0 === HF || HF()
          }
        }, qF.onerror = jF => {
          jF.preventDefault(), hF(`stopped (${jF.message||"its script did not load or run"})`), FF()
        };
        const pF = `did not start in ${CF/1e3} s`;
        await (0, WF.f)(jF, CF, pF).catch((() => {
          hF(pF)
        }))
      }(), iF
    }

    function YF() {
      if (null !== yF || 0 === ZF.size) return;
      const FF = new Promise((FF => {
          yF = FF
        })),
        jF = `did not answer in ${zF/1e3} s`;
      (0, WF.f)(FF, zF, jF).then((() => {
        yF = null, YF()
      }), (() => {
        yF = null, hF(jF)
      }))
    }

    function XF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      FF.postMessage(jF, pF)
    }

    function QF(FF, jF, pF, HF) {
      let oF = jF.get(pF);
      return void 0 === oF && (oF = HF().then((async jF => {
        let {
          image: pF,
          request: HF
        } = jF;
        try {
          const jF = await createImageBitmap(pF);
          XF(FF, HF(jF), [jF])
        } catch (oF) {
          hF(`could not take an image (${String(oF)})`)
        }
      })), oF.catch((() => {
        jF.get(pF) === oF && jF.delete(pF)
      })), jF.set(pF, oF)), oF
    }
    async function mF(FF, jF) {
      OF();
      const pF = gF;
      if (null === pF) return null;
      if (await FF(pF), gF !== pF) return null;
      const HF = ++sF;
      return new Promise((FF => {
        ZF.set(HF, FF), XF(pF, jF(HF)), YF()
      }))
    }

    function IF(FF, jF, pF) {
      return mF((jF => Promise.all([FF.top, FF.left, FF.right].map((FF => function(FF, jF) {
        return QF(FF, JF, jF, (async () => ({
          image: await DF(jF),
          request: FF => ({
            type: "texture",
            url: jF,
            bitmap: FF
          })
        })))
      }(jF, FF))))), (HF => ({
        type: "draw",
        id: HF,
        ...FF,
        size: jF,
        outlineWidth: pF
      })))
    }

    function MF(FF, jF, pF, HF) {
      return mF((pF => function(FF, jF, pF) {
        return QF(FF, RF, jF, (async () => {
          const {
            texture: FF,
            ...HF
          } = await pF();
          return {
            image: await DF(FF),
            request: FF => ({
              type: "model",
              name: jF,
              bitmap: FF,
              geometry: HF
            })
          }
        }))
      }(pF, FF, jF)), (jF => ({
        type: "drawModel",
        id: jF,
        name: FF,
        size: pF,
        outlineWidth: HF
      })))
    }
  },
  38805: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => HF,
      g: () => KF,
      h: () => WF,
      i: () => gF,
      l: () => zF
    });
    const HF = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      oF = .6,
      vF = {
        width: 2 * HF.across,
        height: 2 * HF.down + HF.up
      };

    function WF(FF, jF) {
      const pF = jF > 0 ? jF + 1 : 0,
        WF = FF * oF - jF / HF.across;
      return Math.max(0, Math.min(WF, (FF - 2 * pF) / vF.height))
    }
    const tF = [15, 15, 15],
      KF = {
        top: 1,
        left: .85,
        right: .7
      };

    function zF(FF, jF, pF, HF) {
      const {
        vertices: oF,
        uvs: tF,
        indices: KF,
        shades: zF
      } = FF, CF = function(FF, jF) {
        const pF = WF(FF, jF),
          HF = vF.width * pF,
          oF = vF.height * pF;
        return {
          left: (FF - HF) / 2,
          top: (FF - oF) / 2,
          width: HF,
          height: oF
        }
      }(pF, HF), qF = new Float32Array(oF.length);
      for (let vF = 0; vF < oF.length; vF += 3) qF[vF] = CF.left + oF[vF] * CF.width, qF[vF + 1] = CF.top + oF[vF + 1] * CF.height, qF[vF + 2] = oF[vF + 2];
      const iF = new Float32Array(pF * pF).fill(-1 / 0),
        lF = new Uint8ClampedArray(pF * pF * 4),
        sF = 255 * FF.alphaCutoff;
      for (let vF = 0; vF < KF.length; vF += 3) {
        const [FF, HF, oF] = [KF[vF], KF[vF + 1], KF[vF + 2]], [WF, CF, gF] = [3 * FF, 3 * HF, 3 * oF], [ZF, yF, JF, RF, DF, hF] = [qF[WF], qF[WF + 1], qF[CF], qF[CF + 1], qF[gF], qF[gF + 1]], bF = (JF - ZF) * (hF - yF) - (DF - ZF) * (RF - yF);
        if (Math.abs(bF) < 1e-9) continue;
        const OF = zF[vF / 3],
          [YF, XF, QF, mF, IF, MF] = [tF[2 * FF], tF[2 * FF + 1], tF[2 * HF], tF[2 * HF + 1], tF[2 * oF], tF[2 * oF + 1]],
          TF = Math.max(0, Math.floor(Math.min(ZF, JF, DF))),
          LF = Math.min(pF - 1, Math.ceil(Math.max(ZF, JF, DF))),
          xF = Math.max(0, Math.floor(Math.min(yF, RF, hF))),
          fF = Math.min(pF - 1, Math.ceil(Math.max(yF, RF, hF)));
        for (let vF = xF; vF <= fF; vF++)
          for (let FF = TF; FF <= LF; FF++) {
            const [HF, oF] = [FF + .5, vF + .5], tF = ((HF - ZF) * (hF - yF) - (DF - ZF) * (oF - yF)) / bF, KF = ((JF - ZF) * (oF - yF) - (HF - ZF) * (RF - yF)) / bF, zF = 1 - tF - KF;
            if (zF < 0 || tF < 0 || KF < 0) continue;
            const TF = zF * qF[WF + 2] + tF * qF[CF + 2] + KF * qF[gF + 2],
              LF = vF * pF + FF;
            if (TF <= iF[LF]) continue;
            const xF = Math.max(0, Math.min(jF.width - 1, Math.floor((zF * YF + tF * QF + KF * IF) * jF.width))),
              fF = 4 * (Math.max(0, Math.min(jF.height - 1, Math.floor((zF * XF + tF * mF + KF * MF) * jF.height))) * jF.width + xF);
            jF.pixels[fF + 3] < sF || (iF[LF] = TF, lF[4 * LF] = jF.pixels[fF] * OF, lF[4 * LF + 1] = jF.pixels[fF + 1] * OF, lF[4 * LF + 2] = jF.pixels[fF + 2] * OF, lF[4 * LF + 3] = 255)
          }
      }
      return gF(lF, pF, HF), lF
    }
    let CF = NaN,
      qF = new Int32Array(0);

    function gF(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jF => 0 !== FF[4 * jF + 3];
      const oF = new Uint8Array(jF * jF);
      for (let tF = 0; tF < jF * jF; tF++) oF[tF] = HF(tF) ? 1 : 0;
      const vF = (FF, pF) => FF >= 0 && pF >= 0 && FF < jF && pF < jF && 0 === oF[pF * jF + FF],
        WF = new Float32Array(jF * jF).fill(1 / 0),
        KF = function(FF) {
          if (FF !== CF) {
            const jF = Math.ceil(FF + 1),
              pF = [];
            for (let HF = -jF; HF <= jF; HF++)
              for (let oF = -jF; oF <= jF; oF++) {
                const jF = oF * oF + HF * HF;
                jF > 0 && jF < (FF + 1) ** 2 && pF.push(oF, HF, jF)
              }
            CF = FF, qF = Int32Array.from(pF)
          }
          return qF
        }(pF);
      for (let tF = 0; tF < jF; tF++)
        for (let FF = 0; FF < jF; FF++) {
          if (1 === oF[tF * jF + FF] && (vF(FF - 1, tF) || vF(FF + 1, tF) || vF(FF, tF - 1) || vF(FF, tF + 1)))
            for (let pF = 0; pF < KF.length; pF += 3) {
              const HF = FF + KF[pF],
                oF = tF + KF[pF + 1];
              if (HF >= 0 && oF >= 0 && HF < jF && oF < jF) {
                const FF = oF * jF + HF;
                WF[FF] = Math.min(WF[FF], KF[pF + 2])
              }
            }
        }
      for (let zF = 0; zF < jF * jF; zF++) 1 !== oF[zF] && WF[zF] !== 1 / 0 && (FF.set(tF, 4 * zF), FF[4 * zF + 3] = Math.round(255 * Math.min(1, pF + 1 - Math.sqrt(WF[zF]))))
    }
  },
  38446: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF
    });
    const HF = {
      wait: function(FF) {
        return new Promise((jF => {
          setTimeout(jF, FF)
        }))
      },
      stallMs: 2e4
    };
    class oF {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : HF;
        this.url = FF, this.options = jF, this.timing = pF, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = FF
      }
      ready() {
        if (null === this.fetched) {
          const FF = new AbortController;
          this.fetchAbort = FF, this.fetched = this.fetchWithRetries(FF.signal).then((jF => (this.fetchAbort === FF && (this.fetchAbort = null), jF)))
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
      async fetchWithRetries(FF) {
        for (let jF = 0;; jF++) {
          const pF = new URL(this.url);
          if (jF > 0 && pF.searchParams.set("cache-bust", `${Date.now()}-${jF}`), await this.fetchWhole(pF, FF)) return this.scriptUrl = pF, !0;
          if (jF >= 3 || FF.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** jF), FF.aborted) return !1
        }
      }
      async fetchWhole(FF, jF) {
        const pF = new AbortController;
        let HF;
        const oF = () => {
            clearTimeout(HF), HF = setTimeout((() => {
              pF.abort()
            }), this.timing.stallMs)
          },
          vF = () => {
            pF.abort()
          };
        jF.addEventListener("abort", vF, {
          once: !0
        }), oF();
        try {
          var WF;
          const jF = await fetch(FF, {
            signal: pF.signal
          });
          if (!jF.ok) return !1;
          const HF = null === (WF = jF.body) || void 0 === WF ? void 0 : WF.getReader();
          if (!HF) return !1;
          for (;;) {
            const {
              done: FF
            } = await HF.read();
            if (FF) return !0;
            oF()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(HF), jF.removeEventListener("abort", vF)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);