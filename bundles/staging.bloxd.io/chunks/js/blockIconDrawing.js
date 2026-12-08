export const id = 2;
export const ids = [2];
export const modules = {
  40089: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      drawBlockIcon: () => HP,
      drawBlockIconUrl: () => ZP,
      getDrawnBlockIcon: () => LP,
      resetBlockIconDrawingForTests: () => zP
    });
    var AP = RP(40095);
    const fP = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      sP = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      SP = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const GP = 1e-6;

    function lP(PP, JP, RP, AP) {
      let {
        origin: fP,
        across: sP,
        down: SP,
        texture: lP,
        rect: [wP, IP, gP, jP],
        shade: vP
      } = AP;
      const yP = sP.x * SP.y - sP.y * SP.x;
      if (Math.abs(yP) < 1e-9) return;
      const zP = [fP.x, fP.x + sP.x, fP.x + SP.x, fP.x + sP.x + SP.x],
        pP = [fP.y, fP.y + sP.y, fP.y + SP.y, fP.y + sP.y + SP.y],
        xP = Math.max(0, Math.floor(Math.min(...zP))),
        LP = Math.min(RP - 1, Math.ceil(Math.max(...zP))),
        HP = Math.max(0, Math.floor(Math.min(...pP))),
        ZP = Math.min(RP - 1, Math.ceil(Math.max(...pP)));
      for (let nP = HP; nP <= ZP; nP++)
        for (let AP = xP; AP <= LP; AP++) {
          const zP = AP + .5 - fP.x,
            pP = nP + .5 - fP.y,
            xP = (zP * SP.y - pP * SP.x) / yP,
            LP = (sP.x * pP - sP.y * zP) / yP;
          if (xP < -GP || xP > 1 + GP || LP < -GP || LP > 1 + GP) continue;
          const HP = nP * RP + AP;
          JP[HP] = 1;
          const ZP = wP + Math.min(Math.max(xP, 0), 1) * (gP - wP),
            DP = IP + Math.min(Math.max(LP, 0), 1) * (jP - IP),
            TP = Math.min(lP.width - 1, Math.floor(ZP * lP.width)),
            hP = 4 * (Math.min(lP.height - 1, Math.floor(DP * lP.height)) * lP.width + TP),
            aP = lP.pixels[hP + 3] / 255;
          if (0 === aP) continue;
          const YP = 4 * HP,
            iP = PP[YP + 3] / 255 * (1 - aP),
            WP = aP + iP;
          for (let JP = 0; JP < 3; JP++) PP[YP + JP] = (lP.pixels[hP + JP] * vP * aP + PP[YP + JP] * iP) / WP;
          PP[YP + 3] = 255 * WP
        }
    }
    var wP = RP(40099),
      IP = RP(36911);
    const gP = new Map,
      jP = new Map,
      vP = new Map,
      yP = new Map;

    function zP() {
      gP.clear(), jP.clear(), vP.clear(), yP.clear()
    }

    function pP(PP, JP, RP) {
      return `${JP}|${RP}|${PP}`
    }

    function xP(PP, JP, RP) {
      let AP = PP.get(JP);
      return void 0 === AP && (AP = RP().catch((RP => {
        throw PP.delete(JP), RP
      })), PP.set(JP, AP)), AP
    }

    function LP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return jP.get(pP(PP, JP, RP))
    }

    function HP(PP, JP, RP, AP) {
      const fP = pP(PP, JP, RP);
      return xP(gP, fP, (async () => {
        const sP = await nP(AP(PP), JP, RP);
        return jP.set(fP, sP), sP
      }))
    }

    function ZP(PP, JP, RP, AP) {
      return xP(vP, pP(PP, JP, RP), (async () => {
        const fP = AP(PP),
          sP = await (0, wP.e)(fP, JP, RP);
        if (null !== sP) return sP;
        const SP = await nP(fP, JP, RP);
        return (0, IP.p)("encodeMs", (() => SP.toDataURL()))
      }))
    }
    async function nP(PP, JP, RP) {
      let {
        top: GP,
        left: wP,
        right: gP,
        itemType: jP
      } = PP;
      const [vP, yP, zP] = await Promise.all([DP(GP), DP(wP), DP(gP)]);
      return (0, IP.m)(!1), (0, IP.p)("rasterMs", (() => {
        const PP = function(PP, JP, RP, fP) {
            const sP = (0, AP.l)(RP, fP),
              SP = sP * AP.e.across,
              GP = sP * AP.e.down,
              wP = sP * AP.e.up,
              IP = Math.max(...JP.boxes.map((PP => PP[4]))),
              gP = RP / 2,
              jP = GP + (RP - GP - GP - IP * wP) / 2,
              vP = (PP, JP, RP) => ({
                x: gP + (PP - RP) * SP,
                y: jP - GP + (PP + RP) * GP + (IP - JP) * wP
              }),
              yP = (PP, RP, AP, fP, sP, SP) => ({
                origin: PP,
                across: {
                  x: RP.x - PP.x,
                  y: RP.y - PP.y
                },
                down: {
                  x: AP.x - PP.x,
                  y: AP.y - PP.y
                },
                texture: fP,
                rect: JP.cropFaces ? sP : [0, 0, 1, 1],
                shade: SP
              }),
              zP = new Uint8ClampedArray(RP * RP * 4),
              pP = new Uint8Array(RP * RP),
              xP = AP.h;
            for (const [AP, LP, HP, ZP, nP, DP] of JP.boxes) {
              const JP = yP(vP(ZP, nP, DP), vP(ZP, nP, HP), vP(ZP, LP, DP), PP.right, [1 - DP, 1 - nP, 1 - HP, 1 - LP], xP.right),
                fP = yP(vP(AP, nP, DP), vP(ZP, nP, DP), vP(AP, LP, DP), PP.left, [AP, 1 - nP, ZP, 1 - LP], xP.left),
                sP = yP(vP(AP, nP, HP), vP(ZP, nP, HP), vP(AP, nP, DP), PP.top, [AP, HP, ZP, DP], xP.top);
              for (const PP of [JP, fP, sP]) lP(zP, pP, RP, PP)
            }
            return (0, AP.o)(zP, RP, fP, (PP => 1 === pP[PP])), zP
          }({
            top: vP,
            left: yP,
            right: zP
          }, function(PP) {
            return "SlabBlock" === PP ? sP : "StairsBlock" === PP ? SP : fP
          }(jP), JP, RP),
          GP = document.createElement("canvas");
        GP.width = JP, GP.height = JP;
        const wP = GP.getContext("2d", {
          willReadFrequently: !0
        });
        if (!wP) throw new Error("Failed to get 2D context");
        return wP.putImageData(new ImageData(PP, JP, JP), 0, 0), GP
      }))
    }

    function DP(PP) {
      return xP(yP, PP, (async () => {
        const JP = await (0, wP.q)(PP);
        return (0, IP.p)("textureMs", (() => {
          const PP = document.createElement("canvas");
          PP.width = JP.width, PP.height = JP.height;
          const RP = PP.getContext("2d", {
            willReadFrequently: !0
          });
          if (!RP) throw new Error("Failed to get 2D context");
          return RP.drawImage(JP, 0, 0), {
            width: JP.width,
            height: JP.height,
            pixels: RP.getImageData(0, 0, JP.width, JP.height).data
          }
        }))
      }))
    }
  },
  36911: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => yP,
      g: () => vP,
      h: () => IP,
      j: () => gP,
      m: () => lP,
      o: () => wP,
      p: () => GP
    });
    var AP = RP(4492),
      fP = RP(23);
    const sP = {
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

    function SP() {
      return (0, AP.h)("frame")
    }

    function GP(PP, JP) {
      if (!SP()) return JP();
      const RP = performance.now();
      try {
        return JP()
      } finally {
        const JP = performance.now() - RP;
        sP[PP] += JP, sP.maxMs = Math.max(sP.maxMs, JP)
      }
    }

    function lP(PP) {
      SP() && (PP ? sP.modelPageDraws++ : sP.pageDraws++)
    }

    function wP() {
      SP() && sP.workerDraws++
    }

    function IP() {
      SP() && sP.workerAskedMs < 0 && (sP.workerAskedMs = performance.now())
    }

    function gP() {
      SP() && sP.workerStartedMs < 0 && (sP.workerStartedMs = performance.now())
    }
    let jP = null;

    function vP() {
      return jP
    }

    function yP() {
      return {
        ...sP
      }
    }
    fP.m.subscribe("gameJoined", (() => {
      SP() && (sP.maxMs = 0, jP = {
        atJoin: yP(),
        joinedMs: performance.now()
      })
    }))
  },
  40099: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => WP,
      i: () => mP,
      m: () => DP,
      q: () => ZP,
      t: () => TP
    });
    var AP = RP(948),
      fP = RP(115);
    const sP = new(RP(39496).d)(new URL(RP.p + RP.u(3), RP.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var SP = RP(1205),
      GP = RP(2774),
      lP = RP(36911);
    const wP = 1e4,
      IP = 3e4;
    let gP = null,
      jP = null,
      vP = null,
      yP = !1,
      zP = 0;
    const pP = new Map;
    let xP = null;
    const LP = new Map,
      HP = new Map;

    function ZP(PP) {
      const JP = new Promise(((JP, RP) => {
        const AP = new Image;
        AP.crossOrigin = "anonymous", AP.fetchPriority = "high", AP.onload = () => {
          JP(AP)
        }, AP.onerror = () => {
          RP(new Error(`A block icon's texture did not load: ${PP.slice(0,100)}`))
        }, AP.src = PP
      }));
      return (0, GP.f)(JP)
    }

    function nP(PP) {
      var JP, RP;
      yP || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${PP}`), yP = !0, null === (JP = gP) || void 0 === JP || JP.terminate(), gP = null, jP = null, LP.clear(), HP.clear();
      for (const AP of pP.values()) AP(null);
      pP.clear(), null === (RP = xP) || void 0 === RP || RP()
    }

    function DP() {
      return null !== jP
    }

    function TP() {
      return (0, lP.h)(), vP ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === AP.e.ios_icon_worker_v1 && (0, fP.isWebKit)()) return;
        try {
          gP = await async function() {
            return await sP.ready(), sP.start()
          }()
        } catch (GP) {
          return void nP(`did not start (${String(GP)})`)
        }
        let PP = () => {};
        const JP = new Promise((JP => {
          PP = JP
        }));
        gP.onmessage = JP => {
          let {
            data: RP
          } = JP;
          if ("started" === RP.type) jP = gP, (0, lP.j)(), PP();
          else if ("failed" === RP.type) nP(`failed a draw (${RP.message})`);
          else {
            var AP;
            const PP = pP.get(RP.id);
            PP && ((0, lP.o)(), PP(RP.url), pP.delete(RP.id)), null === (AP = xP) || void 0 === AP || AP()
          }
        }, gP.onerror = JP => {
          JP.preventDefault(), nP(`stopped (${JP.message||"its script did not load or run"})`), PP()
        };
        const RP = `did not start in ${IP/1e3} s`;
        await (0, SP.k)(JP, IP, RP).catch((() => {
          nP(RP)
        }))
      }(), vP
    }

    function hP() {
      if (null !== xP || 0 === pP.size) return;
      const PP = new Promise((PP => {
          xP = PP
        })),
        JP = `did not answer in ${wP/1e3} s`;
      (0, SP.k)(PP, wP, JP).then((() => {
        xP = null, hP()
      }), (() => {
        xP = null, nP(JP)
      }))
    }

    function aP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      PP.postMessage(JP, RP)
    }

    function YP(PP, JP, RP, AP) {
      let fP = JP.get(RP);
      return void 0 === fP && (fP = AP().then((async JP => {
        let {
          image: RP,
          request: AP
        } = JP;
        try {
          const JP = await createImageBitmap(RP);
          aP(PP, AP(JP), [JP])
        } catch (fP) {
          nP(`could not take an image (${String(fP)})`)
        }
      })), fP.catch((() => {
        JP.get(RP) === fP && JP.delete(RP)
      })), JP.set(RP, fP)), fP
    }
    async function iP(PP, JP) {
      TP();
      const RP = jP;
      if (null === RP) return null;
      if (await PP(RP), jP !== RP) return null;
      const AP = ++zP;
      return new Promise((PP => {
        pP.set(AP, PP), aP(RP, JP(AP)), hP()
      }))
    }

    function WP(PP, JP, RP) {
      return iP((JP => Promise.all([PP.top, PP.left, PP.right].map((PP => function(PP, JP) {
        return YP(PP, LP, JP, (async () => ({
          image: await ZP(JP),
          request: PP => ({
            type: "texture",
            url: JP,
            bitmap: PP
          })
        })))
      }(JP, PP))))), (AP => ({
        type: "draw",
        id: AP,
        ...PP,
        size: JP,
        outlineWidth: RP
      })))
    }

    function mP(PP, JP, RP, AP) {
      return iP((RP => function(PP, JP, RP) {
        return YP(PP, HP, JP, (async () => {
          const {
            texture: PP,
            ...AP
          } = await RP();
          return {
            image: await ZP(PP),
            request: PP => ({
              type: "model",
              name: JP,
              bitmap: PP,
              geometry: AP
            })
          }
        }))
      }(RP, PP, JP)), (JP => ({
        type: "drawModel",
        id: JP,
        name: PP,
        size: RP,
        outlineWidth: AP
      })))
    }
  },
  40095: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP,
      h: () => lP,
      l: () => SP,
      o: () => jP,
      q: () => wP
    });
    const AP = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      fP = .6,
      sP = {
        width: 2 * AP.across,
        height: 2 * AP.down + AP.up
      };

    function SP(PP, JP) {
      const RP = JP > 0 ? JP + 1 : 0,
        SP = PP * fP - JP / AP.across;
      return Math.max(0, Math.min(SP, (PP - 2 * RP) / sP.height))
    }
    const GP = [15, 15, 15],
      lP = {
        top: 1,
        left: .85,
        right: .7
      };

    function wP(PP, JP, RP, AP) {
      const {
        vertices: fP,
        uvs: GP,
        indices: lP,
        shades: wP
      } = PP, IP = function(PP, JP) {
        const RP = SP(PP, JP),
          AP = sP.width * RP,
          fP = sP.height * RP;
        return {
          left: (PP - AP) / 2,
          top: (PP - fP) / 2,
          width: AP,
          height: fP
        }
      }(RP, AP), gP = new Float32Array(fP.length);
      for (let sP = 0; sP < fP.length; sP += 3) gP[sP] = IP.left + fP[sP] * IP.width, gP[sP + 1] = IP.top + fP[sP + 1] * IP.height, gP[sP + 2] = fP[sP + 2];
      const vP = new Float32Array(RP * RP).fill(-1 / 0),
        yP = new Uint8ClampedArray(RP * RP * 4),
        zP = 255 * PP.alphaCutoff;
      for (let sP = 0; sP < lP.length; sP += 3) {
        const [PP, AP, fP] = [lP[sP], lP[sP + 1], lP[sP + 2]], [SP, IP, jP] = [3 * PP, 3 * AP, 3 * fP], [pP, xP, LP, HP, ZP, nP] = [gP[SP], gP[SP + 1], gP[IP], gP[IP + 1], gP[jP], gP[jP + 1]], DP = (LP - pP) * (nP - xP) - (ZP - pP) * (HP - xP);
        if (Math.abs(DP) < 1e-9) continue;
        const TP = wP[sP / 3],
          [hP, aP, YP, iP, WP, mP] = [GP[2 * PP], GP[2 * PP + 1], GP[2 * AP], GP[2 * AP + 1], GP[2 * fP], GP[2 * fP + 1]],
          OP = Math.max(0, Math.floor(Math.min(pP, LP, ZP))),
          rP = Math.min(RP - 1, Math.ceil(Math.max(pP, LP, ZP))),
          XP = Math.max(0, Math.floor(Math.min(xP, HP, nP))),
          oP = Math.min(RP - 1, Math.ceil(Math.max(xP, HP, nP)));
        for (let sP = XP; sP <= oP; sP++)
          for (let PP = OP; PP <= rP; PP++) {
            const [AP, fP] = [PP + .5, sP + .5], GP = ((AP - pP) * (nP - xP) - (ZP - pP) * (fP - xP)) / DP, lP = ((LP - pP) * (fP - xP) - (AP - pP) * (HP - xP)) / DP, wP = 1 - GP - lP;
            if (wP < 0 || GP < 0 || lP < 0) continue;
            const OP = wP * gP[SP + 2] + GP * gP[IP + 2] + lP * gP[jP + 2],
              rP = sP * RP + PP;
            if (OP <= vP[rP]) continue;
            const XP = Math.max(0, Math.min(JP.width - 1, Math.floor((wP * hP + GP * YP + lP * WP) * JP.width))),
              oP = 4 * (Math.max(0, Math.min(JP.height - 1, Math.floor((wP * aP + GP * iP + lP * mP) * JP.height))) * JP.width + XP);
            JP.pixels[oP + 3] < zP || (vP[rP] = OP, yP[4 * rP] = JP.pixels[oP] * TP, yP[4 * rP + 1] = JP.pixels[oP + 1] * TP, yP[4 * rP + 2] = JP.pixels[oP + 2] * TP, yP[4 * rP + 3] = 255)
          }
      }
      return jP(yP, RP, AP), yP
    }
    let IP = NaN,
      gP = new Int32Array(0);

    function jP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : JP => 0 !== PP[4 * JP + 3];
      const fP = new Uint8Array(JP * JP);
      for (let GP = 0; GP < JP * JP; GP++) fP[GP] = AP(GP) ? 1 : 0;
      const sP = (PP, RP) => PP >= 0 && RP >= 0 && PP < JP && RP < JP && 0 === fP[RP * JP + PP],
        SP = new Float32Array(JP * JP).fill(1 / 0),
        lP = function(PP) {
          if (PP !== IP) {
            const JP = Math.ceil(PP + 1),
              RP = [];
            for (let AP = -JP; AP <= JP; AP++)
              for (let fP = -JP; fP <= JP; fP++) {
                const JP = fP * fP + AP * AP;
                JP > 0 && JP < (PP + 1) ** 2 && RP.push(fP, AP, JP)
              }
            IP = PP, gP = Int32Array.from(RP)
          }
          return gP
        }(RP);
      for (let GP = 0; GP < JP; GP++)
        for (let PP = 0; PP < JP; PP++) {
          if (1 === fP[GP * JP + PP] && (sP(PP - 1, GP) || sP(PP + 1, GP) || sP(PP, GP - 1) || sP(PP, GP + 1)))
            for (let RP = 0; RP < lP.length; RP += 3) {
              const AP = PP + lP[RP],
                fP = GP + lP[RP + 1];
              if (AP >= 0 && fP >= 0 && AP < JP && fP < JP) {
                const PP = fP * JP + AP;
                SP[PP] = Math.min(SP[PP], lP[RP + 2])
              }
            }
        }
      for (let wP = 0; wP < JP * JP; wP++) 1 !== fP[wP] && SP[wP] !== 1 / 0 && (PP.set(GP, 4 * wP), PP[4 * wP + 3] = Math.round(255 * Math.min(1, RP + 1 - Math.sqrt(SP[wP]))))
    }
  },
  39496: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP
    });
    const AP = {
      wait: function(PP) {
        return new Promise((JP => {
          setTimeout(JP, PP)
        }))
      },
      stallMs: 2e4
    };
    class fP {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AP;
        this.url = PP, this.options = JP, this.timing = RP, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = PP
      }
      ready() {
        if (null === this.fetched) {
          const PP = new AbortController;
          this.fetchAbort = PP, this.fetched = this.fetchWithRetries(PP.signal).then((JP => (this.fetchAbort === PP && (this.fetchAbort = null), JP)))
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
      async fetchWithRetries(PP) {
        for (let JP = 0;; JP++) {
          const RP = new URL(this.url);
          if (JP > 0 && RP.searchParams.set("cache-bust", `${Date.now()}-${JP}`), await this.fetchWhole(RP, PP)) return this.scriptUrl = RP, !0;
          if (JP >= 3 || PP.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** JP), PP.aborted) return !1
        }
      }
      async fetchWhole(PP, JP) {
        const RP = new AbortController;
        let AP;
        const fP = () => {
            clearTimeout(AP), AP = setTimeout((() => {
              RP.abort()
            }), this.timing.stallMs)
          },
          sP = () => {
            RP.abort()
          };
        JP.addEventListener("abort", sP, {
          once: !0
        }), fP();
        try {
          var SP;
          const JP = await fetch(PP, {
            signal: RP.signal
          });
          if (!JP.ok) return !1;
          const AP = null === (SP = JP.body) || void 0 === SP ? void 0 : SP.getReader();
          if (!AP) return !1;
          for (;;) {
            const {
              done: PP
            } = await AP.read();
            if (PP) return !0;
            fP()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(AP), JP.removeEventListener("abort", sP)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);