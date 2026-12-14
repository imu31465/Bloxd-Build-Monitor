export const id = 287;
export const ids = [287];
export const modules = {
  39615: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      rasterNametag: () => xT
    });
    var dT = NT(39617),
      yT = NT(39620),
      rT = NT(39695);
    async function xT(TT) {
      var wT;
      await rT.i.load();
      const NT = {
          name: TT.name,
          info: null,
          colour: null !== (wT = TT.nameColour) && void 0 !== wT ? wT : "default",
          ranks: TT.ranks,
          effects: [],
          health: null,
          gx: null,
          hideNameSeed: null,
          player: !TT.isYou && void 0 === TT.relation
        },
        xT = document.createElement("canvas");
      xT.getContext("2d", {
        willReadFrequently: !0
      });
      const [YT, GT] = (0, yT.e)((0, yT.i)(dT.d.Nametag, NT), xT, !0);
      return 0 === YT || 0 === GT ? null : {
        src: xT.toDataURL("image/png"),
        width: YT,
        height: GT
      }
    }
  },
  39577: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      capturePreviewPicture: () => UT,
      holdPreviewsLow: () => rT.f,
      openLiveFigure: () => XT,
      pageRenderBackend: () => MT.J,
      rasterNametag: () => DT.rasterNametag,
      yoursOnly: () => uT
    });
    var dT = NT(37431),
      yT = NT(37413),
      rT = NT(39583),
      xT = NT(39589),
      YT = NT(5278),
      GT = NT(5993);
    var oT = NT(39597),
      VT = NT(39604);
    const hT = 16,
      mT = 40;
    let WT = null;

    function BT(TT, wT) {
      let {
        canvas: NT,
        x: dT,
        width: yT
      } = TT;
      if (0 === yT || 0 === NT.height) return null;
      if (WT ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === WT) return null;
      const rT = WT.canvas;
      rT.height = Math.min(NT.height, wT), rT.width = Math.max(1, Math.round(yT * rT.height / NT.height));
      const xT = WT;
      return xT.imageSmoothingQuality = "high", xT.drawImage(NT, dT, 0, yT, NT.height, 0, 0, rT.width, rT.height), {
        cols: rT.width,
        rows: rT.height,
        pixels: xT.getImageData(0, 0, rT.width, rT.height).data
      }
    }
    var FT = NT(757),
      RT = NT(4334);
    const ST = 30,
      AT = 1e4;
    var DT = NT(39615),
      MT = NT(39740);
    const uT = !1,
      fT = {
        minGapMs: 250,
        now: () => performance.now(),
        skip: rT.y
      },
      kT = xT.c * GT.g / GT.d;

    function XT(TT, wT, NT, GT) {
      const WT = yT.j.openCharacter(TT, "player");
      let DT = !1,
        MT = !1,
        uT = null,
        XT = {
          alpha: dT.c.player.yaw,
          beta: dT.c.player.pitch
        };
      let UT = null,
        lT = null;
      const bT = async () => {
        const TT = WT.dev.canvas(),
          wT = await (dT = () => TT.isConnected && function(TT) {
            const wT = BT((0, oT.c)(TT), hT);
            return null !== wT && (0, VT.d)(wT.pixels)
          }(TT), yT = rT.e, xT = () => !DT && WT.isReady(), YT = fT, new Promise((TT => {
            let wT = Number.NEGATIVE_INFINITY;
            const NT = () => {
              yT((() => {
                try {
                  if (!xT()) return void TT(!1);
                  if (YT.skip()) return void TT(!0);
                  const yT = YT.now();
                  if (yT - wT >= YT.minGapMs && (wT = yT, dT())) return void TT(!0);
                  NT()
                } catch (yT) {
                  console.warn("[loading-character] couldn't read a figure's frame", yT), TT(!1)
                }
              }))
            };
            NT()
          })));
        var dT, yT, xT, YT;
        return !wT || DT || MT || (MT = !0, NT(!0)), wT
      };
      return WT.ready.then((() => !DT && function(TT, wT, NT) {
        for (const xT of FT.u) {
          var dT;
          TT.setCosmetic(xT, null !== (dT = wT.cosmetics[xT]) && void 0 !== dT ? dT : (0, RT.c)(xT))
        }
        const yT = Promise.all(FT.u.map((wT => TT.untilDrawn(wT)))).then((() => !0)),
          rT = new Promise((TT => {
            setTimeout((() => {
              NT((() => {
                TT(!1)
              }))
            }), AT)
          }));
        return Promise.race([yT, rT])
      }(WT, wT, rT.e))).then((async TT => {
        if (!DT && WT.isReady() && await bT() && TT) return (0, oT.f)(WT.dev.canvas(), (() => !DT && WT.isReady()), GT, ST)
      })).catch((TT => {
        console.warn("[loading-character] a figure couldn't draw", TT)
      })), {
        resize: (TT, wT) => {
          const dT = (0, xT.f)(TT, wT, window.devicePixelRatio, void 0, kT),
            yT = null !== uT && (uT[0] !== dT[0] || uT[1] !== dT[1]);
          uT = dT, WT.resize(TT, wT, kT), yT && MT && (MT = !1, NT(!1), bT())
        },
        turn: (TT, wT) => {
          !DT && WT.isReady() && ((TT, wT) => {
            XT = (0, YT.e)(XT, TT, wT), WT.setOrbit({
              yaw: XT.alpha,
              pitch: XT.beta
            })
          })(TT, wT)
        },
        readHitMask: () => {
          var TT;
          null === (TT = lT) || void 0 === TT || TT();
          const wT = TT => {
            lT = (0, rT.e)((() => {
              lT = null;
              const NT = WT.dev.canvas(),
                dT = !DT && WT.isReady() && NT.isConnected ? function(TT) {
                  const wT = BT({
                    canvas: TT,
                    x: 0,
                    width: TT.width
                  }, mT);
                  if (null === wT || !(0, VT.d)(wT.pixels)) return null;
                  const NT = new Uint8Array(wT.cols * wT.rows);
                  for (let dT = 0; dT < NT.length; dT++) NT[dT] = 0 !== wT.pixels[4 * dT + 3] ? 1 : 0;
                  return {
                    cols: wT.cols,
                    rows: wT.rows,
                    drawn: NT
                  }
                }(NT) : null;
              null !== dT ? UT = dT : TT > 1 && !DT && wT(TT - 1)
            }))
          };
          wT(ST)
        },
        hitMask: () => UT,
        close: () => {
          var TT;
          DT = !0, null === (TT = lT) || void 0 === TT || TT(), WT.close()
        }
      }
    }

    function UT(TT, wT) {
      return new Promise((NT => {
        const dT = yT => {
          (0, rT.e)((() => {
            if (!wT()) return void NT(null);
            const rT = TT.isConnected ? (0, oT.j)((0, oT.c)(TT)) : null;
            null !== rT || yT <= 1 || !TT.isConnected ? NT(rT) : dT(yT - 1)
          }))
        };
        dT(ST)
      }))
    }
  },
  39589: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => dT,
      f: () => rT
    });
    const dT = 4e5,
      yT = 2;

    function rT(TT, wT, NT) {
      let [rT, xT] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [TT, wT], YT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : dT, GT = Math.min(Number.isFinite(NT) && NT > 0 ? NT : 1, yT);
      const oT = Math.max(0, rT, TT) * Math.max(0, xT, wT) * GT * GT;
      return oT > YT && (GT *= Math.sqrt(YT / oT)), [Math.max(1, Math.floor(Math.max(0, TT) * GT)), Math.max(1, Math.floor(Math.max(0, wT) * GT))]
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);