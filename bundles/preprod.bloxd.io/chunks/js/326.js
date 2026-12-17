export const id = 326;
export const ids = [326];
export const modules = {
  41738: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      PartyStripFigures: () => CO
    });
    var TO = MO(63),
      SO = MO(7195),
      HO = MO(39046),
      IO = MO(41745),
      uO = MO(41771),
      kO = MO(7172),
      aO = MO(41194),
      QO = MO(41204),
      LO = MO(7188);

    function gO(OO) {
      return (0, aO.d)(OO)
    }
    class zO {
      constructor(OO, DO, MO) {
        this.container = OO, this.onDone = MO, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.fL = () => {
          this.frame++;
          let OO = !1,
            DO = 0;
          if (this.keys.forEach(((MO, TO) => {
              var SO;
              if (void 0 !== LO.h.current().still(MO)) return;
              DO++;
              const HO = function(OO, DO, MO) {
                const TO = OO.getBoundingClientRect(),
                  SO = TO.left + DO * TO.width / MO,
                  HO = TO.left + (DO + 1) * TO.width / MO,
                  IO = (SO + HO) / 2;
                let uO = null;
                for (const PO of OO.querySelectorAll("canvas")) {
                  const OO = PO.getBoundingClientRect();
                  "hidden" === PO.style.visibility || 0 === OO.width || IO < OO.left || IO >= OO.right || (null === uO || Math.abs(OO.left + OO.width / 2 - IO) < Math.abs(uO.rect.left + uO.rect.width / 2 - IO)) && (uO = {
                    canvas: PO,
                    rect: OO
                  })
                }
                if (null === uO) return null;
                const {
                  canvas: kO,
                  rect: aO
                } = uO, QO = kO.width / aO.width, LO = Math.max(aO.top, TO.top), gO = Math.min(aO.bottom, TO.bottom), zO = Math.round((Math.max(aO.left, SO) - aO.left) * QO), EO = Math.round((LO - aO.top) * QO);
                return {
                  canvas: kO,
                  x: zO,
                  y: EO,
                  width: Math.round((Math.min(aO.right, HO) - aO.left) * QO) - zO,
                  height: Math.round((gO - aO.top) * QO) - EO
                }
              }(this.container, TO, this.keys.length);
              if (null === HO) return void this.shownSince.delete(TO);
              const IO = null !== (SO = this.shownSince.get(TO)) && void 0 !== SO ? SO : this.frame;
              if (this.shownSince.set(TO, IO), OO || this.frame - IO < 20) return;
              OO = !0;
              const uO = (0, QO.g)(HO);
              null !== uO ? (LO.h.keep(MO, uO), DO--) : this.shownSince.set(TO, this.frame)
            })), 0 === DO) return this.stop(), void this.onDone();
          this.cancelFrame = gO(this.fL)
        }, this.keys = (0, LO.e)(DO), this.endAfter(6e4), this.cancelFrame = gO(this.fL)
      }
      drawn() {
        this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
      }
      stop() {
        this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
      }
      endAfter(OO) {
        this.timeoutIds.push(setTimeout((() => {
          this.stop(), this.onDone()
        }), OO))
      }
    }
    var EO = MO(4513),
      PO = MO(3271),
      xO = MO(390),
      XO = MO(4887);

    function pO(OO, DO) {
      const [MO, SO] = (0, TO.useState)(new Map), HO = (0, TO.useRef)(OO);
      HO.current = OO;
      const IO = JSON.stringify(OO.map((OO => OO.name)));
      return (0, TO.useEffect)((() => {
        const OO = HO.current.map((OO => OO.name)).filter((OO => "" !== OO));
        if (!DO || 0 === OO.length) return;
        const MO = new Set,
          TO = (OO, DO) => {
            const TO = setTimeout((() => {
              MO.delete(TO), DO()
            }), OO);
            MO.add(TO)
          },
          IO = OO => {
            TO(2e4 + 2e4 * Math.random(), (() => {
              const DO = HO.current.find((DO => DO.name === OO));
              if (void 0 === DO) return;
              if (document.hidden) return void IO(OO);
              const MO = (0, xO.kc)(function(OO) {
                const DO = (0, EO.j)(OO.cosmetics.emote);
                return DO.length > 0 ? DO : PO.f
              }(DO));
              SO((DO => new Map(DO).set(OO, MO))), TO((0, XO.c)(MO) + 250, (() => {
                SO((DO => {
                  const MO = new Map(DO);
                  return MO.delete(OO), MO
                })), IO(OO)
              }))
            }))
          };
        for (const DO of OO) IO(DO);
        return () => {
          for (const OO of MO) clearTimeout(OO);
          SO(new Map)
        }
      }), [DO, IO]), (0, TO.useMemo)((() => {
        if (0 !== MO.size) return OO.map((OO => {
          var DO;
          return null !== (DO = MO.get(OO.name)) && void 0 !== DO ? DO : null
        }))
      }), [OO, MO])
    }
    var wO = MO(1386);
    const CO = (0, TO.memo)((function(OO) {
      let {
        people: DO,
        onShown: MO,
        onStills: aO
      } = OO;
      const QO = (0, TO.useRef)(null),
        LO = (0, TO.useRef)(MO);
      LO.current = MO;
      const gO = (0, TO.useRef)(!1),
        EO = (0, TO.useRef)(null),
        PO = DO.map((OO => Object.entries((0, SO.j)(OO.cosmetics)))),
        xO = JSON.stringify(PO),
        XO = (0, TO.useMemo)((() => {
          const OO = PO.map(((OO, DO) => ({
            cosmetics: OO,
            size: 0 === DO ? kO.f : kO.j,
            lK: null,
            animation: IO.g,
            lift: kO.c
          })));
          return {
            figures: OO,
            shown: OO.map((() => !0)),
            onDrawn: () => {
              var OO, DO;
              gO.current = !0, null === (OO = EO.current) || void 0 === OO || OO.drawn(), null === (DO = LO.current) || void 0 === DO || DO.call(LO, !0)
            }
          }
        }), [xO]),
        CO = void 0 !== aO,
        ZO = pO(DO, !CO),
        KO = (0, TO.useMemo)((() => void 0 === ZO ? XO : {
          ...XO,
          emotes: ZO
        }), [XO, ZO]);
      return (0, uO.b)(QO, HO.h, KO), (0, TO.useEffect)((() => {
        var OO;
        gO.current = !1, null === (OO = LO.current) || void 0 === OO || OO.call(LO, !1)
      }), [XO]), (0, TO.useEffect)((() => {
        if (!CO) return;
        const OO = new zO(QO.current, DO, aO);
        return gO.current && OO.drawn(), EO.current = OO, () => {
          OO.stop(), EO.current = null
        }
      }), [CO, xO]), (0, wO.jsx)("div", {
        className: "PartyStripFigures",
        ref: QO
      })
    }))
  },
  41771: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO
    });
    var TO = MO(63),
      SO = MO(5591);

    function HO(OO, DO, MO) {
      const HO = (0, TO.useRef)(null),
        {
          width: IO,
          height: uO
        } = (0, SO.b)(OO);
      (0, TO.useEffect)((() => {
        const MO = DO(OO.current);
        return HO.current = MO, () => {
          MO.close(), HO.current = null
        }
      }), [OO, DO]), (0, TO.useEffect)((() => {
        IO <= 0 || uO <= 0 || HO.current.resize(IO, uO)
      }), [IO, uO]), (0, TO.useEffect)((() => {
        HO.current.show(MO)
      }), [MO])
    }
  },
  41745: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => gO,
      e: () => LO,
      g: () => kO
    });
    var TO = MO(41754),
      SO = MO(41749);

    function HO(OO, DO) {
      let [MO, TO, SO] = OO;
      return [0, .5, 1].map((OO => ({
        timeFraction: OO,
        rotation: {
          zT: "catmull-rom-spline",
          point: [MO, TO, SO + (.5 === OO ? DO : 0)]
        }
      })))
    }

    function IO(OO, DO, MO) {
      return {
        uT: 3200,
        loop: !0,
        aT: {
          Root: {
            timeline: [0, .5, 1].map((OO => ({
              timeFraction: OO,
              position: {
                zT: "catmull-rom-spline",
                point: [0, .5 === OO ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((OO => ({
              timeFraction: OO,
              rotation: {
                zT: "catmull-rom-spline",
                point: [0, .25 === OO ? .12 : .75 === OO ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: HO(OO, MO)
          },
          ArmRightMesh: {
            timeline: HO(DO, -MO)
          }
        }
      }
    }
    const uO = IO([0, 0, 0], [0, 0, 0], .07),
      kO = (0, SO.b)((0, TO.g)(uO), "mobIdle"),
      aO = IO([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      QO = IO([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      LO = (0, SO.b)((0, TO.g)(aO), "gunReady"),
      gO = (0, SO.b)((0, TO.g)(QO), "gunAimed")
  },
  41749: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => SO,
      e: () => HO
    });
    const TO = new WeakMap;

    function SO(OO, DO) {
      return TO.set(OO, DO), OO
    }

    function HO(OO) {
      var DO;
      return null !== (DO = TO.get(OO)) && void 0 !== DO ? DO : null
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);