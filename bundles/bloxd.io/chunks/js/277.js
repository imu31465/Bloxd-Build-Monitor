export const id = 277;
export const ids = [277, 278];
export const modules = {
  38677: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      GemsBought: () => Pk
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(1528),
      Tk = jk(4824),
      ck = jk(38685),
      yk = jk(6988),
      Uk = jk(4277),
      Ak = jk(5041),
      Ck = jk(3228),
      Ek = jk(6115),
      Gk = jk(4779),
      Lk = jk(4660),
      Dk = jk(4655),
      bk = jk(4667),
      Bk = jk(1413);
    const Ik = (0, rk.forwardRef)((function(kk, Rk) {
        var jk, rk;
        let {
          counting: Yk
        } = kk;
        const Qk = null !== (jk = null === (rk = (0, Lk.m)(Dk.premiumCurrencyWalletStore, !1).data) || void 0 === rk ? void 0 : rk.balance) && void 0 !== jk ? jk : null,
          wk = (0, bk.k)(bk.e, null !== Qk && void 0 !== Qk ? Qk : 0, Yk);
        return (0, Bk.jsx)("div", {
          ref: Rk,
          className: "GemsBoughtWallet",
          children: (0, Bk.jsx)(Uk.g, {
            className: "PremiumCurrencyAmountBalance",
            amount: null === Qk ? null : wk
          })
        })
      })),
      dk = 520,
      lk = 220,
      Sk = 100;

    function qk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      try {
        const rk = ck.soundManager.play(kk, Rk);
        1 !== jk && rk.rate(jk)
      } catch (rk) {
        console.warn("[gems-bought] a sound failed to play", rk)
      }
    }

    function nk(kk) {
      const Rk = kk.getBoundingClientRect();
      if (0 === Rk.width || 0 === Rk.height) return !1;
      for (const jk of document.elementsFromPoint(Rk.left + Rk.width / 2, Rk.top + Rk.height / 2))
        if (null === jk.closest(".GemsBoughtScreen")) {
          if (kk.contains(jk)) return !0;
          if (!ak(jk)) return !1
        } return !1
    }
    const Kk = .9;

    function ak(kk) {
      return !(kk instanceof HTMLImageElement || kk instanceof HTMLCanvasElement || kk instanceof HTMLVideoElement || kk instanceof HTMLIFrameElement || kk instanceof SVGElement) && [null, "::before", "::after"].every((Rk => function(kk) {
        var Rk;
        if ("none" !== kk.backgroundImage) return !1;
        const jk = null === (Rk = /rgba?\(([^)]*)\)/.exec(kk.backgroundColor)) || void 0 === Rk ? void 0 : Rk[1].split(/[\s,/]+/).filter(Boolean)[3];
        return "transparent" === kk.backgroundColor || void 0 !== jk && Number(jk) < Kk
      }(getComputedStyle(kk, Rk))))
    }

    function pk(kk) {
      let {
        flight: Rk,
        count: jk,
        total: Yk,
        endAfterMs: Qk = Sk,
        takeHeld: wk,
        onDone: Tk
      } = kk;
      const ck = (0, rk.useRef)([]),
        yk = (0, rk.useRef)(Tk);
      yk.current = Tk;
      const Ak = (0, rk.useRef)(wk);
      Ak.current = wk;
      const Ck = (0, rk.useRef)(null);
      return (0, rk.useEffect)((() => {
        if (null === Rk) return;
        const {
          landing: kk,
          fromX: rk,
          fromY: wk
        } = Rk, Tk = kk.getBoundingClientRect(), Uk = Tk.left + Tk.width / 2, Ek = Tk.top + Tk.height / 2, Gk = null === Ck.current;
        Ck.current ??= Ak.current();
        const Lk = Ck.current > 0 ? Ck.current : Yk,
          Dk = Math.floor(Lk / jk);
        let Bk, Ik = Lk;
        bk.f.addInFlight(bk.e, Gk ? Lk - Ck.current : Lk);
        const Sk = ck.current.slice(0, jk).map(((Rk, Yk) => {
          const Tk = (120 * Yk / Math.max(1, jk - 1) - 150) * Math.PI / 180,
            ck = 70 + 37 * Yk % 41,
            Ak = rk + Math.cos(Tk) * ck,
            Ck = wk + Math.sin(Tk) * ck,
            Gk = Yk === jk - 1,
            Lk = Rk.animate([{
              transform: `translate(${rk}px, ${wk}px) scale(0.6)`,
              opacity: 0,
              easing: "ease-out"
            }, {
              transform: `translate(${Ak}px, ${Ck}px) scale(1.15)`,
              opacity: 1,
              offset: .18,
              easing: "ease-out"
            }, {
              transform: `translate(${Ak}px, ${Ck+4}px) scale(1)`,
              opacity: 1,
              offset: .4,
              easing: "cubic-bezier(0.55, 0, 1, 0.45)"
            }, {
              transform: `translate(${Uk}px, ${Ek}px) scale(0.55)`,
              opacity: 1
            }], {
              duration: dk,
              delay: jk > 1 ? lk * Yk / (jk - 1) : 0,
              fill: "both"
            });
          return Lk.onfinish = () => {
            Rk.style.visibility = "hidden";
            const rk = Gk ? Ik : Dk;
            Ik -= rk, bk.f.addInFlight(bk.e, -rk), kk.animate([{
              scale: Gk ? "1.22" : "1.12"
            }, {
              scale: "1"
            }], {
              duration: Gk ? 380 : 140,
              easing: "ease-out"
            }), qk(Gk ? "rpgHandleCoins1" : "pickUp", Gk ? .45 : .3, Gk ? 1 : 1 + .5 * Yk / Math.max(1, jk - 1)), Gk && (Bk = setTimeout((() => {
              yk.current()
            }), Qk))
          }, Lk
        }));
        return () => {
          clearTimeout(Bk);
          for (const kk of Sk) kk.onfinish = null, kk.cancel();
          bk.f.addInFlight(bk.e, -Ik)
        }
      }), [Rk, jk, Yk, Qk]), (0, Bk.jsx)(Bk.Fragment, {
        children: Array.from({
          length: jk
        }, ((kk, Rk) => (0, Bk.jsx)("div", {
          ref: kk => {
            ck.current[Rk] = kk
          },
          className: "GemsBoughtFlyingGem",
          children: (0, Bk.jsx)(Uk.h, {})
        }, Rk)))
      })
    }
    var zk = jk(4775);
    const Fk = 2600,
      Hk = 1900,
      Zk = 260,
      tk = 600,
      Xk = 600,
      xk = 600,
      Jk = new Set(["Escape", "Enter", " "]),
      Nk = 240,
      vk = 250,
      fk = 580,
      ik = 920,
      Vk = 1200,
      sk = [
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
      uk = [{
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

    function Pk(kk) {
      var Rk;
      let {
        bought: jk
      } = kk;
      const {
        t: Yk
      } = (0, wk.D)(), [Lk, Dk] = (0, rk.useState)("load"), [dk, lk] = (0, rk.useState)(null), [Sk, Kk] = (0, rk.useState)(!1), [ak] = (0, rk.useState)(Tk.b), Pk = (0, rk.useRef)(null), mk = (0, rk.useRef)(null), hk = (0, rk.useRef)(Lk);
      hk.current = Lk;
      const gk = null !== (Rk = uk[jk.tier]) && void 0 !== Rk ? Rk : uk[0],
        ek = Ck.b[jk.tier],
        Wk = jk.bonus > 0 && null !== jk.bonusTrack,
        [Ok, Mk] = (0, rk.useState)(ak);
      (0, Ek.g)(Ok ? "unseen" : null), (0, rk.useEffect)((() => {
        const kk = setTimeout((() => {
          Mk(!0)
        }), vk + 100);
        return () => {
          clearTimeout(kk)
        }
      }), []);
      const kR = !ak && void 0 !== jk.heldInWallet,
        RR = (0, rk.useRef)(null),
        [jR, rR] = (0, rk.useState)(!1);

      function YR() {
        var kk;
        let Rk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ("show" !== hk.current) return;
        const jk = kR ? function() {
          for (const kk of bk.f.getLandings(bk.e))
            if (nk(kk)) return kk;
          return null
        }() : null;
        if (kR && null === jk && null === RR.current && !Rk) return Kk(!0), void setTimeout((() => {
          TR.current(!0)
        }));
        const rk = null !== jk && void 0 !== jk ? jk : kR ? RR.current : null,
          Yk = null === (kk = Pk.current) || void 0 === kk ? void 0 : kk.getBoundingClientRect();
        null !== rk && void 0 !== Yk ? (rR(null === jk), lk({
          landing: rk,
          fromX: Yk.left + Yk.width / 2,
          fromY: Yk.top + Yk.height / 2
        }), Dk("fly")) : Dk("exit")
      }

      function QR() {
        const kk = mk.current;
        "fly" === hk.current ? (0, Gk.g)(jk) : "show" === hk.current && null !== kk && performance.now() - kk >= xk && YR()
      }
      const wR = (0, rk.useRef)(QR);
      wR.current = QR;
      const TR = (0, rk.useRef)(YR);
      TR.current = YR, (0, rk.useEffect)((() => {
        const kk = document.activeElement;
        kk instanceof HTMLElement && !kk.matches("input, textarea, [contenteditable]") && kk.blur();
        const Rk = kk => {
          (Jk.has(kk.key) || "Tab" === kk.key) && (kk.preventDefault(), kk.stopImmediatePropagation(), Jk.has(kk.key) && !kk.repeat && wR.current())
        };
        return window.addEventListener("keydown", Rk, {
          capture: !0
        }), () => {
          window.removeEventListener("keydown", Rk, {
            capture: !0
          })
        }
      }), []);
      const [cR, yR] = (0, rk.useState)(!1);
      (0, rk.useEffect)((() => {
        let kk = !0;
        const Rk = () => {
            kk && yR(!0)
          },
          jk = setTimeout(Rk, Xk),
          rk = Pk.current;
        rk && rk.decode().then(Rk, Rk);
        for (const Yk of zk.b) ck.soundManager.preload(Yk);
        return () => {
          kk = !1, clearTimeout(jk)
        }
      }), []), (0, rk.useEffect)((() => {
        cR && Ok && Dk((kk => "load" === kk ? "show" : kk))
      }), [cR, Ok]), (0, rk.useEffect)((() => {
        if ("show" === Lk) {
          mk.current = performance.now();
          const kk = [setTimeout((() => {
            qk(gk.sting, .7)
          }), Nk), setTimeout((() => {
            qk("exp_collect", .4)
          }), fk), setTimeout((() => {
            Kk(!0)
          }), Vk), setTimeout((() => {
            Wk && qk("harp_pling", .35)
          }), ik), setTimeout((() => {
            kR && TR.current()
          }), Hk), setTimeout((() => {
            Dk("exit")
          }), Fk)];
          return () => {
            for (const Rk of kk) clearTimeout(Rk)
          }
        }
        if ("exit" === Lk) {
          const kk = setTimeout((() => {
            (0, Gk.g)(jk)
          }), ak ? 0 : Zk);
          return () => {
            clearTimeout(kk)
          }
        }
      }), [Lk, gk, Wk, jk, ak, kR]);
      const UR = jk.amount + jk.bonus;
      return (0, Bk.jsx)(yk.e, {
        className: "GemsBoughtScreen",
        close: QR,
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "gemsBought",
        closeOnPressBackground: !1,
        escDoesExit: !1,
        children: (0, Bk.jsxs)("div", {
          className: Qk()("GemsBought", `GemsBought_${Lk}`, `GemsBought_tier${jk.tier}`, {
            GemsBoughtBig: gk.big,
            GemsBoughtOwnWallet: jR
          }),
          style: {
            "--reachScale": gk.reach,
            "--stampFrom": gk.stampFrom
          },
          role: "dialog",
          "aria-modal": "true",
          "aria-label": Yk("gemsBought:label", {
            amount: UR.toLocaleString()
          }),
          children: [(0, Bk.jsx)("div", {
            className: "GemsBoughtBackdrop",
            onAnimationEnd: kk => {
              kk.target === kk.currentTarget && Mk(!0)
            }
          }), (0, Bk.jsxs)("div", {
            className: "GemsBoughtStage",
            children: [(0, Bk.jsx)("div", {
              className: "GemsBoughtRays"
            }), (0, Bk.jsx)("div", {
              className: "GemsBoughtGlow"
            }), (0, Bk.jsx)("div", {
              className: "GemsBoughtRing"
            }), gk.big && (0, Bk.jsx)("div", {
              className: "GemsBoughtRing GemsBoughtRingSecond"
            }), (0, Bk.jsx)("div", {
              className: "GemsBoughtShards",
              children: sk.slice(0, gk.shards).map(((kk, Rk) => {
                let [jk, rk] = kk;
                return (0, Bk.jsx)("div", {
                  className: "GemsBoughtShard",
                  style: {
                    "--angle": `${jk}deg`,
                    "--reach": rk,
                    "--delay": Rk % 4 * 25 + "ms"
                  },
                  children: (0, Bk.jsx)(Uk.h, {})
                }, Rk)
              }))
            }), (0, Bk.jsx)("div", {
              className: "GemsBoughtPileDrop",
              children: (0, Bk.jsx)("img", {
                ref: Pk,
                className: "GemsBoughtPile",
                src: ek,
                alt: "",
                draggable: !1
              })
            })]
          }), (0, Bk.jsxs)("div", {
            className: "GemsBoughtText",
            children: [(0, Bk.jsx)("div", {
              className: "GemsBoughtTitle SmallTextBold",
              children: Yk("gemsBought:title")
            }), (0, Bk.jsxs)("div", {
              className: "GemsBoughtAmount",
              children: [(0, Bk.jsx)("div", {
                className: "GemsBoughtAmountFlash"
              }), (0, Bk.jsx)(Uk.h, {}), (0, Bk.jsx)("span", {
                children: jk.amount.toLocaleString()
              })]
            }), (0, Bk.jsx)("div", {
              className: "GemsBoughtName SmallTextBold",
              children: Yk("gemsBought:superGems")
            }), Wk && (0, Bk.jsx)("div", {
              className: "GemsBoughtBonus",
              children: (0, Bk.jsx)(Ak.d, {
                track: jk.bonusTrack,
                compact: !0,
                kicker: Yk("seasonPass:title"),
                name: Yk("superGemBonuses:bonus", {
                  bonus: jk.bonus.toLocaleString()
                })
              })
            })]
          }), kR && (Sk || null !== dk) && (0, Bk.jsxs)(Bk.Fragment, {
            children: [(0, Bk.jsx)(Ik, {
              ref: RR,
              counting: jR
            }), (0, Bk.jsx)(pk, {
              flight: dk,
              count: gk.walletGems,
              total: UR,
              endAfterMs: jR ? tk : void 0,
              takeHeld: () => (0, Gk.z)(jk),
              onDone: () => {
                jR ? Dk("exit") : (0, Gk.g)(jk)
              }
            })]
          }), (0, Bk.jsx)("button", {
            type: "button",
            className: "GemsBoughtTap",
            "data-pad-default-focus": !0,
            "aria-label": Yk("gemsBought:tapToContinue"),
            onClick: QR
          })]
        })
      })
    }
  },
  38696: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk
    });
    var rk = jk(3354);

    function Yk(kk) {
      return kk === (0, rk.g)().kN ? (0, rk.g)().yN : kk
    }
  },
  38685: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      soundManager: () => zk,
      soundVolumes: () => Kk
    });
    var rk = jk(13244),
      Yk = jk(933),
      Qk = jk(7872),
      wk = jk(13239),
      Tk = jk(38692),
      ck = jk(38761),
      yk = jk(38696),
      Uk = jk(484),
      Ak = jk.n(Uk),
      Ck = jk(3354),
      Ek = jk(38757),
      Gk = jk(29),
      Lk = jk(21),
      Dk = jk(38705),
      bk = jk(38711),
      Bk = jk(38715),
      Ik = jk(38724),
      dk = jk(38730),
      lk = jk(38736),
      Sk = jk(38745),
      qk = jk(38751);
    const nk = new Set(["note"]),
      Kk = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const ak = {
      stop: () => ak,
      fade: () => ak,
      rate: () => ak,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => ak,
      setPannerAttr: () => ak,
      setPosition: () => ak,
      setMuffle: () => ak
    };
    class pk {
      constructor(kk, Rk) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new ck.g, this._volumeMultiplier.setMultiplierType("globalVolume", Rk), this._howl = (0, Tk.countDecodesAs)(new Qk.Howl({
          src: [...(0, rk.u)(kk).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Rk = this._howl.play(wk.d);
        kk && this._howl.loop(!0, Rk);
        let jk = 1;
        (0, wk.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), Rk);
        const rk = {
          stop: () => {
            var kk;
            return null === (kk = this.liveHowl()) || void 0 === kk || kk.stop(Rk), rk
          },
          fade: (kk, jk, Yk) => {
            var Qk;
            return null === (Qk = this.liveHowl()) || void 0 === Qk || Qk.fade(kk, jk, Yk, Rk), rk
          },
          rate: kk => {
            var jk;
            return null === (jk = this.liveHowl()) || void 0 === jk || jk.rate(kk, Rk), rk
          },
          stopsAtOnce: () => this._howl.playing(Rk) && !this._howl._playLock,
          isAlive: () => {
            const kk = this._howl._soundById(Rk);
            return !this._loadFailed && !!kk && !kk._ended
          },
          getDurationMs: () => this._howl._soundById(Rk) ? 1e3 * this._howl.duration(Rk) / this._howl.rate(Rk) : 0,
          getVolume: () => jk * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => jk,
          setRelativeVolume: kk => {
            if (kk > 1) throw new Error("Volume should be <= 1");
            jk = Lk.c.get("soundOnFromAd") ? kk : 0;
            const Yk = this.liveHowl();
            return Yk && (0, wk.f)(Yk, Math.min(1, jk * this._volumeMultiplier.getTotalMultipliedVal()), Rk), rk
          },
          setPannerAttr: kk => {
            let {
              coneInnerAngle: jk,
              coneOuterAngle: Yk = 360,
              coneOuterGain: Qk,
              distanceModel: wk,
              maxDistance: Tk,
              panningModel: ck,
              refDistance: yk,
              rolloffFactor: Uk
            } = kk;
            return this._setPannerAttr({
              id: Rk,
              coneInnerAngle: jk,
              coneOuterAngle: Yk,
              coneOuterGain: Qk,
              distanceModel: wk,
              maxDistance: Tk,
              panningModel: ck,
              refDistance: yk,
              rolloffFactor: Uk
            }), rk
          },
          setPosition: kk => {
            var jk;
            return null === (jk = this.liveHowl()) || void 0 === jk || jk.pos(kk[2], kk[1], kk[0], Rk), rk
          },
          setMuffle: kk => {
            const jk = this.liveHowl();
            return jk && (0, qk.d)(jk, Rk, kk), rk
          }
        };
        return rk
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, wk.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(kk) {
        this._volumeMultiplier.setMultiplierType("globalVolume", kk), this._howl.volume(kk)
      }
      _setPannerAttr(kk) {
        let {
          id: Rk,
          coneInnerAngle: jk = 360,
          coneOuterAngle: rk = 360,
          coneOuterGain: Yk = 0,
          distanceModel: Qk = "inverse",
          maxDistance: wk = 1e3,
          panningModel: Tk = "HRTF",
          refDistance: ck = Ek.g,
          rolloffFactor: yk = 1
        } = kk;
        const Uk = this.liveHowl();
        if (null === Uk) return;
        Uk.pannerAttr({
          coneOuterAngle: rk
        }, Rk);
        const Ak = {
          coneInnerAngle: jk,
          coneOuterAngle: rk,
          coneOuterGain: Yk,
          distanceModel: Qk,
          maxDistance: wk,
          panningModel: Tk,
          refDistance: ck,
          rolloffFactor: yk
        };
        Uk.pannerAttr(Ak, Rk)
      }
    }
    const zk = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Dk.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Gk.l.subscribe("appManagerUpdated|soundVolume", (kk => {
          const Rk = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const jk of Rk) jk.setGlobalVolume(kk)
        }))
      }
      play(kk, Rk) {
        var jk;
        let Qk, wk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (jk = (0, Ck.g)()) || void 0 === jk ? void 0 : jk.yN,
          Tk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ek.d,
          ck = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ek.g,
          Uk = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var Gk;
        (0, Ck.g)() ? Qk = !!Array.isArray(wk) || (0, yk.e)(wk) !== (null === (Gk = (0, Ck.g)()) || void 0 === Gk ? void 0 : Gk.yN): Qk = !1;
        const Lk = (0, rk.l)(kk),
          bk = this.loadSound(Qk ? this.spatialSounds : this.stereoSounds, kk);
        if (!Qk) {
          const kk = bk.play(Uk);
          return kk.setRelativeVolume(Rk), kk
        }
        const Bk = (0, Ck.g)(),
          Ik = Array.isArray(wk) ? wk : Bk.jH.kS(wk),
          dk = Bk.jH.kS(Bk.yN);
        if (!Ik || Ak().sqrDist(Ik, dk) > Tk * Tk) return ak;
        let lk;
        if (!Uk) {
          if (!this.spatialVoices.admit({
              group: nk.has(Lk) ? null : (0, Dk.d)(kk),
              loudness: (0, Dk.c)(Rk, Ak().MT(Ik, dk), ck),
              startMs: performance.now(),
              getDurationMs: () => {
                var kk, Rk;
                return null !== (kk = null === (Rk = lk) || void 0 === Rk ? void 0 : Rk.getDurationMs()) && void 0 !== kk ? kk : 0
              },
              isAlive: () => {
                var kk, Rk;
                return null !== (kk = null === (Rk = lk) || void 0 === Rk ? void 0 : Rk.isAlive()) && void 0 !== kk && kk
              },
              canStop: () => {
                var kk, Rk;
                return null !== (kk = null === (Rk = lk) || void 0 === Rk ? void 0 : Rk.stopsAtOnce()) && void 0 !== kk && kk
              },
              stop: () => {
                var kk;
                null === (kk = lk) || void 0 === kk || kk.stop()
              }
            })) return ak
        }
        return lk = bk.play(Uk), lk.setRelativeVolume(Rk), lk.setPannerAttr({
          refDistance: ck
        }), lk.setPosition([Ik[0], Ik[1] + Yk.e.yE * Yk.e.playerEyeToHeightRatio, Ik[2]]), !Uk && (0, Sk.h)() && (0, Sk.d)(Lk, kk, Ik[0] - dk[0], Ik[2] - dk[2]), lk
      }
      preload(kk) {
        const Rk = (0, rk.p)(kk) ? [kk] : (0, rk.x)(kk);
        if (0 === Rk.length) throw new Error(`Invalid sound name ${kk} (no sound has it or starts with it)`);
        for (const jk of Rk) this.loadSound(this.stereoSounds, jk)
      }
      preloadAtIdle(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ik.f;
        const jk = kk.filter((kk => !this.idlePreloads.has(kk)));
        for (const Yk of jk) this.idlePreloads.add(Yk);
        const rk = this.idlePreloadGeneration;
        (0, Bk.e)(jk, {
          ...Rk,
          ij: () => rk !== this.idlePreloadGeneration,
          fetchFile: kk => {
            this.idlePreloads.delete(kk);
            try {
              return this.preload(kk), Promise.resolve()
            } catch (Rk) {
              return Promise.reject(Rk)
            }
          }
        })
      }
      loadSound(kk, Rk) {
        const jk = kk[Rk];
        if (jk) return jk;
        const Yk = this.makeSound(kk, Rk);
        for (const wk of null !== (Qk = (0, rk.r)(Rk)) && void 0 !== Qk ? Qk : []) {
          var Qk;
          kk[wk] || this.makeSound(kk, wk)
        }
        return Yk
      }
      makeSound(kk, Rk) {
        (0, dk.b)(Rk);
        const jk = new pk(Rk, Lk.c.get("soundVolume"));
        return kk[Rk] = jk, jk
      }
      freeSoundsAfterGame() {
        (0, lk.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const kk of [this.stereoSounds, this.spatialSounds])
          for (const [Rk, jk] of Object.entries(kk)) !bk.e.has((0, rk.l)(Rk)) && jk.loaded() && (jk.unloadOnceIdle(), delete kk[Rk])
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);