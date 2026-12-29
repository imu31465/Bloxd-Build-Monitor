export const id = 281;
export const ids = [281, 282];
export const modules = {
  39831: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      GemsBought: () => Hk
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(1510),
      ik = Ck(5044),
      Gk = Ck(39836),
      Vk = Ck(7714),
      Yk = Ck(4702),
      dk = Ck(5644),
      uk = Ck(3402),
      Kk = Ck(6709),
      Qk = Ck(5396),
      Jk = Ck(5248),
      Pk = Ck(5246),
      xk = Ck(5256),
      ck = Ck(1402);
    const Ak = (0, Xk.forwardRef)((function(kk, ek) {
        var Ck, Xk;
        let {
          counting: Sk
        } = kk;
        const Tk = null !== (Ck = null === (Xk = (0, Jk.j)(Pk.premiumCurrencyWalletStore, !1).data) || void 0 === Xk ? void 0 : Xk.balance) && void 0 !== Ck ? Ck : null,
          wk = (0, xk.k)(xk.e, null !== Tk && void 0 !== Tk ? Tk : 0, Sk);
        return (0, ck.jsx)("div", {
          ref: ek,
          className: "GemsBoughtWallet",
          children: (0, ck.jsx)(Yk.e, {
            className: "PremiumCurrencyAmountBalance",
            amount: null === Tk ? null : wk
          })
        })
      })),
      yk = 520,
      Uk = 220,
      Rk = 100;

    function lk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      try {
        const Xk = Gk.soundManager.play(kk, ek);
        1 !== Ck && Xk.rate(Ck)
      } catch (Xk) {
        console.warn("[gems-bought] a sound failed to play", Xk)
      }
    }

    function pk(kk) {
      const ek = kk.getBoundingClientRect();
      if (0 === ek.width || 0 === ek.height) return !1;
      for (const Ck of document.elementsFromPoint(ek.left + ek.width / 2, ek.top + ek.height / 2))
        if (null === Ck.closest(".GemsBoughtScreen")) {
          if (kk.contains(Ck)) return !0;
          if (!fk(Ck)) return !1
        } return !1
    }
    const nk = .9;

    function fk(kk) {
      return !(kk instanceof HTMLImageElement || kk instanceof HTMLCanvasElement || kk instanceof HTMLVideoElement || kk instanceof HTMLIFrameElement || kk instanceof SVGElement) && [null, "::before", "::after"].every((ek => function(kk) {
        var ek;
        if ("none" !== kk.backgroundImage) return !1;
        const Ck = null === (ek = /rgba?\(([^)]*)\)/.exec(kk.backgroundColor)) || void 0 === ek ? void 0 : ek[1].split(/[\s,/]+/).filter(Boolean)[3];
        return "transparent" === kk.backgroundColor || void 0 !== Ck && Number(Ck) < nk
      }(getComputedStyle(kk, ek))))
    }

    function Zk(kk) {
      let {
        flight: ek,
        count: Ck,
        total: Sk,
        endAfterMs: Tk = Rk,
        takeHeld: wk,
        onDone: ik
      } = kk;
      const Gk = (0, Xk.useRef)([]),
        Vk = (0, Xk.useRef)(ik);
      Vk.current = ik;
      const dk = (0, Xk.useRef)(wk);
      dk.current = wk;
      const uk = (0, Xk.useRef)(null);
      return (0, Xk.useEffect)((() => {
        if (null === ek) return;
        const {
          landing: kk,
          fromX: Xk,
          fromY: wk
        } = ek, ik = kk.getBoundingClientRect(), Yk = ik.left + ik.width / 2, Kk = ik.top + ik.height / 2, Qk = null === uk.current;
        uk.current ??= dk.current();
        const Jk = uk.current > 0 ? uk.current : Sk,
          Pk = Math.floor(Jk / Ck);
        let ck, Ak = Jk;
        xk.i.addInFlight(xk.e, Qk ? Jk - uk.current : Jk);
        const Rk = Gk.current.slice(0, Ck).map(((ek, Sk) => {
          const ik = (120 * Sk / Math.max(1, Ck - 1) - 150) * Math.PI / 180,
            Gk = 70 + 37 * Sk % 41,
            dk = Xk + Math.cos(ik) * Gk,
            uk = wk + Math.sin(ik) * Gk,
            Qk = Sk === Ck - 1,
            Jk = ek.animate([{
              transform: `translate(${Xk}px, ${wk}px) scale(0.6)`,
              opacity: 0,
              easing: "ease-out"
            }, {
              transform: `translate(${dk}px, ${uk}px) scale(1.15)`,
              opacity: 1,
              offset: .18,
              easing: "ease-out"
            }, {
              transform: `translate(${dk}px, ${uk+4}px) scale(1)`,
              opacity: 1,
              offset: .4,
              easing: "cubic-bezier(0.55, 0, 1, 0.45)"
            }, {
              transform: `translate(${Yk}px, ${Kk}px) scale(0.55)`,
              opacity: 1
            }], {
              duration: yk,
              delay: Ck > 1 ? Uk * Sk / (Ck - 1) : 0,
              fill: "both"
            });
          return Jk.onfinish = () => {
            ek.style.visibility = "hidden";
            const Xk = Qk ? Ak : Pk;
            Ak -= Xk, xk.i.addInFlight(xk.e, -Xk), kk.animate([{
              scale: Qk ? "1.22" : "1.12"
            }, {
              scale: "1"
            }], {
              duration: Qk ? 380 : 140,
              easing: "ease-out"
            }), lk(Qk ? "rpgHandleCoins1" : "pickUp", Qk ? .45 : .3, Qk ? 1 : 1 + .5 * Sk / Math.max(1, Ck - 1)), Qk && (ck = setTimeout((() => {
              Vk.current()
            }), Tk))
          }, Jk
        }));
        return () => {
          clearTimeout(ck);
          for (const kk of Rk) kk.onfinish = null, kk.cancel();
          xk.i.addInFlight(xk.e, -Ak)
        }
      }), [ek, Ck, Sk, Tk]), (0, ck.jsx)(ck.Fragment, {
        children: Array.from({
          length: Ck
        }, ((kk, ek) => (0, ck.jsx)("div", {
          ref: kk => {
            Gk.current[ek] = kk
          },
          className: "GemsBoughtFlyingGem",
          children: (0, ck.jsx)(Yk.f, {})
        }, ek)))
      })
    }
    var ak = Ck(5388);
    const qk = 2600,
      bk = 1900,
      rk = 260,
      Mk = 600,
      jk = 600,
      Lk = 600,
      zk = new Set(["Escape", "Enter", " "]),
      hk = 240,
      Dk = 250,
      Ek = 580,
      sk = 920,
      Ik = 1200,
      tk = [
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
      Wk = [{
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

    function Hk(kk) {
      var ek;
      let {
        bought: Ck
      } = kk;
      const {
        t: Sk
      } = (0, wk.D)(), [Jk, Pk] = (0, Xk.useState)("load"), [yk, Uk] = (0, Xk.useState)(null), [Rk, nk] = (0, Xk.useState)(!1), [fk] = (0, Xk.useState)(ik.b), Hk = (0, Xk.useRef)(null), vk = (0, Xk.useRef)(null), mk = (0, Xk.useRef)(Jk);
      mk.current = Jk;
      const Ok = null !== (ek = Wk[Ck.tier]) && void 0 !== ek ? ek : Wk[0],
        gk = uk.b[Ck.tier],
        Nk = Ck.bonus > 0 && null !== Ck.bonusTrack,
        [Bk, Fk] = (0, Xk.useState)(fk);
      (0, Kk.h)(Bk ? "unseen" : null), (0, Xk.useEffect)((() => {
        const kk = setTimeout((() => {
          Fk(!0)
        }), Dk + 100);
        return () => {
          clearTimeout(kk)
        }
      }), []);
      const ke = !fk && void 0 !== Ck.heldInWallet,
        ee = (0, Xk.useRef)(null),
        [Ce, Xe] = (0, Xk.useState)(!1);

      function Se() {
        var kk;
        let ek = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ("show" !== mk.current) return;
        const Ck = ke ? function() {
          for (const kk of xk.i.getLandings(xk.e))
            if (pk(kk)) return kk;
          return null
        }() : null;
        if (ke && null === Ck && null === ee.current && !ek) return nk(!0), void setTimeout((() => {
          we.current(!0)
        }));
        const Xk = null !== Ck && void 0 !== Ck ? Ck : ke ? ee.current : null,
          Sk = null === (kk = Hk.current) || void 0 === kk ? void 0 : kk.getBoundingClientRect();
        null !== Xk && void 0 !== Sk ? (Xe(null === Ck), Uk({
          landing: Xk,
          fromX: Sk.left + Sk.width / 2,
          fromY: Sk.top + Sk.height / 2
        }), Pk("fly")) : Pk("exit")
      }

      function oe() {
        const kk = vk.current;
        "fly" === mk.current ? (0, Qk.g)(Ck) : "show" === mk.current && null !== kk && performance.now() - kk >= Lk && Se()
      }
      const Te = (0, Xk.useRef)(oe);
      Te.current = oe;
      const we = (0, Xk.useRef)(Se);
      we.current = Se, (0, Xk.useEffect)((() => {
        const kk = document.activeElement;
        kk instanceof HTMLElement && !kk.matches("input, textarea, [contenteditable]") && kk.blur();
        const ek = kk => {
          (zk.has(kk.key) || "Tab" === kk.key) && (kk.preventDefault(), kk.stopImmediatePropagation(), zk.has(kk.key) && !kk.repeat && Te.current())
        };
        return window.addEventListener("keydown", ek, {
          capture: !0
        }), () => {
          window.removeEventListener("keydown", ek, {
            capture: !0
          })
        }
      }), []);
      const [ie, Ge] = (0, Xk.useState)(!1);
      (0, Xk.useEffect)((() => {
        let kk = !0;
        const ek = () => {
            kk && Ge(!0)
          },
          Ck = setTimeout(ek, jk),
          Xk = Hk.current;
        Xk && Xk.decode().then(ek, ek);
        for (const Sk of ak.d) Gk.soundManager.preload(Sk);
        return () => {
          kk = !1, clearTimeout(Ck)
        }
      }), []), (0, Xk.useEffect)((() => {
        ie && Bk && Pk((kk => "load" === kk ? "show" : kk))
      }), [ie, Bk]), (0, Xk.useEffect)((() => {
        if ("show" === Jk) {
          vk.current = performance.now();
          const kk = [setTimeout((() => {
            lk(Ok.sting, .7)
          }), hk), setTimeout((() => {
            lk("exp_collect", .4)
          }), Ek), setTimeout((() => {
            nk(!0)
          }), Ik), setTimeout((() => {
            Nk && lk("harp_pling", .35)
          }), sk), setTimeout((() => {
            ke && we.current()
          }), bk), setTimeout((() => {
            Pk("exit")
          }), qk)];
          return () => {
            for (const ek of kk) clearTimeout(ek)
          }
        }
        if ("exit" === Jk) {
          const kk = setTimeout((() => {
            (0, Qk.g)(Ck)
          }), fk ? 0 : rk);
          return () => {
            clearTimeout(kk)
          }
        }
      }), [Jk, Ok, Nk, Ck, fk, ke]);
      const Ve = Ck.amount + Ck.bonus;
      return (0, ck.jsx)(Vk.e, {
        className: "GemsBoughtScreen",
        close: oe,
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "gemsBought",
        closeOnPressBackground: !1,
        escDoesExit: !1,
        children: (0, ck.jsxs)("div", {
          className: Tk()("GemsBought", `GemsBought_${Jk}`, `GemsBought_tier${Ck.tier}`, {
            GemsBoughtBig: Ok.big,
            GemsBoughtOwnWallet: Ce
          }),
          style: {
            "--reachScale": Ok.reach,
            "--stampFrom": Ok.stampFrom
          },
          role: "dialog",
          "aria-modal": "true",
          "aria-label": Sk("gemsBought:label", {
            amount: Ve.toLocaleString()
          }),
          children: [(0, ck.jsx)("div", {
            className: "GemsBoughtBackdrop",
            onAnimationEnd: kk => {
              kk.target === kk.currentTarget && Fk(!0)
            }
          }), (0, ck.jsxs)("div", {
            className: "GemsBoughtStage",
            children: [(0, ck.jsx)("div", {
              className: "GemsBoughtRays"
            }), (0, ck.jsx)("div", {
              className: "GemsBoughtGlow"
            }), (0, ck.jsx)("div", {
              className: "GemsBoughtRing"
            }), Ok.big && (0, ck.jsx)("div", {
              className: "GemsBoughtRing GemsBoughtRingSecond"
            }), (0, ck.jsx)("div", {
              className: "GemsBoughtShards",
              children: tk.slice(0, Ok.shards).map(((kk, ek) => {
                let [Ck, Xk] = kk;
                return (0, ck.jsx)("div", {
                  className: "GemsBoughtShard",
                  style: {
                    "--angle": `${Ck}deg`,
                    "--reach": Xk,
                    "--delay": ek % 4 * 25 + "ms"
                  },
                  children: (0, ck.jsx)(Yk.f, {})
                }, ek)
              }))
            }), (0, ck.jsx)("div", {
              className: "GemsBoughtPileDrop",
              children: (0, ck.jsx)("img", {
                ref: Hk,
                className: "GemsBoughtPile",
                src: gk,
                alt: "",
                draggable: !1
              })
            })]
          }), (0, ck.jsxs)("div", {
            className: "GemsBoughtText",
            children: [(0, ck.jsx)("div", {
              className: "GemsBoughtTitle SmallTextBold",
              children: Sk("gemsBought:title")
            }), (0, ck.jsxs)("div", {
              className: "GemsBoughtAmount",
              children: [(0, ck.jsx)("div", {
                className: "GemsBoughtAmountFlash"
              }), (0, ck.jsx)(Yk.f, {}), (0, ck.jsx)("span", {
                children: Ck.amount.toLocaleString()
              })]
            }), (0, ck.jsx)("div", {
              className: "GemsBoughtName SmallTextBold",
              children: Sk("gemsBought:superGems")
            }), Nk && (0, ck.jsx)("div", {
              className: "GemsBoughtBonus",
              children: (0, ck.jsx)(dk.d, {
                track: Ck.bonusTrack,
                compact: !0,
                kicker: Sk("seasonPass:title"),
                name: Sk("superGemBonuses:bonus", {
                  bonus: Ck.bonus.toLocaleString()
                })
              })
            })]
          }), ke && (Rk || null !== yk) && (0, ck.jsxs)(ck.Fragment, {
            children: [(0, ck.jsx)(Ak, {
              ref: ee,
              counting: Ce
            }), (0, ck.jsx)(Zk, {
              flight: yk,
              count: Ok.walletGems,
              total: Ve,
              endAfterMs: Ce ? Mk : void 0,
              takeHeld: () => (0, Qk.H)(Ck),
              onDone: () => {
                Ce ? Pk("exit") : (0, Qk.g)(Ck)
              }
            })]
          }), (0, ck.jsx)("button", {
            type: "button",
            className: "GemsBoughtTap",
            "data-click-sound": "off",
            "data-pad-default-focus": !0,
            "aria-label": Sk("gemsBought:tapToContinue"),
            onClick: oe
          })]
        })
      })
    }
  },
  39836: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      soundManager: () => xk,
      soundVolumes: () => Jk
    });
    var Xk = Ck(14288),
      Sk = Ck(8679),
      Tk = Ck(14273),
      wk = Ck(39839),
      ik = Ck(39850),
      Gk = Ck(26),
      Vk = Ck(21),
      Yk = Ck(39841),
      dk = Ck(14296),
      uk = Ck(14299),
      Kk = Ck(14282),
      Qk = Ck(39844);
    const Jk = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class Pk {
      constructor(kk, ek) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new ik.h, this._volumeMultiplier.setMultiplierType("globalVolume", ek), this._howl = (0, wk.countDecodesAs)(new Sk.Howl({
          src: [...(0, Xk.q)(kk).src],
          pool: 15
        }), "sound")
      }
      play() {
        const kk = this._howl.play(Tk.b);
        (0, Tk.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), kk);
        const ek = {
          stop: () => {
            var Ck;
            return null === (Ck = this.liveHowl()) || void 0 === Ck || Ck.stop(kk), ek
          },
          fade: (Ck, Xk, Sk) => {
            var Tk;
            return null === (Tk = this.liveHowl()) || void 0 === Tk || Tk.fade(Ck, Xk, Sk, kk), ek
          },
          rate: Ck => {
            var Xk;
            return null === (Xk = this.liveHowl()) || void 0 === Xk || Xk.rate(Ck, kk), ek
          },
          setRelativeVolume: Ck => {
            if (Ck > 1) throw new Error("Volume should be <= 1");
            const Xk = Vk.b.get("soundOnFromAd") ? Ck : 0,
              Sk = this.liveHowl();
            return Sk && (0, Tk.f)(Sk, Math.min(1, Xk * this._volumeMultiplier.getTotalMultipliedVal()), kk), ek
          }
        };
        return ek
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Tk.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(kk) {
        this._volumeMultiplier.setMultiplierType("globalVolume", kk), this._howl.volume(kk)
      }
    }
    const xk = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Gk.k.subscribe("appManagerUpdated|soundVolume", (kk => {
          for (const ek of Object.values(this.stereoSounds)) ek.setGlobalVolume(kk)
        }))
      }
      play(kk, ek) {
        const Ck = this.loadSound(this.stereoSounds, kk).play();
        return Ck.setRelativeVolume(ek), Ck
      }
      preload(kk) {
        const ek = (0, Xk.m)(kk) ? [kk] : (0, Xk.r)(kk);
        if (0 === ek.length) throw new Error(`Invalid sound name ${kk} (no sound has it or starts with it)`);
        for (const Ck of ek) this.loadSound(this.stereoSounds, Ck)
      }
      preloadAtIdle(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uk.h;
        const Ck = kk.filter((kk => !this.idlePreloads.has(kk)));
        for (const Sk of Ck) this.idlePreloads.add(Sk);
        const Xk = this.idlePreloadGeneration;
        (0, dk.c)(Ck, {
          ...ek,
          ik: () => Xk !== this.idlePreloadGeneration,
          fetchFile: kk => {
            this.idlePreloads.delete(kk);
            try {
              return this.preload(kk), Promise.resolve()
            } catch (ek) {
              return Promise.reject(ek)
            }
          }
        })
      }
      loadSound(kk, ek) {
        const Ck = kk[ek];
        if (Ck) return Ck;
        const Sk = this.makeSound(kk, ek);
        for (const wk of null !== (Tk = (0, Xk.n)(ek)) && void 0 !== Tk ? Tk : []) {
          var Tk;
          kk[wk] || this.makeSound(kk, wk)
        }
        return Sk
      }
      makeSound(kk, ek) {
        (0, Kk.h)(ek);
        const Ck = new Pk(ek, Vk.b.get("soundVolume"));
        return kk[ek] = Ck, Ck
      }
      freeSoundsAfterGame() {
        (0, Qk.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [kk, ek] of Object.entries(this.stereoSounds)) !Yk.c.has((0, Xk.g)(kk)) && ek.loaded() && (ek.unloadOnceIdle(), delete this.stereoSounds[kk])
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);