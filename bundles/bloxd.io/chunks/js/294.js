export const id = 294;
export const ids = [294];
export const modules = {
  40508: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      rasterNametag: () => nO
    });
    var kO = EO(40514),
      LO = EO(40519),
      zO = EO(40606);
    async function nO(OO) {
      var yO;
      await zO.i.load();
      const EO = {
          name: OO.name,
          info: null,
          colour: null !== (yO = OO.nameColour) && void 0 !== yO ? yO : "default",
          ranks: OO.ranks,
          effects: [],
          health: null,
          qB: null,
          hideNameSeed: null,
          player: !OO.isYou && void 0 === OO.relation
        },
        nO = document.createElement("canvas");
      nO.getContext("2d", {
        willReadFrequently: !0
      });
      const [dO, BO] = (0, LO.e)((0, LO.h)(kO.e.Nametag, EO), nO, !0);
      return 0 === dO || 0 === BO ? null : {
        src: nO.toDataURL("image/png"),
        width: dO,
        height: BO
      }
    }
  },
  40466: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      capturePreviewPicture: () => ZO,
      holdPreviewsLow: () => zO.d,
      openLiveFigure: () => GO,
      pageRenderBackend: () => KO.I,
      rasterNametag: () => RO.rasterNametag,
      yoursOnly: () => cO
    });
    var kO = EO(38235),
      LO = EO(38226),
      zO = EO(40471),
      nO = EO(40475),
      dO = EO(5270),
      BO = EO(5993);
    var HO = EO(40483),
      QO = EO(40492);
    const hO = 16,
      VO = 40;
    let tO = null;

    function gO(OO, yO) {
      let {
        canvas: EO,
        x: kO,
        width: LO
      } = OO;
      if (0 === LO || 0 === EO.height) return null;
      if (tO ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === tO) return null;
      const zO = tO.canvas;
      zO.height = Math.min(EO.height, yO), zO.width = Math.max(1, Math.round(LO * zO.height / EO.height));
      const nO = tO;
      return nO.imageSmoothingQuality = "high", nO.drawImage(EO, kO, 0, LO, EO.height, 0, 0, zO.width, zO.height), {
        cols: zO.width,
        rows: zO.height,
        pixels: nO.getImageData(0, 0, zO.width, zO.height).data
      }
    }
    var wO = EO(709),
      bO = EO(4308);
    const DO = 30,
      UO = 1e4;
    var RO = EO(40508),
      KO = EO(40648);
    const cO = !1,
      FO = {
        minGapMs: 250,
        now: () => performance.now(),
        skip: zO.x
      },
      fO = nO.d * BO.f / BO.b;

    function GO(OO, yO, EO, BO) {
      const tO = LO.h.openCharacter(OO, "player");
      let RO = !1,
        KO = !1,
        cO = null,
        GO = {
          alpha: kO.d.player.yaw,
          beta: kO.d.player.pitch
        };
      let ZO = null,
        vO = null;
      const JO = async () => {
        const OO = tO.dev.canvas(),
          yO = await (kO = () => OO.isConnected && function(OO) {
            const yO = gO((0, HO.e)(OO), hO);
            return null !== yO && (0, QO.e)(yO.pixels)
          }(OO), LO = zO.b, nO = () => !RO && tO.isReady(), dO = FO, new Promise((OO => {
            let yO = Number.NEGATIVE_INFINITY;
            const EO = () => {
              LO((() => {
                try {
                  if (!nO()) return void OO(!1);
                  if (dO.skip()) return void OO(!0);
                  const LO = dO.now();
                  if (LO - yO >= dO.minGapMs && (yO = LO, kO())) return void OO(!0);
                  EO()
                } catch (LO) {
                  console.warn("[loading-character] couldn't read a figure's frame", LO), OO(!1)
                }
              }))
            };
            EO()
          })));
        var kO, LO, nO, dO;
        return !yO || RO || KO || (KO = !0, EO(!0)), yO
      };
      return tO.ready.then((() => !RO && function(OO, yO, EO) {
        for (const nO of wO.q) {
          var kO;
          OO.setCosmetic(nO, null !== (kO = yO.cosmetics[nO]) && void 0 !== kO ? kO : (0, bO.e)(nO))
        }
        const LO = Promise.all(wO.q.map((yO => OO.untilDrawn(yO)))).then((() => !0)),
          zO = new Promise((OO => {
            setTimeout((() => {
              EO((() => {
                OO(!1)
              }))
            }), UO)
          }));
        return Promise.race([LO, zO])
      }(tO, yO, zO.b))).then((async OO => {
        if (!RO && tO.isReady() && await JO() && OO) return (0, HO.i)(tO.dev.canvas(), (() => !RO && tO.isReady()), BO, DO)
      })).catch((OO => {
        console.warn("[loading-character] a figure couldn't draw", OO)
      })), {
        resize: (OO, yO) => {
          const kO = (0, nO.f)(OO, yO, window.devicePixelRatio, void 0, fO),
            LO = null !== cO && (cO[0] !== kO[0] || cO[1] !== kO[1]);
          cO = kO, tO.resize(OO, yO, fO), LO && KO && (KO = !1, EO(!1), JO())
        },
        turn: (OO, yO) => {
          !RO && tO.isReady() && ((OO, yO) => {
            GO = (0, dO.h)(GO, OO, yO), tO.setOrbit({
              yaw: GO.alpha,
              pitch: GO.beta
            })
          })(OO, yO)
        },
        readHitMask: () => {
          var OO;
          null === (OO = vO) || void 0 === OO || OO();
          const yO = OO => {
            vO = (0, zO.b)((() => {
              vO = null;
              const EO = tO.dev.canvas(),
                kO = !RO && tO.isReady() && EO.isConnected ? function(OO) {
                  const yO = gO({
                    canvas: OO,
                    x: 0,
                    width: OO.width
                  }, VO);
                  if (null === yO || !(0, QO.e)(yO.pixels)) return null;
                  const EO = new Uint8Array(yO.cols * yO.rows);
                  for (let kO = 0; kO < EO.length; kO++) EO[kO] = 0 !== yO.pixels[4 * kO + 3] ? 1 : 0;
                  return {
                    cols: yO.cols,
                    rows: yO.rows,
                    drawn: EO
                  }
                }(EO) : null;
              null !== kO ? ZO = kO : OO > 1 && !RO && yO(OO - 1)
            }))
          };
          yO(DO)
        },
        hitMask: () => ZO,
        close: () => {
          var OO;
          RO = !0, null === (OO = vO) || void 0 === OO || OO(), tO.close()
        }
      }
    }

    function ZO(OO, yO) {
      return new Promise((EO => {
        const kO = LO => {
          (0, zO.b)((() => {
            if (!yO()) return void EO(null);
            const zO = OO.isConnected ? (0, HO.m)((0, HO.e)(OO)) : null;
            null !== zO || LO <= 1 || !OO.isConnected ? EO(zO) : kO(LO - 1)
          }))
        };
        kO(DO)
      }))
    }
  },
  40475: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => kO,
      f: () => zO
    });
    const kO = 4e5,
      LO = 2;

    function zO(OO, yO, EO) {
      let [zO, nO] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [OO, yO], dO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kO, BO = Math.min(Number.isFinite(EO) && EO > 0 ? EO : 1, LO);
      const HO = Math.max(0, zO, OO) * Math.max(0, nO, yO) * BO * BO;
      return HO > dO && (BO *= Math.sqrt(dO / HO)), [Math.max(1, Math.floor(Math.max(0, OO) * BO)), Math.max(1, Math.floor(Math.max(0, yO) * BO))]
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);