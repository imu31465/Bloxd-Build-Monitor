export const id = 270;
export const ids = [269, 270];
export const modules = {
  55696: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      CharacterPreview: () => RU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(70),
      pU = eU(5792),
      KU = eU(811),
      TU = eU(4660),
      wU = eU(4964),
      qU = eU(39472),
      uU = eU(5750),
      AU = eU(4880),
      lU = eU(1686),
      JU = eU(4957),
      WU = eU(4972),
      aU = eU(38851),
      zU = eU(1435);

    function fU(UU, jU, eU, nU) {
      let {
        framing: FU,
        owner: OU
      } = eU;
      try {
        (0, lU.logClientErrorFromEveryPage)(jU, {
          site: "characterPreview",
          step: UU,
          framing: FU,
          owner: OU,
          client: qU.g.client(),
          ...null === nU || void 0 === nU ? void 0 : nU()
        })
      } catch (pU) {
        console.warn("Failed to log the character preview's failure", pU)
      }
    }
    const tU = new Set;
    let HU = null;
    const DU = [],
      RU = (0, OU.memo)((0, OU.forwardRef)((function(UU, jU) {
        let {
          onReady: eU,
          onDrawn: nU,
          onLateDrawn: lU,
          onSetupFailed: RU,
          owner: LU = "other",
          framing: SU = "player",
          forcedCosmetics: cU,
          Ew: NU,
          emotePlaySeq: XU,
          turntableFromYaw: oU = null,
          nametag: EU,
          loadingCover: BU = !0,
          loadingOutfit: ZU,
          zoom: rU,
          still: YU = !1
        } = UU;
        const IU = (0, OU.useRef)(null),
          {
            width: GU,
            height: hU
          } = (0, pU.e)(IU),
          VU = (0, OU.useRef)({
            width: GU,
            height: hU
          });
        VU.current = {
          width: GU,
          height: hU
        };
        const yU = (0, OU.useRef)(null),
          iU = (0, OU.useRef)({}),
          gU = (0, OU.useRef)({}),
          [QU, CU] = (0, OU.useState)(0),
          mU = (0, OU.useRef)(0),
          kU = QU > 0,
          sU = (0, OU.useRef)(eU);
        sU.current = eU;
        const bU = (0, OU.useRef)(nU);
        bU.current = nU;
        const MU = (0, OU.useRef)(lU);
        MU.current = lU;
        const xU = (0, OU.useRef)(RU);
        xU.current = RU;
        const vU = (0, OU.useRef)(null),
          PU = (0, OU.useRef)(!1),
          dU = (0, OU.useRef)(EU);
        dU.current = EU;
        const Uj = (0, OU.useRef)(rU);
        Uj.current = rU;
        const jj = (0, OU.useRef)(rU),
          ej = (0, OU.useRef)(0),
          nj = (0, OU.useRef)(!1),
          [Fj, Oj] = (0, OU.useState)(!0),
          pj = (0, OU.useRef)(!0),
          Kj = (0, OU.useCallback)((UU => {
            pj.current = UU, Oj(UU)
          }), []),
          Tj = BU && Fj,
          [wj, qj] = (0, OU.useState)(Tj),
          [uj, Aj] = (0, OU.useState)(!1);
        wj !== Tj && (qj(Tj), Aj(!Tj && BU));
        const lj = (0, OU.useCallback)((() => {
            Aj(!1)
          }), []),
          [Jj, Wj] = (0, OU.useState)(),
          aj = Object.keys(iU.current).length > 0 ? iU.current : null !== ZU && void 0 !== ZU ? ZU : {},
          zj = null !== Jj && void 0 !== Jj ? Jj : (0, WU.m)(aj, cU),
          [fj] = (0, OU.useState)((() => (0, JU.j)(qU.g))),
          tj = (0, OU.useRef)({
            framing: SU,
            owner: LU
          }),
          Hj = (0, OU.useCallback)((() => {
            const UU = yU.current,
              jU = Boolean(bU.current) && !PU.current,
              eU = pj.current;
            if (!UU || !jU && !eU || !nj.current) return;
            const nU = {};
            vU.current = nU, queueMicrotask((() => {
              if (vU.current !== nU) return;
              eU && yU.current === UU && Wj((0, WU.m)(iU.current, gU.current));
              const FU = Promise.all(KU.o.map((jU => UU.untilDrawn(jU)))).then((() => {
                  var jU;
                  return !(null !== (jU = UU.cantDraw) && void 0 !== jU && jU.call(UU))
                }), (jU => (console.error("Failed to draw the character preview", jU), yU.current === UU && vU.current === nU && UU.isReady() && fU("draw", jU, tj.current), !1))),
                OU = new Promise((UU => {
                  setTimeout((() => {
                    UU("capped")
                  }), 1e4)
                }));
              Promise.race([FU, OU]).then((OU => {
                if (yU.current !== UU || vU.current !== nU) return;
                eU && pj.current && Kj(!1);
                const pU = bU.current;
                jU && !PU.current && pU && (PU.current = !0, "capped" === OU ? function(UU, jU, eU, nU, FU) {
                  tU.has(eU.owner) || (tU.add(eU.owner), fU("unfinished", new Error("the character preview hadn't drawn after 10000 ms"), eU, (() => {
                    var jU;
                    return {
                      ...null === (jU = UU.drawWaitState) || void 0 === jU ? void 0 : jU.call(UU),
                      ...(0, aU.deviceLogFields)()
                    }
                  }))), nU(!1), jU.then((UU => {
                    UU && FU()
                  }))
                }(UU, FU, tj.current, pU, (() => {
                  var jU;
                  yU.current === UU && vU.current === nU && UU.isReady() && (null === (jU = MU.current) || void 0 === jU || jU.call(MU))
                })) : pU(OU))
              }))
            }))
          }), [Kj]);
        return (0, OU.useImperativeHandle)(jU, (() => {
          const UU = (UU, jU) => {
            var eU;
            (iU.current[UU] = jU, null !== cU && void 0 !== cU && cU[UU]) || (null === (eU = yU.current) || void 0 === eU || eU.setCosmetic(UU, jU), Hj())
          };
          return {
            updateCosmetic: UU,
            setAllCosmetics(jU) {
              for (const nU of KU.o) {
                var eU;
                UU(nU, null !== (eU = jU[nU]) && void 0 !== eU ? eU : (0, TU.d)(nU))
              }
            },
            isReady() {
              var UU, jU;
              return null !== (UU = null === (jU = yU.current) || void 0 === jU ? void 0 : jU.isReady()) && void 0 !== UU && UU
            },
            resetCamera() {
              var UU;
              null === (UU = yU.current) || void 0 === UU || UU.resetCamera()
            },
            setOrbit(UU) {
              var jU;
              null === (jU = yU.current) || void 0 === jU || jU.setOrbit(UU)
            },
            turnCamera(UU) {
              var jU;
              const eU = wU.b[SU];
              null === (jU = yU.current) || void 0 === jU || jU.setOrbit({
                ...eU,
                yaw: eU.yaw + UU
              })
            },
            async ensureReadyForCapture(UU) {
              var jU;
              await (null === (jU = yU.current) || void 0 === jU ? void 0 : jU.untilDrawn(UU))
            },
            getDevTools() {
              var UU;
              return null !== (UU = yU.current) && void 0 !== UU && UU.isReady() ? yU.current.dev : null
            },
            hideNametag() {
              var UU;
              return ej.current++, null === (UU = yU.current) || void 0 === UU || UU.setNametag(null), () => {
                var UU, jU;
                (ej.current--, 0 === ej.current) && (null === (UU = yU.current) || void 0 === UU || UU.setNametag(null !== (jU = dU.current) && void 0 !== jU ? jU : null))
              }
            }
          }
        }), [cU, SU, Hj]), (0, OU.useEffect)((() => {
          const UU = uU.b.register(LU);
          let jU = !0;
          const eU = UU => {
            const eU = yU.current,
              nU = qU.g.openCharacter(IU.current, SU);
            if (yU.current = nU, HU = nU, eU) {
              eU.close();
              const {
                width: UU,
                height: jU
              } = VU.current;
              UU > 0 && jU > 0 && nU.resize(UU, jU)
            }
            gU.current = {}, CU(0), UU && Kj(!0), nU.ready.then((() => {
              if (jU && yU.current === nU)
                if (mU.current++, CU(mU.current), jj.current = Uj.current, UU && nU.resetCamera(), void 0 !== Uj.current && nU.setZoom(Uj.current), UU)
                  for (const UU of KU.o) {
                    var eU;
                    nU.setCosmetic(UU, null !== (eU = iU.current[UU]) && void 0 !== eU ? eU : (0, TU.d)(UU))
                  } else sU.current()
            })).catch((UU => {
              var eU;
              (console.error("Failed to set up the character preview", UU), jU && yU.current === nU) && (Kj(!1), fU("setup", UU, tj.current), null === (eU = xU.current) || void 0 === eU || eU.call(xU))
            }))
          };
          eU(!1);
          const nU = {
            reopen: () => {
              eU(!0)
            }
          };
          return DU.push(nU), () => {
            jU = !1, UU();
            const eU = yU.current;
            HU === eU && (eU.resetCamera(), HU = null), eU.close(), yU.current = null;
            const FU = DU.indexOf(nU);
            if (DU.splice(FU, 1), FU === DU.length && FU > 0) {
              const UU = DU[FU - 1];
              queueMicrotask((() => {
                DU.at(-1) === UU && null === HU && qU.g.sharesCharacter() && UU.reopen()
              }))
            }
          }
        }), []), (0, OU.useEffect)((() => {
          yU.current.setStill(YU)
        }), [YU]), (0, OU.useEffect)((() => {
          GU <= 0 || hU <= 0 || yU.current.resize(GU, hU)
        }), [GU, hU]), (0, OU.useEffect)((() => {
          const UU = qU.g.sharesCharacter() && HU !== yU.current;
          if (!kU || jj.current === rU || UU) return;
          jj.current = rU;
          const jU = yU.current;
          void 0 === rU ? (jU.resetCamera(), jU.setOrbit(wU.b[SU])) : jU.setZoom(rU)
        }), [rU, kU, SU]), (0, OU.useEffect)((() => {
          if (0 === QU) return;
          const UU = gU.current;
          for (const jU of KU.o) {
            const eU = null === cU || void 0 === cU ? void 0 : cU[jU],
              nU = UU[jU];
            eU && eU !== nU ? yU.current.setCosmetic(jU, eU) : !eU && nU && iU.current[jU] && yU.current.setCosmetic(jU, iU.current[jU])
          }
          gU.current = {
            ...cU
          }, nj.current = !0, Hj()
        }), [cU, QU, Hj]), (0, OU.useEffect)((() => {
          kU && yU.current.playEmote(null !== NU && void 0 !== NU ? NU : null)
        }), [NU, XU, kU]), (0, OU.useEffect)((() => {
          kU && 0 === ej.current && yU.current.setNametag(null !== EU && void 0 !== EU ? EU : null)
        }), [EU, kU]), (0, OU.useEffect)((() => {
          if (!uj) return;
          const UU = window.setTimeout(lj, 500);
          return () => {
            window.clearTimeout(UU)
          }
        }), [uj, lj]), (0, OU.useEffect)((() => {
          if (!kU || null === oU || Tj) return;
          const UU = yU.current,
            {
              pitch: jU,
              radius: eU
            } = wU.b[SU];
          if (UU.setOrbit({
              yaw: (0, WU.l)(oU),
              pitch: jU,
              radius: eU
            }), (0, AU.b)()) return () => {
            HU === UU && UU.resetCamera()
          };
          const nU = performance.now();
          let FU = 0;
          const OU = pU => {
            yU.current === UU && (UU.setOrbit({
              yaw: oU + (pU - nU) / 6e3 * 2 * Math.PI,
              pitch: jU,
              radius: eU
            }), FU = requestAnimationFrame(OU))
          };
          return FU = requestAnimationFrame(OU), () => {
            cancelAnimationFrame(FU), HU === UU && UU.resetCamera()
          }
        }), [kU, oU, Tj]), (0, zU.jsx)("div", {
          className: FU()("CharCustomisationPreview", {
            CharCustomisationPreviewLoading: Tj,
            CharCustomisationPreviewJsCanvas: fj
          }),
          ref: IU,
          children: (Tj || uj) && (0, zU.jsx)(JU.h, {
            framing: SU,
            turntableFromYaw: oU,
            zoom: rU,
            outfit: zj,
            leaving: !Tj,
            onGone: lj
          })
        })
      })))
  },
  38851: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      deviceLogFields: () => pU
    });
    var nU = eU(3214),
      FU = eU(977);

    function OU(UU) {
      return "number" === typeof UU && Number.isFinite(UU) && UU > 0 ? String(UU) : "unknown"
    }

    function pU() {
      var UU;
      return {
        gpu: null !== (UU = (0, FU.y)()) && void 0 !== UU ? UU : "unknown",
        deviceMemory: OU((0, nU.p)()),
        cores: OU(navigator.hardwareConcurrency)
      }
    }
  },
  39477: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => pU,
      i: () => qU
    });
    var nU = eU(2098),
      FU = eU(4964),
      OU = eU(4985);

    function pU(UU) {
      var jU;
      return {
        ...FU.b.store,
        yaw: FU.b.store.yaw + (null !== (jU = nU.e[UU].previewYaw) && void 0 !== jU ? jU : 0)
      }
    }

    function KU(UU, jU) {
      UU instanceof Promise ? UU.then(jU).catch((UU => {
        console.error("Couldn't open the preview", UU)
      })) : jU(UU)
    }
    class TU {
      constructor(UU) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, KU(UU, (UU => {
          this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(this.size.width, this.size.height), null !== this.view && UU.show(this.view))
        }))
      }
      show(UU) {
        var jU;
        this.view = UU, null === (jU = this.opened) || void 0 === jU || jU.show(UU)
      }
      resize(UU, jU) {
        var eU;
        this.size = {
          width: UU,
          height: jU
        }, null === (eU = this.opened) || void 0 === eU || eU.resize(UU, jU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    class wU {
      constructor(UU) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(UU).then((UU => UU.ready)), KU(UU, (UU => {
          if (this.closed) UU.close();
          else {
            this.opened = UU, null !== this.size && UU.resize(...this.size);
            for (const [jU, eU] of this.cosmetics) UU.setCosmetic(jU, eU);
            null !== this.armour && UU.setArmour(this.armour), this.still && UU.setStill(!0), this.parked && UU.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var UU, jU;
        return null !== (UU = null === (jU = this.opened) || void 0 === jU ? void 0 : jU.isReady()) && void 0 !== UU && UU
      }
      setCosmetic(UU, jU) {
        var eU;
        this.cosmetics.set(UU, jU), null === (eU = this.opened) || void 0 === eU || eU.setCosmetic(UU, jU)
      }
      setNametag(UU) {
        var jU;
        null === (jU = this.opened) || void 0 === jU || jU.setNametag(UU)
      }
      playEmote(UU) {
        var jU;
        null === (jU = this.opened) || void 0 === jU || jU.playEmote(UU)
      }
      setArmour(UU) {
        var jU;
        this.armour = UU, null === (jU = this.opened) || void 0 === jU || jU.setArmour(UU)
      }
      setParked(UU) {
        var jU;
        this.parked = UU, null === (jU = this.opened) || void 0 === jU || jU.setParked(UU)
      }
      setStill(UU) {
        var jU;
        this.still = UU, null === (jU = this.opened) || void 0 === jU || jU.setStill(UU)
      }
      setOrbit(UU) {
        var jU;
        null === (jU = this.opened) || void 0 === jU || jU.setOrbit(UU)
      }
      resetCamera() {
        var UU;
        null === (UU = this.opened) || void 0 === UU || UU.resetCamera()
      }
      setZoom(UU) {
        var jU;
        null === (jU = this.opened) || void 0 === jU || jU.setZoom(UU)
      }
      async untilDrawn(UU) {
        var jU;
        await this.ready, await (null === (jU = this.opened) || void 0 === jU ? void 0 : jU.untilDrawn(UU))
      }
      drawWaitState() {
        var UU, jU, eU;
        return null === this.opened ? {
          opened: "false"
        } : null !== (UU = null === (jU = (eU = this.opened).drawWaitState) || void 0 === jU ? void 0 : jU.call(eU)) && void 0 !== UU ? UU : {}
      }
      cantDraw() {
        var UU, jU, eU;
        return null !== (UU = null === (jU = this.opened) || void 0 === jU || null === (eU = jU.cantDraw) || void 0 === eU ? void 0 : eU.call(jU)) && void 0 !== UU && UU
      }
      resize() {
        for (var UU, jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
        this.size = eU, null === (UU = this.opened) || void 0 === UU || UU.resize(...eU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    const qU = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(UU) {
        this.host = UU
      }
      setDefaultHost(UU) {
        this.makeDefault = UU
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(UU) {
        return new TU(this.current().openMob(UU))
      }
      openPet(UU) {
        return new TU(this.current().openPet(UU))
      }
      openMobLineup(UU) {
        return new TU(this.current().openMobLineup(UU))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(UU, jU) {
        return new wU(this.current().openCharacter(UU, jU))
      }
    };
    (0, OU.e)((() => qU.client()))
  },
  39472: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => nU.e,
      d: () => pU,
      g: () => nU.i
    });
    var nU = eU(39477);
    class FU {
      constructor(UU) {
        this.load = UU, this.loaded = null, this.loading = null
      }
      run(UU) {
        return null !== this.loaded ? UU(this.loaded) : (this.loading ??= this.load().then((UU => (this.loaded = UU, UU)), (UU => {
          throw this.loading = null, UU
        })), this.loading.then(UU))
      }
    }
    class OU {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new FU((() => Promise.all([eU.e(104), eU.e(139), eU.e(105), eU.e(107), eU.e(106), eU.e(108), eU.e(103), eU.e(364), eU.e(341), eU.e(340), eU.e(110), eU.e(262), eU.e(137), eU.e(328), eU.e(227), eU.e(178), eU.e(169), eU.e(363), eU.e(361), eU.e(109), eU.e(362), eU.e(127), eU.e(177)]).then((() => eU(45066))))), this.characterScene = new FU((() => Promise.all([eU.e(104), eU.e(139), eU.e(105), eU.e(107), eU.e(106), eU.e(108), eU.e(103), eU.e(219), eU.e(364), eU.e(341), eU.e(340), eU.e(110), eU.e(262), eU.e(296), eU.e(137), eU.e(328), eU.e(227), eU.e(132), eU.e(178), eU.e(169), eU.e(363), eU.e(361), eU.e(109), eU.e(362), eU.e(127), eU.e(226)]).then((() => eU(46021)))))
      }
      openMob(UU) {
        return this.mobScene.run((jU => jU.openMobPreview(UU)))
      }
      openPet(UU) {
        return this.mobScene.run((jU => jU.openPetPreview(UU)))
      }
      openMobLineup(UU) {
        return this.mobScene.run((jU => jU.openMobLineupPreview(UU)))
      }
      openCharacter(UU, jU) {
        return this.characterScene.run((eU => eU.openCharacterPreview(UU, jU)))
      }
    }

    function pU(UU) {
      return nU.i.openMobLineup(UU)
    }
    nU.i.setDefaultHost((() => new OU))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);