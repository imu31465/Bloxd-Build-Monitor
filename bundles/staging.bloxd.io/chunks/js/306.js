export const id = 306;
export const ids = [306];
export const modules = {
  41371: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      PartyStripFigures: () => GY
    });
    var lY = bY(64),
      HY = bY(6898),
      vY = bY(38514),
      qY = bY(41376),
      BY = bY(41409),
      VY = bY(6874),
      yY = bY(40842),
      pY = bY(40847),
      ZY = bY(6890);

    function fY(YY) {
      return (0, yY.b)(YY)
    }
    class CY {
      constructor(YY, QY, bY) {
        this.container = YY, this.onDone = bY, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.AZ = () => {
          this.frame++;
          let YY = !1,
            QY = 0;
          if (this.keys.forEach(((bY, lY) => {
              var HY;
              if (void 0 !== ZY.h.current().still(bY)) return;
              QY++;
              const vY = function(YY, QY, bY) {
                const lY = YY.getBoundingClientRect(),
                  HY = lY.left + QY * lY.width / bY,
                  vY = lY.left + (QY + 1) * lY.width / bY,
                  qY = (HY + vY) / 2;
                let BY = null;
                for (const FY of YY.querySelectorAll("canvas")) {
                  const YY = FY.getBoundingClientRect();
                  "hidden" === FY.style.visibility || 0 === YY.width || qY < YY.left || qY >= YY.right || (null === BY || Math.abs(YY.left + YY.width / 2 - qY) < Math.abs(BY.rect.left + BY.rect.width / 2 - qY)) && (BY = {
                    canvas: FY,
                    rect: YY
                  })
                }
                if (null === BY) return null;
                const {
                  canvas: VY,
                  rect: yY
                } = BY, pY = VY.width / yY.width, ZY = Math.max(yY.top, lY.top), fY = Math.min(yY.bottom, lY.bottom), CY = Math.round((Math.max(yY.left, HY) - yY.left) * pY), oY = Math.round((ZY - yY.top) * pY);
                return {
                  canvas: VY,
                  x: CY,
                  y: oY,
                  width: Math.round((Math.min(yY.right, vY) - yY.left) * pY) - CY,
                  height: Math.round((fY - yY.top) * pY) - oY
                }
              }(this.container, lY, this.keys.length);
              if (null === vY) return void this.shownSince.delete(lY);
              const qY = null !== (HY = this.shownSince.get(lY)) && void 0 !== HY ? HY : this.frame;
              if (this.shownSince.set(lY, qY), YY || this.frame - qY < 20) return;
              YY = !0;
              const BY = (0, pY.l)(vY);
              null !== BY ? (ZY.h.keep(bY, BY), QY--) : this.shownSince.set(lY, this.frame)
            })), 0 === QY) return this.stop(), void this.onDone();
          this.cancelFrame = fY(this.AZ)
        }, this.keys = (0, ZY.d)(QY), this.endAfter(6e4), this.cancelFrame = fY(this.AZ)
      }
      drawn() {
        this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
      }
      stop() {
        this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
      }
      endAfter(YY) {
        this.timeoutIds.push(setTimeout((() => {
          this.stop(), this.onDone()
        }), YY))
      }
    }
    var oY = bY(4447),
      FY = bY(3152),
      xY = bY(446),
      KY = bY(4779);

    function eY(YY, QY) {
      const [bY, HY] = (0, lY.useState)(new Map), vY = (0, lY.useRef)(YY);
      vY.current = YY;
      const qY = JSON.stringify(YY.map((YY => YY.name)));
      return (0, lY.useEffect)((() => {
        const YY = vY.current.map((YY => YY.name)).filter((YY => "" !== YY));
        if (!QY || 0 === YY.length) return;
        const bY = new Set,
          lY = (YY, QY) => {
            const lY = setTimeout((() => {
              bY.delete(lY), QY()
            }), YY);
            bY.add(lY)
          },
          qY = YY => {
            lY(2e4 + 2e4 * Math.random(), (() => {
              const QY = vY.current.find((QY => QY.name === YY));
              if (void 0 === QY) return;
              if (document.hidden) return void qY(YY);
              const bY = (0, xY.jc)(function(YY) {
                const QY = (0, oY.h)(YY.cosmetics.emote);
                return QY.length > 0 ? QY : FY.e
              }(QY));
              HY((QY => new Map(QY).set(YY, bY))), lY((0, KY.e)(bY) + 250, (() => {
                HY((QY => {
                  const bY = new Map(QY);
                  return bY.delete(YY), bY
                })), qY(YY)
              }))
            }))
          };
        for (const QY of YY) qY(QY);
        return () => {
          for (const YY of bY) clearTimeout(YY);
          HY(new Map)
        }
      }), [QY, qY]), (0, lY.useMemo)((() => {
        if (0 !== bY.size) return YY.map((YY => {
          var QY;
          return null !== (QY = bY.get(YY.name)) && void 0 !== QY ? QY : null
        }))
      }), [YY, bY])
    }
    var DY = bY(1418);
    const GY = (0, lY.memo)((function(YY) {
      let {
        people: QY,
        onShown: bY,
        onStills: yY
      } = YY;
      const pY = (0, lY.useRef)(null),
        ZY = (0, lY.useRef)(bY);
      ZY.current = bY;
      const fY = (0, lY.useRef)(!1),
        oY = (0, lY.useRef)(null),
        FY = QY.map((YY => Object.entries((0, HY.i)(YY.cosmetics)))),
        xY = JSON.stringify(FY),
        KY = (0, lY.useMemo)((() => {
          const YY = FY.map(((YY, QY) => ({
            cosmetics: YY,
            size: 0 === QY ? VY.h : VY.l,
            Um: null,
            animation: qY.i,
            lift: VY.d
          })));
          return {
            figures: YY,
            shown: YY.map((() => !0)),
            onDrawn: () => {
              var YY, QY;
              fY.current = !0, null === (YY = oY.current) || void 0 === YY || YY.drawn(), null === (QY = ZY.current) || void 0 === QY || QY.call(ZY, !0)
            }
          }
        }), [xY]),
        GY = void 0 !== yY,
        AY = eY(QY, !GY),
        LY = (0, lY.useMemo)((() => void 0 === AY ? KY : {
          ...KY,
          emotes: AY
        }), [KY, AY]);
      return (0, BY.c)(pY, vY.d, LY), (0, lY.useEffect)((() => {
        var YY;
        fY.current = !1, null === (YY = ZY.current) || void 0 === YY || YY.call(ZY, !1)
      }), [KY]), (0, lY.useEffect)((() => {
        if (!GY) return;
        const YY = new CY(pY.current, QY, yY);
        return fY.current && YY.drawn(), oY.current = YY, () => {
          YY.stop(), oY.current = null
        }
      }), [GY, xY]), (0, DY.jsx)("div", {
        className: "PartyStripFigures",
        ref: pY
      })
    }))
  },
  41409: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => vY
    });
    var lY = bY(64),
      HY = bY(5439);

    function vY(YY, QY, bY) {
      const vY = (0, lY.useRef)(null),
        {
          width: qY,
          height: BY
        } = (0, HY.b)(YY);
      (0, lY.useEffect)((() => {
        const bY = QY(YY.current);
        return vY.current = bY, () => {
          bY.close(), vY.current = null
        }
      }), [YY, QY]), (0, lY.useEffect)((() => {
        qY <= 0 || BY <= 0 || vY.current.resize(qY, BY)
      }), [qY, BY]), (0, lY.useEffect)((() => {
        vY.current.show(bY)
      }), [bY])
    }
  },
  41376: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => fY,
      e: () => ZY,
      i: () => VY
    });
    var lY = bY(41388),
      HY = bY(41385);

    function vY(YY, QY) {
      let [bY, lY, HY] = YY;
      return [0, .5, 1].map((YY => ({
        timeFraction: YY,
        rotation: {
          Iv: "catmull-rom-spline",
          point: [bY, lY, HY + (.5 === YY ? QY : 0)]
        }
      })))
    }

    function qY(YY, QY, bY) {
      return {
        Wv: 3200,
        loop: !0,
        Ev: {
          Root: {
            timeline: [0, .5, 1].map((YY => ({
              timeFraction: YY,
              position: {
                Iv: "catmull-rom-spline",
                point: [0, .5 === YY ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((YY => ({
              timeFraction: YY,
              rotation: {
                Iv: "catmull-rom-spline",
                point: [0, .25 === YY ? .12 : .75 === YY ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: vY(YY, bY)
          },
          ArmRightMesh: {
            timeline: vY(QY, -bY)
          }
        }
      }
    }
    const BY = qY([0, 0, 0], [0, 0, 0], .07),
      VY = (0, HY.c)((0, lY.h)(BY), "mobIdle"),
      yY = qY([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      pY = qY([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      ZY = (0, HY.c)((0, lY.h)(yY), "gunReady"),
      fY = (0, HY.c)((0, lY.h)(pY), "gunAimed")
  },
  41385: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => HY,
      d: () => vY
    });
    const lY = new WeakMap;

    function HY(YY, QY) {
      return lY.set(YY, QY), YY
    }

    function vY(YY) {
      var QY;
      return null !== (QY = lY.get(YY)) && void 0 !== QY ? QY : null
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);