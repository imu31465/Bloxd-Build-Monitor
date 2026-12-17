export const id = 317;
export const ids = [317];
export const modules = {
  41220: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      rasterNametag: () => IO
    });
    var TO = MO(41223),
      SO = MO(41225),
      HO = MO(41316);
    async function IO(OO) {
      var DO;
      await HO.l.load();
      const MO = {
          name: OO.name,
          info: null,
          colour: null !== (DO = OO.nameColour) && void 0 !== DO ? DO : "default",
          ranks: OO.ranks,
          effects: [],
          health: null,
          KQ: null,
          hideNameSeed: null,
          player: !OO.isYou && void 0 === OO.relation
        },
        IO = document.createElement("canvas");
      IO.getContext("2d", {
        willReadFrequently: !0
      });
      const [uO, kO] = (0, SO.c)((0, SO.g)(TO.c.Nametag, MO), IO, !0);
      return 0 === uO || 0 === kO ? null : {
        src: IO.toDataURL("image/png"),
        width: uO,
        height: kO
      }
    }
  },
  41190: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      capturePreviewPicture: () => jO,
      holdPreviewsLow: () => HO.f,
      openLiveFigure: () => RO,
      pageRenderBackend: () => CO.C,
      rasterNametag: () => wO.rasterNametag,
      yoursOnly: () => ZO
    });
    var TO = MO(4811),
      SO = MO(39046),
      HO = MO(41194),
      IO = MO(41196),
      uO = MO(5547),
      kO = MO(6402);
    var aO = MO(41204),
      QO = MO(41211);
    const LO = 16,
      gO = 40;
    let zO = null;

    function EO(OO, DO) {
      let {
        canvas: MO,
        x: TO,
        width: SO
      } = OO;
      if (0 === SO || 0 === MO.height) return null;
      if (zO ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === zO) return null;
      const HO = zO.canvas;
      HO.height = Math.min(MO.height, DO), HO.width = Math.max(1, Math.round(SO * HO.height / MO.height));
      const IO = zO;
      return IO.imageSmoothingQuality = "high", IO.drawImage(MO, TO, 0, SO, MO.height, 0, 0, HO.width, HO.height), {
        cols: HO.width,
        rows: HO.height,
        pixels: IO.getImageData(0, 0, HO.width, HO.height).data
      }
    }
    var PO = MO(706),
      xO = MO(4513);
    const XO = 30,
      pO = 1e4;
    var wO = MO(41220),
      CO = MO(41369);
    const ZO = !1,
      KO = (UO = {
        joinedAt: HO.B,
        playable: HO.E
      }, {
        minGapMs: () => {
          const OO = UO.joinedAt();
          return null !== OO && sO() - OO >= 1500 && !UO.playable() ? 1e3 : 250
        },
        now: sO = () => performance.now()
      });
    var UO, sO;
    const AO = IO.b * kO.c / kO.b;

    function RO(OO, DO, MO, kO) {
      const zO = SO.i.openCharacter(OO, "player");
      let wO = !1,
        CO = !1,
        ZO = null,
        UO = {
          alpha: TO.e.player.yaw,
          beta: TO.e.player.pitch
        };
      let sO = null,
        RO = null;
      const jO = async () => {
        const OO = zO.dev.canvas(),
          DO = await (TO = () => OO.isConnected && function(OO) {
            const DO = EO((0, aO.d)(OO), LO);
            return null !== DO && (0, QO.d)(DO.pixels)
          }(OO), SO = HO.d, IO = () => !wO && zO.isReady(), uO = KO, new Promise((OO => {
            let DO = Number.NEGATIVE_INFINITY;
            const MO = () => {
              SO((() => {
                try {
                  if (!IO()) return void OO(!1);
                  const SO = uO.now(),
                    HO = "function" === typeof uO.minGapMs ? uO.minGapMs() : uO.minGapMs;
                  if (SO - DO >= HO && (DO = SO, TO())) return void OO(!0);
                  MO()
                } catch (SO) {
                  console.warn("[loading-character] couldn't read a figure's frame", SO), OO(!1)
                }
              }))
            };
            MO()
          })));
        var TO, SO, IO, uO;
        return !DO || wO || CO || (CO = !0, MO(!0)), DO
      };
      return zO.ready.then((() => !wO && function(OO, DO, MO) {
        for (const IO of PO.s) {
          var TO;
          OO.setCosmetic(IO, null !== (TO = DO.cosmetics[IO]) && void 0 !== TO ? TO : (0, xO.e)(IO))
        }
        const SO = Promise.all(PO.s.map((DO => OO.untilDrawn(DO)))).then((() => !0)),
          HO = new Promise((OO => {
            setTimeout((() => {
              MO((() => {
                OO(!1)
              }))
            }), pO)
          }));
        return Promise.race([SO, HO])
      }(zO, DO, HO.d))).then((async OO => {
        if (!wO && zO.isReady() && await jO() && OO) return (0, aO.f)(zO.dev.canvas(), (() => !wO && zO.isReady()), kO, XO)
      })).catch((OO => {
        console.warn("[loading-character] a figure couldn't draw", OO)
      })), {
        resize: (OO, DO) => {
          const TO = (0, IO.c)(OO, DO, window.devicePixelRatio, void 0, AO),
            SO = null !== ZO && (ZO[0] !== TO[0] || ZO[1] !== TO[1]);
          ZO = TO, zO.resize(OO, DO, AO), SO && CO && (CO = !1, MO(!1), jO())
        },
        turn: (OO, DO) => {
          !wO && zO.isReady() && ((OO, DO) => {
            UO = (0, uO.l)(UO, OO, DO), zO.setOrbit({
              yaw: UO.alpha,
              pitch: UO.beta
            })
          })(OO, DO)
        },
        readHitMask: () => {
          var OO;
          null === (OO = RO) || void 0 === OO || OO();
          const DO = OO => {
            RO = (0, HO.d)((() => {
              RO = null;
              const MO = zO.dev.canvas(),
                TO = !wO && zO.isReady() && MO.isConnected ? function(OO) {
                  const DO = EO({
                    canvas: OO,
                    x: 0,
                    width: OO.width
                  }, gO);
                  if (null === DO || !(0, QO.d)(DO.pixels)) return null;
                  const MO = new Uint8Array(DO.cols * DO.rows);
                  for (let TO = 0; TO < MO.length; TO++) MO[TO] = 0 !== DO.pixels[4 * TO + 3] ? 1 : 0;
                  return {
                    cols: DO.cols,
                    rows: DO.rows,
                    drawn: MO
                  }
                }(MO) : null;
              null !== TO ? sO = TO : OO > 1 && !wO && DO(OO - 1)
            }))
          };
          DO(XO)
        },
        hitMask: () => sO,
        close: () => {
          var OO;
          wO = !0, null === (OO = RO) || void 0 === OO || OO(), zO.close()
        }
      }
    }

    function jO(OO, DO) {
      return new Promise((MO => {
        const TO = SO => {
          (0, HO.d)((() => {
            if (!DO()) return void MO(null);
            const HO = OO.isConnected ? (0, aO.g)((0, aO.d)(OO)) : null;
            null !== HO || SO <= 1 || !OO.isConnected ? MO(HO) : TO(SO - 1)
          }))
        };
        TO(XO)
      }))
    }
  },
  41196: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => TO,
      c: () => HO
    });
    const TO = 4e5,
      SO = 2;

    function HO(OO, DO, MO) {
      let [HO, IO] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [OO, DO], uO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : TO, kO = Math.min(Number.isFinite(MO) && MO > 0 ? MO : 1, SO);
      const aO = Math.max(0, HO, OO) * Math.max(0, IO, DO) * kO * kO;
      return aO > uO && (kO *= Math.sqrt(uO / aO)), [Math.max(1, Math.floor(Math.max(0, OO) * kO)), Math.max(1, Math.floor(Math.max(0, DO) * kO))]
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);