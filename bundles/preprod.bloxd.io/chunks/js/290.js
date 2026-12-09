export const id = 290;
export const ids = [290];
export const modules = {
  40424: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      PartyStripFigures: () => Kt
    });
    var Lt = ht(64),
      Rt = ht(6633),
      At = ht(37499),
      bt = ht(40430),
      Ut = ht(40461),
      Gt = ht(6619),
      et = ht(1026),
      kt = ht(39749),
      mt = ht(39763),
      Tt = ht(6631);

    function Ot(tt) {
      if (et.A) return (0, kt.d)(tt);
      const pt = requestAnimationFrame(tt);
      return () => {
        cancelAnimationFrame(pt)
      }
    }
    class rt {
      constructor(tt, pt, ht) {
        this.container = tt, this.onDone = ht, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.Pm = () => {
          this.frame++;
          let tt = !1,
            pt = 0;
          if (this.keys.forEach(((ht, Lt) => {
              var Rt;
              if (void 0 !== Tt.f.current().still(ht)) return;
              pt++;
              const At = function(tt, pt, ht) {
                const Lt = tt.getBoundingClientRect(),
                  Rt = Lt.left + pt * Lt.width / ht,
                  At = Lt.left + (pt + 1) * Lt.width / ht,
                  bt = (Rt + At) / 2;
                let Ut = null;
                for (const ft of tt.querySelectorAll("canvas")) {
                  const tt = ft.getBoundingClientRect();
                  "hidden" === ft.style.visibility || 0 === tt.width || bt < tt.left || bt >= tt.right || (null === Ut || Math.abs(tt.left + tt.width / 2 - bt) < Math.abs(Ut.rect.left + Ut.rect.width / 2 - bt)) && (Ut = {
                    canvas: ft,
                    rect: tt
                  })
                }
                if (null === Ut) return null;
                const {
                  canvas: Gt,
                  rect: et
                } = Ut, kt = Gt.width / et.width, mt = Math.max(et.top, Lt.top), Tt = Math.min(et.bottom, Lt.bottom), Ot = Math.round((Math.max(et.left, Rt) - et.left) * kt), rt = Math.round((mt - et.top) * kt);
                return {
                  canvas: Gt,
                  x: Ot,
                  y: rt,
                  width: Math.round((Math.min(et.right, At) - et.left) * kt) - Ot,
                  height: Math.round((Tt - et.top) * kt) - rt
                }
              }(this.container, Lt, this.keys.length);
              if (null === At) return void this.shownSince.delete(Lt);
              const bt = null !== (Rt = this.shownSince.get(Lt)) && void 0 !== Rt ? Rt : this.frame;
              if (this.shownSince.set(Lt, bt), tt || this.frame - bt < 20) return;
              tt = !0;
              const Ut = (0, mt.h)(At);
              null !== Ut ? (Tt.f.keep(ht, Ut), pt--) : this.shownSince.set(Lt, this.frame)
            })), 0 === pt) return this.stop(), void this.onDone();
          this.cancelFrame = Ot(this.Pm)
        }, this.keys = (0, Tt.c)(pt), this.endAfter(6e4), this.cancelFrame = Ot(this.Pm)
      }
      drawn() {
        this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
      }
      stop() {
        this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
      }
      endAfter(tt) {
        this.timeoutIds.push(setTimeout((() => {
          this.stop(), this.onDone()
        }), tt))
      }
    }
    var ft = ht(1504);
    const Kt = (0, Lt.memo)((function(tt) {
      let {
        people: pt,
        onShown: ht,
        onStills: et
      } = tt;
      const kt = (0, Lt.useRef)(null),
        mt = (0, Lt.useRef)(ht);
      mt.current = ht;
      const Tt = (0, Lt.useRef)(!1),
        Ot = (0, Lt.useRef)(null),
        Kt = pt.map((tt => Object.entries((0, Rt.j)(tt.cosmetics)))),
        it = JSON.stringify(Kt),
        qt = (0, Lt.useMemo)((() => {
          const tt = Kt.map(((tt, pt) => ({
            cosmetics: tt,
            size: 0 === pt ? Gt.d : Gt.e,
            bC: null,
            animation: bt.j,
            lift: Gt.b
          })));
          return {
            figures: tt,
            shown: tt.map((() => !0)),
            onDrawn: () => {
              var tt, pt;
              Tt.current = !0, null === (tt = Ot.current) || void 0 === tt || tt.drawn(), null === (pt = mt.current) || void 0 === pt || pt.call(mt, !0)
            }
          }
        }), [it]);
      (0, Ut.d)(kt, At.g, qt), (0, Lt.useEffect)((() => {
        var tt;
        Tt.current = !1, null === (tt = mt.current) || void 0 === tt || tt.call(mt, !1)
      }), [qt]);
      const ot = void 0 !== et;
      return (0, Lt.useEffect)((() => {
        if (!ot) return;
        const tt = new rt(kt.current, pt, et);
        return Tt.current && tt.drawn(), Ot.current = tt, () => {
          tt.stop(), Ot.current = null
        }
      }), [ot, it]), (0, ft.jsx)("div", {
        className: "PartyStripFigures",
        ref: kt
      })
    }))
  },
  40461: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At
    });
    var Lt = ht(64),
      Rt = ht(5143);

    function At(tt, pt, ht) {
      const At = (0, Lt.useRef)(null),
        {
          width: bt,
          height: Ut
        } = (0, Rt.e)(tt);
      (0, Lt.useEffect)((() => {
        const ht = pt(tt.current);
        return At.current = ht, () => {
          ht.close(), At.current = null
        }
      }), [tt, pt]), (0, Lt.useEffect)((() => {
        bt <= 0 || Ut <= 0 || At.current.resize(bt, Ut)
      }), [bt, Ut]), (0, Lt.useEffect)((() => {
        At.current.show(ht)
      }), [ht])
    }
  },
  40430: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Tt,
      h: () => mt,
      j: () => Gt
    });
    var Lt = ht(40442),
      Rt = ht(40437);

    function At(tt, pt) {
      let [ht, Lt, Rt] = tt;
      return [0, .5, 1].map((tt => ({
        timeFraction: tt,
        rotation: {
          LL: "catmull-rom-spline",
          point: [ht, Lt, Rt + (.5 === tt ? pt : 0)]
        }
      })))
    }

    function bt(tt, pt, ht) {
      return {
        Sh: 3200,
        loop: !0,
        tL: {
          Root: {
            timeline: [0, .5, 1].map((tt => ({
              timeFraction: tt,
              position: {
                LL: "catmull-rom-spline",
                point: [0, .5 === tt ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((tt => ({
              timeFraction: tt,
              rotation: {
                LL: "catmull-rom-spline",
                point: [0, .25 === tt ? .12 : .75 === tt ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: At(tt, ht)
          },
          ArmRightMesh: {
            timeline: At(pt, -ht)
          }
        }
      }
    }
    const Ut = bt([0, 0, 0], [0, 0, 0], .07),
      Gt = (0, Rt.c)((0, Lt.e)(Ut), "mobIdle"),
      et = bt([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      kt = bt([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      mt = (0, Rt.c)((0, Lt.e)(et), "gunReady"),
      Tt = (0, Rt.c)((0, Lt.e)(kt), "gunAimed")
  },
  40437: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt,
      d: () => At
    });
    const Lt = new WeakMap;

    function Rt(tt, pt) {
      return Lt.set(tt, pt), tt
    }

    function At(tt) {
      var pt;
      return null !== (pt = Lt.get(tt)) && void 0 !== pt ? pt : null
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);