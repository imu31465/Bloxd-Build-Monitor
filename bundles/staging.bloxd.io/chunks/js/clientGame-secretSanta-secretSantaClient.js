export const id = 29;
export const ids = [29];
export const modules = {
  39134: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Oe,
      i: () => Re,
      l: () => ke,
      o: () => Ke
    });
    var Be = Pe(36108),
      fe = Pe(3547),
      Ee = Pe(3551),
      Ne = Pe(10155),
      Qe = Pe(1697),
      Fe = Pe(59),
      ge = Pe(80),
      Ue = Pe(1456);

    function Ke() {
      var ee;
      return (0, Qe.i)(fe.g, (0, fe.F)()), (0, Ue.jsx)(Ue.Fragment, {
        children: null === (ee = (0, fe.F)()) || void 0 === ee ? void 0 : ee.content
      })
    }

    function ke(ee) {
      var Me;
      let {
        show: Pe
      } = ee;
      (0, Qe.i)(fe.g, (0, fe.F)());
      const ge = null === (Me = (0, fe.F)()) || void 0 === Me ? void 0 : Me.menu;
      return (0, Fe.useEffect)((() => {
        var ee;
        Pe || (null === ge || void 0 === ge || null === (ee = ge.onClose) || void 0 === ee || ee.call(ge), (0, Ee.r)())
      }), [Pe, ge]), (0, Fe.useEffect)((() => Pe ? (0, Ne.f)(Ee.z, Ee.g) : void 0), [Pe]), (0, Ue.jsx)(Be.d, {
        showing: Pe,
        globallyUniqueKey: "clientGameMenu",
        children: null === ge || void 0 === ge ? void 0 : ge.content
      })
    }
    const ie = new Map,
      de = new Set;

    function me(ee, Me) {
      Me ? ie.set(ee, Me) : ie.delete(ee);
      for (const Pe of de) Pe()
    }

    function Oe(ee) {
      let {
        placement: Me = "bottom"
      } = ee;
      const Pe = (0, Fe.useRef)(null);
      return (0, Fe.useLayoutEffect)((() => {
        const ee = Pe.current;
        return me(Me, ee), () => {
          ie.get(Me) === ee && me(Me, null)
        }
      }), [Me]), (0, Ue.jsx)("div", {
        ref: Pe,
        id: `clientGameHud-${Me}`,
        style: {
          display: "contents"
        }
      })
    }

    function Re(ee) {
      let {
        children: Me,
        placement: Pe = "bottom"
      } = ee;
      const [Be, fe] = (0, Fe.useState)((() => {
        var ee;
        return null !== (ee = ie.get(Pe)) && void 0 !== ee ? ee : null
      }));
      return (0, Fe.useEffect)((() => {
        const ee = () => {
          var ee;
          fe(null !== (ee = ie.get(Pe)) && void 0 !== ee ? ee : null)
        };
        return de.add(ee), ee(), () => {
          de.delete(ee)
        }
      }), [Pe]), Be ? (0, ge.createPortal)(Me, Be) : null
    }
  },
  39035: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ae,
      f: () => ve,
      j: () => ne,
      k: () => De,
      o: () => be
    });
    var Be = Pe(59),
      fe = Pe(1251),
      Ee = Pe.n(fe),
      Ne = Pe(4539),
      Qe = Pe(340),
      Fe = Pe(3529),
      ge = Pe(4902),
      Ue = Pe(26),
      Ke = Pe(2293),
      ke = Pe(36),
      ie = Pe(2306),
      de = Pe(24),
      me = Pe(2317),
      Oe = Pe(1646),
      Re = Pe(10271),
      ue = Pe(2354),
      Ze = Pe(1355),
      Se = Pe(39044),
      re = Pe(1456);
    const Ie = 7e3;

    function De() {
      const {
        loadingOverlayVisible: ee,
        openInGameMenuName: Me,
        openEverythingMenuName: Pe
      } = (0, de.o)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]), Be = (0, ge.b)();
      return ee || null !== Me || null !== Pe || Be
    }

    function be(ee, Me, Pe) {
      const fe = (0, Be.useRef)(Pe);
      fe.current = Pe;
      const Ee = (0, Be.useRef)({
        card: ee,
        ms: 0
      });
      (0, Be.useEffect)((() => {
        if (Me || null === ee) return;
        Ee.current.card !== ee && (Ee.current = {
          card: ee,
          ms: 0
        });
        const Pe = Ee.current,
          Be = performance.now(),
          Ne = setTimeout((() => {
            fe.current()
          }), Ie - Pe.ms);
        return () => {
          clearTimeout(Ne), Pe.ms += performance.now() - Be
        }
      }), [Me, ee])
    }
    const ve = (0, Be.memo)((function() {
      const {
        isTouchScreen: ee
      } = (0, de.o)(["isTouchScreen"]), Me = (0, Oe.u)();
      (0, Ne.c)();
      const Pe = (0, Fe.k)("showBasicMovementControls"),
        [fe, ge] = (0, Be.useState)("movement"),
        Ke = "movement" === fe,
        ie = Me && !1 !== Pe;
      (0, Be.useEffect)((() => {
        "padActions" !== fe || ie || ge("done")
      }), [fe, ie]);
      const me = De();
      be("done" === fe ? null : fe, me, (() => {
        ge("movement" === fe && (0, Oe.j)() ? "padActions" : "done")
      }));
      const Re = ke.k.getItem(Qe.Yb) > 2,
        ue = (!ee || Me) && Ke && !1 !== Pe,
        Ze = "padActions" === fe && ie,
        Ie = (0, Be.useRef)(null);
      (0, Se.f)(!Re && !me && ue, Ie), (0, Se.f)(!Re && !me && Ze);
      const ve = !Re && ue;
      return (0, Be.useEffect)((() => {
        ve && !me && Ue.i.cU("controlsTutorialShown", "movement")
      }), [ve, me]), Re ? (0, re.jsx)(oe, {
        showingMovementControls: !1
      }) : (0, re.jsxs)(re.Fragment, {
        children: [ue ? (0, re.jsxs)("div", {
          ref: Ie,
          className: Ee()("ControlsTutorialDiv", {
            Covered: me
          }),
          children: [(0, re.jsx)(ne, {}), (0, re.jsx)(ae, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, re.jsx)(ae, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, Ze && (0, re.jsx)(Ae, {
          covered: me
        }), (0, re.jsx)(oe, {
          showingMovementControls: "done" !== fe
        })]
      })
    }));

    function ne() {
      const ee = (0, Oe.u)();
      return (0, re.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, re.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), ee && (0, re.jsx)(me.e, {
          noaAction: "forward"
        }), !ee && (0, re.jsxs)(re.Fragment, {
          children: [(0, re.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, re.jsx)(me.e, {
              noaAction: "forward"
            })
          }), (0, re.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, re.jsx)(me.e, {
              noaAction: "left"
            }), (0, re.jsx)(me.e, {
              noaAction: "backward"
            }), (0, re.jsx)(me.e, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function Ae(ee) {
      let {
        covered: Me
      } = ee;
      const {
        t: Pe
      } = (0, Ze.A)(), Be = (0, Fe.k)("useInventory");
      return (0, re.jsxs)("div", {
        className: Ee()("ControlsTutorialDiv", {
          Covered: Me
        }),
        children: [(0, re.jsx)(ae, {
          header: Pe("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, re.jsx)(ae, {
          header: Pe("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== Be && (0, re.jsx)(ae, {
          header: Pe("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, re.jsx)(ae, {
          header: Pe("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function ae(ee) {
      let {
        header: Me,
        noaAction: Pe
      } = ee;
      return (0, re.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, re.jsx)("div", {
          className: "KeyHeader",
          children: Me
        }), (0, re.jsx)(me.e, {
          noaAction: Pe
        })]
      })
    }

    function oe(ee) {
      let {
        showingMovementControls: Me
      } = ee;
      const {
        isTouchScreen: Pe
      } = (0, de.o)(["isTouchScreen"]), fe = (0, Oe.u)(), Ee = (0, ue.e)("OpenShop"), [Ne, Qe] = (0, Be.useState)(!1), ge = `SeenShopControls|${(0,ie.e)("connectedGame",(ee=>ee.gameNameWithVariation))}`, me = () => (!(0, Oe.j)() || null !== (0, Re.b)("OpenShop")) && !ke.k.getItem(ge) && Ke.e.get("shopInfo") && !Me, Ze = () => (Qe(!0), ke.k.setItem(ge, !0), (0, Oe.j)() || Ue.i.cU("showShopTouchTutorial"), setTimeout((() => {
        Qe(!1)
      }), 7e3));
      (0, Be.useEffect)((() => {
        let ee;
        const Me = Ue.i.subscribe("showShopTutorial", (() => {
          me() && (ee = Ze())
        }));
        return () => {
          clearTimeout(ee), Ue.i.unsubscribe(Me)
        }
      }), [Me]);
      const Se = (0, Be.useRef)();
      return (0, Fe.i)("currencyAmounts", (ee => {
        if (me()) {
          let Pe = !1;
          const Be = Ke.e.get("shopInfo");
          for (const fe in Be) {
            for (const Ee in Be[fe].items) {
              var Me;
              const Ne = Be[fe].items[Ee];
              if (void 0 !== Ne.currency && ee[Ne.currency] && Ne.cost <= ee[Ne.currency].amount && (null === (Me = Ne.hidden) || void 0 === Me || !Me)) {
                Pe = !0;
                break
              }
            }
            if (Pe) break
          }
          Pe && (Se.current = Ze())
        }
      })), (0, Be.useEffect)((() => () => {
        clearTimeout(Se.current)
      }), [Me]), !Ne || fe && !Ee ? null : (0, re.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: Pe && !fe ? null : (0, re.jsx)(ae, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  36108: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee
    });
    var Be = Pe(5525),
      fe = Pe(5533);

    function Ee(ee) {
      let {
        children: Me,
        showing: Pe,
        globallyUniqueKey: Ee,
        alwaysMountChildren: Ne = !1,
        doGameplayStartStopOnShow: Qe = !0,
        keepsMovement: Fe = !1
      } = ee;
      return (0, fe.b)(!0, Pe, Ee, Fe), (0, Be.b)(Qe, Pe), Pe || Ne ? Me : null
    }
  },
  39044: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Fe,
      f: () => Qe,
      g: () => ge
    });
    var Be = Pe(59);
    const fe = new Set,
      Ee = new Set;

    function Ne() {
      for (const ee of Ee) ee()
    }

    function Qe(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, Be.useEffect)((() => ee ? function() {
        const ee = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return fe.add(ee), Ne(), () => {
          fe.delete(ee) && Ne()
        }
      }(Me) : void 0), [ee, Me]), (0, Be.useEffect)((() => {
        ee && Ne()
      }), [ee, Pe])
    }

    function Fe() {
      const ee = [];
      for (const {
          element: Pe
        }
        of fe) {
        var Me;
        if (null === Pe) return {
          anywhere: !0,
          boxes: []
        };
        const Be = null === (Me = Pe.current) || void 0 === Me ? void 0 : Me.getBoundingClientRect();
        Be && Be.width > 0 && ee.push(Be)
      }
      return {
        anywhere: !1,
        boxes: ee
      }
    }

    function ge(ee) {
      return Ee.add(ee), () => {
        Ee.delete(ee)
      }
    }
  },
  36302: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Fe,
      g: () => ge,
      k: () => Ue,
      n: () => Ke,
      p: () => me
    });
    var Be = Pe(59),
      fe = Pe(4539),
      Ee = Pe(2452),
      Ne = Pe(3645),
      Qe = Pe(26);
    const Fe = 8,
      ge = "InGameHeaderContainer",
      Ue = "TopRightElements";

    function Ke(ee) {
      const [Me] = (0, fe.c)(), [Pe, Ne] = (0, Be.useState)(!1);
      return (0, Be.useLayoutEffect)((() => {
        if (!ee) return;
        const Me = document.querySelector(`.${ge}`),
          Pe = document.querySelector(`.${Ue}`),
          Be = () => {
            const Be = ee.getBoundingClientRect(),
              fe = Me ? Me.getBoundingClientRect().right : 0,
              Ee = Pe ? Pe.getBoundingClientRect().left : window.innerWidth,
              Qe = Be.left < fe + Fe,
              ge = Be.right > Ee - Fe;
            Ne(Qe || ge)
          };
        Be();
        const fe = new ResizeObserver(Be);
        return fe.observe(ee), Me && fe.observe(Me), Pe && fe.observe(Pe), () => {
          fe.disconnect()
        }
      }), [ee, Me]), (0, Ee.f)(ee, {
        placement: Pe
      }), Pe
    }
    const ke = `.InGameUi .${ge}`,
      ie = [ke, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      de = 1e3;

    function me(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee,
        Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [fe, ge] = (0, Be.useState)(null);
      return (0, Be.useLayoutEffect)((() => {
        if (!ee) return;
        const Be = new ResizeObserver((() => {
          Ee()
        }));
        Be.observe(ee), Me && Me !== ee && Be.observe(Me);
        let fe = [];

        function Ee() {
          var Ee, Ne, Qe;
          const Ue = ee.getBoundingClientRect(),
            Ke = function() {
              const ee = ie.map((ee => document.querySelector(ee))).filter((ee => null !== ee));
              for (const Me of ee) fe.includes(Me) || Be.observe(Me);
              for (const Me of fe) ee.includes(Me) || Be.unobserve(Me);
              return fe = ee, ee
            }(),
            de = Ke.filter((ee => {
              const Me = ee.getBoundingClientRect();
              return Me.width > 0 && Me.height > 0 && Ue.left < Me.right + Fe && Ue.right > Me.left - Fe
            }));
          if (0 === de.length && !Pe) return void ge(null);
          const me = Ke.find((ee => ee.matches(ke))),
            Oe = Math.max(null !== (Ee = null === me || void 0 === me ? void 0 : me.getBoundingClientRect().bottom) && void 0 !== Ee ? Ee : 0, ...de.map((ee => ee.getBoundingClientRect().bottom))),
            Re = null !== (Ne = null === Me || void 0 === Me || null === (Qe = Me.offsetParent) || void 0 === Qe ? void 0 : Qe.getBoundingClientRect().top) && void 0 !== Ne ? Ne : 0;
          ge(Math.ceil(Oe + Fe / 2) - Math.round(Re))
        }
        const Ue = setInterval(Ee, de);
        Ee(), window.addEventListener("resize", Ee);
        const Ke = (0, Qe.j)(Ne.h, Ee);
        return () => {
          Be.disconnect(), clearInterval(Ue), window.removeEventListener("resize", Ee), Ke()
        }
      }), [ee, Me, Pe]), (0, Ee.f)(ee, {
        placement: fe
      }), fe
    }
  },
  39165: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ne,
      e: () => fe,
      g: () => Ee
    });
    var Be = Pe(59);

    function fe(ee) {
      return Qe(ee, Fe)
    }

    function Ee(ee) {
      return Qe(ee, ge)
    }

    function Ne(ee) {
      return `${Math.floor(ee/60)}:${String(ee%60).padStart(2,"0")}`
    }

    function Qe(ee, Me) {
      const [, Pe] = (0, Be.useState)(null);
      return (0, Be.useEffect)((() => {
        if (0 === ee) return;
        const Be = window.setInterval((() => {
          const Be = Me(ee);
          Pe((Me => (null === Me || void 0 === Me ? void 0 : Me.endsAt) === ee && Me.value === Be ? Me : {
            endsAt: ee,
            value: Be
          }))
        }), 250);
        return () => {
          window.clearInterval(Be)
        }
      }), [ee, Me]), Me(ee)
    }

    function Fe(ee) {
      return (ee - performance.now()) / 1e3
    }

    function ge(ee) {
      return Math.max(0, Math.ceil(Fe(ee)))
    }
  },
  10271: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Qe,
      c: () => ge,
      f: () => Ke,
      g: () => Ue,
      j: () => Fe,
      k: () => ie
    });
    var Be = Pe(26),
      fe = Pe(2359),
      Ee = Pe(1661),
      Ne = Pe(1646);
    const Qe = ee => {
        var Me, Pe;
        return (0, Ne.j)() && null !== (Me = null === (Pe = (0, Ee.f)()) || void 0 === Pe ? void 0 : Pe.getGlyphForNoaAction(ee)) && void 0 !== Me ? Me : null
      },
      Fe = "controllerGlyph:",
      ge = ee => {
        var Me, Pe;
        return null !== (Me = null === (Pe = (0, Ee.f)()) || void 0 === Pe ? void 0 : Pe.getPadGlyphIconName(ee)) && void 0 !== Me ? Me : `${Fe}xbox/${ee}`
      },
      Ue = ee => ee.startsWith(Fe),
      Ke = ee => {
        var Me, Pe;
        return Ue(ee) && null !== (Me = null === (Pe = (0, Ee.f)()) || void 0 === Pe ? void 0 : Pe.getPadGlyphIconUrl(ee)) && void 0 !== Me ? Me : null
      },
      ke = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", Ne.c, fe.f, fe.b],
      ie = ee => {
        const Me = ke.map((Me => Be.i.subscribe(Me, ee)));
        return () => {
          for (const ee of Me) Be.i.unsubscribe(ee)
        }
      }
  },
  10155: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee,
      f: () => fe
    });
    let Be = null;
    const fe = function(ee) {
        const Me = {
          cycle: ee,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Be = Me, () => {
          Be === Me && (Be = null)
        }
      },
      Ee = () => {
        var ee;
        return null !== (ee = Be) && void 0 !== ee && ee.canCycle() ? Be.cycle : null
      }
  },
  41147: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne
    });
    const Be = 4,
      fe = 12e3,
      Ee = 1e3;
    class Ne {
      constructor() {
        let {
          limit: ee = Be,
          windowMs: Me = fe,
          spacingMs: Pe = Ee,
          now: Ne = Date.now
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = ee, this.windowMs = Me, this.spacingMs = Pe, this.now = Ne
      }
      isPacing() {
        return !this.canSendPriority() || this.isPriorityWaiting()
      }
      canSendPriority() {
        return this.prune(), this.sent.length < this.limit && this.now() - this.lastSentAt >= this.spacingMs
      }
      tryStart() {
        for (const ee of this.priority) ee.flush();
        return !this.isPacing() && (this.start(), !0)
      }
      start() {
        this.prune();
        const ee = this.now();
        this.sent.push(ee), this.lastSentAt = ee, this.schedule(), this.notify()
      }
      addPriority(ee) {
        return this.priority.add(ee), () => {
          this.priority.delete(ee)
        }
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      dispose() {
        this.clearTimer(), this.sent = [], this.listeners.clear(), this.priority.clear()
      }
      isPriorityWaiting() {
        for (const ee of this.priority)
          if (ee.waiting()) return !0;
        return !1
      }
      prune() {
        const ee = this.now() - this.windowMs;
        for (; this.sent.length > 0 && this.sent[0] <= ee;) this.sent.shift()
      }
      schedule() {
        this.clearTimer();
        const ee = this.now(),
          Me = this.lastSentAt + this.spacingMs,
          Pe = Math.min(Me > ee ? Me : 1 / 0, this.sent.length > 0 ? this.sent[0] + this.windowMs : 1 / 0);
        Pe !== 1 / 0 && (this.timer = setTimeout((() => {
          this.timer = null, this.prune(), this.schedule(), this.notify()
        }), Math.max(0, Pe - ee)))
      }
      notify() {
        for (const ee of this.listeners) ee()
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
  },
  42302: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => GP
    });
    var Be = Pe(219);
    const fe = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var Ee = Pe(59),
      Ne = Pe(3547),
      Qe = Pe(1251),
      Fe = Pe.n(Qe),
      ge = Pe(24),
      Ue = Pe(1646),
      Ke = Pe(36),
      ke = Pe(1355),
      ie = Pe(39035),
      de = Pe(1697),
      me = Pe(26);
    var Oe = Pe(41101),
      Re = Pe(41099);
    const ue = 2 * Math.PI * 17;

    function Ze(ee, Me, Pe) {
      const {
        santaMarketMinX: Be,
        santaMarketMinZ: fe,
        santaMarketSize: Ee
      } = ee;
      return (0, Re.e)(Me, Pe, {
        mapMinX: Be,
        mapMaxX: Be + Ee,
        mapMinZ: fe,
        mapMaxZ: fe + Ee
      })
    }

    function Se(ee, Me, Pe) {
      return function(ee, Me, Pe, Be, fe) {
        const Ee = Pe / 3,
          Ne = ee => Math.min(2, Math.max(0, Math.floor(ee / Ee)));
        return 3 * Ne(fe - Me) + 2 - Ne(Be - ee)
      }(ee.santaMarketMinX, ee.santaMarketMinZ, ee.santaMarketSize, Me, Pe)
    }
    const re = "secretSantaDistrictEntered",
      Ie = "data-here";
    class De {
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
      update(ee, Me, Pe, Be, fe) {
        const Ee = performance.now(),
          Ne = 100 / ee.santaMarketSize,
          Qe = 4 + .008 * Math.min(1e3, Ee - this.lastAt),
          Fe = Math.hypot(Me - this.lastLeft, Pe - this.lastTop) > Qe * Ne;
        this.lastLeft = Me, this.lastTop = Pe, this.lastAt = Ee;
        const ge = Fe ? -1 : this.here,
          Ue = function(ee, Me, Pe, Be, fe) {
            if (ee >= 0) {
              const Me = 100 / 3,
                Ee = ee % 3 * Me,
                Ne = Math.floor(ee / 3) * Me;
              if (Pe >= Ee - fe && Pe <= Ee + Me + fe && Be >= Ne - fe && Be <= Ne + Me + fe) return ee
            }
            return Me
          }(ge, Be, Me, Pe, 1.5 * Ne);
        if (Ue !== this.here) {
          var Ke, ke;
          this.here = Ue;
          const Me = ee.santaMarketDistricts[Ue];
          ge >= 0 && Ee - (null !== (Ke = this.bannerAt[Ue]) && void 0 !== Ke ? Ke : -1 / 0) >= 8e3 ? (this.bannerAt[Ue] = Ee, this.bannerSeq++, this.setBanner({
            key: Me,
            seq: this.bannerSeq,
            at: Ee
          })) : (null === (ke = this.getBanner()) || void 0 === ke ? void 0 : ke.key) !== Me && this.setBanner(null)
        }
        var ie, de;
        this.here !== this.drawnHere && (null === (ie = this.drawnCell) || void 0 === ie || ie.removeAttribute(Ie), this.drawnCell = fe.querySelector(`[data-district="${this.here}"]`), null === (de = this.drawnCell) || void 0 === de || de.setAttribute(Ie, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(ee) {
        null === ee && null === this.banner || (this.banner = ee, me.i.cU(re, ee))
      }
    }
    const be = {
        blend: "person-walking",
        clues: "magnifying-glass",
        bells: "bells",
        tree: "tree-christmas",
        coal: "coins",
        caught: "eyes",
        coaled: "user-secret"
      },
      ve = ["blend", "clues", "bells", "tree", "coal"],
      ne = "secretSantaGiftedTipNext";
    const Ae = "secretSantaTipChanged";
    class ae {
      constructor() {
        this.shown = null, this.count = 0, this.oB = null, this.hideTimer = null
      }
      ZK(ee) {
        this.clearTimers(), this.oB = setTimeout((() => {
          var Me;
          this.oB = null;
          const {
            tip: Pe,
            next: Be
          } = function(ee, Me) {
            if ("caught" === ee || "coaled" === ee) return {
              tip: ee,
              next: Me
            };
            const Pe = Me % ve.length;
            return {
              tip: ve[Pe],
              next: Pe + 1
            }
          }(ee, null !== (Me = Ke.k.getItem(ne)) && void 0 !== Me ? Me : 0);
          "gifted" === ee && Ke.k.setItem(ne, Be), this.set({
            tip: Pe,
            id: ++this.count
          }), this.hideTimer = setTimeout((() => {
            this.hideTimer = null, this.set(null)
          }), 6e3)
        }), 700)
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      getShown() {
        return this.shown
      }
      set(ee) {
        ee !== this.shown && (this.shown = ee, me.i.cU(Ae, ee))
      }
      clearTimers() {
        this.oB && (clearTimeout(this.oB), this.oB = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class oe {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = ee, this.minSpanMs = Me, this.element = null, this.animation = null
      }
      bind(ee, Me, Pe) {
        this.element = ee, this.run(Me, Pe)
      }
      run(ee) {
        var Me;
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (Me = this.animation) || void 0 === Me || Me.cancel(), this.animation = null, !this.element || null === ee) return;
        const Be = Math.max(1, Pe, this.minSpanMs),
          fe = Be - Pe,
          Ee = ee => Math.max(0, Math.min(1, ee / Be));
        this.animation = this.element.animate([this.at(Ee(Math.max(0, ee) + fe)), this.at(Ee(fe))], {
          duration: Math.max(1, ee),
          fill: "forwards"
        })
      }
    }

    function we() {
      return new oe((ee => ({
        opacity: .5 + .5 * ee
      })), 5e3)
    }
    class Je {
      constructor() {
        this.state = "idle", this.ownRing = !1, this.faded = !1, this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(ee, Me, Pe) {
        var Be, fe;
        this.forgetOldRoundTrips(ee);
        const Ee = ee - this.lastPressAt;
        if (this.lastPressAt = ee, Ee < this.quietMs() || this.awaitingTimedOut(ee) || "idle" !== this.state || Pe || ee < this.cooldownUntil || null === Me) return 0;
        const Ne = Math.max(0, Me.awaySpeed) * ((null !== (Be = this.averageRoundTrip) && void 0 !== Be ? Be : 300) / 1e3);
        return Me.distance + Ne > 3.5 ? 0 : (this.state = "predicted", this.predictedAt = ee, this.ownRing = !0, this.faded = !1, 500 + (null !== (fe = this.averageRoundTrip) && void 0 !== fe ? fe : 0))
      }
      turnedAway(ee, Me, Pe) {
        if (!this.mayTurnAway(ee)) return !1;
        const Be = 4.6 * (this.averageRoundTrip + 150) / 1e3;
        return !(Me <= 40 + (Be >= Pe ? 180 : 180 * Math.asin(Be / Pe) / Math.PI) && Pe <= 5 + Math.max(.5, Be)) && (this.faded = !0, !0)
      }
      mayTurnAway(ee) {
        return null !== this.averageRoundTrip && "idle" !== this.state && this.ownRing && !this.faded && ee - this.predictedAt <= 350
      }
      ZK(ee, Me, Pe) {
        const Be = Me > 0 || !Pe,
          fe = "predicted" === this.state;
        return Pe && (this.cooldownUntil = ee + 1e3), Be && fe ? this.learnRoundTrip(ee, ee - this.predictedAt) : Be && this.awaitingTimedOut(ee) && (this.timedOutPressAt = null), Me > 0 ? (this.state = "confirmed", fe ? null : (this.ownRing = !1, this.faded = !1, {
          kind: "start",
          ms: Me
        })) : "idle" === this.state ? null : (this.state = "idle", this.faded && !Pe ? null : {
          kind: "end",
          done: Pe
        })
      }
      expired(ee) {
        var Me;
        return !("predicted" !== this.state || ee - this.predictedAt < 1200 + (null !== (Me = this.averageRoundTrip) && void 0 !== Me ? Me : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(ee, ee - this.predictedAt), !this.faded)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var ee;
        const Me = this.recentRoundTrips.reduce(((ee, Me) => {
          let {
            ms: Pe
          } = Me;
          return Math.max(ee, Pe)
        }), null !== (ee = this.averageRoundTrip) && void 0 !== ee ? ee : 0);
        return Math.max(300, Me > 0 ? 1.5 * Me + 300 : 1e3)
      }
      awaitingTimedOut(ee) {
        return null !== this.timedOutPressAt && ee - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(ee) {
        for (; this.recentRoundTrips.length > 0 && ee - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(ee, Me) {
        const Pe = Math.min(2e3, Math.max(0, Me));
        this.averageRoundTrip = null === this.averageRoundTrip ? Pe : this.averageRoundTrip + .3 * (Pe - this.averageRoundTrip), this.recentRoundTrips.push({
          at: ee,
          ms: Pe
        })
      }
    }
    const Xe = "secretSantaHudChanged",
      le = "SecretSantaHudShown",
      Ge = "SecretSantaMatchOrFinish",
      Ve = "SecretSantaNaughtyLock",
      ye = ["Wrapping", "Naughty", "Cancelled"],
      Le = {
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
    class Ce {
      constructor(ee) {
        this.onWrapStart = ee, this.view = Le, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new oe((ee => ({
          strokeDashoffset: 1 - ee
        }))), this.targetGlow = we(), this.circleFade = we(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new Je, this.district = new De, this.tips = new ae, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = ee => {
          this.map = ee, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = ee => {
          this.arrow = ee, this.drawnArrow = ""
        }, this.bindCountdown = ee => {
          this.countdown.bind(ee, this.hintMsLeft())
        }, this.bindTargetGlow = ee => {
          this.targetGlow.bind(ee, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = ee => {
          this.circleFade.bind(ee, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = ee => {
          var Me;
          this.stopRing(), this.ring = ee, this.ringFill = null !== (Me = null === ee || void 0 === ee ? void 0 : ee.querySelector(".SecretSantaRingFill")) && void 0 !== Me ? Me : null;
          const Pe = this.view.naughtyEndsAt - performance.now();
          ee && Pe > 0 && this.runRing("Naughty", Pe)
        }, this.bindFlash = ee => {
          var Me;
          null === (Me = this.flashAnimation) || void 0 === Me || Me.cancel(), this.flashAnimation = null, this.flash = ee
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(ee) {
        this.district.reset(), this.tips.clear(), this.cU({
          ...this.view,
          market: ee,
          bells: 0
        })
      }
      receiveBells(ee) {
        ee !== this.view.bells && this.cU({
          ...this.view,
          bells: ee
        })
      }
      receiveHint(ee) {
        const Me = this.view.hint,
          Pe = We(this.view.nextHintAt, performance.now() + ee.santaHintNextInMs, 1e3),
          Be = Pe > this.view.nextHintAt,
          fe = !Me || Me.santaHintContract !== ee.santaHintContract || Me.santaHintDistrict !== ee.santaHintDistrict || Me.santaHintCircleX !== ee.santaHintCircleX || Me.santaHintCircleZ !== ee.santaHintCircleZ,
          Ee = "hunting" === ee.santaHintState && (Be || fe) ? this.view.pulse + 1 : this.view.pulse;
        Ee !== this.view.pulse && (this.targetFreshAt = performance.now()), this.cU({
          ...this.view,
          hint: ee,
          nextHintAt: Pe,
          pulse: Ee
        }), this.restartCountdown()
      }
      receiveStatus(ee) {
        var Me, Pe;
        const Be = performance.now(),
          fe = We(this.view.endsAt, Be + ee.santaStatusMsLeft),
          Ee = ee.santaStatusNaughtyMs > 0 ? We(this.view.naughtyEndsAt, Be + ee.santaStatusNaughtyMs) : 0,
          Ne = 0 !== Ee && 0 === this.view.naughtyEndsAt,
          Qe = null !== (Me = ee.santaStatusTreeLitInMs) && void 0 !== Me ? Me : null,
          Fe = null === Qe ? 0 : We(this.view.treeLitAt, Be + Qe);
        this.cU({
          ...this.view,
          status: ee,
          endsAt: fe,
          naughtyEndsAt: Ee,
          treeLitAt: Fe,
          shown: ee.santaStatusMsLeft > 0
        }), this.scheduleEnd(fe - Be), Ne ? this.runRing("Naughty", ee.santaStatusNaughtyMs) : 0 === Ee && null !== (Pe = this.ring) && void 0 !== Pe && Pe.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(ee, Me) {
        if (!this.view.shown) return !1;
        const Pe = this.wrap.press(ee, Me, this.view.naughtyEndsAt > ee);
        return Pe > 0 && this.startWrapRing(Math.max(1, Pe - (performance.now() - ee))), Pe > 0
      }
      aimAtWrap(ee, Me) {
        const Pe = performance.now();
        return this.wrap.turnedAway(Pe, ee, Me) && this.endWrapRing(!1), this.wrap.mayTurnAway(Pe)
      }
      receiveWrap(ee, Me) {
        const Pe = this.wrap.ZK(performance.now(), ee, Me);
        "start" === (null === Pe || void 0 === Pe ? void 0 : Pe.kind) ? this.startWrapRing(Pe.ms): "end" === (null === Pe || void 0 === Pe ? void 0 : Pe.kind) && (Pe.done && this.ring && !this.ring.classList.contains("Wrapping") && this.runRing("Wrapping", 1), this.endWrapRing(Pe.done))
      }
      snowBlink() {
        var ee, Me, Pe;
        null === (ee = this.flashAnimation) || void 0 === ee || ee.cancel();
        this.flashAnimation = null !== (Me = null === (Pe = this.flash) || void 0 === Pe ? void 0 : Pe.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== Me ? Me : null
      }
      frame(ee, Me) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: Pe,
          hint: Be
        } = this.view;
        if (!this.view.shown || !Pe || !Me || !this.arrow || !this.map) return;
        const [fe, Ee] = Ze(Pe, Me[0], Me[2]), Ne = Math.min(100, Math.max(0, fe)), Qe = Math.min(100, Math.max(0, Ee)), Fe = Math.min(95, Math.max(5, Ne)), ge = Math.min(95, Math.max(5, Qe)), Ue = Math.round(180 * function(ee) {
          return ee - Oe.g
        }(ee) / Math.PI), Ke = `${Fe.toFixed(1)}% ${ge.toFixed(1)}% ${Ue}`;
        Ke !== this.drawnArrow && (this.drawnArrow = Ke, this.arrow.style.left = `${Fe.toFixed(1)}%`, this.arrow.style.top = `${ge.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${Ue}deg)`), this.district.update(Pe, Ne, Qe, Se(Pe, Me[0], Me[2]), this.map);
        const ke = "hunting" === (null === Be || void 0 === Be ? void 0 : Be.santaHintState) ? Be : null,
          ie = null !== ke && function(ee, Me) {
            let [Pe, , Be] = Me;
            const {
              santaHintCircleX: fe,
              santaHintCircleZ: Ee,
              santaHintCircleR: Ne
            } = ee;
            return null !== fe && null !== Ee && Ne > 0 && Math.hypot(Pe - fe, Be - Ee) <= Ne
          }(ke, Me);
        ie !== this.drawnInCircle && (this.drawnInCircle = ie, this.map.toggleAttribute("data-in-circle", ie))
      }
      dispose() {
        var ee;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(Ge), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (ee = this.flashAnimation) || void 0 === ee || ee.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(le, Ve), this.view = Le
      }
      cU(ee) {
        this.view = ee, document.body.classList.toggle(le, ee.shown), document.body.classList.toggle(Ve, ee.shown && 0 !== ee.naughtyEndsAt), ee.shown && (this.clearFinishEnd(), document.body.classList.add(Ge)), me.i.cU(Xe, ee, !0)
      }
      scheduleEnd(ee) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.cU({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(Ge)
          }), 13e3)
        }), ee)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var ee;
        return "hunting" === (null === (ee = this.view.hint) || void 0 === ee ? void 0 : ee.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const ee = this.hintMsLeft();
        this.countdown.run(ee), this.targetGlow.run(ee, this.targetFadeMs()), this.circleFade.run(ee, this.targetFadeMs())
      }
      runRing(ee, Me) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(ee);
        const [Pe, Be] = "Wrapping" === ee ? [ue, 0] : [0, ue], fe = [{
          strokeDashoffset: Pe
        }, {
          strokeDashoffset: Be
        }], Ee = this.ringFill.animate(fe, {
          duration: Me,
          fill: "forwards"
        });
        this.ringAnimation = Ee, "Naughty" === ee && (Ee.onfinish = () => {
          this.ringAnimation === Ee && this.stopRing()
        })
      }
      startWrapRing(ee) {
        this.runRing("Wrapping", ee), this.onWrapStart()
      }
      endWrapRing(ee) {
        const Me = this.ring;
        if (null === Me || void 0 === Me || !Me.classList.contains("Wrapping")) return;
        var Pe, Be;
        ee ? null === (Pe = this.ringAnimation) || void 0 === Pe || Pe.finish() : null === (Be = this.ringAnimation) || void 0 === Be || Be.pause();
        Me.classList.toggle("Cancelled", !ee);
        const fe = Me.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: ee ? 1.6 : .8
        }], {
          duration: ee ? 350 : 300,
          easing: ee ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = fe, fe.onfinish = () => {
          this.ringEndAnimation === fe && this.stopRing()
        }
      }
      stopRing() {
        var ee, Me, Pe;
        null === (ee = this.ringAnimation) || void 0 === ee || ee.cancel(), null === (Me = this.ringEndAnimation) || void 0 === Me || Me.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (Pe = this.ring) || void 0 === Pe || Pe.classList.remove(...ye)
      }
    }

    function We(ee, Me) {
      return 0 === ee || Me - ee > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? Me : Math.min(ee, Me)
    }
    var Ye = Pe(1456);
    const Te = "secretSantaControlsShown",
      xe = (0, Ee.memo)((function(ee) {
        let {
          controller: Me
        } = ee;
        const {
          isTouchScreen: Pe
        } = (0, ge.o)(["isTouchScreen"]), Be = (0, Ue.u)(), {
          t: fe
        } = (0, ke.A)(), Ne = (0, de.i)(Xe, Me.getView()).shown, Qe = (0, ie.k)(), [me] = (0, Ee.useState)((() => {
          var ee;
          return null !== (ee = Ke.k.getItem(Te)) && void 0 !== ee ? ee : 0
        })), [Oe, Re] = (0, Ee.useState)(me >= 2), [ue, Ze] = (0, Ee.useState)(!1), Se = (0, Ee.useRef)(!1), re = !Oe && ue && Ne && (!Pe || Be);
        return (0, Ee.useEffect)((() => {
          if (!Ne || ue || Oe) return;
          const ee = setTimeout((() => {
            Ze(!0)
          }), 16500);
          return () => {
            clearTimeout(ee)
          }
        }), [Ne, ue, Oe]), (0, Ee.useEffect)((() => {
          !re || Qe || Se.current || (Se.current = !0, Ke.k.setItem(Te, me + 1))
        }), [re, Qe, me]), (0, ie.o)(re ? "secretSanta" : null, Qe, (() => {
          Re(!0)
        })), re ? (0, Ye.jsxs)("div", {
          className: Fe()("ControlsTutorialDiv", {
            Covered: Qe
          }),
          children: [(0, Ye.jsx)(ie.j, {}), (0, Ye.jsx)(ie.e, {
            header: "Jump",
            noaAction: "jump"
          }), (0, Ye.jsx)(ie.e, {
            header: fe("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), Be && (0, Ye.jsx)(ie.e, {
            header: fe("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var He = Pe(39134),
      qe = Pe(4857),
      ze = Pe(36302),
      pe = Pe(1266),
      ce = Pe(2454),
      je = Pe(2452),
      se = Pe(1585),
      he = Pe(39165);
    const te = (0, Ee.memo)((function(ee) {
      let {
        controller: Me,
        naughtyEndsAt: Pe
      } = ee;
      return (0, Ye.jsxs)("div", {
        ref: Me.bindRing,
        className: "SecretSantaRing",
        children: [(0, Ye.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, Ye.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, Ye.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: ue,
              strokeDashoffset: ue
            }
          })]
        }), Pe > 0 && (0, Ye.jsx)(eM, {
          endsAt: Pe
        })]
      })
    }));

    function eM(ee) {
      let {
        endsAt: Me
      } = ee;
      const {
        t: Pe
      } = (0, ke.A)(), Be = (0, he.g)(Me);
      return Be <= 0 ? null : (0, Ye.jsxs)("div", {
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, Ye.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, Ye.jsx)(se.c, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", Pe("secretSantaHud:naughty")]
        }), (0, Ye.jsx)("span", {
          children: Pe("secretSantaHud:naughtyWait", {
            seconds: Be
          })
        })]
      })
    }
    const MM = "user-magnifying-glass",
      PM = "tree-christmas",
      BM = {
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

    function fM(ee) {
      return ee && BM[ee] || "snowflake"
    }
    const EM = "SecretSantaDistrictBanner",
      NM = {
        animationDuration: "2200ms"
      },
      QM = (0, Ee.memo)((function(ee) {
        let {
          controller: Me
        } = ee;
        const {
          t: Pe
        } = (0, ke.A)(), Be = (0, de.i)(re, Me.district.getBanner());
        return Be ? (0, Ye.jsxs)("div", {
          className: Fe()(EM, `District-${Be.key}`),
          style: NM,
          children: [(0, Ye.jsx)("span", {
            className: "SecretSantaDistrictBannerIcon",
            children: (0, Ye.jsx)(se.c, {
              name: fM(Be.key)
            })
          }), Pe(`secretSantaHud:district_${Be.key}`)]
        }, Be.seq) : null
      }));
    var FM = Pe(2306),
      gM = Pe(1426);
    const UM = "\x01",
      KM = "\x02";

    function kM(ee) {
      let {
        scarf: Me,
        className: Pe
      } = ee;
      const {
        t: Be
      } = (0, ke.A)();
      return (0, Ye.jsxs)("span", {
        className: Fe()("SecretSantaScarf", `Scarf-${Me}`, Pe),
        children: [(0, Ye.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), Be(`secretSantaHud:scarfName_${Me}`)]
      })
    }
    const iM = {
      santa: "hat-santa",
      elf: "hat-wizard",
      bobble: "hat-winter",
      antlers: "deer"
    };

    function dM(ee) {
      let {
        hat: Me,
        className: Pe
      } = ee;
      const {
        t: Be
      } = (0, ke.A)();
      return (0, Ye.jsxs)("span", {
        className: Fe()("SecretSantaHat", `Hat-${Me}`, Pe),
        children: [(0, Ye.jsx)(se.c, {
          name: iM[Me]
        }), " ", Be(`secretSantaHud:hatName_${Me}`)]
      })
    }

    function mM(ee) {
      let {
        scarf: Me,
        hat: Pe
      } = ee;
      const {
        t: Be
      } = (0, ke.A)();
      return (0, Ye.jsx)(Ye.Fragment, {
        children: OM(Be("secretSantaHud:lookName", {
          scarf: UM,
          hat: KM
        }), (0, Ye.jsx)(kM, {
          scarf: Me
        }), (0, Ye.jsx)(dM, {
          hat: Pe
        }))
      })
    }

    function OM(ee) {
      for (var Me = arguments.length, Pe = new Array(Me > 1 ? Me - 1 : 0), Be = 1; Be < Me; Be++) Pe[Be - 1] = arguments[Be];
      const fe = [];
      return ee.split(UM).forEach(((ee, Me) => {
        Me > 0 && fe.push(Pe[0]), ee.split(KM).forEach(((ee, Me) => {
          Me > 0 && fe.push(Pe[1]), fe.push(ee)
        }))
      })), fe.map(((ee, Me) => (0, Ye.jsx)(Ee.Fragment, {
        children: ee
      }, Me)))
    }
    const RM = {
        circle: {
          icon: MM,
          text: "secretSantaHud:circleNote"
        },
        lit: {
          icon: PM,
          text: "secretSantaHud:targetLit"
        }
      },
      uM = (0, Ee.memo)((function(ee) {
        var Me, Pe, Be;
        let {
          controller: fe,
          market: Ne,
          hint: Qe,
          nextHintAt: ge,
          pulse: Ue
        } = ee;
        const {
          t: Ke
        } = (0, ke.A)(), ie = (0, FM.h)("hiddenPlayerNames"), de = null !== (Me = null === Qe || void 0 === Qe ? void 0 : Qe.santaHintState) && void 0 !== Me ? Me : "none", me = null !== (Pe = null === Qe || void 0 === Qe ? void 0 : Qe.santaHintTargetName) && void 0 !== Pe ? Pe : null, Oe = null !== me && (0, Ye.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, gM.g)(me, ie)
        }), Re = "hunting" === de && null !== Qe, ue = Re && !0 === Qe.santaHintTreeLit, Ze = function(ee, Me) {
          const [Pe, Be] = (0, Ee.useState)(null);
          Me && (null === Pe || void 0 === Pe ? void 0 : Pe.contract) !== ee && Be({
            contract: ee,
            until: performance.now() + 8e3
          });
          const fe = (null === Pe || void 0 === Pe ? void 0 : Pe.contract) === ee ? Pe.until : 0,
            Ne = (0, he.g)(fe);
          0 !== fe && 0 === Ne && Be({
            contract: ee,
            until: 0
          });
          return Me && Ne > 0
        }(null !== (Be = null === Qe || void 0 === Qe ? void 0 : Qe.santaHintContract) && void 0 !== Be ? Be : 0, Re && Qe.santaHintCircleR > 0 && !ue);
        let Se, re = `${de}-${null!==me&&void 0!==me?me:""}`;
        if (Qe && "none" !== de && Oe)
          if ("lost" === de) Se = (0, Ye.jsxs)(Ye.Fragment, {
            children: [(0, Ye.jsx)(se.c, {
              name: "snowflake",
              className: "SecretSantaLostLineIcon"
            }), " ", OM(Ke("secretSantaHud:lostLine", {
              name: UM
            }), Oe)]
          });
          else if (null !== Qe.santaHintScarf) {
          var Ie, De;
          re += `-scarf-${Qe.santaHintScarf}-${null!==(Ie=Qe.santaHintHat)&&void 0!==Ie?Ie:""}`, Se = OM(Ke("secretSantaHud:lookingFor", {
            name: UM,
            clue: KM
          }), Oe, (0, Ye.jsx)(SM, {
            scarf: Qe.santaHintScarf,
            hat: null !== (De = Qe.santaHintHat) && void 0 !== De ? De : null
          }))
        } else {
          const ee = null === Ne || void 0 === Ne ? void 0 : Ne.santaMarketDistricts[Qe.santaHintDistrict];
          re += `-district-${null!==ee&&void 0!==ee?ee:"?"}`, Se = OM(Ke("secretSantaHud:findIn", {
            name: UM,
            district: KM
          }), Oe, (0, Ye.jsxs)("span", {
            className: Fe()("SecretSantaClueChip", "SecretSantaDistrictName", void 0 !== ee && `District-${ee}`),
            children: [(0, Ye.jsx)(se.c, {
              name: fM(ee)
            }), " ", void 0 !== ee ? Ke(`secretSantaHud:district_${ee}`) : "?"]
          }))
        } else Se = Ke("secretSantaHud:finding");
        const [be, ve] = (0, Ee.useState)({
          key: re,
          pulse: Ue
        });
        be.key !== re && ve({
          key: re,
          pulse: Ue
        });
        const ne = be.key === re && Ue !== be.pulse;
        return (0, Ye.jsxs)("div", {
          className: Fe()("SecretSantaTarget", `State-${de}`),
          children: [Se, "hunting" === de && (0, Ye.jsxs)(Ye.Fragment, {
            children: [(0, Ye.jsx)(ZM, {
              controller: fe,
              nextHintAt: ge,
              note: ue ? "lit" : Ze ? "circle" : null
            }), ne && (0, Ye.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, Ue)]
          })]
        }, re)
      }));

    function ZM(ee) {
      let {
        controller: Me,
        nextHintAt: Pe,
        note: Be
      } = ee;
      const {
        t: fe
      } = (0, ke.A)(), Ne = (0, he.g)(Pe), [Qe, Fe] = (0, Ee.useState)(null), [ge, Ue] = (0, Ee.useState)(null);
      (0, Ee.useLayoutEffect)((() => {
        if (!Qe) return;
        const ee = () => {
          const ee = Qe.offsetWidth,
            Me = Qe.offsetHeight;
          Ue((Pe => Pe && Pe.width === ee && Pe.height === Me ? Pe : {
            width: ee,
            height: Me
          }))
        };
        ee();
        const Me = new ResizeObserver(ee);
        return Me.observe(Qe), () => {
          Me.disconnect()
        }
      }), [Qe]);
      return (0, Ye.jsxs)(Ye.Fragment, {
        children: [(0, Ye.jsx)("div", {
          ref: Fe,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: ge && ge.width > 8 && ge.height > 8 && (0, Ye.jsx)("svg", {
            viewBox: `0 0 ${ge.width} ${ge.height}`,
            children: (0, Ye.jsx)("path", {
              ref: Me.bindCountdown,
              d: `M${ge.width/2} 2H${ge.width-2}V${ge.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === Be ? (0, Ye.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, Ye.jsx)(se.c, {
            name: "arrows-rotate"
          }), " ", fe("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, Ne)
          })]
        }) : (0, Ye.jsx)(rM, {
          kind: Be
        }, Be)]
      })
    }

    function SM(ee) {
      let {
        scarf: Me,
        hat: Pe
      } = ee;
      return (0, Ye.jsxs)(Ye.Fragment, {
        children: [(0, Ye.jsx)(kM, {
          scarf: Me,
          className: "SecretSantaClueChip"
        }), null !== Pe && (0, Ye.jsxs)(Ye.Fragment, {
          children: [(0, Ye.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, Ye.jsx)(dM, {
            hat: Pe,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function rM(ee) {
      let {
        kind: Me
      } = ee;
      const {
        t: Pe
      } = (0, ke.A)(), {
        icon: Be,
        text: fe
      } = RM[Me];
      return (0, Ye.jsxs)("div", {
        className: Fe()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${Me}`),
        children: [(0, Ye.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, Ye.jsx)(se.c, {
            name: Be
          })
        }), " ", Pe(fe)]
      })
    }
    const IM = "SecretSantaTip",
      DM = (0, Ee.memo)((function(ee) {
        let {
          controller: Me
        } = ee;
        const {
          t: Pe
        } = (0, ke.A)(), Be = (0, de.i)(Ae, Me.tips.getShown());
        return Be ? (0, Ye.jsxs)("div", {
          className: IM,
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, Ye.jsx)("span", {
            className: "SecretSantaTipIcon",
            children: (0, Ye.jsx)(se.c, {
              name: be[Be.tip]
            })
          }), (0, Ye.jsxs)("span", {
            className: "SecretSantaTipText",
            children: [(0, Ye.jsxs)("span", {
              className: "SecretSantaTipTitle",
              children: [(0, Ye.jsx)(se.c, {
                name: "lightbulb"
              }), " ", Pe("secretSantaHud:tipTitle")]
            }), (0, Ye.jsx)("span", {
              className: "SecretSantaTipLine",
              children: Pe(`secretSantaHud:tip_${Be.tip}`)
            })]
          })]
        }, Be.id) : null
      }));

    function bM(ee) {
      let {
        litAt: Me,
        hunters: Pe
      } = ee;
      const {
        t: Be
      } = (0, ke.A)(), fe = (0, he.g)(Me);
      return (0, Ye.jsxs)("span", {
        className: Fe()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: fe <= 0
        }),
        children: [(0, Ye.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, Ye.jsx)(se.c, {
            name: PM
          })
        }), " ", fe > 0 ? Be("secretSantaHud:treeLightsOn", {
          seconds: fe
        }) : Be(Pe > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function vM(ee) {
      let {
        on: Me
      } = ee;
      return (0, Ye.jsx)("span", {
        className: Fe()("SecretSantaTreeLightString", {
          On: Me
        }),
        "aria-hidden": "true"
      })
    }
    const nM = (0, Ee.memo)((function(ee) {
      var Me, Pe;
      let {
        controller: Be,
        market: Ee,
        hint: Ne,
        pulse: Qe,
        treeLightsOn: ge
      } = ee;
      const {
        t: Ue
      } = (0, ke.A)(), Ke = null !== (Me = null === Ne || void 0 === Ne ? void 0 : Ne.santaHintState) && void 0 !== Me ? Me : "none", ie = "hunting" === Ke && Ne ? Ne.santaHintDistrict : -1, de = null !== (Pe = null === Ee || void 0 === Ee ? void 0 : Ee.santaMarketDistricts) && void 0 !== Pe ? Pe : fe, me = "hunting" === Ke && Ee && Ne ? function(ee, Me) {
        const {
          santaHintCircleX: Pe,
          santaHintCircleZ: Be,
          santaHintCircleR: fe,
          santaHintContract: Ee
        } = Me;
        if (null === Pe || null === Be || fe <= 0) return null;
        const [Ne, Qe] = Ze(ee, Pe, Be), Fe = 200 * fe / ee.santaMarketSize, ge = AM(Ne), Ue = Math.sqrt(Math.max(0, (Fe / 2) ** 2 - (ge - Ne) ** 2)), Ke = AM(Qe - Ue >= 9 ? Qe - Ue : Qe + Ue);
        return {
          left: Ne,
          top: Qe,
          size: Fe,
          contract: Ee,
          badgeLeft: ge,
          badgeTop: Ke
        }
      }(Ee, Ne) : null;
      return (0, Ye.jsxs)("div", {
        ref: Be.bindMap,
        className: Fe()("SecretSantaMinimap", `State-${Ke}`, {
          WithCircle: null !== me
        }),
        children: [(0, Ye.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, Ye.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: de.map(((ee, Me) => (0, Ye.jsxs)("div", {
            className: Fe()("SecretSantaDistrict", `District-${ee}`, {
              Target: Me === ie
            }),
            "data-district": Me,
            children: [(0, Ye.jsx)("span", {
              className: "SecretSantaDistrictIcon",
              children: (0, Ye.jsx)(se.c, {
                name: fM(ee)
              })
            }), (0, Ye.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: Ue(`secretSantaHud:district_${ee}`)
            }), "greatTree" === ee && (0, Ye.jsx)(vM, {
              on: ge
            })]
          }, ee)))
        }), ie >= 0 && (0, Ye.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: {
            left: ie % 3 * (100 / 3) + "%",
            top: Math.floor(ie / 3) * (100 / 3) + "%"
          },
          children: [(0, Ye.jsx)("div", {
            ref: Be.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, Ye.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, Qe)]
        }), me && (0, Ye.jsxs)("div", {
          ref: Be.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, Ye.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${me.left}%`,
              top: `${me.top}%`,
              width: `${me.size}%`,
              height: `${me.size}%`
            }
          }, me.contract), (0, Ye.jsx)("span", {
            className: "SecretSantaCircleBadge",
            style: {
              left: `${me.badgeLeft}%`,
              top: `${me.badgeTop}%`
            },
            children: (0, Ye.jsx)(se.c, {
              name: MM
            })
          }, `badge-${me.contract}`)]
        }), (0, Ye.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, Ye.jsx)("div", {
            ref: Be.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, Ye.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, Ye.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, Ye.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, Ye.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === Ke && (0, Ye.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, Ye.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, Ye.jsx)(se.c, {
              name: "snowflake"
            })
          }), (0, Ye.jsx)("span", {
            className: "SmallTextBold",
            children: Ue("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function AM(ee) {
      return Math.min(91, Math.max(9, ee))
    }

    function aM(ee) {
      let {
        bells: Me
      } = ee;
      return (0, Ye.jsx)("div", {
        className: Fe()("SecretSantaFrost", `Bells-${Me}`),
        "aria-hidden": "true",
        children: (0, Ye.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function oM(ee) {
      let {
        bells: Me
      } = ee;
      const {
        t: Pe
      } = (0, ke.A)();
      return (0, Ye.jsxs)("span", {
        className: Fe()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${Me}`),
        children: [(0, Ye.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, Ye.jsx)(se.c, {
            name: "bell"
          })
        }), " ", Pe(2 === Me ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }

    function wM(ee) {
      let {
        controller: Me
      } = ee;
      const Pe = (0, de.i)(Xe, Me.getView());
      return (0, Ye.jsxs)(Ye.Fragment, {
        children: [Pe.shown && (0, Ye.jsx)(aM, {
          bells: Pe.bells
        }), (0, Ye.jsx)("div", {
          ref: Me.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, Ye.jsx)(te, {
          controller: Me,
          naughtyEndsAt: Pe.naughtyEndsAt
        }), Pe.shown && (0, Ye.jsxs)(Ye.Fragment, {
          children: [(0, Ye.jsx)(yM, {
            controller: Me,
            status: Pe.status,
            endsAt: Pe.endsAt,
            bells: Pe.bells,
            treeLitAt: Pe.treeLitAt
          }), (0, Ye.jsx)(JM, {
            controller: Me,
            market: Pe.market,
            hint: Pe.hint,
            pulse: Pe.pulse,
            treeLightsOn: 0 !== Pe.treeLitAt
          }), (0, Ye.jsx)(He.i, {
            children: (0, Ye.jsx)(uM, {
              controller: Me,
              market: Pe.market,
              hint: Pe.hint,
              nextHintAt: Pe.nextHintAt,
              pulse: Pe.pulse
            })
          })]
        })]
      })
    }

    function JM(ee) {
      let {
        controller: Me,
        market: Pe,
        hint: Be,
        pulse: fe,
        treeLightsOn: Ne
      } = ee;
      const [Qe, Fe] = (0, Ee.useState)(null);
      return (0, qe.k)(Qe, XM), (0, ce.k)(ce.h, Qe), (0, Ye.jsx)("div", {
        ref: Fe,
        className: "SecretSantaMapPanel",
        children: (0, Ye.jsx)(nM, {
          controller: Me,
          market: Pe,
          hint: Be,
          pulse: fe,
          treeLightsOn: Ne
        })
      })
    }

    function XM(ee) {
      const Me = () => {
        const Me = ee.getBoundingClientRect();
        let Pe = 0;
        for (const ee of VM()) ee.left < Me.right && ee.right > Me.left && (Pe = Math.max(Pe, ee.bottom));
        const Be = (0, qe.i)(Me.left, Me.right, Pe);
        lM(ee, "--ss-map-top", Pe + 6), lM(ee, "--ss-map-bottom", null === Be ? null : (0, qe.h)(ee) - Be + 6)
      };
      Me();
      const Pe = GM(Me);
      return {
        layout: Me,
        clear: () => {
          Pe(), ee.style.removeProperty("--ss-map-top"), ee.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function lM(ee, Me, Pe) {
      const Be = null === Pe ? "" : `${Math.ceil(Pe)}px`;
      ee.style.getPropertyValue(Me) !== Be && ee.style.setProperty(Me, Be)
    }

    function GM(ee) {
      const Me = document.querySelector(`.${ze.k}`),
        Pe = new ResizeObserver(ee);
      for (const Ee of [document.querySelector(`.${ze.g}`), Me]) Ee && Pe.observe(Ee);
      const Be = new MutationObserver(ee),
        fe = null === Me || void 0 === Me ? void 0 : Me.querySelector(".TopRightElementsRight");
      return fe && Be.observe(fe, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        Pe.disconnect(), Be.disconnect()
      }
    }

    function VM() {
      const ee = `.${ze.k}`,
        Me = document.querySelectorAll(`.${ze.g}, ${ee} .TopRightIcon:not(.TopRightTray *), ${ee} .CondensedSocialBarInner`);
      return Array.from(Me, (ee => ee.getBoundingClientRect())).filter((ee => ee.width > 0 && ee.height > 0))
    }
    const yM = (0, Ee.memo)((function(ee) {
      let {
        controller: Me,
        status: Pe,
        endsAt: Be,
        bells: fe,
        treeLitAt: Ne
      } = ee;
      const {
        t: Qe
      } = (0, ke.A)(), [Fe, ge] = (0, Ee.useState)(null), [Ue, Ke] = (0, Ee.useState)(null);
      return function(ee) {
        (0, Ee.useLayoutEffect)((() => {
          if (!ee) return;
          const Me = document.documentElement;
          let Pe = 0,
            Be = window.innerWidth,
            fe = "";
          const Ee = () => {
              ee.style.removeProperty("top");
              const Be = VM(),
                Ee = Array.from(ee.children).filter((ee => ee instanceof HTMLElement && !ee.classList.contains(EM) && !ee.classList.contains(IM))),
                Ne = ee.getBoundingClientRect(),
                Qe = Ee.map((ee => {
                  const Me = Ne.left + ee.offsetLeft,
                    Pe = Ne.top + ee.offsetTop;
                  return {
                    left: Me,
                    right: Me + ee.offsetWidth,
                    top: Pe,
                    bottom: Pe + ee.offsetHeight
                  }
                }));
              let Fe = 0;
              for (let ee = 0; ee < Be.length; ee++) {
                let ee = Fe;
                for (const Me of Qe)
                  for (const Pe of Be) {
                    Me.left < Pe.right + ze.e && Me.right > Pe.left - ze.e && Me.top + Fe < Pe.bottom + 4 && Me.bottom + Fe > Pe.top && (ee = Math.max(ee, Math.ceil(Pe.bottom + 4 - Me.top)))
                  }
                if (ee === Fe) break;
                Fe = ee
              }
              Fe > 0 && (ee.style.top = `${ee.getBoundingClientRect().top+Fe}px`), ee.style.top !== fe && (fe = ee.style.top, je.c.changed());
              const ge = Math.max(0, ...Qe.map((ee => ee.bottom - Ne.top)));
              (0, pe.e)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (Pe = Math.max(Pe, Math.ceil(ee.getBoundingClientRect().top + ge)), Me.style.setProperty("--ss-top-bar-bottom", `${Pe}px`))
            },
            Ne = () => {
              window.innerWidth !== Be && (Be = window.innerWidth, Pe = 0), Ee()
            };
          Ee();
          const Qe = new ResizeObserver(Ee);
          Qe.observe(ee);
          const Fe = GM(Ee),
            ge = new MutationObserver((ee => {
              ee.some((ee => {
                const Me = ee.target instanceof Element ? ee.target : ee.target.parentElement;
                return !(null !== Me && void 0 !== Me && Me.closest(".SecretSantaClock"))
              })) && Ee()
            }));
          ge.observe(ee, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const Ue = new MutationObserver((ee => {
              ee.some((ee => ee.target instanceof Element && ee.target.classList.contains("Chat"))) && Ee()
            })),
            Ke = document.querySelector(".TopLeftElements");
          return Ke && Ue.observe(Ke, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", Ne), () => {
            Qe.disconnect(), Fe(), ge.disconnect(), Ue.disconnect(), window.removeEventListener("resize", Ne), Me.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [ee])
      }(Fe), (0, je.f)(Ue), (0, Ye.jsxs)("div", {
        ref: ge,
        className: "SecretSantaTop",
        children: [(0, Ye.jsxs)("div", {
          ref: Ke,
          className: "SecretSantaTopBar",
          children: [(0, Ye.jsx)(LM, {
            endsAt: Be
          }), Pe && (0, Ye.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, Ye.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, Ye.jsx)(se.c, {
                name: "star"
              }), " ", Pe.santaStatusPoints]
            }, Pe.santaStatusPoints), (0, Ye.jsx)("span", {
              className: "SecretSantaRank",
              children: Qe("secretSantaHud:rank", {
                rank: Pe.santaStatusRank,
                players: Pe.santaStatusPlayers
              })
            })]
          })]
        }), Pe && (0, Ye.jsx)(CM, {
          status: Pe,
          bells: fe,
          treeLitAt: Ne
        }), (0, Ye.jsx)(QM, {
          controller: Me
        }), (0, Ye.jsx)(DM, {
          controller: Me
        })]
      })
    }));

    function LM(ee) {
      let {
        endsAt: Me
      } = ee;
      const Pe = (0, he.g)(Me);
      return 0 === Me ? (0, Ye.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, Ye.jsxs)("span", {
        className: Fe()("SecretSantaClock", {
          Urgent: Pe <= 30
        }),
        children: [(0, Ye.jsx)(se.c, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, he.c)(Pe)]
      })
    }
    const CM = (0, Ee.memo)((function(ee) {
      let {
        status: Me,
        bells: Pe,
        treeLitAt: Be
      } = ee;
      const {
        t: fe
      } = (0, ke.A)(), [Ne, Qe] = (0, Ee.useState)(null);
      (0, je.f)(Ne);
      const Fe = Math.min(2, Math.max(0, Me.santaStatusHunters)),
        ge = Me.santaStatusScarf,
        Ue = (0, Ye.jsx)(mM, {
          scarf: ge,
          hat: Me.santaStatusHat
        });
      let Ke = (0, Ye.jsx)("span", {
        children: OM(fe("secretSantaHud:youWearLook", {
          look: UM
        }), Ue)
      });
      if (Me.santaStatusKnown) {
        const ee = Me.santaStatusHatKnown ? OM(fe("secretSantaHud:spottedLook", {
          look: UM
        }), Ue) : OM(fe("secretSantaHud:spottedScarf", {
          scarf: UM
        }), (0, Ye.jsx)(kM, {
          scarf: ge
        }));
        Ke = (0, Ye.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, Ye.jsx)(se.c, {
            name: "eye"
          }), " ", ee]
        })
      }
      let ie = null;
      return 0 !== Be ? ie = (0, Ye.jsx)(bM, {
        litAt: Be,
        hunters: Fe
      }) : 0 !== Pe ? ie = (0, Ye.jsx)(oM, {
        bells: Pe
      }) : Fe > 0 && (ie = (0, Ye.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, Ye.jsx)(se.c, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", fe(1 === Fe ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, Ye.jsxs)("div", {
        ref: Qe,
        className: "SecretSantaYouTab",
        children: [ie, Ke]
      }, Fe)
    }));
    var WM = Pe(3133);
    const YM = [226, 36, 52],
      TM = [246, 250, 255],
      xM = [168, 214, 255],
      HM = [24, 24, 28],
      qM = [44, 44, 50],
      zM = [112, 112, 122],
      pM = [255, 112, 36];

    function cM(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [ee[0], ee[1], ee[2], Pe],
        maxColor: [Me[0], Me[1], Me[2], Pe]
      }, {
        timeFraction: 1,
        minColor: [ee[0], ee[1], ee[2], 0],
        maxColor: [Me[0], Me[1], Me[2], 0]
      }]
    }

    function jM(ee, Me, Pe) {
      let [Be, fe, Ee] = ee;
      return {
        pos1: [Be - Me, fe, Ee - Me],
        pos2: [Be + Me, fe + Pe, Ee + Me]
      }
    }

    function sM(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Pe = .45 * Me;
      return [{
        texture: "square_particle",
        ...jM(ee, Pe, 1.4 * Me),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * Me,
        maxSize: .34 * Me,
        manualEmitCount: Math.round(26 * Me),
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
        colorGradients: cM(qM, zM, .95),
        hideDist: 48,
        blendMode: WM.g.Standard
      }, {
        texture: "square_particle",
        ...jM(ee, .6 * Pe, 1.2 * Me),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * Me),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [HM[0], HM[1], HM[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [HM[0], HM[1], HM[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: WM.g.Standard
      }, {
        texture: "glint",
        ...jM(ee, .7 * Pe, 1.2 * Me),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * Me),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: cM(pM, YM),
        hideDist: 48,
        blendMode: WM.g.Add
      }]
    }

    function hM(ee, Me) {
      return {
        texture: "glint",
        ...jM(ee, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: Me,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: cM(TM, xM),
        hideDist: 16,
        blendMode: WM.g.Add
      }
    }
    var tM = Pe(105);
    const eP = "harp_pling",
      MP = "cloth1",
      PP = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      BP = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      fP = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      EP = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      NP = "keysJingle",
      QP = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ];

    function FP(ee, Me) {
      return 1 === Me ? ee : {
        ...ee,
        manualEmitCount: Math.max(1, Math.round(ee.manualEmitCount * Me))
      }
    }
    class gP {
      constructor(ee, Me) {
        this.api = ee, this.localPlayerId = Me, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.lastFrameAt = 0, this.particleShare = (0, tM.isMobile)() ? .6 : 1, ee.preloadSounds([eP, NP, MP])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.setBells(0)
      }
      receiveHint(ee) {
        const Me = this.hint;
        this.hint = ee, "none" !== ee.santaHintState && (Me && Me.santaHintContract === ee.santaHintContract ? null === Me.santaHintScarf && null !== ee.santaHintScarf ? this.play(BP) : null === Me.santaHintHat && null !== ee.santaHintHat && this.play(fP) : this.play(PP))
      }
      receiveStatus(ee) {
        (ee.santaStatusKnown && !this.spotted || ee.santaStatusHatKnown && !this.hatSpotted) && this.play(EP), this.spotted = ee.santaStatusKnown, this.hatSpotted = ee.santaStatusHatKnown
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, MP, .5, 1.2)
      }
      setBells(ee) {
        const Me = QP[ee];
        this.layers.forEach(((ee, Pe) => {
          var Be;
          const [fe, Ee] = null !== (Be = Me[Pe]) && void 0 !== Be ? Be : [0, ee.rate];
          var Ne;
          (0 === fe && ee.target > 0 && ee.sound && this.stopLater(ee), ee.target = fe, fe > 0 && Ee !== ee.rate) && (ee.rate = Ee, null === (Ne = ee.sound) || void 0 === Ne || Ne.rate(Ee))
        }))
      }
      receiveFx(ee) {
        let {
          santaFxKind: Me,
          santaFxAt: Pe
        } = ee;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === Me) Pe && this.burst(sM(Pe));
          else if ("toTunnel" === Me) this.later(300, (() => {
          const [ee, Me, Pe] = this.ahead();
          this.burst([hM([ee, Me - 1, Pe], 36)])
        }));
        else {
          const [ee, Me, Pe] = this.ahead();
          this.burst(sM([ee, Me - .6, Pe], .8))
        }
      }
      frame(ee) {
        const {
          cameraPosition: Me,
          cameraDirection: Pe
        } = ee;
        this.camera[0] = Me[0], this.camera[1] = Me[1], this.camera[2] = Me[2], this.look[0] = Pe[0], this.look[1] = Pe[1], this.look[2] = Pe[2];
        const Be = performance.now(),
          fe = Math.min(.1, (Be - (this.lastFrameAt || Be)) / 1e3);
        this.lastFrameAt = Be;
        for (const Ne of this.layers) {
          if (0 === Ne.volume && 0 === Ne.target && !Ne.sound) continue;
          Ne.target > 0 && !Ne.sound && (Ne.sound = this.api.playSound(this.localPlayerId, NP, 0, Ne.rate, void 0, !0));
          const ee = (Ne.target > Ne.volume ? 3 : 1.2) * fe;
          var Ee;
          if (Ne.volume = Ne.target > Ne.volume ? Math.min(Ne.target, Ne.volume + ee) : Math.max(Ne.target, Ne.volume - ee), Ne.volume <= 0 && 0 === Ne.target) this.silence(Ne);
          else null === (Ee = Ne.sound) || void 0 === Ee || Ee.setRelativeVolume(Ne.volume)
        }
      }
      dispose() {
        for (const ee of this.timers) window.clearTimeout(ee);
        this.timers.clear();
        for (const ee of this.layers) ee.target = 0, this.silence(ee)
      }
      silence(ee) {
        var Me;
        null === (Me = ee.sound) || void 0 === Me || Me.stop(), ee.sound = null, ee.volume = 0
      }
      stopLater(ee) {
        const Me = ee.sound,
          Pe = window.setTimeout((() => {
            this.timers.delete(Pe), ee.sound === Me && 0 === ee.target && this.silence(ee)
          }), ee.volume / 1.2 * 1e3 + 150);
        this.timers.add(Pe)
      }
      ahead() {
        const [ee, Me, Pe] = this.camera, [Be, fe, Ee] = this.look;
        return [ee + 1.8 * Be, Me + 1.8 * fe - .35, Pe + 1.8 * Ee]
      }
      later(ee, Me) {
        const Pe = window.setTimeout((() => {
          this.timers.delete(Pe), Me()
        }), ee);
        this.timers.add(Pe)
      }
      play(ee) {
        for (const [Me, Pe, Be] of ee) 0 === Me ? this.api.playSound(this.localPlayerId, eP, Pe, Be) : this.later(Me, (() => {
          this.api.playSound(this.localPlayerId, eP, Pe, Be)
        }))
      }
      burst(ee) {
        for (const Me of ee) this.api.playParticleEffect(FP(Me, this.particleShare))
      }
    }
    class UP {
      constructor(ee) {
        this.api = ee, this.wait = null
      }
      ZK(ee) {
        const Me = performance.now();
        this.wait = {
          min: ee.santaFlyoverMin,
          max: ee.santaFlyoverMax,
          start: ee.santaFlyoverStart,
          until: Me + ee.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: Me
        }
      }
      frame(ee) {
        const Me = this.wait;
        if (!Me) return;
        const Pe = performance.now(),
          Be = Pe - Me.lastFrameAt;
        Me.lastFrameAt = Pe, Pe > Me.until ? this.wait = null : null !== Me.loadedAt ? (Me.settledFrames = Be <= 60 ? Me.settledFrames + 1 : 0, Me.settledFrames >= 6 && Pe - Me.loadedAt >= 300 && (this.wait = null, this.api.sendCommand("santaFlyoverReady"))) : ee && this.isLoaded(Me, ee) && (Me.loadedAt = Pe)
      }
      isLoaded(ee, Me) {
        let {
          min: Pe,
          max: fe,
          start: Ee
        } = ee;
        if (Me[0] < Pe[0] || Me[0] > fe[0] || Me[2] < Pe[2] || Me[2] > fe[2]) return !1;
        const Ne = Be.e.UK,
          Qe = ee => ee.map((ee => Math.floor(ee / Ne))),
          Fe = [Qe(Me), Qe(Ee)],
          [ge, Ue] = [Qe(Pe), Qe(fe)];
        for (let Be = ge[0]; Be <= Ue[0]; Be++)
          for (let ee = ge[1]; ee <= Ue[1]; ee++)
            for (let Me = ge[2]; Me <= Ue[2]; Me++) {
              if (Fe.some((Pe => {
                  let [fe, Ee, Ne] = Pe;
                  return (Be - fe) ** 2 + (ee - Ee) ** 2 + (Me - Ne) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(Be * Ne, ee * Ne, Me * Ne)) return !1
            }
        return !0
      }
    }
    var KP = Pe(41474),
      kP = Pe(1471),
      iP = Pe(41147);
    class dP {
      constructor(ee) {
        this.api = ee, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.BK()
        }), 5e3), this.pacer = new iP.d({
          limit: 2,
          spacingMs: 3e3
        }), this.heldBack = !1, this.stopPacer = void 0, this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.BK()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.stopPacer = this.pacer.subscribe((() => {
          this.heldBack && !this.pacer.isPacing() && (this.heldBack = !1, this.BK())
        })), this.BK()
      }
      resend() {
        this.sent = null, this.BK()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), this.stopPacer(), this.pacer.dispose(), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      BK() {
        var ee, Me, Pe;
        const Be = (0, kP.ab)().gameRender(),
          fe = null !== (ee = null === (Me = null !== (Pe = null === Be || void 0 === Be ? void 0 : Be.backing) && void 0 !== Pe ? Pe : null === Be || void 0 === Be ? void 0 : Be.canvas) || void 0 === Me ? void 0 : Me.width) && void 0 !== ee ? ee : 0;
        if (fe <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const Ee = window.innerWidth / window.innerHeight,
          Ne = (0, KP.c)(fe),
          Qe = this.sent;
        Qe && Math.abs(Ee / Qe.aspect - 1) < .02 && Math.abs(Ne / Qe.tagScale - 1) < .02 || (this.pacer.tryStart() ? (this.sent = {
          aspect: Ee,
          tagScale: Ne
        }, this.api.sendCommand(`santaView ${Math.round(1e3*Ee)} ${Math.round(1e3*Ne)}`)) : this.heldBack = !0)
      }
    }
    var mP = Pe(41740);
    const OP = [20, 9, 20],
      RP = [8, 12],
      uP = .3,
      ZP = [.05, .13],
      SP = {
        kind: "smokePuff"
      },
      rP = [245, 250, 255],
      IP = {
        TK: 900,
        perS: 80
      },
      DP = {
        TK: 360,
        perS: 34
      };
    class bP {
      constructor(ee) {
        this.api = ee, this.tier = (0, tM.isMobile)() ? DP : IP, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0
      }
      onAfterRender(ee) {
        const Me = performance.now(),
          Pe = 0 === this.lastMs ? 0 : Math.min(Me - this.lastMs, 250) / 1e3;
        if (this.lastMs = Me, !this.api.particlesEnabled()) return void this.dispose();
        const Be = Math.hypot(ee[0] - this.last[0], ee[1] - this.last[1], ee[2] - this.last[2]) > 20;
        if (this.last[0] = ee[0], this.last[1] = ee[1], this.last[2] = ee[2], Be && this.dispose(), (Be || Me >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Me + 250, this.roofed = this.hasRoof(ee)), this.roofed) return void(this.budget = 0);
        const fe = this.at;
        let Ee;
        fe[0] = ee[0], fe[1] = ee[1] + 7, fe[2] = ee[2], this.system ? (this.budget = Math.min(this.budget + this.tier.perS * Pe, this.tier.perS / 4), Ee = Math.floor(this.budget), this.budget -= Ee) : (this.system = this.api.createParticles(this.opts(), {
          pos: fe,
          half: OP
        }), Ee = Math.floor(this.tier.TK / 2)), Ee > 0 && (this.system.moveTo(fe, OP), this.system.emit(Ee))
      }
      dispose() {
        var ee;
        null === (ee = this.system) || void 0 === ee || ee.dispose(), this.system = null
      }
      hasRoof(ee) {
        let [Me, Pe, Be] = ee;
        const fe = Math.floor(Me),
          Ee = Math.floor(Be);
        let Ne = 0;
        for (let Qe = Math.floor(Pe) + 1; Qe <= Math.floor(Pe) + 16; Qe++)
          if (Ne = this.api.isSolidToPlayerBlockId(this.api.getBlockId(fe, Qe, Ee)) ? Ne + 1 : 0, Ne >= 4) return !0;
        return !1
      }
      opts() {
        const [ee, Me, Pe] = rP;
        return {
          texture: SP,
          TK: this.tier.TK,
          minLifeTime: RP[0] / mP.e,
          maxLifeTime: RP[1] / mP.e,
          minEmitPower: 1.1 * mP.e * .8,
          maxEmitPower: 1.1 * mP.e * 1.2,
          minSize: ZP[0],
          maxSize: ZP[1],
          emitRate: 0,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [uP, -1, uP],
          colorGradients: [{
            timeFraction: 0,
            minColor: [ee, Me, Pe, 0]
          }, {
            timeFraction: .12,
            minColor: [ee, Me, Pe, .9]
          }, {
            timeFraction: .85,
            minColor: [ee, Me, Pe, .9]
          }, {
            timeFraction: 1,
            minColor: [ee, Me, Pe, 0]
          }],
          blendMode: WM.g.Standard
        }
      }
    }
    var vP = Pe(39104);
    const nP = [{
        icon: "user-secret",
        title: "secretSantaHud:introHideTitle",
        line: "secretSantaHud:introHide"
      }, {
        icon: "gift",
        title: "secretSantaHud:introFindTitle",
        line: "secretSantaHud:introFind"
      }, {
        icon: "eyes",
        title: "secretSantaHud:introWatchTitle",
        line: "secretSantaHud:introWatch"
      }],
      AP = (0, Ee.memo)((function() {
        const {
          t: ee
        } = (0, ke.A)();
        return (0, Ye.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [nP.map((Me => {
            let {
              icon: Pe,
              title: Be,
              line: fe
            } = Me;
            return (0, Ye.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, Ye.jsx)("span", {
                className: "SecretSantaIntroBadge",
                children: (0, Ye.jsx)(se.c, {
                  name: Pe
                })
              }), (0, Ye.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, Ye.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: ee(Be)
                }), (0, Ye.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: ee(fe)
                })]
              })]
            }, Be)
          })), (0, Ye.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, Ye.jsx)(se.c, {
              name: "coins",
              fixedWidth: !0
            }), (0, Ye.jsx)("span", {
              children: ee("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      aP = "secretSantaIntroShown";
    class oP {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = ee => {
          this.element = ee, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(ee) {
        this.armedUntil = performance.now() + ee + 3e3
      }
      close() {
        const ee = performance.now();
        this.closable(ee) && this.fadeOut(ee, 1)
      }
      frame(ee) {
        const Me = performance.now(),
          Pe = this.snowAlpha(Me);
        if ("off" === this.stage) {
          if (!(Pe >= 1 && (!ee || Me < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", Me)
        }
        const Be = Math.min(1, (Me - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (Pe >= 1) return void this.draw(Be);
          if (!(Me < this.armedUntil)) return Pe > 0 ? void this.draw(Be * Pe) : (this.setStage("off", Me), void this.draw(0));
          this.armedUntil = 0, this.startIntro(Me, Be)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(Me)), this.snowCleared ||= Pe <= 0, !(Me >= this.introUntil || this.snowCleared && Pe > 0)) return void this.draw(Be);
          this.fadeOut(Me, this.drawn)
        }
        const fe = this.outFrom * (1 - (Me - this.stageAt) / 200);
        fe <= 0 && this.setStage("off", Me), this.draw(Math.max(0, fe))
      }
      closable(ee) {
        return "intro" === this.stage && ee - this.stageAt >= 1e3
      }
      setStage(ee, Me) {
        this.stage = ee, this.stageAt = Me, this.drawClosable(!1)
      }
      startIntro(ee, Me) {
        const Pe = this.introCount();
        Ke.k.setItem(aP, Pe + 1), this.introUntil = ee + (Pe < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", ee), this.stageAt = ee - 300 * Me
      }
      fadeOut(ee, Me) {
        this.outFrom = Math.max(0, Me), this.setStage("out", ee)
      }
      introCount() {
        var ee;
        return null !== (ee = Ke.k.getItem(aP)) && void 0 !== ee ? ee : 0
      }
      snowAlpha(ee) {
        var Me, Pe, Be, fe;
        (null === (Me = this.fade) || void 0 === Me || !Me.isConnected) && ee - this.fadeLookedAt >= 250 && (this.fadeLookedAt = ee, this.fade = document.querySelector(`[${vP.d}]`));
        const Ee = null === (Pe = this.fade) || void 0 === Pe ? void 0 : Pe.style;
        if (!Ee || "none" === Ee.display) return 0;
        const Ne = null !== (Be = null === (fe = Ee.backgroundColor.match(/\d+/g)) || void 0 === fe ? void 0 : fe.slice(0, 3).map(Number)) && void 0 !== Be ? Be : [];
        return 3 === Ne.length && Ne.every((ee => ee >= 200)) && Number(Ee.opacity) || 0
      }
      draw(ee) {
        const Me = Math.round(100 * ee) / 100;
        this.element && Me !== this.drawn && (this.drawn = Me, this.element.style.opacity = String(Me), this.element.style.display = Me > 0 ? "flex" : "none")
      }
      drawClosable(ee) {
        this.element && ee !== this.drawnClosable && (this.drawnClosable = ee, this.element.classList.toggle("Closable", ee))
      }
    }
    const wP = (0, Ee.memo)((function(ee) {
        let {
          controller: Me
        } = ee;
        const {
          t: Pe
        } = (0, ke.A)(), {
          isTouchScreen: Be
        } = (0, ge.o)(["isTouchScreen"]), fe = (0, Ue.u)();
        return (0, Ee.useEffect)((() => {
          const ee = () => {
            Me.close()
          };
          return window.addEventListener("pointerdown", ee, !0), () => {
            window.removeEventListener("pointerdown", ee, !0)
          }
        }), [Me]), (0, Ye.jsx)("div", {
          ref: Me.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, Ye.jsxs)("div", {
            className: "SecretSantaSnowTitleCard",
            children: [(0, Ye.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, Ye.jsx)(se.c, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), Pe("secretSantaHud:titleName")]
            }), (0, Ye.jsx)(AP, {}), !fe && (0, Ye.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, Ye.jsx)(se.c, {
                name: Be ? "hand-back-point-up" : "computer-mouse"
              }), Pe(Be ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      JP = "SecretSantaMode",
      XP = Be.e.UR * Be.e.playerEyeToHeightRatio;

    function lP(ee) {
      document.body.classList.toggle("SecretSantaPodium", ee)
    }
    const GP = function(ee, Me, Pe, Be) {
      let {
        localPlayerId: fe
      } = Be;
      const Qe = new Ce((() => {
          var ee;
          null === (ee = me) || void 0 === ee || ee.wrapStarted()
        })),
        Fe = new oP,
        ge = [0, 0, 0];
      let Ue = null;
      const Ke = [0, 0, 0],
        ke = [0, 0, 0];
      let ie = null,
        de = null,
        me = null,
        Oe = null,
        Re = null,
        ue = null,
        Ze = null;
      const Se = ee => {
          ie && null !== ee && ee !== fe && !Ze && (Ze = {
            target: ee,
            at: performance.now(),
            first: null
          })
        },
        re = (ee, Me) => {
          Ze = null, Qe.pressGift(ee.at, Me) && (Ue = ee.target)
        },
        Ie = (ee, Me) => {
          if (null === Ue) return;
          if (!ee.readDrawnPosition(Ue, Ke)) return void(Ue = null);
          ke[0] = Me[0], ke[1] = Me[1] + XP, ke[2] = Me[2];
          const Pe = Math.hypot(Ke[0] - Me[0], Ke[1] - Me[1], Ke[2] - Me[2]);
          Qe.aimAtWrap(function(ee, Me, Pe) {
            const Be = Pe[0] - ee[0],
              fe = Pe[2] - ee[2],
              Ee = Math.hypot(Me[0], Me[2]);
            let Ne = ee[1];
            const Qe = Ee > 0 ? (Be * Me[0] + fe * Me[2]) / Ee : 0;
            Qe > 0 && (Ne += Me[1] / Ee * Qe), Ne = Math.max(Pe[1], Math.min(Pe[1] + 1.8, Ne));
            const Fe = [Be, Ne - ee[1], fe],
              ge = Math.hypot(Fe[0], Fe[1], Fe[2]),
              Ue = Math.hypot(Me[0], Me[1], Me[2]);
            if (0 === ge || 0 === Ue) return 0;
            const Ke = (Fe[0] * Me[0] + Fe[1] * Me[1] + Fe[2] * Me[2]) / (ge * Ue);
            return 180 * Math.acos(Math.max(-1, Math.min(1, Ke))) / Math.PI
          }(ke, ee.getActionRay().direction, Ke), Pe) || (Ue = null)
        },
        De = (ee, Me, Pe) => {
          const Be = [0, 0, 0];
          Pe && ee.readDrawnPosition(Me.target, Be) ? Me.first ? re(Me, function(ee, Me, Pe, Be) {
            const fe = Pe[0] - ee[0],
              Ee = Pe[1] - ee[1],
              Ne = Pe[2] - ee[2],
              Qe = Math.hypot(fe, Ee, Ne);
            return 0 === Qe || Be <= 0 ? {
              distance: Qe,
              awaySpeed: 0
            } : {
              distance: Qe,
              awaySpeed: (fe * (Pe[0] - Me[0]) + Ee * (Pe[1] - Me[1]) + Ne * (Pe[2] - Me[2])) / Qe / Be
            }
          }(Pe, Me.first.pos, Be, (performance.now() - Me.first.at) / 1e3)) : Me.first = {
            pos: Be,
            at: performance.now()
          } : re(Me, null)
        };
      return {
        onCreate: ee => {
          ie = ee, document.body.classList.add(JP), me = new gP(ee, fe), Oe = new bP(ee), Re = new UP(ee), ue = new dP(ee), de = (0, Ne.S)((0, Ee.createElement)(Ee.Fragment, null, (0, Ee.createElement)(wM, {
            controller: Qe
          }), (0, Ee.createElement)(xe, {
            controller: Qe
          }), (0, Ee.createElement)(wP, {
            controller: Fe
          })))
        },
        onClose: () => {
          var ee, Me, Pe, Be;
          document.body.classList.remove(JP), lP(!1), null === (ee = de) || void 0 === ee || ee(), de = null, Qe.dispose(), null === (Me = me) || void 0 === Me || Me.dispose(), me = null, null === (Pe = Oe) || void 0 === Pe || Pe.dispose(), Oe = null, Re = null, null === (Be = ue) || void 0 === Be || Be.dispose(), ue = null, ie = null
        },
        onPlayerAltAction: (ee, Me, Pe, Be, fe, Ee) => {
          Se(Ee)
        },
        onPlayerAttackEntity: (ee, Me) => {
          Se(Me)
        },
        onAfterRender: (ee, Me) => {
          var Pe, Be, Ee, Ne;
          const Ue = null !== (Pe = ie) && void 0 !== Pe && Pe.readDrawnPosition(fe, ge) ? ge : null;
          Ze && ie && De(ie, Ze, Ue), ie && Ue && Ie(ie, Ue), Qe.frame(Me.cameraHeading, Ue), null === (Be = me) || void 0 === Be || Be.frame(Me), null === (Ee = Oe) || void 0 === Ee || Ee.onAfterRender(Me.cameraPosition), null === (Ne = Re) || void 0 === Ne || Ne.frame(Ue), Fe.frame(Qe.getView().shown)
        },
        onReceivedMessageFromServer: (ee, Me) => {
          var Pe;
          if ("secretSantaHint" === ee) Qe.receiveHint(Me), null === (Pe = me) || void 0 === Pe || Pe.receiveHint(Me);
          else if ("secretSantaStatus" === ee) {
            var Be;
            Qe.receiveStatus(Me), null === (Be = me) || void 0 === Be || Be.receiveStatus(Me)
          } else if ("secretSantaWrap" === ee) {
            Ze && re(Ze, null);
            const {
              santaWrapMs: ee,
              santaWrapDone: Pe
            } = Me;
            Qe.receiveWrap(ee, Pe)
          } else if ("secretSantaMarket" === ee) {
            var fe;
            null === (fe = me) || void 0 === fe || fe.reset(), Qe.receiveMarket(Me)
          } else if ("secretSantaBells" === ee) {
            var Ee;
            const {
              santaBellsLevel: ee
            } = Me;
            Qe.receiveBells(ee), null === (Ee = me) || void 0 === Ee || Ee.setBells(ee)
          } else if ("secretSantaFx" === ee) {
            var Ne;
            const ee = Me;
            "toTunnel" === ee.santaFxKind && Qe.snowBlink(), null === (Ne = me) || void 0 === Ne || Ne.receiveFx(ee)
          } else if ("secretSantaTip" === ee) Qe.tips.ZK(Me.santaTipMoment);
          else if ("secretSantaFlyover" === ee) {
            var ge, Ue;
            if (null === (ge = Re) || void 0 === ge || ge.ZK(Me), Fe.receiveFlyover(Me.santaFlyoverWaitMs), Fe.isFirstMatches()) null === (Ue = ie) || void 0 === Ue || Ue.sendCommand("santaLongIntro")
          } else if ("secretSantaPodium" === ee) {
            const {
              santaPodiumShown: ee
            } = Me;
            var Ke;
            if (lP(ee), !ee) null === (Ke = ue) || void 0 === Ke || Ke.resend()
          }
        }
      }
    }
  },
  41101: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee,
      g: () => fe
    });
    var Be = Pe(349);
    const fe = (0, Be.yb)([0, 0, -1]),
      Ee = [{
        name: "S",
        bearing: (0, Be.yb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, Be.yb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: fe
      }, {
        name: "W",
        bearing: (0, Be.yb)([1, 0, 0])
      }]
  },
  41099: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe,
      i: () => Ee
    });
    var Be = Pe(41101);

    function fe(ee, Me, Pe) {
      return [100 * (Pe.mapMaxX - ee) / (Pe.mapMaxX - Pe.mapMinX), 100 * (Me - Pe.mapMinZ) / (Pe.mapMaxZ - Pe.mapMinZ)]
    }

    function Ee(ee, Me, Pe, Ee) {
      const [Ne, Qe] = fe(ee, Me, Ee), Fe = Be.g - Pe;
      return {
        rotation: Fe,
        transform: `rotate(${Fe}rad) translate(-${Ne}%, -${Qe}%)`
      }
    }
  },
  41740: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be,
      i: () => Ee
    });
    const Be = 1 / .6,
      fe = {
        kind: "smokePuff"
      };
    class Ee {
      constructor(ee, Me, Pe) {
        this.style = ee, this.TK = Me, this.half = Pe, this.particles = null, this.lastFrame = -1
      }
      emit(ee, Me, Pe) {
        let Ee = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return Pe !== this.lastFrame && (this.lastFrame = Pe, this.particles || (this.particles = ee.createParticles(function(ee, Me) {
          const [
            [Pe, Ee, Ne],
            [Qe, Fe, ge]
          ] = ee.colours;
          return {
            texture: ee.soft ? fe : "square_particle",
            TK: Me,
            minLifeTime: ee.life[0] / Be,
            maxLifeTime: ee.life[1] / Be,
            minEmitPower: ee.power[0] * Be,
            maxEmitPower: ee.power[1] * Be,
            minSize: ee.size[0],
            maxSize: ee.size[1],
            emitRate: 0,
            gravity: [0, ee.lift * Be * Be, 0],
            dir1: [-ee.spread, 1, -ee.spread],
            dir2: [ee.spread, 1, ee.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Pe, Ee, Ne, ee.alpha],
              maxColor: [Qe, Fe, ge, ee.alpha]
            }, {
              timeFraction: 1,
              minColor: [Pe, Ee, Ne, 0],
              maxColor: [Qe, Fe, ge, 0]
            }],
            blendMode: ee.blendMode
          }
        }(this.style, this.TK), {
          pos: Me,
          half: this.half
        })), this.particles.moveTo(Me, this.half), this.particles.emit(Ee), !0)
      }
      dispose() {
        var ee;
        null === (ee = this.particles) || void 0 === ee || ee.stop(), this.particles = null
      }
    }
  },
  41474: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee
    });
    const Be = 1400,
      fe = .45;

    function Ee(ee) {
      return ee < Be ? Math.pow(Be / ee, fe) : 1
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);