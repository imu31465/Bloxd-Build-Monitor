export const id = 34;
export const ids = [34];
export const modules = {
  40798: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => TN,
      g: () => RN,
      h: () => LN,
      k: () => YN,
      m: () => dN,
      q: () => XN,
      u: () => hN
    });
    var tN = eN(37406),
      ON = eN(4036),
      VN = eN(4044),
      uN = eN(11504),
      KN = eN(1791),
      HN = eN(40279),
      FN = eN(77),
      fN = eN(99),
      rN = eN(1521);

    function dN() {
      var NN;
      return (0, KN.f)(ON.d, (0, ON.z)()), (0, rN.jsx)(rN.Fragment, {
        children: null === (NN = (0, ON.z)()) || void 0 === NN ? void 0 : NN.content
      })
    }

    function LN(NN) {
      var nN;
      let {
        show: eN
      } = NN;
      (0, KN.f)(ON.d, (0, ON.z)());
      const HN = null === (nN = (0, ON.z)()) || void 0 === nN ? void 0 : nN.menu;
      return (0, FN.useEffect)((() => {
        var NN;
        eN || (null === HN || void 0 === HN || null === (NN = HN.onClose) || void 0 === NN || NN.call(HN), (0, VN.u)())
      }), [eN, HN]), (0, FN.useEffect)((() => eN ? (0, uN.e)(VN.F, VN.i) : void 0), [eN]), (0, rN.jsx)(tN.e, {
        showing: eN,
        globallyUniqueKey: "clientGameMenu",
        children: null === HN || void 0 === HN ? void 0 : HN.content
      })
    }
    const BN = new Map;

    function jN(NN) {
      let nN = BN.get(NN);
      return nN || (nN = new HN.e, BN.set(NN, nN)), nN
    }

    function TN(NN) {
      let {
        placement: nN = "bottom"
      } = NN;
      const eN = (0, FN.useRef)(null);
      return (0, FN.useLayoutEffect)((() => jN(nN).claim(eN.current)), [nN]), (0, rN.jsx)("div", {
        ref: eN,
        id: `clientGameHud-${nN}`,
        style: {
          display: "contents"
        }
      })
    }

    function hN(NN) {
      return (0, HN.g)(jN(NN))
    }

    function RN(NN) {
      let {
        children: nN,
        placement: eN = "bottom"
      } = NN;
      const tN = hN(eN);
      return tN ? (0, fN.createPortal)(nN, tN) : null
    }
    const XN = new HN.e;

    function YN() {
      const NN = (0, HN.g)(XN);
      return (0, rN.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === NN ? void 0 : {
          "--top-hud-floor": `${NN}px`
        },
        children: (0, rN.jsx)(TN, {
          placement: "topCentre"
        })
      })
    }
  },
  37406: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN
    });
    var tN = eN(6491),
      ON = eN(6499);

    function VN(NN) {
      let {
        children: nN,
        showing: eN,
        globallyUniqueKey: VN,
        alwaysMountChildren: uN = !1,
        doGameplayStartStopOnShow: KN = !0,
        keepsMovement: HN = !1
      } = NN;
      return (0, ON.e)(!0, eN, VN, HN), (0, tN.e)(KN, eN), eN || uN ? nN : null
    }
  },
  37602: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => HN,
      f: () => FN,
      j: () => fN,
      n: () => rN,
      q: () => dN,
      s: () => XN
    });
    var tN = eN(77),
      ON = eN(4651),
      VN = eN(4130),
      uN = eN(27),
      KN = eN(6145);
    const HN = 8,
      FN = "InGameHeaderContainer",
      fN = "TopRightElements",
      rN = "TopRightAlerts";

    function dN(NN) {
      const [nN] = (0, ON.b)(), [eN, VN] = (0, tN.useState)(!1);
      return (0, tN.useLayoutEffect)((() => {
        if (!NN) return;
        const nN = document.querySelector(`.${FN}`),
          eN = document.querySelector(`.${fN}`),
          tN = () => {
            const tN = NN.getBoundingClientRect(),
              ON = nN ? nN.getBoundingClientRect().right : 0,
              uN = eN ? eN.getBoundingClientRect().left : window.innerWidth,
              KN = tN.left < ON + HN,
              FN = tN.right > uN - HN;
            VN(KN || FN)
          };
        tN();
        const ON = new ResizeObserver(tN);
        return ON.observe(NN), nN && ON.observe(nN), eN && ON.observe(eN), () => {
          ON.disconnect()
        }
      }), [NN, nN]), eN
    }
    const LN = `.InGameUi .${FN}`,
      BN = [LN, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      jN = `.InGameUi .${fN}`,
      TN = `${jN} .${KN.b}`,
      hN = 1e3,
      RN = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function XN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NN,
        eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        ON = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [KN, FN] = (0, tN.useState)(RN), fN = (0, tN.useRef)(null);
      return (0, tN.useLayoutEffect)((() => {
        if (!NN) return;
        const tN = new ResizeObserver((() => {
          YN()
        }));
        tN.observe(NN), nN && nN !== NN && tN.observe(nN);
        let KN = [],
          dN = null;

        function RN(NN, nN, eN) {
          FN((tN => tN.top === NN && tN.bottom === nN && tN.belowToasts === eN ? tN : {
            top: NN,
            bottom: nN,
            belowToasts: eN
          }))
        }

        function XN(NN) {
          var eN, tN;
          const ON = null !== (eN = null === nN || void 0 === nN || null === (tN = nN.offsetParent) || void 0 === tN ? void 0 : tN.getBoundingClientRect().top) && void 0 !== eN ? eN : 0;
          return Math.ceil(NN + HN / 2) - Math.round(ON)
        }

        function YN() {
          var nN;
          const VN = NN.getBoundingClientRect(),
            uN = Math.ceil(VN.bottom),
            FN = function() {
              var NN, nN;
              const eN = BN.map((NN => document.querySelector(NN))).filter((NN => null !== NN));
              dN = ON ? document.querySelector(TN) : null;
              const VN = null === (NN = dN) || void 0 === NN ? void 0 : NN.closest(jN),
                uN = null === (nN = dN) || void 0 === nN ? void 0 : nN.closest(`.${rN}`),
                HN = dN && VN && uN ? [...eN, dN, VN, uN] : eN;
              for (const ON of HN) KN.includes(ON) || tN.observe(ON);
              for (const ON of KN) HN.includes(ON) || tN.unobserve(ON);
              return KN = HN, eN
            }(),
            fN = function(NN) {
              if (!dN) return null;
              const nN = dN.getBoundingClientRect();
              return nN.height <= 0 ? null : Array.from(dN.querySelectorAll(".NotificationToast")).some((nN => {
                const eN = nN.getBoundingClientRect();
                return eN.width > 0 && NN.left < eN.right + HN && NN.right > eN.left - HN
              })) ? XN(nN.bottom) : null
            }(VN),
            hN = FN.filter((NN => {
              const nN = NN.getBoundingClientRect();
              return nN.width > 0 && nN.height > 0 && VN.left < nN.right + HN && VN.right > nN.left - HN
            }));
          if (0 === hN.length && !eN) return void RN(null, uN, fN);
          const YN = FN.find((NN => NN.matches(LN)));
          RN(XN(Math.max(null !== (nN = null === YN || void 0 === YN ? void 0 : YN.getBoundingClientRect().bottom) && void 0 !== nN ? nN : 0, ...hN.map((NN => NN.getBoundingClientRect().bottom)))), uN, fN)
        }
        fN.current = YN;
        const gN = setInterval(YN, hN);
        YN(), window.addEventListener("resize", YN);
        const JN = (0, uN.l)(VN.f, YN);
        return () => {
          fN.current = null, tN.disconnect(), clearInterval(gN), window.removeEventListener("resize", YN), JN()
        }
      }), [NN, nN, eN, ON]), (0, tN.useLayoutEffect)((() => {
        var NN;
        null === (NN = fN.current) || void 0 === NN || NN.call(fN)
      }), [KN.top, KN.belowToasts]), KN
    }
  },
  40824: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      h: () => ON,
      l: () => VN
    });
    var tN = eN(77);

    function ON(NN) {
      return KN(NN, HN)
    }

    function VN(NN) {
      return KN(NN, FN)
    }

    function uN(NN) {
      return `${Math.floor(NN/60)}:${String(NN%60).padStart(2,"0")}`
    }

    function KN(NN, nN) {
      const [, eN] = (0, tN.useState)(null);
      return (0, tN.useEffect)((() => {
        if (0 === NN) return;
        const tN = window.setInterval((() => {
          const tN = nN(NN);
          eN((nN => (null === nN || void 0 === nN ? void 0 : nN.endsAt) === NN && nN.value === tN ? nN : {
            endsAt: NN,
            value: tN
          }))
        }), 250);
        return () => {
          window.clearInterval(tN)
        }
      }), [NN, nN]), nN(NN)
    }

    function HN(NN) {
      return (NN - performance.now()) / 1e3
    }

    function FN(NN) {
      return Math.max(0, Math.ceil(HN(NN)))
    }
  },
  11504: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN,
      e: () => ON
    });
    let tN = null;
    const ON = function(NN) {
        const nN = {
          cycle: NN,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return tN = nN, () => {
          tN === nN && (tN = null)
        }
      },
      VN = () => {
        var NN;
        return null !== (NN = tN) && void 0 !== NN && NN.canCycle() ? tN.cycle : null
      }
  },
  42796: (NN, nN, eN) => {
    function tN(NN, nN, eN) {
      var tN;
      const {
        width: ON,
        height: VN
      } = eN, uN = null !== (tN = NN.text) && void 0 !== tN ? tN : NN, KN = (uN.x / 100 - .5) * ON, HN = (uN.y / 100 - .5) * VN, FN = ON / 2 - nN.x;
      if (null !== NN.text && Math.abs(KN) <= FN && HN >= nN.top - VN / 2 && HN <= VN / 2 - nN.bottom) return {
        x: uN.x,
        y: uN.y
      };
      const fN = Math.min(0 === KN ? 1 / 0 : FN / Math.abs(KN), HN > 0 ? (VN / 2 - nN.bottom) / HN : HN < 0 ? (nN.top - VN / 2) / HN : 1 / 0);
      return !Number.isFinite(fN) || fN < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + KN * fN / ON * 100,
        y: 50 + HN * fN / VN * 100
      }
    }
    eN.d(nN, {
      d: () => tN
    })
  },
  43656: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => ON
    });
    const tN = 1e3;

    function ON(NN, nN) {
      const eN = performance.now() + NN;
      return 0 !== nN && Math.abs(eN - nN) < tN ? nN : eN
    }
  },
  42787: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => tN,
      g: () => VN
    });
    const tN = 1 / .6,
      ON = {
        kind: "smokePuff"
      };
    class VN {
      constructor(NN, nN, eN) {
        this.style = NN, this.capacity = nN, this.half = eN, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(NN, nN, eN) {
        var tN;
        let ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (eN === this.lastFrame) return !1;
        if (this.lastFrame = eN, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const VN = null !== (tN = this.particles) && void 0 !== tN ? tN : this.make(NN, nN, eN);
        return VN && (VN.moveTo(nN, this.half), VN.emit(ON)), !0
      }
      make(NN, nN, eN) {
        if (eN - this.failedFrame < this.retryFrames && eN >= this.failedFrame) return null;
        const VN = NN.createParticles(function(NN, nN) {
          var eN;
          const [
            [VN, uN, KN],
            [HN, FN, fN]
          ] = NN.colours, [rN, dN] = "number" === typeof NN.alpha ? [NN.alpha, NN.alpha] : NN.alpha;
          return {
            texture: null !== (eN = NN.texture) && void 0 !== eN ? eN : NN.soft ? ON : "square_particle",
            capacity: nN,
            minLifeTime: NN.life[0] / tN,
            maxLifeTime: NN.life[1] / tN,
            minEmitPower: NN.power[0] * tN,
            maxEmitPower: NN.power[1] * tN,
            minSize: NN.size[0],
            maxSize: NN.size[1],
            emitRate: 0,
            gravity: [0, NN.lift * tN * tN, 0],
            dir1: [-NN.spread, 1, -NN.spread],
            dir2: [NN.spread, 1, NN.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [VN, uN, KN, rN],
              maxColor: [HN, FN, fN, dN]
            }, {
              timeFraction: 1,
              minColor: [VN, uN, KN, 0],
              maxColor: [HN, FN, fN, 0]
            }],
            blendMode: NN.blendMode
          }
        }(this.style, this.capacity), {
          pos: nN,
          half: this.half
        });
        return VN.isLive() ? (this.retryFrames = 0, this.particles = VN, VN) : (VN.dispose(), this.failedFrame = eN, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var NN;
        null === (NN = this.particles) || void 0 === NN || NN.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  43934: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON
    });
    var tN = eN(125);
    class ON {
      constructor(NN, nN) {
        this.api = NN, this.style = nN, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, tN.isMobile)() ? nN.touch : nN.desktop;
        const {
          half: eN,
          low: ON,
          high: VN
        } = nN.box;
        this.boxHalfExtents = [eN, (VN - ON) / 2, eN]
      }
      onAfterRender(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const eN = performance.now(),
          tN = 0 === this.lastMs ? 0 : Math.min(eN - this.lastMs, 250) / 1e3;
        this.lastMs = eN;
        const {
          half: ON,
          low: VN,
          high: uN
        } = this.style.box, KN = Math.hypot(NN[0] - this.last[0], NN[1] - this.last[1], NN[2] - this.last[2]) > ON;
        if (this.last[0] = NN[0], this.last[1] = NN[1], this.last[2] = NN[2], KN && this.dispose(), (KN || eN >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = eN + 250, this.roofed = this.hasRoof(NN)), !this.api.particlesEnabled()) return void this.dispose();
        const HN = this.tier.perS * nN;
        if (this.roofed || HN <= 0) return void(this.budget = 0);
        const FN = this.at;
        let fN;
        FN[0] = NN[0], FN[1] = NN[1] + (VN + uN) / 2, FN[2] = NN[2], this.system ? (this.budget = Math.min(this.budget + HN * tN, HN / 4), fN = Math.floor(this.budget), this.budget -= fN) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: FN,
          half: this.boxHalfExtents
        }), fN = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), fN > 0 && (this.system.moveTo(FN, this.boxHalfExtents), this.system.emit(fN))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var NN;
        null === (NN = this.system) || void 0 === NN || NN.dispose(), this.system = null
      }
      hasRoof(NN) {
        let [nN, eN, tN] = NN;
        const ON = Math.floor(nN),
          VN = Math.floor(tN);
        let uN = 0;
        for (let KN = Math.floor(eN) + 1; KN <= Math.floor(eN) + this.style.box.high; KN++)
          if (uN = this.api.isSolidToPlayerBlockId(this.api.getBlockId(ON, KN, VN)) ? uN + 1 : 0, uN >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  43660: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN
    });
    var tN = eN(2502),
      ON = eN(43645),
      VN = eN(1521);

    function uN(NN) {
      let {
        status: nN,
        cards: eN
      } = NN;
      const uN = (0, tN.k)("localPlayerAlive");
      return (0, ON.m)() ? null : (0, VN.jsxs)(VN.Fragment, {
        children: [nN, uN && eN]
      })
    }
  },
  43668: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => jN,
      h: () => hN,
      j: () => LN,
      l: () => TN
    });
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(1709),
      KN = eN(37602),
      HN = eN(40824),
      FN = eN(21),
      fN = eN(1441),
      rN = eN(1521);
    const dN = 10;

    function LN(NN) {
      let {
        waiting: nN,
        waitingFor: eN,
        startsAt: ON,
        lead: VN,
        children: uN
      } = NN;
      const [HN, FN] = (0, tN.useState)(null), [fN, dN] = (0, tN.useState)(null), {
        top: LN
      } = (0, KN.s)(HN, fN);
      return (0, rN.jsx)("div", {
        ref: dN,
        className: "LobbyStatusContainer",
        style: null === LN ? void 0 : {
          top: LN
        },
        children: (0, rN.jsxs)("div", {
          ref: FN,
          className: "LobbyStatus",
          children: [(0, rN.jsx)(BN, {
            waiting: nN,
            waitingFor: eN,
            startsAt: ON,
            lead: VN
          }), void 0 !== uN && (0, rN.jsx)("div", {
            className: "LobbyStatusRow",
            children: uN
          })]
        })
      })
    }

    function BN(NN) {
      let {
        waiting: nN,
        waitingFor: eN,
        startsAt: tN,
        lead: ON
      } = NN;
      const {
        t: uN
      } = (0, fN.D)(), KN = (0, HN.l)(nN ? 0 : tN);
      return (0, rN.jsxs)("div", {
        className: "LobbyCountdown",
        children: [void 0 !== ON && (0, rN.jsx)("span", {
          className: "LobbyCountdownLead",
          children: ON
        }), nN && (0, rN.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === eN ? uN("clientGameLobby:waiting") : uN(1 === eN ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: eN
          })
        }), !nN && (0, rN.jsxs)(rN.Fragment, {
          children: [(0, rN.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: uN("clientGameLobby:startingIn")
          }), (0, rN.jsx)("span", {
            className: VN()("LobbyCountdownTime", {
              Soon: KN < dN
            }),
            children: (0, HN.e)(KN)
          })]
        })]
      })
    }

    function jN(NN) {
      let {
        count: nN,
        cap: eN,
        mine: tN,
        style: ON,
        label: uN,
        className: KN,
        title: HN
      } = NN;
      const {
        t: FN
      } = (0, fN.D)();
      return (0, rN.jsxs)("span", {
        className: VN()("LobbyPad", KN, {
          Mine: tN,
          Full: nN >= eN
        }),
        style: ON,
        title: HN,
        children: [uN, (0, rN.jsx)("span", {
          className: "LobbyPadCount",
          children: FN("clientGameLobby:teamCount", {
            count: nN,
            cap: eN
          })
        })]
      })
    }

    function TN(NN) {
      let {
        onPad: nN
      } = NN;
      const {
        t: eN
      } = (0, fN.D)(), {
        isTouchScreen: tN
      } = (0, FN.s)(["isTouchScreen"]);
      return (0, rN.jsx)("span", {
        className: "LobbyTeamHint",
        children: eN(tN ? "clientGameLobby:teamHintTouch" : nN ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function hN(NN) {
      let {
        count: nN,
        max: eN
      } = NN;
      const {
        t: tN
      } = (0, fN.D)();
      return (0, rN.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, rN.jsx)(uN.d, {
          name: "user-group"
        }), tN("clientGameLobby:players", {
          count: nN,
          max: eN
        })]
      })
    }
  },
  43645: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => rN,
      e: () => jN,
      f: () => BN,
      i: () => dN,
      m: () => LN,
      q: () => fN
    });
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(2502),
      KN = eN(3953),
      HN = eN(1492),
      FN = eN(1521);

    function fN() {
      const NN = (0, uN.k)("hiddenPlayerNames");
      return (0, tN.useCallback)((nN => "" === nN ? "" : (0, HN.f)(nN, NN)), [NN])
    }

    function rN(NN) {
      var nN;
      let {
        playerId: eN
      } = NN;
      const tN = null === (nN = (0, uN.k)("players").byId[eN]) || void 0 === nN ? void 0 : nN.cosmetics;
      return (0, FN.jsx)(KN.e, {
        cosmetics: null !== tN && void 0 !== tN ? tN : {}
      })
    }

    function dN() {
      return (0, uN.g)("players", (NN => NN.localId))
    }

    function LN() {
      return (0, uN.g)("connectedGame", (NN => NN.replay))
    }

    function BN(NN) {
      let {
        icon: nN,
        value: eN,
        label: tN,
        gold: ON = !1
      } = NN;
      return (0, FN.jsxs)("div", {
        className: "MatchStat",
        children: [(0, FN.jsxs)("b", {
          className: VN()("FullyFancyText", {
            Gold: ON
          }),
          children: [nN, eN]
        }), (0, FN.jsx)("span", {
          className: "SmallTextBold",
          children: tN
        })]
      })
    }

    function jN(NN) {
      let {
        children: nN
      } = NN;
      return (0, FN.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: nN
      })
    }
  },
  43942: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => rN,
      g: () => HN
    });
    var tN = eN(3723),
      ON = eN(42787);

    function VN(NN, nN, eN, tN) {
      let [ON, VN, uN] = NN;
      return [{
        timeFraction: 0,
        minColor: [ON, VN, uN, 0]
      }, {
        timeFraction: eN,
        minColor: [ON, VN, uN, nN]
      }, {
        timeFraction: tN,
        minColor: [ON, VN, uN, nN]
      }, {
        timeFraction: 1,
        minColor: [ON, VN, uN, 0]
      }]
    }
    const uN = [8, 12],
      KN = .3,
      HN = {
        box: {
          half: 20,
          low: -2,
          high: 16
        },
        desktop: {
          capacity: 900,
          perS: 80
        },
        touch: {
          capacity: 360,
          perS: 34
        },
        particles: {
          texture: {
            kind: "smokePuff"
          },
          minLifeTime: uN[0] / ON.e,
          maxLifeTime: uN[1] / ON.e,
          minEmitPower: 1.1 * ON.e * .8,
          maxEmitPower: 1.1 * ON.e * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [KN, -1, KN],
          colorGradients: VN([245, 250, 255], .9, .12, .85),
          blendMode: tN.g.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      FN = [.9, 1.2],
      fN = [.04, .1],
      rN = {
        box: {
          half: 16,
          low: -2,
          high: 14
        },
        desktop: {
          capacity: 1200,
          perS: 900
        },
        touch: {
          capacity: 480,
          perS: 360
        },
        particles: {
          texture: "square_particle",
          minLifeTime: FN[0] / ON.e,
          maxLifeTime: FN[1] / ON.e,
          minEmitPower: 14 * ON.e * .9,
          maxEmitPower: 14 * ON.e * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [fN[0], -1, fN[0]],
          dir2: [fN[1], -1, fN[1]],
          colorGradients: VN([190, 210, 235], .6, .08, .9),
          blendMode: tN.g.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  40279: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON,
      g: () => VN
    });
    var tN = eN(77);
    class ON {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(NN) {
        if (NN !== this.value) {
          this.value = NN;
          for (const NN of this.listeners) NN()
        }
      }
      claim(NN) {
        return this.set(NN), () => {
          this.value === NN && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
    }

    function VN(NN) {
      const [nN, eN] = (0, tN.useState)((() => NN.get()));
      return (0, tN.useEffect)((() => (eN(NN.get()), NN.subscribe((() => {
        eN(NN.get())
      })))), [NN]), nN
    }
  },
  42727: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      g: () => VN
    });
    const tN = new WeakMap;

    function ON(NN) {
      let nN = tN.get(NN);
      return nN || (nN = {
        hidden: NN.hidden,
        x: NaN,
        y: NaN
      }, tN.set(NN, nN)), nN
    }

    function VN(NN, nN) {
      const eN = ON(NN);
      eN.hidden !== nN && (eN.hidden = nN, NN.hidden = nN)
    }

    function uN(NN, nN, eN) {
      const tN = ON(NN);
      tN.x === nN && tN.y === eN || (tN.x = nN, tN.y = eN, NN.style.translate = `${nN}vw ${eN}vh`)
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);