export const id = 2;
export const ids = [2];
export const modules = {
  39415: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      drawBlockIcon: () => VF,
      drawBlockIconUrl: () => tF,
      getDrawnBlockIcon: () => SF,
      resetBlockIconDrawingForTests: () => zF
    });
    var KF = IF(39419);
    const sF = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      AF = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      uF = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const iF = 1e-6;

    function bF(FF, cF, IF, KF) {
      let {
        origin: sF,
        across: AF,
        down: uF,
        texture: bF,
        rect: [oF, rF, GF, kF],
        shade: QF
      } = KF;
      const YF = AF.x * uF.y - AF.y * uF.x;
      if (Math.abs(YF) < 1e-9) return;
      const zF = [sF.x, sF.x + AF.x, sF.x + uF.x, sF.x + AF.x + uF.x],
        BF = [sF.y, sF.y + AF.y, sF.y + uF.y, sF.y + AF.y + uF.y],
        JF = Math.max(0, Math.floor(Math.min(...zF))),
        SF = Math.min(IF - 1, Math.ceil(Math.max(...zF))),
        VF = Math.max(0, Math.floor(Math.min(...BF))),
        tF = Math.min(IF - 1, Math.ceil(Math.max(...BF)));
      for (let RF = VF; RF <= tF; RF++)
        for (let KF = JF; KF <= SF; KF++) {
          const zF = KF + .5 - sF.x,
            BF = RF + .5 - sF.y,
            JF = (zF * uF.y - BF * uF.x) / YF,
            SF = (AF.x * BF - AF.y * zF) / YF;
          if (JF < -iF || JF > 1 + iF || SF < -iF || SF > 1 + iF) continue;
          const VF = RF * IF + KF;
          cF[VF] = 1;
          const tF = oF + Math.min(Math.max(JF, 0), 1) * (GF - oF),
            pF = rF + Math.min(Math.max(SF, 0), 1) * (kF - rF),
            fF = Math.min(bF.width - 1, Math.floor(tF * bF.width)),
            MF = 4 * (Math.min(bF.height - 1, Math.floor(pF * bF.height)) * bF.width + fF),
            eF = bF.pixels[MF + 3] / 255;
          if (0 === eF) continue;
          const DF = 4 * VF,
            LF = FF[DF + 3] / 255 * (1 - eF),
            CF = eF + LF;
          for (let cF = 0; cF < 3; cF++) FF[DF + cF] = (bF.pixels[MF + cF] * QF * eF + FF[DF + cF] * LF) / CF;
          FF[DF + 3] = 255 * CF
        }
    }
    var oF = IF(39423),
      rF = IF(36269);
    const GF = new Map,
      kF = new Map,
      QF = new Map,
      YF = new Map;

    function zF() {
      GF.clear(), kF.clear(), QF.clear(), YF.clear()
    }

    function BF(FF, cF, IF) {
      return `${cF}|${IF}|${FF}`
    }

    function JF(FF, cF, IF) {
      let KF = FF.get(cF);
      return void 0 === KF && (KF = IF().catch((IF => {
        throw FF.delete(cF), IF
      })), FF.set(cF, KF)), KF
    }

    function SF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return kF.get(BF(FF, cF, IF))
    }

    function VF(FF, cF, IF, KF) {
      const sF = BF(FF, cF, IF);
      return JF(GF, sF, (async () => {
        const AF = await RF(KF(FF), cF, IF);
        return kF.set(sF, AF), AF
      }))
    }

    function tF(FF, cF, IF, KF) {
      return JF(QF, BF(FF, cF, IF), (async () => {
        const sF = KF(FF),
          AF = await (0, oF.c)(sF, cF, IF);
        if (null !== AF) return AF;
        const uF = await RF(sF, cF, IF);
        return (0, rF.v)("encodeMs", (() => uF.toDataURL()))
      }))
    }
    async function RF(FF, cF, IF) {
      let {
        top: iF,
        left: oF,
        right: GF,
        itemType: kF
      } = FF;
      const [QF, YF, zF] = await Promise.all([pF(iF), pF(oF), pF(GF)]);
      return (0, rF.o)(!1), (0, rF.v)("rasterMs", (() => {
        const FF = function(FF, cF, IF, sF) {
            const AF = (0, KF.h)(IF, sF),
              uF = AF * KF.d.across,
              iF = AF * KF.d.down,
              oF = AF * KF.d.up,
              rF = Math.max(...cF.boxes.map((FF => FF[4]))),
              GF = IF / 2,
              kF = iF + (IF - iF - iF - rF * oF) / 2,
              QF = (FF, cF, IF) => ({
                x: GF + (FF - IF) * uF,
                y: kF - iF + (FF + IF) * iF + (rF - cF) * oF
              }),
              YF = (FF, IF, KF, sF, AF, uF) => ({
                origin: FF,
                across: {
                  x: IF.x - FF.x,
                  y: IF.y - FF.y
                },
                down: {
                  x: KF.x - FF.x,
                  y: KF.y - FF.y
                },
                texture: sF,
                rect: cF.cropFaces ? AF : [0, 0, 1, 1],
                shade: uF
              }),
              zF = new Uint8ClampedArray(IF * IF * 4),
              BF = new Uint8Array(IF * IF),
              JF = KF.f;
            for (const [KF, SF, VF, tF, RF, pF] of cF.boxes) {
              const cF = YF(QF(tF, RF, pF), QF(tF, RF, VF), QF(tF, SF, pF), FF.right, [1 - pF, 1 - RF, 1 - VF, 1 - SF], JF.right),
                sF = YF(QF(KF, RF, pF), QF(tF, RF, pF), QF(KF, SF, pF), FF.left, [KF, 1 - RF, tF, 1 - SF], JF.left),
                AF = YF(QF(KF, RF, VF), QF(tF, RF, VF), QF(KF, RF, pF), FF.top, [KF, VF, tF, pF], JF.top);
              for (const FF of [cF, sF, AF]) bF(zF, BF, IF, FF)
            }
            return (0, KF.j)(zF, IF, sF, (FF => 1 === BF[FF])), zF
          }({
            top: QF,
            left: YF,
            right: zF
          }, function(FF) {
            return "SlabBlock" === FF ? AF : "StairsBlock" === FF ? uF : sF
          }(kF), cF, IF),
          iF = document.createElement("canvas");
        iF.width = cF, iF.height = cF;
        const oF = iF.getContext("2d", {
          willReadFrequently: !0
        });
        if (!oF) throw new Error("Failed to get 2D context");
        return oF.putImageData(new ImageData(FF, cF, cF), 0, 0), iF
      }))
    }

    function pF(FF) {
      return JF(YF, FF, (async () => {
        const cF = await (0, oF.i)(FF);
        return (0, rF.v)("textureMs", (() => {
          const FF = document.createElement("canvas");
          FF.width = cF.width, FF.height = cF.height;
          const IF = FF.getContext("2d", {
            willReadFrequently: !0
          });
          if (!IF) throw new Error("Failed to get 2D context");
          return IF.drawImage(cF, 0, 0), {
            width: cF.width,
            height: cF.height,
            pixels: IF.getImageData(0, 0, cF.width, cF.height).data
          }
        }))
      }))
    }
  },
  36269: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => YF,
      g: () => QF,
      j: () => rF,
      m: () => GF,
      o: () => bF,
      r: () => oF,
      v: () => iF
    });
    var KF = IF(4290),
      sF = IF(34);
    const AF = {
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

    function uF() {
      return (0, KF.o)("frame")
    }

    function iF(FF, cF) {
      if (!uF()) return cF();
      const IF = performance.now();
      try {
        return cF()
      } finally {
        const cF = performance.now() - IF;
        AF[FF] += cF, AF.maxMs = Math.max(AF.maxMs, cF)
      }
    }

    function bF(FF) {
      uF() && (FF ? AF.modelPageDraws++ : AF.pageDraws++)
    }

    function oF() {
      uF() && AF.workerDraws++
    }

    function rF() {
      uF() && AF.workerAskedMs < 0 && (AF.workerAskedMs = performance.now())
    }

    function GF() {
      uF() && AF.workerStartedMs < 0 && (AF.workerStartedMs = performance.now())
    }
    let kF = null;

    function QF() {
      return kF
    }

    function YF() {
      return {
        ...AF
      }
    }
    sF.k.subscribe("gameJoined", (() => {
      uF() && (AF.maxMs = 0, kF = {
        atJoin: YF(),
        joinedMs: performance.now()
      })
    }))
  },
  39423: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => CF,
      d: () => xF,
      g: () => pF,
      i: () => tF,
      l: () => fF
    });
    var KF = IF(934),
      sF = IF(120);
    const AF = new(IF(38945).b)(new URL(IF.p + IF.u(3), IF.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var uF = IF(1180),
      iF = IF(2628),
      bF = IF(36269);
    const oF = 1e4,
      rF = 3e4;
    let GF = null,
      kF = null,
      QF = null,
      YF = !1,
      zF = 0;
    const BF = new Map;
    let JF = null;
    const SF = new Map,
      VF = new Map;

    function tF(FF) {
      const cF = new Promise(((cF, IF) => {
        const KF = new Image;
        KF.crossOrigin = "anonymous", KF.fetchPriority = "high", KF.onload = () => {
          cF(KF)
        }, KF.onerror = () => {
          IF(new Error(`A block icon's texture did not load: ${FF.slice(0,100)}`))
        }, KF.src = FF
      }));
      return (0, iF.c)(cF)
    }

    function RF(FF) {
      var cF, IF;
      YF || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${FF}`), YF = !0, null === (cF = GF) || void 0 === cF || cF.terminate(), GF = null, kF = null, SF.clear(), VF.clear();
      for (const KF of BF.values()) KF(null);
      BF.clear(), null === (IF = JF) || void 0 === IF || IF()
    }

    function pF() {
      return null !== kF
    }

    function fF() {
      return (0, bF.j)(), QF ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === KF.b.ios_icon_worker_v1 && (0, sF.isWebKit)()) return;
        try {
          GF = await async function() {
            return await AF.ready(), AF.start()
          }()
        } catch (iF) {
          return void RF(`did not start (${String(iF)})`)
        }
        let FF = () => {};
        const cF = new Promise((cF => {
          FF = cF
        }));
        GF.onmessage = cF => {
          let {
            data: IF
          } = cF;
          if ("started" === IF.type) kF = GF, (0, bF.m)(), FF();
          else if ("failed" === IF.type) RF(`failed a draw (${IF.message})`);
          else {
            var KF;
            const FF = BF.get(IF.id);
            FF && ((0, bF.r)(), FF(IF.url), BF.delete(IF.id)), null === (KF = JF) || void 0 === KF || KF()
          }
        }, GF.onerror = cF => {
          cF.preventDefault(), RF(`stopped (${cF.message||"its script did not load or run"})`), FF()
        };
        const IF = `did not start in ${rF/1e3} s`;
        await (0, uF.i)(cF, rF, IF).catch((() => {
          RF(IF)
        }))
      }(), QF
    }

    function MF() {
      if (null !== JF || 0 === BF.size) return;
      const FF = new Promise((FF => {
          JF = FF
        })),
        cF = `did not answer in ${oF/1e3} s`;
      (0, uF.i)(FF, oF, cF).then((() => {
        JF = null, MF()
      }), (() => {
        JF = null, RF(cF)
      }))
    }

    function eF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      FF.postMessage(cF, IF)
    }

    function DF(FF, cF, IF, KF) {
      let sF = cF.get(IF);
      return void 0 === sF && (sF = KF().then((async cF => {
        let {
          image: IF,
          request: KF
        } = cF;
        try {
          const cF = await createImageBitmap(IF);
          eF(FF, KF(cF), [cF])
        } catch (sF) {
          RF(`could not take an image (${String(sF)})`)
        }
      })), sF.catch((() => {
        cF.get(IF) === sF && cF.delete(IF)
      })), cF.set(IF, sF)), sF
    }
    async function LF(FF, cF) {
      fF();
      const IF = kF;
      if (null === IF) return null;
      if (await FF(IF), kF !== IF) return null;
      const KF = ++zF;
      return new Promise((FF => {
        BF.set(KF, FF), eF(IF, cF(KF)), MF()
      }))
    }

    function CF(FF, cF, IF) {
      return LF((cF => Promise.all([FF.top, FF.left, FF.right].map((FF => function(FF, cF) {
        return DF(FF, SF, cF, (async () => ({
          image: await tF(cF),
          request: FF => ({
            type: "texture",
            url: cF,
            bitmap: FF
          })
        })))
      }(cF, FF))))), (KF => ({
        type: "draw",
        id: KF,
        ...FF,
        size: cF,
        outlineWidth: IF
      })))
    }

    function xF(FF, cF, IF, KF) {
      return LF((IF => function(FF, cF, IF) {
        return DF(FF, VF, cF, (async () => {
          const {
            texture: FF,
            ...KF
          } = await IF();
          return {
            image: await tF(FF),
            request: FF => ({
              type: "model",
              name: cF,
              bitmap: FF,
              geometry: KF
            })
          }
        }))
      }(IF, FF, cF)), (cF => ({
        type: "drawModel",
        id: cF,
        name: FF,
        size: IF,
        outlineWidth: KF
      })))
    }
  },
  39419: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF,
      f: () => bF,
      h: () => uF,
      j: () => kF,
      l: () => oF
    });
    const KF = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      sF = .6,
      AF = {
        width: 2 * KF.across,
        height: 2 * KF.down + KF.up
      };

    function uF(FF, cF) {
      const IF = cF > 0 ? cF + 1 : 0,
        uF = FF * sF - cF / KF.across;
      return Math.max(0, Math.min(uF, (FF - 2 * IF) / AF.height))
    }
    const iF = [15, 15, 15],
      bF = {
        top: 1,
        left: .85,
        right: .7
      };

    function oF(FF, cF, IF, KF) {
      const {
        vertices: sF,
        uvs: iF,
        indices: bF,
        shades: oF
      } = FF, rF = function(FF, cF) {
        const IF = uF(FF, cF),
          KF = AF.width * IF,
          sF = AF.height * IF;
        return {
          left: (FF - KF) / 2,
          top: (FF - sF) / 2,
          width: KF,
          height: sF
        }
      }(IF, KF), GF = new Float32Array(sF.length);
      for (let AF = 0; AF < sF.length; AF += 3) GF[AF] = rF.left + sF[AF] * rF.width, GF[AF + 1] = rF.top + sF[AF + 1] * rF.height, GF[AF + 2] = sF[AF + 2];
      const QF = new Float32Array(IF * IF).fill(-1 / 0),
        YF = new Uint8ClampedArray(IF * IF * 4),
        zF = 255 * FF.alphaCutoff;
      for (let AF = 0; AF < bF.length; AF += 3) {
        const [FF, KF, sF] = [bF[AF], bF[AF + 1], bF[AF + 2]], [uF, rF, kF] = [3 * FF, 3 * KF, 3 * sF], [BF, JF, SF, VF, tF, RF] = [GF[uF], GF[uF + 1], GF[rF], GF[rF + 1], GF[kF], GF[kF + 1]], pF = (SF - BF) * (RF - JF) - (tF - BF) * (VF - JF);
        if (Math.abs(pF) < 1e-9) continue;
        const fF = oF[AF / 3],
          [MF, eF, DF, LF, CF, xF] = [iF[2 * FF], iF[2 * FF + 1], iF[2 * KF], iF[2 * KF + 1], iF[2 * sF], iF[2 * sF + 1]],
          aF = Math.max(0, Math.floor(Math.min(BF, SF, tF))),
          qF = Math.min(IF - 1, Math.ceil(Math.max(BF, SF, tF))),
          PF = Math.max(0, Math.floor(Math.min(JF, VF, RF))),
          TF = Math.min(IF - 1, Math.ceil(Math.max(JF, VF, RF)));
        for (let AF = PF; AF <= TF; AF++)
          for (let FF = aF; FF <= qF; FF++) {
            const [KF, sF] = [FF + .5, AF + .5], iF = ((KF - BF) * (RF - JF) - (tF - BF) * (sF - JF)) / pF, bF = ((SF - BF) * (sF - JF) - (KF - BF) * (VF - JF)) / pF, oF = 1 - iF - bF;
            if (oF < 0 || iF < 0 || bF < 0) continue;
            const aF = oF * GF[uF + 2] + iF * GF[rF + 2] + bF * GF[kF + 2],
              qF = AF * IF + FF;
            if (aF <= QF[qF]) continue;
            const PF = Math.max(0, Math.min(cF.width - 1, Math.floor((oF * MF + iF * DF + bF * CF) * cF.width))),
              TF = 4 * (Math.max(0, Math.min(cF.height - 1, Math.floor((oF * eF + iF * LF + bF * xF) * cF.height))) * cF.width + PF);
            cF.pixels[TF + 3] < zF || (QF[qF] = aF, YF[4 * qF] = cF.pixels[TF] * fF, YF[4 * qF + 1] = cF.pixels[TF + 1] * fF, YF[4 * qF + 2] = cF.pixels[TF + 2] * fF, YF[4 * qF + 3] = 255)
          }
      }
      return kF(YF, IF, KF), YF
    }
    let rF = NaN,
      GF = new Int32Array(0);

    function kF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : cF => 0 !== FF[4 * cF + 3];
      const sF = new Uint8Array(cF * cF);
      for (let iF = 0; iF < cF * cF; iF++) sF[iF] = KF(iF) ? 1 : 0;
      const AF = (FF, IF) => FF >= 0 && IF >= 0 && FF < cF && IF < cF && 0 === sF[IF * cF + FF],
        uF = new Float32Array(cF * cF).fill(1 / 0),
        bF = function(FF) {
          if (FF !== rF) {
            const cF = Math.ceil(FF + 1),
              IF = [];
            for (let KF = -cF; KF <= cF; KF++)
              for (let sF = -cF; sF <= cF; sF++) {
                const cF = sF * sF + KF * KF;
                cF > 0 && cF < (FF + 1) ** 2 && IF.push(sF, KF, cF)
              }
            rF = FF, GF = Int32Array.from(IF)
          }
          return GF
        }(IF);
      for (let iF = 0; iF < cF; iF++)
        for (let FF = 0; FF < cF; FF++) {
          if (1 === sF[iF * cF + FF] && (AF(FF - 1, iF) || AF(FF + 1, iF) || AF(FF, iF - 1) || AF(FF, iF + 1)))
            for (let IF = 0; IF < bF.length; IF += 3) {
              const KF = FF + bF[IF],
                sF = iF + bF[IF + 1];
              if (KF >= 0 && sF >= 0 && KF < cF && sF < cF) {
                const FF = sF * cF + KF;
                uF[FF] = Math.min(uF[FF], bF[IF + 2])
              }
            }
        }
      for (let oF = 0; oF < cF * cF; oF++) 1 !== sF[oF] && uF[oF] !== 1 / 0 && (FF.set(iF, 4 * oF), FF[4 * oF + 3] = Math.round(255 * Math.min(1, IF + 1 - Math.sqrt(uF[oF]))))
    }
  },
  38945: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF
    });
    const KF = {
      wait: function(FF) {
        return new Promise((cF => {
          setTimeout(cF, FF)
        }))
      },
      stallMs: 2e4
    };
    class sF {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : KF;
        this.url = FF, this.options = cF, this.timing = IF, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = FF
      }
      ready() {
        if (null === this.fetched) {
          const FF = new AbortController;
          this.fetchAbort = FF, this.fetched = this.fetchWithRetries(FF.signal).then((cF => (this.fetchAbort === FF && (this.fetchAbort = null), cF)))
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
        for (let cF = 0;; cF++) {
          const IF = new URL(this.url);
          if (cF > 0 && IF.searchParams.set("cache-bust", `${Date.now()}-${cF}`), await this.fetchWhole(IF, FF)) return this.scriptUrl = IF, !0;
          if (cF >= 3 || FF.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** cF), FF.aborted) return !1
        }
      }
      async fetchWhole(FF, cF) {
        const IF = new AbortController;
        let KF;
        const sF = () => {
            clearTimeout(KF), KF = setTimeout((() => {
              IF.abort()
            }), this.timing.stallMs)
          },
          AF = () => {
            IF.abort()
          };
        cF.addEventListener("abort", AF, {
          once: !0
        }), sF();
        try {
          var uF;
          const cF = await fetch(FF, {
            signal: IF.signal
          });
          if (!cF.ok) return !1;
          const KF = null === (uF = cF.body) || void 0 === uF ? void 0 : uF.getReader();
          if (!KF) return !1;
          for (;;) {
            const {
              done: FF
            } = await KF.read();
            if (FF) return !0;
            sF()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(KF), cF.removeEventListener("abort", AF)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);