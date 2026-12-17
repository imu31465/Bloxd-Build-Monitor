export const id = 277;
export const ids = [277, 278];
export const modules = {
  38514: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      GemsBought: () => mO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(1489),
      uO = MO(4733),
      kO = MO(38521),
      aO = MO(6974),
      QO = MO(4203),
      LO = MO(4968),
      gO = MO(3208),
      zO = MO(6029),
      EO = MO(4688),
      PO = MO(4575),
      xO = MO(4571),
      XO = MO(4584),
      pO = MO(1386);
    const wO = (0, TO.forwardRef)((function(OO, DO) {
        var MO, TO;
        let {
          counting: SO
        } = OO;
        const HO = null !== (MO = null === (TO = (0, PO.f)(xO.premiumCurrencyWalletStore, !1).data) || void 0 === TO ? void 0 : TO.balance) && void 0 !== MO ? MO : null,
          IO = (0, XO.o)(XO.e, null !== HO && void 0 !== HO ? HO : 0, SO);
        return (0, pO.jsx)("div", {
          ref: DO,
          className: "GemsBoughtWallet",
          children: (0, pO.jsx)(QO.j, {
            className: "PremiumCurrencyAmountBalance",
            amount: null === HO ? null : IO
          })
        })
      })),
      CO = 520,
      ZO = 220,
      KO = 100;

    function UO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      try {
        const TO = kO.soundManager.play(OO, DO);
        1 !== MO && TO.rate(MO)
      } catch (TO) {
        console.warn("[gems-bought] a sound failed to play", TO)
      }
    }

    function sO(OO) {
      const DO = OO.getBoundingClientRect();
      if (0 === DO.width || 0 === DO.height) return !1;
      for (const MO of document.elementsFromPoint(DO.left + DO.width / 2, DO.top + DO.height / 2))
        if (null === MO.closest(".GemsBoughtScreen")) {
          if (OO.contains(MO)) return !0;
          if (!RO(MO)) return !1
        } return !1
    }
    const AO = .9;

    function RO(OO) {
      return !(OO instanceof HTMLImageElement || OO instanceof HTMLCanvasElement || OO instanceof HTMLVideoElement || OO instanceof HTMLIFrameElement || OO instanceof SVGElement) && [null, "::before", "::after"].every((DO => function(OO) {
        var DO;
        if ("none" !== OO.backgroundImage) return !1;
        const MO = null === (DO = /rgba?\(([^)]*)\)/.exec(OO.backgroundColor)) || void 0 === DO ? void 0 : DO[1].split(/[\s,/]+/).filter(Boolean)[3];
        return "transparent" === OO.backgroundColor || void 0 !== MO && Number(MO) < AO
      }(getComputedStyle(OO, DO))))
    }

    function jO(OO) {
      let {
        flight: DO,
        count: MO,
        total: SO,
        endAfterMs: HO = KO,
        takeHeld: IO,
        onDone: uO
      } = OO;
      const kO = (0, TO.useRef)([]),
        aO = (0, TO.useRef)(uO);
      aO.current = uO;
      const LO = (0, TO.useRef)(IO);
      LO.current = IO;
      const gO = (0, TO.useRef)(null);
      return (0, TO.useEffect)((() => {
        if (null === DO) return;
        const {
          landing: OO,
          fromX: TO,
          fromY: IO
        } = DO, uO = OO.getBoundingClientRect(), QO = uO.left + uO.width / 2, zO = uO.top + uO.height / 2, EO = null === gO.current;
        gO.current ??= LO.current();
        const PO = gO.current > 0 ? gO.current : SO,
          xO = Math.floor(PO / MO);
        let pO, wO = PO;
        XO.i.addInFlight(XO.e, EO ? PO - gO.current : PO);
        const KO = kO.current.slice(0, MO).map(((DO, SO) => {
          const uO = (120 * SO / Math.max(1, MO - 1) - 150) * Math.PI / 180,
            kO = 70 + 37 * SO % 41,
            LO = TO + Math.cos(uO) * kO,
            gO = IO + Math.sin(uO) * kO,
            EO = SO === MO - 1,
            PO = DO.animate([{
              transform: `translate(${TO}px, ${IO}px) scale(0.6)`,
              opacity: 0,
              easing: "ease-out"
            }, {
              transform: `translate(${LO}px, ${gO}px) scale(1.15)`,
              opacity: 1,
              offset: .18,
              easing: "ease-out"
            }, {
              transform: `translate(${LO}px, ${gO+4}px) scale(1)`,
              opacity: 1,
              offset: .4,
              easing: "cubic-bezier(0.55, 0, 1, 0.45)"
            }, {
              transform: `translate(${QO}px, ${zO}px) scale(0.55)`,
              opacity: 1
            }], {
              duration: CO,
              delay: MO > 1 ? ZO * SO / (MO - 1) : 0,
              fill: "both"
            });
          return PO.onfinish = () => {
            DO.style.visibility = "hidden";
            const TO = EO ? wO : xO;
            wO -= TO, XO.i.addInFlight(XO.e, -TO), OO.animate([{
              scale: EO ? "1.22" : "1.12"
            }, {
              scale: "1"
            }], {
              duration: EO ? 380 : 140,
              easing: "ease-out"
            }), UO(EO ? "rpgHandleCoins1" : "pickUp", EO ? .45 : .3, EO ? 1 : 1 + .5 * SO / Math.max(1, MO - 1)), EO && (pO = setTimeout((() => {
              aO.current()
            }), HO))
          }, PO
        }));
        return () => {
          clearTimeout(pO);
          for (const OO of KO) OO.onfinish = null, OO.cancel();
          XO.i.addInFlight(XO.e, -wO)
        }
      }), [DO, MO, SO, HO]), (0, pO.jsx)(pO.Fragment, {
        children: Array.from({
          length: MO
        }, ((OO, DO) => (0, pO.jsx)("div", {
          ref: OO => {
            kO.current[DO] = OO
          },
          className: "GemsBoughtFlyingGem",
          children: (0, pO.jsx)(QO.k, {})
        }, DO)))
      })
    }
    var eO = MO(4683);
    const yO = 2600,
      iO = 1900,
      YO = 260,
      WO = 600,
      fO = 600,
      NO = 600,
      lO = new Set(["Escape", "Enter", " "]),
      dO = 240,
      qO = 250,
      hO = 580,
      rO = 920,
      cO = 1200,
      JO = [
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
      BO = [{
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

    function mO(OO) {
      var DO;
      let {
        bought: MO
      } = OO;
      const {
        t: SO
      } = (0, IO.E)(), [PO, xO] = (0, TO.useState)("load"), [CO, ZO] = (0, TO.useState)(null), [KO, AO] = (0, TO.useState)(!1), [RO] = (0, TO.useState)(uO.c), mO = (0, TO.useRef)(null), FO = (0, TO.useRef)(null), tO = (0, TO.useRef)(PO);
      tO.current = PO;
      const oO = null !== (DO = BO[MO.tier]) && void 0 !== DO ? DO : BO[0],
        vO = gO.b[MO.tier],
        VO = MO.bonus > 0 && null !== MO.bonusTrack,
        [bO, GO] = (0, TO.useState)(RO);
      (0, zO.c)(bO ? "unseen" : null), (0, TO.useEffect)((() => {
        const OO = setTimeout((() => {
          GO(!0)
        }), qO + 100);
        return () => {
          clearTimeout(OO)
        }
      }), []);
      const nO = !RO && void 0 !== MO.heldInWallet,
        OD = (0, TO.useRef)(null),
        [DD, MD] = (0, TO.useState)(!1);

      function TD() {
        var OO;
        let DO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ("show" !== tO.current) return;
        const MO = nO ? function() {
          for (const OO of XO.i.getLandings(XO.e))
            if (sO(OO)) return OO;
          return null
        }() : null;
        if (nO && null === MO && null === OD.current && !DO) return AO(!0), void setTimeout((() => {
          ID.current(!0)
        }));
        const TO = null !== MO && void 0 !== MO ? MO : nO ? OD.current : null,
          SO = null === (OO = mO.current) || void 0 === OO ? void 0 : OO.getBoundingClientRect();
        null !== TO && void 0 !== SO ? (MD(null === MO), ZO({
          landing: TO,
          fromX: SO.left + SO.width / 2,
          fromY: SO.top + SO.height / 2
        }), xO("fly")) : xO("exit")
      }

      function SD() {
        const OO = FO.current;
        "fly" === tO.current ? (0, EO.i)(MO) : "show" === tO.current && null !== OO && performance.now() - OO >= NO && TD()
      }
      const HD = (0, TO.useRef)(SD);
      HD.current = SD;
      const ID = (0, TO.useRef)(TD);
      ID.current = TD, (0, TO.useEffect)((() => {
        const OO = document.activeElement;
        OO instanceof HTMLElement && !OO.matches("input, textarea, [contenteditable]") && OO.blur();
        const DO = OO => {
          (lO.has(OO.key) || "Tab" === OO.key) && (OO.preventDefault(), OO.stopImmediatePropagation(), lO.has(OO.key) && !OO.repeat && HD.current())
        };
        return window.addEventListener("keydown", DO, {
          capture: !0
        }), () => {
          window.removeEventListener("keydown", DO, {
            capture: !0
          })
        }
      }), []);
      const [uD, kD] = (0, TO.useState)(!1);
      (0, TO.useEffect)((() => {
        let OO = !0;
        const DO = () => {
            OO && kD(!0)
          },
          MO = setTimeout(DO, fO),
          TO = mO.current;
        TO && TO.decode().then(DO, DO);
        for (const SO of eO.c) kO.soundManager.preload(SO);
        return () => {
          OO = !1, clearTimeout(MO)
        }
      }), []), (0, TO.useEffect)((() => {
        uD && bO && xO((OO => "load" === OO ? "show" : OO))
      }), [uD, bO]), (0, TO.useEffect)((() => {
        if ("show" === PO) {
          FO.current = performance.now();
          const OO = [setTimeout((() => {
            UO(oO.sting, .7)
          }), dO), setTimeout((() => {
            UO("exp_collect", .4)
          }), hO), setTimeout((() => {
            AO(!0)
          }), cO), setTimeout((() => {
            VO && UO("harp_pling", .35)
          }), rO), setTimeout((() => {
            nO && ID.current()
          }), iO), setTimeout((() => {
            xO("exit")
          }), yO)];
          return () => {
            for (const DO of OO) clearTimeout(DO)
          }
        }
        if ("exit" === PO) {
          const OO = setTimeout((() => {
            (0, EO.i)(MO)
          }), RO ? 0 : YO);
          return () => {
            clearTimeout(OO)
          }
        }
      }), [PO, oO, VO, MO, RO, nO]);
      const aD = MO.amount + MO.bonus;
      return (0, pO.jsx)(aO.b, {
        className: "GemsBoughtScreen",
        close: SD,
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "gemsBought",
        closeOnPressBackground: !1,
        escDoesExit: !1,
        children: (0, pO.jsxs)("div", {
          className: HO()("GemsBought", `GemsBought_${PO}`, `GemsBought_tier${MO.tier}`, {
            GemsBoughtBig: oO.big,
            GemsBoughtOwnWallet: DD
          }),
          style: {
            "--reachScale": oO.reach,
            "--stampFrom": oO.stampFrom
          },
          role: "dialog",
          "aria-modal": "true",
          "aria-label": SO("gemsBought:label", {
            amount: aD.toLocaleString()
          }),
          children: [(0, pO.jsx)("div", {
            className: "GemsBoughtBackdrop",
            onAnimationEnd: OO => {
              OO.target === OO.currentTarget && GO(!0)
            }
          }), (0, pO.jsxs)("div", {
            className: "GemsBoughtStage",
            children: [(0, pO.jsx)("div", {
              className: "GemsBoughtRays"
            }), (0, pO.jsx)("div", {
              className: "GemsBoughtGlow"
            }), (0, pO.jsx)("div", {
              className: "GemsBoughtRing"
            }), oO.big && (0, pO.jsx)("div", {
              className: "GemsBoughtRing GemsBoughtRingSecond"
            }), (0, pO.jsx)("div", {
              className: "GemsBoughtShards",
              children: JO.slice(0, oO.shards).map(((OO, DO) => {
                let [MO, TO] = OO;
                return (0, pO.jsx)("div", {
                  className: "GemsBoughtShard",
                  style: {
                    "--angle": `${MO}deg`,
                    "--reach": TO,
                    "--delay": DO % 4 * 25 + "ms"
                  },
                  children: (0, pO.jsx)(QO.k, {})
                }, DO)
              }))
            }), (0, pO.jsx)("div", {
              className: "GemsBoughtPileDrop",
              children: (0, pO.jsx)("img", {
                ref: mO,
                className: "GemsBoughtPile",
                src: vO,
                alt: "",
                draggable: !1
              })
            })]
          }), (0, pO.jsxs)("div", {
            className: "GemsBoughtText",
            children: [(0, pO.jsx)("div", {
              className: "GemsBoughtTitle SmallTextBold",
              children: SO("gemsBought:title")
            }), (0, pO.jsxs)("div", {
              className: "GemsBoughtAmount",
              children: [(0, pO.jsx)("div", {
                className: "GemsBoughtAmountFlash"
              }), (0, pO.jsx)(QO.k, {}), (0, pO.jsx)("span", {
                children: MO.amount.toLocaleString()
              })]
            }), (0, pO.jsx)("div", {
              className: "GemsBoughtName SmallTextBold",
              children: SO("gemsBought:superGems")
            }), VO && (0, pO.jsx)("div", {
              className: "GemsBoughtBonus",
              children: (0, pO.jsx)(LO.b, {
                track: MO.bonusTrack,
                compact: !0,
                kicker: SO("seasonPass:title"),
                name: SO("superGemBonuses:bonus", {
                  bonus: MO.bonus.toLocaleString()
                })
              })
            })]
          }), nO && (KO || null !== CO) && (0, pO.jsxs)(pO.Fragment, {
            children: [(0, pO.jsx)(wO, {
              ref: OD,
              counting: DD
            }), (0, pO.jsx)(jO, {
              flight: CO,
              count: oO.walletGems,
              total: aD,
              endAfterMs: DD ? WO : void 0,
              takeHeld: () => (0, EO.L)(MO),
              onDone: () => {
                DD ? xO("exit") : (0, EO.i)(MO)
              }
            })]
          }), (0, pO.jsx)("button", {
            type: "button",
            className: "GemsBoughtTap",
            "data-pad-default-focus": !0,
            "aria-label": SO("gemsBought:tapToContinue"),
            onClick: SD
          })]
        })
      })
    }
  },
  38531: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => SO
    });
    var TO = MO(3320);

    function SO(OO) {
      return OO === (0, TO.f)().pW ? (0, TO.f)().wW : OO
    }
  },
  38521: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      soundManager: () => jO,
      soundVolumes: () => sO
    });
    var TO = MO(13260),
      SO = MO(861),
      HO = MO(7799),
      IO = MO(13258),
      uO = MO(38528),
      kO = MO(38587),
      aO = MO(38531),
      QO = MO(398),
      LO = MO.n(QO),
      gO = MO(3320),
      zO = MO(38582),
      EO = MO(18),
      PO = MO(13),
      xO = MO(38538),
      XO = MO(38543),
      pO = MO(38551),
      wO = MO(38559),
      CO = MO(38565),
      ZO = MO(38572),
      KO = MO(38579);
    const UO = new Set(["note"]),
      sO = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const AO = {
      stop: () => AO,
      fade: () => AO,
      rate: () => AO,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => AO,
      setPannerAttr: () => AO,
      setPosition: () => AO,
      setMuffle: () => AO
    };
    class RO {
      constructor(OO, DO) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new kO.f, this._volumeMultiplier.setMultiplierType("globalVolume", DO), this._howl = (0, uO.countDecodesAs)(new HO.Howl({
          src: [...(0, TO.x)(OO).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const DO = this._howl.play(IO.e);
        OO && this._howl.loop(!0, DO);
        let MO = 1;
        (0, IO.h)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), DO);
        const TO = {
          stop: () => {
            var OO;
            return null === (OO = this.liveHowl()) || void 0 === OO || OO.stop(DO), TO
          },
          fade: (OO, MO, SO) => {
            var HO;
            return null === (HO = this.liveHowl()) || void 0 === HO || HO.fade(OO, MO, SO, DO), TO
          },
          rate: OO => {
            var MO;
            return null === (MO = this.liveHowl()) || void 0 === MO || MO.rate(OO, DO), TO
          },
          stopsAtOnce: () => this._howl.playing(DO) && !this._howl._playLock,
          isAlive: () => {
            const OO = this._howl._soundById(DO);
            return !this._loadFailed && !!OO && !OO._ended
          },
          getDurationMs: () => this._howl._soundById(DO) ? 1e3 * this._howl.duration(DO) / this._howl.rate(DO) : 0,
          getVolume: () => MO * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => MO,
          setRelativeVolume: OO => {
            if (OO > 1) throw new Error("Volume should be <= 1");
            MO = PO.e.get("soundOnFromAd") ? OO : 0;
            const SO = this.liveHowl();
            return SO && (0, IO.h)(SO, Math.min(1, MO * this._volumeMultiplier.getTotalMultipliedVal()), DO), TO
          },
          setPannerAttr: OO => {
            let {
              coneInnerAngle: MO,
              coneOuterAngle: SO = 360,
              coneOuterGain: HO,
              distanceModel: IO,
              maxDistance: uO,
              panningModel: kO,
              refDistance: aO,
              rolloffFactor: QO
            } = OO;
            return this._setPannerAttr({
              id: DO,
              coneInnerAngle: MO,
              coneOuterAngle: SO,
              coneOuterGain: HO,
              distanceModel: IO,
              maxDistance: uO,
              panningModel: kO,
              refDistance: aO,
              rolloffFactor: QO
            }), TO
          },
          setPosition: OO => {
            var MO;
            return null === (MO = this.liveHowl()) || void 0 === MO || MO.pos(OO[2], OO[1], OO[0], DO), TO
          },
          setMuffle: OO => {
            const MO = this.liveHowl();
            return MO && (0, KO.e)(MO, DO, OO), TO
          }
        };
        return TO
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, IO.k)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(OO) {
        this._volumeMultiplier.setMultiplierType("globalVolume", OO), this._howl.volume(OO)
      }
      _setPannerAttr(OO) {
        let {
          id: DO,
          coneInnerAngle: MO = 360,
          coneOuterAngle: TO = 360,
          coneOuterGain: SO = 0,
          distanceModel: HO = "inverse",
          maxDistance: IO = 1e3,
          panningModel: uO = "HRTF",
          refDistance: kO = zO.h,
          rolloffFactor: aO = 1
        } = OO;
        const QO = this.liveHowl();
        if (null === QO) return;
        QO.pannerAttr({
          coneOuterAngle: TO
        }, DO);
        const LO = {
          coneInnerAngle: MO,
          coneOuterAngle: TO,
          coneOuterGain: SO,
          distanceModel: HO,
          maxDistance: IO,
          panningModel: uO,
          refDistance: kO,
          rolloffFactor: aO
        };
        QO.pannerAttr(LO, DO)
      }
    }
    const jO = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new xO.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, EO.k.subscribe("appManagerUpdated|soundVolume", (OO => {
          const DO = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const MO of DO) MO.setGlobalVolume(OO)
        }))
      }
      play(OO, DO) {
        var MO;
        let HO, IO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (MO = (0, gO.f)()) || void 0 === MO ? void 0 : MO.wW,
          uO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : zO.e,
          kO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : zO.h,
          QO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var EO;
        (0, gO.f)() ? HO = !!Array.isArray(IO) || (0, aO.e)(IO) !== (null === (EO = (0, gO.f)()) || void 0 === EO ? void 0 : EO.wW): HO = !1;
        const PO = (0, TO.o)(OO),
          XO = this.loadSound(HO ? this.spatialSounds : this.stereoSounds, OO);
        if (!HO) {
          const OO = XO.play(QO);
          return OO.setRelativeVolume(DO), OO
        }
        const pO = (0, gO.f)(),
          wO = Array.isArray(IO) ? IO : pO.pU.gC(IO),
          CO = pO.pU.gC(pO.wW);
        if (!wO || LO().sqrDist(wO, CO) > uO * uO) return AO;
        let KO;
        if (!QO) {
          if (!this.spatialVoices.admit({
              group: UO.has(PO) ? null : (0, xO.j)(OO),
              loudness: (0, xO.g)(DO, LO().KQ(wO, CO), kO),
              startMs: performance.now(),
              getDurationMs: () => {
                var OO, DO;
                return null !== (OO = null === (DO = KO) || void 0 === DO ? void 0 : DO.getDurationMs()) && void 0 !== OO ? OO : 0
              },
              isAlive: () => {
                var OO, DO;
                return null !== (OO = null === (DO = KO) || void 0 === DO ? void 0 : DO.isAlive()) && void 0 !== OO && OO
              },
              canStop: () => {
                var OO, DO;
                return null !== (OO = null === (DO = KO) || void 0 === DO ? void 0 : DO.stopsAtOnce()) && void 0 !== OO && OO
              },
              stop: () => {
                var OO;
                null === (OO = KO) || void 0 === OO || OO.stop()
              }
            })) return AO
        }
        return KO = XO.play(QO), KO.setRelativeVolume(DO), KO.setPannerAttr({
          refDistance: kO
        }), KO.setPosition([wO[0], wO[1] + SO.g.mg * SO.g.playerEyeToHeightRatio, wO[2]]), !QO && (0, ZO.j)() && (0, ZO.f)(PO, OO, wO[0] - CO[0], wO[2] - CO[2]), KO
      }
      preload(OO) {
        const DO = (0, TO.u)(OO) ? [OO] : (0, TO.B)(OO);
        if (0 === DO.length) throw new Error(`Invalid sound name ${OO} (no sound has it or starts with it)`);
        for (const MO of DO) this.loadSound(this.stereoSounds, MO)
      }
      preloadAtIdle(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wO.b;
        const MO = OO.filter((OO => !this.idlePreloads.has(OO)));
        for (const SO of MO) this.idlePreloads.add(SO);
        const TO = this.idlePreloadGeneration;
        (0, pO.e)(MO, {
          ...DO,
          WO: () => TO !== this.idlePreloadGeneration,
          fetchFile: OO => {
            this.idlePreloads.delete(OO);
            try {
              return this.preload(OO), Promise.resolve()
            } catch (DO) {
              return Promise.reject(DO)
            }
          }
        })
      }
      loadSound(OO, DO) {
        const MO = OO[DO];
        if (MO) return MO;
        const SO = this.makeSound(OO, DO);
        for (const IO of null !== (HO = (0, TO.v)(DO)) && void 0 !== HO ? HO : []) {
          var HO;
          OO[IO] || this.makeSound(OO, IO)
        }
        return SO
      }
      makeSound(OO, DO) {
        (0, wO.e)(DO);
        const MO = new RO(DO, PO.e.get("soundVolume"));
        return OO[DO] = MO, MO
      }
      freeSoundsAfterGame() {
        (0, CO.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const OO of [this.stereoSounds, this.spatialSounds])
          for (const [DO, MO] of Object.entries(OO)) !XO.c.has((0, TO.o)(DO)) && MO.loaded() && (MO.unloadOnceIdle(), delete OO[DO])
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);