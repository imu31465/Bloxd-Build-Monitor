export const id = 2;
export const ids = [2];
export const modules = {
  38545: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      drawBlockIcon: () => RC,
      drawBlockIconUrl: () => EC,
      getDrawnBlockIcon: () => XC,
      resetBlockIconDrawingForTests: () => rC
    });
    var oC = lC(38551);
    const aC = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      PC = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      AC = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const KC = 1e-6;

    function LC(CC, DC, lC, oC) {
      let {
        origin: aC,
        across: PC,
        down: AC,
        texture: LC,
        rect: [vC, bC, cC, hC],
        shade: kC
      } = oC;
      const QC = PC.x * AC.y - PC.y * AC.x;
      if (Math.abs(QC) < 1e-9) return;
      const rC = [aC.x, aC.x + PC.x, aC.x + AC.x, aC.x + PC.x + AC.x],
        yC = [aC.y, aC.y + PC.y, aC.y + AC.y, aC.y + PC.y + AC.y],
        iC = Math.max(0, Math.floor(Math.min(...rC))),
        XC = Math.min(lC - 1, Math.ceil(Math.max(...rC))),
        RC = Math.max(0, Math.floor(Math.min(...yC))),
        EC = Math.min(lC - 1, Math.ceil(Math.max(...yC)));
      for (let xC = RC; xC <= EC; xC++)
        for (let oC = iC; oC <= XC; oC++) {
          const rC = oC + .5 - aC.x,
            yC = xC + .5 - aC.y,
            iC = (rC * AC.y - yC * AC.x) / QC,
            XC = (PC.x * yC - PC.y * rC) / QC;
          if (iC < -KC || iC > 1 + KC || XC < -KC || XC > 1 + KC) continue;
          const RC = xC * lC + oC;
          DC[RC] = 1;
          const EC = vC + Math.min(Math.max(iC, 0), 1) * (cC - vC),
            nC = bC + Math.min(Math.max(XC, 0), 1) * (hC - bC),
            wC = Math.min(LC.width - 1, Math.floor(EC * LC.width)),
            uC = 4 * (Math.min(LC.height - 1, Math.floor(nC * LC.height)) * LC.width + wC),
            jC = LC.pixels[uC + 3] / 255;
          if (0 === jC) continue;
          const SC = 4 * RC,
            BC = CC[SC + 3] / 255 * (1 - jC),
            sC = jC + BC;
          for (let DC = 0; DC < 3; DC++) CC[SC + DC] = (LC.pixels[uC + DC] * kC * jC + CC[SC + DC] * BC) / sC;
          CC[SC + 3] = 255 * sC
        }
    }
    var vC = lC(38560),
      bC = lC(35672);
    const cC = new Map,
      hC = new Map,
      kC = new Map,
      QC = new Map;

    function rC() {
      cC.clear(), hC.clear(), kC.clear(), QC.clear()
    }

    function yC(CC, DC, lC) {
      return `${DC}|${lC}|${CC}`
    }

    function iC(CC, DC, lC) {
      let oC = CC.get(DC);
      return void 0 === oC && (oC = lC().catch((lC => {
        throw CC.delete(DC), lC
      })), CC.set(DC, oC)), oC
    }

    function XC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return hC.get(yC(CC, DC, lC))
    }

    function RC(CC, DC, lC, oC) {
      const aC = yC(CC, DC, lC);
      return iC(cC, aC, (async () => {
        const PC = await xC(oC(CC), DC, lC);
        return hC.set(aC, PC), PC
      }))
    }

    function EC(CC, DC, lC, oC) {
      return iC(kC, yC(CC, DC, lC), (async () => {
        const aC = oC(CC),
          PC = await (0, vC.c)(aC, DC, lC);
        if (null !== PC) return PC;
        const AC = await xC(aC, DC, lC);
        return (0, bC.p)("encodeMs", (() => AC.toDataURL()))
      }))
    }
    async function xC(CC, DC, lC) {
      let {
        top: KC,
        left: vC,
        right: cC,
        itemType: hC
      } = CC;
      const [kC, QC, rC] = await Promise.all([nC(KC), nC(vC), nC(cC)]);
      return (0, bC.j)(!1), (0, bC.p)("rasterMs", (() => {
        const CC = function(CC, DC, lC, aC) {
            const PC = (0, oC.i)(lC, aC),
              AC = PC * oC.d.across,
              KC = PC * oC.d.down,
              vC = PC * oC.d.up,
              bC = Math.max(...DC.boxes.map((CC => CC[4]))),
              cC = lC / 2,
              hC = KC + (lC - KC - KC - bC * vC) / 2,
              kC = (CC, DC, lC) => ({
                x: cC + (CC - lC) * AC,
                y: hC - KC + (CC + lC) * KC + (bC - DC) * vC
              }),
              QC = (CC, lC, oC, aC, PC, AC) => ({
                origin: CC,
                across: {
                  x: lC.x - CC.x,
                  y: lC.y - CC.y
                },
                down: {
                  x: oC.x - CC.x,
                  y: oC.y - CC.y
                },
                texture: aC,
                rect: DC.cropFaces ? PC : [0, 0, 1, 1],
                shade: AC
              }),
              rC = new Uint8ClampedArray(lC * lC * 4),
              yC = new Uint8Array(lC * lC),
              iC = oC.e;
            for (const [oC, XC, RC, EC, xC, nC] of DC.boxes) {
              const DC = QC(kC(EC, xC, nC), kC(EC, xC, RC), kC(EC, XC, nC), CC.right, [1 - nC, 1 - xC, 1 - RC, 1 - XC], iC.right),
                aC = QC(kC(oC, xC, nC), kC(EC, xC, nC), kC(oC, XC, nC), CC.left, [oC, 1 - xC, EC, 1 - XC], iC.left),
                PC = QC(kC(oC, xC, RC), kC(EC, xC, RC), kC(oC, xC, nC), CC.top, [oC, RC, EC, nC], iC.top);
              for (const CC of [DC, aC, PC]) LC(rC, yC, lC, CC)
            }
            return (0, oC.l)(rC, lC, aC, (CC => 1 === yC[CC])), rC
          }({
            top: kC,
            left: QC,
            right: rC
          }, function(CC) {
            return "SlabBlock" === CC ? PC : "StairsBlock" === CC ? AC : aC
          }(hC), DC, lC),
          KC = document.createElement("canvas");
        KC.width = DC, KC.height = DC;
        const vC = KC.getContext("2d", {
          willReadFrequently: !0
        });
        if (!vC) throw new Error("Failed to get 2D context");
        return vC.putImageData(new ImageData(CC, DC, DC), 0, 0), KC
      }))
    }

    function nC(CC) {
      return iC(QC, CC, (async () => {
        const DC = await (0, vC.h)(CC);
        return (0, bC.p)("textureMs", (() => {
          const CC = document.createElement("canvas");
          CC.width = DC.width, CC.height = DC.height;
          const lC = CC.getContext("2d", {
            willReadFrequently: !0
          });
          if (!lC) throw new Error("Failed to get 2D context");
          return lC.drawImage(DC, 0, 0), {
            width: DC.width,
            height: DC.height,
            pixels: lC.getImageData(0, 0, DC.width, DC.height).data
          }
        }))
      }))
    }
  },
  35672: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => QC,
      c: () => kC,
      g: () => bC,
      h: () => cC,
      j: () => LC,
      l: () => vC,
      p: () => KC
    });
    var oC = lC(4101),
      aC = lC(29);
    const PC = {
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

    function AC() {
      return (0, oC.s)("frame")
    }

    function KC(CC, DC) {
      if (!AC()) return DC();
      const lC = performance.now();
      try {
        return DC()
      } finally {
        const DC = performance.now() - lC;
        PC[CC] += DC, PC.maxMs = Math.max(PC.maxMs, DC)
      }
    }

    function LC(CC) {
      AC() && (CC ? PC.modelPageDraws++ : PC.pageDraws++)
    }

    function vC() {
      AC() && PC.workerDraws++
    }

    function bC() {
      AC() && PC.workerAskedMs < 0 && (PC.workerAskedMs = performance.now())
    }

    function cC() {
      AC() && PC.workerStartedMs < 0 && (PC.workerStartedMs = performance.now())
    }
    let hC = null;

    function kC() {
      return hC
    }

    function QC() {
      return {
        ...PC
      }
    }
    aC.h.subscribe("gameJoined", (() => {
      AC() && (PC.maxMs = 0, hC = {
        atJoin: QC(),
        joinedMs: performance.now()
      })
    }))
  },
  38560: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => sC,
      d: () => ZC,
      e: () => nC,
      h: () => EC,
      i: () => wC
    });
    var oC = lC(305),
      aC = lC(125);
    const PC = new(lC(38175).e)(new URL(lC.p + lC.u(3), lC.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var AC = lC(1907),
      KC = lC(2471),
      LC = lC(35672);
    const vC = 1e4,
      bC = 3e4;
    let cC = null,
      hC = null,
      kC = null,
      QC = !1,
      rC = 0;
    const yC = new Map;
    let iC = null;
    const XC = new Map,
      RC = new Map;

    function EC(CC) {
      const DC = new Promise(((DC, lC) => {
        const oC = new Image;
        oC.crossOrigin = "anonymous", oC.fetchPriority = "high", oC.onload = () => {
          DC(oC)
        }, oC.onerror = () => {
          lC(new Error(`A block icon's texture did not load: ${CC.slice(0,100)}`))
        }, oC.src = CC
      }));
      return (0, KC.g)(DC)
    }

    function xC(CC) {
      var DC, lC;
      QC || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${CC}`), QC = !0, null === (DC = cC) || void 0 === DC || DC.terminate(), cC = null, hC = null, XC.clear(), RC.clear();
      for (const oC of yC.values()) oC(null);
      yC.clear(), null === (lC = iC) || void 0 === lC || lC()
    }

    function nC() {
      return null !== hC
    }

    function wC() {
      return (0, LC.g)(), kC ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === oC.e.ios_icon_worker_v1 && (0, aC.isWebKit)()) return;
        try {
          cC = await async function() {
            return await PC.ready(), PC.start()
          }()
        } catch (KC) {
          return void xC(`did not start (${String(KC)})`)
        }
        let CC = () => {};
        const DC = new Promise((DC => {
          CC = DC
        }));
        cC.onmessage = DC => {
          let {
            data: lC
          } = DC;
          if ("started" === lC.type) hC = cC, (0, LC.h)(), CC();
          else if ("failed" === lC.type) xC(`failed a draw (${lC.message})`);
          else {
            var oC;
            const CC = yC.get(lC.id);
            CC && ((0, LC.l)(), CC(lC.url), yC.delete(lC.id)), null === (oC = iC) || void 0 === oC || oC()
          }
        }, cC.onerror = DC => {
          DC.preventDefault(), xC(`stopped (${DC.message||"its script did not load or run"})`), CC()
        };
        const lC = `did not start in ${bC/1e3} s`;
        await (0, AC.j)(DC, bC, lC).catch((() => {
          xC(lC)
        }))
      }(), kC
    }

    function uC() {
      if (null !== iC || 0 === yC.size) return;
      const CC = new Promise((CC => {
          iC = CC
        })),
        DC = `did not answer in ${vC/1e3} s`;
      (0, AC.j)(CC, vC, DC).then((() => {
        iC = null, uC()
      }), (() => {
        iC = null, xC(DC)
      }))
    }

    function jC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      CC.postMessage(DC, lC)
    }

    function SC(CC, DC, lC, oC) {
      let aC = DC.get(lC);
      return void 0 === aC && (aC = oC().then((async DC => {
        let {
          image: lC,
          request: oC
        } = DC;
        try {
          const DC = await createImageBitmap(lC);
          jC(CC, oC(DC), [DC])
        } catch (aC) {
          xC(`could not take an image (${String(aC)})`)
        }
      })), aC.catch((() => {
        DC.get(lC) === aC && DC.delete(lC)
      })), DC.set(lC, aC)), aC
    }
    async function BC(CC, DC) {
      wC();
      const lC = hC;
      if (null === lC) return null;
      if (await CC(lC), hC !== lC) return null;
      const oC = ++rC;
      return new Promise((CC => {
        yC.set(oC, CC), jC(lC, DC(oC)), uC()
      }))
    }

    function sC(CC, DC, lC) {
      return BC((DC => Promise.all([CC.top, CC.left, CC.right].map((CC => function(CC, DC) {
        return SC(CC, XC, DC, (async () => ({
          image: await EC(DC),
          request: CC => ({
            type: "texture",
            url: DC,
            bitmap: CC
          })
        })))
      }(DC, CC))))), (oC => ({
        type: "draw",
        id: oC,
        ...CC,
        size: DC,
        outlineWidth: lC
      })))
    }

    function ZC(CC, DC, lC, oC) {
      return BC((lC => function(CC, DC, lC) {
        return SC(CC, RC, DC, (async () => {
          const {
            texture: CC,
            ...oC
          } = await lC();
          return {
            image: await EC(CC),
            request: CC => ({
              type: "model",
              name: DC,
              bitmap: CC,
              geometry: oC
            })
          }
        }))
      }(lC, CC, DC)), (DC => ({
        type: "drawModel",
        id: DC,
        name: CC,
        size: lC,
        outlineWidth: oC
      })))
    }
  },
  38551: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC,
      e: () => LC,
      i: () => AC,
      l: () => hC,
      p: () => vC
    });
    const oC = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      aC = .6,
      PC = {
        width: 2 * oC.across,
        height: 2 * oC.down + oC.up
      };

    function AC(CC, DC) {
      const lC = DC > 0 ? DC + 1 : 0,
        AC = CC * aC - DC / oC.across;
      return Math.max(0, Math.min(AC, (CC - 2 * lC) / PC.height))
    }
    const KC = [15, 15, 15],
      LC = {
        top: 1,
        left: .85,
        right: .7
      };

    function vC(CC, DC, lC, oC) {
      const {
        vertices: aC,
        uvs: KC,
        indices: LC,
        shades: vC
      } = CC, bC = function(CC, DC) {
        const lC = AC(CC, DC),
          oC = PC.width * lC,
          aC = PC.height * lC;
        return {
          left: (CC - oC) / 2,
          top: (CC - aC) / 2,
          width: oC,
          height: aC
        }
      }(lC, oC), cC = new Float32Array(aC.length);
      for (let PC = 0; PC < aC.length; PC += 3) cC[PC] = bC.left + aC[PC] * bC.width, cC[PC + 1] = bC.top + aC[PC + 1] * bC.height, cC[PC + 2] = aC[PC + 2];
      const kC = new Float32Array(lC * lC).fill(-1 / 0),
        QC = new Uint8ClampedArray(lC * lC * 4),
        rC = 255 * CC.alphaCutoff;
      for (let PC = 0; PC < LC.length; PC += 3) {
        const [CC, oC, aC] = [LC[PC], LC[PC + 1], LC[PC + 2]], [AC, bC, hC] = [3 * CC, 3 * oC, 3 * aC], [yC, iC, XC, RC, EC, xC] = [cC[AC], cC[AC + 1], cC[bC], cC[bC + 1], cC[hC], cC[hC + 1]], nC = (XC - yC) * (xC - iC) - (EC - yC) * (RC - iC);
        if (Math.abs(nC) < 1e-9) continue;
        const wC = vC[PC / 3],
          [uC, jC, SC, BC, sC, ZC] = [KC[2 * CC], KC[2 * CC + 1], KC[2 * oC], KC[2 * oC + 1], KC[2 * aC], KC[2 * aC + 1]],
          UC = Math.max(0, Math.floor(Math.min(yC, XC, EC))),
          TC = Math.min(lC - 1, Math.ceil(Math.max(yC, XC, EC))),
          dC = Math.max(0, Math.floor(Math.min(iC, RC, xC))),
          MC = Math.min(lC - 1, Math.ceil(Math.max(iC, RC, xC)));
        for (let PC = dC; PC <= MC; PC++)
          for (let CC = UC; CC <= TC; CC++) {
            const [oC, aC] = [CC + .5, PC + .5], KC = ((oC - yC) * (xC - iC) - (EC - yC) * (aC - iC)) / nC, LC = ((XC - yC) * (aC - iC) - (oC - yC) * (RC - iC)) / nC, vC = 1 - KC - LC;
            if (vC < 0 || KC < 0 || LC < 0) continue;
            const UC = vC * cC[AC + 2] + KC * cC[bC + 2] + LC * cC[hC + 2],
              TC = PC * lC + CC;
            if (UC <= kC[TC]) continue;
            const dC = Math.max(0, Math.min(DC.width - 1, Math.floor((vC * uC + KC * SC + LC * sC) * DC.width))),
              MC = 4 * (Math.max(0, Math.min(DC.height - 1, Math.floor((vC * jC + KC * BC + LC * ZC) * DC.height))) * DC.width + dC);
            DC.pixels[MC + 3] < rC || (kC[TC] = UC, QC[4 * TC] = DC.pixels[MC] * wC, QC[4 * TC + 1] = DC.pixels[MC + 1] * wC, QC[4 * TC + 2] = DC.pixels[MC + 2] * wC, QC[4 * TC + 3] = 255)
          }
      }
      return hC(QC, lC, oC), QC
    }
    let bC = NaN,
      cC = new Int32Array(0);

    function hC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DC => 0 !== CC[4 * DC + 3];
      const aC = new Uint8Array(DC * DC);
      for (let KC = 0; KC < DC * DC; KC++) aC[KC] = oC(KC) ? 1 : 0;
      const PC = (CC, lC) => CC >= 0 && lC >= 0 && CC < DC && lC < DC && 0 === aC[lC * DC + CC],
        AC = new Float32Array(DC * DC).fill(1 / 0),
        LC = function(CC) {
          if (CC !== bC) {
            const DC = Math.ceil(CC + 1),
              lC = [];
            for (let oC = -DC; oC <= DC; oC++)
              for (let aC = -DC; aC <= DC; aC++) {
                const DC = aC * aC + oC * oC;
                DC > 0 && DC < (CC + 1) ** 2 && lC.push(aC, oC, DC)
              }
            bC = CC, cC = Int32Array.from(lC)
          }
          return cC
        }(lC);
      for (let KC = 0; KC < DC; KC++)
        for (let CC = 0; CC < DC; CC++) {
          if (1 === aC[KC * DC + CC] && (PC(CC - 1, KC) || PC(CC + 1, KC) || PC(CC, KC - 1) || PC(CC, KC + 1)))
            for (let lC = 0; lC < LC.length; lC += 3) {
              const oC = CC + LC[lC],
                aC = KC + LC[lC + 1];
              if (oC >= 0 && aC >= 0 && oC < DC && aC < DC) {
                const CC = aC * DC + oC;
                AC[CC] = Math.min(AC[CC], LC[lC + 2])
              }
            }
        }
      for (let vC = 0; vC < DC * DC; vC++) 1 !== aC[vC] && AC[vC] !== 1 / 0 && (CC.set(KC, 4 * vC), CC[4 * vC + 3] = Math.round(255 * Math.min(1, lC + 1 - Math.sqrt(AC[vC]))))
    }
  },
  38175: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC
    });
    const oC = {
      wait: function(CC) {
        return new Promise((DC => {
          setTimeout(DC, CC)
        }))
      },
      stallMs: 2e4
    };
    class aC {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oC;
        this.url = CC, this.options = DC, this.timing = lC, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = CC
      }
      ready() {
        if (null === this.fetched) {
          const CC = new AbortController;
          this.fetchAbort = CC, this.fetched = this.fetchWithRetries(CC.signal).then((DC => (this.fetchAbort === CC && (this.fetchAbort = null), DC)))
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
      async fetchWithRetries(CC) {
        for (let DC = 0;; DC++) {
          const lC = new URL(this.url);
          if (DC > 0 && lC.searchParams.set("cache-bust", `${Date.now()}-${DC}`), await this.fetchWhole(lC, CC)) return this.scriptUrl = lC, !0;
          if (DC >= 3 || CC.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** DC), CC.aborted) return !1
        }
      }
      async fetchWhole(CC, DC) {
        const lC = new AbortController;
        let oC;
        const aC = () => {
            clearTimeout(oC), oC = setTimeout((() => {
              lC.abort()
            }), this.timing.stallMs)
          },
          PC = () => {
            lC.abort()
          };
        DC.addEventListener("abort", PC, {
          once: !0
        }), aC();
        try {
          var AC;
          const DC = await fetch(CC, {
            signal: lC.signal
          });
          if (!DC.ok) return !1;
          const oC = null === (AC = DC.body) || void 0 === AC ? void 0 : AC.getReader();
          if (!oC) return !1;
          for (;;) {
            const {
              done: CC
            } = await oC.read();
            if (CC) return !0;
            aC()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(oC), DC.removeEventListener("abort", PC)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);