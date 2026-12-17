export const id = 317;
export const ids = [317];
export const modules = {
  41662: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      rasterNametag: () => pU
    });
    var nU = eU(41664),
      FU = eU(41670),
      OU = eU(41756);
    async function pU(UU) {
      var jU;
      await OU.l.load();
      const eU = {
          name: UU.name,
          info: null,
          colour: null !== (jU = UU.nameColour) && void 0 !== jU ? jU : "default",
          ranks: UU.ranks,
          effects: [],
          health: null,
          Xq: null,
          hideNameSeed: null,
          player: !UU.isYou && void 0 === UU.relation
        },
        pU = document.createElement("canvas");
      pU.getContext("2d", {
        willReadFrequently: !0
      });
      const [KU, TU] = (0, FU.d)((0, FU.e)(nU.c.Nametag, eU), pU, !0);
      return 0 === KU || 0 === TU ? null : {
        src: pU.toDataURL("image/png"),
        width: KU,
        height: TU
      }
    }
  },
  41618: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      capturePreviewPicture: () => XU,
      holdPreviewsLow: () => OU.e,
      openLiveFigure: () => NU,
      pageRenderBackend: () => HU.N,
      rasterNametag: () => tU.rasterNametag,
      yoursOnly: () => DU
    });
    var nU = eU(4964),
      FU = eU(39472),
      OU = eU(41626),
      pU = eU(41631),
      KU = eU(5745),
      TU = eU(6614);
    var wU = eU(41639),
      qU = eU(41648);
    const uU = 16,
      AU = 40;
    let lU = null;

    function JU(UU, jU) {
      let {
        canvas: eU,
        x: nU,
        width: FU
      } = UU;
      if (0 === FU || 0 === eU.height) return null;
      if (lU ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === lU) return null;
      const OU = lU.canvas;
      OU.height = Math.min(eU.height, jU), OU.width = Math.max(1, Math.round(FU * OU.height / eU.height));
      const pU = lU;
      return pU.imageSmoothingQuality = "high", pU.drawImage(eU, nU, 0, FU, eU.height, 0, 0, OU.width, OU.height), {
        cols: OU.width,
        rows: OU.height,
        pixels: pU.getImageData(0, 0, OU.width, OU.height).data
      }
    }
    var WU = eU(811),
      aU = eU(4660);
    const zU = 30,
      fU = 1e4;
    var tU = eU(41662),
      HU = eU(41801);
    const DU = !1,
      RU = (LU = {
        joinedAt: OU.D,
        playable: OU.E
      }, {
        minGapMs: () => {
          const UU = LU.joinedAt();
          return null !== UU && SU() - UU >= 1500 && !LU.playable() ? 1e3 : 250
        },
        now: SU = () => performance.now()
      });
    var LU, SU;
    const cU = pU.b * TU.g / TU.e;

    function NU(UU, jU, eU, TU) {
      const lU = FU.g.openCharacter(UU, "player");
      let tU = !1,
        HU = !1,
        DU = null,
        LU = {
          alpha: nU.b.player.yaw,
          beta: nU.b.player.pitch
        };
      let SU = null,
        NU = null;
      const XU = async () => {
        const UU = lU.dev.canvas(),
          jU = await (nU = () => UU.isConnected && function(UU) {
            const jU = JU((0, wU.d)(UU), uU);
            return null !== jU && (0, qU.b)(jU.pixels)
          }(UU), FU = OU.d, pU = () => !tU && lU.isReady(), KU = RU, new Promise((UU => {
            let jU = Number.NEGATIVE_INFINITY;
            const eU = () => {
              FU((() => {
                try {
                  if (!pU()) return void UU(!1);
                  const FU = KU.now(),
                    OU = "function" === typeof KU.minGapMs ? KU.minGapMs() : KU.minGapMs;
                  if (FU - jU >= OU && (jU = FU, nU())) return void UU(!0);
                  eU()
                } catch (FU) {
                  console.warn("[loading-character] couldn't read a figure's frame", FU), UU(!1)
                }
              }))
            };
            eU()
          })));
        var nU, FU, pU, KU;
        return !jU || tU || HU || (HU = !0, eU(!0)), jU
      };
      return lU.ready.then((() => !tU && function(UU, jU, eU) {
        for (const pU of WU.o) {
          var nU;
          UU.setCosmetic(pU, null !== (nU = jU.cosmetics[pU]) && void 0 !== nU ? nU : (0, aU.d)(pU))
        }
        const FU = Promise.all(WU.o.map((jU => UU.untilDrawn(jU)))).then((() => !0)),
          OU = new Promise((UU => {
            setTimeout((() => {
              eU((() => {
                UU(!1)
              }))
            }), fU)
          }));
        return Promise.race([FU, OU])
      }(lU, jU, OU.d))).then((async UU => {
        if (!tU && lU.isReady() && await XU() && UU) return (0, wU.f)(lU.dev.canvas(), (() => !tU && lU.isReady()), TU, zU)
      })).catch((UU => {
        console.warn("[loading-character] a figure couldn't draw", UU)
      })), {
        resize: (UU, jU) => {
          const nU = (0, pU.c)(UU, jU, window.devicePixelRatio, void 0, cU),
            FU = null !== DU && (DU[0] !== nU[0] || DU[1] !== nU[1]);
          DU = nU, lU.resize(UU, jU, cU), FU && HU && (HU = !1, eU(!1), XU())
        },
        turn: (UU, jU) => {
          !tU && lU.isReady() && ((UU, jU) => {
            LU = (0, KU.i)(LU, UU, jU), lU.setOrbit({
              yaw: LU.alpha,
              pitch: LU.beta
            })
          })(UU, jU)
        },
        readHitMask: () => {
          var UU;
          null === (UU = NU) || void 0 === UU || UU();
          const jU = UU => {
            NU = (0, OU.d)((() => {
              NU = null;
              const eU = lU.dev.canvas(),
                nU = !tU && lU.isReady() && eU.isConnected ? function(UU) {
                  const jU = JU({
                    canvas: UU,
                    x: 0,
                    width: UU.width
                  }, AU);
                  if (null === jU || !(0, qU.b)(jU.pixels)) return null;
                  const eU = new Uint8Array(jU.cols * jU.rows);
                  for (let nU = 0; nU < eU.length; nU++) eU[nU] = 0 !== jU.pixels[4 * nU + 3] ? 1 : 0;
                  return {
                    cols: jU.cols,
                    rows: jU.rows,
                    drawn: eU
                  }
                }(eU) : null;
              null !== nU ? SU = nU : UU > 1 && !tU && jU(UU - 1)
            }))
          };
          jU(zU)
        },
        hitMask: () => SU,
        close: () => {
          var UU;
          tU = !0, null === (UU = NU) || void 0 === UU || UU(), lU.close()
        }
      }
    }

    function XU(UU, jU) {
      return new Promise((eU => {
        const nU = FU => {
          (0, OU.d)((() => {
            if (!jU()) return void eU(null);
            const OU = UU.isConnected ? (0, wU.i)((0, wU.d)(UU)) : null;
            null !== OU || FU <= 1 || !UU.isConnected ? eU(OU) : nU(FU - 1)
          }))
        };
        nU(zU)
      }))
    }
  },
  41631: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => nU,
      c: () => OU
    });
    const nU = 4e5,
      FU = 2;

    function OU(UU, jU, eU) {
      let [OU, pU] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [UU, jU], KU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : nU, TU = Math.min(Number.isFinite(eU) && eU > 0 ? eU : 1, FU);
      const wU = Math.max(0, OU, UU) * Math.max(0, pU, jU) * TU * TU;
      return wU > KU && (TU *= Math.sqrt(KU / wU)), [Math.max(1, Math.floor(Math.max(0, UU) * TU)), Math.max(1, Math.floor(Math.max(0, jU) * TU))]
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);