export const id = 306;
export const ids = [306];
export const modules = {
  41065: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      PartyStripFigures: () => KO
    });
    var kO = EO(58),
      LO = EO(6697),
      zO = EO(38226),
      nO = EO(41068),
      dO = EO(41097),
      BO = EO(6679),
      HO = EO(40471),
      QO = EO(40483),
      hO = EO(6693);

    function VO(OO) {
      return (0, HO.b)(OO)
    }
    class tO {
      constructor(OO, yO, EO) {
        this.container = OO, this.onDone = EO, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.xh = () => {
          this.frame++;
          let OO = !1,
            yO = 0;
          if (this.keys.forEach(((EO, kO) => {
              var LO;
              if (void 0 !== hO.f.current().still(EO)) return;
              yO++;
              const zO = function(OO, yO, EO) {
                const kO = OO.getBoundingClientRect(),
                  LO = kO.left + yO * kO.width / EO,
                  zO = kO.left + (yO + 1) * kO.width / EO,
                  nO = (LO + zO) / 2;
                let dO = null;
                for (const wO of OO.querySelectorAll("canvas")) {
                  const OO = wO.getBoundingClientRect();
                  "hidden" === wO.style.visibility || 0 === OO.width || nO < OO.left || nO >= OO.right || (null === dO || Math.abs(OO.left + OO.width / 2 - nO) < Math.abs(dO.rect.left + dO.rect.width / 2 - nO)) && (dO = {
                    canvas: wO,
                    rect: OO
                  })
                }
                if (null === dO) return null;
                const {
                  canvas: BO,
                  rect: HO
                } = dO, QO = BO.width / HO.width, hO = Math.max(HO.top, kO.top), VO = Math.min(HO.bottom, kO.bottom), tO = Math.round((Math.max(HO.left, LO) - HO.left) * QO), gO = Math.round((hO - HO.top) * QO);
                return {
                  canvas: BO,
                  x: tO,
                  y: gO,
                  width: Math.round((Math.min(HO.right, zO) - HO.left) * QO) - tO,
                  height: Math.round((VO - HO.top) * QO) - gO
                }
              }(this.container, kO, this.keys.length);
              if (null === zO) return void this.shownSince.delete(kO);
              const nO = null !== (LO = this.shownSince.get(kO)) && void 0 !== LO ? LO : this.frame;
              if (this.shownSince.set(kO, nO), OO || this.frame - nO < 20) return;
              OO = !0;
              const dO = (0, QO.m)(zO);
              null !== dO ? (hO.f.keep(EO, dO), yO--) : this.shownSince.set(kO, this.frame)
            })), 0 === yO) return this.stop(), void this.onDone();
          this.cancelFrame = VO(this.xh)
        }, this.keys = (0, hO.c)(yO), this.endAfter(6e4), this.cancelFrame = VO(this.xh)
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
    var gO = EO(4308),
      wO = EO(3088),
      bO = EO(404),
      DO = EO(4661);

    function UO(OO, yO) {
      const [EO, LO] = (0, kO.useState)(new Map), zO = (0, kO.useRef)(OO);
      zO.current = OO;
      const nO = JSON.stringify(OO.map((OO => OO.name)));
      return (0, kO.useEffect)((() => {
        const OO = zO.current.map((OO => OO.name)).filter((OO => "" !== OO));
        if (!yO || 0 === OO.length) return;
        const EO = new Set,
          kO = (OO, yO) => {
            const kO = setTimeout((() => {
              EO.delete(kO), yO()
            }), OO);
            EO.add(kO)
          },
          nO = OO => {
            kO(2e4 + 2e4 * Math.random(), (() => {
              const yO = zO.current.find((yO => yO.name === OO));
              if (void 0 === yO) return;
              if (document.hidden) return void nO(OO);
              const EO = (0, bO.Pb)(function(OO) {
                const yO = (0, gO.h)(OO.cosmetics.emote);
                return yO.length > 0 ? yO : wO.f
              }(yO));
              LO((yO => new Map(yO).set(OO, EO))), kO((0, DO.e)(EO) + 250, (() => {
                LO((yO => {
                  const EO = new Map(yO);
                  return EO.delete(OO), EO
                })), nO(OO)
              }))
            }))
          };
        for (const yO of OO) nO(yO);
        return () => {
          for (const OO of EO) clearTimeout(OO);
          LO(new Map)
        }
      }), [yO, nO]), (0, kO.useMemo)((() => {
        if (0 !== EO.size) return OO.map((OO => {
          var yO;
          return null !== (yO = EO.get(OO.name)) && void 0 !== yO ? yO : null
        }))
      }), [OO, EO])
    }
    var RO = EO(1265);
    const KO = (0, kO.memo)((function(OO) {
      let {
        people: yO,
        onShown: EO,
        onStills: HO
      } = OO;
      const QO = (0, kO.useRef)(null),
        hO = (0, kO.useRef)(EO);
      hO.current = EO;
      const VO = (0, kO.useRef)(!1),
        gO = (0, kO.useRef)(null),
        wO = yO.map((OO => Object.entries((0, LO.n)(OO.cosmetics)))),
        bO = JSON.stringify(wO),
        DO = (0, kO.useMemo)((() => {
          const OO = wO.map(((OO, yO) => ({
            cosmetics: OO,
            size: 0 === yO ? BO.g : BO.h,
            JG: null,
            animation: nO.h,
            lift: BO.c
          })));
          return {
            figures: OO,
            shown: OO.map((() => !0)),
            onDrawn: () => {
              var OO, yO;
              VO.current = !0, null === (OO = gO.current) || void 0 === OO || OO.drawn(), null === (yO = hO.current) || void 0 === yO || yO.call(hO, !0)
            }
          }
        }), [bO]),
        KO = void 0 !== HO,
        cO = UO(yO, !KO),
        FO = (0, kO.useMemo)((() => void 0 === cO ? DO : {
          ...DO,
          emotes: cO
        }), [DO, cO]);
      return (0, dO.b)(QO, zO.f, FO), (0, kO.useEffect)((() => {
        var OO;
        VO.current = !1, null === (OO = hO.current) || void 0 === OO || OO.call(hO, !1)
      }), [DO]), (0, kO.useEffect)((() => {
        if (!KO) return;
        const OO = new tO(QO.current, yO, HO);
        return VO.current && OO.drawn(), gO.current = OO, () => {
          OO.stop(), gO.current = null
        }
      }), [KO, bO]), (0, RO.jsx)("div", {
        className: "PartyStripFigures",
        ref: QO
      })
    }))
  },
  41097: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => zO
    });
    var kO = EO(58),
      LO = EO(5309);

    function zO(OO, yO, EO) {
      const zO = (0, kO.useRef)(null),
        {
          width: nO,
          height: dO
        } = (0, LO.b)(OO);
      (0, kO.useEffect)((() => {
        const EO = yO(OO.current);
        return zO.current = EO, () => {
          EO.close(), zO.current = null
        }
      }), [OO, yO]), (0, kO.useEffect)((() => {
        nO <= 0 || dO <= 0 || zO.current.resize(nO, dO)
      }), [nO, dO]), (0, kO.useEffect)((() => {
        zO.current.show(EO)
      }), [EO])
    }
  },
  41068: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => VO,
      d: () => hO,
      h: () => BO
    });
    var kO = EO(41084),
      LO = EO(41077);

    function zO(OO, yO) {
      let [EO, kO, LO] = OO;
      return [0, .5, 1].map((OO => ({
        timeFraction: OO,
        rotation: {
          Wz: "catmull-rom-spline",
          point: [EO, kO, LO + (.5 === OO ? yO : 0)]
        }
      })))
    }

    function nO(OO, yO, EO) {
      return {
        Xz: 3200,
        loop: !0,
        Cz: {
          Root: {
            timeline: [0, .5, 1].map((OO => ({
              timeFraction: OO,
              position: {
                Wz: "catmull-rom-spline",
                point: [0, .5 === OO ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((OO => ({
              timeFraction: OO,
              rotation: {
                Wz: "catmull-rom-spline",
                point: [0, .25 === OO ? .12 : .75 === OO ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: zO(OO, EO)
          },
          ArmRightMesh: {
            timeline: zO(yO, -EO)
          }
        }
      }
    }
    const dO = nO([0, 0, 0], [0, 0, 0], .07),
      BO = (0, LO.e)((0, kO.c)(dO), "mobIdle"),
      HO = nO([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      QO = nO([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      hO = (0, LO.e)((0, kO.c)(HO), "gunReady"),
      VO = (0, LO.e)((0, kO.c)(QO), "gunAimed")
  },
  41077: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => LO,
      f: () => zO
    });
    const kO = new WeakMap;

    function LO(OO, yO) {
      return kO.set(OO, yO), OO
    }

    function zO(OO) {
      var yO;
      return null !== (yO = kO.get(OO)) && void 0 !== yO ? yO : null
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);