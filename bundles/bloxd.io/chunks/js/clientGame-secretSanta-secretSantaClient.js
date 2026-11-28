export const id = 28;
export const ids = [28];
export const modules = {
  38134: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => ot,
      f: () => rt,
      j: () => pt,
      m: () => Vt
    });
    var dt = bt(35445),
      qt = bt(3398),
      Kt = bt(3406),
      Wt = bt(9865),
      Dt = bt(1539),
      Qt = bt(44),
      Ct = bt(64),
      Jt = bt(1317);

    function Vt() {
      var tt;
      return (0, Dt.j)(qt.g, (0, qt.y)()), (0, Jt.jsx)(Jt.Fragment, {
        children: null === (tt = (0, qt.y)()) || void 0 === tt ? void 0 : tt.content
      })
    }

    function pt(tt) {
      var jt;
      let {
        show: bt
      } = tt;
      (0, Dt.j)(qt.g, (0, qt.y)());
      const Ct = null === (jt = (0, qt.y)()) || void 0 === jt ? void 0 : jt.menu;
      return (0, Qt.useEffect)((() => {
        var tt;
        bt || (null === Ct || void 0 === Ct || null === (tt = Ct.onClose) || void 0 === tt || tt.call(Ct), (0, Kt.p)())
      }), [bt, Ct]), (0, Qt.useEffect)((() => bt ? (0, Wt.g)(Kt.y, Kt.h) : void 0), [bt]), (0, Jt.jsx)(dt.c, {
        showing: bt,
        globallyUniqueKey: "clientGameMenu",
        children: null === Ct || void 0 === Ct ? void 0 : Ct.content
      })
    }
    const It = new Map,
      Tt = new Set;

    function nt(tt, jt) {
      jt ? It.set(tt, jt) : It.delete(tt);
      for (const bt of Tt) bt()
    }

    function ot(tt) {
      let {
        placement: jt = "bottom"
      } = tt;
      const bt = (0, Qt.useRef)(null);
      return (0, Qt.useLayoutEffect)((() => {
        const tt = bt.current;
        return nt(jt, tt), () => {
          It.get(jt) === tt && nt(jt, null)
        }
      }), [jt]), (0, Jt.jsx)("div", {
        ref: bt,
        id: `clientGameHud-${jt}`,
        style: {
          display: "contents"
        }
      })
    }

    function rt(tt) {
      let {
        children: jt,
        placement: bt = "bottom"
      } = tt;
      const [dt, qt] = (0, Qt.useState)((() => {
        var tt;
        return null !== (tt = It.get(bt)) && void 0 !== tt ? tt : null
      }));
      return (0, Qt.useEffect)((() => {
        const tt = () => {
          var tt;
          qt(null !== (tt = It.get(bt)) && void 0 !== tt ? tt : null)
        };
        return Tt.add(tt), tt(), () => {
          Tt.delete(tt)
        }
      }), [bt]), dt ? (0, Ct.createPortal)(jt, dt) : null
    }
  },
  38025: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => St,
      f: () => Nt,
      h: () => vt,
      k: () => Bt,
      l: () => Yt
    });
    var dt = bt(44),
      qt = bt(1116),
      Kt = bt.n(qt),
      Wt = bt(4334),
      Dt = bt(331),
      Qt = bt(3364),
      Ct = bt(19),
      Jt = bt(2085),
      Vt = bt(27),
      pt = bt(2098),
      It = bt(16),
      Tt = bt(2110),
      nt = bt(1490),
      ot = bt(9989),
      rt = bt(2134),
      it = bt(1204),
      Rt = bt(38029),
      zt = bt(1317);
    const lt = 7e3;

    function Bt() {
      const {
        loadingOverlayVisible: tt,
        openInGameMenuName: jt,
        openEverythingMenuName: bt
      } = (0, It.m)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]);
      return tt || null !== jt || null !== bt
    }

    function Yt(tt, jt, bt) {
      const qt = (0, dt.useRef)(bt);
      qt.current = bt;
      const Kt = (0, dt.useRef)({
        card: tt,
        ms: 0
      });
      (0, dt.useEffect)((() => {
        if (jt || null === tt) return;
        Kt.current.card !== tt && (Kt.current = {
          card: tt,
          ms: 0
        });
        const bt = Kt.current,
          dt = performance.now(),
          Wt = setTimeout((() => {
            qt.current()
          }), lt - bt.ms);
        return () => {
          clearTimeout(Wt), bt.ms += performance.now() - dt
        }
      }), [jt, tt])
    }
    const Nt = (0, dt.memo)((function() {
      const {
        isTouchScreen: tt
      } = (0, It.m)(["isTouchScreen"]), jt = (0, nt.v)();
      (0, Wt.c)();
      const bt = (0, Qt.h)("showBasicMovementControls"),
        [qt, Jt] = (0, dt.useState)("movement"),
        pt = "movement" === qt,
        Tt = jt && !1 !== bt;
      (0, dt.useEffect)((() => {
        "padActions" !== qt || Tt || Jt("done")
      }), [qt, Tt]);
      const ot = Bt();
      Yt("done" === qt ? null : qt, ot, (() => {
        Jt("movement" === qt && (0, nt.i)() ? "padActions" : "done")
      }));
      const rt = Vt.f.getItem(Dt.Rb) > 2,
        it = (!tt || jt) && pt && !1 !== bt,
        lt = "padActions" === qt && Tt,
        Nt = (0, dt.useRef)(null);
      (0, Rt.e)(!rt && !ot && it, Nt), (0, Rt.e)(!rt && !ot && lt);
      const Ht = !rt && it;
      return (0, dt.useEffect)((() => {
        Ht && !ot && Ct.k.kC("controlsTutorialShown", "movement")
      }), [Ht, ot]), rt ? (0, zt.jsx)(Mt, {
        showingMovementControls: !1
      }) : (0, zt.jsxs)(zt.Fragment, {
        children: [it ? (0, zt.jsxs)("div", {
          ref: Nt,
          className: Kt()("ControlsTutorialDiv", {
            Covered: ot
          }),
          children: [(0, zt.jsx)(vt, {}), (0, zt.jsx)(St, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, zt.jsx)(St, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, lt && (0, zt.jsx)(Ot, {
          covered: ot
        }), (0, zt.jsx)(Mt, {
          showingMovementControls: "done" !== qt
        })]
      })
    }));

    function vt() {
      const tt = (0, nt.v)();
      return (0, zt.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, zt.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), tt && (0, zt.jsx)(Tt.c, {
          noaAction: "forward"
        }), !tt && (0, zt.jsxs)(zt.Fragment, {
          children: [(0, zt.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, zt.jsx)(Tt.c, {
              noaAction: "forward"
            })
          }), (0, zt.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, zt.jsx)(Tt.c, {
              noaAction: "left"
            }), (0, zt.jsx)(Tt.c, {
              noaAction: "backward"
            }), (0, zt.jsx)(Tt.c, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function Ot(tt) {
      let {
        covered: jt
      } = tt;
      const {
        t: bt
      } = (0, it.J)(), dt = (0, Qt.h)("useInventory");
      return (0, zt.jsxs)("div", {
        className: Kt()("ControlsTutorialDiv", {
          Covered: jt
        }),
        children: [(0, zt.jsx)(St, {
          header: bt("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, zt.jsx)(St, {
          header: bt("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== dt && (0, zt.jsx)(St, {
          header: bt("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, zt.jsx)(St, {
          header: bt("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function St(tt) {
      let {
        header: jt,
        noaAction: bt
      } = tt;
      return (0, zt.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, zt.jsx)("div", {
          className: "KeyHeader",
          children: jt
        }), (0, zt.jsx)(Tt.c, {
          noaAction: bt
        })]
      })
    }

    function Mt(tt) {
      let {
        showingMovementControls: jt
      } = tt;
      const {
        isTouchScreen: bt
      } = (0, It.m)(["isTouchScreen"]), qt = (0, nt.v)(), Kt = (0, rt.d)("OpenShop"), [Wt, Dt] = (0, dt.useState)(!1), Tt = `SeenShopControls|${(0,pt.f)("connectedGame",(tt=>tt.gameNameWithVariation))}`, it = () => (!(0, nt.i)() || null !== (0, ot.d)("OpenShop")) && !Vt.f.getItem(Tt) && Jt.e.get("shopInfo") && !jt, Rt = () => (Dt(!0), Vt.f.setItem(Tt, !0), (0, nt.i)() || Ct.k.kC("showShopTouchTutorial"), setTimeout((() => {
        Dt(!1)
      }), 7e3));
      (0, dt.useEffect)((() => {
        let tt;
        const jt = Ct.k.subscribe("showShopTutorial", (() => {
          it() && (tt = Rt())
        }));
        return () => {
          clearTimeout(tt), Ct.k.unsubscribe(jt)
        }
      }), [jt]);
      const lt = (0, dt.useRef)();
      return (0, Qt.g)("currencyAmounts", (tt => {
        if (it()) {
          let bt = !1;
          const dt = Jt.e.get("shopInfo");
          for (const qt in dt) {
            for (const Kt in dt[qt].items) {
              var jt;
              const Wt = dt[qt].items[Kt];
              if (void 0 !== Wt.currency && tt[Wt.currency] && Wt.cost <= tt[Wt.currency].amount && (null === (jt = Wt.hidden) || void 0 === jt || !jt)) {
                bt = !0;
                break
              }
            }
            if (bt) break
          }
          bt && (lt.current = Rt())
        }
      })), (0, dt.useEffect)((() => () => {
        clearTimeout(lt.current)
      }), [jt]), !Wt || qt && !Kt ? null : (0, zt.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: bt && !qt ? null : (0, zt.jsx)(St, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  35445: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt
    });
    var dt = bt(5287),
      qt = bt(5289);

    function Kt(tt) {
      let {
        children: jt,
        showing: bt,
        globallyUniqueKey: Kt,
        alwaysMountChildren: Wt = !1,
        doGameplayStartStopOnShow: Dt = !0,
        keepsMovement: Qt = !1
      } = tt;
      return (0, qt.c)(!0, bt, Kt, Qt), (0, dt.e)(Dt, bt), bt || Wt ? jt : null
    }
  },
  38029: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Qt,
      e: () => Dt,
      h: () => Ct
    });
    var dt = bt(44);
    const qt = new Set,
      Kt = new Set;

    function Wt() {
      for (const tt of Kt) tt()
    }

    function Dt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, dt.useEffect)((() => tt ? function() {
        const tt = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return qt.add(tt), Wt(), () => {
          qt.delete(tt) && Wt()
        }
      }(jt) : void 0), [tt, jt]), (0, dt.useEffect)((() => {
        tt && Wt()
      }), [tt, bt])
    }

    function Qt() {
      const tt = [];
      for (const {
          element: bt
        }
        of qt) {
        var jt;
        if (null === bt) return {
          anywhere: !0,
          boxes: []
        };
        const dt = null === (jt = bt.current) || void 0 === jt ? void 0 : jt.getBoundingClientRect();
        dt && dt.width > 0 && tt.push(dt)
      }
      return {
        anywhere: !1,
        boxes: tt
      }
    }

    function Ct(tt) {
      return Kt.add(tt), () => {
        Kt.delete(tt)
      }
    }
  },
  38187: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Dt,
      g: () => Qt,
      h: () => Ct,
      i: () => Jt,
      m: () => Tt
    });
    var dt = bt(44),
      qt = bt(4334),
      Kt = bt(3518),
      Wt = bt(19);
    const Dt = 8,
      Qt = "InGameHeaderContainer",
      Ct = "TopRightElements";

    function Jt(tt) {
      const [jt] = (0, qt.c)(), [bt, Kt] = (0, dt.useState)(!1);
      return (0, dt.useLayoutEffect)((() => {
        if (!tt) return;
        const jt = document.querySelector(`.${Qt}`),
          bt = document.querySelector(`.${Ct}`),
          dt = () => {
            const dt = tt.getBoundingClientRect(),
              qt = jt ? jt.getBoundingClientRect().right : 0,
              Wt = bt ? bt.getBoundingClientRect().left : window.innerWidth,
              Qt = dt.left < qt + Dt,
              Ct = dt.right > Wt - Dt;
            Kt(Qt || Ct)
          };
        dt();
        const qt = new ResizeObserver(dt);
        return qt.observe(tt), jt && qt.observe(jt), bt && qt.observe(bt), () => {
          qt.disconnect()
        }
      }), [tt, jt]), bt
    }
    const Vt = `.InGameUi .${Qt}`,
      pt = [Vt, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      It = 1e3;

    function Tt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt,
        bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [qt, Qt] = (0, dt.useState)(null);
      return (0, dt.useLayoutEffect)((() => {
        if (!tt) return;
        const dt = new ResizeObserver((() => {
          Ct()
        }));
        dt.observe(tt), jt && jt !== tt && dt.observe(jt);
        let qt = [];

        function Ct() {
          var Kt, Wt, Ct;
          const Jt = tt.getBoundingClientRect(),
            It = function() {
              const tt = pt.map((tt => document.querySelector(tt))).filter((tt => null !== tt));
              for (const jt of tt) qt.includes(jt) || dt.observe(jt);
              for (const jt of qt) tt.includes(jt) || dt.unobserve(jt);
              return qt = tt, tt
            }(),
            Tt = It.filter((tt => {
              const jt = tt.getBoundingClientRect();
              return jt.width > 0 && jt.height > 0 && Jt.left < jt.right + Dt && Jt.right > jt.left - Dt
            }));
          if (0 === Tt.length && !bt) return void Qt(null);
          const nt = It.find((tt => tt.matches(Vt))),
            ot = Math.max(null !== (Kt = null === nt || void 0 === nt ? void 0 : nt.getBoundingClientRect().bottom) && void 0 !== Kt ? Kt : 0, ...Tt.map((tt => tt.getBoundingClientRect().bottom))),
            rt = null !== (Wt = null === jt || void 0 === jt || null === (Ct = jt.offsetParent) || void 0 === Ct ? void 0 : Ct.getBoundingClientRect().top) && void 0 !== Wt ? Wt : 0;
          Qt(Math.ceil(ot + Dt / 2) - Math.round(rt))
        }
        const Jt = setInterval(Ct, It);
        Ct(), window.addEventListener("resize", Ct);
        const Tt = (0, Wt.o)(Kt.g, Ct);
        return () => {
          dt.disconnect(), clearInterval(Jt), window.removeEventListener("resize", Ct), Tt()
        }
      }), [tt, jt, bt]), qt
    }
  },
  38140: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt,
      e: () => qt,
      h: () => Kt
    });
    var dt = bt(44);

    function qt(tt) {
      return Dt(tt, Qt)
    }

    function Kt(tt) {
      return Dt(tt, Ct)
    }

    function Wt(tt) {
      return `${Math.floor(tt/60)}:${String(tt%60).padStart(2,"0")}`
    }

    function Dt(tt, jt) {
      const [, bt] = (0, dt.useState)(null);
      return (0, dt.useEffect)((() => {
        if (0 === tt) return;
        const dt = window.setInterval((() => {
          const dt = jt(tt);
          bt((jt => (null === jt || void 0 === jt ? void 0 : jt.endsAt) === tt && jt.value === dt ? jt : {
            endsAt: tt,
            value: dt
          }))
        }), 250);
        return () => {
          window.clearInterval(dt)
        }
      }), [tt, jt]), jt(tt)
    }

    function Qt(tt) {
      return (tt - performance.now()) / 1e3
    }

    function Ct(tt) {
      return Math.max(0, Math.ceil(Qt(tt)))
    }
  },
  9989: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Dt,
      f: () => Ct,
      h: () => Vt,
      j: () => Jt,
      l: () => Qt,
      n: () => It
    });
    var dt = bt(19),
      qt = bt(2141),
      Kt = bt(1511),
      Wt = bt(1490);
    const Dt = tt => {
        var jt, bt;
        return (0, Wt.i)() && null !== (jt = null === (bt = (0, Kt.g)()) || void 0 === bt ? void 0 : bt.getGlyphForNoaAction(tt)) && void 0 !== jt ? jt : null
      },
      Qt = "controllerGlyph:",
      Ct = tt => {
        var jt, bt;
        return null !== (jt = null === (bt = (0, Kt.g)()) || void 0 === bt ? void 0 : bt.getPadGlyphIconName(tt)) && void 0 !== jt ? jt : `${Qt}xbox/${tt}`
      },
      Jt = tt => tt.startsWith(Qt),
      Vt = tt => {
        var jt, bt;
        return Jt(tt) && null !== (jt = null === (bt = (0, Kt.g)()) || void 0 === bt ? void 0 : bt.getPadGlyphIconUrl(tt)) && void 0 !== jt ? jt : null
      },
      pt = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", Wt.d, qt.d, qt.b],
      It = tt => {
        const jt = pt.map((jt => dt.k.subscribe(jt, tt)));
        return () => {
          for (const tt of jt) dt.k.unsubscribe(tt)
        }
      }
  },
  9865: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt,
      g: () => qt
    });
    let dt = null;
    const qt = function(tt) {
        const jt = {
          cycle: tt,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return dt = jt, () => {
          dt === jt && (dt = null)
        }
      },
      Kt = () => {
        var tt;
        return null !== (tt = dt) && void 0 !== tt && tt.canCycle() ? dt.cycle : null
      }
  },
  40043: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt
    });
    const dt = 4,
      qt = 12e3,
      Kt = 1e3;
    class Wt {
      constructor() {
        let {
          limit: tt = dt,
          windowMs: jt = qt,
          spacingMs: bt = Kt,
          now: Wt = Date.now
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = tt, this.windowMs = jt, this.spacingMs = bt, this.now = Wt
      }
      isPacing() {
        return !this.canSendPriority() || this.isPriorityWaiting()
      }
      canSendPriority() {
        return this.prune(), this.sent.length < this.limit && this.now() - this.lastSentAt >= this.spacingMs
      }
      tryStart() {
        for (const tt of this.priority) tt.flush();
        return !this.isPacing() && (this.start(), !0)
      }
      start() {
        this.prune();
        const tt = this.now();
        this.sent.push(tt), this.lastSentAt = tt, this.schedule(), this.notify()
      }
      addPriority(tt) {
        return this.priority.add(tt), () => {
          this.priority.delete(tt)
        }
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      dispose() {
        this.clearTimer(), this.sent = [], this.listeners.clear(), this.priority.clear()
      }
      isPriorityWaiting() {
        for (const tt of this.priority)
          if (tt.waiting()) return !0;
        return !1
      }
      prune() {
        const tt = this.now() - this.windowMs;
        for (; this.sent.length > 0 && this.sent[0] <= tt;) this.sent.shift()
      }
      schedule() {
        this.clearTimer();
        const tt = this.now(),
          jt = this.lastSentAt + this.spacingMs,
          bt = Math.min(jt > tt ? jt : 1 / 0, this.sent.length > 0 ? this.sent[0] + this.windowMs : 1 / 0);
        bt !== 1 / 0 && (this.timer = setTimeout((() => {
          this.timer = null, this.prune(), this.schedule(), this.notify()
        }), Math.max(0, bt - tt)))
      }
      notify() {
        for (const tt of this.listeners) tt()
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
  },
  41123: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => Ob
    });
    var dt = bt(182);
    const qt = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var Kt = bt(44),
      Wt = bt(3398),
      Dt = bt(1116),
      Qt = bt.n(Dt),
      Ct = bt(16),
      Jt = bt(1490),
      Vt = bt(27),
      pt = bt(1204),
      It = bt(38025),
      Tt = bt(1539),
      nt = bt(19);
    var ot = bt(40003),
      rt = bt(40001);
    const it = 2 * Math.PI * 17;

    function Rt(tt, jt, bt) {
      const {
        santaMarketMinX: dt,
        santaMarketMinZ: qt,
        santaMarketSize: Kt
      } = tt;
      return (0, rt.c)(jt, bt, {
        mapMinX: dt,
        mapMaxX: dt + Kt,
        mapMinZ: qt,
        mapMaxZ: qt + Kt
      })
    }

    function zt(tt, jt, bt) {
      return function(tt, jt, bt, dt, qt) {
        const Kt = bt / 3,
          Wt = tt => Math.min(2, Math.max(0, Math.floor(tt / Kt)));
        return 3 * Wt(qt - jt) + 2 - Wt(dt - tt)
      }(tt.santaMarketMinX, tt.santaMarketMinZ, tt.santaMarketSize, jt, bt)
    }
    const lt = "secretSantaDistrictEntered",
      Bt = "data-here";
    class Yt {
      constructor() {
        this.here = -1, this.lastLeft = 0, this.lastTop = 0, this.lastAt = 0, this.drawnHere = -1, this.drawnCell = null, this.bannerAt = [], this.banner = null, this.bannerSeq = 0
      }
      reset() {
        this.here = -1, this.bannerAt = [], this.setBanner(null)
      }
      unbind() {
        this.drawnHere = -1, this.drawnCell = null
      }
      getBanner() {
        return this.banner && performance.now() - this.banner.at < 2200 ? this.banner : null
      }
      update(tt, jt, bt, dt, qt) {
        const Kt = performance.now(),
          Wt = 100 / tt.santaMarketSize,
          Dt = 4 + .008 * Math.min(1e3, Kt - this.lastAt),
          Qt = Math.hypot(jt - this.lastLeft, bt - this.lastTop) > Dt * Wt;
        this.lastLeft = jt, this.lastTop = bt, this.lastAt = Kt;
        const Ct = Qt ? -1 : this.here,
          Jt = function(tt, jt, bt, dt, qt) {
            if (tt >= 0) {
              const jt = 100 / 3,
                Kt = tt % 3 * jt,
                Wt = Math.floor(tt / 3) * jt;
              if (bt >= Kt - qt && bt <= Kt + jt + qt && dt >= Wt - qt && dt <= Wt + jt + qt) return tt
            }
            return jt
          }(Ct, dt, jt, bt, 1.5 * Wt);
        if (Jt !== this.here) {
          var Vt, pt;
          this.here = Jt;
          const jt = tt.santaMarketDistricts[Jt];
          Ct >= 0 && Kt - (null !== (Vt = this.bannerAt[Jt]) && void 0 !== Vt ? Vt : -1 / 0) >= 8e3 ? (this.bannerAt[Jt] = Kt, this.bannerSeq++, this.setBanner({
            key: jt,
            seq: this.bannerSeq,
            at: Kt
          })) : (null === (pt = this.getBanner()) || void 0 === pt ? void 0 : pt.key) !== jt && this.setBanner(null)
        }
        var It, Tt;
        this.here !== this.drawnHere && (null === (It = this.drawnCell) || void 0 === It || It.removeAttribute(Bt), this.drawnCell = qt.querySelector(`[data-district="${this.here}"]`), null === (Tt = this.drawnCell) || void 0 === Tt || Tt.setAttribute(Bt, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(tt) {
        null === tt && null === this.banner || (this.banner = tt, nt.k.kC(lt, tt))
      }
    }
    class Nt {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = tt, this.minSpanMs = jt, this.element = null, this.animation = null
      }
      bind(tt, jt, bt) {
        this.element = tt, this.run(jt, bt)
      }
      run(tt) {
        var jt;
        let bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (jt = this.animation) || void 0 === jt || jt.cancel(), this.animation = null, !this.element || null === tt) return;
        const dt = Math.max(1, bt, this.minSpanMs),
          qt = dt - bt,
          Kt = tt => Math.max(0, Math.min(1, tt / dt));
        this.animation = this.element.animate([this.at(Kt(Math.max(0, tt) + qt)), this.at(Kt(qt))], {
          duration: Math.max(1, tt),
          fill: "forwards"
        })
      }
    }

    function vt() {
      return new Nt((tt => ({
        opacity: .5 + .5 * tt
      })), 5e3)
    }
    class Ot {
      constructor() {
        this.state = "idle", this.ownRing = !1, this.faded = !1, this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(tt, jt, bt) {
        var dt, qt;
        this.forgetOldRoundTrips(tt);
        const Kt = tt - this.lastPressAt;
        if (this.lastPressAt = tt, Kt < this.quietMs() || this.awaitingTimedOut(tt) || "idle" !== this.state || bt || tt < this.cooldownUntil || null === jt) return 0;
        const Wt = Math.max(0, jt.awaySpeed) * ((null !== (dt = this.averageRoundTrip) && void 0 !== dt ? dt : 300) / 1e3);
        return jt.distance + Wt > 3.5 ? 0 : (this.state = "predicted", this.predictedAt = tt, this.ownRing = !0, this.faded = !1, 500 + (null !== (qt = this.averageRoundTrip) && void 0 !== qt ? qt : 0))
      }
      turnedAway(tt, jt, bt) {
        if (!this.mayTurnAway(tt)) return !1;
        const dt = 4.6 * (this.averageRoundTrip + 150) / 1e3;
        return !(jt <= 40 + (dt >= bt ? 180 : 180 * Math.asin(dt / bt) / Math.PI) && bt <= 5 + Math.max(.5, dt)) && (this.faded = !0, !0)
      }
      mayTurnAway(tt) {
        return null !== this.averageRoundTrip && "idle" !== this.state && this.ownRing && !this.faded && tt - this.predictedAt <= 350
      }
      RJ(tt, jt, bt) {
        const dt = jt > 0 || !bt,
          qt = "predicted" === this.state;
        return bt && (this.cooldownUntil = tt + 1e3), dt && qt ? this.learnRoundTrip(tt, tt - this.predictedAt) : dt && this.awaitingTimedOut(tt) && (this.timedOutPressAt = null), jt > 0 ? (this.state = "confirmed", qt ? null : (this.ownRing = !1, this.faded = !1, {
          kind: "start",
          ms: jt
        })) : "idle" === this.state ? null : (this.state = "idle", this.faded && !bt ? null : {
          kind: "end",
          done: bt
        })
      }
      expired(tt) {
        var jt;
        return !("predicted" !== this.state || tt - this.predictedAt < 1200 + (null !== (jt = this.averageRoundTrip) && void 0 !== jt ? jt : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(tt, tt - this.predictedAt), !this.faded)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var tt;
        const jt = this.recentRoundTrips.reduce(((tt, jt) => {
          let {
            ms: bt
          } = jt;
          return Math.max(tt, bt)
        }), null !== (tt = this.averageRoundTrip) && void 0 !== tt ? tt : 0);
        return Math.max(300, jt > 0 ? 1.5 * jt + 300 : 1e3)
      }
      awaitingTimedOut(tt) {
        return null !== this.timedOutPressAt && tt - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(tt) {
        for (; this.recentRoundTrips.length > 0 && tt - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(tt, jt) {
        const bt = Math.min(2e3, Math.max(0, jt));
        this.averageRoundTrip = null === this.averageRoundTrip ? bt : this.averageRoundTrip + .3 * (bt - this.averageRoundTrip), this.recentRoundTrips.push({
          at: tt,
          ms: bt
        })
      }
    }
    const St = "secretSantaHudChanged",
      Mt = "SecretSantaHudShown",
      Ht = "SecretSantaMatchOrFinish",
      ct = "SecretSantaNaughtyLock",
      st = ["Wrapping", "Naughty", "Cancelled"],
      mt = {
        shown: !1,
        market: null,
        hint: null,
        status: null,
        endsAt: 0,
        naughtyEndsAt: 0,
        treeLitAt: 0,
        nextHintAt: 0,
        pulse: 0,
        bells: 0
      };
    class et {
      constructor(tt) {
        this.onWrapStart = tt, this.view = mt, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new Nt((tt => ({
          strokeDashoffset: 1 - tt
        }))), this.targetGlow = vt(), this.circleFade = vt(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new Ot, this.district = new Yt, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = tt => {
          this.map = tt, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = tt => {
          this.arrow = tt, this.drawnArrow = ""
        }, this.bindCountdown = tt => {
          this.countdown.bind(tt, this.hintMsLeft())
        }, this.bindTargetGlow = tt => {
          this.targetGlow.bind(tt, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = tt => {
          this.circleFade.bind(tt, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = tt => {
          var jt;
          this.stopRing(), this.ring = tt, this.ringFill = null !== (jt = null === tt || void 0 === tt ? void 0 : tt.querySelector(".SecretSantaRingFill")) && void 0 !== jt ? jt : null;
          const bt = this.view.naughtyEndsAt - performance.now();
          tt && bt > 0 && this.runRing("Naughty", bt)
        }, this.bindFlash = tt => {
          var jt;
          null === (jt = this.flashAnimation) || void 0 === jt || jt.cancel(), this.flashAnimation = null, this.flash = tt
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(tt) {
        this.district.reset(), this.kC({
          ...this.view,
          market: tt,
          bells: 0
        })
      }
      receiveBells(tt) {
        tt !== this.view.bells && this.kC({
          ...this.view,
          bells: tt
        })
      }
      receiveHint(tt) {
        const jt = this.view.hint,
          bt = Ut(this.view.nextHintAt, performance.now() + tt.santaHintNextInMs, 1e3),
          dt = bt > this.view.nextHintAt,
          qt = !jt || jt.santaHintContract !== tt.santaHintContract || jt.santaHintDistrict !== tt.santaHintDistrict || jt.santaHintCircleX !== tt.santaHintCircleX || jt.santaHintCircleZ !== tt.santaHintCircleZ,
          Kt = "hunting" === tt.santaHintState && (dt || qt) ? this.view.pulse + 1 : this.view.pulse;
        Kt !== this.view.pulse && (this.targetFreshAt = performance.now()), this.kC({
          ...this.view,
          hint: tt,
          nextHintAt: bt,
          pulse: Kt
        }), this.restartCountdown()
      }
      receiveStatus(tt) {
        var jt, bt;
        const dt = performance.now(),
          qt = Ut(this.view.endsAt, dt + tt.santaStatusMsLeft),
          Kt = tt.santaStatusNaughtyMs > 0 ? Ut(this.view.naughtyEndsAt, dt + tt.santaStatusNaughtyMs) : 0,
          Wt = 0 !== Kt && 0 === this.view.naughtyEndsAt,
          Dt = null !== (jt = tt.santaStatusTreeLitInMs) && void 0 !== jt ? jt : null,
          Qt = null === Dt ? 0 : Ut(this.view.treeLitAt, dt + Dt);
        this.kC({
          ...this.view,
          status: tt,
          endsAt: qt,
          naughtyEndsAt: Kt,
          treeLitAt: Qt,
          shown: tt.santaStatusMsLeft > 0
        }), this.scheduleEnd(qt - dt), Wt ? this.runRing("Naughty", tt.santaStatusNaughtyMs) : 0 === Kt && null !== (bt = this.ring) && void 0 !== bt && bt.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(tt, jt) {
        if (!this.view.shown) return !1;
        const bt = this.wrap.press(tt, jt, this.view.naughtyEndsAt > tt);
        return bt > 0 && this.startWrapRing(Math.max(1, bt - (performance.now() - tt))), bt > 0
      }
      aimAtWrap(tt, jt) {
        const bt = performance.now();
        return this.wrap.turnedAway(bt, tt, jt) && this.endWrapRing(!1), this.wrap.mayTurnAway(bt)
      }
      receiveWrap(tt, jt) {
        const bt = this.wrap.RJ(performance.now(), tt, jt);
        "start" === (null === bt || void 0 === bt ? void 0 : bt.kind) ? this.startWrapRing(bt.ms): "end" === (null === bt || void 0 === bt ? void 0 : bt.kind) && (bt.done && this.ring && !this.ring.classList.contains("Wrapping") && this.runRing("Wrapping", 1), this.endWrapRing(bt.done))
      }
      snowBlink() {
        var tt, jt, bt;
        null === (tt = this.flashAnimation) || void 0 === tt || tt.cancel();
        this.flashAnimation = null !== (jt = null === (bt = this.flash) || void 0 === bt ? void 0 : bt.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== jt ? jt : null
      }
      frame(tt, jt) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: bt,
          hint: dt
        } = this.view;
        if (!this.view.shown || !bt || !jt || !this.arrow || !this.map) return;
        const [qt, Kt] = Rt(bt, jt[0], jt[2]), Wt = Math.min(100, Math.max(0, qt)), Dt = Math.min(100, Math.max(0, Kt)), Qt = Math.min(95, Math.max(5, Wt)), Ct = Math.min(95, Math.max(5, Dt)), Jt = Math.round(180 * function(tt) {
          return tt - ot.e
        }(tt) / Math.PI), Vt = `${Qt.toFixed(1)}% ${Ct.toFixed(1)}% ${Jt}`;
        Vt !== this.drawnArrow && (this.drawnArrow = Vt, this.arrow.style.left = `${Qt.toFixed(1)}%`, this.arrow.style.top = `${Ct.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${Jt}deg)`), this.district.update(bt, Wt, Dt, zt(bt, jt[0], jt[2]), this.map);
        const pt = "hunting" === (null === dt || void 0 === dt ? void 0 : dt.santaHintState) ? dt : null,
          It = null !== pt && function(tt, jt) {
            let [bt, , dt] = jt;
            const {
              santaHintCircleX: qt,
              santaHintCircleZ: Kt,
              santaHintCircleR: Wt
            } = tt;
            return null !== qt && null !== Kt && Wt > 0 && Math.hypot(bt - qt, dt - Kt) <= Wt
          }(pt, jt);
        It !== this.drawnInCircle && (this.drawnInCircle = It, this.map.toggleAttribute("data-in-circle", It))
      }
      dispose() {
        var tt;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(Ht), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (tt = this.flashAnimation) || void 0 === tt || tt.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), document.body.classList.remove(Mt, ct), this.view = mt
      }
      kC(tt) {
        this.view = tt, document.body.classList.toggle(Mt, tt.shown), document.body.classList.toggle(ct, tt.shown && 0 !== tt.naughtyEndsAt), tt.shown && (this.clearFinishEnd(), document.body.classList.add(Ht)), nt.k.kC(St, tt, !0)
      }
      scheduleEnd(tt) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.kC({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(Ht)
          }), 13e3)
        }), tt)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var tt;
        return "hunting" === (null === (tt = this.view.hint) || void 0 === tt ? void 0 : tt.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const tt = this.hintMsLeft();
        this.countdown.run(tt), this.targetGlow.run(tt, this.targetFadeMs()), this.circleFade.run(tt, this.targetFadeMs())
      }
      runRing(tt, jt) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(tt);
        const [bt, dt] = "Wrapping" === tt ? [it, 0] : [0, it], qt = [{
          strokeDashoffset: bt
        }, {
          strokeDashoffset: dt
        }], Kt = this.ringFill.animate(qt, {
          duration: jt,
          fill: "forwards"
        });
        this.ringAnimation = Kt, "Naughty" === tt && (Kt.onfinish = () => {
          this.ringAnimation === Kt && this.stopRing()
        })
      }
      startWrapRing(tt) {
        this.runRing("Wrapping", tt), this.onWrapStart()
      }
      endWrapRing(tt) {
        const jt = this.ring;
        if (null === jt || void 0 === jt || !jt.classList.contains("Wrapping")) return;
        var bt, dt;
        tt ? null === (bt = this.ringAnimation) || void 0 === bt || bt.finish() : null === (dt = this.ringAnimation) || void 0 === dt || dt.pause();
        jt.classList.toggle("Cancelled", !tt);
        const qt = jt.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: tt ? 1.6 : .8
        }], {
          duration: tt ? 350 : 300,
          easing: tt ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = qt, qt.onfinish = () => {
          this.ringEndAnimation === qt && this.stopRing()
        }
      }
      stopRing() {
        var tt, jt, bt;
        null === (tt = this.ringAnimation) || void 0 === tt || tt.cancel(), null === (jt = this.ringEndAnimation) || void 0 === jt || jt.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (bt = this.ring) || void 0 === bt || bt.classList.remove(...st)
      }
    }

    function Ut(tt, jt) {
      return 0 === tt || jt - tt > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? jt : Math.min(tt, jt)
    }
    var Gt = bt(1317);
    const xt = "secretSantaControlsShown",
      ht = (0, Kt.memo)((function(tt) {
        let {
          controller: jt
        } = tt;
        const {
          isTouchScreen: bt
        } = (0, Ct.m)(["isTouchScreen"]), dt = (0, Jt.v)(), {
          t: qt
        } = (0, pt.J)(), Wt = (0, Tt.j)(St, jt.getView()).shown, Dt = (0, It.k)(), [nt] = (0, Kt.useState)((() => {
          var tt;
          return null !== (tt = Vt.f.getItem(xt)) && void 0 !== tt ? tt : 0
        })), [ot, rt] = (0, Kt.useState)(nt >= 2), [it, Rt] = (0, Kt.useState)(!1), zt = (0, Kt.useRef)(!1), lt = !ot && it && Wt && (!bt || dt);
        return (0, Kt.useEffect)((() => {
          if (!Wt || it || ot) return;
          const tt = setTimeout((() => {
            Rt(!0)
          }), 15500);
          return () => {
            clearTimeout(tt)
          }
        }), [Wt, it, ot]), (0, Kt.useEffect)((() => {
          !lt || Dt || zt.current || (zt.current = !0, Vt.f.setItem(xt, nt + 1))
        }), [lt, Dt, nt]), (0, It.l)(lt ? "secretSanta" : null, Dt, (() => {
          rt(!0)
        })), lt ? (0, Gt.jsxs)("div", {
          className: Qt()("ControlsTutorialDiv", {
            Covered: Dt
          }),
          children: [(0, Gt.jsx)(It.h, {}), (0, Gt.jsx)(It.e, {
            header: "Jump",
            noaAction: "jump"
          }), (0, Gt.jsx)(It.e, {
            header: qt("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), dt && (0, Gt.jsx)(It.e, {
            header: qt("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var Zt = bt(38134),
      Pt = bt(4656),
      ut = bt(38187),
      gt = bt(1122),
      Xt = bt(1434),
      Et = bt(38140);
    const Ft = (0, Kt.memo)((function(tt) {
      let {
        controller: jt,
        naughtyEndsAt: bt
      } = tt;
      return (0, Gt.jsxs)("div", {
        ref: jt.bindRing,
        className: "SecretSantaRing",
        children: [(0, Gt.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, Gt.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, Gt.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: it,
              strokeDashoffset: it
            }
          })]
        }), bt > 0 && (0, Gt.jsx)(yt, {
          endsAt: bt
        })]
      })
    }));

    function yt(tt) {
      let {
        endsAt: jt
      } = tt;
      const {
        t: bt
      } = (0, pt.J)(), dt = (0, Et.h)(jt);
      return dt <= 0 ? null : (0, Gt.jsxs)("div", {
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, Gt.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, Gt.jsx)(Xt.d, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", bt("secretSantaHud:naughty")]
        }), (0, Gt.jsx)("span", {
          children: bt("secretSantaHud:naughtyWait", {
            seconds: dt
          })
        })]
      })
    }
    const Lt = "user-magnifying-glass",
      kt = "tree-christmas",
      ft = {
        gingerbreadLane: "gingerbread-man",
        toyRow: "teddy-bear",
        iceRink: "ice-skate",
        carousel: "horse-saddle",
        greatTree: "tree-christmas",
        cocoaCorner: "mug-hot",
        lanternWalk: "lamp-street",
        marketGate: "archway",
        santasGrotto: "hat-santa"
      };

    function wt(tt) {
      return tt && ft[tt] || "snowflake"
    }
    const At = "SecretSantaDistrictBanner",
      tj = {
        animationDuration: "2200ms"
      },
      jj = (0, Kt.memo)((function(tt) {
        let {
          controller: jt
        } = tt;
        const {
          t: bt
        } = (0, pt.J)(), dt = (0, Tt.j)(lt, jt.district.getBanner());
        return dt ? (0, Gt.jsxs)("div", {
          className: Qt()(At, `District-${dt.key}`),
          style: tj,
          children: [(0, Gt.jsx)("span", {
            className: "SecretSantaDistrictBannerIcon",
            children: (0, Gt.jsx)(Xt.d, {
              name: wt(dt.key)
            })
          }), bt(`secretSantaHud:district_${dt.key}`)]
        }, dt.seq) : null
      }));
    var bj = bt(2098),
      dj = bt(1290);
    const qj = "\x01",
      Kj = "\x02";

    function Wj(tt) {
      let {
        scarf: jt,
        className: bt
      } = tt;
      const {
        t: dt
      } = (0, pt.J)();
      return (0, Gt.jsxs)("span", {
        className: Qt()("SecretSantaScarf", `Scarf-${jt}`, bt),
        children: [(0, Gt.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), dt(`secretSantaHud:scarfName_${jt}`)]
      })
    }
    const Dj = {
      santa: "hat-santa",
      elf: "hat-wizard",
      bobble: "hat-winter",
      antlers: "deer"
    };

    function aj(tt) {
      let {
        hat: jt,
        className: bt
      } = tt;
      const {
        t: dt
      } = (0, pt.J)();
      return (0, Gt.jsxs)("span", {
        className: Qt()("SecretSantaHat", `Hat-${jt}`, bt),
        children: [(0, Gt.jsx)(Xt.d, {
          name: Dj[jt]
        }), " ", dt(`secretSantaHud:hatName_${jt}`)]
      })
    }

    function Qj(tt) {
      let {
        scarf: jt,
        hat: bt
      } = tt;
      const {
        t: dt
      } = (0, pt.J)();
      return (0, Gt.jsx)(Gt.Fragment, {
        children: Cj(dt("secretSantaHud:lookName", {
          scarf: qj,
          hat: Kj
        }), (0, Gt.jsx)(Wj, {
          scarf: jt
        }), (0, Gt.jsx)(aj, {
          hat: bt
        }))
      })
    }

    function Cj(tt) {
      for (var jt = arguments.length, bt = new Array(jt > 1 ? jt - 1 : 0), dt = 1; dt < jt; dt++) bt[dt - 1] = arguments[dt];
      const qt = [];
      return tt.split(qj).forEach(((tt, jt) => {
        jt > 0 && qt.push(bt[0]), tt.split(Kj).forEach(((tt, jt) => {
          jt > 0 && qt.push(bt[1]), qt.push(tt)
        }))
      })), qt.map(((tt, jt) => (0, Gt.jsx)(Kt.Fragment, {
        children: tt
      }, jt)))
    }
    const Jj = {
        circle: {
          icon: Lt,
          text: "secretSantaHud:circleNote"
        },
        lit: {
          icon: kt,
          text: "secretSantaHud:targetLit"
        }
      },
      Vj = (0, Kt.memo)((function(tt) {
        var jt, bt, dt;
        let {
          controller: qt,
          market: Wt,
          hint: Dt,
          nextHintAt: Ct,
          pulse: Jt
        } = tt;
        const {
          t: Vt
        } = (0, pt.J)(), It = (0, bj.g)("hiddenPlayerNames"), Tt = null !== (jt = null === Dt || void 0 === Dt ? void 0 : Dt.santaHintState) && void 0 !== jt ? jt : "none", nt = null !== (bt = null === Dt || void 0 === Dt ? void 0 : Dt.santaHintTargetName) && void 0 !== bt ? bt : null, ot = null !== nt && (0, Gt.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, dj.g)(nt, It)
        }), rt = "hunting" === Tt && null !== Dt, it = rt && !0 === Dt.santaHintTreeLit, Rt = function(tt, jt) {
          const [bt, dt] = (0, Kt.useState)(null);
          jt && (null === bt || void 0 === bt ? void 0 : bt.contract) !== tt && dt({
            contract: tt,
            until: performance.now() + 8e3
          });
          const qt = (null === bt || void 0 === bt ? void 0 : bt.contract) === tt ? bt.until : 0,
            Wt = (0, Et.h)(qt);
          0 !== qt && 0 === Wt && dt({
            contract: tt,
            until: 0
          });
          return jt && Wt > 0
        }(null !== (dt = null === Dt || void 0 === Dt ? void 0 : Dt.santaHintContract) && void 0 !== dt ? dt : 0, rt && Dt.santaHintCircleR > 0 && !it);
        let zt, lt = `${Tt}-${null!==nt&&void 0!==nt?nt:""}`;
        if (Dt && "none" !== Tt && ot)
          if ("lost" === Tt) zt = (0, Gt.jsxs)(Gt.Fragment, {
            children: [(0, Gt.jsx)(Xt.d, {
              name: "snowflake",
              className: "SecretSantaLostLineIcon"
            }), " ", Cj(Vt("secretSantaHud:lostLine", {
              name: qj
            }), ot)]
          });
          else if (null !== Dt.santaHintScarf) {
          var Bt, Yt;
          lt += `-scarf-${Dt.santaHintScarf}-${null!==(Bt=Dt.santaHintHat)&&void 0!==Bt?Bt:""}`, zt = Cj(Vt("secretSantaHud:lookingFor", {
            name: qj,
            clue: Kj
          }), ot, (0, Gt.jsx)(Ij, {
            scarf: Dt.santaHintScarf,
            hat: null !== (Yt = Dt.santaHintHat) && void 0 !== Yt ? Yt : null
          }))
        } else {
          const tt = null === Wt || void 0 === Wt ? void 0 : Wt.santaMarketDistricts[Dt.santaHintDistrict];
          lt += `-district-${null!==tt&&void 0!==tt?tt:"?"}`, zt = Cj(Vt("secretSantaHud:findIn", {
            name: qj,
            district: Kj
          }), ot, (0, Gt.jsxs)("span", {
            className: Qt()("SecretSantaClueChip", "SecretSantaDistrictName", void 0 !== tt && `District-${tt}`),
            children: [(0, Gt.jsx)(Xt.d, {
              name: wt(tt)
            }), " ", void 0 !== tt ? Vt(`secretSantaHud:district_${tt}`) : "?"]
          }))
        } else zt = Vt("secretSantaHud:finding");
        const [Nt, vt] = (0, Kt.useState)({
          key: lt,
          pulse: Jt
        });
        Nt.key !== lt && vt({
          key: lt,
          pulse: Jt
        });
        const Ot = Nt.key === lt && Jt !== Nt.pulse;
        return (0, Gt.jsxs)("div", {
          className: Qt()("SecretSantaTarget", `State-${Tt}`),
          children: [zt, "hunting" === Tt && (0, Gt.jsxs)(Gt.Fragment, {
            children: [(0, Gt.jsx)(pj, {
              controller: qt,
              nextHintAt: Ct,
              note: it ? "lit" : Rt ? "circle" : null
            }), Ot && (0, Gt.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, Jt)]
          })]
        }, lt)
      }));

    function pj(tt) {
      let {
        controller: jt,
        nextHintAt: bt,
        note: dt
      } = tt;
      const {
        t: qt
      } = (0, pt.J)(), Wt = (0, Et.h)(bt), [Dt, Qt] = (0, Kt.useState)(null), [Ct, Jt] = (0, Kt.useState)(null);
      (0, Kt.useLayoutEffect)((() => {
        if (!Dt) return;
        const tt = () => {
          const tt = Dt.offsetWidth,
            jt = Dt.offsetHeight;
          Jt((bt => bt && bt.width === tt && bt.height === jt ? bt : {
            width: tt,
            height: jt
          }))
        };
        tt();
        const jt = new ResizeObserver(tt);
        return jt.observe(Dt), () => {
          jt.disconnect()
        }
      }), [Dt]);
      return (0, Gt.jsxs)(Gt.Fragment, {
        children: [(0, Gt.jsx)("div", {
          ref: Qt,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: Ct && Ct.width > 8 && Ct.height > 8 && (0, Gt.jsx)("svg", {
            viewBox: `0 0 ${Ct.width} ${Ct.height}`,
            children: (0, Gt.jsx)("path", {
              ref: jt.bindCountdown,
              d: `M${Ct.width/2} 2H${Ct.width-2}V${Ct.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === dt ? (0, Gt.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, Gt.jsx)(Xt.d, {
            name: "arrows-rotate"
          }), " ", qt("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, Wt)
          })]
        }) : (0, Gt.jsx)(Tj, {
          kind: dt
        }, dt)]
      })
    }

    function Ij(tt) {
      let {
        scarf: jt,
        hat: bt
      } = tt;
      return (0, Gt.jsxs)(Gt.Fragment, {
        children: [(0, Gt.jsx)(Wj, {
          scarf: jt,
          className: "SecretSantaClueChip"
        }), null !== bt && (0, Gt.jsxs)(Gt.Fragment, {
          children: [(0, Gt.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, Gt.jsx)(aj, {
            hat: bt,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function Tj(tt) {
      let {
        kind: jt
      } = tt;
      const {
        t: bt
      } = (0, pt.J)(), {
        icon: dt,
        text: qt
      } = Jj[jt];
      return (0, Gt.jsxs)("div", {
        className: Qt()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${jt}`),
        children: [(0, Gt.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, Gt.jsx)(Xt.d, {
            name: dt
          })
        }), " ", bt(qt)]
      })
    }

    function nj(tt) {
      let {
        litAt: jt,
        hunters: bt
      } = tt;
      const {
        t: dt
      } = (0, pt.J)(), qt = (0, Et.h)(jt);
      return (0, Gt.jsxs)("span", {
        className: Qt()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: qt <= 0
        }),
        children: [(0, Gt.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, Gt.jsx)(Xt.d, {
            name: kt
          })
        }), " ", qt > 0 ? dt("secretSantaHud:treeLightsOn", {
          seconds: qt
        }) : dt(bt > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function oj(tt) {
      let {
        on: jt
      } = tt;
      return (0, Gt.jsx)("span", {
        className: Qt()("SecretSantaTreeLightString", {
          On: jt
        }),
        "aria-hidden": "true"
      })
    }
    const rj = (0, Kt.memo)((function(tt) {
      var jt, bt;
      let {
        controller: dt,
        market: Kt,
        hint: Wt,
        pulse: Dt,
        treeLightsOn: Ct
      } = tt;
      const {
        t: Jt
      } = (0, pt.J)(), Vt = null !== (jt = null === Wt || void 0 === Wt ? void 0 : Wt.santaHintState) && void 0 !== jt ? jt : "none", It = "hunting" === Vt && Wt ? Wt.santaHintDistrict : -1, Tt = null !== (bt = null === Kt || void 0 === Kt ? void 0 : Kt.santaMarketDistricts) && void 0 !== bt ? bt : qt, nt = "hunting" === Vt && Kt && Wt ? function(tt, jt) {
        const {
          santaHintCircleX: bt,
          santaHintCircleZ: dt,
          santaHintCircleR: qt,
          santaHintContract: Kt
        } = jt;
        if (null === bt || null === dt || qt <= 0) return null;
        const [Wt, Dt] = Rt(tt, bt, dt), Qt = 200 * qt / tt.santaMarketSize, Ct = ij(Wt), Jt = Math.sqrt(Math.max(0, (Qt / 2) ** 2 - (Ct - Wt) ** 2)), Vt = ij(Dt - Jt >= 9 ? Dt - Jt : Dt + Jt);
        return {
          left: Wt,
          top: Dt,
          size: Qt,
          contract: Kt,
          badgeLeft: Ct,
          badgeTop: Vt
        }
      }(Kt, Wt) : null;
      return (0, Gt.jsxs)("div", {
        ref: dt.bindMap,
        className: Qt()("SecretSantaMinimap", `State-${Vt}`, {
          WithCircle: null !== nt
        }),
        children: [(0, Gt.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAE4AAABOCAYAAACOqiAdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAACAASURBVHictZx5XJTV9/jfAzOAwKCmKeASZBjuioqofbSEQBFZRDQR17TcklKzj2buS7lUVGqmWeaWogKCbEIu5YZK7qamgMKgmBujCAwwvz8enofnmRnQvr/v97xe87rz3Oeeu5x77rnnnnPuo8opLDZiAm7OWr72eIXQ3y/i5qylXa8uXDr2Jz0G9mVxwV0+a9aUw1+0pO8nt+jsnc/ZrOYMv5Yrle8xsC+dvfNps7XCLC88TmMR3171MSXGlbXWb6/6mNn5My2+M8VxcrzKhpjrijFptVr0er3pUAG4dvUyrV9va/FdbaAyGo3GgMBgKSN0cATxe2OJjBpDSclT4vfGorGxwVBejsbGRoEcMTSS2F3bpWdDeTmAopylvLogYmgkgKLeF3lfW18sgTjGFwHTsqGDI7C3dxAIl3tHz4rlC+usYNbs+VIZ+X9L5YDn1vdvobY26+rLv6n3Reu5cf0a6zdtEwg3OXomN65fIy15n1nB2N27iRgypNaKJkfPfO4gTPMtlbtx/RrpKYkYjUYCwk+Qtkec5dUEhJ8gfW9PJk2b8dy6/69AbKdHj16s+G6xknDz7vyNR9phqfDOYm+sUmfy8MjPvPddMk2O36aoZwvp/dFQFZ2CUzFG9EIVe8xievCPU/gOCkFVZgBgSNh6dm4bzLARe/l6VU++W7eRuddOszdsHI2cbLCydbK4jP6+0YDu3a2lsvv2VUr17Nw2GKuGrgBkJiZw5tQJvv/ua/6+cYNxWUUsbVFJ46pjL0ykJo2dCDvXiU3eTRiXVcQm7yasjlkLwK28XJp1+RO1HMGUaMOcsohll1DZ8duk2t6j/8teFN27x+6AHCZne5PzcAgqQDU6BKOtRkp5bwj8sBtcNABCHrBz22Cs7V8mNnkqhQX5PHxwnzy/xqxf+x0uzSfh7Z1DK4/WZjMdPNCdpctWkTfajSdP9OyO+wijrYbdce8zJGw9sclTUZUZ8PMPxFBejtFoJOdhKcvbV+FpnckXj8NemHCPr+QT1+kcjxuO5ucAV8aknaWd7H14nAYrS4gi0eRQ1LMFXl5epKalsTsghyFp7gCk7onFvaEdbs5a3LPukjzjXdxP38O9oR2vfhIlcVtmYgIAw0bslYioKhe4cMqvhRJRTUFchl9+c5KysmdE776neG+01Uh4GenJGG01GNVq+hdBYUF+NdF8qe/S/IV/Lbv6MOfK69S/sxmATd5NpPYM5eX4n/1LyXEAc2Lbs3HyXRYP64YKFQCFj0r4YWqgVGZu9imK7gkDMKrV5N6p3uY7vUSXGQvJdW0Ad/S4OWvNJ6V6kKoyA87u7oQMHU6bmEVciV7CsBF78fa2NJWQnrKAtCMDaBOzCLvwiBrilxkYNmIvsclT8R0UIk1QahM4VgRF/xRTv2Vzi3VeTI5j+6ThLMsrNXtX37U5Rf+cwtYZxmUVKTgu945eyXGFhYV88MYBdnzVl5f6jKVhnzE07DMGlwb20v+GfcYwcvXLFBYWWuyMi6t5J00HKYcBIWH8NWUOA0LC2LltsLQrm8KwEXsZEBLGleh5OLu7K+qWT4bvoBAunMmifxG4NGvOT5q6l2iIoc7XqMoMbPJuIvVLY2PDwMF9zDkOoK3vt7ic0VHY1ZU/fv8dgMffv8LAbS0BeINMXEqWAb/W3Wp1wxnpyVw8f5bYhFd4yaU37g3tADupzKTxIwEIGF8EFLF+Tc1OeSsvF4P1TF5yMeLe0I7JY4abtSHiRYTk4TsohA5dvUm9eRKVW1vqu1jmtmuH09nw7nAin9N/o62GcYeK2Pzmy8yaPZ+pE8fyRkBxDeFCB0fgUrKMQvs5ABR2dSVnxBCYGA3AwG0t2fdkIMGO+4X39nNocu4xDja21NuRTuWwnljvPK5ISXtAxt0T+A4K4eL5s+z+uR16vV5a2o0chLbvPxU0+90/t0Or1TI5eqZCzXhRvJyHnc0GTVnNs7g0QwyQMEpQ+hOAEFc7EjRYXLJUyzi5ynM2q3nNUo3fGysRTQT3bbsBmLvzFIBENAk61ceoUVP8rITYxVNwsrNHq9VK6fUzR5gw+h2puH9oHKHDExXP/qFxiueA8BNQvSnMmj2fiKGR/wpPhByfHhQW5DOxZLOU1z4wjMh1O3DYuIPIdcIvxID0XBuMyypSPC8uuFvDca08WjPrv3MJfskNqze7YzizF3WPoagcXmLdxi0YzuxF03UwRrUaVUUFRrWaY1nn6B8eQcrTOKLbFrO55BnG1IPQGEg9yNP6xRiNRolT0uPD0Ov1lAOFunyC6+/Gyc4WEOTQT2u82bfqY449+IZ+jtOxCe/D445uHN/ZFF35vFrx0uPD0Gq1bPxlJ76DQgDoXwTzEDYHWtYMun1gjcy7mBxnlmcKooxbfbwm77NmTZUybv2mbVSW3CPtyEmmBRST6xOE0VZDSkIc0wKKyekbIVVmtNUIaTXuN2lODFoWKL0DSP5gFjTzJaP4PTr36Il/aByVFc/YtTMSF9fm7L7bD4CB1XWMnZKFvcOHqCui0fSNYGxeLORVsjW8C5BYK55/aBxODVrz/Ublrno8/zmSH4QlWsd7UcbJd9XDX7RU7qorli9EFXtMIoRIHPFZXpk8BZi27lWzPHq+DiDocoYK0uPDiN8xSHp9KPVdDqW+Kz2nx4eRuc+XVh6tuXDhHK08WqOxsSEzKfK5eGl7fKS2qOY4F9fmXCrprliuchCXrik8Lsznk/qZPHQIAhM9DqDvJ7dqOO5WXi5J8bvhwG0mv92C0m7J2DW0gwP3hJ1szGlyHqLgKFWZgcO/HWDymOGsGL+dWRvt4MBteLsFHLjNlClT4EAwmYkJqOvVU3Ac1cJdDiLnyHdVMf9F8MRdFSCtqQoKi/Hy9uFgFgy2/1Yq36SxE9/bj5aI97gwn7GGOMX7vyp9cXEXdmRTPa6zdz7q+A6toV8wEUMj0ev1qP++SF6Lp+z7+hGTvqp5To+5yaBl1CxRW43w06jR6XR0Pn1dwq/waSDhtfFvQ05hcXWTB1k27wgpSfYY1TVSQpSZ70VVsidhFSuWuymtLHn7uHa1AcmpTmY4qooK3ouq5NylBEDYVW2srGj74VJpgrt26orunxq15OEzA8OdkSbf+Hpz7uQEYbTRoCo38PAZuLo2lcSQqYw7m9Ucle+IQcbWjVpz4/o1tsfWWEd0ugJcXZtJz40cIOehcrtWlRlITk1iWMRw9Ho9Wq35SaGRg6BpH/r9IDt+bYLRaCR9b0+zcoC0M7ZqvlvKE/W4F8Fbv0bgC6OthqqHOqztX1aKDpQrpi4QRZTRViOcVY/vlvrztGIM6oytHkyOFvQ4uYVUq3VSPDdy0JotUxHEcpYsrI0ctGSkJ6OuV+9f6HG7FXW8uB5XSmZiAr6DQhiXJSitpoT6nxBSznGG8nIOJgdh5RclmJhFU07TuD8ofVTA/unjaOQgPIsdlYO4VEWoC0+UO/8Tfezf4InWkSMpyRx+x4eJVlrcnLVMMtjh3tBOkcrhcEa62Xs3Zy0TrbS4N7RjiuOrivK5d/RY9fa9ocisiHqDVw7m4PnuRH55fxwVUW+g3vqHRCwRVGUGBdfVhSeCfFcV9bGopjUE+WmNN74Nl6J7MAXP8hvMPZ2Jv0slx3ceqxNP3FXlk6nX6ym+kGsxNVbBpinBbJoSzI/TwzmycWmd5eUQOrhaJfMdMci4cdU2UpLiGRAUqihUqMuXDu1uzlpJxsnXf0pCHIH9g56LdzgjnfXfP1LsjuHhPwKwZ8+7aLVagoJ/wd6hGeqKGEV9D58KGltdeIIe11kyZC75/CtqA3ElvDUskIM7k0k/fJKu3XrUWV50L4imc3XG1n2IFmBTwlmydMhBznF14WUmJnDx/FnS4+dIJweq9TFk6oV4ApgcnSLh3srLJXNn5Avh5TwsxXdQCOVVVbV6tAAcHbR079Od80f68J9wfx4U3mP/3iO1lm/koDUzz0sKsMbGhno70rGp0ltMAYw/7KbqoY6qzQlUltyjanMC9Yylz8WrTcbdf6rUyV5Uxj0P78IZwQgbeem+Qu5GXrovcdu+Xb/Rsc8RMvaks2j2yueWNwXFkcvJzp4KrRa1hRRA9d4QfktMwFeWWqUk42RXr268MgMfzpzD16uW0blHT75YOo8OXWsslhfOZNGxkxcnfhtd7axB5qzZjW9wJr8l+vHF0r8AJFyRQD262AFXJD1u1qLlJCfEEQXExGfRsV8wW/YkEQXMis+iQ1dvbt/4m4F9g0lKO4SLuxspSfF0OpfNwU5eqPwHs3VnPFFqNVtuC+2orKwVhJOcNVQviyEjRqEyVGDUKE11Z08eJ/pTQSnNTEzAzz9QEsRHUpLNysvx2nfsLJnQRQU6Iz1Z4kQRUvfE1urvfLVVKz75dJHUpqh2mPZFDuK51bSdunDFvIz0ZAlXzAN4f9yIGveg3K86a/Z8xemgtoZMG33ec20DMq27Nh/nxwuWSGVN65G3I9+4xDGI5SwRUT4+07HK05UL5oIlv2qPHr2wjulE1PGP2NrzK7O0dMppiw2bEti0g7UpmKb5YseeB7Nmz7fIrXKuMOWg2ghmCSxNjiXCSesrdtd2epZoKD37mLySy4oU4NLnj5gRs4XVvavT6JFm6fC5G6n0/IWeXhuBYfiNGMQ7AVHSzPXo+xa7ZkcBYKuxRnvyOlcDhJ3cq2t3xQBNBywOYEX1ABIP/ZeOpR5SXc6+YyTuKq+qYvKY08Bq/ty2iOnrEln1Tlemr0vky0mD6kz/3LaIt97ozpeTBtE2eDJTptwEhpkRWOGQlp9V5SCeU+XLQKpAxjmFBflMmRbF2lU/4eXVBoAtMuNidtYJhvR/i/PX8sFGw7ovV5gRzRLBTN9lnxEs0pOmfkT2qZOMGRHOzQfPpP6tX/M1wWFDcNQ60cGjGevGeTNpU5aUzhjYhtX7r0hjMH0vTztP3UxPrzZSxILFEIj1m7ZZJJxc+ZUTzJSIIvEKC/IBaHH/Y14e8LuCY8aNa8WmTTdYuWCuRDBM5J0pweQglz3ZZ07x8YIlxHR+jeizfyv6oCo3MGr8EE78fkmBf+i3DMIH+QEwwdeTDZnCTm1qqqKaYY5nX+HDzybS9bXuCsKZOaSddUGsfTOW/dPHse3tQzjrghSEQsZlcoEsvndp1hwvbx+6durKjiXjFQIcIPRKPYloIlHk3JSZmCARR8yX/+QE9uranZUL5nJ7gK0C37VxUyqfPeCjaXMpe6xj2dA2lD3WMeGtloQP8mNKQDsm+Hpio7ZmdN/WEpHEcmK6dmx3jDYaPJ+Yu0IlGbd+0zbeHzcCzXlPApfUQ1URzEv9HrHp/ERU2VvoHx4hIckJZkpA+W42I2YLhm4ZChxRpsmJBdDiNQ8CenmZdXD8qBr5Iud6OW5T2zApz3dQCEZgx6L36D5+OVqtVpCn1SavGzdvAmCjFvQyRzsNE3w9Wfrr79LyFcurVCpcmjVn3k+pWNu/rNjpJY5bsXwhDo6O7C/4gQEhYfQPj6B/eIT0PyUhDvdbZbg3/JSj/QuEsIe7Vbg3/NSMoGK6OnqkxYF6de2uWIpbvv+OgF5e6HQ6egzsS7eAN/CLCgZm8NawQP4T7o9er8e9oZ2CG5HJRz//QPz8A6V6p6+rOWmI4OnqxLGjR3lv5Q7WpF1iTZqwjDdk/kVaairv9HQjLi7ODO/LSYNqP3IBOLu4MtRtlqKASLDJXQLRvfyUVZ0CuVOaK7zsVJ+lHd7EveGnuN8qU+CpygzMiNmiWOIrF8zl4wVLJIIBXLtymXmzZ9Klnw/BY4di7+iAtoETZc9KeWvYFaw1an7f04GwiZH0GNhX4kC5PPTq2p0VyxeSkZ6Mn7/gMPpy0iAsQWhoKAvHB3Hu/HnOnT/PmrRLDPZuSWhoKK82dcTPz88MR5wEeZSBVcc+3RWFVv9wlG96b0Zz2o9vem/G+uYiSq2nonv5Ka6urrz/hzdlVSXo9XqWdkikvqYxev0CAAVe2lpvWvgflbjPVK0A0BXcJqCXF3/9JQhoa7U11mpr8q/n8fueDhzcKezMflHXydjWGm0DJ4nzTOtSTHZSPGvTL7Pn8w8sEs/T1Ynz586xcHwQW7ZswdPVyWI5gKqHOsUkREaN4e1AH6xSKysUBZcl+VD29nWWJflw2W0/7y8KZOnQgWwfcAWdTifIDCvB4Vxf05jRh9sL8bWvWvHVjnck/L2nPTAajaxcMFf6YUG26XQ6hr4nLGl7RweKbt9h0cjGlF6scQKXPSvFL+o6qFQEjgmX8k134uwzp1ixfCHxe2MxGo20eCOCIcNGWCRIaGgonq5OhIaGWnyv1WrZ/6Alq2PWYvQcIHFb7K7trKmqxGqUewsFgpwdQwdHUPTT2yy+/A6PDffYPuAKer1e4jiJaHo9m/tehE6LFHVt7XHDYr1yKC4WHDnlpWXcL7xHPa09C3c8wM6xRs2xrVdjsVXLnDzyXda0jXXjBENAK4/WnMeT4SPH8vrQRQwfOZbzeLI38YDZszwNCh1Cy1fcpPrkMu6zZk1RGY3TjZOjVWYDmjV7Pu+PG8FPG7+XiKPVaikoKMDTbQ3f9YrkseEfbK3sKasqwdbKHmc7N475rINqfSdt+RYmb1qsqFdUQzITE2jxmgcld/NYu7kBubemcj27f03B3Ifg7AB2QtC134hrZPzoht/4PDK27lP4F0SdToQb16+R9t5TJh/sIo3lfyvctUePXgzrGFfjcxBnyzT4eZ3fEb7pdUhKtw0+y6zOXWjabxbTjr3JzHO+Uhp1spXFCZCDfHmdPPwbAP8Uzwag9GIRRScKKDpRIDz//UixZHlSs9GY6nT/W1DbyhDfxe7aTt9PbtX4HERCya0kAB9sigdgUkYfph17k1knB/Lhb/05lTQWgFWdMvmm1yGh5nOPlS11qv/cmW7Tpg2zBtkC0GFUNr0nX6D35Av8/fdj7No34fuwI3h4pYJKxVtTbvHo3oMXo0BopvT3RbnteURbsXwhEUMj6eydj9XRzFYWkcXGnPKmEB7rIS3Tb3odqt4YXkar1RKZ0gZbK3s+a/trnTJOBDmn9OjbDycnJxzsBbnl2EDLopGNAWjuLBhBd7R2Y1ZJCRgF97B1teJaF5eFDo6QZNy/IdaK5QtrJbKYH7truxDm5aiKUSDH9NvOnKAT2B7w4MePHjBkxlbczt2joKCAPRHXKa18il6vp7TyKTqdDldXVyJT2rD48inWz0vG9oAHc4JOoDnvwsis1/h4wRLph4WlqtVqce6yHIAnj/RcP/kIGzsbOozKxsMrlWf6EiacDUL/qBj9o2LiNuyQJsASEcSxTP7pFDOiJ6P6K6XOdOVonxcqJwd71ceo47e418TwAjNitlDRIYXo38BgO5rAJYIm7VaxlMeGt/jslHD0srN2YPuAK0SmwEu/3wDPefh/tJSAyQYqiOTbCxroUPtMZyYmMHLiVGbNmc2KZYuwsbOhvLScLdcE9cjGzgZrtZpv3m9El8Aawe/q6sqi5asYOXGqxXqNthr6h0fwXVkxVg1dmfnrGQCz9OPNJzDaahT5qjKDWbl+09fwWqtW0h0L0SGtMJ3Pmj2fmH7bmXZUCEgRz5wpCQLxxnVLpvjUCCoCOrLO7wgfbIqnSb31rP1TMDMH9g9SnFvVFwZg6JahEODy04OYn5IQx8jwIK5cucKoqe9SWVGFYwMt9bQOPHkoqCu7ftiCp6cnaceyad2mrVmdouVa5MQ/ty1i4g8H2TLzHVzsHvPUqglRXwhXD/RlzxT5I74WxvekuNgsX1Vm4NQfaXR/I0DhHpRM51Sv4zlBJ6SDuSmIBEQW9EJ1ADQmtjnR9nbzwbManDKDJCtE4okELK+qYmR4kOAILi7myhXhwN2mTRucnJxwdXUl7Vg2t/++btGkbWpar3qow6qhK0/+uY++7BlarROOTk5SP5JTkyjLXMVHW85YtMO9MT9JKr/qna4YPQeAJQuwOKDV0SOZdtTctK0qM0gEwsQel7onVgiArhrKlp6r0b/2KU5/L8eY/zY0tJOMoEZbDXfL4sysGeJgj124LNV/4S9hY7Fv+go8KOFC7h1at2lL6zY1t/xE7no9LR5kE0H1wXzmr2cEgjVupHhntNXgYGNLvr4MvV7P7QclihTA0clJ6vP0dYmsjlkr6baYerkAieNMDZV1BaeYevMtefJF/H092xNy6E9WLF+o4BJTYW9q0JTny7nt4wVLmDm7HasXnFWYtEyjlUzHk5IQx7AI8wh2TCzeRluNRY5TWEee6PXcbrQB94af4uasZfyMSAXRRINlbR58EUw9+WL57KwTfHj1BkZbDR8vWMLKBXMljV9u1JQbMMVnOWdmnzklES076wR7198088x9OWkQun/ucicnRxrPyCnhkoGA6vgSSz/TMVsyUZlZgCfPHMvx7PGUAfu3JaI57UdMv+1Sqr4wQHoWrSEH5h3nx377sb82wCzd0uO6NJjWnm0Z6+/NpinBbPswjLtlgsxcuWCugvMsWYCp5j5RprVM2cumKcGc3byMiQN7kZmYoNgcpq9LZP2UQMV4tqzZw3/C/QUOevpA4q7Vo7uxf/o4fpjYU/LcV5bcY9U7XaksuWfRRGW2VKMmTCRxp6ArBYcN4dLF82b+UdNleyQlmfzlGmZsXsXq0TMV6e5Jm+id2kxy3+nLajYLRycnMwfM80C+qSTtEvr5Zv+BkiCX9y8zMYF27Tuiu3cXANeXm/LHkYMMGT1O2pAunMlSRBVQHSEgd34j29jMnDXyjpkGEIp+TLmX21RzP5yRrpyR6mgAMQJAXK5yXJGz5AOVE1B+OBeNA6bmedP+yf25omGTWmS1vH2xzPP8qrfyculy9rjlK0m1eb9NPfVysPiuwiCFTcgj2E3rFcMN/PwDJcKZWjRMiYYF16GffyBGmUwV+yTKZTkh5XXK+4AJx1o62qW3e81cxpkSTGwoMzGBjPRkRaeQCfO6CCPWWRvRxTrknTc9M5pymukOL+IfSUnmSXAv3Jy1PAnuhXtDO+nZ57slZn0Qr2rKNyA50Swd7Q5/0VK5VMXr3SEtW5oVBki4dYuvX29F+LfOLBl3k6kujagyQsdTFyyWp0q4L5XzeJfEEeoLA4jeU0hMuIvFtKltmEX72ZygE3XirVouOF5ili7kjdTdBBzPJq2nlyK9/KYPB9pbHltdoLW346qNYAy5lZfLPcM982il3MOZXHr0SEG8iqoq9ufnE9KyJV+dvQrVG8IwzxiKn1RS0loIBHTWBZE0Ske3jGy0Wi0He3jgaW+H475j0iymHJvDquWXzDgIQHPaj4oOKVLgDTLOu1sWJxHHFDSn/UgtFPwLdUVjNnKAn2P3MWbIPuaEneD1oYsYPTyZOWEn6DvrFxrmvk8jn51meDsWTkHXoJ1EI8XVcvFKoa21Ne0aNCDh1i1CWraUiObn6kqvtztiG9ST3R3dmBZQzIq1TvTOvkGz6hWWNEpH0C+u3KmuM+gXV+w61yfncU10U3+XbzGYRBNRrZBOGXsUo1HL2v9eZv83AreujTkIhYGoXG+yarlyQCJ+9J5CVi8QREdd0ZiNHLT09fMn7Xhzhq9ciFbrRNpxN4bHLEOvL8bt7WT0ej1/BgcAEHA8W7rQLELE0EjWbrPAcYV/CEZJe7UatUowqTuo1aitrKioqiJw8QqpEv8mQqyu2usAABXZb5O2tQUDv9yk4DiHtFOScBY5DgtyK/2rLuw97WHxuyCPK7L49ZfrZgSnmuPE005yahKB/YNo5ADbunWksms3mp4/S8BxYRWkHcsmoNcGPn/nBF2m/Sj9H/hFGs+ODnwhjpuWexHV1javGo++HWZGOCeNhqcVFcyf0J4N225KlYhL9XBGOo4LZ1BSWUWfg2cp1OWTvWoeAVG3UXsdQKvV4nC1L3ad67Nx6whpo5APEpPYk5mz20nnWFOYE3SCig41scGmePLJSE5N4tSnH9F96VcKY8SxX1bh2aIJ/xQ/RVvPDluNteJ/maGSMkOFWdtO9rYS4Xr06MXabTGof/JqR2uTghVVVRy6c4c3nZ2Z98MFsu/fJ6BZM/r176Jcqj6e9M4WDuMurs0JiLrN2Vn3EY0rSaN0eNo/wDetZndNOVbIew6XebOXF7bV7YmhDTHhLixLqumH/GMq0Qs6s6pbzc4tJ3xMuAupshgVGysr5v5+TPqkhli+c7caH7Kq3IDRRvlRBfFZDqpyA2kRAyBIIFzsru3irlrj5bqVl8vtI79x/uFDOjZsiNpK0FbKKiu59OgRA5s3VyxVq+XCxeD+h88DcNrPS5BxrkkKjst5vEvCubmnF4+aruCTGR9Kec+ePeOP85eey3GGbhlkZ50gvP0KsIIcO+F+v/yQL6oPT5d9SvDxi0oimCj2tZ2GTEVI1UOd9N0RkeMkLxfV1s3zDx/SrkEDAnw7S0QL9OtCuwYN2J+fz4CQMAaEhOFgY8uYHS0ZvKHmvle3jGzuuAosc+3qFep1PcJFnxyFfrdk/12e6IspKXkCQEVFBftCK3H/2YuYcJdaHSbRe2oihvIvF0NVzbuYcBfpv6iLBSWnm1YhEQULCrmlq1ZimaRAfykvdtd24fZgb98b3DsrLNZWHq0Zc64p3gtXMqnxz2wO+4GSkqdMavwz7cJ+5Gl5mVR5nwGB/JohyI5n1+IVN6elho1GPpw5m/bVGrvRVsPcgU25VvIUa2s1JSVP0GhsCI635tPFn5G5Zy5Nkyx/vykm3AVD9U3Ak+eWcPIieHnXEHVVN+Uyi+3vx9Nur0nPthprRnwdR0pCnOyDCMqrSZbz7Ij+S4i9EzfRs1nNUR/NbEVrmZ1v8c+vsa9ALd14TkmIk/6bQl8/f7M8EVIS4iDel+hP90uWC4C1px/j66Nmzmfzsbd3wFHrRNHdQvqHhBHcbI0k40yDqKP3FLKgdTEJ80ZLJnCql1JMvUGFXAAABaFJREFUuAsVJptNRGoGJdaOUG5uArtwXXkz8nng6IAkjw3l5ZxMPoxVxlZl+OqeDwQtbMj5XClP/h8LbC230Zkeu0zPezHhLgT2D+LVtu1wbPQSjo1ekm70yJcjJscucTmWGSrNwslEPPlxKinQH61tPRwbN5J+ctDpCjDa8tyfgwM8MYnWlD7YIsqVW3m5RF9uS9dvl7C1TXOeBnRncugWtrZpjnv9oTwNUEY2mQ5AQdSKCi4uK1KcVzMTE4jeU4jRVkPrNm3x8vZRmMJF4liSc3KimhpWY8JdpHOuuDmoP/gId5fao5AACguKUJVR60+rhifm2olQPyYzW3r2MVdLSpnW7i5JJ0ppcr6Yae3KKT1bT9FpEZ4UFysiyUWPkVGtpsOpi2yQGSVVZQb6u3zLPoWcQZIrMy7do557IiuqTwjiaSZpbzlUtQV1EzpsTzfBmwHOf+BbbeoW21nY1UP6MFVdYHqhWQRHkdNsLaIpzUqG8nKevn6Ygafhjl7PW+8J4Z93WgsBN+2zkHywIgG1tvUYunyrWcUDQsIY49pUUVY8Hvn6QGl2X2kHpjqsamkfZ+w612fyR0KeOKEjZ53HUF7F53OUR6nPf+jC6KBEenop7YYA3eZ8xvyf2jEm9IwCR1VhzkI6XQEu7jXEc1SbL09TUCxVZHZ4S/8xOWOKqaOTE1rbemhta7iS6o1GBHGpistxwvY8s85M2J7HjG+umuVviHyFb4aYWzW+nyMEHvYY2LeGMNV9Or1ssVl5VZlBsevLobCgiLgPepAyvVety1MOZkuVakW284pGpG1twbszi6TDO86HFeVq83qJ+Xs+uEPw8RAyZNeTomfPwdcHfHTdzfA2RL6i4DhxqU7YnlfNccry07+9xtGMiRzZfxhd9ZVLqiet25zP6Lvue7YdUirUBfeL+U/vPmZtOzo54fNfc6dMbWCR/EG/uJI0Ske7GWX8uOo13v1FOD4NuVi7m9A0T1VmIPxbZ0yVgZhwF/YVwG/aE9IHV0SYsD2PJkdsofoQKE7ohshXBPOVrGyhLp9Wpzry5f4aTpRbeU8vW8xU3V2ObhJkrnis+vP8WbO+a7VO6P+5X1N3zvPVFYsf3rvjmkS3jGzcBhzBa+Yi6VnewbpchCJxRdVGtKoi2x23vf+qGd6GyFdYPe11s111wvY8pu2+pchzcW3OCddTHM8eL+WJMi4lKZ6fCu5QUFCA07gwerV/jT9Xz6enVxv6rFV+10b4aEMxpqDTFdQ6PkwJJ943N+2gHEQhX9sylcu/8G+dFfmi6sBzZJyp6KhNxm35XIjqEWWcGHEufgyw3EqL475j5N7RCx8EvKPHcV/NtzIdnZwEr5uNxuJP94/yY1SzZs9HY2PDjz6eNYSbNXs++5MSOPJWZ+yvDbCYUjEIzWk/9vVsX2uqvjBASvd8cEfhb8hITyZ6TyHWNxexeKa5uV3kOHmfIoZGWuQ4ANSJLP6yP9+OKFFMqr2DA0fe6oxNlV5Kr48IwqZKT2rfjlDNaU/+uS+cLOr4FebUcN6K5QsxlJezOLfAPHbE3toKJ0driylWKpYl+TDr0HwqgKsBC6noMJ+rAQuFo1IAZs+z/AOlG39U34IJmCzEYJgaLDU2LwPQ8hVlnx7mdSNiaKQUtyGHVh4RNOk3X9HGrbxcxlhbodVqsTdNraxqXZ61gU5XQCOPGpmXe0dv7le9lSccr0y/8Cx+2bnlK27/q8HI/+bbwfyLsNRbeblmX6Omehzbt/6syBNF1PO+Rt3KozW38nLJKbphHh/3f/Ex4ud9QNlSuy/aF1OCvkjd/z9tih+aVpUajcZaThUK8IsK5pec24xyb0HGVg/8oq7T2/cGRzNbUXYvit/Thr5ALf/zNh7m9OHM0ZkvUMu/h6NebemdfVnqw0v1/2TXmtt14vw/yyBkXSPPdJAAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        }), (0, Gt.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: Tt.map(((tt, jt) => (0, Gt.jsxs)("div", {
            className: Qt()("SecretSantaDistrict", `District-${tt}`, {
              Target: jt === It
            }),
            "data-district": jt,
            children: [(0, Gt.jsx)("span", {
              className: "SecretSantaDistrictIcon",
              children: (0, Gt.jsx)(Xt.d, {
                name: wt(tt)
              })
            }), (0, Gt.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: Jt(`secretSantaHud:district_${tt}`)
            }), "greatTree" === tt && (0, Gt.jsx)(oj, {
              on: Ct
            })]
          }, tt)))
        }), It >= 0 && (0, Gt.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: {
            left: It % 3 * (100 / 3) + "%",
            top: Math.floor(It / 3) * (100 / 3) + "%"
          },
          children: [(0, Gt.jsx)("div", {
            ref: dt.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, Gt.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, Dt)]
        }), nt && (0, Gt.jsxs)("div", {
          ref: dt.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, Gt.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${nt.left}%`,
              top: `${nt.top}%`,
              width: `${nt.size}%`,
              height: `${nt.size}%`
            }
          }, nt.contract), (0, Gt.jsx)("span", {
            className: "SecretSantaCircleBadge",
            style: {
              left: `${nt.badgeLeft}%`,
              top: `${nt.badgeTop}%`
            },
            children: (0, Gt.jsx)(Xt.d, {
              name: Lt
            })
          }, `badge-${nt.contract}`)]
        }), (0, Gt.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, Gt.jsx)("div", {
            ref: dt.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, Gt.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, Gt.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, Gt.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, Gt.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === Vt && (0, Gt.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, Gt.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, Gt.jsx)(Xt.d, {
              name: "snowflake"
            })
          }), (0, Gt.jsx)("span", {
            className: "SmallTextBold",
            children: Jt("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function ij(tt) {
      return Math.min(91, Math.max(9, tt))
    }

    function Rj(tt) {
      let {
        bells: jt
      } = tt;
      return (0, Gt.jsx)("div", {
        className: Qt()("SecretSantaFrost", `Bells-${jt}`),
        "aria-hidden": "true",
        children: (0, Gt.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function zj(tt) {
      let {
        bells: jt
      } = tt;
      const {
        t: bt
      } = (0, pt.J)();
      return (0, Gt.jsxs)("span", {
        className: Qt()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${jt}`),
        children: [(0, Gt.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, Gt.jsx)(Xt.d, {
            name: "bell"
          })
        }), " ", bt(2 === jt ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }

    function lj(tt) {
      let {
        controller: jt
      } = tt;
      const bt = (0, Tt.j)(St, jt.getView());
      return (0, Gt.jsxs)(Gt.Fragment, {
        children: [bt.shown && (0, Gt.jsx)(Rj, {
          bells: bt.bells
        }), (0, Gt.jsx)("div", {
          ref: jt.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, Gt.jsx)(Ft, {
          controller: jt,
          naughtyEndsAt: bt.naughtyEndsAt
        }), bt.shown && (0, Gt.jsxs)(Gt.Fragment, {
          children: [(0, Gt.jsx)(Sj, {
            controller: jt,
            status: bt.status,
            endsAt: bt.endsAt,
            bells: bt.bells,
            treeLitAt: bt.treeLitAt
          }), (0, Gt.jsx)(Bj, {
            controller: jt,
            market: bt.market,
            hint: bt.hint,
            pulse: bt.pulse,
            treeLightsOn: 0 !== bt.treeLitAt
          }), (0, Gt.jsx)(Zt.f, {
            children: (0, Gt.jsx)(Vj, {
              controller: jt,
              market: bt.market,
              hint: bt.hint,
              nextHintAt: bt.nextHintAt,
              pulse: bt.pulse
            })
          })]
        })]
      })
    }

    function Bj(tt) {
      let {
        controller: jt,
        market: bt,
        hint: dt,
        pulse: qt,
        treeLightsOn: Wt
      } = tt;
      const [Dt, Qt] = (0, Kt.useState)(null);
      return (0, Pt.q)(Dt, Yj), (0, Gt.jsx)("div", {
        ref: Qt,
        className: "SecretSantaMapPanel",
        children: (0, Gt.jsx)(rj, {
          controller: jt,
          market: bt,
          hint: dt,
          pulse: qt,
          treeLightsOn: Wt
        })
      })
    }

    function Yj(tt) {
      const jt = () => {
        const jt = tt.getBoundingClientRect();
        let bt = 0;
        for (const tt of Oj()) tt.left < jt.right && tt.right > jt.left && (bt = Math.max(bt, tt.bottom));
        const dt = (0, Pt.j)(jt.left, jt.right, bt);
        Nj(tt, "--ss-map-top", bt + 6), Nj(tt, "--ss-map-bottom", null === dt ? null : (0, Pt.i)(tt) - dt + 6)
      };
      jt();
      const bt = vj(jt);
      return {
        layout: jt,
        clear: () => {
          bt(), tt.style.removeProperty("--ss-map-top"), tt.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function Nj(tt, jt, bt) {
      const dt = null === bt ? "" : `${Math.ceil(bt)}px`;
      tt.style.getPropertyValue(jt) !== dt && tt.style.setProperty(jt, dt)
    }

    function vj(tt) {
      const jt = document.querySelector(`.${ut.h}`),
        bt = new ResizeObserver(tt);
      for (const Kt of [document.querySelector(`.${ut.g}`), jt]) Kt && bt.observe(Kt);
      const dt = new MutationObserver(tt),
        qt = null === jt || void 0 === jt ? void 0 : jt.querySelector(".TopRightElementsRight");
      return qt && dt.observe(qt, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        bt.disconnect(), dt.disconnect()
      }
    }

    function Oj() {
      const tt = `.${ut.h}`,
        jt = document.querySelectorAll(`.${ut.g}, ${tt} .TopRightIcon:not(.TopRightTray *), ${tt} .CondensedSocialBarInner`);
      return Array.from(jt, (tt => tt.getBoundingClientRect())).filter((tt => tt.width > 0 && tt.height > 0))
    }
    const Sj = (0, Kt.memo)((function(tt) {
      let {
        controller: jt,
        status: bt,
        endsAt: dt,
        bells: qt,
        treeLitAt: Wt
      } = tt;
      const {
        t: Dt
      } = (0, pt.J)(), [Qt, Ct] = (0, Kt.useState)(null);
      return function(tt) {
        (0, Kt.useLayoutEffect)((() => {
          if (!tt) return;
          const jt = document.documentElement;
          let bt = 0,
            dt = window.innerWidth;
          const qt = () => {
              tt.style.removeProperty("top");
              const dt = Oj(),
                qt = Array.from(tt.children).filter((tt => tt instanceof HTMLElement && !tt.classList.contains(At))),
                Kt = tt.getBoundingClientRect(),
                Wt = qt.map((tt => {
                  const jt = Kt.left + tt.offsetLeft,
                    bt = Kt.top + tt.offsetTop;
                  return {
                    left: jt,
                    right: jt + tt.offsetWidth,
                    top: bt,
                    bottom: bt + tt.offsetHeight
                  }
                }));
              let Dt = 0;
              for (let tt = 0; tt < dt.length; tt++) {
                let tt = Dt;
                for (const jt of Wt)
                  for (const bt of dt) {
                    jt.left < bt.right + ut.c && jt.right > bt.left - ut.c && jt.top + Dt < bt.bottom + 4 && jt.bottom + Dt > bt.top && (tt = Math.max(tt, Math.ceil(bt.bottom + 4 - jt.top)))
                  }
                if (tt === Dt) break;
                Dt = tt
              }
              Dt > 0 && (tt.style.top = `${tt.getBoundingClientRect().top+Dt}px`);
              const Qt = Math.max(0, ...Wt.map((tt => tt.bottom - Kt.top)));
              (0, gt.d)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (bt = Math.max(bt, Math.ceil(tt.getBoundingClientRect().top + Qt)), jt.style.setProperty("--ss-top-bar-bottom", `${bt}px`))
            },
            Kt = () => {
              window.innerWidth !== dt && (dt = window.innerWidth, bt = 0), qt()
            };
          qt();
          const Wt = new ResizeObserver(qt);
          Wt.observe(tt);
          const Dt = vj(qt),
            Qt = new MutationObserver((tt => {
              tt.some((tt => {
                const jt = tt.target instanceof Element ? tt.target : tt.target.parentElement;
                return !(null !== jt && void 0 !== jt && jt.closest(".SecretSantaClock"))
              })) && qt()
            }));
          Qt.observe(tt, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const Ct = new MutationObserver((tt => {
              tt.some((tt => tt.target instanceof Element && tt.target.classList.contains("Chat"))) && qt()
            })),
            Jt = document.querySelector(".TopLeftElements");
          return Jt && Ct.observe(Jt, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", Kt), () => {
            Wt.disconnect(), Dt(), Qt.disconnect(), Ct.disconnect(), window.removeEventListener("resize", Kt), jt.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [tt])
      }(Qt), (0, Gt.jsxs)("div", {
        ref: Ct,
        className: "SecretSantaTop",
        children: [(0, Gt.jsxs)("div", {
          className: "SecretSantaTopBar",
          children: [(0, Gt.jsx)(Mj, {
            endsAt: dt
          }), bt && (0, Gt.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, Gt.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, Gt.jsx)(Xt.d, {
                name: "star"
              }), " ", bt.santaStatusPoints]
            }, bt.santaStatusPoints), (0, Gt.jsx)("span", {
              className: "SecretSantaRank",
              children: Dt("secretSantaHud:rank", {
                rank: bt.santaStatusRank,
                players: bt.santaStatusPlayers
              })
            })]
          })]
        }), bt && (0, Gt.jsx)(Hj, {
          status: bt,
          bells: qt,
          treeLitAt: Wt
        }), (0, Gt.jsx)(jj, {
          controller: jt
        })]
      })
    }));

    function Mj(tt) {
      let {
        endsAt: jt
      } = tt;
      const bt = (0, Et.h)(jt);
      return 0 === jt ? (0, Gt.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, Gt.jsxs)("span", {
        className: Qt()("SecretSantaClock", {
          Urgent: bt <= 30
        }),
        children: [(0, Gt.jsx)(Xt.d, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, Et.d)(bt)]
      })
    }
    const Hj = (0, Kt.memo)((function(tt) {
      let {
        status: jt,
        bells: bt,
        treeLitAt: dt
      } = tt;
      const {
        t: qt
      } = (0, pt.J)(), Kt = Math.min(2, Math.max(0, jt.santaStatusHunters)), Wt = jt.santaStatusScarf, Dt = (0, Gt.jsx)(Qj, {
        scarf: Wt,
        hat: jt.santaStatusHat
      });
      let Qt = (0, Gt.jsx)("span", {
        children: Cj(qt("secretSantaHud:youWearLook", {
          look: qj
        }), Dt)
      });
      if (jt.santaStatusKnown) {
        const tt = jt.santaStatusHatKnown ? Cj(qt("secretSantaHud:spottedLook", {
          look: qj
        }), Dt) : Cj(qt("secretSantaHud:spottedScarf", {
          scarf: qj
        }), (0, Gt.jsx)(Wj, {
          scarf: Wt
        }));
        Qt = (0, Gt.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, Gt.jsx)(Xt.d, {
            name: "eye"
          }), " ", tt]
        })
      }
      let Ct = null;
      return 0 !== dt ? Ct = (0, Gt.jsx)(nj, {
        litAt: dt,
        hunters: Kt
      }) : 0 !== bt ? Ct = (0, Gt.jsx)(zj, {
        bells: bt
      }) : Kt > 0 && (Ct = (0, Gt.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, Gt.jsx)(Xt.d, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", qt(1 === Kt ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, Gt.jsxs)("div", {
        className: "SecretSantaYouTab",
        children: [Ct, Qt]
      }, Kt)
    }));
    var cj = bt(2957);
    const sj = [226, 36, 52],
      mj = [246, 250, 255],
      ej = [168, 214, 255],
      Uj = [24, 24, 28],
      Gj = [44, 44, 50],
      xj = [112, 112, 122],
      hj = [255, 112, 36];

    function Zj(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [tt[0], tt[1], tt[2], bt],
        maxColor: [jt[0], jt[1], jt[2], bt]
      }, {
        timeFraction: 1,
        minColor: [tt[0], tt[1], tt[2], 0],
        maxColor: [jt[0], jt[1], jt[2], 0]
      }]
    }

    function Pj(tt, jt, bt) {
      let [dt, qt, Kt] = tt;
      return {
        pos1: [dt - jt, qt, Kt - jt],
        pos2: [dt + jt, qt + bt, Kt + jt]
      }
    }

    function uj(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const bt = .45 * jt;
      return [{
        texture: "square_particle",
        ...Pj(tt, bt, 1.4 * jt),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * jt,
        maxSize: .34 * jt,
        manualEmitCount: Math.round(26 * jt),
        gravity: [0, .6, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }, {
          timeFraction: 1,
          factor: .2,
          factor2: .3
        }],
        colorGradients: Zj(Gj, xj, .95),
        hideDist: 48,
        blendMode: cj.f.Standard
      }, {
        texture: "square_particle",
        ...Pj(tt, .6 * bt, 1.2 * jt),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * jt),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Uj[0], Uj[1], Uj[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [Uj[0], Uj[1], Uj[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: cj.f.Standard
      }, {
        texture: "glint",
        ...Pj(tt, .7 * bt, 1.2 * jt),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * jt),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: Zj(hj, sj),
        hideDist: 48,
        blendMode: cj.f.Add
      }]
    }

    function gj(tt, jt) {
      return {
        texture: "glint",
        ...Pj(tt, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: jt,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: Zj(mj, ej),
        hideDist: 16,
        blendMode: cj.f.Add
      }
    }
    var Xj = bt(75);
    const Ej = "harp_pling",
      Fj = "cloth1",
      yj = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      Lj = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      kj = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      fj = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      wj = "keysJingle",
      Aj = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ];

    function tb(tt, jt) {
      return 1 === jt ? tt : {
        ...tt,
        manualEmitCount: Math.max(1, Math.round(tt.manualEmitCount * jt))
      }
    }
    class jb {
      constructor(tt, jt) {
        this.api = tt, this.localPlayerId = jt, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.lastFrameAt = 0, this.particleShare = (0, Xj.isMobile)() ? .6 : 1, tt.preloadSounds([Ej, wj, Fj])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.setBells(0)
      }
      receiveHint(tt) {
        const jt = this.hint;
        this.hint = tt, "none" !== tt.santaHintState && (jt && jt.santaHintContract === tt.santaHintContract ? null === jt.santaHintScarf && null !== tt.santaHintScarf ? this.play(Lj) : null === jt.santaHintHat && null !== tt.santaHintHat && this.play(kj) : this.play(yj))
      }
      receiveStatus(tt) {
        (tt.santaStatusKnown && !this.spotted || tt.santaStatusHatKnown && !this.hatSpotted) && this.play(fj), this.spotted = tt.santaStatusKnown, this.hatSpotted = tt.santaStatusHatKnown
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, Fj, .5, 1.2)
      }
      setBells(tt) {
        const jt = Aj[tt];
        this.layers.forEach(((tt, bt) => {
          var dt;
          const [qt, Kt] = null !== (dt = jt[bt]) && void 0 !== dt ? dt : [0, tt.rate];
          var Wt;
          (0 === qt && tt.target > 0 && tt.sound && this.stopLater(tt), tt.target = qt, qt > 0 && Kt !== tt.rate) && (tt.rate = Kt, null === (Wt = tt.sound) || void 0 === Wt || Wt.rate(Kt))
        }))
      }
      receiveFx(tt) {
        let {
          santaFxKind: jt,
          santaFxAt: bt
        } = tt;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === jt) bt && this.burst(uj(bt));
          else if ("toTunnel" === jt) this.later(300, (() => {
          const [tt, jt, bt] = this.ahead();
          this.burst([gj([tt, jt - 1, bt], 36)])
        }));
        else {
          const [tt, jt, bt] = this.ahead();
          this.burst(uj([tt, jt - .6, bt], .8))
        }
      }
      frame(tt) {
        const {
          cameraPosition: jt,
          cameraDirection: bt
        } = tt;
        this.camera[0] = jt[0], this.camera[1] = jt[1], this.camera[2] = jt[2], this.look[0] = bt[0], this.look[1] = bt[1], this.look[2] = bt[2];
        const dt = performance.now(),
          qt = Math.min(.1, (dt - (this.lastFrameAt || dt)) / 1e3);
        this.lastFrameAt = dt;
        for (const Wt of this.layers) {
          if (0 === Wt.volume && 0 === Wt.target && !Wt.sound) continue;
          Wt.target > 0 && !Wt.sound && (Wt.sound = this.api.playSound(this.localPlayerId, wj, 0, Wt.rate, void 0, !0));
          const tt = (Wt.target > Wt.volume ? 3 : 1.2) * qt;
          var Kt;
          if (Wt.volume = Wt.target > Wt.volume ? Math.min(Wt.target, Wt.volume + tt) : Math.max(Wt.target, Wt.volume - tt), Wt.volume <= 0 && 0 === Wt.target) this.silence(Wt);
          else null === (Kt = Wt.sound) || void 0 === Kt || Kt.setRelativeVolume(Wt.volume)
        }
      }
      dispose() {
        for (const tt of this.timers) window.clearTimeout(tt);
        this.timers.clear();
        for (const tt of this.layers) tt.target = 0, this.silence(tt)
      }
      silence(tt) {
        var jt;
        null === (jt = tt.sound) || void 0 === jt || jt.stop(), tt.sound = null, tt.volume = 0
      }
      stopLater(tt) {
        const jt = tt.sound,
          bt = window.setTimeout((() => {
            this.timers.delete(bt), tt.sound === jt && 0 === tt.target && this.silence(tt)
          }), tt.volume / 1.2 * 1e3 + 150);
        this.timers.add(bt)
      }
      ahead() {
        const [tt, jt, bt] = this.camera, [dt, qt, Kt] = this.look;
        return [tt + 1.8 * dt, jt + 1.8 * qt - .35, bt + 1.8 * Kt]
      }
      later(tt, jt) {
        const bt = window.setTimeout((() => {
          this.timers.delete(bt), jt()
        }), tt);
        this.timers.add(bt)
      }
      play(tt) {
        for (const [jt, bt, dt] of tt) 0 === jt ? this.api.playSound(this.localPlayerId, Ej, bt, dt) : this.later(jt, (() => {
          this.api.playSound(this.localPlayerId, Ej, bt, dt)
        }))
      }
      burst(tt) {
        for (const jt of tt) this.api.playParticleEffect(tb(jt, this.particleShare))
      }
    }
    class bb {
      constructor(tt) {
        this.api = tt, this.wait = null
      }
      RJ(tt) {
        const jt = performance.now();
        this.wait = {
          min: tt.santaFlyoverMin,
          max: tt.santaFlyoverMax,
          start: tt.santaFlyoverStart,
          until: jt + tt.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: jt
        }
      }
      frame(tt) {
        const jt = this.wait;
        if (!jt) return;
        const bt = performance.now(),
          dt = bt - jt.lastFrameAt;
        jt.lastFrameAt = bt, bt > jt.until ? this.wait = null : null !== jt.loadedAt ? (jt.settledFrames = dt <= 60 ? jt.settledFrames + 1 : 0, jt.settledFrames >= 6 && bt - jt.loadedAt >= 300 && (this.wait = null, this.api.sendCommand("santaFlyoverReady"))) : tt && this.isLoaded(jt, tt) && (jt.loadedAt = bt)
      }
      isLoaded(tt, jt) {
        let {
          min: bt,
          max: qt,
          start: Kt
        } = tt;
        if (jt[0] < bt[0] || jt[0] > qt[0] || jt[2] < bt[2] || jt[2] > qt[2]) return !1;
        const Wt = dt.e.VJ,
          Dt = tt => tt.map((tt => Math.floor(tt / Wt))),
          Qt = [Dt(jt), Dt(Kt)],
          [Ct, Jt] = [Dt(bt), Dt(qt)];
        for (let dt = Ct[0]; dt <= Jt[0]; dt++)
          for (let tt = Ct[1]; tt <= Jt[1]; tt++)
            for (let jt = Ct[2]; jt <= Jt[2]; jt++) {
              if (Qt.some((bt => {
                  let [qt, Kt, Wt] = bt;
                  return (dt - qt) ** 2 + (tt - Kt) ** 2 + (jt - Wt) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(dt * Wt, tt * Wt, jt * Wt)) return !1
            }
        return !0
      }
    }
    var db = bt(40378),
      qb = bt(1340),
      Kb = bt(40043);
    class Wb {
      constructor(tt) {
        this.api = tt, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.KJ()
        }), 5e3), this.pacer = new Kb.d({
          limit: 2,
          spacingMs: 3e3
        }), this.heldBack = !1, this.stopPacer = void 0, this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.KJ()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.stopPacer = this.pacer.subscribe((() => {
          this.heldBack && !this.pacer.isPacing() && (this.heldBack = !1, this.KJ())
        })), this.KJ()
      }
      resend() {
        this.sent = null, this.KJ()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), this.stopPacer(), this.pacer.dispose(), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      KJ() {
        var tt, jt;
        const bt = null !== (tt = null === (jt = (0, qb.J)().gameRender()) || void 0 === jt ? void 0 : jt.canvas.width) && void 0 !== tt ? tt : 0;
        if (bt <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const dt = window.innerWidth / window.innerHeight,
          qt = (0, db.d)(bt),
          Kt = this.sent;
        Kt && Math.abs(dt / Kt.aspect - 1) < .02 && Math.abs(qt / Kt.tagScale - 1) < .02 || (this.pacer.tryStart() ? (this.sent = {
          aspect: dt,
          tagScale: qt
        }, this.api.sendCommand(`santaView ${Math.round(1e3*dt)} ${Math.round(1e3*qt)}`)) : this.heldBack = !0)
      }
    }
    var Db = bt(40637);
    const ab = [20, 9, 20],
      Qb = [8, 12],
      Cb = .3,
      Jb = [.05, .13],
      Vb = {
        kind: "smokePuff"
      },
      pb = [245, 250, 255],
      Ib = {
        EJ: 900,
        perS: 80
      },
      Tb = {
        EJ: 360,
        perS: 34
      };
    class nb {
      constructor(tt) {
        this.api = tt, this.tier = (0, Xj.isMobile)() ? Tb : Ib, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0
      }
      onAfterRender(tt) {
        const jt = performance.now(),
          bt = 0 === this.lastMs ? 0 : Math.min(jt - this.lastMs, 250) / 1e3;
        if (this.lastMs = jt, !this.api.particlesEnabled()) return void this.dispose();
        const dt = Math.hypot(tt[0] - this.last[0], tt[1] - this.last[1], tt[2] - this.last[2]) > 20;
        if (this.last[0] = tt[0], this.last[1] = tt[1], this.last[2] = tt[2], dt && this.dispose(), (dt || jt >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = jt + 250, this.roofed = this.hasRoof(tt)), this.roofed) return void(this.budget = 0);
        const qt = this.at;
        let Kt;
        qt[0] = tt[0], qt[1] = tt[1] + 7, qt[2] = tt[2], this.system ? (this.budget = Math.min(this.budget + this.tier.perS * bt, this.tier.perS / 4), Kt = Math.floor(this.budget), this.budget -= Kt) : (this.system = this.api.createParticles(this.opts(), {
          pos: qt,
          half: ab
        }), Kt = Math.floor(this.tier.EJ / 2)), Kt > 0 && (this.system.moveTo(qt, ab), this.system.emit(Kt))
      }
      dispose() {
        var tt;
        null === (tt = this.system) || void 0 === tt || tt.dispose(), this.system = null
      }
      hasRoof(tt) {
        let [jt, bt, dt] = tt;
        const qt = Math.floor(jt),
          Kt = Math.floor(dt);
        let Wt = 0;
        for (let Dt = Math.floor(bt) + 1; Dt <= Math.floor(bt) + 16; Dt++)
          if (Wt = this.api.isSolidToPlayerBlockId(this.api.getBlockId(qt, Dt, Kt)) ? Wt + 1 : 0, Wt >= 4) return !0;
        return !1
      }
      opts() {
        const [tt, jt, bt] = pb;
        return {
          texture: Vb,
          EJ: this.tier.EJ,
          minLifeTime: Qb[0] / Db.c,
          maxLifeTime: Qb[1] / Db.c,
          minEmitPower: 1.1 * Db.c * .8,
          maxEmitPower: 1.1 * Db.c * 1.2,
          minSize: Jb[0],
          maxSize: Jb[1],
          emitRate: 0,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [Cb, -1, Cb],
          colorGradients: [{
            timeFraction: 0,
            minColor: [tt, jt, bt, 0]
          }, {
            timeFraction: .12,
            minColor: [tt, jt, bt, .9]
          }, {
            timeFraction: .85,
            minColor: [tt, jt, bt, .9]
          }, {
            timeFraction: 1,
            minColor: [tt, jt, bt, 0]
          }],
          blendMode: cj.f.Standard
        }
      }
    }
    var ob = bt(38111);
    const rb = [{
        icon: "eyes",
        key: "secretSantaHud:introSantas"
      }, {
        icon: "gift",
        key: "secretSantaHud:introFind"
      }, {
        icon: "coins",
        key: "secretSantaHud:introCoal"
      }],
      ib = (0, Kt.memo)((function() {
        const {
          t: tt
        } = (0, pt.J)();
        return (0, Gt.jsxs)("div", {
          className: "SecretSantaIntroLines",
          children: [(0, Gt.jsxs)("div", {
            className: "SecretSantaIntroHeadline",
            children: [(0, Gt.jsx)(Xt.d, {
              name: "user-secret"
            }), (0, Gt.jsx)("span", {
              children: tt("secretSantaHud:introHeadline")
            })]
          }), rb.map((jt => {
            let {
              icon: bt,
              key: dt
            } = jt;
            return (0, Gt.jsxs)("div", {
              className: "SecretSantaIntroLine",
              children: [(0, Gt.jsx)(Xt.d, {
                name: bt,
                fixedWidth: !0
              }), (0, Gt.jsx)("span", {
                children: tt(dt)
              })]
            }, dt)
          }))]
        })
      })),
      Rb = (0, Kt.memo)((function(tt) {
        let {
          controller: jt
        } = tt;
        return (0, Gt.jsx)("div", {
          ref: jt.bindIntro,
          className: "SecretSantaIntro",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, Gt.jsx)("div", {
            className: "SecretSantaIntroCard",
            children: (0, Gt.jsx)(ib, {})
          })
        })
      })),
      zb = "secretSantaIntroShown";
    class lb {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.shownAt = null, this.drawn = -1, this.intro = null, this.introUntil = 0, this.drawnIntro = null, this.bind = tt => {
          this.element = tt, this.drawn = -1
        }, this.bindIntro = tt => {
          this.intro = tt, this.drawnIntro = null
        }
      }
      receiveFlyover(tt) {
        this.armedUntil = performance.now() + tt + 3e3
      }
      frame(tt) {
        const jt = performance.now(),
          bt = this.snowAlpha(jt);
        if (this.drawIntro(jt, bt), bt <= 0) return null !== this.shownAt && (jt < this.armedUntil && this.startIntro(jt), this.armedUntil = 0), this.shownAt = null, void this.draw(0);
        if (null === this.shownAt) {
          if (bt < 1 || tt && jt >= this.armedUntil) return void this.draw(0);
          this.shownAt = jt
        }
        this.draw(Math.min(1, (jt - this.shownAt) / 300) * bt)
      }
      startIntro(tt) {
        var jt;
        const bt = null !== (jt = Vt.f.getItem(zb)) && void 0 !== jt ? jt : 0;
        Vt.f.setItem(zb, bt + 1), this.introUntil = tt + (bt < 3 ? 4900 : 3e3)
      }
      drawIntro(tt, jt) {
        0 !== this.introUntil && (tt >= this.introUntil || jt > 0) && (this.introUntil = 0);
        const bt = 0 !== this.introUntil;
        this.intro && bt !== this.drawnIntro && (this.drawnIntro = bt, this.intro.classList.toggle("Shown", bt))
      }
      snowAlpha(tt) {
        var jt, bt, dt, qt;
        (null === (jt = this.fade) || void 0 === jt || !jt.isConnected) && tt - this.fadeLookedAt >= 250 && (this.fadeLookedAt = tt, this.fade = document.querySelector(`[${ob.e}]`));
        const Kt = null === (bt = this.fade) || void 0 === bt ? void 0 : bt.style;
        if (!Kt || "none" === Kt.display) return 0;
        const Wt = null !== (dt = null === (qt = Kt.backgroundColor.match(/\d+/g)) || void 0 === qt ? void 0 : qt.slice(0, 3).map(Number)) && void 0 !== dt ? dt : [];
        return 3 === Wt.length && Wt.every((tt => tt >= 200)) && Number(Kt.opacity) || 0
      }
      draw(tt) {
        const jt = Math.round(100 * tt) / 100;
        this.element && jt !== this.drawn && (this.drawn = jt, this.element.style.opacity = String(jt), this.element.style.display = jt > 0 ? "flex" : "none")
      }
    }
    const Bb = (0, Kt.memo)((function(tt) {
        let {
          controller: jt
        } = tt;
        const {
          t: bt
        } = (0, pt.J)();
        return (0, Gt.jsx)("div", {
          ref: jt.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, Gt.jsxs)("div", {
            className: "SecretSantaSnowTitleCard",
            children: [(0, Gt.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, Gt.jsx)(Xt.d, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), bt("secretSantaHud:titleName")]
            }), (0, Gt.jsx)(ib, {})]
          })
        })
      })),
      Yb = "SecretSantaMode",
      Nb = dt.e.ao * dt.e.playerEyeToHeightRatio;

    function vb(tt) {
      document.body.classList.toggle("SecretSantaPodium", tt)
    }
    const Ob = function(tt, jt, bt, dt) {
      let {
        localPlayerId: qt
      } = dt;
      const Dt = new et((() => {
          var tt;
          null === (tt = nt) || void 0 === tt || tt.wrapStarted()
        })),
        Qt = new lb,
        Ct = [0, 0, 0];
      let Jt = null;
      const Vt = [0, 0, 0],
        pt = [0, 0, 0];
      let It = null,
        Tt = null,
        nt = null,
        ot = null,
        rt = null,
        it = null,
        Rt = null;
      const zt = tt => {
          It && null !== tt && tt !== qt && !Rt && (Rt = {
            target: tt,
            at: performance.now(),
            first: null
          })
        },
        lt = (tt, jt) => {
          Rt = null, Dt.pressGift(tt.at, jt) && (Jt = tt.target)
        },
        Bt = (tt, jt) => {
          if (null === Jt) return;
          if (!tt.readDrawnPosition(Jt, Vt)) return void(Jt = null);
          pt[0] = jt[0], pt[1] = jt[1] + Nb, pt[2] = jt[2];
          const bt = Math.hypot(Vt[0] - jt[0], Vt[1] - jt[1], Vt[2] - jt[2]);
          Dt.aimAtWrap(function(tt, jt, bt) {
            const dt = bt[0] - tt[0],
              qt = bt[2] - tt[2],
              Kt = Math.hypot(jt[0], jt[2]);
            let Wt = tt[1];
            const Dt = Kt > 0 ? (dt * jt[0] + qt * jt[2]) / Kt : 0;
            Dt > 0 && (Wt += jt[1] / Kt * Dt), Wt = Math.max(bt[1], Math.min(bt[1] + 1.8, Wt));
            const Qt = [dt, Wt - tt[1], qt],
              Ct = Math.hypot(Qt[0], Qt[1], Qt[2]),
              Jt = Math.hypot(jt[0], jt[1], jt[2]);
            if (0 === Ct || 0 === Jt) return 0;
            const Vt = (Qt[0] * jt[0] + Qt[1] * jt[1] + Qt[2] * jt[2]) / (Ct * Jt);
            return 180 * Math.acos(Math.max(-1, Math.min(1, Vt))) / Math.PI
          }(pt, tt.getActionRay().direction, Vt), bt) || (Jt = null)
        },
        Yt = (tt, jt, bt) => {
          const dt = [0, 0, 0];
          bt && tt.readDrawnPosition(jt.target, dt) ? jt.first ? lt(jt, function(tt, jt, bt, dt) {
            const qt = bt[0] - tt[0],
              Kt = bt[1] - tt[1],
              Wt = bt[2] - tt[2],
              Dt = Math.hypot(qt, Kt, Wt);
            return 0 === Dt || dt <= 0 ? {
              distance: Dt,
              awaySpeed: 0
            } : {
              distance: Dt,
              awaySpeed: (qt * (bt[0] - jt[0]) + Kt * (bt[1] - jt[1]) + Wt * (bt[2] - jt[2])) / Dt / dt
            }
          }(bt, jt.first.pos, dt, (performance.now() - jt.first.at) / 1e3)) : jt.first = {
            pos: dt,
            at: performance.now()
          } : lt(jt, null)
        };
      return {
        onCreate: tt => {
          It = tt, document.body.classList.add(Yb), nt = new jb(tt, qt), ot = new nb(tt), rt = new bb(tt), it = new Wb(tt), Tt = (0, Wt.K)((0, Kt.createElement)(Kt.Fragment, null, (0, Kt.createElement)(lj, {
            controller: Dt
          }), (0, Kt.createElement)(ht, {
            controller: Dt
          }), (0, Kt.createElement)(Bb, {
            controller: Qt
          }), (0, Kt.createElement)(Rb, {
            controller: Qt
          })))
        },
        onClose: () => {
          var tt, jt, bt, dt;
          document.body.classList.remove(Yb), vb(!1), null === (tt = Tt) || void 0 === tt || tt(), Tt = null, Dt.dispose(), null === (jt = nt) || void 0 === jt || jt.dispose(), nt = null, null === (bt = ot) || void 0 === bt || bt.dispose(), ot = null, rt = null, null === (dt = it) || void 0 === dt || dt.dispose(), it = null, It = null
        },
        onPlayerAltAction: (tt, jt, bt, dt, qt, Kt) => {
          zt(Kt)
        },
        onPlayerAttackEntity: (tt, jt) => {
          zt(jt)
        },
        onAfterRender: (tt, jt) => {
          var bt, dt, Kt, Wt;
          const Jt = null !== (bt = It) && void 0 !== bt && bt.readDrawnPosition(qt, Ct) ? Ct : null;
          Rt && It && Yt(It, Rt, Jt), It && Jt && Bt(It, Jt), Dt.frame(jt.cameraHeading, Jt), null === (dt = nt) || void 0 === dt || dt.frame(jt), null === (Kt = ot) || void 0 === Kt || Kt.onAfterRender(jt.cameraPosition), null === (Wt = rt) || void 0 === Wt || Wt.frame(Jt), Qt.frame(Dt.getView().shown)
        },
        onReceivedMessageFromServer: (tt, jt) => {
          var bt;
          if ("secretSantaHint" === tt) Dt.receiveHint(jt), null === (bt = nt) || void 0 === bt || bt.receiveHint(jt);
          else if ("secretSantaStatus" === tt) {
            var dt;
            Dt.receiveStatus(jt), null === (dt = nt) || void 0 === dt || dt.receiveStatus(jt)
          } else if ("secretSantaWrap" === tt) {
            Rt && lt(Rt, null);
            const {
              santaWrapMs: tt,
              santaWrapDone: bt
            } = jt;
            Dt.receiveWrap(tt, bt)
          } else if ("secretSantaMarket" === tt) {
            var qt;
            null === (qt = nt) || void 0 === qt || qt.reset(), Dt.receiveMarket(jt)
          } else if ("secretSantaBells" === tt) {
            var Kt;
            const {
              santaBellsLevel: tt
            } = jt;
            Dt.receiveBells(tt), null === (Kt = nt) || void 0 === Kt || Kt.setBells(tt)
          } else if ("secretSantaFx" === tt) {
            var Wt;
            const tt = jt;
            "toTunnel" === tt.santaFxKind && Dt.snowBlink(), null === (Wt = nt) || void 0 === Wt || Wt.receiveFx(tt)
          } else if ("secretSantaFlyover" === tt) {
            var Ct;
            null === (Ct = rt) || void 0 === Ct || Ct.RJ(jt), Qt.receiveFlyover(jt.santaFlyoverWaitMs)
          } else if ("secretSantaPodium" === tt) {
            const {
              santaPodiumShown: tt
            } = jt;
            var Jt;
            if (vb(tt), !tt) null === (Jt = it) || void 0 === Jt || Jt.resend()
          }
        }
      }
    }
  },
  40003: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt,
      e: () => qt
    });
    var dt = bt(348);
    const qt = (0, dt.Kb)([0, 0, -1]),
      Kt = [{
        name: "S",
        bearing: (0, dt.Kb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, dt.Kb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: qt
      }, {
        name: "W",
        bearing: (0, dt.Kb)([1, 0, 0])
      }]
  },
  40001: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => qt,
      f: () => Kt
    });
    var dt = bt(40003);

    function qt(tt, jt, bt) {
      return [100 * (bt.mapMaxX - tt) / (bt.mapMaxX - bt.mapMinX), 100 * (jt - bt.mapMinZ) / (bt.mapMaxZ - bt.mapMinZ)]
    }

    function Kt(tt, jt, bt, Kt) {
      const [Wt, Dt] = qt(tt, jt, Kt), Qt = dt.e - bt;
      return {
        rotation: Qt,
        transform: `rotate(${Qt}rad) translate(-${Wt}%, -${Dt}%)`
      }
    }
  },
  40637: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt,
      d: () => Kt
    });
    const dt = 1 / .6,
      qt = {
        kind: "smokePuff"
      };
    class Kt {
      constructor(tt, jt, bt) {
        this.style = tt, this.EJ = jt, this.half = bt, this.particles = null, this.lastFrame = -1
      }
      emit(tt, jt, bt) {
        let Kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return bt !== this.lastFrame && (this.lastFrame = bt, this.particles || (this.particles = tt.createParticles(function(tt, jt) {
          const [
            [bt, Kt, Wt],
            [Dt, Qt, Ct]
          ] = tt.colours;
          return {
            texture: tt.soft ? qt : "square_particle",
            EJ: jt,
            minLifeTime: tt.life[0] / dt,
            maxLifeTime: tt.life[1] / dt,
            minEmitPower: tt.power[0] * dt,
            maxEmitPower: tt.power[1] * dt,
            minSize: tt.size[0],
            maxSize: tt.size[1],
            emitRate: 0,
            gravity: [0, tt.lift * dt * dt, 0],
            dir1: [-tt.spread, 1, -tt.spread],
            dir2: [tt.spread, 1, tt.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [bt, Kt, Wt, tt.alpha],
              maxColor: [Dt, Qt, Ct, tt.alpha]
            }, {
              timeFraction: 1,
              minColor: [bt, Kt, Wt, 0],
              maxColor: [Dt, Qt, Ct, 0]
            }],
            blendMode: tt.blendMode
          }
        }(this.style, this.EJ), {
          pos: jt,
          half: this.half
        })), this.particles.moveTo(jt, this.half), this.particles.emit(Kt), !0)
      }
      dispose() {
        var tt;
        null === (tt = this.particles) || void 0 === tt || tt.stop(), this.particles = null
      }
    }
  },
  40378: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt
    });
    const dt = 1400,
      qt = .45;

    function Kt(tt) {
      return tt < dt ? Math.pow(dt / tt, qt) : 1
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);