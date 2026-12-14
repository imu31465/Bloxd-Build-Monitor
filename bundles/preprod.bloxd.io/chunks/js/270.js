export const id = 270;
export const ids = [270];
export const modules = {
  53316: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      CharacterPreview: () => ST
    });
    var dT = NT(78),
      yT = NT(5331),
      rT = NT(757),
      xT = NT(4334),
      YT = NT(37431),
      GT = NT(37413),
      oT = NT(5280),
      VT = NT(4536),
      hT = NT(1561),
      mT = NT(1513);

    function WT(TT, wT, NT) {
      let {
        framing: dT,
        owner: yT
      } = NT;
      try {
        (0, hT.logClientErrorFromEveryPage)(wT, {
          site: "characterPreview",
          step: TT,
          framing: dT,
          owner: yT,
          client: GT.j.client()
        })
      } catch (rT) {
        console.warn("Failed to log the character preview's failure", rT)
      }
    }
    let BT = null;
    const FT = [],
      RT = .6 * Math.PI,
      ST = (0, dT.memo)((0, dT.forwardRef)((function(TT, wT) {
        let {
          onReady: NT,
          onDrawn: hT,
          onSetupFailed: ST,
          owner: AT = "other",
          framing: DT = "player",
          forcedCosmetics: MT,
          wY: uT,
          emotePlaySeq: fT,
          turntableFromYaw: kT = null,
          nametag: XT
        } = TT;
        const UT = (0, dT.useRef)(null),
          {
            width: lT,
            height: bT
          } = (0, yT.d)(UT),
          gT = (0, dT.useRef)({
            width: lT,
            height: bT
          });
        gT.current = {
          width: lT,
          height: bT
        };
        const eT = (0, dT.useRef)(null),
          LT = (0, dT.useRef)({}),
          ET = (0, dT.useRef)({}),
          [iT, cT] = (0, dT.useState)(!1),
          KT = (0, dT.useRef)(NT);
        KT.current = NT;
        const jT = (0, dT.useRef)(hT);
        jT.current = hT;
        const PT = (0, dT.useRef)(ST);
        PT.current = ST;
        const qT = (0, dT.useRef)(null),
          zT = (0, dT.useRef)(!1),
          sT = (0, dT.useRef)(XT);
        sT.current = XT;
        const aT = (0, dT.useRef)(0),
          pT = (0, dT.useRef)(!1),
          nT = (0, dT.useRef)({
            framing: DT,
            owner: AT
          }),
          vT = (0, dT.useCallback)((() => {
            const TT = eT.current;
            if (!TT || !jT.current || zT.current || !pT.current) return;
            const wT = {};
            qT.current = wT, queueMicrotask((() => {
              if (qT.current !== wT) return;
              const NT = Promise.all(rT.u.map((wT => TT.untilDrawn(wT)))).then((() => !0), (wT => (console.error("Failed to draw the character preview", wT), eT.current === TT && TT.isReady() && WT("draw", wT, nT.current), !1))),
                dT = new Promise((TT => {
                  setTimeout((() => {
                    TT(!1)
                  }), 1e4)
                }));
              Promise.race([NT, dT]).then((NT => {
                const dT = jT.current;
                eT.current === TT && qT.current === wT && !zT.current && dT && (zT.current = !0, dT(NT))
              }))
            }))
          }), []);
        return (0, dT.useImperativeHandle)(wT, (() => {
          const TT = (TT, wT) => {
            var NT;
            (LT.current[TT] = wT, null !== MT && void 0 !== MT && MT[TT]) || (null === (NT = eT.current) || void 0 === NT || NT.setCosmetic(TT, wT), vT())
          };
          return {
            updateCosmetic: TT,
            setAllCosmetics(wT) {
              for (const dT of rT.u) {
                var NT;
                TT(dT, null !== (NT = wT[dT]) && void 0 !== NT ? NT : (0, xT.c)(dT))
              }
            },
            isReady() {
              var TT, wT;
              return null !== (TT = null === (wT = eT.current) || void 0 === wT ? void 0 : wT.isReady()) && void 0 !== TT && TT
            },
            resetCamera() {
              var TT;
              null === (TT = eT.current) || void 0 === TT || TT.resetCamera()
            },
            setOrbit(TT) {
              var wT;
              null === (wT = eT.current) || void 0 === wT || wT.setOrbit(TT)
            },
            turnCamera(TT) {
              var wT;
              const NT = YT.c[DT];
              null === (wT = eT.current) || void 0 === wT || wT.setOrbit({
                ...NT,
                yaw: NT.yaw + TT
              })
            },
            async ensureReadyForCapture(TT) {
              var wT;
              await (null === (wT = eT.current) || void 0 === wT ? void 0 : wT.untilDrawn(TT))
            },
            getDevTools() {
              var TT;
              return null !== (TT = eT.current) && void 0 !== TT && TT.isReady() ? eT.current.dev : null
            },
            hideNametag() {
              var TT;
              return aT.current++, null === (TT = eT.current) || void 0 === TT || TT.setNametag(null), () => {
                var TT, wT;
                (aT.current--, 0 === aT.current) && (null === (TT = eT.current) || void 0 === TT || TT.setNametag(null !== (wT = sT.current) && void 0 !== wT ? wT : null))
              }
            }
          }
        }), [MT, DT, vT]), (0, dT.useEffect)((() => {
          const TT = oT.e.register(AT);
          let wT = !0;
          const NT = TT => {
            const NT = eT.current,
              dT = GT.j.openCharacter(UT.current, DT);
            if (eT.current = dT, BT = dT, NT) {
              NT.close();
              const {
                width: TT,
                height: wT
              } = gT.current;
              TT > 0 && wT > 0 && dT.resize(TT, wT)
            }
            ET.current = {}, cT(!1), dT.ready.then((() => {
              if (wT && eT.current === dT)
                if (cT(!0), TT) {
                  dT.resetCamera();
                  for (const TT of rT.u) {
                    var NT;
                    dT.setCosmetic(TT, null !== (NT = LT.current[TT]) && void 0 !== NT ? NT : (0, xT.c)(TT))
                  }
                } else KT.current()
            })).catch((TT => {
              var NT;
              (console.error("Failed to set up the character preview", TT), wT && eT.current === dT) && (WT("setup", TT, nT.current), null === (NT = PT.current) || void 0 === NT || NT.call(PT))
            }))
          };
          NT(!1);
          const dT = {
            reopen: () => {
              NT(!0)
            }
          };
          return FT.push(dT), () => {
            wT = !1, TT();
            const NT = eT.current;
            BT === NT && (NT.resetCamera(), BT = null), NT.close(), eT.current = null;
            const yT = FT.indexOf(dT);
            if (FT.splice(yT, 1), yT === FT.length && yT > 0) {
              const TT = FT[yT - 1];
              queueMicrotask((() => {
                FT.at(-1) === TT && null === BT && GT.j.sharesCharacter() && TT.reopen()
              }))
            }
          }
        }), []), (0, dT.useEffect)((() => {
          lT <= 0 || bT <= 0 || eT.current.resize(lT, bT)
        }), [lT, bT]), (0, dT.useEffect)((() => {
          if (!iT) return;
          const TT = ET.current;
          for (const wT of rT.u) {
            const NT = null === MT || void 0 === MT ? void 0 : MT[wT],
              dT = TT[wT];
            NT && NT !== dT ? eT.current.setCosmetic(wT, NT) : !NT && dT && LT.current[wT] && eT.current.setCosmetic(wT, LT.current[wT])
          }
          ET.current = {
            ...MT
          }, pT.current = !0, vT()
        }), [MT, iT, vT]), (0, dT.useEffect)((() => {
          iT && eT.current.playEmote(null !== uT && void 0 !== uT ? uT : null)
        }), [uT, fT, iT]), (0, dT.useEffect)((() => {
          iT && 0 === aT.current && eT.current.setNametag(null !== XT && void 0 !== XT ? XT : null)
        }), [XT, iT]), (0, dT.useEffect)((() => {
          if (!iT || null === kT) return;
          const TT = eT.current,
            {
              pitch: wT,
              radius: NT
            } = YT.c[DT];
          if ((0, VT.c)()) return TT.setOrbit({
            yaw: kT + RT,
            pitch: wT,
            radius: NT
          }), () => {
            BT === TT && TT.resetCamera()
          };
          const dT = performance.now();
          let yT = 0;
          const rT = xT => {
            eT.current === TT && (TT.setOrbit({
              yaw: kT + (xT - dT) / 6e3 * 2 * Math.PI,
              pitch: wT,
              radius: NT
            }), yT = requestAnimationFrame(rT))
          };
          return yT = requestAnimationFrame(rT), () => {
            cancelAnimationFrame(yT), BT === TT && TT.resetCamera()
          }
        }), [iT, kT]), (0, mT.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: UT
        })
      })))
  },
  37431: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => rT
    });
    const dT = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      yT = {
        ...dT,
        radius: 33,
        target: [0, 3.9, 0]
      },
      rT = {
        player: dT,
        store: yT,
        showcase: {
          ...yT,
          target: [0, 1.9, 0]
        }
      }
  },
  37422: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => rT,
      g: () => oT
    });
    var dT = NT(1944),
      yT = NT(37431);

    function rT(TT) {
      var wT;
      return {
        ...yT.c.store,
        yaw: yT.c.store.yaw + (null !== (wT = dT.c[TT].previewYaw) && void 0 !== wT ? wT : 0)
      }
    }

    function xT(TT, wT) {
      TT instanceof Promise ? TT.then(wT).catch((TT => {
        console.error("Couldn't open the preview", TT)
      })) : wT(TT)
    }
    class YT {
      constructor(TT) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, xT(TT, (TT => {
          this.closed ? TT.close() : (this.opened = TT, null !== this.size && TT.resize(this.size.width, this.size.height), null !== this.view && TT.show(this.view))
        }))
      }
      show(TT) {
        var wT;
        this.view = TT, null === (wT = this.opened) || void 0 === wT || wT.show(TT)
      }
      resize(TT, wT) {
        var NT;
        this.size = {
          width: TT,
          height: wT
        }, null === (NT = this.opened) || void 0 === NT || NT.resize(TT, wT)
      }
      close() {
        var TT;
        this.closed = !0, null === (TT = this.opened) || void 0 === TT || TT.close(), this.opened = null
      }
    }
    class GT {
      constructor(TT) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(TT).then((TT => TT.ready)), xT(TT, (TT => {
          if (this.closed) TT.close();
          else {
            this.opened = TT, null !== this.size && TT.resize(...this.size);
            for (const [wT, NT] of this.cosmetics) TT.setCosmetic(wT, NT);
            null !== this.armour && TT.setArmour(this.armour), this.still && TT.setStill(!0), this.parked && TT.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var TT, wT;
        return null !== (TT = null === (wT = this.opened) || void 0 === wT ? void 0 : wT.isReady()) && void 0 !== TT && TT
      }
      setCosmetic(TT, wT) {
        var NT;
        this.cosmetics.set(TT, wT), null === (NT = this.opened) || void 0 === NT || NT.setCosmetic(TT, wT)
      }
      setNametag(TT) {
        var wT;
        null === (wT = this.opened) || void 0 === wT || wT.setNametag(TT)
      }
      playEmote(TT) {
        var wT;
        null === (wT = this.opened) || void 0 === wT || wT.playEmote(TT)
      }
      setArmour(TT) {
        var wT;
        this.armour = TT, null === (wT = this.opened) || void 0 === wT || wT.setArmour(TT)
      }
      setParked(TT) {
        var wT;
        this.parked = TT, null === (wT = this.opened) || void 0 === wT || wT.setParked(TT)
      }
      setStill(TT) {
        var wT;
        this.still = TT, null === (wT = this.opened) || void 0 === wT || wT.setStill(TT)
      }
      setOrbit(TT) {
        var wT;
        null === (wT = this.opened) || void 0 === wT || wT.setOrbit(TT)
      }
      resetCamera() {
        var TT;
        null === (TT = this.opened) || void 0 === TT || TT.resetCamera()
      }
      async untilDrawn(TT) {
        var wT;
        await this.ready, await (null === (wT = this.opened) || void 0 === wT ? void 0 : wT.untilDrawn(TT))
      }
      resize() {
        for (var TT, wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
        this.size = NT, null === (TT = this.opened) || void 0 === TT || TT.resize(...NT)
      }
      close() {
        var TT;
        this.closed = !0, null === (TT = this.opened) || void 0 === TT || TT.close(), this.opened = null
      }
    }
    const oT = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(TT) {
        this.host = TT
      }
      setDefaultHost(TT) {
        this.makeDefault = TT
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(TT) {
        return new YT(this.current().openMob(TT))
      }
      openPet(TT) {
        return new YT(this.current().openPet(TT))
      }
      openMobLineup(TT) {
        return new YT(this.current().openMobLineup(TT))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(TT, wT) {
        return new GT(this.current().openCharacter(TT, wT))
      }
    }
  },
  37413: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => dT.c,
      f: () => xT,
      j: () => dT.g
    });
    var dT = NT(37422);
    class yT {
      constructor(TT) {
        this.load = TT, this.loaded = null, this.loading = null
      }
      run(TT) {
        return null !== this.loaded ? TT(this.loaded) : (this.loading ??= this.load().then((TT => (this.loaded = TT, TT)), (TT => {
          throw this.loading = null, TT
        })), this.loading.then(TT))
      }
    }
    class rT {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new yT((() => Promise.all([NT.e(132), NT.e(97), NT.e(101), NT.e(98), NT.e(100), NT.e(102), NT.e(99), NT.e(333), NT.e(313), NT.e(312), NT.e(104), NT.e(239), NT.e(130), NT.e(301), NT.e(242), NT.e(154), NT.e(205), NT.e(103), NT.e(332), NT.e(121), NT.e(291)]).then((() => NT(42392))))), this.characterScene = new yT((() => Promise.all([NT.e(132), NT.e(97), NT.e(101), NT.e(98), NT.e(100), NT.e(102), NT.e(99), NT.e(196), NT.e(333), NT.e(313), NT.e(312), NT.e(104), NT.e(239), NT.e(266), NT.e(130), NT.e(301), NT.e(125), NT.e(242), NT.e(154), NT.e(205), NT.e(103), NT.e(332), NT.e(121), NT.e(203)]).then((() => NT(43332)))))
      }
      openMob(TT) {
        return this.mobScene.run((wT => wT.openMobPreview(TT)))
      }
      openPet(TT) {
        return this.mobScene.run((wT => wT.openPetPreview(TT)))
      }
      openMobLineup(TT) {
        return this.mobScene.run((wT => wT.openMobLineupPreview(TT)))
      }
      openCharacter(TT, wT) {
        return this.characterScene.run((NT => NT.openCharacterPreview(TT, wT)))
      }
    }

    function xT(TT) {
      return dT.g.openMobLineup(TT)
    }
    dT.g.setDefaultHost((() => new rT))
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);