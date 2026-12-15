export const id = 317;
export const ids = [317];
export const modules = {
  41765: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      PartyStripFigures: () => SD
    });
    var kD = FD(66),
      sD = FD(6934),
      UD = FD(38865),
      xD = FD(41772),
      dD = FD(41807),
      uD = FD(6917),
      pD = FD(41196),
      zD = FD(41208),
      jD = FD(6927);

    function tD(DD) {
      return (0, pD.d)(DD)
    }
    class eD {
      constructor(DD, JD, FD) {
        this.container = DD, this.onDone = FD, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.Yj = () => {
          this.frame++;
          let DD = !1,
            JD = 0;
          if (this.keys.forEach(((FD, kD) => {
              var sD;
              if (void 0 !== jD.f.current().still(FD)) return;
              JD++;
              const UD = function(DD, JD, FD) {
                const kD = DD.getBoundingClientRect(),
                  sD = kD.left + JD * kD.width / FD,
                  UD = kD.left + (JD + 1) * kD.width / FD,
                  xD = (sD + UD) / 2;
                let dD = null;
                for (const hD of DD.querySelectorAll("canvas")) {
                  const DD = hD.getBoundingClientRect();
                  "hidden" === hD.style.visibility || 0 === DD.width || xD < DD.left || xD >= DD.right || (null === dD || Math.abs(DD.left + DD.width / 2 - xD) < Math.abs(dD.rect.left + dD.rect.width / 2 - xD)) && (dD = {
                    canvas: hD,
                    rect: DD
                  })
                }
                if (null === dD) return null;
                const {
                  canvas: uD,
                  rect: pD
                } = dD, zD = uD.width / pD.width, jD = Math.max(pD.top, kD.top), tD = Math.min(pD.bottom, kD.bottom), eD = Math.round((Math.max(pD.left, sD) - pD.left) * zD), yD = Math.round((jD - pD.top) * zD);
                return {
                  canvas: uD,
                  x: eD,
                  y: yD,
                  width: Math.round((Math.min(pD.right, UD) - pD.left) * zD) - eD,
                  height: Math.round((tD - pD.top) * zD) - yD
                }
              }(this.container, kD, this.keys.length);
              if (null === UD) return void this.shownSince.delete(kD);
              const xD = null !== (sD = this.shownSince.get(kD)) && void 0 !== sD ? sD : this.frame;
              if (this.shownSince.set(kD, xD), DD || this.frame - xD < 20) return;
              DD = !0;
              const dD = (0, zD.j)(UD);
              null !== dD ? (jD.f.keep(FD, dD), JD--) : this.shownSince.set(kD, this.frame)
            })), 0 === JD) return this.stop(), void this.onDone();
          this.cancelFrame = tD(this.Yj)
        }, this.keys = (0, jD.e)(JD), this.endAfter(6e4), this.cancelFrame = tD(this.Yj)
      }
      drawn() {
        this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
      }
      stop() {
        this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
      }
      endAfter(DD) {
        this.timeoutIds.push(setTimeout((() => {
          this.stop(), this.onDone()
        }), DD))
      }
    }
    var yD = FD(4429),
      hD = FD(2432),
      rD = FD(424),
      GD = FD(4766);

    function BD(DD, JD) {
      const [FD, sD] = (0, kD.useState)(new Map), UD = (0, kD.useRef)(DD);
      UD.current = DD;
      const xD = JSON.stringify(DD.map((DD => DD.name)));
      return (0, kD.useEffect)((() => {
        const DD = UD.current.map((DD => DD.name)).filter((DD => "" !== DD));
        if (!JD || 0 === DD.length) return;
        const FD = new Set,
          kD = (DD, JD) => {
            const kD = setTimeout((() => {
              FD.delete(kD), JD()
            }), DD);
            FD.add(kD)
          },
          xD = DD => {
            kD(2e4 + 2e4 * Math.random(), (() => {
              const JD = UD.current.find((JD => JD.name === DD));
              if (void 0 === JD) return;
              if (document.hidden) return void xD(DD);
              const FD = (0, rD.sc)(function(DD) {
                const JD = (0, yD.e)(DD.cosmetics.emote);
                return JD.length > 0 ? JD : hD.h
              }(JD));
              sD((JD => new Map(JD).set(DD, FD))), kD((0, GD.c)(FD) + 250, (() => {
                sD((JD => {
                  const FD = new Map(JD);
                  return FD.delete(DD), FD
                })), xD(DD)
              }))
            }))
          };
        for (const JD of DD) xD(JD);
        return () => {
          for (const DD of FD) clearTimeout(DD);
          sD(new Map)
        }
      }), [JD, xD]), (0, kD.useMemo)((() => {
        if (0 !== FD.size) return DD.map((DD => {
          var JD;
          return null !== (JD = FD.get(DD.name)) && void 0 !== JD ? JD : null
        }))
      }), [DD, FD])
    }
    var LD = FD(1349);
    const SD = (0, kD.memo)((function(DD) {
      let {
        people: JD,
        onShown: FD,
        onStills: pD
      } = DD;
      const zD = (0, kD.useRef)(null),
        jD = (0, kD.useRef)(FD);
      jD.current = FD;
      const tD = (0, kD.useRef)(!1),
        yD = (0, kD.useRef)(null),
        hD = JD.map((DD => Object.entries((0, sD.p)(DD.cosmetics)))),
        rD = JSON.stringify(hD),
        GD = (0, kD.useMemo)((() => {
          const DD = hD.map(((DD, JD) => ({
            cosmetics: DD,
            size: 0 === JD ? uD.h : uD.l,
            ZC: null,
            animation: xD.k,
            lift: uD.d
          })));
          return {
            figures: DD,
            shown: DD.map((() => !0)),
            onDrawn: () => {
              var DD, JD;
              tD.current = !0, null === (DD = yD.current) || void 0 === DD || DD.drawn(), null === (JD = jD.current) || void 0 === JD || JD.call(jD, !0)
            }
          }
        }), [rD]),
        SD = void 0 !== pD,
        fD = BD(JD, !SD),
        nD = (0, kD.useMemo)((() => void 0 === fD ? GD : {
          ...GD,
          emotes: fD
        }), [GD, fD]);
      return (0, dD.d)(zD, UD.g, nD), (0, kD.useEffect)((() => {
        var DD;
        tD.current = !1, null === (DD = jD.current) || void 0 === DD || DD.call(jD, !1)
      }), [GD]), (0, kD.useEffect)((() => {
        if (!SD) return;
        const DD = new eD(zD.current, JD, pD);
        return tD.current && DD.drawn(), yD.current = DD, () => {
          DD.stop(), yD.current = null
        }
      }), [SD, rD]), (0, LD.jsx)("div", {
        className: "PartyStripFigures",
        ref: zD
      })
    }))
  },
  41807: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD
    });
    var kD = FD(66),
      sD = FD(5516);

    function UD(DD, JD, FD) {
      const UD = (0, kD.useRef)(null),
        {
          width: xD,
          height: dD
        } = (0, sD.e)(DD);
      (0, kD.useEffect)((() => {
        const FD = JD(DD.current);
        return UD.current = FD, () => {
          FD.close(), UD.current = null
        }
      }), [DD, JD]), (0, kD.useEffect)((() => {
        xD <= 0 || dD <= 0 || UD.current.resize(xD, dD)
      }), [xD, dD]), (0, kD.useEffect)((() => {
        UD.current.show(FD)
      }), [FD])
    }
  },
  41772: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => tD,
      h: () => jD,
      k: () => uD
    });
    var kD = FD(41788),
      sD = FD(41780);

    function UD(DD, JD) {
      let [FD, kD, sD] = DD;
      return [0, .5, 1].map((DD => ({
        timeFraction: DD,
        rotation: {
          oJ: "catmull-rom-spline",
          point: [FD, kD, sD + (.5 === DD ? JD : 0)]
        }
      })))
    }

    function xD(DD, JD, FD) {
      return {
        MJ: 3200,
        loop: !0,
        aJ: {
          Root: {
            timeline: [0, .5, 1].map((DD => ({
              timeFraction: DD,
              position: {
                oJ: "catmull-rom-spline",
                point: [0, .5 === DD ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((DD => ({
              timeFraction: DD,
              rotation: {
                oJ: "catmull-rom-spline",
                point: [0, .25 === DD ? .12 : .75 === DD ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: UD(DD, FD)
          },
          ArmRightMesh: {
            timeline: UD(JD, -FD)
          }
        }
      }
    }
    const dD = xD([0, 0, 0], [0, 0, 0], .07),
      uD = (0, sD.c)((0, kD.h)(dD), "mobIdle"),
      pD = xD([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      zD = xD([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      jD = (0, sD.c)((0, kD.h)(pD), "gunReady"),
      tD = (0, sD.c)((0, kD.h)(zD), "gunAimed")
  },
  41780: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD,
      f: () => UD
    });
    const kD = new WeakMap;

    function sD(DD, JD) {
      return kD.set(DD, JD), DD
    }

    function UD(DD) {
      var JD;
      return null !== (JD = kD.get(DD)) && void 0 !== JD ? JD : null
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);