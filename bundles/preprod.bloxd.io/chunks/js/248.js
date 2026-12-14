export const id = 248;
export const ids = [248, 249];
export const modules = {
  37030: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      GemsBought: () => vT
    });
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(1414),
      YT = NT(4536),
      GT = NT(37034),
      oT = NT(6490),
      VT = NT(4044),
      hT = NT(4743),
      mT = NT(3049),
      WT = NT(5661),
      BT = NT(4516),
      FT = NT(4402),
      RT = NT(4393),
      ST = NT(4404),
      AT = NT(1513);
    const DT = (0, dT.forwardRef)((function(TT, wT) {
        var NT, dT;
        let {
          counting: yT
        } = TT;
        const rT = null !== (NT = null === (dT = (0, FT.g)(RT.premiumCurrencyWalletStore, !1).data) || void 0 === dT ? void 0 : dT.balance) && void 0 !== NT ? NT : null,
          xT = (0, ST.l)(ST.e, null !== rT && void 0 !== rT ? rT : 0, yT);
        return (0, AT.jsx)("div", {
          ref: wT,
          className: "GemsBoughtWallet",
          children: (0, AT.jsx)(VT.d, {
            className: "PremiumCurrencyAmountBalance",
            amount: null === rT ? null : xT
          })
        })
      })),
      MT = 520,
      uT = 220,
      fT = 100;

    function kT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      try {
        const dT = GT.soundManager.play(TT, wT);
        1 !== NT && dT.rate(NT)
      } catch (dT) {
        console.warn("[gems-bought] a sound failed to play", dT)
      }
    }

    function XT(TT) {
      const wT = TT.getBoundingClientRect();
      if (0 === wT.width || 0 === wT.height) return !1;
      for (const NT of document.elementsFromPoint(wT.left + wT.width / 2, wT.top + wT.height / 2))
        if (null === NT.closest(".GemsBoughtScreen")) {
          if (TT.contains(NT)) return !0;
          if (!lT(NT)) return !1
        } return !1
    }
    const UT = .9;

    function lT(TT) {
      return !(TT instanceof HTMLImageElement || TT instanceof HTMLCanvasElement || TT instanceof HTMLVideoElement || TT instanceof HTMLIFrameElement || TT instanceof SVGElement) && [null, "::before", "::after"].every((wT => function(TT) {
        var wT;
        if ("none" !== TT.backgroundImage) return !1;
        const NT = null === (wT = /rgba?\(([^)]*)\)/.exec(TT.backgroundColor)) || void 0 === wT ? void 0 : wT[1].split(/[\s,/]+/).filter(Boolean)[3];
        return "transparent" === TT.backgroundColor || void 0 !== NT && Number(NT) < UT
      }(getComputedStyle(TT, wT))))
    }

    function bT(TT) {
      let {
        flight: wT,
        count: NT,
        total: yT,
        endAfterMs: rT = fT,
        takeHeld: xT,
        onDone: YT
      } = TT;
      const GT = (0, dT.useRef)([]),
        oT = (0, dT.useRef)(YT);
      oT.current = YT;
      const hT = (0, dT.useRef)(xT);
      hT.current = xT;
      const mT = (0, dT.useRef)(null);
      return (0, dT.useEffect)((() => {
        if (null === wT) return;
        const {
          landing: TT,
          fromX: dT,
          fromY: xT
        } = wT, YT = TT.getBoundingClientRect(), VT = YT.left + YT.width / 2, WT = YT.top + YT.height / 2, BT = null === mT.current;
        mT.current ??= hT.current();
        const FT = mT.current > 0 ? mT.current : yT,
          RT = Math.floor(FT / NT);
        let AT, DT = FT;
        ST.h.addInFlight(ST.e, BT ? FT - mT.current : FT);
        const fT = GT.current.slice(0, NT).map(((wT, yT) => {
          const YT = (120 * yT / Math.max(1, NT - 1) - 150) * Math.PI / 180,
            GT = 70 + 37 * yT % 41,
            hT = dT + Math.cos(YT) * GT,
            mT = xT + Math.sin(YT) * GT,
            BT = yT === NT - 1,
            FT = wT.animate([{
              transform: `translate(${dT}px, ${xT}px) scale(0.6)`,
              opacity: 0,
              easing: "ease-out"
            }, {
              transform: `translate(${hT}px, ${mT}px) scale(1.15)`,
              opacity: 1,
              offset: .18,
              easing: "ease-out"
            }, {
              transform: `translate(${hT}px, ${mT+4}px) scale(1)`,
              opacity: 1,
              offset: .4,
              easing: "cubic-bezier(0.55, 0, 1, 0.45)"
            }, {
              transform: `translate(${VT}px, ${WT}px) scale(0.55)`,
              opacity: 1
            }], {
              duration: MT,
              delay: NT > 1 ? uT * yT / (NT - 1) : 0,
              fill: "both"
            });
          return FT.onfinish = () => {
            wT.style.visibility = "hidden";
            const dT = BT ? DT : RT;
            DT -= dT, ST.h.addInFlight(ST.e, -dT), TT.animate([{
              scale: BT ? "1.22" : "1.12"
            }, {
              scale: "1"
            }], {
              duration: BT ? 380 : 140,
              easing: "ease-out"
            }), kT(BT ? "rpgHandleCoins1" : "pickUp", BT ? .45 : .3, BT ? 1 : 1 + .5 * yT / Math.max(1, NT - 1)), BT && (AT = setTimeout((() => {
              oT.current()
            }), rT))
          }, FT
        }));
        return () => {
          clearTimeout(AT);
          for (const TT of fT) TT.onfinish = null, TT.cancel();
          ST.h.addInFlight(ST.e, -DT)
        }
      }), [wT, NT, yT, rT]), (0, AT.jsx)(AT.Fragment, {
        children: Array.from({
          length: NT
        }, ((TT, wT) => (0, AT.jsx)("div", {
          ref: TT => {
            GT.current[wT] = TT
          },
          className: "GemsBoughtFlyingGem",
          children: (0, AT.jsx)(VT.e, {})
        }, wT)))
      })
    }
    var gT = NT(4513);
    const eT = 2600,
      LT = 1900,
      ET = 260,
      iT = 600,
      cT = 600,
      KT = 600,
      jT = new Set(["Escape", "Enter", " "]),
      PT = 240,
      qT = 250,
      zT = 580,
      sT = 920,
      aT = 1200,
      pT = [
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
      nT = [{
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

    function vT(TT) {
      var wT;
      let {
        bought: NT
      } = TT;
      const {
        t: yT
      } = (0, xT.G)(), [FT, RT] = (0, dT.useState)("load"), [MT, uT] = (0, dT.useState)(null), [fT, UT] = (0, dT.useState)(!1), [lT] = (0, dT.useState)(YT.c), vT = (0, dT.useRef)(null), JT = (0, dT.useRef)(null), OT = (0, dT.useRef)(FT);
      OT.current = FT;
      const CT = null !== (wT = nT[NT.tier]) && void 0 !== wT ? wT : nT[0],
        ZT = mT.d[NT.tier],
        IT = NT.bonus > 0 && null !== NT.bonusTrack,
        [tT, QT] = (0, dT.useState)(lT);
      (0, WT.g)(tT ? "unseen" : null), (0, dT.useEffect)((() => {
        const TT = setTimeout((() => {
          QT(!0)
        }), qT + 100);
        return () => {
          clearTimeout(TT)
        }
      }), []);
      const HT = !lT && void 0 !== NT.heldInWallet,
        Tw = (0, dT.useRef)(null),
        [ww, Nw] = (0, dT.useState)(!1);

      function dw() {
        var TT;
        let wT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ("show" !== OT.current) return;
        const NT = HT ? function() {
          for (const TT of ST.h.getLandings(ST.e))
            if (XT(TT)) return TT;
          return null
        }() : null;
        if (HT && null === NT && null === Tw.current && !wT) return UT(!0), void setTimeout((() => {
          xw.current(!0)
        }));
        const dT = null !== NT && void 0 !== NT ? NT : HT ? Tw.current : null,
          yT = null === (TT = vT.current) || void 0 === TT ? void 0 : TT.getBoundingClientRect();
        null !== dT && void 0 !== yT ? (Nw(null === NT), uT({
          landing: dT,
          fromX: yT.left + yT.width / 2,
          fromY: yT.top + yT.height / 2
        }), RT("fly")) : RT("exit")
      }

      function yw() {
        const TT = JT.current;
        "fly" === OT.current ? (0, BT.j)(NT) : "show" === OT.current && null !== TT && performance.now() - TT >= KT && dw()
      }
      const rw = (0, dT.useRef)(yw);
      rw.current = yw;
      const xw = (0, dT.useRef)(dw);
      xw.current = dw, (0, dT.useEffect)((() => {
        const TT = document.activeElement;
        TT instanceof HTMLElement && !TT.matches("input, textarea, [contenteditable]") && TT.blur();
        const wT = TT => {
          (jT.has(TT.key) || "Tab" === TT.key) && (TT.preventDefault(), TT.stopImmediatePropagation(), jT.has(TT.key) && !TT.repeat && rw.current())
        };
        return window.addEventListener("keydown", wT, {
          capture: !0
        }), () => {
          window.removeEventListener("keydown", wT, {
            capture: !0
          })
        }
      }), []);
      const [Yw, Gw] = (0, dT.useState)(!1);
      (0, dT.useEffect)((() => {
        let TT = !0;
        const wT = () => {
            TT && Gw(!0)
          },
          NT = setTimeout(wT, cT),
          dT = vT.current;
        dT && dT.decode().then(wT, wT);
        for (const yT of gT.d) GT.soundManager.preload(yT);
        return () => {
          TT = !1, clearTimeout(NT)
        }
      }), []), (0, dT.useEffect)((() => {
        Yw && tT && RT((TT => "load" === TT ? "show" : TT))
      }), [Yw, tT]), (0, dT.useEffect)((() => {
        if ("show" === FT) {
          JT.current = performance.now();
          const TT = [setTimeout((() => {
            kT(CT.sting, .7)
          }), PT), setTimeout((() => {
            kT("exp_collect", .4)
          }), zT), setTimeout((() => {
            UT(!0)
          }), aT), setTimeout((() => {
            IT && kT("harp_pling", .35)
          }), sT), setTimeout((() => {
            HT && xw.current()
          }), LT), setTimeout((() => {
            RT("exit")
          }), eT)];
          return () => {
            for (const wT of TT) clearTimeout(wT)
          }
        }
        if ("exit" === FT) {
          const TT = setTimeout((() => {
            (0, BT.j)(NT)
          }), lT ? 0 : ET);
          return () => {
            clearTimeout(TT)
          }
        }
      }), [FT, CT, IT, NT, lT, HT]);
      const ow = NT.amount + NT.bonus;
      return (0, AT.jsx)(oT.e, {
        className: "GemsBoughtScreen",
        close: yw,
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "gemsBought",
        closeOnPressBackground: !1,
        escDoesExit: !1,
        children: (0, AT.jsxs)("div", {
          className: rT()("GemsBought", `GemsBought_${FT}`, `GemsBought_tier${NT.tier}`, {
            GemsBoughtBig: CT.big,
            GemsBoughtOwnWallet: ww
          }),
          style: {
            "--reachScale": CT.reach,
            "--stampFrom": CT.stampFrom
          },
          role: "dialog",
          "aria-modal": "true",
          "aria-label": yT("gemsBought:label", {
            amount: ow.toLocaleString()
          }),
          children: [(0, AT.jsx)("div", {
            className: "GemsBoughtBackdrop",
            onAnimationEnd: TT => {
              TT.target === TT.currentTarget && QT(!0)
            }
          }), (0, AT.jsxs)("div", {
            className: "GemsBoughtStage",
            children: [(0, AT.jsx)("div", {
              className: "GemsBoughtRays"
            }), (0, AT.jsx)("div", {
              className: "GemsBoughtGlow"
            }), (0, AT.jsx)("div", {
              className: "GemsBoughtRing"
            }), CT.big && (0, AT.jsx)("div", {
              className: "GemsBoughtRing GemsBoughtRingSecond"
            }), (0, AT.jsx)("div", {
              className: "GemsBoughtShards",
              children: pT.slice(0, CT.shards).map(((TT, wT) => {
                let [NT, dT] = TT;
                return (0, AT.jsx)("div", {
                  className: "GemsBoughtShard",
                  style: {
                    "--angle": `${NT}deg`,
                    "--reach": dT,
                    "--delay": wT % 4 * 25 + "ms"
                  },
                  children: (0, AT.jsx)(VT.e, {})
                }, wT)
              }))
            }), (0, AT.jsx)("div", {
              className: "GemsBoughtPileDrop",
              children: (0, AT.jsx)("img", {
                ref: vT,
                className: "GemsBoughtPile",
                src: ZT,
                alt: "",
                draggable: !1
              })
            })]
          }), (0, AT.jsxs)("div", {
            className: "GemsBoughtText",
            children: [(0, AT.jsx)("div", {
              className: "GemsBoughtTitle SmallTextBold",
              children: yT("gemsBought:title")
            }), (0, AT.jsxs)("div", {
              className: "GemsBoughtAmount",
              children: [(0, AT.jsx)("div", {
                className: "GemsBoughtAmountFlash"
              }), (0, AT.jsx)(VT.e, {}), (0, AT.jsx)("span", {
                children: NT.amount.toLocaleString()
              })]
            }), (0, AT.jsx)("div", {
              className: "GemsBoughtName SmallTextBold",
              children: yT("gemsBought:superGems")
            }), IT && (0, AT.jsx)("div", {
              className: "GemsBoughtBonus",
              children: (0, AT.jsx)(hT.b, {
                track: NT.bonusTrack,
                compact: !0,
                kicker: yT("seasonPass:title"),
                name: yT("superGemBonuses:bonus", {
                  bonus: NT.bonus.toLocaleString()
                })
              })
            })]
          }), HT && (fT || null !== MT) && (0, AT.jsxs)(AT.Fragment, {
            children: [(0, AT.jsx)(DT, {
              ref: Tw,
              counting: ww
            }), (0, AT.jsx)(bT, {
              flight: MT,
              count: CT.walletGems,
              total: ow,
              endAfterMs: ww ? iT : void 0,
              takeHeld: () => (0, BT.G)(NT),
              onDone: () => {
                ww ? RT("exit") : (0, BT.j)(NT)
              }
            })]
          }), (0, AT.jsx)("button", {
            type: "button",
            className: "GemsBoughtTap",
            "data-pad-default-focus": !0,
            "aria-label": yT("gemsBought:tapToContinue"),
            onClick: yw
          })]
        })
      })
    }
  },
  37048: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT
    });
    var dT = NT(3200);

    function yT(TT) {
      return TT === (0, dT.e)().ZC ? (0, dT.e)().wZ : TT
    }
  },
  37034: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      soundManager: () => bT,
      soundVolumes: () => XT
    });
    var dT = NT(12045),
      yT = NT(884),
      rT = NT(7311),
      xT = NT(12043),
      YT = NT(37039),
      GT = NT(37087),
      oT = NT(37048),
      VT = NT(443),
      hT = NT.n(VT),
      mT = NT(3200),
      WT = NT(37079),
      BT = NT(32),
      FT = NT(26),
      RT = NT(37052),
      ST = NT(37054),
      AT = NT(37056),
      DT = NT(37058),
      MT = NT(37073),
      uT = NT(37075),
      fT = NT(37077);
    const kT = new Set(["note"]),
      XT = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const UT = {
      stop: () => UT,
      fade: () => UT,
      rate: () => UT,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => UT,
      setPannerAttr: () => UT,
      setPosition: () => UT,
      setMuffle: () => UT
    };
    class lT {
      constructor(TT, wT) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new GT.h, this._volumeMultiplier.setMultiplierType("globalVolume", wT), this._howl = (0, YT.countDecodesAs)(new rT.Howl({
          src: [...(0, dT.q)(TT).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const wT = this._howl.play(xT.b);
        TT && this._howl.loop(!0, wT);
        let NT = 1;
        (0, xT.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), wT);
        const dT = {
          stop: () => {
            var TT;
            return null === (TT = this.liveHowl()) || void 0 === TT || TT.stop(wT), dT
          },
          fade: (TT, NT, yT) => {
            var rT;
            return null === (rT = this.liveHowl()) || void 0 === rT || rT.fade(TT, NT, yT, wT), dT
          },
          rate: TT => {
            var NT;
            return null === (NT = this.liveHowl()) || void 0 === NT || NT.rate(TT, wT), dT
          },
          stopsAtOnce: () => this._howl.playing(wT) && !this._howl._playLock,
          isAlive: () => {
            const TT = this._howl._soundById(wT);
            return !this._loadFailed && !!TT && !TT._ended
          },
          getDurationMs: () => this._howl._soundById(wT) ? 1e3 * this._howl.duration(wT) / this._howl.rate(wT) : 0,
          getVolume: () => NT * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => NT,
          setRelativeVolume: TT => {
            if (TT > 1) throw new Error("Volume should be <= 1");
            NT = FT.b.get("soundOnFromAd") ? TT : 0;
            const yT = this.liveHowl();
            return yT && (0, xT.f)(yT, Math.min(1, NT * this._volumeMultiplier.getTotalMultipliedVal()), wT), dT
          },
          setPannerAttr: TT => {
            let {
              coneInnerAngle: NT,
              coneOuterAngle: yT = 360,
              coneOuterGain: rT,
              distanceModel: xT,
              maxDistance: YT,
              panningModel: GT,
              refDistance: oT,
              rolloffFactor: VT
            } = TT;
            return this._setPannerAttr({
              id: wT,
              coneInnerAngle: NT,
              coneOuterAngle: yT,
              coneOuterGain: rT,
              distanceModel: xT,
              maxDistance: YT,
              panningModel: GT,
              refDistance: oT,
              rolloffFactor: VT
            }), dT
          },
          setPosition: TT => {
            var NT;
            return null === (NT = this.liveHowl()) || void 0 === NT || NT.pos(TT[2], TT[1], TT[0], wT), dT
          },
          setMuffle: TT => {
            const NT = this.liveHowl();
            return NT && (0, fT.d)(NT, wT, TT), dT
          }
        };
        return dT
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, xT.h)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(TT) {
        this._volumeMultiplier.setMultiplierType("globalVolume", TT), this._howl.volume(TT)
      }
      _setPannerAttr(TT) {
        let {
          id: wT,
          coneInnerAngle: NT = 360,
          coneOuterAngle: dT = 360,
          coneOuterGain: yT = 0,
          distanceModel: rT = "inverse",
          maxDistance: xT = 1e3,
          panningModel: YT = "HRTF",
          refDistance: GT = WT.d,
          rolloffFactor: oT = 1
        } = TT;
        const VT = this.liveHowl();
        if (null === VT) return;
        VT.pannerAttr({
          coneOuterAngle: dT
        }, wT);
        const hT = {
          coneInnerAngle: NT,
          coneOuterAngle: dT,
          coneOuterGain: yT,
          distanceModel: rT,
          maxDistance: xT,
          panningModel: YT,
          refDistance: GT,
          rolloffFactor: oT
        };
        VT.pannerAttr(hT, wT)
      }
    }
    const bT = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new RT.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, BT.h.subscribe("appManagerUpdated|soundVolume", (TT => {
          const wT = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const NT of wT) NT.setGlobalVolume(TT)
        }))
      }
      play(TT, wT) {
        var NT;
        let rT, xT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (NT = (0, mT.e)()) || void 0 === NT ? void 0 : NT.wZ,
          YT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : WT.c,
          GT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : WT.d,
          VT = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var BT;
        (0, mT.e)() ? rT = !!Array.isArray(xT) || (0, oT.b)(xT) !== (null === (BT = (0, mT.e)()) || void 0 === BT ? void 0 : BT.wZ): rT = !1;
        const FT = (0, dT.k)(TT),
          ST = this.loadSound(rT ? this.spatialSounds : this.stereoSounds, TT);
        if (!rT) {
          const TT = ST.play(VT);
          return TT.setRelativeVolume(wT), TT
        }
        const AT = (0, mT.e)(),
          DT = Array.isArray(xT) ? xT : AT.lK.XM(xT),
          MT = AT.lK.XM(AT.wZ);
        if (!DT || hT().sqrDist(DT, MT) > YT * YT) return UT;
        let fT;
        if (!VT) {
          if (!this.spatialVoices.admit({
              group: kT.has(FT) ? null : (0, RT.m)(TT),
              loudness: (0, RT.i)(wT, hT().gx(DT, MT), GT),
              startMs: performance.now(),
              getDurationMs: () => {
                var TT, wT;
                return null !== (TT = null === (wT = fT) || void 0 === wT ? void 0 : wT.getDurationMs()) && void 0 !== TT ? TT : 0
              },
              isAlive: () => {
                var TT, wT;
                return null !== (TT = null === (wT = fT) || void 0 === wT ? void 0 : wT.isAlive()) && void 0 !== TT && TT
              },
              canStop: () => {
                var TT, wT;
                return null !== (TT = null === (wT = fT) || void 0 === wT ? void 0 : wT.stopsAtOnce()) && void 0 !== TT && TT
              },
              stop: () => {
                var TT;
                null === (TT = fT) || void 0 === TT || TT.stop()
              }
            })) return UT
        }
        return fT = ST.play(VT), fT.setRelativeVolume(wT), fT.setPannerAttr({
          refDistance: GT
        }), fT.setPosition([DT[0], DT[1] + yT.e.FW * yT.e.playerEyeToHeightRatio, DT[2]]), !VT && (0, uT.i)() && (0, uT.f)(FT, TT, DT[0] - MT[0], DT[2] - MT[2]), fT
      }
      preload(TT) {
        const wT = (0, dT.n)(TT) ? [TT] : (0, dT.r)(TT);
        if (0 === wT.length) throw new Error(`Invalid sound name ${TT} (no sound has it or starts with it)`);
        for (const NT of wT) this.loadSound(this.stereoSounds, NT)
      }
      preloadAtIdle(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DT.c;
        const NT = TT.filter((TT => !this.idlePreloads.has(TT)));
        for (const yT of NT) this.idlePreloads.add(yT);
        const dT = this.idlePreloadGeneration;
        (0, AT.b)(NT, {
          ...wT,
          Vd: () => dT !== this.idlePreloadGeneration,
          fetchFile: TT => {
            this.idlePreloads.delete(TT);
            try {
              return this.preload(TT), Promise.resolve()
            } catch (wT) {
              return Promise.reject(wT)
            }
          }
        })
      }
      loadSound(TT, wT) {
        const NT = TT[wT];
        if (NT) return NT;
        const yT = this.makeSound(TT, wT);
        for (const xT of null !== (rT = (0, dT.o)(wT)) && void 0 !== rT ? rT : []) {
          var rT;
          TT[xT] || this.makeSound(TT, xT)
        }
        return yT
      }
      makeSound(TT, wT) {
        (0, DT.f)(wT);
        const NT = new lT(wT, FT.b.get("soundVolume"));
        return TT[wT] = NT, NT
      }
      freeSoundsAfterGame() {
        (0, MT.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const TT of [this.stereoSounds, this.spatialSounds])
          for (const [wT, NT] of Object.entries(TT)) !ST.b.has((0, dT.k)(wT)) && NT.loaded() && (NT.unloadOnceIdle(), delete TT[wT])
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);