export const id = 31;
export const ids = [31];
export const modules = {
  40296: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => fr,
      e: () => ar,
      g: () => Cr,
      j: () => Qr,
      l: () => Fr
    });
    var mr = or(68),
      xr = or(1247),
      Vr = or.n(xr),
      Zr = or(4571),
      dr = or(412),
      Rr = or(3951),
      gr = or(5790),
      Xr = or(25),
      nr = or(2347),
      Sr = or(37),
      Er = or(2376),
      Br = or(20),
      Nr = or(2289),
      Ur = or(1667),
      zr = or(11360),
      Dr = or(2316),
      pr = or(1329),
      Kr = or(40304),
      Lr = or(1425);
    const lr = 7e3;

    function Qr() {
      const {
        loadingOverlayVisible: rr,
        openInGameMenuName: Wr,
        openEverythingMenuName: or
      } = (0, Br.s)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]), mr = (0, gr.c)();
      return rr || null !== Wr || null !== or || mr
    }

    function Fr(rr, Wr, or) {
      const xr = (0, mr.useRef)(or);
      xr.current = or;
      const Vr = (0, mr.useRef)({
        card: rr,
        ms: 0
      });
      (0, mr.useEffect)((() => {
        if (Wr || null === rr) return;
        Vr.current.card !== rr && (Vr.current = {
          card: rr,
          ms: 0
        });
        const or = Vr.current,
          mr = performance.now(),
          Zr = setTimeout((() => {
            xr.current()
          }), lr - or.ms);
        return () => {
          clearTimeout(Zr), or.ms += performance.now() - mr
        }
      }), [Wr, rr])
    }
    const ar = (0, mr.memo)((function() {
      const {
        isTouchScreen: rr
      } = (0, Br.s)(["isTouchScreen"]), Wr = (0, Ur.v)();
      (0, Zr.e)();
      const or = (0, Rr.n)("showBasicMovementControls"),
        [xr, gr] = (0, mr.useState)("movement"),
        nr = "movement" === xr,
        Er = Wr && !1 !== or;
      (0, mr.useEffect)((() => {
        "padActions" !== xr || Er || gr("done")
      }), [xr, Er]);
      const Nr = Qr();
      Fr("done" === xr ? null : xr, Nr, (() => {
        gr("movement" === xr && (0, Ur.k)() ? "padActions" : "done")
      }));
      const zr = Sr.g.getItem(dr.xb) > 2,
        Dr = (!rr || Wr) && nr && !1 !== or,
        pr = "padActions" === xr && Er,
        lr = (0, mr.useRef)(null);
      (0, Kr.g)(!zr && !Nr && Dr, lr), (0, Kr.g)(!zr && !Nr && pr);
      const ar = !zr && Dr;
      return (0, mr.useEffect)((() => {
        ar && !Nr && Xr.l.Un("controlsTutorialShown", "movement")
      }), [ar, Nr]), zr ? (0, Lr.jsx)(wr, {
        showingMovementControls: !1
      }) : (0, Lr.jsxs)(Lr.Fragment, {
        children: [Dr ? (0, Lr.jsxs)("div", {
          ref: lr,
          className: Vr()("ControlsTutorialDiv", {
            Covered: Nr
          }),
          children: [(0, Lr.jsx)(Cr, {}), (0, Lr.jsx)(fr, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, Lr.jsx)(fr, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, pr && (0, Lr.jsx)(Ar, {
          covered: Nr
        }), (0, Lr.jsx)(wr, {
          showingMovementControls: "done" !== xr
        })]
      })
    }));

    function Cr() {
      const rr = (0, Ur.v)();
      return (0, Lr.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Lr.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), rr && (0, Lr.jsx)(Nr.e, {
          noaAction: "forward"
        }), !rr && (0, Lr.jsxs)(Lr.Fragment, {
          children: [(0, Lr.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, Lr.jsx)(Nr.e, {
              noaAction: "forward"
            })
          }), (0, Lr.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, Lr.jsx)(Nr.e, {
              noaAction: "left"
            }), (0, Lr.jsx)(Nr.e, {
              noaAction: "backward"
            }), (0, Lr.jsx)(Nr.e, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function Ar(rr) {
      let {
        covered: Wr
      } = rr;
      const {
        t: or
      } = (0, pr.v)(), mr = (0, Rr.n)("useInventory");
      return (0, Lr.jsxs)("div", {
        className: Vr()("ControlsTutorialDiv", {
          Covered: Wr
        }),
        children: [(0, Lr.jsx)(fr, {
          header: or("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, Lr.jsx)(fr, {
          header: or("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== mr && (0, Lr.jsx)(fr, {
          header: or("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, Lr.jsx)(fr, {
          header: or("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function fr(rr) {
      let {
        header: Wr,
        noaAction: or
      } = rr;
      return (0, Lr.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Lr.jsx)("div", {
          className: "KeyHeader",
          children: Wr
        }), (0, Lr.jsx)(Nr.e, {
          noaAction: or
        })]
      })
    }

    function wr(rr) {
      let {
        showingMovementControls: Wr
      } = rr;
      const {
        isTouchScreen: or
      } = (0, Br.s)(["isTouchScreen"]), xr = (0, Ur.v)(), Vr = (0, Dr.c)("OpenShop"), [Zr, dr] = (0, mr.useState)(!1), gr = `SeenShopControls|${(0,Er.h)("connectedGame",(rr=>rr.gameNameWithVariation))}`, Nr = () => (!(0, Ur.k)() || null !== (0, zr.e)("OpenShop")) && !Sr.g.getItem(gr) && nr.c.get("shopInfo") && !Wr, pr = () => (dr(!0), Sr.g.setItem(gr, !0), (0, Ur.k)() || Xr.l.Un("showShopTouchTutorial"), setTimeout((() => {
        dr(!1)
      }), 7e3));
      (0, mr.useEffect)((() => {
        let rr;
        const Wr = Xr.l.subscribe("showShopTutorial", (() => {
          Nr() && (rr = pr())
        }));
        return () => {
          clearTimeout(rr), Xr.l.unsubscribe(Wr)
        }
      }), [Wr]);
      const Kr = (0, mr.useRef)();
      return (0, Rr.k)("currencyAmounts", (rr => {
        if (Nr()) {
          let or = !1;
          const mr = nr.c.get("shopInfo");
          for (const xr in mr) {
            for (const Vr in mr[xr].items) {
              var Wr;
              const Zr = mr[xr].items[Vr];
              if (void 0 !== Zr.currency && rr[Zr.currency] && Zr.cost <= rr[Zr.currency].amount && (null === (Wr = Zr.hidden) || void 0 === Wr || !Wr)) {
                or = !0;
                break
              }
            }
            if (or) break
          }
          or && (Kr.current = pr())
        }
      })), (0, mr.useEffect)((() => () => {
        clearTimeout(Kr.current)
      }), [Wr]), !Zr || xr && !Vr ? null : (0, Lr.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: or && !xr ? null : (0, Lr.jsx)(fr, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  40471: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Nr,
      h: () => Br,
      l: () => pr,
      n: () => zr,
      p: () => Dr,
      r: () => Ur,
      u: () => Er
    });
    var mr = or(68),
      xr = or(1247),
      Vr = or.n(xr),
      Zr = or(40463),
      dr = or(25),
      Rr = or(3911),
      gr = or(1760),
      Xr = or(5728),
      nr = or(40479),
      Sr = or(1425);

    function Er(rr, Wr) {
      const or = (0, mr.useRef)(null);
      return (0, mr.useLayoutEffect)((() => (Zr.l.set(rr, or.current, Wr), () => {
        Zr.l.set(rr, null)
      })), [rr, Wr]), or
    }
    const Br = {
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
      Nr = (0, mr.forwardRef)((function(rr, Wr) {
        let {
          slot: or,
          canvasZone: xr = !1,
          lit: Zr = !1,
          label: Rr,
          className: gr,
          children: nr,
          ...Er
        } = rr;
        return (0, mr.useEffect)((() => (dr.l.Un(Xr.d), () => {
          dr.l.Un(Xr.d)
        })), []), (0, Sr.jsx)("div", {
          ref: Wr,
          className: Vr()("TouchKeyHit", `TouchSlot${or}`, gr, {
            CanvasZone: xr
          }),
          ...Er,
          children: (0, Sr.jsxs)("div", {
            className: Vr()("TouchKey", {
              Lit: Zr,
              Labelled: void 0 !== Rr
            }),
            children: [nr, void 0 !== Rr && (0, Sr.jsx)("span", {
              className: "TouchKeyLabel",
              children: Rr
            })]
          })
        })
      }));

    function Ur(rr, Wr) {
      (0, mr.useEffect)((() => () => {
        Wr.current && (Wr.current = !1, (0, Rr.z)(rr, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function zr(rr) {
      const Wr = Wr => or => {
        (0, gr.l)(or.currentTarget, Wr), rr(Wr, or.nativeEvent)
      };
      return {
        onPointerDown: Wr(!0),
        onPointerUp: Wr(!1),
        onPointerCancel: Wr(!1)
      }
    }

    function Dr(rr, Wr) {
      const or = (0, mr.useRef)(!1);
      Ur(rr, or);
      const xr = (0, mr.useRef)(null),
        Vr = (Wr, mr) => {
          Wr && or.current && (0, Rr.z)(rr, !1, mr), or.current = Wr, (0, Rr.z)(rr, Wr, mr)
        },
        Zr = () => {
          or.current && (xr.current && (0, gr.l)(xr.current, !1), Vr(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, mr.useEffect)((() => {
        Wr || Zr()
      }), [Wr]);
      const dr = (0, nr.c)(Zr, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: xr,
        handlers: {
          ...dr,
          ...zr(Vr)
        }
      }
    }

    function pr(rr, Wr) {
      return rr.filter((rr => null !== rr)).slice(0, Wr.length).map(((rr, or) => {
        const xr = Wr[or];
        return (0, Sr.jsx)(mr.Fragment, {
          children: rr.render(xr)
        }, `${rr.id}:${xr}`)
      }))
    }
  },
  40304: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Rr,
      g: () => dr,
      j: () => gr
    });
    var mr = or(68);
    const xr = new Set,
      Vr = new Set;

    function Zr() {
      for (const rr of Vr) rr()
    }

    function dr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, mr.useEffect)((() => rr ? function() {
        const rr = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return xr.add(rr), Zr(), () => {
          xr.delete(rr) && Zr()
        }
      }(Wr) : void 0), [rr, Wr]), (0, mr.useEffect)((() => {
        rr && Zr()
      }), [rr, or])
    }

    function Rr() {
      const rr = [];
      for (const {
          element: or
        }
        of xr) {
        var Wr;
        if (null === or) return {
          anywhere: !0,
          boxes: []
        };
        const mr = null === (Wr = or.current) || void 0 === Wr ? void 0 : Wr.getBoundingClientRect();
        mr && mr.width > 0 && rr.push(mr)
      }
      return {
        anywhere: !1,
        boxes: rr
      }
    }

    function gr(rr) {
      return Vr.add(rr), () => {
        Vr.delete(rr)
      }
    }
  },
  40479: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Zr
    });
    var mr = or(68);
    const xr = new Set;

    function Vr(rr) {
      const Wr = new Set(Array.from(rr.touches, (rr => rr.identifier)));
      for (const or of xr) {
        for (const rr of or.ids) Wr.has(rr) || or.ids.delete(rr);
        if (0 === or.ids.size) {
          xr.delete(or);
          or.pressesOnPointerDown && "touchstart" === rr.type && Array.from(rr.changedTouches).some((rr => rr.target instanceof Node && or.element.contains(rr.target))) || or.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const dr of ["touchstart", "touchmove"]) window.addEventListener(dr, Vr, {
        capture: !0,
        passive: !0
      });

    function Zr(rr) {
      let {
        pressesOnPointerDown: Wr = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const or = (0, mr.useRef)(rr);
      or.current = rr;
      const Vr = (0, mr.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: Wr,
        release: () => {
          or.current()
        }
      });
      (0, mr.useEffect)((() => {
        const rr = Vr.current;
        return () => {
          xr.delete(rr), rr.ids.clear()
        }
      }), []);
      const Zr = rr => {
        const Wr = Vr.current;
        for (const or of Array.from(rr.changedTouches)) Wr.ids.delete(or.identifier);
        0 === Wr.ids.size && xr.delete(Wr)
      };
      return {
        onTouchStart: rr => {
          const Wr = Vr.current;
          Wr.element = rr.currentTarget;
          for (const or of Array.from(rr.changedTouches)) or.target instanceof Node && rr.currentTarget.contains(or.target) && Wr.ids.add(or.identifier);
          Wr.ids.size > 0 && xr.add(Wr)
        },
        onTouchEnd: Zr,
        onTouchCancel: Zr
      }
    }
  },
  11360: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Zr,
      g: () => Rr,
      i: () => dr
    });
    or(25);
    var mr = or(2319),
      xr = or(1686),
      Vr = or(1667);
    const Zr = rr => {
        var Wr, or;
        return (0, Vr.k)() && null !== (Wr = null === (or = (0, xr.f)()) || void 0 === or ? void 0 : or.getGlyphForNoaAction(rr)) && void 0 !== Wr ? Wr : null
      },
      dr = "controllerGlyph:",
      Rr = rr => rr.startsWith(dr);
    Vr.d, mr.e, mr.d
  },
  64528: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => qo
    });
    const mr = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var xr = or(68),
      Vr = or(3976),
      Zr = or(1247),
      dr = or.n(Zr),
      Rr = or(20),
      gr = or(1667),
      Xr = or(37),
      nr = or(1329),
      Sr = or(40296),
      Er = or(1725),
      Br = or(25);
    var Nr = or(64534),
      Ur = or(64542);
    const zr = 2 * Math.PI * 17;

    function Dr(rr, Wr, or) {
      const {
        santaMarketMinX: mr,
        santaMarketMinZ: xr,
        santaMarketSize: Vr
      } = rr;
      return (0, Ur.b)(Wr, or, {
        mapMinX: mr,
        mapMaxX: mr + Vr,
        mapMinZ: xr,
        mapMaxZ: xr + Vr
      })
    }

    function pr(rr) {
      const Wr = 100 / 3;
      return [rr % 3 * Wr, Math.floor(rr / 3) * Wr]
    }

    function Kr(rr, Wr, or) {
      return function(rr, Wr, or, mr, xr) {
        const Vr = or / 3,
          Zr = rr => Math.min(2, Math.max(0, Math.floor(rr / Vr)));
        return 3 * Zr(xr - Wr) + 2 - Zr(mr - rr)
      }(rr.santaMarketMinX, rr.santaMarketMinZ, rr.santaMarketSize, Wr, or)
    }
    const Lr = "secretSantaDistrictEntered",
      lr = "data-here";
    class Qr {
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
      update(rr, Wr, or, mr, xr) {
        const Vr = performance.now(),
          Zr = 100 / rr.santaMarketSize,
          dr = 4 + .008 * Math.min(1e3, Vr - this.lastAt),
          Rr = Math.hypot(Wr - this.lastLeft, or - this.lastTop) > dr * Zr;
        this.lastLeft = Wr, this.lastTop = or, this.lastAt = Vr;
        const gr = Rr ? -1 : this.here,
          Xr = function(rr, Wr, or, mr, xr) {
            if (rr >= 0) {
              const Wr = 100 / 3,
                [Vr, Zr] = pr(rr);
              if (or >= Vr - xr && or <= Vr + Wr + xr && mr >= Zr - xr && mr <= Zr + Wr + xr) return rr
            }
            return Wr
          }(gr, mr, Wr, or, 1.5 * Zr);
        if (Xr !== this.here) {
          var nr, Sr;
          this.here = Xr;
          const Wr = rr.santaMarketDistricts[Xr];
          gr >= 0 && Vr - (null !== (nr = this.bannerAt[Xr]) && void 0 !== nr ? nr : -1 / 0) >= 8e3 ? (this.bannerAt[Xr] = Vr, this.bannerSeq++, this.setBanner({
            key: Wr,
            seq: this.bannerSeq,
            at: Vr
          })) : (null === (Sr = this.getBanner()) || void 0 === Sr ? void 0 : Sr.key) !== Wr && this.setBanner(null)
        }
        var Er, Br;
        this.here !== this.drawnHere && (null === (Er = this.drawnCell) || void 0 === Er || Er.removeAttribute(lr), this.drawnCell = xr.querySelector(`[data-district="${this.here}"]`), null === (Br = this.drawnCell) || void 0 === Br || Br.setAttribute(lr, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(rr) {
        null === rr && null === this.banner || (this.banner = rr, Br.l.Un(Lr, rr))
      }
    }
    const Fr = {
        blend: "person-walking",
        clues: "magnifying-glass",
        bells: "bells",
        tree: "tree-christmas",
        coal: "coins",
        caught: "eyes",
        coaled: "user-secret",
        give: "gift"
      },
      ar = ["blend", "clues", "bells", "tree", "coal"],
      Cr = "secretSantaGiftedTipNext";
    const Ar = "secretSantaTipChanged";
    class fr {
      constructor() {
        this.shown = null, this.count = 0, this.vx = null, this.hideTimer = null
      }
      Tn(rr) {
        this.clearTimers(), this.vx = setTimeout((() => {
          var Wr;
          this.vx = null;
          const {
            tip: or,
            next: mr
          } = function(rr, Wr) {
            if ("caught" === rr || "coaled" === rr) return {
              tip: rr,
              next: Wr
            };
            const or = Wr % ar.length;
            return {
              tip: ar[or],
              next: or + 1
            }
          }(rr, null !== (Wr = Xr.g.getItem(Cr)) && void 0 !== Wr ? Wr : 0);
          "gifted" === rr && Xr.g.setItem(Cr, mr), this.showNow(or)
        }), 700)
      }
      show(rr) {
        this.clearTimers(), this.showNow(rr)
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(rr) {
        this.set({
          tip: rr,
          id: ++this.count
        }), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(rr) {
        rr !== this.shown && (this.shown = rr, Br.l.Un(Ar, rr))
      }
      clearTimers() {
        this.vx && (clearTimeout(this.vx), this.vx = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class wr {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = rr, this.minSpanMs = Wr, this.element = null, this.animation = null
      }
      bind(rr, Wr, or) {
        this.element = rr, this.run(Wr, or)
      }
      run(rr) {
        var Wr;
        let or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (Wr = this.animation) || void 0 === Wr || Wr.cancel(), this.animation = null, !this.element || null === rr) return;
        const mr = Math.max(1, or, this.minSpanMs),
          xr = mr - or,
          Vr = rr => Math.max(0, Math.min(1, rr / mr));
        this.animation = this.element.animate([this.at(Vr(Math.max(0, rr) + xr)), this.at(Vr(xr))], {
          duration: Math.max(1, rr),
          fill: "forwards"
        })
      }
    }

    function Or() {
      return new wr((rr => ({
        opacity: .5 + .5 * rr
      })), 5e3)
    }
    class kr {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(rr, Wr, or) {
        var mr, xr;
        this.forgetOldRoundTrips(rr);
        const Vr = rr - this.lastPressAt;
        if (this.lastPressAt = rr, Vr < this.quietMs() || this.awaitingTimedOut(rr) || "idle" !== this.state || or || rr < this.cooldownUntil || null === Wr) return 0;
        const Zr = Math.max(0, Wr.awaySpeed) * ((null !== (mr = this.averageRoundTrip) && void 0 !== mr ? mr : 300) / 1e3);
        return Wr.QS + Zr > 5 ? 0 : (this.state = "predicted", this.predictedAt = rr, 500 + (null !== (xr = this.averageRoundTrip) && void 0 !== xr ? xr : 0))
      }
      Tn(rr, Wr, or) {
        const mr = Wr > 0 || !or,
          xr = "predicted" === this.state;
        return or && (this.cooldownUntil = rr + 1e3), mr && xr ? this.learnRoundTrip(rr, rr - this.predictedAt) : mr && this.awaitingTimedOut(rr) && (this.timedOutPressAt = null), Wr > 0 ? (this.state = "confirmed", xr ? null : {
          kind: "start",
          ms: Wr
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: or
        })
      }
      expired(rr) {
        var Wr;
        return !("predicted" !== this.state || rr - this.predictedAt < 1200 + (null !== (Wr = this.averageRoundTrip) && void 0 !== Wr ? Wr : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(rr, rr - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var rr;
        const Wr = this.recentRoundTrips.reduce(((rr, Wr) => {
          let {
            ms: or
          } = Wr;
          return Math.max(rr, or)
        }), null !== (rr = this.averageRoundTrip) && void 0 !== rr ? rr : 0);
        return Math.max(300, Wr > 0 ? 1.5 * Wr + 300 : 1e3)
      }
      awaitingTimedOut(rr) {
        return null !== this.timedOutPressAt && rr - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(rr) {
        for (; this.recentRoundTrips.length > 0 && rr - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(rr, Wr) {
        const or = Math.min(2e3, Math.max(0, Wr));
        this.averageRoundTrip = null === this.averageRoundTrip ? or : this.averageRoundTrip + .3 * (or - this.averageRoundTrip), this.recentRoundTrips.push({
          at: rr,
          ms: or
        })
      }
    }
    const hr = "secretSantaHudChanged",
      cr = "SecretSantaHudShown",
      br = "SecretSantaMatchOrFinish",
      Gr = "SecretSantaNaughtyLock",
      tr = ["Wrapping", "Naughty", "Cancelled"],
      er = {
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
    class Ir {
      constructor(rr) {
        this.onWrapStart = rr, this.view = er, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new wr((rr => ({
          strokeDashoffset: 1 - rr
        }))), this.targetGlow = Or(), this.circleFade = Or(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new kr, this.district = new Qr, this.tips = new fr, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = rr => {
          this.map = rr, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = rr => {
          this.arrow = rr, this.drawnArrow = ""
        }, this.bindCountdown = rr => {
          this.countdown.bind(rr, this.hintMsLeft())
        }, this.bindTargetGlow = rr => {
          this.targetGlow.bind(rr, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = rr => {
          this.circleFade.bind(rr, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = rr => {
          var Wr;
          this.stopRing(), this.ring = rr, this.ringFill = null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.querySelector(".SecretSantaRingFill")) && void 0 !== Wr ? Wr : null;
          const or = this.view.naughtyEndsAt - performance.now();
          rr && or > 0 && this.runRing("Naughty", or)
        }, this.bindFlash = rr => {
          var Wr;
          null === (Wr = this.flashAnimation) || void 0 === Wr || Wr.cancel(), this.flashAnimation = null, this.flash = rr
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(rr) {
        this.district.reset(), this.tips.clear(), this.Un({
          ...this.view,
          market: rr,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(rr) {
        rr !== this.view.bells && this.Un({
          ...this.view,
          bells: rr
        })
      }
      receiveHint(rr) {
        const Wr = this.view.hint,
          or = vr(this.view.nextHintAt, performance.now() + rr.santaHintNextInMs, 1e3),
          mr = or > this.view.nextHintAt,
          xr = !Wr || Wr.santaHintContract !== rr.santaHintContract || Wr.santaHintDistrict !== rr.santaHintDistrict || Wr.santaHintCircleX !== rr.santaHintCircleX || Wr.santaHintCircleZ !== rr.santaHintCircleZ,
          Vr = "hunting" === rr.santaHintState && (mr || xr) ? this.view.pulse + 1 : this.view.pulse;
        Vr !== this.view.pulse && (this.targetFreshAt = performance.now()), this.Un({
          ...this.view,
          hint: rr,
          nextHintAt: or,
          pulse: Vr
        }), this.restartCountdown()
      }
      receiveStatus(rr) {
        var Wr, or;
        const mr = performance.now(),
          xr = vr(this.view.endsAt, mr + rr.santaStatusMsLeft),
          Vr = rr.santaStatusNaughtyMs > 0 ? vr(this.view.naughtyEndsAt, mr + rr.santaStatusNaughtyMs) : 0,
          Zr = 0 !== Vr && 0 === this.view.naughtyEndsAt,
          dr = null !== (Wr = rr.santaStatusTreeLitInMs) && void 0 !== Wr ? Wr : null,
          Rr = null === dr ? 0 : vr(this.view.treeLitAt, mr + dr),
          gr = !0 === rr.santaStatusRush,
          Xr = gr && 0 === this.view.rushBannerAt ? mr : this.view.rushBannerAt;
        this.Un({
          ...this.view,
          status: rr,
          endsAt: xr,
          naughtyEndsAt: Vr,
          treeLitAt: Rr,
          rush: gr,
          rushBannerAt: Xr,
          shown: rr.santaStatusMsLeft > 0
        }), this.scheduleEnd(xr - mr), Zr ? this.runRing("Naughty", rr.santaStatusNaughtyMs) : 0 === Vr && null !== (or = this.ring) && void 0 !== or && or.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(rr, Wr) {
        if (!this.view.shown) return;
        const or = this.wrap.press(rr, Wr, this.view.naughtyEndsAt > rr);
        or > 0 && this.startWrapRing(Math.max(1, or - (performance.now() - rr)))
      }
      receiveWrap(rr, Wr) {
        const or = this.wrap.Tn(performance.now(), rr, Wr);
        "start" === (null === or || void 0 === or ? void 0 : or.kind) ? this.startWrapRing(or.ms): "end" === (null === or || void 0 === or ? void 0 : or.kind) && this.endWrapRing(or.done)
      }
      snowBlink() {
        var rr, Wr, or;
        null === (rr = this.flashAnimation) || void 0 === rr || rr.cancel();
        this.flashAnimation = null !== (Wr = null === (or = this.flash) || void 0 === or ? void 0 : or.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== Wr ? Wr : null
      }
      frame(rr, Wr) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: or,
          hint: mr
        } = this.view;
        if (!this.view.shown || !or || !Wr || !this.arrow || !this.map) return;
        const [xr, Vr] = Dr(or, Wr[0], Wr[2]), Zr = Math.min(100, Math.max(0, xr)), dr = Math.min(100, Math.max(0, Vr)), Rr = Math.min(95, Math.max(5, Zr)), gr = Math.min(95, Math.max(5, dr)), Xr = Math.round(180 * function(rr) {
          return rr - Nr.d
        }(rr) / Math.PI), nr = `${Rr.toFixed(1)}% ${gr.toFixed(1)}% ${Xr}`;
        nr !== this.drawnArrow && (this.drawnArrow = nr, this.arrow.style.left = `${Rr.toFixed(1)}%`, this.arrow.style.top = `${gr.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${Xr}deg)`), this.district.update(or, Zr, dr, Kr(or, Wr[0], Wr[2]), this.map);
        const Sr = "hunting" === (null === mr || void 0 === mr ? void 0 : mr.santaHintState) ? mr : null,
          Er = null !== Sr && function(rr, Wr) {
            let [or, , mr] = Wr;
            const {
              santaHintCircleX: xr,
              santaHintCircleZ: Vr,
              santaHintCircleR: Zr
            } = rr;
            return null !== xr && null !== Vr && Zr > 0 && Math.hypot(or - xr, mr - Vr) <= Zr
          }(Sr, Wr);
        Er !== this.drawnInCircle && (this.drawnInCircle = Er, this.map.toggleAttribute("data-in-circle", Er))
      }
      dispose() {
        var rr;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(br), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (rr = this.flashAnimation) || void 0 === rr || rr.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(cr, Gr), this.view = er
      }
      Un(rr) {
        this.view = rr, document.body.classList.toggle(cr, rr.shown), document.body.classList.toggle(Gr, rr.shown && 0 !== rr.naughtyEndsAt), rr.shown && (this.clearFinishEnd(), document.body.classList.add(br)), Br.l.Un(hr, rr, !0)
      }
      scheduleEnd(rr) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.Un({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(br)
          }), 13e3)
        }), rr)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var rr;
        return "hunting" === (null === (rr = this.view.hint) || void 0 === rr ? void 0 : rr.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const rr = this.hintMsLeft();
        this.countdown.run(rr), this.targetGlow.run(rr, this.targetFadeMs()), this.circleFade.run(rr, this.targetFadeMs())
      }
      runRing(rr, Wr) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(rr);
        const [or, mr] = "Wrapping" === rr ? [zr, 0] : [0, zr], xr = [{
          strokeDashoffset: or
        }, {
          strokeDashoffset: mr
        }], Vr = this.ringFill.animate(xr, {
          duration: Wr,
          fill: "forwards"
        });
        this.ringAnimation = Vr, "Naughty" === rr && (Vr.onfinish = () => {
          this.ringAnimation === Vr && this.stopRing()
        })
      }
      startWrapRing(rr) {
        this.runRing("Wrapping", rr), this.onWrapStart()
      }
      endWrapRing(rr) {
        const Wr = this.ring;
        if (null === Wr || void 0 === Wr || !Wr.classList.contains("Wrapping")) return;
        var or, mr;
        rr ? null === (or = this.ringAnimation) || void 0 === or || or.finish() : null === (mr = this.ringAnimation) || void 0 === mr || mr.pause();
        Wr.classList.toggle("Cancelled", !rr);
        const xr = Wr.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: rr ? 1.6 : .8
        }], {
          duration: rr ? 350 : 300,
          easing: rr ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = xr, xr.onfinish = () => {
          this.ringEndAnimation === xr && this.stopRing()
        }
      }
      stopRing() {
        var rr, Wr, or;
        null === (rr = this.ringAnimation) || void 0 === rr || rr.cancel(), null === (Wr = this.ringEndAnimation) || void 0 === Wr || Wr.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (or = this.ring) || void 0 === or || or.classList.remove(...tr)
      }
    }

    function vr(rr, Wr) {
      return 0 === rr || Wr - rr > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? Wr : Math.min(rr, Wr)
    }
    var Mr = or(1425);
    const Jr = "secretSantaControlsShown",
      qr = (0, xr.memo)((function(rr) {
        let {
          controller: Wr
        } = rr;
        const {
          isTouchScreen: or
        } = (0, Rr.s)(["isTouchScreen"]), mr = (0, gr.v)(), {
          t: Vr
        } = (0, nr.v)(), Zr = (0, Er.i)(hr, Wr.getView()).shown, Br = (0, Sr.j)(), [Nr] = (0, xr.useState)((() => {
          var rr;
          return null !== (rr = Xr.g.getItem(Jr)) && void 0 !== rr ? rr : 0
        })), [Ur, zr] = (0, xr.useState)(Nr >= 2), [Dr, pr] = (0, xr.useState)(!1), Kr = (0, xr.useRef)(!1), Lr = or && !mr, lr = !Ur && Dr && Zr && !Lr;
        return (0, xr.useEffect)((() => {
          if (!Zr || Dr || Ur) return;
          const rr = setTimeout((() => {
            pr(!0)
          }), 16500);
          return () => {
            clearTimeout(rr)
          }
        }), [Zr, Dr, Ur]), (0, xr.useEffect)((() => {
          !lr || Br || Kr.current || (Kr.current = !0, Xr.g.setItem(Jr, Nr + 1))
        }), [lr, Br, Nr]), (0, xr.useEffect)((() => {
          !Ur && Dr && Zr && Lr && (Wr.tips.show("give"), Xr.g.setItem(Jr, Nr + 1), zr(!0))
        }), [Ur, Dr, Zr, Lr, Wr, Nr]), (0, Sr.l)(lr ? "secretSanta" : null, Br, (() => {
          zr(!0)
        })), lr ? (0, Mr.jsxs)("div", {
          className: dr()("ControlsTutorialDiv", {
            Covered: Br
          }),
          children: [(0, Mr.jsx)(Sr.g, {}), (0, Mr.jsx)(Sr.d, {
            header: "Jump",
            noaAction: "jump"
          }), (0, Mr.jsx)(Sr.d, {
            header: Vr("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), mr && (0, Mr.jsx)(Sr.d, {
            header: Vr("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var Hr = or(79),
      ur = or(1644),
      Tr = or(40471),
      Yr = or(5728);

    function sr() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const yr = (0, xr.memo)((function(rr) {
      let {
        controller: Wr,
        aim: or
      } = rr;
      const mr = (0, Er.i)(hr, Wr.getView()).shown,
        {
          clientEscMenuOptions: Vr
        } = (0, Rr.s)(["clientEscMenuOptions"]),
        Zr = Vr.touchActionButtons ? Tr.h.Context : Tr.h.Primary,
        [dr, gr] = (0, xr.useState)(sr);
      return (0, Er.e)(Yr.d, (() => {
        gr(sr())
      })), mr && null !== dr && void 0 !== dr && dr.isConnected ? (0, Hr.createPortal)((0, Mr.jsx)(ir, {
        aim: or,
        slot: Zr
      }, Zr), dr) : null
    }));

    function ir(rr) {
      let {
        aim: Wr,
        slot: or
      } = rr;
      const {
        t: mr
      } = (0, nr.v)();
      return (0, Mr.jsx)(Tr.e, {
        ref: Wr.bindKey,
        slot: or,
        className: "SecretSantaGiveKey",
        label: mr("secretSantaHud:giveKey"),
        ...(0, Tr.n)((rr => {
          rr && Wr.press()
        })),
        children: (0, Mr.jsx)(ur.e, {
          name: "gift"
        })
      })
    }
    var Pr = or(860);

    function jr(rr, Wr, or) {
      const mr = or[0] - rr[0],
        xr = or[2] - rr[2],
        Vr = Math.hypot(Wr[0], Wr[2]);
      let Zr = rr[1];
      const dr = Vr > 0 ? (mr * Wr[0] + xr * Wr[2]) / Vr : 0;
      dr > 0 && (Zr += Wr[1] / Vr * dr), Zr = Math.max(or[1], Math.min(or[1] + 1.8, Zr));
      const Rr = [mr, Zr - rr[1], xr],
        gr = Math.hypot(Rr[0], Rr[1], Rr[2]),
        Xr = Math.hypot(Wr[0], Wr[1], Wr[2]);
      if (0 === gr || 0 === Xr) return 0;
      const nr = (Rr[0] * Wr[0] + Rr[1] * Wr[1] + Rr[2] * Wr[2]) / (gr * Xr);
      return 180 * Math.acos(Math.max(-1, Math.min(1, nr))) / Math.PI
    }
    const rW = [1, .82, .3],
      WW = Pr.c.QE * Pr.c.playerEyeToHeightRatio;
    class oW {
      constructor(rr, Wr) {
        this.api = rr, this.give = Wr, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = rr => {
          this.key = rr, this.shownCheckedAt = -1 / 0, rr || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(rr, Wr, or) {
        this.refreshShown();
        const mr = this.shown && Wr && !or ? this.OE(rr, Wr) : null;
        this.setPicked(mr), null !== mr && this.drawRing(mr)
      }
      press() {
        const rr = performance.now();
        null === this.picked || rr - this.lastSentAt < 300 || (this.lastSentAt = rr, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const rr = performance.now();
        if (rr - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = rr;
          const Wr = this.key;
          this.setShown(null !== Wr && null !== Wr.offsetParent && "visible" === getComputedStyle(Wr).visibility)
        }
      }
      setShown(rr) {
        rr !== this.shown && (this.shown = rr, document.body.classList.toggle("SecretSantaGiveKeyOn", rr))
      }
      OE(rr, Wr) {
        const {
          api: or,
          drawn: mr,
          eye: xr
        } = this;
        return xr[0] = Wr[0], xr[1] = Wr[1] + WW, xr[2] = Wr[2], this.candidates.length = 0, or.forEachEntity((Vr => {
            if (or.isLocalPlayer(Vr) || !or.isEntityInteractable(Vr) || !or.isEntityDrawn(Vr) || !or.readDrawnPosition(Vr, mr)) return;
            const Zr = Math.hypot(mr[0] - Wr[0], mr[1] - Wr[1], mr[2] - Wr[2]);
            if (Zr > 5 || jr(xr, rr.cameraDirection, mr) > 90) return;
            const dr = this.feet[this.candidates.length] ??= [0, 0, 0];
            dr[0] = mr[0], dr[1] = mr[1], dr[2] = mr[2], this.candidates.push({
              id: Vr,
              feet: dr,
              QS: Zr
            })
          })),
          function(rr, Wr, or, mr) {
            var xr, Vr;
            let Zr = null,
              dr = 1 / 0;
            for (const Rr of or) {
              const or = jr(rr, Wr, Rr.feet);
              or > 20 || (or < dr || or === dr && null !== Zr && Rr.QS < Zr.QS) && mr(Rr) && (Zr = Rr, dr = or)
            }
            return null !== (xr = null === (Vr = Zr) || void 0 === Vr ? void 0 : Vr.id) && void 0 !== xr ? xr : null
          }(rr.cameraPosition, rr.cameraDirection, this.candidates, (rr => this.canSee(xr, rr.feet)))
      }
      canSee(rr, Wr) {
        const {
          api: or
        } = this, mr = Wr[0] - rr[0], xr = Wr[1] + 1.2 - rr[1], Vr = Wr[2] - rr[2], Zr = Math.ceil(Math.hypot(mr, xr, Vr) / .25);
        for (let dr = 1; dr < Zr; dr++) {
          const Wr = dr / Zr;
          if (or.isSolidToPlayerBlockId(or.getBlockId(Math.floor(rr[0] + mr * Wr), Math.floor(rr[1] + xr * Wr), Math.floor(rr[2] + Vr * Wr)))) return !1
        }
        return !0
      }
      setPicked(rr) {
        var Wr, or;
        rr !== this.picked && (this.picked = rr, null === (Wr = this.key) || void 0 === Wr || null === (or = Wr.firstElementChild) || void 0 === or || or.classList.toggle("Lit", null !== rr), null === rr && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(rr) {
        const {
          anchor: Wr
        } = this;
        if (!this.api.readDrawnPosition(rr, Wr)) return;
        Wr[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const rr = [],
            Wr = [];
          for (let or = 0; or < 40; or++) {
            const mr = or / 40 * Math.PI * 2,
              [xr, Vr] = [Math.cos(mr), Math.sin(mr)];
            rr.push(.48 * xr, 0, .48 * Vr, .66 * xr, 0, .66 * Vr);
            const [Zr, dr] = [2 * or, 2 * or + 1], [Rr, gr] = [(or + 1) % 40 * 2, (or + 1) % 40 * 2 + 1];
            Wr.push(Zr, dr, gr, Zr, gr, Rr, Zr, gr, dr, Zr, Rr, gr)
          }
          return {
            positions: rr,
            indices: Wr
          }
        }(), {
          rgb: rW,
          alpha: .9
        }, Wr));
        const or = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = or, this.ringScale[2] = or, this.api.setGameMesh(this.ring, {
          anchor: Wr,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var mW = or(40486),
      xW = or(37595),
      VW = or(1259),
      ZW = or(40518);
    const dW = (0, xr.memo)((function(rr) {
      let {
        controller: Wr,
        naughtyEndsAt: or
      } = rr;
      return (0, Mr.jsxs)("div", {
        ref: Wr.bindRing,
        className: "SecretSantaRing",
        children: [(0, Mr.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, Mr.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, Mr.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: zr,
              strokeDashoffset: zr
            }
          })]
        }), or > 0 && (0, Mr.jsx)(RW, {
          endsAt: or
        })]
      })
    }));

    function RW(rr) {
      let {
        endsAt: Wr
      } = rr;
      const {
        t: or
      } = (0, nr.v)(), mr = (0, ZW.i)(Wr);
      return mr <= 0 ? null : (0, Mr.jsxs)("div", {
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, Mr.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, Mr.jsx)(ur.e, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", or("secretSantaHud:naughty")]
        }), (0, Mr.jsx)("span", {
          children: or("secretSantaHud:naughtyWait", {
            seconds: mr
          })
        })]
      })
    }
    const gW = "user-magnifying-glass",
      XW = "eyes",
      nW = "tree-christmas",
      SW = {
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

    function EW(rr) {
      return rr && SW[rr] || "snowflake"
    }
    const BW = "SecretSantaDistrictBanner",
      NW = {
        animationDuration: "2200ms"
      },
      UW = (0, xr.memo)((function(rr) {
        let {
          controller: Wr
        } = rr;
        const {
          t: or
        } = (0, nr.v)(), mr = (0, Er.i)(Lr, Wr.district.getBanner());
        return mr ? (0, Mr.jsxs)("div", {
          className: dr()(BW, `District-${mr.key}`),
          style: NW,
          children: [(0, Mr.jsx)("span", {
            className: "SecretSantaDistrictBannerIcon",
            children: (0, Mr.jsx)(ur.e, {
              name: EW(mr.key)
            })
          }), or(`secretSantaHud:district_${mr.key}`)]
        }, mr.seq) : null
      }));
    var zW = or(2376),
      DW = or(1392);
    const pW = "\x01",
      KW = "\x02";

    function LW(rr) {
      let {
        scarf: Wr,
        className: or
      } = rr;
      const {
        t: mr
      } = (0, nr.v)();
      return (0, Mr.jsxs)("span", {
        className: dr()("SecretSantaScarf", `Scarf-${Wr}`, or),
        children: [(0, Mr.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), mr(`secretSantaHud:scarfName_${Wr}`)]
      })
    }
    const lW = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function QW(rr) {
      let {
        hat: Wr,
        className: or
      } = rr;
      const {
        t: mr
      } = (0, nr.v)();
      return (0, Mr.jsxs)("span", {
        className: dr()("SecretSantaHat", `Hat-${Wr}`, or),
        children: [(0, Mr.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: lW[Wr],
          alt: "",
          draggable: !1
        }), mr(`secretSantaHud:hatName_${Wr}`)]
      })
    }

    function FW(rr) {
      let {
        scarf: Wr,
        hat: or
      } = rr;
      const {
        t: mr
      } = (0, nr.v)();
      return (0, Mr.jsx)(Mr.Fragment, {
        children: aW(mr("secretSantaHud:lookName", {
          scarf: pW,
          hat: KW
        }), (0, Mr.jsx)(LW, {
          scarf: Wr
        }), (0, Mr.jsx)(QW, {
          hat: or
        }))
      })
    }

    function aW(rr) {
      for (var Wr = arguments.length, or = new Array(Wr > 1 ? Wr - 1 : 0), mr = 1; mr < Wr; mr++) or[mr - 1] = arguments[mr];
      const Vr = [];
      return rr.split(pW).forEach(((rr, Wr) => {
        Wr > 0 && Vr.push(or[0]), rr.split(KW).forEach(((rr, Wr) => {
          Wr > 0 && Vr.push(or[1]), Vr.push(rr)
        }))
      })), Vr.map(((rr, Wr) => (0, Mr.jsx)(xr.Fragment, {
        children: rr
      }, Wr)))
    }
    const CW = {
        circle: {
          icon: gW,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: gW,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: nW,
          text: "secretSantaHud:targetLit"
        }
      },
      AW = (0, xr.memo)((function(rr) {
        var Wr, or, mr;
        let {
          controller: Vr,
          market: Zr,
          hint: Rr,
          nextHintAt: gr,
          pulse: Xr,
          rush: Sr
        } = rr;
        const {
          t: Er
        } = (0, nr.v)(), Br = (0, zW.j)("hiddenPlayerNames"), Nr = null !== (Wr = null === Rr || void 0 === Rr ? void 0 : Rr.santaHintState) && void 0 !== Wr ? Wr : "none", Ur = null !== (or = null === Rr || void 0 === Rr ? void 0 : Rr.santaHintTargetName) && void 0 !== or ? or : null, zr = null !== Ur && (0, Mr.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, DW.e)(Ur, Br)
        }), Dr = "hunting" === Nr && null !== Rr, pr = Dr && !0 === Rr.santaHintTreeLit, Kr = function(rr, Wr) {
          const [or, mr] = (0, xr.useState)(null);
          Wr && (null === or || void 0 === or ? void 0 : or.contract) !== rr && mr({
            contract: rr,
            until: performance.now() + 1e4
          });
          const Vr = (null === or || void 0 === or ? void 0 : or.contract) === rr ? or.until : 0,
            Zr = (0, ZW.i)(Vr);
          0 !== Vr && 0 === Zr && mr({
            contract: rr,
            until: 0
          });
          return Wr && Zr > 0
        }(null !== (mr = null === Rr || void 0 === Rr ? void 0 : Rr.santaHintContract) && void 0 !== mr ? mr : 0, Dr && Rr.santaHintCircleR > 0 && !pr && !Sr), Lr = Dr && !0 === Rr.santaHintCatchUp;
        let lr, Qr = `${Nr}-${null!==Ur&&void 0!==Ur?Ur:""}`;
        if (Rr && "none" !== Nr && zr)
          if ("lost" === Nr) lr = (0, Mr.jsxs)(Mr.Fragment, {
            children: [(0, Mr.jsx)(ur.e, {
              name: "snowflake",
              className: "SecretSantaLostLineIcon"
            }), " ", aW(Er("secretSantaHud:lostLine", {
              name: pW
            }), zr)]
          });
          else if (null !== Rr.santaHintScarf) {
          var Fr, ar;
          Qr += `-scarf-${Rr.santaHintScarf}-${null!==(Fr=Rr.santaHintHat)&&void 0!==Fr?Fr:""}`, lr = aW(Er("secretSantaHud:lookingFor", {
            name: pW,
            clue: KW
          }), zr, (0, Mr.jsx)(wW, {
            scarf: Rr.santaHintScarf,
            hat: null !== (ar = Rr.santaHintHat) && void 0 !== ar ? ar : null
          }))
        } else {
          const rr = null === Zr || void 0 === Zr ? void 0 : Zr.santaMarketDistricts[Rr.santaHintDistrict];
          Qr += `-district-${null!==rr&&void 0!==rr?rr:"?"}`, lr = aW(Er("secretSantaHud:findIn", {
            name: pW,
            district: KW
          }), zr, (0, Mr.jsxs)("span", {
            className: dr()("SecretSantaClueChip", "SecretSantaDistrictName", void 0 !== rr && `District-${rr}`),
            children: [(0, Mr.jsx)(ur.e, {
              name: EW(rr)
            }), " ", void 0 !== rr ? Er(`secretSantaHud:district_${rr}`) : "?"]
          }))
        } else lr = Er("secretSantaHud:finding");
        const [Cr, Ar] = (0, xr.useState)({
          key: Qr,
          pulse: Xr
        });
        Cr.key !== Qr && Ar({
          key: Qr,
          pulse: Xr
        });
        const fr = Cr.key === Qr && Xr !== Cr.pulse;
        return (0, Mr.jsxs)("div", {
          className: dr()("SecretSantaTarget", `State-${Nr}`),
          children: [lr, "hunting" === Nr && (0, Mr.jsxs)(Mr.Fragment, {
            children: [(0, Mr.jsx)(fW, {
              controller: Vr,
              nextHintAt: gr,
              note: pr ? "lit" : Kr ? Lr ? "catchUp" : "circle" : null
            }), fr && (0, Mr.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, Xr)]
          })]
        }, Qr)
      }));

    function fW(rr) {
      let {
        controller: Wr,
        nextHintAt: or,
        note: mr
      } = rr;
      const {
        t: Vr
      } = (0, nr.v)(), Zr = (0, ZW.i)(or), [dr, Rr] = (0, xr.useState)(null), [gr, Xr] = (0, xr.useState)(null);
      (0, xr.useLayoutEffect)((() => {
        if (!dr) return;
        const rr = () => {
          const rr = dr.offsetWidth,
            Wr = dr.offsetHeight;
          Xr((or => or && or.width === rr && or.height === Wr ? or : {
            width: rr,
            height: Wr
          }))
        };
        rr();
        const Wr = new ResizeObserver(rr);
        return Wr.observe(dr), () => {
          Wr.disconnect()
        }
      }), [dr]);
      return (0, Mr.jsxs)(Mr.Fragment, {
        children: [(0, Mr.jsx)("div", {
          ref: Rr,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: gr && gr.width > 8 && gr.height > 8 && (0, Mr.jsx)("svg", {
            viewBox: `0 0 ${gr.width} ${gr.height}`,
            children: (0, Mr.jsx)("path", {
              ref: Wr.bindCountdown,
              d: `M${gr.width/2} 2H${gr.width-2}V${gr.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === mr ? (0, Mr.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, Mr.jsx)(ur.e, {
            name: "arrows-rotate"
          }), " ", Vr("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, Zr)
          })]
        }) : (0, Mr.jsx)(OW, {
          kind: mr
        }, mr)]
      })
    }

    function wW(rr) {
      let {
        scarf: Wr,
        hat: or
      } = rr;
      return (0, Mr.jsxs)(Mr.Fragment, {
        children: [(0, Mr.jsx)(LW, {
          scarf: Wr,
          className: "SecretSantaClueChip"
        }), null !== or && (0, Mr.jsxs)(Mr.Fragment, {
          children: [(0, Mr.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, Mr.jsx)(QW, {
            hat: or,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function OW(rr) {
      let {
        kind: Wr
      } = rr;
      const {
        t: or
      } = (0, nr.v)(), {
        icon: mr,
        text: xr
      } = CW[Wr];
      return (0, Mr.jsxs)("div", {
        className: dr()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${Wr}`),
        children: [(0, Mr.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, Mr.jsx)(ur.e, {
            name: mr
          })
        }), " ", or(xr)]
      })
    }
    const kW = "SecretSantaTip",
      hW = (0, xr.memo)((function(rr) {
        let {
          controller: Wr
        } = rr;
        const {
          t: or
        } = (0, nr.v)(), mr = (0, Er.i)(Ar, Wr.tips.getShown());
        return mr ? (0, Mr.jsxs)("div", {
          className: kW,
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, Mr.jsx)("span", {
            className: "SecretSantaTipIcon",
            children: (0, Mr.jsx)(ur.e, {
              name: Fr[mr.tip]
            })
          }), (0, Mr.jsxs)("span", {
            className: "SecretSantaTipText",
            children: [(0, Mr.jsxs)("span", {
              className: "SecretSantaTipTitle",
              children: [(0, Mr.jsx)(ur.e, {
                name: "lightbulb"
              }), " ", or("secretSantaHud:tipTitle")]
            }), (0, Mr.jsx)("span", {
              className: "SecretSantaTipLine",
              children: or(`secretSantaHud:tip_${mr.tip}`)
            })]
          })]
        }, mr.id) : null
      })),
      cW = "SecretSantaRushBanner",
      bW = {
        animationDuration: "4500ms"
      },
      GW = (0, xr.memo)((function(rr) {
        let {
          shownAt: Wr
        } = rr;
        const {
          t: or
        } = (0, nr.v)(), mr = (0, ZW.i)(0 === Wr ? 0 : Wr + 4500);
        return 0 === Wr || 0 === mr ? null : (0, Mr.jsxs)("div", {
          className: cW,
          style: bW,
          children: [(0, Mr.jsx)("span", {
            className: "SecretSantaRushIcon",
            children: (0, Mr.jsx)(ur.e, {
              name: "bells"
            })
          }), (0, Mr.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, Mr.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: or("secretSantaHud:rushTitle")
            }), (0, Mr.jsx)("span", {
              className: "SecretSantaRushLine",
              children: or("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function tW(rr) {
      let {
        litAt: Wr,
        hunters: or
      } = rr;
      const {
        t: mr
      } = (0, nr.v)(), xr = (0, ZW.i)(Wr);
      return (0, Mr.jsxs)("span", {
        className: dr()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: xr <= 0
        }),
        children: [(0, Mr.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, Mr.jsx)(ur.e, {
            name: nW
          })
        }), " ", xr > 0 ? mr("secretSantaHud:treeLightsOn", {
          seconds: xr
        }) : mr(or > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function eW(rr) {
      let {
        on: Wr
      } = rr;
      return (0, Mr.jsx)("span", {
        className: dr()("SecretSantaTreeLightString", {
          On: Wr
        }),
        "aria-hidden": "true"
      })
    }
    const IW = (0, xr.memo)((function(rr) {
      var Wr, or;
      let {
        controller: xr,
        market: Vr,
        hint: Zr,
        pulse: Rr,
        treeLightsOn: gr,
        santaDistricts: Xr
      } = rr;
      const {
        t: Sr
      } = (0, nr.v)(), Er = null !== (Wr = null === Zr || void 0 === Zr ? void 0 : Zr.santaHintState) && void 0 !== Wr ? Wr : "none", Br = "hunting" === Er && Zr ? Zr.santaHintDistrict : -1, Nr = null !== (or = null === Vr || void 0 === Vr ? void 0 : Vr.santaMarketDistricts) && void 0 !== or ? or : mr, Ur = "hunting" === Er && Vr && Zr ? function(rr, Wr) {
        const {
          santaHintCircleX: or,
          santaHintCircleZ: mr,
          santaHintCircleR: xr,
          santaHintContract: Vr
        } = Wr;
        if (null === or || null === mr || xr <= 0) return null;
        const [Zr, dr] = Dr(rr, or, mr), Rr = 200 * xr / rr.santaMarketSize, gr = MW(Zr), Xr = Math.sqrt(Math.max(0, (Rr / 2) ** 2 - (gr - Zr) ** 2)), nr = MW(dr - Xr >= 9 ? dr - Xr : dr + Xr);
        return {
          left: Zr,
          top: dr,
          size: Rr,
          contract: Vr,
          badgeLeft: gr,
          badgeTop: nr
        }
      }(Vr, Zr) : null;
      return (0, Mr.jsxs)("div", {
        ref: xr.bindMap,
        className: dr()("SecretSantaMinimap", `State-${Er}`, {
          WithCircle: null !== Ur
        }),
        children: [(0, Mr.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, Mr.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: Nr.map(((rr, Wr) => (0, Mr.jsxs)("div", {
            className: dr()("SecretSantaDistrict", `District-${rr}`, {
              Target: Wr === Br
            }),
            "data-district": Wr,
            children: [(0, Mr.jsx)("span", {
              className: "SecretSantaDistrictIcon",
              children: (0, Mr.jsx)(ur.e, {
                name: EW(rr)
              })
            }), (0, Mr.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: Sr(`secretSantaHud:district_${rr}`)
            }), "greatTree" === rr && (0, Mr.jsx)(eW, {
              on: gr
            })]
          }, rr)))
        }), Br >= 0 && (0, Mr.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: vW(Br),
          children: [(0, Mr.jsx)("div", {
            ref: xr.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, Mr.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, Rr)]
        }), Xr.map((rr => (0, Mr.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: vW(rr),
          "aria-label": Sr("secretSantaHud:santaArea"),
          children: (0, Mr.jsx)("span", {
            className: "SecretSantaSantaBadge",
            children: (0, Mr.jsx)(ur.e, {
              name: XW
            })
          })
        }, rr))), Ur && (0, Mr.jsxs)("div", {
          ref: xr.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, Mr.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${Ur.left}%`,
              top: `${Ur.top}%`,
              width: `${Ur.size}%`,
              height: `${Ur.size}%`
            }
          }, Ur.contract), (0, Mr.jsx)("span", {
            className: "SecretSantaCircleBadge",
            style: {
              left: `${Ur.badgeLeft}%`,
              top: `${Ur.badgeTop}%`
            },
            children: (0, Mr.jsx)(ur.e, {
              name: gW
            })
          }, `badge-${Ur.contract}`)]
        }), (0, Mr.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, Mr.jsx)("div", {
            ref: xr.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, Mr.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, Mr.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, Mr.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, Mr.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === Er && (0, Mr.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, Mr.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, Mr.jsx)(ur.e, {
              name: "snowflake"
            })
          }), (0, Mr.jsx)("span", {
            className: "SmallTextBold",
            children: Sr("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function vW(rr) {
      const [Wr, or] = pr(rr);
      return {
        left: `${Wr}%`,
        top: `${or}%`
      }
    }

    function MW(rr) {
      return Math.min(91, Math.max(9, rr))
    }

    function JW(rr) {
      let {
        bells: Wr
      } = rr;
      return (0, Mr.jsx)("div", {
        className: dr()("SecretSantaFrost", `Bells-${Wr}`),
        "aria-hidden": "true",
        children: (0, Mr.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function qW(rr) {
      let {
        bells: Wr
      } = rr;
      const {
        t: or
      } = (0, nr.v)();
      return (0, Mr.jsxs)("span", {
        className: dr()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${Wr}`),
        children: [(0, Mr.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, Mr.jsx)(ur.e, {
            name: "bell"
          })
        }), " ", or(2 === Wr ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const HW = [],
      uW = [BW, cW, kW];

    function TW(rr) {
      var Wr, or;
      let {
        controller: mr
      } = rr;
      const xr = (0, Er.i)(hr, mr.getView());
      return (0, Mr.jsxs)(Mr.Fragment, {
        children: [xr.shown && (0, Mr.jsx)(JW, {
          bells: xr.bells
        }), (0, Mr.jsx)("div", {
          ref: mr.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, Mr.jsx)(dW, {
          controller: mr,
          naughtyEndsAt: xr.naughtyEndsAt
        }), xr.shown && (0, Mr.jsxs)(Mr.Fragment, {
          children: [(0, Mr.jsx)(jW, {
            controller: mr,
            status: xr.status,
            endsAt: xr.endsAt,
            bells: xr.bells,
            treeLitAt: xr.treeLitAt,
            rush: xr.rush,
            rushBannerAt: xr.rushBannerAt
          }), (0, Mr.jsx)(YW, {
            controller: mr,
            market: xr.market,
            hint: xr.hint,
            pulse: xr.pulse,
            treeLightsOn: 0 !== xr.treeLitAt,
            rush: xr.rush,
            santaDistricts: null !== (Wr = null === (or = xr.status) || void 0 === or ? void 0 : or.santaStatusSantaDistricts) && void 0 !== Wr ? Wr : HW
          }), (0, Mr.jsx)(mW.d, {
            children: (0, Mr.jsx)(AW, {
              controller: mr,
              market: xr.market,
              hint: xr.hint,
              nextHintAt: xr.nextHintAt,
              pulse: xr.pulse,
              rush: xr.rush
            })
          })]
        })]
      })
    }

    function YW(rr) {
      let {
        controller: Wr,
        market: or,
        hint: mr,
        pulse: Vr,
        treeLightsOn: Zr,
        rush: Rr,
        santaDistricts: gr
      } = rr;
      const {
        t: Xr
      } = (0, nr.v)(), [Sr, Er] = (0, xr.useState)(null);
      (0, Yr.s)(Sr, sW);
      const Br = Rr ? gr : HW;
      return (0, Mr.jsx)("div", {
        ref: Er,
        className: dr()("SecretSantaMapPanel", {
          WithLegendRoom: Rr
        }),
        children: (0, Mr.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, Mr.jsx)(IW, {
            controller: Wr,
            market: or,
            hint: mr,
            pulse: Vr,
            treeLightsOn: Zr,
            santaDistricts: Br
          }), Rr && (0, Mr.jsxs)("div", {
            className: dr()("SecretSantaMapLegend", {
              Empty: 0 === Br.length
            }),
            children: [(0, Mr.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, Mr.jsx)(ur.e, {
                name: XW
              })
            }), (0, Mr.jsx)("span", {
              children: Xr("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function sW(rr) {
      const Wr = () => {
        const Wr = rr.getBoundingClientRect();
        let or = 0;
        for (const rr of PW()) rr.left < Wr.right && rr.right > Wr.left && (or = Math.max(or, rr.bottom));
        const mr = (0, Yr.o)(Wr.left, Wr.right, or);
        yW(rr, "--ss-map-top", or + 6), yW(rr, "--ss-map-bottom", null === mr ? null : (0, Yr.i)(rr) - mr + 6)
      };
      Wr();
      const or = iW(Wr);
      return {
        layout: Wr,
        clear: () => {
          or(), rr.style.removeProperty("--ss-map-top"), rr.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function yW(rr, Wr, or) {
      const mr = null === or ? "" : `${Math.ceil(or)}px`;
      rr.style.getPropertyValue(Wr) !== mr && rr.style.setProperty(Wr, mr)
    }

    function iW(rr) {
      const Wr = document.querySelector(`.${xW.r}`),
        or = new ResizeObserver(rr);
      for (const Vr of [document.querySelector(`.${xW.q}`), Wr]) Vr && or.observe(Vr);
      const mr = new MutationObserver(rr),
        xr = null === Wr || void 0 === Wr ? void 0 : Wr.querySelector(".TopRightElementsRight");
      return xr && mr.observe(xr, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        or.disconnect(), mr.disconnect()
      }
    }

    function PW() {
      const rr = `.${xW.r}`,
        Wr = document.querySelectorAll(`.${xW.q}, ${rr} .TopRightIcon:not(.TopRightTray *), ${rr} .CondensedSocialBarInner`);
      return Array.from(Wr, (rr => rr.getBoundingClientRect())).filter((rr => rr.width > 0 && rr.height > 0))
    }
    const jW = (0, xr.memo)((function(rr) {
      let {
        controller: Wr,
        status: or,
        endsAt: mr,
        bells: Vr,
        treeLitAt: Zr,
        rush: dr,
        rushBannerAt: Rr
      } = rr;
      const {
        t: gr
      } = (0, nr.v)(), [Xr, Sr] = (0, xr.useState)(null);
      return function(rr) {
        (0, xr.useLayoutEffect)((() => {
          if (!rr) return;
          const Wr = document.documentElement;
          let or = 0,
            mr = window.innerWidth;
          const xr = () => {
              rr.style.removeProperty("top");
              const mr = PW(),
                xr = Array.from(rr.children).filter((rr => rr instanceof HTMLElement && !uW.some((Wr => rr.classList.contains(Wr))))),
                Vr = rr.getBoundingClientRect(),
                Zr = xr.map((rr => {
                  const Wr = Vr.left + rr.offsetLeft,
                    or = Vr.top + rr.offsetTop;
                  return {
                    left: Wr,
                    right: Wr + rr.offsetWidth,
                    top: or,
                    bottom: or + rr.offsetHeight
                  }
                }));
              let dr = 0;
              for (let rr = 0; rr < mr.length; rr++) {
                let rr = dr;
                for (const Wr of Zr)
                  for (const or of mr) {
                    Wr.left < or.right + xW.p && Wr.right > or.left - xW.p && Wr.top + dr < or.bottom + 4 && Wr.bottom + dr > or.top && (rr = Math.max(rr, Math.ceil(or.bottom + 4 - Wr.top)))
                  }
                if (rr === dr) break;
                dr = rr
              }
              dr > 0 && (rr.style.top = `${rr.getBoundingClientRect().top+dr}px`);
              const Rr = Math.max(0, ...Zr.map((rr => rr.bottom - Vr.top)));
              (0, VW.g)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (or = Math.max(or, Math.ceil(rr.getBoundingClientRect().top + Rr)), Wr.style.setProperty("--ss-top-bar-bottom", `${or}px`))
            },
            Vr = () => {
              window.innerWidth !== mr && (mr = window.innerWidth, or = 0), xr()
            };
          xr();
          const Zr = new ResizeObserver(xr);
          Zr.observe(rr);
          const dr = iW(xr),
            Rr = new MutationObserver((rr => {
              rr.some((rr => {
                const Wr = rr.target instanceof Element ? rr.target : rr.target.parentElement;
                return !(null !== Wr && void 0 !== Wr && Wr.closest(".SecretSantaClock"))
              })) && xr()
            }));
          Rr.observe(rr, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const gr = new MutationObserver((rr => {
              rr.some((rr => rr.target instanceof Element && rr.target.classList.contains("Chat"))) && xr()
            })),
            Xr = document.querySelector(".TopLeftElements");
          return Xr && gr.observe(Xr, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", Vr), () => {
            Zr.disconnect(), dr(), Rr.disconnect(), gr.disconnect(), window.removeEventListener("resize", Vr), Wr.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [rr])
      }(Xr), (0, Mr.jsxs)("div", {
        ref: Sr,
        className: "SecretSantaTop",
        children: [(0, Mr.jsxs)("div", {
          className: "SecretSantaTopBar",
          children: [(0, Mr.jsx)(ro, {
            endsAt: mr,
            rush: dr
          }), or && (0, Mr.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, Mr.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, Mr.jsx)(ur.e, {
                name: "star"
              }), " ", or.santaStatusPoints]
            }, or.santaStatusPoints), (0, Mr.jsx)("span", {
              className: "SecretSantaRank",
              children: gr("secretSantaHud:rank", {
                rank: or.santaStatusRank,
                players: or.santaStatusPlayers
              })
            })]
          })]
        }), or && (0, Mr.jsx)(Wo, {
          status: or,
          bells: Vr,
          treeLitAt: Zr
        }), (0, Mr.jsx)(UW, {
          controller: Wr
        }), (0, Mr.jsx)(GW, {
          shownAt: Rr
        }), (0, Mr.jsx)(hW, {
          controller: Wr
        })]
      })
    }));

    function ro(rr) {
      let {
        endsAt: Wr,
        rush: or
      } = rr;
      const mr = (0, ZW.i)(Wr);
      return 0 === Wr ? (0, Mr.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, Mr.jsxs)("span", {
        className: dr()("SecretSantaClock", {
          Rush: or,
          Urgent: mr <= 30
        }),
        children: [(0, Mr.jsx)(ur.e, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, Mr.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, ZW.d)(mr)
        }, or ? mr : void 0)]
      })
    }
    const Wo = (0, xr.memo)((function(rr) {
      let {
        status: Wr,
        bells: or,
        treeLitAt: mr
      } = rr;
      const {
        t: xr
      } = (0, nr.v)(), Vr = Math.min(2, Math.max(0, Wr.santaStatusHunters)), Zr = Wr.santaStatusScarf, dr = (0, Mr.jsx)(FW, {
        scarf: Zr,
        hat: Wr.santaStatusHat
      });
      let Rr = (0, Mr.jsx)("span", {
        children: aW(xr("secretSantaHud:youWearLook", {
          look: pW
        }), dr)
      });
      if (Wr.santaStatusKnown) {
        const rr = Wr.santaStatusHatKnown ? aW(xr("secretSantaHud:spottedLook", {
          look: pW
        }), dr) : aW(xr("secretSantaHud:spottedScarf", {
          scarf: pW
        }), (0, Mr.jsx)(LW, {
          scarf: Zr
        }));
        Rr = (0, Mr.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, Mr.jsx)(ur.e, {
            name: "eye"
          }), " ", rr]
        })
      }
      let gr = null;
      return 0 !== mr ? gr = (0, Mr.jsx)(tW, {
        litAt: mr,
        hunters: Vr
      }) : 0 !== or ? gr = (0, Mr.jsx)(qW, {
        bells: or
      }) : Vr > 0 && (gr = (0, Mr.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, Mr.jsx)(ur.e, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", xr(1 === Vr ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, Mr.jsxs)("div", {
        className: "SecretSantaYouTab",
        children: [gr, Rr]
      }, Vr)
    }));
    var oo = or(3673);
    const mo = [226, 36, 52],
      xo = [246, 250, 255],
      Vo = [168, 214, 255],
      Zo = [24, 24, 28],
      Ro = [44, 44, 50],
      go = [112, 112, 122],
      Xo = [255, 112, 36];

    function no(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [rr[0], rr[1], rr[2], or],
        maxColor: [Wr[0], Wr[1], Wr[2], or]
      }, {
        timeFraction: 1,
        minColor: [rr[0], rr[1], rr[2], 0],
        maxColor: [Wr[0], Wr[1], Wr[2], 0]
      }]
    }

    function So(rr, Wr, or) {
      let [mr, xr, Vr] = rr;
      return {
        pos1: [mr - Wr, xr, Vr - Wr],
        pos2: [mr + Wr, xr + or, Vr + Wr]
      }
    }

    function Eo(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const or = .45 * Wr;
      return [{
        texture: "square_particle",
        ...So(rr, or, 1.4 * Wr),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * Wr,
        maxSize: .34 * Wr,
        manualEmitCount: Math.round(26 * Wr),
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
        colorGradients: no(Ro, go, .95),
        hideDist: 48,
        blendMode: oo.e.Standard
      }, {
        texture: "square_particle",
        ...So(rr, .6 * or, 1.2 * Wr),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * Wr),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Zo[0], Zo[1], Zo[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [Zo[0], Zo[1], Zo[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: oo.e.Standard
      }, {
        texture: "glint",
        ...So(rr, .7 * or, 1.2 * Wr),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * Wr),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: no(Xo, mo),
        hideDist: 48,
        blendMode: oo.e.Add
      }]
    }

    function Bo(rr, Wr) {
      return {
        texture: "glint",
        ...So(rr, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: Wr,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: no(xo, Vo),
        hideDist: 16,
        blendMode: oo.e.Add
      }
    }
    var No = or(103);
    const Uo = "harp_pling",
      zo = "cloth1",
      Do = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      po = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      Ko = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      Lo = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      Qo = "keysJingle",
      Fo = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      ao = [.6, 1.35],
      Co = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function Ao(rr, Wr) {
      return 1 === Wr ? rr : {
        ...rr,
        manualEmitCount: Math.max(1, Math.round(rr.manualEmitCount * Wr))
      }
    }
    class fo {
      constructor(rr, Wr) {
        this.api = rr, this.localPlayerId = Wr, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, No.isMobile)() ? .6 : 1, rr.preloadSounds([Uo, Qo, zo])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(rr) {
        const Wr = this.hint;
        this.hint = rr, "none" !== rr.santaHintState && (Wr && Wr.santaHintContract === rr.santaHintContract ? null === Wr.santaHintScarf && null !== rr.santaHintScarf ? this.play(po) : null === Wr.santaHintHat && null !== rr.santaHintHat && this.play(Ko) : this.play(Do))
      }
      receiveStatus(rr) {
        (rr.santaStatusKnown && !this.spotted || rr.santaStatusHatKnown && !this.hatSpotted) && this.play(Lo), this.spotted = rr.santaStatusKnown, this.hatSpotted = rr.santaStatusHatKnown;
        const Wr = !0 === rr.santaStatusRush;
        if (Wr !== this.rush) {
          if (this.rush = Wr, Wr) {
            const [rr, Wr] = ao;
            this.api.playSound(this.localPlayerId, Qo, rr, Wr), this.play(Co)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, zo, .5, 1.2)
      }
      setBells(rr) {
        this.bells = rr;
        const Wr = Fo[rr],
          [or, mr] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((rr, xr) => {
          var Vr;
          const [Zr, dr] = null !== (Vr = Wr[xr]) && void 0 !== Vr ? Vr : [0, 1], Rr = Math.min(1, Zr * or), gr = dr * mr;
          var Xr;
          (0 === Rr && rr.target > 0 && rr.sound && this.stopLater(rr), rr.target = Rr, Rr > 0 && gr !== rr.rate) && (rr.rate = gr, null === (Xr = rr.sound) || void 0 === Xr || Xr.rate(gr))
        }))
      }
      receiveFx(rr) {
        let {
          santaFxKind: Wr,
          santaFxAt: or
        } = rr;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === Wr) or && this.burst(Eo(or));
          else if ("toTunnel" === Wr) this.later(300, (() => {
          const [rr, Wr, or] = this.ahead();
          this.burst([Bo([rr, Wr - 1, or], 36)])
        }));
        else {
          const [rr, Wr, or] = this.ahead();
          this.burst(Eo([rr, Wr - .6, or], .8))
        }
      }
      frame(rr) {
        const {
          cameraPosition: Wr,
          cameraDirection: or
        } = rr;
        this.camera[0] = Wr[0], this.camera[1] = Wr[1], this.camera[2] = Wr[2], this.look[0] = or[0], this.look[1] = or[1], this.look[2] = or[2];
        const mr = performance.now(),
          xr = Math.min(.1, (mr - (this.lastFrameAt || mr)) / 1e3);
        this.lastFrameAt = mr;
        for (const Zr of this.layers) {
          if (0 === Zr.volume && 0 === Zr.target && !Zr.sound) continue;
          Zr.target > 0 && !Zr.sound && (Zr.sound = this.api.playSound(this.localPlayerId, Qo, 0, Zr.rate, void 0, !0));
          const rr = (Zr.target > Zr.volume ? 3 : 1.2) * xr;
          var Vr;
          if (Zr.volume = Zr.target > Zr.volume ? Math.min(Zr.target, Zr.volume + rr) : Math.max(Zr.target, Zr.volume - rr), Zr.volume <= 0 && 0 === Zr.target) this.silence(Zr);
          else null === (Vr = Zr.sound) || void 0 === Vr || Vr.setRelativeVolume(Zr.volume)
        }
      }
      dispose() {
        for (const rr of this.timers) window.clearTimeout(rr);
        this.timers.clear();
        for (const rr of this.layers) rr.target = 0, this.silence(rr)
      }
      silence(rr) {
        var Wr;
        null === (Wr = rr.sound) || void 0 === Wr || Wr.stop(), rr.sound = null, rr.volume = 0
      }
      stopLater(rr) {
        const Wr = rr.sound,
          or = window.setTimeout((() => {
            this.timers.delete(or), rr.sound === Wr && 0 === rr.target && this.silence(rr)
          }), rr.volume / 1.2 * 1e3 + 150);
        this.timers.add(or)
      }
      ahead() {
        const [rr, Wr, or] = this.camera, [mr, xr, Vr] = this.look;
        return [rr + 1.8 * mr, Wr + 1.8 * xr - .35, or + 1.8 * Vr]
      }
      later(rr, Wr) {
        const or = window.setTimeout((() => {
          this.timers.delete(or), Wr()
        }), rr);
        this.timers.add(or)
      }
      play(rr) {
        for (const [Wr, or, mr] of rr) 0 === Wr ? this.api.playSound(this.localPlayerId, Uo, or, mr) : this.later(Wr, (() => {
          this.api.playSound(this.localPlayerId, Uo, or, mr)
        }))
      }
      burst(rr) {
        for (const Wr of rr) this.api.playParticleEffect(Ao(Wr, this.particleShare))
      }
    }
    class wo {
      constructor(rr) {
        this.api = rr, this.wait = null
      }
      Tn(rr) {
        const Wr = performance.now();
        this.wait = {
          min: rr.santaFlyoverMin,
          max: rr.santaFlyoverMax,
          start: rr.santaFlyoverStart,
          until: Wr + rr.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: Wr
        }
      }
      frame(rr) {
        const Wr = this.wait;
        if (!Wr) return;
        const or = performance.now(),
          mr = or - Wr.lastFrameAt;
        Wr.lastFrameAt = or, or > Wr.until ? this.wait = null : null !== Wr.loadedAt ? (Wr.settledFrames = mr <= 60 ? Wr.settledFrames + 1 : 0, Wr.settledFrames >= 6 && or - Wr.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : rr && this.isLoaded(Wr, rr) && (Wr.loadedAt = or)
      }
      isLoaded(rr, Wr) {
        let {
          min: or,
          max: mr,
          start: xr
        } = rr;
        if (Wr[0] < or[0] || Wr[0] > mr[0] || Wr[2] < or[2] || Wr[2] > mr[2]) return !1;
        const Vr = Pr.c.Gn,
          Zr = rr => rr.map((rr => Math.floor(rr / Vr))),
          dr = [Zr(Wr), Zr(xr)],
          [Rr, gr] = [Zr(or), Zr(mr)];
        for (let Xr = Rr[0]; Xr <= gr[0]; Xr++)
          for (let rr = Rr[1]; rr <= gr[1]; rr++)
            for (let Wr = Rr[2]; Wr <= gr[2]; Wr++) {
              if (dr.some((or => {
                  let [mr, xr, Vr] = or;
                  return (Xr - mr) ** 2 + (rr - xr) ** 2 + (Wr - Vr) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(Xr * Vr, rr * Vr, Wr * Vr)) return !1
            }
        return !0
      }
    }
    var Oo = or(1443);
    class ko {
      constructor(rr) {
        this.api = rr, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.Cn()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.Cn()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.Cn()
      }
      resend() {
        this.sent = null, this.Cn()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      Cn() {
        var rr, Wr, or;
        const mr = (0, Oo.Y)().gameRender(),
          xr = null !== (rr = null === mr || void 0 === mr ? void 0 : mr.backing) && void 0 !== rr ? rr : null === mr || void 0 === mr ? void 0 : mr.canvas,
          Vr = null !== (Wr = null === xr || void 0 === xr ? void 0 : xr.width) && void 0 !== Wr ? Wr : 0,
          Zr = null !== (or = null === xr || void 0 === xr ? void 0 : xr.height) && void 0 !== or ? or : 0;
        if (Vr <= 0 || Zr <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const dr = window.innerWidth / window.innerHeight,
          Rr = function(rr, Wr) {
            const or = Math.max(rr, Wr);
            return or < 1400 ? Math.pow(1400 / or, .45) : 1
          }(Vr, Zr),
          gr = this.sent;
        if (gr && Math.abs(dr / gr.aspect - 1) < .02 && Math.abs(Rr / gr.tagScale - 1) < .02) return;
        this.sent = {
          aspect: dr,
          tagScale: Rr
        };
        const Xr = {
          santaViewAspect: dr,
          santaTagScale: Rr
        };
        this.api.sendMessageToServer("secretSantaView", Xr)
      }
    }
    var ho = or(64402),
      co = or(64410),
      bo = or(40341);
    const Go = [{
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
      to = (0, xr.memo)((function() {
        const {
          t: rr
        } = (0, nr.v)();
        return (0, Mr.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [Go.map((Wr => {
            let {
              icon: or,
              title: mr,
              line: xr,
              points: Vr
            } = Wr;
            return (0, Mr.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, Mr.jsx)("span", {
                className: "SecretSantaIntroBadge",
                children: (0, Mr.jsx)(ur.e, {
                  name: or
                })
              }), (0, Mr.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, Mr.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: rr(mr)
                }), (0, Mr.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: rr(xr, {
                    points: Vr
                  })
                })]
              })]
            }, mr)
          })), (0, Mr.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, Mr.jsx)(ur.e, {
              name: "coins",
              fixedWidth: !0
            }), (0, Mr.jsx)("span", {
              children: rr("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      eo = "secretSantaIntroShown";
    class Io {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = rr => {
          this.element = rr, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(rr) {
        this.armedUntil = performance.now() + rr + 3e3
      }
      close() {
        const rr = performance.now();
        this.closable(rr) && this.fadeOut(rr, 1)
      }
      frame(rr) {
        const Wr = performance.now(),
          or = this.snowAlpha(Wr);
        if ("off" === this.stage) {
          if (!(or >= 1 && (!rr || Wr < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", Wr)
        }
        const mr = Math.min(1, (Wr - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (or >= 1) return void this.draw(mr);
          if (!(Wr < this.armedUntil)) return or > 0 ? void this.draw(mr * or) : (this.setStage("off", Wr), void this.draw(0));
          this.armedUntil = 0, this.startIntro(Wr, mr)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(Wr)), this.snowCleared ||= or <= 0, !(Wr >= this.introUntil || this.snowCleared && or > 0)) return void this.draw(mr);
          this.fadeOut(Wr, this.drawn)
        }
        const xr = this.outFrom * (1 - (Wr - this.stageAt) / 200);
        xr <= 0 && this.setStage("off", Wr), this.draw(Math.max(0, xr))
      }
      closable(rr) {
        return "intro" === this.stage && rr - this.stageAt >= 1e3
      }
      setStage(rr, Wr) {
        this.stage = rr, this.stageAt = Wr, this.drawClosable(!1)
      }
      startIntro(rr, Wr) {
        const or = this.introCount();
        Xr.g.setItem(eo, or + 1), this.introUntil = rr + (or < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", rr), this.stageAt = rr - 300 * Wr
      }
      fadeOut(rr, Wr) {
        this.outFrom = Math.max(0, Wr), this.setStage("out", rr)
      }
      introCount() {
        var rr;
        return null !== (rr = Xr.g.getItem(eo)) && void 0 !== rr ? rr : 0
      }
      snowAlpha(rr) {
        var Wr, or, mr, xr;
        (null === (Wr = this.fade) || void 0 === Wr || !Wr.isConnected) && rr - this.fadeLookedAt >= 250 && (this.fadeLookedAt = rr, this.fade = document.querySelector(`[${bo.e}]`));
        const Vr = null === (or = this.fade) || void 0 === or ? void 0 : or.style;
        if (!Vr || "none" === Vr.display) return 0;
        const Zr = null !== (mr = null === (xr = Vr.backgroundColor.match(/\d+/g)) || void 0 === xr ? void 0 : xr.slice(0, 3).map(Number)) && void 0 !== mr ? mr : [];
        return 3 === Zr.length && Zr.every((rr => rr >= 200)) && Number(Vr.opacity) || 0
      }
      draw(rr) {
        const Wr = Math.round(100 * rr) / 100;
        this.element && Wr !== this.drawn && (this.drawn = Wr, this.element.style.opacity = String(Wr), this.element.style.display = Wr > 0 ? "flex" : "none")
      }
      drawClosable(rr) {
        this.element && rr !== this.drawnClosable && (this.drawnClosable = rr, this.element.classList.toggle("Closable", rr))
      }
    }
    const vo = (0, xr.memo)((function(rr) {
        let {
          controller: Wr
        } = rr;
        const {
          t: or
        } = (0, nr.v)(), {
          isTouchScreen: mr
        } = (0, Rr.s)(["isTouchScreen"]), Vr = (0, gr.v)();
        return (0, xr.useEffect)((() => {
          const rr = () => {
            Wr.close()
          };
          return window.addEventListener("pointerdown", rr, !0), () => {
            window.removeEventListener("pointerdown", rr, !0)
          }
        }), [Wr]), (0, Mr.jsx)("div", {
          ref: Wr.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, Mr.jsxs)("div", {
            className: "SecretSantaSnowTitleCard",
            children: [(0, Mr.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, Mr.jsx)(ur.e, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), or("secretSantaHud:titleName")]
            }), (0, Mr.jsx)(to, {}), !Vr && (0, Mr.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, Mr.jsx)(ur.e, {
                name: mr ? "hand-back-point-up" : "computer-mouse"
              }), or(mr ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      Mo = "SecretSantaMode";

    function Jo(rr) {
      document.body.classList.toggle("SecretSantaPodium", rr)
    }
    const qo = function(rr, Wr, or, mr) {
      let {
        localPlayerId: Zr
      } = mr;
      const dr = new Ir((() => {
          var rr;
          null === (rr = Sr) || void 0 === rr || rr.wrapStarted()
        })),
        Rr = new Io,
        gr = [0, 0, 0];
      let Xr = null,
        nr = null,
        Sr = null,
        Er = null,
        Br = null,
        Nr = null,
        Ur = null,
        zr = null;
      const Dr = rr => {
          Xr && null !== rr && rr !== Zr && !zr && (zr = {
            target: rr,
            at: performance.now(),
            first: null
          })
        },
        pr = (rr, Wr) => {
          zr = null, dr.pressGift(rr.at, Wr)
        },
        Kr = (rr, Wr, or) => {
          const mr = [0, 0, 0];
          or && rr.readDrawnPosition(Wr.target, mr) ? Wr.first ? pr(Wr, function(rr, Wr, or, mr) {
            const xr = or[0] - rr[0],
              Vr = or[1] - rr[1],
              Zr = or[2] - rr[2],
              dr = Math.hypot(xr, Vr, Zr);
            return 0 === dr || mr <= 0 ? {
              QS: dr,
              awaySpeed: 0
            } : {
              QS: dr,
              awaySpeed: (xr * (or[0] - Wr[0]) + Vr * (or[1] - Wr[1]) + Zr * (or[2] - Wr[2])) / dr / mr
            }
          }(or, Wr.first.pos, mr, (performance.now() - Wr.first.at) / 1e3)) : Wr.first = {
            pos: mr,
            at: performance.now()
          } : pr(Wr, null)
        };
      return {
        onCreate: rr => {
          Xr = rr, document.body.classList.add(Mo), Sr = new fo(rr, Zr), Er = new ho.b(rr, co.d), Br = new wo(rr), Nr = new ko(rr);
          const Wr = new oW(rr, (Wr => {
            const or = {
              santaGiveTarget: Wr
            };
            rr.sendMessageToServer("secretSantaGive", or), Dr(Wr)
          }));
          Ur = Wr, nr = (0, Vr.P)((0, xr.createElement)(xr.Fragment, null, (0, xr.createElement)(TW, {
            controller: dr
          }), (0, xr.createElement)(yr, {
            controller: dr,
            aim: Wr
          }), (0, xr.createElement)(qr, {
            controller: dr
          }), (0, xr.createElement)(vo, {
            controller: Rr
          })))
        },
        onClose: () => {
          var rr, Wr, or, mr, xr;
          document.body.classList.remove(Mo), Jo(!1), null === (rr = nr) || void 0 === rr || rr(), nr = null, dr.dispose(), null === (Wr = Sr) || void 0 === Wr || Wr.dispose(), Sr = null, null === (or = Er) || void 0 === or || or.dispose(), Er = null, Br = null, null === (mr = Nr) || void 0 === mr || mr.dispose(), Nr = null, null === (xr = Ur) || void 0 === xr || xr.dispose(), Ur = null, Xr = null
        },
        onPlayerAltAction: (rr, Wr, or, mr, xr, Vr) => {
          Dr(Vr)
        },
        onPlayerAttackEntity: (rr, Wr) => {
          Dr(Wr)
        },
        onAfterRender: (rr, Wr) => {
          var or, mr, xr, Vr, nr;
          const Nr = null !== (or = Xr) && void 0 !== or && or.readDrawnPosition(Zr, gr) ? gr : null;
          zr && Xr && Kr(Xr, zr, Nr), null === (mr = Ur) || void 0 === mr || mr.frame(Wr, Nr, dr.getView().naughtyEndsAt > performance.now()), dr.frame(Wr.cameraHeading, Nr), null === (xr = Sr) || void 0 === xr || xr.frame(Wr), null === (Vr = Er) || void 0 === Vr || Vr.onAfterRender(Wr.cameraPosition), null === (nr = Br) || void 0 === nr || nr.frame(Nr), Rr.frame(dr.getView().shown)
        },
        onReceivedMessageFromServer: (rr, Wr) => {
          var or;
          if ("secretSantaHint" === rr) dr.receiveHint(Wr), null === (or = Sr) || void 0 === or || or.receiveHint(Wr);
          else if ("secretSantaStatus" === rr) {
            var mr;
            dr.receiveStatus(Wr), null === (mr = Sr) || void 0 === mr || mr.receiveStatus(Wr)
          } else if ("secretSantaWrap" === rr) {
            zr && pr(zr, null);
            const {
              santaWrapMs: rr,
              santaWrapDone: or
            } = Wr;
            dr.receiveWrap(rr, or)
          } else if ("secretSantaMarket" === rr) {
            var xr;
            null === (xr = Sr) || void 0 === xr || xr.reset(), dr.receiveMarket(Wr)
          } else if ("secretSantaBells" === rr) {
            var Vr;
            const {
              santaBellsLevel: rr
            } = Wr;
            dr.receiveBells(rr), null === (Vr = Sr) || void 0 === Vr || Vr.setBells(rr)
          } else if ("secretSantaFx" === rr) {
            var Zr;
            const rr = Wr;
            "toTunnel" === rr.santaFxKind && dr.snowBlink(), null === (Zr = Sr) || void 0 === Zr || Zr.receiveFx(rr)
          } else if ("secretSantaTip" === rr) dr.tips.Tn(Wr.santaTipMoment);
          else if ("secretSantaFlyover" === rr) {
            var gr, nr;
            if (null === (gr = Br) || void 0 === gr || gr.Tn(Wr), Rr.receiveFlyover(Wr.santaFlyoverWaitMs), Rr.isFirstMatches()) null === (nr = Xr) || void 0 === nr || nr.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === rr) {
            const {
              santaPodiumShown: rr
            } = Wr;
            var Er;
            if (Jo(rr), !rr) null === (Er = Nr) || void 0 === Er || Er.resend()
          }
        }
      }
    }
  },
  64534: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr,
      d: () => xr
    });
    var mr = or(423);
    const xr = (0, mr.Ib)([0, 0, -1]),
      Vr = [{
        name: "S",
        bearing: (0, mr.Ib)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, mr.Ib)([-1, 0, 0])
      }, {
        name: "N",
        bearing: xr
      }, {
        name: "W",
        bearing: (0, mr.Ib)([1, 0, 0])
      }]
  },
  64542: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => xr,
      e: () => Vr
    });
    var mr = or(64534);

    function xr(rr, Wr, or) {
      return [100 * (or.mapMaxX - rr) / (or.mapMaxX - or.mapMinX), 100 * (Wr - or.mapMinZ) / (or.mapMaxZ - or.mapMinZ)]
    }

    function Vr(rr, Wr, or, Vr) {
      const [Zr, dr] = xr(rr, Wr, Vr), Rr = mr.d - or;
      return {
        rotation: Rr,
        transform: `rotate(${Rr}rad) translate(-${Zr}%, -${dr}%)`
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);