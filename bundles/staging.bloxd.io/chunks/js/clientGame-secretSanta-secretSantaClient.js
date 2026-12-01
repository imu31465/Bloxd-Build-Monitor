export const id = 29;
export const ids = [29];
export const modules = {
  38839: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => er,
      g: () => Zr,
      j: () => yr,
      l: () => Nr
    });
    var pr = tr(35935),
      sr = tr(3672),
      Kr = tr(3677),
      Cr = tr(10141),
      br = tr(1669),
      kr = tr(72),
      Sr = tr(88),
      Rr = tr(1423);

    function Nr() {
      var rr;
      return (0, br.g)(sr.g, (0, sr.A)()), (0, Rr.jsx)(Rr.Fragment, {
        children: null === (rr = (0, sr.A)()) || void 0 === rr ? void 0 : rr.content
      })
    }

    function yr(rr) {
      var Lr;
      let {
        show: tr
      } = rr;
      (0, br.g)(sr.g, (0, sr.A)());
      const Sr = null === (Lr = (0, sr.A)()) || void 0 === Lr ? void 0 : Lr.menu;
      return (0, kr.useEffect)((() => {
        var rr;
        tr || (null === Sr || void 0 === Sr || null === (rr = Sr.onClose) || void 0 === rr || rr.call(Sr), (0, Kr.u)())
      }), [tr, Sr]), (0, kr.useEffect)((() => tr ? (0, Cr.d)(Kr.x, Kr.h) : void 0), [tr]), (0, Rr.jsx)(pr.c, {
        showing: tr,
        globallyUniqueKey: "clientGameMenu",
        children: null === Sr || void 0 === Sr ? void 0 : Sr.content
      })
    }
    const qr = new Map,
      Br = new Set;

    function ar(rr, Lr) {
      Lr ? qr.set(rr, Lr) : qr.delete(rr);
      for (const tr of Br) tr()
    }

    function er(rr) {
      let {
        placement: Lr = "bottom"
      } = rr;
      const tr = (0, kr.useRef)(null);
      return (0, kr.useLayoutEffect)((() => {
        const rr = tr.current;
        return ar(Lr, rr), () => {
          qr.get(Lr) === rr && ar(Lr, null)
        }
      }), [Lr]), (0, Rr.jsx)("div", {
        ref: tr,
        id: `clientGameHud-${Lr}`,
        style: {
          display: "contents"
        }
      })
    }

    function Zr(rr) {
      let {
        children: Lr,
        placement: tr = "bottom"
      } = rr;
      const [pr, sr] = (0, kr.useState)((() => {
        var rr;
        return null !== (rr = qr.get(tr)) && void 0 !== rr ? rr : null
      }));
      return (0, kr.useEffect)((() => {
        const rr = () => {
          var rr;
          sr(null !== (rr = qr.get(tr)) && void 0 !== rr ? rr : null)
        };
        return Br.add(rr), rr(), () => {
          Br.delete(rr)
        }
      }), [tr]), pr ? (0, Sr.createPortal)(Lr, pr) : null
    }
  },
  38727: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Er,
      d: () => fr,
      e: () => ur,
      i: () => cr,
      j: () => lr
    });
    var pr = tr(72),
      sr = tr(1218),
      Kr = tr.n(sr),
      Cr = tr(4643),
      br = tr(375),
      kr = tr(3644),
      Sr = tr(5024),
      Rr = tr(33),
      Nr = tr(2266),
      yr = tr(50),
      qr = tr(2282),
      Br = tr(26),
      ar = tr(2299),
      er = tr(1622),
      Zr = tr(10244),
      vr = tr(2330),
      wr = tr(1317),
      xr = tr(38735),
      jr = tr(1423);
    const gr = 7e3;

    function cr() {
      const {
        loadingOverlayVisible: rr,
        openInGameMenuName: Lr,
        openEverythingMenuName: tr
      } = (0, Br.q)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]), pr = (0, Sr.d)();
      return rr || null !== Lr || null !== tr || pr
    }

    function lr(rr, Lr, tr) {
      const sr = (0, pr.useRef)(tr);
      sr.current = tr;
      const Kr = (0, pr.useRef)({
        card: rr,
        ms: 0
      });
      (0, pr.useEffect)((() => {
        if (Lr || null === rr) return;
        Kr.current.card !== rr && (Kr.current = {
          card: rr,
          ms: 0
        });
        const tr = Kr.current,
          pr = performance.now(),
          Cr = setTimeout((() => {
            sr.current()
          }), gr - tr.ms);
        return () => {
          clearTimeout(Cr), tr.ms += performance.now() - pr
        }
      }), [Lr, rr])
    }
    const fr = (0, pr.memo)((function() {
      const {
        isTouchScreen: rr
      } = (0, Br.q)(["isTouchScreen"]), Lr = (0, er.v)();
      (0, Cr.d)();
      const tr = (0, kr.g)("showBasicMovementControls"),
        [sr, Sr] = (0, pr.useState)("movement"),
        Nr = "movement" === sr,
        qr = Lr && !1 !== tr;
      (0, pr.useEffect)((() => {
        "padActions" !== sr || qr || Sr("done")
      }), [sr, qr]);
      const ar = cr();
      lr("done" === sr ? null : sr, ar, (() => {
        Sr("movement" === sr && (0, er.j)() ? "padActions" : "done")
      }));
      const Zr = yr.h.getItem(br.Fb) > 2,
        vr = (!rr || Lr) && Nr && !1 !== tr,
        wr = "padActions" === sr && qr,
        gr = (0, pr.useRef)(null);
      (0, xr.f)(!Zr && !ar && vr, gr), (0, xr.f)(!Zr && !ar && wr);
      const fr = !Zr && vr;
      return (0, pr.useEffect)((() => {
        fr && !ar && Rr.l.qN("controlsTutorialShown", "movement")
      }), [fr, ar]), Zr ? (0, jr.jsx)(Yr, {
        showingMovementControls: !1
      }) : (0, jr.jsxs)(jr.Fragment, {
        children: [vr ? (0, jr.jsxs)("div", {
          ref: gr,
          className: Kr()("ControlsTutorialDiv", {
            Covered: ar
          }),
          children: [(0, jr.jsx)(ur, {}), (0, jr.jsx)(Er, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, jr.jsx)(Er, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, wr && (0, jr.jsx)(Hr, {
          covered: ar
        }), (0, jr.jsx)(Yr, {
          showingMovementControls: "done" !== sr
        })]
      })
    }));

    function ur() {
      const rr = (0, er.v)();
      return (0, jr.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, jr.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), rr && (0, jr.jsx)(ar.d, {
          noaAction: "forward"
        }), !rr && (0, jr.jsxs)(jr.Fragment, {
          children: [(0, jr.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, jr.jsx)(ar.d, {
              noaAction: "forward"
            })
          }), (0, jr.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, jr.jsx)(ar.d, {
              noaAction: "left"
            }), (0, jr.jsx)(ar.d, {
              noaAction: "backward"
            }), (0, jr.jsx)(ar.d, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function Hr(rr) {
      let {
        covered: Lr
      } = rr;
      const {
        t: tr
      } = (0, wr.z)(), pr = (0, kr.g)("useInventory");
      return (0, jr.jsxs)("div", {
        className: Kr()("ControlsTutorialDiv", {
          Covered: Lr
        }),
        children: [(0, jr.jsx)(Er, {
          header: tr("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, jr.jsx)(Er, {
          header: tr("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== pr && (0, jr.jsx)(Er, {
          header: tr("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, jr.jsx)(Er, {
          header: tr("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function Er(rr) {
      let {
        header: Lr,
        noaAction: tr
      } = rr;
      return (0, jr.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, jr.jsx)("div", {
          className: "KeyHeader",
          children: Lr
        }), (0, jr.jsx)(ar.d, {
          noaAction: tr
        })]
      })
    }

    function Yr(rr) {
      let {
        showingMovementControls: Lr
      } = rr;
      const {
        isTouchScreen: tr
      } = (0, Br.q)(["isTouchScreen"]), sr = (0, er.v)(), Kr = (0, vr.c)("OpenShop"), [Cr, br] = (0, pr.useState)(!1), Sr = `SeenShopControls|${(0,qr.g)("connectedGame",(rr=>rr.gameNameWithVariation))}`, ar = () => (!(0, er.j)() || null !== (0, Zr.c)("OpenShop")) && !yr.h.getItem(Sr) && Nr.e.get("shopInfo") && !Lr, wr = () => (br(!0), yr.h.setItem(Sr, !0), (0, er.j)() || Rr.l.qN("showShopTouchTutorial"), setTimeout((() => {
        br(!1)
      }), 7e3));
      (0, pr.useEffect)((() => {
        let rr;
        const Lr = Rr.l.subscribe("showShopTutorial", (() => {
          ar() && (rr = wr())
        }));
        return () => {
          clearTimeout(rr), Rr.l.unsubscribe(Lr)
        }
      }), [Lr]);
      const xr = (0, pr.useRef)();
      return (0, kr.f)("currencyAmounts", (rr => {
        if (ar()) {
          let tr = !1;
          const pr = Nr.e.get("shopInfo");
          for (const sr in pr) {
            for (const Kr in pr[sr].items) {
              var Lr;
              const Cr = pr[sr].items[Kr];
              if (void 0 !== Cr.currency && rr[Cr.currency] && Cr.cost <= rr[Cr.currency].amount && (null === (Lr = Cr.hidden) || void 0 === Lr || !Lr)) {
                tr = !0;
                break
              }
            }
            if (tr) break
          }
          tr && (xr.current = wr())
        }
      })), (0, pr.useEffect)((() => () => {
        clearTimeout(xr.current)
      }), [Lr]), !Cr || sr && !Kr ? null : (0, jr.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: tr && !sr ? null : (0, jr.jsx)(Er, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  35935: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr
    });
    var pr = tr(5678),
      sr = tr(5684);

    function Kr(rr) {
      let {
        children: Lr,
        showing: tr,
        globallyUniqueKey: Kr,
        alwaysMountChildren: Cr = !1,
        doGameplayStartStopOnShow: br = !0,
        keepsMovement: kr = !1
      } = rr;
      return (0, sr.d)(!0, tr, Kr, kr), (0, pr.c)(br, tr), tr || Cr ? Lr : null
    }
  },
  38735: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => kr,
      f: () => br,
      j: () => Sr
    });
    var pr = tr(72);
    const sr = new Set,
      Kr = new Set;

    function Cr() {
      for (const rr of Kr) rr()
    }

    function br(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, pr.useEffect)((() => rr ? function() {
        const rr = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return sr.add(rr), Cr(), () => {
          sr.delete(rr) && Cr()
        }
      }(Lr) : void 0), [rr, Lr]), (0, pr.useEffect)((() => {
        rr && Cr()
      }), [rr, tr])
    }

    function kr() {
      const rr = [];
      for (const {
          element: tr
        }
        of sr) {
        var Lr;
        if (null === tr) return {
          anywhere: !0,
          boxes: []
        };
        const pr = null === (Lr = tr.current) || void 0 === Lr ? void 0 : Lr.getBoundingClientRect();
        pr && pr.width > 0 && rr.push(pr)
      }
      return {
        anywhere: !1,
        boxes: rr
      }
    }

    function Sr(rr) {
      return Kr.add(rr), () => {
        Kr.delete(rr)
      }
    }
  },
  36100: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => kr,
      g: () => Sr,
      i: () => Rr,
      k: () => Nr,
      o: () => ar
    });
    var pr = tr(72),
      sr = tr(4643),
      Kr = tr(2441),
      Cr = tr(3754),
      br = tr(33);
    const kr = 8,
      Sr = "InGameHeaderContainer",
      Rr = "TopRightElements";

    function Nr(rr) {
      const [Lr] = (0, sr.d)(), [tr, Cr] = (0, pr.useState)(!1);
      return (0, pr.useLayoutEffect)((() => {
        if (!rr) return;
        const Lr = document.querySelector(`.${Sr}`),
          tr = document.querySelector(`.${Rr}`),
          pr = () => {
            const pr = rr.getBoundingClientRect(),
              sr = Lr ? Lr.getBoundingClientRect().right : 0,
              Kr = tr ? tr.getBoundingClientRect().left : window.innerWidth,
              br = pr.left < sr + kr,
              Sr = pr.right > Kr - kr;
            Cr(br || Sr)
          };
        pr();
        const sr = new ResizeObserver(pr);
        return sr.observe(rr), Lr && sr.observe(Lr), tr && sr.observe(tr), () => {
          sr.disconnect()
        }
      }), [rr, Lr]), (0, Kr.f)(rr, {
        placement: tr
      }), tr
    }
    const yr = `.InGameUi .${Sr}`,
      qr = [yr, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Br = 1e3;

    function ar(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr,
        tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [sr, Sr] = (0, pr.useState)(null);
      return (0, pr.useLayoutEffect)((() => {
        if (!rr) return;
        const pr = new ResizeObserver((() => {
          Kr()
        }));
        pr.observe(rr), Lr && Lr !== rr && pr.observe(Lr);
        let sr = [];

        function Kr() {
          var Kr, Cr, br;
          const Rr = rr.getBoundingClientRect(),
            Nr = function() {
              const rr = qr.map((rr => document.querySelector(rr))).filter((rr => null !== rr));
              for (const Lr of rr) sr.includes(Lr) || pr.observe(Lr);
              for (const Lr of sr) rr.includes(Lr) || pr.unobserve(Lr);
              return sr = rr, rr
            }(),
            Br = Nr.filter((rr => {
              const Lr = rr.getBoundingClientRect();
              return Lr.width > 0 && Lr.height > 0 && Rr.left < Lr.right + kr && Rr.right > Lr.left - kr
            }));
          if (0 === Br.length && !tr) return void Sr(null);
          const ar = Nr.find((rr => rr.matches(yr))),
            er = Math.max(null !== (Kr = null === ar || void 0 === ar ? void 0 : ar.getBoundingClientRect().bottom) && void 0 !== Kr ? Kr : 0, ...Br.map((rr => rr.getBoundingClientRect().bottom))),
            Zr = null !== (Cr = null === Lr || void 0 === Lr || null === (br = Lr.offsetParent) || void 0 === br ? void 0 : br.getBoundingClientRect().top) && void 0 !== Cr ? Cr : 0;
          Sr(Math.ceil(er + kr / 2) - Math.round(Zr))
        }
        const Rr = setInterval(Kr, Br);
        Kr(), window.addEventListener("resize", Kr);
        const Nr = (0, br.o)(Cr.g, Kr);
        return () => {
          pr.disconnect(), clearInterval(Rr), window.removeEventListener("resize", Kr), Nr()
        }
      }), [rr, Lr, tr]), (0, Kr.f)(rr, {
        placement: sr
      }), sr
    }
  },
  38865: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr,
      e: () => sr,
      h: () => Kr
    });
    var pr = tr(72);

    function sr(rr) {
      return br(rr, kr)
    }

    function Kr(rr) {
      return br(rr, Sr)
    }

    function Cr(rr) {
      return `${Math.floor(rr/60)}:${String(rr%60).padStart(2,"0")}`
    }

    function br(rr, Lr) {
      const [, tr] = (0, pr.useState)(null);
      return (0, pr.useEffect)((() => {
        if (0 === rr) return;
        const pr = window.setInterval((() => {
          const pr = Lr(rr);
          tr((Lr => (null === Lr || void 0 === Lr ? void 0 : Lr.endsAt) === rr && Lr.value === pr ? Lr : {
            endsAt: rr,
            value: pr
          }))
        }), 250);
        return () => {
          window.clearInterval(pr)
        }
      }), [rr, Lr]), Lr(rr)
    }

    function kr(rr) {
      return (rr - performance.now()) / 1e3
    }

    function Sr(rr) {
      return Math.max(0, Math.ceil(kr(rr)))
    }
  },
  10244: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => br,
      f: () => Sr,
      i: () => Nr,
      m: () => Rr,
      q: () => kr,
      r: () => qr
    });
    var pr = tr(33),
      sr = tr(2339),
      Kr = tr(1638),
      Cr = tr(1622);
    const br = rr => {
        var Lr, tr;
        return (0, Cr.j)() && null !== (Lr = null === (tr = (0, Kr.f)()) || void 0 === tr ? void 0 : tr.getGlyphForNoaAction(rr)) && void 0 !== Lr ? Lr : null
      },
      kr = "controllerGlyph:",
      Sr = rr => {
        var Lr, tr;
        return null !== (Lr = null === (tr = (0, Kr.f)()) || void 0 === tr ? void 0 : tr.getPadGlyphIconName(rr)) && void 0 !== Lr ? Lr : `${kr}xbox/${rr}`
      },
      Rr = rr => rr.startsWith(kr),
      Nr = rr => {
        var Lr, tr;
        return Rr(rr) && null !== (Lr = null === (tr = (0, Kr.f)()) || void 0 === tr ? void 0 : tr.getPadGlyphIconUrl(rr)) && void 0 !== Lr ? Lr : null
      },
      yr = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", Cr.c, sr.d, sr.c],
      qr = rr => {
        const Lr = yr.map((Lr => pr.l.subscribe(Lr, rr)));
        return () => {
          for (const rr of Lr) pr.l.unsubscribe(rr)
        }
      }
  },
  10141: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr,
      d: () => sr
    });
    let pr = null;
    const sr = function(rr) {
        const Lr = {
          cycle: rr,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return pr = Lr, () => {
          pr === Lr && (pr = null)
        }
      },
      Kr = () => {
        var rr;
        return null !== (rr = pr) && void 0 !== rr && rr.canCycle() ? pr.cycle : null
      }
  },
  40872: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr
    });
    const pr = 4,
      sr = 12e3,
      Kr = 1e3;
    class Cr {
      constructor() {
        let {
          limit: rr = pr,
          windowMs: Lr = sr,
          spacingMs: tr = Kr,
          now: Cr = Date.now
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = rr, this.windowMs = Lr, this.spacingMs = tr, this.now = Cr
      }
      isPacing() {
        return !this.canSendPriority() || this.isPriorityWaiting()
      }
      canSendPriority() {
        return this.prune(), this.sent.length < this.limit && this.now() - this.lastSentAt >= this.spacingMs
      }
      tryStart() {
        for (const rr of this.priority) rr.flush();
        return !this.isPacing() && (this.start(), !0)
      }
      start() {
        this.prune();
        const rr = this.now();
        this.sent.push(rr), this.lastSentAt = rr, this.schedule(), this.notify()
      }
      addPriority(rr) {
        return this.priority.add(rr), () => {
          this.priority.delete(rr)
        }
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      dispose() {
        this.clearTimer(), this.sent = [], this.listeners.clear(), this.priority.clear()
      }
      isPriorityWaiting() {
        for (const rr of this.priority)
          if (rr.waiting()) return !0;
        return !1
      }
      prune() {
        const rr = this.now() - this.windowMs;
        for (; this.sent.length > 0 && this.sent[0] <= rr;) this.sent.shift()
      }
      schedule() {
        this.clearTimer();
        const rr = this.now(),
          Lr = this.lastSentAt + this.spacingMs,
          tr = Math.min(Lr > rr ? Lr : 1 / 0, this.sent.length > 0 ? this.sent[0] + this.windowMs : 1 / 0);
        tr !== 1 / 0 && (this.timer = setTimeout((() => {
          this.timer = null, this.prune(), this.schedule(), this.notify()
        }), Math.max(0, tr - rr)))
      }
      notify() {
        for (const rr of this.listeners) rr()
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
  },
  42112: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => Jt
    });
    var pr = tr(192);
    const sr = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var Kr = tr(72),
      Cr = tr(3672),
      br = tr(1218),
      kr = tr.n(br),
      Sr = tr(26),
      Rr = tr(1622),
      Nr = tr(50),
      yr = tr(1317),
      qr = tr(38727),
      Br = tr(1669),
      ar = tr(33);
    var er = tr(40813),
      Zr = tr(40806);
    const vr = 2 * Math.PI * 17;

    function wr(rr, Lr, tr) {
      const {
        santaMarketMinX: pr,
        santaMarketMinZ: sr,
        santaMarketSize: Kr
      } = rr;
      return (0, Zr.b)(Lr, tr, {
        mapMinX: pr,
        mapMaxX: pr + Kr,
        mapMinZ: sr,
        mapMaxZ: sr + Kr
      })
    }

    function xr(rr, Lr, tr) {
      return function(rr, Lr, tr, pr, sr) {
        const Kr = tr / 3,
          Cr = rr => Math.min(2, Math.max(0, Math.floor(rr / Kr)));
        return 3 * Cr(sr - Lr) + 2 - Cr(pr - rr)
      }(rr.santaMarketMinX, rr.santaMarketMinZ, rr.santaMarketSize, Lr, tr)
    }
    const jr = "secretSantaDistrictEntered",
      gr = "data-here";
    class cr {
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
      update(rr, Lr, tr, pr, sr) {
        const Kr = performance.now(),
          Cr = 100 / rr.santaMarketSize,
          br = 4 + .008 * Math.min(1e3, Kr - this.lastAt),
          kr = Math.hypot(Lr - this.lastLeft, tr - this.lastTop) > br * Cr;
        this.lastLeft = Lr, this.lastTop = tr, this.lastAt = Kr;
        const Sr = kr ? -1 : this.here,
          Rr = function(rr, Lr, tr, pr, sr) {
            if (rr >= 0) {
              const Lr = 100 / 3,
                Kr = rr % 3 * Lr,
                Cr = Math.floor(rr / 3) * Lr;
              if (tr >= Kr - sr && tr <= Kr + Lr + sr && pr >= Cr - sr && pr <= Cr + Lr + sr) return rr
            }
            return Lr
          }(Sr, pr, Lr, tr, 1.5 * Cr);
        if (Rr !== this.here) {
          var Nr, yr;
          this.here = Rr;
          const Lr = rr.santaMarketDistricts[Rr];
          Sr >= 0 && Kr - (null !== (Nr = this.bannerAt[Rr]) && void 0 !== Nr ? Nr : -1 / 0) >= 8e3 ? (this.bannerAt[Rr] = Kr, this.bannerSeq++, this.setBanner({
            key: Lr,
            seq: this.bannerSeq,
            at: Kr
          })) : (null === (yr = this.getBanner()) || void 0 === yr ? void 0 : yr.key) !== Lr && this.setBanner(null)
        }
        var qr, Br;
        this.here !== this.drawnHere && (null === (qr = this.drawnCell) || void 0 === qr || qr.removeAttribute(gr), this.drawnCell = sr.querySelector(`[data-district="${this.here}"]`), null === (Br = this.drawnCell) || void 0 === Br || Br.setAttribute(gr, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(rr) {
        null === rr && null === this.banner || (this.banner = rr, ar.l.qN(jr, rr))
      }
    }
    const lr = {
        blend: "person-walking",
        clues: "magnifying-glass",
        bells: "bells",
        tree: "tree-christmas",
        coal: "coins",
        caught: "eyes",
        coaled: "user-secret"
      },
      fr = ["blend", "clues", "bells", "tree", "coal"],
      ur = "secretSantaGiftedTipNext";
    const Hr = "secretSantaTipChanged";
    class Er {
      constructor() {
        this.shown = null, this.count = 0, this.Dp = null, this.hideTimer = null
      }
      WN(rr) {
        this.clearTimers(), this.Dp = setTimeout((() => {
          var Lr;
          this.Dp = null;
          const {
            tip: tr,
            next: pr
          } = function(rr, Lr) {
            if ("caught" === rr || "coaled" === rr) return {
              tip: rr,
              next: Lr
            };
            const tr = Lr % fr.length;
            return {
              tip: fr[tr],
              next: tr + 1
            }
          }(rr, null !== (Lr = Nr.h.getItem(ur)) && void 0 !== Lr ? Lr : 0);
          "gifted" === rr && Nr.h.setItem(ur, pr), this.set({
            tip: tr,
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
      set(rr) {
        rr !== this.shown && (this.shown = rr, ar.l.qN(Hr, rr))
      }
      clearTimers() {
        this.Dp && (clearTimeout(this.Dp), this.Dp = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class Yr {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = rr, this.minSpanMs = Lr, this.element = null, this.animation = null
      }
      bind(rr, Lr, tr) {
        this.element = rr, this.run(Lr, tr)
      }
      run(rr) {
        var Lr;
        let tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (Lr = this.animation) || void 0 === Lr || Lr.cancel(), this.animation = null, !this.element || null === rr) return;
        const pr = Math.max(1, tr, this.minSpanMs),
          sr = pr - tr,
          Kr = rr => Math.max(0, Math.min(1, rr / pr));
        this.animation = this.element.animate([this.at(Kr(Math.max(0, rr) + sr)), this.at(Kr(sr))], {
          duration: Math.max(1, rr),
          fill: "forwards"
        })
      }
    }

    function Fr() {
      return new Yr((rr => ({
        opacity: .5 + .5 * rr
      })), 5e3)
    }
    class ir {
      constructor() {
        this.state = "idle", this.ownRing = !1, this.faded = !1, this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(rr, Lr, tr) {
        var pr, sr;
        this.forgetOldRoundTrips(rr);
        const Kr = rr - this.lastPressAt;
        if (this.lastPressAt = rr, Kr < this.quietMs() || this.awaitingTimedOut(rr) || "idle" !== this.state || tr || rr < this.cooldownUntil || null === Lr) return 0;
        const Cr = Math.max(0, Lr.awaySpeed) * ((null !== (pr = this.averageRoundTrip) && void 0 !== pr ? pr : 300) / 1e3);
        return Lr.distance + Cr > 3.5 ? 0 : (this.state = "predicted", this.predictedAt = rr, this.ownRing = !0, this.faded = !1, 500 + (null !== (sr = this.averageRoundTrip) && void 0 !== sr ? sr : 0))
      }
      turnedAway(rr, Lr, tr) {
        if (!this.mayTurnAway(rr)) return !1;
        const pr = 4.6 * (this.averageRoundTrip + 150) / 1e3;
        return !(Lr <= 40 + (pr >= tr ? 180 : 180 * Math.asin(pr / tr) / Math.PI) && tr <= 5 + Math.max(.5, pr)) && (this.faded = !0, !0)
      }
      mayTurnAway(rr) {
        return null !== this.averageRoundTrip && "idle" !== this.state && this.ownRing && !this.faded && rr - this.predictedAt <= 350
      }
      WN(rr, Lr, tr) {
        const pr = Lr > 0 || !tr,
          sr = "predicted" === this.state;
        return tr && (this.cooldownUntil = rr + 1e3), pr && sr ? this.learnRoundTrip(rr, rr - this.predictedAt) : pr && this.awaitingTimedOut(rr) && (this.timedOutPressAt = null), Lr > 0 ? (this.state = "confirmed", sr ? null : (this.ownRing = !1, this.faded = !1, {
          kind: "start",
          ms: Lr
        })) : "idle" === this.state ? null : (this.state = "idle", this.faded && !tr ? null : {
          kind: "end",
          done: tr
        })
      }
      expired(rr) {
        var Lr;
        return !("predicted" !== this.state || rr - this.predictedAt < 1200 + (null !== (Lr = this.averageRoundTrip) && void 0 !== Lr ? Lr : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(rr, rr - this.predictedAt), !this.faded)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var rr;
        const Lr = this.recentRoundTrips.reduce(((rr, Lr) => {
          let {
            ms: tr
          } = Lr;
          return Math.max(rr, tr)
        }), null !== (rr = this.averageRoundTrip) && void 0 !== rr ? rr : 0);
        return Math.max(300, Lr > 0 ? 1.5 * Lr + 300 : 1e3)
      }
      awaitingTimedOut(rr) {
        return null !== this.timedOutPressAt && rr - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(rr) {
        for (; this.recentRoundTrips.length > 0 && rr - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(rr, Lr) {
        const tr = Math.min(2e3, Math.max(0, Lr));
        this.averageRoundTrip = null === this.averageRoundTrip ? tr : this.averageRoundTrip + .3 * (tr - this.averageRoundTrip), this.recentRoundTrips.push({
          at: rr,
          ms: tr
        })
      }
    }
    const nr = "secretSantaHudChanged",
      Dr = "SecretSantaHudShown",
      Tr = "SecretSantaMatchOrFinish",
      Jr = "SecretSantaNaughtyLock",
      Wr = ["Wrapping", "Naughty", "Cancelled"],
      Pr = {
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
    class or {
      constructor(rr) {
        this.onWrapStart = rr, this.view = Pr, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new Yr((rr => ({
          strokeDashoffset: 1 - rr
        }))), this.targetGlow = Fr(), this.circleFade = Fr(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new ir, this.district = new cr, this.tips = new Er, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = rr => {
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
          var Lr;
          this.stopRing(), this.ring = rr, this.ringFill = null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.querySelector(".SecretSantaRingFill")) && void 0 !== Lr ? Lr : null;
          const tr = this.view.naughtyEndsAt - performance.now();
          rr && tr > 0 && this.runRing("Naughty", tr)
        }, this.bindFlash = rr => {
          var Lr;
          null === (Lr = this.flashAnimation) || void 0 === Lr || Lr.cancel(), this.flashAnimation = null, this.flash = rr
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(rr) {
        this.district.reset(), this.tips.clear(), this.qN({
          ...this.view,
          market: rr,
          bells: 0
        })
      }
      receiveBells(rr) {
        rr !== this.view.bells && this.qN({
          ...this.view,
          bells: rr
        })
      }
      receiveHint(rr) {
        const Lr = this.view.hint,
          tr = Or(this.view.nextHintAt, performance.now() + rr.santaHintNextInMs, 1e3),
          pr = tr > this.view.nextHintAt,
          sr = !Lr || Lr.santaHintContract !== rr.santaHintContract || Lr.santaHintDistrict !== rr.santaHintDistrict || Lr.santaHintCircleX !== rr.santaHintCircleX || Lr.santaHintCircleZ !== rr.santaHintCircleZ,
          Kr = "hunting" === rr.santaHintState && (pr || sr) ? this.view.pulse + 1 : this.view.pulse;
        Kr !== this.view.pulse && (this.targetFreshAt = performance.now()), this.qN({
          ...this.view,
          hint: rr,
          nextHintAt: tr,
          pulse: Kr
        }), this.restartCountdown()
      }
      receiveStatus(rr) {
        var Lr, tr;
        const pr = performance.now(),
          sr = Or(this.view.endsAt, pr + rr.santaStatusMsLeft),
          Kr = rr.santaStatusNaughtyMs > 0 ? Or(this.view.naughtyEndsAt, pr + rr.santaStatusNaughtyMs) : 0,
          Cr = 0 !== Kr && 0 === this.view.naughtyEndsAt,
          br = null !== (Lr = rr.santaStatusTreeLitInMs) && void 0 !== Lr ? Lr : null,
          kr = null === br ? 0 : Or(this.view.treeLitAt, pr + br);
        this.qN({
          ...this.view,
          status: rr,
          endsAt: sr,
          naughtyEndsAt: Kr,
          treeLitAt: kr,
          shown: rr.santaStatusMsLeft > 0
        }), this.scheduleEnd(sr - pr), Cr ? this.runRing("Naughty", rr.santaStatusNaughtyMs) : 0 === Kr && null !== (tr = this.ring) && void 0 !== tr && tr.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(rr, Lr) {
        if (!this.view.shown) return !1;
        const tr = this.wrap.press(rr, Lr, this.view.naughtyEndsAt > rr);
        return tr > 0 && this.startWrapRing(Math.max(1, tr - (performance.now() - rr))), tr > 0
      }
      aimAtWrap(rr, Lr) {
        const tr = performance.now();
        return this.wrap.turnedAway(tr, rr, Lr) && this.endWrapRing(!1), this.wrap.mayTurnAway(tr)
      }
      receiveWrap(rr, Lr) {
        const tr = this.wrap.WN(performance.now(), rr, Lr);
        "start" === (null === tr || void 0 === tr ? void 0 : tr.kind) ? this.startWrapRing(tr.ms): "end" === (null === tr || void 0 === tr ? void 0 : tr.kind) && (tr.done && this.ring && !this.ring.classList.contains("Wrapping") && this.runRing("Wrapping", 1), this.endWrapRing(tr.done))
      }
      snowBlink() {
        var rr, Lr, tr;
        null === (rr = this.flashAnimation) || void 0 === rr || rr.cancel();
        this.flashAnimation = null !== (Lr = null === (tr = this.flash) || void 0 === tr ? void 0 : tr.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== Lr ? Lr : null
      }
      frame(rr, Lr) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: tr,
          hint: pr
        } = this.view;
        if (!this.view.shown || !tr || !Lr || !this.arrow || !this.map) return;
        const [sr, Kr] = wr(tr, Lr[0], Lr[2]), Cr = Math.min(100, Math.max(0, sr)), br = Math.min(100, Math.max(0, Kr)), kr = Math.min(95, Math.max(5, Cr)), Sr = Math.min(95, Math.max(5, br)), Rr = Math.round(180 * function(rr) {
          return rr - er.f
        }(rr) / Math.PI), Nr = `${kr.toFixed(1)}% ${Sr.toFixed(1)}% ${Rr}`;
        Nr !== this.drawnArrow && (this.drawnArrow = Nr, this.arrow.style.left = `${kr.toFixed(1)}%`, this.arrow.style.top = `${Sr.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${Rr}deg)`), this.district.update(tr, Cr, br, xr(tr, Lr[0], Lr[2]), this.map);
        const yr = "hunting" === (null === pr || void 0 === pr ? void 0 : pr.santaHintState) ? pr : null,
          qr = null !== yr && function(rr, Lr) {
            let [tr, , pr] = Lr;
            const {
              santaHintCircleX: sr,
              santaHintCircleZ: Kr,
              santaHintCircleR: Cr
            } = rr;
            return null !== sr && null !== Kr && Cr > 0 && Math.hypot(tr - sr, pr - Kr) <= Cr
          }(yr, Lr);
        qr !== this.drawnInCircle && (this.drawnInCircle = qr, this.map.toggleAttribute("data-in-circle", qr))
      }
      dispose() {
        var rr;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(Tr), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (rr = this.flashAnimation) || void 0 === rr || rr.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(Dr, Jr), this.view = Pr
      }
      qN(rr) {
        this.view = rr, document.body.classList.toggle(Dr, rr.shown), document.body.classList.toggle(Jr, rr.shown && 0 !== rr.naughtyEndsAt), rr.shown && (this.clearFinishEnd(), document.body.classList.add(Tr)), ar.l.qN(nr, rr, !0)
      }
      scheduleEnd(rr) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.qN({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(Tr)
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
      runRing(rr, Lr) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(rr);
        const [tr, pr] = "Wrapping" === rr ? [vr, 0] : [0, vr], sr = [{
          strokeDashoffset: tr
        }, {
          strokeDashoffset: pr
        }], Kr = this.ringFill.animate(sr, {
          duration: Lr,
          fill: "forwards"
        });
        this.ringAnimation = Kr, "Naughty" === rr && (Kr.onfinish = () => {
          this.ringAnimation === Kr && this.stopRing()
        })
      }
      startWrapRing(rr) {
        this.runRing("Wrapping", rr), this.onWrapStart()
      }
      endWrapRing(rr) {
        const Lr = this.ring;
        if (null === Lr || void 0 === Lr || !Lr.classList.contains("Wrapping")) return;
        var tr, pr;
        rr ? null === (tr = this.ringAnimation) || void 0 === tr || tr.finish() : null === (pr = this.ringAnimation) || void 0 === pr || pr.pause();
        Lr.classList.toggle("Cancelled", !rr);
        const sr = Lr.animate([{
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
        this.ringEndAnimation = sr, sr.onfinish = () => {
          this.ringEndAnimation === sr && this.stopRing()
        }
      }
      stopRing() {
        var rr, Lr, tr;
        null === (rr = this.ringAnimation) || void 0 === rr || rr.cancel(), null === (Lr = this.ringEndAnimation) || void 0 === Lr || Lr.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (tr = this.ring) || void 0 === tr || tr.classList.remove(...Wr)
      }
    }

    function Or(rr, Lr) {
      return 0 === rr || Lr - rr > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? Lr : Math.min(rr, Lr)
    }
    var Ar = tr(1423);
    const dr = "secretSantaControlsShown",
      Ir = (0, Kr.memo)((function(rr) {
        let {
          controller: Lr
        } = rr;
        const {
          isTouchScreen: tr
        } = (0, Sr.q)(["isTouchScreen"]), pr = (0, Rr.v)(), {
          t: sr
        } = (0, yr.z)(), Cr = (0, Br.g)(nr, Lr.getView()).shown, br = (0, qr.i)(), [ar] = (0, Kr.useState)((() => {
          var rr;
          return null !== (rr = Nr.h.getItem(dr)) && void 0 !== rr ? rr : 0
        })), [er, Zr] = (0, Kr.useState)(ar >= 2), [vr, wr] = (0, Kr.useState)(!1), xr = (0, Kr.useRef)(!1), jr = !er && vr && Cr && (!tr || pr);
        return (0, Kr.useEffect)((() => {
          if (!Cr || vr || er) return;
          const rr = setTimeout((() => {
            wr(!0)
          }), 16500);
          return () => {
            clearTimeout(rr)
          }
        }), [Cr, vr, er]), (0, Kr.useEffect)((() => {
          !jr || br || xr.current || (xr.current = !0, Nr.h.setItem(dr, ar + 1))
        }), [jr, br, ar]), (0, qr.j)(jr ? "secretSanta" : null, br, (() => {
          Zr(!0)
        })), jr ? (0, Ar.jsxs)("div", {
          className: kr()("ControlsTutorialDiv", {
            Covered: br
          }),
          children: [(0, Ar.jsx)(qr.e, {}), (0, Ar.jsx)(qr.c, {
            header: "Jump",
            noaAction: "jump"
          }), (0, Ar.jsx)(qr.c, {
            header: sr("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), pr && (0, Ar.jsx)(qr.c, {
            header: sr("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var Xr = tr(38839),
      Mr = tr(4970),
      hr = tr(36100),
      mr = tr(1231),
      Gr = tr(2444),
      Qr = tr(2441),
      Vr = tr(1554),
      zr = tr(38865);
    const Ur = (0, Kr.memo)((function(rr) {
      let {
        controller: Lr,
        naughtyEndsAt: tr
      } = rr;
      return (0, Ar.jsxs)("div", {
        ref: Lr.bindRing,
        className: "SecretSantaRing",
        children: [(0, Ar.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, Ar.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, Ar.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: vr,
              strokeDashoffset: vr
            }
          })]
        }), tr > 0 && (0, Ar.jsx)(rL, {
          endsAt: tr
        })]
      })
    }));

    function rL(rr) {
      let {
        endsAt: Lr
      } = rr;
      const {
        t: tr
      } = (0, yr.z)(), pr = (0, zr.h)(Lr);
      return pr <= 0 ? null : (0, Ar.jsxs)("div", {
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, Ar.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, Ar.jsx)(Vr.d, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", tr("secretSantaHud:naughty")]
        }), (0, Ar.jsx)("span", {
          children: tr("secretSantaHud:naughtyWait", {
            seconds: pr
          })
        })]
      })
    }
    const LL = "user-magnifying-glass",
      tL = "tree-christmas",
      pL = {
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

    function sL(rr) {
      return rr && pL[rr] || "snowflake"
    }
    const KL = "SecretSantaDistrictBanner",
      CL = {
        animationDuration: "2200ms"
      },
      bL = (0, Kr.memo)((function(rr) {
        let {
          controller: Lr
        } = rr;
        const {
          t: tr
        } = (0, yr.z)(), pr = (0, Br.g)(jr, Lr.district.getBanner());
        return pr ? (0, Ar.jsxs)("div", {
          className: kr()(KL, `District-${pr.key}`),
          style: CL,
          children: [(0, Ar.jsx)("span", {
            className: "SecretSantaDistrictBannerIcon",
            children: (0, Ar.jsx)(Vr.d, {
              name: sL(pr.key)
            })
          }), tr(`secretSantaHud:district_${pr.key}`)]
        }, pr.seq) : null
      }));
    var kL = tr(2282),
      SL = tr(1399);
    const RL = "\x01",
      NL = "\x02";

    function yL(rr) {
      let {
        scarf: Lr,
        className: tr
      } = rr;
      const {
        t: pr
      } = (0, yr.z)();
      return (0, Ar.jsxs)("span", {
        className: kr()("SecretSantaScarf", `Scarf-${Lr}`, tr),
        children: [(0, Ar.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), pr(`secretSantaHud:scarfName_${Lr}`)]
      })
    }
    const qL = {
      santa: "hat-santa",
      elf: "hat-wizard",
      bobble: "hat-winter",
      antlers: "deer"
    };

    function BL(rr) {
      let {
        hat: Lr,
        className: tr
      } = rr;
      const {
        t: pr
      } = (0, yr.z)();
      return (0, Ar.jsxs)("span", {
        className: kr()("SecretSantaHat", `Hat-${Lr}`, tr),
        children: [(0, Ar.jsx)(Vr.d, {
          name: qL[Lr]
        }), " ", pr(`secretSantaHud:hatName_${Lr}`)]
      })
    }

    function aL(rr) {
      let {
        scarf: Lr,
        hat: tr
      } = rr;
      const {
        t: pr
      } = (0, yr.z)();
      return (0, Ar.jsx)(Ar.Fragment, {
        children: eL(pr("secretSantaHud:lookName", {
          scarf: RL,
          hat: NL
        }), (0, Ar.jsx)(yL, {
          scarf: Lr
        }), (0, Ar.jsx)(BL, {
          hat: tr
        }))
      })
    }

    function eL(rr) {
      for (var Lr = arguments.length, tr = new Array(Lr > 1 ? Lr - 1 : 0), pr = 1; pr < Lr; pr++) tr[pr - 1] = arguments[pr];
      const sr = [];
      return rr.split(RL).forEach(((rr, Lr) => {
        Lr > 0 && sr.push(tr[0]), rr.split(NL).forEach(((rr, Lr) => {
          Lr > 0 && sr.push(tr[1]), sr.push(rr)
        }))
      })), sr.map(((rr, Lr) => (0, Ar.jsx)(Kr.Fragment, {
        children: rr
      }, Lr)))
    }
    const ZL = {
        circle: {
          icon: LL,
          text: "secretSantaHud:circleNote"
        },
        lit: {
          icon: tL,
          text: "secretSantaHud:targetLit"
        }
      },
      vL = (0, Kr.memo)((function(rr) {
        var Lr, tr, pr;
        let {
          controller: sr,
          market: Cr,
          hint: br,
          nextHintAt: Sr,
          pulse: Rr
        } = rr;
        const {
          t: Nr
        } = (0, yr.z)(), qr = (0, kL.i)("hiddenPlayerNames"), Br = null !== (Lr = null === br || void 0 === br ? void 0 : br.santaHintState) && void 0 !== Lr ? Lr : "none", ar = null !== (tr = null === br || void 0 === br ? void 0 : br.santaHintTargetName) && void 0 !== tr ? tr : null, er = null !== ar && (0, Ar.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, SL.e)(ar, qr)
        }), Zr = "hunting" === Br && null !== br, vr = Zr && !0 === br.santaHintTreeLit, wr = function(rr, Lr) {
          const [tr, pr] = (0, Kr.useState)(null);
          Lr && (null === tr || void 0 === tr ? void 0 : tr.contract) !== rr && pr({
            contract: rr,
            until: performance.now() + 8e3
          });
          const sr = (null === tr || void 0 === tr ? void 0 : tr.contract) === rr ? tr.until : 0,
            Cr = (0, zr.h)(sr);
          0 !== sr && 0 === Cr && pr({
            contract: rr,
            until: 0
          });
          return Lr && Cr > 0
        }(null !== (pr = null === br || void 0 === br ? void 0 : br.santaHintContract) && void 0 !== pr ? pr : 0, Zr && br.santaHintCircleR > 0 && !vr);
        let xr, jr = `${Br}-${null!==ar&&void 0!==ar?ar:""}`;
        if (br && "none" !== Br && er)
          if ("lost" === Br) xr = (0, Ar.jsxs)(Ar.Fragment, {
            children: [(0, Ar.jsx)(Vr.d, {
              name: "snowflake",
              className: "SecretSantaLostLineIcon"
            }), " ", eL(Nr("secretSantaHud:lostLine", {
              name: RL
            }), er)]
          });
          else if (null !== br.santaHintScarf) {
          var gr, cr;
          jr += `-scarf-${br.santaHintScarf}-${null!==(gr=br.santaHintHat)&&void 0!==gr?gr:""}`, xr = eL(Nr("secretSantaHud:lookingFor", {
            name: RL,
            clue: NL
          }), er, (0, Ar.jsx)(xL, {
            scarf: br.santaHintScarf,
            hat: null !== (cr = br.santaHintHat) && void 0 !== cr ? cr : null
          }))
        } else {
          const rr = null === Cr || void 0 === Cr ? void 0 : Cr.santaMarketDistricts[br.santaHintDistrict];
          jr += `-district-${null!==rr&&void 0!==rr?rr:"?"}`, xr = eL(Nr("secretSantaHud:findIn", {
            name: RL,
            district: NL
          }), er, (0, Ar.jsxs)("span", {
            className: kr()("SecretSantaClueChip", "SecretSantaDistrictName", void 0 !== rr && `District-${rr}`),
            children: [(0, Ar.jsx)(Vr.d, {
              name: sL(rr)
            }), " ", void 0 !== rr ? Nr(`secretSantaHud:district_${rr}`) : "?"]
          }))
        } else xr = Nr("secretSantaHud:finding");
        const [lr, fr] = (0, Kr.useState)({
          key: jr,
          pulse: Rr
        });
        lr.key !== jr && fr({
          key: jr,
          pulse: Rr
        });
        const ur = lr.key === jr && Rr !== lr.pulse;
        return (0, Ar.jsxs)("div", {
          className: kr()("SecretSantaTarget", `State-${Br}`),
          children: [xr, "hunting" === Br && (0, Ar.jsxs)(Ar.Fragment, {
            children: [(0, Ar.jsx)(wL, {
              controller: sr,
              nextHintAt: Sr,
              note: vr ? "lit" : wr ? "circle" : null
            }), ur && (0, Ar.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, Rr)]
          })]
        }, jr)
      }));

    function wL(rr) {
      let {
        controller: Lr,
        nextHintAt: tr,
        note: pr
      } = rr;
      const {
        t: sr
      } = (0, yr.z)(), Cr = (0, zr.h)(tr), [br, kr] = (0, Kr.useState)(null), [Sr, Rr] = (0, Kr.useState)(null);
      (0, Kr.useLayoutEffect)((() => {
        if (!br) return;
        const rr = () => {
          const rr = br.offsetWidth,
            Lr = br.offsetHeight;
          Rr((tr => tr && tr.width === rr && tr.height === Lr ? tr : {
            width: rr,
            height: Lr
          }))
        };
        rr();
        const Lr = new ResizeObserver(rr);
        return Lr.observe(br), () => {
          Lr.disconnect()
        }
      }), [br]);
      return (0, Ar.jsxs)(Ar.Fragment, {
        children: [(0, Ar.jsx)("div", {
          ref: kr,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: Sr && Sr.width > 8 && Sr.height > 8 && (0, Ar.jsx)("svg", {
            viewBox: `0 0 ${Sr.width} ${Sr.height}`,
            children: (0, Ar.jsx)("path", {
              ref: Lr.bindCountdown,
              d: `M${Sr.width/2} 2H${Sr.width-2}V${Sr.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === pr ? (0, Ar.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, Ar.jsx)(Vr.d, {
            name: "arrows-rotate"
          }), " ", sr("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, Cr)
          })]
        }) : (0, Ar.jsx)(jL, {
          kind: pr
        }, pr)]
      })
    }

    function xL(rr) {
      let {
        scarf: Lr,
        hat: tr
      } = rr;
      return (0, Ar.jsxs)(Ar.Fragment, {
        children: [(0, Ar.jsx)(yL, {
          scarf: Lr,
          className: "SecretSantaClueChip"
        }), null !== tr && (0, Ar.jsxs)(Ar.Fragment, {
          children: [(0, Ar.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, Ar.jsx)(BL, {
            hat: tr,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function jL(rr) {
      let {
        kind: Lr
      } = rr;
      const {
        t: tr
      } = (0, yr.z)(), {
        icon: pr,
        text: sr
      } = ZL[Lr];
      return (0, Ar.jsxs)("div", {
        className: kr()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${Lr}`),
        children: [(0, Ar.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, Ar.jsx)(Vr.d, {
            name: pr
          })
        }), " ", tr(sr)]
      })
    }
    const gL = "SecretSantaTip",
      cL = (0, Kr.memo)((function(rr) {
        let {
          controller: Lr
        } = rr;
        const {
          t: tr
        } = (0, yr.z)(), pr = (0, Br.g)(Hr, Lr.tips.getShown());
        return pr ? (0, Ar.jsxs)("div", {
          className: gL,
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, Ar.jsx)("span", {
            className: "SecretSantaTipIcon",
            children: (0, Ar.jsx)(Vr.d, {
              name: lr[pr.tip]
            })
          }), (0, Ar.jsxs)("span", {
            className: "SecretSantaTipText",
            children: [(0, Ar.jsxs)("span", {
              className: "SecretSantaTipTitle",
              children: [(0, Ar.jsx)(Vr.d, {
                name: "lightbulb"
              }), " ", tr("secretSantaHud:tipTitle")]
            }), (0, Ar.jsx)("span", {
              className: "SecretSantaTipLine",
              children: tr(`secretSantaHud:tip_${pr.tip}`)
            })]
          })]
        }, pr.id) : null
      }));

    function lL(rr) {
      let {
        litAt: Lr,
        hunters: tr
      } = rr;
      const {
        t: pr
      } = (0, yr.z)(), sr = (0, zr.h)(Lr);
      return (0, Ar.jsxs)("span", {
        className: kr()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: sr <= 0
        }),
        children: [(0, Ar.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, Ar.jsx)(Vr.d, {
            name: tL
          })
        }), " ", sr > 0 ? pr("secretSantaHud:treeLightsOn", {
          seconds: sr
        }) : pr(tr > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function fL(rr) {
      let {
        on: Lr
      } = rr;
      return (0, Ar.jsx)("span", {
        className: kr()("SecretSantaTreeLightString", {
          On: Lr
        }),
        "aria-hidden": "true"
      })
    }
    const uL = (0, Kr.memo)((function(rr) {
      var Lr, tr;
      let {
        controller: pr,
        market: Kr,
        hint: Cr,
        pulse: br,
        treeLightsOn: Sr
      } = rr;
      const {
        t: Rr
      } = (0, yr.z)(), Nr = null !== (Lr = null === Cr || void 0 === Cr ? void 0 : Cr.santaHintState) && void 0 !== Lr ? Lr : "none", qr = "hunting" === Nr && Cr ? Cr.santaHintDistrict : -1, Br = null !== (tr = null === Kr || void 0 === Kr ? void 0 : Kr.santaMarketDistricts) && void 0 !== tr ? tr : sr, ar = "hunting" === Nr && Kr && Cr ? function(rr, Lr) {
        const {
          santaHintCircleX: tr,
          santaHintCircleZ: pr,
          santaHintCircleR: sr,
          santaHintContract: Kr
        } = Lr;
        if (null === tr || null === pr || sr <= 0) return null;
        const [Cr, br] = wr(rr, tr, pr), kr = 200 * sr / rr.santaMarketSize, Sr = HL(Cr), Rr = Math.sqrt(Math.max(0, (kr / 2) ** 2 - (Sr - Cr) ** 2)), Nr = HL(br - Rr >= 9 ? br - Rr : br + Rr);
        return {
          left: Cr,
          top: br,
          size: kr,
          contract: Kr,
          badgeLeft: Sr,
          badgeTop: Nr
        }
      }(Kr, Cr) : null;
      return (0, Ar.jsxs)("div", {
        ref: pr.bindMap,
        className: kr()("SecretSantaMinimap", `State-${Nr}`, {
          WithCircle: null !== ar
        }),
        children: [(0, Ar.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, Ar.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: Br.map(((rr, Lr) => (0, Ar.jsxs)("div", {
            className: kr()("SecretSantaDistrict", `District-${rr}`, {
              Target: Lr === qr
            }),
            "data-district": Lr,
            children: [(0, Ar.jsx)("span", {
              className: "SecretSantaDistrictIcon",
              children: (0, Ar.jsx)(Vr.d, {
                name: sL(rr)
              })
            }), (0, Ar.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: Rr(`secretSantaHud:district_${rr}`)
            }), "greatTree" === rr && (0, Ar.jsx)(fL, {
              on: Sr
            })]
          }, rr)))
        }), qr >= 0 && (0, Ar.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: {
            left: qr % 3 * (100 / 3) + "%",
            top: Math.floor(qr / 3) * (100 / 3) + "%"
          },
          children: [(0, Ar.jsx)("div", {
            ref: pr.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, Ar.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, br)]
        }), ar && (0, Ar.jsxs)("div", {
          ref: pr.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, Ar.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${ar.left}%`,
              top: `${ar.top}%`,
              width: `${ar.size}%`,
              height: `${ar.size}%`
            }
          }, ar.contract), (0, Ar.jsx)("span", {
            className: "SecretSantaCircleBadge",
            style: {
              left: `${ar.badgeLeft}%`,
              top: `${ar.badgeTop}%`
            },
            children: (0, Ar.jsx)(Vr.d, {
              name: LL
            })
          }, `badge-${ar.contract}`)]
        }), (0, Ar.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, Ar.jsx)("div", {
            ref: pr.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, Ar.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, Ar.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, Ar.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, Ar.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === Nr && (0, Ar.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, Ar.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, Ar.jsx)(Vr.d, {
              name: "snowflake"
            })
          }), (0, Ar.jsx)("span", {
            className: "SmallTextBold",
            children: Rr("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function HL(rr) {
      return Math.min(91, Math.max(9, rr))
    }

    function EL(rr) {
      let {
        bells: Lr
      } = rr;
      return (0, Ar.jsx)("div", {
        className: kr()("SecretSantaFrost", `Bells-${Lr}`),
        "aria-hidden": "true",
        children: (0, Ar.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function YL(rr) {
      let {
        bells: Lr
      } = rr;
      const {
        t: tr
      } = (0, yr.z)();
      return (0, Ar.jsxs)("span", {
        className: kr()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${Lr}`),
        children: [(0, Ar.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, Ar.jsx)(Vr.d, {
            name: "bell"
          })
        }), " ", tr(2 === Lr ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }

    function FL(rr) {
      let {
        controller: Lr
      } = rr;
      const tr = (0, Br.g)(nr, Lr.getView());
      return (0, Ar.jsxs)(Ar.Fragment, {
        children: [tr.shown && (0, Ar.jsx)(EL, {
          bells: tr.bells
        }), (0, Ar.jsx)("div", {
          ref: Lr.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, Ar.jsx)(Ur, {
          controller: Lr,
          naughtyEndsAt: tr.naughtyEndsAt
        }), tr.shown && (0, Ar.jsxs)(Ar.Fragment, {
          children: [(0, Ar.jsx)(WL, {
            controller: Lr,
            status: tr.status,
            endsAt: tr.endsAt,
            bells: tr.bells,
            treeLitAt: tr.treeLitAt
          }), (0, Ar.jsx)(iL, {
            controller: Lr,
            market: tr.market,
            hint: tr.hint,
            pulse: tr.pulse,
            treeLightsOn: 0 !== tr.treeLitAt
          }), (0, Ar.jsx)(Xr.g, {
            children: (0, Ar.jsx)(vL, {
              controller: Lr,
              market: tr.market,
              hint: tr.hint,
              nextHintAt: tr.nextHintAt,
              pulse: tr.pulse
            })
          })]
        })]
      })
    }

    function iL(rr) {
      let {
        controller: Lr,
        market: tr,
        hint: pr,
        pulse: sr,
        treeLightsOn: Cr
      } = rr;
      const [br, kr] = (0, Kr.useState)(null);
      return (0, Mr.r)(br, nL), (0, Gr.f)(Gr.e, br), (0, Ar.jsx)("div", {
        ref: kr,
        className: "SecretSantaMapPanel",
        children: (0, Ar.jsx)(uL, {
          controller: Lr,
          market: tr,
          hint: pr,
          pulse: sr,
          treeLightsOn: Cr
        })
      })
    }

    function nL(rr) {
      const Lr = () => {
        const Lr = rr.getBoundingClientRect();
        let tr = 0;
        for (const rr of JL()) rr.left < Lr.right && rr.right > Lr.left && (tr = Math.max(tr, rr.bottom));
        const pr = (0, Mr.l)(Lr.left, Lr.right, tr);
        DL(rr, "--ss-map-top", tr + 6), DL(rr, "--ss-map-bottom", null === pr ? null : (0, Mr.h)(rr) - pr + 6)
      };
      Lr();
      const tr = TL(Lr);
      return {
        layout: Lr,
        clear: () => {
          tr(), rr.style.removeProperty("--ss-map-top"), rr.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function DL(rr, Lr, tr) {
      const pr = null === tr ? "" : `${Math.ceil(tr)}px`;
      rr.style.getPropertyValue(Lr) !== pr && rr.style.setProperty(Lr, pr)
    }

    function TL(rr) {
      const Lr = document.querySelector(`.${hr.i}`),
        tr = new ResizeObserver(rr);
      for (const Kr of [document.querySelector(`.${hr.g}`), Lr]) Kr && tr.observe(Kr);
      const pr = new MutationObserver(rr),
        sr = null === Lr || void 0 === Lr ? void 0 : Lr.querySelector(".TopRightElementsRight");
      return sr && pr.observe(sr, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        tr.disconnect(), pr.disconnect()
      }
    }

    function JL() {
      const rr = `.${hr.i}`,
        Lr = document.querySelectorAll(`.${hr.g}, ${rr} .TopRightIcon:not(.TopRightTray *), ${rr} .CondensedSocialBarInner`);
      return Array.from(Lr, (rr => rr.getBoundingClientRect())).filter((rr => rr.width > 0 && rr.height > 0))
    }
    const WL = (0, Kr.memo)((function(rr) {
      let {
        controller: Lr,
        status: tr,
        endsAt: pr,
        bells: sr,
        treeLitAt: Cr
      } = rr;
      const {
        t: br
      } = (0, yr.z)(), [kr, Sr] = (0, Kr.useState)(null), [Rr, Nr] = (0, Kr.useState)(null);
      return function(rr) {
        (0, Kr.useLayoutEffect)((() => {
          if (!rr) return;
          const Lr = document.documentElement;
          let tr = 0,
            pr = window.innerWidth,
            sr = "";
          const Kr = () => {
              rr.style.removeProperty("top");
              const pr = JL(),
                Kr = Array.from(rr.children).filter((rr => rr instanceof HTMLElement && !rr.classList.contains(KL) && !rr.classList.contains(gL))),
                Cr = rr.getBoundingClientRect(),
                br = Kr.map((rr => {
                  const Lr = Cr.left + rr.offsetLeft,
                    tr = Cr.top + rr.offsetTop;
                  return {
                    left: Lr,
                    right: Lr + rr.offsetWidth,
                    top: tr,
                    bottom: tr + rr.offsetHeight
                  }
                }));
              let kr = 0;
              for (let rr = 0; rr < pr.length; rr++) {
                let rr = kr;
                for (const Lr of br)
                  for (const tr of pr) {
                    Lr.left < tr.right + hr.e && Lr.right > tr.left - hr.e && Lr.top + kr < tr.bottom + 4 && Lr.bottom + kr > tr.top && (rr = Math.max(rr, Math.ceil(tr.bottom + 4 - Lr.top)))
                  }
                if (rr === kr) break;
                kr = rr
              }
              kr > 0 && (rr.style.top = `${rr.getBoundingClientRect().top+kr}px`), rr.style.top !== sr && (sr = rr.style.top, Qr.e.changed());
              const Sr = Math.max(0, ...br.map((rr => rr.bottom - Cr.top)));
              (0, mr.e)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (tr = Math.max(tr, Math.ceil(rr.getBoundingClientRect().top + Sr)), Lr.style.setProperty("--ss-top-bar-bottom", `${tr}px`))
            },
            Cr = () => {
              window.innerWidth !== pr && (pr = window.innerWidth, tr = 0), Kr()
            };
          Kr();
          const br = new ResizeObserver(Kr);
          br.observe(rr);
          const kr = TL(Kr),
            Sr = new MutationObserver((rr => {
              rr.some((rr => {
                const Lr = rr.target instanceof Element ? rr.target : rr.target.parentElement;
                return !(null !== Lr && void 0 !== Lr && Lr.closest(".SecretSantaClock"))
              })) && Kr()
            }));
          Sr.observe(rr, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const Rr = new MutationObserver((rr => {
              rr.some((rr => rr.target instanceof Element && rr.target.classList.contains("Chat"))) && Kr()
            })),
            Nr = document.querySelector(".TopLeftElements");
          return Nr && Rr.observe(Nr, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", Cr), () => {
            br.disconnect(), kr(), Sr.disconnect(), Rr.disconnect(), window.removeEventListener("resize", Cr), Lr.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [rr])
      }(kr), (0, Qr.f)(Rr), (0, Ar.jsxs)("div", {
        ref: Sr,
        className: "SecretSantaTop",
        children: [(0, Ar.jsxs)("div", {
          ref: Nr,
          className: "SecretSantaTopBar",
          children: [(0, Ar.jsx)(PL, {
            endsAt: pr
          }), tr && (0, Ar.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, Ar.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, Ar.jsx)(Vr.d, {
                name: "star"
              }), " ", tr.santaStatusPoints]
            }, tr.santaStatusPoints), (0, Ar.jsx)("span", {
              className: "SecretSantaRank",
              children: br("secretSantaHud:rank", {
                rank: tr.santaStatusRank,
                players: tr.santaStatusPlayers
              })
            })]
          })]
        }), tr && (0, Ar.jsx)(oL, {
          status: tr,
          bells: sr,
          treeLitAt: Cr
        }), (0, Ar.jsx)(bL, {
          controller: Lr
        }), (0, Ar.jsx)(cL, {
          controller: Lr
        })]
      })
    }));

    function PL(rr) {
      let {
        endsAt: Lr
      } = rr;
      const tr = (0, zr.h)(Lr);
      return 0 === Lr ? (0, Ar.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, Ar.jsxs)("span", {
        className: kr()("SecretSantaClock", {
          Urgent: tr <= 30
        }),
        children: [(0, Ar.jsx)(Vr.d, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, zr.b)(tr)]
      })
    }
    const oL = (0, Kr.memo)((function(rr) {
      let {
        status: Lr,
        bells: tr,
        treeLitAt: pr
      } = rr;
      const {
        t: sr
      } = (0, yr.z)(), [Cr, br] = (0, Kr.useState)(null);
      (0, Qr.f)(Cr);
      const kr = Math.min(2, Math.max(0, Lr.santaStatusHunters)),
        Sr = Lr.santaStatusScarf,
        Rr = (0, Ar.jsx)(aL, {
          scarf: Sr,
          hat: Lr.santaStatusHat
        });
      let Nr = (0, Ar.jsx)("span", {
        children: eL(sr("secretSantaHud:youWearLook", {
          look: RL
        }), Rr)
      });
      if (Lr.santaStatusKnown) {
        const rr = Lr.santaStatusHatKnown ? eL(sr("secretSantaHud:spottedLook", {
          look: RL
        }), Rr) : eL(sr("secretSantaHud:spottedScarf", {
          scarf: RL
        }), (0, Ar.jsx)(yL, {
          scarf: Sr
        }));
        Nr = (0, Ar.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, Ar.jsx)(Vr.d, {
            name: "eye"
          }), " ", rr]
        })
      }
      let qr = null;
      return 0 !== pr ? qr = (0, Ar.jsx)(lL, {
        litAt: pr,
        hunters: kr
      }) : 0 !== tr ? qr = (0, Ar.jsx)(YL, {
        bells: tr
      }) : kr > 0 && (qr = (0, Ar.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, Ar.jsx)(Vr.d, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", sr(1 === kr ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, Ar.jsxs)("div", {
        ref: br,
        className: "SecretSantaYouTab",
        children: [qr, Nr]
      }, kr)
    }));
    var OL = tr(3190);
    const AL = [226, 36, 52],
      dL = [246, 250, 255],
      IL = [168, 214, 255],
      XL = [24, 24, 28],
      ML = [44, 44, 50],
      hL = [112, 112, 122],
      mL = [255, 112, 36];

    function GL(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [rr[0], rr[1], rr[2], tr],
        maxColor: [Lr[0], Lr[1], Lr[2], tr]
      }, {
        timeFraction: 1,
        minColor: [rr[0], rr[1], rr[2], 0],
        maxColor: [Lr[0], Lr[1], Lr[2], 0]
      }]
    }

    function QL(rr, Lr, tr) {
      let [pr, sr, Kr] = rr;
      return {
        pos1: [pr - Lr, sr, Kr - Lr],
        pos2: [pr + Lr, sr + tr, Kr + Lr]
      }
    }

    function VL(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const tr = .45 * Lr;
      return [{
        texture: "square_particle",
        ...QL(rr, tr, 1.4 * Lr),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * Lr,
        maxSize: .34 * Lr,
        manualEmitCount: Math.round(26 * Lr),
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
        colorGradients: GL(ML, hL, .95),
        hideDist: 48,
        blendMode: OL.f.Standard
      }, {
        texture: "square_particle",
        ...QL(rr, .6 * tr, 1.2 * Lr),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * Lr),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [XL[0], XL[1], XL[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [XL[0], XL[1], XL[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: OL.f.Standard
      }, {
        texture: "glint",
        ...QL(rr, .7 * tr, 1.2 * Lr),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * Lr),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: GL(mL, AL),
        hideDist: 48,
        blendMode: OL.f.Add
      }]
    }

    function zL(rr, Lr) {
      return {
        texture: "glint",
        ...QL(rr, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: Lr,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: GL(dL, IL),
        hideDist: 16,
        blendMode: OL.f.Add
      }
    }
    var UL = tr(107);
    const rt = "harp_pling",
      Lt = "cloth1",
      tt = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      pt = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      st = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      Kt = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      Ct = "keysJingle",
      bt = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ];

    function kt(rr, Lr) {
      return 1 === Lr ? rr : {
        ...rr,
        manualEmitCount: Math.max(1, Math.round(rr.manualEmitCount * Lr))
      }
    }
    class St {
      constructor(rr, Lr) {
        this.api = rr, this.localPlayerId = Lr, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.lastFrameAt = 0, this.particleShare = (0, UL.isMobile)() ? .6 : 1, rr.preloadSounds([rt, Ct, Lt])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.setBells(0)
      }
      receiveHint(rr) {
        const Lr = this.hint;
        this.hint = rr, "none" !== rr.santaHintState && (Lr && Lr.santaHintContract === rr.santaHintContract ? null === Lr.santaHintScarf && null !== rr.santaHintScarf ? this.play(pt) : null === Lr.santaHintHat && null !== rr.santaHintHat && this.play(st) : this.play(tt))
      }
      receiveStatus(rr) {
        (rr.santaStatusKnown && !this.spotted || rr.santaStatusHatKnown && !this.hatSpotted) && this.play(Kt), this.spotted = rr.santaStatusKnown, this.hatSpotted = rr.santaStatusHatKnown
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, Lt, .5, 1.2)
      }
      setBells(rr) {
        const Lr = bt[rr];
        this.layers.forEach(((rr, tr) => {
          var pr;
          const [sr, Kr] = null !== (pr = Lr[tr]) && void 0 !== pr ? pr : [0, rr.rate];
          var Cr;
          (0 === sr && rr.target > 0 && rr.sound && this.stopLater(rr), rr.target = sr, sr > 0 && Kr !== rr.rate) && (rr.rate = Kr, null === (Cr = rr.sound) || void 0 === Cr || Cr.rate(Kr))
        }))
      }
      receiveFx(rr) {
        let {
          santaFxKind: Lr,
          santaFxAt: tr
        } = rr;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === Lr) tr && this.burst(VL(tr));
          else if ("toTunnel" === Lr) this.later(300, (() => {
          const [rr, Lr, tr] = this.ahead();
          this.burst([zL([rr, Lr - 1, tr], 36)])
        }));
        else {
          const [rr, Lr, tr] = this.ahead();
          this.burst(VL([rr, Lr - .6, tr], .8))
        }
      }
      frame(rr) {
        const {
          cameraPosition: Lr,
          cameraDirection: tr
        } = rr;
        this.camera[0] = Lr[0], this.camera[1] = Lr[1], this.camera[2] = Lr[2], this.look[0] = tr[0], this.look[1] = tr[1], this.look[2] = tr[2];
        const pr = performance.now(),
          sr = Math.min(.1, (pr - (this.lastFrameAt || pr)) / 1e3);
        this.lastFrameAt = pr;
        for (const Cr of this.layers) {
          if (0 === Cr.volume && 0 === Cr.target && !Cr.sound) continue;
          Cr.target > 0 && !Cr.sound && (Cr.sound = this.api.playSound(this.localPlayerId, Ct, 0, Cr.rate, void 0, !0));
          const rr = (Cr.target > Cr.volume ? 3 : 1.2) * sr;
          var Kr;
          if (Cr.volume = Cr.target > Cr.volume ? Math.min(Cr.target, Cr.volume + rr) : Math.max(Cr.target, Cr.volume - rr), Cr.volume <= 0 && 0 === Cr.target) this.silence(Cr);
          else null === (Kr = Cr.sound) || void 0 === Kr || Kr.setRelativeVolume(Cr.volume)
        }
      }
      dispose() {
        for (const rr of this.timers) window.clearTimeout(rr);
        this.timers.clear();
        for (const rr of this.layers) rr.target = 0, this.silence(rr)
      }
      silence(rr) {
        var Lr;
        null === (Lr = rr.sound) || void 0 === Lr || Lr.stop(), rr.sound = null, rr.volume = 0
      }
      stopLater(rr) {
        const Lr = rr.sound,
          tr = window.setTimeout((() => {
            this.timers.delete(tr), rr.sound === Lr && 0 === rr.target && this.silence(rr)
          }), rr.volume / 1.2 * 1e3 + 150);
        this.timers.add(tr)
      }
      ahead() {
        const [rr, Lr, tr] = this.camera, [pr, sr, Kr] = this.look;
        return [rr + 1.8 * pr, Lr + 1.8 * sr - .35, tr + 1.8 * Kr]
      }
      later(rr, Lr) {
        const tr = window.setTimeout((() => {
          this.timers.delete(tr), Lr()
        }), rr);
        this.timers.add(tr)
      }
      play(rr) {
        for (const [Lr, tr, pr] of rr) 0 === Lr ? this.api.playSound(this.localPlayerId, rt, tr, pr) : this.later(Lr, (() => {
          this.api.playSound(this.localPlayerId, rt, tr, pr)
        }))
      }
      burst(rr) {
        for (const Lr of rr) this.api.playParticleEffect(kt(Lr, this.particleShare))
      }
    }
    class Rt {
      constructor(rr) {
        this.api = rr, this.wait = null
      }
      WN(rr) {
        const Lr = performance.now();
        this.wait = {
          min: rr.santaFlyoverMin,
          max: rr.santaFlyoverMax,
          start: rr.santaFlyoverStart,
          until: Lr + rr.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: Lr
        }
      }
      frame(rr) {
        const Lr = this.wait;
        if (!Lr) return;
        const tr = performance.now(),
          pr = tr - Lr.lastFrameAt;
        Lr.lastFrameAt = tr, tr > Lr.until ? this.wait = null : null !== Lr.loadedAt ? (Lr.settledFrames = pr <= 60 ? Lr.settledFrames + 1 : 0, Lr.settledFrames >= 6 && tr - Lr.loadedAt >= 300 && (this.wait = null, this.api.sendCommand("santaFlyoverReady"))) : rr && this.isLoaded(Lr, rr) && (Lr.loadedAt = tr)
      }
      isLoaded(rr, Lr) {
        let {
          min: tr,
          max: sr,
          start: Kr
        } = rr;
        if (Lr[0] < tr[0] || Lr[0] > sr[0] || Lr[2] < tr[2] || Lr[2] > sr[2]) return !1;
        const Cr = pr.i.EN,
          br = rr => rr.map((rr => Math.floor(rr / Cr))),
          kr = [br(Lr), br(Kr)],
          [Sr, Rr] = [br(tr), br(sr)];
        for (let pr = Sr[0]; pr <= Rr[0]; pr++)
          for (let rr = Sr[1]; rr <= Rr[1]; rr++)
            for (let Lr = Sr[2]; Lr <= Rr[2]; Lr++) {
              if (kr.some((tr => {
                  let [sr, Kr, Cr] = tr;
                  return (pr - sr) ** 2 + (rr - Kr) ** 2 + (Lr - Cr) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(pr * Cr, rr * Cr, Lr * Cr)) return !1
            }
        return !0
      }
    }
    var Nt = tr(41225),
      yt = tr(1437),
      qt = tr(40872);
    class Bt {
      constructor(rr) {
        this.api = rr, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.jN()
        }), 5e3), this.pacer = new qt.c({
          limit: 2,
          spacingMs: 3e3
        }), this.heldBack = !1, this.stopPacer = void 0, this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.jN()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.stopPacer = this.pacer.subscribe((() => {
          this.heldBack && !this.pacer.isPacing() && (this.heldBack = !1, this.jN())
        })), this.jN()
      }
      resend() {
        this.sent = null, this.jN()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), this.stopPacer(), this.pacer.dispose(), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      jN() {
        var rr, Lr, tr;
        const pr = (0, yt.U)().gameRender(),
          sr = null !== (rr = null === (Lr = null !== (tr = null === pr || void 0 === pr ? void 0 : pr.backing) && void 0 !== tr ? tr : null === pr || void 0 === pr ? void 0 : pr.canvas) || void 0 === Lr ? void 0 : Lr.width) && void 0 !== rr ? rr : 0;
        if (sr <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const Kr = window.innerWidth / window.innerHeight,
          Cr = (0, Nt.b)(sr),
          br = this.sent;
        br && Math.abs(Kr / br.aspect - 1) < .02 && Math.abs(Cr / br.tagScale - 1) < .02 || (this.pacer.tryStart() ? (this.sent = {
          aspect: Kr,
          tagScale: Cr
        }, this.api.sendCommand(`santaView ${Math.round(1e3*Kr)} ${Math.round(1e3*Cr)}`)) : this.heldBack = !0)
      }
    }
    var et = tr(41508);
    const Zt = [20, 9, 20],
      vt = [8, 12],
      wt = .3,
      xt = [.05, .13],
      jt = {
        kind: "smokePuff"
      },
      gt = [245, 250, 255],
      ct = {
        Ky: 900,
        perS: 80
      },
      lt = {
        Ky: 360,
        perS: 34
      };
    class ft {
      constructor(rr) {
        this.api = rr, this.tier = (0, UL.isMobile)() ? lt : ct, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0
      }
      onAfterRender(rr) {
        const Lr = performance.now(),
          tr = 0 === this.lastMs ? 0 : Math.min(Lr - this.lastMs, 250) / 1e3;
        if (this.lastMs = Lr, !this.api.particlesEnabled()) return void this.dispose();
        const pr = Math.hypot(rr[0] - this.last[0], rr[1] - this.last[1], rr[2] - this.last[2]) > 20;
        if (this.last[0] = rr[0], this.last[1] = rr[1], this.last[2] = rr[2], pr && this.dispose(), (pr || Lr >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Lr + 250, this.roofed = this.hasRoof(rr)), this.roofed) return void(this.budget = 0);
        const sr = this.at;
        let Kr;
        sr[0] = rr[0], sr[1] = rr[1] + 7, sr[2] = rr[2], this.system ? (this.budget = Math.min(this.budget + this.tier.perS * tr, this.tier.perS / 4), Kr = Math.floor(this.budget), this.budget -= Kr) : (this.system = this.api.createParticles(this.opts(), {
          pos: sr,
          half: Zt
        }), Kr = Math.floor(this.tier.Ky / 2)), Kr > 0 && (this.system.moveTo(sr, Zt), this.system.emit(Kr))
      }
      dispose() {
        var rr;
        null === (rr = this.system) || void 0 === rr || rr.dispose(), this.system = null
      }
      hasRoof(rr) {
        let [Lr, tr, pr] = rr;
        const sr = Math.floor(Lr),
          Kr = Math.floor(pr);
        let Cr = 0;
        for (let br = Math.floor(tr) + 1; br <= Math.floor(tr) + 16; br++)
          if (Cr = this.api.isSolidToPlayerBlockId(this.api.getBlockId(sr, br, Kr)) ? Cr + 1 : 0, Cr >= 4) return !0;
        return !1
      }
      opts() {
        const [rr, Lr, tr] = gt;
        return {
          texture: jt,
          Ky: this.tier.Ky,
          minLifeTime: vt[0] / et.d,
          maxLifeTime: vt[1] / et.d,
          minEmitPower: 1.1 * et.d * .8,
          maxEmitPower: 1.1 * et.d * 1.2,
          minSize: xt[0],
          maxSize: xt[1],
          emitRate: 0,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [wt, -1, wt],
          colorGradients: [{
            timeFraction: 0,
            minColor: [rr, Lr, tr, 0]
          }, {
            timeFraction: .12,
            minColor: [rr, Lr, tr, .9]
          }, {
            timeFraction: .85,
            minColor: [rr, Lr, tr, .9]
          }, {
            timeFraction: 1,
            minColor: [rr, Lr, tr, 0]
          }],
          blendMode: OL.f.Standard
        }
      }
    }
    var ut = tr(38802);
    const Ht = [{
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
      Et = (0, Kr.memo)((function() {
        const {
          t: rr
        } = (0, yr.z)();
        return (0, Ar.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [Ht.map((Lr => {
            let {
              icon: tr,
              title: pr,
              line: sr
            } = Lr;
            return (0, Ar.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, Ar.jsx)("span", {
                className: "SecretSantaIntroBadge",
                children: (0, Ar.jsx)(Vr.d, {
                  name: tr
                })
              }), (0, Ar.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, Ar.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: rr(pr)
                }), (0, Ar.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: rr(sr)
                })]
              })]
            }, pr)
          })), (0, Ar.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, Ar.jsx)(Vr.d, {
              name: "coins",
              fixedWidth: !0
            }), (0, Ar.jsx)("span", {
              children: rr("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      Yt = "secretSantaIntroShown";
    class Ft {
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
        const Lr = performance.now(),
          tr = this.snowAlpha(Lr);
        if ("off" === this.stage) {
          if (!(tr >= 1 && (!rr || Lr < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", Lr)
        }
        const pr = Math.min(1, (Lr - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (tr >= 1) return void this.draw(pr);
          if (!(Lr < this.armedUntil)) return tr > 0 ? void this.draw(pr * tr) : (this.setStage("off", Lr), void this.draw(0));
          this.armedUntil = 0, this.startIntro(Lr, pr)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(Lr)), this.snowCleared ||= tr <= 0, !(Lr >= this.introUntil || this.snowCleared && tr > 0)) return void this.draw(pr);
          this.fadeOut(Lr, this.drawn)
        }
        const sr = this.outFrom * (1 - (Lr - this.stageAt) / 200);
        sr <= 0 && this.setStage("off", Lr), this.draw(Math.max(0, sr))
      }
      closable(rr) {
        return "intro" === this.stage && rr - this.stageAt >= 1e3
      }
      setStage(rr, Lr) {
        this.stage = rr, this.stageAt = Lr, this.drawClosable(!1)
      }
      startIntro(rr, Lr) {
        const tr = this.introCount();
        Nr.h.setItem(Yt, tr + 1), this.introUntil = rr + (tr < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", rr), this.stageAt = rr - 300 * Lr
      }
      fadeOut(rr, Lr) {
        this.outFrom = Math.max(0, Lr), this.setStage("out", rr)
      }
      introCount() {
        var rr;
        return null !== (rr = Nr.h.getItem(Yt)) && void 0 !== rr ? rr : 0
      }
      snowAlpha(rr) {
        var Lr, tr, pr, sr;
        (null === (Lr = this.fade) || void 0 === Lr || !Lr.isConnected) && rr - this.fadeLookedAt >= 250 && (this.fadeLookedAt = rr, this.fade = document.querySelector(`[${ut.c}]`));
        const Kr = null === (tr = this.fade) || void 0 === tr ? void 0 : tr.style;
        if (!Kr || "none" === Kr.display) return 0;
        const Cr = null !== (pr = null === (sr = Kr.backgroundColor.match(/\d+/g)) || void 0 === sr ? void 0 : sr.slice(0, 3).map(Number)) && void 0 !== pr ? pr : [];
        return 3 === Cr.length && Cr.every((rr => rr >= 200)) && Number(Kr.opacity) || 0
      }
      draw(rr) {
        const Lr = Math.round(100 * rr) / 100;
        this.element && Lr !== this.drawn && (this.drawn = Lr, this.element.style.opacity = String(Lr), this.element.style.display = Lr > 0 ? "flex" : "none")
      }
      drawClosable(rr) {
        this.element && rr !== this.drawnClosable && (this.drawnClosable = rr, this.element.classList.toggle("Closable", rr))
      }
    }
    const it = (0, Kr.memo)((function(rr) {
        let {
          controller: Lr
        } = rr;
        const {
          t: tr
        } = (0, yr.z)(), {
          isTouchScreen: pr
        } = (0, Sr.q)(["isTouchScreen"]), sr = (0, Rr.v)();
        return (0, Kr.useEffect)((() => {
          const rr = () => {
            Lr.close()
          };
          return window.addEventListener("pointerdown", rr, !0), () => {
            window.removeEventListener("pointerdown", rr, !0)
          }
        }), [Lr]), (0, Ar.jsx)("div", {
          ref: Lr.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, Ar.jsxs)("div", {
            className: "SecretSantaSnowTitleCard",
            children: [(0, Ar.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, Ar.jsx)(Vr.d, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), tr("secretSantaHud:titleName")]
            }), (0, Ar.jsx)(Et, {}), !sr && (0, Ar.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, Ar.jsx)(Vr.d, {
                name: pr ? "hand-back-point-up" : "computer-mouse"
              }), tr(pr ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      nt = "SecretSantaMode",
      Dt = pr.i.xZ * pr.i.playerEyeToHeightRatio;

    function Tt(rr) {
      document.body.classList.toggle("SecretSantaPodium", rr)
    }
    const Jt = function(rr, Lr, tr, pr) {
      let {
        localPlayerId: sr
      } = pr;
      const br = new or((() => {
          var rr;
          null === (rr = ar) || void 0 === rr || rr.wrapStarted()
        })),
        kr = new Ft,
        Sr = [0, 0, 0];
      let Rr = null;
      const Nr = [0, 0, 0],
        yr = [0, 0, 0];
      let qr = null,
        Br = null,
        ar = null,
        er = null,
        Zr = null,
        vr = null,
        wr = null;
      const xr = rr => {
          qr && null !== rr && rr !== sr && !wr && (wr = {
            target: rr,
            at: performance.now(),
            first: null
          })
        },
        jr = (rr, Lr) => {
          wr = null, br.pressGift(rr.at, Lr) && (Rr = rr.target)
        },
        gr = (rr, Lr) => {
          if (null === Rr) return;
          if (!rr.readDrawnPosition(Rr, Nr)) return void(Rr = null);
          yr[0] = Lr[0], yr[1] = Lr[1] + Dt, yr[2] = Lr[2];
          const tr = Math.hypot(Nr[0] - Lr[0], Nr[1] - Lr[1], Nr[2] - Lr[2]);
          br.aimAtWrap(function(rr, Lr, tr) {
            const pr = tr[0] - rr[0],
              sr = tr[2] - rr[2],
              Kr = Math.hypot(Lr[0], Lr[2]);
            let Cr = rr[1];
            const br = Kr > 0 ? (pr * Lr[0] + sr * Lr[2]) / Kr : 0;
            br > 0 && (Cr += Lr[1] / Kr * br), Cr = Math.max(tr[1], Math.min(tr[1] + 1.8, Cr));
            const kr = [pr, Cr - rr[1], sr],
              Sr = Math.hypot(kr[0], kr[1], kr[2]),
              Rr = Math.hypot(Lr[0], Lr[1], Lr[2]);
            if (0 === Sr || 0 === Rr) return 0;
            const Nr = (kr[0] * Lr[0] + kr[1] * Lr[1] + kr[2] * Lr[2]) / (Sr * Rr);
            return 180 * Math.acos(Math.max(-1, Math.min(1, Nr))) / Math.PI
          }(yr, rr.getActionRay().direction, Nr), tr) || (Rr = null)
        },
        cr = (rr, Lr, tr) => {
          const pr = [0, 0, 0];
          tr && rr.readDrawnPosition(Lr.target, pr) ? Lr.first ? jr(Lr, function(rr, Lr, tr, pr) {
            const sr = tr[0] - rr[0],
              Kr = tr[1] - rr[1],
              Cr = tr[2] - rr[2],
              br = Math.hypot(sr, Kr, Cr);
            return 0 === br || pr <= 0 ? {
              distance: br,
              awaySpeed: 0
            } : {
              distance: br,
              awaySpeed: (sr * (tr[0] - Lr[0]) + Kr * (tr[1] - Lr[1]) + Cr * (tr[2] - Lr[2])) / br / pr
            }
          }(tr, Lr.first.pos, pr, (performance.now() - Lr.first.at) / 1e3)) : Lr.first = {
            pos: pr,
            at: performance.now()
          } : jr(Lr, null)
        };
      return {
        onCreate: rr => {
          qr = rr, document.body.classList.add(nt), ar = new St(rr, sr), er = new ft(rr), Zr = new Rt(rr), vr = new Bt(rr), Br = (0, Cr.P)((0, Kr.createElement)(Kr.Fragment, null, (0, Kr.createElement)(FL, {
            controller: br
          }), (0, Kr.createElement)(Ir, {
            controller: br
          }), (0, Kr.createElement)(it, {
            controller: kr
          })))
        },
        onClose: () => {
          var rr, Lr, tr, pr;
          document.body.classList.remove(nt), Tt(!1), null === (rr = Br) || void 0 === rr || rr(), Br = null, br.dispose(), null === (Lr = ar) || void 0 === Lr || Lr.dispose(), ar = null, null === (tr = er) || void 0 === tr || tr.dispose(), er = null, Zr = null, null === (pr = vr) || void 0 === pr || pr.dispose(), vr = null, qr = null
        },
        onPlayerAltAction: (rr, Lr, tr, pr, sr, Kr) => {
          xr(Kr)
        },
        onPlayerAttackEntity: (rr, Lr) => {
          xr(Lr)
        },
        onAfterRender: (rr, Lr) => {
          var tr, pr, Kr, Cr;
          const Rr = null !== (tr = qr) && void 0 !== tr && tr.readDrawnPosition(sr, Sr) ? Sr : null;
          wr && qr && cr(qr, wr, Rr), qr && Rr && gr(qr, Rr), br.frame(Lr.cameraHeading, Rr), null === (pr = ar) || void 0 === pr || pr.frame(Lr), null === (Kr = er) || void 0 === Kr || Kr.onAfterRender(Lr.cameraPosition), null === (Cr = Zr) || void 0 === Cr || Cr.frame(Rr), kr.frame(br.getView().shown)
        },
        onReceivedMessageFromServer: (rr, Lr) => {
          var tr;
          if ("secretSantaHint" === rr) br.receiveHint(Lr), null === (tr = ar) || void 0 === tr || tr.receiveHint(Lr);
          else if ("secretSantaStatus" === rr) {
            var pr;
            br.receiveStatus(Lr), null === (pr = ar) || void 0 === pr || pr.receiveStatus(Lr)
          } else if ("secretSantaWrap" === rr) {
            wr && jr(wr, null);
            const {
              santaWrapMs: rr,
              santaWrapDone: tr
            } = Lr;
            br.receiveWrap(rr, tr)
          } else if ("secretSantaMarket" === rr) {
            var sr;
            null === (sr = ar) || void 0 === sr || sr.reset(), br.receiveMarket(Lr)
          } else if ("secretSantaBells" === rr) {
            var Kr;
            const {
              santaBellsLevel: rr
            } = Lr;
            br.receiveBells(rr), null === (Kr = ar) || void 0 === Kr || Kr.setBells(rr)
          } else if ("secretSantaFx" === rr) {
            var Cr;
            const rr = Lr;
            "toTunnel" === rr.santaFxKind && br.snowBlink(), null === (Cr = ar) || void 0 === Cr || Cr.receiveFx(rr)
          } else if ("secretSantaTip" === rr) br.tips.WN(Lr.santaTipMoment);
          else if ("secretSantaFlyover" === rr) {
            var Sr, Rr;
            if (null === (Sr = Zr) || void 0 === Sr || Sr.WN(Lr), kr.receiveFlyover(Lr.santaFlyoverWaitMs), kr.isFirstMatches()) null === (Rr = qr) || void 0 === Rr || Rr.sendCommand("santaLongIntro")
          } else if ("secretSantaPodium" === rr) {
            const {
              santaPodiumShown: rr
            } = Lr;
            var Nr;
            if (Tt(rr), !rr) null === (Nr = vr) || void 0 === Nr || Nr.resend()
          }
        }
      }
    }
  },
  40813: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr,
      f: () => sr
    });
    var pr = tr(388);
    const sr = (0, pr.Ub)([0, 0, -1]),
      Kr = [{
        name: "S",
        bearing: (0, pr.Ub)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, pr.Ub)([-1, 0, 0])
      }, {
        name: "N",
        bearing: sr
      }, {
        name: "W",
        bearing: (0, pr.Ub)([1, 0, 0])
      }]
  },
  40806: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => sr,
      d: () => Kr
    });
    var pr = tr(40813);

    function sr(rr, Lr, tr) {
      return [100 * (tr.mapMaxX - rr) / (tr.mapMaxX - tr.mapMinX), 100 * (Lr - tr.mapMinZ) / (tr.mapMaxZ - tr.mapMinZ)]
    }

    function Kr(rr, Lr, tr, Kr) {
      const [Cr, br] = sr(rr, Lr, Kr), kr = pr.f - tr;
      return {
        rotation: kr,
        transform: `rotate(${kr}rad) translate(-${Cr}%, -${br}%)`
      }
    }
  },
  41508: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => pr,
      f: () => Kr
    });
    const pr = 1 / .6,
      sr = {
        kind: "smokePuff"
      };
    class Kr {
      constructor(rr, Lr, tr) {
        this.style = rr, this.Ky = Lr, this.half = tr, this.particles = null, this.lastFrame = -1
      }
      emit(rr, Lr, tr) {
        let Kr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return tr !== this.lastFrame && (this.lastFrame = tr, this.particles || (this.particles = rr.createParticles(function(rr, Lr) {
          const [
            [tr, Kr, Cr],
            [br, kr, Sr]
          ] = rr.colours;
          return {
            texture: rr.soft ? sr : "square_particle",
            Ky: Lr,
            minLifeTime: rr.life[0] / pr,
            maxLifeTime: rr.life[1] / pr,
            minEmitPower: rr.power[0] * pr,
            maxEmitPower: rr.power[1] * pr,
            minSize: rr.size[0],
            maxSize: rr.size[1],
            emitRate: 0,
            gravity: [0, rr.lift * pr * pr, 0],
            dir1: [-rr.spread, 1, -rr.spread],
            dir2: [rr.spread, 1, rr.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [tr, Kr, Cr, rr.alpha],
              maxColor: [br, kr, Sr, rr.alpha]
            }, {
              timeFraction: 1,
              minColor: [tr, Kr, Cr, 0],
              maxColor: [br, kr, Sr, 0]
            }],
            blendMode: rr.blendMode
          }
        }(this.style, this.Ky), {
          pos: Lr,
          half: this.half
        })), this.particles.moveTo(Lr, this.half), this.particles.emit(Kr), !0)
      }
      dispose() {
        var rr;
        null === (rr = this.particles) || void 0 === rr || rr.stop(), this.particles = null
      }
    }
  },
  41225: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr
    });
    const pr = 1400,
      sr = .45;

    function Kr(rr) {
      return rr < pr ? Math.pow(pr / rr, sr) : 1
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);