export const id = 290;
export const ids = [290];
export const modules = {
  40452: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      PartyStripFigures: () => TN
    });
    var tN = eN(77),
      ON = eN(6664),
      VN = eN(37488),
      uN = eN(40459),
      KN = eN(40489),
      HN = eN(6655),
      FN = eN(1060),
      fN = eN(39726),
      rN = eN(39736),
      dN = eN(6662);

    function LN(NN) {
      if (FN.F) return (0, fN.b)(NN);
      const nN = requestAnimationFrame(NN);
      return () => {
        cancelAnimationFrame(nN)
      }
    }
    class BN {
      constructor(NN, nN, eN) {
        this.container = NN, this.onDone = eN, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.kr = () => {
          this.frame++;
          let NN = !1,
            nN = 0;
          if (this.keys.forEach(((eN, tN) => {
              var ON;
              if (void 0 !== dN.f.current().still(eN)) return;
              nN++;
              const VN = function(NN, nN, eN) {
                const tN = NN.getBoundingClientRect(),
                  ON = tN.left + nN * tN.width / eN,
                  VN = tN.left + (nN + 1) * tN.width / eN,
                  uN = (ON + VN) / 2;
                let KN = null;
                for (const jN of NN.querySelectorAll("canvas")) {
                  const NN = jN.getBoundingClientRect();
                  "hidden" === jN.style.visibility || 0 === NN.width || uN < NN.left || uN >= NN.right || (null === KN || Math.abs(NN.left + NN.width / 2 - uN) < Math.abs(KN.rect.left + KN.rect.width / 2 - uN)) && (KN = {
                    canvas: jN,
                    rect: NN
                  })
                }
                if (null === KN) return null;
                const {
                  canvas: HN,
                  rect: FN
                } = KN, fN = HN.width / FN.width, rN = Math.max(FN.top, tN.top), dN = Math.min(FN.bottom, tN.bottom), LN = Math.round((Math.max(FN.left, ON) - FN.left) * fN), BN = Math.round((rN - FN.top) * fN);
                return {
                  canvas: HN,
                  x: LN,
                  y: BN,
                  width: Math.round((Math.min(FN.right, VN) - FN.left) * fN) - LN,
                  height: Math.round((dN - FN.top) * fN) - BN
                }
              }(this.container, tN, this.keys.length);
              if (null === VN) return void this.shownSince.delete(tN);
              const uN = null !== (ON = this.shownSince.get(tN)) && void 0 !== ON ? ON : this.frame;
              if (this.shownSince.set(tN, uN), NN || this.frame - uN < 20) return;
              NN = !0;
              const KN = (0, rN.h)(VN);
              null !== KN ? (dN.f.keep(eN, KN), nN--) : this.shownSince.set(tN, this.frame)
            })), 0 === nN) return this.stop(), void this.onDone();
          this.cancelFrame = LN(this.kr)
        }, this.keys = (0, dN.e)(nN), this.endAfter(6e4), this.cancelFrame = LN(this.kr)
      }
      drawn() {
        this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
      }
      stop() {
        this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
      }
      endAfter(NN) {
        this.timeoutIds.push(setTimeout((() => {
          this.stop(), this.onDone()
        }), NN))
      }
    }
    var jN = eN(1521);
    const TN = (0, tN.memo)((function(NN) {
      let {
        people: nN,
        onShown: eN,
        onStills: FN
      } = NN;
      const fN = (0, tN.useRef)(null),
        rN = (0, tN.useRef)(eN);
      rN.current = eN;
      const dN = (0, tN.useRef)(!1),
        LN = (0, tN.useRef)(null),
        TN = nN.map((NN => Object.entries((0, ON.n)(NN.cosmetics)))),
        hN = JSON.stringify(TN),
        RN = (0, tN.useMemo)((() => {
          const NN = TN.map(((NN, nN) => ({
            cosmetics: NN,
            size: 0 === nN ? HN.e : HN.i,
            YG: null,
            animation: uN.i,
            lift: HN.d
          })));
          return {
            figures: NN,
            shown: NN.map((() => !0)),
            onDrawn: () => {
              var NN, nN;
              dN.current = !0, null === (NN = LN.current) || void 0 === NN || NN.drawn(), null === (nN = rN.current) || void 0 === nN || nN.call(rN, !0)
            }
          }
        }), [hN]);
      (0, KN.b)(fN, VN.c, RN), (0, tN.useEffect)((() => {
        var NN;
        dN.current = !1, null === (NN = rN.current) || void 0 === NN || NN.call(rN, !1)
      }), [RN]);
      const XN = void 0 !== FN;
      return (0, tN.useEffect)((() => {
        if (!XN) return;
        const NN = new BN(fN.current, nN, FN);
        return dN.current && NN.drawn(), LN.current = NN, () => {
          NN.stop(), LN.current = null
        }
      }), [XN, hN]), (0, jN.jsx)("div", {
        className: "PartyStripFigures",
        ref: fN
      })
    }))
  },
  40489: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => VN
    });
    var tN = eN(77),
      ON = eN(5229);

    function VN(NN, nN, eN) {
      const VN = (0, tN.useRef)(null),
        {
          width: uN,
          height: KN
        } = (0, ON.e)(NN);
      (0, tN.useEffect)((() => {
        const eN = nN(NN.current);
        return VN.current = eN, () => {
          eN.close(), VN.current = null
        }
      }), [NN, nN]), (0, tN.useEffect)((() => {
        uN <= 0 || KN <= 0 || VN.current.resize(uN, KN)
      }), [uN, KN]), (0, tN.useEffect)((() => {
        VN.current.show(eN)
      }), [eN])
    }
  },
  40459: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => dN,
      f: () => rN,
      i: () => HN
    });
    var tN = eN(40475),
      ON = eN(40467);

    function VN(NN, nN) {
      let [eN, tN, ON] = NN;
      return [0, .5, 1].map((NN => ({
        timeFraction: NN,
        rotation: {
          Vt: "catmull-rom-spline",
          point: [eN, tN, ON + (.5 === NN ? nN : 0)]
        }
      })))
    }

    function uN(NN, nN, eN) {
      return {
        Nt: 3200,
        loop: !0,
        et: {
          Root: {
            timeline: [0, .5, 1].map((NN => ({
              timeFraction: NN,
              position: {
                Vt: "catmull-rom-spline",
                point: [0, .5 === NN ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((NN => ({
              timeFraction: NN,
              rotation: {
                Vt: "catmull-rom-spline",
                point: [0, .25 === NN ? .12 : .75 === NN ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: VN(NN, eN)
          },
          ArmRightMesh: {
            timeline: VN(nN, -eN)
          }
        }
      }
    }
    const KN = uN([0, 0, 0], [0, 0, 0], .07),
      HN = (0, ON.d)((0, tN.d)(KN), "mobIdle"),
      FN = uN([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      fN = uN([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      rN = (0, ON.d)((0, tN.d)(FN), "gunReady"),
      dN = (0, ON.d)((0, tN.d)(fN), "gunAimed")
  },
  40467: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON,
      h: () => VN
    });
    const tN = new WeakMap;

    function ON(NN, nN) {
      return tN.set(NN, nN), NN
    }

    function VN(NN) {
      var nN;
      return null !== (nN = tN.get(NN)) && void 0 !== nN ? nN : null
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);