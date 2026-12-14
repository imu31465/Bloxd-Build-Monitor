export const id = 31;
export const ids = [31];
export const modules = {
  40262: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => gT,
      d: () => UT,
      h: () => lT,
      i: () => kT,
      j: () => XT
    });
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(4720),
      YT = NT(425),
      GT = NT(4081),
      oT = NT(5984),
      VT = NT(32),
      hT = NT(2517),
      mT = NT(46),
      WT = NT(2541),
      BT = NT(26),
      FT = NT(2454),
      RT = NT(1777),
      ST = NT(11546),
      AT = NT(2485),
      DT = NT(1414),
      MT = NT(40266),
      uT = NT(1513);
    const fT = 7e3;

    function kT() {
      const {
        loadingOverlayVisible: TT,
        openInGameMenuName: wT,
        openEverythingMenuName: NT
      } = (0, BT.i)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]), dT = (0, oT.f)();
      return TT || null !== wT || null !== NT || dT
    }

    function XT(TT, wT, NT) {
      const yT = (0, dT.useRef)(NT);
      yT.current = NT;
      const rT = (0, dT.useRef)({
        card: TT,
        ms: 0
      });
      (0, dT.useEffect)((() => {
        if (wT || null === TT) return;
        rT.current.card !== TT && (rT.current = {
          card: TT,
          ms: 0
        });
        const NT = rT.current,
          dT = performance.now(),
          xT = setTimeout((() => {
            yT.current()
          }), fT - NT.ms);
        return () => {
          clearTimeout(xT), NT.ms += performance.now() - dT
        }
      }), [wT, TT])
    }
    const UT = (0, dT.memo)((function() {
      const {
        isTouchScreen: TT
      } = (0, BT.i)(["isTouchScreen"]), wT = (0, RT.y)();
      (0, xT.e)();
      const NT = (0, GT.l)("showBasicMovementControls"),
        [yT, oT] = (0, dT.useState)("movement"),
        hT = "movement" === yT,
        WT = wT && !1 !== NT;
      (0, dT.useEffect)((() => {
        "padActions" !== yT || WT || oT("done")
      }), [yT, WT]);
      const FT = kT();
      XT("done" === yT ? null : yT, FT, (() => {
        oT("movement" === yT && (0, RT.j)() ? "padActions" : "done")
      }));
      const ST = mT.i.getItem(YT.zb) > 2,
        AT = (!TT || wT) && hT && !1 !== NT,
        DT = "padActions" === yT && WT,
        fT = (0, dT.useRef)(null);
      (0, MT.g)(!ST && !FT && AT, fT), (0, MT.g)(!ST && !FT && DT);
      const UT = !ST && AT;
      return (0, dT.useEffect)((() => {
        UT && !FT && VT.h.Xh("controlsTutorialShown", "movement")
      }), [UT, FT]), ST ? (0, uT.jsx)(eT, {
        showingMovementControls: !1
      }) : (0, uT.jsxs)(uT.Fragment, {
        children: [AT ? (0, uT.jsxs)("div", {
          ref: fT,
          className: rT()("ControlsTutorialDiv", {
            Covered: FT
          }),
          children: [(0, uT.jsx)(lT, {}), (0, uT.jsx)(gT, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, uT.jsx)(gT, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, DT && (0, uT.jsx)(bT, {
          covered: FT
        }), (0, uT.jsx)(eT, {
          showingMovementControls: "done" !== yT
        })]
      })
    }));

    function lT() {
      const TT = (0, RT.y)();
      return (0, uT.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, uT.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), TT && (0, uT.jsx)(FT.b, {
          noaAction: "forward"
        }), !TT && (0, uT.jsxs)(uT.Fragment, {
          children: [(0, uT.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, uT.jsx)(FT.b, {
              noaAction: "forward"
            })
          }), (0, uT.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, uT.jsx)(FT.b, {
              noaAction: "left"
            }), (0, uT.jsx)(FT.b, {
              noaAction: "backward"
            }), (0, uT.jsx)(FT.b, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function bT(TT) {
      let {
        covered: wT
      } = TT;
      const {
        t: NT
      } = (0, DT.G)(), dT = (0, GT.l)("useInventory");
      return (0, uT.jsxs)("div", {
        className: rT()("ControlsTutorialDiv", {
          Covered: wT
        }),
        children: [(0, uT.jsx)(gT, {
          header: NT("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, uT.jsx)(gT, {
          header: NT("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== dT && (0, uT.jsx)(gT, {
          header: NT("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, uT.jsx)(gT, {
          header: NT("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function gT(TT) {
      let {
        header: wT,
        noaAction: NT
      } = TT;
      return (0, uT.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, uT.jsx)("div", {
          className: "KeyHeader",
          children: wT
        }), (0, uT.jsx)(FT.b, {
          noaAction: NT
        })]
      })
    }

    function eT(TT) {
      let {
        showingMovementControls: wT
      } = TT;
      const {
        isTouchScreen: NT
      } = (0, BT.i)(["isTouchScreen"]), yT = (0, RT.y)(), rT = (0, AT.e)("OpenShop"), [xT, YT] = (0, dT.useState)(!1), oT = `SeenShopControls|${(0,WT.i)("connectedGame",(TT=>TT.gameNameWithVariation))}`, FT = () => (!(0, RT.j)() || null !== (0, ST.b)("OpenShop")) && !mT.i.getItem(oT) && hT.b.get("shopInfo") && !wT, DT = () => (YT(!0), mT.i.setItem(oT, !0), (0, RT.j)() || VT.h.Xh("showShopTouchTutorial"), setTimeout((() => {
        YT(!1)
      }), 7e3));
      (0, dT.useEffect)((() => {
        let TT;
        const wT = VT.h.subscribe("showShopTutorial", (() => {
          FT() && (TT = DT())
        }));
        return () => {
          clearTimeout(TT), VT.h.unsubscribe(wT)
        }
      }), [wT]);
      const MT = (0, dT.useRef)();
      return (0, GT.h)("currencyAmounts", (TT => {
        if (FT()) {
          let NT = !1;
          const dT = hT.b.get("shopInfo");
          for (const yT in dT) {
            for (const rT in dT[yT].items) {
              var wT;
              const xT = dT[yT].items[rT];
              if (void 0 !== xT.currency && TT[xT.currency] && xT.cost <= TT[xT.currency].amount && (null === (wT = xT.hidden) || void 0 === wT || !wT)) {
                NT = !0;
                break
              }
            }
            if (NT) break
          }
          NT && (MT.current = DT())
        }
      })), (0, dT.useEffect)((() => () => {
        clearTimeout(MT.current)
      }), [wT]), !xT || yT && !rT ? null : (0, uT.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: NT && !yT ? null : (0, uT.jsx)(gT, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  40465: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => FT,
      f: () => BT,
      i: () => DT,
      k: () => ST,
      o: () => AT,
      p: () => RT,
      r: () => WT
    });
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(40458),
      YT = NT(32),
      GT = NT(4050),
      oT = NT(1505),
      VT = NT(5936),
      hT = NT(40472),
      mT = NT(1513);

    function WT(TT, wT) {
      const NT = (0, dT.useRef)(null);
      return (0, dT.useLayoutEffect)((() => (xT.i.set(TT, NT.current, wT), () => {
        xT.i.set(TT, null)
      })), [TT, wT]), NT
    }
    const BT = {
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
      FT = (0, dT.forwardRef)((function(TT, wT) {
        let {
          slot: NT,
          canvasZone: yT = !1,
          lit: xT = !1,
          label: GT,
          className: oT,
          children: hT,
          ...WT
        } = TT;
        return (0, dT.useEffect)((() => (YT.h.Xh(VT.e), () => {
          YT.h.Xh(VT.e)
        })), []), (0, mT.jsx)("div", {
          ref: wT,
          className: rT()("TouchKeyHit", `TouchSlot${NT}`, oT, {
            CanvasZone: yT
          }),
          ...WT,
          children: (0, mT.jsxs)("div", {
            className: rT()("TouchKey", {
              Lit: xT,
              Labelled: void 0 !== GT
            }),
            children: [hT, void 0 !== GT && (0, mT.jsx)("span", {
              className: "TouchKeyLabel",
              children: GT
            })]
          })
        })
      }));

    function RT(TT, wT) {
      (0, dT.useEffect)((() => () => {
        wT.current && (wT.current = !1, (0, GT.x)(TT, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function ST(TT) {
      const wT = wT => NT => {
        (0, oT.j)(NT.currentTarget, wT), TT(wT, NT.nativeEvent)
      };
      return {
        onPointerDown: wT(!0),
        onPointerUp: wT(!1),
        onPointerCancel: wT(!1)
      }
    }

    function AT(TT, wT) {
      const NT = (0, dT.useRef)(!1);
      RT(TT, NT);
      const yT = (0, dT.useRef)(null),
        rT = (wT, dT) => {
          wT && NT.current && (0, GT.x)(TT, !1, dT), NT.current = wT, (0, GT.x)(TT, wT, dT)
        },
        xT = () => {
          NT.current && (yT.current && (0, oT.j)(yT.current, !1), rT(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, dT.useEffect)((() => {
        wT || xT()
      }), [wT]);
      const YT = (0, hT.b)(xT, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: yT,
        handlers: {
          ...YT,
          ...ST(rT)
        }
      }
    }

    function DT(TT, wT) {
      return TT.filter((TT => null !== TT)).slice(0, wT.length).map(((TT, NT) => {
        const yT = wT[NT];
        return (0, mT.jsx)(dT.Fragment, {
          children: TT.render(yT)
        }, `${TT.id}:${yT}`)
      }))
    }
  },
  40266: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => GT,
      g: () => YT,
      i: () => oT
    });
    var dT = NT(78);
    const yT = new Set,
      rT = new Set;

    function xT() {
      for (const TT of rT) TT()
    }

    function YT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, dT.useEffect)((() => TT ? function() {
        const TT = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return yT.add(TT), xT(), () => {
          yT.delete(TT) && xT()
        }
      }(wT) : void 0), [TT, wT]), (0, dT.useEffect)((() => {
        TT && xT()
      }), [TT, NT])
    }

    function GT() {
      const TT = [];
      for (const {
          element: NT
        }
        of yT) {
        var wT;
        if (null === NT) return {
          anywhere: !0,
          boxes: []
        };
        const dT = null === (wT = NT.current) || void 0 === wT ? void 0 : wT.getBoundingClientRect();
        dT && dT.width > 0 && TT.push(dT)
      }
      return {
        anywhere: !1,
        boxes: TT
      }
    }

    function oT(TT) {
      return rT.add(TT), () => {
        rT.delete(TT)
      }
    }
  },
  40472: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT
    });
    var dT = NT(78);
    const yT = new Set;

    function rT(TT) {
      const wT = new Set(Array.from(TT.touches, (TT => TT.identifier)));
      for (const NT of yT) {
        for (const TT of NT.ids) wT.has(TT) || NT.ids.delete(TT);
        if (0 === NT.ids.size) {
          yT.delete(NT);
          NT.pressesOnPointerDown && "touchstart" === TT.type && Array.from(TT.changedTouches).some((TT => TT.target instanceof Node && NT.element.contains(TT.target))) || NT.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const YT of ["touchstart", "touchmove"]) window.addEventListener(YT, rT, {
        capture: !0,
        passive: !0
      });

    function xT(TT) {
      let {
        pressesOnPointerDown: wT = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const NT = (0, dT.useRef)(TT);
      NT.current = TT;
      const rT = (0, dT.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: wT,
        release: () => {
          NT.current()
        }
      });
      (0, dT.useEffect)((() => {
        const TT = rT.current;
        return () => {
          yT.delete(TT), TT.ids.clear()
        }
      }), []);
      const xT = TT => {
        const wT = rT.current;
        for (const NT of Array.from(TT.changedTouches)) wT.ids.delete(NT.identifier);
        0 === wT.ids.size && yT.delete(wT)
      };
      return {
        onTouchStart: TT => {
          const wT = rT.current;
          wT.element = TT.currentTarget;
          for (const NT of Array.from(TT.changedTouches)) NT.target instanceof Node && TT.currentTarget.contains(NT.target) && wT.ids.add(NT.identifier);
          wT.ids.size > 0 && yT.add(wT)
        },
        onTouchEnd: xT,
        onTouchCancel: xT
      }
    }
  },
  11546: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT,
      d: () => GT,
      e: () => YT
    });
    NT(32);
    var dT = NT(2490),
      yT = NT(1793),
      rT = NT(1777);
    const xT = TT => {
        var wT, NT;
        return (0, rT.j)() && null !== (wT = null === (NT = (0, yT.e)()) || void 0 === NT ? void 0 : NT.getGlyphForNoaAction(TT)) && void 0 !== wT ? wT : null
      },
      YT = "controllerGlyph:",
      GT = TT => TT.startsWith(YT);
    rT.c, dT.g, dT.c
  },
  64731: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => tN
    });
    const dT = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var yT = NT(78),
      rT = NT(4103),
      xT = NT(1318),
      YT = NT.n(xT),
      GT = NT(26),
      oT = NT(1777),
      VT = NT(46),
      hT = NT(1414),
      mT = NT(40262),
      WT = NT(1826),
      BT = NT(32);
    var FT = NT(64739),
      RT = NT(64747);
    const ST = 2 * Math.PI * 17;

    function AT(TT, wT, NT) {
      const {
        santaMarketMinX: dT,
        santaMarketMinZ: yT,
        santaMarketSize: rT
      } = TT;
      return (0, RT.b)(wT, NT, {
        mapMinX: dT,
        mapMaxX: dT + rT,
        mapMinZ: yT,
        mapMaxZ: yT + rT
      })
    }

    function DT(TT) {
      const wT = 100 / 3;
      return [TT % 3 * wT, Math.floor(TT / 3) * wT]
    }

    function MT(TT, wT, NT) {
      return function(TT, wT, NT, dT, yT) {
        const rT = NT / 3,
          xT = TT => Math.min(2, Math.max(0, Math.floor(TT / rT)));
        return 3 * xT(yT - wT) + 2 - xT(dT - TT)
      }(TT.santaMarketMinX, TT.santaMarketMinZ, TT.santaMarketSize, wT, NT)
    }
    const uT = "secretSantaDistrictEntered",
      fT = "data-here";
    class kT {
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
      update(TT, wT, NT, dT, yT) {
        const rT = performance.now(),
          xT = 100 / TT.santaMarketSize,
          YT = 4 + .008 * Math.min(1e3, rT - this.lastAt),
          GT = Math.hypot(wT - this.lastLeft, NT - this.lastTop) > YT * xT;
        this.lastLeft = wT, this.lastTop = NT, this.lastAt = rT;
        const oT = GT ? -1 : this.here,
          VT = function(TT, wT, NT, dT, yT) {
            if (TT >= 0) {
              const wT = 100 / 3,
                [rT, xT] = DT(TT);
              if (NT >= rT - yT && NT <= rT + wT + yT && dT >= xT - yT && dT <= xT + wT + yT) return TT
            }
            return wT
          }(oT, dT, wT, NT, 1.5 * xT);
        if (VT !== this.here) {
          var hT, mT, WT;
          this.here = VT;
          const wT = TT.santaMarketDistricts[VT];
          oT >= 0 && rT - (null !== (hT = this.bannerAt[VT]) && void 0 !== hT ? hT : -1 / 0) >= 8e3 ? (this.bannerAt[VT] = rT, this.bannerSeq++, this.setBanner({
            key: wT,
            seq: this.bannerSeq,
            at: rT
          })) : (null !== (mT = null === (WT = this.getBanner()) || void 0 === WT ? void 0 : WT.key) && void 0 !== mT ? mT : wT) !== wT && this.setBanner(null)
        }
        var BT, FT;
        this.here !== this.drawnHere && (null === (BT = this.drawnCell) || void 0 === BT || BT.removeAttribute(fT), this.drawnCell = yT.querySelector(`[data-district="${this.here}"]`), null === (FT = this.drawnCell) || void 0 === FT || FT.setAttribute(fT, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(TT) {
        null === TT && null === this.banner || (this.banner = TT, BT.h.Xh(uT, TT))
      }
    }

    function XT(TT, wT) {
      if (!TT || "none" === TT.santaHintState || null === TT.santaHintTargetName) return {
        kind: "noGiftee"
      };
      if ("lost" === TT.santaHintState) return {
        kind: "lost"
      };
      var NT;
      if (null !== TT.santaHintScarf) return {
        kind: "look",
        scarf: TT.santaHintScarf,
        hat: null !== (NT = TT.santaHintHat) && void 0 !== NT ? NT : null
      };
      const dT = null === wT || void 0 === wT ? void 0 : wT.santaMarketDistricts[TT.santaHintDistrict];
      return dT ? {
        kind: "district",
        district: dT
      } : {
        kind: "hunting"
      }
    }
    const UT = {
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
      lT = ["blend", "clues", "bells", "tree", "coal"],
      bT = "secretSantaGiftedTipNext";
    const gT = "secretSantaTipChanged";
    class eT {
      constructor() {
        this.shown = null, this.count = 0, this.Gr = null, this.hideTimer = null
      }
      Qh(TT) {
        this.clearTimers(), this.Gr = setTimeout((() => {
          var wT;
          this.Gr = null;
          const {
            tip: NT,
            next: dT
          } = function(TT, wT) {
            if ("caught" === TT || "coaled" === TT) return {
              tip: TT,
              next: wT
            };
            const NT = wT % lT.length;
            return {
              tip: lT[NT],
              next: NT + 1
            }
          }(TT, null !== (wT = VT.i.getItem(bT)) && void 0 !== wT ? wT : 0);
          "gifted" === TT && VT.i.setItem(bT, dT), this.showNow({
            tip: NT,
            id: ++this.count
          })
        }), 700)
      }
      show(TT) {
        this.clearTimers(), this.showNow({
          tip: TT,
          id: ++this.count
        })
      }
      showNaughty(TT, wT) {
        this.clearTimers(), this.showNow({
          tip: "naughty",
          id: ++this.count,
          clue: XT(TT, wT)
        })
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(TT) {
        this.set(TT), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(TT) {
        TT !== this.shown && (this.shown = TT, BT.h.Xh(gT, TT))
      }
      clearTimers() {
        this.Gr && (clearTimeout(this.Gr), this.Gr = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class LT {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = TT, this.minSpanMs = wT, this.element = null, this.animation = null
      }
      bind(TT, wT, NT) {
        this.element = TT, this.run(wT, NT)
      }
      run(TT) {
        var wT;
        let NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (wT = this.animation) || void 0 === wT || wT.cancel(), this.animation = null, !this.element || null === TT) return;
        const dT = Math.max(1, NT, this.minSpanMs),
          yT = dT - NT,
          rT = TT => Math.max(0, Math.min(1, TT / dT));
        this.animation = this.element.animate([this.at(rT(Math.max(0, TT) + yT)), this.at(rT(yT))], {
          duration: Math.max(1, TT),
          fill: "forwards"
        })
      }
    }

    function ET() {
      return new LT((TT => ({
        opacity: .5 + .5 * TT
      })), 5e3)
    }
    class iT {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(TT, wT, NT) {
        var dT, yT;
        this.forgetOldRoundTrips(TT);
        const rT = TT - this.lastPressAt;
        if (this.lastPressAt = TT, rT < this.quietMs() || this.awaitingTimedOut(TT) || "idle" !== this.state || NT || TT < this.cooldownUntil || null === wT) return 0;
        const xT = Math.max(0, wT.awaySpeed) * ((null !== (dT = this.averageRoundTrip) && void 0 !== dT ? dT : 300) / 1e3);
        return wT.distance + xT > 5 ? 0 : (this.state = "predicted", this.predictedAt = TT, 500 + (null !== (yT = this.averageRoundTrip) && void 0 !== yT ? yT : 0))
      }
      Qh(TT, wT, NT) {
        const dT = wT > 0 || !NT,
          yT = "predicted" === this.state;
        return NT && (this.cooldownUntil = TT + 1e3), dT && yT ? this.learnRoundTrip(TT, TT - this.predictedAt) : dT && this.awaitingTimedOut(TT) && (this.timedOutPressAt = null), wT > 0 ? (this.state = "confirmed", yT ? null : {
          kind: "start",
          ms: wT
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: NT
        })
      }
      expired(TT) {
        var wT;
        return !("predicted" !== this.state || TT - this.predictedAt < 1200 + (null !== (wT = this.averageRoundTrip) && void 0 !== wT ? wT : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(TT, TT - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var TT;
        const wT = this.recentRoundTrips.reduce(((TT, wT) => {
          let {
            ms: NT
          } = wT;
          return Math.max(TT, NT)
        }), null !== (TT = this.averageRoundTrip) && void 0 !== TT ? TT : 0);
        return Math.max(300, wT > 0 ? 1.5 * wT + 300 : 1e3)
      }
      awaitingTimedOut(TT) {
        return null !== this.timedOutPressAt && TT - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(TT) {
        for (; this.recentRoundTrips.length > 0 && TT - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(TT, wT) {
        const NT = Math.min(2e3, Math.max(0, wT));
        this.averageRoundTrip = null === this.averageRoundTrip ? NT : this.averageRoundTrip + .3 * (NT - this.averageRoundTrip), this.recentRoundTrips.push({
          at: TT,
          ms: NT
        })
      }
    }
    const cT = "secretSantaHudChanged",
      KT = "SecretSantaHudShown",
      jT = "SecretSantaMatchOrFinish",
      PT = "SecretSantaNaughtyLock",
      qT = ["Wrapping", "Naughty", "Cancelled"],
      zT = {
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
    class sT {
      constructor(TT) {
        this.onWrapStart = TT, this.view = zT, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new LT((TT => ({
          strokeDashoffset: 1 - TT
        }))), this.targetGlow = ET(), this.circleFade = ET(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new iT, this.district = new kT, this.tips = new eT, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = TT => {
          this.map = TT, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = TT => {
          this.arrow = TT, this.drawnArrow = ""
        }, this.bindCountdown = TT => {
          this.countdown.bind(TT, this.hintMsLeft())
        }, this.bindTargetGlow = TT => {
          this.targetGlow.bind(TT, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = TT => {
          this.circleFade.bind(TT, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = TT => {
          var wT;
          this.stopRing(), this.ring = TT, this.ringFill = null !== (wT = null === TT || void 0 === TT ? void 0 : TT.querySelector(".SecretSantaRingFill")) && void 0 !== wT ? wT : null;
          const NT = this.view.naughtyEndsAt - performance.now();
          TT && NT > 0 && this.runRing("Naughty", NT)
        }, this.bindFlash = TT => {
          var wT;
          null === (wT = this.flashAnimation) || void 0 === wT || wT.cancel(), this.flashAnimation = null, this.flash = TT
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(TT) {
        this.district.reset(), this.tips.clear(), this.Xh({
          ...this.view,
          market: TT,
          hint: null,
          nextHintAt: 0,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(TT) {
        TT !== this.view.bells && this.Xh({
          ...this.view,
          bells: TT
        })
      }
      receiveHint(TT) {
        const wT = this.view.hint,
          NT = aT(this.view.nextHintAt, performance.now() + TT.santaHintNextInMs, 1e3),
          dT = NT > this.view.nextHintAt,
          yT = !wT || wT.santaHintContract !== TT.santaHintContract || wT.santaHintDistrict !== TT.santaHintDistrict || wT.santaHintCircleX !== TT.santaHintCircleX || wT.santaHintCircleZ !== TT.santaHintCircleZ,
          rT = "hunting" === TT.santaHintState && (dT || yT) ? this.view.pulse + 1 : this.view.pulse;
        rT !== this.view.pulse && (this.targetFreshAt = performance.now()), this.Xh({
          ...this.view,
          hint: TT,
          nextHintAt: NT,
          pulse: rT
        }), this.restartCountdown()
      }
      receiveStatus(TT) {
        var wT, NT;
        const dT = performance.now(),
          yT = aT(this.view.endsAt, dT + TT.santaStatusMsLeft),
          rT = TT.santaStatusNaughtyMs > 0 ? aT(this.view.naughtyEndsAt, dT + TT.santaStatusNaughtyMs) : 0,
          xT = 0 !== rT && 0 === this.view.naughtyEndsAt,
          YT = null !== (wT = TT.santaStatusTreeLitInMs) && void 0 !== wT ? wT : null,
          GT = null === YT ? 0 : aT(this.view.treeLitAt, dT + YT),
          oT = !0 === TT.santaStatusRush,
          VT = oT && 0 === this.view.rushBannerAt ? dT : this.view.rushBannerAt;
        this.Xh({
          ...this.view,
          status: TT,
          endsAt: yT,
          naughtyEndsAt: rT,
          treeLitAt: GT,
          rush: oT,
          rushBannerAt: VT,
          shown: TT.santaStatusMsLeft > 0
        }), this.scheduleEnd(yT - dT), xT ? (this.runRing("Naughty", TT.santaStatusNaughtyMs), this.tips.showNaughty(this.view.hint, this.view.market)) : 0 === rT && null !== (NT = this.ring) && void 0 !== NT && NT.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(TT, wT) {
        if (!this.view.shown) return;
        const NT = this.wrap.press(TT, wT, this.view.naughtyEndsAt > TT);
        NT > 0 && this.startWrapRing(Math.max(1, NT - (performance.now() - TT)))
      }
      receiveWrap(TT, wT) {
        const NT = this.wrap.Qh(performance.now(), TT, wT);
        "start" === (null === NT || void 0 === NT ? void 0 : NT.kind) ? this.startWrapRing(NT.ms): "end" === (null === NT || void 0 === NT ? void 0 : NT.kind) && this.endWrapRing(NT.done)
      }
      snowBlink() {
        var TT, wT, NT;
        null === (TT = this.flashAnimation) || void 0 === TT || TT.cancel();
        this.flashAnimation = null !== (wT = null === (NT = this.flash) || void 0 === NT ? void 0 : NT.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== wT ? wT : null
      }
      frame(TT, wT) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: NT,
          hint: dT
        } = this.view;
        if (!this.view.shown || !NT || !wT || !this.arrow || !this.map) return;
        const [yT, rT] = AT(NT, wT[0], wT[2]), xT = Math.min(100, Math.max(0, yT)), YT = Math.min(100, Math.max(0, rT)), GT = Math.min(95, Math.max(5, xT)), oT = Math.min(95, Math.max(5, YT)), VT = Math.round(180 * function(TT) {
          return TT - FT.f
        }(TT) / Math.PI), hT = `${GT.toFixed(1)}% ${oT.toFixed(1)}% ${VT}`;
        hT !== this.drawnArrow && (this.drawnArrow = hT, this.arrow.style.left = `${GT.toFixed(1)}%`, this.arrow.style.top = `${oT.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${VT}deg)`), this.district.update(NT, xT, YT, MT(NT, wT[0], wT[2]), this.map);
        const mT = "hunting" === (null === dT || void 0 === dT ? void 0 : dT.santaHintState) ? dT : null,
          WT = null !== mT && function(TT, wT) {
            let [NT, , dT] = wT;
            const {
              santaHintCircleX: yT,
              santaHintCircleZ: rT,
              santaHintCircleR: xT
            } = TT;
            return null !== yT && null !== rT && xT > 0 && Math.hypot(NT - yT, dT - rT) <= xT
          }(mT, wT);
        WT !== this.drawnInCircle && (this.drawnInCircle = WT, this.map.toggleAttribute("data-in-circle", WT))
      }
      dispose() {
        var TT;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(jT), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (TT = this.flashAnimation) || void 0 === TT || TT.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(KT, PT), this.view = zT
      }
      Xh(TT) {
        this.view = TT, document.body.classList.toggle(KT, TT.shown), document.body.classList.toggle(PT, TT.shown && 0 !== TT.naughtyEndsAt), TT.shown && (this.clearFinishEnd(), document.body.classList.add(jT)), BT.h.Xh(cT, TT, !0)
      }
      scheduleEnd(TT) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.Xh({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(jT)
          }), 13e3)
        }), TT)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var TT;
        return "hunting" === (null === (TT = this.view.hint) || void 0 === TT ? void 0 : TT.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const TT = this.hintMsLeft();
        this.countdown.run(TT), this.targetGlow.run(TT, this.targetFadeMs()), this.circleFade.run(TT, this.targetFadeMs())
      }
      runRing(TT, wT) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(TT);
        const [NT, dT] = "Wrapping" === TT ? [ST, 0] : [0, ST], yT = [{
          strokeDashoffset: NT
        }, {
          strokeDashoffset: dT
        }], rT = this.ringFill.animate(yT, {
          duration: wT,
          fill: "forwards"
        });
        this.ringAnimation = rT, "Naughty" === TT && (rT.onfinish = () => {
          this.ringAnimation === rT && this.stopRing()
        })
      }
      startWrapRing(TT) {
        this.runRing("Wrapping", TT), this.onWrapStart()
      }
      endWrapRing(TT) {
        const wT = this.ring;
        if (null === wT || void 0 === wT || !wT.classList.contains("Wrapping")) return;
        var NT, dT;
        TT ? null === (NT = this.ringAnimation) || void 0 === NT || NT.finish() : null === (dT = this.ringAnimation) || void 0 === dT || dT.pause();
        wT.classList.toggle("Cancelled", !TT);
        const yT = wT.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: TT ? 1.6 : .8
        }], {
          duration: TT ? 350 : 300,
          easing: TT ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = yT, yT.onfinish = () => {
          this.ringEndAnimation === yT && this.stopRing()
        }
      }
      stopRing() {
        var TT, wT, NT;
        null === (TT = this.ringAnimation) || void 0 === TT || TT.cancel(), null === (wT = this.ringEndAnimation) || void 0 === wT || wT.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (NT = this.ring) || void 0 === NT || NT.classList.remove(...qT)
      }
    }

    function aT(TT, wT) {
      return 0 === TT || wT - TT > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? wT : Math.min(TT, wT)
    }
    var pT = NT(1513);
    const nT = "secretSantaControlsShown",
      vT = (0, yT.memo)((function(TT) {
        let {
          controller: wT
        } = TT;
        const {
          isTouchScreen: NT
        } = (0, GT.i)(["isTouchScreen"]), dT = (0, oT.y)(), {
          t: rT
        } = (0, hT.G)(), xT = (0, WT.j)(cT, wT.getView()).shown, BT = (0, mT.i)(), [FT] = (0, yT.useState)((() => {
          var TT;
          return null !== (TT = VT.i.getItem(nT)) && void 0 !== TT ? TT : 0
        })), [RT, ST] = (0, yT.useState)(FT >= 2), [AT, DT] = (0, yT.useState)(!1), MT = (0, yT.useRef)(!1), uT = NT && !dT, fT = !RT && AT && xT && !uT;
        return (0, yT.useEffect)((() => {
          if (!xT || AT || RT) return;
          const TT = setTimeout((() => {
            DT(!0)
          }), 16500);
          return () => {
            clearTimeout(TT)
          }
        }), [xT, AT, RT]), (0, yT.useEffect)((() => {
          !fT || BT || MT.current || (MT.current = !0, VT.i.setItem(nT, FT + 1))
        }), [fT, BT, FT]), (0, yT.useEffect)((() => {
          !RT && AT && xT && uT && (wT.tips.show("give"), VT.i.setItem(nT, FT + 1), ST(!0))
        }), [RT, AT, xT, uT, wT, FT]), (0, mT.j)(fT ? "secretSanta" : null, BT, (() => {
          ST(!0)
        })), fT ? (0, pT.jsxs)("div", {
          className: YT()("ControlsTutorialDiv", {
            Covered: BT
          }),
          children: [(0, pT.jsx)(mT.h, {}), (0, pT.jsx)(mT.c, {
            header: "Jump",
            noaAction: "jump"
          }), (0, pT.jsx)(mT.c, {
            header: rT("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), dT && (0, pT.jsx)(mT.c, {
            header: rT("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var JT = NT(93),
      OT = NT(1763),
      CT = NT(40465),
      ZT = NT(5936);

    function IT() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const tT = (0, yT.memo)((function(TT) {
      let {
        controller: wT,
        aim: NT
      } = TT;
      const dT = (0, WT.j)(cT, wT.getView()).shown,
        {
          clientEscMenuOptions: rT
        } = (0, GT.i)(["clientEscMenuOptions"]),
        xT = rT.touchActionButtons ? CT.f.Context : CT.f.Primary,
        [YT, oT] = (0, yT.useState)(IT);
      return (0, WT.i)(ZT.e, (() => {
        oT(IT())
      })), dT && null !== YT && void 0 !== YT && YT.isConnected ? (0, JT.createPortal)((0, pT.jsx)(QT, {
        aim: NT,
        slot: xT
      }, xT), YT) : null
    }));

    function QT(TT) {
      let {
        aim: wT,
        slot: NT
      } = TT;
      const {
        t: dT
      } = (0, hT.G)();
      return (0, pT.jsx)(CT.d, {
        ref: wT.bindKey,
        slot: NT,
        className: "SecretSantaGiveKey",
        label: dT("secretSantaHud:giveKey"),
        ...(0, CT.k)((TT => {
          TT && wT.press()
        })),
        children: (0, pT.jsx)(OT.d, {
          name: "gift"
        })
      })
    }
    var HT = NT(884);

    function Tw(TT, wT, NT) {
      const dT = NT[0] - TT[0],
        yT = NT[2] - TT[2],
        rT = Math.hypot(wT[0], wT[2]);
      let xT = TT[1];
      const YT = rT > 0 ? (dT * wT[0] + yT * wT[2]) / rT : 0;
      YT > 0 && (xT += wT[1] / rT * YT), xT = Math.max(NT[1], Math.min(NT[1] + 1.8, xT));
      const GT = [dT, xT - TT[1], yT],
        oT = Math.hypot(GT[0], GT[1], GT[2]),
        VT = Math.hypot(wT[0], wT[1], wT[2]);
      if (0 === oT || 0 === VT) return 0;
      const hT = (GT[0] * wT[0] + GT[1] * wT[1] + GT[2] * wT[2]) / (oT * VT);
      return 180 * Math.acos(Math.max(-1, Math.min(1, hT))) / Math.PI
    }
    const ww = [1, .82, .3],
      Nw = HT.e.FW * HT.e.playerEyeToHeightRatio;
    class dw {
      constructor(TT, wT) {
        this.api = TT, this.give = wT, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = TT => {
          this.key = TT, this.shownCheckedAt = -1 / 0, TT || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(TT, wT, NT) {
        this.refreshShown();
        const dT = this.shown && wT && !NT ? this.XW(TT, wT) : null;
        this.setPicked(dT), null !== dT && this.drawRing(dT)
      }
      press() {
        const TT = performance.now();
        null === this.picked || TT - this.lastSentAt < 300 || (this.lastSentAt = TT, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const TT = performance.now();
        if (TT - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = TT;
          const wT = this.key;
          this.setShown(null !== wT && null !== wT.offsetParent && "visible" === getComputedStyle(wT).visibility)
        }
      }
      setShown(TT) {
        TT !== this.shown && (this.shown = TT, document.body.classList.toggle("SecretSantaGiveKeyOn", TT))
      }
      XW(TT, wT) {
        const {
          api: NT,
          drawn: dT,
          eye: yT
        } = this;
        return yT[0] = wT[0], yT[1] = wT[1] + Nw, yT[2] = wT[2], this.candidates.length = 0, NT.forEachEntity((rT => {
            if (NT.isLocalPlayer(rT) || !NT.isEntityInteractable(rT) || !NT.isEntityDrawn(rT) || !NT.readDrawnPosition(rT, dT)) return;
            const xT = Math.hypot(dT[0] - wT[0], dT[1] - wT[1], dT[2] - wT[2]);
            if (xT > 5 || Tw(yT, TT.cameraDirection, dT) > 90) return;
            const YT = this.feet[this.candidates.length] ??= [0, 0, 0];
            YT[0] = dT[0], YT[1] = dT[1], YT[2] = dT[2], this.candidates.push({
              id: rT,
              feet: YT,
              distance: xT
            })
          })),
          function(TT, wT, NT, dT) {
            var yT, rT;
            let xT = null,
              YT = 1 / 0;
            for (const GT of NT) {
              const NT = Tw(TT, wT, GT.feet);
              NT > 20 || (NT < YT || NT === YT && null !== xT && GT.distance < xT.distance) && dT(GT) && (xT = GT, YT = NT)
            }
            return null !== (yT = null === (rT = xT) || void 0 === rT ? void 0 : rT.id) && void 0 !== yT ? yT : null
          }(TT.cameraPosition, TT.cameraDirection, this.candidates, (TT => this.canSee(yT, TT.feet)))
      }
      canSee(TT, wT) {
        const {
          api: NT
        } = this, dT = wT[0] - TT[0], yT = wT[1] + 1.2 - TT[1], rT = wT[2] - TT[2], xT = Math.ceil(Math.hypot(dT, yT, rT) / .25);
        for (let YT = 1; YT < xT; YT++) {
          const wT = YT / xT;
          if (NT.isSolidToPlayerBlockId(NT.getBlockId(Math.floor(TT[0] + dT * wT), Math.floor(TT[1] + yT * wT), Math.floor(TT[2] + rT * wT)))) return !1
        }
        return !0
      }
      setPicked(TT) {
        var wT, NT;
        TT !== this.picked && (this.picked = TT, null === (wT = this.key) || void 0 === wT || null === (NT = wT.firstElementChild) || void 0 === NT || NT.classList.toggle("Lit", null !== TT), null === TT && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(TT) {
        const {
          anchor: wT
        } = this;
        if (!this.api.readDrawnPosition(TT, wT)) return;
        wT[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const TT = [],
            wT = [];
          for (let NT = 0; NT < 40; NT++) {
            const dT = NT / 40 * Math.PI * 2,
              [yT, rT] = [Math.cos(dT), Math.sin(dT)];
            TT.push(.48 * yT, 0, .48 * rT, .66 * yT, 0, .66 * rT);
            const [xT, YT] = [2 * NT, 2 * NT + 1], [GT, oT] = [(NT + 1) % 40 * 2, (NT + 1) % 40 * 2 + 1];
            wT.push(xT, YT, oT, xT, oT, GT, xT, oT, YT, xT, GT, oT)
          }
          return {
            positions: TT,
            indices: wT
          }
        }(), {
          rgb: ww,
          alpha: .9
        }, wT));
        const NT = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = NT, this.ringScale[2] = NT, this.api.setGameMesh(this.ring, {
          anchor: wT,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var yw = NT(40474),
      rw = NT(37589),
      xw = NT(1332),
      Yw = NT(1501),
      Gw = NT(40498);
    const ow = (0, yT.memo)((function(TT) {
      let {
        controller: wT,
        naughtyEndsAt: NT
      } = TT;
      return (0, pT.jsxs)("div", {
        ref: wT.bindRing,
        className: "SecretSantaRing",
        children: [(0, pT.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, pT.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, pT.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: ST,
              strokeDashoffset: ST
            }
          })]
        }), NT > 0 && (0, pT.jsx)(Vw, {
          endsAt: NT
        })]
      })
    }));

    function Vw(TT) {
      let {
        endsAt: wT
      } = TT;
      const {
        t: NT
      } = (0, hT.G)(), dT = (0, Gw.i)(wT);
      return dT <= 0 ? null : (0, pT.jsxs)(Yw.d, {
        level: 3,
        surface: "hud",
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, pT.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, pT.jsx)(OT.d, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", NT("secretSantaHud:naughty")]
        }), (0, pT.jsx)("span", {
          children: NT("secretSantaHud:naughtyWait", {
            seconds: dT
          })
        })]
      })
    }
    const hw = "user-magnifying-glass",
      mw = "eyes",
      Ww = "tree-christmas",
      Bw = {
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

    function Fw(TT) {
      return TT && Bw[TT] || "snowflake"
    }
    const Rw = "SecretSantaDistrictBanner",
      Sw = {
        animationDuration: "2200ms"
      },
      Aw = (0, yT.memo)((function(TT) {
        let {
          controller: wT
        } = TT;
        const {
          t: NT
        } = (0, hT.G)(), dT = (0, WT.j)(uT, wT.district.getBanner()), [rT, xT] = (0, yT.useState)(null), GT = function(TT) {
          const [wT, NT] = (0, yT.useState)(-1);
          return (0, yT.useEffect)((() => {
            if (!TT) return;
            const {
              seq: wT,
              element: dT
            } = TT, yT = () => {
              const TT = null === dT.nextElementSibling;
              return TT && NT(wT), TT
            };
            if (yT() || !dT.parentElement) return;
            const rT = new MutationObserver((() => {
              yT() && rT.disconnect()
            }));
            return rT.observe(dT.parentElement, {
              childList: !0
            }), () => {
              rT.disconnect()
            }
          }), [TT]), wT
        }(rT);
        return dT && dT.seq !== GT ? (0, pT.jsxs)(Yw.d, {
          level: 3,
          surface: "hud",
          className: YT()(Rw, `District-${dT.key}`),
          style: Sw,
          onAnimationEnd: TT => {
            TT.target === TT.currentTarget && xT({
              seq: dT.seq,
              element: TT.currentTarget
            })
          },
          children: [(0, pT.jsx)(Yw.d, {
            as: "span",
            level: 2,
            className: "SecretSantaDistrictBannerIcon",
            children: (0, pT.jsx)(OT.d, {
              name: Fw(dT.key)
            })
          }), NT(`secretSantaHud:district_${dT.key}`)]
        }, dT.seq) : null
      }));
    var Dw = NT(2541),
      Mw = NT(1487);
    const uw = "\x01",
      fw = "\x02";

    function kw(TT) {
      let {
        scarf: wT,
        className: NT
      } = TT;
      const {
        t: dT
      } = (0, hT.G)();
      return (0, pT.jsxs)("span", {
        className: YT()("SecretSantaScarf", `Scarf-${wT}`, NT),
        children: [(0, pT.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), dT(`secretSantaHud:scarfName_${wT}`)]
      })
    }
    const Xw = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAhiSURBVHic7Z3NbyLnHce/z/AywOKOQX6RnY3Xa4fNhjarKk262kpppV62p16r/gu99FJVzanKIWqUW9VjLr30Rcqtp+6lVTdqV5us0qrakmbdOAY7JDEE+xlgYICZpwdmyDDGhoFhnsH7fC6rNQw8+n2Yhy/M8/ADBFwhvAcwKYqiZADsALgO4DYh5A5j7BkAIIR8yhh7AOAhgE8A7FNKT3iPeRLCLCCRTqd3JEm6DuAlQsgdAHkA18YcVwRQsIR8YJrmJ41GYx9AO6BxeyJUAtLpdH6Kgo9jlJCCT0OeGa4CFEXZAbBDCPkGY+w2gDs+FHwcRQAPCCEPGWOPrelqf87PeS6BCkilUhuRSGRHkqQ8gO9PU3Aluoprch7PJvK4JucBAEW9gMN2AUW9ANqreB1WEcADAH8xTbNgGMa+pmmfeX2QaZmrALvgkUjkeccr/FkAy5M+RkK6gi05j63EC9iS81iPb194/y86ByjpBZTaH6KkF9A2m16GfArg0D5DDMP4aN5CfBVgJxXG2AuEkFenKTgA3Ei+MnHBx+EU8qT1vtfDB0IYY+8SQj70O2HNJOCcaHjV67SyZU0n/Vd6fpYhjaXULqCk96erUtvze3GREHLkZ+T1KmAoGkqSdHeagq/Ht7El53Ej+fLcCz6OUruAJ61HKOkFfNE58Hp4kRByZJrmvWkj7zgB02bxIeyC29NKQrri5fDAaJvNofePaYR4/QxyRoAf0dBOKrnUy6Eu+DhsIXvao5kS1kWRd0iAoii/AvDjWaOhEl31OtCFgPYqfkTeP1BKX7P/MBCgKMrfAHx3kkdxRsMbyVcubcHHQXsVPGm9P03kvU8p/R5sAdYr/xfn3dtrFn9a8fgZ5E1K6Wu2gAP3tBNkNLysjIm8RUrpti2AOW/5ycZvEJNkxIiMmCQHOeZLh2ao0Hp1NA0Vv6++PnQbpZRERx3UNTvomh0AdRBCBiJikowoiQU19oWkbWj9oluFN9C78P4jBThhjKHD2uiY/SjrFBKXkoiQiH+jX0C6po5672TigrsZK8CNU0gTFBKJDE1Xl11I19ShGSqaRh1aT0WX6TM9nmcBbkxmQDc06NAAYCBElhKISTIIpFmfgisGM6AZav9V7kPB3cwswM1AiNEXEpFiiBMZMSm+EELsgmu9/jzeNrW5Pp/vAtwYZhctdNEy+v+3hcStMyQMaIaKevckkIK7mbsAN18JaQDA4MwIMvI6o6FmqIE853kELsCNM/ICGJwZfkZeZzSs98K1WoW7ADcdc3Tk9SLEaxbnSegEOHF/Bjkv8vodDYMk1ALcjIq8tc7nC1VwN+HOhGMwmbHQxceiC7gMCAGcEQI4IwRwRgjgjBDAGSGAM0IAZ4QAzggBnBECOCMEcMYWUHT+sW7U+IzmEqOZZ668FWF/HW3t+hgsTfxj9Q0sRbLYiO9iI7aLjfguliLZgIe82GimimrvENXup6j2Ds8IIIQcAUAEAGRZXgGQc+7l6rAWvuyVUdQfYytfxrfvtBC70oIkmejqcTAzHOt/eF/TtYlEe7iSPYXyzOdYv7mPA+MR3iv/E9SojPrK/ADA73Rd/3sU/TWKbymK8i3rxpFLn+OpFlZ3i1jd7c9WLbqERjWLZiWLRjUDs/t0LVmMRHtILqtIZihSGRVyeuKl6QcA3qOUvgXnFTFK6Y8URfk5IeSHk+z7Sip1JJX6QEijmkWzmkGjkkWzejmnq5RdcOtfj9gb/P5kFx/uS5LWmfA2IeSnjLFfenn09EoN6ZUa1m9+DDiE0PIa2vRrXgcbCuR0E+nV2rQFH4IQ8lvG2K/dOyrPXBOmlJ4sL3va1jsSpxCjG7WEZNGoZEIrRE43kcqoSC73pxUp6u9qilHbWQO5KB+J9aBsHEPZOAaAISG0vIaulgxiGGeIJXSkV2tzK/gkcFkV4RSy+eJ/0dGSaFQz1hmSnZuQWEIfFDuZoYgl+F/QD8WylHiqhexWC9mtMgAMhKjl9ZkSlp1U0qu10BTcTSgEuHELmTTyzhANuRFKAW7ckbdFl6B+ttaPvFq/4OnV2kIU3M1CCHBjC1m/+THildniIW/Et6GcEQI4IwRwRgjgjBDAGSGAM0IAZ4QAzggBnBECOCMEcEYI4IwQwBkhgDNCAGeEAM4IAZwRAjgjBHBGCOCMEMAZIYAz5wk4dW5b2iuf4OFHZbT08P70V1jQuwYeFys4rAxtHClaNT3DyHVBVreHdwD8DAD2yjXslfv7xq6uLCG3mcVzGxnkNrNIygu5tMg39K6BUkXFYUVFqari+HTkz16+Y9X0DOdVb58QUmCM3Xc3dTiq1nFUreOv/+6fILaQF7dXkdu8nBsz3JQqKv5XPrmo4E7uW7Uc2a3v3CY+y8vL32SM/QDAqwC+M2kvsNxmFrnNDJ7bzAQi5DCAlXGliorDar3/Kq9MvCftFMA/ALxLCPnz6enpv0bd6cIuSlZDn5cA3AZwd5qmbLeurw2mq6srS14OnYh5CDg+1VCq9qeVvbLn3xm1m7/ds3qNfXBRr8qJ+4j50ZYwKUeH3j/8EOKHAGfBSxUVetfwcvhM7Q+n7qTnR2POpBzFre21wbSVXfK+MWMaAVTTrWLXsVeueS04/GwA6lsvST/6j2WXkshZ7x2TCplEgLPghxUVVPO8UWNuLXDn1k3Vj+bMk0TeUQImjIYXEVgT6KD6CfvSEtEp5Nb1NcAhYK984nfBA2mDzqujdkJRlK/P2oU1t5mF3u15iYY2Z7qiUkr/w6PvfCh6yvvVFvcCfG9D6xehEODGh8gbeGfsaQmlADcjhNwdcXYUAdwLe8HdLIQAN4qi7DDG1iRJSgCAaZptQsixX9FQIBAIBALBU8D/AWYl8SKImmzgAAAAAElFTkSuQmCC",
      antlers: "data:image/png;base64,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"
    };

    function Uw(TT) {
      let {
        hat: wT,
        className: NT
      } = TT;
      const {
        t: dT
      } = (0, hT.G)();
      return (0, pT.jsxs)("span", {
        className: YT()("SecretSantaHat", `Hat-${wT}`, NT),
        children: [(0, pT.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: Xw[wT],
          alt: "",
          draggable: !1
        }), dT(`secretSantaHud:hatName_${wT}`)]
      })
    }

    function lw(TT) {
      let {
        district: wT,
        className: NT
      } = TT;
      const {
        t: dT
      } = (0, hT.G)();
      return (0, pT.jsxs)("span", {
        className: YT()("SecretSantaDistrictName", void 0 !== wT && `District-${wT}`, NT),
        children: [(0, pT.jsx)(OT.d, {
          name: Fw(wT)
        }), " ", void 0 !== wT ? dT(`secretSantaHud:district_${wT}`) : "?"]
      })
    }

    function bw(TT) {
      let {
        scarf: wT,
        hat: NT
      } = TT;
      const {
        t: dT
      } = (0, hT.G)();
      return (0, pT.jsx)(pT.Fragment, {
        children: gw(dT("secretSantaHud:lookName", {
          scarf: uw,
          hat: fw
        }), (0, pT.jsx)(kw, {
          scarf: wT
        }), (0, pT.jsx)(Uw, {
          hat: NT
        }))
      })
    }

    function gw(TT) {
      for (var wT = arguments.length, NT = new Array(wT > 1 ? wT - 1 : 0), dT = 1; dT < wT; dT++) NT[dT - 1] = arguments[dT];
      const rT = [];
      return TT.split(uw).forEach(((TT, wT) => {
        wT > 0 && rT.push(NT[0]), TT.split(fw).forEach(((TT, wT) => {
          wT > 0 && rT.push(NT[1]), rT.push(TT)
        }))
      })), rT.map(((TT, wT) => (0, pT.jsx)(yT.Fragment, {
        children: TT
      }, wT)))
    }
    const ew = {
        circle: {
          icon: hw,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: hw,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: Ww,
          text: "secretSantaHud:targetLit"
        }
      },
      Lw = (0, yT.memo)((function(TT) {
        var wT, NT, dT;
        let {
          controller: rT,
          market: xT,
          hint: GT,
          nextHintAt: oT,
          pulse: VT,
          rush: mT
        } = TT;
        const {
          t: WT
        } = (0, hT.G)(), BT = (0, Dw.m)("hiddenPlayerNames"), FT = null !== (wT = null === GT || void 0 === GT ? void 0 : GT.santaHintState) && void 0 !== wT ? wT : "none", RT = null !== (NT = null === GT || void 0 === GT ? void 0 : GT.santaHintTargetName) && void 0 !== NT ? NT : null, ST = null !== RT && (0, pT.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, Mw.f)(RT, BT)
        }), AT = "hunting" === FT && null !== GT, DT = AT && !0 === GT.santaHintTreeLit, MT = function(TT, wT) {
          const [NT, dT] = (0, yT.useState)(null);
          wT && (null === NT || void 0 === NT ? void 0 : NT.contract) !== TT && dT({
            contract: TT,
            until: performance.now() + 1e4
          });
          const rT = (null === NT || void 0 === NT ? void 0 : NT.contract) === TT ? NT.until : 0,
            xT = (0, Gw.i)(rT);
          0 !== rT && 0 === xT && dT({
            contract: TT,
            until: 0
          });
          return wT && xT > 0
        }(null !== (dT = null === GT || void 0 === GT ? void 0 : GT.santaHintContract) && void 0 !== dT ? dT : 0, AT && GT.santaHintCircleR > 0 && !DT && !mT), uT = AT && !0 === GT.santaHintCatchUp, fT = XT(GT, xT);
        let kT, UT = `${FT}-${null!==RT&&void 0!==RT?RT:""}`;
        if ("noGiftee" === fT.kind) kT = WT("secretSantaHud:finding");
        else if ("lost" === fT.kind) kT = (0, pT.jsxs)(pT.Fragment, {
          children: [(0, pT.jsx)(OT.d, {
            name: "snowflake",
            className: "SecretSantaLostLineIcon"
          }), " ", gw(WT("secretSantaHud:lostLine", {
            name: uw
          }), ST)]
        });
        else if ("look" === fT.kind) {
          var lT;
          UT += `-scarf-${fT.scarf}-${null!==(lT=fT.hat)&&void 0!==lT?lT:""}`, kT = gw(WT("secretSantaHud:lookingFor", {
            name: uw,
            clue: fw
          }), ST, (0, pT.jsx)(iw, {
            scarf: fT.scarf,
            hat: fT.hat
          }))
        } else {
          const TT = "district" === fT.kind ? fT.district : void 0;
          UT += `-district-${null!==TT&&void 0!==TT?TT:"?"}`, kT = gw(WT("secretSantaHud:findIn", {
            name: uw,
            district: fw
          }), ST, (0, pT.jsx)(lw, {
            district: TT,
            className: "SecretSantaClueChip"
          }))
        }
        const [bT, gT] = (0, yT.useState)({
          key: UT,
          pulse: VT
        });
        bT.key !== UT && gT({
          key: UT,
          pulse: VT
        });
        const eT = bT.key === UT && VT !== bT.pulse;
        return (0, pT.jsxs)(Yw.d, {
          level: 3,
          surface: "hud",
          className: YT()("SecretSantaTarget", `State-${FT}`),
          children: [kT, "hunting" === FT && (0, pT.jsxs)(pT.Fragment, {
            children: [(0, pT.jsx)(Ew, {
              controller: rT,
              nextHintAt: oT,
              note: DT ? "lit" : MT ? uT ? "catchUp" : "circle" : null
            }), eT && (0, pT.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, VT)]
          })]
        }, UT)
      }));

    function Ew(TT) {
      let {
        controller: wT,
        nextHintAt: NT,
        note: dT
      } = TT;
      const {
        t: rT
      } = (0, hT.G)(), xT = (0, Gw.i)(NT), [YT, GT] = (0, yT.useState)(null), [oT, VT] = (0, yT.useState)(null);
      (0, yT.useLayoutEffect)((() => {
        if (!YT) return;
        const TT = () => {
          const TT = YT.offsetWidth,
            wT = YT.offsetHeight;
          VT((NT => NT && NT.width === TT && NT.height === wT ? NT : {
            width: TT,
            height: wT
          }))
        };
        TT();
        const wT = new ResizeObserver(TT);
        return wT.observe(YT), () => {
          wT.disconnect()
        }
      }), [YT]);
      return (0, pT.jsxs)(pT.Fragment, {
        children: [(0, pT.jsx)("div", {
          ref: GT,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: oT && oT.width > 8 && oT.height > 8 && (0, pT.jsx)("svg", {
            viewBox: `0 0 ${oT.width} ${oT.height}`,
            children: (0, pT.jsx)("path", {
              ref: wT.bindCountdown,
              d: `M${oT.width/2} 2H${oT.width-2}V${oT.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === dT ? (0, pT.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, pT.jsx)(OT.d, {
            name: "arrows-rotate"
          }), " ", rT("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, xT)
          })]
        }) : (0, pT.jsx)(Kw, {
          kind: dT
        }, dT)]
      })
    }

    function iw(TT) {
      let {
        scarf: wT,
        hat: NT
      } = TT;
      return (0, pT.jsxs)(pT.Fragment, {
        children: [(0, pT.jsx)(kw, {
          scarf: wT,
          className: "SecretSantaClueChip"
        }), null !== NT && (0, pT.jsxs)(pT.Fragment, {
          children: [(0, pT.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, pT.jsx)(Uw, {
            hat: NT,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function Kw(TT) {
      let {
        kind: wT
      } = TT;
      const {
        t: NT
      } = (0, hT.G)(), {
        icon: dT,
        text: yT
      } = ew[wT];
      return (0, pT.jsxs)("div", {
        className: YT()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${wT}`),
        children: [(0, pT.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, pT.jsx)(OT.d, {
            name: dT
          })
        }), " ", NT(yT)]
      })
    }
    const jw = "SecretSantaTip",
      Pw = (0, yT.memo)((function(TT) {
        let {
          controller: wT
        } = TT;
        const {
          t: NT
        } = (0, hT.G)(), dT = (0, WT.j)(gT, wT.tips.getShown());
        return dT ? (0, pT.jsxs)(Yw.d, {
          level: 3,
          surface: "panel",
          className: YT()(jw, {
            Naughty: "naughty" === dT.tip
          }),
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, pT.jsx)(Yw.d, {
            as: "span",
            level: 2,
            className: "SecretSantaTipIcon",
            children: (0, pT.jsx)(OT.d, {
              name: UT[dT.tip]
            })
          }), (0, pT.jsx)("span", {
            className: "SecretSantaTipText",
            children: "naughty" === dT.tip ? (0, pT.jsxs)(pT.Fragment, {
              children: [(0, pT.jsx)("span", {
                className: "SecretSantaTipTitle",
                children: NT("secretSantaHud:naughty")
              }), (0, pT.jsx)("span", {
                className: "SecretSantaTipLine",
                children: (0, pT.jsx)(qw, {
                  clue: dT.clue
                })
              }), (0, pT.jsx)("span", {
                className: "SecretSantaTipRule",
                children: NT("secretSantaHud:naughtyRule")
              })]
            }) : (0, pT.jsxs)(pT.Fragment, {
              children: [(0, pT.jsxs)("span", {
                className: "SecretSantaTipTitle",
                children: [(0, pT.jsx)(OT.d, {
                  name: "lightbulb"
                }), " ", NT("secretSantaHud:tipTitle")]
              }), (0, pT.jsx)("span", {
                className: "SecretSantaTipLine",
                children: NT(`secretSantaHud:tip_${dT.tip}`)
              })]
            })
          })]
        }, dT.id) : null
      }));

    function qw(TT) {
      let {
        clue: wT
      } = TT;
      const {
        t: NT
      } = (0, hT.G)();
      switch (wT.kind) {
        case "look":
          return (0, pT.jsx)(pT.Fragment, {
            children: gw(NT("secretSantaHud:naughtyLook", {
              clue: uw
            }), null === wT.hat ? (0, pT.jsx)(kw, {
              scarf: wT.scarf
            }) : (0, pT.jsx)(bw, {
              scarf: wT.scarf,
              hat: wT.hat
            }))
          });
        case "district":
          return (0, pT.jsx)(pT.Fragment, {
            children: gw(NT("secretSantaHud:naughtyDistrict", {
              district: uw
            }), (0, pT.jsx)(lw, {
              district: wT.district
            }))
          });
        case "hunting":
          return (0, pT.jsx)(pT.Fragment, {
            children: NT("secretSantaHud:naughtyHunting")
          });
        case "lost":
          return (0, pT.jsx)(pT.Fragment, {
            children: NT("secretSantaHud:naughtyLost")
          });
        case "noGiftee":
          return (0, pT.jsx)(pT.Fragment, {
            children: NT("secretSantaHud:naughtyNoGiftee")
          });
        default:
          return wT
      }
    }
    var zw = NT(2454);
    const sw = "SecretSantaNextStep",
      aw = (0, yT.memo)((function(TT) {
        let {
          controller: wT
        } = TT;
        const {
          status: NT,
          hint: dT,
          market: yT,
          bells: rT
        } = (0, WT.j)(cT, wT.getView()), xT = function(TT, wT, NT, dT) {
          if (!0 !== (null === TT || void 0 === TT ? void 0 : TT.santaStatusFirstMatch)) return null;
          if (0 !== dT) return {
            kind: "santaClose"
          };
          if ("lost" === (null === wT || void 0 === wT ? void 0 : wT.santaHintState)) return {
            kind: "lost"
          };
          if (!wT || "hunting" !== wT.santaHintState || null === wT.santaHintTargetName) return {
            kind: "blend"
          };
          if (null !== wT.santaHintScarf) return {
            kind: "look",
            scarf: wT.santaHintScarf
          };
          const yT = null === NT || void 0 === NT ? void 0 : NT.santaMarketDistricts[wT.santaHintDistrict];
          return yT ? {
            kind: "district",
            district: yT
          } : {
            kind: "blend"
          }
        }(NT, dT, yT, rT);
        return xT ? (0, pT.jsxs)(Yw.d, {
          level: 3,
          surface: "hud",
          className: YT()(sw, {
            Danger: "santaClose" === xT.kind
          }),
          children: [(0, pT.jsx)(OT.d, {
            name: "santaClose" === xT.kind ? "bells" : "arrow-right",
            className: "SecretSantaNextStepIcon",
            "aria-hidden": "true"
          }), (0, pT.jsx)("span", {
            className: "SecretSantaNextStepText",
            children: (0, pT.jsx)(pw, {
              step: xT
            })
          })]
        }) : null
      }));

    function pw(TT) {
      let {
        step: wT
      } = TT;
      const {
        t: NT
      } = (0, hT.G)(), {
        isTouchScreen: dT
      } = (0, GT.i)(["isTouchScreen"]), yT = (0, oT.y)();
      switch (wT.kind) {
        case "santaClose":
          return (0, pT.jsx)(pT.Fragment, {
            children: NT("secretSantaHud:stepSantaClose", {
              points: 100
            })
          });
        case "lost":
          return (0, pT.jsx)(pT.Fragment, {
            children: NT("secretSantaHud:stepLost")
          });
        case "district":
          return (0, pT.jsx)(pT.Fragment, {
            children: gw(NT("secretSantaHud:stepDistrict", {
              district: uw
            }), (0, pT.jsxs)("span", {
              className: YT()("SecretSantaDistrictName", `District-${wT.district}`),
              children: [(0, pT.jsx)(OT.d, {
                name: Fw(wT.district)
              }), " ", NT(`secretSantaHud:district_${wT.district}`)]
            }))
          });
        case "look":
          return dT && !yT ? (0, pT.jsx)(pT.Fragment, {
            children: gw(NT("secretSantaHud:stepLookTouch", {
              clue: uw,
              give: NT("secretSantaHud:giveKey")
            }), (0, pT.jsx)(kw, {
              scarf: wT.scarf
            }))
          }) : (0, pT.jsx)(pT.Fragment, {
            children: gw(NT("secretSantaHud:stepLookKey", {
              clue: uw,
              key: fw
            }), (0, pT.jsx)(kw, {
              scarf: wT.scarf
            }), (0, pT.jsx)(zw.b, {
              noaAction: "alt-fire",
              className: "SecretSantaNextStepKey"
            }))
          });
        case "blend":
          return (0, pT.jsx)(pT.Fragment, {
            children: NT("secretSantaHud:stepBlend")
          });
        default:
          return wT
      }
    }
    const nw = "SecretSantaRushBanner",
      vw = {
        animationDuration: "4500ms"
      },
      Jw = (0, yT.memo)((function(TT) {
        let {
          shownAt: wT
        } = TT;
        const {
          t: NT
        } = (0, hT.G)(), dT = (0, Gw.i)(0 === wT ? 0 : wT + 4500);
        return 0 === wT || 0 === dT ? null : (0, pT.jsxs)(Yw.d, {
          level: 3,
          className: nw,
          style: vw,
          children: [(0, pT.jsx)(Yw.d, {
            as: "span",
            level: 2,
            className: "SecretSantaRushIcon",
            children: (0, pT.jsx)(OT.d, {
              name: "bells"
            })
          }), (0, pT.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, pT.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: NT("secretSantaHud:rushTitle")
            }), (0, pT.jsx)("span", {
              className: "SecretSantaRushLine",
              children: NT("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function Ow(TT) {
      let {
        litAt: wT,
        hunters: NT
      } = TT;
      const {
        t: dT
      } = (0, hT.G)(), yT = (0, Gw.i)(wT);
      return (0, pT.jsxs)("span", {
        className: YT()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: yT <= 0
        }),
        children: [(0, pT.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, pT.jsx)(OT.d, {
            name: Ww
          })
        }), " ", yT > 0 ? dT("secretSantaHud:treeLightsOn", {
          seconds: yT
        }) : dT(NT > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function Cw(TT) {
      let {
        on: wT
      } = TT;
      return (0, pT.jsx)("span", {
        className: YT()("SecretSantaTreeLightString", {
          On: wT
        }),
        "aria-hidden": "true"
      })
    }
    const Zw = (0, yT.memo)((function(TT) {
      var wT, NT;
      let {
        controller: yT,
        market: rT,
        hint: xT,
        pulse: GT,
        treeLightsOn: oT,
        santaDistricts: VT
      } = TT;
      const {
        t: mT
      } = (0, hT.G)(), WT = null !== (wT = null === xT || void 0 === xT ? void 0 : xT.santaHintState) && void 0 !== wT ? wT : "none", BT = "hunting" === WT && xT ? xT.santaHintDistrict : -1, FT = null !== (NT = null === rT || void 0 === rT ? void 0 : rT.santaMarketDistricts) && void 0 !== NT ? NT : dT, RT = "hunting" === WT && rT && xT ? function(TT, wT) {
        const {
          santaHintCircleX: NT,
          santaHintCircleZ: dT,
          santaHintCircleR: yT,
          santaHintContract: rT
        } = wT;
        if (null === NT || null === dT || yT <= 0) return null;
        const [xT, YT] = AT(TT, NT, dT), GT = 200 * yT / TT.santaMarketSize, oT = tw(xT), VT = Math.sqrt(Math.max(0, (GT / 2) ** 2 - (oT - xT) ** 2)), hT = tw(YT - VT >= 9 ? YT - VT : YT + VT);
        return {
          left: xT,
          top: YT,
          size: GT,
          contract: rT,
          badgeLeft: oT,
          badgeTop: hT
        }
      }(rT, xT) : null;
      return (0, pT.jsxs)(Yw.d, {
        level: 3,
        ref: yT.bindMap,
        className: YT()("SecretSantaMinimap", `State-${WT}`, {
          WithCircle: null !== RT
        }),
        children: [(0, pT.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, pT.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: FT.map(((TT, wT) => (0, pT.jsxs)("div", {
            className: YT()("SecretSantaDistrict", `District-${TT}`, {
              Target: wT === BT
            }),
            "data-district": wT,
            children: [(0, pT.jsx)(Yw.d, {
              as: "span",
              level: 2,
              className: "SecretSantaDistrictIcon",
              children: (0, pT.jsx)(OT.d, {
                name: Fw(TT)
              })
            }), (0, pT.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: mT(`secretSantaHud:district_${TT}`)
            }), "greatTree" === TT && (0, pT.jsx)(Cw, {
              on: oT
            })]
          }, TT)))
        }), BT >= 0 && (0, pT.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: Iw(BT),
          children: [(0, pT.jsx)("div", {
            ref: yT.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, pT.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, GT)]
        }), VT.map((TT => (0, pT.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: Iw(TT),
          "aria-label": mT("secretSantaHud:santaArea"),
          children: (0, pT.jsx)(Yw.d, {
            as: "span",
            level: 2,
            className: "SecretSantaSantaBadge",
            children: (0, pT.jsx)(OT.d, {
              name: mw
            })
          })
        }, TT))), RT && (0, pT.jsxs)("div", {
          ref: yT.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, pT.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${RT.left}%`,
              top: `${RT.top}%`,
              width: `${RT.size}%`,
              height: `${RT.size}%`
            }
          }, RT.contract), (0, pT.jsx)(Yw.d, {
            as: "span",
            level: 2,
            className: "SecretSantaCircleBadge",
            style: {
              left: `${RT.badgeLeft}%`,
              top: `${RT.badgeTop}%`
            },
            children: (0, pT.jsx)(OT.d, {
              name: hw
            })
          }, `badge-${RT.contract}`)]
        }), (0, pT.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, pT.jsx)("div", {
            ref: yT.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, pT.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, pT.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, pT.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, pT.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === WT && (0, pT.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, pT.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, pT.jsx)(OT.d, {
              name: "snowflake"
            })
          }), (0, pT.jsx)("span", {
            className: "SmallTextBold",
            children: mT("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function Iw(TT) {
      const [wT, NT] = DT(TT);
      return {
        left: `${wT}%`,
        top: `${NT}%`
      }
    }

    function tw(TT) {
      return Math.min(91, Math.max(9, TT))
    }

    function Qw(TT) {
      let {
        bells: wT
      } = TT;
      return (0, pT.jsx)("div", {
        className: YT()("SecretSantaFrost", `Bells-${wT}`),
        "aria-hidden": "true",
        children: (0, pT.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function Hw(TT) {
      let {
        bells: wT
      } = TT;
      const {
        t: NT
      } = (0, hT.G)();
      return (0, pT.jsxs)("span", {
        className: YT()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${wT}`),
        children: [(0, pT.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, pT.jsx)(OT.d, {
            name: "bell"
          })
        }), " ", NT(2 === wT ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const TN = [],
      wN = [Rw, nw, jw, sw];

    function NN(TT) {
      var wT, NT;
      let {
        controller: dT
      } = TT;
      const yT = (0, WT.j)(cT, dT.getView());
      return (0, pT.jsxs)(pT.Fragment, {
        children: [yT.shown && (0, pT.jsx)(Qw, {
          bells: yT.bells
        }), (0, pT.jsx)("div", {
          ref: dT.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, pT.jsx)(ow, {
          controller: dT,
          naughtyEndsAt: yT.naughtyEndsAt
        }), yT.shown && (0, pT.jsxs)(pT.Fragment, {
          children: [(0, pT.jsx)(GN, {
            controller: dT,
            status: yT.status,
            endsAt: yT.endsAt,
            bells: yT.bells,
            treeLitAt: yT.treeLitAt,
            rush: yT.rush,
            rushBannerAt: yT.rushBannerAt
          }), (0, pT.jsx)(dN, {
            controller: dT,
            market: yT.market,
            hint: yT.hint,
            pulse: yT.pulse,
            treeLightsOn: 0 !== yT.treeLitAt,
            rush: yT.rush,
            santaDistricts: null !== (wT = null === (NT = yT.status) || void 0 === NT ? void 0 : NT.santaStatusSantaDistricts) && void 0 !== wT ? wT : TN
          }), (0, pT.jsx)(yw.g, {
            children: (0, pT.jsx)(Lw, {
              controller: dT,
              market: yT.market,
              hint: yT.hint,
              nextHintAt: yT.nextHintAt,
              pulse: yT.pulse,
              rush: yT.rush
            })
          })]
        })]
      })
    }

    function dN(TT) {
      let {
        controller: wT,
        market: NT,
        hint: dT,
        pulse: rT,
        treeLightsOn: xT,
        rush: GT,
        santaDistricts: oT
      } = TT;
      const {
        t: VT
      } = (0, hT.G)(), [mT, WT] = (0, yT.useState)(null);
      (0, ZT.r)(mT, yN);
      const BT = GT ? oT : TN;
      return (0, pT.jsx)("div", {
        ref: WT,
        className: YT()("SecretSantaMapPanel", {
          WithLegendRoom: GT
        }),
        children: (0, pT.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, pT.jsx)(Zw, {
            controller: wT,
            market: NT,
            hint: dT,
            pulse: rT,
            treeLightsOn: xT,
            santaDistricts: BT
          }), GT && (0, pT.jsxs)(Yw.d, {
            level: 3,
            surface: "hud",
            className: YT()("SecretSantaMapLegend", {
              Empty: 0 === BT.length
            }),
            children: [(0, pT.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, pT.jsx)(OT.d, {
                name: mw
              })
            }), (0, pT.jsx)("span", {
              children: VT("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function yN(TT) {
      const wT = () => {
        const wT = TT.getBoundingClientRect();
        let NT = 0;
        for (const TT of YN()) TT.left < wT.right && TT.right > wT.left && (NT = Math.max(NT, TT.bottom));
        const dT = (0, ZT.o)(wT.left, wT.right, NT);
        rN(TT, "--ss-map-top", NT + 6), rN(TT, "--ss-map-bottom", null === dT ? null : (0, ZT.j)(TT) - dT + 6)
      };
      wT();
      const NT = xN(wT);
      return {
        layout: wT,
        clear: () => {
          NT(), TT.style.removeProperty("--ss-map-top"), TT.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function rN(TT, wT, NT) {
      const dT = null === NT ? "" : `${Math.ceil(NT)}px`;
      TT.style.getPropertyValue(wT) !== dT && TT.style.setProperty(wT, dT)
    }

    function xN(TT) {
      const wT = document.querySelector(`.${rw.r}`),
        NT = new ResizeObserver(TT);
      for (const rT of [document.querySelector(`.${rw.n}`), wT]) rT && NT.observe(rT);
      const dT = new MutationObserver(TT),
        yT = null === wT || void 0 === wT ? void 0 : wT.querySelector(".TopRightElementsRight");
      return yT && dT.observe(yT, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        NT.disconnect(), dT.disconnect()
      }
    }

    function YN() {
      const TT = `.${rw.r}`,
        wT = document.querySelectorAll(`.${rw.n}, ${TT} .TopRightIcon:not(.TopRightTray *), ${TT} .CondensedSocialBarInner`);
      return Array.from(wT, (TT => TT.getBoundingClientRect())).filter((TT => TT.width > 0 && TT.height > 0))
    }
    const GN = (0, yT.memo)((function(TT) {
      let {
        controller: wT,
        status: NT,
        endsAt: dT,
        bells: rT,
        treeLitAt: xT,
        rush: YT,
        rushBannerAt: GT
      } = TT;
      const {
        t: oT
      } = (0, hT.G)(), [VT, mT] = (0, yT.useState)(null);
      return function(TT) {
        (0, yT.useLayoutEffect)((() => {
          if (!TT) return;
          const wT = document.documentElement;
          let NT = 0,
            dT = window.innerWidth;
          const yT = () => {
              TT.style.removeProperty("top");
              const dT = YN(),
                yT = Array.from(TT.children).filter((TT => TT instanceof HTMLElement && !wN.some((wT => TT.classList.contains(wT))))),
                rT = TT.getBoundingClientRect(),
                xT = TT => {
                  const wT = rT.left + TT.offsetLeft,
                    NT = rT.top + TT.offsetTop;
                  return {
                    left: wT,
                    right: wT + TT.offsetWidth,
                    top: NT,
                    bottom: NT + TT.offsetHeight
                  }
                },
                YT = yT.map(xT);
              let GT = 0;
              for (let TT = 0; TT < dT.length; TT++) {
                let TT = GT;
                for (const wT of YT)
                  for (const NT of dT) {
                    wT.left < NT.right + rw.m && wT.right > NT.left - rw.m && wT.top + GT < NT.bottom + 4 && wT.bottom + GT > NT.top && (TT = Math.max(TT, Math.ceil(NT.bottom + 4 - wT.top)))
                  }
                if (TT === GT) break;
                GT = TT
              }
              GT > 0 && (TT.style.top = `${TT.getBoundingClientRect().top+GT}px`);
              const oT = TT.querySelector(`:scope > .${sw}`),
                VT = Math.max(0, ...[...YT, ...oT ? [xT(oT)] : []].map((TT => TT.bottom - rT.top)));
              (0, xw.k)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (NT = Math.max(NT, Math.ceil(TT.getBoundingClientRect().top + VT)), wT.style.setProperty("--ss-top-bar-bottom", `${NT}px`))
            },
            rT = () => {
              window.innerWidth !== dT && (dT = window.innerWidth, NT = 0), yT()
            };
          yT();
          const xT = new ResizeObserver(yT);
          xT.observe(TT);
          const YT = xN(yT),
            GT = new MutationObserver((TT => {
              TT.some((TT => {
                const wT = TT.target instanceof Element ? TT.target : TT.target.parentElement;
                return !(null !== wT && void 0 !== wT && wT.closest(".SecretSantaClock"))
              })) && yT()
            }));
          GT.observe(TT, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const oT = new MutationObserver((TT => {
              TT.some((TT => TT.target instanceof Element && TT.target.classList.contains("Chat"))) && yT()
            })),
            VT = document.querySelector(".TopLeftElements");
          return VT && oT.observe(VT, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", rT), () => {
            xT.disconnect(), YT(), GT.disconnect(), oT.disconnect(), window.removeEventListener("resize", rT), wT.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [TT])
      }(VT), (0, pT.jsxs)("div", {
        ref: mT,
        className: "SecretSantaTop",
        children: [(0, pT.jsxs)(Yw.d, {
          level: 3,
          surface: "hud",
          className: "SecretSantaTopBar",
          children: [(0, pT.jsx)(oN, {
            endsAt: dT,
            rush: YT
          }), NT && (0, pT.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, pT.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, pT.jsx)(OT.d, {
                name: "star"
              }), " ", NT.santaStatusPoints]
            }, NT.santaStatusPoints), (0, pT.jsx)("span", {
              className: "SecretSantaRank",
              children: oT("secretSantaHud:rank", {
                rank: NT.santaStatusRank,
                players: NT.santaStatusPlayers
              })
            })]
          })]
        }), NT && (0, pT.jsx)(VN, {
          status: NT,
          bells: rT,
          treeLitAt: xT
        }), (0, pT.jsx)(aw, {
          controller: wT
        }), (0, pT.jsx)(Aw, {
          controller: wT
        }), (0, pT.jsx)(Jw, {
          shownAt: GT
        }), (0, pT.jsx)(Pw, {
          controller: wT
        })]
      })
    }));

    function oN(TT) {
      let {
        endsAt: wT,
        rush: NT
      } = TT;
      const dT = (0, Gw.i)(wT);
      return 0 === wT ? (0, pT.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, pT.jsxs)("span", {
        className: YT()("SecretSantaClock", {
          Rush: NT,
          Urgent: dT <= 30
        }),
        children: [(0, pT.jsx)(OT.d, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, pT.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, Gw.b)(dT)
        }, NT ? dT : void 0)]
      })
    }
    const VN = (0, yT.memo)((function(TT) {
      let {
        status: wT,
        bells: NT,
        treeLitAt: dT
      } = TT;
      const {
        t: yT
      } = (0, hT.G)(), rT = Math.min(2, Math.max(0, wT.santaStatusHunters)), xT = wT.santaStatusScarf, YT = (0, pT.jsx)(bw, {
        scarf: xT,
        hat: wT.santaStatusHat
      });
      let GT = (0, pT.jsx)("span", {
        children: gw(yT("secretSantaHud:youWearLook", {
          look: uw
        }), YT)
      });
      if (wT.santaStatusKnown) {
        const TT = wT.santaStatusHatKnown ? gw(yT("secretSantaHud:spottedLook", {
          look: uw
        }), YT) : gw(yT("secretSantaHud:spottedScarf", {
          scarf: uw
        }), (0, pT.jsx)(kw, {
          scarf: xT
        }));
        GT = (0, pT.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, pT.jsx)(OT.d, {
            name: "eye"
          }), " ", TT]
        })
      }
      let oT = null;
      return 0 !== dT ? oT = (0, pT.jsx)(Ow, {
        litAt: dT,
        hunters: rT
      }) : 0 !== NT ? oT = (0, pT.jsx)(Hw, {
        bells: NT
      }) : rT > 0 && (oT = (0, pT.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, pT.jsx)(OT.d, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", yT(1 === rT ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, pT.jsxs)(Yw.d, {
        level: 3,
        surface: "hud",
        className: "SecretSantaYouTab",
        children: [oT, GT]
      }, rT)
    }));
    var hN = NT(3777);
    const mN = [226, 36, 52],
      WN = [246, 250, 255],
      BN = [168, 214, 255],
      FN = [24, 24, 28],
      RN = [44, 44, 50],
      SN = [112, 112, 122],
      AN = [255, 112, 36];

    function DN(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [TT[0], TT[1], TT[2], NT],
        maxColor: [wT[0], wT[1], wT[2], NT]
      }, {
        timeFraction: 1,
        minColor: [TT[0], TT[1], TT[2], 0],
        maxColor: [wT[0], wT[1], wT[2], 0]
      }]
    }

    function MN(TT, wT, NT) {
      let [dT, yT, rT] = TT;
      return {
        pos1: [dT - wT, yT, rT - wT],
        pos2: [dT + wT, yT + NT, rT + wT]
      }
    }

    function uN(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const NT = .45 * wT;
      return [{
        texture: "square_particle",
        ...MN(TT, NT, 1.4 * wT),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * wT,
        maxSize: .34 * wT,
        manualEmitCount: Math.round(26 * wT),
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
        colorGradients: DN(RN, SN, .95),
        hideDist: 48,
        blendMode: hN.g.Standard
      }, {
        texture: "square_particle",
        ...MN(TT, .6 * NT, 1.2 * wT),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * wT),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [FN[0], FN[1], FN[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [FN[0], FN[1], FN[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: hN.g.Standard
      }, {
        texture: "glint",
        ...MN(TT, .7 * NT, 1.2 * wT),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * wT),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: DN(AN, mN),
        hideDist: 48,
        blendMode: hN.g.Add
      }]
    }

    function fN(TT, wT) {
      return {
        texture: "glint",
        ...MN(TT, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: wT,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: DN(WN, BN),
        hideDist: 16,
        blendMode: hN.g.Add
      }
    }
    var kN = NT(120);
    const XN = "harp_pling",
      UN = "cloth1",
      lN = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      bN = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      gN = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      eN = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      LN = "keysJingle",
      EN = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      iN = [.6, 1.35],
      cN = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function KN(TT, wT) {
      return 1 === wT ? TT : {
        ...TT,
        manualEmitCount: Math.max(1, Math.round(TT.manualEmitCount * wT))
      }
    }
    class jN {
      constructor(TT, wT) {
        this.api = TT, this.localPlayerId = wT, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, kN.isMobile)() ? .6 : 1, TT.preloadSounds([XN, LN, UN])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(TT) {
        const wT = this.hint;
        this.hint = TT, "none" !== TT.santaHintState && (wT && wT.santaHintContract === TT.santaHintContract ? null === wT.santaHintScarf && null !== TT.santaHintScarf ? this.play(bN) : null === wT.santaHintHat && null !== TT.santaHintHat && this.play(gN) : this.play(lN))
      }
      receiveStatus(TT) {
        (TT.santaStatusKnown && !this.spotted || TT.santaStatusHatKnown && !this.hatSpotted) && this.play(eN), this.spotted = TT.santaStatusKnown, this.hatSpotted = TT.santaStatusHatKnown;
        const wT = !0 === TT.santaStatusRush;
        if (wT !== this.rush) {
          if (this.rush = wT, wT) {
            const [TT, wT] = iN;
            this.api.playSound(this.localPlayerId, LN, TT, wT), this.play(cN)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, UN, .5, 1.2)
      }
      setBells(TT) {
        this.bells = TT;
        const wT = EN[TT],
          [NT, dT] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((TT, yT) => {
          var rT;
          const [xT, YT] = null !== (rT = wT[yT]) && void 0 !== rT ? rT : [0, 1], GT = Math.min(1, xT * NT), oT = YT * dT;
          var VT;
          (0 === GT && TT.target > 0 && TT.sound && this.stopLater(TT), TT.target = GT, GT > 0 && oT !== TT.rate) && (TT.rate = oT, null === (VT = TT.sound) || void 0 === VT || VT.rate(oT))
        }))
      }
      receiveFx(TT) {
        let {
          santaFxKind: wT,
          santaFxAt: NT
        } = TT;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === wT) NT && this.burst(uN(NT));
          else if ("toTunnel" === wT) this.later(300, (() => {
          const [TT, wT, NT] = this.ahead();
          this.burst([fN([TT, wT - 1, NT], 36)])
        }));
        else {
          const [TT, wT, NT] = this.ahead();
          this.burst(uN([TT, wT - .6, NT], .8))
        }
      }
      frame(TT) {
        const {
          cameraPosition: wT,
          cameraDirection: NT
        } = TT;
        this.camera[0] = wT[0], this.camera[1] = wT[1], this.camera[2] = wT[2], this.look[0] = NT[0], this.look[1] = NT[1], this.look[2] = NT[2];
        const dT = performance.now(),
          yT = Math.min(.1, (dT - (this.lastFrameAt || dT)) / 1e3);
        this.lastFrameAt = dT;
        for (const xT of this.layers) {
          if (0 === xT.volume && 0 === xT.target && !xT.sound) continue;
          xT.target > 0 && !xT.sound && (xT.sound = this.api.playSound(this.localPlayerId, LN, 0, xT.rate, void 0, !0));
          const TT = (xT.target > xT.volume ? 3 : 1.2) * yT;
          var rT;
          if (xT.volume = xT.target > xT.volume ? Math.min(xT.target, xT.volume + TT) : Math.max(xT.target, xT.volume - TT), xT.volume <= 0 && 0 === xT.target) this.silence(xT);
          else null === (rT = xT.sound) || void 0 === rT || rT.setRelativeVolume(xT.volume)
        }
      }
      dispose() {
        for (const TT of this.timers) window.clearTimeout(TT);
        this.timers.clear();
        for (const TT of this.layers) TT.target = 0, this.silence(TT)
      }
      silence(TT) {
        var wT;
        null === (wT = TT.sound) || void 0 === wT || wT.stop(), TT.sound = null, TT.volume = 0
      }
      stopLater(TT) {
        const wT = TT.sound,
          NT = window.setTimeout((() => {
            this.timers.delete(NT), TT.sound === wT && 0 === TT.target && this.silence(TT)
          }), TT.volume / 1.2 * 1e3 + 150);
        this.timers.add(NT)
      }
      ahead() {
        const [TT, wT, NT] = this.camera, [dT, yT, rT] = this.look;
        return [TT + 1.8 * dT, wT + 1.8 * yT - .35, NT + 1.8 * rT]
      }
      later(TT, wT) {
        const NT = window.setTimeout((() => {
          this.timers.delete(NT), wT()
        }), TT);
        this.timers.add(NT)
      }
      play(TT) {
        for (const [wT, NT, dT] of TT) 0 === wT ? this.api.playSound(this.localPlayerId, XN, NT, dT) : this.later(wT, (() => {
          this.api.playSound(this.localPlayerId, XN, NT, dT)
        }))
      }
      burst(TT) {
        for (const wT of TT) this.api.playParticleEffect(KN(wT, this.particleShare))
      }
    }
    class PN {
      constructor(TT) {
        this.api = TT, this.wait = null
      }
      Qh(TT) {
        const wT = performance.now();
        this.wait = {
          min: TT.santaFlyoverMin,
          max: TT.santaFlyoverMax,
          start: TT.santaFlyoverStart,
          until: wT + TT.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: wT
        }
      }
      frame(TT) {
        const wT = this.wait;
        if (!wT) return;
        const NT = performance.now(),
          dT = NT - wT.lastFrameAt;
        wT.lastFrameAt = NT, NT > wT.until ? this.wait = null : null !== wT.loadedAt ? (wT.settledFrames = dT <= 60 ? wT.settledFrames + 1 : 0, wT.settledFrames >= 6 && NT - wT.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : TT && this.isLoaded(wT, TT) && (wT.loadedAt = NT)
      }
      isLoaded(TT, wT) {
        let {
          min: NT,
          max: dT,
          start: yT
        } = TT;
        if (wT[0] < NT[0] || wT[0] > dT[0] || wT[2] < NT[2] || wT[2] > dT[2]) return !1;
        const rT = HT.e.ph,
          xT = TT => TT.map((TT => Math.floor(TT / rT))),
          YT = [xT(wT), xT(yT)],
          [GT, oT] = [xT(NT), xT(dT)];
        for (let VT = GT[0]; VT <= oT[0]; VT++)
          for (let TT = GT[1]; TT <= oT[1]; TT++)
            for (let wT = GT[2]; wT <= oT[2]; wT++) {
              if (YT.some((NT => {
                  let [dT, yT, rT] = NT;
                  return (VT - dT) ** 2 + (TT - yT) ** 2 + (wT - rT) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(VT * rT, TT * rT, wT * rT)) return !1
            }
        return !0
      }
    }
    var qN = NT(1553);
    class zN {
      constructor(TT) {
        this.api = TT, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.Kh()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.Kh()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.Kh()
      }
      resend() {
        this.sent = null, this.Kh()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      Kh() {
        var TT, wT, NT;
        const dT = (0, qN.$)().gameRender(),
          yT = null !== (TT = null === dT || void 0 === dT ? void 0 : dT.backing) && void 0 !== TT ? TT : null === dT || void 0 === dT ? void 0 : dT.canvas,
          rT = null !== (wT = null === yT || void 0 === yT ? void 0 : yT.width) && void 0 !== wT ? wT : 0,
          xT = null !== (NT = null === yT || void 0 === yT ? void 0 : yT.height) && void 0 !== NT ? NT : 0;
        if (rT <= 0 || xT <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const YT = window.innerWidth / window.innerHeight,
          GT = function(TT, wT) {
            const NT = Math.max(TT, wT);
            return NT < 1400 ? Math.pow(1400 / NT, .45) : 1
          }(rT, xT),
          oT = this.sent;
        if (oT && Math.abs(YT / oT.aspect - 1) < .02 && Math.abs(GT / oT.tagScale - 1) < .02) return;
        this.sent = {
          aspect: YT,
          tagScale: GT
        };
        const VT = {
          santaViewAspect: YT,
          santaTagScale: GT
        };
        this.api.sendMessageToServer("secretSantaView", VT)
      }
    }
    var sN = NT(64583),
      aN = NT(64588),
      pN = NT(40319);
    const nN = [{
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
      vN = (0, yT.memo)((function() {
        const {
          t: TT
        } = (0, hT.G)();
        return (0, pT.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [nN.map((wT => {
            let {
              icon: NT,
              title: dT,
              line: yT,
              points: rT
            } = wT;
            return (0, pT.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, pT.jsx)(Yw.d, {
                as: "span",
                level: 2,
                className: "SecretSantaIntroBadge",
                children: (0, pT.jsx)(OT.d, {
                  name: NT
                })
              }), (0, pT.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, pT.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: TT(dT)
                }), (0, pT.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: TT(yT, {
                    points: rT
                  })
                })]
              })]
            }, dT)
          })), (0, pT.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, pT.jsx)(OT.d, {
              name: "coins",
              fixedWidth: !0
            }), (0, pT.jsx)("span", {
              children: TT("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      JN = "secretSantaIntroShown";
    class ON {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = TT => {
          this.element = TT, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(TT) {
        this.armedUntil = performance.now() + TT + 3e3
      }
      close() {
        const TT = performance.now();
        this.closable(TT) && this.fadeOut(TT, 1)
      }
      frame(TT) {
        const wT = performance.now(),
          NT = this.snowAlpha(wT);
        if ("off" === this.stage) {
          if (!(NT >= 1 && (!TT || wT < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", wT)
        }
        const dT = Math.min(1, (wT - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (NT >= 1) return void this.draw(dT);
          if (!(wT < this.armedUntil)) return NT > 0 ? void this.draw(dT * NT) : (this.setStage("off", wT), void this.draw(0));
          this.armedUntil = 0, this.startIntro(wT, dT)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(wT)), this.snowCleared ||= NT <= 0, !(wT >= this.introUntil || this.snowCleared && NT > 0)) return void this.draw(dT);
          this.fadeOut(wT, this.drawn)
        }
        const yT = this.outFrom * (1 - (wT - this.stageAt) / 200);
        yT <= 0 && this.setStage("off", wT), this.draw(Math.max(0, yT))
      }
      closable(TT) {
        return "intro" === this.stage && TT - this.stageAt >= 1e3
      }
      setStage(TT, wT) {
        this.stage = TT, this.stageAt = wT, this.drawClosable(!1)
      }
      startIntro(TT, wT) {
        const NT = this.introCount();
        VT.i.setItem(JN, NT + 1), this.introUntil = TT + (NT < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", TT), this.stageAt = TT - 300 * wT
      }
      fadeOut(TT, wT) {
        this.outFrom = Math.max(0, wT), this.setStage("out", TT)
      }
      introCount() {
        var TT;
        return null !== (TT = VT.i.getItem(JN)) && void 0 !== TT ? TT : 0
      }
      snowAlpha(TT) {
        var wT, NT, dT, yT;
        (null === (wT = this.fade) || void 0 === wT || !wT.isConnected) && TT - this.fadeLookedAt >= 250 && (this.fadeLookedAt = TT, this.fade = document.querySelector(`[${pN.d}]`));
        const rT = null === (NT = this.fade) || void 0 === NT ? void 0 : NT.style;
        if (!rT || "none" === rT.display) return 0;
        const xT = null !== (dT = null === (yT = rT.backgroundColor.match(/\d+/g)) || void 0 === yT ? void 0 : yT.slice(0, 3).map(Number)) && void 0 !== dT ? dT : [];
        return 3 === xT.length && xT.every((TT => TT >= 200)) && Number(rT.opacity) || 0
      }
      draw(TT) {
        const wT = Math.round(100 * TT) / 100;
        this.element && wT !== this.drawn && (this.drawn = wT, this.element.style.opacity = String(wT), this.element.style.display = wT > 0 ? "flex" : "none")
      }
      drawClosable(TT) {
        this.element && TT !== this.drawnClosable && (this.drawnClosable = TT, this.element.classList.toggle("Closable", TT))
      }
    }
    const CN = (0, yT.memo)((function(TT) {
        let {
          controller: wT
        } = TT;
        const {
          t: NT
        } = (0, hT.G)(), {
          isTouchScreen: dT
        } = (0, GT.i)(["isTouchScreen"]), rT = (0, oT.y)();
        return (0, yT.useEffect)((() => {
          const TT = () => {
            wT.close()
          };
          return window.addEventListener("pointerdown", TT, !0), () => {
            window.removeEventListener("pointerdown", TT, !0)
          }
        }), [wT]), (0, pT.jsx)("div", {
          ref: wT.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, pT.jsxs)(Yw.d, {
            level: 3,
            surface: "panel",
            className: "SecretSantaSnowTitleCard",
            children: [(0, pT.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, pT.jsx)(OT.d, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), NT("secretSantaHud:titleName")]
            }), (0, pT.jsx)(vN, {}), !rT && (0, pT.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, pT.jsx)(OT.d, {
                name: dT ? "hand-back-point-up" : "computer-mouse"
              }), NT(dT ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      ZN = "SecretSantaMode";

    function IN(TT) {
      document.body.classList.toggle("SecretSantaPodium", TT)
    }
    const tN = function(TT, wT, NT, dT) {
      let {
        localPlayerId: xT
      } = dT;
      const YT = new sT((() => {
          var TT;
          null === (TT = mT) || void 0 === TT || TT.wrapStarted()
        })),
        GT = new ON,
        oT = [0, 0, 0];
      let VT = null,
        hT = null,
        mT = null,
        WT = null,
        BT = null,
        FT = null,
        RT = null,
        ST = null;
      const AT = TT => {
          VT && null !== TT && TT !== xT && !ST && (ST = {
            target: TT,
            at: performance.now(),
            first: null
          })
        },
        DT = (TT, wT) => {
          ST = null, YT.pressGift(TT.at, wT)
        },
        MT = (TT, wT, NT) => {
          const dT = [0, 0, 0];
          NT && TT.readDrawnPosition(wT.target, dT) ? wT.first ? DT(wT, function(TT, wT, NT, dT) {
            const yT = NT[0] - TT[0],
              rT = NT[1] - TT[1],
              xT = NT[2] - TT[2],
              YT = Math.hypot(yT, rT, xT);
            return 0 === YT || dT <= 0 ? {
              distance: YT,
              awaySpeed: 0
            } : {
              distance: YT,
              awaySpeed: (yT * (NT[0] - wT[0]) + rT * (NT[1] - wT[1]) + xT * (NT[2] - wT[2])) / YT / dT
            }
          }(NT, wT.first.pos, dT, (performance.now() - wT.first.at) / 1e3)) : wT.first = {
            pos: dT,
            at: performance.now()
          } : DT(wT, null)
        };
      return {
        onCreate: TT => {
          VT = TT, document.body.classList.add(ZN), mT = new jN(TT, xT), WT = new sN.e(TT, aN.f), BT = new PN(TT), FT = new zN(TT);
          const wT = new dw(TT, (wT => {
            const NT = {
              santaGiveTarget: wT
            };
            TT.sendMessageToServer("secretSantaGive", NT), AT(wT)
          }));
          RT = wT, hT = (0, rT.W)((0, yT.createElement)(yT.Fragment, null, (0, yT.createElement)(NN, {
            controller: YT
          }), (0, yT.createElement)(tT, {
            controller: YT,
            aim: wT
          }), (0, yT.createElement)(vT, {
            controller: YT
          }), (0, yT.createElement)(CN, {
            controller: GT
          })))
        },
        onClose: () => {
          var TT, wT, NT, dT, yT;
          document.body.classList.remove(ZN), IN(!1), null === (TT = hT) || void 0 === TT || TT(), hT = null, YT.dispose(), null === (wT = mT) || void 0 === wT || wT.dispose(), mT = null, null === (NT = WT) || void 0 === NT || NT.dispose(), WT = null, BT = null, null === (dT = FT) || void 0 === dT || dT.dispose(), FT = null, null === (yT = RT) || void 0 === yT || yT.dispose(), RT = null, VT = null
        },
        onPlayerAltAction: (TT, wT, NT, dT, yT, rT) => {
          AT(rT)
        },
        onPlayerAttackEntity: (TT, wT) => {
          AT(wT)
        },
        onAfterRender: (TT, wT) => {
          var NT, dT, yT, rT, hT;
          const FT = null !== (NT = VT) && void 0 !== NT && NT.readDrawnPosition(xT, oT) ? oT : null;
          ST && VT && MT(VT, ST, FT), null === (dT = RT) || void 0 === dT || dT.frame(wT, FT, YT.getView().naughtyEndsAt > performance.now()), YT.frame(wT.cameraHeading, FT), null === (yT = mT) || void 0 === yT || yT.frame(wT), null === (rT = WT) || void 0 === rT || rT.onAfterRender(wT.cameraPosition), null === (hT = BT) || void 0 === hT || hT.frame(FT), GT.frame(YT.getView().shown)
        },
        onReceivedMessageFromServer: (TT, wT) => {
          var NT;
          if ("secretSantaHint" === TT) YT.receiveHint(wT), null === (NT = mT) || void 0 === NT || NT.receiveHint(wT);
          else if ("secretSantaStatus" === TT) {
            var dT;
            YT.receiveStatus(wT), null === (dT = mT) || void 0 === dT || dT.receiveStatus(wT)
          } else if ("secretSantaWrap" === TT) {
            ST && DT(ST, null);
            const {
              santaWrapMs: TT,
              santaWrapDone: NT
            } = wT;
            YT.receiveWrap(TT, NT)
          } else if ("secretSantaMarket" === TT) {
            var yT;
            null === (yT = mT) || void 0 === yT || yT.reset(), YT.receiveMarket(wT)
          } else if ("secretSantaBells" === TT) {
            var rT;
            const {
              santaBellsLevel: TT
            } = wT;
            YT.receiveBells(TT), null === (rT = mT) || void 0 === rT || rT.setBells(TT)
          } else if ("secretSantaFx" === TT) {
            var xT;
            const TT = wT;
            "toTunnel" === TT.santaFxKind && YT.snowBlink(), null === (xT = mT) || void 0 === xT || xT.receiveFx(TT)
          } else if ("secretSantaTip" === TT) YT.tips.Qh(wT.santaTipMoment);
          else if ("secretSantaFlyover" === TT) {
            var oT, hT;
            if (null === (oT = BT) || void 0 === oT || oT.Qh(wT), GT.receiveFlyover(wT.santaFlyoverWaitMs), GT.isFirstMatches()) null === (hT = VT) || void 0 === hT || hT.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === TT) {
            const {
              santaPodiumShown: TT
            } = wT;
            var WT;
            if (IN(TT), !TT) null === (WT = FT) || void 0 === WT || WT.resend()
          }
        }
      }
    }
  },
  64739: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => rT,
      f: () => yT
    });
    var dT = NT(433);
    const yT = (0, dT.Ib)([0, 0, -1]),
      rT = [{
        name: "S",
        bearing: (0, dT.Ib)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, dT.Ib)([-1, 0, 0])
      }, {
        name: "N",
        bearing: yT
      }, {
        name: "W",
        bearing: (0, dT.Ib)([1, 0, 0])
      }]
  },
  64747: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT,
      e: () => rT
    });
    var dT = NT(64739);

    function yT(TT, wT, NT) {
      return [100 * (NT.mapMaxX - TT) / (NT.mapMaxX - NT.mapMinX), 100 * (wT - NT.mapMinZ) / (NT.mapMaxZ - NT.mapMinZ)]
    }

    function rT(TT, wT, NT, rT) {
      const [xT, YT] = yT(TT, wT, rT), GT = dT.f - NT;
      return {
        rotation: GT,
        transform: `rotate(${GT}rad) translate(-${xT}%, -${YT}%)`
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);