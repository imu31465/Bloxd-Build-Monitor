export const id = 307;
export const ids = [307];
export const modules = {
  41224: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      rasterNametag: () => xD
    });
    var kD = FD(41229),
      sD = FD(41231),
      UD = FD(41337);
    async function xD(DD) {
      var JD;
      await UD.k.load();
      const FD = {
          name: DD.name,
          info: null,
          colour: null !== (JD = DD.nameColour) && void 0 !== JD ? JD : "default",
          ranks: DD.ranks,
          effects: [],
          health: null,
          Dp: null,
          hideNameSeed: null,
          player: !DD.isYou && void 0 === DD.relation
        },
        xD = document.createElement("canvas");
      xD.getContext("2d", {
        willReadFrequently: !0
      });
      const [dD, uD] = (0, sD.c)((0, sD.f)(kD.b.Nametag, FD), xD, !0);
      return 0 === dD || 0 === uD ? null : {
        src: xD.toDataURL("image/png"),
        width: dD,
        height: uD
      }
    }
  },
  41188: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      capturePreviewPicture: () => cD,
      holdPreviewsLow: () => UD.g,
      openLiveFigure: () => ID,
      pageRenderBackend: () => SD.G,
      rasterNametag: () => LD.rasterNametag,
      yoursOnly: () => fD
    });
    var kD = FD(4706),
      sD = FD(38865),
      UD = FD(41196),
      xD = FD(41205),
      dD = FD(5459),
      uD = FD(6220);
    var pD = FD(41208),
      zD = FD(41215);
    const jD = 16,
      tD = 40;
    let eD = null;

    function yD(DD, JD) {
      let {
        canvas: FD,
        x: kD,
        width: sD
      } = DD;
      if (0 === sD || 0 === FD.height) return null;
      if (eD ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === eD) return null;
      const UD = eD.canvas;
      UD.height = Math.min(FD.height, JD), UD.width = Math.max(1, Math.round(sD * UD.height / FD.height));
      const xD = eD;
      return xD.imageSmoothingQuality = "high", xD.drawImage(FD, kD, 0, sD, FD.height, 0, 0, UD.width, UD.height), {
        cols: UD.width,
        rows: UD.height,
        pixels: xD.getImageData(0, 0, UD.width, UD.height).data
      }
    }
    var hD = FD(757),
      rD = FD(4429);
    const GD = 30,
      BD = 1e4;
    var LD = FD(41224),
      SD = FD(41394);
    const fD = !1,
      nD = {
        minGapMs: 250,
        now: () => performance.now(),
        skip: UD.B
      },
      qD = xD.d * uD.e / uD.d;

    function ID(DD, JD, FD, uD) {
      const eD = sD.j.openCharacter(DD, "player");
      let LD = !1,
        SD = !1,
        fD = null,
        ID = {
          alpha: kD.c.player.yaw,
          beta: kD.c.player.pitch
        };
      let cD = null,
        CD = null;
      const ZD = async () => {
        const DD = eD.dev.canvas(),
          JD = await (kD = () => DD.isConnected && function(DD) {
            const JD = yD((0, pD.e)(DD), jD);
            return null !== JD && (0, zD.b)(JD.pixels)
          }(DD), sD = UD.d, xD = () => !LD && eD.isReady(), dD = nD, new Promise((DD => {
            let JD = Number.NEGATIVE_INFINITY;
            const FD = () => {
              sD((() => {
                try {
                  if (!xD()) return void DD(!1);
                  if (dD.skip()) return void DD(!0);
                  const sD = dD.now();
                  if (sD - JD >= dD.minGapMs && (JD = sD, kD())) return void DD(!0);
                  FD()
                } catch (sD) {
                  console.warn("[loading-character] couldn't read a figure's frame", sD), DD(!1)
                }
              }))
            };
            FD()
          })));
        var kD, sD, xD, dD;
        return !JD || LD || SD || (SD = !0, FD(!0)), JD
      };
      return eD.ready.then((() => !LD && function(DD, JD, FD) {
        for (const xD of hD.s) {
          var kD;
          DD.setCosmetic(xD, null !== (kD = JD.cosmetics[xD]) && void 0 !== kD ? kD : (0, rD.b)(xD))
        }
        const sD = Promise.all(hD.s.map((JD => DD.untilDrawn(JD)))).then((() => !0)),
          UD = new Promise((DD => {
            setTimeout((() => {
              FD((() => {
                DD(!1)
              }))
            }), BD)
          }));
        return Promise.race([sD, UD])
      }(eD, JD, UD.d))).then((async DD => {
        if (!LD && eD.isReady() && await ZD() && DD) return (0, pD.h)(eD.dev.canvas(), (() => !LD && eD.isReady()), uD, GD)
      })).catch((DD => {
        console.warn("[loading-character] a figure couldn't draw", DD)
      })), {
        resize: (DD, JD) => {
          const kD = (0, xD.h)(DD, JD, window.devicePixelRatio, void 0, qD),
            sD = null !== fD && (fD[0] !== kD[0] || fD[1] !== kD[1]);
          fD = kD, eD.resize(DD, JD, qD), sD && SD && (SD = !1, FD(!1), ZD())
        },
        turn: (DD, JD) => {
          !LD && eD.isReady() && ((DD, JD) => {
            ID = (0, dD.h)(ID, DD, JD), eD.setOrbit({
              yaw: ID.alpha,
              pitch: ID.beta
            })
          })(DD, JD)
        },
        readHitMask: () => {
          var DD;
          null === (DD = CD) || void 0 === DD || DD();
          const JD = DD => {
            CD = (0, UD.d)((() => {
              CD = null;
              const FD = eD.dev.canvas(),
                kD = !LD && eD.isReady() && FD.isConnected ? function(DD) {
                  const JD = yD({
                    canvas: DD,
                    x: 0,
                    width: DD.width
                  }, tD);
                  if (null === JD || !(0, zD.b)(JD.pixels)) return null;
                  const FD = new Uint8Array(JD.cols * JD.rows);
                  for (let kD = 0; kD < FD.length; kD++) FD[kD] = 0 !== JD.pixels[4 * kD + 3] ? 1 : 0;
                  return {
                    cols: JD.cols,
                    rows: JD.rows,
                    drawn: FD
                  }
                }(FD) : null;
              null !== kD ? cD = kD : DD > 1 && !LD && JD(DD - 1)
            }))
          };
          JD(GD)
        },
        hitMask: () => cD,
        close: () => {
          var DD;
          LD = !0, null === (DD = CD) || void 0 === DD || DD(), eD.close()
        }
      }
    }

    function cD(DD, JD) {
      return new Promise((FD => {
        const kD = sD => {
          (0, UD.d)((() => {
            if (!JD()) return void FD(null);
            const UD = DD.isConnected ? (0, pD.j)((0, pD.e)(DD)) : null;
            null !== UD || sD <= 1 || !DD.isConnected ? FD(UD) : kD(sD - 1)
          }))
        };
        kD(GD)
      }))
    }
  },
  41205: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => kD,
      h: () => UD
    });
    const kD = 4e5,
      sD = 2;

    function UD(DD, JD, FD) {
      let [UD, xD] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [DD, JD], dD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kD, uD = Math.min(Number.isFinite(FD) && FD > 0 ? FD : 1, sD);
      const pD = Math.max(0, UD, DD) * Math.max(0, xD, JD) * uD * uD;
      return pD > dD && (uD *= Math.sqrt(dD / pD)), [Math.max(1, Math.floor(Math.max(0, DD) * uD)), Math.max(1, Math.floor(Math.max(0, JD) * uD))]
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);