export const id = 277;
export const ids = [277, 278];
export const modules = {
  38476: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      GemsBought: () => Be
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(1535),
      te = Ne(4803),
      le = Ne(38478),
      se = Ne(7031),
      Qe = Ne(4217),
      xe = Ne(5037),
      Re = Ne(3237),
      Le = Ne(6147),
      me = Ne(4757),
      he = Ne(4628),
      ue = Ne(4620),
      He = Ne(4631),
      Xe = Ne(1411);
    const de = (0, Me.forwardRef)((function(ee, Pe) {
        var Ne, Me;
        let {
          counting: qe
        } = ee;
        const ye = null !== (Ne = null === (Me = (0, he.i)(ue.premiumCurrencyWalletStore, !1).data) || void 0 === Me ? void 0 : Me.balance) && void 0 !== Ne ? Ne : null,
          Ye = (0, He.k)(He.b, null !== ye && void 0 !== ye ? ye : 0, qe);
        return (0, Xe.jsx)("div", {
          ref: Pe,
          className: "GemsBoughtWallet",
          children: (0, Xe.jsx)(Qe.d, {
            className: "PremiumCurrencyAmountBalance",
            amount: null === ye ? null : Ye
          })
        })
      })),
      Ve = 520,
      Fe = 220,
      Se = 100;

    function Ze(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      try {
        const Me = le.soundManager.play(ee, Pe);
        1 !== Ne && Me.rate(Ne)
      } catch (Me) {
        console.warn("[gems-bought] a sound failed to play", Me)
      }
    }

    function je(ee) {
      const Pe = ee.getBoundingClientRect();
      if (0 === Pe.width || 0 === Pe.height) return !1;
      for (const Ne of document.elementsFromPoint(Pe.left + Pe.width / 2, Pe.top + Pe.height / 2))
        if (null === Ne.closest(".GemsBoughtScreen")) {
          if (ee.contains(Ne)) return !0;
          if (!ze(Ne)) return !1
        } return !1
    }
    const Ke = .9;

    function ze(ee) {
      return !(ee instanceof HTMLImageElement || ee instanceof HTMLCanvasElement || ee instanceof HTMLVideoElement || ee instanceof HTMLIFrameElement || ee instanceof SVGElement) && [null, "::before", "::after"].every((Pe => function(ee) {
        var Pe;
        if ("none" !== ee.backgroundImage) return !1;
        const Ne = null === (Pe = /rgba?\(([^)]*)\)/.exec(ee.backgroundColor)) || void 0 === Pe ? void 0 : Pe[1].split(/[\s,/]+/).filter(Boolean)[3];
        return "transparent" === ee.backgroundColor || void 0 !== Ne && Number(Ne) < Ke
      }(getComputedStyle(ee, Pe))))
    }

    function We(ee) {
      let {
        flight: Pe,
        count: Ne,
        total: qe,
        endAfterMs: ye = Se,
        takeHeld: Ye,
        onDone: te
      } = ee;
      const le = (0, Me.useRef)([]),
        se = (0, Me.useRef)(te);
      se.current = te;
      const xe = (0, Me.useRef)(Ye);
      xe.current = Ye;
      const Re = (0, Me.useRef)(null);
      return (0, Me.useEffect)((() => {
        if (null === Pe) return;
        const {
          landing: ee,
          fromX: Me,
          fromY: Ye
        } = Pe, te = ee.getBoundingClientRect(), Qe = te.left + te.width / 2, Le = te.top + te.height / 2, me = null === Re.current;
        Re.current ??= xe.current();
        const he = Re.current > 0 ? Re.current : qe,
          ue = Math.floor(he / Ne);
        let Xe, de = he;
        He.f.addInFlight(He.b, me ? he - Re.current : he);
        const Se = le.current.slice(0, Ne).map(((Pe, qe) => {
          const te = (120 * qe / Math.max(1, Ne - 1) - 150) * Math.PI / 180,
            le = 70 + 37 * qe % 41,
            xe = Me + Math.cos(te) * le,
            Re = Ye + Math.sin(te) * le,
            me = qe === Ne - 1,
            he = Pe.animate([{
              transform: `translate(${Me}px, ${Ye}px) scale(0.6)`,
              opacity: 0,
              easing: "ease-out"
            }, {
              transform: `translate(${xe}px, ${Re}px) scale(1.15)`,
              opacity: 1,
              offset: .18,
              easing: "ease-out"
            }, {
              transform: `translate(${xe}px, ${Re+4}px) scale(1)`,
              opacity: 1,
              offset: .4,
              easing: "cubic-bezier(0.55, 0, 1, 0.45)"
            }, {
              transform: `translate(${Qe}px, ${Le}px) scale(0.55)`,
              opacity: 1
            }], {
              duration: Ve,
              delay: Ne > 1 ? Fe * qe / (Ne - 1) : 0,
              fill: "both"
            });
          return he.onfinish = () => {
            Pe.style.visibility = "hidden";
            const Me = me ? de : ue;
            de -= Me, He.f.addInFlight(He.b, -Me), ee.animate([{
              scale: me ? "1.22" : "1.12"
            }, {
              scale: "1"
            }], {
              duration: me ? 380 : 140,
              easing: "ease-out"
            }), Ze(me ? "rpgHandleCoins1" : "pickUp", me ? .45 : .3, me ? 1 : 1 + .5 * qe / Math.max(1, Ne - 1)), me && (Xe = setTimeout((() => {
              se.current()
            }), ye))
          }, he
        }));
        return () => {
          clearTimeout(Xe);
          for (const ee of Se) ee.onfinish = null, ee.cancel();
          He.f.addInFlight(He.b, -de)
        }
      }), [Pe, Ne, qe, ye]), (0, Xe.jsx)(Xe.Fragment, {
        children: Array.from({
          length: Ne
        }, ((ee, Pe) => (0, Xe.jsx)("div", {
          ref: ee => {
            le.current[Pe] = ee
          },
          className: "GemsBoughtFlyingGem",
          children: (0, Xe.jsx)(Qe.h, {})
        }, Pe)))
      })
    }
    var ke = Ne(4748);
    const De = 2600,
      Je = 1900,
      ve = 260,
      pe = 600,
      Ae = 600,
      ne = 600,
      Ue = new Set(["Escape", "Enter", " "]),
      we = 240,
      Ee = 250,
      Te = 580,
      oe = 920,
      ge = 1200,
      Ge = [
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
      re = [{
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

    function Be(ee) {
      var Pe;
      let {
        bought: Ne
      } = ee;
      const {
        t: qe
      } = (0, Ye.D)(), [he, ue] = (0, Me.useState)("load"), [Ve, Fe] = (0, Me.useState)(null), [Se, Ke] = (0, Me.useState)(!1), [ze] = (0, Me.useState)(te.b), Be = (0, Me.useRef)(null), Ce = (0, Me.useRef)(null), fe = (0, Me.useRef)(he);
      fe.current = he;
      const Ie = null !== (Pe = re[Ne.tier]) && void 0 !== Pe ? Pe : re[0],
        ie = Re.b[Ne.tier],
        Oe = Ne.bonus > 0 && null !== Ne.bonusTrack,
        [ce, ae] = (0, Me.useState)(ze);
      (0, Le.h)(ce ? "unseen" : null), (0, Me.useEffect)((() => {
        const ee = setTimeout((() => {
          ae(!0)
        }), Ee + 100);
        return () => {
          clearTimeout(ee)
        }
      }), []);
      const be = !ze && void 0 !== Ne.heldInWallet,
        eP = (0, Me.useRef)(null),
        [PP, NP] = (0, Me.useState)(!1);

      function MP() {
        var ee;
        let Pe = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ("show" !== fe.current) return;
        const Ne = be ? function() {
          for (const ee of He.f.getLandings(He.b))
            if (je(ee)) return ee;
          return null
        }() : null;
        if (be && null === Ne && null === eP.current && !Pe) return Ke(!0), void setTimeout((() => {
          YP.current(!0)
        }));
        const Me = null !== Ne && void 0 !== Ne ? Ne : be ? eP.current : null,
          qe = null === (ee = Be.current) || void 0 === ee ? void 0 : ee.getBoundingClientRect();
        null !== Me && void 0 !== qe ? (NP(null === Ne), Fe({
          landing: Me,
          fromX: qe.left + qe.width / 2,
          fromY: qe.top + qe.height / 2
        }), ue("fly")) : ue("exit")
      }

      function qP() {
        const ee = Ce.current;
        "fly" === fe.current ? (0, me.f)(Ne) : "show" === fe.current && null !== ee && performance.now() - ee >= ne && MP()
      }
      const yP = (0, Me.useRef)(qP);
      yP.current = qP;
      const YP = (0, Me.useRef)(MP);
      YP.current = MP, (0, Me.useEffect)((() => {
        const ee = document.activeElement;
        ee instanceof HTMLElement && !ee.matches("input, textarea, [contenteditable]") && ee.blur();
        const Pe = ee => {
          (Ue.has(ee.key) || "Tab" === ee.key) && (ee.preventDefault(), ee.stopImmediatePropagation(), Ue.has(ee.key) && !ee.repeat && yP.current())
        };
        return window.addEventListener("keydown", Pe, {
          capture: !0
        }), () => {
          window.removeEventListener("keydown", Pe, {
            capture: !0
          })
        }
      }), []);
      const [tP, lP] = (0, Me.useState)(!1);
      (0, Me.useEffect)((() => {
        let ee = !0;
        const Pe = () => {
            ee && lP(!0)
          },
          Ne = setTimeout(Pe, Ae),
          Me = Be.current;
        Me && Me.decode().then(Pe, Pe);
        for (const qe of ke.e) le.soundManager.preload(qe);
        return () => {
          ee = !1, clearTimeout(Ne)
        }
      }), []), (0, Me.useEffect)((() => {
        tP && ce && ue((ee => "load" === ee ? "show" : ee))
      }), [tP, ce]), (0, Me.useEffect)((() => {
        if ("show" === he) {
          Ce.current = performance.now();
          const ee = [setTimeout((() => {
            Ze(Ie.sting, .7)
          }), we), setTimeout((() => {
            Ze("exp_collect", .4)
          }), Te), setTimeout((() => {
            Ke(!0)
          }), ge), setTimeout((() => {
            Oe && Ze("harp_pling", .35)
          }), oe), setTimeout((() => {
            be && YP.current()
          }), Je), setTimeout((() => {
            ue("exit")
          }), De)];
          return () => {
            for (const Pe of ee) clearTimeout(Pe)
          }
        }
        if ("exit" === he) {
          const ee = setTimeout((() => {
            (0, me.f)(Ne)
          }), ze ? 0 : ve);
          return () => {
            clearTimeout(ee)
          }
        }
      }), [he, Ie, Oe, Ne, ze, be]);
      const sP = Ne.amount + Ne.bonus;
      return (0, Xe.jsx)(se.c, {
        className: "GemsBoughtScreen",
        close: qP,
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "gemsBought",
        closeOnPressBackground: !1,
        escDoesExit: !1,
        children: (0, Xe.jsxs)("div", {
          className: ye()("GemsBought", `GemsBought_${he}`, `GemsBought_tier${Ne.tier}`, {
            GemsBoughtBig: Ie.big,
            GemsBoughtOwnWallet: PP
          }),
          style: {
            "--reachScale": Ie.reach,
            "--stampFrom": Ie.stampFrom
          },
          role: "dialog",
          "aria-modal": "true",
          "aria-label": qe("gemsBought:label", {
            amount: sP.toLocaleString()
          }),
          children: [(0, Xe.jsx)("div", {
            className: "GemsBoughtBackdrop",
            onAnimationEnd: ee => {
              ee.target === ee.currentTarget && ae(!0)
            }
          }), (0, Xe.jsxs)("div", {
            className: "GemsBoughtStage",
            children: [(0, Xe.jsx)("div", {
              className: "GemsBoughtRays"
            }), (0, Xe.jsx)("div", {
              className: "GemsBoughtGlow"
            }), (0, Xe.jsx)("div", {
              className: "GemsBoughtRing"
            }), Ie.big && (0, Xe.jsx)("div", {
              className: "GemsBoughtRing GemsBoughtRingSecond"
            }), (0, Xe.jsx)("div", {
              className: "GemsBoughtShards",
              children: Ge.slice(0, Ie.shards).map(((ee, Pe) => {
                let [Ne, Me] = ee;
                return (0, Xe.jsx)("div", {
                  className: "GemsBoughtShard",
                  style: {
                    "--angle": `${Ne}deg`,
                    "--reach": Me,
                    "--delay": Pe % 4 * 25 + "ms"
                  },
                  children: (0, Xe.jsx)(Qe.h, {})
                }, Pe)
              }))
            }), (0, Xe.jsx)("div", {
              className: "GemsBoughtPileDrop",
              children: (0, Xe.jsx)("img", {
                ref: Be,
                className: "GemsBoughtPile",
                src: ie,
                alt: "",
                draggable: !1
              })
            })]
          }), (0, Xe.jsxs)("div", {
            className: "GemsBoughtText",
            children: [(0, Xe.jsx)("div", {
              className: "GemsBoughtTitle SmallTextBold",
              children: qe("gemsBought:title")
            }), (0, Xe.jsxs)("div", {
              className: "GemsBoughtAmount",
              children: [(0, Xe.jsx)("div", {
                className: "GemsBoughtAmountFlash"
              }), (0, Xe.jsx)(Qe.h, {}), (0, Xe.jsx)("span", {
                children: Ne.amount.toLocaleString()
              })]
            }), (0, Xe.jsx)("div", {
              className: "GemsBoughtName SmallTextBold",
              children: qe("gemsBought:superGems")
            }), Oe && (0, Xe.jsx)("div", {
              className: "GemsBoughtBonus",
              children: (0, Xe.jsx)(xe.d, {
                track: Ne.bonusTrack,
                compact: !0,
                kicker: qe("seasonPass:title"),
                name: qe("superGemBonuses:bonus", {
                  bonus: Ne.bonus.toLocaleString()
                })
              })
            })]
          }), be && (Se || null !== Ve) && (0, Xe.jsxs)(Xe.Fragment, {
            children: [(0, Xe.jsx)(de, {
              ref: eP,
              counting: PP
            }), (0, Xe.jsx)(We, {
              flight: Ve,
              count: Ie.walletGems,
              total: sP,
              endAfterMs: PP ? pe : void 0,
              takeHeld: () => (0, me.F)(Ne),
              onDone: () => {
                PP ? ue("exit") : (0, me.f)(Ne)
              }
            })]
          }), (0, Xe.jsx)("button", {
            type: "button",
            className: "GemsBoughtTap",
            "data-pad-default-focus": !0,
            "aria-label": qe("gemsBought:tapToContinue"),
            onClick: qP
          })]
        })
      })
    }
  },
  38488: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => qe
    });
    var Me = Ne(3377);

    function qe(ee) {
      return ee === (0, Me.g)().Cp ? (0, Me.g)().Ip : ee
    }
  },
  38478: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      soundManager: () => ke,
      soundVolumes: () => Ke
    });
    var Me = Ne(13351),
      qe = Ne(923),
      ye = Ne(7918),
      Ye = Ne(13347),
      te = Ne(38486),
      le = Ne(38541),
      se = Ne(38488),
      Qe = Ne(468),
      xe = Ne.n(Qe),
      Re = Ne(3377),
      Le = Ne(38536),
      me = Ne(29),
      he = Ne(23),
      ue = Ne(38493),
      He = Ne(38495),
      Xe = Ne(38500),
      de = Ne(38505),
      Ve = Ne(38507),
      Fe = Ne(38517),
      Se = Ne(38526),
      Ze = Ne(38529);
    const je = new Set(["note"]),
      Ke = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const ze = {
      stop: () => ze,
      fade: () => ze,
      rate: () => ze,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => ze,
      setPannerAttr: () => ze,
      setPosition: () => ze,
      setMuffle: () => ze
    };
    class We {
      constructor(ee, Pe) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new le.g, this._volumeMultiplier.setMultiplierType("globalVolume", Pe), this._howl = (0, te.countDecodesAs)(new ye.Howl({
          src: [...(0, Me.q)(ee).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Pe = this._howl.play(Ye.d);
        ee && this._howl.loop(!0, Pe);
        let Ne = 1;
        (0, Ye.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), Pe);
        const Me = {
          stop: () => {
            var ee;
            return null === (ee = this.liveHowl()) || void 0 === ee || ee.stop(Pe), Me
          },
          fade: (ee, Ne, qe) => {
            var ye;
            return null === (ye = this.liveHowl()) || void 0 === ye || ye.fade(ee, Ne, qe, Pe), Me
          },
          rate: ee => {
            var Ne;
            return null === (Ne = this.liveHowl()) || void 0 === Ne || Ne.rate(ee, Pe), Me
          },
          stopsAtOnce: () => this._howl.playing(Pe) && !this._howl._playLock,
          isAlive: () => {
            const ee = this._howl._soundById(Pe);
            return !this._loadFailed && !!ee && !ee._ended
          },
          getDurationMs: () => this._howl._soundById(Pe) ? 1e3 * this._howl.duration(Pe) / this._howl.rate(Pe) : 0,
          getVolume: () => Ne * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => Ne,
          setRelativeVolume: ee => {
            if (ee > 1) throw new Error("Volume should be <= 1");
            Ne = he.d.get("soundOnFromAd") ? ee : 0;
            const qe = this.liveHowl();
            return qe && (0, Ye.f)(qe, Math.min(1, Ne * this._volumeMultiplier.getTotalMultipliedVal()), Pe), Me
          },
          setPannerAttr: ee => {
            let {
              coneInnerAngle: Ne,
              coneOuterAngle: qe = 360,
              coneOuterGain: ye,
              distanceModel: Ye,
              maxDistance: te,
              panningModel: le,
              refDistance: se,
              rolloffFactor: Qe
            } = ee;
            return this._setPannerAttr({
              id: Pe,
              coneInnerAngle: Ne,
              coneOuterAngle: qe,
              coneOuterGain: ye,
              distanceModel: Ye,
              maxDistance: te,
              panningModel: le,
              refDistance: se,
              rolloffFactor: Qe
            }), Me
          },
          setPosition: ee => {
            var Ne;
            return null === (Ne = this.liveHowl()) || void 0 === Ne || Ne.pos(ee[2], ee[1], ee[0], Pe), Me
          },
          setMuffle: ee => {
            const Ne = this.liveHowl();
            return Ne && (0, Ze.c)(Ne, Pe, ee), Me
          }
        };
        return Me
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Ye.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ee) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ee), this._howl.volume(ee)
      }
      _setPannerAttr(ee) {
        let {
          id: Pe,
          coneInnerAngle: Ne = 360,
          coneOuterAngle: Me = 360,
          coneOuterGain: qe = 0,
          distanceModel: ye = "inverse",
          maxDistance: Ye = 1e3,
          panningModel: te = "HRTF",
          refDistance: le = Le.f,
          rolloffFactor: se = 1
        } = ee;
        const Qe = this.liveHowl();
        if (null === Qe) return;
        Qe.pannerAttr({
          coneOuterAngle: Me
        }, Pe);
        const xe = {
          coneInnerAngle: Ne,
          coneOuterAngle: Me,
          coneOuterGain: qe,
          distanceModel: ye,
          maxDistance: Ye,
          panningModel: te,
          refDistance: le,
          rolloffFactor: se
        };
        Qe.pannerAttr(xe, Pe)
      }
    }
    const ke = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new ue.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, me.l.subscribe("appManagerUpdated|soundVolume", (ee => {
          const Pe = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const Ne of Pe) Ne.setGlobalVolume(ee)
        }))
      }
      play(ee, Pe) {
        var Ne;
        let ye, Ye = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Ne = (0, Re.g)()) || void 0 === Ne ? void 0 : Ne.Ip,
          te = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Le.d,
          le = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Le.f,
          Qe = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var me;
        (0, Re.g)() ? ye = !!Array.isArray(Ye) || (0, se.d)(Ye) !== (null === (me = (0, Re.g)()) || void 0 === me ? void 0 : me.Ip): ye = !1;
        const he = (0, Me.i)(ee),
          He = this.loadSound(ye ? this.spatialSounds : this.stereoSounds, ee);
        if (!ye) {
          const ee = He.play(Qe);
          return ee.setRelativeVolume(Pe), ee
        }
        const Xe = (0, Re.g)(),
          de = Array.isArray(Ye) ? Ye : Xe.pW.oV(Ye),
          Ve = Xe.pW.oV(Xe.Ip);
        if (!de || xe().sqrDist(de, Ve) > te * te) return ze;
        let Fe;
        if (!Qe) {
          if (!this.spatialVoices.admit({
              group: je.has(he) ? null : (0, ue.j)(ee),
              loudness: (0, ue.h)(Pe, xe().sl(de, Ve), le),
              startMs: performance.now(),
              getDurationMs: () => {
                var ee, Pe;
                return null !== (ee = null === (Pe = Fe) || void 0 === Pe ? void 0 : Pe.getDurationMs()) && void 0 !== ee ? ee : 0
              },
              isAlive: () => {
                var ee, Pe;
                return null !== (ee = null === (Pe = Fe) || void 0 === Pe ? void 0 : Pe.isAlive()) && void 0 !== ee && ee
              },
              canStop: () => {
                var ee, Pe;
                return null !== (ee = null === (Pe = Fe) || void 0 === Pe ? void 0 : Pe.stopsAtOnce()) && void 0 !== ee && ee
              },
              stop: () => {
                var ee;
                null === (ee = Fe) || void 0 === ee || ee.stop()
              }
            })) return ze
        }
        return Fe = He.play(Qe), Fe.setRelativeVolume(Pe), Fe.setPannerAttr({
          refDistance: le
        }), Fe.setPosition([de[0], de[1] + qe.d.jL * qe.d.playerEyeToHeightRatio, de[2]]), !Qe && (0, Se.f)() && (0, Se.e)(he, ee, de[0] - Ve[0], de[2] - Ve[2]), Fe
      }
      preload(ee) {
        const Pe = (0, Me.k)(ee) ? [ee] : (0, Me.s)(ee);
        if (0 === Pe.length) throw new Error(`Invalid sound name ${ee} (no sound has it or starts with it)`);
        for (const Ne of Pe) this.loadSound(this.stereoSounds, Ne)
      }
      preloadAtIdle(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : de.f;
        const Ne = ee.filter((ee => !this.idlePreloads.has(ee)));
        for (const qe of Ne) this.idlePreloads.add(qe);
        const Me = this.idlePreloadGeneration;
        (0, Xe.b)(Ne, {
          ...Pe,
          fN: () => Me !== this.idlePreloadGeneration,
          fetchFile: ee => {
            this.idlePreloads.delete(ee);
            try {
              return this.preload(ee), Promise.resolve()
            } catch (Pe) {
              return Promise.reject(Pe)
            }
          }
        })
      }
      loadSound(ee, Pe) {
        const Ne = ee[Pe];
        if (Ne) return Ne;
        const qe = this.makeSound(ee, Pe);
        for (const Ye of null !== (ye = (0, Me.n)(Pe)) && void 0 !== ye ? ye : []) {
          var ye;
          ee[Ye] || this.makeSound(ee, Ye)
        }
        return qe
      }
      makeSound(ee, Pe) {
        (0, Ve.b)(Pe);
        const Ne = new We(Pe, he.d.get("soundVolume"));
        return ee[Pe] = Ne, Ne
      }
      freeSoundsAfterGame() {
        (0, Fe.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const ee of [this.stereoSounds, this.spatialSounds])
          for (const [Pe, Ne] of Object.entries(ee)) !He.b.has((0, Me.i)(Pe)) && Ne.loaded() && (Ne.unloadOnceIdle(), delete ee[Pe])
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);