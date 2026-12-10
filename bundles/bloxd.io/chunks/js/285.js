export const id = 285;
export const ids = [285];
export const modules = {
  40210: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      PartyStripFigures: () => of
    });
    var bf = If(77),
      ef = If(6439),
      Lf = If(37459),
      nf = If(40216),
      Ef = If(40238),
      af = If(6428),
      df = If(39580),
      sf = If(39595),
      Df = If(6436);

    function zf(ff) {
      return (0, df.c)(ff)
    }
    class uf {
      constructor(ff, tf, If) {
        this.container = ff, this.onDone = If, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.tD = () => {
          this.frame++;
          let ff = !1,
            tf = 0;
          if (this.keys.forEach(((If, bf) => {
              var ef;
              if (void 0 !== Df.f.current().still(If)) return;
              tf++;
              const Lf = function(ff, tf, If) {
                const bf = ff.getBoundingClientRect(),
                  ef = bf.left + tf * bf.width / If,
                  Lf = bf.left + (tf + 1) * bf.width / If,
                  nf = (ef + Lf) / 2;
                let Ef = null;
                for (const of of ff.querySelectorAll("canvas")) {
                  const ff = of.getBoundingClientRect();
                  "hidden" === of.style.visibility || 0 === ff.width || nf < ff.left || nf >= ff.right || (null === Ef || Math.abs(ff.left + ff.width / 2 - nf) < Math.abs(Ef.rect.left + Ef.rect.width / 2 - nf)) && (Ef = {
                    canvas: of,
                    rect: ff
                  })
                }
                if (null === Ef) return null;
                const {
                  canvas: af,
                  rect: df
                } = Ef, sf = af.width / df.width, Df = Math.max(df.top, bf.top), zf = Math.min(df.bottom, bf.bottom), uf = Math.round((Math.max(df.left, ef) - df.left) * sf), Xf = Math.round((Df - df.top) * sf);
                return {
                  canvas: af,
                  x: uf,
                  y: Xf,
                  width: Math.round((Math.min(df.right, Lf) - df.left) * sf) - uf,
                  height: Math.round((zf - df.top) * sf) - Xf
                }
              }(this.container, bf, this.keys.length);
              if (null === Lf) return void this.shownSince.delete(bf);
              const nf = null !== (ef = this.shownSince.get(bf)) && void 0 !== ef ? ef : this.frame;
              if (this.shownSince.set(bf, nf), ff || this.frame - nf < 20) return;
              ff = !0;
              const Ef = (0, sf.g)(Lf);
              null !== Ef ? (Df.f.keep(If, Ef), tf--) : this.shownSince.set(bf, this.frame)
            })), 0 === tf) return this.stop(), void this.onDone();
          this.cancelFrame = zf(this.tD)
        }, this.keys = (0, Df.b)(tf), this.endAfter(6e4), this.cancelFrame = zf(this.tD)
      }
      drawn() {
        this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
      }
      stop() {
        this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
      }
      endAfter(ff) {
        this.timeoutIds.push(setTimeout((() => {
          this.stop(), this.onDone()
        }), ff))
      }
    }
    var Xf = If(1474);
    const of = (0, bf.memo)((function(ff) {
      let {
        people: tf,
        onShown: If,
        onStills: df
      } = ff;
      const sf = (0, bf.useRef)(null),
        Df = (0, bf.useRef)(If);
      Df.current = If;
      const zf = (0, bf.useRef)(!1),
        of = (0, bf.useRef)(null),
        Cf = tf.map((ff => Object.entries((0, ef.l)(ff.cosmetics)))),
        wf = JSON.stringify(Cf),
        Uf = (0, bf.useMemo)((() => {
          const ff = Cf.map(((ff, tf) => ({
            cosmetics: ff,
            size: 0 === tf ? af.e : af.h,
            Gk: null,
            animation: nf.i,
            lift: af.c
          })));
          return {
            figures: ff,
            shown: ff.map((() => !0)),
            onDrawn: () => {
              var ff, tf;
              zf.current = !0, null === (ff = of.current) || void 0 === ff || ff.drawn(), null === (tf = Df.current) || void 0 === tf || tf.call(Df, !0)
            }
          }
        }), [wf]);
      (0, Ef.c)(sf, Lf.c, Uf), (0, bf.useEffect)((() => {
        var ff;
        zf.current = !1, null === (ff = Df.current) || void 0 === ff || ff.call(Df, !1)
      }), [Uf]);
      const Jf = void 0 !== df;
      return (0, bf.useEffect)((() => {
        if (!Jf) return;
        const ff = new uf(sf.current, tf, df);
        return zf.current && ff.drawn(), of.current = ff, () => {
          ff.stop(), of.current = null
        }
      }), [Jf, wf]), (0, Xf.jsx)("div", {
        className: "PartyStripFigures",
        ref: sf
      })
    }))
  },
  40238: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf
    });
    var bf = If(77),
      ef = If(5132);

    function Lf(ff, tf, If) {
      const Lf = (0, bf.useRef)(null),
        {
          width: nf,
          height: Ef
        } = (0, ef.b)(ff);
      (0, bf.useEffect)((() => {
        const If = tf(ff.current);
        return Lf.current = If, () => {
          If.close(), Lf.current = null
        }
      }), [ff, tf]), (0, bf.useEffect)((() => {
        nf <= 0 || Ef <= 0 || Lf.current.resize(nf, Ef)
      }), [nf, Ef]), (0, bf.useEffect)((() => {
        Lf.current.show(If)
      }), [If])
    }
  },
  40216: (ff, tf, If) => {
    If.d(tf, {
      e: () => zf,
      f: () => Df,
      i: () => af
    });
    var bf = If(40228),
      ef = If(40223);

    function Lf(ff, tf) {
      let [If, bf, ef] = ff;
      return [0, .5, 1].map((ff => ({
        timeFraction: ff,
        rotation: {
          nn: "catmull-rom-spline",
          point: [If, bf, ef + (.5 === ff ? tf : 0)]
        }
      })))
    }

    function nf(ff, tf, If) {
      return {
        HL: 3200,
        loop: !0,
        tn: {
          Root: {
            timeline: [0, .5, 1].map((ff => ({
              timeFraction: ff,
              position: {
                nn: "catmull-rom-spline",
                point: [0, .5 === ff ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ff => ({
              timeFraction: ff,
              rotation: {
                nn: "catmull-rom-spline",
                point: [0, .25 === ff ? .12 : .75 === ff ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Lf(ff, If)
          },
          ArmRightMesh: {
            timeline: Lf(tf, -If)
          }
        }
      }
    }
    const Ef = nf([0, 0, 0], [0, 0, 0], .07),
      af = (0, ef.c)((0, bf.e)(Ef), "mobIdle"),
      df = nf([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      sf = nf([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      Df = (0, ef.c)((0, bf.e)(df), "gunReady"),
      zf = (0, ef.c)((0, bf.e)(sf), "gunAimed")
  },
  40223: (ff, tf, If) => {
    If.d(tf, {
      c: () => ef,
      e: () => Lf
    });
    const bf = new WeakMap;

    function ef(ff, tf) {
      return bf.set(ff, tf), ff
    }

    function Lf(ff) {
      var tf;
      return null !== (tf = bf.get(ff)) && void 0 !== tf ? tf : null
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);