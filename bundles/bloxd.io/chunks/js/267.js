export const id = 267;
export const ids = [267, 268];
export const modules = {
  38027: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      GemsBought: () => vD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(1447),
      dD = FD(4575),
      uD = FD(38034),
      pD = FD(6738),
      zD = FD(2449),
      jD = FD(4838),
      tD = FD(2349),
      eD = FD(5868),
      yD = FD(4563),
      hD = FD(2335),
      rD = FD(2326),
      GD = FD(2340),
      BD = FD(1349);
    const LD = (0, kD.forwardRef)((function(DD, JD) {
        var FD, kD;
        let {
          counting: sD
        } = DD;
        const UD = null !== (FD = null === (kD = (0, hD.e)(rD.premiumCurrencyWalletStore, !1).data) || void 0 === kD ? void 0 : kD.balance) && void 0 !== FD ? FD : null,
          xD = (0, GD.l)(GD.d, null !== UD && void 0 !== UD ? UD : 0, sD);
        return (0, BD.jsx)("div", {
          ref: JD,
          className: "GemsBoughtWallet",
          children: (0, BD.jsx)(zD.d, {
            className: "PremiumCurrencyAmountBalance",
            amount: null === UD ? null : xD
          })
        })
      })),
      SD = 520,
      fD = 220,
      nD = 100;

    function qD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      try {
        const kD = uD.soundManager.play(DD, JD);
        1 !== FD && kD.rate(FD)
      } catch (kD) {
        console.warn("[gems-bought] a sound failed to play", kD)
      }
    }

    function ID(DD) {
      const JD = DD.getBoundingClientRect();
      if (0 === JD.width || 0 === JD.height) return !1;
      for (const FD of document.elementsFromPoint(JD.left + JD.width / 2, JD.top + JD.height / 2))
        if (null === FD.closest(".GemsBoughtScreen")) {
          if (DD.contains(FD)) return !0;
          if (!CD(FD)) return !1
        } return !1
    }
    const cD = .9;

    function CD(DD) {
      return !(DD instanceof HTMLImageElement || DD instanceof HTMLCanvasElement || DD instanceof HTMLVideoElement || DD instanceof HTMLIFrameElement || DD instanceof SVGElement) && [null, "::before", "::after"].every((JD => function(DD) {
        var JD;
        if ("none" !== DD.backgroundImage) return !1;
        const FD = null === (JD = /rgba?\(([^)]*)\)/.exec(DD.backgroundColor)) || void 0 === JD ? void 0 : JD[1].split(/[\s,/]+/).filter(Boolean)[3];
        return "transparent" === DD.backgroundColor || void 0 !== FD && Number(FD) < cD
      }(getComputedStyle(DD, JD))))
    }

    function ZD(DD) {
      let {
        flight: JD,
        count: FD,
        total: sD,
        endAfterMs: UD = nD,
        takeHeld: xD,
        onDone: dD
      } = DD;
      const uD = (0, kD.useRef)([]),
        pD = (0, kD.useRef)(dD);
      pD.current = dD;
      const jD = (0, kD.useRef)(xD);
      jD.current = xD;
      const tD = (0, kD.useRef)(null);
      return (0, kD.useEffect)((() => {
        if (null === JD) return;
        const {
          landing: DD,
          fromX: kD,
          fromY: xD
        } = JD, dD = DD.getBoundingClientRect(), zD = dD.left + dD.width / 2, eD = dD.top + dD.height / 2, yD = null === tD.current;
        tD.current ??= jD.current();
        const hD = tD.current > 0 ? tD.current : sD,
          rD = Math.floor(hD / FD);
        let BD, LD = hD;
        GD.f.addInFlight(GD.d, yD ? hD - tD.current : hD);
        const nD = uD.current.slice(0, FD).map(((JD, sD) => {
          const dD = (120 * sD / Math.max(1, FD - 1) - 150) * Math.PI / 180,
            uD = 70 + 37 * sD % 41,
            jD = kD + Math.cos(dD) * uD,
            tD = xD + Math.sin(dD) * uD,
            yD = sD === FD - 1,
            hD = JD.animate([{
              transform: `translate(${kD}px, ${xD}px) scale(0.6)`,
              opacity: 0,
              easing: "ease-out"
            }, {
              transform: `translate(${jD}px, ${tD}px) scale(1.15)`,
              opacity: 1,
              offset: .18,
              easing: "ease-out"
            }, {
              transform: `translate(${jD}px, ${tD+4}px) scale(1)`,
              opacity: 1,
              offset: .4,
              easing: "cubic-bezier(0.55, 0, 1, 0.45)"
            }, {
              transform: `translate(${zD}px, ${eD}px) scale(0.55)`,
              opacity: 1
            }], {
              duration: SD,
              delay: FD > 1 ? fD * sD / (FD - 1) : 0,
              fill: "both"
            });
          return hD.onfinish = () => {
            JD.style.visibility = "hidden";
            const kD = yD ? LD : rD;
            LD -= kD, GD.f.addInFlight(GD.d, -kD), DD.animate([{
              scale: yD ? "1.22" : "1.12"
            }, {
              scale: "1"
            }], {
              duration: yD ? 380 : 140,
              easing: "ease-out"
            }), qD(yD ? "rpgHandleCoins1" : "pickUp", yD ? .45 : .3, yD ? 1 : 1 + .5 * sD / Math.max(1, FD - 1)), yD && (BD = setTimeout((() => {
              pD.current()
            }), UD))
          }, hD
        }));
        return () => {
          clearTimeout(BD);
          for (const DD of nD) DD.onfinish = null, DD.cancel();
          GD.f.addInFlight(GD.d, -LD)
        }
      }), [JD, FD, sD, UD]), (0, BD.jsx)(BD.Fragment, {
        children: Array.from({
          length: FD
        }, ((DD, JD) => (0, BD.jsx)("div", {
          ref: DD => {
            uD.current[JD] = DD
          },
          className: "GemsBoughtFlyingGem",
          children: (0, BD.jsx)(zD.f, {})
        }, JD)))
      })
    }
    var VD = FD(4561);
    const bD = 2600,
      TD = 1900,
      iD = 260,
      mD = 600,
      KD = 600,
      ED = 600,
      YD = new Set(["Escape", "Enter", " "]),
      MD = 240,
      ND = 250,
      aD = 580,
      RD = 920,
      HD = 1200,
      oD = [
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
      gD = [{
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

    function vD(DD) {
      var JD;
      let {
        bought: FD
      } = DD;
      const {
        t: sD
      } = (0, xD.I)(), [hD, rD] = (0, kD.useState)("load"), [SD, fD] = (0, kD.useState)(null), [nD, cD] = (0, kD.useState)(!1), [CD] = (0, kD.useState)(dD.b), vD = (0, kD.useRef)(null), PD = (0, kD.useRef)(null), lD = (0, kD.useRef)(hD);
      lD.current = hD;
      const OD = null !== (JD = gD[FD.tier]) && void 0 !== JD ? JD : gD[0],
        QD = tD.e[FD.tier],
        XD = FD.bonus > 0 && null !== FD.bonusTrack,
        [wD, WD] = (0, kD.useState)(CD);
      (0, eD.h)(wD ? "unseen" : null), (0, kD.useEffect)((() => {
        const DD = setTimeout((() => {
          WD(!0)
        }), ND + 100);
        return () => {
          clearTimeout(DD)
        }
      }), []);
      const AD = !CD && void 0 !== FD.heldInWallet,
        DJ = (0, kD.useRef)(null),
        [JJ, FJ] = (0, kD.useState)(!1);

      function kJ() {
        var DD;
        let JD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ("show" !== lD.current) return;
        const FD = AD ? function() {
          for (const DD of GD.f.getLandings(GD.d))
            if (ID(DD)) return DD;
          return null
        }() : null;
        if (AD && null === FD && null === DJ.current && !JD) return cD(!0), void setTimeout((() => {
          xJ.current(!0)
        }));
        const kD = null !== FD && void 0 !== FD ? FD : AD ? DJ.current : null,
          sD = null === (DD = vD.current) || void 0 === DD ? void 0 : DD.getBoundingClientRect();
        null !== kD && void 0 !== sD ? (FJ(null === FD), fD({
          landing: kD,
          fromX: sD.left + sD.width / 2,
          fromY: sD.top + sD.height / 2
        }), rD("fly")) : rD("exit")
      }

      function sJ() {
        const DD = PD.current;
        "fly" === lD.current ? (0, yD.h)(FD) : "show" === lD.current && null !== DD && performance.now() - DD >= ED && kJ()
      }
      const UJ = (0, kD.useRef)(sJ);
      UJ.current = sJ;
      const xJ = (0, kD.useRef)(kJ);
      xJ.current = kJ, (0, kD.useEffect)((() => {
        const DD = document.activeElement;
        DD instanceof HTMLElement && !DD.matches("input, textarea, [contenteditable]") && DD.blur();
        const JD = DD => {
          (YD.has(DD.key) || "Tab" === DD.key) && (DD.preventDefault(), DD.stopImmediatePropagation(), YD.has(DD.key) && !DD.repeat && UJ.current())
        };
        return window.addEventListener("keydown", JD, {
          capture: !0
        }), () => {
          window.removeEventListener("keydown", JD, {
            capture: !0
          })
        }
      }), []);
      const [dJ, uJ] = (0, kD.useState)(!1);
      (0, kD.useEffect)((() => {
        let DD = !0;
        const JD = () => {
            DD && uJ(!0)
          },
          FD = setTimeout(JD, KD),
          kD = vD.current;
        kD && kD.decode().then(JD, JD);
        for (const sD of VD.d) uD.soundManager.preload(sD);
        return () => {
          DD = !1, clearTimeout(FD)
        }
      }), []), (0, kD.useEffect)((() => {
        dJ && wD && rD((DD => "load" === DD ? "show" : DD))
      }), [dJ, wD]), (0, kD.useEffect)((() => {
        if ("show" === hD) {
          PD.current = performance.now();
          const DD = [setTimeout((() => {
            qD(OD.sting, .7)
          }), MD), setTimeout((() => {
            qD("exp_collect", .4)
          }), aD), setTimeout((() => {
            cD(!0)
          }), HD), setTimeout((() => {
            XD && qD("harp_pling", .35)
          }), RD), setTimeout((() => {
            AD && xJ.current()
          }), TD), setTimeout((() => {
            rD("exit")
          }), bD)];
          return () => {
            for (const JD of DD) clearTimeout(JD)
          }
        }
        if ("exit" === hD) {
          const DD = setTimeout((() => {
            (0, yD.h)(FD)
          }), CD ? 0 : iD);
          return () => {
            clearTimeout(DD)
          }
        }
      }), [hD, OD, XD, FD, CD, AD]);
      const pJ = FD.amount + FD.bonus;
      return (0, BD.jsx)(pD.d, {
        className: "GemsBoughtScreen",
        close: sJ,
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "gemsBought",
        closeOnPressBackground: !1,
        escDoesExit: !1,
        children: (0, BD.jsxs)("div", {
          className: UD()("GemsBought", `GemsBought_${hD}`, `GemsBought_tier${FD.tier}`, {
            GemsBoughtBig: OD.big,
            GemsBoughtOwnWallet: JJ
          }),
          style: {
            "--reachScale": OD.reach,
            "--stampFrom": OD.stampFrom
          },
          role: "dialog",
          "aria-modal": "true",
          "aria-label": sD("gemsBought:label", {
            amount: pJ.toLocaleString()
          }),
          children: [(0, BD.jsx)("div", {
            className: "GemsBoughtBackdrop",
            onAnimationEnd: DD => {
              DD.target === DD.currentTarget && WD(!0)
            }
          }), (0, BD.jsxs)("div", {
            className: "GemsBoughtStage",
            children: [(0, BD.jsx)("div", {
              className: "GemsBoughtRays"
            }), (0, BD.jsx)("div", {
              className: "GemsBoughtGlow"
            }), (0, BD.jsx)("div", {
              className: "GemsBoughtRing"
            }), OD.big && (0, BD.jsx)("div", {
              className: "GemsBoughtRing GemsBoughtRingSecond"
            }), (0, BD.jsx)("div", {
              className: "GemsBoughtShards",
              children: oD.slice(0, OD.shards).map(((DD, JD) => {
                let [FD, kD] = DD;
                return (0, BD.jsx)("div", {
                  className: "GemsBoughtShard",
                  style: {
                    "--angle": `${FD}deg`,
                    "--reach": kD,
                    "--delay": JD % 4 * 25 + "ms"
                  },
                  children: (0, BD.jsx)(zD.f, {})
                }, JD)
              }))
            }), (0, BD.jsx)("div", {
              className: "GemsBoughtPileDrop",
              children: (0, BD.jsx)("img", {
                ref: vD,
                className: "GemsBoughtPile",
                src: QD,
                alt: "",
                draggable: !1
              })
            })]
          }), (0, BD.jsxs)("div", {
            className: "GemsBoughtText",
            children: [(0, BD.jsx)("div", {
              className: "GemsBoughtTitle SmallTextBold",
              children: sD("gemsBought:title")
            }), (0, BD.jsxs)("div", {
              className: "GemsBoughtAmount",
              children: [(0, BD.jsx)("div", {
                className: "GemsBoughtAmountFlash"
              }), (0, BD.jsx)(zD.f, {}), (0, BD.jsx)("span", {
                children: FD.amount.toLocaleString()
              })]
            }), (0, BD.jsx)("div", {
              className: "GemsBoughtName SmallTextBold",
              children: sD("gemsBought:superGems")
            }), XD && (0, BD.jsx)("div", {
              className: "GemsBoughtBonus",
              children: (0, BD.jsx)(jD.e, {
                track: FD.bonusTrack,
                compact: !0,
                kicker: sD("seasonPass:title"),
                name: sD("superGemBonuses:bonus", {
                  bonus: FD.bonus.toLocaleString()
                })
              })
            })]
          }), AD && (nD || null !== SD) && (0, BD.jsxs)(BD.Fragment, {
            children: [(0, BD.jsx)(LD, {
              ref: DJ,
              counting: JJ
            }), (0, BD.jsx)(ZD, {
              flight: SD,
              count: OD.walletGems,
              total: pJ,
              endAfterMs: JJ ? mD : void 0,
              takeHeld: () => (0, yD.E)(FD),
              onDone: () => {
                JJ ? rD("exit") : (0, yD.h)(FD)
              }
            })]
          }), (0, BD.jsx)("button", {
            type: "button",
            className: "GemsBoughtTap",
            "data-pad-default-focus": !0,
            "aria-label": sD("gemsBought:tapToContinue"),
            onClick: sJ
          })]
        })
      })
    }
  },
  38043: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => sD
    });
    var kD = FD(3278);

    function sD(DD) {
      return DD === (0, kD.e)().XE ? (0, kD.e)().pY : DD
    }
  },
  38034: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      soundManager: () => ZD,
      soundVolumes: () => ID
    });
    var kD = FD(12619),
      sD = FD(870),
      UD = FD(7616),
      xD = FD(12612),
      dD = FD(38040),
      uD = FD(38095),
      pD = FD(38043),
      zD = FD(439),
      jD = FD.n(zD),
      tD = FD(3278),
      eD = FD(38087),
      yD = FD(22),
      hD = FD(18),
      rD = FD(38047),
      GD = FD(38054),
      BD = FD(38059),
      LD = FD(38062),
      SD = FD(38075),
      fD = FD(38077),
      nD = FD(38084);
    const qD = new Set(["note"]),
      ID = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const cD = {
      stop: () => cD,
      fade: () => cD,
      rate: () => cD,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => cD,
      setPannerAttr: () => cD,
      setPosition: () => cD,
      setMuffle: () => cD
    };
    class CD {
      constructor(DD, JD) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new uD.f, this._volumeMultiplier.setMultiplierType("globalVolume", JD), this._howl = (0, dD.countDecodesAs)(new UD.Howl({
          src: [...(0, kD.z)(DD).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JD = this._howl.play(xD.c);
        DD && this._howl.loop(!0, JD);
        let FD = 1;
        (0, xD.e)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), JD);
        const kD = {
          stop: () => {
            var DD;
            return null === (DD = this.liveHowl()) || void 0 === DD || DD.stop(JD), kD
          },
          fade: (DD, FD, sD) => {
            var UD;
            return null === (UD = this.liveHowl()) || void 0 === UD || UD.fade(DD, FD, sD, JD), kD
          },
          rate: DD => {
            var FD;
            return null === (FD = this.liveHowl()) || void 0 === FD || FD.rate(DD, JD), kD
          },
          stopsAtOnce: () => this._howl.playing(JD) && !this._howl._playLock,
          isAlive: () => {
            const DD = this._howl._soundById(JD);
            return !this._loadFailed && !!DD && !DD._ended
          },
          getDurationMs: () => this._howl._soundById(JD) ? 1e3 * this._howl.duration(JD) / this._howl.rate(JD) : 0,
          getVolume: () => FD * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => FD,
          setRelativeVolume: DD => {
            if (DD > 1) throw new Error("Volume should be <= 1");
            FD = hD.e.get("soundOnFromAd") ? DD : 0;
            const sD = this.liveHowl();
            return sD && (0, xD.e)(sD, Math.min(1, FD * this._volumeMultiplier.getTotalMultipliedVal()), JD), kD
          },
          setPannerAttr: DD => {
            let {
              coneInnerAngle: FD,
              coneOuterAngle: sD = 360,
              coneOuterGain: UD,
              distanceModel: xD,
              maxDistance: dD,
              panningModel: uD,
              refDistance: pD,
              rolloffFactor: zD
            } = DD;
            return this._setPannerAttr({
              id: JD,
              coneInnerAngle: FD,
              coneOuterAngle: sD,
              coneOuterGain: UD,
              distanceModel: xD,
              maxDistance: dD,
              panningModel: uD,
              refDistance: pD,
              rolloffFactor: zD
            }), kD
          },
          setPosition: DD => {
            var FD;
            return null === (FD = this.liveHowl()) || void 0 === FD || FD.pos(DD[2], DD[1], DD[0], JD), kD
          },
          setMuffle: DD => {
            const FD = this.liveHowl();
            return FD && (0, nD.d)(FD, JD, DD), kD
          }
        };
        return kD
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, xD.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(DD) {
        this._volumeMultiplier.setMultiplierType("globalVolume", DD), this._howl.volume(DD)
      }
      _setPannerAttr(DD) {
        let {
          id: JD,
          coneInnerAngle: FD = 360,
          coneOuterAngle: kD = 360,
          coneOuterGain: sD = 0,
          distanceModel: UD = "inverse",
          maxDistance: xD = 1e3,
          panningModel: dD = "HRTF",
          refDistance: uD = eD.e,
          rolloffFactor: pD = 1
        } = DD;
        const zD = this.liveHowl();
        if (null === zD) return;
        zD.pannerAttr({
          coneOuterAngle: kD
        }, JD);
        const jD = {
          coneInnerAngle: FD,
          coneOuterAngle: kD,
          coneOuterGain: sD,
          distanceModel: UD,
          maxDistance: xD,
          panningModel: dD,
          refDistance: uD,
          rolloffFactor: pD
        };
        zD.pannerAttr(jD, JD)
      }
    }
    const ZD = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new rD.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, yD.h.subscribe("appManagerUpdated|soundVolume", (DD => {
          const JD = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const FD of JD) FD.setGlobalVolume(DD)
        }))
      }
      play(DD, JD) {
        var FD;
        let UD, xD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (FD = (0, tD.e)()) || void 0 === FD ? void 0 : FD.pY,
          dD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : eD.c,
          uD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : eD.e,
          zD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var yD;
        (0, tD.e)() ? UD = !!Array.isArray(xD) || (0, pD.b)(xD) !== (null === (yD = (0, tD.e)()) || void 0 === yD ? void 0 : yD.pY): UD = !1;
        const hD = (0, kD.o)(DD),
          GD = this.loadSound(UD ? this.spatialSounds : this.stereoSounds, DD);
        if (!UD) {
          const DD = GD.play(zD);
          return DD.setRelativeVolume(JD), DD
        }
        const BD = (0, tD.e)(),
          LD = Array.isArray(xD) ? xD : BD.wZ.PB(xD),
          SD = BD.wZ.PB(BD.pY);
        if (!LD || jD().sqrDist(LD, SD) > dD * dD) return cD;
        let nD;
        if (!zD) {
          if (!this.spatialVoices.admit({
              group: qD.has(hD) ? null : (0, rD.j)(DD),
              loudness: (0, rD.g)(JD, jD().Dp(LD, SD), uD),
              startMs: performance.now(),
              getDurationMs: () => {
                var DD, JD;
                return null !== (DD = null === (JD = nD) || void 0 === JD ? void 0 : JD.getDurationMs()) && void 0 !== DD ? DD : 0
              },
              isAlive: () => {
                var DD, JD;
                return null !== (DD = null === (JD = nD) || void 0 === JD ? void 0 : JD.isAlive()) && void 0 !== DD && DD
              },
              canStop: () => {
                var DD, JD;
                return null !== (DD = null === (JD = nD) || void 0 === JD ? void 0 : JD.stopsAtOnce()) && void 0 !== DD && DD
              },
              stop: () => {
                var DD;
                null === (DD = nD) || void 0 === DD || DD.stop()
              }
            })) return cD
        }
        return nD = GD.play(zD), nD.setRelativeVolume(JD), nD.setPannerAttr({
          refDistance: uD
        }), nD.setPosition([LD[0], LD[1] + sD.g.ke * sD.g.playerEyeToHeightRatio, LD[2]]), !zD && (0, fD.k)() && (0, fD.h)(hD, DD, LD[0] - SD[0], LD[2] - SD[2]), nD
      }
      preload(DD) {
        const JD = (0, kD.v)(DD) ? [DD] : (0, kD.A)(DD);
        if (0 === JD.length) throw new Error(`Invalid sound name ${DD} (no sound has it or starts with it)`);
        for (const FD of JD) this.loadSound(this.stereoSounds, FD)
      }
      preloadAtIdle(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LD.d;
        const FD = DD.filter((DD => !this.idlePreloads.has(DD)));
        for (const sD of FD) this.idlePreloads.add(sD);
        const kD = this.idlePreloadGeneration;
        (0, BD.b)(FD, {
          ...JD,
          yD: () => kD !== this.idlePreloadGeneration,
          fetchFile: DD => {
            this.idlePreloads.delete(DD);
            try {
              return this.preload(DD), Promise.resolve()
            } catch (JD) {
              return Promise.reject(JD)
            }
          }
        })
      }
      loadSound(DD, JD) {
        const FD = DD[JD];
        if (FD) return FD;
        const sD = this.makeSound(DD, JD);
        for (const xD of null !== (UD = (0, kD.y)(JD)) && void 0 !== UD ? UD : []) {
          var UD;
          DD[xD] || this.makeSound(DD, xD)
        }
        return sD
      }
      makeSound(DD, JD) {
        (0, LD.g)(JD);
        const FD = new CD(JD, hD.e.get("soundVolume"));
        return DD[JD] = FD, FD
      }
      freeSoundsAfterGame() {
        (0, SD.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const DD of [this.stereoSounds, this.spatialSounds])
          for (const [JD, FD] of Object.entries(DD)) !GD.c.has((0, kD.o)(JD)) && FD.loaded() && (FD.unloadOnceIdle(), delete DD[JD])
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);