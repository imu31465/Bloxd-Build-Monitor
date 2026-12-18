export const id = 326;
export const ids = [326];
export const modules = {
  41701: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      PartyStripFigures: () => Ve
    });
    var Me = Ne(64),
      qe = Ne(7263),
      ye = Ne(38992),
      Ye = Ne(41703),
      te = Ne(41735),
      le = Ne(7238),
      se = Ne(41129),
      Qe = Ne(41143),
      xe = Ne(7254);

    function Re(ee) {
      return (0, se.c)(ee)
    }
    class Le {
      constructor(ee, Pe, Ne) {
        this.container = ee, this.onDone = Ne, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.tR = () => {
          this.frame++;
          let ee = !1,
            Pe = 0;
          if (this.keys.forEach(((Ne, Me) => {
              var qe;
              if (void 0 !== xe.h.current().still(Ne)) return;
              Pe++;
              const ye = function(ee, Pe, Ne) {
                const Me = ee.getBoundingClientRect(),
                  qe = Me.left + Pe * Me.width / Ne,
                  ye = Me.left + (Pe + 1) * Me.width / Ne,
                  Ye = (qe + ye) / 2;
                let te = null;
                for (const he of ee.querySelectorAll("canvas")) {
                  const ee = he.getBoundingClientRect();
                  "hidden" === he.style.visibility || 0 === ee.width || Ye < ee.left || Ye >= ee.right || (null === te || Math.abs(ee.left + ee.width / 2 - Ye) < Math.abs(te.rect.left + te.rect.width / 2 - Ye)) && (te = {
                    canvas: he,
                    rect: ee
                  })
                }
                if (null === te) return null;
                const {
                  canvas: le,
                  rect: se
                } = te, Qe = le.width / se.width, xe = Math.max(se.top, Me.top), Re = Math.min(se.bottom, Me.bottom), Le = Math.round((Math.max(se.left, qe) - se.left) * Qe), me = Math.round((xe - se.top) * Qe);
                return {
                  canvas: le,
                  x: Le,
                  y: me,
                  width: Math.round((Math.min(se.right, ye) - se.left) * Qe) - Le,
                  height: Math.round((Re - se.top) * Qe) - me
                }
              }(this.container, Me, this.keys.length);
              if (null === ye) return void this.shownSince.delete(Me);
              const Ye = null !== (qe = this.shownSince.get(Me)) && void 0 !== qe ? qe : this.frame;
              if (this.shownSince.set(Me, Ye), ee || this.frame - Ye < 20) return;
              ee = !0;
              const te = (0, Qe.j)(ye);
              null !== te ? (xe.h.keep(Ne, te), Pe--) : this.shownSince.set(Me, this.frame)
            })), 0 === Pe) return this.stop(), void this.onDone();
          this.cancelFrame = Re(this.tR)
        }, this.keys = (0, xe.e)(Pe), this.endAfter(6e4), this.cancelFrame = Re(this.tR)
      }
      drawn() {
        this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
      }
      stop() {
        this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
      }
      endAfter(ee) {
        this.timeoutIds.push(setTimeout((() => {
          this.stop(), this.onDone()
        }), ee))
      }
    }
    var me = Ne(4578),
      he = Ne(3309),
      ue = Ne(459),
      He = Ne(4964);

    function Xe(ee, Pe) {
      const [Ne, qe] = (0, Me.useState)(new Map), ye = (0, Me.useRef)(ee);
      ye.current = ee;
      const Ye = JSON.stringify(ee.map((ee => ee.name)));
      return (0, Me.useEffect)((() => {
        const ee = ye.current.map((ee => ee.name)).filter((ee => "" !== ee));
        if (!Pe || 0 === ee.length) return;
        const Ne = new Set,
          Me = (ee, Pe) => {
            const Me = setTimeout((() => {
              Ne.delete(Me), Pe()
            }), ee);
            Ne.add(Me)
          },
          Ye = ee => {
            Me(2e4 + 2e4 * Math.random(), (() => {
              const Pe = ye.current.find((Pe => Pe.name === ee));
              if (void 0 === Pe) return;
              if (document.hidden) return void Ye(ee);
              const Ne = (0, ue.ac)(function(ee) {
                const Pe = (0, me.g)(ee.cosmetics.emote);
                return Pe.length > 0 ? Pe : he.d
              }(Pe));
              qe((Pe => new Map(Pe).set(ee, Ne))), Me((0, He.e)(Ne) + 250, (() => {
                qe((Pe => {
                  const Ne = new Map(Pe);
                  return Ne.delete(ee), Ne
                })), Ye(ee)
              }))
            }))
          };
        for (const Pe of ee) Ye(Pe);
        return () => {
          for (const ee of Ne) clearTimeout(ee);
          qe(new Map)
        }
      }), [Pe, Ye]), (0, Me.useMemo)((() => {
        if (0 !== Ne.size) return ee.map((ee => {
          var Pe;
          return null !== (Pe = Ne.get(ee.name)) && void 0 !== Pe ? Pe : null
        }))
      }), [ee, Ne])
    }
    var de = Ne(1411);
    const Ve = (0, Me.memo)((function(ee) {
      let {
        people: Pe,
        onShown: Ne,
        onStills: se
      } = ee;
      const Qe = (0, Me.useRef)(null),
        xe = (0, Me.useRef)(Ne);
      xe.current = Ne;
      const Re = (0, Me.useRef)(!1),
        me = (0, Me.useRef)(null),
        he = Pe.map((ee => Object.entries((0, qe.p)(ee.cosmetics)))),
        ue = JSON.stringify(he),
        He = (0, Me.useMemo)((() => {
          const ee = he.map(((ee, Pe) => ({
            cosmetics: ee,
            size: 0 === Pe ? le.h : le.k,
            aK: null,
            animation: Ye.i,
            lift: le.d
          })));
          return {
            figures: ee,
            shown: ee.map((() => !0)),
            onDrawn: () => {
              var ee, Pe;
              Re.current = !0, null === (ee = me.current) || void 0 === ee || ee.drawn(), null === (Pe = xe.current) || void 0 === Pe || Pe.call(xe, !0)
            }
          }
        }), [ue]),
        Ve = void 0 !== se,
        Fe = Xe(Pe, !Ve),
        Se = (0, Me.useMemo)((() => void 0 === Fe ? He : {
          ...He,
          emotes: Fe
        }), [He, Fe]);
      return (0, te.d)(Qe, ye.e, Se), (0, Me.useEffect)((() => {
        var ee;
        Re.current = !1, null === (ee = xe.current) || void 0 === ee || ee.call(xe, !1)
      }), [He]), (0, Me.useEffect)((() => {
        if (!Ve) return;
        const ee = new Le(Qe.current, Pe, se);
        return Re.current && ee.drawn(), me.current = ee, () => {
          ee.stop(), me.current = null
        }
      }), [Ve, ue]), (0, de.jsx)("div", {
        className: "PartyStripFigures",
        ref: Qe
      })
    }))
  },
  41735: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye
    });
    var Me = Ne(64),
      qe = Ne(5714);

    function ye(ee, Pe, Ne) {
      const ye = (0, Me.useRef)(null),
        {
          width: Ye,
          height: te
        } = (0, qe.b)(ee);
      (0, Me.useEffect)((() => {
        const Ne = Pe(ee.current);
        return ye.current = Ne, () => {
          Ne.close(), ye.current = null
        }
      }), [ee, Pe]), (0, Me.useEffect)((() => {
        Ye <= 0 || te <= 0 || ye.current.resize(Ye, te)
      }), [Ye, te]), (0, Me.useEffect)((() => {
        ye.current.show(Ne)
      }), [Ne])
    }
  },
  41703: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Re,
      f: () => xe,
      i: () => le
    });
    var Me = Ne(41715),
      qe = Ne(41709);

    function ye(ee, Pe) {
      let [Ne, Me, qe] = ee;
      return [0, .5, 1].map((ee => ({
        timeFraction: ee,
        rotation: {
          iy: "catmull-rom-spline",
          point: [Ne, Me, qe + (.5 === ee ? Pe : 0)]
        }
      })))
    }

    function Ye(ee, Pe, Ne) {
      return {
        gy: 3200,
        loop: !0,
        By: {
          Root: {
            timeline: [0, .5, 1].map((ee => ({
              timeFraction: ee,
              position: {
                iy: "catmull-rom-spline",
                point: [0, .5 === ee ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ee => ({
              timeFraction: ee,
              rotation: {
                iy: "catmull-rom-spline",
                point: [0, .25 === ee ? .12 : .75 === ee ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: ye(ee, Ne)
          },
          ArmRightMesh: {
            timeline: ye(Pe, -Ne)
          }
        }
      }
    }
    const te = Ye([0, 0, 0], [0, 0, 0], .07),
      le = (0, qe.e)((0, Me.d)(te), "mobIdle"),
      se = Ye([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Qe = Ye([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      xe = (0, qe.e)((0, Me.d)(se), "gunReady"),
      Re = (0, qe.e)((0, Me.d)(Qe), "gunAimed")
  },
  41709: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => qe,
      i: () => ye
    });
    const Me = new WeakMap;

    function qe(ee, Pe) {
      return Me.set(ee, Pe), ee
    }

    function ye(ee) {
      var Pe;
      return null !== (Pe = Me.get(ee)) && void 0 !== Pe ? Pe : null
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);