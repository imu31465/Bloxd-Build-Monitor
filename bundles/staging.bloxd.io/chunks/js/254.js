export const id = 254;
export const ids = [254, 255];
export const modules = {
  37817: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      GemsBought: () => nY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(1517),
      BY = bY(4630),
      VY = bY(37820),
      yY = bY(6682),
      pY = bY(4120),
      ZY = bY(4823),
      fY = bY(3067),
      CY = bY(5769),
      oY = bY(4608),
      FY = bY(4497),
      xY = bY(4492),
      KY = bY(4499),
      eY = bY(1418);
    const DY = (0, lY.forwardRef)((function(YY, QY) {
        var bY, lY;
        let {
          counting: HY
        } = YY;
        const vY = null !== (bY = null === (lY = (0, FY.j)(xY.premiumCurrencyWalletStore, !1).data) || void 0 === lY ? void 0 : lY.balance) && void 0 !== bY ? bY : null,
          qY = (0, KY.m)(KY.e, null !== vY && void 0 !== vY ? vY : 0, HY);
        return (0, eY.jsx)("div", {
          ref: QY,
          className: "GemsBoughtWallet",
          children: (0, eY.jsx)(pY.c, {
            className: "PremiumCurrencyAmountBalance",
            amount: null === vY ? null : qY
          })
        })
      })),
      GY = 520,
      AY = 220,
      LY = 100;

    function mY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      try {
        const lY = VY.soundManager.play(YY, QY);
        1 !== bY && lY.rate(bY)
      } catch (lY) {
        console.warn("[gems-bought] a sound failed to play", lY)
      }
    }

    function PY(YY) {
      const QY = YY.getBoundingClientRect();
      if (0 === QY.width || 0 === QY.height) return !1;
      for (const bY of document.elementsFromPoint(QY.left + QY.width / 2, QY.top + QY.height / 2))
        if (null === bY.closest(".GemsBoughtScreen")) {
          if (YY.contains(bY)) return !0;
          if (!jY(bY)) return !1
        } return !1
    }
    const rY = .9;

    function jY(YY) {
      return !(YY instanceof HTMLImageElement || YY instanceof HTMLCanvasElement || YY instanceof HTMLVideoElement || YY instanceof HTMLIFrameElement || YY instanceof SVGElement) && [null, "::before", "::after"].every((QY => function(YY) {
        var QY;
        if ("none" !== YY.backgroundImage) return !1;
        const bY = null === (QY = /rgba?\(([^)]*)\)/.exec(YY.backgroundColor)) || void 0 === QY ? void 0 : QY[1].split(/[\s,/]+/).filter(Boolean)[3];
        return "transparent" === YY.backgroundColor || void 0 !== bY && Number(bY) < rY
      }(getComputedStyle(YY, QY))))
    }

    function cY(YY) {
      let {
        flight: QY,
        count: bY,
        total: HY,
        endAfterMs: vY = LY,
        takeHeld: qY,
        onDone: BY
      } = YY;
      const VY = (0, lY.useRef)([]),
        yY = (0, lY.useRef)(BY);
      yY.current = BY;
      const ZY = (0, lY.useRef)(qY);
      ZY.current = qY;
      const fY = (0, lY.useRef)(null);
      return (0, lY.useEffect)((() => {
        if (null === QY) return;
        const {
          landing: YY,
          fromX: lY,
          fromY: qY
        } = QY, BY = YY.getBoundingClientRect(), pY = BY.left + BY.width / 2, CY = BY.top + BY.height / 2, oY = null === fY.current;
        fY.current ??= ZY.current();
        const FY = fY.current > 0 ? fY.current : HY,
          xY = Math.floor(FY / bY);
        let eY, DY = FY;
        KY.h.addInFlight(KY.e, oY ? FY - fY.current : FY);
        const LY = VY.current.slice(0, bY).map(((QY, HY) => {
          const BY = (120 * HY / Math.max(1, bY - 1) - 150) * Math.PI / 180,
            VY = 70 + 37 * HY % 41,
            ZY = lY + Math.cos(BY) * VY,
            fY = qY + Math.sin(BY) * VY,
            oY = HY === bY - 1,
            FY = QY.animate([{
              transform: `translate(${lY}px, ${qY}px) scale(0.6)`,
              opacity: 0,
              easing: "ease-out"
            }, {
              transform: `translate(${ZY}px, ${fY}px) scale(1.15)`,
              opacity: 1,
              offset: .18,
              easing: "ease-out"
            }, {
              transform: `translate(${ZY}px, ${fY+4}px) scale(1)`,
              opacity: 1,
              offset: .4,
              easing: "cubic-bezier(0.55, 0, 1, 0.45)"
            }, {
              transform: `translate(${pY}px, ${CY}px) scale(0.55)`,
              opacity: 1
            }], {
              duration: GY,
              delay: bY > 1 ? AY * HY / (bY - 1) : 0,
              fill: "both"
            });
          return FY.onfinish = () => {
            QY.style.visibility = "hidden";
            const lY = oY ? DY : xY;
            DY -= lY, KY.h.addInFlight(KY.e, -lY), YY.animate([{
              scale: oY ? "1.22" : "1.12"
            }, {
              scale: "1"
            }], {
              duration: oY ? 380 : 140,
              easing: "ease-out"
            }), mY(oY ? "rpgHandleCoins1" : "pickUp", oY ? .45 : .3, oY ? 1 : 1 + .5 * HY / Math.max(1, bY - 1)), oY && (eY = setTimeout((() => {
              yY.current()
            }), vY))
          }, FY
        }));
        return () => {
          clearTimeout(eY);
          for (const YY of LY) YY.onfinish = null, YY.cancel();
          KY.h.addInFlight(KY.e, -DY)
        }
      }), [QY, bY, HY, vY]), (0, eY.jsx)(eY.Fragment, {
        children: Array.from({
          length: bY
        }, ((YY, QY) => (0, eY.jsx)("div", {
          ref: YY => {
            VY.current[QY] = YY
          },
          className: "GemsBoughtFlyingGem",
          children: (0, eY.jsx)(pY.g, {})
        }, QY)))
      })
    }
    var hY = bY(4601);
    const wY = 2600,
      dY = 1900,
      gY = 260,
      zY = 600,
      iY = 600,
      uY = 600,
      OY = new Set(["Escape", "Enter", " "]),
      WY = 240,
      tY = 250,
      EY = 580,
      UY = 920,
      NY = 1200,
      IY = [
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
      sY = [{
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

    function nY(YY) {
      var QY;
      let {
        bought: bY
      } = YY;
      const {
        t: HY
      } = (0, qY.B)(), [FY, xY] = (0, lY.useState)("load"), [GY, AY] = (0, lY.useState)(null), [LY, rY] = (0, lY.useState)(!1), [jY] = (0, lY.useState)(BY.e), nY = (0, lY.useRef)(null), MY = (0, lY.useRef)(null), aY = (0, lY.useRef)(FY);
      aY.current = FY;
      const XY = null !== (QY = sY[bY.tier]) && void 0 !== QY ? QY : sY[0],
        TY = fY.b[bY.tier],
        RY = bY.bonus > 0 && null !== bY.bonusTrack,
        [SY, JY] = (0, lY.useState)(jY);
      (0, CY.h)(SY ? "unseen" : null), (0, lY.useEffect)((() => {
        const YY = setTimeout((() => {
          JY(!0)
        }), tY + 100);
        return () => {
          clearTimeout(YY)
        }
      }), []);
      const kY = !jY && void 0 !== bY.heldInWallet,
        YQ = (0, lY.useRef)(null),
        [QQ, bQ] = (0, lY.useState)(!1);

      function lQ() {
        var YY;
        let QY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ("show" !== aY.current) return;
        const bY = kY ? function() {
          for (const YY of KY.h.getLandings(KY.e))
            if (PY(YY)) return YY;
          return null
        }() : null;
        if (kY && null === bY && null === YQ.current && !QY) return rY(!0), void setTimeout((() => {
          qQ.current(!0)
        }));
        const lY = null !== bY && void 0 !== bY ? bY : kY ? YQ.current : null,
          HY = null === (YY = nY.current) || void 0 === YY ? void 0 : YY.getBoundingClientRect();
        null !== lY && void 0 !== HY ? (bQ(null === bY), AY({
          landing: lY,
          fromX: HY.left + HY.width / 2,
          fromY: HY.top + HY.height / 2
        }), xY("fly")) : xY("exit")
      }

      function HQ() {
        const YY = MY.current;
        "fly" === aY.current ? (0, oY.e)(bY) : "show" === aY.current && null !== YY && performance.now() - YY >= uY && lQ()
      }
      const vQ = (0, lY.useRef)(HQ);
      vQ.current = HQ;
      const qQ = (0, lY.useRef)(lQ);
      qQ.current = lQ, (0, lY.useEffect)((() => {
        const YY = document.activeElement;
        YY instanceof HTMLElement && !YY.matches("input, textarea, [contenteditable]") && YY.blur();
        const QY = YY => {
          (OY.has(YY.key) || "Tab" === YY.key) && (YY.preventDefault(), YY.stopImmediatePropagation(), OY.has(YY.key) && !YY.repeat && vQ.current())
        };
        return window.addEventListener("keydown", QY, {
          capture: !0
        }), () => {
          window.removeEventListener("keydown", QY, {
            capture: !0
          })
        }
      }), []);
      const [BQ, VQ] = (0, lY.useState)(!1);
      (0, lY.useEffect)((() => {
        let YY = !0;
        const QY = () => {
            YY && VQ(!0)
          },
          bY = setTimeout(QY, iY),
          lY = nY.current;
        lY && lY.decode().then(QY, QY);
        for (const HY of hY.c) VY.soundManager.preload(HY);
        return () => {
          YY = !1, clearTimeout(bY)
        }
      }), []), (0, lY.useEffect)((() => {
        BQ && SY && xY((YY => "load" === YY ? "show" : YY))
      }), [BQ, SY]), (0, lY.useEffect)((() => {
        if ("show" === FY) {
          MY.current = performance.now();
          const YY = [setTimeout((() => {
            mY(XY.sting, .7)
          }), WY), setTimeout((() => {
            mY("exp_collect", .4)
          }), EY), setTimeout((() => {
            rY(!0)
          }), NY), setTimeout((() => {
            RY && mY("harp_pling", .35)
          }), UY), setTimeout((() => {
            kY && qQ.current()
          }), dY), setTimeout((() => {
            xY("exit")
          }), wY)];
          return () => {
            for (const QY of YY) clearTimeout(QY)
          }
        }
        if ("exit" === FY) {
          const YY = setTimeout((() => {
            (0, oY.e)(bY)
          }), jY ? 0 : gY);
          return () => {
            clearTimeout(YY)
          }
        }
      }), [FY, XY, RY, bY, jY, kY]);
      const yQ = bY.amount + bY.bonus;
      return (0, eY.jsx)(yY.c, {
        className: "GemsBoughtScreen",
        close: HQ,
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "gemsBought",
        closeOnPressBackground: !1,
        escDoesExit: !1,
        children: (0, eY.jsxs)("div", {
          className: vY()("GemsBought", `GemsBought_${FY}`, `GemsBought_tier${bY.tier}`, {
            GemsBoughtBig: XY.big,
            GemsBoughtOwnWallet: QQ
          }),
          style: {
            "--reachScale": XY.reach,
            "--stampFrom": XY.stampFrom
          },
          role: "dialog",
          "aria-modal": "true",
          "aria-label": HY("gemsBought:label", {
            amount: yQ.toLocaleString()
          }),
          children: [(0, eY.jsx)("div", {
            className: "GemsBoughtBackdrop",
            onAnimationEnd: YY => {
              YY.target === YY.currentTarget && JY(!0)
            }
          }), (0, eY.jsxs)("div", {
            className: "GemsBoughtStage",
            children: [(0, eY.jsx)("div", {
              className: "GemsBoughtRays"
            }), (0, eY.jsx)("div", {
              className: "GemsBoughtGlow"
            }), (0, eY.jsx)("div", {
              className: "GemsBoughtRing"
            }), XY.big && (0, eY.jsx)("div", {
              className: "GemsBoughtRing GemsBoughtRingSecond"
            }), (0, eY.jsx)("div", {
              className: "GemsBoughtShards",
              children: IY.slice(0, XY.shards).map(((YY, QY) => {
                let [bY, lY] = YY;
                return (0, eY.jsx)("div", {
                  className: "GemsBoughtShard",
                  style: {
                    "--angle": `${bY}deg`,
                    "--reach": lY,
                    "--delay": QY % 4 * 25 + "ms"
                  },
                  children: (0, eY.jsx)(pY.g, {})
                }, QY)
              }))
            }), (0, eY.jsx)("div", {
              className: "GemsBoughtPileDrop",
              children: (0, eY.jsx)("img", {
                ref: nY,
                className: "GemsBoughtPile",
                src: TY,
                alt: "",
                draggable: !1
              })
            })]
          }), (0, eY.jsxs)("div", {
            className: "GemsBoughtText",
            children: [(0, eY.jsx)("div", {
              className: "GemsBoughtTitle SmallTextBold",
              children: HY("gemsBought:title")
            }), (0, eY.jsxs)("div", {
              className: "GemsBoughtAmount",
              children: [(0, eY.jsx)("div", {
                className: "GemsBoughtAmountFlash"
              }), (0, eY.jsx)(pY.g, {}), (0, eY.jsx)("span", {
                children: bY.amount.toLocaleString()
              })]
            }), (0, eY.jsx)("div", {
              className: "GemsBoughtName SmallTextBold",
              children: HY("gemsBought:superGems")
            }), RY && (0, eY.jsx)("div", {
              className: "GemsBoughtBonus",
              children: (0, eY.jsx)(ZY.c, {
                track: bY.bonusTrack,
                compact: !0,
                kicker: HY("seasonPass:title"),
                name: HY("superGemBonuses:bonus", {
                  bonus: bY.bonus.toLocaleString()
                })
              })
            })]
          }), kY && (LY || null !== GY) && (0, eY.jsxs)(eY.Fragment, {
            children: [(0, eY.jsx)(DY, {
              ref: YQ,
              counting: QQ
            }), (0, eY.jsx)(cY, {
              flight: GY,
              count: XY.walletGems,
              total: yQ,
              endAfterMs: QQ ? zY : void 0,
              takeHeld: () => (0, oY.C)(bY),
              onDone: () => {
                QQ ? xY("exit") : (0, oY.e)(bY)
              }
            })]
          }), (0, eY.jsx)("button", {
            type: "button",
            className: "GemsBoughtTap",
            "data-pad-default-focus": !0,
            "aria-label": HY("gemsBought:tapToContinue"),
            onClick: HQ
          })]
        })
      })
    }
  },
  37830: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY
    });
    var lY = bY(3213);

    function HY(YY) {
      return YY === (0, lY.d)().YM ? (0, lY.d)().pM : YY
    }
  },
  37820: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      soundManager: () => cY,
      soundVolumes: () => PY
    });
    var lY = bY(12515),
      HY = bY(912),
      vY = bY(7544),
      qY = bY(12510),
      BY = bY(37822),
      VY = bY(37895),
      yY = bY(37830),
      pY = bY(457),
      ZY = bY.n(pY),
      fY = bY(3213),
      CY = bY(37887),
      oY = bY(18),
      FY = bY(16),
      xY = bY(37837),
      KY = bY(37839),
      eY = bY(37846),
      DY = bY(37855),
      GY = bY(37868),
      AY = bY(37873),
      LY = bY(37882);
    const mY = new Set(["note"]),
      PY = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const rY = {
      stop: () => rY,
      fade: () => rY,
      rate: () => rY,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => rY,
      setPannerAttr: () => rY,
      setPosition: () => rY,
      setMuffle: () => rY
    };
    class jY {
      constructor(YY, QY) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new VY.f, this._volumeMultiplier.setMultiplierType("globalVolume", QY), this._howl = (0, BY.countDecodesAs)(new vY.Howl({
          src: [...(0, lY.s)(YY).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const QY = this._howl.play(qY.c);
        YY && this._howl.loop(!0, QY);
        let bY = 1;
        (0, qY.d)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), QY);
        const lY = {
          stop: () => {
            var YY;
            return null === (YY = this.liveHowl()) || void 0 === YY || YY.stop(QY), lY
          },
          fade: (YY, bY, HY) => {
            var vY;
            return null === (vY = this.liveHowl()) || void 0 === vY || vY.fade(YY, bY, HY, QY), lY
          },
          rate: YY => {
            var bY;
            return null === (bY = this.liveHowl()) || void 0 === bY || bY.rate(YY, QY), lY
          },
          stopsAtOnce: () => this._howl.playing(QY) && !this._howl._playLock,
          isAlive: () => {
            const YY = this._howl._soundById(QY);
            return !this._loadFailed && !!YY && !YY._ended
          },
          getDurationMs: () => this._howl._soundById(QY) ? 1e3 * this._howl.duration(QY) / this._howl.rate(QY) : 0,
          getVolume: () => bY * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => bY,
          setRelativeVolume: YY => {
            if (YY > 1) throw new Error("Volume should be <= 1");
            bY = FY.d.get("soundOnFromAd") ? YY : 0;
            const HY = this.liveHowl();
            return HY && (0, qY.d)(HY, Math.min(1, bY * this._volumeMultiplier.getTotalMultipliedVal()), QY), lY
          },
          setPannerAttr: YY => {
            let {
              coneInnerAngle: bY,
              coneOuterAngle: HY = 360,
              coneOuterGain: vY,
              distanceModel: qY,
              maxDistance: BY,
              panningModel: VY,
              refDistance: yY,
              rolloffFactor: pY
            } = YY;
            return this._setPannerAttr({
              id: QY,
              coneInnerAngle: bY,
              coneOuterAngle: HY,
              coneOuterGain: vY,
              distanceModel: qY,
              maxDistance: BY,
              panningModel: VY,
              refDistance: yY,
              rolloffFactor: pY
            }), lY
          },
          setPosition: YY => {
            var bY;
            return null === (bY = this.liveHowl()) || void 0 === bY || bY.pos(YY[2], YY[1], YY[0], QY), lY
          },
          setMuffle: YY => {
            const bY = this.liveHowl();
            return bY && (0, LY.c)(bY, QY, YY), lY
          }
        };
        return lY
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, qY.e)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(YY) {
        this._volumeMultiplier.setMultiplierType("globalVolume", YY), this._howl.volume(YY)
      }
      _setPannerAttr(YY) {
        let {
          id: QY,
          coneInnerAngle: bY = 360,
          coneOuterAngle: lY = 360,
          coneOuterGain: HY = 0,
          distanceModel: vY = "inverse",
          maxDistance: qY = 1e3,
          panningModel: BY = "HRTF",
          refDistance: VY = CY.f,
          rolloffFactor: yY = 1
        } = YY;
        const pY = this.liveHowl();
        if (null === pY) return;
        pY.pannerAttr({
          coneOuterAngle: lY
        }, QY);
        const ZY = {
          coneInnerAngle: bY,
          coneOuterAngle: lY,
          coneOuterGain: HY,
          distanceModel: vY,
          maxDistance: qY,
          panningModel: BY,
          refDistance: VY,
          rolloffFactor: yY
        };
        pY.pannerAttr(ZY, QY)
      }
    }
    const cY = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new xY.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, oY.n.subscribe("appManagerUpdated|soundVolume", (YY => {
          const QY = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const bY of QY) bY.setGlobalVolume(YY)
        }))
      }
      play(YY, QY) {
        var bY;
        let vY, qY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (bY = (0, fY.d)()) || void 0 === bY ? void 0 : bY.pM,
          BY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : CY.c,
          VY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : CY.f,
          pY = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var oY;
        (0, fY.d)() ? vY = !!Array.isArray(qY) || (0, yY.d)(qY) !== (null === (oY = (0, fY.d)()) || void 0 === oY ? void 0 : oY.pM): vY = !1;
        const FY = (0, lY.k)(YY),
          KY = this.loadSound(vY ? this.spatialSounds : this.stereoSounds, YY);
        if (!vY) {
          const YY = KY.play(pY);
          return YY.setRelativeVolume(QY), YY
        }
        const eY = (0, fY.d)(),
          DY = Array.isArray(qY) ? qY : eY.Xw.PD(qY),
          GY = eY.Xw.PD(eY.pM);
        if (!DY || ZY().sqrDist(DY, GY) > BY * BY) return rY;
        let LY;
        if (!pY) {
          if (!this.spatialVoices.admit({
              group: mY.has(FY) ? null : (0, xY.j)(YY),
              loudness: (0, xY.g)(QY, ZY().GV(DY, GY), VY),
              startMs: performance.now(),
              getDurationMs: () => {
                var YY, QY;
                return null !== (YY = null === (QY = LY) || void 0 === QY ? void 0 : QY.getDurationMs()) && void 0 !== YY ? YY : 0
              },
              isAlive: () => {
                var YY, QY;
                return null !== (YY = null === (QY = LY) || void 0 === QY ? void 0 : QY.isAlive()) && void 0 !== YY && YY
              },
              canStop: () => {
                var YY, QY;
                return null !== (YY = null === (QY = LY) || void 0 === QY ? void 0 : QY.stopsAtOnce()) && void 0 !== YY && YY
              },
              stop: () => {
                var YY;
                null === (YY = LY) || void 0 === YY || YY.stop()
              }
            })) return rY
        }
        return LY = KY.play(pY), LY.setRelativeVolume(QY), LY.setPannerAttr({
          refDistance: VY
        }), LY.setPosition([DY[0], DY[1] + HY.f.Mf * HY.f.playerEyeToHeightRatio, DY[2]]), !pY && (0, AY.j)() && (0, AY.g)(FY, YY, DY[0] - GY[0], DY[2] - GY[2]), LY
      }
      preload(YY) {
        const QY = (0, lY.q)(YY) ? [YY] : (0, lY.w)(YY);
        if (0 === QY.length) throw new Error(`Invalid sound name ${YY} (no sound has it or starts with it)`);
        for (const bY of QY) this.loadSound(this.stereoSounds, bY)
      }
      preloadAtIdle(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DY.d;
        const bY = YY.filter((YY => !this.idlePreloads.has(YY)));
        for (const HY of bY) this.idlePreloads.add(HY);
        const lY = this.idlePreloadGeneration;
        (0, eY.e)(bY, {
          ...QY,
          iQ: () => lY !== this.idlePreloadGeneration,
          fetchFile: YY => {
            this.idlePreloads.delete(YY);
            try {
              return this.preload(YY), Promise.resolve()
            } catch (QY) {
              return Promise.reject(QY)
            }
          }
        })
      }
      loadSound(YY, QY) {
        const bY = YY[QY];
        if (bY) return bY;
        const HY = this.makeSound(YY, QY);
        for (const qY of null !== (vY = (0, lY.r)(QY)) && void 0 !== vY ? vY : []) {
          var vY;
          YY[qY] || this.makeSound(YY, qY)
        }
        return HY
      }
      makeSound(YY, QY) {
        (0, DY.e)(QY);
        const bY = new jY(QY, FY.d.get("soundVolume"));
        return YY[QY] = bY, bY
      }
      freeSoundsAfterGame() {
        (0, GY.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const YY of [this.stereoSounds, this.spatialSounds])
          for (const [QY, bY] of Object.entries(YY)) !KY.e.has((0, lY.k)(QY)) && bY.loaded() && (bY.unloadOnceIdle(), delete YY[QY])
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);