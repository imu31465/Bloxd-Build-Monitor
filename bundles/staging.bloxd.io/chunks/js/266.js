export const id = 266;
export const ids = [265, 266];
export const modules = {
  56098: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      CharacterPreview: () => KI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(66),
      EI = iI(5779),
      gI = iI(813),
      wI = iI(4702),
      MI = iI(4984),
      uI = iI(39196),
      xI = iI(5735),
      kI = iI(4891),
      eI = iI(1696),
      PI = iI(4977),
      DI = iI(4991),
      LI = iI(38317),
      XI = iI(1453);

    function HI(II, JI, iI, pI) {
      let {
        framing: rI,
        owner: mI
      } = iI;
      try {
        (0, eI.logClientErrorFromEveryPage)(JI, {
          site: "characterPreview",
          step: II,
          framing: rI,
          owner: mI,
          client: uI.g.client(),
          ...null === pI || void 0 === pI ? void 0 : pI()
        })
      } catch (EI) {
        console.warn("Failed to log the character preview's failure", EI)
      }
    }
    const qI = new Set;
    let hI = null;
    const ZI = [],
      KI = (0, mI.memo)((0, mI.forwardRef)((function(II, JI) {
        let {
          onReady: iI,
          onDrawn: pI,
          onLateDrawn: eI,
          onSetupFailed: KI,
          owner: yI = "other",
          framing: cI = "player",
          forcedCosmetics: nI,
          ag: CI,
          emotePlaySeq: FI,
          turntableFromYaw: NI = null,
          nametag: AI,
          loadingCover: VI = !0,
          loadingOutfit: bI,
          zoom: WI,
          still: GI = !1
        } = II;
        const jI = (0, mI.useRef)(null),
          {
            width: oI,
            height: fI
          } = (0, EI.c)(jI),
          sI = (0, mI.useRef)({
            width: oI,
            height: fI
          });
        sI.current = {
          width: oI,
          height: fI
        };
        const tI = (0, mI.useRef)(null),
          SI = (0, mI.useRef)({}),
          TI = (0, mI.useRef)({}),
          [dI, aI] = (0, mI.useState)(0),
          OI = (0, mI.useRef)(0),
          YI = dI > 0,
          RI = (0, mI.useRef)(iI);
        RI.current = iI;
        const QI = (0, mI.useRef)(pI);
        QI.current = pI;
        const UI = (0, mI.useRef)(eI);
        UI.current = eI;
        const lI = (0, mI.useRef)(KI);
        lI.current = KI;
        const vI = (0, mI.useRef)(null),
          zI = (0, mI.useRef)(!1),
          BI = (0, mI.useRef)(AI);
        BI.current = AI;
        const IJ = (0, mI.useRef)(WI);
        IJ.current = WI;
        const JJ = (0, mI.useRef)(WI),
          iJ = (0, mI.useRef)(0),
          pJ = (0, mI.useRef)(!1),
          [rJ, mJ] = (0, mI.useState)(!0),
          EJ = (0, mI.useRef)(!0),
          gJ = (0, mI.useCallback)((II => {
            EJ.current = II, mJ(II)
          }), []),
          wJ = VI && rJ,
          [MJ, uJ] = (0, mI.useState)(wJ),
          [xJ, kJ] = (0, mI.useState)(!1);
        MJ !== wJ && (uJ(wJ), kJ(!wJ && VI));
        const eJ = (0, mI.useCallback)((() => {
            kJ(!1)
          }), []),
          [PJ, DJ] = (0, mI.useState)(),
          LJ = Object.keys(SI.current).length > 0 ? SI.current : null !== bI && void 0 !== bI ? bI : {},
          XJ = null !== PJ && void 0 !== PJ ? PJ : (0, DI.r)(LJ, nI),
          [HJ] = (0, mI.useState)((() => (0, PI.g)(uI.g))),
          qJ = (0, mI.useRef)({
            framing: cI,
            owner: yI
          }),
          hJ = (0, mI.useCallback)((() => {
            const II = tI.current,
              JI = Boolean(QI.current) && !zI.current,
              iI = EJ.current;
            if (!II || !JI && !iI || !pJ.current) return;
            const pI = {};
            vI.current = pI, queueMicrotask((() => {
              if (vI.current !== pI) return;
              iI && tI.current === II && DJ((0, DI.r)(SI.current, TI.current));
              const rI = Promise.all(gI.s.map((JI => II.untilDrawn(JI)))).then((() => {
                  var JI;
                  return !(null !== (JI = II.cantDraw) && void 0 !== JI && JI.call(II))
                }), (JI => (console.error("Failed to draw the character preview", JI), tI.current === II && vI.current === pI && II.isReady() && HI("draw", JI, qJ.current), !1))),
                mI = new Promise((II => {
                  setTimeout((() => {
                    II("capped")
                  }), 1e4)
                }));
              Promise.race([rI, mI]).then((mI => {
                if (tI.current !== II || vI.current !== pI) return;
                iI && EJ.current && gJ(!1);
                const EI = QI.current;
                JI && !zI.current && EI && (zI.current = !0, "capped" === mI ? function(II, JI, iI, pI, rI) {
                  qI.has(iI.owner) || (qI.add(iI.owner), HI("unfinished", new Error("the character preview hadn't drawn after 10000 ms"), iI, (() => {
                    var JI;
                    return {
                      ...null === (JI = II.drawWaitState) || void 0 === JI ? void 0 : JI.call(II),
                      ...(0, LI.deviceLogFields)()
                    }
                  }))), pI(!1), JI.then((II => {
                    II && rI()
                  }))
                }(II, rI, qJ.current, EI, (() => {
                  var JI;
                  tI.current === II && vI.current === pI && II.isReady() && (null === (JI = UI.current) || void 0 === JI || JI.call(UI))
                })) : EI(mI))
              }))
            }))
          }), [gJ]);
        return (0, mI.useImperativeHandle)(JI, (() => {
          const II = (II, JI) => {
            var iI;
            (SI.current[II] = JI, null !== nI && void 0 !== nI && nI[II]) || (null === (iI = tI.current) || void 0 === iI || iI.setCosmetic(II, JI), hJ())
          };
          return {
            updateCosmetic: II,
            setAllCosmetics(JI) {
              for (const pI of gI.s) {
                var iI;
                II(pI, null !== (iI = JI[pI]) && void 0 !== iI ? iI : (0, wI.e)(pI))
              }
            },
            isReady() {
              var II, JI;
              return null !== (II = null === (JI = tI.current) || void 0 === JI ? void 0 : JI.isReady()) && void 0 !== II && II
            },
            resetCamera() {
              var II;
              null === (II = tI.current) || void 0 === II || II.resetCamera()
            },
            setOrbit(II) {
              var JI;
              null === (JI = tI.current) || void 0 === JI || JI.setOrbit(II)
            },
            turnCamera(II) {
              var JI;
              const iI = MI.e[cI];
              null === (JI = tI.current) || void 0 === JI || JI.setOrbit({
                ...iI,
                yaw: iI.yaw + II
              })
            },
            async ensureReadyForCapture(II) {
              var JI;
              await (null === (JI = tI.current) || void 0 === JI ? void 0 : JI.untilDrawn(II))
            },
            getDevTools() {
              var II;
              return null !== (II = tI.current) && void 0 !== II && II.isReady() ? tI.current.dev : null
            },
            hideNametag() {
              var II;
              return iJ.current++, null === (II = tI.current) || void 0 === II || II.setNametag(null), () => {
                var II, JI;
                (iJ.current--, 0 === iJ.current) && (null === (II = tI.current) || void 0 === II || II.setNametag(null !== (JI = BI.current) && void 0 !== JI ? JI : null))
              }
            }
          }
        }), [nI, cI, hJ]), (0, mI.useEffect)((() => {
          const II = xI.d.register(yI);
          let JI = !0;
          const iI = II => {
            const iI = tI.current,
              pI = uI.g.openCharacter(jI.current, cI);
            if (tI.current = pI, hI = pI, iI) {
              iI.close();
              const {
                width: II,
                height: JI
              } = sI.current;
              II > 0 && JI > 0 && pI.resize(II, JI)
            }
            TI.current = {}, aI(0), II && gJ(!0), pI.ready.then((() => {
              if (JI && tI.current === pI)
                if (OI.current++, aI(OI.current), JJ.current = IJ.current, II && pI.resetCamera(), void 0 !== IJ.current && pI.setZoom(IJ.current), II)
                  for (const II of gI.s) {
                    var iI;
                    pI.setCosmetic(II, null !== (iI = SI.current[II]) && void 0 !== iI ? iI : (0, wI.e)(II))
                  } else RI.current()
            })).catch((II => {
              var iI;
              (console.error("Failed to set up the character preview", II), JI && tI.current === pI) && (gJ(!1), HI("setup", II, qJ.current), null === (iI = lI.current) || void 0 === iI || iI.call(lI))
            }))
          };
          iI(!1);
          const pI = {
            reopen: () => {
              iI(!0)
            }
          };
          return ZI.push(pI), () => {
            JI = !1, II();
            const iI = tI.current;
            hI === iI && (iI.resetCamera(), hI = null), iI.close(), tI.current = null;
            const rI = ZI.indexOf(pI);
            if (ZI.splice(rI, 1), rI === ZI.length && rI > 0) {
              const II = ZI[rI - 1];
              queueMicrotask((() => {
                ZI.at(-1) === II && null === hI && uI.g.sharesCharacter() && II.reopen()
              }))
            }
          }
        }), []), (0, mI.useEffect)((() => {
          tI.current.setStill(GI)
        }), [GI]), (0, mI.useEffect)((() => {
          oI <= 0 || fI <= 0 || tI.current.resize(oI, fI)
        }), [oI, fI]), (0, mI.useEffect)((() => {
          const II = uI.g.sharesCharacter() && hI !== tI.current;
          if (!YI || JJ.current === WI || II) return;
          JJ.current = WI;
          const JI = tI.current;
          void 0 === WI ? (JI.resetCamera(), JI.setOrbit(MI.e[cI])) : JI.setZoom(WI)
        }), [WI, YI, cI]), (0, mI.useEffect)((() => {
          if (0 === dI) return;
          const II = TI.current;
          for (const JI of gI.s) {
            const iI = null === nI || void 0 === nI ? void 0 : nI[JI],
              pI = II[JI];
            iI && iI !== pI ? tI.current.setCosmetic(JI, iI) : !iI && pI && SI.current[JI] && tI.current.setCosmetic(JI, SI.current[JI])
          }
          TI.current = {
            ...nI
          }, pJ.current = !0, hJ()
        }), [nI, dI, hJ]), (0, mI.useEffect)((() => {
          YI && tI.current.playEmote(null !== CI && void 0 !== CI ? CI : null)
        }), [CI, FI, YI]), (0, mI.useEffect)((() => {
          YI && 0 === iJ.current && tI.current.setNametag(null !== AI && void 0 !== AI ? AI : null)
        }), [AI, YI]), (0, mI.useEffect)((() => {
          if (!xJ) return;
          const II = window.setTimeout(eJ, 500);
          return () => {
            window.clearTimeout(II)
          }
        }), [xJ, eJ]), (0, mI.useEffect)((() => {
          if (!YI || null === NI || wJ) return;
          const II = tI.current,
            {
              pitch: JI,
              radius: iI
            } = MI.e[cI];
          if (II.setOrbit({
              yaw: (0, DI.o)(NI),
              pitch: JI,
              radius: iI
            }), (0, kI.b)()) return () => {
            hI === II && II.resetCamera()
          };
          const pI = performance.now();
          let rI = 0;
          const mI = EI => {
            tI.current === II && (II.setOrbit({
              yaw: NI + (EI - pI) / 6e3 * 2 * Math.PI,
              pitch: JI,
              radius: iI
            }), rI = requestAnimationFrame(mI))
          };
          return rI = requestAnimationFrame(mI), () => {
            cancelAnimationFrame(rI), hI === II && II.resetCamera()
          }
        }), [YI, NI, wJ]), (0, XI.jsx)("div", {
          className: rI()("CharCustomisationPreview", {
            CharCustomisationPreviewLoading: wJ,
            CharCustomisationPreviewJsCanvas: HJ
          }),
          ref: jI,
          children: (wJ || xJ) && (0, XI.jsx)(PI.e, {
            framing: cI,
            turntableFromYaw: NI,
            zoom: WI,
            outfit: XJ,
            leaving: !wJ,
            onGone: eJ
          })
        })
      })))
  },
  38317: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      deviceLogFields: () => EI
    });
    var pI = iI(3174),
      rI = iI(991);

    function mI(II) {
      return "number" === typeof II && Number.isFinite(II) && II > 0 ? String(II) : "unknown"
    }

    function EI() {
      var II;
      return {
        gpu: null !== (II = (0, rI.r)()) && void 0 !== II ? II : "unknown",
        deviceMemory: mI((0, pI.v)()),
        cores: mI(navigator.hardwareConcurrency)
      }
    }
  },
  39205: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      f: () => uI
    });
    var pI = iI(2129),
      rI = iI(4984),
      mI = iI(5007);

    function EI(II) {
      var JI;
      return {
        ...rI.e.store,
        yaw: rI.e.store.yaw + (null !== (JI = pI.d[II].previewYaw) && void 0 !== JI ? JI : 0)
      }
    }

    function gI(II, JI) {
      II instanceof Promise ? II.then(JI).catch((II => {
        console.error("Couldn't open the preview", II)
      })) : JI(II)
    }
    class wI {
      constructor(II) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, gI(II, (II => {
          this.closed ? II.close() : (this.opened = II, null !== this.size && II.resize(this.size.width, this.size.height), null !== this.view && II.show(this.view))
        }))
      }
      show(II) {
        var JI;
        this.view = II, null === (JI = this.opened) || void 0 === JI || JI.show(II)
      }
      resize(II, JI) {
        var iI;
        this.size = {
          width: II,
          height: JI
        }, null === (iI = this.opened) || void 0 === iI || iI.resize(II, JI)
      }
      close() {
        var II;
        this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
      }
    }
    class MI {
      constructor(II) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(II).then((II => II.ready)), gI(II, (II => {
          if (this.closed) II.close();
          else {
            this.opened = II, null !== this.size && II.resize(...this.size);
            for (const [JI, iI] of this.cosmetics) II.setCosmetic(JI, iI);
            null !== this.armour && II.setArmour(this.armour), this.still && II.setStill(!0), this.parked && II.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var II, JI;
        return null !== (II = null === (JI = this.opened) || void 0 === JI ? void 0 : JI.isReady()) && void 0 !== II && II
      }
      setCosmetic(II, JI) {
        var iI;
        this.cosmetics.set(II, JI), null === (iI = this.opened) || void 0 === iI || iI.setCosmetic(II, JI)
      }
      setNametag(II) {
        var JI;
        null === (JI = this.opened) || void 0 === JI || JI.setNametag(II)
      }
      playEmote(II) {
        var JI;
        null === (JI = this.opened) || void 0 === JI || JI.playEmote(II)
      }
      setArmour(II) {
        var JI;
        this.armour = II, null === (JI = this.opened) || void 0 === JI || JI.setArmour(II)
      }
      setParked(II) {
        var JI;
        this.parked = II, null === (JI = this.opened) || void 0 === JI || JI.setParked(II)
      }
      setStill(II) {
        var JI;
        this.still = II, null === (JI = this.opened) || void 0 === JI || JI.setStill(II)
      }
      setOrbit(II) {
        var JI;
        null === (JI = this.opened) || void 0 === JI || JI.setOrbit(II)
      }
      resetCamera() {
        var II;
        null === (II = this.opened) || void 0 === II || II.resetCamera()
      }
      setZoom(II) {
        var JI;
        null === (JI = this.opened) || void 0 === JI || JI.setZoom(II)
      }
      async untilDrawn(II) {
        var JI;
        await this.ready, await (null === (JI = this.opened) || void 0 === JI ? void 0 : JI.untilDrawn(II))
      }
      drawWaitState() {
        var II, JI, iI;
        return null === this.opened ? {
          opened: "false"
        } : null !== (II = null === (JI = (iI = this.opened).drawWaitState) || void 0 === JI ? void 0 : JI.call(iI)) && void 0 !== II ? II : {}
      }
      cantDraw() {
        var II, JI, iI;
        return null !== (II = null === (JI = this.opened) || void 0 === JI || null === (iI = JI.cantDraw) || void 0 === iI ? void 0 : iI.call(JI)) && void 0 !== II && II
      }
      resize() {
        for (var II, JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
        this.size = iI, null === (II = this.opened) || void 0 === II || II.resize(...iI)
      }
      close() {
        var II;
        this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
      }
    }
    const uI = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(II) {
        this.host = II
      }
      setDefaultHost(II) {
        this.makeDefault = II
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(II) {
        return new wI(this.current().openMob(II))
      }
      openPet(II) {
        return new wI(this.current().openPet(II))
      }
      openMobLineup(II) {
        return new wI(this.current().openMobLineup(II))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(II, JI) {
        return new MI(this.current().openCharacter(II, JI))
      }
    };
    (0, mI.e)((() => uI.client()))
  },
  39196: (II, JI, iI) => {
    iI.d(JI, {
      b: () => pI.c,
      c: () => EI,
      g: () => pI.f
    });
    var pI = iI(39205);
    class rI {
      constructor(II) {
        this.load = II, this.loaded = null, this.loading = null
      }
      run(II) {
        return null !== this.loaded ? II(this.loaded) : (this.loading ??= this.load().then((II => (this.loaded = II, II)), (II => {
          throw this.loading = null, II
        })), this.loading.then(II))
      }
    }
    class mI {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new rI((() => Promise.all([iI.e(137), iI.e(103), iI.e(104), iI.e(107), iI.e(106), iI.e(108), iI.e(105), iI.e(365), iI.e(340), iI.e(339), iI.e(110), iI.e(253), iI.e(135), iI.e(325), iI.e(259), iI.e(167), iI.e(364), iI.e(220), iI.e(109), iI.e(363), iI.e(127), iI.e(317)]).then((() => iI(45225))))), this.characterScene = new rI((() => Promise.all([iI.e(137), iI.e(103), iI.e(104), iI.e(107), iI.e(106), iI.e(108), iI.e(105), iI.e(211), iI.e(365), iI.e(340), iI.e(339), iI.e(110), iI.e(253), iI.e(292), iI.e(135), iI.e(325), iI.e(130), iI.e(259), iI.e(167), iI.e(364), iI.e(220), iI.e(109), iI.e(363), iI.e(127), iI.e(219)]).then((() => iI(46239)))))
      }
      openMob(II) {
        return this.mobScene.run((JI => JI.openMobPreview(II)))
      }
      openPet(II) {
        return this.mobScene.run((JI => JI.openPetPreview(II)))
      }
      openMobLineup(II) {
        return this.mobScene.run((JI => JI.openMobLineupPreview(II)))
      }
      openCharacter(II, JI) {
        return this.characterScene.run((iI => iI.openCharacterPreview(II, JI)))
      }
    }

    function EI(II) {
      return pI.f.openMobLineup(II)
    }
    pI.f.setDefaultHost((() => new mI))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);