export const id = 31;
export const ids = [31];
export const modules = {
  41901: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => VD,
      g: () => cD,
      h: () => CD,
      l: () => qD,
      p: () => ID
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(4812),
      dD = FD(414),
      uD = FD(4150),
      pD = FD(6215),
      zD = FD(22),
      jD = FD(2742),
      tD = FD(27),
      eD = FD(2772),
      yD = FD(18),
      hD = FD(2679),
      rD = FD(1812),
      GD = FD(12082),
      BD = FD(2698),
      LD = FD(1447),
      SD = FD(41906),
      fD = FD(1349);
    const nD = 7e3;

    function qD() {
      const {
        loadingOverlayVisible: DD,
        menuStack: JD
      } = (0, yD.p)(["loadingOverlayVisible", "menuStack"]), FD = (0, pD.f)();
      return DD || JD.length > 0 || FD
    }

    function ID(DD, JD, FD) {
      const sD = (0, kD.useRef)(FD);
      sD.current = FD;
      const UD = (0, kD.useRef)({
        card: DD,
        ms: 0
      });
      (0, kD.useEffect)((() => {
        if (JD || null === DD) return;
        UD.current.card !== DD && (UD.current = {
          card: DD,
          ms: 0
        });
        const FD = UD.current,
          kD = performance.now(),
          xD = setTimeout((() => {
            sD.current()
          }), nD - FD.ms);
        return () => {
          clearTimeout(xD), FD.ms += performance.now() - kD
        }
      }), [JD, DD])
    }
    const cD = (0, kD.memo)((function() {
      const {
        isTouchScreen: DD
      } = (0, yD.p)(["isTouchScreen"]), JD = (0, rD.w)();
      (0, xD.b)();
      const FD = (0, uD.n)("showBasicMovementControls"),
        [sD, pD] = (0, kD.useState)("movement"),
        jD = "movement" === sD,
        eD = JD && !1 !== FD;
      (0, kD.useEffect)((() => {
        "padActions" !== sD || eD || pD("done")
      }), [sD, eD]);
      const hD = qD();
      ID("done" === sD ? null : sD, hD, (() => {
        pD("movement" === sD && (0, rD.j)() ? "padActions" : "done")
      }));
      const GD = tD.h.getItem(dD.Nb) > 2,
        BD = (!DD || JD) && jD && !1 !== FD,
        LD = "padActions" === sD && eD,
        nD = (0, kD.useRef)(null);
      (0, SD.e)(!GD && !hD && BD, nD), (0, SD.e)(!GD && !hD && LD);
      const cD = !GD && BD;
      return (0, kD.useEffect)((() => {
        cD && !hD && zD.h.zj("controlsTutorialShown", "movement")
      }), [cD, hD]), GD ? (0, fD.jsx)(bD, {
        showingMovementControls: !1
      }) : (0, fD.jsxs)(fD.Fragment, {
        children: [BD ? (0, fD.jsxs)("div", {
          ref: nD,
          className: UD()("ControlsTutorialDiv", {
            Covered: hD
          }),
          children: [(0, fD.jsx)(CD, {}), (0, fD.jsx)(VD, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, fD.jsx)(VD, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, LD && (0, fD.jsx)(ZD, {
          covered: hD
        }), (0, fD.jsx)(bD, {
          showingMovementControls: "done" !== sD
        })]
      })
    }));

    function CD() {
      const DD = (0, rD.w)();
      return (0, fD.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, fD.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), DD && (0, fD.jsx)(hD.c, {
          noaAction: "forward"
        }), !DD && (0, fD.jsxs)(fD.Fragment, {
          children: [(0, fD.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, fD.jsx)(hD.c, {
              noaAction: "forward"
            })
          }), (0, fD.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, fD.jsx)(hD.c, {
              noaAction: "left"
            }), (0, fD.jsx)(hD.c, {
              noaAction: "backward"
            }), (0, fD.jsx)(hD.c, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function ZD(DD) {
      let {
        covered: JD
      } = DD;
      const {
        t: FD
      } = (0, LD.I)(), kD = (0, uD.n)("useInventory");
      return (0, fD.jsxs)("div", {
        className: UD()("ControlsTutorialDiv", {
          Covered: JD
        }),
        children: [(0, fD.jsx)(VD, {
          header: FD("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, fD.jsx)(VD, {
          header: FD("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== kD && (0, fD.jsx)(VD, {
          header: FD("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, fD.jsx)(VD, {
          header: FD("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function VD(DD) {
      let {
        header: JD,
        noaAction: FD
      } = DD;
      return (0, fD.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, fD.jsx)("div", {
          className: "KeyHeader",
          children: JD
        }), (0, fD.jsx)(hD.c, {
          noaAction: FD
        })]
      })
    }

    function bD(DD) {
      let {
        showingMovementControls: JD
      } = DD;
      const {
        isTouchScreen: FD
      } = (0, yD.p)(["isTouchScreen"]), sD = (0, rD.w)(), UD = (0, BD.c)("OpenShop"), [xD, dD] = (0, kD.useState)(!1), pD = `SeenShopControls|${(0,eD.h)("connectedGame",(DD=>DD.gameNameWithVariation))}`, hD = () => (!(0, rD.j)() || null !== (0, GD.e)("OpenShop")) && !tD.h.getItem(pD) && jD.e.get("shopInfo") && !JD, LD = () => (dD(!0), tD.h.setItem(pD, !0), (0, rD.j)() || zD.h.zj("showShopTouchTutorial"), setTimeout((() => {
        dD(!1)
      }), 7e3));
      (0, kD.useEffect)((() => {
        let DD;
        const JD = zD.h.subscribe("showShopTutorial", (() => {
          hD() && (DD = LD())
        }));
        return () => {
          clearTimeout(DD), zD.h.unsubscribe(JD)
        }
      }), [JD]);
      const SD = (0, kD.useRef)();
      return (0, uD.j)("currencyAmounts", (DD => {
        if (hD()) {
          let FD = !1;
          const kD = jD.e.get("shopInfo");
          for (const sD in kD) {
            for (const UD in kD[sD].items) {
              var JD;
              const xD = kD[sD].items[UD];
              if (void 0 !== xD.currency && DD[xD.currency] && xD.cost <= DD[xD.currency].amount && (null === (JD = xD.hidden) || void 0 === JD || !JD)) {
                FD = !0;
                break
              }
            }
            if (FD) break
          }
          FD && (SD.current = LD())
        }
      })), (0, kD.useEffect)((() => () => {
        clearTimeout(SD.current)
      }), [JD]), !xD || sD && !UD ? null : (0, fD.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: FD && !sD ? null : (0, fD.jsx)(VD, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  42116: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => hD,
      g: () => yD,
      j: () => LD,
      n: () => GD,
      o: () => BD,
      p: () => rD,
      r: () => eD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(42108),
      dD = FD(22),
      uD = FD(4129),
      pD = FD(1534),
      zD = FD(6152),
      jD = FD(42118),
      tD = FD(1349);

    function eD(DD, JD) {
      const FD = (0, kD.useRef)(null);
      return (0, kD.useLayoutEffect)((() => (xD.m.set(DD, FD.current, JD), () => {
        xD.m.set(DD, null)
      })), [DD, JD]), FD
    }
    const yD = {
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
      hD = (0, kD.forwardRef)((function(DD, JD) {
        let {
          slot: FD,
          canvasZone: sD = !1,
          lit: xD = !1,
          label: uD,
          className: pD,
          children: jD,
          ...eD
        } = DD;
        return (0, kD.useEffect)((() => (dD.h.zj(zD.d), () => {
          dD.h.zj(zD.d)
        })), []), (0, tD.jsx)("div", {
          ref: JD,
          className: UD()("TouchKeyHit", `TouchSlot${FD}`, pD, {
            CanvasZone: sD
          }),
          ...eD,
          children: (0, tD.jsxs)("div", {
            className: UD()("TouchKey", {
              Lit: xD,
              Labelled: void 0 !== uD
            }),
            children: [jD, void 0 !== uD && (0, tD.jsx)("span", {
              className: "TouchKeyLabel",
              children: uD
            })]
          })
        })
      }));

    function rD(DD, JD) {
      (0, kD.useEffect)((() => () => {
        JD.current && (JD.current = !1, (0, uD.t)(DD, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function GD(DD) {
      const JD = JD => FD => {
        (0, pD.k)(FD.currentTarget, JD), DD(JD, FD.nativeEvent)
      };
      return {
        onPointerDown: JD(!0),
        onPointerUp: JD(!1),
        onPointerCancel: JD(!1)
      }
    }

    function BD(DD, JD) {
      const FD = (0, kD.useRef)(!1);
      rD(DD, FD);
      const sD = (0, kD.useRef)(null),
        UD = (JD, kD) => {
          JD && FD.current && (0, uD.t)(DD, !1, kD), FD.current = JD, (0, uD.t)(DD, JD, kD)
        },
        xD = () => {
          FD.current && (sD.current && (0, pD.k)(sD.current, !1), UD(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, kD.useEffect)((() => {
        JD || xD()
      }), [JD]);
      const dD = (0, jD.d)(xD, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: sD,
        handlers: {
          ...dD,
          ...GD(UD)
        }
      }
    }

    function LD(DD, JD) {
      return DD.filter((DD => null !== DD)).slice(0, JD.length).map(((DD, FD) => {
        const sD = JD[FD];
        return (0, tD.jsx)(kD.Fragment, {
          children: DD.render(sD)
        }, `${DD.id}:${sD}`)
      }))
    }
  },
  41906: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => uD,
      e: () => dD,
      h: () => pD
    });
    var kD = FD(66);
    const sD = new Set,
      UD = new Set;

    function xD() {
      for (const DD of UD) DD()
    }

    function dD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, kD.useEffect)((() => DD ? function() {
        const DD = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return sD.add(DD), xD(), () => {
          sD.delete(DD) && xD()
        }
      }(JD) : void 0), [DD, JD]), (0, kD.useEffect)((() => {
        DD && xD()
      }), [DD, FD])
    }

    function uD() {
      const DD = [];
      for (const {
          element: FD
        }
        of sD) {
        var JD;
        if (null === FD) return {
          anywhere: !0,
          boxes: []
        };
        const kD = null === (JD = FD.current) || void 0 === JD ? void 0 : JD.getBoundingClientRect();
        kD && kD.width > 0 && DD.push(kD)
      }
      return {
        anywhere: !1,
        boxes: DD
      }
    }

    function pD(DD) {
      return UD.add(DD), () => {
        UD.delete(DD)
      }
    }
  },
  42118: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => xD
    });
    var kD = FD(66);
    const sD = new Set;

    function UD(DD) {
      const JD = new Set(Array.from(DD.touches, (DD => DD.identifier)));
      for (const FD of sD) {
        for (const DD of FD.ids) JD.has(DD) || FD.ids.delete(DD);
        if (0 === FD.ids.size) {
          sD.delete(FD);
          FD.pressesOnPointerDown && "touchstart" === DD.type && Array.from(DD.changedTouches).some((DD => DD.target instanceof Node && FD.element.contains(DD.target))) || FD.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const dD of ["touchstart", "touchmove"]) window.addEventListener(dD, UD, {
        capture: !0,
        passive: !0
      });

    function xD(DD) {
      let {
        pressesOnPointerDown: JD = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const FD = (0, kD.useRef)(DD);
      FD.current = DD;
      const UD = (0, kD.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: JD,
        release: () => {
          FD.current()
        }
      });
      (0, kD.useEffect)((() => {
        const DD = UD.current;
        return () => {
          sD.delete(DD), DD.ids.clear()
        }
      }), []);
      const xD = DD => {
        const JD = UD.current;
        for (const FD of Array.from(DD.changedTouches)) JD.ids.delete(FD.identifier);
        0 === JD.ids.size && sD.delete(JD)
      };
      return {
        onTouchStart: DD => {
          const JD = UD.current;
          JD.element = DD.currentTarget;
          for (const FD of Array.from(DD.changedTouches)) FD.target instanceof Node && DD.currentTarget.contains(FD.target) && JD.ids.add(FD.identifier);
          JD.ids.size > 0 && sD.add(JD)
        },
        onTouchEnd: xD,
        onTouchCancel: xD
      }
    }
  },
  12082: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD,
      i: () => uD,
      l: () => dD
    });
    FD(22);
    var kD = FD(2705),
      sD = FD(1825),
      UD = FD(1812);
    const xD = DD => {
        var JD, FD;
        return (0, UD.j)() && null !== (JD = null === (FD = (0, sD.g)()) || void 0 === FD ? void 0 : FD.getGlyphForNoaAction(DD)) && void 0 !== JD ? JD : null
      },
      dD = "controllerGlyph:",
      uD = DD => DD.startsWith(dD);
    UD.d, kD.e, kD.d
  },
  66918: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => XF
    });
    const kD = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var sD = FD(66),
      UD = FD(4181),
      xD = FD(1319),
      dD = FD.n(xD),
      uD = FD(18),
      pD = FD(1812),
      zD = FD(27),
      jD = FD(1447),
      tD = FD(41901),
      eD = FD(1855),
      yD = FD(22);
    var hD = FD(66923),
      rD = FD(66930);
    const GD = 2 * Math.PI * 17;

    function BD(DD, JD, FD) {
      const {
        santaMarketMinX: kD,
        santaMarketMinZ: sD,
        santaMarketSize: UD
      } = DD;
      return (0, rD.e)(JD, FD, {
        mapMinX: kD,
        mapMaxX: kD + UD,
        mapMinZ: sD,
        mapMaxZ: sD + UD
      })
    }

    function LD(DD) {
      const JD = 100 / 3;
      return [DD % 3 * JD, Math.floor(DD / 3) * JD]
    }

    function SD(DD, JD, FD) {
      return function(DD, JD, FD, kD, sD) {
        const UD = FD / 3,
          xD = DD => Math.min(2, Math.max(0, Math.floor(DD / UD)));
        return 3 * xD(sD - JD) + 2 - xD(kD - DD)
      }(DD.santaMarketMinX, DD.santaMarketMinZ, DD.santaMarketSize, JD, FD)
    }
    const fD = "secretSantaDistrictEntered",
      nD = "data-here";
    class qD {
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
      update(DD, JD, FD, kD, sD) {
        const UD = performance.now(),
          xD = 100 / DD.santaMarketSize,
          dD = 4 + .008 * Math.min(1e3, UD - this.lastAt),
          uD = Math.hypot(JD - this.lastLeft, FD - this.lastTop) > dD * xD;
        this.lastLeft = JD, this.lastTop = FD, this.lastAt = UD;
        const pD = uD ? -1 : this.here,
          zD = function(DD, JD, FD, kD, sD) {
            if (DD >= 0) {
              const JD = 100 / 3,
                [UD, xD] = LD(DD);
              if (FD >= UD - sD && FD <= UD + JD + sD && kD >= xD - sD && kD <= xD + JD + sD) return DD
            }
            return JD
          }(pD, kD, JD, FD, 1.5 * xD);
        if (zD !== this.here) {
          var jD, tD, eD;
          this.here = zD;
          const JD = DD.santaMarketDistricts[zD];
          pD >= 0 && UD - (null !== (jD = this.bannerAt[zD]) && void 0 !== jD ? jD : -1 / 0) >= 8e3 ? (this.bannerAt[zD] = UD, this.bannerSeq++, this.setBanner({
            key: JD,
            seq: this.bannerSeq,
            at: UD
          })) : (null !== (tD = null === (eD = this.getBanner()) || void 0 === eD ? void 0 : eD.key) && void 0 !== tD ? tD : JD) !== JD && this.setBanner(null)
        }
        var yD, hD;
        this.here !== this.drawnHere && (null === (yD = this.drawnCell) || void 0 === yD || yD.removeAttribute(nD), this.drawnCell = sD.querySelector(`[data-district="${this.here}"]`), null === (hD = this.drawnCell) || void 0 === hD || hD.setAttribute(nD, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(DD) {
        null === DD && null === this.banner || (this.banner = DD, yD.h.zj(fD, DD))
      }
    }

    function ID(DD, JD) {
      if (!DD || "none" === DD.santaHintState || null === DD.santaHintTargetName) return {
        kind: "noGiftee"
      };
      if ("lost" === DD.santaHintState) return {
        kind: "lost"
      };
      var FD;
      if (null !== DD.santaHintScarf) return {
        kind: "look",
        scarf: DD.santaHintScarf,
        hat: null !== (FD = DD.santaHintHat) && void 0 !== FD ? FD : null
      };
      const kD = null === JD || void 0 === JD ? void 0 : JD.santaMarketDistricts[DD.santaHintDistrict];
      return kD ? {
        kind: "district",
        district: kD
      } : {
        kind: "hunting"
      }
    }
    const cD = {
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
      CD = ["blend", "clues", "bells", "tree", "coal"],
      ZD = "secretSantaGiftedTipNext";
    const VD = "secretSantaTipChanged";
    class bD {
      constructor() {
        this.shown = null, this.count = 0, this.BU = null, this.hideTimer = null
      }
      mj(DD) {
        this.clearTimers(), this.BU = setTimeout((() => {
          var JD;
          this.BU = null;
          const {
            tip: FD,
            next: kD
          } = function(DD, JD) {
            if ("caught" === DD || "coaled" === DD) return {
              tip: DD,
              next: JD
            };
            const FD = JD % CD.length;
            return {
              tip: CD[FD],
              next: FD + 1
            }
          }(DD, null !== (JD = zD.h.getItem(ZD)) && void 0 !== JD ? JD : 0);
          "gifted" === DD && zD.h.setItem(ZD, kD), this.showNow({
            tip: FD,
            id: ++this.count
          })
        }), 700)
      }
      show(DD) {
        this.clearTimers(), this.showNow({
          tip: DD,
          id: ++this.count
        })
      }
      showNaughty(DD, JD) {
        this.clearTimers(), this.showNow({
          tip: "naughty",
          id: ++this.count,
          clue: ID(DD, JD)
        })
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(DD) {
        this.set(DD), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(DD) {
        DD !== this.shown && (this.shown = DD, yD.h.zj(VD, DD))
      }
      clearTimers() {
        this.BU && (clearTimeout(this.BU), this.BU = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class TD {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = DD, this.minSpanMs = JD, this.element = null, this.animation = null
      }
      bind(DD, JD, FD) {
        this.element = DD, this.run(JD, FD)
      }
      run(DD) {
        var JD;
        let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (JD = this.animation) || void 0 === JD || JD.cancel(), this.animation = null, !this.element || null === DD) return;
        const kD = Math.max(1, FD, this.minSpanMs),
          sD = kD - FD,
          UD = DD => Math.max(0, Math.min(1, DD / kD));
        this.animation = this.element.animate([this.at(UD(Math.max(0, DD) + sD)), this.at(UD(sD))], {
          duration: Math.max(1, DD),
          fill: "forwards"
        })
      }
    }

    function iD() {
      return new TD((DD => ({
        opacity: .5 + .5 * DD
      })), 5e3)
    }
    class mD {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(DD, JD, FD) {
        var kD, sD;
        this.forgetOldRoundTrips(DD);
        const UD = DD - this.lastPressAt;
        if (this.lastPressAt = DD, UD < this.quietMs() || this.awaitingTimedOut(DD) || "idle" !== this.state || FD || DD < this.cooldownUntil || null === JD) return 0;
        const xD = Math.max(0, JD.awaySpeed) * ((null !== (kD = this.averageRoundTrip) && void 0 !== kD ? kD : 300) / 1e3);
        return JD.distance + xD > 5 ? 0 : (this.state = "predicted", this.predictedAt = DD, 500 + (null !== (sD = this.averageRoundTrip) && void 0 !== sD ? sD : 0))
      }
      mj(DD, JD, FD) {
        const kD = JD > 0 || !FD,
          sD = "predicted" === this.state;
        return FD && (this.cooldownUntil = DD + 1e3), kD && sD ? this.learnRoundTrip(DD, DD - this.predictedAt) : kD && this.awaitingTimedOut(DD) && (this.timedOutPressAt = null), JD > 0 ? (this.state = "confirmed", sD ? null : {
          kind: "start",
          ms: JD
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: FD
        })
      }
      expired(DD) {
        var JD;
        return !("predicted" !== this.state || DD - this.predictedAt < 1200 + (null !== (JD = this.averageRoundTrip) && void 0 !== JD ? JD : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(DD, DD - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var DD;
        const JD = this.recentRoundTrips.reduce(((DD, JD) => {
          let {
            ms: FD
          } = JD;
          return Math.max(DD, FD)
        }), null !== (DD = this.averageRoundTrip) && void 0 !== DD ? DD : 0);
        return Math.max(300, JD > 0 ? 1.5 * JD + 300 : 1e3)
      }
      awaitingTimedOut(DD) {
        return null !== this.timedOutPressAt && DD - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(DD) {
        for (; this.recentRoundTrips.length > 0 && DD - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(DD, JD) {
        const FD = Math.min(2e3, Math.max(0, JD));
        this.averageRoundTrip = null === this.averageRoundTrip ? FD : this.averageRoundTrip + .3 * (FD - this.averageRoundTrip), this.recentRoundTrips.push({
          at: DD,
          ms: FD
        })
      }
    }
    const KD = "secretSantaHudChanged",
      ED = "SecretSantaHudShown",
      YD = "SecretSantaMatchOrFinish",
      MD = "SecretSantaNaughtyLock",
      ND = ["Wrapping", "Naughty", "Cancelled"],
      aD = {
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
    class RD {
      constructor(DD) {
        this.onWrapStart = DD, this.view = aD, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new TD((DD => ({
          strokeDashoffset: 1 - DD
        }))), this.targetGlow = iD(), this.circleFade = iD(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new mD, this.district = new qD, this.tips = new bD, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = DD => {
          this.map = DD, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = DD => {
          this.arrow = DD, this.drawnArrow = ""
        }, this.bindCountdown = DD => {
          this.countdown.bind(DD, this.hintMsLeft())
        }, this.bindTargetGlow = DD => {
          this.targetGlow.bind(DD, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = DD => {
          this.circleFade.bind(DD, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = DD => {
          var JD;
          this.stopRing(), this.ring = DD, this.ringFill = null !== (JD = null === DD || void 0 === DD ? void 0 : DD.querySelector(".SecretSantaRingFill")) && void 0 !== JD ? JD : null;
          const FD = this.view.naughtyEndsAt - performance.now();
          DD && FD > 0 && this.runRing("Naughty", FD)
        }, this.bindFlash = DD => {
          var JD;
          null === (JD = this.flashAnimation) || void 0 === JD || JD.cancel(), this.flashAnimation = null, this.flash = DD
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(DD) {
        this.district.reset(), this.tips.clear(), this.zj({
          ...this.view,
          market: DD,
          hint: null,
          nextHintAt: 0,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(DD) {
        DD !== this.view.bells && this.zj({
          ...this.view,
          bells: DD
        })
      }
      receiveHint(DD) {
        const JD = this.view.hint,
          FD = HD(this.view.nextHintAt, performance.now() + DD.santaHintNextInMs, 1e3),
          kD = FD > this.view.nextHintAt,
          sD = !JD || JD.santaHintContract !== DD.santaHintContract || JD.santaHintDistrict !== DD.santaHintDistrict || JD.santaHintCircleX !== DD.santaHintCircleX || JD.santaHintCircleZ !== DD.santaHintCircleZ,
          UD = "hunting" === DD.santaHintState && (kD || sD) ? this.view.pulse + 1 : this.view.pulse;
        UD !== this.view.pulse && (this.targetFreshAt = performance.now()), this.zj({
          ...this.view,
          hint: DD,
          nextHintAt: FD,
          pulse: UD
        }), this.restartCountdown()
      }
      receiveStatus(DD) {
        var JD, FD;
        const kD = performance.now(),
          sD = HD(this.view.endsAt, kD + DD.santaStatusMsLeft),
          UD = DD.santaStatusNaughtyMs > 0 ? HD(this.view.naughtyEndsAt, kD + DD.santaStatusNaughtyMs) : 0,
          xD = 0 !== UD && 0 === this.view.naughtyEndsAt,
          dD = null !== (JD = DD.santaStatusTreeLitInMs) && void 0 !== JD ? JD : null,
          uD = null === dD ? 0 : HD(this.view.treeLitAt, kD + dD),
          pD = !0 === DD.santaStatusRush,
          zD = pD && 0 === this.view.rushBannerAt ? kD : this.view.rushBannerAt;
        this.zj({
          ...this.view,
          status: DD,
          endsAt: sD,
          naughtyEndsAt: UD,
          treeLitAt: uD,
          rush: pD,
          rushBannerAt: zD,
          shown: DD.santaStatusMsLeft > 0
        }), this.scheduleEnd(sD - kD), xD ? (this.runRing("Naughty", DD.santaStatusNaughtyMs), this.tips.showNaughty(this.view.hint, this.view.market)) : 0 === UD && null !== (FD = this.ring) && void 0 !== FD && FD.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(DD, JD) {
        if (!this.view.shown) return;
        const FD = this.wrap.press(DD, JD, this.view.naughtyEndsAt > DD);
        FD > 0 && this.startWrapRing(Math.max(1, FD - (performance.now() - DD)))
      }
      receiveWrap(DD, JD) {
        const FD = this.wrap.mj(performance.now(), DD, JD);
        "start" === (null === FD || void 0 === FD ? void 0 : FD.kind) ? this.startWrapRing(FD.ms): "end" === (null === FD || void 0 === FD ? void 0 : FD.kind) && this.endWrapRing(FD.done)
      }
      snowBlink() {
        var DD, JD, FD;
        null === (DD = this.flashAnimation) || void 0 === DD || DD.cancel();
        this.flashAnimation = null !== (JD = null === (FD = this.flash) || void 0 === FD ? void 0 : FD.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== JD ? JD : null
      }
      frame(DD, JD) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: FD,
          hint: kD
        } = this.view;
        if (!this.view.shown || !FD || !JD || !this.arrow || !this.map) return;
        const [sD, UD] = BD(FD, JD[0], JD[2]), xD = Math.min(100, Math.max(0, sD)), dD = Math.min(100, Math.max(0, UD)), uD = Math.min(95, Math.max(5, xD)), pD = Math.min(95, Math.max(5, dD)), zD = Math.round(180 * function(DD) {
          return DD - hD.d
        }(DD) / Math.PI), jD = `${uD.toFixed(1)}% ${pD.toFixed(1)}% ${zD}`;
        jD !== this.drawnArrow && (this.drawnArrow = jD, this.arrow.style.left = `${uD.toFixed(1)}%`, this.arrow.style.top = `${pD.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${zD}deg)`), this.district.update(FD, xD, dD, SD(FD, JD[0], JD[2]), this.map);
        const tD = "hunting" === (null === kD || void 0 === kD ? void 0 : kD.santaHintState) ? kD : null,
          eD = null !== tD && function(DD, JD) {
            let [FD, , kD] = JD;
            const {
              santaHintCircleX: sD,
              santaHintCircleZ: UD,
              santaHintCircleR: xD
            } = DD;
            return null !== sD && null !== UD && xD > 0 && Math.hypot(FD - sD, kD - UD) <= xD
          }(tD, JD);
        eD !== this.drawnInCircle && (this.drawnInCircle = eD, this.map.toggleAttribute("data-in-circle", eD))
      }
      dispose() {
        var DD;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(YD), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (DD = this.flashAnimation) || void 0 === DD || DD.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(ED, MD), this.view = aD
      }
      zj(DD) {
        this.view = DD, document.body.classList.toggle(ED, DD.shown), document.body.classList.toggle(MD, DD.shown && 0 !== DD.naughtyEndsAt), DD.shown && (this.clearFinishEnd(), document.body.classList.add(YD)), yD.h.zj(KD, DD, !0)
      }
      scheduleEnd(DD) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.zj({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(YD)
          }), 13e3)
        }), DD)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var DD;
        return "hunting" === (null === (DD = this.view.hint) || void 0 === DD ? void 0 : DD.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const DD = this.hintMsLeft();
        this.countdown.run(DD), this.targetGlow.run(DD, this.targetFadeMs()), this.circleFade.run(DD, this.targetFadeMs())
      }
      runRing(DD, JD) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(DD);
        const [FD, kD] = "Wrapping" === DD ? [GD, 0] : [0, GD], sD = [{
          strokeDashoffset: FD
        }, {
          strokeDashoffset: kD
        }], UD = this.ringFill.animate(sD, {
          duration: JD,
          fill: "forwards"
        });
        this.ringAnimation = UD, "Naughty" === DD && (UD.onfinish = () => {
          this.ringAnimation === UD && this.stopRing()
        })
      }
      startWrapRing(DD) {
        this.runRing("Wrapping", DD), this.onWrapStart()
      }
      endWrapRing(DD) {
        const JD = this.ring;
        if (null === JD || void 0 === JD || !JD.classList.contains("Wrapping")) return;
        var FD, kD;
        DD ? null === (FD = this.ringAnimation) || void 0 === FD || FD.finish() : null === (kD = this.ringAnimation) || void 0 === kD || kD.pause();
        JD.classList.toggle("Cancelled", !DD);
        const sD = JD.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: DD ? 1.6 : .8
        }], {
          duration: DD ? 350 : 300,
          easing: DD ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = sD, sD.onfinish = () => {
          this.ringEndAnimation === sD && this.stopRing()
        }
      }
      stopRing() {
        var DD, JD, FD;
        null === (DD = this.ringAnimation) || void 0 === DD || DD.cancel(), null === (JD = this.ringEndAnimation) || void 0 === JD || JD.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (FD = this.ring) || void 0 === FD || FD.classList.remove(...ND)
      }
    }

    function HD(DD, JD) {
      return 0 === DD || JD - DD > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? JD : Math.min(DD, JD)
    }
    var oD = FD(1349);
    const gD = "secretSantaControlsShown",
      vD = (0, sD.memo)((function(DD) {
        let {
          controller: JD
        } = DD;
        const {
          isTouchScreen: FD
        } = (0, uD.p)(["isTouchScreen"]), kD = (0, pD.w)(), {
          t: UD
        } = (0, jD.I)(), xD = (0, eD.i)(KD, JD.getView()).shown, yD = (0, tD.l)(), [hD] = (0, sD.useState)((() => {
          var DD;
          return null !== (DD = zD.h.getItem(gD)) && void 0 !== DD ? DD : 0
        })), [rD, GD] = (0, sD.useState)(hD >= 2), [BD, LD] = (0, sD.useState)(!1), SD = (0, sD.useRef)(!1), fD = FD && !kD, nD = !rD && BD && xD && !fD;
        return (0, sD.useEffect)((() => {
          if (!xD || BD || rD) return;
          const DD = setTimeout((() => {
            LD(!0)
          }), 16500);
          return () => {
            clearTimeout(DD)
          }
        }), [xD, BD, rD]), (0, sD.useEffect)((() => {
          !nD || yD || SD.current || (SD.current = !0, zD.h.setItem(gD, hD + 1))
        }), [nD, yD, hD]), (0, sD.useEffect)((() => {
          !rD && BD && xD && fD && (JD.tips.show("give"), zD.h.setItem(gD, hD + 1), GD(!0))
        }), [rD, BD, xD, fD, JD, hD]), (0, tD.p)(nD ? "secretSanta" : null, yD, (() => {
          GD(!0)
        })), nD ? (0, oD.jsxs)("div", {
          className: dD()("ControlsTutorialDiv", {
            Covered: yD
          }),
          children: [(0, oD.jsx)(tD.h, {}), (0, oD.jsx)(tD.e, {
            header: "Jump",
            noaAction: "jump"
          }), (0, oD.jsx)(tD.e, {
            header: UD("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), kD && (0, oD.jsx)(tD.e, {
            header: UD("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var PD = FD(84),
      lD = FD(1788),
      OD = FD(42116),
      QD = FD(6152);

    function XD() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const wD = (0, sD.memo)((function(DD) {
      let {
        controller: JD,
        aim: FD
      } = DD;
      const kD = (0, eD.i)(KD, JD.getView()).shown,
        {
          clientEscMenuOptions: UD
        } = (0, uD.p)(["clientEscMenuOptions"]),
        xD = UD.touchActionButtons ? OD.g.Context : OD.g.Primary,
        [dD, pD] = (0, sD.useState)(XD);
      return (0, eD.f)(QD.d, (() => {
        pD(XD())
      })), kD && null !== dD && void 0 !== dD && dD.isConnected ? (0, PD.createPortal)((0, oD.jsx)(WD, {
        aim: FD,
        slot: xD
      }, xD), dD) : null
    }));

    function WD(DD) {
      let {
        aim: JD,
        slot: FD
      } = DD;
      const {
        t: kD
      } = (0, jD.I)();
      return (0, oD.jsx)(OD.c, {
        ref: JD.bindKey,
        slot: FD,
        className: "SecretSantaGiveKey",
        label: kD("secretSantaHud:giveKey"),
        ...(0, OD.n)((DD => {
          DD && JD.press()
        })),
        children: (0, oD.jsx)(lD.e, {
          name: "gift"
        })
      })
    }
    var AD = FD(870);

    function DJ(DD, JD, FD) {
      const kD = FD[0] - DD[0],
        sD = FD[2] - DD[2],
        UD = Math.hypot(JD[0], JD[2]);
      let xD = DD[1];
      const dD = UD > 0 ? (kD * JD[0] + sD * JD[2]) / UD : 0;
      dD > 0 && (xD += JD[1] / UD * dD), xD = Math.max(FD[1], Math.min(FD[1] + 1.8, xD));
      const uD = [kD, xD - DD[1], sD],
        pD = Math.hypot(uD[0], uD[1], uD[2]),
        zD = Math.hypot(JD[0], JD[1], JD[2]);
      if (0 === pD || 0 === zD) return 0;
      const jD = (uD[0] * JD[0] + uD[1] * JD[1] + uD[2] * JD[2]) / (pD * zD);
      return 180 * Math.acos(Math.max(-1, Math.min(1, jD))) / Math.PI
    }
    const JJ = [1, .82, .3],
      FJ = AD.g.ke * AD.g.playerEyeToHeightRatio;
    class kJ {
      constructor(DD, JD) {
        this.api = DD, this.give = JD, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = DD => {
          this.key = DD, this.shownCheckedAt = -1 / 0, DD || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(DD, JD, FD) {
        this.refreshShown();
        const kD = this.shown && JD && !FD ? this.pe(DD, JD) : null;
        this.setPicked(kD), null !== kD && this.drawRing(kD)
      }
      press() {
        const DD = performance.now();
        null === this.picked || DD - this.lastSentAt < 300 || (this.lastSentAt = DD, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const DD = performance.now();
        if (DD - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = DD;
          const JD = this.key;
          this.setShown(null !== JD && null !== JD.offsetParent && "visible" === getComputedStyle(JD).visibility)
        }
      }
      setShown(DD) {
        DD !== this.shown && (this.shown = DD, document.body.classList.toggle("SecretSantaGiveKeyOn", DD))
      }
      pe(DD, JD) {
        const {
          api: FD,
          drawn: kD,
          eye: sD
        } = this;
        return sD[0] = JD[0], sD[1] = JD[1] + FJ, sD[2] = JD[2], this.candidates.length = 0, FD.forEachEntity((UD => {
            if (FD.isLocalPlayer(UD) || !FD.isEntityInteractable(UD) || !FD.isEntityDrawn(UD) || !FD.readDrawnPosition(UD, kD)) return;
            const xD = Math.hypot(kD[0] - JD[0], kD[1] - JD[1], kD[2] - JD[2]);
            if (xD > 5 || DJ(sD, DD.cameraDirection, kD) > 90) return;
            const dD = this.feet[this.candidates.length] ??= [0, 0, 0];
            dD[0] = kD[0], dD[1] = kD[1], dD[2] = kD[2], this.candidates.push({
              id: UD,
              feet: dD,
              distance: xD
            })
          })),
          function(DD, JD, FD, kD) {
            var sD, UD;
            let xD = null,
              dD = 1 / 0;
            for (const uD of FD) {
              const FD = DJ(DD, JD, uD.feet);
              FD > 20 || (FD < dD || FD === dD && null !== xD && uD.distance < xD.distance) && kD(uD) && (xD = uD, dD = FD)
            }
            return null !== (sD = null === (UD = xD) || void 0 === UD ? void 0 : UD.id) && void 0 !== sD ? sD : null
          }(DD.cameraPosition, DD.cameraDirection, this.candidates, (DD => this.canSee(sD, DD.feet)))
      }
      canSee(DD, JD) {
        const {
          api: FD
        } = this, kD = JD[0] - DD[0], sD = JD[1] + 1.2 - DD[1], UD = JD[2] - DD[2], xD = Math.ceil(Math.hypot(kD, sD, UD) / .25);
        for (let dD = 1; dD < xD; dD++) {
          const JD = dD / xD;
          if (FD.isSolidToPlayerBlockId(FD.getBlockId(Math.floor(DD[0] + kD * JD), Math.floor(DD[1] + sD * JD), Math.floor(DD[2] + UD * JD)))) return !1
        }
        return !0
      }
      setPicked(DD) {
        var JD, FD;
        DD !== this.picked && (this.picked = DD, null === (JD = this.key) || void 0 === JD || null === (FD = JD.firstElementChild) || void 0 === FD || FD.classList.toggle("Lit", null !== DD), null === DD && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(DD) {
        const {
          anchor: JD
        } = this;
        if (!this.api.readDrawnPosition(DD, JD)) return;
        JD[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const DD = [],
            JD = [];
          for (let FD = 0; FD < 40; FD++) {
            const kD = FD / 40 * Math.PI * 2,
              [sD, UD] = [Math.cos(kD), Math.sin(kD)];
            DD.push(.48 * sD, 0, .48 * UD, .66 * sD, 0, .66 * UD);
            const [xD, dD] = [2 * FD, 2 * FD + 1], [uD, pD] = [(FD + 1) % 40 * 2, (FD + 1) % 40 * 2 + 1];
            JD.push(xD, dD, pD, xD, pD, uD, xD, pD, dD, xD, uD, pD)
          }
          return {
            positions: DD,
            indices: JD
          }
        }(), {
          rgb: JJ,
          alpha: .9
        }, JD));
        const FD = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = FD, this.ringScale[2] = FD, this.api.setGameMesh(this.ring, {
          anchor: JD,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var sJ = FD(42121),
      UJ = FD(39071),
      xJ = FD(1377),
      dJ = FD(1530),
      uJ = FD(42142);
    const pJ = (0, sD.memo)((function(DD) {
      let {
        controller: JD,
        naughtyEndsAt: FD
      } = DD;
      return (0, oD.jsxs)("div", {
        ref: JD.bindRing,
        className: "SecretSantaRing",
        children: [(0, oD.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, oD.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, oD.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: GD,
              strokeDashoffset: GD
            }
          })]
        }), FD > 0 && (0, oD.jsx)(zJ, {
          endsAt: FD
        })]
      })
    }));

    function zJ(DD) {
      let {
        endsAt: JD
      } = DD;
      const {
        t: FD
      } = (0, jD.I)(), kD = (0, uJ.f)(JD);
      return kD <= 0 ? null : (0, oD.jsxs)(dJ.e, {
        level: 3,
        surface: "hud",
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, oD.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, oD.jsx)(lD.e, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", FD("secretSantaHud:naughty")]
        }), (0, oD.jsx)("span", {
          children: FD("secretSantaHud:naughtyWait", {
            seconds: kD
          })
        })]
      })
    }
    const jJ = "user-magnifying-glass",
      tJ = "eyes",
      eJ = "tree-christmas",
      yJ = {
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

    function hJ(DD) {
      return DD && yJ[DD] || "snowflake"
    }
    const rJ = "SecretSantaDistrictBanner",
      GJ = {
        animationDuration: "2200ms"
      },
      BJ = (0, sD.memo)((function(DD) {
        let {
          controller: JD
        } = DD;
        const {
          t: FD
        } = (0, jD.I)(), kD = (0, eD.i)(fD, JD.district.getBanner()), [UD, xD] = (0, sD.useState)(null), uD = function(DD) {
          const [JD, FD] = (0, sD.useState)(-1);
          return (0, sD.useEffect)((() => {
            if (!DD) return;
            const {
              seq: JD,
              element: kD
            } = DD, sD = () => {
              const DD = null === kD.nextElementSibling;
              return DD && FD(JD), DD
            };
            if (sD() || !kD.parentElement) return;
            const UD = new MutationObserver((() => {
              sD() && UD.disconnect()
            }));
            return UD.observe(kD.parentElement, {
              childList: !0
            }), () => {
              UD.disconnect()
            }
          }), [DD]), JD
        }(UD);
        return kD && kD.seq !== uD ? (0, oD.jsxs)(dJ.e, {
          level: 3,
          surface: "hud",
          className: dD()(rJ, `District-${kD.key}`),
          style: GJ,
          onAnimationEnd: DD => {
            DD.target === DD.currentTarget && xD({
              seq: kD.seq,
              element: DD.currentTarget
            })
          },
          children: [(0, oD.jsx)(dJ.e, {
            as: "span",
            level: 2,
            className: "SecretSantaDistrictBannerIcon",
            children: (0, oD.jsx)(lD.e, {
              name: hJ(kD.key)
            })
          }), FD(`secretSantaHud:district_${kD.key}`)]
        }, kD.seq) : null
      }));
    var LJ = FD(2772),
      SJ = FD(1508);
    const fJ = "\x01",
      nJ = "\x02";

    function qJ(DD) {
      let {
        scarf: JD,
        className: FD
      } = DD;
      const {
        t: kD
      } = (0, jD.I)();
      return (0, oD.jsxs)("span", {
        className: dD()("SecretSantaScarf", `Scarf-${JD}`, FD),
        children: [(0, oD.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), kD(`secretSantaHud:scarfName_${JD}`)]
      })
    }
    const IJ = {
      santa: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAA2OSURBVHic7Z1bbBzVGcf/55y57Xq943ucG5vENAbbQAiBkNL0SlNoUVSgfWh5KJXSQiUqtfBUtUKteIOXPvSlQuoTKq3UQtVWbR8IhXBJTANKIEmJUpLYuRhix85u1rtz5nb6sJes13udmd1ZE/8kP3jGO3P2/Od833++c2YMrBIqJOwGeEDTdf0BADuFEAOEkDkAkwDOJJPJd8NuXLOsKAF0Xe8F8BiAzwMYA5DI75oC8KIQ4kAqlfpnyM1sihUjQCwWG2OMPQXgTgC3VPmzAwCeXEkjgYXdgEbQdf1eSunTAPaUXPWVSADYwBj7t2VZ6TY20TOdLoCm6/r3AfwYwL0AtMKOCCV4ON6FCCW4aDulnxlkjK3VNO0NzrkRSquboGMFiEaja7u6un5FCLkfwO7Sfb2MYl9vN0ZVGROaguPcwlVXFHZrACQAKuf8MAA7lC/QIB0pgK7rdzDGngHwlfJ4P6HJ2NfbjT6JFrdt0xQcMUwYoijCGgBKJBJxDMM40ubmN0WnCaDpuv5NAE8D+DqAntKde2IRPBSPQiZLvYNMCEYUGUe5CbuoARIAejVNO885P92+r9AcHSOAruu9mqY9AeCRvM0sEqEE+3q7sSOiVP18N6PophTHuVW6OQFgQJblI6Zpzraw+Z7pCAFisdgYpfSXAO4DcFfpvnUyw4/6urFOrt/UdTIDAcFH5pKwP0gp3cgYe6sTnVHoAtSymDsiCvb1diNCG79dGVEkzNgOLtluYZMGoEuSpEHDMF7rtKQcpgB1LeaeWMTTgUcVGSfNJc6ohxBiq6raxzl/M6D2B0IoAjRqMb0iE4KbVBmHjSVJ+QYAiqZpac75CX/fIDjaLkCzFtMrEUpwgyzhcNYs3ZwAMKxp2gec8xnfJwmAdgrgyWL6oY9R9DFWyRl1TLmiLQL4tZh+WCczLDhuxXJFPB5/NZPJmNU/3XpaLkBQFtMP1coVjuNEwi5XtPSbx+Pxb1BKfx6UxfTDNk3BoSwvTcpr8kk5GWZSbpUAWjwef5wQ8sOgLaZXZEIwWrlcsSYajX5kGMZ0WxuUJ3ABChYTwLfKQ04QFtMP1coVQog1YZUrAhWgu7v7HkmSngPwQHnICdJi+mGdzGAIgWlraVKmlPYyxv7TbmcUlACarusPEkJ+Vh5yAGBvdxR7A7aYfhhV5UrlCkmSpA3tLlf4FiAaja6NRqOP17KY21pkMf1QoVyxBgBXVVXjnL/Trnb4EiAWi41JkvSLahbzp/1xDEmh1/sqIhOChCwtS8qEkJiqqrOc81PtaIfn3qllMXd3qXi0J9YxIaca3YxWLFcQQja0q1zhRYC6FvNLXVrtI3QQfYwiQihOmuGUK5oSoJbFXCczPNoTC81i+iGhSKGVKxoWoJ7F/F5PLHSL6YewyhUNCaDr+rdXisX0QxjliroCxOPx+wkhT64ki+mVWuUKRVFOmaZ5Luhz1hRA1/U78rNWj5Ru73SL6Ydq5QpCyLCqqu9wzueDPF/NHtQ07R4AT5VOnqwUi+mHauUKQshA0OWKmlmTEBIrTbg7Igr2dkeDOndHs7c7ihFFKt3UA+BOWZafKM+Dfqg5AlRVvRHAzsIIuOy4GFNlxNjKdTvNMK4qlcoVIshyRb0QFCGE3JNfUQAHwJzj4FZVAfsUh6AC7ShX1BSAc76gqmoPgK2FUTDvuBikFMOyhOtAA3QzikHGcNRYWq6glM5RSo/6zQf1bIwty/ICpfRGAOOFjdO2g3FFQtd1EoqGJFapXDHMGPuEc/6en2PX9ZGmac5qmtYL4NbCKOBCwM21AJHrQISM40I4Ls7aDrLXlsD3AGCapp30U7RryMhrmnaGELI2n5ABALOOixGZIUop5DZNrIfBguXgomlBANApxakyayqEuMw5n/RaqmhIAM65oaqqTQgZKU3IKVcgITEolEL6lCUEVwAXTQvz9rV+7aYEaVdgvqReRAgZUFX1tNeE3PCtLOf8YnlCXnBdbJQZFABRxvBpGQjcFbjALWRcd9m+tRLFh5aDknGwxk9CbqaWUDEhn7dd3K7JMF2BCKUr3hklbQcXuYVc0FkOIwQSyX3vEjwn5KaKOdUSMiHAOonBFljRSfmSaWPWsqt0/TWGGMW07QaSkJuuplVLyKOKlD8YgbrCYpErgCnDxFXXaeCvcwSVkJsWoFZCHlUkmEJAJhTSChEh47iYMsyqIacaQSVkT/XkWgk5TikM14VGaceXK0otpheCSMheC/pVE/J2LTcnzIVAtEOTciWL6YUgErLnGZVaCXmDxCAAmEIg2mFJuZbF9ILfhOxrSqtWQlYJgSPQUc6onsX0ip+E7EuAagn5vO3g1vzyFFsIMEJCL1c0ajG94Cch+57UrZSQM0LgqiuKM0qGK0JLyl4sphcqJWRCyDRj7ESthBzErLrNGDvNGLulNCHPOi5USrA2P3Gfdd22lyu8WkwvVEnIGwG8VOu5g0CCcyaTmQHwbP6NVUVez3Ccz682EwDmLRtu6/sCADBn2ZjmJpw2dH6BcUVC/9J8l5Akqea6ncCyYzKZfFcIsUyEv6YNzDq5q8ISAkm7taHAFcAFbmHOav9zd6ZYJvaVep8JdGEP5/yUqqqx0tUUDoAZ28GoIkEiBLYQLStXcFdgmpvIBmQxm+Gy4+IviybSS4f4Kcdx/lgrBAW+sopz/n4kErkFQDS/igAZITDv5EoVyF8pQZcrChazNT6nNsdNG69kTZSN7StCiN85jlPzLS2tWNpmU0qPMsZuArC5sIZmwXVhCoFNcsEZBVeumOEW5uz2d70pBN4yLLxvLgt3VwC8DeC5dDpd8+nLlqwttCwrLcvy/yilNwP4TGH7jOMizgiGWO60lvA3h2C5AucMC4shhZz9Wavc9QDABwD2W5b1k3qdj1Y+qG2a5mw0Gj0nhBgpXV133naxSZbQRQlcH+WKjOPiXAvuahthynbwStYqj/cAcEAI8UIqlXrGsqy6CRitflLeMIxpTdMW87mgmJTPWg7G1VxSdgTgAtBo4yLMWTZmfFQx/XDIsDBpWMviPYBXhRC/TqVSL7R0PqAJtFgstjXviLKEkIFCUuZC4Kx1rVxhNViuKFQxr7TYylbCFAJ/y5iYWn7uDwDsB/BsKpV6vdnjBuoF8y/m2AxgOyFkV9n7nZcxrsjY06UWfx+UpaoicFfgPDdhLffaLWfGdvFK1qzk8w8AeNOyrN/kb0abxpcAuq5vAbCFEDIhhNgJYFedVwsv48H+GDa51xqzRpGXlSuStoNLpt3Wu9oCx00bhwyr0q4DQojnCSFvJ5NJz6/FbEqAaDS6ljG2hVI6BuDLXjp8qKcLE4lBjCcGMZEYxFBPF46+PInkhdxzDzIh6Jeloggz3ELSCSfkHMhalUJOOVMADgJ41XXdE47jnG5mNNQUoNDhjLHRkit8Y/nbrmrRpcmYSAwVO3zz8PKP2tzCu394C/xqFgAQoRQxRnGBWzBE+y2mPhDHh5qC109/jMXKV381rgA4B+AgIWTScZyT9QRZJkA+jm8nhOz20uEAsHN0fc0Or0R6LoWjL0/C4TkDkXXdUOL9xps3YuwLY5DzBuHMx1dwbGoWx6dmMXnyQrOHKwoihHjDdd330un0kof9lgjQ29u723Xd+wBsA/DZRjt+IjGIiU3XrnKvzJ3+BCf+kZtKFQDSTnuj/vjnx7H59s01/6YgxrGzl3BsquG32xTujI9QSv+1sLDwRmFHUYD8ex8eE0JsK38ispzNwz2YSAzirtH1vjq8Ep/89wJO7n8fAGC6oi0hSFZl7Hp4F+KD8aY/e2xqFu+cvIBjU7M483Hde68DhJAjtm3/tjASigLouv4DAN8F8MXyTxU6PHeFD6FLa+3T8KXhaNFxW+Z+9IE4+jb0Y+vdW4shxw+LhoVjU5dyI6S6IK8B+H0ymXweZQK8WOpqto8MY88dW9rS4ZUoiMCN4FYwRONR9K/vR/+G3E8k3trXphUE+fvkqdJwNQXgYDKZ/A7y/+igwHCppfzc+Aas74shY5hwXBeqzKDKUvk5WkZsII7bHtyJoy9Pwsp6uwGTVRnDW4bb1uEFUhmO1KKBZIbDdRxMJAZKBUgAOFP4pW6PcssGL5ldUmUJEVWCKkuQW/ygdlGElyZxJcvrBiJZlZdc4V5iuhcWDROpDMf81SxSi83915SmL+lSQQghUBUJWn50tEKQ2EActz20E4f/fAhpY/lLS/rX92N4ZDiUDk8tGkhlOGzHe4j0FVOEEDC4BSP/WH9BkIiSGyFSQAuyYgNx7Hj4bhz800HEBuLFK7x/Q38gx68Ht2ykFjnmr2Z8d3g5gQb1ckEYo1BlqZg//AgSG4jjq49/LcDWVqfQ4cmMgdQiXxKCg6alWdVxXGQcE5l8WGSMIqLIOUEUCbRDVu7ajlsMKfNXsy3t8HLaZ2vygqSzHOlcyQeyxK6NkDYKUtrhqQzHYoXc0i7aKkA5lu3Asp2iIKosQVWklljeUmvYrFNpJaEKUE4ly+tVkE7t8HI6SoBymrG8QVrDdtLRApRSzfJeTi6uqA4vZ8UIUE5BkPn8JM5KpTMeXbmOWRUgZFYFCJlVAUJmVYCQWRUgZFYFCJlVAUJmVYCQWRUgZFYFCJlVAUJmVYCQ+T9SqbruBWaY5QAAAABJRU5ErkJggg==",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function cJ(DD) {
      let {
        hat: JD,
        className: FD
      } = DD;
      const {
        t: kD
      } = (0, jD.I)();
      return (0, oD.jsxs)("span", {
        className: dD()("SecretSantaHat", `Hat-${JD}`, FD),
        children: [(0, oD.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: IJ[JD],
          alt: "",
          draggable: !1
        }), kD(`secretSantaHud:hatName_${JD}`)]
      })
    }

    function CJ(DD) {
      let {
        district: JD,
        className: FD
      } = DD;
      const {
        t: kD
      } = (0, jD.I)();
      return (0, oD.jsxs)("span", {
        className: dD()("SecretSantaDistrictName", void 0 !== JD && `District-${JD}`, FD),
        children: [(0, oD.jsx)(lD.e, {
          name: hJ(JD)
        }), " ", void 0 !== JD ? kD(`secretSantaHud:district_${JD}`) : "?"]
      })
    }

    function ZJ(DD) {
      let {
        scarf: JD,
        hat: FD
      } = DD;
      const {
        t: kD
      } = (0, jD.I)();
      return (0, oD.jsx)(oD.Fragment, {
        children: VJ(kD("secretSantaHud:lookName", {
          scarf: fJ,
          hat: nJ
        }), (0, oD.jsx)(qJ, {
          scarf: JD
        }), (0, oD.jsx)(cJ, {
          hat: FD
        }))
      })
    }

    function VJ(DD) {
      for (var JD = arguments.length, FD = new Array(JD > 1 ? JD - 1 : 0), kD = 1; kD < JD; kD++) FD[kD - 1] = arguments[kD];
      const UD = [];
      return DD.split(fJ).forEach(((DD, JD) => {
        JD > 0 && UD.push(FD[0]), DD.split(nJ).forEach(((DD, JD) => {
          JD > 0 && UD.push(FD[1]), UD.push(DD)
        }))
      })), UD.map(((DD, JD) => (0, oD.jsx)(sD.Fragment, {
        children: DD
      }, JD)))
    }
    const bJ = {
        circle: {
          icon: jJ,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: jJ,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: eJ,
          text: "secretSantaHud:targetLit"
        }
      },
      TJ = (0, sD.memo)((function(DD) {
        var JD, FD, kD;
        let {
          controller: UD,
          market: xD,
          hint: uD,
          nextHintAt: pD,
          pulse: zD,
          rush: tD
        } = DD;
        const {
          t: eD
        } = (0, jD.I)(), yD = (0, LJ.l)("hiddenPlayerNames"), hD = null !== (JD = null === uD || void 0 === uD ? void 0 : uD.santaHintState) && void 0 !== JD ? JD : "none", rD = null !== (FD = null === uD || void 0 === uD ? void 0 : uD.santaHintTargetName) && void 0 !== FD ? FD : null, GD = null !== rD && (0, oD.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, SJ.f)(rD, yD)
        }), BD = "hunting" === hD && null !== uD, LD = BD && !0 === uD.santaHintTreeLit, SD = function(DD, JD) {
          const [FD, kD] = (0, sD.useState)(null);
          JD && (null === FD || void 0 === FD ? void 0 : FD.contract) !== DD && kD({
            contract: DD,
            until: performance.now() + 1e4
          });
          const UD = (null === FD || void 0 === FD ? void 0 : FD.contract) === DD ? FD.until : 0,
            xD = (0, uJ.f)(UD);
          0 !== UD && 0 === xD && kD({
            contract: DD,
            until: 0
          });
          return JD && xD > 0
        }(null !== (kD = null === uD || void 0 === uD ? void 0 : uD.santaHintContract) && void 0 !== kD ? kD : 0, BD && uD.santaHintCircleR > 0 && !LD && !tD), fD = BD && !0 === uD.santaHintCatchUp, nD = ID(uD, xD);
        let qD, cD = `${hD}-${null!==rD&&void 0!==rD?rD:""}`;
        if ("noGiftee" === nD.kind) qD = eD("secretSantaHud:finding");
        else if ("lost" === nD.kind) qD = (0, oD.jsxs)(oD.Fragment, {
          children: [(0, oD.jsx)(lD.e, {
            name: "snowflake",
            className: "SecretSantaLostLineIcon"
          }), " ", VJ(eD("secretSantaHud:lostLine", {
            name: fJ
          }), GD)]
        });
        else if ("look" === nD.kind) {
          var CD;
          cD += `-scarf-${nD.scarf}-${null!==(CD=nD.hat)&&void 0!==CD?CD:""}`, qD = VJ(eD("secretSantaHud:lookingFor", {
            name: fJ,
            clue: nJ
          }), GD, (0, oD.jsx)(mJ, {
            scarf: nD.scarf,
            hat: nD.hat
          }))
        } else {
          const DD = "district" === nD.kind ? nD.district : void 0;
          cD += `-district-${null!==DD&&void 0!==DD?DD:"?"}`, qD = VJ(eD("secretSantaHud:findIn", {
            name: fJ,
            district: nJ
          }), GD, (0, oD.jsx)(CJ, {
            district: DD,
            className: "SecretSantaClueChip"
          }))
        }
        const [ZD, VD] = (0, sD.useState)({
          key: cD,
          pulse: zD
        });
        ZD.key !== cD && VD({
          key: cD,
          pulse: zD
        });
        const bD = ZD.key === cD && zD !== ZD.pulse;
        return (0, oD.jsxs)(dJ.e, {
          level: 3,
          surface: "hud",
          className: dD()("SecretSantaTarget", `State-${hD}`),
          children: [qD, "hunting" === hD && (0, oD.jsxs)(oD.Fragment, {
            children: [(0, oD.jsx)(iJ, {
              controller: UD,
              nextHintAt: pD,
              note: LD ? "lit" : SD ? fD ? "catchUp" : "circle" : null
            }), bD && (0, oD.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, zD)]
          })]
        }, cD)
      }));

    function iJ(DD) {
      let {
        controller: JD,
        nextHintAt: FD,
        note: kD
      } = DD;
      const {
        t: UD
      } = (0, jD.I)(), xD = (0, uJ.f)(FD), [dD, uD] = (0, sD.useState)(null), [pD, zD] = (0, sD.useState)(null);
      (0, sD.useLayoutEffect)((() => {
        if (!dD) return;
        const DD = () => {
          const DD = dD.offsetWidth,
            JD = dD.offsetHeight;
          zD((FD => FD && FD.width === DD && FD.height === JD ? FD : {
            width: DD,
            height: JD
          }))
        };
        DD();
        const JD = new ResizeObserver(DD);
        return JD.observe(dD), () => {
          JD.disconnect()
        }
      }), [dD]);
      return (0, oD.jsxs)(oD.Fragment, {
        children: [(0, oD.jsx)("div", {
          ref: uD,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: pD && pD.width > 8 && pD.height > 8 && (0, oD.jsx)("svg", {
            viewBox: `0 0 ${pD.width} ${pD.height}`,
            children: (0, oD.jsx)("path", {
              ref: JD.bindCountdown,
              d: `M${pD.width/2} 2H${pD.width-2}V${pD.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === kD ? (0, oD.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, oD.jsx)(lD.e, {
            name: "arrows-rotate"
          }), " ", UD("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, xD)
          })]
        }) : (0, oD.jsx)(KJ, {
          kind: kD
        }, kD)]
      })
    }

    function mJ(DD) {
      let {
        scarf: JD,
        hat: FD
      } = DD;
      return (0, oD.jsxs)(oD.Fragment, {
        children: [(0, oD.jsx)(qJ, {
          scarf: JD,
          className: "SecretSantaClueChip"
        }), null !== FD && (0, oD.jsxs)(oD.Fragment, {
          children: [(0, oD.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, oD.jsx)(cJ, {
            hat: FD,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function KJ(DD) {
      let {
        kind: JD
      } = DD;
      const {
        t: FD
      } = (0, jD.I)(), {
        icon: kD,
        text: sD
      } = bJ[JD];
      return (0, oD.jsxs)("div", {
        className: dD()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${JD}`),
        children: [(0, oD.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, oD.jsx)(lD.e, {
            name: kD
          })
        }), " ", FD(sD)]
      })
    }
    const EJ = "SecretSantaTip",
      YJ = (0, sD.memo)((function(DD) {
        let {
          controller: JD
        } = DD;
        const {
          t: FD
        } = (0, jD.I)(), kD = (0, eD.i)(VD, JD.tips.getShown());
        return kD ? (0, oD.jsxs)(dJ.e, {
          level: 3,
          surface: "panel",
          className: dD()(EJ, {
            Naughty: "naughty" === kD.tip
          }),
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, oD.jsx)(dJ.e, {
            as: "span",
            level: 2,
            className: "SecretSantaTipIcon",
            children: (0, oD.jsx)(lD.e, {
              name: cD[kD.tip]
            })
          }), (0, oD.jsx)("span", {
            className: "SecretSantaTipText",
            children: "naughty" === kD.tip ? (0, oD.jsxs)(oD.Fragment, {
              children: [(0, oD.jsx)("span", {
                className: "SecretSantaTipTitle",
                children: FD("secretSantaHud:naughty")
              }), (0, oD.jsx)("span", {
                className: "SecretSantaTipLine",
                children: (0, oD.jsx)(MJ, {
                  clue: kD.clue
                })
              }), (0, oD.jsx)("span", {
                className: "SecretSantaTipRule",
                children: FD("secretSantaHud:naughtyRule")
              })]
            }) : (0, oD.jsxs)(oD.Fragment, {
              children: [(0, oD.jsxs)("span", {
                className: "SecretSantaTipTitle",
                children: [(0, oD.jsx)(lD.e, {
                  name: "lightbulb"
                }), " ", FD("secretSantaHud:tipTitle")]
              }), (0, oD.jsx)("span", {
                className: "SecretSantaTipLine",
                children: FD(`secretSantaHud:tip_${kD.tip}`)
              })]
            })
          })]
        }, kD.id) : null
      }));

    function MJ(DD) {
      let {
        clue: JD
      } = DD;
      const {
        t: FD
      } = (0, jD.I)();
      switch (JD.kind) {
        case "look":
          return (0, oD.jsx)(oD.Fragment, {
            children: VJ(FD("secretSantaHud:naughtyLook", {
              clue: fJ
            }), null === JD.hat ? (0, oD.jsx)(qJ, {
              scarf: JD.scarf
            }) : (0, oD.jsx)(ZJ, {
              scarf: JD.scarf,
              hat: JD.hat
            }))
          });
        case "district":
          return (0, oD.jsx)(oD.Fragment, {
            children: VJ(FD("secretSantaHud:naughtyDistrict", {
              district: fJ
            }), (0, oD.jsx)(CJ, {
              district: JD.district
            }))
          });
        case "hunting":
          return (0, oD.jsx)(oD.Fragment, {
            children: FD("secretSantaHud:naughtyHunting")
          });
        case "lost":
          return (0, oD.jsx)(oD.Fragment, {
            children: FD("secretSantaHud:naughtyLost")
          });
        case "noGiftee":
          return (0, oD.jsx)(oD.Fragment, {
            children: FD("secretSantaHud:naughtyNoGiftee")
          });
        default:
          return JD
      }
    }
    var NJ = FD(2679);
    const aJ = "SecretSantaNextStep",
      RJ = (0, sD.memo)((function(DD) {
        let {
          controller: JD
        } = DD;
        const {
          status: FD,
          hint: kD,
          market: sD,
          bells: UD
        } = (0, eD.i)(KD, JD.getView()), xD = function(DD, JD, FD, kD) {
          if (!0 !== (null === DD || void 0 === DD ? void 0 : DD.santaStatusFirstMatch)) return null;
          if (0 !== kD) return {
            kind: "santaClose"
          };
          if ("lost" === (null === JD || void 0 === JD ? void 0 : JD.santaHintState)) return {
            kind: "lost"
          };
          if (!JD || "hunting" !== JD.santaHintState || null === JD.santaHintTargetName) return {
            kind: "blend"
          };
          if (null !== JD.santaHintScarf) return {
            kind: "look",
            scarf: JD.santaHintScarf
          };
          const sD = null === FD || void 0 === FD ? void 0 : FD.santaMarketDistricts[JD.santaHintDistrict];
          return sD ? {
            kind: "district",
            district: sD
          } : {
            kind: "blend"
          }
        }(FD, kD, sD, UD);
        return xD ? (0, oD.jsxs)(dJ.e, {
          level: 3,
          surface: "hud",
          className: dD()(aJ, {
            Danger: "santaClose" === xD.kind
          }),
          children: [(0, oD.jsx)(lD.e, {
            name: "santaClose" === xD.kind ? "bells" : "arrow-right",
            className: "SecretSantaNextStepIcon",
            "aria-hidden": "true"
          }), (0, oD.jsx)("span", {
            className: "SecretSantaNextStepText",
            children: (0, oD.jsx)(HJ, {
              step: xD
            })
          })]
        }) : null
      }));

    function HJ(DD) {
      let {
        step: JD
      } = DD;
      const {
        t: FD
      } = (0, jD.I)(), {
        isTouchScreen: kD
      } = (0, uD.p)(["isTouchScreen"]), sD = (0, pD.w)();
      switch (JD.kind) {
        case "santaClose":
          return (0, oD.jsx)(oD.Fragment, {
            children: FD("secretSantaHud:stepSantaClose", {
              points: 100
            })
          });
        case "lost":
          return (0, oD.jsx)(oD.Fragment, {
            children: FD("secretSantaHud:stepLost")
          });
        case "district":
          return (0, oD.jsx)(oD.Fragment, {
            children: VJ(FD("secretSantaHud:stepDistrict", {
              district: fJ
            }), (0, oD.jsxs)("span", {
              className: dD()("SecretSantaDistrictName", `District-${JD.district}`),
              children: [(0, oD.jsx)(lD.e, {
                name: hJ(JD.district)
              }), " ", FD(`secretSantaHud:district_${JD.district}`)]
            }))
          });
        case "look":
          return kD && !sD ? (0, oD.jsx)(oD.Fragment, {
            children: VJ(FD("secretSantaHud:stepLookTouch", {
              clue: fJ,
              give: FD("secretSantaHud:giveKey")
            }), (0, oD.jsx)(qJ, {
              scarf: JD.scarf
            }))
          }) : (0, oD.jsx)(oD.Fragment, {
            children: VJ(FD("secretSantaHud:stepLookKey", {
              clue: fJ,
              key: nJ
            }), (0, oD.jsx)(qJ, {
              scarf: JD.scarf
            }), (0, oD.jsx)(NJ.c, {
              noaAction: "alt-fire",
              className: "SecretSantaNextStepKey"
            }))
          });
        case "blend":
          return (0, oD.jsx)(oD.Fragment, {
            children: FD("secretSantaHud:stepBlend")
          });
        default:
          return JD
      }
    }
    const oJ = "SecretSantaRushBanner",
      gJ = {
        animationDuration: "4500ms"
      },
      vJ = (0, sD.memo)((function(DD) {
        let {
          shownAt: JD
        } = DD;
        const {
          t: FD
        } = (0, jD.I)(), kD = (0, uJ.f)(0 === JD ? 0 : JD + 4500);
        return 0 === JD || 0 === kD ? null : (0, oD.jsxs)(dJ.e, {
          level: 3,
          className: oJ,
          style: gJ,
          children: [(0, oD.jsx)(dJ.e, {
            as: "span",
            level: 2,
            className: "SecretSantaRushIcon",
            children: (0, oD.jsx)(lD.e, {
              name: "bells"
            })
          }), (0, oD.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, oD.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: FD("secretSantaHud:rushTitle")
            }), (0, oD.jsx)("span", {
              className: "SecretSantaRushLine",
              children: FD("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function PJ(DD) {
      let {
        litAt: JD,
        hunters: FD
      } = DD;
      const {
        t: kD
      } = (0, jD.I)(), sD = (0, uJ.f)(JD);
      return (0, oD.jsxs)("span", {
        className: dD()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: sD <= 0
        }),
        children: [(0, oD.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, oD.jsx)(lD.e, {
            name: eJ
          })
        }), " ", sD > 0 ? kD("secretSantaHud:treeLightsOn", {
          seconds: sD
        }) : kD(FD > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function lJ(DD) {
      let {
        on: JD
      } = DD;
      return (0, oD.jsx)("span", {
        className: dD()("SecretSantaTreeLightString", {
          On: JD
        }),
        "aria-hidden": "true"
      })
    }
    const OJ = (0, sD.memo)((function(DD) {
      var JD, FD;
      let {
        controller: sD,
        market: UD,
        hint: xD,
        pulse: uD,
        treeLightsOn: pD,
        santaDistricts: zD
      } = DD;
      const {
        t: tD
      } = (0, jD.I)(), eD = null !== (JD = null === xD || void 0 === xD ? void 0 : xD.santaHintState) && void 0 !== JD ? JD : "none", yD = "hunting" === eD && xD ? xD.santaHintDistrict : -1, hD = null !== (FD = null === UD || void 0 === UD ? void 0 : UD.santaMarketDistricts) && void 0 !== FD ? FD : kD, rD = "hunting" === eD && UD && xD ? function(DD, JD) {
        const {
          santaHintCircleX: FD,
          santaHintCircleZ: kD,
          santaHintCircleR: sD,
          santaHintContract: UD
        } = JD;
        if (null === FD || null === kD || sD <= 0) return null;
        const [xD, dD] = BD(DD, FD, kD), uD = 200 * sD / DD.santaMarketSize, pD = XJ(xD), zD = Math.sqrt(Math.max(0, (uD / 2) ** 2 - (pD - xD) ** 2)), jD = XJ(dD - zD >= 9 ? dD - zD : dD + zD);
        return {
          left: xD,
          top: dD,
          size: uD,
          contract: UD,
          badgeLeft: pD,
          badgeTop: jD
        }
      }(UD, xD) : null;
      return (0, oD.jsxs)(dJ.e, {
        level: 3,
        ref: sD.bindMap,
        className: dD()("SecretSantaMinimap", `State-${eD}`, {
          WithCircle: null !== rD
        }),
        children: [(0, oD.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, oD.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: hD.map(((DD, JD) => (0, oD.jsxs)("div", {
            className: dD()("SecretSantaDistrict", `District-${DD}`, {
              Target: JD === yD
            }),
            "data-district": JD,
            children: [(0, oD.jsx)(dJ.e, {
              as: "span",
              level: 2,
              className: "SecretSantaDistrictIcon",
              children: (0, oD.jsx)(lD.e, {
                name: hJ(DD)
              })
            }), (0, oD.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: tD(`secretSantaHud:district_${DD}`)
            }), "greatTree" === DD && (0, oD.jsx)(lJ, {
              on: pD
            })]
          }, DD)))
        }), yD >= 0 && (0, oD.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: QJ(yD),
          children: [(0, oD.jsx)("div", {
            ref: sD.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, oD.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, uD)]
        }), zD.map((DD => (0, oD.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: QJ(DD),
          "aria-label": tD("secretSantaHud:santaArea"),
          children: (0, oD.jsx)(dJ.e, {
            as: "span",
            level: 2,
            className: "SecretSantaSantaBadge",
            children: (0, oD.jsx)(lD.e, {
              name: tJ
            })
          })
        }, DD))), rD && (0, oD.jsxs)("div", {
          ref: sD.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, oD.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${rD.left}%`,
              top: `${rD.top}%`,
              width: `${rD.size}%`,
              height: `${rD.size}%`
            }
          }, rD.contract), (0, oD.jsx)(dJ.e, {
            as: "span",
            level: 2,
            className: "SecretSantaCircleBadge",
            style: {
              left: `${rD.badgeLeft}%`,
              top: `${rD.badgeTop}%`
            },
            children: (0, oD.jsx)(lD.e, {
              name: jJ
            })
          }, `badge-${rD.contract}`)]
        }), (0, oD.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, oD.jsx)("div", {
            ref: sD.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, oD.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, oD.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, oD.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, oD.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === eD && (0, oD.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, oD.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, oD.jsx)(lD.e, {
              name: "snowflake"
            })
          }), (0, oD.jsx)("span", {
            className: "SmallTextBold",
            children: tD("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function QJ(DD) {
      const [JD, FD] = LD(DD);
      return {
        left: `${JD}%`,
        top: `${FD}%`
      }
    }

    function XJ(DD) {
      return Math.min(91, Math.max(9, DD))
    }

    function wJ(DD) {
      let {
        bells: JD
      } = DD;
      return (0, oD.jsx)("div", {
        className: dD()("SecretSantaFrost", `Bells-${JD}`),
        "aria-hidden": "true",
        children: (0, oD.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function WJ(DD) {
      let {
        bells: JD
      } = DD;
      const {
        t: FD
      } = (0, jD.I)();
      return (0, oD.jsxs)("span", {
        className: dD()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${JD}`),
        children: [(0, oD.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, oD.jsx)(lD.e, {
            name: "bell"
          })
        }), " ", FD(2 === JD ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const AJ = [],
      DF = [rJ, oJ, EJ, aJ];

    function JF(DD) {
      var JD, FD;
      let {
        controller: kD
      } = DD;
      const sD = (0, eD.i)(KD, kD.getView());
      return (0, oD.jsxs)(oD.Fragment, {
        children: [sD.shown && (0, oD.jsx)(wJ, {
          bells: sD.bells
        }), (0, oD.jsx)("div", {
          ref: kD.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, oD.jsx)(pJ, {
          controller: kD,
          naughtyEndsAt: sD.naughtyEndsAt
        }), sD.shown && (0, oD.jsxs)(oD.Fragment, {
          children: [(0, oD.jsx)(dF, {
            controller: kD,
            status: sD.status,
            endsAt: sD.endsAt,
            bells: sD.bells,
            treeLitAt: sD.treeLitAt,
            rush: sD.rush,
            rushBannerAt: sD.rushBannerAt
          }), (0, oD.jsx)(FF, {
            controller: kD,
            market: sD.market,
            hint: sD.hint,
            pulse: sD.pulse,
            treeLightsOn: 0 !== sD.treeLitAt,
            rush: sD.rush,
            santaDistricts: null !== (JD = null === (FD = sD.status) || void 0 === FD ? void 0 : FD.santaStatusSantaDistricts) && void 0 !== JD ? JD : AJ
          }), (0, oD.jsx)(sJ.c, {
            children: (0, oD.jsx)(TJ, {
              controller: kD,
              market: sD.market,
              hint: sD.hint,
              nextHintAt: sD.nextHintAt,
              pulse: sD.pulse,
              rush: sD.rush
            })
          })]
        })]
      })
    }

    function FF(DD) {
      let {
        controller: JD,
        market: FD,
        hint: kD,
        pulse: UD,
        treeLightsOn: xD,
        rush: uD,
        santaDistricts: pD
      } = DD;
      const {
        t: zD
      } = (0, jD.I)(), [tD, eD] = (0, sD.useState)(null);
      (0, QD.t)(tD, kF);
      const yD = uD ? pD : AJ;
      return (0, oD.jsx)("div", {
        ref: eD,
        className: dD()("SecretSantaMapPanel", {
          WithLegendRoom: uD
        }),
        children: (0, oD.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, oD.jsx)(OJ, {
            controller: JD,
            market: FD,
            hint: kD,
            pulse: UD,
            treeLightsOn: xD,
            santaDistricts: yD
          }), uD && (0, oD.jsxs)(dJ.e, {
            level: 3,
            surface: "hud",
            className: dD()("SecretSantaMapLegend", {
              Empty: 0 === yD.length
            }),
            children: [(0, oD.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, oD.jsx)(lD.e, {
                name: tJ
              })
            }), (0, oD.jsx)("span", {
              children: zD("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function kF(DD) {
      const JD = () => {
        const JD = DD.getBoundingClientRect();
        let FD = 0;
        for (const DD of xF()) DD.left < JD.right && DD.right > JD.left && (FD = Math.max(FD, DD.bottom));
        const kD = (0, QD.o)(JD.left, JD.right, FD);
        sF(DD, "--ss-map-top", FD + 6), sF(DD, "--ss-map-bottom", null === kD ? null : (0, QD.i)(DD) - kD + 6)
      };
      JD();
      const FD = UF(JD);
      return {
        layout: JD,
        clear: () => {
          FD(), DD.style.removeProperty("--ss-map-top"), DD.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function sF(DD, JD, FD) {
      const kD = null === FD ? "" : `${Math.ceil(FD)}px`;
      DD.style.getPropertyValue(JD) !== kD && DD.style.setProperty(JD, kD)
    }

    function UF(DD) {
      const JD = document.querySelector(`.${UJ.q}`),
        FD = new ResizeObserver(DD);
      for (const UD of [document.querySelector(`.${UJ.n}`), JD]) UD && FD.observe(UD);
      const kD = new MutationObserver(DD),
        sD = null === JD || void 0 === JD ? void 0 : JD.querySelector(".TopRightElementsRight");
      return sD && kD.observe(sD, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        FD.disconnect(), kD.disconnect()
      }
    }

    function xF() {
      const DD = `.${UJ.q}`,
        JD = document.querySelectorAll(`.${UJ.n}, ${DD} .TopRightIcon, ${DD} .CondensedSocialBarInner`);
      return Array.from(JD, (DD => DD.getBoundingClientRect())).filter((DD => DD.width > 0 && DD.height > 0))
    }
    const dF = (0, sD.memo)((function(DD) {
      let {
        controller: JD,
        status: FD,
        endsAt: kD,
        bells: UD,
        treeLitAt: xD,
        rush: dD,
        rushBannerAt: uD
      } = DD;
      const {
        t: pD
      } = (0, jD.I)(), [zD, tD] = (0, sD.useState)(null);
      return function(DD) {
        (0, sD.useLayoutEffect)((() => {
          if (!DD) return;
          const JD = document.documentElement;
          let FD = 0,
            kD = window.innerWidth;
          const sD = () => {
              DD.style.removeProperty("top");
              const kD = xF(),
                sD = Array.from(DD.children).filter((DD => DD instanceof HTMLElement && !DF.some((JD => DD.classList.contains(JD))))),
                UD = DD.getBoundingClientRect(),
                xD = DD => {
                  const JD = UD.left + DD.offsetLeft,
                    FD = UD.top + DD.offsetTop;
                  return {
                    left: JD,
                    right: JD + DD.offsetWidth,
                    top: FD,
                    bottom: FD + DD.offsetHeight
                  }
                },
                dD = sD.map(xD);
              let uD = 0;
              for (let DD = 0; DD < kD.length; DD++) {
                let DD = uD;
                for (const JD of dD)
                  for (const FD of kD) {
                    JD.left < FD.right + UJ.k && JD.right > FD.left - UJ.k && JD.top + uD < FD.bottom + 4 && JD.bottom + uD > FD.top && (DD = Math.max(DD, Math.ceil(FD.bottom + 4 - JD.top)))
                  }
                if (DD === uD) break;
                uD = DD
              }
              uD > 0 && (DD.style.top = `${DD.getBoundingClientRect().top+uD}px`);
              const pD = DD.querySelector(`:scope > .${aJ}`),
                zD = Math.max(0, ...[...dD, ...pD ? [xD(pD)] : []].map((DD => DD.bottom - UD.top)));
              (0, xJ.i)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (FD = Math.max(FD, Math.ceil(DD.getBoundingClientRect().top + zD)), JD.style.setProperty("--ss-top-bar-bottom", `${FD}px`))
            },
            UD = () => {
              window.innerWidth !== kD && (kD = window.innerWidth, FD = 0), sD()
            };
          sD();
          const xD = new ResizeObserver(sD);
          xD.observe(DD);
          const dD = UF(sD),
            uD = new MutationObserver((DD => {
              DD.some((DD => {
                const JD = DD.target instanceof Element ? DD.target : DD.target.parentElement;
                return !(null !== JD && void 0 !== JD && JD.closest(".SecretSantaClock"))
              })) && sD()
            }));
          uD.observe(DD, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const pD = new MutationObserver((DD => {
              DD.some((DD => DD.target instanceof Element && DD.target.classList.contains("Chat"))) && sD()
            })),
            zD = document.querySelector(".TopLeftElements");
          return zD && pD.observe(zD, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", UD), () => {
            xD.disconnect(), dD(), uD.disconnect(), pD.disconnect(), window.removeEventListener("resize", UD), JD.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [DD])
      }(zD), (0, oD.jsxs)("div", {
        ref: tD,
        className: "SecretSantaTop",
        children: [(0, oD.jsxs)(dJ.e, {
          level: 3,
          surface: "hud",
          className: "SecretSantaTopBar",
          children: [(0, oD.jsx)(uF, {
            endsAt: kD,
            rush: dD
          }), FD && (0, oD.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, oD.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, oD.jsx)(lD.e, {
                name: "star"
              }), " ", FD.santaStatusPoints]
            }, FD.santaStatusPoints), (0, oD.jsx)("span", {
              className: "SecretSantaRank",
              children: pD("secretSantaHud:rank", {
                rank: FD.santaStatusRank,
                players: FD.santaStatusPlayers
              })
            })]
          })]
        }), FD && (0, oD.jsx)(pF, {
          status: FD,
          bells: UD,
          treeLitAt: xD
        }), (0, oD.jsx)(RJ, {
          controller: JD
        }), (0, oD.jsx)(BJ, {
          controller: JD
        }), (0, oD.jsx)(vJ, {
          shownAt: uD
        }), (0, oD.jsx)(YJ, {
          controller: JD
        })]
      })
    }));

    function uF(DD) {
      let {
        endsAt: JD,
        rush: FD
      } = DD;
      const kD = (0, uJ.f)(JD);
      return 0 === JD ? (0, oD.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, oD.jsxs)("span", {
        className: dD()("SecretSantaClock", {
          Rush: FD,
          Urgent: kD <= 30
        }),
        children: [(0, oD.jsx)(lD.e, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, oD.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, uJ.b)(kD)
        }, FD ? kD : void 0)]
      })
    }
    const pF = (0, sD.memo)((function(DD) {
      let {
        status: JD,
        bells: FD,
        treeLitAt: kD
      } = DD;
      const {
        t: sD
      } = (0, jD.I)(), UD = Math.min(2, Math.max(0, JD.santaStatusHunters)), xD = JD.santaStatusScarf, dD = (0, oD.jsx)(ZJ, {
        scarf: xD,
        hat: JD.santaStatusHat
      });
      let uD = (0, oD.jsx)("span", {
        children: VJ(sD("secretSantaHud:youWearLook", {
          look: fJ
        }), dD)
      });
      if (JD.santaStatusKnown) {
        const DD = JD.santaStatusHatKnown ? VJ(sD("secretSantaHud:spottedLook", {
          look: fJ
        }), dD) : VJ(sD("secretSantaHud:spottedScarf", {
          scarf: fJ
        }), (0, oD.jsx)(qJ, {
          scarf: xD
        }));
        uD = (0, oD.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, oD.jsx)(lD.e, {
            name: "eye"
          }), " ", DD]
        })
      }
      let pD = null;
      return 0 !== kD ? pD = (0, oD.jsx)(PJ, {
        litAt: kD,
        hunters: UD
      }) : 0 !== FD ? pD = (0, oD.jsx)(WJ, {
        bells: FD
      }) : UD > 0 && (pD = (0, oD.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, oD.jsx)(lD.e, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", sD(1 === UD ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, oD.jsxs)(dJ.e, {
        level: 3,
        surface: "hud",
        className: "SecretSantaYouTab",
        children: [pD, uD]
      }, UD)
    }));
    var zF = FD(3853);
    const jF = [226, 36, 52],
      tF = [246, 250, 255],
      eF = [168, 214, 255],
      yF = [24, 24, 28],
      hF = [44, 44, 50],
      rF = [112, 112, 122],
      GF = [255, 112, 36];

    function BF(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [DD[0], DD[1], DD[2], FD],
        maxColor: [JD[0], JD[1], JD[2], FD]
      }, {
        timeFraction: 1,
        minColor: [DD[0], DD[1], DD[2], 0],
        maxColor: [JD[0], JD[1], JD[2], 0]
      }]
    }

    function LF(DD, JD, FD) {
      let [kD, sD, UD] = DD;
      return {
        pos1: [kD - JD, sD, UD - JD],
        pos2: [kD + JD, sD + FD, UD + JD]
      }
    }

    function SF(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const FD = .45 * JD;
      return [{
        texture: "square_particle",
        ...LF(DD, FD, 1.4 * JD),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * JD,
        maxSize: .34 * JD,
        manualEmitCount: Math.round(26 * JD),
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
        colorGradients: BF(hF, rF, .95),
        hideDist: 48,
        blendMode: zF.e.Standard
      }, {
        texture: "square_particle",
        ...LF(DD, .6 * FD, 1.2 * JD),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * JD),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [yF[0], yF[1], yF[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [yF[0], yF[1], yF[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: zF.e.Standard
      }, {
        texture: "glint",
        ...LF(DD, .7 * FD, 1.2 * JD),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * JD),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: BF(GF, jF),
        hideDist: 48,
        blendMode: zF.e.Add
      }]
    }

    function fF(DD, JD) {
      return {
        texture: "glint",
        ...LF(DD, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: JD,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: BF(tF, eF),
        hideDist: 16,
        blendMode: zF.e.Add
      }
    }
    var nF = FD(105);
    const qF = "harp_pling",
      IF = "cloth1",
      cF = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      CF = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      ZF = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      VF = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      bF = "keysJingle",
      TF = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      iF = [.6, 1.35],
      mF = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function KF(DD, JD) {
      return 1 === JD ? DD : {
        ...DD,
        manualEmitCount: Math.max(1, Math.round(DD.manualEmitCount * JD))
      }
    }
    class EF {
      constructor(DD, JD) {
        this.api = DD, this.localPlayerId = JD, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, nF.isMobile)() ? .6 : 1, DD.preloadSounds([qF, bF, IF])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(DD) {
        const JD = this.hint;
        this.hint = DD, "none" !== DD.santaHintState && (JD && JD.santaHintContract === DD.santaHintContract ? null === JD.santaHintScarf && null !== DD.santaHintScarf ? this.play(CF) : null === JD.santaHintHat && null !== DD.santaHintHat && this.play(ZF) : this.play(cF))
      }
      receiveStatus(DD) {
        (DD.santaStatusKnown && !this.spotted || DD.santaStatusHatKnown && !this.hatSpotted) && this.play(VF), this.spotted = DD.santaStatusKnown, this.hatSpotted = DD.santaStatusHatKnown;
        const JD = !0 === DD.santaStatusRush;
        if (JD !== this.rush) {
          if (this.rush = JD, JD) {
            const [DD, JD] = iF;
            this.api.playSound(this.localPlayerId, bF, DD, JD), this.play(mF)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, IF, .5, 1.2)
      }
      setBells(DD) {
        this.bells = DD;
        const JD = TF[DD],
          [FD, kD] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((DD, sD) => {
          var UD;
          const [xD, dD] = null !== (UD = JD[sD]) && void 0 !== UD ? UD : [0, 1], uD = Math.min(1, xD * FD), pD = dD * kD;
          var zD;
          (0 === uD && DD.target > 0 && DD.sound && this.stopLater(DD), DD.target = uD, uD > 0 && pD !== DD.rate) && (DD.rate = pD, null === (zD = DD.sound) || void 0 === zD || zD.rate(pD))
        }))
      }
      receiveFx(DD) {
        let {
          santaFxKind: JD,
          santaFxAt: FD
        } = DD;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === JD) FD && this.burst(SF(FD));
          else if ("toTunnel" === JD) this.later(300, (() => {
          const [DD, JD, FD] = this.ahead();
          this.burst([fF([DD, JD - 1, FD], 36)])
        }));
        else {
          const [DD, JD, FD] = this.ahead();
          this.burst(SF([DD, JD - .6, FD], .8))
        }
      }
      frame(DD) {
        const {
          cameraPosition: JD,
          cameraDirection: FD
        } = DD;
        this.camera[0] = JD[0], this.camera[1] = JD[1], this.camera[2] = JD[2], this.look[0] = FD[0], this.look[1] = FD[1], this.look[2] = FD[2];
        const kD = performance.now(),
          sD = Math.min(.1, (kD - (this.lastFrameAt || kD)) / 1e3);
        this.lastFrameAt = kD;
        for (const xD of this.layers) {
          if (0 === xD.volume && 0 === xD.target && !xD.sound) continue;
          xD.target > 0 && !xD.sound && (xD.sound = this.api.playSound(this.localPlayerId, bF, 0, xD.rate, void 0, !0));
          const DD = (xD.target > xD.volume ? 3 : 1.2) * sD;
          var UD;
          if (xD.volume = xD.target > xD.volume ? Math.min(xD.target, xD.volume + DD) : Math.max(xD.target, xD.volume - DD), xD.volume <= 0 && 0 === xD.target) this.silence(xD);
          else null === (UD = xD.sound) || void 0 === UD || UD.setRelativeVolume(xD.volume)
        }
      }
      dispose() {
        for (const DD of this.timers) window.clearTimeout(DD);
        this.timers.clear();
        for (const DD of this.layers) DD.target = 0, this.silence(DD)
      }
      silence(DD) {
        var JD;
        null === (JD = DD.sound) || void 0 === JD || JD.stop(), DD.sound = null, DD.volume = 0
      }
      stopLater(DD) {
        const JD = DD.sound,
          FD = window.setTimeout((() => {
            this.timers.delete(FD), DD.sound === JD && 0 === DD.target && this.silence(DD)
          }), DD.volume / 1.2 * 1e3 + 150);
        this.timers.add(FD)
      }
      ahead() {
        const [DD, JD, FD] = this.camera, [kD, sD, UD] = this.look;
        return [DD + 1.8 * kD, JD + 1.8 * sD - .35, FD + 1.8 * UD]
      }
      later(DD, JD) {
        const FD = window.setTimeout((() => {
          this.timers.delete(FD), JD()
        }), DD);
        this.timers.add(FD)
      }
      play(DD) {
        for (const [JD, FD, kD] of DD) 0 === JD ? this.api.playSound(this.localPlayerId, qF, FD, kD) : this.later(JD, (() => {
          this.api.playSound(this.localPlayerId, qF, FD, kD)
        }))
      }
      burst(DD) {
        for (const JD of DD) this.api.playParticleEffect(KF(JD, this.particleShare))
      }
    }
    class YF {
      constructor(DD) {
        this.api = DD, this.wait = null
      }
      mj(DD) {
        const JD = performance.now();
        this.wait = {
          min: DD.santaFlyoverMin,
          max: DD.santaFlyoverMax,
          start: DD.santaFlyoverStart,
          until: JD + DD.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: JD
        }
      }
      frame(DD) {
        const JD = this.wait;
        if (!JD) return;
        const FD = performance.now(),
          kD = FD - JD.lastFrameAt;
        JD.lastFrameAt = FD, FD > JD.until ? this.wait = null : null !== JD.loadedAt ? (JD.settledFrames = kD <= 60 ? JD.settledFrames + 1 : 0, JD.settledFrames >= 6 && FD - JD.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : DD && this.isLoaded(JD, DD) && (JD.loadedAt = FD)
      }
      isLoaded(DD, JD) {
        let {
          min: FD,
          max: kD,
          start: sD
        } = DD;
        if (JD[0] < FD[0] || JD[0] > kD[0] || JD[2] < FD[2] || JD[2] > kD[2]) return !1;
        const UD = AD.g.cj,
          xD = DD => DD.map((DD => Math.floor(DD / UD))),
          dD = [xD(JD), xD(sD)],
          [uD, pD] = [xD(FD), xD(kD)];
        for (let zD = uD[0]; zD <= pD[0]; zD++)
          for (let DD = uD[1]; DD <= pD[1]; DD++)
            for (let JD = uD[2]; JD <= pD[2]; JD++) {
              if (dD.some((FD => {
                  let [kD, sD, UD] = FD;
                  return (zD - kD) ** 2 + (DD - sD) ** 2 + (JD - UD) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(zD * UD, DD * UD, JD * UD)) return !1
            }
        return !0
      }
    }
    var MF = FD(1578);
    class NF {
      constructor(DD) {
        this.api = DD, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.Bj()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.Bj()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.Bj()
      }
      resend() {
        this.sent = null, this.Bj()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      Bj() {
        var DD, JD, FD;
        const kD = (0, MF.ab)().gameRender(),
          sD = null !== (DD = null === kD || void 0 === kD ? void 0 : kD.backing) && void 0 !== DD ? DD : null === kD || void 0 === kD ? void 0 : kD.canvas,
          UD = null !== (JD = null === sD || void 0 === sD ? void 0 : sD.width) && void 0 !== JD ? JD : 0,
          xD = null !== (FD = null === sD || void 0 === sD ? void 0 : sD.height) && void 0 !== FD ? FD : 0;
        if (UD <= 0 || xD <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const dD = window.innerWidth / window.innerHeight,
          uD = function(DD, JD) {
            const FD = Math.max(DD, JD);
            return FD < 1400 ? Math.pow(1400 / FD, .45) : 1
          }(UD, xD),
          pD = this.sent;
        if (pD && Math.abs(dD / pD.aspect - 1) < .02 && Math.abs(uD / pD.tagScale - 1) < .02) return;
        this.sent = {
          aspect: dD,
          tagScale: uD
        };
        const zD = {
          santaViewAspect: dD,
          santaTagScale: uD
        };
        this.api.sendMessageToServer("secretSantaView", zD)
      }
    }
    var aF = FD(66785),
      RF = FD(66792),
      HF = FD(41976);
    const oF = [{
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
      gF = (0, sD.memo)((function() {
        const {
          t: DD
        } = (0, jD.I)();
        return (0, oD.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [oF.map((JD => {
            let {
              icon: FD,
              title: kD,
              line: sD,
              points: UD
            } = JD;
            return (0, oD.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, oD.jsx)(dJ.e, {
                as: "span",
                level: 2,
                className: "SecretSantaIntroBadge",
                children: (0, oD.jsx)(lD.e, {
                  name: FD
                })
              }), (0, oD.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, oD.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: DD(kD)
                }), (0, oD.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: DD(sD, {
                    points: UD
                  })
                })]
              })]
            }, kD)
          })), (0, oD.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, oD.jsx)(lD.e, {
              name: "coins",
              fixedWidth: !0
            }), (0, oD.jsx)("span", {
              children: DD("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      vF = "secretSantaIntroShown";
    class PF {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = DD => {
          this.element = DD, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(DD) {
        this.armedUntil = performance.now() + DD + 3e3
      }
      close() {
        const DD = performance.now();
        this.closable(DD) && this.fadeOut(DD, 1)
      }
      frame(DD) {
        const JD = performance.now(),
          FD = this.snowAlpha(JD);
        if ("off" === this.stage) {
          if (!(FD >= 1 && (!DD || JD < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", JD)
        }
        const kD = Math.min(1, (JD - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (FD >= 1) return void this.draw(kD);
          if (!(JD < this.armedUntil)) return FD > 0 ? void this.draw(kD * FD) : (this.setStage("off", JD), void this.draw(0));
          this.armedUntil = 0, this.startIntro(JD, kD)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(JD)), this.snowCleared ||= FD <= 0, !(JD >= this.introUntil || this.snowCleared && FD > 0)) return void this.draw(kD);
          this.fadeOut(JD, this.drawn)
        }
        const sD = this.outFrom * (1 - (JD - this.stageAt) / 200);
        sD <= 0 && this.setStage("off", JD), this.draw(Math.max(0, sD))
      }
      closable(DD) {
        return "intro" === this.stage && DD - this.stageAt >= 1e3
      }
      setStage(DD, JD) {
        this.stage = DD, this.stageAt = JD, this.drawClosable(!1)
      }
      startIntro(DD, JD) {
        const FD = this.introCount();
        zD.h.setItem(vF, FD + 1), this.introUntil = DD + (FD < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", DD), this.stageAt = DD - 300 * JD
      }
      fadeOut(DD, JD) {
        this.outFrom = Math.max(0, JD), this.setStage("out", DD)
      }
      introCount() {
        var DD;
        return null !== (DD = zD.h.getItem(vF)) && void 0 !== DD ? DD : 0
      }
      snowAlpha(DD) {
        var JD, FD, kD, sD;
        (null === (JD = this.fade) || void 0 === JD || !JD.isConnected) && DD - this.fadeLookedAt >= 250 && (this.fadeLookedAt = DD, this.fade = document.querySelector(`[${HF.b}]`));
        const UD = null === (FD = this.fade) || void 0 === FD ? void 0 : FD.style;
        if (!UD || "none" === UD.display) return 0;
        const xD = null !== (kD = null === (sD = UD.backgroundColor.match(/\d+/g)) || void 0 === sD ? void 0 : sD.slice(0, 3).map(Number)) && void 0 !== kD ? kD : [];
        return 3 === xD.length && xD.every((DD => DD >= 200)) && Number(UD.opacity) || 0
      }
      draw(DD) {
        const JD = Math.round(100 * DD) / 100;
        this.element && JD !== this.drawn && (this.drawn = JD, this.element.style.opacity = String(JD), this.element.style.display = JD > 0 ? "flex" : "none")
      }
      drawClosable(DD) {
        this.element && DD !== this.drawnClosable && (this.drawnClosable = DD, this.element.classList.toggle("Closable", DD))
      }
    }
    const lF = (0, sD.memo)((function(DD) {
        let {
          controller: JD
        } = DD;
        const {
          t: FD
        } = (0, jD.I)(), {
          isTouchScreen: kD
        } = (0, uD.p)(["isTouchScreen"]), UD = (0, pD.w)();
        return (0, sD.useEffect)((() => {
          const DD = () => {
            JD.close()
          };
          return window.addEventListener("pointerdown", DD, !0), () => {
            window.removeEventListener("pointerdown", DD, !0)
          }
        }), [JD]), (0, oD.jsx)("div", {
          ref: JD.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, oD.jsxs)(dJ.e, {
            level: 3,
            surface: "panel",
            className: "SecretSantaSnowTitleCard",
            children: [(0, oD.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, oD.jsx)(lD.e, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), FD("secretSantaHud:titleName")]
            }), (0, oD.jsx)(gF, {}), !UD && (0, oD.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, oD.jsx)(lD.e, {
                name: kD ? "hand-back-point-up" : "computer-mouse"
              }), FD(kD ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      OF = "SecretSantaMode";

    function QF(DD) {
      document.body.classList.toggle("SecretSantaPodium", DD)
    }
    const XF = function(DD, JD, FD, kD) {
      let {
        localPlayerId: xD
      } = kD;
      const dD = new RD((() => {
          var DD;
          null === (DD = tD) || void 0 === DD || DD.wrapStarted()
        })),
        uD = new PF,
        pD = [0, 0, 0];
      let zD = null,
        jD = null,
        tD = null,
        eD = null,
        yD = null,
        hD = null,
        rD = null,
        GD = null;
      const BD = DD => {
          zD && null !== DD && DD !== xD && !GD && (GD = {
            target: DD,
            at: performance.now(),
            first: null
          })
        },
        LD = (DD, JD) => {
          GD = null, dD.pressGift(DD.at, JD)
        },
        SD = (DD, JD, FD) => {
          const kD = [0, 0, 0];
          FD && DD.readDrawnPosition(JD.target, kD) ? JD.first ? LD(JD, function(DD, JD, FD, kD) {
            const sD = FD[0] - DD[0],
              UD = FD[1] - DD[1],
              xD = FD[2] - DD[2],
              dD = Math.hypot(sD, UD, xD);
            return 0 === dD || kD <= 0 ? {
              distance: dD,
              awaySpeed: 0
            } : {
              distance: dD,
              awaySpeed: (sD * (FD[0] - JD[0]) + UD * (FD[1] - JD[1]) + xD * (FD[2] - JD[2])) / dD / kD
            }
          }(FD, JD.first.pos, kD, (performance.now() - JD.first.at) / 1e3)) : JD.first = {
            pos: kD,
            at: performance.now()
          } : LD(JD, null)
        };
      return {
        onCreate: DD => {
          zD = DD, document.body.classList.add(OF), tD = new EF(DD, xD), eD = new aF.d(DD, RF.g), yD = new YF(DD), hD = new NF(DD);
          const JD = new kJ(DD, (JD => {
            const FD = {
              santaGiveTarget: JD
            };
            DD.sendMessageToServer("secretSantaGive", FD), BD(JD)
          }));
          rD = JD, jD = (0, UD.M)((0, sD.createElement)(sD.Fragment, null, (0, sD.createElement)(JF, {
            controller: dD
          }), (0, sD.createElement)(wD, {
            controller: dD,
            aim: JD
          }), (0, sD.createElement)(vD, {
            controller: dD
          }), (0, sD.createElement)(lF, {
            controller: uD
          })))
        },
        onClose: () => {
          var DD, JD, FD, kD, sD;
          document.body.classList.remove(OF), QF(!1), null === (DD = jD) || void 0 === DD || DD(), jD = null, dD.dispose(), null === (JD = tD) || void 0 === JD || JD.dispose(), tD = null, null === (FD = eD) || void 0 === FD || FD.dispose(), eD = null, yD = null, null === (kD = hD) || void 0 === kD || kD.dispose(), hD = null, null === (sD = rD) || void 0 === sD || sD.dispose(), rD = null, zD = null
        },
        onPlayerAltAction: (DD, JD, FD, kD, sD, UD) => {
          BD(UD)
        },
        onPlayerAttackEntity: (DD, JD) => {
          BD(JD)
        },
        onAfterRender: (DD, JD) => {
          var FD, kD, sD, UD, jD;
          const hD = null !== (FD = zD) && void 0 !== FD && FD.readDrawnPosition(xD, pD) ? pD : null;
          GD && zD && SD(zD, GD, hD), null === (kD = rD) || void 0 === kD || kD.frame(JD, hD, dD.getView().naughtyEndsAt > performance.now()), dD.frame(JD.cameraHeading, hD), null === (sD = tD) || void 0 === sD || sD.frame(JD), null === (UD = eD) || void 0 === UD || UD.onAfterRender(JD.cameraPosition), null === (jD = yD) || void 0 === jD || jD.frame(hD), uD.frame(dD.getView().shown)
        },
        onReceivedMessageFromServer: (DD, JD) => {
          var FD;
          if ("secretSantaHint" === DD) dD.receiveHint(JD), null === (FD = tD) || void 0 === FD || FD.receiveHint(JD);
          else if ("secretSantaStatus" === DD) {
            var kD;
            dD.receiveStatus(JD), null === (kD = tD) || void 0 === kD || kD.receiveStatus(JD)
          } else if ("secretSantaWrap" === DD) {
            GD && LD(GD, null);
            const {
              santaWrapMs: DD,
              santaWrapDone: FD
            } = JD;
            dD.receiveWrap(DD, FD)
          } else if ("secretSantaMarket" === DD) {
            var sD;
            null === (sD = tD) || void 0 === sD || sD.reset(), dD.receiveMarket(JD)
          } else if ("secretSantaBells" === DD) {
            var UD;
            const {
              santaBellsLevel: DD
            } = JD;
            dD.receiveBells(DD), null === (UD = tD) || void 0 === UD || UD.setBells(DD)
          } else if ("secretSantaFx" === DD) {
            var xD;
            const DD = JD;
            "toTunnel" === DD.santaFxKind && dD.snowBlink(), null === (xD = tD) || void 0 === xD || xD.receiveFx(DD)
          } else if ("secretSantaTip" === DD) dD.tips.mj(JD.santaTipMoment);
          else if ("secretSantaFlyover" === DD) {
            var pD, jD;
            if (null === (pD = yD) || void 0 === pD || pD.mj(JD), uD.receiveFlyover(JD.santaFlyoverWaitMs), uD.isFirstMatches()) null === (jD = zD) || void 0 === jD || jD.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === DD) {
            const {
              santaPodiumShown: DD
            } = JD;
            var eD;
            if (QF(DD), !DD) null === (eD = hD) || void 0 === eD || eD.resend()
          }
        }
      }
    }
  },
  66923: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => UD,
      d: () => sD
    });
    var kD = FD(424);
    const sD = (0, kD.Lb)([0, 0, -1]),
      UD = [{
        name: "S",
        bearing: (0, kD.Lb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, kD.Lb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: sD
      }, {
        name: "W",
        bearing: (0, kD.Lb)([1, 0, 0])
      }]
  },
  66930: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => sD,
      g: () => UD
    });
    var kD = FD(66923);

    function sD(DD, JD, FD) {
      return [100 * (FD.mapMaxX - DD) / (FD.mapMaxX - FD.mapMinX), 100 * (JD - FD.mapMinZ) / (FD.mapMaxZ - FD.mapMinZ)]
    }

    function UD(DD, JD, FD, UD) {
      const [xD, dD] = sD(DD, JD, UD), uD = kD.d - FD;
      return {
        rotation: uD,
        transform: `rotate(${uD}rad) translate(-${xD}%, -${dD}%)`
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);