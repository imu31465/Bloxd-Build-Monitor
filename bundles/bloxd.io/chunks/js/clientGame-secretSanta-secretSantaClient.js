export const id = 31;
export const ids = [31];
export const modules = {
  41507: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => hY,
      f: () => rY,
      g: () => jY,
      k: () => mY,
      m: () => PY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(4809),
      BY = bY(438),
      VY = bY(4158),
      yY = bY(6116),
      pY = bY(18),
      ZY = bY(2569),
      fY = bY(29),
      CY = bY(2596),
      oY = bY(16),
      FY = bY(2506),
      xY = bY(1843),
      KY = bY(11978),
      eY = bY(2532),
      DY = bY(1517),
      GY = bY(41513),
      AY = bY(1418);
    const LY = 7e3;

    function mY() {
      const {
        loadingOverlayVisible: YY,
        menuStack: QY
      } = (0, oY.o)(["loadingOverlayVisible", "menuStack"]), bY = (0, yY.i)();
      return YY || QY.length > 0 || bY
    }

    function PY(YY, QY, bY) {
      const HY = (0, lY.useRef)(bY);
      HY.current = bY;
      const vY = (0, lY.useRef)({
        card: YY,
        ms: 0
      });
      (0, lY.useEffect)((() => {
        if (QY || null === YY) return;
        vY.current.card !== YY && (vY.current = {
          card: YY,
          ms: 0
        });
        const bY = vY.current,
          lY = performance.now(),
          qY = setTimeout((() => {
            HY.current()
          }), LY - bY.ms);
        return () => {
          clearTimeout(qY), bY.ms += performance.now() - lY
        }
      }), [QY, YY])
    }
    const rY = (0, lY.memo)((function() {
      const {
        isTouchScreen: YY
      } = (0, oY.o)(["isTouchScreen"]), QY = (0, xY.y)();
      (0, qY.c)();
      const bY = (0, VY.k)("showBasicMovementControls"),
        [HY, yY] = (0, lY.useState)("movement"),
        ZY = "movement" === HY,
        CY = QY && !1 !== bY;
      (0, lY.useEffect)((() => {
        "padActions" !== HY || CY || yY("done")
      }), [HY, CY]);
      const FY = mY();
      PY("done" === HY ? null : HY, FY, (() => {
        yY("movement" === HY && (0, xY.k)() ? "padActions" : "done")
      }));
      const KY = fY.k.getItem(BY.Sb) > 2,
        eY = (!YY || QY) && ZY && !1 !== bY,
        DY = "padActions" === HY && CY,
        LY = (0, lY.useRef)(null);
      (0, GY.e)(!KY && !FY && eY, LY), (0, GY.e)(!KY && !FY && DY);
      const rY = !KY && eY;
      return (0, lY.useEffect)((() => {
        rY && !FY && pY.n.Rp("controlsTutorialShown", "movement")
      }), [rY, FY]), KY ? (0, AY.jsx)(wY, {
        showingMovementControls: !1
      }) : (0, AY.jsxs)(AY.Fragment, {
        children: [eY ? (0, AY.jsxs)("div", {
          ref: LY,
          className: vY()("ControlsTutorialDiv", {
            Covered: FY
          }),
          children: [(0, AY.jsx)(jY, {}), (0, AY.jsx)(hY, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, AY.jsx)(hY, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, DY && (0, AY.jsx)(cY, {
          covered: FY
        }), (0, AY.jsx)(wY, {
          showingMovementControls: "done" !== HY
        })]
      })
    }));

    function jY() {
      const YY = (0, xY.y)();
      return (0, AY.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, AY.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), YY && (0, AY.jsx)(FY.b, {
          noaAction: "forward"
        }), !YY && (0, AY.jsxs)(AY.Fragment, {
          children: [(0, AY.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, AY.jsx)(FY.b, {
              noaAction: "forward"
            })
          }), (0, AY.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, AY.jsx)(FY.b, {
              noaAction: "left"
            }), (0, AY.jsx)(FY.b, {
              noaAction: "backward"
            }), (0, AY.jsx)(FY.b, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function cY(YY) {
      let {
        covered: QY
      } = YY;
      const {
        t: bY
      } = (0, DY.B)(), lY = (0, VY.k)("useInventory");
      return (0, AY.jsxs)("div", {
        className: vY()("ControlsTutorialDiv", {
          Covered: QY
        }),
        children: [(0, AY.jsx)(hY, {
          header: bY("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, AY.jsx)(hY, {
          header: bY("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== lY && (0, AY.jsx)(hY, {
          header: bY("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, AY.jsx)(hY, {
          header: bY("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function hY(YY) {
      let {
        header: QY,
        noaAction: bY
      } = YY;
      return (0, AY.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, AY.jsx)("div", {
          className: "KeyHeader",
          children: QY
        }), (0, AY.jsx)(FY.b, {
          noaAction: bY
        })]
      })
    }

    function wY(YY) {
      let {
        showingMovementControls: QY
      } = YY;
      const {
        isTouchScreen: bY
      } = (0, oY.o)(["isTouchScreen"]), HY = (0, xY.y)(), vY = (0, eY.e)("OpenShop"), [qY, BY] = (0, lY.useState)(!1), yY = `SeenShopControls|${(0,CY.h)("connectedGame",(YY=>YY.gameNameWithVariation))}`, FY = () => (!(0, xY.k)() || null !== (0, KY.b)("OpenShop")) && !fY.k.getItem(yY) && ZY.c.get("shopInfo") && !QY, DY = () => (BY(!0), fY.k.setItem(yY, !0), (0, xY.k)() || pY.n.Rp("showShopTouchTutorial"), setTimeout((() => {
        BY(!1)
      }), 7e3));
      (0, lY.useEffect)((() => {
        let YY;
        const QY = pY.n.subscribe("showShopTutorial", (() => {
          FY() && (YY = DY())
        }));
        return () => {
          clearTimeout(YY), pY.n.unsubscribe(QY)
        }
      }), [QY]);
      const GY = (0, lY.useRef)();
      return (0, VY.h)("currencyAmounts", (YY => {
        if (FY()) {
          let bY = !1;
          const lY = ZY.c.get("shopInfo");
          for (const HY in lY) {
            for (const vY in lY[HY].items) {
              var QY;
              const qY = lY[HY].items[vY];
              if (void 0 !== qY.currency && YY[qY.currency] && qY.cost <= YY[qY.currency].amount && (null === (QY = qY.hidden) || void 0 === QY || !QY)) {
                bY = !0;
                break
              }
            }
            if (bY) break
          }
          bY && (GY.current = DY())
        }
      })), (0, lY.useEffect)((() => () => {
        clearTimeout(GY.current)
      }), [QY]), !qY || HY && !vY ? null : (0, AY.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: bY && !HY ? null : (0, AY.jsx)(hY, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  41695: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => FY,
      h: () => oY,
      k: () => DY,
      o: () => KY,
      r: () => eY,
      s: () => xY,
      w: () => CY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(41691),
      BY = bY(18),
      VY = bY(4133),
      yY = bY(1593),
      pY = bY(6046),
      ZY = bY(41698),
      fY = bY(1418);

    function CY(YY, QY) {
      const bY = (0, lY.useRef)(null);
      return (0, lY.useLayoutEffect)((() => (qY.m.set(YY, bY.current, QY), () => {
        qY.m.set(YY, null)
      })), [YY, QY]), bY
    }
    const oY = {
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
      FY = (0, lY.forwardRef)((function(YY, QY) {
        let {
          slot: bY,
          canvasZone: HY = !1,
          lit: qY = !1,
          label: VY,
          className: yY,
          children: ZY,
          ...CY
        } = YY;
        return (0, lY.useEffect)((() => (BY.n.Rp(pY.c), () => {
          BY.n.Rp(pY.c)
        })), []), (0, fY.jsx)("div", {
          ref: QY,
          className: vY()("TouchKeyHit", `TouchSlot${bY}`, yY, {
            CanvasZone: HY
          }),
          ...CY,
          children: (0, fY.jsxs)("div", {
            className: vY()("TouchKey", {
              Lit: qY,
              Labelled: void 0 !== VY
            }),
            children: [ZY, void 0 !== VY && (0, fY.jsx)("span", {
              className: "TouchKeyLabel",
              children: VY
            })]
          })
        })
      }));

    function xY(YY, QY) {
      (0, lY.useEffect)((() => () => {
        QY.current && (QY.current = !1, (0, VY.t)(YY, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function KY(YY) {
      const QY = QY => bY => {
        (0, yY.j)(bY.currentTarget, QY), YY(QY, bY.nativeEvent)
      };
      return {
        onPointerDown: QY(!0),
        onPointerUp: QY(!1),
        onPointerCancel: QY(!1)
      }
    }

    function eY(YY, QY) {
      const bY = (0, lY.useRef)(!1);
      xY(YY, bY);
      const HY = (0, lY.useRef)(null),
        vY = (QY, lY) => {
          QY && bY.current && (0, VY.t)(YY, !1, lY), bY.current = QY, (0, VY.t)(YY, QY, lY)
        },
        qY = () => {
          bY.current && (HY.current && (0, yY.j)(HY.current, !1), vY(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, lY.useEffect)((() => {
        QY || qY()
      }), [QY]);
      const BY = (0, ZY.b)(qY, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: HY,
        handlers: {
          ...BY,
          ...KY(vY)
        }
      }
    }

    function DY(YY, QY) {
      return YY.filter((YY => null !== YY)).slice(0, QY.length).map(((YY, bY) => {
        const HY = QY[bY];
        return (0, fY.jsx)(lY.Fragment, {
          children: YY.render(HY)
        }, `${YY.id}:${HY}`)
      }))
    }
  },
  41513: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => VY,
      e: () => BY,
      h: () => yY
    });
    var lY = bY(64);
    const HY = new Set,
      vY = new Set;

    function qY() {
      for (const YY of vY) YY()
    }

    function BY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, lY.useEffect)((() => YY ? function() {
        const YY = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return HY.add(YY), qY(), () => {
          HY.delete(YY) && qY()
        }
      }(QY) : void 0), [YY, QY]), (0, lY.useEffect)((() => {
        YY && qY()
      }), [YY, bY])
    }

    function VY() {
      const YY = [];
      for (const {
          element: bY
        }
        of HY) {
        var QY;
        if (null === bY) return {
          anywhere: !0,
          boxes: []
        };
        const lY = null === (QY = bY.current) || void 0 === QY ? void 0 : QY.getBoundingClientRect();
        lY && lY.width > 0 && YY.push(lY)
      }
      return {
        anywhere: !1,
        boxes: YY
      }
    }

    function yY(YY) {
      return vY.add(YY), () => {
        vY.delete(YY)
      }
    }
  },
  41698: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => qY
    });
    var lY = bY(64);
    const HY = new Set;

    function vY(YY) {
      const QY = new Set(Array.from(YY.touches, (YY => YY.identifier)));
      for (const bY of HY) {
        for (const YY of bY.ids) QY.has(YY) || bY.ids.delete(YY);
        if (0 === bY.ids.size) {
          HY.delete(bY);
          bY.pressesOnPointerDown && "touchstart" === YY.type && Array.from(YY.changedTouches).some((YY => YY.target instanceof Node && bY.element.contains(YY.target))) || bY.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const BY of ["touchstart", "touchmove"]) window.addEventListener(BY, vY, {
        capture: !0,
        passive: !0
      });

    function qY(YY) {
      let {
        pressesOnPointerDown: QY = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const bY = (0, lY.useRef)(YY);
      bY.current = YY;
      const vY = (0, lY.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: QY,
        release: () => {
          bY.current()
        }
      });
      (0, lY.useEffect)((() => {
        const YY = vY.current;
        return () => {
          HY.delete(YY), YY.ids.clear()
        }
      }), []);
      const qY = YY => {
        const QY = vY.current;
        for (const bY of Array.from(YY.changedTouches)) QY.ids.delete(bY.identifier);
        0 === QY.ids.size && HY.delete(QY)
      };
      return {
        onTouchStart: YY => {
          const QY = vY.current;
          QY.element = YY.currentTarget;
          for (const bY of Array.from(YY.changedTouches)) bY.target instanceof Node && YY.currentTarget.contains(bY.target) && QY.ids.add(bY.identifier);
          QY.ids.size > 0 && HY.add(QY)
        },
        onTouchEnd: qY,
        onTouchCancel: qY
      }
    }
  },
  11978: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => qY,
      e: () => VY,
      f: () => BY
    });
    bY(18);
    var lY = bY(2540),
      HY = bY(1853),
      vY = bY(1843);
    const qY = YY => {
        var QY, bY;
        return (0, vY.k)() && null !== (QY = null === (bY = (0, HY.e)()) || void 0 === bY ? void 0 : bY.getGlyphForNoaAction(YY)) && void 0 !== QY ? QY : null
      },
      BY = "controllerGlyph:",
      VY = YY => YY.startsWith(BY);
    vY.e, lY.f, lY.d
  },
  66200: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => Rb
    });
    const lY = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var HY = bY(64),
      vY = bY(4196),
      qY = bY(1391),
      BY = bY.n(qY),
      VY = bY(16),
      yY = bY(1843),
      pY = bY(29),
      ZY = bY(1517),
      fY = bY(41507),
      CY = bY(1897),
      oY = bY(18);
    var FY = bY(66204),
      xY = bY(66211);
    const KY = 2 * Math.PI * 17;

    function eY(YY, QY, bY) {
      const {
        santaMarketMinX: lY,
        santaMarketMinZ: HY,
        santaMarketSize: vY
      } = YY;
      return (0, xY.d)(QY, bY, {
        mapMinX: lY,
        mapMaxX: lY + vY,
        mapMinZ: HY,
        mapMaxZ: HY + vY
      })
    }

    function DY(YY) {
      const QY = 100 / 3;
      return [YY % 3 * QY, Math.floor(YY / 3) * QY]
    }

    function GY(YY, QY, bY) {
      return function(YY, QY, bY, lY, HY) {
        const vY = bY / 3,
          qY = YY => Math.min(2, Math.max(0, Math.floor(YY / vY)));
        return 3 * qY(HY - QY) + 2 - qY(lY - YY)
      }(YY.santaMarketMinX, YY.santaMarketMinZ, YY.santaMarketSize, QY, bY)
    }
    const AY = "secretSantaDistrictEntered",
      LY = "data-here";
    class mY {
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
      update(YY, QY, bY, lY, HY) {
        const vY = performance.now(),
          qY = 100 / YY.santaMarketSize,
          BY = 4 + .008 * Math.min(1e3, vY - this.lastAt),
          VY = Math.hypot(QY - this.lastLeft, bY - this.lastTop) > BY * qY;
        this.lastLeft = QY, this.lastTop = bY, this.lastAt = vY;
        const yY = VY ? -1 : this.here,
          pY = function(YY, QY, bY, lY, HY) {
            if (YY >= 0) {
              const QY = 100 / 3,
                [vY, qY] = DY(YY);
              if (bY >= vY - HY && bY <= vY + QY + HY && lY >= qY - HY && lY <= qY + QY + HY) return YY
            }
            return QY
          }(yY, lY, QY, bY, 1.5 * qY);
        if (pY !== this.here) {
          var ZY, fY, CY;
          this.here = pY;
          const QY = YY.santaMarketDistricts[pY];
          yY >= 0 && vY - (null !== (ZY = this.bannerAt[pY]) && void 0 !== ZY ? ZY : -1 / 0) >= 8e3 ? (this.bannerAt[pY] = vY, this.bannerSeq++, this.setBanner({
            key: QY,
            seq: this.bannerSeq,
            at: vY
          })) : (null !== (fY = null === (CY = this.getBanner()) || void 0 === CY ? void 0 : CY.key) && void 0 !== fY ? fY : QY) !== QY && this.setBanner(null)
        }
        var oY, FY;
        this.here !== this.drawnHere && (null === (oY = this.drawnCell) || void 0 === oY || oY.removeAttribute(LY), this.drawnCell = HY.querySelector(`[data-district="${this.here}"]`), null === (FY = this.drawnCell) || void 0 === FY || FY.setAttribute(LY, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(YY) {
        null === YY && null === this.banner || (this.banner = YY, oY.n.Rp(AY, YY))
      }
    }

    function PY(YY, QY) {
      if (!YY || "none" === YY.santaHintState || null === YY.santaHintTargetName) return {
        kind: "noGiftee"
      };
      if ("lost" === YY.santaHintState) return {
        kind: "lost"
      };
      var bY;
      if (null !== YY.santaHintScarf) return {
        kind: "look",
        scarf: YY.santaHintScarf,
        hat: null !== (bY = YY.santaHintHat) && void 0 !== bY ? bY : null
      };
      const lY = null === QY || void 0 === QY ? void 0 : QY.santaMarketDistricts[YY.santaHintDistrict];
      return lY ? {
        kind: "district",
        district: lY
      } : {
        kind: "hunting"
      }
    }
    const rY = {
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
      jY = ["blend", "clues", "bells", "tree", "coal"],
      cY = "secretSantaGiftedTipNext";
    const hY = "secretSantaTipChanged";
    class wY {
      constructor() {
        this.shown = null, this.count = 0, this.Ob = null, this.hideTimer = null
      }
      eZ(YY) {
        this.clearTimers(), this.Ob = setTimeout((() => {
          var QY;
          this.Ob = null;
          const {
            tip: bY,
            next: lY
          } = function(YY, QY) {
            if ("caught" === YY || "coaled" === YY) return {
              tip: YY,
              next: QY
            };
            const bY = QY % jY.length;
            return {
              tip: jY[bY],
              next: bY + 1
            }
          }(YY, null !== (QY = pY.k.getItem(cY)) && void 0 !== QY ? QY : 0);
          "gifted" === YY && pY.k.setItem(cY, lY), this.showNow({
            tip: bY,
            id: ++this.count
          })
        }), 700)
      }
      show(YY) {
        this.clearTimers(), this.showNow({
          tip: YY,
          id: ++this.count
        })
      }
      showNaughty(YY, QY) {
        this.clearTimers(), this.showNow({
          tip: "naughty",
          id: ++this.count,
          clue: PY(YY, QY)
        })
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(YY) {
        this.set(YY), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(YY) {
        YY !== this.shown && (this.shown = YY, oY.n.Rp(hY, YY))
      }
      clearTimers() {
        this.Ob && (clearTimeout(this.Ob), this.Ob = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class dY {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = YY, this.minSpanMs = QY, this.element = null, this.animation = null
      }
      bind(YY, QY, bY) {
        this.element = YY, this.run(QY, bY)
      }
      run(YY) {
        var QY;
        let bY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (QY = this.animation) || void 0 === QY || QY.cancel(), this.animation = null, !this.element || null === YY) return;
        const lY = Math.max(1, bY, this.minSpanMs),
          HY = lY - bY,
          vY = YY => Math.max(0, Math.min(1, YY / lY));
        this.animation = this.element.animate([this.at(vY(Math.max(0, YY) + HY)), this.at(vY(HY))], {
          duration: Math.max(1, YY),
          fill: "forwards"
        })
      }
    }

    function gY() {
      return new dY((YY => ({
        opacity: .5 + .5 * YY
      })), 5e3)
    }
    class zY {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(YY, QY, bY) {
        var lY, HY;
        this.forgetOldRoundTrips(YY);
        const vY = YY - this.lastPressAt;
        if (this.lastPressAt = YY, vY < this.quietMs() || this.awaitingTimedOut(YY) || "idle" !== this.state || bY || YY < this.cooldownUntil || null === QY) return 0;
        const qY = Math.max(0, QY.awaySpeed) * ((null !== (lY = this.averageRoundTrip) && void 0 !== lY ? lY : 300) / 1e3);
        return QY.distance + qY > 5 ? 0 : (this.state = "predicted", this.predictedAt = YY, 500 + (null !== (HY = this.averageRoundTrip) && void 0 !== HY ? HY : 0))
      }
      eZ(YY, QY, bY) {
        const lY = QY > 0 || !bY,
          HY = "predicted" === this.state;
        return bY && (this.cooldownUntil = YY + 1e3), lY && HY ? this.learnRoundTrip(YY, YY - this.predictedAt) : lY && this.awaitingTimedOut(YY) && (this.timedOutPressAt = null), QY > 0 ? (this.state = "confirmed", HY ? null : {
          kind: "start",
          ms: QY
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: bY
        })
      }
      expired(YY) {
        var QY;
        return !("predicted" !== this.state || YY - this.predictedAt < 1200 + (null !== (QY = this.averageRoundTrip) && void 0 !== QY ? QY : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(YY, YY - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var YY;
        const QY = this.recentRoundTrips.reduce(((YY, QY) => {
          let {
            ms: bY
          } = QY;
          return Math.max(YY, bY)
        }), null !== (YY = this.averageRoundTrip) && void 0 !== YY ? YY : 0);
        return Math.max(300, QY > 0 ? 1.5 * QY + 300 : 1e3)
      }
      awaitingTimedOut(YY) {
        return null !== this.timedOutPressAt && YY - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(YY) {
        for (; this.recentRoundTrips.length > 0 && YY - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(YY, QY) {
        const bY = Math.min(2e3, Math.max(0, QY));
        this.averageRoundTrip = null === this.averageRoundTrip ? bY : this.averageRoundTrip + .3 * (bY - this.averageRoundTrip), this.recentRoundTrips.push({
          at: YY,
          ms: bY
        })
      }
    }
    const iY = "secretSantaHudChanged",
      uY = "SecretSantaHudShown",
      OY = "SecretSantaMatchOrFinish",
      WY = "SecretSantaNaughtyLock",
      tY = ["Wrapping", "Naughty", "Cancelled"],
      EY = {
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
    class UY {
      constructor(YY) {
        this.onWrapStart = YY, this.view = EY, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new dY((YY => ({
          strokeDashoffset: 1 - YY
        }))), this.targetGlow = gY(), this.circleFade = gY(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new zY, this.district = new mY, this.tips = new wY, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = YY => {
          this.map = YY, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = YY => {
          this.arrow = YY, this.drawnArrow = ""
        }, this.bindCountdown = YY => {
          this.countdown.bind(YY, this.hintMsLeft())
        }, this.bindTargetGlow = YY => {
          this.targetGlow.bind(YY, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = YY => {
          this.circleFade.bind(YY, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = YY => {
          var QY;
          this.stopRing(), this.ring = YY, this.ringFill = null !== (QY = null === YY || void 0 === YY ? void 0 : YY.querySelector(".SecretSantaRingFill")) && void 0 !== QY ? QY : null;
          const bY = this.view.naughtyEndsAt - performance.now();
          YY && bY > 0 && this.runRing("Naughty", bY)
        }, this.bindFlash = YY => {
          var QY;
          null === (QY = this.flashAnimation) || void 0 === QY || QY.cancel(), this.flashAnimation = null, this.flash = YY
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(YY) {
        this.district.reset(), this.tips.clear(), this.Rp({
          ...this.view,
          market: YY,
          hint: null,
          nextHintAt: 0,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(YY) {
        YY !== this.view.bells && this.Rp({
          ...this.view,
          bells: YY
        })
      }
      receiveHint(YY) {
        const QY = this.view.hint,
          bY = NY(this.view.nextHintAt, performance.now() + YY.santaHintNextInMs, 1e3),
          lY = bY > this.view.nextHintAt,
          HY = !QY || QY.santaHintContract !== YY.santaHintContract || QY.santaHintDistrict !== YY.santaHintDistrict || QY.santaHintCircleX !== YY.santaHintCircleX || QY.santaHintCircleZ !== YY.santaHintCircleZ,
          vY = "hunting" === YY.santaHintState && (lY || HY) ? this.view.pulse + 1 : this.view.pulse;
        vY !== this.view.pulse && (this.targetFreshAt = performance.now()), this.Rp({
          ...this.view,
          hint: YY,
          nextHintAt: bY,
          pulse: vY
        }), this.restartCountdown()
      }
      receiveStatus(YY) {
        var QY, bY;
        const lY = performance.now(),
          HY = NY(this.view.endsAt, lY + YY.santaStatusMsLeft),
          vY = YY.santaStatusNaughtyMs > 0 ? NY(this.view.naughtyEndsAt, lY + YY.santaStatusNaughtyMs) : 0,
          qY = 0 !== vY && 0 === this.view.naughtyEndsAt,
          BY = null !== (QY = YY.santaStatusTreeLitInMs) && void 0 !== QY ? QY : null,
          VY = null === BY ? 0 : NY(this.view.treeLitAt, lY + BY),
          yY = !0 === YY.santaStatusRush,
          pY = yY && 0 === this.view.rushBannerAt ? lY : this.view.rushBannerAt;
        this.Rp({
          ...this.view,
          status: YY,
          endsAt: HY,
          naughtyEndsAt: vY,
          treeLitAt: VY,
          rush: yY,
          rushBannerAt: pY,
          shown: YY.santaStatusMsLeft > 0
        }), this.scheduleEnd(HY - lY), qY ? (this.runRing("Naughty", YY.santaStatusNaughtyMs), this.tips.showNaughty(this.view.hint, this.view.market)) : 0 === vY && null !== (bY = this.ring) && void 0 !== bY && bY.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(YY, QY) {
        if (!this.view.shown) return;
        const bY = this.wrap.press(YY, QY, this.view.naughtyEndsAt > YY);
        bY > 0 && this.startWrapRing(Math.max(1, bY - (performance.now() - YY)))
      }
      receiveWrap(YY, QY) {
        const bY = this.wrap.eZ(performance.now(), YY, QY);
        "start" === (null === bY || void 0 === bY ? void 0 : bY.kind) ? this.startWrapRing(bY.ms): "end" === (null === bY || void 0 === bY ? void 0 : bY.kind) && this.endWrapRing(bY.done)
      }
      snowBlink() {
        var YY, QY, bY;
        null === (YY = this.flashAnimation) || void 0 === YY || YY.cancel();
        this.flashAnimation = null !== (QY = null === (bY = this.flash) || void 0 === bY ? void 0 : bY.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== QY ? QY : null
      }
      frame(YY, QY) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: bY,
          hint: lY
        } = this.view;
        if (!this.view.shown || !bY || !QY || !this.arrow || !this.map) return;
        const [HY, vY] = eY(bY, QY[0], QY[2]), qY = Math.min(100, Math.max(0, HY)), BY = Math.min(100, Math.max(0, vY)), VY = Math.min(95, Math.max(5, qY)), yY = Math.min(95, Math.max(5, BY)), pY = Math.round(180 * function(YY) {
          return YY - FY.g
        }(YY) / Math.PI), ZY = `${VY.toFixed(1)}% ${yY.toFixed(1)}% ${pY}`;
        ZY !== this.drawnArrow && (this.drawnArrow = ZY, this.arrow.style.left = `${VY.toFixed(1)}%`, this.arrow.style.top = `${yY.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${pY}deg)`), this.district.update(bY, qY, BY, GY(bY, QY[0], QY[2]), this.map);
        const fY = "hunting" === (null === lY || void 0 === lY ? void 0 : lY.santaHintState) ? lY : null,
          CY = null !== fY && function(YY, QY) {
            let [bY, , lY] = QY;
            const {
              santaHintCircleX: HY,
              santaHintCircleZ: vY,
              santaHintCircleR: qY
            } = YY;
            return null !== HY && null !== vY && qY > 0 && Math.hypot(bY - HY, lY - vY) <= qY
          }(fY, QY);
        CY !== this.drawnInCircle && (this.drawnInCircle = CY, this.map.toggleAttribute("data-in-circle", CY))
      }
      dispose() {
        var YY;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(OY), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (YY = this.flashAnimation) || void 0 === YY || YY.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(uY, WY), this.view = EY
      }
      Rp(YY) {
        this.view = YY, document.body.classList.toggle(uY, YY.shown), document.body.classList.toggle(WY, YY.shown && 0 !== YY.naughtyEndsAt), YY.shown && (this.clearFinishEnd(), document.body.classList.add(OY)), oY.n.Rp(iY, YY, !0)
      }
      scheduleEnd(YY) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.Rp({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(OY)
          }), 13e3)
        }), YY)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var YY;
        return "hunting" === (null === (YY = this.view.hint) || void 0 === YY ? void 0 : YY.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const YY = this.hintMsLeft();
        this.countdown.run(YY), this.targetGlow.run(YY, this.targetFadeMs()), this.circleFade.run(YY, this.targetFadeMs())
      }
      runRing(YY, QY) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(YY);
        const [bY, lY] = "Wrapping" === YY ? [KY, 0] : [0, KY], HY = [{
          strokeDashoffset: bY
        }, {
          strokeDashoffset: lY
        }], vY = this.ringFill.animate(HY, {
          duration: QY,
          fill: "forwards"
        });
        this.ringAnimation = vY, "Naughty" === YY && (vY.onfinish = () => {
          this.ringAnimation === vY && this.stopRing()
        })
      }
      startWrapRing(YY) {
        this.runRing("Wrapping", YY), this.onWrapStart()
      }
      endWrapRing(YY) {
        const QY = this.ring;
        if (null === QY || void 0 === QY || !QY.classList.contains("Wrapping")) return;
        var bY, lY;
        YY ? null === (bY = this.ringAnimation) || void 0 === bY || bY.finish() : null === (lY = this.ringAnimation) || void 0 === lY || lY.pause();
        QY.classList.toggle("Cancelled", !YY);
        const HY = QY.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: YY ? 1.6 : .8
        }], {
          duration: YY ? 350 : 300,
          easing: YY ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = HY, HY.onfinish = () => {
          this.ringEndAnimation === HY && this.stopRing()
        }
      }
      stopRing() {
        var YY, QY, bY;
        null === (YY = this.ringAnimation) || void 0 === YY || YY.cancel(), null === (QY = this.ringEndAnimation) || void 0 === QY || QY.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (bY = this.ring) || void 0 === bY || bY.classList.remove(...tY)
      }
    }

    function NY(YY, QY) {
      return 0 === YY || QY - YY > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? QY : Math.min(YY, QY)
    }
    var IY = bY(1418);
    const sY = "secretSantaControlsShown",
      nY = (0, HY.memo)((function(YY) {
        let {
          controller: QY
        } = YY;
        const {
          isTouchScreen: bY
        } = (0, VY.o)(["isTouchScreen"]), lY = (0, yY.y)(), {
          t: vY
        } = (0, ZY.B)(), qY = (0, CY.f)(iY, QY.getView()).shown, oY = (0, fY.k)(), [FY] = (0, HY.useState)((() => {
          var YY;
          return null !== (YY = pY.k.getItem(sY)) && void 0 !== YY ? YY : 0
        })), [xY, KY] = (0, HY.useState)(FY >= 2), [eY, DY] = (0, HY.useState)(!1), GY = (0, HY.useRef)(!1), AY = bY && !lY, LY = !xY && eY && qY && !AY;
        return (0, HY.useEffect)((() => {
          if (!qY || eY || xY) return;
          const YY = setTimeout((() => {
            DY(!0)
          }), 16500);
          return () => {
            clearTimeout(YY)
          }
        }), [qY, eY, xY]), (0, HY.useEffect)((() => {
          !LY || oY || GY.current || (GY.current = !0, pY.k.setItem(sY, FY + 1))
        }), [LY, oY, FY]), (0, HY.useEffect)((() => {
          !xY && eY && qY && AY && (QY.tips.show("give"), pY.k.setItem(sY, FY + 1), KY(!0))
        }), [xY, eY, qY, AY, QY, FY]), (0, fY.m)(LY ? "secretSanta" : null, oY, (() => {
          KY(!0)
        })), LY ? (0, IY.jsxs)("div", {
          className: BY()("ControlsTutorialDiv", {
            Covered: oY
          }),
          children: [(0, IY.jsx)(fY.g, {}), (0, IY.jsx)(fY.c, {
            header: "Jump",
            noaAction: "jump"
          }), (0, IY.jsx)(fY.c, {
            header: vY("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), lY && (0, IY.jsx)(fY.c, {
            header: vY("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var MY = bY(84),
      aY = bY(1813),
      XY = bY(41695),
      TY = bY(6046);

    function RY() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const SY = (0, HY.memo)((function(YY) {
      let {
        controller: QY,
        aim: bY
      } = YY;
      const lY = (0, CY.f)(iY, QY.getView()).shown,
        {
          clientEscMenuOptions: vY
        } = (0, VY.o)(["clientEscMenuOptions"]),
        qY = vY.touchActionButtons ? XY.h.Context : XY.h.Primary,
        [BY, yY] = (0, HY.useState)(RY);
      return (0, CY.e)(TY.c, (() => {
        yY(RY())
      })), lY && null !== BY && void 0 !== BY && BY.isConnected ? (0, MY.createPortal)((0, IY.jsx)(JY, {
        aim: bY,
        slot: qY
      }, qY), BY) : null
    }));

    function JY(YY) {
      let {
        aim: QY,
        slot: bY
      } = YY;
      const {
        t: lY
      } = (0, ZY.B)();
      return (0, IY.jsx)(XY.e, {
        ref: QY.bindKey,
        slot: bY,
        className: "SecretSantaGiveKey",
        label: lY("secretSantaHud:giveKey"),
        ...(0, XY.o)((YY => {
          YY && QY.press()
        })),
        children: (0, IY.jsx)(aY.e, {
          name: "gift"
        })
      })
    }
    var kY = bY(912);

    function YQ(YY, QY, bY) {
      const lY = bY[0] - YY[0],
        HY = bY[2] - YY[2],
        vY = Math.hypot(QY[0], QY[2]);
      let qY = YY[1];
      const BY = vY > 0 ? (lY * QY[0] + HY * QY[2]) / vY : 0;
      BY > 0 && (qY += QY[1] / vY * BY), qY = Math.max(bY[1], Math.min(bY[1] + 1.8, qY));
      const VY = [lY, qY - YY[1], HY],
        yY = Math.hypot(VY[0], VY[1], VY[2]),
        pY = Math.hypot(QY[0], QY[1], QY[2]);
      if (0 === yY || 0 === pY) return 0;
      const ZY = (VY[0] * QY[0] + VY[1] * QY[1] + VY[2] * QY[2]) / (yY * pY);
      return 180 * Math.acos(Math.max(-1, Math.min(1, ZY))) / Math.PI
    }
    const QQ = [1, .82, .3],
      bQ = kY.f.Mf * kY.f.playerEyeToHeightRatio;
    class lQ {
      constructor(YY, QY) {
        this.api = YY, this.give = QY, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = YY => {
          this.key = YY, this.shownCheckedAt = -1 / 0, YY || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(YY, QY, bY) {
        this.refreshShown();
        const lY = this.shown && QY && !bY ? this.Jf(YY, QY) : null;
        this.setPicked(lY), null !== lY && this.drawRing(lY)
      }
      press() {
        const YY = performance.now();
        null === this.picked || YY - this.lastSentAt < 300 || (this.lastSentAt = YY, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const YY = performance.now();
        if (YY - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = YY;
          const QY = this.key;
          this.setShown(null !== QY && null !== QY.offsetParent && "visible" === getComputedStyle(QY).visibility)
        }
      }
      setShown(YY) {
        YY !== this.shown && (this.shown = YY, document.body.classList.toggle("SecretSantaGiveKeyOn", YY))
      }
      Jf(YY, QY) {
        const {
          api: bY,
          drawn: lY,
          eye: HY
        } = this;
        return HY[0] = QY[0], HY[1] = QY[1] + bQ, HY[2] = QY[2], this.candidates.length = 0, bY.forEachEntity((vY => {
            if (bY.isLocalPlayer(vY) || !bY.isEntityInteractable(vY) || !bY.isEntityDrawn(vY) || !bY.readDrawnPosition(vY, lY)) return;
            const qY = Math.hypot(lY[0] - QY[0], lY[1] - QY[1], lY[2] - QY[2]);
            if (qY > 5 || YQ(HY, YY.cameraDirection, lY) > 90) return;
            const BY = this.feet[this.candidates.length] ??= [0, 0, 0];
            BY[0] = lY[0], BY[1] = lY[1], BY[2] = lY[2], this.candidates.push({
              id: vY,
              feet: BY,
              distance: qY
            })
          })),
          function(YY, QY, bY, lY) {
            var HY, vY;
            let qY = null,
              BY = 1 / 0;
            for (const VY of bY) {
              const bY = YQ(YY, QY, VY.feet);
              bY > 20 || (bY < BY || bY === BY && null !== qY && VY.distance < qY.distance) && lY(VY) && (qY = VY, BY = bY)
            }
            return null !== (HY = null === (vY = qY) || void 0 === vY ? void 0 : vY.id) && void 0 !== HY ? HY : null
          }(YY.cameraPosition, YY.cameraDirection, this.candidates, (YY => this.canSee(HY, YY.feet)))
      }
      canSee(YY, QY) {
        const {
          api: bY
        } = this, lY = QY[0] - YY[0], HY = QY[1] + 1.2 - YY[1], vY = QY[2] - YY[2], qY = Math.ceil(Math.hypot(lY, HY, vY) / .25);
        for (let BY = 1; BY < qY; BY++) {
          const QY = BY / qY;
          if (bY.isSolidToPlayerBlockId(bY.getBlockId(Math.floor(YY[0] + lY * QY), Math.floor(YY[1] + HY * QY), Math.floor(YY[2] + vY * QY)))) return !1
        }
        return !0
      }
      setPicked(YY) {
        var QY, bY;
        YY !== this.picked && (this.picked = YY, null === (QY = this.key) || void 0 === QY || null === (bY = QY.firstElementChild) || void 0 === bY || bY.classList.toggle("Lit", null !== YY), null === YY && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(YY) {
        const {
          anchor: QY
        } = this;
        if (!this.api.readDrawnPosition(YY, QY)) return;
        QY[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const YY = [],
            QY = [];
          for (let bY = 0; bY < 40; bY++) {
            const lY = bY / 40 * Math.PI * 2,
              [HY, vY] = [Math.cos(lY), Math.sin(lY)];
            YY.push(.48 * HY, 0, .48 * vY, .66 * HY, 0, .66 * vY);
            const [qY, BY] = [2 * bY, 2 * bY + 1], [VY, yY] = [(bY + 1) % 40 * 2, (bY + 1) % 40 * 2 + 1];
            QY.push(qY, BY, yY, qY, yY, VY, qY, yY, BY, qY, VY, yY)
          }
          return {
            positions: YY,
            indices: QY
          }
        }(), {
          rgb: QQ,
          alpha: .9
        }, QY));
        const bY = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = bY, this.ringScale[2] = bY, this.api.setGameMesh(this.ring, {
          anchor: QY,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var HQ = bY(41701),
      vQ = bY(38720),
      qQ = bY(1436),
      BQ = bY(1587),
      VQ = bY(41727);
    const yQ = (0, HY.memo)((function(YY) {
      let {
        controller: QY,
        naughtyEndsAt: bY
      } = YY;
      return (0, IY.jsxs)("div", {
        ref: QY.bindRing,
        className: "SecretSantaRing",
        children: [(0, IY.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, IY.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, IY.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: KY,
              strokeDashoffset: KY
            }
          })]
        }), bY > 0 && (0, IY.jsx)(pQ, {
          endsAt: bY
        })]
      })
    }));

    function pQ(YY) {
      let {
        endsAt: QY
      } = YY;
      const {
        t: bY
      } = (0, ZY.B)(), lY = (0, VQ.f)(QY);
      return lY <= 0 ? null : (0, IY.jsxs)(BQ.c, {
        level: 3,
        surface: "hud",
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, IY.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, IY.jsx)(aY.e, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", bY("secretSantaHud:naughty")]
        }), (0, IY.jsx)("span", {
          children: bY("secretSantaHud:naughtyWait", {
            seconds: lY
          })
        })]
      })
    }
    const ZQ = "user-magnifying-glass",
      fQ = "eyes",
      CQ = "tree-christmas",
      oQ = {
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

    function FQ(YY) {
      return YY && oQ[YY] || "snowflake"
    }
    const xQ = "SecretSantaDistrictBanner",
      KQ = {
        animationDuration: "2200ms"
      },
      eQ = (0, HY.memo)((function(YY) {
        let {
          controller: QY
        } = YY;
        const {
          t: bY
        } = (0, ZY.B)(), lY = (0, CY.f)(AY, QY.district.getBanner()), [vY, qY] = (0, HY.useState)(null), VY = function(YY) {
          const [QY, bY] = (0, HY.useState)(-1);
          return (0, HY.useEffect)((() => {
            if (!YY) return;
            const {
              seq: QY,
              element: lY
            } = YY, HY = () => {
              const YY = null === lY.nextElementSibling;
              return YY && bY(QY), YY
            };
            if (HY() || !lY.parentElement) return;
            const vY = new MutationObserver((() => {
              HY() && vY.disconnect()
            }));
            return vY.observe(lY.parentElement, {
              childList: !0
            }), () => {
              vY.disconnect()
            }
          }), [YY]), QY
        }(vY);
        return lY && lY.seq !== VY ? (0, IY.jsxs)(BQ.c, {
          level: 3,
          surface: "hud",
          className: BY()(xQ, `District-${lY.key}`),
          style: KQ,
          onAnimationEnd: YY => {
            YY.target === YY.currentTarget && qY({
              seq: lY.seq,
              element: YY.currentTarget
            })
          },
          children: [(0, IY.jsx)(BQ.c, {
            as: "span",
            level: 2,
            className: "SecretSantaDistrictBannerIcon",
            children: (0, IY.jsx)(aY.e, {
              name: FQ(lY.key)
            })
          }), bY(`secretSantaHud:district_${lY.key}`)]
        }, lY.seq) : null
      }));
    var DQ = bY(2596),
      GQ = bY(1574);
    const AQ = "\x01",
      LQ = "\x02";

    function mQ(YY) {
      let {
        scarf: QY,
        className: bY
      } = YY;
      const {
        t: lY
      } = (0, ZY.B)();
      return (0, IY.jsxs)("span", {
        className: BY()("SecretSantaScarf", `Scarf-${QY}`, bY),
        children: [(0, IY.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), lY(`secretSantaHud:scarfName_${QY}`)]
      })
    }
    const PQ = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function rQ(YY) {
      let {
        hat: QY,
        className: bY
      } = YY;
      const {
        t: lY
      } = (0, ZY.B)();
      return (0, IY.jsxs)("span", {
        className: BY()("SecretSantaHat", `Hat-${QY}`, bY),
        children: [(0, IY.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: PQ[QY],
          alt: "",
          draggable: !1
        }), lY(`secretSantaHud:hatName_${QY}`)]
      })
    }

    function jQ(YY) {
      let {
        district: QY,
        className: bY
      } = YY;
      const {
        t: lY
      } = (0, ZY.B)();
      return (0, IY.jsxs)("span", {
        className: BY()("SecretSantaDistrictName", void 0 !== QY && `District-${QY}`, bY),
        children: [(0, IY.jsx)(aY.e, {
          name: FQ(QY)
        }), " ", void 0 !== QY ? lY(`secretSantaHud:district_${QY}`) : "?"]
      })
    }

    function cQ(YY) {
      let {
        scarf: QY,
        hat: bY
      } = YY;
      const {
        t: lY
      } = (0, ZY.B)();
      return (0, IY.jsx)(IY.Fragment, {
        children: hQ(lY("secretSantaHud:lookName", {
          scarf: AQ,
          hat: LQ
        }), (0, IY.jsx)(mQ, {
          scarf: QY
        }), (0, IY.jsx)(rQ, {
          hat: bY
        }))
      })
    }

    function hQ(YY) {
      for (var QY = arguments.length, bY = new Array(QY > 1 ? QY - 1 : 0), lY = 1; lY < QY; lY++) bY[lY - 1] = arguments[lY];
      const vY = [];
      return YY.split(AQ).forEach(((YY, QY) => {
        QY > 0 && vY.push(bY[0]), YY.split(LQ).forEach(((YY, QY) => {
          QY > 0 && vY.push(bY[1]), vY.push(YY)
        }))
      })), vY.map(((YY, QY) => (0, IY.jsx)(HY.Fragment, {
        children: YY
      }, QY)))
    }
    const wQ = {
        circle: {
          icon: ZQ,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: ZQ,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: CQ,
          text: "secretSantaHud:targetLit"
        }
      },
      dQ = (0, HY.memo)((function(YY) {
        var QY, bY, lY;
        let {
          controller: vY,
          market: qY,
          hint: VY,
          nextHintAt: yY,
          pulse: pY,
          rush: fY
        } = YY;
        const {
          t: CY
        } = (0, ZY.B)(), oY = (0, DQ.k)("hiddenPlayerNames"), FY = null !== (QY = null === VY || void 0 === VY ? void 0 : VY.santaHintState) && void 0 !== QY ? QY : "none", xY = null !== (bY = null === VY || void 0 === VY ? void 0 : VY.santaHintTargetName) && void 0 !== bY ? bY : null, KY = null !== xY && (0, IY.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, GQ.g)(xY, oY)
        }), eY = "hunting" === FY && null !== VY, DY = eY && !0 === VY.santaHintTreeLit, GY = function(YY, QY) {
          const [bY, lY] = (0, HY.useState)(null);
          QY && (null === bY || void 0 === bY ? void 0 : bY.contract) !== YY && lY({
            contract: YY,
            until: performance.now() + 1e4
          });
          const vY = (null === bY || void 0 === bY ? void 0 : bY.contract) === YY ? bY.until : 0,
            qY = (0, VQ.f)(vY);
          0 !== vY && 0 === qY && lY({
            contract: YY,
            until: 0
          });
          return QY && qY > 0
        }(null !== (lY = null === VY || void 0 === VY ? void 0 : VY.santaHintContract) && void 0 !== lY ? lY : 0, eY && VY.santaHintCircleR > 0 && !DY && !fY), AY = eY && !0 === VY.santaHintCatchUp, LY = PY(VY, qY);
        let mY, rY = `${FY}-${null!==xY&&void 0!==xY?xY:""}`;
        if ("noGiftee" === LY.kind) mY = CY("secretSantaHud:finding");
        else if ("lost" === LY.kind) mY = (0, IY.jsxs)(IY.Fragment, {
          children: [(0, IY.jsx)(aY.e, {
            name: "snowflake",
            className: "SecretSantaLostLineIcon"
          }), " ", hQ(CY("secretSantaHud:lostLine", {
            name: AQ
          }), KY)]
        });
        else if ("look" === LY.kind) {
          var jY;
          rY += `-scarf-${LY.scarf}-${null!==(jY=LY.hat)&&void 0!==jY?jY:""}`, mY = hQ(CY("secretSantaHud:lookingFor", {
            name: AQ,
            clue: LQ
          }), KY, (0, IY.jsx)(zQ, {
            scarf: LY.scarf,
            hat: LY.hat
          }))
        } else {
          const YY = "district" === LY.kind ? LY.district : void 0;
          rY += `-district-${null!==YY&&void 0!==YY?YY:"?"}`, mY = hQ(CY("secretSantaHud:findIn", {
            name: AQ,
            district: LQ
          }), KY, (0, IY.jsx)(jQ, {
            district: YY,
            className: "SecretSantaClueChip"
          }))
        }
        const [cY, hY] = (0, HY.useState)({
          key: rY,
          pulse: pY
        });
        cY.key !== rY && hY({
          key: rY,
          pulse: pY
        });
        const wY = cY.key === rY && pY !== cY.pulse;
        return (0, IY.jsxs)(BQ.c, {
          level: 3,
          surface: "hud",
          className: BY()("SecretSantaTarget", `State-${FY}`),
          children: [mY, "hunting" === FY && (0, IY.jsxs)(IY.Fragment, {
            children: [(0, IY.jsx)(gQ, {
              controller: vY,
              nextHintAt: yY,
              note: DY ? "lit" : GY ? AY ? "catchUp" : "circle" : null
            }), wY && (0, IY.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, pY)]
          })]
        }, rY)
      }));

    function gQ(YY) {
      let {
        controller: QY,
        nextHintAt: bY,
        note: lY
      } = YY;
      const {
        t: vY
      } = (0, ZY.B)(), qY = (0, VQ.f)(bY), [BY, VY] = (0, HY.useState)(null), [yY, pY] = (0, HY.useState)(null);
      (0, HY.useLayoutEffect)((() => {
        if (!BY) return;
        const YY = () => {
          const YY = BY.offsetWidth,
            QY = BY.offsetHeight;
          pY((bY => bY && bY.width === YY && bY.height === QY ? bY : {
            width: YY,
            height: QY
          }))
        };
        YY();
        const QY = new ResizeObserver(YY);
        return QY.observe(BY), () => {
          QY.disconnect()
        }
      }), [BY]);
      return (0, IY.jsxs)(IY.Fragment, {
        children: [(0, IY.jsx)("div", {
          ref: VY,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: yY && yY.width > 8 && yY.height > 8 && (0, IY.jsx)("svg", {
            viewBox: `0 0 ${yY.width} ${yY.height}`,
            children: (0, IY.jsx)("path", {
              ref: QY.bindCountdown,
              d: `M${yY.width/2} 2H${yY.width-2}V${yY.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === lY ? (0, IY.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, IY.jsx)(aY.e, {
            name: "arrows-rotate"
          }), " ", vY("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, qY)
          })]
        }) : (0, IY.jsx)(iQ, {
          kind: lY
        }, lY)]
      })
    }

    function zQ(YY) {
      let {
        scarf: QY,
        hat: bY
      } = YY;
      return (0, IY.jsxs)(IY.Fragment, {
        children: [(0, IY.jsx)(mQ, {
          scarf: QY,
          className: "SecretSantaClueChip"
        }), null !== bY && (0, IY.jsxs)(IY.Fragment, {
          children: [(0, IY.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, IY.jsx)(rQ, {
            hat: bY,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function iQ(YY) {
      let {
        kind: QY
      } = YY;
      const {
        t: bY
      } = (0, ZY.B)(), {
        icon: lY,
        text: HY
      } = wQ[QY];
      return (0, IY.jsxs)("div", {
        className: BY()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${QY}`),
        children: [(0, IY.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, IY.jsx)(aY.e, {
            name: lY
          })
        }), " ", bY(HY)]
      })
    }
    const uQ = "SecretSantaTip",
      OQ = (0, HY.memo)((function(YY) {
        let {
          controller: QY
        } = YY;
        const {
          t: bY
        } = (0, ZY.B)(), lY = (0, CY.f)(hY, QY.tips.getShown());
        return lY ? (0, IY.jsxs)(BQ.c, {
          level: 3,
          surface: "panel",
          className: BY()(uQ, {
            Naughty: "naughty" === lY.tip
          }),
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, IY.jsx)(BQ.c, {
            as: "span",
            level: 2,
            className: "SecretSantaTipIcon",
            children: (0, IY.jsx)(aY.e, {
              name: rY[lY.tip]
            })
          }), (0, IY.jsx)("span", {
            className: "SecretSantaTipText",
            children: "naughty" === lY.tip ? (0, IY.jsxs)(IY.Fragment, {
              children: [(0, IY.jsx)("span", {
                className: "SecretSantaTipTitle",
                children: bY("secretSantaHud:naughty")
              }), (0, IY.jsx)("span", {
                className: "SecretSantaTipLine",
                children: (0, IY.jsx)(WQ, {
                  clue: lY.clue
                })
              }), (0, IY.jsx)("span", {
                className: "SecretSantaTipRule",
                children: bY("secretSantaHud:naughtyRule")
              })]
            }) : (0, IY.jsxs)(IY.Fragment, {
              children: [(0, IY.jsxs)("span", {
                className: "SecretSantaTipTitle",
                children: [(0, IY.jsx)(aY.e, {
                  name: "lightbulb"
                }), " ", bY("secretSantaHud:tipTitle")]
              }), (0, IY.jsx)("span", {
                className: "SecretSantaTipLine",
                children: bY(`secretSantaHud:tip_${lY.tip}`)
              })]
            })
          })]
        }, lY.id) : null
      }));

    function WQ(YY) {
      let {
        clue: QY
      } = YY;
      const {
        t: bY
      } = (0, ZY.B)();
      switch (QY.kind) {
        case "look":
          return (0, IY.jsx)(IY.Fragment, {
            children: hQ(bY("secretSantaHud:naughtyLook", {
              clue: AQ
            }), null === QY.hat ? (0, IY.jsx)(mQ, {
              scarf: QY.scarf
            }) : (0, IY.jsx)(cQ, {
              scarf: QY.scarf,
              hat: QY.hat
            }))
          });
        case "district":
          return (0, IY.jsx)(IY.Fragment, {
            children: hQ(bY("secretSantaHud:naughtyDistrict", {
              district: AQ
            }), (0, IY.jsx)(jQ, {
              district: QY.district
            }))
          });
        case "hunting":
          return (0, IY.jsx)(IY.Fragment, {
            children: bY("secretSantaHud:naughtyHunting")
          });
        case "lost":
          return (0, IY.jsx)(IY.Fragment, {
            children: bY("secretSantaHud:naughtyLost")
          });
        case "noGiftee":
          return (0, IY.jsx)(IY.Fragment, {
            children: bY("secretSantaHud:naughtyNoGiftee")
          });
        default:
          return QY
      }
    }
    var tQ = bY(2506);
    const EQ = "SecretSantaNextStep",
      UQ = (0, HY.memo)((function(YY) {
        let {
          controller: QY
        } = YY;
        const {
          status: bY,
          hint: lY,
          market: HY,
          bells: vY
        } = (0, CY.f)(iY, QY.getView()), qY = function(YY, QY, bY, lY) {
          if (!0 !== (null === YY || void 0 === YY ? void 0 : YY.santaStatusFirstMatch)) return null;
          if (0 !== lY) return {
            kind: "santaClose"
          };
          if ("lost" === (null === QY || void 0 === QY ? void 0 : QY.santaHintState)) return {
            kind: "lost"
          };
          if (!QY || "hunting" !== QY.santaHintState || null === QY.santaHintTargetName) return {
            kind: "blend"
          };
          if (null !== QY.santaHintScarf) return {
            kind: "look",
            scarf: QY.santaHintScarf
          };
          const HY = null === bY || void 0 === bY ? void 0 : bY.santaMarketDistricts[QY.santaHintDistrict];
          return HY ? {
            kind: "district",
            district: HY
          } : {
            kind: "blend"
          }
        }(bY, lY, HY, vY);
        return qY ? (0, IY.jsxs)(BQ.c, {
          level: 3,
          surface: "hud",
          className: BY()(EQ, {
            Danger: "santaClose" === qY.kind
          }),
          children: [(0, IY.jsx)(aY.e, {
            name: "santaClose" === qY.kind ? "bells" : "arrow-right",
            className: "SecretSantaNextStepIcon",
            "aria-hidden": "true"
          }), (0, IY.jsx)("span", {
            className: "SecretSantaNextStepText",
            children: (0, IY.jsx)(NQ, {
              step: qY
            })
          })]
        }) : null
      }));

    function NQ(YY) {
      let {
        step: QY
      } = YY;
      const {
        t: bY
      } = (0, ZY.B)(), {
        isTouchScreen: lY
      } = (0, VY.o)(["isTouchScreen"]), HY = (0, yY.y)();
      switch (QY.kind) {
        case "santaClose":
          return (0, IY.jsx)(IY.Fragment, {
            children: bY("secretSantaHud:stepSantaClose", {
              points: 100
            })
          });
        case "lost":
          return (0, IY.jsx)(IY.Fragment, {
            children: bY("secretSantaHud:stepLost")
          });
        case "district":
          return (0, IY.jsx)(IY.Fragment, {
            children: hQ(bY("secretSantaHud:stepDistrict", {
              district: AQ
            }), (0, IY.jsxs)("span", {
              className: BY()("SecretSantaDistrictName", `District-${QY.district}`),
              children: [(0, IY.jsx)(aY.e, {
                name: FQ(QY.district)
              }), " ", bY(`secretSantaHud:district_${QY.district}`)]
            }))
          });
        case "look":
          return lY && !HY ? (0, IY.jsx)(IY.Fragment, {
            children: hQ(bY("secretSantaHud:stepLookTouch", {
              clue: AQ,
              give: bY("secretSantaHud:giveKey")
            }), (0, IY.jsx)(mQ, {
              scarf: QY.scarf
            }))
          }) : (0, IY.jsx)(IY.Fragment, {
            children: hQ(bY("secretSantaHud:stepLookKey", {
              clue: AQ,
              key: LQ
            }), (0, IY.jsx)(mQ, {
              scarf: QY.scarf
            }), (0, IY.jsx)(tQ.b, {
              noaAction: "alt-fire",
              className: "SecretSantaNextStepKey"
            }))
          });
        case "blend":
          return (0, IY.jsx)(IY.Fragment, {
            children: bY("secretSantaHud:stepBlend")
          });
        default:
          return QY
      }
    }
    const IQ = "SecretSantaRushBanner",
      sQ = {
        animationDuration: "4500ms"
      },
      nQ = (0, HY.memo)((function(YY) {
        let {
          shownAt: QY
        } = YY;
        const {
          t: bY
        } = (0, ZY.B)(), lY = (0, VQ.f)(0 === QY ? 0 : QY + 4500);
        return 0 === QY || 0 === lY ? null : (0, IY.jsxs)(BQ.c, {
          level: 3,
          className: IQ,
          style: sQ,
          children: [(0, IY.jsx)(BQ.c, {
            as: "span",
            level: 2,
            className: "SecretSantaRushIcon",
            children: (0, IY.jsx)(aY.e, {
              name: "bells"
            })
          }), (0, IY.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, IY.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: bY("secretSantaHud:rushTitle")
            }), (0, IY.jsx)("span", {
              className: "SecretSantaRushLine",
              children: bY("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function MQ(YY) {
      let {
        litAt: QY,
        hunters: bY
      } = YY;
      const {
        t: lY
      } = (0, ZY.B)(), HY = (0, VQ.f)(QY);
      return (0, IY.jsxs)("span", {
        className: BY()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: HY <= 0
        }),
        children: [(0, IY.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, IY.jsx)(aY.e, {
            name: CQ
          })
        }), " ", HY > 0 ? lY("secretSantaHud:treeLightsOn", {
          seconds: HY
        }) : lY(bY > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function aQ(YY) {
      let {
        on: QY
      } = YY;
      return (0, IY.jsx)("span", {
        className: BY()("SecretSantaTreeLightString", {
          On: QY
        }),
        "aria-hidden": "true"
      })
    }
    const XQ = (0, HY.memo)((function(YY) {
      var QY, bY;
      let {
        controller: HY,
        market: vY,
        hint: qY,
        pulse: VY,
        treeLightsOn: yY,
        santaDistricts: pY
      } = YY;
      const {
        t: fY
      } = (0, ZY.B)(), CY = null !== (QY = null === qY || void 0 === qY ? void 0 : qY.santaHintState) && void 0 !== QY ? QY : "none", oY = "hunting" === CY && qY ? qY.santaHintDistrict : -1, FY = null !== (bY = null === vY || void 0 === vY ? void 0 : vY.santaMarketDistricts) && void 0 !== bY ? bY : lY, xY = "hunting" === CY && vY && qY ? function(YY, QY) {
        const {
          santaHintCircleX: bY,
          santaHintCircleZ: lY,
          santaHintCircleR: HY,
          santaHintContract: vY
        } = QY;
        if (null === bY || null === lY || HY <= 0) return null;
        const [qY, BY] = eY(YY, bY, lY), VY = 200 * HY / YY.santaMarketSize, yY = RQ(qY), pY = Math.sqrt(Math.max(0, (VY / 2) ** 2 - (yY - qY) ** 2)), ZY = RQ(BY - pY >= 9 ? BY - pY : BY + pY);
        return {
          left: qY,
          top: BY,
          size: VY,
          contract: vY,
          badgeLeft: yY,
          badgeTop: ZY
        }
      }(vY, qY) : null;
      return (0, IY.jsxs)(BQ.c, {
        level: 3,
        ref: HY.bindMap,
        className: BY()("SecretSantaMinimap", `State-${CY}`, {
          WithCircle: null !== xY
        }),
        children: [(0, IY.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, IY.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: FY.map(((YY, QY) => (0, IY.jsxs)("div", {
            className: BY()("SecretSantaDistrict", `District-${YY}`, {
              Target: QY === oY
            }),
            "data-district": QY,
            children: [(0, IY.jsx)(BQ.c, {
              as: "span",
              level: 2,
              className: "SecretSantaDistrictIcon",
              children: (0, IY.jsx)(aY.e, {
                name: FQ(YY)
              })
            }), (0, IY.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: fY(`secretSantaHud:district_${YY}`)
            }), "greatTree" === YY && (0, IY.jsx)(aQ, {
              on: yY
            })]
          }, YY)))
        }), oY >= 0 && (0, IY.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: TQ(oY),
          children: [(0, IY.jsx)("div", {
            ref: HY.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, IY.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, VY)]
        }), pY.map((YY => (0, IY.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: TQ(YY),
          "aria-label": fY("secretSantaHud:santaArea"),
          children: (0, IY.jsx)(BQ.c, {
            as: "span",
            level: 2,
            className: "SecretSantaSantaBadge",
            children: (0, IY.jsx)(aY.e, {
              name: fQ
            })
          })
        }, YY))), xY && (0, IY.jsxs)("div", {
          ref: HY.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, IY.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${xY.left}%`,
              top: `${xY.top}%`,
              width: `${xY.size}%`,
              height: `${xY.size}%`
            }
          }, xY.contract), (0, IY.jsx)(BQ.c, {
            as: "span",
            level: 2,
            className: "SecretSantaCircleBadge",
            style: {
              left: `${xY.badgeLeft}%`,
              top: `${xY.badgeTop}%`
            },
            children: (0, IY.jsx)(aY.e, {
              name: ZQ
            })
          }, `badge-${xY.contract}`)]
        }), (0, IY.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, IY.jsx)("div", {
            ref: HY.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, IY.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, IY.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, IY.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, IY.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === CY && (0, IY.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, IY.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, IY.jsx)(aY.e, {
              name: "snowflake"
            })
          }), (0, IY.jsx)("span", {
            className: "SmallTextBold",
            children: fY("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function TQ(YY) {
      const [QY, bY] = DY(YY);
      return {
        left: `${QY}%`,
        top: `${bY}%`
      }
    }

    function RQ(YY) {
      return Math.min(91, Math.max(9, YY))
    }

    function SQ(YY) {
      let {
        bells: QY
      } = YY;
      return (0, IY.jsx)("div", {
        className: BY()("SecretSantaFrost", `Bells-${QY}`),
        "aria-hidden": "true",
        children: (0, IY.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function JQ(YY) {
      let {
        bells: QY
      } = YY;
      const {
        t: bY
      } = (0, ZY.B)();
      return (0, IY.jsxs)("span", {
        className: BY()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${QY}`),
        children: [(0, IY.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, IY.jsx)(aY.e, {
            name: "bell"
          })
        }), " ", bY(2 === QY ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const kQ = [],
      Yb = [xQ, IQ, uQ, EQ];

    function Qb(YY) {
      var QY, bY;
      let {
        controller: lY
      } = YY;
      const HY = (0, CY.f)(iY, lY.getView());
      return (0, IY.jsxs)(IY.Fragment, {
        children: [HY.shown && (0, IY.jsx)(SQ, {
          bells: HY.bells
        }), (0, IY.jsx)("div", {
          ref: lY.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, IY.jsx)(yQ, {
          controller: lY,
          naughtyEndsAt: HY.naughtyEndsAt
        }), HY.shown && (0, IY.jsxs)(IY.Fragment, {
          children: [(0, IY.jsx)(Bb, {
            controller: lY,
            status: HY.status,
            endsAt: HY.endsAt,
            bells: HY.bells,
            treeLitAt: HY.treeLitAt,
            rush: HY.rush,
            rushBannerAt: HY.rushBannerAt
          }), (0, IY.jsx)(bb, {
            controller: lY,
            market: HY.market,
            hint: HY.hint,
            pulse: HY.pulse,
            treeLightsOn: 0 !== HY.treeLitAt,
            rush: HY.rush,
            santaDistricts: null !== (QY = null === (bY = HY.status) || void 0 === bY ? void 0 : bY.santaStatusSantaDistricts) && void 0 !== QY ? QY : kQ
          }), (0, IY.jsx)(HQ.g, {
            children: (0, IY.jsx)(dQ, {
              controller: lY,
              market: HY.market,
              hint: HY.hint,
              nextHintAt: HY.nextHintAt,
              pulse: HY.pulse,
              rush: HY.rush
            })
          })]
        })]
      })
    }

    function bb(YY) {
      let {
        controller: QY,
        market: bY,
        hint: lY,
        pulse: vY,
        treeLightsOn: qY,
        rush: VY,
        santaDistricts: yY
      } = YY;
      const {
        t: pY
      } = (0, ZY.B)(), [fY, CY] = (0, HY.useState)(null);
      (0, TY.p)(fY, lb);
      const oY = VY ? yY : kQ;
      return (0, IY.jsx)("div", {
        ref: CY,
        className: BY()("SecretSantaMapPanel", {
          WithLegendRoom: VY
        }),
        children: (0, IY.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, IY.jsx)(XQ, {
            controller: QY,
            market: bY,
            hint: lY,
            pulse: vY,
            treeLightsOn: qY,
            santaDistricts: oY
          }), VY && (0, IY.jsxs)(BQ.c, {
            level: 3,
            surface: "hud",
            className: BY()("SecretSantaMapLegend", {
              Empty: 0 === oY.length
            }),
            children: [(0, IY.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, IY.jsx)(aY.e, {
                name: fQ
              })
            }), (0, IY.jsx)("span", {
              children: pY("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function lb(YY) {
      const QY = () => {
        const QY = YY.getBoundingClientRect();
        let bY = 0;
        for (const YY of qb()) YY.left < QY.right && YY.right > QY.left && (bY = Math.max(bY, YY.bottom));
        const lY = (0, TY.l)(QY.left, QY.right, bY);
        Hb(YY, "--ss-map-top", bY + 6), Hb(YY, "--ss-map-bottom", null === lY ? null : (0, TY.f)(YY) - lY + 6)
      };
      QY();
      const bY = vb(QY);
      return {
        layout: QY,
        clear: () => {
          bY(), YY.style.removeProperty("--ss-map-top"), YY.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function Hb(YY, QY, bY) {
      const lY = null === bY ? "" : `${Math.ceil(bY)}px`;
      YY.style.getPropertyValue(QY) !== lY && YY.style.setProperty(QY, lY)
    }

    function vb(YY) {
      const QY = document.querySelector(`.${vQ.x}`),
        bY = new ResizeObserver(YY);
      for (const vY of [document.querySelector(`.${vQ.t}`), QY]) vY && bY.observe(vY);
      const lY = new MutationObserver(YY),
        HY = null === QY || void 0 === QY ? void 0 : QY.querySelector(".TopRightElementsRight");
      return HY && lY.observe(HY, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        bY.disconnect(), lY.disconnect()
      }
    }

    function qb() {
      const YY = `.${vQ.x}`,
        QY = document.querySelectorAll(`.${vQ.t}, ${YY} .TopRightIcon, ${YY} .CondensedSocialBarInner`);
      return Array.from(QY, (YY => YY.getBoundingClientRect())).filter((YY => YY.width > 0 && YY.height > 0))
    }
    const Bb = (0, HY.memo)((function(YY) {
      let {
        controller: QY,
        status: bY,
        endsAt: lY,
        bells: vY,
        treeLitAt: qY,
        rush: BY,
        rushBannerAt: VY
      } = YY;
      const {
        t: yY
      } = (0, ZY.B)(), [pY, fY] = (0, HY.useState)(null);
      return function(YY) {
        (0, HY.useLayoutEffect)((() => {
          if (!YY) return;
          const QY = document.documentElement;
          let bY = 0,
            lY = window.innerWidth;
          const HY = () => {
              YY.style.removeProperty("top");
              const lY = qb(),
                HY = Array.from(YY.children).filter((YY => YY instanceof HTMLElement && !Yb.some((QY => YY.classList.contains(QY))))),
                vY = YY.getBoundingClientRect(),
                qY = YY => {
                  const QY = vY.left + YY.offsetLeft,
                    bY = vY.top + YY.offsetTop;
                  return {
                    left: QY,
                    right: QY + YY.offsetWidth,
                    top: bY,
                    bottom: bY + YY.offsetHeight
                  }
                },
                BY = HY.map(qY);
              let VY = 0;
              for (let YY = 0; YY < lY.length; YY++) {
                let YY = VY;
                for (const QY of BY)
                  for (const bY of lY) {
                    QY.left < bY.right + vQ.p && QY.right > bY.left - vQ.p && QY.top + VY < bY.bottom + 4 && QY.bottom + VY > bY.top && (YY = Math.max(YY, Math.ceil(bY.bottom + 4 - QY.top)))
                  }
                if (YY === VY) break;
                VY = YY
              }
              VY > 0 && (YY.style.top = `${YY.getBoundingClientRect().top+VY}px`);
              const yY = YY.querySelector(`:scope > .${EQ}`),
                pY = Math.max(0, ...[...BY, ...yY ? [qY(yY)] : []].map((YY => YY.bottom - vY.top)));
              (0, qQ.p)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (bY = Math.max(bY, Math.ceil(YY.getBoundingClientRect().top + pY)), QY.style.setProperty("--ss-top-bar-bottom", `${bY}px`))
            },
            vY = () => {
              window.innerWidth !== lY && (lY = window.innerWidth, bY = 0), HY()
            };
          HY();
          const qY = new ResizeObserver(HY);
          qY.observe(YY);
          const BY = vb(HY),
            VY = new MutationObserver((YY => {
              YY.some((YY => {
                const QY = YY.target instanceof Element ? YY.target : YY.target.parentElement;
                return !(null !== QY && void 0 !== QY && QY.closest(".SecretSantaClock"))
              })) && HY()
            }));
          VY.observe(YY, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const yY = new MutationObserver((YY => {
              YY.some((YY => YY.target instanceof Element && YY.target.classList.contains("Chat"))) && HY()
            })),
            pY = document.querySelector(".TopLeftElements");
          return pY && yY.observe(pY, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", vY), () => {
            qY.disconnect(), BY(), VY.disconnect(), yY.disconnect(), window.removeEventListener("resize", vY), QY.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [YY])
      }(pY), (0, IY.jsxs)("div", {
        ref: fY,
        className: "SecretSantaTop",
        children: [(0, IY.jsxs)(BQ.c, {
          level: 3,
          surface: "hud",
          className: "SecretSantaTopBar",
          children: [(0, IY.jsx)(Vb, {
            endsAt: lY,
            rush: BY
          }), bY && (0, IY.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, IY.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, IY.jsx)(aY.e, {
                name: "star"
              }), " ", bY.santaStatusPoints]
            }, bY.santaStatusPoints), (0, IY.jsx)("span", {
              className: "SecretSantaRank",
              children: yY("secretSantaHud:rank", {
                rank: bY.santaStatusRank,
                players: bY.santaStatusPlayers
              })
            })]
          })]
        }), bY && (0, IY.jsx)(yb, {
          status: bY,
          bells: vY,
          treeLitAt: qY
        }), (0, IY.jsx)(UQ, {
          controller: QY
        }), (0, IY.jsx)(eQ, {
          controller: QY
        }), (0, IY.jsx)(nQ, {
          shownAt: VY
        }), (0, IY.jsx)(OQ, {
          controller: QY
        })]
      })
    }));

    function Vb(YY) {
      let {
        endsAt: QY,
        rush: bY
      } = YY;
      const lY = (0, VQ.f)(QY);
      return 0 === QY ? (0, IY.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, IY.jsxs)("span", {
        className: BY()("SecretSantaClock", {
          Rush: bY,
          Urgent: lY <= 30
        }),
        children: [(0, IY.jsx)(aY.e, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, IY.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, VQ.c)(lY)
        }, bY ? lY : void 0)]
      })
    }
    const yb = (0, HY.memo)((function(YY) {
      let {
        status: QY,
        bells: bY,
        treeLitAt: lY
      } = YY;
      const {
        t: HY
      } = (0, ZY.B)(), vY = Math.min(2, Math.max(0, QY.santaStatusHunters)), qY = QY.santaStatusScarf, BY = (0, IY.jsx)(cQ, {
        scarf: qY,
        hat: QY.santaStatusHat
      });
      let VY = (0, IY.jsx)("span", {
        children: hQ(HY("secretSantaHud:youWearLook", {
          look: AQ
        }), BY)
      });
      if (QY.santaStatusKnown) {
        const YY = QY.santaStatusHatKnown ? hQ(HY("secretSantaHud:spottedLook", {
          look: AQ
        }), BY) : hQ(HY("secretSantaHud:spottedScarf", {
          scarf: AQ
        }), (0, IY.jsx)(mQ, {
          scarf: qY
        }));
        VY = (0, IY.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, IY.jsx)(aY.e, {
            name: "eye"
          }), " ", YY]
        })
      }
      let yY = null;
      return 0 !== lY ? yY = (0, IY.jsx)(MQ, {
        litAt: lY,
        hunters: vY
      }) : 0 !== bY ? yY = (0, IY.jsx)(JQ, {
        bells: bY
      }) : vY > 0 && (yY = (0, IY.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, IY.jsx)(aY.e, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", HY(1 === vY ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, IY.jsxs)(BQ.c, {
        level: 3,
        surface: "hud",
        className: "SecretSantaYouTab",
        children: [yY, VY]
      }, vY)
    }));
    var pb = bY(3848);
    const Zb = [226, 36, 52],
      fb = [246, 250, 255],
      Cb = [168, 214, 255],
      ob = [24, 24, 28],
      Fb = [44, 44, 50],
      xb = [112, 112, 122],
      Kb = [255, 112, 36];

    function eb(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [YY[0], YY[1], YY[2], bY],
        maxColor: [QY[0], QY[1], QY[2], bY]
      }, {
        timeFraction: 1,
        minColor: [YY[0], YY[1], YY[2], 0],
        maxColor: [QY[0], QY[1], QY[2], 0]
      }]
    }

    function Db(YY, QY, bY) {
      let [lY, HY, vY] = YY;
      return {
        pos1: [lY - QY, HY, vY - QY],
        pos2: [lY + QY, HY + bY, vY + QY]
      }
    }

    function Gb(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const bY = .45 * QY;
      return [{
        texture: "square_particle",
        ...Db(YY, bY, 1.4 * QY),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * QY,
        maxSize: .34 * QY,
        manualEmitCount: Math.round(26 * QY),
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
        colorGradients: eb(Fb, xb, .95),
        hideDist: 48,
        blendMode: pb.g.Standard
      }, {
        texture: "square_particle",
        ...Db(YY, .6 * bY, 1.2 * QY),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * QY),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [ob[0], ob[1], ob[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [ob[0], ob[1], ob[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: pb.g.Standard
      }, {
        texture: "glint",
        ...Db(YY, .7 * bY, 1.2 * QY),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * QY),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: eb(Kb, Zb),
        hideDist: 48,
        blendMode: pb.g.Add
      }]
    }

    function Ab(YY, QY) {
      return {
        texture: "glint",
        ...Db(YY, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: QY,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: eb(fb, Cb),
        hideDist: 16,
        blendMode: pb.g.Add
      }
    }
    var Lb = bY(105);
    const mb = "harp_pling",
      Pb = "cloth1",
      rb = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      jb = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      cb = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      hb = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      wb = "keysJingle",
      db = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      gb = [.6, 1.35],
      zb = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function ib(YY, QY) {
      return 1 === QY ? YY : {
        ...YY,
        manualEmitCount: Math.max(1, Math.round(YY.manualEmitCount * QY))
      }
    }
    class ub {
      constructor(YY, QY) {
        this.api = YY, this.localPlayerId = QY, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, Lb.isMobile)() ? .6 : 1, YY.preloadSounds([mb, wb, Pb])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(YY) {
        const QY = this.hint;
        this.hint = YY, "none" !== YY.santaHintState && (QY && QY.santaHintContract === YY.santaHintContract ? null === QY.santaHintScarf && null !== YY.santaHintScarf ? this.play(jb) : null === QY.santaHintHat && null !== YY.santaHintHat && this.play(cb) : this.play(rb))
      }
      receiveStatus(YY) {
        (YY.santaStatusKnown && !this.spotted || YY.santaStatusHatKnown && !this.hatSpotted) && this.play(hb), this.spotted = YY.santaStatusKnown, this.hatSpotted = YY.santaStatusHatKnown;
        const QY = !0 === YY.santaStatusRush;
        if (QY !== this.rush) {
          if (this.rush = QY, QY) {
            const [YY, QY] = gb;
            this.api.playSound(this.localPlayerId, wb, YY, QY), this.play(zb)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, Pb, .5, 1.2)
      }
      setBells(YY) {
        this.bells = YY;
        const QY = db[YY],
          [bY, lY] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((YY, HY) => {
          var vY;
          const [qY, BY] = null !== (vY = QY[HY]) && void 0 !== vY ? vY : [0, 1], VY = Math.min(1, qY * bY), yY = BY * lY;
          var pY;
          (0 === VY && YY.target > 0 && YY.sound && this.stopLater(YY), YY.target = VY, VY > 0 && yY !== YY.rate) && (YY.rate = yY, null === (pY = YY.sound) || void 0 === pY || pY.rate(yY))
        }))
      }
      receiveFx(YY) {
        let {
          santaFxKind: QY,
          santaFxAt: bY
        } = YY;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === QY) bY && this.burst(Gb(bY));
          else if ("toTunnel" === QY) this.later(300, (() => {
          const [YY, QY, bY] = this.ahead();
          this.burst([Ab([YY, QY - 1, bY], 36)])
        }));
        else {
          const [YY, QY, bY] = this.ahead();
          this.burst(Gb([YY, QY - .6, bY], .8))
        }
      }
      frame(YY) {
        const {
          cameraPosition: QY,
          cameraDirection: bY
        } = YY;
        this.camera[0] = QY[0], this.camera[1] = QY[1], this.camera[2] = QY[2], this.look[0] = bY[0], this.look[1] = bY[1], this.look[2] = bY[2];
        const lY = performance.now(),
          HY = Math.min(.1, (lY - (this.lastFrameAt || lY)) / 1e3);
        this.lastFrameAt = lY;
        for (const qY of this.layers) {
          if (0 === qY.volume && 0 === qY.target && !qY.sound) continue;
          qY.target > 0 && !qY.sound && (qY.sound = this.api.playSound(this.localPlayerId, wb, 0, qY.rate, void 0, !0));
          const YY = (qY.target > qY.volume ? 3 : 1.2) * HY;
          var vY;
          if (qY.volume = qY.target > qY.volume ? Math.min(qY.target, qY.volume + YY) : Math.max(qY.target, qY.volume - YY), qY.volume <= 0 && 0 === qY.target) this.silence(qY);
          else null === (vY = qY.sound) || void 0 === vY || vY.setRelativeVolume(qY.volume)
        }
      }
      dispose() {
        for (const YY of this.timers) window.clearTimeout(YY);
        this.timers.clear();
        for (const YY of this.layers) YY.target = 0, this.silence(YY)
      }
      silence(YY) {
        var QY;
        null === (QY = YY.sound) || void 0 === QY || QY.stop(), YY.sound = null, YY.volume = 0
      }
      stopLater(YY) {
        const QY = YY.sound,
          bY = window.setTimeout((() => {
            this.timers.delete(bY), YY.sound === QY && 0 === YY.target && this.silence(YY)
          }), YY.volume / 1.2 * 1e3 + 150);
        this.timers.add(bY)
      }
      ahead() {
        const [YY, QY, bY] = this.camera, [lY, HY, vY] = this.look;
        return [YY + 1.8 * lY, QY + 1.8 * HY - .35, bY + 1.8 * vY]
      }
      later(YY, QY) {
        const bY = window.setTimeout((() => {
          this.timers.delete(bY), QY()
        }), YY);
        this.timers.add(bY)
      }
      play(YY) {
        for (const [QY, bY, lY] of YY) 0 === QY ? this.api.playSound(this.localPlayerId, mb, bY, lY) : this.later(QY, (() => {
          this.api.playSound(this.localPlayerId, mb, bY, lY)
        }))
      }
      burst(YY) {
        for (const QY of YY) this.api.playParticleEffect(ib(QY, this.particleShare))
      }
    }
    class Ob {
      constructor(YY) {
        this.api = YY, this.wait = null
      }
      eZ(YY) {
        const QY = performance.now();
        this.wait = {
          min: YY.santaFlyoverMin,
          max: YY.santaFlyoverMax,
          start: YY.santaFlyoverStart,
          until: QY + YY.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: QY
        }
      }
      frame(YY) {
        const QY = this.wait;
        if (!QY) return;
        const bY = performance.now(),
          lY = bY - QY.lastFrameAt;
        QY.lastFrameAt = bY, bY > QY.until ? this.wait = null : null !== QY.loadedAt ? (QY.settledFrames = lY <= 60 ? QY.settledFrames + 1 : 0, QY.settledFrames >= 6 && bY - QY.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : YY && this.isLoaded(QY, YY) && (QY.loadedAt = bY)
      }
      isLoaded(YY, QY) {
        let {
          min: bY,
          max: lY,
          start: HY
        } = YY;
        if (QY[0] < bY[0] || QY[0] > lY[0] || QY[2] < bY[2] || QY[2] > lY[2]) return !1;
        const vY = kY.f.ZZ,
          qY = YY => YY.map((YY => Math.floor(YY / vY))),
          BY = [qY(QY), qY(HY)],
          [VY, yY] = [qY(bY), qY(lY)];
        for (let pY = VY[0]; pY <= yY[0]; pY++)
          for (let YY = VY[1]; YY <= yY[1]; YY++)
            for (let QY = VY[2]; QY <= yY[2]; QY++) {
              if (BY.some((bY => {
                  let [lY, HY, vY] = bY;
                  return (pY - lY) ** 2 + (YY - HY) ** 2 + (QY - vY) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(pY * vY, YY * vY, QY * vY)) return !1
            }
        return !0
      }
    }
    var Wb = bY(1636);
    class tb {
      constructor(YY) {
        this.api = YY, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.HZ()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.HZ()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.HZ()
      }
      resend() {
        this.sent = null, this.HZ()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      HZ() {
        var YY, QY, bY;
        const lY = (0, Wb.Y)().gameRender(),
          HY = null !== (YY = null === lY || void 0 === lY ? void 0 : lY.backing) && void 0 !== YY ? YY : null === lY || void 0 === lY ? void 0 : lY.canvas,
          vY = null !== (QY = null === HY || void 0 === HY ? void 0 : HY.width) && void 0 !== QY ? QY : 0,
          qY = null !== (bY = null === HY || void 0 === HY ? void 0 : HY.height) && void 0 !== bY ? bY : 0;
        if (vY <= 0 || qY <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const BY = window.innerWidth / window.innerHeight,
          VY = function(YY, QY) {
            const bY = Math.max(YY, QY);
            return bY < 1400 ? Math.pow(1400 / bY, .45) : 1
          }(vY, qY),
          yY = this.sent;
        if (yY && Math.abs(BY / yY.aspect - 1) < .02 && Math.abs(VY / yY.tagScale - 1) < .02) return;
        this.sent = {
          aspect: BY,
          tagScale: VY
        };
        const pY = {
          santaViewAspect: BY,
          santaTagScale: VY
        };
        this.api.sendMessageToServer("secretSantaView", pY)
      }
    }
    var Eb = bY(66068),
      Ub = bY(66075),
      Nb = bY(41558);
    const Ib = [{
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
      sb = (0, HY.memo)((function() {
        const {
          t: YY
        } = (0, ZY.B)();
        return (0, IY.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [Ib.map((QY => {
            let {
              icon: bY,
              title: lY,
              line: HY,
              points: vY
            } = QY;
            return (0, IY.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, IY.jsx)(BQ.c, {
                as: "span",
                level: 2,
                className: "SecretSantaIntroBadge",
                children: (0, IY.jsx)(aY.e, {
                  name: bY
                })
              }), (0, IY.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, IY.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: YY(lY)
                }), (0, IY.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: YY(HY, {
                    points: vY
                  })
                })]
              })]
            }, lY)
          })), (0, IY.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, IY.jsx)(aY.e, {
              name: "coins",
              fixedWidth: !0
            }), (0, IY.jsx)("span", {
              children: YY("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      nb = "secretSantaIntroShown";
    class Mb {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = YY => {
          this.element = YY, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(YY) {
        this.armedUntil = performance.now() + YY + 3e3
      }
      close() {
        const YY = performance.now();
        this.closable(YY) && this.fadeOut(YY, 1)
      }
      frame(YY) {
        const QY = performance.now(),
          bY = this.snowAlpha(QY);
        if ("off" === this.stage) {
          if (!(bY >= 1 && (!YY || QY < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", QY)
        }
        const lY = Math.min(1, (QY - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (bY >= 1) return void this.draw(lY);
          if (!(QY < this.armedUntil)) return bY > 0 ? void this.draw(lY * bY) : (this.setStage("off", QY), void this.draw(0));
          this.armedUntil = 0, this.startIntro(QY, lY)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(QY)), this.snowCleared ||= bY <= 0, !(QY >= this.introUntil || this.snowCleared && bY > 0)) return void this.draw(lY);
          this.fadeOut(QY, this.drawn)
        }
        const HY = this.outFrom * (1 - (QY - this.stageAt) / 200);
        HY <= 0 && this.setStage("off", QY), this.draw(Math.max(0, HY))
      }
      closable(YY) {
        return "intro" === this.stage && YY - this.stageAt >= 1e3
      }
      setStage(YY, QY) {
        this.stage = YY, this.stageAt = QY, this.drawClosable(!1)
      }
      startIntro(YY, QY) {
        const bY = this.introCount();
        pY.k.setItem(nb, bY + 1), this.introUntil = YY + (bY < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", YY), this.stageAt = YY - 300 * QY
      }
      fadeOut(YY, QY) {
        this.outFrom = Math.max(0, QY), this.setStage("out", YY)
      }
      introCount() {
        var YY;
        return null !== (YY = pY.k.getItem(nb)) && void 0 !== YY ? YY : 0
      }
      snowAlpha(YY) {
        var QY, bY, lY, HY;
        (null === (QY = this.fade) || void 0 === QY || !QY.isConnected) && YY - this.fadeLookedAt >= 250 && (this.fadeLookedAt = YY, this.fade = document.querySelector(`[${Nb.e}]`));
        const vY = null === (bY = this.fade) || void 0 === bY ? void 0 : bY.style;
        if (!vY || "none" === vY.display) return 0;
        const qY = null !== (lY = null === (HY = vY.backgroundColor.match(/\d+/g)) || void 0 === HY ? void 0 : HY.slice(0, 3).map(Number)) && void 0 !== lY ? lY : [];
        return 3 === qY.length && qY.every((YY => YY >= 200)) && Number(vY.opacity) || 0
      }
      draw(YY) {
        const QY = Math.round(100 * YY) / 100;
        this.element && QY !== this.drawn && (this.drawn = QY, this.element.style.opacity = String(QY), this.element.style.display = QY > 0 ? "flex" : "none")
      }
      drawClosable(YY) {
        this.element && YY !== this.drawnClosable && (this.drawnClosable = YY, this.element.classList.toggle("Closable", YY))
      }
    }
    const ab = (0, HY.memo)((function(YY) {
        let {
          controller: QY
        } = YY;
        const {
          t: bY
        } = (0, ZY.B)(), {
          isTouchScreen: lY
        } = (0, VY.o)(["isTouchScreen"]), vY = (0, yY.y)();
        return (0, HY.useEffect)((() => {
          const YY = () => {
            QY.close()
          };
          return window.addEventListener("pointerdown", YY, !0), () => {
            window.removeEventListener("pointerdown", YY, !0)
          }
        }), [QY]), (0, IY.jsx)("div", {
          ref: QY.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, IY.jsxs)(BQ.c, {
            level: 3,
            surface: "panel",
            className: "SecretSantaSnowTitleCard",
            children: [(0, IY.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, IY.jsx)(aY.e, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), bY("secretSantaHud:titleName")]
            }), (0, IY.jsx)(sb, {}), !vY && (0, IY.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, IY.jsx)(aY.e, {
                name: lY ? "hand-back-point-up" : "computer-mouse"
              }), bY(lY ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      Xb = "SecretSantaMode";

    function Tb(YY) {
      document.body.classList.toggle("SecretSantaPodium", YY)
    }
    const Rb = function(YY, QY, bY, lY) {
      let {
        localPlayerId: qY
      } = lY;
      const BY = new UY((() => {
          var YY;
          null === (YY = fY) || void 0 === YY || YY.wrapStarted()
        })),
        VY = new Mb,
        yY = [0, 0, 0];
      let pY = null,
        ZY = null,
        fY = null,
        CY = null,
        oY = null,
        FY = null,
        xY = null,
        KY = null;
      const eY = YY => {
          pY && null !== YY && YY !== qY && !KY && (KY = {
            target: YY,
            at: performance.now(),
            first: null
          })
        },
        DY = (YY, QY) => {
          KY = null, BY.pressGift(YY.at, QY)
        },
        GY = (YY, QY, bY) => {
          const lY = [0, 0, 0];
          bY && YY.readDrawnPosition(QY.target, lY) ? QY.first ? DY(QY, function(YY, QY, bY, lY) {
            const HY = bY[0] - YY[0],
              vY = bY[1] - YY[1],
              qY = bY[2] - YY[2],
              BY = Math.hypot(HY, vY, qY);
            return 0 === BY || lY <= 0 ? {
              distance: BY,
              awaySpeed: 0
            } : {
              distance: BY,
              awaySpeed: (HY * (bY[0] - QY[0]) + vY * (bY[1] - QY[1]) + qY * (bY[2] - QY[2])) / BY / lY
            }
          }(bY, QY.first.pos, lY, (performance.now() - QY.first.at) / 1e3)) : QY.first = {
            pos: lY,
            at: performance.now()
          } : DY(QY, null)
        };
      return {
        onCreate: YY => {
          pY = YY, document.body.classList.add(Xb), fY = new ub(YY, qY), CY = new Eb.e(YY, Ub.d), oY = new Ob(YY), FY = new tb(YY);
          const QY = new lQ(YY, (QY => {
            const bY = {
              santaGiveTarget: QY
            };
            YY.sendMessageToServer("secretSantaGive", bY), eY(QY)
          }));
          xY = QY, ZY = (0, vY.X)((0, HY.createElement)(HY.Fragment, null, (0, HY.createElement)(Qb, {
            controller: BY
          }), (0, HY.createElement)(SY, {
            controller: BY,
            aim: QY
          }), (0, HY.createElement)(nY, {
            controller: BY
          }), (0, HY.createElement)(ab, {
            controller: VY
          })))
        },
        onClose: () => {
          var YY, QY, bY, lY, HY;
          document.body.classList.remove(Xb), Tb(!1), null === (YY = ZY) || void 0 === YY || YY(), ZY = null, BY.dispose(), null === (QY = fY) || void 0 === QY || QY.dispose(), fY = null, null === (bY = CY) || void 0 === bY || bY.dispose(), CY = null, oY = null, null === (lY = FY) || void 0 === lY || lY.dispose(), FY = null, null === (HY = xY) || void 0 === HY || HY.dispose(), xY = null, pY = null
        },
        onPlayerAltAction: (YY, QY, bY, lY, HY, vY) => {
          eY(vY)
        },
        onPlayerAttackEntity: (YY, QY) => {
          eY(QY)
        },
        onAfterRender: (YY, QY) => {
          var bY, lY, HY, vY, ZY;
          const FY = null !== (bY = pY) && void 0 !== bY && bY.readDrawnPosition(qY, yY) ? yY : null;
          KY && pY && GY(pY, KY, FY), null === (lY = xY) || void 0 === lY || lY.frame(QY, FY, BY.getView().naughtyEndsAt > performance.now()), BY.frame(QY.cameraHeading, FY), null === (HY = fY) || void 0 === HY || HY.frame(QY), null === (vY = CY) || void 0 === vY || vY.onAfterRender(QY.cameraPosition), null === (ZY = oY) || void 0 === ZY || ZY.frame(FY), VY.frame(BY.getView().shown)
        },
        onReceivedMessageFromServer: (YY, QY) => {
          var bY;
          if ("secretSantaHint" === YY) BY.receiveHint(QY), null === (bY = fY) || void 0 === bY || bY.receiveHint(QY);
          else if ("secretSantaStatus" === YY) {
            var lY;
            BY.receiveStatus(QY), null === (lY = fY) || void 0 === lY || lY.receiveStatus(QY)
          } else if ("secretSantaWrap" === YY) {
            KY && DY(KY, null);
            const {
              santaWrapMs: YY,
              santaWrapDone: bY
            } = QY;
            BY.receiveWrap(YY, bY)
          } else if ("secretSantaMarket" === YY) {
            var HY;
            null === (HY = fY) || void 0 === HY || HY.reset(), BY.receiveMarket(QY)
          } else if ("secretSantaBells" === YY) {
            var vY;
            const {
              santaBellsLevel: YY
            } = QY;
            BY.receiveBells(YY), null === (vY = fY) || void 0 === vY || vY.setBells(YY)
          } else if ("secretSantaFx" === YY) {
            var qY;
            const YY = QY;
            "toTunnel" === YY.santaFxKind && BY.snowBlink(), null === (qY = fY) || void 0 === qY || qY.receiveFx(YY)
          } else if ("secretSantaTip" === YY) BY.tips.eZ(QY.santaTipMoment);
          else if ("secretSantaFlyover" === YY) {
            var yY, ZY;
            if (null === (yY = oY) || void 0 === yY || yY.eZ(QY), VY.receiveFlyover(QY.santaFlyoverWaitMs), VY.isFirstMatches()) null === (ZY = pY) || void 0 === ZY || ZY.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === YY) {
            const {
              santaPodiumShown: YY
            } = QY;
            var CY;
            if (Tb(YY), !YY) null === (CY = FY) || void 0 === CY || CY.resend()
          }
        }
      }
    }
  },
  66204: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => vY,
      g: () => HY
    });
    var lY = bY(446);
    const HY = (0, lY.Fb)([0, 0, -1]),
      vY = [{
        name: "S",
        bearing: (0, lY.Fb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, lY.Fb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: HY
      }, {
        name: "W",
        bearing: (0, lY.Fb)([1, 0, 0])
      }]
  },
  66211: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY,
      e: () => vY
    });
    var lY = bY(66204);

    function HY(YY, QY, bY) {
      return [100 * (bY.mapMaxX - YY) / (bY.mapMaxX - bY.mapMinX), 100 * (QY - bY.mapMinZ) / (bY.mapMaxZ - bY.mapMinZ)]
    }

    function vY(YY, QY, bY, vY) {
      const [qY, BY] = HY(YY, QY, vY), VY = lY.g - bY;
      return {
        rotation: VY,
        transform: `rotate(${VY}rad) translate(-${qY}%, -${BY}%)`
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);