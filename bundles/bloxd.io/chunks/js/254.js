export const id = 254;
export const ids = [254, 255];
export const modules = {
  37498: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      GemsBought: () => aO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(1358),
      dO = EO(4524),
      BO = EO(37505),
      HO = EO(6501),
      QO = EO(4038),
      hO = EO(4711),
      VO = EO(2998),
      tO = EO(5658),
      gO = EO(4506),
      wO = EO(4376),
      bO = EO(4374),
      DO = EO(4380),
      UO = EO(1265);
    const RO = (0, kO.forwardRef)((function(OO, yO) {
        var EO, kO;
        let {
          counting: LO
        } = OO;
        const zO = null !== (EO = null === (kO = (0, wO.g)(bO.premiumCurrencyWalletStore, !1).data) || void 0 === kO ? void 0 : kO.balance) && void 0 !== EO ? EO : null,
          nO = (0, DO.h)(DO.d, null !== zO && void 0 !== zO ? zO : 0, LO);
        return (0, UO.jsx)("div", {
          ref: yO,
          className: "GemsBoughtWallet",
          children: (0, UO.jsx)(QO.b, {
            className: "PremiumCurrencyAmountBalance",
            amount: null === zO ? null : nO
          })
        })
      })),
      KO = 520,
      cO = 220,
      FO = 100;

    function fO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      try {
        const kO = BO.soundManager.play(OO, yO);
        1 !== EO && kO.rate(EO)
      } catch (kO) {
        console.warn("[gems-bought] a sound failed to play", kO)
      }
    }

    function GO(OO) {
      const yO = OO.getBoundingClientRect();
      if (0 === yO.width || 0 === yO.height) return !1;
      for (const EO of document.elementsFromPoint(yO.left + yO.width / 2, yO.top + yO.height / 2))
        if (null === EO.closest(".GemsBoughtScreen")) {
          if (OO.contains(EO)) return !0;
          if (!vO(EO)) return !1
        } return !1
    }
    const ZO = .9;

    function vO(OO) {
      return !(OO instanceof HTMLImageElement || OO instanceof HTMLCanvasElement || OO instanceof HTMLVideoElement || OO instanceof HTMLIFrameElement || OO instanceof SVGElement) && [null, "::before", "::after"].every((yO => function(OO) {
        var yO;
        if ("none" !== OO.backgroundImage) return !1;
        const EO = null === (yO = /rgba?\(([^)]*)\)/.exec(OO.backgroundColor)) || void 0 === yO ? void 0 : yO[1].split(/[\s,/]+/).filter(Boolean)[3];
        return "transparent" === OO.backgroundColor || void 0 !== EO && Number(EO) < ZO
      }(getComputedStyle(OO, yO))))
    }

    function JO(OO) {
      let {
        flight: yO,
        count: EO,
        total: LO,
        endAfterMs: zO = FO,
        takeHeld: nO,
        onDone: dO
      } = OO;
      const BO = (0, kO.useRef)([]),
        HO = (0, kO.useRef)(dO);
      HO.current = dO;
      const hO = (0, kO.useRef)(nO);
      hO.current = nO;
      const VO = (0, kO.useRef)(null);
      return (0, kO.useEffect)((() => {
        if (null === yO) return;
        const {
          landing: OO,
          fromX: kO,
          fromY: nO
        } = yO, dO = OO.getBoundingClientRect(), QO = dO.left + dO.width / 2, tO = dO.top + dO.height / 2, gO = null === VO.current;
        VO.current ??= hO.current();
        const wO = VO.current > 0 ? VO.current : LO,
          bO = Math.floor(wO / EO);
        let UO, RO = wO;
        DO.e.addInFlight(DO.d, gO ? wO - VO.current : wO);
        const FO = BO.current.slice(0, EO).map(((yO, LO) => {
          const dO = (120 * LO / Math.max(1, EO - 1) - 150) * Math.PI / 180,
            BO = 70 + 37 * LO % 41,
            hO = kO + Math.cos(dO) * BO,
            VO = nO + Math.sin(dO) * BO,
            gO = LO === EO - 1,
            wO = yO.animate([{
              transform: `translate(${kO}px, ${nO}px) scale(0.6)`,
              opacity: 0,
              easing: "ease-out"
            }, {
              transform: `translate(${hO}px, ${VO}px) scale(1.15)`,
              opacity: 1,
              offset: .18,
              easing: "ease-out"
            }, {
              transform: `translate(${hO}px, ${VO+4}px) scale(1)`,
              opacity: 1,
              offset: .4,
              easing: "cubic-bezier(0.55, 0, 1, 0.45)"
            }, {
              transform: `translate(${QO}px, ${tO}px) scale(0.55)`,
              opacity: 1
            }], {
              duration: KO,
              delay: EO > 1 ? cO * LO / (EO - 1) : 0,
              fill: "both"
            });
          return wO.onfinish = () => {
            yO.style.visibility = "hidden";
            const kO = gO ? RO : bO;
            RO -= kO, DO.e.addInFlight(DO.d, -kO), OO.animate([{
              scale: gO ? "1.22" : "1.12"
            }, {
              scale: "1"
            }], {
              duration: gO ? 380 : 140,
              easing: "ease-out"
            }), fO(gO ? "rpgHandleCoins1" : "pickUp", gO ? .45 : .3, gO ? 1 : 1 + .5 * LO / Math.max(1, EO - 1)), gO && (UO = setTimeout((() => {
              HO.current()
            }), zO))
          }, wO
        }));
        return () => {
          clearTimeout(UO);
          for (const OO of FO) OO.onfinish = null, OO.cancel();
          DO.e.addInFlight(DO.d, -RO)
        }
      }), [yO, EO, LO, zO]), (0, UO.jsx)(UO.Fragment, {
        children: Array.from({
          length: EO
        }, ((OO, yO) => (0, UO.jsx)("div", {
          ref: OO => {
            BO.current[yO] = OO
          },
          className: "GemsBoughtFlyingGem",
          children: (0, UO.jsx)(QO.d, {})
        }, yO)))
      })
    }
    var pO = EO(4504);
    const mO = 2600,
      jO = 1900,
      sO = 260,
      oO = 600,
      iO = 600,
      lO = 600,
      TO = new Set(["Escape", "Enter", " "]),
      uO = 240,
      qO = 250,
      xO = 580,
      NO = 920,
      IO = 1200,
      YO = [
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
      XO = [{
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

    function aO(OO) {
      var yO;
      let {
        bought: EO
      } = OO;
      const {
        t: LO
      } = (0, nO.B)(), [wO, bO] = (0, kO.useState)("load"), [KO, cO] = (0, kO.useState)(null), [FO, ZO] = (0, kO.useState)(!1), [vO] = (0, kO.useState)(dO.b), aO = (0, kO.useRef)(null), CO = (0, kO.useRef)(null), PO = (0, kO.useRef)(wO);
      PO.current = wO;
      const rO = null !== (yO = XO[EO.tier]) && void 0 !== yO ? yO : XO[0],
        WO = VO.d[EO.tier],
        AO = EO.bonus > 0 && null !== EO.bonusTrack,
        [eO, SO] = (0, kO.useState)(vO);
      (0, tO.g)(eO ? "unseen" : null), (0, kO.useEffect)((() => {
        const OO = setTimeout((() => {
          SO(!0)
        }), qO + 100);
        return () => {
          clearTimeout(OO)
        }
      }), []);
      const MO = !vO && void 0 !== EO.heldInWallet,
        Oy = (0, kO.useRef)(null),
        [yy, Ey] = (0, kO.useState)(!1);

      function ky() {
        var OO;
        let yO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ("show" !== PO.current) return;
        const EO = MO ? function() {
          for (const OO of DO.e.getLandings(DO.d))
            if (GO(OO)) return OO;
          return null
        }() : null;
        if (MO && null === EO && null === Oy.current && !yO) return ZO(!0), void setTimeout((() => {
          ny.current(!0)
        }));
        const kO = null !== EO && void 0 !== EO ? EO : MO ? Oy.current : null,
          LO = null === (OO = aO.current) || void 0 === OO ? void 0 : OO.getBoundingClientRect();
        null !== kO && void 0 !== LO ? (Ey(null === EO), cO({
          landing: kO,
          fromX: LO.left + LO.width / 2,
          fromY: LO.top + LO.height / 2
        }), bO("fly")) : bO("exit")
      }

      function Ly() {
        const OO = CO.current;
        "fly" === PO.current ? (0, gO.k)(EO) : "show" === PO.current && null !== OO && performance.now() - OO >= lO && ky()
      }
      const zy = (0, kO.useRef)(Ly);
      zy.current = Ly;
      const ny = (0, kO.useRef)(ky);
      ny.current = ky, (0, kO.useEffect)((() => {
        const OO = document.activeElement;
        OO instanceof HTMLElement && !OO.matches("input, textarea, [contenteditable]") && OO.blur();
        const yO = OO => {
          (TO.has(OO.key) || "Tab" === OO.key) && (OO.preventDefault(), OO.stopImmediatePropagation(), TO.has(OO.key) && !OO.repeat && zy.current())
        };
        return window.addEventListener("keydown", yO, {
          capture: !0
        }), () => {
          window.removeEventListener("keydown", yO, {
            capture: !0
          })
        }
      }), []);
      const [dy, By] = (0, kO.useState)(!1);
      (0, kO.useEffect)((() => {
        let OO = !0;
        const yO = () => {
            OO && By(!0)
          },
          EO = setTimeout(yO, iO),
          kO = aO.current;
        kO && kO.decode().then(yO, yO);
        for (const LO of pO.d) BO.soundManager.preload(LO);
        return () => {
          OO = !1, clearTimeout(EO)
        }
      }), []), (0, kO.useEffect)((() => {
        dy && eO && bO((OO => "load" === OO ? "show" : OO))
      }), [dy, eO]), (0, kO.useEffect)((() => {
        if ("show" === wO) {
          CO.current = performance.now();
          const OO = [setTimeout((() => {
            fO(rO.sting, .7)
          }), uO), setTimeout((() => {
            fO("exp_collect", .4)
          }), xO), setTimeout((() => {
            ZO(!0)
          }), IO), setTimeout((() => {
            AO && fO("harp_pling", .35)
          }), NO), setTimeout((() => {
            MO && ny.current()
          }), jO), setTimeout((() => {
            bO("exit")
          }), mO)];
          return () => {
            for (const yO of OO) clearTimeout(yO)
          }
        }
        if ("exit" === wO) {
          const OO = setTimeout((() => {
            (0, gO.k)(EO)
          }), vO ? 0 : sO);
          return () => {
            clearTimeout(OO)
          }
        }
      }), [wO, rO, AO, EO, vO, MO]);
      const Hy = EO.amount + EO.bonus;
      return (0, UO.jsx)(HO.e, {
        className: "GemsBoughtScreen",
        close: Ly,
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "gemsBought",
        closeOnPressBackground: !1,
        escDoesExit: !1,
        children: (0, UO.jsxs)("div", {
          className: zO()("GemsBought", `GemsBought_${wO}`, `GemsBought_tier${EO.tier}`, {
            GemsBoughtBig: rO.big,
            GemsBoughtOwnWallet: yy
          }),
          style: {
            "--reachScale": rO.reach,
            "--stampFrom": rO.stampFrom
          },
          role: "dialog",
          "aria-modal": "true",
          "aria-label": LO("gemsBought:label", {
            amount: Hy.toLocaleString()
          }),
          children: [(0, UO.jsx)("div", {
            className: "GemsBoughtBackdrop",
            onAnimationEnd: OO => {
              OO.target === OO.currentTarget && SO(!0)
            }
          }), (0, UO.jsxs)("div", {
            className: "GemsBoughtStage",
            children: [(0, UO.jsx)("div", {
              className: "GemsBoughtRays"
            }), (0, UO.jsx)("div", {
              className: "GemsBoughtGlow"
            }), (0, UO.jsx)("div", {
              className: "GemsBoughtRing"
            }), rO.big && (0, UO.jsx)("div", {
              className: "GemsBoughtRing GemsBoughtRingSecond"
            }), (0, UO.jsx)("div", {
              className: "GemsBoughtShards",
              children: YO.slice(0, rO.shards).map(((OO, yO) => {
                let [EO, kO] = OO;
                return (0, UO.jsx)("div", {
                  className: "GemsBoughtShard",
                  style: {
                    "--angle": `${EO}deg`,
                    "--reach": kO,
                    "--delay": yO % 4 * 25 + "ms"
                  },
                  children: (0, UO.jsx)(QO.d, {})
                }, yO)
              }))
            }), (0, UO.jsx)("div", {
              className: "GemsBoughtPileDrop",
              children: (0, UO.jsx)("img", {
                ref: aO,
                className: "GemsBoughtPile",
                src: WO,
                alt: "",
                draggable: !1
              })
            })]
          }), (0, UO.jsxs)("div", {
            className: "GemsBoughtText",
            children: [(0, UO.jsx)("div", {
              className: "GemsBoughtTitle SmallTextBold",
              children: LO("gemsBought:title")
            }), (0, UO.jsxs)("div", {
              className: "GemsBoughtAmount",
              children: [(0, UO.jsx)("div", {
                className: "GemsBoughtAmountFlash"
              }), (0, UO.jsx)(QO.d, {}), (0, UO.jsx)("span", {
                children: EO.amount.toLocaleString()
              })]
            }), (0, UO.jsx)("div", {
              className: "GemsBoughtName SmallTextBold",
              children: LO("gemsBought:superGems")
            }), AO && (0, UO.jsx)("div", {
              className: "GemsBoughtBonus",
              children: (0, UO.jsx)(hO.d, {
                track: EO.bonusTrack,
                compact: !0,
                kicker: LO("seasonPass:title"),
                name: LO("superGemBonuses:bonus", {
                  bonus: EO.bonus.toLocaleString()
                })
              })
            })]
          }), MO && (FO || null !== KO) && (0, UO.jsxs)(UO.Fragment, {
            children: [(0, UO.jsx)(RO, {
              ref: Oy,
              counting: yy
            }), (0, UO.jsx)(JO, {
              flight: KO,
              count: rO.walletGems,
              total: Hy,
              endAfterMs: yy ? oO : void 0,
              takeHeld: () => (0, gO.N)(EO),
              onDone: () => {
                yy ? bO("exit") : (0, gO.k)(EO)
              }
            })]
          }), (0, UO.jsx)("button", {
            type: "button",
            className: "GemsBoughtTap",
            "data-pad-default-focus": !0,
            "aria-label": LO("gemsBought:tapToContinue"),
            onClick: Ly
          })]
        })
      })
    }
  },
  37513: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO
    });
    var kO = EO(3154);

    function LO(OO) {
      return OO === (0, kO.h)().vx ? (0, kO.h)().Nx : OO
    }
  },
  37505: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      soundManager: () => JO,
      soundVolumes: () => GO
    });
    var kO = EO(12277),
      LO = EO(809),
      zO = EO(7338),
      nO = EO(12273),
      dO = EO(37510),
      BO = EO(37571),
      HO = EO(37513),
      QO = EO(412),
      hO = EO.n(QO),
      VO = EO(3154),
      tO = EO(37566),
      gO = EO(24),
      wO = EO(21),
      bO = EO(37517),
      DO = EO(37520),
      UO = EO(37528),
      RO = EO(37535),
      KO = EO(37546),
      cO = EO(37552),
      FO = EO(37559);
    const fO = new Set(["note"]),
      GO = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const ZO = {
      stop: () => ZO,
      fade: () => ZO,
      rate: () => ZO,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => ZO,
      setPannerAttr: () => ZO,
      setPosition: () => ZO,
      setMuffle: () => ZO
    };
    class vO {
      constructor(OO, yO) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new BO.i, this._volumeMultiplier.setMultiplierType("globalVolume", yO), this._howl = (0, dO.countDecodesAs)(new zO.Howl({
          src: [...(0, kO.x)(OO).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const yO = this._howl.play(nO.e);
        OO && this._howl.loop(!0, yO);
        let EO = 1;
        (0, nO.g)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), yO);
        const kO = {
          stop: () => {
            var OO;
            return null === (OO = this.liveHowl()) || void 0 === OO || OO.stop(yO), kO
          },
          fade: (OO, EO, LO) => {
            var zO;
            return null === (zO = this.liveHowl()) || void 0 === zO || zO.fade(OO, EO, LO, yO), kO
          },
          rate: OO => {
            var EO;
            return null === (EO = this.liveHowl()) || void 0 === EO || EO.rate(OO, yO), kO
          },
          stopsAtOnce: () => this._howl.playing(yO) && !this._howl._playLock,
          isAlive: () => {
            const OO = this._howl._soundById(yO);
            return !this._loadFailed && !!OO && !OO._ended
          },
          getDurationMs: () => this._howl._soundById(yO) ? 1e3 * this._howl.duration(yO) / this._howl.rate(yO) : 0,
          getVolume: () => EO * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => EO,
          setRelativeVolume: OO => {
            if (OO > 1) throw new Error("Volume should be <= 1");
            EO = wO.e.get("soundOnFromAd") ? OO : 0;
            const LO = this.liveHowl();
            return LO && (0, nO.g)(LO, Math.min(1, EO * this._volumeMultiplier.getTotalMultipliedVal()), yO), kO
          },
          setPannerAttr: OO => {
            let {
              coneInnerAngle: EO,
              coneOuterAngle: LO = 360,
              coneOuterGain: zO,
              distanceModel: nO,
              maxDistance: dO,
              panningModel: BO,
              refDistance: HO,
              rolloffFactor: QO
            } = OO;
            return this._setPannerAttr({
              id: yO,
              coneInnerAngle: EO,
              coneOuterAngle: LO,
              coneOuterGain: zO,
              distanceModel: nO,
              maxDistance: dO,
              panningModel: BO,
              refDistance: HO,
              rolloffFactor: QO
            }), kO
          },
          setPosition: OO => {
            var EO;
            return null === (EO = this.liveHowl()) || void 0 === EO || EO.pos(OO[2], OO[1], OO[0], yO), kO
          },
          setMuffle: OO => {
            const EO = this.liveHowl();
            return EO && (0, FO.b)(EO, yO, OO), kO
          }
        };
        return kO
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, nO.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(OO) {
        this._volumeMultiplier.setMultiplierType("globalVolume", OO), this._howl.volume(OO)
      }
      _setPannerAttr(OO) {
        let {
          id: yO,
          coneInnerAngle: EO = 360,
          coneOuterAngle: kO = 360,
          coneOuterGain: LO = 0,
          distanceModel: zO = "inverse",
          maxDistance: nO = 1e3,
          panningModel: dO = "HRTF",
          refDistance: BO = tO.e,
          rolloffFactor: HO = 1
        } = OO;
        const QO = this.liveHowl();
        if (null === QO) return;
        QO.pannerAttr({
          coneOuterAngle: kO
        }, yO);
        const hO = {
          coneInnerAngle: EO,
          coneOuterAngle: kO,
          coneOuterGain: LO,
          distanceModel: zO,
          maxDistance: nO,
          panningModel: dO,
          refDistance: BO,
          rolloffFactor: HO
        };
        QO.pannerAttr(hO, yO)
      }
    }
    const JO = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new bO.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, gO.l.subscribe("appManagerUpdated|soundVolume", (OO => {
          const yO = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const EO of yO) EO.setGlobalVolume(OO)
        }))
      }
      play(OO, yO) {
        var EO;
        let zO, nO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (EO = (0, VO.h)()) || void 0 === EO ? void 0 : EO.Nx,
          dO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tO.b,
          BO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tO.e,
          QO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var gO;
        (0, VO.h)() ? zO = !!Array.isArray(nO) || (0, HO.d)(nO) !== (null === (gO = (0, VO.h)()) || void 0 === gO ? void 0 : gO.Nx): zO = !1;
        const wO = (0, kO.n)(OO),
          DO = this.loadSound(zO ? this.spatialSounds : this.stereoSounds, OO);
        if (!zO) {
          const OO = DO.play(QO);
          return OO.setRelativeVolume(yO), OO
        }
        const UO = (0, VO.h)(),
          RO = Array.isArray(nO) ? nO : UO.WG.oR(nO),
          KO = UO.WG.oR(UO.Nx);
        if (!RO || hO().sqrDist(RO, KO) > dO * dO) return ZO;
        let FO;
        if (!QO) {
          if (!this.spatialVoices.admit({
              group: fO.has(wO) ? null : (0, bO.i)(OO),
              loudness: (0, bO.f)(yO, hO().qB(RO, KO), BO),
              startMs: performance.now(),
              getDurationMs: () => {
                var OO, yO;
                return null !== (OO = null === (yO = FO) || void 0 === yO ? void 0 : yO.getDurationMs()) && void 0 !== OO ? OO : 0
              },
              isAlive: () => {
                var OO, yO;
                return null !== (OO = null === (yO = FO) || void 0 === yO ? void 0 : yO.isAlive()) && void 0 !== OO && OO
              },
              canStop: () => {
                var OO, yO;
                return null !== (OO = null === (yO = FO) || void 0 === yO ? void 0 : yO.stopsAtOnce()) && void 0 !== OO && OO
              },
              stop: () => {
                var OO;
                null === (OO = FO) || void 0 === OO || OO.stop()
              }
            })) return ZO
        }
        return FO = DO.play(QO), FO.setRelativeVolume(yO), FO.setPannerAttr({
          refDistance: BO
        }), FO.setPosition([RO[0], RO[1] + LO.i.Ot * LO.i.playerEyeToHeightRatio, RO[2]]), !QO && (0, cO.g)() && (0, cO.e)(wO, OO, RO[0] - KO[0], RO[2] - KO[2]), FO
      }
      preload(OO) {
        const yO = (0, kO.r)(OO) ? [OO] : (0, kO.y)(OO);
        if (0 === yO.length) throw new Error(`Invalid sound name ${OO} (no sound has it or starts with it)`);
        for (const EO of yO) this.loadSound(this.stereoSounds, EO)
      }
      preloadAtIdle(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RO.c;
        const EO = OO.filter((OO => !this.idlePreloads.has(OO)));
        for (const LO of EO) this.idlePreloads.add(LO);
        const kO = this.idlePreloadGeneration;
        (0, UO.d)(EO, {
          ...yO,
          xy: () => kO !== this.idlePreloadGeneration,
          fetchFile: OO => {
            this.idlePreloads.delete(OO);
            try {
              return this.preload(OO), Promise.resolve()
            } catch (yO) {
              return Promise.reject(yO)
            }
          }
        })
      }
      loadSound(OO, yO) {
        const EO = OO[yO];
        if (EO) return EO;
        const LO = this.makeSound(OO, yO);
        for (const nO of null !== (zO = (0, kO.t)(yO)) && void 0 !== zO ? zO : []) {
          var zO;
          OO[nO] || this.makeSound(OO, nO)
        }
        return LO
      }
      makeSound(OO, yO) {
        (0, RO.g)(yO);
        const EO = new vO(yO, wO.e.get("soundVolume"));
        return OO[yO] = EO, EO
      }
      freeSoundsAfterGame() {
        (0, KO.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const OO of [this.stereoSounds, this.spatialSounds])
          for (const [yO, EO] of Object.entries(OO)) !DO.b.has((0, kO.n)(yO)) && EO.loaded() && (EO.unloadOnceIdle(), delete OO[yO])
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);