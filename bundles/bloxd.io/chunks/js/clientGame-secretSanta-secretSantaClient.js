export const id = 31;
export const ids = [31];
export const modules = {
  41286: (pp, op, gp) => {
    gp.d(op, {
      c: () => Jp,
      f: () => Ap,
      h: () => yp,
      k: () => Rp,
      n: () => Fp
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(4870),
      Dp = gp(432),
      ap = gp(4239),
      Bp = gp(6212),
      Ip = gp(20),
      lp = gp(2637),
      bp = gp(33),
      jp = gp(2670),
      qp = gp(18),
      Cp = gp(2561),
      ip = gp(1894),
      Up = gp(11806),
      rp = gp(2595),
      dp = gp(1521),
      Vp = gp(41288),
      vp = gp(1620);
    const Sp = 7e3;

    function Rp() {
      const {
        loadingOverlayVisible: pp,
        menuStack: op
      } = (0, qp.m)(["loadingOverlayVisible", "menuStack"]), gp = (0, Bp.c)();
      return pp || op.length > 0 || gp
    }

    function Fp(pp, op, gp) {
      const Tp = (0, Zp.useRef)(gp);
      Tp.current = gp;
      const zp = (0, Zp.useRef)({
        card: pp,
        ms: 0
      });
      (0, Zp.useEffect)((() => {
        if (op || null === pp) return;
        zp.current.card !== pp && (zp.current = {
          card: pp,
          ms: 0
        });
        const gp = zp.current,
          Zp = performance.now(),
          Op = setTimeout((() => {
            Tp.current()
          }), Sp - gp.ms);
        return () => {
          clearTimeout(Op), gp.ms += performance.now() - Zp
        }
      }), [op, pp])
    }
    const Ap = (0, Zp.memo)((function() {
      const {
        isTouchScreen: pp
      } = (0, qp.m)(["isTouchScreen"]), op = (0, ip.w)();
      (0, Op.c)();
      const gp = (0, ap.h)("showBasicMovementControls"),
        [Tp, Bp] = (0, Zp.useState)("movement"),
        lp = "movement" === Tp,
        jp = op && !1 !== gp;
      (0, Zp.useEffect)((() => {
        "padActions" !== Tp || jp || Bp("done")
      }), [Tp, jp]);
      const Cp = Rp();
      Fp("done" === Tp ? null : Tp, Cp, (() => {
        Bp("movement" === Tp && (0, ip.j)() ? "padActions" : "done")
      }));
      const Up = bp.j.getItem(Dp.Hb) > 2,
        rp = (!pp || op) && lp && !1 !== gp,
        dp = "padActions" === Tp && jp,
        Sp = (0, Zp.useRef)(null);
      (0, Vp.i)(!Up && !Cp && rp, Sp), (0, Vp.i)(!Up && !Cp && dp);
      const Ap = !Up && rp;
      return (0, Zp.useEffect)((() => {
        Ap && !Cp && Ip.e.Zl("controlsTutorialShown", "movement")
      }), [Ap, Cp]), Up ? (0, vp.jsx)(Lp, {
        showingMovementControls: !1
      }) : (0, vp.jsxs)(vp.Fragment, {
        children: [rp ? (0, vp.jsxs)("div", {
          ref: Sp,
          className: zp()("ControlsTutorialDiv", {
            Covered: Cp
          }),
          children: [(0, vp.jsx)(yp, {}), (0, vp.jsx)(Jp, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, vp.jsx)(Jp, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, dp && (0, vp.jsx)(sp, {
          covered: Cp
        }), (0, vp.jsx)(Lp, {
          showingMovementControls: "done" !== Tp
        })]
      })
    }));

    function yp() {
      const pp = (0, ip.w)();
      return (0, vp.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, vp.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), pp && (0, vp.jsx)(Cp.c, {
          noaAction: "forward"
        }), !pp && (0, vp.jsxs)(vp.Fragment, {
          children: [(0, vp.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, vp.jsx)(Cp.c, {
              noaAction: "forward"
            })
          }), (0, vp.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, vp.jsx)(Cp.c, {
              noaAction: "left"
            }), (0, vp.jsx)(Cp.c, {
              noaAction: "backward"
            }), (0, vp.jsx)(Cp.c, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function sp(pp) {
      let {
        covered: op
      } = pp;
      const {
        t: gp
      } = (0, dp.D)(), Zp = (0, ap.h)("useInventory");
      return (0, vp.jsxs)("div", {
        className: zp()("ControlsTutorialDiv", {
          Covered: op
        }),
        children: [(0, vp.jsx)(Jp, {
          header: gp("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, vp.jsx)(Jp, {
          header: gp("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== Zp && (0, vp.jsx)(Jp, {
          header: gp("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, vp.jsx)(Jp, {
          header: gp("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function Jp(pp) {
      let {
        header: op,
        noaAction: gp
      } = pp;
      return (0, vp.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, vp.jsx)("div", {
          className: "KeyHeader",
          children: op
        }), (0, vp.jsx)(Cp.c, {
          noaAction: gp
        })]
      })
    }

    function Lp(pp) {
      let {
        showingMovementControls: op
      } = pp;
      const {
        isTouchScreen: gp
      } = (0, qp.m)(["isTouchScreen"]), Tp = (0, ip.w)(), zp = (0, rp.c)("OpenShop"), [Op, Dp] = (0, Zp.useState)(!1), Bp = `SeenShopControls|${(0,jp.h)("connectedGame",(pp=>pp.gameNameWithVariation))}`, Cp = () => (!(0, ip.j)() || null !== (0, Up.e)("OpenShop")) && !bp.j.getItem(Bp) && lp.d.get("shopInfo") && !op, dp = () => (Dp(!0), bp.j.setItem(Bp, !0), (0, ip.j)() || Ip.e.Zl("showShopTouchTutorial"), setTimeout((() => {
        Dp(!1)
      }), 7e3));
      (0, Zp.useEffect)((() => {
        let pp;
        const op = Ip.e.subscribe("showShopTutorial", (() => {
          Cp() && (pp = dp())
        }));
        return () => {
          clearTimeout(pp), Ip.e.unsubscribe(op)
        }
      }), [op]);
      const Vp = (0, Zp.useRef)();
      return (0, ap.g)("currencyAmounts", (pp => {
        if (Cp()) {
          let gp = !1;
          const Zp = lp.d.get("shopInfo");
          for (const Tp in Zp) {
            for (const zp in Zp[Tp].items) {
              var op;
              const Op = Zp[Tp].items[zp];
              if (void 0 !== Op.currency && pp[Op.currency] && Op.cost <= pp[Op.currency].amount && (null === (op = Op.hidden) || void 0 === op || !op)) {
                gp = !0;
                break
              }
            }
            if (gp) break
          }
          gp && (Vp.current = dp())
        }
      })), (0, Zp.useEffect)((() => () => {
        clearTimeout(Vp.current)
      }), [op]), !Op || Tp && !zp ? null : (0, vp.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: gp && !Tp ? null : (0, vp.jsx)(Jp, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  41478: (pp, op, gp) => {
    gp.d(op, {
      c: () => Cp,
      d: () => qp,
      h: () => dp,
      l: () => Up,
      p: () => rp,
      r: () => ip,
      v: () => jp
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(41474),
      Dp = gp(20),
      ap = gp(4220),
      Bp = gp(1614),
      Ip = gp(6167),
      lp = gp(41485),
      bp = gp(1620);

    function jp(pp, op) {
      const gp = (0, Zp.useRef)(null);
      return (0, Zp.useLayoutEffect)((() => (Op.k.set(pp, gp.current, op), () => {
        Op.k.set(pp, null)
      })), [pp, op]), gp
    }
    const qp = {
        Crouch: "C",
        Jump: "J",
        Use: "U",
        Primary: "P",
        Attack: "A",
        Game: "G",
        Context: "X",
        Zoom: "Z",
        Drop: "D"
      },
      Cp = (0, Zp.forwardRef)((function(pp, op) {
        let {
          slot: gp,
          canvasZone: Tp = !1,
          lit: Op = !1,
          label: ap,
          className: Bp,
          children: lp,
          ...jp
        } = pp;
        return (0, Zp.useEffect)((() => (Dp.e.Zl(Ip.c), () => {
          Dp.e.Zl(Ip.c)
        })), []), (0, bp.jsx)("div", {
          ref: op,
          className: zp()("TouchKeyHit", `TouchSlot${gp}`, Bp, {
            CanvasZone: Tp
          }),
          ...jp,
          children: (0, bp.jsxs)("div", {
            className: zp()("TouchKey", {
              Lit: Op,
              Labelled: void 0 !== ap
            }),
            children: [lp, void 0 !== ap && (0, bp.jsx)("span", {
              className: "TouchKeyLabel",
              children: ap
            })]
          })
        })
      }));

    function ip(pp, op) {
      (0, Zp.useEffect)((() => () => {
        op.current && (op.current = !1, (0, ap.y)(pp, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function Up(pp) {
      const op = op => gp => {
        (0, Bp.i)(gp.currentTarget, op), pp(op, gp.nativeEvent)
      };
      return {
        onPointerDown: op(!0),
        onPointerUp: op(!1),
        onPointerCancel: op(!1)
      }
    }

    function rp(pp, op) {
      const gp = (0, Zp.useRef)(!1);
      ip(pp, gp);
      const Tp = (0, Zp.useRef)(null),
        zp = (op, Zp) => {
          op && gp.current && (0, ap.y)(pp, !1, Zp), gp.current = op, (0, ap.y)(pp, op, Zp)
        },
        Op = () => {
          gp.current && (Tp.current && (0, Bp.i)(Tp.current, !1), zp(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, Zp.useEffect)((() => {
        op || Op()
      }), [op]);
      const Dp = (0, lp.b)(Op, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: Tp,
        handlers: {
          ...Dp,
          ...Up(zp)
        }
      }
    }

    function dp(pp, op) {
      return pp.filter((pp => null !== pp)).slice(0, op.length).map(((pp, gp) => {
        const Tp = op[gp];
        return (0, bp.jsx)(Zp.Fragment, {
          children: pp.render(Tp)
        }, `${pp.id}:${Tp}`)
      }))
    }
  },
  41288: (pp, op, gp) => {
    gp.d(op, {
      e: () => ap,
      i: () => Dp,
      m: () => Bp
    });
    var Zp = gp(64);
    const Tp = new Set,
      zp = new Set;

    function Op() {
      for (const pp of zp) pp()
    }

    function Dp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, Zp.useEffect)((() => pp ? function() {
        const pp = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return Tp.add(pp), Op(), () => {
          Tp.delete(pp) && Op()
        }
      }(op) : void 0), [pp, op]), (0, Zp.useEffect)((() => {
        pp && Op()
      }), [pp, gp])
    }

    function ap() {
      const pp = [];
      for (const {
          element: gp
        }
        of Tp) {
        var op;
        if (null === gp) return {
          anywhere: !0,
          boxes: []
        };
        const Zp = null === (op = gp.current) || void 0 === op ? void 0 : op.getBoundingClientRect();
        Zp && Zp.width > 0 && pp.push(Zp)
      }
      return {
        anywhere: !1,
        boxes: pp
      }
    }

    function Bp(pp) {
      return zp.add(pp), () => {
        zp.delete(pp)
      }
    }
  },
  41485: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op
    });
    var Zp = gp(64);
    const Tp = new Set;

    function zp(pp) {
      const op = new Set(Array.from(pp.touches, (pp => pp.identifier)));
      for (const gp of Tp) {
        for (const pp of gp.ids) op.has(pp) || gp.ids.delete(pp);
        if (0 === gp.ids.size) {
          Tp.delete(gp);
          gp.pressesOnPointerDown && "touchstart" === pp.type && Array.from(pp.changedTouches).some((pp => pp.target instanceof Node && gp.element.contains(pp.target))) || gp.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const Dp of ["touchstart", "touchmove"]) window.addEventListener(Dp, zp, {
        capture: !0,
        passive: !0
      });

    function Op(pp) {
      let {
        pressesOnPointerDown: op = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const gp = (0, Zp.useRef)(pp);
      gp.current = pp;
      const zp = (0, Zp.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: op,
        release: () => {
          gp.current()
        }
      });
      (0, Zp.useEffect)((() => {
        const pp = zp.current;
        return () => {
          Tp.delete(pp), pp.ids.clear()
        }
      }), []);
      const Op = pp => {
        const op = zp.current;
        for (const gp of Array.from(pp.changedTouches)) op.ids.delete(gp.identifier);
        0 === op.ids.size && Tp.delete(op)
      };
      return {
        onTouchStart: pp => {
          const op = zp.current;
          op.element = pp.currentTarget;
          for (const gp of Array.from(pp.changedTouches)) gp.target instanceof Node && pp.currentTarget.contains(gp.target) && op.ids.add(gp.identifier);
          op.ids.size > 0 && Tp.add(op)
        },
        onTouchEnd: Op,
        onTouchCancel: Op
      }
    }
  },
  11806: (pp, op, gp) => {
    gp.d(op, {
      e: () => Op,
      f: () => ap,
      j: () => Dp
    });
    gp(20);
    var Zp = gp(2602),
      Tp = gp(1912),
      zp = gp(1894);
    const Op = pp => {
        var op, gp;
        return (0, zp.j)() && null !== (op = null === (gp = (0, Tp.f)()) || void 0 === gp ? void 0 : gp.getGlyphForNoaAction(pp)) && void 0 !== op ? op : null
      },
      Dp = "controllerGlyph:",
      ap = pp => pp.startsWith(Dp);
    zp.b, Zp.f, Zp.b
  },
  65896: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => Ng
    });
    const Zp = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var Tp = gp(64),
      zp = gp(4273),
      Op = gp(1396),
      Dp = gp.n(Op),
      ap = gp(18),
      Bp = gp(1894),
      Ip = gp(33),
      lp = gp(1521),
      bp = gp(41286),
      jp = gp(1946),
      qp = gp(20);
    var Cp = gp(65903),
      ip = gp(65912);
    const Up = 2 * Math.PI * 17;

    function rp(pp, op, gp) {
      const {
        santaMarketMinX: Zp,
        santaMarketMinZ: Tp,
        santaMarketSize: zp
      } = pp;
      return (0, ip.b)(op, gp, {
        mapMinX: Zp,
        mapMaxX: Zp + zp,
        mapMinZ: Tp,
        mapMaxZ: Tp + zp
      })
    }

    function dp(pp) {
      const op = 100 / 3;
      return [pp % 3 * op, Math.floor(pp / 3) * op]
    }

    function Vp(pp, op, gp) {
      return function(pp, op, gp, Zp, Tp) {
        const zp = gp / 3,
          Op = pp => Math.min(2, Math.max(0, Math.floor(pp / zp)));
        return 3 * Op(Tp - op) + 2 - Op(Zp - pp)
      }(pp.santaMarketMinX, pp.santaMarketMinZ, pp.santaMarketSize, op, gp)
    }
    const vp = "secretSantaDistrictEntered",
      Sp = "data-here";
    class Rp {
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
      update(pp, op, gp, Zp, Tp) {
        const zp = performance.now(),
          Op = 100 / pp.santaMarketSize,
          Dp = 4 + .008 * Math.min(1e3, zp - this.lastAt),
          ap = Math.hypot(op - this.lastLeft, gp - this.lastTop) > Dp * Op;
        this.lastLeft = op, this.lastTop = gp, this.lastAt = zp;
        const Bp = ap ? -1 : this.here,
          Ip = function(pp, op, gp, Zp, Tp) {
            if (pp >= 0) {
              const op = 100 / 3,
                [zp, Op] = dp(pp);
              if (gp >= zp - Tp && gp <= zp + op + Tp && Zp >= Op - Tp && Zp <= Op + op + Tp) return pp
            }
            return op
          }(Bp, Zp, op, gp, 1.5 * Op);
        if (Ip !== this.here) {
          var lp, bp, jp;
          this.here = Ip;
          const op = pp.santaMarketDistricts[Ip];
          Bp >= 0 && zp - (null !== (lp = this.bannerAt[Ip]) && void 0 !== lp ? lp : -1 / 0) >= 8e3 ? (this.bannerAt[Ip] = zp, this.bannerSeq++, this.setBanner({
            key: op,
            seq: this.bannerSeq,
            at: zp
          })) : (null !== (bp = null === (jp = this.getBanner()) || void 0 === jp ? void 0 : jp.key) && void 0 !== bp ? bp : op) !== op && this.setBanner(null)
        }
        var qp, Cp;
        this.here !== this.drawnHere && (null === (qp = this.drawnCell) || void 0 === qp || qp.removeAttribute(Sp), this.drawnCell = Tp.querySelector(`[data-district="${this.here}"]`), null === (Cp = this.drawnCell) || void 0 === Cp || Cp.setAttribute(Sp, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(pp) {
        null === pp && null === this.banner || (this.banner = pp, qp.e.Zl(vp, pp))
      }
    }

    function Fp(pp, op) {
      if (!pp || "none" === pp.santaHintState || null === pp.santaHintTargetName) return {
        kind: "noGiftee"
      };
      if ("lost" === pp.santaHintState) return {
        kind: "lost"
      };
      var gp;
      if (null !== pp.santaHintScarf) return {
        kind: "look",
        scarf: pp.santaHintScarf,
        hat: null !== (gp = pp.santaHintHat) && void 0 !== gp ? gp : null
      };
      const Zp = null === op || void 0 === op ? void 0 : op.santaMarketDistricts[pp.santaHintDistrict];
      return Zp ? {
        kind: "district",
        district: Zp
      } : {
        kind: "hunting"
      }
    }
    const Ap = {
        blend: "person-walking",
        clues: "magnifying-glass",
        bells: "bells",
        tree: "tree-christmas",
        coal: "coins",
        caught: "eyes",
        coaled: "user-secret",
        give: "gift",
        naughty: "ban"
      },
      yp = ["blend", "clues", "bells", "tree", "coal"],
      sp = "secretSantaGiftedTipNext";
    const Jp = "secretSantaTipChanged";
    class Lp {
      constructor() {
        this.shown = null, this.count = 0, this.hg = null, this.hideTimer = null
      }
      yl(pp) {
        this.clearTimers(), this.hg = setTimeout((() => {
          var op;
          this.hg = null;
          const {
            tip: gp,
            next: Zp
          } = function(pp, op) {
            if ("caught" === pp || "coaled" === pp) return {
              tip: pp,
              next: op
            };
            const gp = op % yp.length;
            return {
              tip: yp[gp],
              next: gp + 1
            }
          }(pp, null !== (op = Ip.j.getItem(sp)) && void 0 !== op ? op : 0);
          "gifted" === pp && Ip.j.setItem(sp, Zp), this.showNow({
            tip: gp,
            id: ++this.count
          })
        }), 700)
      }
      show(pp) {
        this.clearTimers(), this.showNow({
          tip: pp,
          id: ++this.count
        })
      }
      showNaughty(pp, op) {
        this.clearTimers(), this.showNow({
          tip: "naughty",
          id: ++this.count,
          clue: Fp(pp, op)
        })
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(pp) {
        this.set(pp), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(pp) {
        pp !== this.shown && (this.shown = pp, qp.e.Zl(Jp, pp))
      }
      clearTimers() {
        this.hg && (clearTimeout(this.hg), this.hg = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class kp {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = pp, this.minSpanMs = op, this.element = null, this.animation = null
      }
      bind(pp, op, gp) {
        this.element = pp, this.run(op, gp)
      }
      run(pp) {
        var op;
        let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (op = this.animation) || void 0 === op || op.cancel(), this.animation = null, !this.element || null === pp) return;
        const Zp = Math.max(1, gp, this.minSpanMs),
          Tp = Zp - gp,
          zp = pp => Math.max(0, Math.min(1, pp / Zp));
        this.animation = this.element.animate([this.at(zp(Math.max(0, pp) + Tp)), this.at(zp(Tp))], {
          duration: Math.max(1, pp),
          fill: "forwards"
        })
      }
    }

    function Mp() {
      return new kp((pp => ({
        opacity: .5 + .5 * pp
      })), 5e3)
    }
    class np {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(pp, op, gp) {
        var Zp, Tp;
        this.forgetOldRoundTrips(pp);
        const zp = pp - this.lastPressAt;
        if (this.lastPressAt = pp, zp < this.quietMs() || this.awaitingTimedOut(pp) || "idle" !== this.state || gp || pp < this.cooldownUntil || null === op) return 0;
        const Op = Math.max(0, op.awaySpeed) * ((null !== (Zp = this.averageRoundTrip) && void 0 !== Zp ? Zp : 300) / 1e3);
        return op.distance + Op > 5 ? 0 : (this.state = "predicted", this.predictedAt = pp, 500 + (null !== (Tp = this.averageRoundTrip) && void 0 !== Tp ? Tp : 0))
      }
      yl(pp, op, gp) {
        const Zp = op > 0 || !gp,
          Tp = "predicted" === this.state;
        return gp && (this.cooldownUntil = pp + 1e3), Zp && Tp ? this.learnRoundTrip(pp, pp - this.predictedAt) : Zp && this.awaitingTimedOut(pp) && (this.timedOutPressAt = null), op > 0 ? (this.state = "confirmed", Tp ? null : {
          kind: "start",
          ms: op
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: gp
        })
      }
      expired(pp) {
        var op;
        return !("predicted" !== this.state || pp - this.predictedAt < 1200 + (null !== (op = this.averageRoundTrip) && void 0 !== op ? op : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(pp, pp - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var pp;
        const op = this.recentRoundTrips.reduce(((pp, op) => {
          let {
            ms: gp
          } = op;
          return Math.max(pp, gp)
        }), null !== (pp = this.averageRoundTrip) && void 0 !== pp ? pp : 0);
        return Math.max(300, op > 0 ? 1.5 * op + 300 : 1e3)
      }
      awaitingTimedOut(pp) {
        return null !== this.timedOutPressAt && pp - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(pp) {
        for (; this.recentRoundTrips.length > 0 && pp - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(pp, op) {
        const gp = Math.min(2e3, Math.max(0, op));
        this.averageRoundTrip = null === this.averageRoundTrip ? gp : this.averageRoundTrip + .3 * (gp - this.averageRoundTrip), this.recentRoundTrips.push({
          at: pp,
          ms: gp
        })
      }
    }
    const Xp = "secretSantaHudChanged",
      mp = "SecretSantaHudShown",
      Wp = "SecretSantaMatchOrFinish",
      cp = "SecretSantaNaughtyLock",
      Gp = ["Wrapping", "Naughty", "Cancelled"],
      wp = {
        shown: !1,
        market: null,
        hint: null,
        status: null,
        endsAt: 0,
        naughtyEndsAt: 0,
        treeLitAt: 0,
        nextHintAt: 0,
        pulse: 0,
        bells: 0,
        rush: !1,
        rushBannerAt: 0
      };
    class Pp {
      constructor(pp) {
        this.onWrapStart = pp, this.view = wp, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new kp((pp => ({
          strokeDashoffset: 1 - pp
        }))), this.targetGlow = Mp(), this.circleFade = Mp(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new np, this.district = new Rp, this.tips = new Lp, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = pp => {
          this.map = pp, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = pp => {
          this.arrow = pp, this.drawnArrow = ""
        }, this.bindCountdown = pp => {
          this.countdown.bind(pp, this.hintMsLeft())
        }, this.bindTargetGlow = pp => {
          this.targetGlow.bind(pp, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = pp => {
          this.circleFade.bind(pp, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = pp => {
          var op;
          this.stopRing(), this.ring = pp, this.ringFill = null !== (op = null === pp || void 0 === pp ? void 0 : pp.querySelector(".SecretSantaRingFill")) && void 0 !== op ? op : null;
          const gp = this.view.naughtyEndsAt - performance.now();
          pp && gp > 0 && this.runRing("Naughty", gp)
        }, this.bindFlash = pp => {
          var op;
          null === (op = this.flashAnimation) || void 0 === op || op.cancel(), this.flashAnimation = null, this.flash = pp
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(pp) {
        this.district.reset(), this.tips.clear(), this.Zl({
          ...this.view,
          market: pp,
          hint: null,
          nextHintAt: 0,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(pp) {
        pp !== this.view.bells && this.Zl({
          ...this.view,
          bells: pp
        })
      }
      receiveHint(pp) {
        const op = this.view.hint,
          gp = Hp(this.view.nextHintAt, performance.now() + pp.santaHintNextInMs, 1e3),
          Zp = gp > this.view.nextHintAt,
          Tp = !op || op.santaHintContract !== pp.santaHintContract || op.santaHintDistrict !== pp.santaHintDistrict || op.santaHintCircleX !== pp.santaHintCircleX || op.santaHintCircleZ !== pp.santaHintCircleZ,
          zp = "hunting" === pp.santaHintState && (Zp || Tp) ? this.view.pulse + 1 : this.view.pulse;
        zp !== this.view.pulse && (this.targetFreshAt = performance.now()), this.Zl({
          ...this.view,
          hint: pp,
          nextHintAt: gp,
          pulse: zp
        }), this.restartCountdown()
      }
      receiveStatus(pp) {
        var op, gp;
        const Zp = performance.now(),
          Tp = Hp(this.view.endsAt, Zp + pp.santaStatusMsLeft),
          zp = pp.santaStatusNaughtyMs > 0 ? Hp(this.view.naughtyEndsAt, Zp + pp.santaStatusNaughtyMs) : 0,
          Op = 0 !== zp && 0 === this.view.naughtyEndsAt,
          Dp = null !== (op = pp.santaStatusTreeLitInMs) && void 0 !== op ? op : null,
          ap = null === Dp ? 0 : Hp(this.view.treeLitAt, Zp + Dp),
          Bp = !0 === pp.santaStatusRush,
          Ip = Bp && 0 === this.view.rushBannerAt ? Zp : this.view.rushBannerAt;
        this.Zl({
          ...this.view,
          status: pp,
          endsAt: Tp,
          naughtyEndsAt: zp,
          treeLitAt: ap,
          rush: Bp,
          rushBannerAt: Ip,
          shown: pp.santaStatusMsLeft > 0
        }), this.scheduleEnd(Tp - Zp), Op ? (this.runRing("Naughty", pp.santaStatusNaughtyMs), this.tips.showNaughty(this.view.hint, this.view.market)) : 0 === zp && null !== (gp = this.ring) && void 0 !== gp && gp.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(pp, op) {
        if (!this.view.shown) return;
        const gp = this.wrap.press(pp, op, this.view.naughtyEndsAt > pp);
        gp > 0 && this.startWrapRing(Math.max(1, gp - (performance.now() - pp)))
      }
      receiveWrap(pp, op) {
        const gp = this.wrap.yl(performance.now(), pp, op);
        "start" === (null === gp || void 0 === gp ? void 0 : gp.kind) ? this.startWrapRing(gp.ms): "end" === (null === gp || void 0 === gp ? void 0 : gp.kind) && this.endWrapRing(gp.done)
      }
      snowBlink() {
        var pp, op, gp;
        null === (pp = this.flashAnimation) || void 0 === pp || pp.cancel();
        this.flashAnimation = null !== (op = null === (gp = this.flash) || void 0 === gp ? void 0 : gp.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== op ? op : null
      }
      frame(pp, op) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: gp,
          hint: Zp
        } = this.view;
        if (!this.view.shown || !gp || !op || !this.arrow || !this.map) return;
        const [Tp, zp] = rp(gp, op[0], op[2]), Op = Math.min(100, Math.max(0, Tp)), Dp = Math.min(100, Math.max(0, zp)), ap = Math.min(95, Math.max(5, Op)), Bp = Math.min(95, Math.max(5, Dp)), Ip = Math.round(180 * function(pp) {
          return pp - Cp.g
        }(pp) / Math.PI), lp = `${ap.toFixed(1)}% ${Bp.toFixed(1)}% ${Ip}`;
        lp !== this.drawnArrow && (this.drawnArrow = lp, this.arrow.style.left = `${ap.toFixed(1)}%`, this.arrow.style.top = `${Bp.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${Ip}deg)`), this.district.update(gp, Op, Dp, Vp(gp, op[0], op[2]), this.map);
        const bp = "hunting" === (null === Zp || void 0 === Zp ? void 0 : Zp.santaHintState) ? Zp : null,
          jp = null !== bp && function(pp, op) {
            let [gp, , Zp] = op;
            const {
              santaHintCircleX: Tp,
              santaHintCircleZ: zp,
              santaHintCircleR: Op
            } = pp;
            return null !== Tp && null !== zp && Op > 0 && Math.hypot(gp - Tp, Zp - zp) <= Op
          }(bp, op);
        jp !== this.drawnInCircle && (this.drawnInCircle = jp, this.map.toggleAttribute("data-in-circle", jp))
      }
      dispose() {
        var pp;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(Wp), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (pp = this.flashAnimation) || void 0 === pp || pp.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(mp, cp), this.view = wp
      }
      Zl(pp) {
        this.view = pp, document.body.classList.toggle(mp, pp.shown), document.body.classList.toggle(cp, pp.shown && 0 !== pp.naughtyEndsAt), pp.shown && (this.clearFinishEnd(), document.body.classList.add(Wp)), qp.e.Zl(Xp, pp, !0)
      }
      scheduleEnd(pp) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.Zl({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(Wp)
          }), 13e3)
        }), pp)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var pp;
        return "hunting" === (null === (pp = this.view.hint) || void 0 === pp ? void 0 : pp.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const pp = this.hintMsLeft();
        this.countdown.run(pp), this.targetGlow.run(pp, this.targetFadeMs()), this.circleFade.run(pp, this.targetFadeMs())
      }
      runRing(pp, op) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(pp);
        const [gp, Zp] = "Wrapping" === pp ? [Up, 0] : [0, Up], Tp = [{
          strokeDashoffset: gp
        }, {
          strokeDashoffset: Zp
        }], zp = this.ringFill.animate(Tp, {
          duration: op,
          fill: "forwards"
        });
        this.ringAnimation = zp, "Naughty" === pp && (zp.onfinish = () => {
          this.ringAnimation === zp && this.stopRing()
        })
      }
      startWrapRing(pp) {
        this.runRing("Wrapping", pp), this.onWrapStart()
      }
      endWrapRing(pp) {
        const op = this.ring;
        if (null === op || void 0 === op || !op.classList.contains("Wrapping")) return;
        var gp, Zp;
        pp ? null === (gp = this.ringAnimation) || void 0 === gp || gp.finish() : null === (Zp = this.ringAnimation) || void 0 === Zp || Zp.pause();
        op.classList.toggle("Cancelled", !pp);
        const Tp = op.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: pp ? 1.6 : .8
        }], {
          duration: pp ? 350 : 300,
          easing: pp ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = Tp, Tp.onfinish = () => {
          this.ringEndAnimation === Tp && this.stopRing()
        }
      }
      stopRing() {
        var pp, op, gp;
        null === (pp = this.ringAnimation) || void 0 === pp || pp.cancel(), null === (op = this.ringEndAnimation) || void 0 === op || op.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (gp = this.ring) || void 0 === gp || gp.classList.remove(...Gp)
      }
    }

    function Hp(pp, op) {
      return 0 === pp || op - pp > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? op : Math.min(pp, op)
    }
    var Yp = gp(1620);
    const xp = "secretSantaControlsShown",
      Qp = (0, Tp.memo)((function(pp) {
        let {
          controller: op
        } = pp;
        const {
          isTouchScreen: gp
        } = (0, ap.m)(["isTouchScreen"]), Zp = (0, Bp.w)(), {
          t: zp
        } = (0, lp.D)(), Op = (0, jp.h)(Xp, op.getView()).shown, qp = (0, bp.k)(), [Cp] = (0, Tp.useState)((() => {
          var pp;
          return null !== (pp = Ip.j.getItem(xp)) && void 0 !== pp ? pp : 0
        })), [ip, Up] = (0, Tp.useState)(Cp >= 2), [rp, dp] = (0, Tp.useState)(!1), Vp = (0, Tp.useRef)(!1), vp = gp && !Zp, Sp = !ip && rp && Op && !vp;
        return (0, Tp.useEffect)((() => {
          if (!Op || rp || ip) return;
          const pp = setTimeout((() => {
            dp(!0)
          }), 16500);
          return () => {
            clearTimeout(pp)
          }
        }), [Op, rp, ip]), (0, Tp.useEffect)((() => {
          !Sp || qp || Vp.current || (Vp.current = !0, Ip.j.setItem(xp, Cp + 1))
        }), [Sp, qp, Cp]), (0, Tp.useEffect)((() => {
          !ip && rp && Op && vp && (op.tips.show("give"), Ip.j.setItem(xp, Cp + 1), Up(!0))
        }), [ip, rp, Op, vp, op, Cp]), (0, bp.n)(Sp ? "secretSanta" : null, qp, (() => {
          Up(!0)
        })), Sp ? (0, Yp.jsxs)("div", {
          className: Dp()("ControlsTutorialDiv", {
            Covered: qp
          }),
          children: [(0, Yp.jsx)(bp.h, {}), (0, Yp.jsx)(bp.c, {
            header: "Jump",
            noaAction: "jump"
          }), (0, Yp.jsx)(bp.c, {
            header: zp("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), Zp && (0, Yp.jsx)(bp.c, {
            header: zp("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var Ep = gp(79),
      hp = gp(1875),
      tp = gp(41478),
      ep = gp(6167);

    function fp() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const Kp = (0, Tp.memo)((function(pp) {
      let {
        controller: op,
        aim: gp
      } = pp;
      const Zp = (0, jp.h)(Xp, op.getView()).shown,
        {
          clientEscMenuOptions: zp
        } = (0, ap.m)(["clientEscMenuOptions"]),
        Op = zp.touchActionButtons ? tp.d.Context : tp.d.Primary,
        [Dp, Bp] = (0, Tp.useState)(fp);
      return (0, jp.f)(ep.c, (() => {
        Bp(fp())
      })), Zp && null !== Dp && void 0 !== Dp && Dp.isConnected ? (0, Ep.createPortal)((0, Yp.jsx)(Np, {
        aim: gp,
        slot: Op
      }, Op), Dp) : null
    }));

    function Np(pp) {
      let {
        aim: op,
        slot: gp
      } = pp;
      const {
        t: Zp
      } = (0, lp.D)();
      return (0, Yp.jsx)(tp.c, {
        ref: op.bindKey,
        slot: gp,
        className: "SecretSantaGiveKey",
        label: Zp("secretSantaHud:giveKey"),
        ...(0, tp.l)((pp => {
          pp && op.press()
        })),
        children: (0, Yp.jsx)(hp.e, {
          name: "gift"
        })
      })
    }
    var po = gp(937);

    function oo(pp, op, gp) {
      const Zp = gp[0] - pp[0],
        Tp = gp[2] - pp[2],
        zp = Math.hypot(op[0], op[2]);
      let Op = pp[1];
      const Dp = zp > 0 ? (Zp * op[0] + Tp * op[2]) / zp : 0;
      Dp > 0 && (Op += op[1] / zp * Dp), Op = Math.max(gp[1], Math.min(gp[1] + 1.8, Op));
      const ap = [Zp, Op - pp[1], Tp],
        Bp = Math.hypot(ap[0], ap[1], ap[2]),
        Ip = Math.hypot(op[0], op[1], op[2]);
      if (0 === Bp || 0 === Ip) return 0;
      const lp = (ap[0] * op[0] + ap[1] * op[1] + ap[2] * op[2]) / (Bp * Ip);
      return 180 * Math.acos(Math.max(-1, Math.min(1, lp))) / Math.PI
    }
    const go = [1, .82, .3],
      Zo = po.e.Hb * po.e.playerEyeToHeightRatio;
    class To {
      constructor(pp, op) {
        this.api = pp, this.give = op, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = pp => {
          this.key = pp, this.shownCheckedAt = -1 / 0, pp || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(pp, op, gp) {
        this.refreshShown();
        const Zp = this.shown && op && !gp ? this.hb(pp, op) : null;
        this.setPicked(Zp), null !== Zp && this.drawRing(Zp)
      }
      press() {
        const pp = performance.now();
        null === this.picked || pp - this.lastSentAt < 300 || (this.lastSentAt = pp, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const pp = performance.now();
        if (pp - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = pp;
          const op = this.key;
          this.setShown(null !== op && null !== op.offsetParent && "visible" === getComputedStyle(op).visibility)
        }
      }
      setShown(pp) {
        pp !== this.shown && (this.shown = pp, document.body.classList.toggle("SecretSantaGiveKeyOn", pp))
      }
      hb(pp, op) {
        const {
          api: gp,
          drawn: Zp,
          eye: Tp
        } = this;
        return Tp[0] = op[0], Tp[1] = op[1] + Zo, Tp[2] = op[2], this.candidates.length = 0, gp.forEachEntity((zp => {
            if (gp.isLocalPlayer(zp) || !gp.isEntityInteractable(zp) || !gp.isEntityDrawn(zp) || !gp.readDrawnPosition(zp, Zp)) return;
            const Op = Math.hypot(Zp[0] - op[0], Zp[1] - op[1], Zp[2] - op[2]);
            if (Op > 5 || oo(Tp, pp.cameraDirection, Zp) > 90) return;
            const Dp = this.feet[this.candidates.length] ??= [0, 0, 0];
            Dp[0] = Zp[0], Dp[1] = Zp[1], Dp[2] = Zp[2], this.candidates.push({
              id: zp,
              feet: Dp,
              distance: Op
            })
          })),
          function(pp, op, gp, Zp) {
            var Tp, zp;
            let Op = null,
              Dp = 1 / 0;
            for (const ap of gp) {
              const gp = oo(pp, op, ap.feet);
              gp > 20 || (gp < Dp || gp === Dp && null !== Op && ap.distance < Op.distance) && Zp(ap) && (Op = ap, Dp = gp)
            }
            return null !== (Tp = null === (zp = Op) || void 0 === zp ? void 0 : zp.id) && void 0 !== Tp ? Tp : null
          }(pp.cameraPosition, pp.cameraDirection, this.candidates, (pp => this.canSee(Tp, pp.feet)))
      }
      canSee(pp, op) {
        const {
          api: gp
        } = this, Zp = op[0] - pp[0], Tp = op[1] + 1.2 - pp[1], zp = op[2] - pp[2], Op = Math.ceil(Math.hypot(Zp, Tp, zp) / .25);
        for (let Dp = 1; Dp < Op; Dp++) {
          const op = Dp / Op;
          if (gp.isSolidToPlayerBlockId(gp.getBlockId(Math.floor(pp[0] + Zp * op), Math.floor(pp[1] + Tp * op), Math.floor(pp[2] + zp * op)))) return !1
        }
        return !0
      }
      setPicked(pp) {
        var op, gp;
        pp !== this.picked && (this.picked = pp, null === (op = this.key) || void 0 === op || null === (gp = op.firstElementChild) || void 0 === gp || gp.classList.toggle("Lit", null !== pp), null === pp && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(pp) {
        const {
          anchor: op
        } = this;
        if (!this.api.readDrawnPosition(pp, op)) return;
        op[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const pp = [],
            op = [];
          for (let gp = 0; gp < 40; gp++) {
            const Zp = gp / 40 * Math.PI * 2,
              [Tp, zp] = [Math.cos(Zp), Math.sin(Zp)];
            pp.push(.48 * Tp, 0, .48 * zp, .66 * Tp, 0, .66 * zp);
            const [Op, Dp] = [2 * gp, 2 * gp + 1], [ap, Bp] = [(gp + 1) % 40 * 2, (gp + 1) % 40 * 2 + 1];
            op.push(Op, Dp, Bp, Op, Bp, ap, Op, Bp, Dp, Op, ap, Bp)
          }
          return {
            positions: pp,
            indices: op
          }
        }(), {
          rgb: go,
          alpha: .9
        }, op));
        const gp = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = gp, this.ringScale[2] = gp, this.api.setGameMesh(this.ring, {
          anchor: op,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var zo = gp(41491),
      Oo = gp(38592),
      Do = gp(1432),
      ao = gp(1607),
      Bo = gp(41516);
    const Io = (0, Tp.memo)((function(pp) {
      let {
        controller: op,
        naughtyEndsAt: gp
      } = pp;
      return (0, Yp.jsxs)("div", {
        ref: op.bindRing,
        className: "SecretSantaRing",
        children: [(0, Yp.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, Yp.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, Yp.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: Up,
              strokeDashoffset: Up
            }
          })]
        }), gp > 0 && (0, Yp.jsx)(bo, {
          endsAt: gp
        })]
      })
    }));

    function bo(pp) {
      let {
        endsAt: op
      } = pp;
      const {
        t: gp
      } = (0, lp.D)(), Zp = (0, Bo.i)(op);
      return Zp <= 0 ? null : (0, Yp.jsxs)(ao.b, {
        level: 3,
        surface: "hud",
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, Yp.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, Yp.jsx)(hp.e, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", gp("secretSantaHud:naughty")]
        }), (0, Yp.jsx)("span", {
          children: gp("secretSantaHud:naughtyWait", {
            seconds: Zp
          })
        })]
      })
    }
    const jo = "user-magnifying-glass",
      qo = "eyes",
      Co = "tree-christmas",
      io = {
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

    function Uo(pp) {
      return pp && io[pp] || "snowflake"
    }
    const ro = "SecretSantaDistrictBanner",
      Vo = {
        animationDuration: "2200ms"
      },
      vo = (0, Tp.memo)((function(pp) {
        let {
          controller: op
        } = pp;
        const {
          t: gp
        } = (0, lp.D)(), Zp = (0, jp.h)(vp, op.district.getBanner()), [zp, Op] = (0, Tp.useState)(null), ap = function(pp) {
          const [op, gp] = (0, Tp.useState)(-1);
          return (0, Tp.useEffect)((() => {
            if (!pp) return;
            const {
              seq: op,
              element: Zp
            } = pp, Tp = () => {
              const pp = null === Zp.nextElementSibling;
              return pp && gp(op), pp
            };
            if (Tp() || !Zp.parentElement) return;
            const zp = new MutationObserver((() => {
              Tp() && zp.disconnect()
            }));
            return zp.observe(Zp.parentElement, {
              childList: !0
            }), () => {
              zp.disconnect()
            }
          }), [pp]), op
        }(zp);
        return Zp && Zp.seq !== ap ? (0, Yp.jsxs)(ao.b, {
          level: 3,
          surface: "hud",
          className: Dp()(ro, `District-${Zp.key}`),
          style: Vo,
          onAnimationEnd: pp => {
            pp.target === pp.currentTarget && Op({
              seq: Zp.seq,
              element: pp.currentTarget
            })
          },
          children: [(0, Yp.jsx)(ao.b, {
            as: "span",
            level: 2,
            className: "SecretSantaDistrictBannerIcon",
            children: (0, Yp.jsx)(hp.e, {
              name: Uo(Zp.key)
            })
          }), gp(`secretSantaHud:district_${Zp.key}`)]
        }, Zp.seq) : null
      }));
    var So = gp(2670),
      Ro = gp(1591);
    const Fo = "\x01",
      Ao = "\x02";

    function yo(pp) {
      let {
        scarf: op,
        className: gp
      } = pp;
      const {
        t: Zp
      } = (0, lp.D)();
      return (0, Yp.jsxs)("span", {
        className: Dp()("SecretSantaScarf", `Scarf-${op}`, gp),
        children: [(0, Yp.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), Zp(`secretSantaHud:scarfName_${op}`)]
      })
    }
    const so = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAA9mSURBVHic7Z1bbBzXecd/Z2b2Tu0sL6Luomj5EtuyIyuNaFu24zoJDAeIgxoOEgF5cF7aoA9N0YfAaVEkRRAU8EtbIH0o2qAFGtRI6xcngC+xYyduZIFB4kvDWKFki16JomiSu+Tscnd2dmfm9GFnyd3lrrj3XVn8AwSx3DkzZ77/zHe+6yHsoK8Q/Z5AEwgODQ3dpCjKJHBCCHEfcBA4BFwGzkop/1cIcQ64aBjGar8n3AgGnoBwOLxP07QnhRCPAXcAE9sMiQsh5qWUPwF+bhjGb3s01Zag9nsC10I0Gr1ZVdXvCCG+ADwIxBoYFgMOA7cARwKBQMayrPd7MN2WMLAEhMPhfYqifMkT/vEWThEDIkKIS8FgMGdZ1tUuTLNtaL28mK7rNwE3CSGOSSmngL2eoK5KKc8Cb7muO7e+vv6eoijDntqpEL4eVTg1FeT+kyEemApy6IDGmekcL76a4cx0jktX7PLDjwghHpdSXozFYocApJRZx3Hm19fXLwK5Xt5/LXR9DdB1fRh4EngEuK8RHQ6cBV4D/qZ0/C1HfTzznVFOnggSCNSetmm6vP07ix/8m8HPXjfLz1d9zTjwnhDiZ1LKGW/RvtiB220aXX0DIpHIXiHEt6WUx4GHGhw24f3sLxfcrojCnnGF+HweVYFQSCEcUljPuCSSNolVG9OUxeuGRfX5al5DSvmYR8azsVjsx2tra++0ectNo2sEeE/+F5sUfjnqjnFcWM+4rGdcLnxgtTfRIhlPSynvj8Vi3+w1Cd18A4Y9tbNFkKemgpyaCnHqZBA9qvCr6Rxv/trkhVeyXZlIad0AODOdw0i5tQ57SEr5FV3XU71UR10jQEo57jlLAOzbo/LMd0d59JEIilJ57LHb/XzjqSgFW/LTF9f56+8nWUnUFFJDiO4SfOHz4Y2F+tjt/orvZ87leeHVLGemTc5MV6zDp6WUzwPXPwGKogSllBv6d98ejaOTGu/PWQT8gnBIIeTp8OSqTSJpk0q7BAIwNqK2RcCXH4+wZ9xHKCQYiqi4Lhukm6ZLTBc8+scB/ui4SiLp8IcLhdLQCUVRgu3eezPoqRlagpWXWHmHVcPphA6viYItKaQlqfQmkfML+Y2FelCgNHDMxwKm6Q6c8LmRCBhUtK2CwuHwPlVVb1JV9TYp5ZQQ4k4p5QHgSmem+PFGywREo9GvCSEe9LzbQ1LKGEXrB+/3kQ7O82OLlgjQdf37Xozm/gYjlDuog6YJiEajXwMeaNG77QmiUZXxMY2s6WKaLk6VRSvzEplxcDMuMte6udsJNE2Ap3a2CP/Y7X4e8KKUx+7wc2Y6x5ueo1MVoew6NE0Q01ViejHavp5xmXs/hz2fR2ZcZL7MGnJ6OrUtaEUFPVr+4Z/+fpTPPxxhfKwytXD4iSFOPzEEwC/PmLzyi0x7M20Cti1ZXLIrHDw34+Ku9lnaNdAKARXRxU/fE2DNsMlkHEKhoofrurC0YpNM2iS8m96/r3e5n7l4nrl4vmfXawcd84TLPc9B9DgHFTuOWJ/Rl1jQ9YBqBxMYB5aklPPlqdN2r9MzAj73mTATB/2YObeuedhLZC3J7ILLSrpiEnHXdQ/quv4v1Q5mCUIUs22qqsZ1XT8rhJiWUs4YhvFqK/Po6RsQCAgCgaJ5mEjazC8UGhjVGZiWZGbO4fxVh9kFl8srNdl/WQhxukEHs5TWvE8I8XwsFju0trb2783Oq20CZNZFhLdfSrIph/MfWBWWUTeRNSXnzheYvVDg3AWbS/Pb+iJvAJ9owcGckFL+BfCGruuXm30T2iag8LscBARKVEHZpSKiRXPTzbjIdQeZKdrgl8Y11D2+di/XEF5+Pcd/Pdew37EGvAnMA39a/WW5g3npin2t1OlDwGeB3hIAgCVxlx3c5eKTnU/Y2Pn+KfgGTeC1Uk2pEOKclPIvS1+cPBHgz57SefhUCD1a+XZ/46koeLnln7y0zg9/lC7/+jTw7WbmeiNZQeUCn3YcZ9ZxnIvZbPZqLBb7brmDedcdfm6/VWPNsMnnlbISGIdE0iGxarOecXjoPj8//FHFNbaredqCG4IAIcTfOY7zSkngjY4rT52aptsVo+GGIAAgnU6f6fccaqGvBIRCoq8hC6947Ka+TaDXBIRCgnCwqFNDoeLi1q2qiO2g6/q3vMLdg+XlM71GKwRUFLt+9R9SHJ/UOD6hcXxSY29s02qYXXA4v+Ayu+ASGXP4wTNDnZp3W9B1/cfAyUFIm7ZCwLPA06UPi2suL72d56W3i+Hfm/eq+DQ4N1/pbJ0YG4zlRtf1bwEngb4LnxYJeMZz1Wt6jO8vtuflappgbFSFC90JU3hqp0L4hw9oxZ6DqRCnpoIcPqBhWbIiblWCNIuOZcnBbBdNE2AYxmokEvmKpmnf9ByPtvSnpglGR1RGhzVGR1Siu1QefWQXl67YFY0XnYKU8mD55xf/ey+33ewnFFLwaZtl7aW4laKAZUmSiwXy7+XA6azR0JJeyGQyi7quPwM8B0wCU0KI+7yba5gQVYG77ggyFFG2CODwAY3dj4V58N4AiaTN67/qGAkV89OjCotLxThRqWZ1PeOSWLVJJB1suyhwN+N2XPi0YwV5baC/9X6e83q6hhVFiZYKXKWUr1/rHOV1/gA+TRAKCT5aqmy4APD7r3GiDqHkePUyo9exldHzMDe8zFgs9nCz5yilNXsZpu43boiUpJTyKV3Xpa7rA5eovm4IGNYV1NZn2zdHazsMhnHeAD51PMjRycCGebieKZqI/cDllaJzef7qFpM73uy5rhsCSnBdudEZabZBQMn2j+5SME1Jwa6vnaTpsjxf4NmXLWYXXLJW3WOfbXYefSVAWhKZchBRFVGn91c6xWMun5dbrJNQ6NptzuXNgOVNeocOahw+UHnr5Y6XsCTOir3pbDmSpQWHt+eu6WS+4TjOfzZz//SbACwX+6JXwVaW1nRTXipzfbN4NjMuUdXGUppffWKIf/3HPRV/M02XxSWbo5Mq4ZCgYMsNv8M0XRKrDotLBRJJh9z7VjNebhx4VlGUFwzDaLpMZXBUUFla077aXlnhoQNbb8tIO1v6xnyaYO6S1arN/wsp5WulGqFWhM9AEdACfJogPKzUrLJIeNUXpSqMUEhwcH+lN1ewZVsOVyqV+l7Lgz10hQAv0dF1+DTBvZ+OQJnAR4dVRkc0EslieOFai+sgoCMElGWWquNCPYFpupg5iWm6vLuQ55N3hhgd0Rgd0bj1aICCLTfK1AcNLROg6/qn6gXiSn1i3UKpw2XVcHgtt7X91MpXfvZpAn2X2hYBifSWe1ps+WRlaImAaDT6mJcPOO1VhrV4dYGtgrZNCkFRBGoBnKuFCsvIjSi4+ta+g+WVoo9QKicJBZt3oRNpyexCsYzxnQ+dats/7hVytY2mCfCe/KcbKeGrTnTsHlGKCY6cLNrbYYUrwyqaI9kdUhjRBNlFG0URhPyCsF8QCigENEFi3SHZREljdaS1mTDGP79s8dZM/YCglPJ1IcR042esj1begCfrCb9WZqkapWT8muFw+Uqeo5N+Du73MxTZlFDo52kyH3W2r6yZSuzstesE3hBCzBqG8Vz7s2qNgNPlH558fIjPnKov8BJS6c2qsvJExy1HAywsFjZyAeGQguMOpOUSB/4HmO6U8OlEj9hf/XmUgF8QChRf+XBIQVHqC7weyp2kQv1YS7/wZWDOMIzfd3qfuY6YoeUlfAzoriTtQAixsra21pX9RwcyH6CElW0fDdUnCNawgLqFbjmXAxmKUCf8qBN+ZNbFTTm4qw6q5RLd5yM8phEZ0wjqat2C2eX/GycaHcOvp/DrBlqkvR5lKeV/CCHmdV0/C0wDc53aHnkgCShBhBXUsIK618f47Y2Pcx0NKzmKlRwFQA1Y+HUDv27g0w3UQG0zZyXhcu5CgZXkFnN3witfPOV9jgsh5qPR6MtlDXst7UPaKAHlG2d3DD5bkjOcrqsSxwpgLo1jLo2DR0hgNIE/auAzQcvHuHRZ8Mu3FpmJLzeyXdqElHJCCHGKzYa996o2n22IkLoZjRq73NbcdPXNl/ZvGVtvEfbZkmBBErQhWJAoLly4mscfVjZUS2RMw9dAzxleDKiWCvJ9NEFIHm3oHLWQyRWYiS/x69kFZuLLLK01rcLipUaQ7TaGrSBA1/XPbSfwatxy1MeJu/3cc1eAE3f7GRpSNghQCkNo+WG0fIyALYmKd7eMv1Aj9j+y5x6G9oI/WlQbok6soh4BweVP4He2PhitYmktw0x8md/HlztCSHkj3wYBsVjs68BxKeWXGq0iiAR9HJsY586J3Uzdtp/xWAQtkqGgpJHZGIqzuQGhJlbZpf5myzlqEaDH7sXnG90cG8kQHEng11P4dGPj79UECFdDzccIpm+tuHansbSWYXp2wSNkiUyu4TqmuBDieeCdUkurwHvygb/dLr5TLvBjE7uZ3Nv4Xk3tEFANv24QGEni+NKsLIGWH0bND6Pa/Sl/n1tcK3tDGiLkDeB7hmG8WlqEP1tP+McmdnPsyKbQBwF5Qydv6ACE+z0ZYHJvjMm9Mb44dQvAJhkfLjETX641ZKOltfQGfFiudv7k/ts4cfO+jgpcESYR9V00Kto6t7wBmhZlaNcn0bRox67db8zElzn73mVe+M0H5X+OG4ZxpPQGVOj8R+6eQAjBSipL0KcS8Gn4tPZMRVeGSNv3IrDRRBJNWUUTq2haAZ9vtPjjH0GI3jRzdxuZXJ5U1iKVyWHmLI5NjFUTMMG1/AApJTmrQM4q6jMhBAG/RtCnEvT70FqsE5RoFOQ4Badok8d6kj3uPqyCTTJtksrkSGUt7Abj3w17wpWE5FBVhYBPI+C9Ia0Scr3CKtikMhZGNkcqY2EVWstftByKcByXrJMn6/l65YSEAj4UMfD/oKkp2I7LatpsW+DV6FgsqJyQ1bSJT1M33xC/dt0RYjvuhg5PZS0yue7sQde1YFzBdijYDuvev3IpERIKaAR8gxkDTGUtkqlsVwVejZ5JYpOQYiQy4NMI+DfXkH6g9IQb3u9+oG+PolWwK/RoMODrmMlbD+WmYTJtNjCi+xgYXVDP5G2HkHKBN2Ma9hIDQ0A5avkgoYBvW5O33DRcTZsDKfBqDCQB1ZBSks3VNnmzuULHTcNe4rogoBrlJu/lZaOBEYOLG8t9HUDsENBn7BDQZ+wQ0GfsENBn7BDQZ+wQ0GfsENBn7BDQZ+wQ0GfsENBn7BDQZ+wQ0GfsENBn7BDQZ/w/OBa5EPIaUpcAAAAASUVORK5CYII="
    };

    function Jo(pp) {
      let {
        hat: op,
        className: gp
      } = pp;
      const {
        t: Zp
      } = (0, lp.D)();
      return (0, Yp.jsxs)("span", {
        className: Dp()("SecretSantaHat", `Hat-${op}`, gp),
        children: [(0, Yp.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: so[op],
          alt: "",
          draggable: !1
        }), Zp(`secretSantaHud:hatName_${op}`)]
      })
    }

    function Lo(pp) {
      let {
        district: op,
        className: gp
      } = pp;
      const {
        t: Zp
      } = (0, lp.D)();
      return (0, Yp.jsxs)("span", {
        className: Dp()("SecretSantaDistrictName", void 0 !== op && `District-${op}`, gp),
        children: [(0, Yp.jsx)(hp.e, {
          name: Uo(op)
        }), " ", void 0 !== op ? Zp(`secretSantaHud:district_${op}`) : "?"]
      })
    }

    function ko(pp) {
      let {
        scarf: op,
        hat: gp
      } = pp;
      const {
        t: Zp
      } = (0, lp.D)();
      return (0, Yp.jsx)(Yp.Fragment, {
        children: Mo(Zp("secretSantaHud:lookName", {
          scarf: Fo,
          hat: Ao
        }), (0, Yp.jsx)(yo, {
          scarf: op
        }), (0, Yp.jsx)(Jo, {
          hat: gp
        }))
      })
    }

    function Mo(pp) {
      for (var op = arguments.length, gp = new Array(op > 1 ? op - 1 : 0), Zp = 1; Zp < op; Zp++) gp[Zp - 1] = arguments[Zp];
      const zp = [];
      return pp.split(Fo).forEach(((pp, op) => {
        op > 0 && zp.push(gp[0]), pp.split(Ao).forEach(((pp, op) => {
          op > 0 && zp.push(gp[1]), zp.push(pp)
        }))
      })), zp.map(((pp, op) => (0, Yp.jsx)(Tp.Fragment, {
        children: pp
      }, op)))
    }
    const no = {
        circle: {
          icon: jo,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: jo,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: Co,
          text: "secretSantaHud:targetLit"
        }
      },
      Xo = (0, Tp.memo)((function(pp) {
        var op, gp, Zp;
        let {
          controller: zp,
          market: Op,
          hint: ap,
          nextHintAt: Bp,
          pulse: Ip,
          rush: bp
        } = pp;
        const {
          t: jp
        } = (0, lp.D)(), qp = (0, So.i)("hiddenPlayerNames"), Cp = null !== (op = null === ap || void 0 === ap ? void 0 : ap.santaHintState) && void 0 !== op ? op : "none", ip = null !== (gp = null === ap || void 0 === ap ? void 0 : ap.santaHintTargetName) && void 0 !== gp ? gp : null, Up = null !== ip && (0, Yp.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, Ro.d)(ip, qp)
        }), rp = "hunting" === Cp && null !== ap, dp = rp && !0 === ap.santaHintTreeLit, Vp = function(pp, op) {
          const [gp, Zp] = (0, Tp.useState)(null);
          op && (null === gp || void 0 === gp ? void 0 : gp.contract) !== pp && Zp({
            contract: pp,
            until: performance.now() + 1e4
          });
          const zp = (null === gp || void 0 === gp ? void 0 : gp.contract) === pp ? gp.until : 0,
            Op = (0, Bo.i)(zp);
          0 !== zp && 0 === Op && Zp({
            contract: pp,
            until: 0
          });
          return op && Op > 0
        }(null !== (Zp = null === ap || void 0 === ap ? void 0 : ap.santaHintContract) && void 0 !== Zp ? Zp : 0, rp && ap.santaHintCircleR > 0 && !dp && !bp), vp = rp && !0 === ap.santaHintCatchUp, Sp = Fp(ap, Op);
        let Rp, Ap = `${Cp}-${null!==ip&&void 0!==ip?ip:""}`;
        if ("noGiftee" === Sp.kind) Rp = jp("secretSantaHud:finding");
        else if ("lost" === Sp.kind) Rp = (0, Yp.jsxs)(Yp.Fragment, {
          children: [(0, Yp.jsx)(hp.e, {
            name: "snowflake",
            className: "SecretSantaLostLineIcon"
          }), " ", Mo(jp("secretSantaHud:lostLine", {
            name: Fo
          }), Up)]
        });
        else if ("look" === Sp.kind) {
          var yp;
          Ap += `-scarf-${Sp.scarf}-${null!==(yp=Sp.hat)&&void 0!==yp?yp:""}`, Rp = Mo(jp("secretSantaHud:lookingFor", {
            name: Fo,
            clue: Ao
          }), Up, (0, Yp.jsx)(Wo, {
            scarf: Sp.scarf,
            hat: Sp.hat
          }))
        } else {
          const pp = "district" === Sp.kind ? Sp.district : void 0;
          Ap += `-district-${null!==pp&&void 0!==pp?pp:"?"}`, Rp = Mo(jp("secretSantaHud:findIn", {
            name: Fo,
            district: Ao
          }), Up, (0, Yp.jsx)(Lo, {
            district: pp,
            className: "SecretSantaClueChip"
          }))
        }
        const [sp, Jp] = (0, Tp.useState)({
          key: Ap,
          pulse: Ip
        });
        sp.key !== Ap && Jp({
          key: Ap,
          pulse: Ip
        });
        const Lp = sp.key === Ap && Ip !== sp.pulse;
        return (0, Yp.jsxs)(ao.b, {
          level: 3,
          surface: "hud",
          className: Dp()("SecretSantaTarget", `State-${Cp}`),
          children: [Rp, "hunting" === Cp && (0, Yp.jsxs)(Yp.Fragment, {
            children: [(0, Yp.jsx)(mo, {
              controller: zp,
              nextHintAt: Bp,
              note: dp ? "lit" : Vp ? vp ? "catchUp" : "circle" : null
            }), Lp && (0, Yp.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, Ip)]
          })]
        }, Ap)
      }));

    function mo(pp) {
      let {
        controller: op,
        nextHintAt: gp,
        note: Zp
      } = pp;
      const {
        t: zp
      } = (0, lp.D)(), Op = (0, Bo.i)(gp), [Dp, ap] = (0, Tp.useState)(null), [Bp, Ip] = (0, Tp.useState)(null);
      (0, Tp.useLayoutEffect)((() => {
        if (!Dp) return;
        const pp = () => {
          const pp = Dp.offsetWidth,
            op = Dp.offsetHeight;
          Ip((gp => gp && gp.width === pp && gp.height === op ? gp : {
            width: pp,
            height: op
          }))
        };
        pp();
        const op = new ResizeObserver(pp);
        return op.observe(Dp), () => {
          op.disconnect()
        }
      }), [Dp]);
      return (0, Yp.jsxs)(Yp.Fragment, {
        children: [(0, Yp.jsx)("div", {
          ref: ap,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: Bp && Bp.width > 8 && Bp.height > 8 && (0, Yp.jsx)("svg", {
            viewBox: `0 0 ${Bp.width} ${Bp.height}`,
            children: (0, Yp.jsx)("path", {
              ref: op.bindCountdown,
              d: `M${Bp.width/2} 2H${Bp.width-2}V${Bp.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === Zp ? (0, Yp.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, Yp.jsx)(hp.e, {
            name: "arrows-rotate"
          }), " ", zp("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, Op)
          })]
        }) : (0, Yp.jsx)(co, {
          kind: Zp
        }, Zp)]
      })
    }

    function Wo(pp) {
      let {
        scarf: op,
        hat: gp
      } = pp;
      return (0, Yp.jsxs)(Yp.Fragment, {
        children: [(0, Yp.jsx)(yo, {
          scarf: op,
          className: "SecretSantaClueChip"
        }), null !== gp && (0, Yp.jsxs)(Yp.Fragment, {
          children: [(0, Yp.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, Yp.jsx)(Jo, {
            hat: gp,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function co(pp) {
      let {
        kind: op
      } = pp;
      const {
        t: gp
      } = (0, lp.D)(), {
        icon: Zp,
        text: Tp
      } = no[op];
      return (0, Yp.jsxs)("div", {
        className: Dp()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${op}`),
        children: [(0, Yp.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, Yp.jsx)(hp.e, {
            name: Zp
          })
        }), " ", gp(Tp)]
      })
    }
    const Go = "SecretSantaTip",
      wo = (0, Tp.memo)((function(pp) {
        let {
          controller: op
        } = pp;
        const {
          t: gp
        } = (0, lp.D)(), Zp = (0, jp.h)(Jp, op.tips.getShown());
        return Zp ? (0, Yp.jsxs)(ao.b, {
          level: 3,
          surface: "panel",
          className: Dp()(Go, {
            Naughty: "naughty" === Zp.tip
          }),
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, Yp.jsx)(ao.b, {
            as: "span",
            level: 2,
            className: "SecretSantaTipIcon",
            children: (0, Yp.jsx)(hp.e, {
              name: Ap[Zp.tip]
            })
          }), (0, Yp.jsx)("span", {
            className: "SecretSantaTipText",
            children: "naughty" === Zp.tip ? (0, Yp.jsxs)(Yp.Fragment, {
              children: [(0, Yp.jsx)("span", {
                className: "SecretSantaTipTitle",
                children: gp("secretSantaHud:naughty")
              }), (0, Yp.jsx)("span", {
                className: "SecretSantaTipLine",
                children: (0, Yp.jsx)(Po, {
                  clue: Zp.clue
                })
              }), (0, Yp.jsx)("span", {
                className: "SecretSantaTipRule",
                children: gp("secretSantaHud:naughtyRule")
              })]
            }) : (0, Yp.jsxs)(Yp.Fragment, {
              children: [(0, Yp.jsxs)("span", {
                className: "SecretSantaTipTitle",
                children: [(0, Yp.jsx)(hp.e, {
                  name: "lightbulb"
                }), " ", gp("secretSantaHud:tipTitle")]
              }), (0, Yp.jsx)("span", {
                className: "SecretSantaTipLine",
                children: gp(`secretSantaHud:tip_${Zp.tip}`)
              })]
            })
          })]
        }, Zp.id) : null
      }));

    function Po(pp) {
      let {
        clue: op
      } = pp;
      const {
        t: gp
      } = (0, lp.D)();
      switch (op.kind) {
        case "look":
          return (0, Yp.jsx)(Yp.Fragment, {
            children: Mo(gp("secretSantaHud:naughtyLook", {
              clue: Fo
            }), null === op.hat ? (0, Yp.jsx)(yo, {
              scarf: op.scarf
            }) : (0, Yp.jsx)(ko, {
              scarf: op.scarf,
              hat: op.hat
            }))
          });
        case "district":
          return (0, Yp.jsx)(Yp.Fragment, {
            children: Mo(gp("secretSantaHud:naughtyDistrict", {
              district: Fo
            }), (0, Yp.jsx)(Lo, {
              district: op.district
            }))
          });
        case "hunting":
          return (0, Yp.jsx)(Yp.Fragment, {
            children: gp("secretSantaHud:naughtyHunting")
          });
        case "lost":
          return (0, Yp.jsx)(Yp.Fragment, {
            children: gp("secretSantaHud:naughtyLost")
          });
        case "noGiftee":
          return (0, Yp.jsx)(Yp.Fragment, {
            children: gp("secretSantaHud:naughtyNoGiftee")
          });
        default:
          return op
      }
    }
    var Ho = gp(2561);
    const uo = "SecretSantaNextStep",
      Yo = (0, Tp.memo)((function(pp) {
        let {
          controller: op
        } = pp;
        const {
          status: gp,
          hint: Zp,
          market: Tp,
          bells: zp
        } = (0, jp.h)(Xp, op.getView()), Op = function(pp, op, gp, Zp) {
          if (!0 !== (null === pp || void 0 === pp ? void 0 : pp.santaStatusFirstMatch)) return null;
          if (0 !== Zp) return {
            kind: "santaClose"
          };
          if ("lost" === (null === op || void 0 === op ? void 0 : op.santaHintState)) return {
            kind: "lost"
          };
          if (!op || "hunting" !== op.santaHintState || null === op.santaHintTargetName) return {
            kind: "blend"
          };
          if (null !== op.santaHintScarf) return {
            kind: "look",
            scarf: op.santaHintScarf
          };
          const Tp = null === gp || void 0 === gp ? void 0 : gp.santaMarketDistricts[op.santaHintDistrict];
          return Tp ? {
            kind: "district",
            district: Tp
          } : {
            kind: "blend"
          }
        }(gp, Zp, Tp, zp);
        return Op ? (0, Yp.jsxs)(ao.b, {
          level: 3,
          surface: "hud",
          className: Dp()(uo, {
            Danger: "santaClose" === Op.kind
          }),
          children: [(0, Yp.jsx)(hp.e, {
            name: "santaClose" === Op.kind ? "bells" : "arrow-right",
            className: "SecretSantaNextStepIcon",
            "aria-hidden": "true"
          }), (0, Yp.jsx)("span", {
            className: "SecretSantaNextStepText",
            children: (0, Yp.jsx)(xo, {
              step: Op
            })
          })]
        }) : null
      }));

    function xo(pp) {
      let {
        step: op
      } = pp;
      const {
        t: gp
      } = (0, lp.D)(), {
        isTouchScreen: Zp
      } = (0, ap.m)(["isTouchScreen"]), Tp = (0, Bp.w)();
      switch (op.kind) {
        case "santaClose":
          return (0, Yp.jsx)(Yp.Fragment, {
            children: gp("secretSantaHud:stepSantaClose", {
              points: 100
            })
          });
        case "lost":
          return (0, Yp.jsx)(Yp.Fragment, {
            children: gp("secretSantaHud:stepLost")
          });
        case "district":
          return (0, Yp.jsx)(Yp.Fragment, {
            children: Mo(gp("secretSantaHud:stepDistrict", {
              district: Fo
            }), (0, Yp.jsxs)("span", {
              className: Dp()("SecretSantaDistrictName", `District-${op.district}`),
              children: [(0, Yp.jsx)(hp.e, {
                name: Uo(op.district)
              }), " ", gp(`secretSantaHud:district_${op.district}`)]
            }))
          });
        case "look":
          return Zp && !Tp ? (0, Yp.jsx)(Yp.Fragment, {
            children: Mo(gp("secretSantaHud:stepLookTouch", {
              clue: Fo,
              give: gp("secretSantaHud:giveKey")
            }), (0, Yp.jsx)(yo, {
              scarf: op.scarf
            }))
          }) : (0, Yp.jsx)(Yp.Fragment, {
            children: Mo(gp("secretSantaHud:stepLookKey", {
              clue: Fo,
              key: Ao
            }), (0, Yp.jsx)(yo, {
              scarf: op.scarf
            }), (0, Yp.jsx)(Ho.c, {
              noaAction: "alt-fire",
              className: "SecretSantaNextStepKey"
            }))
          });
        case "blend":
          return (0, Yp.jsx)(Yp.Fragment, {
            children: gp("secretSantaHud:stepBlend")
          });
        default:
          return op
      }
    }
    const Qo = "SecretSantaRushBanner",
      Eo = {
        animationDuration: "4500ms"
      },
      ho = (0, Tp.memo)((function(pp) {
        let {
          shownAt: op
        } = pp;
        const {
          t: gp
        } = (0, lp.D)(), Zp = (0, Bo.i)(0 === op ? 0 : op + 4500);
        return 0 === op || 0 === Zp ? null : (0, Yp.jsxs)(ao.b, {
          level: 3,
          className: Qo,
          style: Eo,
          children: [(0, Yp.jsx)(ao.b, {
            as: "span",
            level: 2,
            className: "SecretSantaRushIcon",
            children: (0, Yp.jsx)(hp.e, {
              name: "bells"
            })
          }), (0, Yp.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, Yp.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: gp("secretSantaHud:rushTitle")
            }), (0, Yp.jsx)("span", {
              className: "SecretSantaRushLine",
              children: gp("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function to(pp) {
      let {
        litAt: op,
        hunters: gp
      } = pp;
      const {
        t: Zp
      } = (0, lp.D)(), Tp = (0, Bo.i)(op);
      return (0, Yp.jsxs)("span", {
        className: Dp()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: Tp <= 0
        }),
        children: [(0, Yp.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, Yp.jsx)(hp.e, {
            name: Co
          })
        }), " ", Tp > 0 ? Zp("secretSantaHud:treeLightsOn", {
          seconds: Tp
        }) : Zp(gp > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function eo(pp) {
      let {
        on: op
      } = pp;
      return (0, Yp.jsx)("span", {
        className: Dp()("SecretSantaTreeLightString", {
          On: op
        }),
        "aria-hidden": "true"
      })
    }
    const fo = (0, Tp.memo)((function(pp) {
      var op, gp;
      let {
        controller: Tp,
        market: zp,
        hint: Op,
        pulse: ap,
        treeLightsOn: Bp,
        santaDistricts: Ip
      } = pp;
      const {
        t: bp
      } = (0, lp.D)(), jp = null !== (op = null === Op || void 0 === Op ? void 0 : Op.santaHintState) && void 0 !== op ? op : "none", qp = "hunting" === jp && Op ? Op.santaHintDistrict : -1, Cp = null !== (gp = null === zp || void 0 === zp ? void 0 : zp.santaMarketDistricts) && void 0 !== gp ? gp : Zp, ip = "hunting" === jp && zp && Op ? function(pp, op) {
        const {
          santaHintCircleX: gp,
          santaHintCircleZ: Zp,
          santaHintCircleR: Tp,
          santaHintContract: zp
        } = op;
        if (null === gp || null === Zp || Tp <= 0) return null;
        const [Op, Dp] = rp(pp, gp, Zp), ap = 200 * Tp / pp.santaMarketSize, Bp = No(Op), Ip = Math.sqrt(Math.max(0, (ap / 2) ** 2 - (Bp - Op) ** 2)), lp = No(Dp - Ip >= 9 ? Dp - Ip : Dp + Ip);
        return {
          left: Op,
          top: Dp,
          size: ap,
          contract: zp,
          badgeLeft: Bp,
          badgeTop: lp
        }
      }(zp, Op) : null;
      return (0, Yp.jsxs)(ao.b, {
        level: 3,
        ref: Tp.bindMap,
        className: Dp()("SecretSantaMinimap", `State-${jp}`, {
          WithCircle: null !== ip
        }),
        children: [(0, Yp.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, Yp.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: Cp.map(((pp, op) => (0, Yp.jsxs)("div", {
            className: Dp()("SecretSantaDistrict", `District-${pp}`, {
              Target: op === qp
            }),
            "data-district": op,
            children: [(0, Yp.jsx)(ao.b, {
              as: "span",
              level: 2,
              className: "SecretSantaDistrictIcon",
              children: (0, Yp.jsx)(hp.e, {
                name: Uo(pp)
              })
            }), (0, Yp.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: bp(`secretSantaHud:district_${pp}`)
            }), "greatTree" === pp && (0, Yp.jsx)(eo, {
              on: Bp
            })]
          }, pp)))
        }), qp >= 0 && (0, Yp.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: Ko(qp),
          children: [(0, Yp.jsx)("div", {
            ref: Tp.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, Yp.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, ap)]
        }), Ip.map((pp => (0, Yp.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: Ko(pp),
          "aria-label": bp("secretSantaHud:santaArea"),
          children: (0, Yp.jsx)(ao.b, {
            as: "span",
            level: 2,
            className: "SecretSantaSantaBadge",
            children: (0, Yp.jsx)(hp.e, {
              name: qo
            })
          })
        }, pp))), ip && (0, Yp.jsxs)("div", {
          ref: Tp.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, Yp.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${ip.left}%`,
              top: `${ip.top}%`,
              width: `${ip.size}%`,
              height: `${ip.size}%`
            }
          }, ip.contract), (0, Yp.jsx)(ao.b, {
            as: "span",
            level: 2,
            className: "SecretSantaCircleBadge",
            style: {
              left: `${ip.badgeLeft}%`,
              top: `${ip.badgeTop}%`
            },
            children: (0, Yp.jsx)(hp.e, {
              name: jo
            })
          }, `badge-${ip.contract}`)]
        }), (0, Yp.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, Yp.jsx)("div", {
            ref: Tp.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, Yp.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, Yp.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, Yp.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, Yp.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === jp && (0, Yp.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, Yp.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, Yp.jsx)(hp.e, {
              name: "snowflake"
            })
          }), (0, Yp.jsx)("span", {
            className: "SmallTextBold",
            children: bp("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function Ko(pp) {
      const [op, gp] = dp(pp);
      return {
        left: `${op}%`,
        top: `${gp}%`
      }
    }

    function No(pp) {
      return Math.min(91, Math.max(9, pp))
    }

    function pg(pp) {
      let {
        bells: op
      } = pp;
      return (0, Yp.jsx)("div", {
        className: Dp()("SecretSantaFrost", `Bells-${op}`),
        "aria-hidden": "true",
        children: (0, Yp.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function og(pp) {
      let {
        bells: op
      } = pp;
      const {
        t: gp
      } = (0, lp.D)();
      return (0, Yp.jsxs)("span", {
        className: Dp()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${op}`),
        children: [(0, Yp.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, Yp.jsx)(hp.e, {
            name: "bell"
          })
        }), " ", gp(2 === op ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const gg = [],
      Zg = [ro, Qo, Go, uo];

    function Tg(pp) {
      var op, gp;
      let {
        controller: Zp
      } = pp;
      const Tp = (0, jp.h)(Xp, Zp.getView());
      return (0, Yp.jsxs)(Yp.Fragment, {
        children: [Tp.shown && (0, Yp.jsx)(pg, {
          bells: Tp.bells
        }), (0, Yp.jsx)("div", {
          ref: Zp.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, Yp.jsx)(Io, {
          controller: Zp,
          naughtyEndsAt: Tp.naughtyEndsAt
        }), Tp.shown && (0, Yp.jsxs)(Yp.Fragment, {
          children: [(0, Yp.jsx)(Ig, {
            controller: Zp,
            status: Tp.status,
            endsAt: Tp.endsAt,
            bells: Tp.bells,
            treeLitAt: Tp.treeLitAt,
            rush: Tp.rush,
            rushBannerAt: Tp.rushBannerAt
          }), (0, Yp.jsx)(zg, {
            controller: Zp,
            market: Tp.market,
            hint: Tp.hint,
            pulse: Tp.pulse,
            treeLightsOn: 0 !== Tp.treeLitAt,
            rush: Tp.rush,
            santaDistricts: null !== (op = null === (gp = Tp.status) || void 0 === gp ? void 0 : gp.santaStatusSantaDistricts) && void 0 !== op ? op : gg
          }), (0, Yp.jsx)(zo.f, {
            children: (0, Yp.jsx)(Xo, {
              controller: Zp,
              market: Tp.market,
              hint: Tp.hint,
              nextHintAt: Tp.nextHintAt,
              pulse: Tp.pulse,
              rush: Tp.rush
            })
          })]
        })]
      })
    }

    function zg(pp) {
      let {
        controller: op,
        market: gp,
        hint: Zp,
        pulse: zp,
        treeLightsOn: Op,
        rush: ap,
        santaDistricts: Bp
      } = pp;
      const {
        t: Ip
      } = (0, lp.D)(), [bp, jp] = (0, Tp.useState)(null);
      (0, ep.s)(bp, Og);
      const qp = ap ? Bp : gg;
      return (0, Yp.jsx)("div", {
        ref: jp,
        className: Dp()("SecretSantaMapPanel", {
          WithLegendRoom: ap
        }),
        children: (0, Yp.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, Yp.jsx)(fo, {
            controller: op,
            market: gp,
            hint: Zp,
            pulse: zp,
            treeLightsOn: Op,
            santaDistricts: qp
          }), ap && (0, Yp.jsxs)(ao.b, {
            level: 3,
            surface: "hud",
            className: Dp()("SecretSantaMapLegend", {
              Empty: 0 === qp.length
            }),
            children: [(0, Yp.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, Yp.jsx)(hp.e, {
                name: qo
              })
            }), (0, Yp.jsx)("span", {
              children: Ip("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function Og(pp) {
      const op = () => {
        const op = pp.getBoundingClientRect();
        let gp = 0;
        for (const pp of Bg()) pp.left < op.right && pp.right > op.left && (gp = Math.max(gp, pp.bottom));
        const Zp = (0, ep.m)(op.left, op.right, gp);
        Dg(pp, "--ss-map-top", gp + 6), Dg(pp, "--ss-map-bottom", null === Zp ? null : (0, ep.g)(pp) - Zp + 6)
      };
      op();
      const gp = ag(op);
      return {
        layout: op,
        clear: () => {
          gp(), pp.style.removeProperty("--ss-map-top"), pp.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function Dg(pp, op, gp) {
      const Zp = null === gp ? "" : `${Math.ceil(gp)}px`;
      pp.style.getPropertyValue(op) !== Zp && pp.style.setProperty(op, Zp)
    }

    function ag(pp) {
      const op = document.querySelector(`.${Oo.q}`),
        gp = new ResizeObserver(pp);
      for (const zp of [document.querySelector(`.${Oo.o}`), op]) zp && gp.observe(zp);
      const Zp = new MutationObserver(pp),
        Tp = null === op || void 0 === op ? void 0 : op.querySelector(".TopRightElementsRight");
      return Tp && Zp.observe(Tp, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        gp.disconnect(), Zp.disconnect()
      }
    }

    function Bg() {
      const pp = `.${Oo.q}`,
        op = document.querySelectorAll(`.${Oo.o}, ${pp} .TopRightIcon, ${pp} .CondensedSocialBarInner`);
      return Array.from(op, (pp => pp.getBoundingClientRect())).filter((pp => pp.width > 0 && pp.height > 0))
    }
    const Ig = (0, Tp.memo)((function(pp) {
      let {
        controller: op,
        status: gp,
        endsAt: Zp,
        bells: zp,
        treeLitAt: Op,
        rush: Dp,
        rushBannerAt: ap
      } = pp;
      const {
        t: Bp
      } = (0, lp.D)(), [Ip, bp] = (0, Tp.useState)(null);
      return function(pp) {
        (0, Tp.useLayoutEffect)((() => {
          if (!pp) return;
          const op = document.documentElement;
          let gp = 0,
            Zp = window.innerWidth;
          const Tp = () => {
              pp.style.removeProperty("top");
              const Zp = Bg(),
                Tp = Array.from(pp.children).filter((pp => pp instanceof HTMLElement && !Zg.some((op => pp.classList.contains(op))))),
                zp = pp.getBoundingClientRect(),
                Op = pp => {
                  const op = zp.left + pp.offsetLeft,
                    gp = zp.top + pp.offsetTop;
                  return {
                    left: op,
                    right: op + pp.offsetWidth,
                    top: gp,
                    bottom: gp + pp.offsetHeight
                  }
                },
                Dp = Tp.map(Op);
              let ap = 0;
              for (let pp = 0; pp < Zp.length; pp++) {
                let pp = ap;
                for (const op of Dp)
                  for (const gp of Zp) {
                    op.left < gp.right + Oo.n && op.right > gp.left - Oo.n && op.top + ap < gp.bottom + 4 && op.bottom + ap > gp.top && (pp = Math.max(pp, Math.ceil(gp.bottom + 4 - op.top)))
                  }
                if (pp === ap) break;
                ap = pp
              }
              ap > 0 && (pp.style.top = `${pp.getBoundingClientRect().top+ap}px`);
              const Bp = pp.querySelector(`:scope > .${uo}`),
                Ip = Math.max(0, ...[...Dp, ...Bp ? [Op(Bp)] : []].map((pp => pp.bottom - zp.top)));
              (0, Do.g)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (gp = Math.max(gp, Math.ceil(pp.getBoundingClientRect().top + Ip)), op.style.setProperty("--ss-top-bar-bottom", `${gp}px`))
            },
            zp = () => {
              window.innerWidth !== Zp && (Zp = window.innerWidth, gp = 0), Tp()
            };
          Tp();
          const Op = new ResizeObserver(Tp);
          Op.observe(pp);
          const Dp = ag(Tp),
            ap = new MutationObserver((pp => {
              pp.some((pp => {
                const op = pp.target instanceof Element ? pp.target : pp.target.parentElement;
                return !(null !== op && void 0 !== op && op.closest(".SecretSantaClock"))
              })) && Tp()
            }));
          ap.observe(pp, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const Bp = new MutationObserver((pp => {
              pp.some((pp => pp.target instanceof Element && pp.target.classList.contains("Chat"))) && Tp()
            })),
            Ip = document.querySelector(".TopLeftElements");
          return Ip && Bp.observe(Ip, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", zp), () => {
            Op.disconnect(), Dp(), ap.disconnect(), Bp.disconnect(), window.removeEventListener("resize", zp), op.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [pp])
      }(Ip), (0, Yp.jsxs)("div", {
        ref: bp,
        className: "SecretSantaTop",
        children: [(0, Yp.jsxs)(ao.b, {
          level: 3,
          surface: "hud",
          className: "SecretSantaTopBar",
          children: [(0, Yp.jsx)(lg, {
            endsAt: Zp,
            rush: Dp
          }), gp && (0, Yp.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, Yp.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, Yp.jsx)(hp.e, {
                name: "star"
              }), " ", gp.santaStatusPoints]
            }, gp.santaStatusPoints), (0, Yp.jsx)("span", {
              className: "SecretSantaRank",
              children: Bp("secretSantaHud:rank", {
                rank: gp.santaStatusRank,
                players: gp.santaStatusPlayers
              })
            })]
          })]
        }), gp && (0, Yp.jsx)(bg, {
          status: gp,
          bells: zp,
          treeLitAt: Op
        }), (0, Yp.jsx)(Yo, {
          controller: op
        }), (0, Yp.jsx)(vo, {
          controller: op
        }), (0, Yp.jsx)(ho, {
          shownAt: ap
        }), (0, Yp.jsx)(wo, {
          controller: op
        })]
      })
    }));

    function lg(pp) {
      let {
        endsAt: op,
        rush: gp
      } = pp;
      const Zp = (0, Bo.i)(op);
      return 0 === op ? (0, Yp.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, Yp.jsxs)("span", {
        className: Dp()("SecretSantaClock", {
          Rush: gp,
          Urgent: Zp <= 30
        }),
        children: [(0, Yp.jsx)(hp.e, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, Yp.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, Bo.d)(Zp)
        }, gp ? Zp : void 0)]
      })
    }
    const bg = (0, Tp.memo)((function(pp) {
      let {
        status: op,
        bells: gp,
        treeLitAt: Zp
      } = pp;
      const {
        t: Tp
      } = (0, lp.D)(), zp = Math.min(2, Math.max(0, op.santaStatusHunters)), Op = op.santaStatusScarf, Dp = (0, Yp.jsx)(ko, {
        scarf: Op,
        hat: op.santaStatusHat
      });
      let ap = (0, Yp.jsx)("span", {
        children: Mo(Tp("secretSantaHud:youWearLook", {
          look: Fo
        }), Dp)
      });
      if (op.santaStatusKnown) {
        const pp = op.santaStatusHatKnown ? Mo(Tp("secretSantaHud:spottedLook", {
          look: Fo
        }), Dp) : Mo(Tp("secretSantaHud:spottedScarf", {
          scarf: Fo
        }), (0, Yp.jsx)(yo, {
          scarf: Op
        }));
        ap = (0, Yp.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, Yp.jsx)(hp.e, {
            name: "eye"
          }), " ", pp]
        })
      }
      let Bp = null;
      return 0 !== Zp ? Bp = (0, Yp.jsx)(to, {
        litAt: Zp,
        hunters: zp
      }) : 0 !== gp ? Bp = (0, Yp.jsx)(og, {
        bells: gp
      }) : zp > 0 && (Bp = (0, Yp.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, Yp.jsx)(hp.e, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", Tp(1 === zp ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, Yp.jsxs)(ao.b, {
        level: 3,
        surface: "hud",
        className: "SecretSantaYouTab",
        children: [Bp, ap]
      }, zp)
    }));
    var jg = gp(3944);
    const qg = [226, 36, 52],
      Cg = [246, 250, 255],
      ig = [168, 214, 255],
      Ug = [24, 24, 28],
      rg = [44, 44, 50],
      dg = [112, 112, 122],
      Vg = [255, 112, 36];

    function vg(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [pp[0], pp[1], pp[2], gp],
        maxColor: [op[0], op[1], op[2], gp]
      }, {
        timeFraction: 1,
        minColor: [pp[0], pp[1], pp[2], 0],
        maxColor: [op[0], op[1], op[2], 0]
      }]
    }

    function Sg(pp, op, gp) {
      let [Zp, Tp, zp] = pp;
      return {
        pos1: [Zp - op, Tp, zp - op],
        pos2: [Zp + op, Tp + gp, zp + op]
      }
    }

    function Rg(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const gp = .45 * op;
      return [{
        texture: "square_particle",
        ...Sg(pp, gp, 1.4 * op),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * op,
        maxSize: .34 * op,
        manualEmitCount: Math.round(26 * op),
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
        colorGradients: vg(rg, dg, .95),
        hideDist: 48,
        blendMode: jg.e.Standard
      }, {
        texture: "square_particle",
        ...Sg(pp, .6 * gp, 1.2 * op),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * op),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Ug[0], Ug[1], Ug[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [Ug[0], Ug[1], Ug[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: jg.e.Standard
      }, {
        texture: "glint",
        ...Sg(pp, .7 * gp, 1.2 * op),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * op),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: vg(Vg, qg),
        hideDist: 48,
        blendMode: jg.e.Add
      }]
    }

    function Fg(pp, op) {
      return {
        texture: "glint",
        ...Sg(pp, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: op,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: vg(Cg, ig),
        hideDist: 16,
        blendMode: jg.e.Add
      }
    }
    var Ag = gp(106);
    const yg = "harp_pling",
      sg = "cloth1",
      Jg = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      Lg = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      kg = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      Mg = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      ng = "keysJingle",
      Xg = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      mg = [.6, 1.35],
      Wg = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function cg(pp, op) {
      return 1 === op ? pp : {
        ...pp,
        manualEmitCount: Math.max(1, Math.round(pp.manualEmitCount * op))
      }
    }
    class Gg {
      constructor(pp, op) {
        this.api = pp, this.localPlayerId = op, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, Ag.isMobile)() ? .6 : 1, pp.preloadSounds([yg, ng, sg])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(pp) {
        const op = this.hint;
        this.hint = pp, "none" !== pp.santaHintState && (op && op.santaHintContract === pp.santaHintContract ? null === op.santaHintScarf && null !== pp.santaHintScarf ? this.play(Lg) : null === op.santaHintHat && null !== pp.santaHintHat && this.play(kg) : this.play(Jg))
      }
      receiveStatus(pp) {
        (pp.santaStatusKnown && !this.spotted || pp.santaStatusHatKnown && !this.hatSpotted) && this.play(Mg), this.spotted = pp.santaStatusKnown, this.hatSpotted = pp.santaStatusHatKnown;
        const op = !0 === pp.santaStatusRush;
        if (op !== this.rush) {
          if (this.rush = op, op) {
            const [pp, op] = mg;
            this.api.playSound(this.localPlayerId, ng, pp, op), this.play(Wg)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, sg, .5, 1.2)
      }
      setBells(pp) {
        this.bells = pp;
        const op = Xg[pp],
          [gp, Zp] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((pp, Tp) => {
          var zp;
          const [Op, Dp] = null !== (zp = op[Tp]) && void 0 !== zp ? zp : [0, 1], ap = Math.min(1, Op * gp), Bp = Dp * Zp;
          var Ip;
          (0 === ap && pp.target > 0 && pp.sound && this.stopLater(pp), pp.target = ap, ap > 0 && Bp !== pp.rate) && (pp.rate = Bp, null === (Ip = pp.sound) || void 0 === Ip || Ip.rate(Bp))
        }))
      }
      receiveFx(pp) {
        let {
          santaFxKind: op,
          santaFxAt: gp
        } = pp;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === op) gp && this.burst(Rg(gp));
          else if ("toTunnel" === op) this.later(300, (() => {
          const [pp, op, gp] = this.ahead();
          this.burst([Fg([pp, op - 1, gp], 36)])
        }));
        else {
          const [pp, op, gp] = this.ahead();
          this.burst(Rg([pp, op - .6, gp], .8))
        }
      }
      frame(pp) {
        const {
          cameraPosition: op,
          cameraDirection: gp
        } = pp;
        this.camera[0] = op[0], this.camera[1] = op[1], this.camera[2] = op[2], this.look[0] = gp[0], this.look[1] = gp[1], this.look[2] = gp[2];
        const Zp = performance.now(),
          Tp = Math.min(.1, (Zp - (this.lastFrameAt || Zp)) / 1e3);
        this.lastFrameAt = Zp;
        for (const Op of this.layers) {
          if (0 === Op.volume && 0 === Op.target && !Op.sound) continue;
          Op.target > 0 && !Op.sound && (Op.sound = this.api.playSound(this.localPlayerId, ng, 0, Op.rate, void 0, !0));
          const pp = (Op.target > Op.volume ? 3 : 1.2) * Tp;
          var zp;
          if (Op.volume = Op.target > Op.volume ? Math.min(Op.target, Op.volume + pp) : Math.max(Op.target, Op.volume - pp), Op.volume <= 0 && 0 === Op.target) this.silence(Op);
          else null === (zp = Op.sound) || void 0 === zp || zp.setRelativeVolume(Op.volume)
        }
      }
      dispose() {
        for (const pp of this.timers) window.clearTimeout(pp);
        this.timers.clear();
        for (const pp of this.layers) pp.target = 0, this.silence(pp)
      }
      silence(pp) {
        var op;
        null === (op = pp.sound) || void 0 === op || op.stop(), pp.sound = null, pp.volume = 0
      }
      stopLater(pp) {
        const op = pp.sound,
          gp = window.setTimeout((() => {
            this.timers.delete(gp), pp.sound === op && 0 === pp.target && this.silence(pp)
          }), pp.volume / 1.2 * 1e3 + 150);
        this.timers.add(gp)
      }
      ahead() {
        const [pp, op, gp] = this.camera, [Zp, Tp, zp] = this.look;
        return [pp + 1.8 * Zp, op + 1.8 * Tp - .35, gp + 1.8 * zp]
      }
      later(pp, op) {
        const gp = window.setTimeout((() => {
          this.timers.delete(gp), op()
        }), pp);
        this.timers.add(gp)
      }
      play(pp) {
        for (const [op, gp, Zp] of pp) 0 === op ? this.api.playSound(this.localPlayerId, yg, gp, Zp) : this.later(op, (() => {
          this.api.playSound(this.localPlayerId, yg, gp, Zp)
        }))
      }
      burst(pp) {
        for (const op of pp) this.api.playParticleEffect(cg(op, this.particleShare))
      }
    }
    class wg {
      constructor(pp) {
        this.api = pp, this.wait = null
      }
      yl(pp) {
        const op = performance.now();
        this.wait = {
          min: pp.santaFlyoverMin,
          max: pp.santaFlyoverMax,
          start: pp.santaFlyoverStart,
          until: op + pp.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: op
        }
      }
      frame(pp) {
        const op = this.wait;
        if (!op) return;
        const gp = performance.now(),
          Zp = gp - op.lastFrameAt;
        op.lastFrameAt = gp, gp > op.until ? this.wait = null : null !== op.loadedAt ? (op.settledFrames = Zp <= 60 ? op.settledFrames + 1 : 0, op.settledFrames >= 6 && gp - op.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : pp && this.isLoaded(op, pp) && (op.loadedAt = gp)
      }
      isLoaded(pp, op) {
        let {
          min: gp,
          max: Zp,
          start: Tp
        } = pp;
        if (op[0] < gp[0] || op[0] > Zp[0] || op[2] < gp[2] || op[2] > Zp[2]) return !1;
        const zp = po.e.dl,
          Op = pp => pp.map((pp => Math.floor(pp / zp))),
          Dp = [Op(op), Op(Tp)],
          [ap, Bp] = [Op(gp), Op(Zp)];
        for (let Ip = ap[0]; Ip <= Bp[0]; Ip++)
          for (let pp = ap[1]; pp <= Bp[1]; pp++)
            for (let op = ap[2]; op <= Bp[2]; op++) {
              if (Dp.some((gp => {
                  let [Zp, Tp, zp] = gp;
                  return (Ip - Zp) ** 2 + (pp - Tp) ** 2 + (op - zp) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(Ip * zp, pp * zp, op * zp)) return !1
            }
        return !0
      }
    }
    var Pg = gp(1678);
    class Hg {
      constructor(pp) {
        this.api = pp, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.bl()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.bl()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.bl()
      }
      resend() {
        this.sent = null, this.bl()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      bl() {
        var pp, op, gp;
        const Zp = (0, Pg.N)().gameRender(),
          Tp = null !== (pp = null === Zp || void 0 === Zp ? void 0 : Zp.backing) && void 0 !== pp ? pp : null === Zp || void 0 === Zp ? void 0 : Zp.canvas,
          zp = null !== (op = null === Tp || void 0 === Tp ? void 0 : Tp.width) && void 0 !== op ? op : 0,
          Op = null !== (gp = null === Tp || void 0 === Tp ? void 0 : Tp.height) && void 0 !== gp ? gp : 0;
        if (zp <= 0 || Op <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const Dp = window.innerWidth / window.innerHeight,
          ap = function(pp, op) {
            const gp = Math.max(pp, op);
            return gp < 1400 ? Math.pow(1400 / gp, .45) : 1
          }(zp, Op),
          Bp = this.sent;
        if (Bp && Math.abs(Dp / Bp.aspect - 1) < .02 && Math.abs(ap / Bp.tagScale - 1) < .02) return;
        this.sent = {
          aspect: Dp,
          tagScale: ap
        };
        const Ip = {
          santaViewAspect: Dp,
          santaTagScale: ap
        };
        this.api.sendMessageToServer("secretSantaView", Ip)
      }
    }
    var ug = gp(65764),
      Yg = gp(65772),
      xg = gp(41344);
    const Qg = [{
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
        line: "secretSantaHud:introWatch",
        points: 100
      }],
      Eg = (0, Tp.memo)((function() {
        const {
          t: pp
        } = (0, lp.D)();
        return (0, Yp.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [Qg.map((op => {
            let {
              icon: gp,
              title: Zp,
              line: Tp,
              points: zp
            } = op;
            return (0, Yp.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, Yp.jsx)(ao.b, {
                as: "span",
                level: 2,
                className: "SecretSantaIntroBadge",
                children: (0, Yp.jsx)(hp.e, {
                  name: gp
                })
              }), (0, Yp.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, Yp.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: pp(Zp)
                }), (0, Yp.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: pp(Tp, {
                    points: zp
                  })
                })]
              })]
            }, Zp)
          })), (0, Yp.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, Yp.jsx)(hp.e, {
              name: "coins",
              fixedWidth: !0
            }), (0, Yp.jsx)("span", {
              children: pp("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      hg = "secretSantaIntroShown";
    class tg {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = pp => {
          this.element = pp, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(pp) {
        this.armedUntil = performance.now() + pp + 3e3
      }
      close() {
        const pp = performance.now();
        this.closable(pp) && this.fadeOut(pp, 1)
      }
      frame(pp) {
        const op = performance.now(),
          gp = this.snowAlpha(op);
        if ("off" === this.stage) {
          if (!(gp >= 1 && (!pp || op < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", op)
        }
        const Zp = Math.min(1, (op - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (gp >= 1) return void this.draw(Zp);
          if (!(op < this.armedUntil)) return gp > 0 ? void this.draw(Zp * gp) : (this.setStage("off", op), void this.draw(0));
          this.armedUntil = 0, this.startIntro(op, Zp)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(op)), this.snowCleared ||= gp <= 0, !(op >= this.introUntil || this.snowCleared && gp > 0)) return void this.draw(Zp);
          this.fadeOut(op, this.drawn)
        }
        const Tp = this.outFrom * (1 - (op - this.stageAt) / 200);
        Tp <= 0 && this.setStage("off", op), this.draw(Math.max(0, Tp))
      }
      closable(pp) {
        return "intro" === this.stage && pp - this.stageAt >= 1e3
      }
      setStage(pp, op) {
        this.stage = pp, this.stageAt = op, this.drawClosable(!1)
      }
      startIntro(pp, op) {
        const gp = this.introCount();
        Ip.j.setItem(hg, gp + 1), this.introUntil = pp + (gp < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", pp), this.stageAt = pp - 300 * op
      }
      fadeOut(pp, op) {
        this.outFrom = Math.max(0, op), this.setStage("out", pp)
      }
      introCount() {
        var pp;
        return null !== (pp = Ip.j.getItem(hg)) && void 0 !== pp ? pp : 0
      }
      snowAlpha(pp) {
        var op, gp, Zp, Tp;
        (null === (op = this.fade) || void 0 === op || !op.isConnected) && pp - this.fadeLookedAt >= 250 && (this.fadeLookedAt = pp, this.fade = document.querySelector(`[${xg.e}]`));
        const zp = null === (gp = this.fade) || void 0 === gp ? void 0 : gp.style;
        if (!zp || "none" === zp.display) return 0;
        const Op = null !== (Zp = null === (Tp = zp.backgroundColor.match(/\d+/g)) || void 0 === Tp ? void 0 : Tp.slice(0, 3).map(Number)) && void 0 !== Zp ? Zp : [];
        return 3 === Op.length && Op.every((pp => pp >= 200)) && Number(zp.opacity) || 0
      }
      draw(pp) {
        const op = Math.round(100 * pp) / 100;
        this.element && op !== this.drawn && (this.drawn = op, this.element.style.opacity = String(op), this.element.style.display = op > 0 ? "flex" : "none")
      }
      drawClosable(pp) {
        this.element && pp !== this.drawnClosable && (this.drawnClosable = pp, this.element.classList.toggle("Closable", pp))
      }
    }
    const eg = (0, Tp.memo)((function(pp) {
        let {
          controller: op
        } = pp;
        const {
          t: gp
        } = (0, lp.D)(), {
          isTouchScreen: Zp
        } = (0, ap.m)(["isTouchScreen"]), zp = (0, Bp.w)();
        return (0, Tp.useEffect)((() => {
          const pp = () => {
            op.close()
          };
          return window.addEventListener("pointerdown", pp, !0), () => {
            window.removeEventListener("pointerdown", pp, !0)
          }
        }), [op]), (0, Yp.jsx)("div", {
          ref: op.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, Yp.jsxs)(ao.b, {
            level: 3,
            surface: "panel",
            className: "SecretSantaSnowTitleCard",
            children: [(0, Yp.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, Yp.jsx)(hp.e, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), gp("secretSantaHud:titleName")]
            }), (0, Yp.jsx)(Eg, {}), !zp && (0, Yp.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, Yp.jsx)(hp.e, {
                name: Zp ? "hand-back-point-up" : "computer-mouse"
              }), gp(Zp ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      fg = "SecretSantaMode";

    function Kg(pp) {
      document.body.classList.toggle("SecretSantaPodium", pp)
    }
    const Ng = function(pp, op, gp, Zp) {
      let {
        localPlayerId: Op
      } = Zp;
      const Dp = new Pp((() => {
          var pp;
          null === (pp = bp) || void 0 === pp || pp.wrapStarted()
        })),
        ap = new tg,
        Bp = [0, 0, 0];
      let Ip = null,
        lp = null,
        bp = null,
        jp = null,
        qp = null,
        Cp = null,
        ip = null,
        Up = null;
      const rp = pp => {
          Ip && null !== pp && pp !== Op && !Up && (Up = {
            target: pp,
            at: performance.now(),
            first: null
          })
        },
        dp = (pp, op) => {
          Up = null, Dp.pressGift(pp.at, op)
        },
        Vp = (pp, op, gp) => {
          const Zp = [0, 0, 0];
          gp && pp.readDrawnPosition(op.target, Zp) ? op.first ? dp(op, function(pp, op, gp, Zp) {
            const Tp = gp[0] - pp[0],
              zp = gp[1] - pp[1],
              Op = gp[2] - pp[2],
              Dp = Math.hypot(Tp, zp, Op);
            return 0 === Dp || Zp <= 0 ? {
              distance: Dp,
              awaySpeed: 0
            } : {
              distance: Dp,
              awaySpeed: (Tp * (gp[0] - op[0]) + zp * (gp[1] - op[1]) + Op * (gp[2] - op[2])) / Dp / Zp
            }
          }(gp, op.first.pos, Zp, (performance.now() - op.first.at) / 1e3)) : op.first = {
            pos: Zp,
            at: performance.now()
          } : dp(op, null)
        };
      return {
        onCreate: pp => {
          Ip = pp, document.body.classList.add(fg), bp = new Gg(pp, Op), jp = new ug.b(pp, Yg.d), qp = new wg(pp), Cp = new Hg(pp);
          const op = new To(pp, (op => {
            const gp = {
              santaGiveTarget: op
            };
            pp.sendMessageToServer("secretSantaGive", gp), rp(op)
          }));
          ip = op, lp = (0, zp.Q)((0, Tp.createElement)(Tp.Fragment, null, (0, Tp.createElement)(Tg, {
            controller: Dp
          }), (0, Tp.createElement)(Kp, {
            controller: Dp,
            aim: op
          }), (0, Tp.createElement)(Qp, {
            controller: Dp
          }), (0, Tp.createElement)(eg, {
            controller: ap
          })))
        },
        onClose: () => {
          var pp, op, gp, Zp, Tp;
          document.body.classList.remove(fg), Kg(!1), null === (pp = lp) || void 0 === pp || pp(), lp = null, Dp.dispose(), null === (op = bp) || void 0 === op || op.dispose(), bp = null, null === (gp = jp) || void 0 === gp || gp.dispose(), jp = null, qp = null, null === (Zp = Cp) || void 0 === Zp || Zp.dispose(), Cp = null, null === (Tp = ip) || void 0 === Tp || Tp.dispose(), ip = null, Ip = null
        },
        onPlayerAltAction: (pp, op, gp, Zp, Tp, zp) => {
          rp(zp)
        },
        onPlayerAttackEntity: (pp, op) => {
          rp(op)
        },
        onAfterRender: (pp, op) => {
          var gp, Zp, Tp, zp, lp;
          const Cp = null !== (gp = Ip) && void 0 !== gp && gp.readDrawnPosition(Op, Bp) ? Bp : null;
          Up && Ip && Vp(Ip, Up, Cp), null === (Zp = ip) || void 0 === Zp || Zp.frame(op, Cp, Dp.getView().naughtyEndsAt > performance.now()), Dp.frame(op.cameraHeading, Cp), null === (Tp = bp) || void 0 === Tp || Tp.frame(op), null === (zp = jp) || void 0 === zp || zp.onAfterRender(op.cameraPosition), null === (lp = qp) || void 0 === lp || lp.frame(Cp), ap.frame(Dp.getView().shown)
        },
        onReceivedMessageFromServer: (pp, op) => {
          var gp;
          if ("secretSantaHint" === pp) Dp.receiveHint(op), null === (gp = bp) || void 0 === gp || gp.receiveHint(op);
          else if ("secretSantaStatus" === pp) {
            var Zp;
            Dp.receiveStatus(op), null === (Zp = bp) || void 0 === Zp || Zp.receiveStatus(op)
          } else if ("secretSantaWrap" === pp) {
            Up && dp(Up, null);
            const {
              santaWrapMs: pp,
              santaWrapDone: gp
            } = op;
            Dp.receiveWrap(pp, gp)
          } else if ("secretSantaMarket" === pp) {
            var Tp;
            null === (Tp = bp) || void 0 === Tp || Tp.reset(), Dp.receiveMarket(op)
          } else if ("secretSantaBells" === pp) {
            var zp;
            const {
              santaBellsLevel: pp
            } = op;
            Dp.receiveBells(pp), null === (zp = bp) || void 0 === zp || zp.setBells(pp)
          } else if ("secretSantaFx" === pp) {
            var Op;
            const pp = op;
            "toTunnel" === pp.santaFxKind && Dp.snowBlink(), null === (Op = bp) || void 0 === Op || Op.receiveFx(pp)
          } else if ("secretSantaTip" === pp) Dp.tips.yl(op.santaTipMoment);
          else if ("secretSantaFlyover" === pp) {
            var Bp, lp;
            if (null === (Bp = qp) || void 0 === Bp || Bp.yl(op), ap.receiveFlyover(op.santaFlyoverWaitMs), ap.isFirstMatches()) null === (lp = Ip) || void 0 === lp || lp.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === pp) {
            const {
              santaPodiumShown: pp
            } = op;
            var jp;
            if (Kg(pp), !pp) null === (jp = Cp) || void 0 === jp || jp.resend()
          }
        }
      }
    }
  },
  65903: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp,
      g: () => Tp
    });
    var Zp = gp(441);
    const Tp = (0, Zp.Db)([0, 0, -1]),
      zp = [{
        name: "S",
        bearing: (0, Zp.Db)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, Zp.Db)([-1, 0, 0])
      }, {
        name: "N",
        bearing: Tp
      }, {
        name: "W",
        bearing: (0, Zp.Db)([1, 0, 0])
      }]
  },
  65912: (pp, op, gp) => {
    gp.d(op, {
      b: () => Tp,
      d: () => zp
    });
    var Zp = gp(65903);

    function Tp(pp, op, gp) {
      return [100 * (gp.mapMaxX - pp) / (gp.mapMaxX - gp.mapMinX), 100 * (op - gp.mapMinZ) / (gp.mapMaxZ - gp.mapMinZ)]
    }

    function zp(pp, op, gp, zp) {
      const [Op, Dp] = Tp(pp, op, zp), ap = Zp.g - gp;
      return {
        rotation: ap,
        transform: `rotate(${ap}rad) translate(-${Op}%, -${Dp}%)`
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);