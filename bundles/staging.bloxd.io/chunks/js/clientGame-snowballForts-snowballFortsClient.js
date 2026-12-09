export const id = 34;
export const ids = [34];
export const modules = {
  40774: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Kt,
      i: () => qt,
      j: () => Ot,
      k: () => It,
      l: () => Tt,
      m: () => ot,
      q: () => it
    });
    var Lt = ht(37430),
      Rt = ht(3981),
      At = ht(3986),
      bt = ht(11320),
      Ut = ht(1760),
      Gt = ht(40267),
      et = ht(64),
      kt = ht(77),
      mt = ht(1504);

    function Tt() {
      var tt;
      return (0, Ut.i)(Rt.e, (0, Rt.v)()), (0, mt.jsx)(mt.Fragment, {
        children: null === (tt = (0, Rt.v)()) || void 0 === tt ? void 0 : tt.content
      })
    }

    function Ot(tt) {
      var pt;
      let {
        show: ht
      } = tt;
      (0, Ut.i)(Rt.e, (0, Rt.v)());
      const Gt = null === (pt = (0, Rt.v)()) || void 0 === pt ? void 0 : pt.menu;
      return (0, et.useEffect)((() => {
        var tt;
        ht || (null === Gt || void 0 === Gt || null === (tt = Gt.onClose) || void 0 === tt || tt.call(Gt), (0, At.r)())
      }), [ht, Gt]), (0, et.useEffect)((() => ht ? (0, bt.d)(At.B, At.g) : void 0), [ht]), (0, mt.jsx)(Lt.c, {
        showing: ht,
        globallyUniqueKey: "clientGameMenu",
        children: null === Gt || void 0 === Gt ? void 0 : Gt.content
      })
    }
    const rt = new Map;

    function ft(tt) {
      let pt = rt.get(tt);
      return pt || (pt = new Gt.d, rt.set(tt, pt)), pt
    }

    function Kt(tt) {
      let {
        placement: pt = "bottom"
      } = tt;
      const ht = (0, et.useRef)(null);
      return (0, et.useLayoutEffect)((() => ft(pt).claim(ht.current)), [pt]), (0, mt.jsx)("div", {
        ref: ht,
        id: `clientGameHud-${pt}`,
        style: {
          display: "contents"
        }
      })
    }

    function it(tt) {
      return (0, Gt.h)(ft(tt))
    }

    function qt(tt) {
      let {
        children: pt,
        placement: ht = "bottom"
      } = tt;
      const Lt = it(ht);
      return Lt ? (0, kt.createPortal)(pt, Lt) : null
    }
    const ot = new Gt.d;

    function It() {
      const tt = (0, Gt.h)(ot);
      return (0, mt.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === tt ? void 0 : {
          "--top-hud-floor": `${tt}px`
        },
        children: (0, mt.jsx)(Kt, {
          placement: "topCentre"
        })
      })
    }
  },
  37430: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At
    });
    var Lt = ht(6443),
      Rt = ht(6450);

    function At(tt) {
      let {
        children: pt,
        showing: ht,
        globallyUniqueKey: At,
        alwaysMountChildren: bt = !1,
        doGameplayStartStopOnShow: Ut = !0,
        keepsMovement: Gt = !1
      } = tt;
      return (0, Rt.b)(!0, ht, At, Gt), (0, Lt.d)(Ut, ht), ht || bt ? pt : null
    }
  },
  37614: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Gt,
      f: () => et,
      i: () => kt,
      k: () => mt,
      o: () => Tt,
      r: () => ot
    });
    var Lt = ht(64),
      Rt = ht(4547),
      At = ht(4079),
      bt = ht(26),
      Ut = ht(6046);
    const Gt = 8,
      et = "InGameHeaderContainer",
      kt = "TopRightElements",
      mt = "TopRightAlerts";

    function Tt(tt) {
      const [pt] = (0, Rt.c)(), [ht, At] = (0, Lt.useState)(!1);
      return (0, Lt.useLayoutEffect)((() => {
        if (!tt) return;
        const pt = document.querySelector(`.${et}`),
          ht = document.querySelector(`.${kt}`),
          Lt = () => {
            const Lt = tt.getBoundingClientRect(),
              Rt = pt ? pt.getBoundingClientRect().right : 0,
              bt = ht ? ht.getBoundingClientRect().left : window.innerWidth,
              Ut = Lt.left < Rt + Gt,
              et = Lt.right > bt - Gt;
            At(Ut || et)
          };
        Lt();
        const Rt = new ResizeObserver(Lt);
        return Rt.observe(tt), pt && Rt.observe(pt), ht && Rt.observe(ht), () => {
          Rt.disconnect()
        }
      }), [tt, pt]), ht
    }
    const Ot = `.InGameUi .${et}`,
      rt = [Ot, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      ft = `.InGameUi .${kt}`,
      Kt = `${ft} .${Ut.c}`,
      it = 1e3,
      qt = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function ot(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt,
        ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Rt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Ut, et] = (0, Lt.useState)(qt), kt = (0, Lt.useRef)(null);
      return (0, Lt.useLayoutEffect)((() => {
        if (!tt) return;
        const Lt = new ResizeObserver((() => {
          It()
        }));
        Lt.observe(tt), pt && pt !== tt && Lt.observe(pt);
        let Ut = [],
          Tt = null;

        function qt(tt, pt, ht) {
          et((Lt => Lt.top === tt && Lt.bottom === pt && Lt.belowToasts === ht ? Lt : {
            top: tt,
            bottom: pt,
            belowToasts: ht
          }))
        }

        function ot(tt) {
          var ht, Lt;
          const Rt = null !== (ht = null === pt || void 0 === pt || null === (Lt = pt.offsetParent) || void 0 === Lt ? void 0 : Lt.getBoundingClientRect().top) && void 0 !== ht ? ht : 0;
          return Math.ceil(tt + Gt / 2) - Math.round(Rt)
        }

        function It() {
          var pt;
          const At = tt.getBoundingClientRect(),
            bt = Math.ceil(At.bottom),
            et = function() {
              var tt, pt;
              const ht = rt.map((tt => document.querySelector(tt))).filter((tt => null !== tt));
              Tt = Rt ? document.querySelector(Kt) : null;
              const At = null === (tt = Tt) || void 0 === tt ? void 0 : tt.closest(ft),
                bt = null === (pt = Tt) || void 0 === pt ? void 0 : pt.closest(`.${mt}`),
                Gt = Tt && At && bt ? [...ht, Tt, At, bt] : ht;
              for (const Rt of Gt) Ut.includes(Rt) || Lt.observe(Rt);
              for (const Rt of Ut) Gt.includes(Rt) || Lt.unobserve(Rt);
              return Ut = Gt, ht
            }(),
            kt = function(tt) {
              if (!Tt) return null;
              const pt = Tt.getBoundingClientRect();
              return pt.height <= 0 ? null : Array.from(Tt.querySelectorAll(".NotificationToast")).some((pt => {
                const ht = pt.getBoundingClientRect();
                return ht.width > 0 && tt.left < ht.right + Gt && tt.right > ht.left - Gt
              })) ? ot(pt.bottom) : null
            }(At),
            it = et.filter((tt => {
              const pt = tt.getBoundingClientRect();
              return pt.width > 0 && pt.height > 0 && At.left < pt.right + Gt && At.right > pt.left - Gt
            }));
          if (0 === it.length && !ht) return void qt(null, bt, kt);
          const It = et.find((tt => tt.matches(Ot)));
          qt(ot(Math.max(null !== (pt = null === It || void 0 === It ? void 0 : It.getBoundingClientRect().bottom) && void 0 !== pt ? pt : 0, ...it.map((tt => tt.getBoundingClientRect().bottom)))), bt, kt)
        }
        kt.current = It;
        const Qt = setInterval(It, it);
        It(), window.addEventListener("resize", It);
        const Yt = (0, bt.o)(At.f, It);
        return () => {
          kt.current = null, Lt.disconnect(), clearInterval(Qt), window.removeEventListener("resize", It), Yt()
        }
      }), [tt, pt, ht, Rt]), (0, Lt.useLayoutEffect)((() => {
        var tt;
        null === (tt = kt.current) || void 0 === tt || tt.call(kt)
      }), [Ut.top, Ut.belowToasts]), Ut
    }
  },
  40803: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt,
      i: () => Rt,
      l: () => At
    });
    var Lt = ht(64);

    function Rt(tt) {
      return Ut(tt, Gt)
    }

    function At(tt) {
      return Ut(tt, et)
    }

    function bt(tt) {
      return `${Math.floor(tt/60)}:${String(tt%60).padStart(2,"0")}`
    }

    function Ut(tt, pt) {
      const [, ht] = (0, Lt.useState)(null);
      return (0, Lt.useEffect)((() => {
        if (0 === tt) return;
        const Lt = window.setInterval((() => {
          const Lt = pt(tt);
          ht((pt => (null === pt || void 0 === pt ? void 0 : pt.endsAt) === tt && pt.value === Lt ? pt : {
            endsAt: tt,
            value: Lt
          }))
        }), 250);
        return () => {
          window.clearInterval(Lt)
        }
      }), [tt, pt]), pt(tt)
    }

    function Gt(tt) {
      return (tt - performance.now()) / 1e3
    }

    function et(tt) {
      return Math.max(0, Math.ceil(Gt(tt)))
    }
  },
  11320: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      d: () => Rt
    });
    let Lt = null;
    const Rt = function(tt) {
        const pt = {
          cycle: tt,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Lt = pt, () => {
          Lt === pt && (Lt = null)
        }
      },
      At = () => {
        var tt;
        return null !== (tt = Lt) && void 0 !== tt && tt.canCycle() ? Lt.cycle : null
      }
  },
  42778: (tt, pt, ht) => {
    function Lt(tt, pt, ht) {
      var Lt;
      const {
        width: Rt,
        height: At
      } = ht, bt = null !== (Lt = tt.text) && void 0 !== Lt ? Lt : tt, Ut = (bt.x / 100 - .5) * Rt, Gt = (bt.y / 100 - .5) * At, et = Rt / 2 - pt.x;
      if (null !== tt.text && Math.abs(Ut) <= et && Gt >= pt.top - At / 2 && Gt <= At / 2 - pt.bottom) return {
        x: bt.x,
        y: bt.y
      };
      const kt = Math.min(0 === Ut ? 1 / 0 : et / Math.abs(Ut), Gt > 0 ? (At / 2 - pt.bottom) / Gt : Gt < 0 ? (pt.top - At / 2) / Gt : 1 / 0);
      return !Number.isFinite(kt) || kt < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + Ut * kt / Rt * 100,
        y: 50 + Gt * kt / At * 100
      }
    }
    ht.d(pt, {
      c: () => Lt
    })
  },
  43669: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Rt
    });
    const Lt = 1e3;

    function Rt(tt, pt) {
      const ht = performance.now() + tt;
      return 0 !== pt && Math.abs(ht - pt) < Lt ? pt : ht
    }
  },
  42776: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt,
      f: () => At
    });
    const Lt = 1 / .6,
      Rt = {
        kind: "smokePuff"
      };
    class At {
      constructor(tt, pt, ht) {
        this.style = tt, this.capacity = pt, this.half = ht, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(tt, pt, ht) {
        var Lt;
        let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (ht === this.lastFrame) return !1;
        if (this.lastFrame = ht, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const At = null !== (Lt = this.particles) && void 0 !== Lt ? Lt : this.make(tt, pt, ht);
        return At && (At.moveTo(pt, this.half), At.emit(Rt)), !0
      }
      make(tt, pt, ht) {
        if (ht - this.failedFrame < this.retryFrames && ht >= this.failedFrame) return null;
        const At = tt.createParticles(function(tt, pt) {
          var ht;
          const [
            [At, bt, Ut],
            [Gt, et, kt]
          ] = tt.colours, [mt, Tt] = "number" === typeof tt.alpha ? [tt.alpha, tt.alpha] : tt.alpha;
          return {
            texture: null !== (ht = tt.texture) && void 0 !== ht ? ht : tt.soft ? Rt : "square_particle",
            capacity: pt,
            minLifeTime: tt.life[0] / Lt,
            maxLifeTime: tt.life[1] / Lt,
            minEmitPower: tt.power[0] * Lt,
            maxEmitPower: tt.power[1] * Lt,
            minSize: tt.size[0],
            maxSize: tt.size[1],
            emitRate: 0,
            gravity: [0, tt.lift * Lt * Lt, 0],
            dir1: [-tt.spread, 1, -tt.spread],
            dir2: [tt.spread, 1, tt.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [At, bt, Ut, mt],
              maxColor: [Gt, et, kt, Tt]
            }, {
              timeFraction: 1,
              minColor: [At, bt, Ut, 0],
              maxColor: [Gt, et, kt, 0]
            }],
            blendMode: tt.blendMode
          }
        }(this.style, this.capacity), {
          pos: pt,
          half: this.half
        });
        return At.isLive() ? (this.retryFrames = 0, this.particles = At, At) : (At.dispose(), this.failedFrame = ht, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var tt;
        null === (tt = this.particles) || void 0 === tt || tt.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  43968: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt
    });
    var Lt = ht(97);
    class Rt {
      constructor(tt, pt) {
        this.api = tt, this.style = pt, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, Lt.isMobile)() ? pt.touch : pt.desktop;
        const {
          half: ht,
          low: Rt,
          high: At
        } = pt.box;
        this.boxHalfExtents = [ht, (At - Rt) / 2, ht]
      }
      onAfterRender(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const ht = performance.now(),
          Lt = 0 === this.lastMs ? 0 : Math.min(ht - this.lastMs, 250) / 1e3;
        this.lastMs = ht;
        const {
          half: Rt,
          low: At,
          high: bt
        } = this.style.box, Ut = Math.hypot(tt[0] - this.last[0], tt[1] - this.last[1], tt[2] - this.last[2]) > Rt;
        if (this.last[0] = tt[0], this.last[1] = tt[1], this.last[2] = tt[2], Ut && this.dispose(), (Ut || ht >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = ht + 250, this.roofed = this.hasRoof(tt)), !this.api.particlesEnabled()) return void this.dispose();
        const Gt = this.tier.perS * pt;
        if (this.roofed || Gt <= 0) return void(this.budget = 0);
        const et = this.at;
        let kt;
        et[0] = tt[0], et[1] = tt[1] + (At + bt) / 2, et[2] = tt[2], this.system ? (this.budget = Math.min(this.budget + Gt * Lt, Gt / 4), kt = Math.floor(this.budget), this.budget -= kt) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: et,
          half: this.boxHalfExtents
        }), kt = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), kt > 0 && (this.system.moveTo(et, this.boxHalfExtents), this.system.emit(kt))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var tt;
        null === (tt = this.system) || void 0 === tt || tt.dispose(), this.system = null
      }
      hasRoof(tt) {
        let [pt, ht, Lt] = tt;
        const Rt = Math.floor(pt),
          At = Math.floor(Lt);
        let bt = 0;
        for (let Ut = Math.floor(ht) + 1; Ut <= Math.floor(ht) + this.style.box.high; Ut++)
          if (bt = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Rt, Ut, At)) ? bt + 1 : 0, bt >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  43674: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt
    });
    var Lt = ht(2444),
      Rt = ht(43656),
      At = ht(1504);

    function bt(tt) {
      let {
        status: pt,
        cards: ht
      } = tt;
      const bt = (0, Lt.i)("localPlayerAlive");
      return (0, Rt.g)() ? null : (0, At.jsxs)(At.Fragment, {
        children: [pt, bt && ht]
      })
    }
  },
  43677: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => ft,
      g: () => it,
      j: () => Ot,
      m: () => Kt
    });
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(1679),
      Ut = ht(37614),
      Gt = ht(40803),
      et = ht(22),
      kt = ht(1418),
      mt = ht(1504);
    const Tt = 10;

    function Ot(tt) {
      let {
        waiting: pt,
        waitingFor: ht,
        startsAt: Rt,
        lead: At,
        children: bt
      } = tt;
      const [Gt, et] = (0, Lt.useState)(null), [kt, Tt] = (0, Lt.useState)(null), {
        top: Ot
      } = (0, Ut.r)(Gt, kt);
      return (0, mt.jsx)("div", {
        ref: Tt,
        className: "LobbyStatusContainer",
        style: null === Ot ? void 0 : {
          top: Ot
        },
        children: (0, mt.jsxs)("div", {
          ref: et,
          className: "LobbyStatus",
          children: [(0, mt.jsx)(rt, {
            waiting: pt,
            waitingFor: ht,
            startsAt: Rt,
            lead: At
          }), void 0 !== bt && (0, mt.jsx)("div", {
            className: "LobbyStatusRow",
            children: bt
          })]
        })
      })
    }

    function rt(tt) {
      let {
        waiting: pt,
        waitingFor: ht,
        startsAt: Lt,
        lead: Rt
      } = tt;
      const {
        t: bt
      } = (0, kt.A)(), Ut = (0, Gt.l)(pt ? 0 : Lt);
      return (0, mt.jsxs)("div", {
        className: "LobbyCountdown",
        children: [void 0 !== Rt && (0, mt.jsx)("span", {
          className: "LobbyCountdownLead",
          children: Rt
        }), pt && (0, mt.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === ht ? bt("clientGameLobby:waiting") : bt(1 === ht ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: ht
          })
        }), !pt && (0, mt.jsxs)(mt.Fragment, {
          children: [(0, mt.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: bt("clientGameLobby:startingIn")
          }), (0, mt.jsx)("span", {
            className: At()("LobbyCountdownTime", {
              Soon: Ut < Tt
            }),
            children: (0, Gt.e)(Ut)
          })]
        })]
      })
    }

    function ft(tt) {
      let {
        count: pt,
        cap: ht,
        mine: Lt,
        style: Rt,
        label: bt,
        className: Ut,
        title: Gt
      } = tt;
      const {
        t: et
      } = (0, kt.A)();
      return (0, mt.jsxs)("span", {
        className: At()("LobbyPad", Ut, {
          Mine: Lt,
          Full: pt >= ht
        }),
        style: Rt,
        title: Gt,
        children: [bt, (0, mt.jsx)("span", {
          className: "LobbyPadCount",
          children: et("clientGameLobby:teamCount", {
            count: pt,
            cap: ht
          })
        })]
      })
    }

    function Kt(tt) {
      let {
        onPad: pt
      } = tt;
      const {
        t: ht
      } = (0, kt.A)(), {
        isTouchScreen: Lt
      } = (0, et.l)(["isTouchScreen"]);
      return (0, mt.jsx)("span", {
        className: "LobbyTeamHint",
        children: ht(Lt ? "clientGameLobby:teamHintTouch" : pt ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function it(tt) {
      let {
        count: pt,
        max: ht
      } = tt;
      const {
        t: Lt
      } = (0, kt.A)();
      return (0, mt.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, mt.jsx)(bt.e, {
          name: "user-group"
        }), Lt("clientGameLobby:players", {
          count: pt,
          max: ht
        })]
      })
    }
  },
  43656: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => mt,
      c: () => ft,
      d: () => rt,
      e: () => Tt,
      g: () => Ot,
      k: () => kt
    });
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(2444),
      Ut = ht(3896),
      Gt = ht(1472),
      et = ht(1504);

    function kt() {
      const tt = (0, bt.i)("hiddenPlayerNames");
      return (0, Lt.useCallback)((pt => "" === pt ? "" : (0, Gt.g)(pt, tt)), [tt])
    }

    function mt(tt) {
      var pt;
      let {
        playerId: ht
      } = tt;
      const Lt = null === (pt = (0, bt.i)("players").byId[ht]) || void 0 === pt ? void 0 : pt.cosmetics;
      return (0, et.jsx)(Ut.d, {
        cosmetics: null !== Lt && void 0 !== Lt ? Lt : {}
      })
    }

    function Tt() {
      return (0, bt.h)("players", (tt => tt.localId))
    }

    function Ot() {
      return (0, bt.h)("connectedGame", (tt => tt.replay))
    }

    function rt(tt) {
      let {
        icon: pt,
        value: ht,
        label: Lt,
        gold: Rt = !1
      } = tt;
      return (0, et.jsxs)("div", {
        className: "MatchStat",
        children: [(0, et.jsxs)("b", {
          className: At()("FullyFancyText", {
            Gold: Rt
          }),
          children: [pt, ht]
        }), (0, et.jsx)("span", {
          className: "SmallTextBold",
          children: Lt
        })]
      })
    }

    function ft(tt) {
      let {
        children: pt
      } = tt;
      return (0, et.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: pt
      })
    }
  },
  43974: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => mt,
      h: () => Gt
    });
    var Lt = ht(3658),
      Rt = ht(42776);

    function At(tt, pt, ht, Lt) {
      let [Rt, At, bt] = tt;
      return [{
        timeFraction: 0,
        minColor: [Rt, At, bt, 0]
      }, {
        timeFraction: ht,
        minColor: [Rt, At, bt, pt]
      }, {
        timeFraction: Lt,
        minColor: [Rt, At, bt, pt]
      }, {
        timeFraction: 1,
        minColor: [Rt, At, bt, 0]
      }]
    }
    const bt = [8, 12],
      Ut = .3,
      Gt = {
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
          minLifeTime: bt[0] / Rt.c,
          maxLifeTime: bt[1] / Rt.c,
          minEmitPower: 1.1 * Rt.c * .8,
          maxEmitPower: 1.1 * Rt.c * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [Ut, -1, Ut],
          colorGradients: At([245, 250, 255], .9, .12, .85),
          blendMode: Lt.h.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      et = [.9, 1.2],
      kt = [.04, .1],
      mt = {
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
          minLifeTime: et[0] / Rt.c,
          maxLifeTime: et[1] / Rt.c,
          minEmitPower: 14 * Rt.c * .9,
          maxEmitPower: 14 * Rt.c * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [kt[0], -1, kt[0]],
          dir2: [kt[1], -1, kt[1]],
          colorGradients: At([190, 210, 235], .6, .08, .9),
          blendMode: Lt.h.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  40267: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt,
      h: () => At
    });
    var Lt = ht(64);
    class Rt {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(tt) {
        if (tt !== this.value) {
          this.value = tt;
          for (const tt of this.listeners) tt()
        }
      }
      claim(tt) {
        return this.set(tt), () => {
          this.value === tt && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
    }

    function At(tt) {
      const [pt, ht] = (0, Lt.useState)((() => tt.get()));
      return (0, Lt.useEffect)((() => (ht(tt.get()), tt.subscribe((() => {
        ht(tt.get())
      })))), [tt]), pt
    }
  },
  42711: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => bt,
      f: () => At
    });
    const Lt = new WeakMap;

    function Rt(tt) {
      let pt = Lt.get(tt);
      return pt || (pt = {
        hidden: tt.hidden,
        x: NaN,
        y: NaN
      }, Lt.set(tt, pt)), pt
    }

    function At(tt, pt) {
      const ht = Rt(tt);
      ht.hidden !== pt && (ht.hidden = pt, tt.hidden = pt)
    }

    function bt(tt, pt, ht) {
      const Lt = Rt(tt);
      Lt.x === pt && Lt.y === ht || (Lt.x = pt, Lt.y = ht, tt.style.translate = `${pt}vw ${ht}vh`)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);