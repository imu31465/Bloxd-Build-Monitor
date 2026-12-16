export const id = 273;
export const ids = [273, 274];
export const modules = {
  38063: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      GemsBought: () => Tw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(1527),
      pw = Uw(4822),
      ow = Uw(38072),
      Lw = Uw(6985),
      Kw = Uw(4297),
      tw = Uw(5062),
      ew = Uw(3248),
      Qw = Uw(6024),
      hw = Uw(4802),
      Ew = Uw(4672),
      Zw = Uw(4670),
      gw = Uw(4677),
      Ww = Uw(1428);
    const nw = (0, Fw.forwardRef)((function(ww, Pw) {
        var Uw, Fw;
        let {
          counting: Dw
        } = ww;
        const uw = null !== (Uw = null === (Fw = (0, Ew.i)(Zw.premiumCurrencyWalletStore, !1).data) || void 0 === Fw ? void 0 : Fw.balance) && void 0 !== Uw ? Uw : null,
          jw = (0, gw.j)(gw.c, null !== uw && void 0 !== uw ? uw : 0, Dw);
        return (0, Ww.jsx)("div", {
          ref: Pw,
          className: "GemsBoughtWallet",
          children: (0, Ww.jsx)(Kw.e, {
            className: "PremiumCurrencyAmountBalance",
            amount: null === uw ? null : jw
          })
        })
      })),
      sw = 520,
      aw = 220,
      Aw = 100;

    function lw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      try {
        const Fw = ow.soundManager.play(ww, Pw);
        1 !== Uw && Fw.rate(Uw)
      } catch (Fw) {
        console.warn("[gems-bought] a sound failed to play", Fw)
      }
    }

    function dw(ww) {
      const Pw = ww.getBoundingClientRect();
      if (0 === Pw.width || 0 === Pw.height) return !1;
      for (const Uw of document.elementsFromPoint(Pw.left + Pw.width / 2, Pw.top + Pw.height / 2))
        if (null === Uw.closest(".GemsBoughtScreen")) {
          if (ww.contains(Uw)) return !0;
          if (!qw(Uw)) return !1
        } return !1
    }
    const Hw = .9;

    function qw(ww) {
      return !(ww instanceof HTMLImageElement || ww instanceof HTMLCanvasElement || ww instanceof HTMLVideoElement || ww instanceof HTMLIFrameElement || ww instanceof SVGElement) && [null, "::before", "::after"].every((Pw => function(ww) {
        var Pw;
        if ("none" !== ww.backgroundImage) return !1;
        const Uw = null === (Pw = /rgba?\(([^)]*)\)/.exec(ww.backgroundColor)) || void 0 === Pw ? void 0 : Pw[1].split(/[\s,/]+/).filter(Boolean)[3];
        return "transparent" === ww.backgroundColor || void 0 !== Uw && Number(Uw) < Hw
      }(getComputedStyle(ww, Pw))))
    }

    function Mw(ww) {
      let {
        flight: Pw,
        count: Uw,
        total: Dw,
        endAfterMs: uw = Aw,
        takeHeld: jw,
        onDone: pw
      } = ww;
      const ow = (0, Fw.useRef)([]),
        Lw = (0, Fw.useRef)(pw);
      Lw.current = pw;
      const tw = (0, Fw.useRef)(jw);
      tw.current = jw;
      const ew = (0, Fw.useRef)(null);
      return (0, Fw.useEffect)((() => {
        if (null === Pw) return;
        const {
          landing: ww,
          fromX: Fw,
          fromY: jw
        } = Pw, pw = ww.getBoundingClientRect(), Kw = pw.left + pw.width / 2, Qw = pw.top + pw.height / 2, hw = null === ew.current;
        ew.current ??= tw.current();
        const Ew = ew.current > 0 ? ew.current : Dw,
          Zw = Math.floor(Ew / Uw);
        let Ww, nw = Ew;
        gw.d.addInFlight(gw.c, hw ? Ew - ew.current : Ew);
        const Aw = ow.current.slice(0, Uw).map(((Pw, Dw) => {
          const pw = (120 * Dw / Math.max(1, Uw - 1) - 150) * Math.PI / 180,
            ow = 70 + 37 * Dw % 41,
            tw = Fw + Math.cos(pw) * ow,
            ew = jw + Math.sin(pw) * ow,
            hw = Dw === Uw - 1,
            Ew = Pw.animate([{
              transform: `translate(${Fw}px, ${jw}px) scale(0.6)`,
              opacity: 0,
              easing: "ease-out"
            }, {
              transform: `translate(${tw}px, ${ew}px) scale(1.15)`,
              opacity: 1,
              offset: .18,
              easing: "ease-out"
            }, {
              transform: `translate(${tw}px, ${ew+4}px) scale(1)`,
              opacity: 1,
              offset: .4,
              easing: "cubic-bezier(0.55, 0, 1, 0.45)"
            }, {
              transform: `translate(${Kw}px, ${Qw}px) scale(0.55)`,
              opacity: 1
            }], {
              duration: sw,
              delay: Uw > 1 ? aw * Dw / (Uw - 1) : 0,
              fill: "both"
            });
          return Ew.onfinish = () => {
            Pw.style.visibility = "hidden";
            const Fw = hw ? nw : Zw;
            nw -= Fw, gw.d.addInFlight(gw.c, -Fw), ww.animate([{
              scale: hw ? "1.22" : "1.12"
            }, {
              scale: "1"
            }], {
              duration: hw ? 380 : 140,
              easing: "ease-out"
            }), lw(hw ? "rpgHandleCoins1" : "pickUp", hw ? .45 : .3, hw ? 1 : 1 + .5 * Dw / Math.max(1, Uw - 1)), hw && (Ww = setTimeout((() => {
              Lw.current()
            }), uw))
          }, Ew
        }));
        return () => {
          clearTimeout(Ww);
          for (const ww of Aw) ww.onfinish = null, ww.cancel();
          gw.d.addInFlight(gw.c, -nw)
        }
      }), [Pw, Uw, Dw, uw]), (0, Ww.jsx)(Ww.Fragment, {
        children: Array.from({
          length: Uw
        }, ((ww, Pw) => (0, Ww.jsx)("div", {
          ref: ww => {
            ow.current[Pw] = ww
          },
          className: "GemsBoughtFlyingGem",
          children: (0, Ww.jsx)(Kw.i, {})
        }, Pw)))
      })
    }
    var mw = Uw(4793);
    const fw = 2600,
      Bw = 1900,
      zw = 260,
      Yw = 600,
      Sw = 600,
      iw = 600,
      kw = new Set(["Escape", "Enter", " "]),
      xw = 240,
      Gw = 250,
      vw = 580,
      Cw = 920,
      yw = 1200,
      Rw = [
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
      Ow = [{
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

    function Tw(ww) {
      var Pw;
      let {
        bought: Uw
      } = ww;
      const {
        t: Dw
      } = (0, jw.F)(), [Ew, Zw] = (0, Fw.useState)("load"), [sw, aw] = (0, Fw.useState)(null), [Aw, Hw] = (0, Fw.useState)(!1), [qw] = (0, Fw.useState)(pw.d), Tw = (0, Fw.useRef)(null), Jw = (0, Fw.useRef)(null), Vw = (0, Fw.useRef)(Ew);
      Vw.current = Ew;
      const rw = null !== (Pw = Ow[Uw.tier]) && void 0 !== Pw ? Pw : Ow[0],
        Iw = ew.b[Uw.tier],
        Xw = Uw.bonus > 0 && null !== Uw.bonusTrack,
        [Nw, bw] = (0, Fw.useState)(qw);
      (0, Qw.c)(Nw ? "unseen" : null), (0, Fw.useEffect)((() => {
        const ww = setTimeout((() => {
          bw(!0)
        }), Gw + 100);
        return () => {
          clearTimeout(ww)
        }
      }), []);
      const wP = !qw && void 0 !== Uw.heldInWallet,
        PP = (0, Fw.useRef)(null),
        [UP, FP] = (0, Fw.useState)(!1);

      function DP() {
        var ww;
        let Pw = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ("show" !== Vw.current) return;
        const Uw = wP ? function() {
          for (const ww of gw.d.getLandings(gw.c))
            if (dw(ww)) return ww;
          return null
        }() : null;
        if (wP && null === Uw && null === PP.current && !Pw) return Hw(!0), void setTimeout((() => {
          pP.current(!0)
        }));
        const Fw = null !== Uw && void 0 !== Uw ? Uw : wP ? PP.current : null,
          Dw = null === (ww = Tw.current) || void 0 === ww ? void 0 : ww.getBoundingClientRect();
        null !== Fw && void 0 !== Dw ? (FP(null === Uw), aw({
          landing: Fw,
          fromX: Dw.left + Dw.width / 2,
          fromY: Dw.top + Dw.height / 2
        }), Zw("fly")) : Zw("exit")
      }

      function uP() {
        const ww = Jw.current;
        "fly" === Vw.current ? (0, hw.d)(Uw) : "show" === Vw.current && null !== ww && performance.now() - ww >= iw && DP()
      }
      const jP = (0, Fw.useRef)(uP);
      jP.current = uP;
      const pP = (0, Fw.useRef)(DP);
      pP.current = DP, (0, Fw.useEffect)((() => {
        const ww = document.activeElement;
        ww instanceof HTMLElement && !ww.matches("input, textarea, [contenteditable]") && ww.blur();
        const Pw = ww => {
          (kw.has(ww.key) || "Tab" === ww.key) && (ww.preventDefault(), ww.stopImmediatePropagation(), kw.has(ww.key) && !ww.repeat && jP.current())
        };
        return window.addEventListener("keydown", Pw, {
          capture: !0
        }), () => {
          window.removeEventListener("keydown", Pw, {
            capture: !0
          })
        }
      }), []);
      const [oP, LP] = (0, Fw.useState)(!1);
      (0, Fw.useEffect)((() => {
        let ww = !0;
        const Pw = () => {
            ww && LP(!0)
          },
          Uw = setTimeout(Pw, Sw),
          Fw = Tw.current;
        Fw && Fw.decode().then(Pw, Pw);
        for (const Dw of mw.b) ow.soundManager.preload(Dw);
        return () => {
          ww = !1, clearTimeout(Uw)
        }
      }), []), (0, Fw.useEffect)((() => {
        oP && Nw && Zw((ww => "load" === ww ? "show" : ww))
      }), [oP, Nw]), (0, Fw.useEffect)((() => {
        if ("show" === Ew) {
          Jw.current = performance.now();
          const ww = [setTimeout((() => {
            lw(rw.sting, .7)
          }), xw), setTimeout((() => {
            lw("exp_collect", .4)
          }), vw), setTimeout((() => {
            Hw(!0)
          }), yw), setTimeout((() => {
            Xw && lw("harp_pling", .35)
          }), Cw), setTimeout((() => {
            wP && pP.current()
          }), Bw), setTimeout((() => {
            Zw("exit")
          }), fw)];
          return () => {
            for (const Pw of ww) clearTimeout(Pw)
          }
        }
        if ("exit" === Ew) {
          const ww = setTimeout((() => {
            (0, hw.d)(Uw)
          }), qw ? 0 : zw);
          return () => {
            clearTimeout(ww)
          }
        }
      }), [Ew, rw, Xw, Uw, qw, wP]);
      const KP = Uw.amount + Uw.bonus;
      return (0, Ww.jsx)(Lw.e, {
        className: "GemsBoughtScreen",
        close: uP,
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "gemsBought",
        closeOnPressBackground: !1,
        escDoesExit: !1,
        children: (0, Ww.jsxs)("div", {
          className: uw()("GemsBought", `GemsBought_${Ew}`, `GemsBought_tier${Uw.tier}`, {
            GemsBoughtBig: rw.big,
            GemsBoughtOwnWallet: UP
          }),
          style: {
            "--reachScale": rw.reach,
            "--stampFrom": rw.stampFrom
          },
          role: "dialog",
          "aria-modal": "true",
          "aria-label": Dw("gemsBought:label", {
            amount: KP.toLocaleString()
          }),
          children: [(0, Ww.jsx)("div", {
            className: "GemsBoughtBackdrop",
            onAnimationEnd: ww => {
              ww.target === ww.currentTarget && bw(!0)
            }
          }), (0, Ww.jsxs)("div", {
            className: "GemsBoughtStage",
            children: [(0, Ww.jsx)("div", {
              className: "GemsBoughtRays"
            }), (0, Ww.jsx)("div", {
              className: "GemsBoughtGlow"
            }), (0, Ww.jsx)("div", {
              className: "GemsBoughtRing"
            }), rw.big && (0, Ww.jsx)("div", {
              className: "GemsBoughtRing GemsBoughtRingSecond"
            }), (0, Ww.jsx)("div", {
              className: "GemsBoughtShards",
              children: Rw.slice(0, rw.shards).map(((ww, Pw) => {
                let [Uw, Fw] = ww;
                return (0, Ww.jsx)("div", {
                  className: "GemsBoughtShard",
                  style: {
                    "--angle": `${Uw}deg`,
                    "--reach": Fw,
                    "--delay": Pw % 4 * 25 + "ms"
                  },
                  children: (0, Ww.jsx)(Kw.i, {})
                }, Pw)
              }))
            }), (0, Ww.jsx)("div", {
              className: "GemsBoughtPileDrop",
              children: (0, Ww.jsx)("img", {
                ref: Tw,
                className: "GemsBoughtPile",
                src: Iw,
                alt: "",
                draggable: !1
              })
            })]
          }), (0, Ww.jsxs)("div", {
            className: "GemsBoughtText",
            children: [(0, Ww.jsx)("div", {
              className: "GemsBoughtTitle SmallTextBold",
              children: Dw("gemsBought:title")
            }), (0, Ww.jsxs)("div", {
              className: "GemsBoughtAmount",
              children: [(0, Ww.jsx)("div", {
                className: "GemsBoughtAmountFlash"
              }), (0, Ww.jsx)(Kw.i, {}), (0, Ww.jsx)("span", {
                children: Uw.amount.toLocaleString()
              })]
            }), (0, Ww.jsx)("div", {
              className: "GemsBoughtName SmallTextBold",
              children: Dw("gemsBought:superGems")
            }), Xw && (0, Ww.jsx)("div", {
              className: "GemsBoughtBonus",
              children: (0, Ww.jsx)(tw.c, {
                track: Uw.bonusTrack,
                compact: !0,
                kicker: Dw("seasonPass:title"),
                name: Dw("superGemBonuses:bonus", {
                  bonus: Uw.bonus.toLocaleString()
                })
              })
            })]
          }), wP && (Aw || null !== sw) && (0, Ww.jsxs)(Ww.Fragment, {
            children: [(0, Ww.jsx)(nw, {
              ref: PP,
              counting: UP
            }), (0, Ww.jsx)(Mw, {
              flight: sw,
              count: rw.walletGems,
              total: KP,
              endAfterMs: UP ? Yw : void 0,
              takeHeld: () => (0, hw.B)(Uw),
              onDone: () => {
                UP ? Zw("exit") : (0, hw.d)(Uw)
              }
            })]
          }), (0, Ww.jsx)("button", {
            type: "button",
            className: "GemsBoughtTap",
            "data-pad-default-focus": !0,
            "aria-label": Dw("gemsBought:tapToContinue"),
            onClick: uP
          })]
        })
      })
    }
  },
  38082: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Dw
    });
    var Fw = Uw(3381);

    function Dw(ww) {
      return ww === (0, Fw.f)().gC ? (0, Fw.f)().nC : ww
    }
  },
  38072: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      soundManager: () => Mw,
      soundVolumes: () => dw
    });
    var Fw = Uw(12782),
      Dw = Uw(958),
      uw = Uw(7858),
      jw = Uw(12773),
      pw = Uw(38075),
      ow = Uw(38136),
      Lw = Uw(38082),
      Kw = Uw(478),
      tw = Uw.n(Kw),
      ew = Uw(3381),
      Qw = Uw(38132),
      hw = Uw(25),
      Ew = Uw(18),
      Zw = Uw(38086),
      gw = Uw(38091),
      Ww = Uw(38096),
      nw = Uw(38098),
      sw = Uw(38113),
      aw = Uw(38115),
      Aw = Uw(38123);
    const lw = new Set(["note"]),
      dw = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const Hw = {
      stop: () => Hw,
      fade: () => Hw,
      rate: () => Hw,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Hw,
      setPannerAttr: () => Hw,
      setPosition: () => Hw,
      setMuffle: () => Hw
    };
    class qw {
      constructor(ww, Pw) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new ow.i, this._volumeMultiplier.setMultiplierType("globalVolume", Pw), this._howl = (0, pw.countDecodesAs)(new uw.Howl({
          src: [...(0, Fw.r)(ww).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Pw = this._howl.play(jw.c);
        ww && this._howl.loop(!0, Pw);
        let Uw = 1;
        (0, jw.g)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), Pw);
        const Fw = {
          stop: () => {
            var ww;
            return null === (ww = this.liveHowl()) || void 0 === ww || ww.stop(Pw), Fw
          },
          fade: (ww, Uw, Dw) => {
            var uw;
            return null === (uw = this.liveHowl()) || void 0 === uw || uw.fade(ww, Uw, Dw, Pw), Fw
          },
          rate: ww => {
            var Uw;
            return null === (Uw = this.liveHowl()) || void 0 === Uw || Uw.rate(ww, Pw), Fw
          },
          stopsAtOnce: () => this._howl.playing(Pw) && !this._howl._playLock,
          isAlive: () => {
            const ww = this._howl._soundById(Pw);
            return !this._loadFailed && !!ww && !ww._ended
          },
          getDurationMs: () => this._howl._soundById(Pw) ? 1e3 * this._howl.duration(Pw) / this._howl.rate(Pw) : 0,
          getVolume: () => Uw * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => Uw,
          setRelativeVolume: ww => {
            if (ww > 1) throw new Error("Volume should be <= 1");
            Uw = Ew.d.get("soundOnFromAd") ? ww : 0;
            const Dw = this.liveHowl();
            return Dw && (0, jw.g)(Dw, Math.min(1, Uw * this._volumeMultiplier.getTotalMultipliedVal()), Pw), Fw
          },
          setPannerAttr: ww => {
            let {
              coneInnerAngle: Uw,
              coneOuterAngle: Dw = 360,
              coneOuterGain: uw,
              distanceModel: jw,
              maxDistance: pw,
              panningModel: ow,
              refDistance: Lw,
              rolloffFactor: Kw
            } = ww;
            return this._setPannerAttr({
              id: Pw,
              coneInnerAngle: Uw,
              coneOuterAngle: Dw,
              coneOuterGain: uw,
              distanceModel: jw,
              maxDistance: pw,
              panningModel: ow,
              refDistance: Lw,
              rolloffFactor: Kw
            }), Fw
          },
          setPosition: ww => {
            var Uw;
            return null === (Uw = this.liveHowl()) || void 0 === Uw || Uw.pos(ww[2], ww[1], ww[0], Pw), Fw
          },
          setMuffle: ww => {
            const Uw = this.liveHowl();
            return Uw && (0, Aw.b)(Uw, Pw, ww), Fw
          }
        };
        return Fw
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, jw.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ww) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ww), this._howl.volume(ww)
      }
      _setPannerAttr(ww) {
        let {
          id: Pw,
          coneInnerAngle: Uw = 360,
          coneOuterAngle: Fw = 360,
          coneOuterGain: Dw = 0,
          distanceModel: uw = "inverse",
          maxDistance: jw = 1e3,
          panningModel: pw = "HRTF",
          refDistance: ow = Qw.f,
          rolloffFactor: Lw = 1
        } = ww;
        const Kw = this.liveHowl();
        if (null === Kw) return;
        Kw.pannerAttr({
          coneOuterAngle: Fw
        }, Pw);
        const tw = {
          coneInnerAngle: Uw,
          coneOuterAngle: Fw,
          coneOuterGain: Dw,
          distanceModel: uw,
          maxDistance: jw,
          panningModel: pw,
          refDistance: ow,
          rolloffFactor: Lw
        };
        Kw.pannerAttr(tw, Pw)
      }
    }
    const Mw = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Zw.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, hw.l.subscribe("appManagerUpdated|soundVolume", (ww => {
          const Pw = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const Uw of Pw) Uw.setGlobalVolume(ww)
        }))
      }
      play(ww, Pw) {
        var Uw;
        let uw, jw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Uw = (0, ew.f)()) || void 0 === Uw ? void 0 : Uw.nC,
          pw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qw.b,
          ow = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Qw.f,
          Kw = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var hw;
        (0, ew.f)() ? uw = !!Array.isArray(jw) || (0, Lw.b)(jw) !== (null === (hw = (0, ew.f)()) || void 0 === hw ? void 0 : hw.nC): uw = !1;
        const Ew = (0, Fw.i)(ww),
          gw = this.loadSound(uw ? this.spatialSounds : this.stereoSounds, ww);
        if (!uw) {
          const ww = gw.play(Kw);
          return ww.setRelativeVolume(Pw), ww
        }
        const Ww = (0, ew.f)(),
          nw = Array.isArray(jw) ? jw : Ww.vY.pH(jw),
          sw = Ww.vY.pH(Ww.nC);
        if (!nw || tw().sqrDist(nw, sw) > pw * pw) return Hw;
        let Aw;
        if (!Kw) {
          if (!this.spatialVoices.admit({
              group: lw.has(Ew) ? null : (0, Zw.j)(ww),
              loudness: (0, Zw.g)(Pw, tw().rK(nw, sw), ow),
              startMs: performance.now(),
              getDurationMs: () => {
                var ww, Pw;
                return null !== (ww = null === (Pw = Aw) || void 0 === Pw ? void 0 : Pw.getDurationMs()) && void 0 !== ww ? ww : 0
              },
              isAlive: () => {
                var ww, Pw;
                return null !== (ww = null === (Pw = Aw) || void 0 === Pw ? void 0 : Pw.isAlive()) && void 0 !== ww && ww
              },
              canStop: () => {
                var ww, Pw;
                return null !== (ww = null === (Pw = Aw) || void 0 === Pw ? void 0 : Pw.stopsAtOnce()) && void 0 !== ww && ww
              },
              stop: () => {
                var ww;
                null === (ww = Aw) || void 0 === ww || ww.stop()
              }
            })) return Hw
        }
        return Aw = gw.play(Kw), Aw.setRelativeVolume(Pw), Aw.setPannerAttr({
          refDistance: ow
        }), Aw.setPosition([nw[0], nw[1] + Dw.h.FQ * Dw.h.playerEyeToHeightRatio, nw[2]]), !Kw && (0, aw.h)() && (0, aw.f)(Ew, ww, nw[0] - sw[0], nw[2] - sw[2]), Aw
      }
      preload(ww) {
        const Pw = (0, Fw.l)(ww) ? [ww] : (0, Fw.v)(ww);
        if (0 === Pw.length) throw new Error(`Invalid sound name ${ww} (no sound has it or starts with it)`);
        for (const Uw of Pw) this.loadSound(this.stereoSounds, Uw)
      }
      preloadAtIdle(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nw.e;
        const Uw = ww.filter((ww => !this.idlePreloads.has(ww)));
        for (const Dw of Uw) this.idlePreloads.add(Dw);
        const Fw = this.idlePreloadGeneration;
        (0, Ww.d)(Uw, {
          ...Pw,
          bP: () => Fw !== this.idlePreloadGeneration,
          fetchFile: ww => {
            this.idlePreloads.delete(ww);
            try {
              return this.preload(ww), Promise.resolve()
            } catch (Pw) {
              return Promise.reject(Pw)
            }
          }
        })
      }
      loadSound(ww, Pw) {
        const Uw = ww[Pw];
        if (Uw) return Uw;
        const Dw = this.makeSound(ww, Pw);
        for (const jw of null !== (uw = (0, Fw.o)(Pw)) && void 0 !== uw ? uw : []) {
          var uw;
          ww[jw] || this.makeSound(ww, jw)
        }
        return Dw
      }
      makeSound(ww, Pw) {
        (0, nw.g)(Pw);
        const Uw = new qw(Pw, Ew.d.get("soundVolume"));
        return ww[Pw] = Uw, Uw
      }
      freeSoundsAfterGame() {
        (0, sw.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const ww of [this.stereoSounds, this.spatialSounds])
          for (const [Pw, Uw] of Object.entries(ww)) !gw.b.has((0, Fw.i)(Pw)) && Uw.loaded() && (Uw.unloadOnceIdle(), delete ww[Pw])
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);