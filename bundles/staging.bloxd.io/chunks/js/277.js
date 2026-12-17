export const id = 277;
export const ids = [277, 278];
export const modules = {
  38927: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      GemsBought: () => mU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(1527),
      KU = eU(4880),
      TU = eU(38931),
      wU = eU(7146),
      qU = eU(4297),
      uU = eU(5134),
      AU = eU(3321),
      lU = eU(6209),
      JU = eU(4828),
      WU = eU(4710),
      aU = eU(4702),
      zU = eU(4714),
      fU = eU(1435);
    const tU = (0, nU.forwardRef)((function(UU, jU) {
        var eU, nU;
        let {
          counting: FU
        } = UU;
        const OU = null !== (eU = null === (nU = (0, WU.j)(aU.premiumCurrencyWalletStore, !1).data) || void 0 === nU ? void 0 : nU.balance) && void 0 !== eU ? eU : null,
          pU = (0, zU.n)(zU.e, null !== OU && void 0 !== OU ? OU : 0, FU);
        return (0, fU.jsx)("div", {
          ref: jU,
          className: "GemsBoughtWallet",
          children: (0, fU.jsx)(qU.f, {
            className: "PremiumCurrencyAmountBalance",
            amount: null === OU ? null : pU
          })
        })
      })),
      HU = 520,
      DU = 220,
      RU = 100;

    function LU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      try {
        const nU = TU.soundManager.play(UU, jU);
        1 !== eU && nU.rate(eU)
      } catch (nU) {
        console.warn("[gems-bought] a sound failed to play", nU)
      }
    }

    function SU(UU) {
      const jU = UU.getBoundingClientRect();
      if (0 === jU.width || 0 === jU.height) return !1;
      for (const eU of document.elementsFromPoint(jU.left + jU.width / 2, jU.top + jU.height / 2))
        if (null === eU.closest(".GemsBoughtScreen")) {
          if (UU.contains(eU)) return !0;
          if (!NU(eU)) return !1
        } return !1
    }
    const cU = .9;

    function NU(UU) {
      return !(UU instanceof HTMLImageElement || UU instanceof HTMLCanvasElement || UU instanceof HTMLVideoElement || UU instanceof HTMLIFrameElement || UU instanceof SVGElement) && [null, "::before", "::after"].every((jU => function(UU) {
        var jU;
        if ("none" !== UU.backgroundImage) return !1;
        const eU = null === (jU = /rgba?\(([^)]*)\)/.exec(UU.backgroundColor)) || void 0 === jU ? void 0 : jU[1].split(/[\s,/]+/).filter(Boolean)[3];
        return "transparent" === UU.backgroundColor || void 0 !== eU && Number(eU) < cU
      }(getComputedStyle(UU, jU))))
    }

    function XU(UU) {
      let {
        flight: jU,
        count: eU,
        total: FU,
        endAfterMs: OU = RU,
        takeHeld: pU,
        onDone: KU
      } = UU;
      const TU = (0, nU.useRef)([]),
        wU = (0, nU.useRef)(KU);
      wU.current = KU;
      const uU = (0, nU.useRef)(pU);
      uU.current = pU;
      const AU = (0, nU.useRef)(null);
      return (0, nU.useEffect)((() => {
        if (null === jU) return;
        const {
          landing: UU,
          fromX: nU,
          fromY: pU
        } = jU, KU = UU.getBoundingClientRect(), qU = KU.left + KU.width / 2, lU = KU.top + KU.height / 2, JU = null === AU.current;
        AU.current ??= uU.current();
        const WU = AU.current > 0 ? AU.current : FU,
          aU = Math.floor(WU / eU);
        let fU, tU = WU;
        zU.g.addInFlight(zU.e, JU ? WU - AU.current : WU);
        const RU = TU.current.slice(0, eU).map(((jU, FU) => {
          const KU = (120 * FU / Math.max(1, eU - 1) - 150) * Math.PI / 180,
            TU = 70 + 37 * FU % 41,
            uU = nU + Math.cos(KU) * TU,
            AU = pU + Math.sin(KU) * TU,
            JU = FU === eU - 1,
            WU = jU.animate([{
              transform: `translate(${nU}px, ${pU}px) scale(0.6)`,
              opacity: 0,
              easing: "ease-out"
            }, {
              transform: `translate(${uU}px, ${AU}px) scale(1.15)`,
              opacity: 1,
              offset: .18,
              easing: "ease-out"
            }, {
              transform: `translate(${uU}px, ${AU+4}px) scale(1)`,
              opacity: 1,
              offset: .4,
              easing: "cubic-bezier(0.55, 0, 1, 0.45)"
            }, {
              transform: `translate(${qU}px, ${lU}px) scale(0.55)`,
              opacity: 1
            }], {
              duration: HU,
              delay: eU > 1 ? DU * FU / (eU - 1) : 0,
              fill: "both"
            });
          return WU.onfinish = () => {
            jU.style.visibility = "hidden";
            const nU = JU ? tU : aU;
            tU -= nU, zU.g.addInFlight(zU.e, -nU), UU.animate([{
              scale: JU ? "1.22" : "1.12"
            }, {
              scale: "1"
            }], {
              duration: JU ? 380 : 140,
              easing: "ease-out"
            }), LU(JU ? "rpgHandleCoins1" : "pickUp", JU ? .45 : .3, JU ? 1 : 1 + .5 * FU / Math.max(1, eU - 1)), JU && (fU = setTimeout((() => {
              wU.current()
            }), OU))
          }, WU
        }));
        return () => {
          clearTimeout(fU);
          for (const UU of RU) UU.onfinish = null, UU.cancel();
          zU.g.addInFlight(zU.e, -tU)
        }
      }), [jU, eU, FU, OU]), (0, fU.jsx)(fU.Fragment, {
        children: Array.from({
          length: eU
        }, ((UU, jU) => (0, fU.jsx)("div", {
          ref: UU => {
            TU.current[jU] = UU
          },
          className: "GemsBoughtFlyingGem",
          children: (0, fU.jsx)(qU.h, {})
        }, jU)))
      })
    }
    var oU = eU(4820);
    const EU = 2600,
      BU = 1900,
      ZU = 260,
      rU = 600,
      YU = 600,
      IU = 600,
      GU = new Set(["Escape", "Enter", " "]),
      hU = 240,
      VU = 250,
      yU = 580,
      iU = 920,
      gU = 1200,
      QU = [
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
      CU = [{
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

    function mU(UU) {
      var jU;
      let {
        bought: eU
      } = UU;
      const {
        t: FU
      } = (0, pU.P)(), [WU, aU] = (0, nU.useState)("load"), [HU, DU] = (0, nU.useState)(null), [RU, cU] = (0, nU.useState)(!1), [NU] = (0, nU.useState)(KU.b), mU = (0, nU.useRef)(null), kU = (0, nU.useRef)(null), sU = (0, nU.useRef)(WU);
      sU.current = WU;
      const bU = null !== (jU = CU[eU.tier]) && void 0 !== jU ? jU : CU[0],
        MU = AU.e[eU.tier],
        xU = eU.bonus > 0 && null !== eU.bonusTrack,
        [vU, PU] = (0, nU.useState)(NU);
      (0, lU.g)(vU ? "unseen" : null), (0, nU.useEffect)((() => {
        const UU = setTimeout((() => {
          PU(!0)
        }), VU + 100);
        return () => {
          clearTimeout(UU)
        }
      }), []);
      const dU = !NU && void 0 !== eU.heldInWallet,
        Uj = (0, nU.useRef)(null),
        [jj, ej] = (0, nU.useState)(!1);

      function nj() {
        var UU;
        let jU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ("show" !== sU.current) return;
        const eU = dU ? function() {
          for (const UU of zU.g.getLandings(zU.e))
            if (SU(UU)) return UU;
          return null
        }() : null;
        if (dU && null === eU && null === Uj.current && !jU) return cU(!0), void setTimeout((() => {
          pj.current(!0)
        }));
        const nU = null !== eU && void 0 !== eU ? eU : dU ? Uj.current : null,
          FU = null === (UU = mU.current) || void 0 === UU ? void 0 : UU.getBoundingClientRect();
        null !== nU && void 0 !== FU ? (ej(null === eU), DU({
          landing: nU,
          fromX: FU.left + FU.width / 2,
          fromY: FU.top + FU.height / 2
        }), aU("fly")) : aU("exit")
      }

      function Fj() {
        const UU = kU.current;
        "fly" === sU.current ? (0, JU.f)(eU) : "show" === sU.current && null !== UU && performance.now() - UU >= IU && nj()
      }
      const Oj = (0, nU.useRef)(Fj);
      Oj.current = Fj;
      const pj = (0, nU.useRef)(nj);
      pj.current = nj, (0, nU.useEffect)((() => {
        const UU = document.activeElement;
        UU instanceof HTMLElement && !UU.matches("input, textarea, [contenteditable]") && UU.blur();
        const jU = UU => {
          (GU.has(UU.key) || "Tab" === UU.key) && (UU.preventDefault(), UU.stopImmediatePropagation(), GU.has(UU.key) && !UU.repeat && Oj.current())
        };
        return window.addEventListener("keydown", jU, {
          capture: !0
        }), () => {
          window.removeEventListener("keydown", jU, {
            capture: !0
          })
        }
      }), []);
      const [Kj, Tj] = (0, nU.useState)(!1);
      (0, nU.useEffect)((() => {
        let UU = !0;
        const jU = () => {
            UU && Tj(!0)
          },
          eU = setTimeout(jU, YU),
          nU = mU.current;
        nU && nU.decode().then(jU, jU);
        for (const FU of oU.d) TU.soundManager.preload(FU);
        return () => {
          UU = !1, clearTimeout(eU)
        }
      }), []), (0, nU.useEffect)((() => {
        Kj && vU && aU((UU => "load" === UU ? "show" : UU))
      }), [Kj, vU]), (0, nU.useEffect)((() => {
        if ("show" === WU) {
          kU.current = performance.now();
          const UU = [setTimeout((() => {
            LU(bU.sting, .7)
          }), hU), setTimeout((() => {
            LU("exp_collect", .4)
          }), yU), setTimeout((() => {
            cU(!0)
          }), gU), setTimeout((() => {
            xU && LU("harp_pling", .35)
          }), iU), setTimeout((() => {
            dU && pj.current()
          }), BU), setTimeout((() => {
            aU("exit")
          }), EU)];
          return () => {
            for (const jU of UU) clearTimeout(jU)
          }
        }
        if ("exit" === WU) {
          const UU = setTimeout((() => {
            (0, JU.f)(eU)
          }), NU ? 0 : ZU);
          return () => {
            clearTimeout(UU)
          }
        }
      }), [WU, bU, xU, eU, NU, dU]);
      const wj = eU.amount + eU.bonus;
      return (0, fU.jsx)(wU.d, {
        className: "GemsBoughtScreen",
        close: Fj,
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "gemsBought",
        closeOnPressBackground: !1,
        escDoesExit: !1,
        children: (0, fU.jsxs)("div", {
          className: OU()("GemsBought", `GemsBought_${WU}`, `GemsBought_tier${eU.tier}`, {
            GemsBoughtBig: bU.big,
            GemsBoughtOwnWallet: jj
          }),
          style: {
            "--reachScale": bU.reach,
            "--stampFrom": bU.stampFrom
          },
          role: "dialog",
          "aria-modal": "true",
          "aria-label": FU("gemsBought:label", {
            amount: wj.toLocaleString()
          }),
          children: [(0, fU.jsx)("div", {
            className: "GemsBoughtBackdrop",
            onAnimationEnd: UU => {
              UU.target === UU.currentTarget && PU(!0)
            }
          }), (0, fU.jsxs)("div", {
            className: "GemsBoughtStage",
            children: [(0, fU.jsx)("div", {
              className: "GemsBoughtRays"
            }), (0, fU.jsx)("div", {
              className: "GemsBoughtGlow"
            }), (0, fU.jsx)("div", {
              className: "GemsBoughtRing"
            }), bU.big && (0, fU.jsx)("div", {
              className: "GemsBoughtRing GemsBoughtRingSecond"
            }), (0, fU.jsx)("div", {
              className: "GemsBoughtShards",
              children: QU.slice(0, bU.shards).map(((UU, jU) => {
                let [eU, nU] = UU;
                return (0, fU.jsx)("div", {
                  className: "GemsBoughtShard",
                  style: {
                    "--angle": `${eU}deg`,
                    "--reach": nU,
                    "--delay": jU % 4 * 25 + "ms"
                  },
                  children: (0, fU.jsx)(qU.h, {})
                }, jU)
              }))
            }), (0, fU.jsx)("div", {
              className: "GemsBoughtPileDrop",
              children: (0, fU.jsx)("img", {
                ref: mU,
                className: "GemsBoughtPile",
                src: MU,
                alt: "",
                draggable: !1
              })
            })]
          }), (0, fU.jsxs)("div", {
            className: "GemsBoughtText",
            children: [(0, fU.jsx)("div", {
              className: "GemsBoughtTitle SmallTextBold",
              children: FU("gemsBought:title")
            }), (0, fU.jsxs)("div", {
              className: "GemsBoughtAmount",
              children: [(0, fU.jsx)("div", {
                className: "GemsBoughtAmountFlash"
              }), (0, fU.jsx)(qU.h, {}), (0, fU.jsx)("span", {
                children: eU.amount.toLocaleString()
              })]
            }), (0, fU.jsx)("div", {
              className: "GemsBoughtName SmallTextBold",
              children: FU("gemsBought:superGems")
            }), xU && (0, fU.jsx)("div", {
              className: "GemsBoughtBonus",
              children: (0, fU.jsx)(uU.b, {
                track: eU.bonusTrack,
                compact: !0,
                kicker: FU("seasonPass:title"),
                name: FU("superGemBonuses:bonus", {
                  bonus: eU.bonus.toLocaleString()
                })
              })
            })]
          }), dU && (RU || null !== HU) && (0, fU.jsxs)(fU.Fragment, {
            children: [(0, fU.jsx)(tU, {
              ref: Uj,
              counting: jj
            }), (0, fU.jsx)(XU, {
              flight: HU,
              count: bU.walletGems,
              total: wj,
              endAfterMs: jj ? rU : void 0,
              takeHeld: () => (0, JU.z)(eU),
              onDone: () => {
                jj ? aU("exit") : (0, JU.f)(eU)
              }
            })]
          }), (0, fU.jsx)("button", {
            type: "button",
            className: "GemsBoughtTap",
            "data-pad-default-focus": !0,
            "aria-label": FU("gemsBought:tapToContinue"),
            onClick: Fj
          })]
        })
      })
    }
  },
  38943: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU
    });
    var nU = eU(3454);

    function FU(UU) {
      return UU === (0, nU.h)().WG ? (0, nU.h)().rG : UU
    }
  },
  38931: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      soundManager: () => XU,
      soundVolumes: () => SU
    });
    var nU = eU(13544),
      FU = eU(938),
      OU = eU(8051),
      pU = eU(13538),
      KU = eU(38939),
      TU = eU(38993),
      wU = eU(38943),
      qU = eU(486),
      uU = eU.n(qU),
      AU = eU(3454),
      lU = eU(38984),
      JU = eU(22),
      WU = eU(15),
      aU = eU(38947),
      zU = eU(38949),
      fU = eU(38957),
      tU = eU(38959),
      HU = eU(38969),
      DU = eU(38974),
      RU = eU(38980);
    const LU = new Set(["note"]),
      SU = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const cU = {
      stop: () => cU,
      fade: () => cU,
      rate: () => cU,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => cU,
      setPannerAttr: () => cU,
      setPosition: () => cU,
      setMuffle: () => cU
    };
    class NU {
      constructor(UU, jU) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new TU.e, this._volumeMultiplier.setMultiplierType("globalVolume", jU), this._howl = (0, KU.countDecodesAs)(new OU.Howl({
          src: [...(0, nU.r)(UU).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jU = this._howl.play(pU.b);
        UU && this._howl.loop(!0, jU);
        let eU = 1;
        (0, pU.c)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), jU);
        const nU = {
          stop: () => {
            var UU;
            return null === (UU = this.liveHowl()) || void 0 === UU || UU.stop(jU), nU
          },
          fade: (UU, eU, FU) => {
            var OU;
            return null === (OU = this.liveHowl()) || void 0 === OU || OU.fade(UU, eU, FU, jU), nU
          },
          rate: UU => {
            var eU;
            return null === (eU = this.liveHowl()) || void 0 === eU || eU.rate(UU, jU), nU
          },
          stopsAtOnce: () => this._howl.playing(jU) && !this._howl._playLock,
          isAlive: () => {
            const UU = this._howl._soundById(jU);
            return !this._loadFailed && !!UU && !UU._ended
          },
          getDurationMs: () => this._howl._soundById(jU) ? 1e3 * this._howl.duration(jU) / this._howl.rate(jU) : 0,
          getVolume: () => eU * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => eU,
          setRelativeVolume: UU => {
            if (UU > 1) throw new Error("Volume should be <= 1");
            eU = WU.e.get("soundOnFromAd") ? UU : 0;
            const FU = this.liveHowl();
            return FU && (0, pU.c)(FU, Math.min(1, eU * this._volumeMultiplier.getTotalMultipliedVal()), jU), nU
          },
          setPannerAttr: UU => {
            let {
              coneInnerAngle: eU,
              coneOuterAngle: FU = 360,
              coneOuterGain: OU,
              distanceModel: pU,
              maxDistance: KU,
              panningModel: TU,
              refDistance: wU,
              rolloffFactor: qU
            } = UU;
            return this._setPannerAttr({
              id: jU,
              coneInnerAngle: eU,
              coneOuterAngle: FU,
              coneOuterGain: OU,
              distanceModel: pU,
              maxDistance: KU,
              panningModel: TU,
              refDistance: wU,
              rolloffFactor: qU
            }), nU
          },
          setPosition: UU => {
            var eU;
            return null === (eU = this.liveHowl()) || void 0 === eU || eU.pos(UU[2], UU[1], UU[0], jU), nU
          },
          setMuffle: UU => {
            const eU = this.liveHowl();
            return eU && (0, RU.c)(eU, jU, UU), nU
          }
        };
        return nU
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, pU.f)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(UU) {
        this._volumeMultiplier.setMultiplierType("globalVolume", UU), this._howl.volume(UU)
      }
      _setPannerAttr(UU) {
        let {
          id: jU,
          coneInnerAngle: eU = 360,
          coneOuterAngle: nU = 360,
          coneOuterGain: FU = 0,
          distanceModel: OU = "inverse",
          maxDistance: pU = 1e3,
          panningModel: KU = "HRTF",
          refDistance: TU = lU.e,
          rolloffFactor: wU = 1
        } = UU;
        const qU = this.liveHowl();
        if (null === qU) return;
        qU.pannerAttr({
          coneOuterAngle: nU
        }, jU);
        const uU = {
          coneInnerAngle: eU,
          coneOuterAngle: nU,
          coneOuterGain: FU,
          distanceModel: OU,
          maxDistance: pU,
          panningModel: KU,
          refDistance: TU,
          rolloffFactor: wU
        };
        qU.pannerAttr(uU, jU)
      }
    }
    const XU = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new aU.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, JU.m.subscribe("appManagerUpdated|soundVolume", (UU => {
          const jU = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const eU of jU) eU.setGlobalVolume(UU)
        }))
      }
      play(UU, jU) {
        var eU;
        let OU, pU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (eU = (0, AU.h)()) || void 0 === eU ? void 0 : eU.rG,
          KU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : lU.d,
          TU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : lU.e,
          qU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var JU;
        (0, AU.h)() ? OU = !!Array.isArray(pU) || (0, wU.b)(pU) !== (null === (JU = (0, AU.h)()) || void 0 === JU ? void 0 : JU.rG): OU = !1;
        const WU = (0, nU.j)(UU),
          zU = this.loadSound(OU ? this.spatialSounds : this.stereoSounds, UU);
        if (!OU) {
          const UU = zU.play(qU);
          return UU.setRelativeVolume(jU), UU
        }
        const fU = (0, AU.h)(),
          tU = Array.isArray(pU) ? pU : fU.OE.jR(pU),
          HU = fU.OE.jR(fU.rG);
        if (!tU || uU().sqrDist(tU, HU) > KU * KU) return cU;
        let RU;
        if (!qU) {
          if (!this.spatialVoices.admit({
              group: LU.has(WU) ? null : (0, aU.h)(UU),
              loudness: (0, aU.f)(jU, uU().Xq(tU, HU), TU),
              startMs: performance.now(),
              getDurationMs: () => {
                var UU, jU;
                return null !== (UU = null === (jU = RU) || void 0 === jU ? void 0 : jU.getDurationMs()) && void 0 !== UU ? UU : 0
              },
              isAlive: () => {
                var UU, jU;
                return null !== (UU = null === (jU = RU) || void 0 === jU ? void 0 : jU.isAlive()) && void 0 !== UU && UU
              },
              canStop: () => {
                var UU, jU;
                return null !== (UU = null === (jU = RU) || void 0 === jU ? void 0 : jU.stopsAtOnce()) && void 0 !== UU && UU
              },
              stop: () => {
                var UU;
                null === (UU = RU) || void 0 === UU || UU.stop()
              }
            })) return cU
        }
        return RU = zU.play(qU), RU.setRelativeVolume(jU), RU.setPannerAttr({
          refDistance: TU
        }), RU.setPosition([tU[0], tU[1] + FU.g.Tl * FU.g.playerEyeToHeightRatio, tU[2]]), !qU && (0, DU.m)() && (0, DU.i)(WU, UU, tU[0] - HU[0], tU[2] - HU[2]), RU
      }
      preload(UU) {
        const jU = (0, nU.m)(UU) ? [UU] : (0, nU.t)(UU);
        if (0 === jU.length) throw new Error(`Invalid sound name ${UU} (no sound has it or starts with it)`);
        for (const eU of jU) this.loadSound(this.stereoSounds, eU)
      }
      preloadAtIdle(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU.e;
        const eU = UU.filter((UU => !this.idlePreloads.has(UU)));
        for (const FU of eU) this.idlePreloads.add(FU);
        const nU = this.idlePreloadGeneration;
        (0, fU.b)(eU, {
          ...jU,
          ZU: () => nU !== this.idlePreloadGeneration,
          fetchFile: UU => {
            this.idlePreloads.delete(UU);
            try {
              return this.preload(UU), Promise.resolve()
            } catch (jU) {
              return Promise.reject(jU)
            }
          }
        })
      }
      loadSound(UU, jU) {
        const eU = UU[jU];
        if (eU) return eU;
        const FU = this.makeSound(UU, jU);
        for (const pU of null !== (OU = (0, nU.q)(jU)) && void 0 !== OU ? OU : []) {
          var OU;
          UU[pU] || this.makeSound(UU, pU)
        }
        return FU
      }
      makeSound(UU, jU) {
        (0, tU.i)(jU);
        const eU = new NU(jU, WU.e.get("soundVolume"));
        return UU[jU] = eU, eU
      }
      freeSoundsAfterGame() {
        (0, HU.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const UU of [this.stereoSounds, this.spatialSounds])
          for (const [jU, eU] of Object.entries(UU)) !zU.d.has((0, nU.j)(jU)) && eU.loaded() && (eU.unloadOnceIdle(), delete UU[jU])
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);