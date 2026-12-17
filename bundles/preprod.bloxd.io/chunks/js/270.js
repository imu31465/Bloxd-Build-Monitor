export const id = 270;
export const ids = [269, 270];
export const modules = {
  55434: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      CharacterPreview: () => KO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(63),
      IO = MO(5591),
      uO = MO(706),
      kO = MO(4513),
      aO = MO(4811),
      QO = MO(39046),
      LO = MO(5555),
      gO = MO(4733),
      zO = MO(1627),
      EO = MO(4803),
      PO = MO(4815),
      xO = MO(38442),
      XO = MO(1386);

    function pO(OO, DO, MO, TO) {
      let {
        framing: SO,
        owner: HO
      } = MO;
      try {
        (0, zO.logClientErrorFromEveryPage)(DO, {
          site: "characterPreview",
          step: OO,
          framing: SO,
          owner: HO,
          client: QO.i.client(),
          ...null === TO || void 0 === TO ? void 0 : TO()
        })
      } catch (IO) {
        console.warn("Failed to log the character preview's failure", IO)
      }
    }
    const wO = new Set;
    let CO = null;
    const ZO = [],
      KO = (0, HO.memo)((0, HO.forwardRef)((function(OO, DO) {
        let {
          onReady: MO,
          onDrawn: TO,
          onLateDrawn: zO,
          onSetupFailed: KO,
          owner: UO = "other",
          framing: sO = "player",
          forcedCosmetics: AO,
          sa: RO,
          emotePlaySeq: jO,
          turntableFromYaw: eO = null,
          nametag: yO,
          loadingCover: iO = !0,
          loadingOutfit: YO,
          zoom: WO,
          still: fO = !1
        } = OO;
        const NO = (0, HO.useRef)(null),
          {
            width: lO,
            height: dO
          } = (0, IO.b)(NO),
          qO = (0, HO.useRef)({
            width: lO,
            height: dO
          });
        qO.current = {
          width: lO,
          height: dO
        };
        const hO = (0, HO.useRef)(null),
          rO = (0, HO.useRef)({}),
          cO = (0, HO.useRef)({}),
          [JO, BO] = (0, HO.useState)(0),
          mO = (0, HO.useRef)(0),
          FO = JO > 0,
          tO = (0, HO.useRef)(MO);
        tO.current = MO;
        const oO = (0, HO.useRef)(TO);
        oO.current = TO;
        const vO = (0, HO.useRef)(zO);
        vO.current = zO;
        const VO = (0, HO.useRef)(KO);
        VO.current = KO;
        const bO = (0, HO.useRef)(null),
          GO = (0, HO.useRef)(!1),
          nO = (0, HO.useRef)(yO);
        nO.current = yO;
        const OD = (0, HO.useRef)(WO);
        OD.current = WO;
        const DD = (0, HO.useRef)(WO),
          MD = (0, HO.useRef)(0),
          TD = (0, HO.useRef)(!1),
          [SD, HD] = (0, HO.useState)(!0),
          ID = (0, HO.useRef)(!0),
          uD = (0, HO.useCallback)((OO => {
            ID.current = OO, HD(OO)
          }), []),
          kD = iO && SD,
          [aD, QD] = (0, HO.useState)(kD),
          [LD, gD] = (0, HO.useState)(!1);
        aD !== kD && (QD(kD), gD(!kD && iO));
        const zD = (0, HO.useCallback)((() => {
            gD(!1)
          }), []),
          [ED, PD] = (0, HO.useState)(),
          xD = Object.keys(rO.current).length > 0 ? rO.current : null !== YO && void 0 !== YO ? YO : {},
          XD = null !== ED && void 0 !== ED ? ED : (0, PO.s)(xD, AO),
          [pD] = (0, HO.useState)((() => (0, EO.h)(QO.i))),
          wD = (0, HO.useRef)({
            framing: sO,
            owner: UO
          }),
          CD = (0, HO.useCallback)((() => {
            const OO = hO.current,
              DO = Boolean(oO.current) && !GO.current,
              MO = ID.current;
            if (!OO || !DO && !MO || !TD.current) return;
            const TO = {};
            bO.current = TO, queueMicrotask((() => {
              if (bO.current !== TO) return;
              MO && hO.current === OO && PD((0, PO.s)(rO.current, cO.current));
              const SO = Promise.all(uO.s.map((DO => OO.untilDrawn(DO)))).then((() => {
                  var DO;
                  return !(null !== (DO = OO.cantDraw) && void 0 !== DO && DO.call(OO))
                }), (DO => (console.error("Failed to draw the character preview", DO), hO.current === OO && bO.current === TO && OO.isReady() && pO("draw", DO, wD.current), !1))),
                HO = new Promise((OO => {
                  setTimeout((() => {
                    OO("capped")
                  }), 1e4)
                }));
              Promise.race([SO, HO]).then((HO => {
                if (hO.current !== OO || bO.current !== TO) return;
                MO && ID.current && uD(!1);
                const IO = oO.current;
                DO && !GO.current && IO && (GO.current = !0, "capped" === HO ? function(OO, DO, MO, TO, SO) {
                  wO.has(MO.owner) || (wO.add(MO.owner), pO("unfinished", new Error("the character preview hadn't drawn after 10000 ms"), MO, (() => {
                    var DO;
                    return {
                      ...null === (DO = OO.drawWaitState) || void 0 === DO ? void 0 : DO.call(OO),
                      ...(0, xO.deviceLogFields)()
                    }
                  }))), TO(!1), DO.then((OO => {
                    OO && SO()
                  }))
                }(OO, SO, wD.current, IO, (() => {
                  var DO;
                  hO.current === OO && bO.current === TO && OO.isReady() && (null === (DO = vO.current) || void 0 === DO || DO.call(vO))
                })) : IO(HO))
              }))
            }))
          }), [uD]);
        return (0, HO.useImperativeHandle)(DO, (() => {
          const OO = (OO, DO) => {
            var MO;
            (rO.current[OO] = DO, null !== AO && void 0 !== AO && AO[OO]) || (null === (MO = hO.current) || void 0 === MO || MO.setCosmetic(OO, DO), CD())
          };
          return {
            updateCosmetic: OO,
            setAllCosmetics(DO) {
              for (const TO of uO.s) {
                var MO;
                OO(TO, null !== (MO = DO[TO]) && void 0 !== MO ? MO : (0, kO.e)(TO))
              }
            },
            isReady() {
              var OO, DO;
              return null !== (OO = null === (DO = hO.current) || void 0 === DO ? void 0 : DO.isReady()) && void 0 !== OO && OO
            },
            resetCamera() {
              var OO;
              null === (OO = hO.current) || void 0 === OO || OO.resetCamera()
            },
            setOrbit(OO) {
              var DO;
              null === (DO = hO.current) || void 0 === DO || DO.setOrbit(OO)
            },
            turnCamera(OO) {
              var DO;
              const MO = aO.e[sO];
              null === (DO = hO.current) || void 0 === DO || DO.setOrbit({
                ...MO,
                yaw: MO.yaw + OO
              })
            },
            async ensureReadyForCapture(OO) {
              var DO;
              await (null === (DO = hO.current) || void 0 === DO ? void 0 : DO.untilDrawn(OO))
            },
            getDevTools() {
              var OO;
              return null !== (OO = hO.current) && void 0 !== OO && OO.isReady() ? hO.current.dev : null
            },
            hideNametag() {
              var OO;
              return MD.current++, null === (OO = hO.current) || void 0 === OO || OO.setNametag(null), () => {
                var OO, DO;
                (MD.current--, 0 === MD.current) && (null === (OO = hO.current) || void 0 === OO || OO.setNametag(null !== (DO = nO.current) && void 0 !== DO ? DO : null))
              }
            }
          }
        }), [AO, sO, CD]), (0, HO.useEffect)((() => {
          const OO = LO.d.register(UO);
          let DO = !0;
          const MO = OO => {
            const MO = hO.current,
              TO = QO.i.openCharacter(NO.current, sO);
            if (hO.current = TO, CO = TO, MO) {
              MO.close();
              const {
                width: OO,
                height: DO
              } = qO.current;
              OO > 0 && DO > 0 && TO.resize(OO, DO)
            }
            cO.current = {}, BO(0), OO && uD(!0), TO.ready.then((() => {
              if (DO && hO.current === TO)
                if (mO.current++, BO(mO.current), DD.current = OD.current, OO && TO.resetCamera(), void 0 !== OD.current && TO.setZoom(OD.current), OO)
                  for (const OO of uO.s) {
                    var MO;
                    TO.setCosmetic(OO, null !== (MO = rO.current[OO]) && void 0 !== MO ? MO : (0, kO.e)(OO))
                  } else tO.current()
            })).catch((OO => {
              var MO;
              (console.error("Failed to set up the character preview", OO), DO && hO.current === TO) && (uD(!1), pO("setup", OO, wD.current), null === (MO = VO.current) || void 0 === MO || MO.call(VO))
            }))
          };
          MO(!1);
          const TO = {
            reopen: () => {
              MO(!0)
            }
          };
          return ZO.push(TO), () => {
            DO = !1, OO();
            const MO = hO.current;
            CO === MO && (MO.resetCamera(), CO = null), MO.close(), hO.current = null;
            const SO = ZO.indexOf(TO);
            if (ZO.splice(SO, 1), SO === ZO.length && SO > 0) {
              const OO = ZO[SO - 1];
              queueMicrotask((() => {
                ZO.at(-1) === OO && null === CO && QO.i.sharesCharacter() && OO.reopen()
              }))
            }
          }
        }), []), (0, HO.useEffect)((() => {
          hO.current.setStill(fO)
        }), [fO]), (0, HO.useEffect)((() => {
          lO <= 0 || dO <= 0 || hO.current.resize(lO, dO)
        }), [lO, dO]), (0, HO.useEffect)((() => {
          const OO = QO.i.sharesCharacter() && CO !== hO.current;
          if (!FO || DD.current === WO || OO) return;
          DD.current = WO;
          const DO = hO.current;
          void 0 === WO ? (DO.resetCamera(), DO.setOrbit(aO.e[sO])) : DO.setZoom(WO)
        }), [WO, FO, sO]), (0, HO.useEffect)((() => {
          if (0 === JO) return;
          const OO = cO.current;
          for (const DO of uO.s) {
            const MO = null === AO || void 0 === AO ? void 0 : AO[DO],
              TO = OO[DO];
            MO && MO !== TO ? hO.current.setCosmetic(DO, MO) : !MO && TO && rO.current[DO] && hO.current.setCosmetic(DO, rO.current[DO])
          }
          cO.current = {
            ...AO
          }, TD.current = !0, CD()
        }), [AO, JO, CD]), (0, HO.useEffect)((() => {
          FO && hO.current.playEmote(null !== RO && void 0 !== RO ? RO : null)
        }), [RO, jO, FO]), (0, HO.useEffect)((() => {
          FO && 0 === MD.current && hO.current.setNametag(null !== yO && void 0 !== yO ? yO : null)
        }), [yO, FO]), (0, HO.useEffect)((() => {
          if (!LD) return;
          const OO = window.setTimeout(zD, 500);
          return () => {
            window.clearTimeout(OO)
          }
        }), [LD, zD]), (0, HO.useEffect)((() => {
          if (!FO || null === eO || kD) return;
          const OO = hO.current,
            {
              pitch: DO,
              radius: MO
            } = aO.e[sO];
          if (OO.setOrbit({
              yaw: (0, PO.r)(eO),
              pitch: DO,
              radius: MO
            }), (0, gO.c)()) return () => {
            CO === OO && OO.resetCamera()
          };
          const TO = performance.now();
          let SO = 0;
          const HO = IO => {
            hO.current === OO && (OO.setOrbit({
              yaw: eO + (IO - TO) / 6e3 * 2 * Math.PI,
              pitch: DO,
              radius: MO
            }), SO = requestAnimationFrame(HO))
          };
          return SO = requestAnimationFrame(HO), () => {
            cancelAnimationFrame(SO), CO === OO && OO.resetCamera()
          }
        }), [FO, eO, kD]), (0, XO.jsx)("div", {
          className: SO()("CharCustomisationPreview", {
            CharCustomisationPreviewLoading: kD,
            CharCustomisationPreviewJsCanvas: pD
          }),
          ref: NO,
          children: (kD || LD) && (0, XO.jsx)(EO.d, {
            framing: sO,
            turntableFromYaw: eO,
            zoom: WO,
            outfit: XD,
            leaving: !kD,
            onGone: zD
          })
        })
      })))
  },
  38442: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      deviceLogFields: () => IO
    });
    var TO = MO(3096),
      SO = MO(901);

    function HO(OO) {
      return "number" === typeof OO && Number.isFinite(OO) && OO > 0 ? String(OO) : "unknown"
    }

    function IO() {
      var OO;
      return {
        gpu: null !== (OO = (0, SO.u)()) && void 0 !== OO ? OO : "unknown",
        deviceMemory: HO((0, TO.t)()),
        cores: HO(navigator.hardwareConcurrency)
      }
    }
  },
  39049: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => IO,
      e: () => QO
    });
    var TO = MO(2048),
      SO = MO(4811),
      HO = MO(4823);

    function IO(OO) {
      var DO;
      return {
        ...SO.e.store,
        yaw: SO.e.store.yaw + (null !== (DO = TO.e[OO].previewYaw) && void 0 !== DO ? DO : 0)
      }
    }

    function uO(OO, DO) {
      OO instanceof Promise ? OO.then(DO).catch((OO => {
        console.error("Couldn't open the preview", OO)
      })) : DO(OO)
    }
    class kO {
      constructor(OO) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, uO(OO, (OO => {
          this.closed ? OO.close() : (this.opened = OO, null !== this.size && OO.resize(this.size.width, this.size.height), null !== this.view && OO.show(this.view))
        }))
      }
      show(OO) {
        var DO;
        this.view = OO, null === (DO = this.opened) || void 0 === DO || DO.show(OO)
      }
      resize(OO, DO) {
        var MO;
        this.size = {
          width: OO,
          height: DO
        }, null === (MO = this.opened) || void 0 === MO || MO.resize(OO, DO)
      }
      close() {
        var OO;
        this.closed = !0, null === (OO = this.opened) || void 0 === OO || OO.close(), this.opened = null
      }
    }
    class aO {
      constructor(OO) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(OO).then((OO => OO.ready)), uO(OO, (OO => {
          if (this.closed) OO.close();
          else {
            this.opened = OO, null !== this.size && OO.resize(...this.size);
            for (const [DO, MO] of this.cosmetics) OO.setCosmetic(DO, MO);
            null !== this.armour && OO.setArmour(this.armour), this.still && OO.setStill(!0), this.parked && OO.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var OO, DO;
        return null !== (OO = null === (DO = this.opened) || void 0 === DO ? void 0 : DO.isReady()) && void 0 !== OO && OO
      }
      setCosmetic(OO, DO) {
        var MO;
        this.cosmetics.set(OO, DO), null === (MO = this.opened) || void 0 === MO || MO.setCosmetic(OO, DO)
      }
      setNametag(OO) {
        var DO;
        null === (DO = this.opened) || void 0 === DO || DO.setNametag(OO)
      }
      playEmote(OO) {
        var DO;
        null === (DO = this.opened) || void 0 === DO || DO.playEmote(OO)
      }
      setArmour(OO) {
        var DO;
        this.armour = OO, null === (DO = this.opened) || void 0 === DO || DO.setArmour(OO)
      }
      setParked(OO) {
        var DO;
        this.parked = OO, null === (DO = this.opened) || void 0 === DO || DO.setParked(OO)
      }
      setStill(OO) {
        var DO;
        this.still = OO, null === (DO = this.opened) || void 0 === DO || DO.setStill(OO)
      }
      setOrbit(OO) {
        var DO;
        null === (DO = this.opened) || void 0 === DO || DO.setOrbit(OO)
      }
      resetCamera() {
        var OO;
        null === (OO = this.opened) || void 0 === OO || OO.resetCamera()
      }
      setZoom(OO) {
        var DO;
        null === (DO = this.opened) || void 0 === DO || DO.setZoom(OO)
      }
      async untilDrawn(OO) {
        var DO;
        await this.ready, await (null === (DO = this.opened) || void 0 === DO ? void 0 : DO.untilDrawn(OO))
      }
      drawWaitState() {
        var OO, DO, MO;
        return null === this.opened ? {
          opened: "false"
        } : null !== (OO = null === (DO = (MO = this.opened).drawWaitState) || void 0 === DO ? void 0 : DO.call(MO)) && void 0 !== OO ? OO : {}
      }
      cantDraw() {
        var OO, DO, MO;
        return null !== (OO = null === (DO = this.opened) || void 0 === DO || null === (MO = DO.cantDraw) || void 0 === MO ? void 0 : MO.call(DO)) && void 0 !== OO && OO
      }
      resize() {
        for (var OO, DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
        this.size = MO, null === (OO = this.opened) || void 0 === OO || OO.resize(...MO)
      }
      close() {
        var OO;
        this.closed = !0, null === (OO = this.opened) || void 0 === OO || OO.close(), this.opened = null
      }
    }
    const QO = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(OO) {
        this.host = OO
      }
      setDefaultHost(OO) {
        this.makeDefault = OO
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(OO) {
        return new kO(this.current().openMob(OO))
      }
      openPet(OO) {
        return new kO(this.current().openPet(OO))
      }
      openMobLineup(OO) {
        return new kO(this.current().openMobLineup(OO))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(OO, DO) {
        return new aO(this.current().openCharacter(OO, DO))
      }
    };
    (0, HO.e)((() => QO.client()))
  },
  39046: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => TO.b,
      h: () => IO,
      i: () => TO.e
    });
    var TO = MO(39049);
    class SO {
      constructor(OO) {
        this.load = OO, this.loaded = null, this.loading = null
      }
      run(OO) {
        return null !== this.loaded ? OO(this.loaded) : (this.loading ??= this.load().then((OO => (this.loaded = OO, OO)), (OO => {
          throw this.loading = null, OO
        })), this.loading.then(OO))
      }
    }
    class HO {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new SO((() => Promise.all([MO.e(104), MO.e(139), MO.e(105), MO.e(107), MO.e(106), MO.e(108), MO.e(103), MO.e(364), MO.e(341), MO.e(340), MO.e(110), MO.e(262), MO.e(137), MO.e(328), MO.e(227), MO.e(178), MO.e(169), MO.e(363), MO.e(361), MO.e(109), MO.e(362), MO.e(127), MO.e(177)]).then((() => MO(44725))))), this.characterScene = new SO((() => Promise.all([MO.e(104), MO.e(139), MO.e(105), MO.e(107), MO.e(106), MO.e(108), MO.e(103), MO.e(219), MO.e(364), MO.e(341), MO.e(340), MO.e(110), MO.e(262), MO.e(296), MO.e(137), MO.e(328), MO.e(227), MO.e(132), MO.e(178), MO.e(169), MO.e(363), MO.e(361), MO.e(109), MO.e(362), MO.e(127), MO.e(226)]).then((() => MO(45725)))))
      }
      openMob(OO) {
        return this.mobScene.run((DO => DO.openMobPreview(OO)))
      }
      openPet(OO) {
        return this.mobScene.run((DO => DO.openPetPreview(OO)))
      }
      openMobLineup(OO) {
        return this.mobScene.run((DO => DO.openMobLineupPreview(OO)))
      }
      openCharacter(OO, DO) {
        return this.characterScene.run((MO => MO.openCharacterPreview(OO, DO)))
      }
    }

    function IO(OO) {
      return TO.e.openMobLineup(OO)
    }
    TO.e.setDefaultHost((() => new HO))
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);