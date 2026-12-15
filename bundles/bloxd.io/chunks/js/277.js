export const id = 277;
export const ids = [277];
export const modules = {
  54379: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      CharacterPreview: () => DO
    });
    var kO = EO(58),
      LO = EO(5309),
      zO = EO(709),
      nO = EO(4308),
      dO = EO(38235),
      BO = EO(38226),
      HO = EO(5274),
      QO = EO(4524),
      hO = EO(1484),
      VO = EO(1265);

    function tO(OO, yO, EO) {
      let {
        framing: kO,
        owner: LO
      } = EO;
      try {
        (0, hO.logClientErrorFromEveryPage)(yO, {
          site: "characterPreview",
          step: OO,
          framing: kO,
          owner: LO,
          client: BO.h.client()
        })
      } catch (zO) {
        console.warn("Failed to log the character preview's failure", zO)
      }
    }
    let gO = null;
    const wO = [],
      bO = .6 * Math.PI,
      DO = (0, kO.memo)((0, kO.forwardRef)((function(OO, yO) {
        let {
          onReady: EO,
          onDrawn: hO,
          onSetupFailed: DO,
          owner: UO = "other",
          framing: RO = "player",
          forcedCosmetics: KO,
          Fd: cO,
          emotePlaySeq: FO,
          turntableFromYaw: fO = null,
          nametag: GO,
          zoom: ZO,
          still: vO = !1
        } = OO;
        const JO = (0, kO.useRef)(null),
          {
            width: pO,
            height: mO
          } = (0, LO.b)(JO),
          jO = (0, kO.useRef)({
            width: pO,
            height: mO
          });
        jO.current = {
          width: pO,
          height: mO
        };
        const sO = (0, kO.useRef)(null),
          oO = (0, kO.useRef)({}),
          iO = (0, kO.useRef)({}),
          [lO, TO] = (0, kO.useState)(!1),
          uO = (0, kO.useRef)(EO);
        uO.current = EO;
        const qO = (0, kO.useRef)(hO);
        qO.current = hO;
        const xO = (0, kO.useRef)(DO);
        xO.current = DO;
        const NO = (0, kO.useRef)(null),
          IO = (0, kO.useRef)(!1),
          YO = (0, kO.useRef)(GO);
        YO.current = GO;
        const XO = (0, kO.useRef)(ZO);
        XO.current = ZO;
        const aO = (0, kO.useRef)(ZO),
          CO = (0, kO.useRef)(0),
          PO = (0, kO.useRef)(!1),
          rO = (0, kO.useRef)({
            framing: RO,
            owner: UO
          }),
          WO = (0, kO.useCallback)((() => {
            const OO = sO.current;
            if (!OO || !qO.current || IO.current || !PO.current) return;
            const yO = {};
            NO.current = yO, queueMicrotask((() => {
              if (NO.current !== yO) return;
              const EO = Promise.all(zO.q.map((yO => OO.untilDrawn(yO)))).then((() => !0), (yO => (console.error("Failed to draw the character preview", yO), sO.current === OO && OO.isReady() && tO("draw", yO, rO.current), !1))),
                kO = new Promise((OO => {
                  setTimeout((() => {
                    OO(!1)
                  }), 1e4)
                }));
              Promise.race([EO, kO]).then((EO => {
                const kO = qO.current;
                sO.current === OO && NO.current === yO && !IO.current && kO && (IO.current = !0, kO(EO))
              }))
            }))
          }), []);
        return (0, kO.useImperativeHandle)(yO, (() => {
          const OO = (OO, yO) => {
            var EO;
            (oO.current[OO] = yO, null !== KO && void 0 !== KO && KO[OO]) || (null === (EO = sO.current) || void 0 === EO || EO.setCosmetic(OO, yO), WO())
          };
          return {
            updateCosmetic: OO,
            setAllCosmetics(yO) {
              for (const kO of zO.q) {
                var EO;
                OO(kO, null !== (EO = yO[kO]) && void 0 !== EO ? EO : (0, nO.e)(kO))
              }
            },
            isReady() {
              var OO, yO;
              return null !== (OO = null === (yO = sO.current) || void 0 === yO ? void 0 : yO.isReady()) && void 0 !== OO && OO
            },
            resetCamera() {
              var OO;
              null === (OO = sO.current) || void 0 === OO || OO.resetCamera()
            },
            setOrbit(OO) {
              var yO;
              null === (yO = sO.current) || void 0 === yO || yO.setOrbit(OO)
            },
            turnCamera(OO) {
              var yO;
              const EO = dO.d[RO];
              null === (yO = sO.current) || void 0 === yO || yO.setOrbit({
                ...EO,
                yaw: EO.yaw + OO
              })
            },
            async ensureReadyForCapture(OO) {
              var yO;
              await (null === (yO = sO.current) || void 0 === yO ? void 0 : yO.untilDrawn(OO))
            },
            getDevTools() {
              var OO;
              return null !== (OO = sO.current) && void 0 !== OO && OO.isReady() ? sO.current.dev : null
            },
            hideNametag() {
              var OO;
              return CO.current++, null === (OO = sO.current) || void 0 === OO || OO.setNametag(null), () => {
                var OO, yO;
                (CO.current--, 0 === CO.current) && (null === (OO = sO.current) || void 0 === OO || OO.setNametag(null !== (yO = YO.current) && void 0 !== yO ? yO : null))
              }
            }
          }
        }), [KO, RO, WO]), (0, kO.useEffect)((() => {
          const OO = HO.b.register(UO);
          let yO = !0;
          const EO = OO => {
            const EO = sO.current,
              kO = BO.h.openCharacter(JO.current, RO);
            if (sO.current = kO, gO = kO, EO) {
              EO.close();
              const {
                width: OO,
                height: yO
              } = jO.current;
              OO > 0 && yO > 0 && kO.resize(OO, yO)
            }
            iO.current = {}, TO(!1), kO.ready.then((() => {
              if (yO && sO.current === kO)
                if (TO(!0), aO.current = XO.current, OO && kO.resetCamera(), void 0 !== XO.current && kO.setZoom(XO.current), OO)
                  for (const OO of zO.q) {
                    var EO;
                    kO.setCosmetic(OO, null !== (EO = oO.current[OO]) && void 0 !== EO ? EO : (0, nO.e)(OO))
                  } else uO.current()
            })).catch((OO => {
              var EO;
              (console.error("Failed to set up the character preview", OO), yO && sO.current === kO) && (tO("setup", OO, rO.current), null === (EO = xO.current) || void 0 === EO || EO.call(xO))
            }))
          };
          EO(!1);
          const kO = {
            reopen: () => {
              EO(!0)
            }
          };
          return wO.push(kO), () => {
            yO = !1, OO();
            const EO = sO.current;
            gO === EO && (EO.resetCamera(), gO = null), EO.close(), sO.current = null;
            const LO = wO.indexOf(kO);
            if (wO.splice(LO, 1), LO === wO.length && LO > 0) {
              const OO = wO[LO - 1];
              queueMicrotask((() => {
                wO.at(-1) === OO && null === gO && BO.h.sharesCharacter() && OO.reopen()
              }))
            }
          }
        }), []), (0, kO.useEffect)((() => {
          sO.current.setStill(vO)
        }), [vO]), (0, kO.useEffect)((() => {
          pO <= 0 || mO <= 0 || sO.current.resize(pO, mO)
        }), [pO, mO]), (0, kO.useEffect)((() => {
          const OO = BO.h.sharesCharacter() && gO !== sO.current;
          if (!lO || aO.current === ZO || OO) return;
          aO.current = ZO;
          const yO = sO.current;
          void 0 === ZO ? (yO.resetCamera(), yO.setOrbit(dO.d[RO])) : yO.setZoom(ZO)
        }), [ZO, lO, RO]), (0, kO.useEffect)((() => {
          if (!lO) return;
          const OO = iO.current;
          for (const yO of zO.q) {
            const EO = null === KO || void 0 === KO ? void 0 : KO[yO],
              kO = OO[yO];
            EO && EO !== kO ? sO.current.setCosmetic(yO, EO) : !EO && kO && oO.current[yO] && sO.current.setCosmetic(yO, oO.current[yO])
          }
          iO.current = {
            ...KO
          }, PO.current = !0, WO()
        }), [KO, lO, WO]), (0, kO.useEffect)((() => {
          lO && sO.current.playEmote(null !== cO && void 0 !== cO ? cO : null)
        }), [cO, FO, lO]), (0, kO.useEffect)((() => {
          lO && 0 === CO.current && sO.current.setNametag(null !== GO && void 0 !== GO ? GO : null)
        }), [GO, lO]), (0, kO.useEffect)((() => {
          if (!lO || null === fO) return;
          const OO = sO.current,
            {
              pitch: yO,
              radius: EO
            } = dO.d[RO];
          if ((0, QO.b)()) return OO.setOrbit({
            yaw: fO + bO,
            pitch: yO,
            radius: EO
          }), () => {
            gO === OO && OO.resetCamera()
          };
          const kO = performance.now();
          let LO = 0;
          const zO = nO => {
            sO.current === OO && (OO.setOrbit({
              yaw: fO + (nO - kO) / 6e3 * 2 * Math.PI,
              pitch: yO,
              radius: EO
            }), LO = requestAnimationFrame(zO))
          };
          return LO = requestAnimationFrame(zO), () => {
            cancelAnimationFrame(LO), gO === OO && OO.resetCamera()
          }
        }), [lO, fO]), (0, VO.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: JO
        })
      })))
  },
  38235: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO
    });
    const kO = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      LO = {
        ...kO,
        radius: 33,
        target: [0, 3.9, 0]
      },
      zO = {
        player: kO,
        store: LO,
        showcase: {
          ...LO,
          target: [0, 1.9, 0]
        }
      }
  },
  38230: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO,
      g: () => HO
    });
    var kO = EO(1877),
      LO = EO(38235);

    function zO(OO) {
      var yO;
      return {
        ...LO.d.store,
        yaw: LO.d.store.yaw + (null !== (yO = kO.b[OO].previewYaw) && void 0 !== yO ? yO : 0)
      }
    }

    function nO(OO, yO) {
      OO instanceof Promise ? OO.then(yO).catch((OO => {
        console.error("Couldn't open the preview", OO)
      })) : yO(OO)
    }
    class dO {
      constructor(OO) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, nO(OO, (OO => {
          this.closed ? OO.close() : (this.opened = OO, null !== this.size && OO.resize(this.size.width, this.size.height), null !== this.view && OO.show(this.view))
        }))
      }
      show(OO) {
        var yO;
        this.view = OO, null === (yO = this.opened) || void 0 === yO || yO.show(OO)
      }
      resize(OO, yO) {
        var EO;
        this.size = {
          width: OO,
          height: yO
        }, null === (EO = this.opened) || void 0 === EO || EO.resize(OO, yO)
      }
      close() {
        var OO;
        this.closed = !0, null === (OO = this.opened) || void 0 === OO || OO.close(), this.opened = null
      }
    }
    class BO {
      constructor(OO) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(OO).then((OO => OO.ready)), nO(OO, (OO => {
          if (this.closed) OO.close();
          else {
            this.opened = OO, null !== this.size && OO.resize(...this.size);
            for (const [yO, EO] of this.cosmetics) OO.setCosmetic(yO, EO);
            null !== this.armour && OO.setArmour(this.armour), this.still && OO.setStill(!0), this.parked && OO.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var OO, yO;
        return null !== (OO = null === (yO = this.opened) || void 0 === yO ? void 0 : yO.isReady()) && void 0 !== OO && OO
      }
      setCosmetic(OO, yO) {
        var EO;
        this.cosmetics.set(OO, yO), null === (EO = this.opened) || void 0 === EO || EO.setCosmetic(OO, yO)
      }
      setNametag(OO) {
        var yO;
        null === (yO = this.opened) || void 0 === yO || yO.setNametag(OO)
      }
      playEmote(OO) {
        var yO;
        null === (yO = this.opened) || void 0 === yO || yO.playEmote(OO)
      }
      setArmour(OO) {
        var yO;
        this.armour = OO, null === (yO = this.opened) || void 0 === yO || yO.setArmour(OO)
      }
      setParked(OO) {
        var yO;
        this.parked = OO, null === (yO = this.opened) || void 0 === yO || yO.setParked(OO)
      }
      setStill(OO) {
        var yO;
        this.still = OO, null === (yO = this.opened) || void 0 === yO || yO.setStill(OO)
      }
      setOrbit(OO) {
        var yO;
        null === (yO = this.opened) || void 0 === yO || yO.setOrbit(OO)
      }
      resetCamera() {
        var OO;
        null === (OO = this.opened) || void 0 === OO || OO.resetCamera()
      }
      setZoom(OO) {
        var yO;
        null === (yO = this.opened) || void 0 === yO || yO.setZoom(OO)
      }
      async untilDrawn(OO) {
        var yO;
        await this.ready, await (null === (yO = this.opened) || void 0 === yO ? void 0 : yO.untilDrawn(OO))
      }
      resize() {
        for (var OO, yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
        this.size = EO, null === (OO = this.opened) || void 0 === OO || OO.resize(...EO)
      }
      close() {
        var OO;
        this.closed = !0, null === (OO = this.opened) || void 0 === OO || OO.close(), this.opened = null
      }
    }
    const HO = new class {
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
        return new dO(this.current().openMob(OO))
      }
      openPet(OO) {
        return new dO(this.current().openPet(OO))
      }
      openMobLineup(OO) {
        return new dO(this.current().openMobLineup(OO))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(OO, yO) {
        return new BO(this.current().openCharacter(OO, yO))
      }
    }
  },
  38226: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => kO.d,
      f: () => nO,
      h: () => kO.g
    });
    var kO = EO(38230);
    class LO {
      constructor(OO) {
        this.load = OO, this.loaded = null, this.loading = null
      }
      run(OO) {
        return null !== this.loaded ? OO(this.loaded) : (this.loading ??= this.load().then((OO => (this.loaded = OO, OO)), (OO => {
          throw this.loading = null, OO
        })), this.loading.then(OO))
      }
    }
    class zO {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new LO((() => Promise.all([EO.e(132), EO.e(97), EO.e(98), EO.e(101), EO.e(100), EO.e(102), EO.e(99), EO.e(344), EO.e(320), EO.e(319), EO.e(104), EO.e(241), EO.e(130), EO.e(308), EO.e(247), EO.e(155), EO.e(208), EO.e(103), EO.e(343), EO.e(121), EO.e(298)]).then((() => EO(43487))))), this.characterScene = new LO((() => Promise.all([EO.e(132), EO.e(97), EO.e(98), EO.e(101), EO.e(100), EO.e(102), EO.e(99), EO.e(199), EO.e(344), EO.e(320), EO.e(319), EO.e(104), EO.e(241), EO.e(273), EO.e(130), EO.e(308), EO.e(125), EO.e(247), EO.e(155), EO.e(208), EO.e(103), EO.e(343), EO.e(121), EO.e(206)]).then((() => EO(44444)))))
      }
      openMob(OO) {
        return this.mobScene.run((yO => yO.openMobPreview(OO)))
      }
      openPet(OO) {
        return this.mobScene.run((yO => yO.openPetPreview(OO)))
      }
      openMobLineup(OO) {
        return this.mobScene.run((yO => yO.openMobLineupPreview(OO)))
      }
      openCharacter(OO, yO) {
        return this.characterScene.run((EO => EO.openCharacterPreview(OO, yO)))
      }
    }

    function nO(OO) {
      return kO.g.openMobLineup(OO)
    }
    kO.g.setDefaultHost((() => new zO))
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);