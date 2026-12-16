export const id = 323;
export const ids = [323];
export const modules = {
  42138: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      PartyStripFigures: () => hI
    });
    var pI = iI(66),
      rI = iI(7271),
      mI = iI(39196),
      EI = iI(42143),
      gI = iI(42162),
      wI = iI(7257),
      MI = iI(41604),
      uI = iI(41613),
      xI = iI(7267);

    function kI(II) {
      return (0, MI.e)(II)
    }
    class eI {
      constructor(II, JI, iI) {
        this.container = II, this.onDone = iI, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.Tx = () => {
          this.frame++;
          let II = !1,
            JI = 0;
          if (this.keys.forEach(((iI, pI) => {
              var rI;
              if (void 0 !== xI.e.current().still(iI)) return;
              JI++;
              const mI = function(II, JI, iI) {
                const pI = II.getBoundingClientRect(),
                  rI = pI.left + JI * pI.width / iI,
                  mI = pI.left + (JI + 1) * pI.width / iI,
                  EI = (rI + mI) / 2;
                let gI = null;
                for (const DI of II.querySelectorAll("canvas")) {
                  const II = DI.getBoundingClientRect();
                  "hidden" === DI.style.visibility || 0 === II.width || EI < II.left || EI >= II.right || (null === gI || Math.abs(II.left + II.width / 2 - EI) < Math.abs(gI.rect.left + gI.rect.width / 2 - EI)) && (gI = {
                    canvas: DI,
                    rect: II
                  })
                }
                if (null === gI) return null;
                const {
                  canvas: wI,
                  rect: MI
                } = gI, uI = wI.width / MI.width, xI = Math.max(MI.top, pI.top), kI = Math.min(MI.bottom, pI.bottom), eI = Math.round((Math.max(MI.left, rI) - MI.left) * uI), PI = Math.round((xI - MI.top) * uI);
                return {
                  canvas: wI,
                  x: eI,
                  y: PI,
                  width: Math.round((Math.min(MI.right, mI) - MI.left) * uI) - eI,
                  height: Math.round((kI - MI.top) * uI) - PI
                }
              }(this.container, pI, this.keys.length);
              if (null === mI) return void this.shownSince.delete(pI);
              const EI = null !== (rI = this.shownSince.get(pI)) && void 0 !== rI ? rI : this.frame;
              if (this.shownSince.set(pI, EI), II || this.frame - EI < 20) return;
              II = !0;
              const gI = (0, uI.f)(mI);
              null !== gI ? (xI.e.keep(iI, gI), JI--) : this.shownSince.set(pI, this.frame)
            })), 0 === JI) return this.stop(), void this.onDone();
          this.cancelFrame = kI(this.Tx)
        }, this.keys = (0, xI.d)(JI), this.endAfter(6e4), this.cancelFrame = kI(this.Tx)
      }
      drawn() {
        this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
      }
      stop() {
        this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
      }
      endAfter(II) {
        this.timeoutIds.push(setTimeout((() => {
          this.stop(), this.onDone()
        }), II))
      }
    }
    var PI = iI(4702),
      DI = iI(3371),
      LI = iI(468),
      XI = iI(5072);

    function HI(II, JI) {
      const [iI, rI] = (0, pI.useState)(new Map), mI = (0, pI.useRef)(II);
      mI.current = II;
      const EI = JSON.stringify(II.map((II => II.name)));
      return (0, pI.useEffect)((() => {
        const II = mI.current.map((II => II.name)).filter((II => "" !== II));
        if (!JI || 0 === II.length) return;
        const iI = new Set,
          pI = (II, JI) => {
            const pI = setTimeout((() => {
              iI.delete(pI), JI()
            }), II);
            iI.add(pI)
          },
          EI = II => {
            pI(2e4 + 2e4 * Math.random(), (() => {
              const JI = mI.current.find((JI => JI.name === II));
              if (void 0 === JI) return;
              if (document.hidden) return void EI(II);
              const iI = (0, LI.nc)(function(II) {
                const JI = (0, PI.i)(II.cosmetics.emote);
                return JI.length > 0 ? JI : DI.e
              }(JI));
              rI((JI => new Map(JI).set(II, iI))), pI((0, XI.b)(iI) + 250, (() => {
                rI((JI => {
                  const iI = new Map(JI);
                  return iI.delete(II), iI
                })), EI(II)
              }))
            }))
          };
        for (const JI of II) EI(JI);
        return () => {
          for (const II of iI) clearTimeout(II);
          rI(new Map)
        }
      }), [JI, EI]), (0, pI.useMemo)((() => {
        if (0 !== iI.size) return II.map((II => {
          var JI;
          return null !== (JI = iI.get(II.name)) && void 0 !== JI ? JI : null
        }))
      }), [II, iI])
    }
    var qI = iI(1453);
    const hI = (0, pI.memo)((function(II) {
      let {
        people: JI,
        onShown: iI,
        onStills: MI
      } = II;
      const uI = (0, pI.useRef)(null),
        xI = (0, pI.useRef)(iI);
      xI.current = iI;
      const kI = (0, pI.useRef)(!1),
        PI = (0, pI.useRef)(null),
        DI = JI.map((II => Object.entries((0, rI.k)(II.cosmetics)))),
        LI = JSON.stringify(DI),
        XI = (0, pI.useMemo)((() => {
          const II = DI.map(((II, JI) => ({
            cosmetics: II,
            size: 0 === JI ? wI.e : wI.h,
            fn: null,
            animation: EI.j,
            lift: wI.d
          })));
          return {
            figures: II,
            shown: II.map((() => !0)),
            onDrawn: () => {
              var II, JI;
              kI.current = !0, null === (II = PI.current) || void 0 === II || II.drawn(), null === (JI = xI.current) || void 0 === JI || JI.call(xI, !0)
            }
          }
        }), [LI]),
        hI = void 0 !== MI,
        ZI = HI(JI, !hI),
        KI = (0, pI.useMemo)((() => void 0 === ZI ? XI : {
          ...XI,
          emotes: ZI
        }), [XI, ZI]);
      return (0, gI.d)(uI, mI.c, KI), (0, pI.useEffect)((() => {
        var II;
        kI.current = !1, null === (II = xI.current) || void 0 === II || II.call(xI, !1)
      }), [XI]), (0, pI.useEffect)((() => {
        if (!hI) return;
        const II = new eI(uI.current, JI, MI);
        return kI.current && II.drawn(), PI.current = II, () => {
          II.stop(), PI.current = null
        }
      }), [hI, LI]), (0, qI.jsx)("div", {
        className: "PartyStripFigures",
        ref: uI
      })
    }))
  },
  42162: (II, JI, iI) => {
    iI.d(JI, {
      d: () => mI
    });
    var pI = iI(66),
      rI = iI(5779);

    function mI(II, JI, iI) {
      const mI = (0, pI.useRef)(null),
        {
          width: EI,
          height: gI
        } = (0, rI.c)(II);
      (0, pI.useEffect)((() => {
        const iI = JI(II.current);
        return mI.current = iI, () => {
          iI.close(), mI.current = null
        }
      }), [II, JI]), (0, pI.useEffect)((() => {
        EI <= 0 || gI <= 0 || mI.current.resize(EI, gI)
      }), [EI, gI]), (0, pI.useEffect)((() => {
        mI.current.show(iI)
      }), [iI])
    }
  },
  42143: (II, JI, iI) => {
    iI.d(JI, {
      e: () => kI,
      f: () => xI,
      j: () => wI
    });
    var pI = iI(42152),
      rI = iI(42145);

    function mI(II, JI) {
      let [iI, pI, rI] = II;
      return [0, .5, 1].map((II => ({
        timeFraction: II,
        rotation: {
          ci: "catmull-rom-spline",
          point: [iI, pI, rI + (.5 === II ? JI : 0)]
        }
      })))
    }

    function EI(II, JI, iI) {
      return {
        Hi: 3200,
        loop: !0,
        Zi: {
          Root: {
            timeline: [0, .5, 1].map((II => ({
              timeFraction: II,
              position: {
                ci: "catmull-rom-spline",
                point: [0, .5 === II ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((II => ({
              timeFraction: II,
              rotation: {
                ci: "catmull-rom-spline",
                point: [0, .25 === II ? .12 : .75 === II ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: mI(II, iI)
          },
          ArmRightMesh: {
            timeline: mI(JI, -iI)
          }
        }
      }
    }
    const gI = EI([0, 0, 0], [0, 0, 0], .07),
      wI = (0, rI.b)((0, pI.h)(gI), "mobIdle"),
      MI = EI([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      uI = EI([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      xI = (0, rI.b)((0, pI.h)(MI), "gunReady"),
      kI = (0, rI.b)((0, pI.h)(uI), "gunAimed")
  },
  42145: (II, JI, iI) => {
    iI.d(JI, {
      b: () => rI,
      e: () => mI
    });
    const pI = new WeakMap;

    function rI(II, JI) {
      return pI.set(II, JI), II
    }

    function mI(II) {
      var JI;
      return null !== (JI = pI.get(II)) && void 0 !== JI ? JI : null
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);