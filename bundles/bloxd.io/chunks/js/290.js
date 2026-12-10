export const id = 290;
export const ids = [290];
export const modules = {
  40299: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      PartyStripFigures: () => Qs
    });
    var us = Gs(67),
      ns = Gs(6509),
      cs = Gs(37396),
      Es = Gs(40304),
      Ks = Gs(40334),
      bs = Gs(6493),
      os = Gs(987),
      Zs = Gs(39585),
      Us = Gs(39601),
      Ps = Gs(6501);

    function xs(ss) {
      if (os.B) return (0, Zs.c)(ss);
      const ws = requestAnimationFrame(ss);
      return () => {
        cancelAnimationFrame(ws)
      }
    }
    class qs {
      constructor(ss, ws, Gs) {
        this.container = ss, this.onDone = Gs, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.vo = () => {
          this.frame++;
          let ss = !1,
            ws = 0;
          if (this.keys.forEach(((Gs, us) => {
              var ns;
              if (void 0 !== Ps.e.current().still(Gs)) return;
              ws++;
              const cs = function(ss, ws, Gs) {
                const us = ss.getBoundingClientRect(),
                  ns = us.left + ws * us.width / Gs,
                  cs = us.left + (ws + 1) * us.width / Gs,
                  Es = (ns + cs) / 2;
                let Ks = null;
                for (const ks of ss.querySelectorAll("canvas")) {
                  const ss = ks.getBoundingClientRect();
                  "hidden" === ks.style.visibility || 0 === ss.width || Es < ss.left || Es >= ss.right || (null === Ks || Math.abs(ss.left + ss.width / 2 - Es) < Math.abs(Ks.rect.left + Ks.rect.width / 2 - Es)) && (Ks = {
                    canvas: ks,
                    rect: ss
                  })
                }
                if (null === Ks) return null;
                const {
                  canvas: bs,
                  rect: os
                } = Ks, Zs = bs.width / os.width, Us = Math.max(os.top, us.top), Ps = Math.min(os.bottom, us.bottom), xs = Math.round((Math.max(os.left, ns) - os.left) * Zs), qs = Math.round((Us - os.top) * Zs);
                return {
                  canvas: bs,
                  x: xs,
                  y: qs,
                  width: Math.round((Math.min(os.right, cs) - os.left) * Zs) - xs,
                  height: Math.round((Ps - os.top) * Zs) - qs
                }
              }(this.container, us, this.keys.length);
              if (null === cs) return void this.shownSince.delete(us);
              const Es = null !== (ns = this.shownSince.get(us)) && void 0 !== ns ? ns : this.frame;
              if (this.shownSince.set(us, Es), ss || this.frame - Es < 20) return;
              ss = !0;
              const Ks = (0, Us.i)(cs);
              null !== Ks ? (Ps.e.keep(Gs, Ks), ws--) : this.shownSince.set(us, this.frame)
            })), 0 === ws) return this.stop(), void this.onDone();
          this.cancelFrame = xs(this.vo)
        }, this.keys = (0, Ps.d)(ws), this.endAfter(6e4), this.cancelFrame = xs(this.vo)
      }
      drawn() {
        this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
      }
      stop() {
        this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
      }
      endAfter(ss) {
        this.timeoutIds.push(setTimeout((() => {
          this.stop(), this.onDone()
        }), ss))
      }
    }
    var ks = Gs(1481);
    const Qs = (0, us.memo)((function(ss) {
      let {
        people: ws,
        onShown: Gs,
        onStills: os
      } = ss;
      const Zs = (0, us.useRef)(null),
        Us = (0, us.useRef)(Gs);
      Us.current = Gs;
      const Ps = (0, us.useRef)(!1),
        xs = (0, us.useRef)(null),
        Qs = ws.map((ss => Object.entries((0, ns.l)(ss.cosmetics)))),
        Ms = JSON.stringify(Qs),
        ls = (0, us.useMemo)((() => {
          const ss = Qs.map(((ss, ws) => ({
            cosmetics: ss,
            size: 0 === ws ? bs.h : bs.k,
            Sy: null,
            animation: Es.i,
            lift: bs.e
          })));
          return {
            figures: ss,
            shown: ss.map((() => !0)),
            onDrawn: () => {
              var ss, ws;
              Ps.current = !0, null === (ss = xs.current) || void 0 === ss || ss.drawn(), null === (ws = Us.current) || void 0 === ws || ws.call(Us, !0)
            }
          }
        }), [Ms]);
      (0, Ks.d)(Zs, cs.f, ls), (0, us.useEffect)((() => {
        var ss;
        Ps.current = !1, null === (ss = Us.current) || void 0 === ss || ss.call(Us, !1)
      }), [ls]);
      const Cs = void 0 !== os;
      return (0, us.useEffect)((() => {
        if (!Cs) return;
        const ss = new qs(Zs.current, ws, os);
        return Ps.current && ss.drawn(), xs.current = ss, () => {
          ss.stop(), xs.current = null
        }
      }), [Cs, Ms]), (0, ks.jsx)("div", {
        className: "PartyStripFigures",
        ref: Zs
      })
    }))
  },
  40334: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs
    });
    var us = Gs(67),
      ns = Gs(5103);

    function cs(ss, ws, Gs) {
      const cs = (0, us.useRef)(null),
        {
          width: Es,
          height: Ks
        } = (0, ns.e)(ss);
      (0, us.useEffect)((() => {
        const Gs = ws(ss.current);
        return cs.current = Gs, () => {
          Gs.close(), cs.current = null
        }
      }), [ss, ws]), (0, us.useEffect)((() => {
        Es <= 0 || Ks <= 0 || cs.current.resize(Es, Ks)
      }), [Es, Ks]), (0, us.useEffect)((() => {
        cs.current.show(Gs)
      }), [Gs])
    }
  },
  40304: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ps,
      e: () => Us,
      i: () => bs
    });
    var us = Gs(40317),
      ns = Gs(40311);

    function cs(ss, ws) {
      let [Gs, us, ns] = ss;
      return [0, .5, 1].map((ss => ({
        timeFraction: ss,
        rotation: {
          nu: "catmull-rom-spline",
          point: [Gs, us, ns + (.5 === ss ? ws : 0)]
        }
      })))
    }

    function Es(ss, ws, Gs) {
      return {
        iG: 3200,
        loop: !0,
        wu: {
          Root: {
            timeline: [0, .5, 1].map((ss => ({
              timeFraction: ss,
              position: {
                nu: "catmull-rom-spline",
                point: [0, .5 === ss ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ss => ({
              timeFraction: ss,
              rotation: {
                nu: "catmull-rom-spline",
                point: [0, .25 === ss ? .12 : .75 === ss ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: cs(ss, Gs)
          },
          ArmRightMesh: {
            timeline: cs(ws, -Gs)
          }
        }
      }
    }
    const Ks = Es([0, 0, 0], [0, 0, 0], .07),
      bs = (0, ns.e)((0, us.g)(Ks), "mobIdle"),
      os = Es([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Zs = Es([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      Us = (0, ns.e)((0, us.g)(os), "gunReady"),
      Ps = (0, ns.e)((0, us.g)(Zs), "gunAimed")
  },
  40311: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      f: () => cs
    });
    const us = new WeakMap;

    function ns(ss, ws) {
      return us.set(ss, ws), ss
    }

    function cs(ss) {
      var ws;
      return null !== (ws = us.get(ss)) && void 0 !== ws ? ws : null
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);