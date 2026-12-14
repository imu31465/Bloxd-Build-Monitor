export const id = 254;
export const ids = [254, 255];
export const modules = {
  37623: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      GemsBought: () => Qp
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(1521),
      Dp = gp(4674),
      ap = gp(37630),
      Bp = gp(6654),
      Ip = gp(4208),
      lp = gp(4888),
      bp = gp(3176),
      jp = gp(5898),
      qp = gp(4652),
      Cp = gp(4547),
      ip = gp(4544),
      Up = gp(4554),
      rp = gp(1620);
    const dp = (0, Zp.forwardRef)((function(pp, op) {
        var gp, Zp;
        let {
          counting: Tp
        } = pp;
        const zp = null !== (gp = null === (Zp = (0, Cp.l)(ip.premiumCurrencyWalletStore, !1).data) || void 0 === Zp ? void 0 : Zp.balance) && void 0 !== gp ? gp : null,
          Op = (0, Up.j)(Up.c, null !== zp && void 0 !== zp ? zp : 0, Tp);
        return (0, rp.jsx)("div", {
          ref: op,
          className: "GemsBoughtWallet",
          children: (0, rp.jsx)(Ip.b, {
            className: "PremiumCurrencyAmountBalance",
            amount: null === zp ? null : Op
          })
        })
      })),
      Vp = 520,
      vp = 220,
      Sp = 100;

    function Rp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      try {
        const Zp = ap.soundManager.play(pp, op);
        1 !== gp && Zp.rate(gp)
      } catch (Zp) {
        console.warn("[gems-bought] a sound failed to play", Zp)
      }
    }

    function Fp(pp) {
      const op = pp.getBoundingClientRect();
      if (0 === op.width || 0 === op.height) return !1;
      for (const gp of document.elementsFromPoint(op.left + op.width / 2, op.top + op.height / 2))
        if (null === gp.closest(".GemsBoughtScreen")) {
          if (pp.contains(gp)) return !0;
          if (!yp(gp)) return !1
        } return !1
    }
    const Ap = .9;

    function yp(pp) {
      return !(pp instanceof HTMLImageElement || pp instanceof HTMLCanvasElement || pp instanceof HTMLVideoElement || pp instanceof HTMLIFrameElement || pp instanceof SVGElement) && [null, "::before", "::after"].every((op => function(pp) {
        var op;
        if ("none" !== pp.backgroundImage) return !1;
        const gp = null === (op = /rgba?\(([^)]*)\)/.exec(pp.backgroundColor)) || void 0 === op ? void 0 : op[1].split(/[\s,/]+/).filter(Boolean)[3];
        return "transparent" === pp.backgroundColor || void 0 !== gp && Number(gp) < Ap
      }(getComputedStyle(pp, op))))
    }

    function sp(pp) {
      let {
        flight: op,
        count: gp,
        total: Tp,
        endAfterMs: zp = Sp,
        takeHeld: Op,
        onDone: Dp
      } = pp;
      const ap = (0, Zp.useRef)([]),
        Bp = (0, Zp.useRef)(Dp);
      Bp.current = Dp;
      const lp = (0, Zp.useRef)(Op);
      lp.current = Op;
      const bp = (0, Zp.useRef)(null);
      return (0, Zp.useEffect)((() => {
        if (null === op) return;
        const {
          landing: pp,
          fromX: Zp,
          fromY: Op
        } = op, Dp = pp.getBoundingClientRect(), Ip = Dp.left + Dp.width / 2, jp = Dp.top + Dp.height / 2, qp = null === bp.current;
        bp.current ??= lp.current();
        const Cp = bp.current > 0 ? bp.current : Tp,
          ip = Math.floor(Cp / gp);
        let rp, dp = Cp;
        Up.d.addInFlight(Up.c, qp ? Cp - bp.current : Cp);
        const Sp = ap.current.slice(0, gp).map(((op, Tp) => {
          const Dp = (120 * Tp / Math.max(1, gp - 1) - 150) * Math.PI / 180,
            ap = 70 + 37 * Tp % 41,
            lp = Zp + Math.cos(Dp) * ap,
            bp = Op + Math.sin(Dp) * ap,
            qp = Tp === gp - 1,
            Cp = op.animate([{
              transform: `translate(${Zp}px, ${Op}px) scale(0.6)`,
              opacity: 0,
              easing: "ease-out"
            }, {
              transform: `translate(${lp}px, ${bp}px) scale(1.15)`,
              opacity: 1,
              offset: .18,
              easing: "ease-out"
            }, {
              transform: `translate(${lp}px, ${bp+4}px) scale(1)`,
              opacity: 1,
              offset: .4,
              easing: "cubic-bezier(0.55, 0, 1, 0.45)"
            }, {
              transform: `translate(${Ip}px, ${jp}px) scale(0.55)`,
              opacity: 1
            }], {
              duration: Vp,
              delay: gp > 1 ? vp * Tp / (gp - 1) : 0,
              fill: "both"
            });
          return Cp.onfinish = () => {
            op.style.visibility = "hidden";
            const Zp = qp ? dp : ip;
            dp -= Zp, Up.d.addInFlight(Up.c, -Zp), pp.animate([{
              scale: qp ? "1.22" : "1.12"
            }, {
              scale: "1"
            }], {
              duration: qp ? 380 : 140,
              easing: "ease-out"
            }), Rp(qp ? "rpgHandleCoins1" : "pickUp", qp ? .45 : .3, qp ? 1 : 1 + .5 * Tp / Math.max(1, gp - 1)), qp && (rp = setTimeout((() => {
              Bp.current()
            }), zp))
          }, Cp
        }));
        return () => {
          clearTimeout(rp);
          for (const pp of Sp) pp.onfinish = null, pp.cancel();
          Up.d.addInFlight(Up.c, -dp)
        }
      }), [op, gp, Tp, zp]), (0, rp.jsx)(rp.Fragment, {
        children: Array.from({
          length: gp
        }, ((pp, op) => (0, rp.jsx)("div", {
          ref: pp => {
            ap.current[op] = pp
          },
          className: "GemsBoughtFlyingGem",
          children: (0, rp.jsx)(Ip.e, {})
        }, op)))
      })
    }
    var Jp = gp(4645);
    const Lp = 2600,
      kp = 1900,
      Mp = 260,
      np = 600,
      Xp = 600,
      mp = 600,
      Wp = new Set(["Escape", "Enter", " "]),
      cp = 240,
      Gp = 250,
      wp = 580,
      Pp = 920,
      Hp = 1200,
      Yp = [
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
      xp = [{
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

    function Qp(pp) {
      var op;
      let {
        bought: gp
      } = pp;
      const {
        t: Tp
      } = (0, Op.D)(), [Cp, ip] = (0, Zp.useState)("load"), [Vp, vp] = (0, Zp.useState)(null), [Sp, Ap] = (0, Zp.useState)(!1), [yp] = (0, Zp.useState)(Dp.b), Qp = (0, Zp.useRef)(null), Ep = (0, Zp.useRef)(null), hp = (0, Zp.useRef)(Cp);
      hp.current = Cp;
      const tp = null !== (op = xp[gp.tier]) && void 0 !== op ? op : xp[0],
        ep = bp.c[gp.tier],
        fp = gp.bonus > 0 && null !== gp.bonusTrack,
        [Kp, Np] = (0, Zp.useState)(yp);
      (0, jp.f)(Kp ? "unseen" : null), (0, Zp.useEffect)((() => {
        const pp = setTimeout((() => {
          Np(!0)
        }), Gp + 100);
        return () => {
          clearTimeout(pp)
        }
      }), []);
      const po = !yp && void 0 !== gp.heldInWallet,
        oo = (0, Zp.useRef)(null),
        [go, Zo] = (0, Zp.useState)(!1);

      function To() {
        var pp;
        let op = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ("show" !== hp.current) return;
        const gp = po ? function() {
          for (const pp of Up.d.getLandings(Up.c))
            if (Fp(pp)) return pp;
          return null
        }() : null;
        if (po && null === gp && null === oo.current && !op) return Ap(!0), void setTimeout((() => {
          Do.current(!0)
        }));
        const Zp = null !== gp && void 0 !== gp ? gp : po ? oo.current : null,
          Tp = null === (pp = Qp.current) || void 0 === pp ? void 0 : pp.getBoundingClientRect();
        null !== Zp && void 0 !== Tp ? (Zo(null === gp), vp({
          landing: Zp,
          fromX: Tp.left + Tp.width / 2,
          fromY: Tp.top + Tp.height / 2
        }), ip("fly")) : ip("exit")
      }

      function zo() {
        const pp = Ep.current;
        "fly" === hp.current ? (0, qp.g)(gp) : "show" === hp.current && null !== pp && performance.now() - pp >= mp && To()
      }
      const Oo = (0, Zp.useRef)(zo);
      Oo.current = zo;
      const Do = (0, Zp.useRef)(To);
      Do.current = To, (0, Zp.useEffect)((() => {
        const pp = document.activeElement;
        pp instanceof HTMLElement && !pp.matches("input, textarea, [contenteditable]") && pp.blur();
        const op = pp => {
          (Wp.has(pp.key) || "Tab" === pp.key) && (pp.preventDefault(), pp.stopImmediatePropagation(), Wp.has(pp.key) && !pp.repeat && Oo.current())
        };
        return window.addEventListener("keydown", op, {
          capture: !0
        }), () => {
          window.removeEventListener("keydown", op, {
            capture: !0
          })
        }
      }), []);
      const [ao, Bo] = (0, Zp.useState)(!1);
      (0, Zp.useEffect)((() => {
        let pp = !0;
        const op = () => {
            pp && Bo(!0)
          },
          gp = setTimeout(op, Xp),
          Zp = Qp.current;
        Zp && Zp.decode().then(op, op);
        for (const Tp of Jp.c) ap.soundManager.preload(Tp);
        return () => {
          pp = !1, clearTimeout(gp)
        }
      }), []), (0, Zp.useEffect)((() => {
        ao && Kp && ip((pp => "load" === pp ? "show" : pp))
      }), [ao, Kp]), (0, Zp.useEffect)((() => {
        if ("show" === Cp) {
          Ep.current = performance.now();
          const pp = [setTimeout((() => {
            Rp(tp.sting, .7)
          }), cp), setTimeout((() => {
            Rp("exp_collect", .4)
          }), wp), setTimeout((() => {
            Ap(!0)
          }), Hp), setTimeout((() => {
            fp && Rp("harp_pling", .35)
          }), Pp), setTimeout((() => {
            po && Do.current()
          }), kp), setTimeout((() => {
            ip("exit")
          }), Lp)];
          return () => {
            for (const op of pp) clearTimeout(op)
          }
        }
        if ("exit" === Cp) {
          const pp = setTimeout((() => {
            (0, qp.g)(gp)
          }), yp ? 0 : Mp);
          return () => {
            clearTimeout(pp)
          }
        }
      }), [Cp, tp, fp, gp, yp, po]);
      const Io = gp.amount + gp.bonus;
      return (0, rp.jsx)(Bp.c, {
        className: "GemsBoughtScreen",
        close: zo,
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "gemsBought",
        closeOnPressBackground: !1,
        escDoesExit: !1,
        children: (0, rp.jsxs)("div", {
          className: zp()("GemsBought", `GemsBought_${Cp}`, `GemsBought_tier${gp.tier}`, {
            GemsBoughtBig: tp.big,
            GemsBoughtOwnWallet: go
          }),
          style: {
            "--reachScale": tp.reach,
            "--stampFrom": tp.stampFrom
          },
          role: "dialog",
          "aria-modal": "true",
          "aria-label": Tp("gemsBought:label", {
            amount: Io.toLocaleString()
          }),
          children: [(0, rp.jsx)("div", {
            className: "GemsBoughtBackdrop",
            onAnimationEnd: pp => {
              pp.target === pp.currentTarget && Np(!0)
            }
          }), (0, rp.jsxs)("div", {
            className: "GemsBoughtStage",
            children: [(0, rp.jsx)("div", {
              className: "GemsBoughtRays"
            }), (0, rp.jsx)("div", {
              className: "GemsBoughtGlow"
            }), (0, rp.jsx)("div", {
              className: "GemsBoughtRing"
            }), tp.big && (0, rp.jsx)("div", {
              className: "GemsBoughtRing GemsBoughtRingSecond"
            }), (0, rp.jsx)("div", {
              className: "GemsBoughtShards",
              children: Yp.slice(0, tp.shards).map(((pp, op) => {
                let [gp, Zp] = pp;
                return (0, rp.jsx)("div", {
                  className: "GemsBoughtShard",
                  style: {
                    "--angle": `${gp}deg`,
                    "--reach": Zp,
                    "--delay": op % 4 * 25 + "ms"
                  },
                  children: (0, rp.jsx)(Ip.e, {})
                }, op)
              }))
            }), (0, rp.jsx)("div", {
              className: "GemsBoughtPileDrop",
              children: (0, rp.jsx)("img", {
                ref: Qp,
                className: "GemsBoughtPile",
                src: ep,
                alt: "",
                draggable: !1
              })
            })]
          }), (0, rp.jsxs)("div", {
            className: "GemsBoughtText",
            children: [(0, rp.jsx)("div", {
              className: "GemsBoughtTitle SmallTextBold",
              children: Tp("gemsBought:title")
            }), (0, rp.jsxs)("div", {
              className: "GemsBoughtAmount",
              children: [(0, rp.jsx)("div", {
                className: "GemsBoughtAmountFlash"
              }), (0, rp.jsx)(Ip.e, {}), (0, rp.jsx)("span", {
                children: gp.amount.toLocaleString()
              })]
            }), (0, rp.jsx)("div", {
              className: "GemsBoughtName SmallTextBold",
              children: Tp("gemsBought:superGems")
            }), fp && (0, rp.jsx)("div", {
              className: "GemsBoughtBonus",
              children: (0, rp.jsx)(lp.b, {
                track: gp.bonusTrack,
                compact: !0,
                kicker: Tp("seasonPass:title"),
                name: Tp("superGemBonuses:bonus", {
                  bonus: gp.bonus.toLocaleString()
                })
              })
            })]
          }), po && (Sp || null !== Vp) && (0, rp.jsxs)(rp.Fragment, {
            children: [(0, rp.jsx)(dp, {
              ref: oo,
              counting: go
            }), (0, rp.jsx)(sp, {
              flight: Vp,
              count: tp.walletGems,
              total: Io,
              endAfterMs: go ? np : void 0,
              takeHeld: () => (0, qp.G)(gp),
              onDone: () => {
                go ? ip("exit") : (0, qp.g)(gp)
              }
            })]
          }), (0, rp.jsx)("button", {
            type: "button",
            className: "GemsBoughtTap",
            "data-pad-default-focus": !0,
            "aria-label": Tp("gemsBought:tapToContinue"),
            onClick: zo
          })]
        })
      })
    }
  },
  37643: (pp, op, gp) => {
    gp.d(op, {
      e: () => Tp
    });
    var Zp = gp(3329);

    function Tp(pp) {
      return pp === (0, Zp.g)().iW ? (0, Zp.g)().dW : pp
    }
  },
  37630: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      soundManager: () => sp,
      soundVolumes: () => Fp
    });
    var Zp = gp(12324),
      Tp = gp(937),
      zp = gp(7501),
      Op = gp(12316),
      Dp = gp(37639),
      ap = gp(37691),
      Bp = gp(37643),
      Ip = gp(455),
      lp = gp.n(Ip),
      bp = gp(3329),
      jp = gp(37686),
      qp = gp(20),
      Cp = gp(18),
      ip = gp(37648),
      Up = gp(37651),
      rp = gp(37653),
      dp = gp(37658),
      Vp = gp(37664),
      vp = gp(37671),
      Sp = gp(37680);
    const Rp = new Set(["note"]),
      Fp = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const Ap = {
      stop: () => Ap,
      fade: () => Ap,
      rate: () => Ap,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Ap,
      setPannerAttr: () => Ap,
      setPosition: () => Ap,
      setMuffle: () => Ap
    };
    class yp {
      constructor(pp, op) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new ap.f, this._volumeMultiplier.setMultiplierType("globalVolume", op), this._howl = (0, Dp.countDecodesAs)(new zp.Howl({
          src: [...(0, Zp.u)(pp).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const op = this._howl.play(Op.e);
        pp && this._howl.loop(!0, op);
        let gp = 1;
        (0, Op.h)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), op);
        const Zp = {
          stop: () => {
            var pp;
            return null === (pp = this.liveHowl()) || void 0 === pp || pp.stop(op), Zp
          },
          fade: (pp, gp, Tp) => {
            var zp;
            return null === (zp = this.liveHowl()) || void 0 === zp || zp.fade(pp, gp, Tp, op), Zp
          },
          rate: pp => {
            var gp;
            return null === (gp = this.liveHowl()) || void 0 === gp || gp.rate(pp, op), Zp
          },
          stopsAtOnce: () => this._howl.playing(op) && !this._howl._playLock,
          isAlive: () => {
            const pp = this._howl._soundById(op);
            return !this._loadFailed && !!pp && !pp._ended
          },
          getDurationMs: () => this._howl._soundById(op) ? 1e3 * this._howl.duration(op) / this._howl.rate(op) : 0,
          getVolume: () => gp * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => gp,
          setRelativeVolume: pp => {
            if (pp > 1) throw new Error("Volume should be <= 1");
            gp = Cp.b.get("soundOnFromAd") ? pp : 0;
            const Tp = this.liveHowl();
            return Tp && (0, Op.h)(Tp, Math.min(1, gp * this._volumeMultiplier.getTotalMultipliedVal()), op), Zp
          },
          setPannerAttr: pp => {
            let {
              coneInnerAngle: gp,
              coneOuterAngle: Tp = 360,
              coneOuterGain: zp,
              distanceModel: Op,
              maxDistance: Dp,
              panningModel: ap,
              refDistance: Bp,
              rolloffFactor: Ip
            } = pp;
            return this._setPannerAttr({
              id: op,
              coneInnerAngle: gp,
              coneOuterAngle: Tp,
              coneOuterGain: zp,
              distanceModel: Op,
              maxDistance: Dp,
              panningModel: ap,
              refDistance: Bp,
              rolloffFactor: Ip
            }), Zp
          },
          setPosition: pp => {
            var gp;
            return null === (gp = this.liveHowl()) || void 0 === gp || gp.pos(pp[2], pp[1], pp[0], op), Zp
          },
          setMuffle: pp => {
            const gp = this.liveHowl();
            return gp && (0, Sp.e)(gp, op, pp), Zp
          }
        };
        return Zp
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Op.l)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(pp) {
        this._volumeMultiplier.setMultiplierType("globalVolume", pp), this._howl.volume(pp)
      }
      _setPannerAttr(pp) {
        let {
          id: op,
          coneInnerAngle: gp = 360,
          coneOuterAngle: Zp = 360,
          coneOuterGain: Tp = 0,
          distanceModel: zp = "inverse",
          maxDistance: Op = 1e3,
          panningModel: Dp = "HRTF",
          refDistance: ap = jp.g,
          rolloffFactor: Bp = 1
        } = pp;
        const Ip = this.liveHowl();
        if (null === Ip) return;
        Ip.pannerAttr({
          coneOuterAngle: Zp
        }, op);
        const lp = {
          coneInnerAngle: gp,
          coneOuterAngle: Zp,
          coneOuterGain: Tp,
          distanceModel: zp,
          maxDistance: Op,
          panningModel: Dp,
          refDistance: ap,
          rolloffFactor: Bp
        };
        Ip.pannerAttr(lp, op)
      }
    }
    const sp = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new ip.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, qp.e.subscribe("appManagerUpdated|soundVolume", (pp => {
          const op = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const gp of op) gp.setGlobalVolume(pp)
        }))
      }
      play(pp, op) {
        var gp;
        let zp, Op = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (gp = (0, bp.g)()) || void 0 === gp ? void 0 : gp.dW,
          Dp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jp.e,
          ap = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : jp.g,
          Ip = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var qp;
        (0, bp.g)() ? zp = !!Array.isArray(Op) || (0, Bp.e)(Op) !== (null === (qp = (0, bp.g)()) || void 0 === qp ? void 0 : qp.dW): zp = !1;
        const Cp = (0, Zp.j)(pp),
          Up = this.loadSound(zp ? this.spatialSounds : this.stereoSounds, pp);
        if (!zp) {
          const pp = Up.play(Ip);
          return pp.setRelativeVolume(op), pp
        }
        const rp = (0, bp.g)(),
          dp = Array.isArray(Op) ? Op : rp.iJ.kS(Op),
          Vp = rp.iJ.kS(rp.dW);
        if (!dp || lp().sqrDist(dp, Vp) > Dp * Dp) return Ap;
        let Sp;
        if (!Ip) {
          if (!this.spatialVoices.admit({
              group: Rp.has(Cp) ? null : (0, ip.i)(pp),
              loudness: (0, ip.f)(op, lp().Wa(dp, Vp), ap),
              startMs: performance.now(),
              getDurationMs: () => {
                var pp, op;
                return null !== (pp = null === (op = Sp) || void 0 === op ? void 0 : op.getDurationMs()) && void 0 !== pp ? pp : 0
              },
              isAlive: () => {
                var pp, op;
                return null !== (pp = null === (op = Sp) || void 0 === op ? void 0 : op.isAlive()) && void 0 !== pp && pp
              },
              canStop: () => {
                var pp, op;
                return null !== (pp = null === (op = Sp) || void 0 === op ? void 0 : op.stopsAtOnce()) && void 0 !== pp && pp
              },
              stop: () => {
                var pp;
                null === (pp = Sp) || void 0 === pp || pp.stop()
              }
            })) return Ap
        }
        return Sp = Up.play(Ip), Sp.setRelativeVolume(op), Sp.setPannerAttr({
          refDistance: ap
        }), Sp.setPosition([dp[0], dp[1] + Tp.e.Hb * Tp.e.playerEyeToHeightRatio, dp[2]]), !Ip && (0, vp.l)() && (0, vp.i)(Cp, pp, dp[0] - Vp[0], dp[2] - Vp[2]), Sp
      }
      preload(pp) {
        const op = (0, Zp.n)(pp) ? [pp] : (0, Zp.w)(pp);
        if (0 === op.length) throw new Error(`Invalid sound name ${pp} (no sound has it or starts with it)`);
        for (const gp of op) this.loadSound(this.stereoSounds, gp)
      }
      preloadAtIdle(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dp.d;
        const gp = pp.filter((pp => !this.idlePreloads.has(pp)));
        for (const Tp of gp) this.idlePreloads.add(Tp);
        const Zp = this.idlePreloadGeneration;
        (0, rp.c)(gp, {
          ...op,
          Qo: () => Zp !== this.idlePreloadGeneration,
          fetchFile: pp => {
            this.idlePreloads.delete(pp);
            try {
              return this.preload(pp), Promise.resolve()
            } catch (op) {
              return Promise.reject(op)
            }
          }
        })
      }
      loadSound(pp, op) {
        const gp = pp[op];
        if (gp) return gp;
        const Tp = this.makeSound(pp, op);
        for (const Op of null !== (zp = (0, Zp.r)(op)) && void 0 !== zp ? zp : []) {
          var zp;
          pp[Op] || this.makeSound(pp, Op)
        }
        return Tp
      }
      makeSound(pp, op) {
        (0, dp.g)(op);
        const gp = new yp(op, Cp.b.get("soundVolume"));
        return pp[op] = gp, gp
      }
      freeSoundsAfterGame() {
        (0, Vp.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const pp of [this.stereoSounds, this.spatialSounds])
          for (const [op, gp] of Object.entries(pp)) !Up.b.has((0, Zp.j)(op)) && gp.loaded() && (gp.unloadOnceIdle(), delete pp[op])
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);