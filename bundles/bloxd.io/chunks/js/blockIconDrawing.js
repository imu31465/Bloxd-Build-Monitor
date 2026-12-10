export const id = 2;
export const ids = [2];
export const modules = {
  40399: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      drawBlockIcon: () => XN,
      drawBlockIconUrl: () => YN,
      getDrawnBlockIcon: () => RN,
      resetBlockIconDrawingForTests: () => jN
    });
    var tN = eN(40403);
    const ON = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      VN = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      uN = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const KN = 1e-6;

    function HN(NN, nN, eN, tN) {
      let {
        origin: ON,
        across: VN,
        down: uN,
        texture: HN,
        rect: [FN, fN, rN, dN],
        shade: LN
      } = tN;
      const BN = VN.x * uN.y - VN.y * uN.x;
      if (Math.abs(BN) < 1e-9) return;
      const jN = [ON.x, ON.x + VN.x, ON.x + uN.x, ON.x + VN.x + uN.x],
        TN = [ON.y, ON.y + VN.y, ON.y + uN.y, ON.y + VN.y + uN.y],
        hN = Math.max(0, Math.floor(Math.min(...jN))),
        RN = Math.min(eN - 1, Math.ceil(Math.max(...jN))),
        XN = Math.max(0, Math.floor(Math.min(...TN))),
        YN = Math.min(eN - 1, Math.ceil(Math.max(...TN)));
      for (let gN = XN; gN <= YN; gN++)
        for (let tN = hN; tN <= RN; tN++) {
          const jN = tN + .5 - ON.x,
            TN = gN + .5 - ON.y,
            hN = (jN * uN.y - TN * uN.x) / BN,
            RN = (VN.x * TN - VN.y * jN) / BN;
          if (hN < -KN || hN > 1 + KN || RN < -KN || RN > 1 + KN) continue;
          const XN = gN * eN + tN;
          nN[XN] = 1;
          const YN = FN + Math.min(Math.max(hN, 0), 1) * (rN - FN),
            JN = fN + Math.min(Math.max(RN, 0), 1) * (dN - fN),
            iN = Math.min(HN.width - 1, Math.floor(YN * HN.width)),
            wN = 4 * (Math.min(HN.height - 1, Math.floor(JN * HN.height)) * HN.width + iN),
            ZN = HN.pixels[wN + 3] / 255;
          if (0 === ZN) continue;
          const bN = 4 * XN,
            GN = NN[bN + 3] / 255 * (1 - ZN),
            sN = ZN + GN;
          for (let nN = 0; nN < 3; nN++) NN[bN + nN] = (HN.pixels[wN + nN] * LN * ZN + NN[bN + nN] * GN) / sN;
          NN[bN + 3] = 255 * sN
        }
    }
    var FN = eN(40406),
      fN = eN(37253);
    const rN = new Map,
      dN = new Map,
      LN = new Map,
      BN = new Map;

    function jN() {
      rN.clear(), dN.clear(), LN.clear(), BN.clear()
    }

    function TN(NN, nN, eN) {
      return `${nN}|${eN}|${NN}`
    }

    function hN(NN, nN, eN) {
      let tN = NN.get(nN);
      return void 0 === tN && (tN = eN().catch((eN => {
        throw NN.delete(nN), eN
      })), NN.set(nN, tN)), tN
    }

    function RN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return dN.get(TN(NN, nN, eN))
    }

    function XN(NN, nN, eN, tN) {
      const ON = TN(NN, nN, eN);
      return hN(rN, ON, (async () => {
        const VN = await gN(tN(NN), nN, eN);
        return dN.set(ON, VN), VN
      }))
    }

    function YN(NN, nN, eN, tN) {
      return hN(LN, TN(NN, nN, eN), (async () => {
        const ON = tN(NN),
          VN = await (0, FN.d)(ON, nN, eN);
        if (null !== VN) return VN;
        const uN = await gN(ON, nN, eN);
        return (0, fN.u)("encodeMs", (() => uN.toDataURL()))
      }))
    }
    async function gN(NN, nN, eN) {
      let {
        top: KN,
        left: FN,
        right: rN,
        itemType: dN
      } = NN;
      const [LN, BN, jN] = await Promise.all([JN(KN), JN(FN), JN(rN)]);
      return (0, fN.n)(!1), (0, fN.u)("rasterMs", (() => {
        const NN = function(NN, nN, eN, ON) {
            const VN = (0, tN.i)(eN, ON),
              uN = VN * tN.d.across,
              KN = VN * tN.d.down,
              FN = VN * tN.d.up,
              fN = Math.max(...nN.boxes.map((NN => NN[4]))),
              rN = eN / 2,
              dN = KN + (eN - KN - KN - fN * FN) / 2,
              LN = (NN, nN, eN) => ({
                x: rN + (NN - eN) * uN,
                y: dN - KN + (NN + eN) * KN + (fN - nN) * FN
              }),
              BN = (NN, eN, tN, ON, VN, uN) => ({
                origin: NN,
                across: {
                  x: eN.x - NN.x,
                  y: eN.y - NN.y
                },
                down: {
                  x: tN.x - NN.x,
                  y: tN.y - NN.y
                },
                texture: ON,
                rect: nN.cropFaces ? VN : [0, 0, 1, 1],
                shade: uN
              }),
              jN = new Uint8ClampedArray(eN * eN * 4),
              TN = new Uint8Array(eN * eN),
              hN = tN.g;
            for (const [tN, RN, XN, YN, gN, JN] of nN.boxes) {
              const nN = BN(LN(YN, gN, JN), LN(YN, gN, XN), LN(YN, RN, JN), NN.right, [1 - JN, 1 - gN, 1 - XN, 1 - RN], hN.right),
                ON = BN(LN(tN, gN, JN), LN(YN, gN, JN), LN(tN, RN, JN), NN.left, [tN, 1 - gN, YN, 1 - RN], hN.left),
                VN = BN(LN(tN, gN, XN), LN(YN, gN, XN), LN(tN, gN, JN), NN.top, [tN, XN, YN, JN], hN.top);
              for (const NN of [nN, ON, VN]) HN(jN, TN, eN, NN)
            }
            return (0, tN.m)(jN, eN, ON, (NN => 1 === TN[NN])), jN
          }({
            top: LN,
            left: BN,
            right: jN
          }, function(NN) {
            return "SlabBlock" === NN ? VN : "StairsBlock" === NN ? uN : ON
          }(dN), nN, eN),
          KN = document.createElement("canvas");
        KN.width = nN, KN.height = nN;
        const FN = KN.getContext("2d", {
          willReadFrequently: !0
        });
        if (!FN) throw new Error("Failed to get 2D context");
        return FN.putImageData(new ImageData(NN, nN, nN), 0, 0), KN
      }))
    }

    function JN(NN) {
      return hN(BN, NN, (async () => {
        const nN = await (0, FN.i)(NN);
        return (0, fN.u)("textureMs", (() => {
          const NN = document.createElement("canvas");
          NN.width = nN.width, NN.height = nN.height;
          const eN = NN.getContext("2d", {
            willReadFrequently: !0
          });
          if (!eN) throw new Error("Failed to get 2D context");
          return eN.drawImage(nN, 0, 0), {
            width: nN.width,
            height: nN.height,
            pixels: eN.getImageData(0, 0, nN.width, nN.height).data
          }
        }))
      }))
    }
  },
  37253: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => BN,
      c: () => LN,
      g: () => fN,
      k: () => rN,
      n: () => HN,
      r: () => FN,
      u: () => KN
    });
    var tN = eN(2892),
      ON = eN(27);
    const VN = {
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

    function uN() {
      return (0, tN.n)("frame")
    }

    function KN(NN, nN) {
      if (!uN()) return nN();
      const eN = performance.now();
      try {
        return nN()
      } finally {
        const nN = performance.now() - eN;
        VN[NN] += nN, VN.maxMs = Math.max(VN.maxMs, nN)
      }
    }

    function HN(NN) {
      uN() && (NN ? VN.modelPageDraws++ : VN.pageDraws++)
    }

    function FN() {
      uN() && VN.workerDraws++
    }

    function fN() {
      uN() && VN.workerAskedMs < 0 && (VN.workerAskedMs = performance.now())
    }

    function rN() {
      uN() && VN.workerStartedMs < 0 && (VN.workerStartedMs = performance.now())
    }
    let dN = null;

    function LN() {
      return dN
    }

    function BN() {
      return {
        ...VN
      }
    }
    ON.k.subscribe("gameJoined", (() => {
      uN() && (VN.maxMs = 0, dN = {
        atJoin: BN(),
        joinedMs: performance.now()
      })
    }))
  },
  40406: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => sN,
      g: () => cN,
      h: () => JN,
      i: () => YN,
      j: () => iN
    });
    var tN = eN(935),
      ON = eN(125);
    const VN = new(eN(39745).c)(new URL(eN.p + eN.u(3), eN.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var uN = eN(1211),
      KN = eN(2774),
      HN = eN(37253);
    const FN = 1e4,
      fN = 3e4;
    let rN = null,
      dN = null,
      LN = null,
      BN = !1,
      jN = 0;
    const TN = new Map;
    let hN = null;
    const RN = new Map,
      XN = new Map;

    function YN(NN) {
      const nN = new Promise(((nN, eN) => {
        const tN = new Image;
        tN.crossOrigin = "anonymous", tN.fetchPriority = "high", tN.onload = () => {
          nN(tN)
        }, tN.onerror = () => {
          eN(new Error(`A block icon's texture did not load: ${NN.slice(0,100)}`))
        }, tN.src = NN
      }));
      return (0, KN.i)(nN)
    }

    function gN(NN) {
      var nN, eN;
      BN || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${NN}`), BN = !0, null === (nN = rN) || void 0 === nN || nN.terminate(), rN = null, dN = null, RN.clear(), XN.clear();
      for (const tN of TN.values()) tN(null);
      TN.clear(), null === (eN = hN) || void 0 === eN || eN()
    }

    function JN() {
      return null !== dN
    }

    function iN() {
      return (0, HN.g)(), LN ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === tN.c.ios_icon_worker_v1 && (0, ON.isWebKit)()) return;
        try {
          rN = await async function() {
            return await VN.ready(), VN.start()
          }()
        } catch (KN) {
          return void gN(`did not start (${String(KN)})`)
        }
        let NN = () => {};
        const nN = new Promise((nN => {
          NN = nN
        }));
        rN.onmessage = nN => {
          let {
            data: eN
          } = nN;
          if ("started" === eN.type) dN = rN, (0, HN.k)(), NN();
          else if ("failed" === eN.type) gN(`failed a draw (${eN.message})`);
          else {
            var tN;
            const NN = TN.get(eN.id);
            NN && ((0, HN.r)(), NN(eN.url), TN.delete(eN.id)), null === (tN = hN) || void 0 === tN || tN()
          }
        }, rN.onerror = nN => {
          nN.preventDefault(), gN(`stopped (${nN.message||"its script did not load or run"})`), NN()
        };
        const eN = `did not start in ${fN/1e3} s`;
        await (0, uN.k)(nN, fN, eN).catch((() => {
          gN(eN)
        }))
      }(), LN
    }

    function wN() {
      if (null !== hN || 0 === TN.size) return;
      const NN = new Promise((NN => {
          hN = NN
        })),
        nN = `did not answer in ${FN/1e3} s`;
      (0, uN.k)(NN, FN, nN).then((() => {
        hN = null, wN()
      }), (() => {
        hN = null, gN(nN)
      }))
    }

    function ZN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      NN.postMessage(nN, eN)
    }

    function bN(NN, nN, eN, tN) {
      let ON = nN.get(eN);
      return void 0 === ON && (ON = tN().then((async nN => {
        let {
          image: eN,
          request: tN
        } = nN;
        try {
          const nN = await createImageBitmap(eN);
          ZN(NN, tN(nN), [nN])
        } catch (ON) {
          gN(`could not take an image (${String(ON)})`)
        }
      })), ON.catch((() => {
        nN.get(eN) === ON && nN.delete(eN)
      })), nN.set(eN, ON)), ON
    }
    async function GN(NN, nN) {
      iN();
      const eN = dN;
      if (null === eN) return null;
      if (await NN(eN), dN !== eN) return null;
      const tN = ++jN;
      return new Promise((NN => {
        TN.set(tN, NN), ZN(eN, nN(tN)), wN()
      }))
    }

    function sN(NN, nN, eN) {
      return GN((nN => Promise.all([NN.top, NN.left, NN.right].map((NN => function(NN, nN) {
        return bN(NN, RN, nN, (async () => ({
          image: await YN(nN),
          request: NN => ({
            type: "texture",
            url: nN,
            bitmap: NN
          })
        })))
      }(nN, NN))))), (tN => ({
        type: "draw",
        id: tN,
        ...NN,
        size: nN,
        outlineWidth: eN
      })))
    }

    function cN(NN, nN, eN, tN) {
      return GN((eN => function(NN, nN, eN) {
        return bN(NN, XN, nN, (async () => {
          const {
            texture: NN,
            ...tN
          } = await eN();
          return {
            image: await YN(NN),
            request: NN => ({
              type: "model",
              name: nN,
              bitmap: NN,
              geometry: tN
            })
          }
        }))
      }(eN, NN, nN)), (nN => ({
        type: "drawModel",
        id: nN,
        name: NN,
        size: eN,
        outlineWidth: tN
      })))
    }
  },
  40403: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN,
      g: () => HN,
      i: () => uN,
      m: () => dN,
      q: () => FN
    });
    const tN = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      ON = .6,
      VN = {
        width: 2 * tN.across,
        height: 2 * tN.down + tN.up
      };

    function uN(NN, nN) {
      const eN = nN > 0 ? nN + 1 : 0,
        uN = NN * ON - nN / tN.across;
      return Math.max(0, Math.min(uN, (NN - 2 * eN) / VN.height))
    }
    const KN = [15, 15, 15],
      HN = {
        top: 1,
        left: .85,
        right: .7
      };

    function FN(NN, nN, eN, tN) {
      const {
        vertices: ON,
        uvs: KN,
        indices: HN,
        shades: FN
      } = NN, fN = function(NN, nN) {
        const eN = uN(NN, nN),
          tN = VN.width * eN,
          ON = VN.height * eN;
        return {
          left: (NN - tN) / 2,
          top: (NN - ON) / 2,
          width: tN,
          height: ON
        }
      }(eN, tN), rN = new Float32Array(ON.length);
      for (let VN = 0; VN < ON.length; VN += 3) rN[VN] = fN.left + ON[VN] * fN.width, rN[VN + 1] = fN.top + ON[VN + 1] * fN.height, rN[VN + 2] = ON[VN + 2];
      const LN = new Float32Array(eN * eN).fill(-1 / 0),
        BN = new Uint8ClampedArray(eN * eN * 4),
        jN = 255 * NN.alphaCutoff;
      for (let VN = 0; VN < HN.length; VN += 3) {
        const [NN, tN, ON] = [HN[VN], HN[VN + 1], HN[VN + 2]], [uN, fN, dN] = [3 * NN, 3 * tN, 3 * ON], [TN, hN, RN, XN, YN, gN] = [rN[uN], rN[uN + 1], rN[fN], rN[fN + 1], rN[dN], rN[dN + 1]], JN = (RN - TN) * (gN - hN) - (YN - TN) * (XN - hN);
        if (Math.abs(JN) < 1e-9) continue;
        const iN = FN[VN / 3],
          [wN, ZN, bN, GN, sN, cN] = [KN[2 * NN], KN[2 * NN + 1], KN[2 * tN], KN[2 * tN + 1], KN[2 * ON], KN[2 * ON + 1]],
          oN = Math.max(0, Math.floor(Math.min(TN, RN, YN))),
          yN = Math.min(eN - 1, Math.ceil(Math.max(TN, RN, YN))),
          CN = Math.max(0, Math.floor(Math.min(hN, XN, gN))),
          MN = Math.min(eN - 1, Math.ceil(Math.max(hN, XN, gN)));
        for (let VN = CN; VN <= MN; VN++)
          for (let NN = oN; NN <= yN; NN++) {
            const [tN, ON] = [NN + .5, VN + .5], KN = ((tN - TN) * (gN - hN) - (YN - TN) * (ON - hN)) / JN, HN = ((RN - TN) * (ON - hN) - (tN - TN) * (XN - hN)) / JN, FN = 1 - KN - HN;
            if (FN < 0 || KN < 0 || HN < 0) continue;
            const oN = FN * rN[uN + 2] + KN * rN[fN + 2] + HN * rN[dN + 2],
              yN = VN * eN + NN;
            if (oN <= LN[yN]) continue;
            const CN = Math.max(0, Math.min(nN.width - 1, Math.floor((FN * wN + KN * bN + HN * sN) * nN.width))),
              MN = 4 * (Math.max(0, Math.min(nN.height - 1, Math.floor((FN * ZN + KN * GN + HN * cN) * nN.height))) * nN.width + CN);
            nN.pixels[MN + 3] < jN || (LN[yN] = oN, BN[4 * yN] = nN.pixels[MN] * iN, BN[4 * yN + 1] = nN.pixels[MN + 1] * iN, BN[4 * yN + 2] = nN.pixels[MN + 2] * iN, BN[4 * yN + 3] = 255)
          }
      }
      return dN(BN, eN, tN), BN
    }
    let fN = NaN,
      rN = new Int32Array(0);

    function dN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : nN => 0 !== NN[4 * nN + 3];
      const ON = new Uint8Array(nN * nN);
      for (let KN = 0; KN < nN * nN; KN++) ON[KN] = tN(KN) ? 1 : 0;
      const VN = (NN, eN) => NN >= 0 && eN >= 0 && NN < nN && eN < nN && 0 === ON[eN * nN + NN],
        uN = new Float32Array(nN * nN).fill(1 / 0),
        HN = function(NN) {
          if (NN !== fN) {
            const nN = Math.ceil(NN + 1),
              eN = [];
            for (let tN = -nN; tN <= nN; tN++)
              for (let ON = -nN; ON <= nN; ON++) {
                const nN = ON * ON + tN * tN;
                nN > 0 && nN < (NN + 1) ** 2 && eN.push(ON, tN, nN)
              }
            fN = NN, rN = Int32Array.from(eN)
          }
          return rN
        }(eN);
      for (let KN = 0; KN < nN; KN++)
        for (let NN = 0; NN < nN; NN++) {
          if (1 === ON[KN * nN + NN] && (VN(NN - 1, KN) || VN(NN + 1, KN) || VN(NN, KN - 1) || VN(NN, KN + 1)))
            for (let eN = 0; eN < HN.length; eN += 3) {
              const tN = NN + HN[eN],
                ON = KN + HN[eN + 1];
              if (tN >= 0 && ON >= 0 && tN < nN && ON < nN) {
                const NN = ON * nN + tN;
                uN[NN] = Math.min(uN[NN], HN[eN + 2])
              }
            }
        }
      for (let FN = 0; FN < nN * nN; FN++) 1 !== ON[FN] && uN[FN] !== 1 / 0 && (NN.set(KN, 4 * FN), NN[4 * FN + 3] = Math.round(255 * Math.min(1, eN + 1 - Math.sqrt(uN[FN]))))
    }
  },
  39745: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON
    });
    const tN = {
      wait: function(NN) {
        return new Promise((nN => {
          setTimeout(nN, NN)
        }))
      },
      stallMs: 2e4
    };
    class ON {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tN;
        this.url = NN, this.options = nN, this.timing = eN, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = NN
      }
      ready() {
        if (null === this.fetched) {
          const NN = new AbortController;
          this.fetchAbort = NN, this.fetched = this.fetchWithRetries(NN.signal).then((nN => (this.fetchAbort === NN && (this.fetchAbort = null), nN)))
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
      async fetchWithRetries(NN) {
        for (let nN = 0;; nN++) {
          const eN = new URL(this.url);
          if (nN > 0 && eN.searchParams.set("cache-bust", `${Date.now()}-${nN}`), await this.fetchWhole(eN, NN)) return this.scriptUrl = eN, !0;
          if (nN >= 3 || NN.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** nN), NN.aborted) return !1
        }
      }
      async fetchWhole(NN, nN) {
        const eN = new AbortController;
        let tN;
        const ON = () => {
            clearTimeout(tN), tN = setTimeout((() => {
              eN.abort()
            }), this.timing.stallMs)
          },
          VN = () => {
            eN.abort()
          };
        nN.addEventListener("abort", VN, {
          once: !0
        }), ON();
        try {
          var uN;
          const nN = await fetch(NN, {
            signal: eN.signal
          });
          if (!nN.ok) return !1;
          const tN = null === (uN = nN.body) || void 0 === uN ? void 0 : uN.getReader();
          if (!tN) return !1;
          for (;;) {
            const {
              done: NN
            } = await tN.read();
            if (NN) return !0;
            ON()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(tN), nN.removeEventListener("abort", VN)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);