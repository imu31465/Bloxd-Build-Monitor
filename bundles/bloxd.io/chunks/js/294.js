export const id = 294;
export const ids = [294];
export const modules = {
  40865: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      rasterNametag: () => qY
    });
    var lY = bY(40873),
      HY = bY(40878),
      vY = bY(40951);
    async function qY(YY) {
      var QY;
      await vY.j.load();
      const bY = {
          name: YY.name,
          info: null,
          colour: null !== (QY = YY.nameColour) && void 0 !== QY ? QY : "default",
          ranks: YY.ranks,
          effects: [],
          health: null,
          GV: null,
          hideNameSeed: null,
          player: !YY.isYou && void 0 === YY.relation
        },
        qY = document.createElement("canvas");
      qY.getContext("2d", {
        willReadFrequently: !0
      });
      const [BY, VY] = (0, HY.b)((0, HY.c)(lY.d.Nametag, bY), qY, !0);
      return 0 === BY || 0 === VY ? null : {
        src: qY.toDataURL("image/png"),
        width: BY,
        height: VY
      }
    }
  },
  40834: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      capturePreviewPicture: () => rY,
      holdPreviewsLow: () => vY.f,
      openLiveFigure: () => PY,
      pageRenderBackend: () => GY.M,
      rasterNametag: () => DY.rasterNametag,
      yoursOnly: () => AY
    });
    var lY = bY(38525),
      HY = bY(38514),
      vY = bY(40842),
      qY = bY(40844),
      BY = bY(5383),
      VY = bY(6121);
    var yY = bY(40847),
      pY = bY(40856);
    const ZY = 16,
      fY = 40;
    let CY = null;

    function oY(YY, QY) {
      let {
        canvas: bY,
        x: lY,
        width: HY
      } = YY;
      if (0 === HY || 0 === bY.height) return null;
      if (CY ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === CY) return null;
      const vY = CY.canvas;
      vY.height = Math.min(bY.height, QY), vY.width = Math.max(1, Math.round(HY * vY.height / bY.height));
      const qY = CY;
      return qY.imageSmoothingQuality = "high", qY.drawImage(bY, lY, 0, HY, bY.height, 0, 0, vY.width, vY.height), {
        cols: vY.width,
        rows: vY.height,
        pixels: qY.getImageData(0, 0, vY.width, vY.height).data
      }
    }
    var FY = bY(769),
      xY = bY(4447);
    const KY = 30,
      eY = 1e4;
    var DY = bY(40865),
      GY = bY(40987);
    const AY = !1,
      LY = {
        minGapMs: 250,
        now: () => performance.now(),
        skip: vY.z
      },
      mY = qY.e * VY.e / VY.b;

    function PY(YY, QY, bY, VY) {
      const CY = HY.f.openCharacter(YY, "player");
      let DY = !1,
        GY = !1,
        AY = null,
        PY = {
          alpha: lY.b.player.yaw,
          beta: lY.b.player.pitch
        };
      let rY = null,
        jY = null;
      const cY = async () => {
        const YY = CY.dev.canvas(),
          QY = await (lY = () => YY.isConnected && function(YY) {
            const QY = oY((0, yY.e)(YY), ZY);
            return null !== QY && (0, pY.b)(QY.pixels)
          }(YY), HY = vY.b, qY = () => !DY && CY.isReady(), BY = LY, new Promise((YY => {
            let QY = Number.NEGATIVE_INFINITY;
            const bY = () => {
              HY((() => {
                try {
                  if (!qY()) return void YY(!1);
                  if (BY.skip()) return void YY(!0);
                  const HY = BY.now();
                  if (HY - QY >= BY.minGapMs && (QY = HY, lY())) return void YY(!0);
                  bY()
                } catch (HY) {
                  console.warn("[loading-character] couldn't read a figure's frame", HY), YY(!1)
                }
              }))
            };
            bY()
          })));
        var lY, HY, qY, BY;
        return !QY || DY || GY || (GY = !0, bY(!0)), QY
      };
      return CY.ready.then((() => !DY && function(YY, QY, bY) {
        for (const qY of FY.q) {
          var lY;
          YY.setCosmetic(qY, null !== (lY = QY.cosmetics[qY]) && void 0 !== lY ? lY : (0, xY.e)(qY))
        }
        const HY = Promise.all(FY.q.map((QY => YY.untilDrawn(QY)))).then((() => !0)),
          vY = new Promise((YY => {
            setTimeout((() => {
              bY((() => {
                YY(!1)
              }))
            }), eY)
          }));
        return Promise.race([HY, vY])
      }(CY, QY, vY.b))).then((async YY => {
        if (!DY && CY.isReady() && await cY() && YY) return (0, yY.h)(CY.dev.canvas(), (() => !DY && CY.isReady()), VY, KY)
      })).catch((YY => {
        console.warn("[loading-character] a figure couldn't draw", YY)
      })), {
        resize: (YY, QY) => {
          const lY = (0, qY.f)(YY, QY, window.devicePixelRatio, void 0, mY),
            HY = null !== AY && (AY[0] !== lY[0] || AY[1] !== lY[1]);
          AY = lY, CY.resize(YY, QY, mY), HY && GY && (GY = !1, bY(!1), cY())
        },
        turn: (YY, QY) => {
          !DY && CY.isReady() && ((YY, QY) => {
            PY = (0, BY.i)(PY, YY, QY), CY.setOrbit({
              yaw: PY.alpha,
              pitch: PY.beta
            })
          })(YY, QY)
        },
        readHitMask: () => {
          var YY;
          null === (YY = jY) || void 0 === YY || YY();
          const QY = YY => {
            jY = (0, vY.b)((() => {
              jY = null;
              const bY = CY.dev.canvas(),
                lY = !DY && CY.isReady() && bY.isConnected ? function(YY) {
                  const QY = oY({
                    canvas: YY,
                    x: 0,
                    width: YY.width
                  }, fY);
                  if (null === QY || !(0, pY.b)(QY.pixels)) return null;
                  const bY = new Uint8Array(QY.cols * QY.rows);
                  for (let lY = 0; lY < bY.length; lY++) bY[lY] = 0 !== QY.pixels[4 * lY + 3] ? 1 : 0;
                  return {
                    cols: QY.cols,
                    rows: QY.rows,
                    drawn: bY
                  }
                }(bY) : null;
              null !== lY ? rY = lY : YY > 1 && !DY && QY(YY - 1)
            }))
          };
          QY(KY)
        },
        hitMask: () => rY,
        close: () => {
          var YY;
          DY = !0, null === (YY = jY) || void 0 === YY || YY(), CY.close()
        }
      }
    }

    function rY(YY, QY) {
      return new Promise((bY => {
        const lY = HY => {
          (0, vY.b)((() => {
            if (!QY()) return void bY(null);
            const vY = YY.isConnected ? (0, yY.l)((0, yY.e)(YY)) : null;
            null !== vY || HY <= 1 || !YY.isConnected ? bY(vY) : lY(HY - 1)
          }))
        };
        lY(KY)
      }))
    }
  },
  40844: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => lY,
      f: () => vY
    });
    const lY = 4e5,
      HY = 2;

    function vY(YY, QY, bY) {
      let [vY, qY] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [YY, QY], BY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : lY, VY = Math.min(Number.isFinite(bY) && bY > 0 ? bY : 1, HY);
      const yY = Math.max(0, vY, YY) * Math.max(0, qY, QY) * VY * VY;
      return yY > BY && (VY *= Math.sqrt(BY / yY)), [Math.max(1, Math.floor(Math.max(0, YY) * VY)), Math.max(1, Math.floor(Math.max(0, QY) * VY))]
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);