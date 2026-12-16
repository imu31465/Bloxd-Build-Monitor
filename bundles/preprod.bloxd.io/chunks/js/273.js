export const id = 273;
export const ids = [273, 274];
export const modules = {
  38394: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      GemsBought: () => OI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(1566),
      gI = iI(4891),
      wI = iI(38398),
      MI = iI(7080),
      uI = iI(4334),
      xI = iI(5131),
      kI = iI(3281),
      eI = iI(6143),
      PI = iI(4878),
      DI = iI(4759),
      LI = iI(4752),
      XI = iI(4766),
      HI = iI(1453);
    const qI = (0, pI.forwardRef)((function(II, JI) {
        var iI, pI;
        let {
          counting: rI
        } = II;
        const mI = null !== (iI = null === (pI = (0, DI.h)(LI.premiumCurrencyWalletStore, !1).data) || void 0 === pI ? void 0 : pI.balance) && void 0 !== iI ? iI : null,
          EI = (0, XI.o)(XI.d, null !== mI && void 0 !== mI ? mI : 0, rI);
        return (0, HI.jsx)("div", {
          ref: JI,
          className: "GemsBoughtWallet",
          children: (0, HI.jsx)(uI.b, {
            className: "PremiumCurrencyAmountBalance",
            amount: null === mI ? null : EI
          })
        })
      })),
      hI = 520,
      ZI = 220,
      KI = 100;

    function yI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      try {
        const pI = wI.soundManager.play(II, JI);
        1 !== iI && pI.rate(iI)
      } catch (pI) {
        console.warn("[gems-bought] a sound failed to play", pI)
      }
    }

    function cI(II) {
      const JI = II.getBoundingClientRect();
      if (0 === JI.width || 0 === JI.height) return !1;
      for (const iI of document.elementsFromPoint(JI.left + JI.width / 2, JI.top + JI.height / 2))
        if (null === iI.closest(".GemsBoughtScreen")) {
          if (II.contains(iI)) return !0;
          if (!CI(iI)) return !1
        } return !1
    }
    const nI = .9;

    function CI(II) {
      return !(II instanceof HTMLImageElement || II instanceof HTMLCanvasElement || II instanceof HTMLVideoElement || II instanceof HTMLIFrameElement || II instanceof SVGElement) && [null, "::before", "::after"].every((JI => function(II) {
        var JI;
        if ("none" !== II.backgroundImage) return !1;
        const iI = null === (JI = /rgba?\(([^)]*)\)/.exec(II.backgroundColor)) || void 0 === JI ? void 0 : JI[1].split(/[\s,/]+/).filter(Boolean)[3];
        return "transparent" === II.backgroundColor || void 0 !== iI && Number(iI) < nI
      }(getComputedStyle(II, JI))))
    }

    function FI(II) {
      let {
        flight: JI,
        count: iI,
        total: rI,
        endAfterMs: mI = KI,
        takeHeld: EI,
        onDone: gI
      } = II;
      const wI = (0, pI.useRef)([]),
        MI = (0, pI.useRef)(gI);
      MI.current = gI;
      const xI = (0, pI.useRef)(EI);
      xI.current = EI;
      const kI = (0, pI.useRef)(null);
      return (0, pI.useEffect)((() => {
        if (null === JI) return;
        const {
          landing: II,
          fromX: pI,
          fromY: EI
        } = JI, gI = II.getBoundingClientRect(), uI = gI.left + gI.width / 2, eI = gI.top + gI.height / 2, PI = null === kI.current;
        kI.current ??= xI.current();
        const DI = kI.current > 0 ? kI.current : rI,
          LI = Math.floor(DI / iI);
        let HI, qI = DI;
        XI.g.addInFlight(XI.d, PI ? DI - kI.current : DI);
        const KI = wI.current.slice(0, iI).map(((JI, rI) => {
          const gI = (120 * rI / Math.max(1, iI - 1) - 150) * Math.PI / 180,
            wI = 70 + 37 * rI % 41,
            xI = pI + Math.cos(gI) * wI,
            kI = EI + Math.sin(gI) * wI,
            PI = rI === iI - 1,
            DI = JI.animate([{
              transform: `translate(${pI}px, ${EI}px) scale(0.6)`,
              opacity: 0,
              easing: "ease-out"
            }, {
              transform: `translate(${xI}px, ${kI}px) scale(1.15)`,
              opacity: 1,
              offset: .18,
              easing: "ease-out"
            }, {
              transform: `translate(${xI}px, ${kI+4}px) scale(1)`,
              opacity: 1,
              offset: .4,
              easing: "cubic-bezier(0.55, 0, 1, 0.45)"
            }, {
              transform: `translate(${uI}px, ${eI}px) scale(0.55)`,
              opacity: 1
            }], {
              duration: hI,
              delay: iI > 1 ? ZI * rI / (iI - 1) : 0,
              fill: "both"
            });
          return DI.onfinish = () => {
            JI.style.visibility = "hidden";
            const pI = PI ? qI : LI;
            qI -= pI, XI.g.addInFlight(XI.d, -pI), II.animate([{
              scale: PI ? "1.22" : "1.12"
            }, {
              scale: "1"
            }], {
              duration: PI ? 380 : 140,
              easing: "ease-out"
            }), yI(PI ? "rpgHandleCoins1" : "pickUp", PI ? .45 : .3, PI ? 1 : 1 + .5 * rI / Math.max(1, iI - 1)), PI && (HI = setTimeout((() => {
              MI.current()
            }), mI))
          }, DI
        }));
        return () => {
          clearTimeout(HI);
          for (const II of KI) II.onfinish = null, II.cancel();
          XI.g.addInFlight(XI.d, -qI)
        }
      }), [JI, iI, rI, mI]), (0, HI.jsx)(HI.Fragment, {
        children: Array.from({
          length: iI
        }, ((II, JI) => (0, HI.jsx)("div", {
          ref: II => {
            wI.current[JI] = II
          },
          className: "GemsBoughtFlyingGem",
          children: (0, HI.jsx)(uI.f, {})
        }, JI)))
      })
    }
    var NI = iI(4871);
    const AI = 2600,
      VI = 1900,
      bI = 260,
      WI = 600,
      GI = 600,
      jI = 600,
      oI = new Set(["Escape", "Enter", " "]),
      fI = 240,
      sI = 250,
      tI = 580,
      SI = 920,
      TI = 1200,
      dI = [
        [-90, 1],
        [-150, .9],
        [-30, .9],
        [-120, 1],
        [-60, 1],
        [180, .85],
        [0, .85],
        [-165, .95],
        [-15, .95],
        [-105, .6],
        [-75, .6],
        [-135, .7],
        [-45, .7],
        [165, .8],
        [15, .8],
        [-90, .5]
      ],
      aI = [{
        shards: 6,
        reach: .8,
        stampFrom: 1.4,
        sting: "exp_levelup",
        big: !1,
        walletGems: 5
      }, {
        shards: 8,
        reach: .9,
        stampFrom: 1.4,
        sting: "exp_levelup",
        big: !1,
        walletGems: 6
      }, {
        shards: 10,
        reach: 1,
        stampFrom: 1.6,
        sting: "trumpetFlare",
        big: !1,
        walletGems: 7
      }, {
        shards: 12,
        reach: 1,
        stampFrom: 1.6,
        sting: "trumpetFlare",
        big: !1,
        walletGems: 8
      }, {
        shards: 14,
        reach: 1.15,
        stampFrom: 1.8,
        sting: "trumpetFlare",
        big: !0,
        walletGems: 9
      }, {
        shards: 16,
        reach: 1.15,
        stampFrom: 1.8,
        sting: "trumpetFlare",
        big: !0,
        walletGems: 10
      }];

    function OI(II) {
      var JI;
      let {
        bought: iI
      } = II;
      const {
        t: rI
      } = (0, EI.D)(), [DI, LI] = (0, pI.useState)("load"), [hI, ZI] = (0, pI.useState)(null), [KI, nI] = (0, pI.useState)(!1), [CI] = (0, pI.useState)(gI.b), OI = (0, pI.useRef)(null), YI = (0, pI.useRef)(null), RI = (0, pI.useRef)(DI);
      RI.current = DI;
      const QI = null !== (JI = aI[iI.tier]) && void 0 !== JI ? JI : aI[0],
        UI = kI.b[iI.tier],
        lI = iI.bonus > 0 && null !== iI.bonusTrack,
        [vI, zI] = (0, pI.useState)(CI);
      (0, eI.d)(vI ? "unseen" : null), (0, pI.useEffect)((() => {
        const II = setTimeout((() => {
          zI(!0)
        }), sI + 100);
        return () => {
          clearTimeout(II)
        }
      }), []);
      const BI = !CI && void 0 !== iI.heldInWallet,
        IJ = (0, pI.useRef)(null),
        [JJ, iJ] = (0, pI.useState)(!1);

      function pJ() {
        var II;
        let JI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ("show" !== RI.current) return;
        const iI = BI ? function() {
          for (const II of XI.g.getLandings(XI.d))
            if (cI(II)) return II;
          return null
        }() : null;
        if (BI && null === iI && null === IJ.current && !JI) return nI(!0), void setTimeout((() => {
          EJ.current(!0)
        }));
        const pI = null !== iI && void 0 !== iI ? iI : BI ? IJ.current : null,
          rI = null === (II = OI.current) || void 0 === II ? void 0 : II.getBoundingClientRect();
        null !== pI && void 0 !== rI ? (iJ(null === iI), ZI({
          landing: pI,
          fromX: rI.left + rI.width / 2,
          fromY: rI.top + rI.height / 2
        }), LI("fly")) : LI("exit")
      }

      function rJ() {
        const II = YI.current;
        "fly" === RI.current ? (0, PI.i)(iI) : "show" === RI.current && null !== II && performance.now() - II >= jI && pJ()
      }
      const mJ = (0, pI.useRef)(rJ);
      mJ.current = rJ;
      const EJ = (0, pI.useRef)(pJ);
      EJ.current = pJ, (0, pI.useEffect)((() => {
        const II = document.activeElement;
        II instanceof HTMLElement && !II.matches("input, textarea, [contenteditable]") && II.blur();
        const JI = II => {
          (oI.has(II.key) || "Tab" === II.key) && (II.preventDefault(), II.stopImmediatePropagation(), oI.has(II.key) && !II.repeat && mJ.current())
        };
        return window.addEventListener("keydown", JI, {
          capture: !0
        }), () => {
          window.removeEventListener("keydown", JI, {
            capture: !0
          })
        }
      }), []);
      const [gJ, wJ] = (0, pI.useState)(!1);
      (0, pI.useEffect)((() => {
        let II = !0;
        const JI = () => {
            II && wJ(!0)
          },
          iI = setTimeout(JI, GI),
          pI = OI.current;
        pI && pI.decode().then(JI, JI);
        for (const rI of NI.b) wI.soundManager.preload(rI);
        return () => {
          II = !1, clearTimeout(iI)
        }
      }), []), (0, pI.useEffect)((() => {
        gJ && vI && LI((II => "load" === II ? "show" : II))
      }), [gJ, vI]), (0, pI.useEffect)((() => {
        if ("show" === DI) {
          YI.current = performance.now();
          const II = [setTimeout((() => {
            yI(QI.sting, .7)
          }), fI), setTimeout((() => {
            yI("exp_collect", .4)
          }), tI), setTimeout((() => {
            nI(!0)
          }), TI), setTimeout((() => {
            lI && yI("harp_pling", .35)
          }), SI), setTimeout((() => {
            BI && EJ.current()
          }), VI), setTimeout((() => {
            LI("exit")
          }), AI)];
          return () => {
            for (const JI of II) clearTimeout(JI)
          }
        }
        if ("exit" === DI) {
          const II = setTimeout((() => {
            (0, PI.i)(iI)
          }), CI ? 0 : bI);
          return () => {
            clearTimeout(II)
          }
        }
      }), [DI, QI, lI, iI, CI, BI]);
      const MJ = iI.amount + iI.bonus;
      return (0, HI.jsx)(MI.c, {
        className: "GemsBoughtScreen",
        close: rJ,
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "gemsBought",
        closeOnPressBackground: !1,
        escDoesExit: !1,
        children: (0, HI.jsxs)("div", {
          className: mI()("GemsBought", `GemsBought_${DI}`, `GemsBought_tier${iI.tier}`, {
            GemsBoughtBig: QI.big,
            GemsBoughtOwnWallet: JJ
          }),
          style: {
            "--reachScale": QI.reach,
            "--stampFrom": QI.stampFrom
          },
          role: "dialog",
          "aria-modal": "true",
          "aria-label": rI("gemsBought:label", {
            amount: MJ.toLocaleString()
          }),
          children: [(0, HI.jsx)("div", {
            className: "GemsBoughtBackdrop",
            onAnimationEnd: II => {
              II.target === II.currentTarget && zI(!0)
            }
          }), (0, HI.jsxs)("div", {
            className: "GemsBoughtStage",
            children: [(0, HI.jsx)("div", {
              className: "GemsBoughtRays"
            }), (0, HI.jsx)("div", {
              className: "GemsBoughtGlow"
            }), (0, HI.jsx)("div", {
              className: "GemsBoughtRing"
            }), QI.big && (0, HI.jsx)("div", {
              className: "GemsBoughtRing GemsBoughtRingSecond"
            }), (0, HI.jsx)("div", {
              className: "GemsBoughtShards",
              children: dI.slice(0, QI.shards).map(((II, JI) => {
                let [iI, pI] = II;
                return (0, HI.jsx)("div", {
                  className: "GemsBoughtShard",
                  style: {
                    "--angle": `${iI}deg`,
                    "--reach": pI,
                    "--delay": JI % 4 * 25 + "ms"
                  },
                  children: (0, HI.jsx)(uI.f, {})
                }, JI)
              }))
            }), (0, HI.jsx)("div", {
              className: "GemsBoughtPileDrop",
              children: (0, HI.jsx)("img", {
                ref: OI,
                className: "GemsBoughtPile",
                src: UI,
                alt: "",
                draggable: !1
              })
            })]
          }), (0, HI.jsxs)("div", {
            className: "GemsBoughtText",
            children: [(0, HI.jsx)("div", {
              className: "GemsBoughtTitle SmallTextBold",
              children: rI("gemsBought:title")
            }), (0, HI.jsxs)("div", {
              className: "GemsBoughtAmount",
              children: [(0, HI.jsx)("div", {
                className: "GemsBoughtAmountFlash"
              }), (0, HI.jsx)(uI.f, {}), (0, HI.jsx)("span", {
                children: iI.amount.toLocaleString()
              })]
            }), (0, HI.jsx)("div", {
              className: "GemsBoughtName SmallTextBold",
              children: rI("gemsBought:superGems")
            }), lI && (0, HI.jsx)("div", {
              className: "GemsBoughtBonus",
              children: (0, HI.jsx)(xI.e, {
                track: iI.bonusTrack,
                compact: !0,
                kicker: rI("seasonPass:title"),
                name: rI("superGemBonuses:bonus", {
                  bonus: iI.bonus.toLocaleString()
                })
              })
            })]
          }), BI && (KI || null !== hI) && (0, HI.jsxs)(HI.Fragment, {
            children: [(0, HI.jsx)(qI, {
              ref: IJ,
              counting: JJ
            }), (0, HI.jsx)(FI, {
              flight: hI,
              count: QI.walletGems,
              total: MJ,
              endAfterMs: JJ ? WI : void 0,
              takeHeld: () => (0, PI.I)(iI),
              onDone: () => {
                JJ ? LI("exit") : (0, PI.i)(iI)
              }
            })]
          }), (0, HI.jsx)("button", {
            type: "button",
            className: "GemsBoughtTap",
            "data-pad-default-focus": !0,
            "aria-label": rI("gemsBought:tapToContinue"),
            onClick: rJ
          })]
        })
      })
    }
  },
  38404: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI
    });
    var pI = iI(3445);

    function rI(II) {
      return II === (0, pI.h)().pG ? (0, pI.h)().rG : II
    }
  },
  38398: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      soundManager: () => FI,
      soundVolumes: () => cI
    });
    var pI = iI(12961),
      rI = iI(955),
      mI = iI(7927),
      EI = iI(12952),
      gI = iI(38402),
      wI = iI(38469),
      MI = iI(38404),
      uI = iI(485),
      xI = iI.n(uI),
      kI = iI(3445),
      eI = iI(38461),
      PI = iI(19),
      DI = iI(12),
      LI = iI(38413),
      XI = iI(38419),
      HI = iI(38428),
      qI = iI(38432),
      hI = iI(38443),
      ZI = iI(38449),
      KI = iI(38453);
    const yI = new Set(["note"]),
      cI = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const nI = {
      stop: () => nI,
      fade: () => nI,
      rate: () => nI,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => nI,
      setPannerAttr: () => nI,
      setPosition: () => nI,
      setMuffle: () => nI
    };
    class CI {
      constructor(II, JI) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new wI.g, this._volumeMultiplier.setMultiplierType("globalVolume", JI), this._howl = (0, gI.countDecodesAs)(new mI.Howl({
          src: [...(0, pI.w)(II).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JI = this._howl.play(EI.c);
        II && this._howl.loop(!0, JI);
        let iI = 1;
        (0, EI.g)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), JI);
        const pI = {
          stop: () => {
            var II;
            return null === (II = this.liveHowl()) || void 0 === II || II.stop(JI), pI
          },
          fade: (II, iI, rI) => {
            var mI;
            return null === (mI = this.liveHowl()) || void 0 === mI || mI.fade(II, iI, rI, JI), pI
          },
          rate: II => {
            var iI;
            return null === (iI = this.liveHowl()) || void 0 === iI || iI.rate(II, JI), pI
          },
          stopsAtOnce: () => this._howl.playing(JI) && !this._howl._playLock,
          isAlive: () => {
            const II = this._howl._soundById(JI);
            return !this._loadFailed && !!II && !II._ended
          },
          getDurationMs: () => this._howl._soundById(JI) ? 1e3 * this._howl.duration(JI) / this._howl.rate(JI) : 0,
          getVolume: () => iI * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => iI,
          setRelativeVolume: II => {
            if (II > 1) throw new Error("Volume should be <= 1");
            iI = DI.d.get("soundOnFromAd") ? II : 0;
            const rI = this.liveHowl();
            return rI && (0, EI.g)(rI, Math.min(1, iI * this._volumeMultiplier.getTotalMultipliedVal()), JI), pI
          },
          setPannerAttr: II => {
            let {
              coneInnerAngle: iI,
              coneOuterAngle: rI = 360,
              coneOuterGain: mI,
              distanceModel: EI,
              maxDistance: gI,
              panningModel: wI,
              refDistance: MI,
              rolloffFactor: uI
            } = II;
            return this._setPannerAttr({
              id: JI,
              coneInnerAngle: iI,
              coneOuterAngle: rI,
              coneOuterGain: mI,
              distanceModel: EI,
              maxDistance: gI,
              panningModel: wI,
              refDistance: MI,
              rolloffFactor: uI
            }), pI
          },
          setPosition: II => {
            var iI;
            return null === (iI = this.liveHowl()) || void 0 === iI || iI.pos(II[2], II[1], II[0], JI), pI
          },
          setMuffle: II => {
            const iI = this.liveHowl();
            return iI && (0, KI.b)(iI, JI, II), pI
          }
        };
        return pI
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, EI.h)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(II) {
        this._volumeMultiplier.setMultiplierType("globalVolume", II), this._howl.volume(II)
      }
      _setPannerAttr(II) {
        let {
          id: JI,
          coneInnerAngle: iI = 360,
          coneOuterAngle: pI = 360,
          coneOuterGain: rI = 0,
          distanceModel: mI = "inverse",
          maxDistance: EI = 1e3,
          panningModel: gI = "HRTF",
          refDistance: wI = eI.h,
          rolloffFactor: MI = 1
        } = II;
        const uI = this.liveHowl();
        if (null === uI) return;
        uI.pannerAttr({
          coneOuterAngle: pI
        }, JI);
        const xI = {
          coneInnerAngle: iI,
          coneOuterAngle: pI,
          coneOuterGain: rI,
          distanceModel: mI,
          maxDistance: EI,
          panningModel: gI,
          refDistance: wI,
          rolloffFactor: MI
        };
        uI.pannerAttr(xI, JI)
      }
    }
    const FI = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new LI.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, PI.p.subscribe("appManagerUpdated|soundVolume", (II => {
          const JI = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const iI of JI) iI.setGlobalVolume(II)
        }))
      }
      play(II, JI) {
        var iI;
        let mI, EI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (iI = (0, kI.h)()) || void 0 === iI ? void 0 : iI.rG,
          gI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : eI.e,
          wI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : eI.h,
          uI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var PI;
        (0, kI.h)() ? mI = !!Array.isArray(EI) || (0, MI.c)(EI) !== (null === (PI = (0, kI.h)()) || void 0 === PI ? void 0 : PI.rG): mI = !1;
        const DI = (0, pI.l)(II),
          XI = this.loadSound(mI ? this.spatialSounds : this.stereoSounds, II);
        if (!mI) {
          const II = XI.play(uI);
          return II.setRelativeVolume(JI), II
        }
        const HI = (0, kI.h)(),
          qI = Array.isArray(EI) ? EI : HI.nC.wZ(EI),
          hI = HI.nC.wZ(HI.rG);
        if (!qI || xI().sqrDist(qI, hI) > gI * gI) return nI;
        let KI;
        if (!uI) {
          if (!this.spatialVoices.admit({
              group: yI.has(DI) ? null : (0, LI.l)(II),
              loudness: (0, LI.h)(JI, xI().Ru(qI, hI), wI),
              startMs: performance.now(),
              getDurationMs: () => {
                var II, JI;
                return null !== (II = null === (JI = KI) || void 0 === JI ? void 0 : JI.getDurationMs()) && void 0 !== II ? II : 0
              },
              isAlive: () => {
                var II, JI;
                return null !== (II = null === (JI = KI) || void 0 === JI ? void 0 : JI.isAlive()) && void 0 !== II && II
              },
              canStop: () => {
                var II, JI;
                return null !== (II = null === (JI = KI) || void 0 === JI ? void 0 : JI.stopsAtOnce()) && void 0 !== II && II
              },
              stop: () => {
                var II;
                null === (II = KI) || void 0 === II || II.stop()
              }
            })) return nI
        }
        return KI = XI.play(uI), KI.setRelativeVolume(JI), KI.setPannerAttr({
          refDistance: wI
        }), KI.setPosition([qI[0], qI[1] + rI.g.ue * rI.g.playerEyeToHeightRatio, qI[2]]), !uI && (0, ZI.g)() && (0, ZI.e)(DI, II, qI[0] - hI[0], qI[2] - hI[2]), KI
      }
      preload(II) {
        const JI = (0, pI.q)(II) ? [II] : (0, pI.z)(II);
        if (0 === JI.length) throw new Error(`Invalid sound name ${II} (no sound has it or starts with it)`);
        for (const iI of JI) this.loadSound(this.stereoSounds, iI)
      }
      preloadAtIdle(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qI.c;
        const iI = II.filter((II => !this.idlePreloads.has(II)));
        for (const rI of iI) this.idlePreloads.add(rI);
        const pI = this.idlePreloadGeneration;
        (0, HI.e)(iI, {
          ...JI,
          lJ: () => pI !== this.idlePreloadGeneration,
          fetchFile: II => {
            this.idlePreloads.delete(II);
            try {
              return this.preload(II), Promise.resolve()
            } catch (JI) {
              return Promise.reject(JI)
            }
          }
        })
      }
      loadSound(II, JI) {
        const iI = II[JI];
        if (iI) return iI;
        const rI = this.makeSound(II, JI);
        for (const EI of null !== (mI = (0, pI.u)(JI)) && void 0 !== mI ? mI : []) {
          var mI;
          II[EI] || this.makeSound(II, EI)
        }
        return rI
      }
      makeSound(II, JI) {
        (0, qI.f)(JI);
        const iI = new CI(JI, DI.d.get("soundVolume"));
        return II[JI] = iI, iI
      }
      freeSoundsAfterGame() {
        (0, hI.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const II of [this.stereoSounds, this.spatialSounds])
          for (const [JI, iI] of Object.entries(II)) !XI.b.has((0, pI.l)(JI)) && iI.loaded() && (iI.unloadOnceIdle(), delete II[JI])
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);