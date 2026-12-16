export const id = 323;
export const ids = [323];
export const modules = {
  41689: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      PartyStripFigures: () => sw
    });
    var Fw = Uw(76),
      Dw = Uw(7195),
      uw = Uw(38831),
      jw = Uw(41692),
      pw = Uw(41712),
      ow = Uw(7186),
      Lw = Uw(41143),
      Kw = Uw(41149),
      tw = Uw(7192);

    function ew(ww) {
      return (0, Lw.e)(ww)
    }
    class Qw {
      constructor(ww, Pw, Uw) {
        this.container = ww, this.onDone = Uw, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.yt = () => {
          this.frame++;
          let ww = !1,
            Pw = 0;
          if (this.keys.forEach(((Uw, Fw) => {
              var Dw;
              if (void 0 !== tw.d.current().still(Uw)) return;
              Pw++;
              const uw = function(ww, Pw, Uw) {
                const Fw = ww.getBoundingClientRect(),
                  Dw = Fw.left + Pw * Fw.width / Uw,
                  uw = Fw.left + (Pw + 1) * Fw.width / Uw,
                  jw = (Dw + uw) / 2;
                let pw = null;
                for (const Ew of ww.querySelectorAll("canvas")) {
                  const ww = Ew.getBoundingClientRect();
                  "hidden" === Ew.style.visibility || 0 === ww.width || jw < ww.left || jw >= ww.right || (null === pw || Math.abs(ww.left + ww.width / 2 - jw) < Math.abs(pw.rect.left + pw.rect.width / 2 - jw)) && (pw = {
                    canvas: Ew,
                    rect: ww
                  })
                }
                if (null === pw) return null;
                const {
                  canvas: ow,
                  rect: Lw
                } = pw, Kw = ow.width / Lw.width, tw = Math.max(Lw.top, Fw.top), ew = Math.min(Lw.bottom, Fw.bottom), Qw = Math.round((Math.max(Lw.left, Dw) - Lw.left) * Kw), hw = Math.round((tw - Lw.top) * Kw);
                return {
                  canvas: ow,
                  x: Qw,
                  y: hw,
                  width: Math.round((Math.min(Lw.right, uw) - Lw.left) * Kw) - Qw,
                  height: Math.round((ew - Lw.top) * Kw) - hw
                }
              }(this.container, Fw, this.keys.length);
              if (null === uw) return void this.shownSince.delete(Fw);
              const jw = null !== (Dw = this.shownSince.get(Fw)) && void 0 !== Dw ? Dw : this.frame;
              if (this.shownSince.set(Fw, jw), ww || this.frame - jw < 20) return;
              ww = !0;
              const pw = (0, Kw.j)(uw);
              null !== pw ? (tw.d.keep(Uw, pw), Pw--) : this.shownSince.set(Fw, this.frame)
            })), 0 === Pw) return this.stop(), void this.onDone();
          this.cancelFrame = ew(this.yt)
        }, this.keys = (0, tw.b)(Pw), this.endAfter(6e4), this.cancelFrame = ew(this.yt)
      }
      drawn() {
        this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
      }
      stop() {
        this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
      }
      endAfter(ww) {
        this.timeoutIds.push(setTimeout((() => {
          this.stop(), this.onDone()
        }), ww))
      }
    }
    var hw = Uw(4619),
      Ew = Uw(3322),
      Zw = Uw(472),
      gw = Uw(4994);

    function Ww(ww, Pw) {
      const [Uw, Dw] = (0, Fw.useState)(new Map), uw = (0, Fw.useRef)(ww);
      uw.current = ww;
      const jw = JSON.stringify(ww.map((ww => ww.name)));
      return (0, Fw.useEffect)((() => {
        const ww = uw.current.map((ww => ww.name)).filter((ww => "" !== ww));
        if (!Pw || 0 === ww.length) return;
        const Uw = new Set,
          Fw = (ww, Pw) => {
            const Fw = setTimeout((() => {
              Uw.delete(Fw), Pw()
            }), ww);
            Uw.add(Fw)
          },
          jw = ww => {
            Fw(2e4 + 2e4 * Math.random(), (() => {
              const Pw = uw.current.find((Pw => Pw.name === ww));
              if (void 0 === Pw) return;
              if (document.hidden) return void jw(ww);
              const Uw = (0, Zw.kc)(function(ww) {
                const Pw = (0, hw.l)(ww.cosmetics.emote);
                return Pw.length > 0 ? Pw : Ew.e
              }(Pw));
              Dw((Pw => new Map(Pw).set(ww, Uw))), Fw((0, gw.c)(Uw) + 250, (() => {
                Dw((Pw => {
                  const Uw = new Map(Pw);
                  return Uw.delete(ww), Uw
                })), jw(ww)
              }))
            }))
          };
        for (const Pw of ww) jw(Pw);
        return () => {
          for (const ww of Uw) clearTimeout(ww);
          Dw(new Map)
        }
      }), [Pw, jw]), (0, Fw.useMemo)((() => {
        if (0 !== Uw.size) return ww.map((ww => {
          var Pw;
          return null !== (Pw = Uw.get(ww.name)) && void 0 !== Pw ? Pw : null
        }))
      }), [ww, Uw])
    }
    var nw = Uw(1428);
    const sw = (0, Fw.memo)((function(ww) {
      let {
        people: Pw,
        onShown: Uw,
        onStills: Lw
      } = ww;
      const Kw = (0, Fw.useRef)(null),
        tw = (0, Fw.useRef)(Uw);
      tw.current = Uw;
      const ew = (0, Fw.useRef)(!1),
        hw = (0, Fw.useRef)(null),
        Ew = Pw.map((ww => Object.entries((0, Dw.i)(ww.cosmetics)))),
        Zw = JSON.stringify(Ew),
        gw = (0, Fw.useMemo)((() => {
          const ww = Ew.map(((ww, Pw) => ({
            cosmetics: ww,
            size: 0 === Pw ? ow.f : ow.h,
            YB: null,
            animation: jw.j,
            lift: ow.c
          })));
          return {
            figures: ww,
            shown: ww.map((() => !0)),
            onDrawn: () => {
              var ww, Pw;
              ew.current = !0, null === (ww = hw.current) || void 0 === ww || ww.drawn(), null === (Pw = tw.current) || void 0 === Pw || Pw.call(tw, !0)
            }
          }
        }), [Zw]),
        sw = void 0 !== Lw,
        aw = Ww(Pw, !sw),
        Aw = (0, Fw.useMemo)((() => void 0 === aw ? gw : {
          ...gw,
          emotes: aw
        }), [gw, aw]);
      return (0, pw.c)(Kw, uw.d, Aw), (0, Fw.useEffect)((() => {
        var ww;
        ew.current = !1, null === (ww = tw.current) || void 0 === ww || ww.call(tw, !1)
      }), [gw]), (0, Fw.useEffect)((() => {
        if (!sw) return;
        const ww = new Qw(Kw.current, Pw, Lw);
        return ew.current && ww.drawn(), hw.current = ww, () => {
          ww.stop(), hw.current = null
        }
      }), [sw, Zw]), (0, nw.jsx)("div", {
        className: "PartyStripFigures",
        ref: Kw
      })
    }))
  },
  41712: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => uw
    });
    var Fw = Uw(76),
      Dw = Uw(5645);

    function uw(ww, Pw, Uw) {
      const uw = (0, Fw.useRef)(null),
        {
          width: jw,
          height: pw
        } = (0, Dw.b)(ww);
      (0, Fw.useEffect)((() => {
        const Uw = Pw(ww.current);
        return uw.current = Uw, () => {
          Uw.close(), uw.current = null
        }
      }), [ww, Pw]), (0, Fw.useEffect)((() => {
        jw <= 0 || pw <= 0 || uw.current.resize(jw, pw)
      }), [jw, pw]), (0, Fw.useEffect)((() => {
        uw.current.show(Uw)
      }), [Uw])
    }
  },
  41692: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ew,
      f: () => tw,
      j: () => ow
    });
    var Fw = Uw(41699),
      Dw = Uw(41695);

    function uw(ww, Pw) {
      let [Uw, Fw, Dw] = ww;
      return [0, .5, 1].map((ww => ({
        timeFraction: ww,
        rotation: {
          HU: "catmull-rom-spline",
          point: [Uw, Fw, Dw + (.5 === ww ? Pw : 0)]
        }
      })))
    }

    function jw(ww, Pw, Uw) {
      return {
        sU: 3200,
        loop: !0,
        AU: {
          Root: {
            timeline: [0, .5, 1].map((ww => ({
              timeFraction: ww,
              position: {
                HU: "catmull-rom-spline",
                point: [0, .5 === ww ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ww => ({
              timeFraction: ww,
              rotation: {
                HU: "catmull-rom-spline",
                point: [0, .25 === ww ? .12 : .75 === ww ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: uw(ww, Uw)
          },
          ArmRightMesh: {
            timeline: uw(Pw, -Uw)
          }
        }
      }
    }
    const pw = jw([0, 0, 0], [0, 0, 0], .07),
      ow = (0, Dw.b)((0, Fw.g)(pw), "mobIdle"),
      Lw = jw([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Kw = jw([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      tw = (0, Dw.b)((0, Fw.g)(Lw), "gunReady"),
      ew = (0, Dw.b)((0, Fw.g)(Kw), "gunAimed")
  },
  41695: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Dw,
      d: () => uw
    });
    const Fw = new WeakMap;

    function Dw(ww, Pw) {
      return Fw.set(ww, Pw), ww
    }

    function uw(ww) {
      var Pw;
      return null !== (Pw = Fw.get(ww)) && void 0 !== Pw ? Pw : null
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);