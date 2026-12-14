export const id = 299;
export const ids = [299];
export const modules = {
  40150: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      PartyStripFigures: () => MT
    });
    var dT = NT(78),
      yT = NT(6690),
      rT = NT(37413),
      xT = NT(40153),
      YT = NT(40182),
      GT = NT(6679),
      oT = NT(39583),
      VT = NT(39597),
      hT = NT(6685);

    function mT(TT) {
      return (0, oT.e)(TT)
    }
    class WT {
      constructor(TT, wT, NT) {
        this.container = TT, this.onDone = NT, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.wm = () => {
          this.frame++;
          let TT = !1,
            wT = 0;
          if (this.keys.forEach(((NT, dT) => {
              var yT;
              if (void 0 !== hT.h.current().still(NT)) return;
              wT++;
              const rT = function(TT, wT, NT) {
                const dT = TT.getBoundingClientRect(),
                  yT = dT.left + wT * dT.width / NT,
                  rT = dT.left + (wT + 1) * dT.width / NT,
                  xT = (yT + rT) / 2;
                let YT = null;
                for (const FT of TT.querySelectorAll("canvas")) {
                  const TT = FT.getBoundingClientRect();
                  "hidden" === FT.style.visibility || 0 === TT.width || xT < TT.left || xT >= TT.right || (null === YT || Math.abs(TT.left + TT.width / 2 - xT) < Math.abs(YT.rect.left + YT.rect.width / 2 - xT)) && (YT = {
                    canvas: FT,
                    rect: TT
                  })
                }
                if (null === YT) return null;
                const {
                  canvas: GT,
                  rect: oT
                } = YT, VT = GT.width / oT.width, hT = Math.max(oT.top, dT.top), mT = Math.min(oT.bottom, dT.bottom), WT = Math.round((Math.max(oT.left, yT) - oT.left) * VT), BT = Math.round((hT - oT.top) * VT);
                return {
                  canvas: GT,
                  x: WT,
                  y: BT,
                  width: Math.round((Math.min(oT.right, rT) - oT.left) * VT) - WT,
                  height: Math.round((mT - oT.top) * VT) - BT
                }
              }(this.container, dT, this.keys.length);
              if (null === rT) return void this.shownSince.delete(dT);
              const xT = null !== (yT = this.shownSince.get(dT)) && void 0 !== yT ? yT : this.frame;
              if (this.shownSince.set(dT, xT), TT || this.frame - xT < 20) return;
              TT = !0;
              const YT = (0, VT.j)(rT);
              null !== YT ? (hT.h.keep(NT, YT), wT--) : this.shownSince.set(dT, this.frame)
            })), 0 === wT) return this.stop(), void this.onDone();
          this.cancelFrame = mT(this.wm)
        }, this.keys = (0, hT.e)(wT), this.endAfter(6e4), this.cancelFrame = mT(this.wm)
      }
      drawn() {
        this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
      }
      stop() {
        this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
      }
      endAfter(TT) {
        this.timeoutIds.push(setTimeout((() => {
          this.stop(), this.onDone()
        }), TT))
      }
    }
    var BT = NT(4334),
      FT = NT(3131),
      RT = NT(433),
      ST = NT(4687);

    function AT(TT, wT) {
      const [NT, yT] = (0, dT.useState)(new Map), rT = (0, dT.useRef)(TT);
      rT.current = TT;
      const xT = JSON.stringify(TT.map((TT => TT.name)));
      return (0, dT.useEffect)((() => {
        const TT = rT.current.map((TT => TT.name)).filter((TT => "" !== TT));
        if (!wT || 0 === TT.length) return;
        const NT = new Set,
          dT = (TT, wT) => {
            const dT = setTimeout((() => {
              NT.delete(dT), wT()
            }), TT);
            NT.add(dT)
          },
          xT = TT => {
            dT(2e4 + 2e4 * Math.random(), (() => {
              const wT = rT.current.find((wT => wT.name === TT));
              if (void 0 === wT) return;
              if (document.hidden) return void xT(TT);
              const NT = (0, RT.lc)(function(TT) {
                const wT = (0, BT.e)(TT.cosmetics.emote);
                return wT.length > 0 ? wT : FT.g
              }(wT));
              yT((wT => new Map(wT).set(TT, NT))), dT((0, ST.e)(NT) + 250, (() => {
                yT((wT => {
                  const NT = new Map(wT);
                  return NT.delete(TT), NT
                })), xT(TT)
              }))
            }))
          };
        for (const wT of TT) xT(wT);
        return () => {
          for (const TT of NT) clearTimeout(TT);
          yT(new Map)
        }
      }), [wT, xT]), (0, dT.useMemo)((() => {
        if (0 !== NT.size) return TT.map((TT => {
          var wT;
          return null !== (wT = NT.get(TT.name)) && void 0 !== wT ? wT : null
        }))
      }), [TT, NT])
    }
    var DT = NT(1513);
    const MT = (0, dT.memo)((function(TT) {
      let {
        people: wT,
        onShown: NT,
        onStills: oT
      } = TT;
      const VT = (0, dT.useRef)(null),
        hT = (0, dT.useRef)(NT);
      hT.current = NT;
      const mT = (0, dT.useRef)(!1),
        BT = (0, dT.useRef)(null),
        FT = wT.map((TT => Object.entries((0, yT.h)(TT.cosmetics)))),
        RT = JSON.stringify(FT),
        ST = (0, dT.useMemo)((() => {
          const TT = FT.map(((TT, wT) => ({
            cosmetics: TT,
            size: 0 === wT ? GT.d : GT.h,
            uE: null,
            animation: xT.h,
            lift: GT.c
          })));
          return {
            figures: TT,
            shown: TT.map((() => !0)),
            onDrawn: () => {
              var TT, wT;
              mT.current = !0, null === (TT = BT.current) || void 0 === TT || TT.drawn(), null === (wT = hT.current) || void 0 === wT || wT.call(hT, !0)
            }
          }
        }), [RT]),
        MT = void 0 !== oT,
        uT = AT(wT, !MT),
        fT = (0, dT.useMemo)((() => void 0 === uT ? ST : {
          ...ST,
          emotes: uT
        }), [ST, uT]);
      return (0, YT.b)(VT, rT.f, fT), (0, dT.useEffect)((() => {
        var TT;
        mT.current = !1, null === (TT = hT.current) || void 0 === TT || TT.call(hT, !1)
      }), [ST]), (0, dT.useEffect)((() => {
        if (!MT) return;
        const TT = new WT(VT.current, wT, oT);
        return mT.current && TT.drawn(), BT.current = TT, () => {
          TT.stop(), BT.current = null
        }
      }), [MT, RT]), (0, DT.jsx)("div", {
        className: "PartyStripFigures",
        ref: VT
      })
    }))
  },
  40182: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => rT
    });
    var dT = NT(78),
      yT = NT(5331);

    function rT(TT, wT, NT) {
      const rT = (0, dT.useRef)(null),
        {
          width: xT,
          height: YT
        } = (0, yT.d)(TT);
      (0, dT.useEffect)((() => {
        const NT = wT(TT.current);
        return rT.current = NT, () => {
          NT.close(), rT.current = null
        }
      }), [TT, wT]), (0, dT.useEffect)((() => {
        xT <= 0 || YT <= 0 || rT.current.resize(xT, YT)
      }), [xT, YT]), (0, dT.useEffect)((() => {
        rT.current.show(NT)
      }), [NT])
    }
  },
  40153: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => mT,
      e: () => hT,
      h: () => GT
    });
    var dT = NT(40161),
      yT = NT(40156);

    function rT(TT, wT) {
      let [NT, dT, yT] = TT;
      return [0, .5, 1].map((TT => ({
        timeFraction: TT,
        rotation: {
          zy: "catmull-rom-spline",
          point: [NT, dT, yT + (.5 === TT ? wT : 0)]
        }
      })))
    }

    function xT(TT, wT, NT) {
      return {
        iy: 3200,
        loop: !0,
        jy: {
          Root: {
            timeline: [0, .5, 1].map((TT => ({
              timeFraction: TT,
              position: {
                zy: "catmull-rom-spline",
                point: [0, .5 === TT ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((TT => ({
              timeFraction: TT,
              rotation: {
                zy: "catmull-rom-spline",
                point: [0, .25 === TT ? .12 : .75 === TT ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: rT(TT, NT)
          },
          ArmRightMesh: {
            timeline: rT(wT, -NT)
          }
        }
      }
    }
    const YT = xT([0, 0, 0], [0, 0, 0], .07),
      GT = (0, yT.d)((0, dT.e)(YT), "mobIdle"),
      oT = xT([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      VT = xT([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      hT = (0, yT.d)((0, dT.e)(oT), "gunReady"),
      mT = (0, yT.d)((0, dT.e)(VT), "gunAimed")
  },
  40156: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => yT,
      e: () => rT
    });
    const dT = new WeakMap;

    function yT(TT, wT) {
      return dT.set(TT, wT), TT
    }

    function rT(TT) {
      var wT;
      return null !== (wT = dT.get(TT)) && void 0 !== wT ? wT : null
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);