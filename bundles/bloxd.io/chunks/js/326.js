export const id = 326;
export const ids = [326];
export const modules = {
  42129: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      PartyStripFigures: () => HU
    });
    var nU = eU(70),
      FU = eU(7361),
      OU = eU(39472),
      pU = eU(42137),
      KU = eU(42168),
      TU = eU(7344),
      wU = eU(41626),
      qU = eU(41639),
      uU = eU(7355);

    function AU(UU) {
      return (0, wU.d)(UU)
    }
    class lU {
      constructor(UU, jU, eU) {
        this.container = UU, this.onDone = eU, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.yu = () => {
          this.frame++;
          let UU = !1,
            jU = 0;
          if (this.keys.forEach(((eU, nU) => {
              var FU;
              if (void 0 !== uU.e.current().still(eU)) return;
              jU++;
              const OU = function(UU, jU, eU) {
                const nU = UU.getBoundingClientRect(),
                  FU = nU.left + jU * nU.width / eU,
                  OU = nU.left + (jU + 1) * nU.width / eU,
                  pU = (FU + OU) / 2;
                let KU = null;
                for (const WU of UU.querySelectorAll("canvas")) {
                  const UU = WU.getBoundingClientRect();
                  "hidden" === WU.style.visibility || 0 === UU.width || pU < UU.left || pU >= UU.right || (null === KU || Math.abs(UU.left + UU.width / 2 - pU) < Math.abs(KU.rect.left + KU.rect.width / 2 - pU)) && (KU = {
                    canvas: WU,
                    rect: UU
                  })
                }
                if (null === KU) return null;
                const {
                  canvas: TU,
                  rect: wU
                } = KU, qU = TU.width / wU.width, uU = Math.max(wU.top, nU.top), AU = Math.min(wU.bottom, nU.bottom), lU = Math.round((Math.max(wU.left, FU) - wU.left) * qU), JU = Math.round((uU - wU.top) * qU);
                return {
                  canvas: TU,
                  x: lU,
                  y: JU,
                  width: Math.round((Math.min(wU.right, OU) - wU.left) * qU) - lU,
                  height: Math.round((AU - wU.top) * qU) - JU
                }
              }(this.container, nU, this.keys.length);
              if (null === OU) return void this.shownSince.delete(nU);
              const pU = null !== (FU = this.shownSince.get(nU)) && void 0 !== FU ? FU : this.frame;
              if (this.shownSince.set(nU, pU), UU || this.frame - pU < 20) return;
              UU = !0;
              const KU = (0, qU.i)(OU);
              null !== KU ? (uU.e.keep(eU, KU), jU--) : this.shownSince.set(nU, this.frame)
            })), 0 === jU) return this.stop(), void this.onDone();
          this.cancelFrame = AU(this.yu)
        }, this.keys = (0, uU.d)(jU), this.endAfter(6e4), this.cancelFrame = AU(this.yu)
      }
      drawn() {
        this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
      }
      stop() {
        this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
      }
      endAfter(UU) {
        this.timeoutIds.push(setTimeout((() => {
          this.stop(), this.onDone()
        }), UU))
      }
    }
    var JU = eU(4660),
      WU = eU(3373),
      aU = eU(474),
      zU = eU(5053);

    function fU(UU, jU) {
      const [eU, FU] = (0, nU.useState)(new Map), OU = (0, nU.useRef)(UU);
      OU.current = UU;
      const pU = JSON.stringify(UU.map((UU => UU.name)));
      return (0, nU.useEffect)((() => {
        const UU = OU.current.map((UU => UU.name)).filter((UU => "" !== UU));
        if (!jU || 0 === UU.length) return;
        const eU = new Set,
          nU = (UU, jU) => {
            const nU = setTimeout((() => {
              eU.delete(nU), jU()
            }), UU);
            eU.add(nU)
          },
          pU = UU => {
            nU(2e4 + 2e4 * Math.random(), (() => {
              const jU = OU.current.find((jU => jU.name === UU));
              if (void 0 === jU) return;
              if (document.hidden) return void pU(UU);
              const eU = (0, aU.$b)(function(UU) {
                const jU = (0, JU.l)(UU.cosmetics.emote);
                return jU.length > 0 ? jU : WU.d
              }(jU));
              FU((jU => new Map(jU).set(UU, eU))), nU((0, zU.d)(eU) + 250, (() => {
                FU((jU => {
                  const eU = new Map(jU);
                  return eU.delete(UU), eU
                })), pU(UU)
              }))
            }))
          };
        for (const jU of UU) pU(jU);
        return () => {
          for (const UU of eU) clearTimeout(UU);
          FU(new Map)
        }
      }), [jU, pU]), (0, nU.useMemo)((() => {
        if (0 !== eU.size) return UU.map((UU => {
          var jU;
          return null !== (jU = eU.get(UU.name)) && void 0 !== jU ? jU : null
        }))
      }), [UU, eU])
    }
    var tU = eU(1435);
    const HU = (0, nU.memo)((function(UU) {
      let {
        people: jU,
        onShown: eU,
        onStills: wU
      } = UU;
      const qU = (0, nU.useRef)(null),
        uU = (0, nU.useRef)(eU);
      uU.current = eU;
      const AU = (0, nU.useRef)(!1),
        JU = (0, nU.useRef)(null),
        WU = jU.map((UU => Object.entries((0, FU.l)(UU.cosmetics)))),
        aU = JSON.stringify(WU),
        zU = (0, nU.useMemo)((() => {
          const UU = WU.map(((UU, jU) => ({
            cosmetics: UU,
            size: 0 === jU ? TU.c : TU.f,
            yN: null,
            animation: pU.g,
            lift: TU.b
          })));
          return {
            figures: UU,
            shown: UU.map((() => !0)),
            onDrawn: () => {
              var UU, jU;
              AU.current = !0, null === (UU = JU.current) || void 0 === UU || UU.drawn(), null === (jU = uU.current) || void 0 === jU || jU.call(uU, !0)
            }
          }
        }), [aU]),
        HU = void 0 !== wU,
        DU = fU(jU, !HU),
        RU = (0, nU.useMemo)((() => void 0 === DU ? zU : {
          ...zU,
          emotes: DU
        }), [zU, DU]);
      return (0, KU.e)(qU, OU.d, RU), (0, nU.useEffect)((() => {
        var UU;
        AU.current = !1, null === (UU = uU.current) || void 0 === UU || UU.call(uU, !1)
      }), [zU]), (0, nU.useEffect)((() => {
        if (!HU) return;
        const UU = new lU(qU.current, jU, wU);
        return AU.current && UU.drawn(), JU.current = UU, () => {
          UU.stop(), JU.current = null
        }
      }), [HU, aU]), (0, tU.jsx)("div", {
        className: "PartyStripFigures",
        ref: qU
      })
    }))
  },
  42168: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => OU
    });
    var nU = eU(70),
      FU = eU(5792);

    function OU(UU, jU, eU) {
      const OU = (0, nU.useRef)(null),
        {
          width: pU,
          height: KU
        } = (0, FU.e)(UU);
      (0, nU.useEffect)((() => {
        const eU = jU(UU.current);
        return OU.current = eU, () => {
          eU.close(), OU.current = null
        }
      }), [UU, jU]), (0, nU.useEffect)((() => {
        pU <= 0 || KU <= 0 || OU.current.resize(pU, KU)
      }), [pU, KU]), (0, nU.useEffect)((() => {
        OU.current.show(eU)
      }), [eU])
    }
  },
  42137: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => AU,
      e: () => uU,
      g: () => TU
    });
    var nU = eU(42146),
      FU = eU(42143);

    function OU(UU, jU) {
      let [eU, nU, FU] = UU;
      return [0, .5, 1].map((UU => ({
        timeFraction: UU,
        rotation: {
          tn: "catmull-rom-spline",
          point: [eU, nU, FU + (.5 === UU ? jU : 0)]
        }
      })))
    }

    function pU(UU, jU, eU) {
      return {
        un: 3200,
        loop: !0,
        Wn: {
          Root: {
            timeline: [0, .5, 1].map((UU => ({
              timeFraction: UU,
              position: {
                tn: "catmull-rom-spline",
                point: [0, .5 === UU ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((UU => ({
              timeFraction: UU,
              rotation: {
                tn: "catmull-rom-spline",
                point: [0, .25 === UU ? .12 : .75 === UU ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: OU(UU, eU)
          },
          ArmRightMesh: {
            timeline: OU(jU, -eU)
          }
        }
      }
    }
    const KU = pU([0, 0, 0], [0, 0, 0], .07),
      TU = (0, FU.c)((0, nU.f)(KU), "mobIdle"),
      wU = pU([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      qU = pU([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      uU = (0, FU.c)((0, nU.f)(wU), "gunReady"),
      AU = (0, FU.c)((0, nU.f)(qU), "gunAimed")
  },
  42143: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU,
      g: () => OU
    });
    const nU = new WeakMap;

    function FU(UU, jU) {
      return nU.set(UU, jU), UU
    }

    function OU(UU) {
      var jU;
      return null !== (jU = nU.get(UU)) && void 0 !== jU ? jU : null
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);