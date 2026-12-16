export const id = 312;
export const ids = [312];
export const modules = {
  41627: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      rasterNametag: () => EI
    });
    var pI = iI(41634),
      rI = iI(41638),
      mI = iI(41732);
    async function EI(II) {
      var JI;
      await mI.l.load();
      const iI = {
          name: II.name,
          info: null,
          colour: null !== (JI = II.nameColour) && void 0 !== JI ? JI : "default",
          ranks: II.ranks,
          effects: [],
          health: null,
          Ru: null,
          hideNameSeed: null,
          player: !II.isYou && void 0 === II.relation
        },
        EI = document.createElement("canvas");
      EI.getContext("2d", {
        willReadFrequently: !0
      });
      const [gI, wI] = (0, rI.d)((0, rI.e)(pI.d.Nametag, iI), EI, !0);
      return 0 === gI || 0 === wI ? null : {
        src: EI.toDataURL("image/png"),
        width: gI,
        height: wI
      }
    }
  },
  41598: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      capturePreviewPicture: () => FI,
      holdPreviewsLow: () => mI.h,
      openLiveFigure: () => CI,
      pageRenderBackend: () => hI.A,
      rasterNametag: () => qI.rasterNametag,
      yoursOnly: () => ZI
    });
    var pI = iI(4984),
      rI = iI(39196),
      mI = iI(41604),
      EI = iI(41606),
      gI = iI(5729),
      wI = iI(6500);
    var MI = iI(41613),
      uI = iI(41619);
    const xI = 16,
      kI = 40;
    let eI = null;

    function PI(II, JI) {
      let {
        canvas: iI,
        x: pI,
        width: rI
      } = II;
      if (0 === rI || 0 === iI.height) return null;
      if (eI ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === eI) return null;
      const mI = eI.canvas;
      mI.height = Math.min(iI.height, JI), mI.width = Math.max(1, Math.round(rI * mI.height / iI.height));
      const EI = eI;
      return EI.imageSmoothingQuality = "high", EI.drawImage(iI, pI, 0, rI, iI.height, 0, 0, mI.width, mI.height), {
        cols: mI.width,
        rows: mI.height,
        pixels: EI.getImageData(0, 0, mI.width, mI.height).data
      }
    }
    var DI = iI(813),
      LI = iI(4702);
    const XI = 30,
      HI = 1e4;
    var qI = iI(41627),
      hI = iI(41784);
    const ZI = !1,
      KI = (yI = {
        joinedAt: mI.B,
        playable: mI.C
      }, {
        minGapMs: () => {
          const II = yI.joinedAt();
          return null !== II && cI() - II >= 1500 && !yI.playable() ? 1e3 : 250
        },
        now: cI = () => performance.now()
      });
    var yI, cI;
    const nI = EI.e * wI.g / wI.d;

    function CI(II, JI, iI, wI) {
      const eI = rI.g.openCharacter(II, "player");
      let qI = !1,
        hI = !1,
        ZI = null,
        yI = {
          alpha: pI.e.player.yaw,
          beta: pI.e.player.pitch
        };
      let cI = null,
        CI = null;
      const FI = async () => {
        const II = eI.dev.canvas(),
          JI = await (pI = () => II.isConnected && function(II) {
            const JI = PI((0, MI.c)(II), xI);
            return null !== JI && (0, uI.e)(JI.pixels)
          }(II), rI = mI.e, EI = () => !qI && eI.isReady(), gI = KI, new Promise((II => {
            let JI = Number.NEGATIVE_INFINITY;
            const iI = () => {
              rI((() => {
                try {
                  if (!EI()) return void II(!1);
                  const rI = gI.now(),
                    mI = "function" === typeof gI.minGapMs ? gI.minGapMs() : gI.minGapMs;
                  if (rI - JI >= mI && (JI = rI, pI())) return void II(!0);
                  iI()
                } catch (rI) {
                  console.warn("[loading-character] couldn't read a figure's frame", rI), II(!1)
                }
              }))
            };
            iI()
          })));
        var pI, rI, EI, gI;
        return !JI || qI || hI || (hI = !0, iI(!0)), JI
      };
      return eI.ready.then((() => !qI && function(II, JI, iI) {
        for (const EI of DI.s) {
          var pI;
          II.setCosmetic(EI, null !== (pI = JI.cosmetics[EI]) && void 0 !== pI ? pI : (0, LI.e)(EI))
        }
        const rI = Promise.all(DI.s.map((JI => II.untilDrawn(JI)))).then((() => !0)),
          mI = new Promise((II => {
            setTimeout((() => {
              iI((() => {
                II(!1)
              }))
            }), HI)
          }));
        return Promise.race([rI, mI])
      }(eI, JI, mI.e))).then((async II => {
        if (!qI && eI.isReady() && await FI() && II) return (0, MI.d)(eI.dev.canvas(), (() => !qI && eI.isReady()), wI, XI)
      })).catch((II => {
        console.warn("[loading-character] a figure couldn't draw", II)
      })), {
        resize: (II, JI) => {
          const pI = (0, EI.h)(II, JI, window.devicePixelRatio, void 0, nI),
            rI = null !== ZI && (ZI[0] !== pI[0] || ZI[1] !== pI[1]);
          ZI = pI, eI.resize(II, JI, nI), rI && hI && (hI = !1, iI(!1), FI())
        },
        turn: (II, JI) => {
          !qI && eI.isReady() && ((II, JI) => {
            yI = (0, gI.l)(yI, II, JI), eI.setOrbit({
              yaw: yI.alpha,
              pitch: yI.beta
            })
          })(II, JI)
        },
        readHitMask: () => {
          var II;
          null === (II = CI) || void 0 === II || II();
          const JI = II => {
            CI = (0, mI.e)((() => {
              CI = null;
              const iI = eI.dev.canvas(),
                pI = !qI && eI.isReady() && iI.isConnected ? function(II) {
                  const JI = PI({
                    canvas: II,
                    x: 0,
                    width: II.width
                  }, kI);
                  if (null === JI || !(0, uI.e)(JI.pixels)) return null;
                  const iI = new Uint8Array(JI.cols * JI.rows);
                  for (let pI = 0; pI < iI.length; pI++) iI[pI] = 0 !== JI.pixels[4 * pI + 3] ? 1 : 0;
                  return {
                    cols: JI.cols,
                    rows: JI.rows,
                    drawn: iI
                  }
                }(iI) : null;
              null !== pI ? cI = pI : II > 1 && !qI && JI(II - 1)
            }))
          };
          JI(XI)
        },
        hitMask: () => cI,
        close: () => {
          var II;
          qI = !0, null === (II = CI) || void 0 === II || II(), eI.close()
        }
      }
    }

    function FI(II, JI) {
      return new Promise((iI => {
        const pI = rI => {
          (0, mI.e)((() => {
            if (!JI()) return void iI(null);
            const mI = II.isConnected ? (0, MI.f)((0, MI.c)(II)) : null;
            null !== mI || rI <= 1 || !II.isConnected ? iI(mI) : pI(rI - 1)
          }))
        };
        pI(XI)
      }))
    }
  },
  41606: (II, JI, iI) => {
    iI.d(JI, {
      e: () => pI,
      h: () => mI
    });
    const pI = 4e5,
      rI = 2;

    function mI(II, JI, iI) {
      let [mI, EI] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [II, JI], gI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : pI, wI = Math.min(Number.isFinite(iI) && iI > 0 ? iI : 1, rI);
      const MI = Math.max(0, mI, II) * Math.max(0, EI, JI) * wI * wI;
      return MI > gI && (wI *= Math.sqrt(gI / MI)), [Math.max(1, Math.floor(Math.max(0, II) * wI)), Math.max(1, Math.floor(Math.max(0, JI) * wI))]
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);