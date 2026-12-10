export const id = 285;
export const ids = [285];
export const modules = {
  40181: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      PartyStripFigures: () => Nr
    });
    var mr = or(68),
      xr = or(6422),
      Vr = or(37476),
      Zr = or(40189),
      dr = or(40216),
      Rr = or(6405),
      gr = or(39570),
      Xr = or(39577),
      nr = or(6413);

    function Sr(rr) {
      return (0, gr.b)(rr)
    }
    class Er {
      constructor(rr, Wr, or) {
        this.container = rr, this.onDone = or, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.yn = () => {
          this.frame++;
          let rr = !1,
            Wr = 0;
          if (this.keys.forEach(((or, mr) => {
              var xr;
              if (void 0 !== nr.e.current().still(or)) return;
              Wr++;
              const Vr = function(rr, Wr, or) {
                const mr = rr.getBoundingClientRect(),
                  xr = mr.left + Wr * mr.width / or,
                  Vr = mr.left + (Wr + 1) * mr.width / or,
                  Zr = (xr + Vr) / 2;
                let dr = null;
                for (const Nr of rr.querySelectorAll("canvas")) {
                  const rr = Nr.getBoundingClientRect();
                  "hidden" === Nr.style.visibility || 0 === rr.width || Zr < rr.left || Zr >= rr.right || (null === dr || Math.abs(rr.left + rr.width / 2 - Zr) < Math.abs(dr.rect.left + dr.rect.width / 2 - Zr)) && (dr = {
                    canvas: Nr,
                    rect: rr
                  })
                }
                if (null === dr) return null;
                const {
                  canvas: Rr,
                  rect: gr
                } = dr, Xr = Rr.width / gr.width, nr = Math.max(gr.top, mr.top), Sr = Math.min(gr.bottom, mr.bottom), Er = Math.round((Math.max(gr.left, xr) - gr.left) * Xr), Br = Math.round((nr - gr.top) * Xr);
                return {
                  canvas: Rr,
                  x: Er,
                  y: Br,
                  width: Math.round((Math.min(gr.right, Vr) - gr.left) * Xr) - Er,
                  height: Math.round((Sr - gr.top) * Xr) - Br
                }
              }(this.container, mr, this.keys.length);
              if (null === Vr) return void this.shownSince.delete(mr);
              const Zr = null !== (xr = this.shownSince.get(mr)) && void 0 !== xr ? xr : this.frame;
              if (this.shownSince.set(mr, Zr), rr || this.frame - Zr < 20) return;
              rr = !0;
              const dr = (0, Xr.i)(Vr);
              null !== dr ? (nr.e.keep(or, dr), Wr--) : this.shownSince.set(mr, this.frame)
            })), 0 === Wr) return this.stop(), void this.onDone();
          this.cancelFrame = Sr(this.yn)
        }, this.keys = (0, nr.b)(Wr), this.endAfter(6e4), this.cancelFrame = Sr(this.yn)
      }
      drawn() {
        this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
      }
      stop() {
        this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
      }
      endAfter(rr) {
        this.timeoutIds.push(setTimeout((() => {
          this.stop(), this.onDone()
        }), rr))
      }
    }
    var Br = or(1425);
    const Nr = (0, mr.memo)((function(rr) {
      let {
        people: Wr,
        onShown: or,
        onStills: gr
      } = rr;
      const Xr = (0, mr.useRef)(null),
        nr = (0, mr.useRef)(or);
      nr.current = or;
      const Sr = (0, mr.useRef)(!1),
        Nr = (0, mr.useRef)(null),
        Ur = Wr.map((rr => Object.entries((0, xr.j)(rr.cosmetics)))),
        zr = JSON.stringify(Ur),
        Dr = (0, mr.useMemo)((() => {
          const rr = Ur.map(((rr, Wr) => ({
            cosmetics: rr,
            size: 0 === Wr ? Rr.h : Rr.k,
            eC: null,
            animation: Zr.h,
            lift: Rr.e
          })));
          return {
            figures: rr,
            shown: rr.map((() => !0)),
            onDrawn: () => {
              var rr, Wr;
              Sr.current = !0, null === (rr = Nr.current) || void 0 === rr || rr.drawn(), null === (Wr = nr.current) || void 0 === Wr || Wr.call(nr, !0)
            }
          }
        }), [zr]);
      (0, dr.d)(Xr, Vr.f, Dr), (0, mr.useEffect)((() => {
        var rr;
        Sr.current = !1, null === (rr = nr.current) || void 0 === rr || rr.call(nr, !1)
      }), [Dr]);
      const pr = void 0 !== gr;
      return (0, mr.useEffect)((() => {
        if (!pr) return;
        const rr = new Er(Xr.current, Wr, gr);
        return Sr.current && rr.drawn(), Nr.current = rr, () => {
          rr.stop(), Nr.current = null
        }
      }), [pr, zr]), (0, Br.jsx)("div", {
        className: "PartyStripFigures",
        ref: Xr
      })
    }))
  },
  40216: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Vr
    });
    var mr = or(68),
      xr = or(5164);

    function Vr(rr, Wr, or) {
      const Vr = (0, mr.useRef)(null),
        {
          width: Zr,
          height: dr
        } = (0, xr.d)(rr);
      (0, mr.useEffect)((() => {
        const or = Wr(rr.current);
        return Vr.current = or, () => {
          or.close(), Vr.current = null
        }
      }), [rr, Wr]), (0, mr.useEffect)((() => {
        Zr <= 0 || dr <= 0 || Vr.current.resize(Zr, dr)
      }), [Zr, dr]), (0, mr.useEffect)((() => {
        Vr.current.show(or)
      }), [or])
    }
  },
  40189: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Sr,
      g: () => nr,
      h: () => Rr
    });
    var mr = or(40200),
      xr = or(40192);

    function Vr(rr, Wr) {
      let [or, mr, xr] = rr;
      return [0, .5, 1].map((rr => ({
        timeFraction: rr,
        rotation: {
          EZ: "catmull-rom-spline",
          point: [or, mr, xr + (.5 === rr ? Wr : 0)]
        }
      })))
    }

    function Zr(rr, Wr, or) {
      return {
        RZ: 3200,
        loop: !0,
        XZ: {
          Root: {
            timeline: [0, .5, 1].map((rr => ({
              timeFraction: rr,
              position: {
                EZ: "catmull-rom-spline",
                point: [0, .5 === rr ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((rr => ({
              timeFraction: rr,
              rotation: {
                EZ: "catmull-rom-spline",
                point: [0, .25 === rr ? .12 : .75 === rr ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Vr(rr, or)
          },
          ArmRightMesh: {
            timeline: Vr(Wr, -or)
          }
        }
      }
    }
    const dr = Zr([0, 0, 0], [0, 0, 0], .07),
      Rr = (0, xr.e)((0, mr.e)(dr), "mobIdle"),
      gr = Zr([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Xr = Zr([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      nr = (0, xr.e)((0, mr.e)(gr), "gunReady"),
      Sr = (0, xr.e)((0, mr.e)(Xr), "gunAimed")
  },
  40192: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => xr,
      f: () => Vr
    });
    const mr = new WeakMap;

    function xr(rr, Wr) {
      return mr.set(rr, Wr), rr
    }

    function Vr(rr) {
      var Wr;
      return null !== (Wr = mr.get(rr)) && void 0 !== Wr ? Wr : null
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);