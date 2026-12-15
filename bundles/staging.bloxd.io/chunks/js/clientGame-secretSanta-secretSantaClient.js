export const id = 31;
export const ids = [31];
export const modules = {
  41162: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => pO,
      d: () => ZO,
      e: () => vO,
      h: () => fO,
      i: () => GO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(4692),
      dO = EO(399),
      BO = EO(4082),
      HO = EO(5984),
      QO = EO(24),
      hO = EO(2463),
      VO = EO(32),
      tO = EO(2498),
      gO = EO(21),
      wO = EO(2400),
      bO = EO(1693),
      DO = EO(11737),
      UO = EO(2423),
      RO = EO(1358),
      KO = EO(41166),
      cO = EO(1265);
    const FO = 7e3;

    function fO() {
      const {
        loadingOverlayVisible: OO,
        menuStack: yO
      } = (0, gO.r)(["loadingOverlayVisible", "menuStack"]), EO = (0, HO.c)();
      return OO || yO.length > 0 || EO
    }

    function GO(OO, yO, EO) {
      const LO = (0, kO.useRef)(EO);
      LO.current = EO;
      const zO = (0, kO.useRef)({
        card: OO,
        ms: 0
      });
      (0, kO.useEffect)((() => {
        if (yO || null === OO) return;
        zO.current.card !== OO && (zO.current = {
          card: OO,
          ms: 0
        });
        const EO = zO.current,
          kO = performance.now(),
          nO = setTimeout((() => {
            LO.current()
          }), FO - EO.ms);
        return () => {
          clearTimeout(nO), EO.ms += performance.now() - kO
        }
      }), [yO, OO])
    }
    const ZO = (0, kO.memo)((function() {
      const {
        isTouchScreen: OO
      } = (0, gO.r)(["isTouchScreen"]), yO = (0, bO.x)();
      (0, nO.c)();
      const EO = (0, BO.k)("showBasicMovementControls"),
        [LO, HO] = (0, kO.useState)("movement"),
        hO = "movement" === LO,
        tO = yO && !1 !== EO;
      (0, kO.useEffect)((() => {
        "padActions" !== LO || tO || HO("done")
      }), [LO, tO]);
      const wO = fO();
      GO("done" === LO ? null : LO, wO, (() => {
        HO("movement" === LO && (0, bO.k)() ? "padActions" : "done")
      }));
      const DO = VO.i.getItem(dO.ub) > 2,
        UO = (!OO || yO) && hO && !1 !== EO,
        RO = "padActions" === LO && tO,
        FO = (0, kO.useRef)(null);
      (0, KO.e)(!DO && !wO && UO, FO), (0, KO.e)(!DO && !wO && RO);
      const ZO = !DO && UO;
      return (0, kO.useEffect)((() => {
        ZO && !wO && QO.l.Bh("controlsTutorialShown", "movement")
      }), [ZO, wO]), DO ? (0, cO.jsx)(mO, {
        showingMovementControls: !1
      }) : (0, cO.jsxs)(cO.Fragment, {
        children: [UO ? (0, cO.jsxs)("div", {
          ref: FO,
          className: zO()("ControlsTutorialDiv", {
            Covered: wO
          }),
          children: [(0, cO.jsx)(vO, {}), (0, cO.jsx)(pO, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, cO.jsx)(pO, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, RO && (0, cO.jsx)(JO, {
          covered: wO
        }), (0, cO.jsx)(mO, {
          showingMovementControls: "done" !== LO
        })]
      })
    }));

    function vO() {
      const OO = (0, bO.x)();
      return (0, cO.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, cO.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), OO && (0, cO.jsx)(wO.c, {
          noaAction: "forward"
        }), !OO && (0, cO.jsxs)(cO.Fragment, {
          children: [(0, cO.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, cO.jsx)(wO.c, {
              noaAction: "forward"
            })
          }), (0, cO.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, cO.jsx)(wO.c, {
              noaAction: "left"
            }), (0, cO.jsx)(wO.c, {
              noaAction: "backward"
            }), (0, cO.jsx)(wO.c, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function JO(OO) {
      let {
        covered: yO
      } = OO;
      const {
        t: EO
      } = (0, RO.B)(), kO = (0, BO.k)("useInventory");
      return (0, cO.jsxs)("div", {
        className: zO()("ControlsTutorialDiv", {
          Covered: yO
        }),
        children: [(0, cO.jsx)(pO, {
          header: EO("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, cO.jsx)(pO, {
          header: EO("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== kO && (0, cO.jsx)(pO, {
          header: EO("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, cO.jsx)(pO, {
          header: EO("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function pO(OO) {
      let {
        header: yO,
        noaAction: EO
      } = OO;
      return (0, cO.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, cO.jsx)("div", {
          className: "KeyHeader",
          children: yO
        }), (0, cO.jsx)(wO.c, {
          noaAction: EO
        })]
      })
    }

    function mO(OO) {
      let {
        showingMovementControls: yO
      } = OO;
      const {
        isTouchScreen: EO
      } = (0, gO.r)(["isTouchScreen"]), LO = (0, bO.x)(), zO = (0, UO.e)("OpenShop"), [nO, dO] = (0, kO.useState)(!1), HO = `SeenShopControls|${(0,tO.h)("connectedGame",(OO=>OO.gameNameWithVariation))}`, wO = () => (!(0, bO.k)() || null !== (0, DO.d)("OpenShop")) && !VO.i.getItem(HO) && hO.e.get("shopInfo") && !yO, RO = () => (dO(!0), VO.i.setItem(HO, !0), (0, bO.k)() || QO.l.Bh("showShopTouchTutorial"), setTimeout((() => {
        dO(!1)
      }), 7e3));
      (0, kO.useEffect)((() => {
        let OO;
        const yO = QO.l.subscribe("showShopTutorial", (() => {
          wO() && (OO = RO())
        }));
        return () => {
          clearTimeout(OO), QO.l.unsubscribe(yO)
        }
      }), [yO]);
      const KO = (0, kO.useRef)();
      return (0, BO.h)("currencyAmounts", (OO => {
        if (wO()) {
          let EO = !1;
          const kO = hO.e.get("shopInfo");
          for (const LO in kO) {
            for (const zO in kO[LO].items) {
              var yO;
              const nO = kO[LO].items[zO];
              if (void 0 !== nO.currency && OO[nO.currency] && nO.cost <= OO[nO.currency].amount && (null === (yO = nO.hidden) || void 0 === yO || !yO)) {
                EO = !0;
                break
              }
            }
            if (EO) break
          }
          EO && (KO.current = RO())
        }
      })), (0, kO.useEffect)((() => () => {
        clearTimeout(KO.current)
      }), [yO]), !nO || LO && !zO ? null : (0, cO.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: EO && !LO ? null : (0, cO.jsx)(pO, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  41353: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => wO,
      i: () => gO,
      m: () => RO,
      o: () => DO,
      s: () => UO,
      v: () => bO,
      x: () => tO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(41350),
      dO = EO(24),
      BO = EO(4050),
      HO = EO(1434),
      QO = EO(5910),
      hO = EO(41358),
      VO = EO(1265);

    function tO(OO, yO) {
      const EO = (0, kO.useRef)(null);
      return (0, kO.useLayoutEffect)((() => (nO.n.set(OO, EO.current, yO), () => {
        nO.n.set(OO, null)
      })), [OO, yO]), EO
    }
    const gO = {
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
      wO = (0, kO.forwardRef)((function(OO, yO) {
        let {
          slot: EO,
          canvasZone: LO = !1,
          lit: nO = !1,
          label: BO,
          className: HO,
          children: hO,
          ...tO
        } = OO;
        return (0, kO.useEffect)((() => (dO.l.Bh(QO.e), () => {
          dO.l.Bh(QO.e)
        })), []), (0, VO.jsx)("div", {
          ref: yO,
          className: zO()("TouchKeyHit", `TouchSlot${EO}`, HO, {
            CanvasZone: LO
          }),
          ...tO,
          children: (0, VO.jsxs)("div", {
            className: zO()("TouchKey", {
              Lit: nO,
              Labelled: void 0 !== BO
            }),
            children: [hO, void 0 !== BO && (0, VO.jsx)("span", {
              className: "TouchKeyLabel",
              children: BO
            })]
          })
        })
      }));

    function bO(OO, yO) {
      (0, kO.useEffect)((() => () => {
        yO.current && (yO.current = !1, (0, BO.y)(OO, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function DO(OO) {
      const yO = yO => EO => {
        (0, HO.g)(EO.currentTarget, yO), OO(yO, EO.nativeEvent)
      };
      return {
        onPointerDown: yO(!0),
        onPointerUp: yO(!1),
        onPointerCancel: yO(!1)
      }
    }

    function UO(OO, yO) {
      const EO = (0, kO.useRef)(!1);
      bO(OO, EO);
      const LO = (0, kO.useRef)(null),
        zO = (yO, kO) => {
          yO && EO.current && (0, BO.y)(OO, !1, kO), EO.current = yO, (0, BO.y)(OO, yO, kO)
        },
        nO = () => {
          EO.current && (LO.current && (0, HO.g)(LO.current, !1), zO(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, kO.useEffect)((() => {
        yO || nO()
      }), [yO]);
      const dO = (0, hO.e)(nO, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: LO,
        handlers: {
          ...dO,
          ...DO(zO)
        }
      }
    }

    function RO(OO, yO) {
      return OO.filter((OO => null !== OO)).slice(0, yO.length).map(((OO, EO) => {
        const LO = yO[EO];
        return (0, VO.jsx)(kO.Fragment, {
          children: OO.render(LO)
        }, `${OO.id}:${LO}`)
      }))
    }
  },
  41166: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => BO,
      e: () => dO,
      g: () => HO
    });
    var kO = EO(58);
    const LO = new Set,
      zO = new Set;

    function nO() {
      for (const OO of zO) OO()
    }

    function dO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, kO.useEffect)((() => OO ? function() {
        const OO = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return LO.add(OO), nO(), () => {
          LO.delete(OO) && nO()
        }
      }(yO) : void 0), [OO, yO]), (0, kO.useEffect)((() => {
        OO && nO()
      }), [OO, EO])
    }

    function BO() {
      const OO = [];
      for (const {
          element: EO
        }
        of LO) {
        var yO;
        if (null === EO) return {
          anywhere: !0,
          boxes: []
        };
        const kO = null === (yO = EO.current) || void 0 === yO ? void 0 : yO.getBoundingClientRect();
        kO && kO.width > 0 && OO.push(kO)
      }
      return {
        anywhere: !1,
        boxes: OO
      }
    }

    function HO(OO) {
      return zO.add(OO), () => {
        zO.delete(OO)
      }
    }
  },
  41358: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO
    });
    var kO = EO(58);
    const LO = new Set;

    function zO(OO) {
      const yO = new Set(Array.from(OO.touches, (OO => OO.identifier)));
      for (const EO of LO) {
        for (const OO of EO.ids) yO.has(OO) || EO.ids.delete(OO);
        if (0 === EO.ids.size) {
          LO.delete(EO);
          EO.pressesOnPointerDown && "touchstart" === OO.type && Array.from(OO.changedTouches).some((OO => OO.target instanceof Node && EO.element.contains(OO.target))) || EO.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const dO of ["touchstart", "touchmove"]) window.addEventListener(dO, zO, {
        capture: !0,
        passive: !0
      });

    function nO(OO) {
      let {
        pressesOnPointerDown: yO = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const EO = (0, kO.useRef)(OO);
      EO.current = OO;
      const zO = (0, kO.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: yO,
        release: () => {
          EO.current()
        }
      });
      (0, kO.useEffect)((() => {
        const OO = zO.current;
        return () => {
          LO.delete(OO), OO.ids.clear()
        }
      }), []);
      const nO = OO => {
        const yO = zO.current;
        for (const EO of Array.from(OO.changedTouches)) yO.ids.delete(EO.identifier);
        0 === yO.ids.size && LO.delete(yO)
      };
      return {
        onTouchStart: OO => {
          const yO = zO.current;
          yO.element = OO.currentTarget;
          for (const EO of Array.from(OO.changedTouches)) EO.target instanceof Node && OO.currentTarget.contains(EO.target) && yO.ids.add(EO.identifier);
          yO.ids.size > 0 && LO.add(yO)
        },
        onTouchEnd: nO,
        onTouchCancel: nO
      }
    }
  },
  11737: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => nO,
      g: () => BO,
      h: () => dO
    });
    EO(24);
    var kO = EO(2428),
      LO = EO(1710),
      zO = EO(1693);
    const nO = OO => {
        var yO, EO;
        return (0, zO.k)() && null !== (yO = null === (EO = (0, LO.h)()) || void 0 === EO ? void 0 : EO.getGlyphForNoaAction(OO)) && void 0 !== yO ? yO : null
      },
      dO = "controllerGlyph:",
      BO = OO => OO.startsWith(dO);
    zO.b, kO.d, kO.c
  },
  65787: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => AE
    });
    const kO = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var LO = EO(58),
      zO = EO(4114),
      nO = EO(1230),
      dO = EO.n(nO),
      BO = EO(21),
      HO = EO(1693),
      QO = EO(32),
      hO = EO(1358),
      VO = EO(41162),
      tO = EO(1759),
      gO = EO(24);
    var wO = EO(65789),
      bO = EO(65792);
    const DO = 2 * Math.PI * 17;

    function UO(OO, yO, EO) {
      const {
        santaMarketMinX: kO,
        santaMarketMinZ: LO,
        santaMarketSize: zO
      } = OO;
      return (0, bO.d)(yO, EO, {
        mapMinX: kO,
        mapMaxX: kO + zO,
        mapMinZ: LO,
        mapMaxZ: LO + zO
      })
    }

    function RO(OO) {
      const yO = 100 / 3;
      return [OO % 3 * yO, Math.floor(OO / 3) * yO]
    }

    function KO(OO, yO, EO) {
      return function(OO, yO, EO, kO, LO) {
        const zO = EO / 3,
          nO = OO => Math.min(2, Math.max(0, Math.floor(OO / zO)));
        return 3 * nO(LO - yO) + 2 - nO(kO - OO)
      }(OO.santaMarketMinX, OO.santaMarketMinZ, OO.santaMarketSize, yO, EO)
    }
    const cO = "secretSantaDistrictEntered",
      FO = "data-here";
    class fO {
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
      update(OO, yO, EO, kO, LO) {
        const zO = performance.now(),
          nO = 100 / OO.santaMarketSize,
          dO = 4 + .008 * Math.min(1e3, zO - this.lastAt),
          BO = Math.hypot(yO - this.lastLeft, EO - this.lastTop) > dO * nO;
        this.lastLeft = yO, this.lastTop = EO, this.lastAt = zO;
        const HO = BO ? -1 : this.here,
          QO = function(OO, yO, EO, kO, LO) {
            if (OO >= 0) {
              const yO = 100 / 3,
                [zO, nO] = RO(OO);
              if (EO >= zO - LO && EO <= zO + yO + LO && kO >= nO - LO && kO <= nO + yO + LO) return OO
            }
            return yO
          }(HO, kO, yO, EO, 1.5 * nO);
        if (QO !== this.here) {
          var hO, VO, tO;
          this.here = QO;
          const yO = OO.santaMarketDistricts[QO];
          HO >= 0 && zO - (null !== (hO = this.bannerAt[QO]) && void 0 !== hO ? hO : -1 / 0) >= 8e3 ? (this.bannerAt[QO] = zO, this.bannerSeq++, this.setBanner({
            key: yO,
            seq: this.bannerSeq,
            at: zO
          })) : (null !== (VO = null === (tO = this.getBanner()) || void 0 === tO ? void 0 : tO.key) && void 0 !== VO ? VO : yO) !== yO && this.setBanner(null)
        }
        var gO, wO;
        this.here !== this.drawnHere && (null === (gO = this.drawnCell) || void 0 === gO || gO.removeAttribute(FO), this.drawnCell = LO.querySelector(`[data-district="${this.here}"]`), null === (wO = this.drawnCell) || void 0 === wO || wO.setAttribute(FO, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(OO) {
        null === OO && null === this.banner || (this.banner = OO, gO.l.Bh(cO, OO))
      }
    }

    function GO(OO, yO) {
      if (!OO || "none" === OO.santaHintState || null === OO.santaHintTargetName) return {
        kind: "noGiftee"
      };
      if ("lost" === OO.santaHintState) return {
        kind: "lost"
      };
      var EO;
      if (null !== OO.santaHintScarf) return {
        kind: "look",
        scarf: OO.santaHintScarf,
        hat: null !== (EO = OO.santaHintHat) && void 0 !== EO ? EO : null
      };
      const kO = null === yO || void 0 === yO ? void 0 : yO.santaMarketDistricts[OO.santaHintDistrict];
      return kO ? {
        kind: "district",
        district: kO
      } : {
        kind: "hunting"
      }
    }
    const ZO = {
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
      vO = ["blend", "clues", "bells", "tree", "coal"],
      JO = "secretSantaGiftedTipNext";
    const pO = "secretSantaTipChanged";
    class mO {
      constructor() {
        this.shown = null, this.count = 0, this.YE = null, this.hideTimer = null
      }
      Th(OO) {
        this.clearTimers(), this.YE = setTimeout((() => {
          var yO;
          this.YE = null;
          const {
            tip: EO,
            next: kO
          } = function(OO, yO) {
            if ("caught" === OO || "coaled" === OO) return {
              tip: OO,
              next: yO
            };
            const EO = yO % vO.length;
            return {
              tip: vO[EO],
              next: EO + 1
            }
          }(OO, null !== (yO = QO.i.getItem(JO)) && void 0 !== yO ? yO : 0);
          "gifted" === OO && QO.i.setItem(JO, kO), this.showNow({
            tip: EO,
            id: ++this.count
          })
        }), 700)
      }
      show(OO) {
        this.clearTimers(), this.showNow({
          tip: OO,
          id: ++this.count
        })
      }
      showNaughty(OO, yO) {
        this.clearTimers(), this.showNow({
          tip: "naughty",
          id: ++this.count,
          clue: GO(OO, yO)
        })
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(OO) {
        this.set(OO), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(OO) {
        OO !== this.shown && (this.shown = OO, gO.l.Bh(pO, OO))
      }
      clearTimers() {
        this.YE && (clearTimeout(this.YE), this.YE = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class jO {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = OO, this.minSpanMs = yO, this.element = null, this.animation = null
      }
      bind(OO, yO, EO) {
        this.element = OO, this.run(yO, EO)
      }
      run(OO) {
        var yO;
        let EO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (yO = this.animation) || void 0 === yO || yO.cancel(), this.animation = null, !this.element || null === OO) return;
        const kO = Math.max(1, EO, this.minSpanMs),
          LO = kO - EO,
          zO = OO => Math.max(0, Math.min(1, OO / kO));
        this.animation = this.element.animate([this.at(zO(Math.max(0, OO) + LO)), this.at(zO(LO))], {
          duration: Math.max(1, OO),
          fill: "forwards"
        })
      }
    }

    function sO() {
      return new jO((OO => ({
        opacity: .5 + .5 * OO
      })), 5e3)
    }
    class oO {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(OO, yO, EO) {
        var kO, LO;
        this.forgetOldRoundTrips(OO);
        const zO = OO - this.lastPressAt;
        if (this.lastPressAt = OO, zO < this.quietMs() || this.awaitingTimedOut(OO) || "idle" !== this.state || EO || OO < this.cooldownUntil || null === yO) return 0;
        const nO = Math.max(0, yO.awaySpeed) * ((null !== (kO = this.averageRoundTrip) && void 0 !== kO ? kO : 300) / 1e3);
        return yO.distance + nO > 5 ? 0 : (this.state = "predicted", this.predictedAt = OO, 500 + (null !== (LO = this.averageRoundTrip) && void 0 !== LO ? LO : 0))
      }
      Th(OO, yO, EO) {
        const kO = yO > 0 || !EO,
          LO = "predicted" === this.state;
        return EO && (this.cooldownUntil = OO + 1e3), kO && LO ? this.learnRoundTrip(OO, OO - this.predictedAt) : kO && this.awaitingTimedOut(OO) && (this.timedOutPressAt = null), yO > 0 ? (this.state = "confirmed", LO ? null : {
          kind: "start",
          ms: yO
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: EO
        })
      }
      expired(OO) {
        var yO;
        return !("predicted" !== this.state || OO - this.predictedAt < 1200 + (null !== (yO = this.averageRoundTrip) && void 0 !== yO ? yO : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(OO, OO - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var OO;
        const yO = this.recentRoundTrips.reduce(((OO, yO) => {
          let {
            ms: EO
          } = yO;
          return Math.max(OO, EO)
        }), null !== (OO = this.averageRoundTrip) && void 0 !== OO ? OO : 0);
        return Math.max(300, yO > 0 ? 1.5 * yO + 300 : 1e3)
      }
      awaitingTimedOut(OO) {
        return null !== this.timedOutPressAt && OO - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(OO) {
        for (; this.recentRoundTrips.length > 0 && OO - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(OO, yO) {
        const EO = Math.min(2e3, Math.max(0, yO));
        this.averageRoundTrip = null === this.averageRoundTrip ? EO : this.averageRoundTrip + .3 * (EO - this.averageRoundTrip), this.recentRoundTrips.push({
          at: OO,
          ms: EO
        })
      }
    }
    const iO = "secretSantaHudChanged",
      lO = "SecretSantaHudShown",
      TO = "SecretSantaMatchOrFinish",
      uO = "SecretSantaNaughtyLock",
      qO = ["Wrapping", "Naughty", "Cancelled"],
      xO = {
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
    class NO {
      constructor(OO) {
        this.onWrapStart = OO, this.view = xO, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new jO((OO => ({
          strokeDashoffset: 1 - OO
        }))), this.targetGlow = sO(), this.circleFade = sO(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new oO, this.district = new fO, this.tips = new mO, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = OO => {
          this.map = OO, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = OO => {
          this.arrow = OO, this.drawnArrow = ""
        }, this.bindCountdown = OO => {
          this.countdown.bind(OO, this.hintMsLeft())
        }, this.bindTargetGlow = OO => {
          this.targetGlow.bind(OO, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = OO => {
          this.circleFade.bind(OO, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = OO => {
          var yO;
          this.stopRing(), this.ring = OO, this.ringFill = null !== (yO = null === OO || void 0 === OO ? void 0 : OO.querySelector(".SecretSantaRingFill")) && void 0 !== yO ? yO : null;
          const EO = this.view.naughtyEndsAt - performance.now();
          OO && EO > 0 && this.runRing("Naughty", EO)
        }, this.bindFlash = OO => {
          var yO;
          null === (yO = this.flashAnimation) || void 0 === yO || yO.cancel(), this.flashAnimation = null, this.flash = OO
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(OO) {
        this.district.reset(), this.tips.clear(), this.Bh({
          ...this.view,
          market: OO,
          hint: null,
          nextHintAt: 0,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(OO) {
        OO !== this.view.bells && this.Bh({
          ...this.view,
          bells: OO
        })
      }
      receiveHint(OO) {
        const yO = this.view.hint,
          EO = IO(this.view.nextHintAt, performance.now() + OO.santaHintNextInMs, 1e3),
          kO = EO > this.view.nextHintAt,
          LO = !yO || yO.santaHintContract !== OO.santaHintContract || yO.santaHintDistrict !== OO.santaHintDistrict || yO.santaHintCircleX !== OO.santaHintCircleX || yO.santaHintCircleZ !== OO.santaHintCircleZ,
          zO = "hunting" === OO.santaHintState && (kO || LO) ? this.view.pulse + 1 : this.view.pulse;
        zO !== this.view.pulse && (this.targetFreshAt = performance.now()), this.Bh({
          ...this.view,
          hint: OO,
          nextHintAt: EO,
          pulse: zO
        }), this.restartCountdown()
      }
      receiveStatus(OO) {
        var yO, EO;
        const kO = performance.now(),
          LO = IO(this.view.endsAt, kO + OO.santaStatusMsLeft),
          zO = OO.santaStatusNaughtyMs > 0 ? IO(this.view.naughtyEndsAt, kO + OO.santaStatusNaughtyMs) : 0,
          nO = 0 !== zO && 0 === this.view.naughtyEndsAt,
          dO = null !== (yO = OO.santaStatusTreeLitInMs) && void 0 !== yO ? yO : null,
          BO = null === dO ? 0 : IO(this.view.treeLitAt, kO + dO),
          HO = !0 === OO.santaStatusRush,
          QO = HO && 0 === this.view.rushBannerAt ? kO : this.view.rushBannerAt;
        this.Bh({
          ...this.view,
          status: OO,
          endsAt: LO,
          naughtyEndsAt: zO,
          treeLitAt: BO,
          rush: HO,
          rushBannerAt: QO,
          shown: OO.santaStatusMsLeft > 0
        }), this.scheduleEnd(LO - kO), nO ? (this.runRing("Naughty", OO.santaStatusNaughtyMs), this.tips.showNaughty(this.view.hint, this.view.market)) : 0 === zO && null !== (EO = this.ring) && void 0 !== EO && EO.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(OO, yO) {
        if (!this.view.shown) return;
        const EO = this.wrap.press(OO, yO, this.view.naughtyEndsAt > OO);
        EO > 0 && this.startWrapRing(Math.max(1, EO - (performance.now() - OO)))
      }
      receiveWrap(OO, yO) {
        const EO = this.wrap.Th(performance.now(), OO, yO);
        "start" === (null === EO || void 0 === EO ? void 0 : EO.kind) ? this.startWrapRing(EO.ms): "end" === (null === EO || void 0 === EO ? void 0 : EO.kind) && this.endWrapRing(EO.done)
      }
      snowBlink() {
        var OO, yO, EO;
        null === (OO = this.flashAnimation) || void 0 === OO || OO.cancel();
        this.flashAnimation = null !== (yO = null === (EO = this.flash) || void 0 === EO ? void 0 : EO.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== yO ? yO : null
      }
      frame(OO, yO) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: EO,
          hint: kO
        } = this.view;
        if (!this.view.shown || !EO || !yO || !this.arrow || !this.map) return;
        const [LO, zO] = UO(EO, yO[0], yO[2]), nO = Math.min(100, Math.max(0, LO)), dO = Math.min(100, Math.max(0, zO)), BO = Math.min(95, Math.max(5, nO)), HO = Math.min(95, Math.max(5, dO)), QO = Math.round(180 * function(OO) {
          return OO - wO.f
        }(OO) / Math.PI), hO = `${BO.toFixed(1)}% ${HO.toFixed(1)}% ${QO}`;
        hO !== this.drawnArrow && (this.drawnArrow = hO, this.arrow.style.left = `${BO.toFixed(1)}%`, this.arrow.style.top = `${HO.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${QO}deg)`), this.district.update(EO, nO, dO, KO(EO, yO[0], yO[2]), this.map);
        const VO = "hunting" === (null === kO || void 0 === kO ? void 0 : kO.santaHintState) ? kO : null,
          tO = null !== VO && function(OO, yO) {
            let [EO, , kO] = yO;
            const {
              santaHintCircleX: LO,
              santaHintCircleZ: zO,
              santaHintCircleR: nO
            } = OO;
            return null !== LO && null !== zO && nO > 0 && Math.hypot(EO - LO, kO - zO) <= nO
          }(VO, yO);
        tO !== this.drawnInCircle && (this.drawnInCircle = tO, this.map.toggleAttribute("data-in-circle", tO))
      }
      dispose() {
        var OO;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(TO), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (OO = this.flashAnimation) || void 0 === OO || OO.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(lO, uO), this.view = xO
      }
      Bh(OO) {
        this.view = OO, document.body.classList.toggle(lO, OO.shown), document.body.classList.toggle(uO, OO.shown && 0 !== OO.naughtyEndsAt), OO.shown && (this.clearFinishEnd(), document.body.classList.add(TO)), gO.l.Bh(iO, OO, !0)
      }
      scheduleEnd(OO) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.Bh({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(TO)
          }), 13e3)
        }), OO)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var OO;
        return "hunting" === (null === (OO = this.view.hint) || void 0 === OO ? void 0 : OO.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const OO = this.hintMsLeft();
        this.countdown.run(OO), this.targetGlow.run(OO, this.targetFadeMs()), this.circleFade.run(OO, this.targetFadeMs())
      }
      runRing(OO, yO) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(OO);
        const [EO, kO] = "Wrapping" === OO ? [DO, 0] : [0, DO], LO = [{
          strokeDashoffset: EO
        }, {
          strokeDashoffset: kO
        }], zO = this.ringFill.animate(LO, {
          duration: yO,
          fill: "forwards"
        });
        this.ringAnimation = zO, "Naughty" === OO && (zO.onfinish = () => {
          this.ringAnimation === zO && this.stopRing()
        })
      }
      startWrapRing(OO) {
        this.runRing("Wrapping", OO), this.onWrapStart()
      }
      endWrapRing(OO) {
        const yO = this.ring;
        if (null === yO || void 0 === yO || !yO.classList.contains("Wrapping")) return;
        var EO, kO;
        OO ? null === (EO = this.ringAnimation) || void 0 === EO || EO.finish() : null === (kO = this.ringAnimation) || void 0 === kO || kO.pause();
        yO.classList.toggle("Cancelled", !OO);
        const LO = yO.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: OO ? 1.6 : .8
        }], {
          duration: OO ? 350 : 300,
          easing: OO ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = LO, LO.onfinish = () => {
          this.ringEndAnimation === LO && this.stopRing()
        }
      }
      stopRing() {
        var OO, yO, EO;
        null === (OO = this.ringAnimation) || void 0 === OO || OO.cancel(), null === (yO = this.ringEndAnimation) || void 0 === yO || yO.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (EO = this.ring) || void 0 === EO || EO.classList.remove(...qO)
      }
    }

    function IO(OO, yO) {
      return 0 === OO || yO - OO > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? yO : Math.min(OO, yO)
    }
    var YO = EO(1265);
    const XO = "secretSantaControlsShown",
      aO = (0, LO.memo)((function(OO) {
        let {
          controller: yO
        } = OO;
        const {
          isTouchScreen: EO
        } = (0, BO.r)(["isTouchScreen"]), kO = (0, HO.x)(), {
          t: zO
        } = (0, hO.B)(), nO = (0, tO.k)(iO, yO.getView()).shown, gO = (0, VO.h)(), [wO] = (0, LO.useState)((() => {
          var OO;
          return null !== (OO = QO.i.getItem(XO)) && void 0 !== OO ? OO : 0
        })), [bO, DO] = (0, LO.useState)(wO >= 2), [UO, RO] = (0, LO.useState)(!1), KO = (0, LO.useRef)(!1), cO = EO && !kO, FO = !bO && UO && nO && !cO;
        return (0, LO.useEffect)((() => {
          if (!nO || UO || bO) return;
          const OO = setTimeout((() => {
            RO(!0)
          }), 16500);
          return () => {
            clearTimeout(OO)
          }
        }), [nO, UO, bO]), (0, LO.useEffect)((() => {
          !FO || gO || KO.current || (KO.current = !0, QO.i.setItem(XO, wO + 1))
        }), [FO, gO, wO]), (0, LO.useEffect)((() => {
          !bO && UO && nO && cO && (yO.tips.show("give"), QO.i.setItem(XO, wO + 1), DO(!0))
        }), [bO, UO, nO, cO, yO, wO]), (0, VO.i)(FO ? "secretSanta" : null, gO, (() => {
          DO(!0)
        })), FO ? (0, YO.jsxs)("div", {
          className: dO()("ControlsTutorialDiv", {
            Covered: gO
          }),
          children: [(0, YO.jsx)(VO.e, {}), (0, YO.jsx)(VO.c, {
            header: "Jump",
            noaAction: "jump"
          }), (0, YO.jsx)(VO.c, {
            header: zO("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), kO && (0, YO.jsx)(VO.c, {
            header: zO("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var CO = EO(74),
      PO = EO(1674),
      rO = EO(41353),
      WO = EO(5910);

    function AO() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const eO = (0, LO.memo)((function(OO) {
      let {
        controller: yO,
        aim: EO
      } = OO;
      const kO = (0, tO.k)(iO, yO.getView()).shown,
        {
          clientEscMenuOptions: zO
        } = (0, BO.r)(["clientEscMenuOptions"]),
        nO = zO.touchActionButtons ? rO.i.Context : rO.i.Primary,
        [dO, HO] = (0, LO.useState)(AO);
      return (0, tO.g)(WO.e, (() => {
        HO(AO())
      })), kO && null !== dO && void 0 !== dO && dO.isConnected ? (0, CO.createPortal)((0, YO.jsx)(SO, {
        aim: EO,
        slot: nO
      }, nO), dO) : null
    }));

    function SO(OO) {
      let {
        aim: yO,
        slot: EO
      } = OO;
      const {
        t: kO
      } = (0, hO.B)();
      return (0, YO.jsx)(rO.e, {
        ref: yO.bindKey,
        slot: EO,
        className: "SecretSantaGiveKey",
        label: kO("secretSantaHud:giveKey"),
        ...(0, rO.o)((OO => {
          OO && yO.press()
        })),
        children: (0, YO.jsx)(PO.c, {
          name: "gift"
        })
      })
    }
    var MO = EO(809);

    function Oy(OO, yO, EO) {
      const kO = EO[0] - OO[0],
        LO = EO[2] - OO[2],
        zO = Math.hypot(yO[0], yO[2]);
      let nO = OO[1];
      const dO = zO > 0 ? (kO * yO[0] + LO * yO[2]) / zO : 0;
      dO > 0 && (nO += yO[1] / zO * dO), nO = Math.max(EO[1], Math.min(EO[1] + 1.8, nO));
      const BO = [kO, nO - OO[1], LO],
        HO = Math.hypot(BO[0], BO[1], BO[2]),
        QO = Math.hypot(yO[0], yO[1], yO[2]);
      if (0 === HO || 0 === QO) return 0;
      const hO = (BO[0] * yO[0] + BO[1] * yO[1] + BO[2] * yO[2]) / (HO * QO);
      return 180 * Math.acos(Math.max(-1, Math.min(1, hO))) / Math.PI
    }
    const yy = [1, .82, .3],
      Ey = MO.i.Ot * MO.i.playerEyeToHeightRatio;
    class ky {
      constructor(OO, yO) {
        this.api = OO, this.give = yO, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = OO => {
          this.key = OO, this.shownCheckedAt = -1 / 0, OO || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(OO, yO, EO) {
        this.refreshShown();
        const kO = this.shown && yO && !EO ? this.nt(OO, yO) : null;
        this.setPicked(kO), null !== kO && this.drawRing(kO)
      }
      press() {
        const OO = performance.now();
        null === this.picked || OO - this.lastSentAt < 300 || (this.lastSentAt = OO, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const OO = performance.now();
        if (OO - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = OO;
          const yO = this.key;
          this.setShown(null !== yO && null !== yO.offsetParent && "visible" === getComputedStyle(yO).visibility)
        }
      }
      setShown(OO) {
        OO !== this.shown && (this.shown = OO, document.body.classList.toggle("SecretSantaGiveKeyOn", OO))
      }
      nt(OO, yO) {
        const {
          api: EO,
          drawn: kO,
          eye: LO
        } = this;
        return LO[0] = yO[0], LO[1] = yO[1] + Ey, LO[2] = yO[2], this.candidates.length = 0, EO.forEachEntity((zO => {
            if (EO.isLocalPlayer(zO) || !EO.isEntityInteractable(zO) || !EO.isEntityDrawn(zO) || !EO.readDrawnPosition(zO, kO)) return;
            const nO = Math.hypot(kO[0] - yO[0], kO[1] - yO[1], kO[2] - yO[2]);
            if (nO > 5 || Oy(LO, OO.cameraDirection, kO) > 90) return;
            const dO = this.feet[this.candidates.length] ??= [0, 0, 0];
            dO[0] = kO[0], dO[1] = kO[1], dO[2] = kO[2], this.candidates.push({
              id: zO,
              feet: dO,
              distance: nO
            })
          })),
          function(OO, yO, EO, kO) {
            var LO, zO;
            let nO = null,
              dO = 1 / 0;
            for (const BO of EO) {
              const EO = Oy(OO, yO, BO.feet);
              EO > 20 || (EO < dO || EO === dO && null !== nO && BO.distance < nO.distance) && kO(BO) && (nO = BO, dO = EO)
            }
            return null !== (LO = null === (zO = nO) || void 0 === zO ? void 0 : zO.id) && void 0 !== LO ? LO : null
          }(OO.cameraPosition, OO.cameraDirection, this.candidates, (OO => this.canSee(LO, OO.feet)))
      }
      canSee(OO, yO) {
        const {
          api: EO
        } = this, kO = yO[0] - OO[0], LO = yO[1] + 1.2 - OO[1], zO = yO[2] - OO[2], nO = Math.ceil(Math.hypot(kO, LO, zO) / .25);
        for (let dO = 1; dO < nO; dO++) {
          const yO = dO / nO;
          if (EO.isSolidToPlayerBlockId(EO.getBlockId(Math.floor(OO[0] + kO * yO), Math.floor(OO[1] + LO * yO), Math.floor(OO[2] + zO * yO)))) return !1
        }
        return !0
      }
      setPicked(OO) {
        var yO, EO;
        OO !== this.picked && (this.picked = OO, null === (yO = this.key) || void 0 === yO || null === (EO = yO.firstElementChild) || void 0 === EO || EO.classList.toggle("Lit", null !== OO), null === OO && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(OO) {
        const {
          anchor: yO
        } = this;
        if (!this.api.readDrawnPosition(OO, yO)) return;
        yO[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const OO = [],
            yO = [];
          for (let EO = 0; EO < 40; EO++) {
            const kO = EO / 40 * Math.PI * 2,
              [LO, zO] = [Math.cos(kO), Math.sin(kO)];
            OO.push(.48 * LO, 0, .48 * zO, .66 * LO, 0, .66 * zO);
            const [nO, dO] = [2 * EO, 2 * EO + 1], [BO, HO] = [(EO + 1) % 40 * 2, (EO + 1) % 40 * 2 + 1];
            yO.push(nO, dO, HO, nO, HO, BO, nO, HO, dO, nO, BO, HO)
          }
          return {
            positions: OO,
            indices: yO
          }
        }(), {
          rgb: yy,
          alpha: .9
        }, yO));
        const EO = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = EO, this.ringScale[2] = EO, this.api.setGameMesh(this.ring, {
          anchor: yO,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var Ly = EO(41363),
      zy = EO(38415),
      ny = EO(1280),
      dy = EO(1431),
      By = EO(41397);
    const Hy = (0, LO.memo)((function(OO) {
      let {
        controller: yO,
        naughtyEndsAt: EO
      } = OO;
      return (0, YO.jsxs)("div", {
        ref: yO.bindRing,
        className: "SecretSantaRing",
        children: [(0, YO.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, YO.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, YO.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: DO,
              strokeDashoffset: DO
            }
          })]
        }), EO > 0 && (0, YO.jsx)(Qy, {
          endsAt: EO
        })]
      })
    }));

    function Qy(OO) {
      let {
        endsAt: yO
      } = OO;
      const {
        t: EO
      } = (0, hO.B)(), kO = (0, By.j)(yO);
      return kO <= 0 ? null : (0, YO.jsxs)(dy.b, {
        level: 3,
        surface: "hud",
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, YO.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, YO.jsx)(PO.c, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", EO("secretSantaHud:naughty")]
        }), (0, YO.jsx)("span", {
          children: EO("secretSantaHud:naughtyWait", {
            seconds: kO
          })
        })]
      })
    }
    const hy = "user-magnifying-glass",
      Vy = "eyes",
      ty = "tree-christmas",
      gy = {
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

    function wy(OO) {
      return OO && gy[OO] || "snowflake"
    }
    const by = "SecretSantaDistrictBanner",
      Dy = {
        animationDuration: "2200ms"
      },
      Uy = (0, LO.memo)((function(OO) {
        let {
          controller: yO
        } = OO;
        const {
          t: EO
        } = (0, hO.B)(), kO = (0, tO.k)(cO, yO.district.getBanner()), [zO, nO] = (0, LO.useState)(null), BO = function(OO) {
          const [yO, EO] = (0, LO.useState)(-1);
          return (0, LO.useEffect)((() => {
            if (!OO) return;
            const {
              seq: yO,
              element: kO
            } = OO, LO = () => {
              const OO = null === kO.nextElementSibling;
              return OO && EO(yO), OO
            };
            if (LO() || !kO.parentElement) return;
            const zO = new MutationObserver((() => {
              LO() && zO.disconnect()
            }));
            return zO.observe(kO.parentElement, {
              childList: !0
            }), () => {
              zO.disconnect()
            }
          }), [OO]), yO
        }(zO);
        return kO && kO.seq !== BO ? (0, YO.jsxs)(dy.b, {
          level: 3,
          surface: "hud",
          className: dO()(by, `District-${kO.key}`),
          style: Dy,
          onAnimationEnd: OO => {
            OO.target === OO.currentTarget && nO({
              seq: kO.seq,
              element: OO.currentTarget
            })
          },
          children: [(0, YO.jsx)(dy.b, {
            as: "span",
            level: 2,
            className: "SecretSantaDistrictBannerIcon",
            children: (0, YO.jsx)(PO.c, {
              name: wy(kO.key)
            })
          }), EO(`secretSantaHud:district_${kO.key}`)]
        }, kO.seq) : null
      }));
    var Ry = EO(2498),
      Ky = EO(1409);
    const cy = "\x01",
      Fy = "\x02";

    function fy(OO) {
      let {
        scarf: yO,
        className: EO
      } = OO;
      const {
        t: kO
      } = (0, hO.B)();
      return (0, YO.jsxs)("span", {
        className: dO()("SecretSantaScarf", `Scarf-${yO}`, EO),
        children: [(0, YO.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), kO(`secretSantaHud:scarfName_${yO}`)]
      })
    }
    const Gy = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function Zy(OO) {
      let {
        hat: yO,
        className: EO
      } = OO;
      const {
        t: kO
      } = (0, hO.B)();
      return (0, YO.jsxs)("span", {
        className: dO()("SecretSantaHat", `Hat-${yO}`, EO),
        children: [(0, YO.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: Gy[yO],
          alt: "",
          draggable: !1
        }), kO(`secretSantaHud:hatName_${yO}`)]
      })
    }

    function vy(OO) {
      let {
        district: yO,
        className: EO
      } = OO;
      const {
        t: kO
      } = (0, hO.B)();
      return (0, YO.jsxs)("span", {
        className: dO()("SecretSantaDistrictName", void 0 !== yO && `District-${yO}`, EO),
        children: [(0, YO.jsx)(PO.c, {
          name: wy(yO)
        }), " ", void 0 !== yO ? kO(`secretSantaHud:district_${yO}`) : "?"]
      })
    }

    function Jy(OO) {
      let {
        scarf: yO,
        hat: EO
      } = OO;
      const {
        t: kO
      } = (0, hO.B)();
      return (0, YO.jsx)(YO.Fragment, {
        children: py(kO("secretSantaHud:lookName", {
          scarf: cy,
          hat: Fy
        }), (0, YO.jsx)(fy, {
          scarf: yO
        }), (0, YO.jsx)(Zy, {
          hat: EO
        }))
      })
    }

    function py(OO) {
      for (var yO = arguments.length, EO = new Array(yO > 1 ? yO - 1 : 0), kO = 1; kO < yO; kO++) EO[kO - 1] = arguments[kO];
      const zO = [];
      return OO.split(cy).forEach(((OO, yO) => {
        yO > 0 && zO.push(EO[0]), OO.split(Fy).forEach(((OO, yO) => {
          yO > 0 && zO.push(EO[1]), zO.push(OO)
        }))
      })), zO.map(((OO, yO) => (0, YO.jsx)(LO.Fragment, {
        children: OO
      }, yO)))
    }
    const my = {
        circle: {
          icon: hy,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: hy,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: ty,
          text: "secretSantaHud:targetLit"
        }
      },
      jy = (0, LO.memo)((function(OO) {
        var yO, EO, kO;
        let {
          controller: zO,
          market: nO,
          hint: BO,
          nextHintAt: HO,
          pulse: QO,
          rush: VO
        } = OO;
        const {
          t: tO
        } = (0, hO.B)(), gO = (0, Ry.k)("hiddenPlayerNames"), wO = null !== (yO = null === BO || void 0 === BO ? void 0 : BO.santaHintState) && void 0 !== yO ? yO : "none", bO = null !== (EO = null === BO || void 0 === BO ? void 0 : BO.santaHintTargetName) && void 0 !== EO ? EO : null, DO = null !== bO && (0, YO.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, Ky.h)(bO, gO)
        }), UO = "hunting" === wO && null !== BO, RO = UO && !0 === BO.santaHintTreeLit, KO = function(OO, yO) {
          const [EO, kO] = (0, LO.useState)(null);
          yO && (null === EO || void 0 === EO ? void 0 : EO.contract) !== OO && kO({
            contract: OO,
            until: performance.now() + 1e4
          });
          const zO = (null === EO || void 0 === EO ? void 0 : EO.contract) === OO ? EO.until : 0,
            nO = (0, By.j)(zO);
          0 !== zO && 0 === nO && kO({
            contract: OO,
            until: 0
          });
          return yO && nO > 0
        }(null !== (kO = null === BO || void 0 === BO ? void 0 : BO.santaHintContract) && void 0 !== kO ? kO : 0, UO && BO.santaHintCircleR > 0 && !RO && !VO), cO = UO && !0 === BO.santaHintCatchUp, FO = GO(BO, nO);
        let fO, ZO = `${wO}-${null!==bO&&void 0!==bO?bO:""}`;
        if ("noGiftee" === FO.kind) fO = tO("secretSantaHud:finding");
        else if ("lost" === FO.kind) fO = (0, YO.jsxs)(YO.Fragment, {
          children: [(0, YO.jsx)(PO.c, {
            name: "snowflake",
            className: "SecretSantaLostLineIcon"
          }), " ", py(tO("secretSantaHud:lostLine", {
            name: cy
          }), DO)]
        });
        else if ("look" === FO.kind) {
          var vO;
          ZO += `-scarf-${FO.scarf}-${null!==(vO=FO.hat)&&void 0!==vO?vO:""}`, fO = py(tO("secretSantaHud:lookingFor", {
            name: cy,
            clue: Fy
          }), DO, (0, YO.jsx)(oy, {
            scarf: FO.scarf,
            hat: FO.hat
          }))
        } else {
          const OO = "district" === FO.kind ? FO.district : void 0;
          ZO += `-district-${null!==OO&&void 0!==OO?OO:"?"}`, fO = py(tO("secretSantaHud:findIn", {
            name: cy,
            district: Fy
          }), DO, (0, YO.jsx)(vy, {
            district: OO,
            className: "SecretSantaClueChip"
          }))
        }
        const [JO, pO] = (0, LO.useState)({
          key: ZO,
          pulse: QO
        });
        JO.key !== ZO && pO({
          key: ZO,
          pulse: QO
        });
        const mO = JO.key === ZO && QO !== JO.pulse;
        return (0, YO.jsxs)(dy.b, {
          level: 3,
          surface: "hud",
          className: dO()("SecretSantaTarget", `State-${wO}`),
          children: [fO, "hunting" === wO && (0, YO.jsxs)(YO.Fragment, {
            children: [(0, YO.jsx)(sy, {
              controller: zO,
              nextHintAt: HO,
              note: RO ? "lit" : KO ? cO ? "catchUp" : "circle" : null
            }), mO && (0, YO.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, QO)]
          })]
        }, ZO)
      }));

    function sy(OO) {
      let {
        controller: yO,
        nextHintAt: EO,
        note: kO
      } = OO;
      const {
        t: zO
      } = (0, hO.B)(), nO = (0, By.j)(EO), [dO, BO] = (0, LO.useState)(null), [HO, QO] = (0, LO.useState)(null);
      (0, LO.useLayoutEffect)((() => {
        if (!dO) return;
        const OO = () => {
          const OO = dO.offsetWidth,
            yO = dO.offsetHeight;
          QO((EO => EO && EO.width === OO && EO.height === yO ? EO : {
            width: OO,
            height: yO
          }))
        };
        OO();
        const yO = new ResizeObserver(OO);
        return yO.observe(dO), () => {
          yO.disconnect()
        }
      }), [dO]);
      return (0, YO.jsxs)(YO.Fragment, {
        children: [(0, YO.jsx)("div", {
          ref: BO,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: HO && HO.width > 8 && HO.height > 8 && (0, YO.jsx)("svg", {
            viewBox: `0 0 ${HO.width} ${HO.height}`,
            children: (0, YO.jsx)("path", {
              ref: yO.bindCountdown,
              d: `M${HO.width/2} 2H${HO.width-2}V${HO.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === kO ? (0, YO.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, YO.jsx)(PO.c, {
            name: "arrows-rotate"
          }), " ", zO("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, nO)
          })]
        }) : (0, YO.jsx)(iy, {
          kind: kO
        }, kO)]
      })
    }

    function oy(OO) {
      let {
        scarf: yO,
        hat: EO
      } = OO;
      return (0, YO.jsxs)(YO.Fragment, {
        children: [(0, YO.jsx)(fy, {
          scarf: yO,
          className: "SecretSantaClueChip"
        }), null !== EO && (0, YO.jsxs)(YO.Fragment, {
          children: [(0, YO.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, YO.jsx)(Zy, {
            hat: EO,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function iy(OO) {
      let {
        kind: yO
      } = OO;
      const {
        t: EO
      } = (0, hO.B)(), {
        icon: kO,
        text: LO
      } = my[yO];
      return (0, YO.jsxs)("div", {
        className: dO()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${yO}`),
        children: [(0, YO.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, YO.jsx)(PO.c, {
            name: kO
          })
        }), " ", EO(LO)]
      })
    }
    const ly = "SecretSantaTip",
      Ty = (0, LO.memo)((function(OO) {
        let {
          controller: yO
        } = OO;
        const {
          t: EO
        } = (0, hO.B)(), kO = (0, tO.k)(pO, yO.tips.getShown());
        return kO ? (0, YO.jsxs)(dy.b, {
          level: 3,
          surface: "panel",
          className: dO()(ly, {
            Naughty: "naughty" === kO.tip
          }),
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, YO.jsx)(dy.b, {
            as: "span",
            level: 2,
            className: "SecretSantaTipIcon",
            children: (0, YO.jsx)(PO.c, {
              name: ZO[kO.tip]
            })
          }), (0, YO.jsx)("span", {
            className: "SecretSantaTipText",
            children: "naughty" === kO.tip ? (0, YO.jsxs)(YO.Fragment, {
              children: [(0, YO.jsx)("span", {
                className: "SecretSantaTipTitle",
                children: EO("secretSantaHud:naughty")
              }), (0, YO.jsx)("span", {
                className: "SecretSantaTipLine",
                children: (0, YO.jsx)(uy, {
                  clue: kO.clue
                })
              }), (0, YO.jsx)("span", {
                className: "SecretSantaTipRule",
                children: EO("secretSantaHud:naughtyRule")
              })]
            }) : (0, YO.jsxs)(YO.Fragment, {
              children: [(0, YO.jsxs)("span", {
                className: "SecretSantaTipTitle",
                children: [(0, YO.jsx)(PO.c, {
                  name: "lightbulb"
                }), " ", EO("secretSantaHud:tipTitle")]
              }), (0, YO.jsx)("span", {
                className: "SecretSantaTipLine",
                children: EO(`secretSantaHud:tip_${kO.tip}`)
              })]
            })
          })]
        }, kO.id) : null
      }));

    function uy(OO) {
      let {
        clue: yO
      } = OO;
      const {
        t: EO
      } = (0, hO.B)();
      switch (yO.kind) {
        case "look":
          return (0, YO.jsx)(YO.Fragment, {
            children: py(EO("secretSantaHud:naughtyLook", {
              clue: cy
            }), null === yO.hat ? (0, YO.jsx)(fy, {
              scarf: yO.scarf
            }) : (0, YO.jsx)(Jy, {
              scarf: yO.scarf,
              hat: yO.hat
            }))
          });
        case "district":
          return (0, YO.jsx)(YO.Fragment, {
            children: py(EO("secretSantaHud:naughtyDistrict", {
              district: cy
            }), (0, YO.jsx)(vy, {
              district: yO.district
            }))
          });
        case "hunting":
          return (0, YO.jsx)(YO.Fragment, {
            children: EO("secretSantaHud:naughtyHunting")
          });
        case "lost":
          return (0, YO.jsx)(YO.Fragment, {
            children: EO("secretSantaHud:naughtyLost")
          });
        case "noGiftee":
          return (0, YO.jsx)(YO.Fragment, {
            children: EO("secretSantaHud:naughtyNoGiftee")
          });
        default:
          return yO
      }
    }
    var qy = EO(2400);
    const xy = "SecretSantaNextStep",
      Ny = (0, LO.memo)((function(OO) {
        let {
          controller: yO
        } = OO;
        const {
          status: EO,
          hint: kO,
          market: LO,
          bells: zO
        } = (0, tO.k)(iO, yO.getView()), nO = function(OO, yO, EO, kO) {
          if (!0 !== (null === OO || void 0 === OO ? void 0 : OO.santaStatusFirstMatch)) return null;
          if (0 !== kO) return {
            kind: "santaClose"
          };
          if ("lost" === (null === yO || void 0 === yO ? void 0 : yO.santaHintState)) return {
            kind: "lost"
          };
          if (!yO || "hunting" !== yO.santaHintState || null === yO.santaHintTargetName) return {
            kind: "blend"
          };
          if (null !== yO.santaHintScarf) return {
            kind: "look",
            scarf: yO.santaHintScarf
          };
          const LO = null === EO || void 0 === EO ? void 0 : EO.santaMarketDistricts[yO.santaHintDistrict];
          return LO ? {
            kind: "district",
            district: LO
          } : {
            kind: "blend"
          }
        }(EO, kO, LO, zO);
        return nO ? (0, YO.jsxs)(dy.b, {
          level: 3,
          surface: "hud",
          className: dO()(xy, {
            Danger: "santaClose" === nO.kind
          }),
          children: [(0, YO.jsx)(PO.c, {
            name: "santaClose" === nO.kind ? "bells" : "arrow-right",
            className: "SecretSantaNextStepIcon",
            "aria-hidden": "true"
          }), (0, YO.jsx)("span", {
            className: "SecretSantaNextStepText",
            children: (0, YO.jsx)(Iy, {
              step: nO
            })
          })]
        }) : null
      }));

    function Iy(OO) {
      let {
        step: yO
      } = OO;
      const {
        t: EO
      } = (0, hO.B)(), {
        isTouchScreen: kO
      } = (0, BO.r)(["isTouchScreen"]), LO = (0, HO.x)();
      switch (yO.kind) {
        case "santaClose":
          return (0, YO.jsx)(YO.Fragment, {
            children: EO("secretSantaHud:stepSantaClose", {
              points: 100
            })
          });
        case "lost":
          return (0, YO.jsx)(YO.Fragment, {
            children: EO("secretSantaHud:stepLost")
          });
        case "district":
          return (0, YO.jsx)(YO.Fragment, {
            children: py(EO("secretSantaHud:stepDistrict", {
              district: cy
            }), (0, YO.jsxs)("span", {
              className: dO()("SecretSantaDistrictName", `District-${yO.district}`),
              children: [(0, YO.jsx)(PO.c, {
                name: wy(yO.district)
              }), " ", EO(`secretSantaHud:district_${yO.district}`)]
            }))
          });
        case "look":
          return kO && !LO ? (0, YO.jsx)(YO.Fragment, {
            children: py(EO("secretSantaHud:stepLookTouch", {
              clue: cy,
              give: EO("secretSantaHud:giveKey")
            }), (0, YO.jsx)(fy, {
              scarf: yO.scarf
            }))
          }) : (0, YO.jsx)(YO.Fragment, {
            children: py(EO("secretSantaHud:stepLookKey", {
              clue: cy,
              key: Fy
            }), (0, YO.jsx)(fy, {
              scarf: yO.scarf
            }), (0, YO.jsx)(qy.c, {
              noaAction: "alt-fire",
              className: "SecretSantaNextStepKey"
            }))
          });
        case "blend":
          return (0, YO.jsx)(YO.Fragment, {
            children: EO("secretSantaHud:stepBlend")
          });
        default:
          return yO
      }
    }
    const Yy = "SecretSantaRushBanner",
      Xy = {
        animationDuration: "4500ms"
      },
      ay = (0, LO.memo)((function(OO) {
        let {
          shownAt: yO
        } = OO;
        const {
          t: EO
        } = (0, hO.B)(), kO = (0, By.j)(0 === yO ? 0 : yO + 4500);
        return 0 === yO || 0 === kO ? null : (0, YO.jsxs)(dy.b, {
          level: 3,
          className: Yy,
          style: Xy,
          children: [(0, YO.jsx)(dy.b, {
            as: "span",
            level: 2,
            className: "SecretSantaRushIcon",
            children: (0, YO.jsx)(PO.c, {
              name: "bells"
            })
          }), (0, YO.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, YO.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: EO("secretSantaHud:rushTitle")
            }), (0, YO.jsx)("span", {
              className: "SecretSantaRushLine",
              children: EO("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function Cy(OO) {
      let {
        litAt: yO,
        hunters: EO
      } = OO;
      const {
        t: kO
      } = (0, hO.B)(), LO = (0, By.j)(yO);
      return (0, YO.jsxs)("span", {
        className: dO()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: LO <= 0
        }),
        children: [(0, YO.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, YO.jsx)(PO.c, {
            name: ty
          })
        }), " ", LO > 0 ? kO("secretSantaHud:treeLightsOn", {
          seconds: LO
        }) : kO(EO > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function Py(OO) {
      let {
        on: yO
      } = OO;
      return (0, YO.jsx)("span", {
        className: dO()("SecretSantaTreeLightString", {
          On: yO
        }),
        "aria-hidden": "true"
      })
    }
    const ry = (0, LO.memo)((function(OO) {
      var yO, EO;
      let {
        controller: LO,
        market: zO,
        hint: nO,
        pulse: BO,
        treeLightsOn: HO,
        santaDistricts: QO
      } = OO;
      const {
        t: VO
      } = (0, hO.B)(), tO = null !== (yO = null === nO || void 0 === nO ? void 0 : nO.santaHintState) && void 0 !== yO ? yO : "none", gO = "hunting" === tO && nO ? nO.santaHintDistrict : -1, wO = null !== (EO = null === zO || void 0 === zO ? void 0 : zO.santaMarketDistricts) && void 0 !== EO ? EO : kO, bO = "hunting" === tO && zO && nO ? function(OO, yO) {
        const {
          santaHintCircleX: EO,
          santaHintCircleZ: kO,
          santaHintCircleR: LO,
          santaHintContract: zO
        } = yO;
        if (null === EO || null === kO || LO <= 0) return null;
        const [nO, dO] = UO(OO, EO, kO), BO = 200 * LO / OO.santaMarketSize, HO = Ay(nO), QO = Math.sqrt(Math.max(0, (BO / 2) ** 2 - (HO - nO) ** 2)), hO = Ay(dO - QO >= 9 ? dO - QO : dO + QO);
        return {
          left: nO,
          top: dO,
          size: BO,
          contract: zO,
          badgeLeft: HO,
          badgeTop: hO
        }
      }(zO, nO) : null;
      return (0, YO.jsxs)(dy.b, {
        level: 3,
        ref: LO.bindMap,
        className: dO()("SecretSantaMinimap", `State-${tO}`, {
          WithCircle: null !== bO
        }),
        children: [(0, YO.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, YO.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: wO.map(((OO, yO) => (0, YO.jsxs)("div", {
            className: dO()("SecretSantaDistrict", `District-${OO}`, {
              Target: yO === gO
            }),
            "data-district": yO,
            children: [(0, YO.jsx)(dy.b, {
              as: "span",
              level: 2,
              className: "SecretSantaDistrictIcon",
              children: (0, YO.jsx)(PO.c, {
                name: wy(OO)
              })
            }), (0, YO.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: VO(`secretSantaHud:district_${OO}`)
            }), "greatTree" === OO && (0, YO.jsx)(Py, {
              on: HO
            })]
          }, OO)))
        }), gO >= 0 && (0, YO.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: Wy(gO),
          children: [(0, YO.jsx)("div", {
            ref: LO.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, YO.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, BO)]
        }), QO.map((OO => (0, YO.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: Wy(OO),
          "aria-label": VO("secretSantaHud:santaArea"),
          children: (0, YO.jsx)(dy.b, {
            as: "span",
            level: 2,
            className: "SecretSantaSantaBadge",
            children: (0, YO.jsx)(PO.c, {
              name: Vy
            })
          })
        }, OO))), bO && (0, YO.jsxs)("div", {
          ref: LO.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, YO.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${bO.left}%`,
              top: `${bO.top}%`,
              width: `${bO.size}%`,
              height: `${bO.size}%`
            }
          }, bO.contract), (0, YO.jsx)(dy.b, {
            as: "span",
            level: 2,
            className: "SecretSantaCircleBadge",
            style: {
              left: `${bO.badgeLeft}%`,
              top: `${bO.badgeTop}%`
            },
            children: (0, YO.jsx)(PO.c, {
              name: hy
            })
          }, `badge-${bO.contract}`)]
        }), (0, YO.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, YO.jsx)("div", {
            ref: LO.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, YO.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, YO.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, YO.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, YO.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === tO && (0, YO.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, YO.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, YO.jsx)(PO.c, {
              name: "snowflake"
            })
          }), (0, YO.jsx)("span", {
            className: "SmallTextBold",
            children: VO("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function Wy(OO) {
      const [yO, EO] = RO(OO);
      return {
        left: `${yO}%`,
        top: `${EO}%`
      }
    }

    function Ay(OO) {
      return Math.min(91, Math.max(9, OO))
    }

    function ey(OO) {
      let {
        bells: yO
      } = OO;
      return (0, YO.jsx)("div", {
        className: dO()("SecretSantaFrost", `Bells-${yO}`),
        "aria-hidden": "true",
        children: (0, YO.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function Sy(OO) {
      let {
        bells: yO
      } = OO;
      const {
        t: EO
      } = (0, hO.B)();
      return (0, YO.jsxs)("span", {
        className: dO()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${yO}`),
        children: [(0, YO.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, YO.jsx)(PO.c, {
            name: "bell"
          })
        }), " ", EO(2 === yO ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const My = [],
      OE = [by, Yy, ly, xy];

    function yE(OO) {
      var yO, EO;
      let {
        controller: kO
      } = OO;
      const LO = (0, tO.k)(iO, kO.getView());
      return (0, YO.jsxs)(YO.Fragment, {
        children: [LO.shown && (0, YO.jsx)(ey, {
          bells: LO.bells
        }), (0, YO.jsx)("div", {
          ref: kO.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, YO.jsx)(Hy, {
          controller: kO,
          naughtyEndsAt: LO.naughtyEndsAt
        }), LO.shown && (0, YO.jsxs)(YO.Fragment, {
          children: [(0, YO.jsx)(dE, {
            controller: kO,
            status: LO.status,
            endsAt: LO.endsAt,
            bells: LO.bells,
            treeLitAt: LO.treeLitAt,
            rush: LO.rush,
            rushBannerAt: LO.rushBannerAt
          }), (0, YO.jsx)(EE, {
            controller: kO,
            market: LO.market,
            hint: LO.hint,
            pulse: LO.pulse,
            treeLightsOn: 0 !== LO.treeLitAt,
            rush: LO.rush,
            santaDistricts: null !== (yO = null === (EO = LO.status) || void 0 === EO ? void 0 : EO.santaStatusSantaDistricts) && void 0 !== yO ? yO : My
          }), (0, YO.jsx)(Ly.d, {
            children: (0, YO.jsx)(jy, {
              controller: kO,
              market: LO.market,
              hint: LO.hint,
              nextHintAt: LO.nextHintAt,
              pulse: LO.pulse,
              rush: LO.rush
            })
          })]
        })]
      })
    }

    function EE(OO) {
      let {
        controller: yO,
        market: EO,
        hint: kO,
        pulse: zO,
        treeLightsOn: nO,
        rush: BO,
        santaDistricts: HO
      } = OO;
      const {
        t: QO
      } = (0, hO.B)(), [VO, tO] = (0, LO.useState)(null);
      (0, WO.t)(VO, kE);
      const gO = BO ? HO : My;
      return (0, YO.jsx)("div", {
        ref: tO,
        className: dO()("SecretSantaMapPanel", {
          WithLegendRoom: BO
        }),
        children: (0, YO.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, YO.jsx)(ry, {
            controller: yO,
            market: EO,
            hint: kO,
            pulse: zO,
            treeLightsOn: nO,
            santaDistricts: gO
          }), BO && (0, YO.jsxs)(dy.b, {
            level: 3,
            surface: "hud",
            className: dO()("SecretSantaMapLegend", {
              Empty: 0 === gO.length
            }),
            children: [(0, YO.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, YO.jsx)(PO.c, {
                name: Vy
              })
            }), (0, YO.jsx)("span", {
              children: QO("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function kE(OO) {
      const yO = () => {
        const yO = OO.getBoundingClientRect();
        let EO = 0;
        for (const OO of nE()) OO.left < yO.right && OO.right > yO.left && (EO = Math.max(EO, OO.bottom));
        const kO = (0, WO.o)(yO.left, yO.right, EO);
        LE(OO, "--ss-map-top", EO + 6), LE(OO, "--ss-map-bottom", null === kO ? null : (0, WO.j)(OO) - kO + 6)
      };
      yO();
      const EO = zE(yO);
      return {
        layout: yO,
        clear: () => {
          EO(), OO.style.removeProperty("--ss-map-top"), OO.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function LE(OO, yO, EO) {
      const kO = null === EO ? "" : `${Math.ceil(EO)}px`;
      OO.style.getPropertyValue(yO) !== kO && OO.style.setProperty(yO, kO)
    }

    function zE(OO) {
      const yO = document.querySelector(`.${zy.s}`),
        EO = new ResizeObserver(OO);
      for (const zO of [document.querySelector(`.${zy.r}`), yO]) zO && EO.observe(zO);
      const kO = new MutationObserver(OO),
        LO = null === yO || void 0 === yO ? void 0 : yO.querySelector(".TopRightElementsRight");
      return LO && kO.observe(LO, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        EO.disconnect(), kO.disconnect()
      }
    }

    function nE() {
      const OO = `.${zy.s}`,
        yO = document.querySelectorAll(`.${zy.r}, ${OO} .TopRightIcon, ${OO} .CondensedSocialBarInner`);
      return Array.from(yO, (OO => OO.getBoundingClientRect())).filter((OO => OO.width > 0 && OO.height > 0))
    }
    const dE = (0, LO.memo)((function(OO) {
      let {
        controller: yO,
        status: EO,
        endsAt: kO,
        bells: zO,
        treeLitAt: nO,
        rush: dO,
        rushBannerAt: BO
      } = OO;
      const {
        t: HO
      } = (0, hO.B)(), [QO, VO] = (0, LO.useState)(null);
      return function(OO) {
        (0, LO.useLayoutEffect)((() => {
          if (!OO) return;
          const yO = document.documentElement;
          let EO = 0,
            kO = window.innerWidth;
          const LO = () => {
              OO.style.removeProperty("top");
              const kO = nE(),
                LO = Array.from(OO.children).filter((OO => OO instanceof HTMLElement && !OE.some((yO => OO.classList.contains(yO))))),
                zO = OO.getBoundingClientRect(),
                nO = OO => {
                  const yO = zO.left + OO.offsetLeft,
                    EO = zO.top + OO.offsetTop;
                  return {
                    left: yO,
                    right: yO + OO.offsetWidth,
                    top: EO,
                    bottom: EO + OO.offsetHeight
                  }
                },
                dO = LO.map(nO);
              let BO = 0;
              for (let OO = 0; OO < kO.length; OO++) {
                let OO = BO;
                for (const yO of dO)
                  for (const EO of kO) {
                    yO.left < EO.right + zy.n && yO.right > EO.left - zy.n && yO.top + BO < EO.bottom + 4 && yO.bottom + BO > EO.top && (OO = Math.max(OO, Math.ceil(EO.bottom + 4 - yO.top)))
                  }
                if (OO === BO) break;
                BO = OO
              }
              BO > 0 && (OO.style.top = `${OO.getBoundingClientRect().top+BO}px`);
              const HO = OO.querySelector(`:scope > .${xy}`),
                QO = Math.max(0, ...[...dO, ...HO ? [nO(HO)] : []].map((OO => OO.bottom - zO.top)));
              (0, ny.j)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (EO = Math.max(EO, Math.ceil(OO.getBoundingClientRect().top + QO)), yO.style.setProperty("--ss-top-bar-bottom", `${EO}px`))
            },
            zO = () => {
              window.innerWidth !== kO && (kO = window.innerWidth, EO = 0), LO()
            };
          LO();
          const nO = new ResizeObserver(LO);
          nO.observe(OO);
          const dO = zE(LO),
            BO = new MutationObserver((OO => {
              OO.some((OO => {
                const yO = OO.target instanceof Element ? OO.target : OO.target.parentElement;
                return !(null !== yO && void 0 !== yO && yO.closest(".SecretSantaClock"))
              })) && LO()
            }));
          BO.observe(OO, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const HO = new MutationObserver((OO => {
              OO.some((OO => OO.target instanceof Element && OO.target.classList.contains("Chat"))) && LO()
            })),
            QO = document.querySelector(".TopLeftElements");
          return QO && HO.observe(QO, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", zO), () => {
            nO.disconnect(), dO(), BO.disconnect(), HO.disconnect(), window.removeEventListener("resize", zO), yO.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [OO])
      }(QO), (0, YO.jsxs)("div", {
        ref: VO,
        className: "SecretSantaTop",
        children: [(0, YO.jsxs)(dy.b, {
          level: 3,
          surface: "hud",
          className: "SecretSantaTopBar",
          children: [(0, YO.jsx)(BE, {
            endsAt: kO,
            rush: dO
          }), EO && (0, YO.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, YO.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, YO.jsx)(PO.c, {
                name: "star"
              }), " ", EO.santaStatusPoints]
            }, EO.santaStatusPoints), (0, YO.jsx)("span", {
              className: "SecretSantaRank",
              children: HO("secretSantaHud:rank", {
                rank: EO.santaStatusRank,
                players: EO.santaStatusPlayers
              })
            })]
          })]
        }), EO && (0, YO.jsx)(HE, {
          status: EO,
          bells: zO,
          treeLitAt: nO
        }), (0, YO.jsx)(Ny, {
          controller: yO
        }), (0, YO.jsx)(Uy, {
          controller: yO
        }), (0, YO.jsx)(ay, {
          shownAt: BO
        }), (0, YO.jsx)(Ty, {
          controller: yO
        })]
      })
    }));

    function BE(OO) {
      let {
        endsAt: yO,
        rush: EO
      } = OO;
      const kO = (0, By.j)(yO);
      return 0 === yO ? (0, YO.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, YO.jsxs)("span", {
        className: dO()("SecretSantaClock", {
          Rush: EO,
          Urgent: kO <= 30
        }),
        children: [(0, YO.jsx)(PO.c, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, YO.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, By.e)(kO)
        }, EO ? kO : void 0)]
      })
    }
    const HE = (0, LO.memo)((function(OO) {
      let {
        status: yO,
        bells: EO,
        treeLitAt: kO
      } = OO;
      const {
        t: LO
      } = (0, hO.B)(), zO = Math.min(2, Math.max(0, yO.santaStatusHunters)), nO = yO.santaStatusScarf, dO = (0, YO.jsx)(Jy, {
        scarf: nO,
        hat: yO.santaStatusHat
      });
      let BO = (0, YO.jsx)("span", {
        children: py(LO("secretSantaHud:youWearLook", {
          look: cy
        }), dO)
      });
      if (yO.santaStatusKnown) {
        const OO = yO.santaStatusHatKnown ? py(LO("secretSantaHud:spottedLook", {
          look: cy
        }), dO) : py(LO("secretSantaHud:spottedScarf", {
          scarf: cy
        }), (0, YO.jsx)(fy, {
          scarf: nO
        }));
        BO = (0, YO.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, YO.jsx)(PO.c, {
            name: "eye"
          }), " ", OO]
        })
      }
      let HO = null;
      return 0 !== kO ? HO = (0, YO.jsx)(Cy, {
        litAt: kO,
        hunters: zO
      }) : 0 !== EO ? HO = (0, YO.jsx)(Sy, {
        bells: EO
      }) : zO > 0 && (HO = (0, YO.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, YO.jsx)(PO.c, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", LO(1 === zO ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, YO.jsxs)(dy.b, {
        level: 3,
        surface: "hud",
        className: "SecretSantaYouTab",
        children: [HO, BO]
      }, zO)
    }));
    var QE = EO(3784);
    const hE = [226, 36, 52],
      VE = [246, 250, 255],
      tE = [168, 214, 255],
      gE = [24, 24, 28],
      wE = [44, 44, 50],
      bE = [112, 112, 122],
      DE = [255, 112, 36];

    function UE(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [OO[0], OO[1], OO[2], EO],
        maxColor: [yO[0], yO[1], yO[2], EO]
      }, {
        timeFraction: 1,
        minColor: [OO[0], OO[1], OO[2], 0],
        maxColor: [yO[0], yO[1], yO[2], 0]
      }]
    }

    function RE(OO, yO, EO) {
      let [kO, LO, zO] = OO;
      return {
        pos1: [kO - yO, LO, zO - yO],
        pos2: [kO + yO, LO + EO, zO + yO]
      }
    }

    function KE(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const EO = .45 * yO;
      return [{
        texture: "square_particle",
        ...RE(OO, EO, 1.4 * yO),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * yO,
        maxSize: .34 * yO,
        manualEmitCount: Math.round(26 * yO),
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
        colorGradients: UE(wE, bE, .95),
        hideDist: 48,
        blendMode: QE.f.Standard
      }, {
        texture: "square_particle",
        ...RE(OO, .6 * EO, 1.2 * yO),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * yO),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [gE[0], gE[1], gE[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [gE[0], gE[1], gE[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: QE.f.Standard
      }, {
        texture: "glint",
        ...RE(OO, .7 * EO, 1.2 * yO),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * yO),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: UE(DE, hE),
        hideDist: 48,
        blendMode: QE.f.Add
      }]
    }

    function cE(OO, yO) {
      return {
        texture: "glint",
        ...RE(OO, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: yO,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: UE(VE, tE),
        hideDist: 16,
        blendMode: QE.f.Add
      }
    }
    var FE = EO(92);
    const fE = "harp_pling",
      GE = "cloth1",
      ZE = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      vE = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      JE = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      pE = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      mE = "keysJingle",
      jE = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      sE = [.6, 1.35],
      oE = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function iE(OO, yO) {
      return 1 === yO ? OO : {
        ...OO,
        manualEmitCount: Math.max(1, Math.round(OO.manualEmitCount * yO))
      }
    }
    class lE {
      constructor(OO, yO) {
        this.api = OO, this.localPlayerId = yO, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, FE.isMobile)() ? .6 : 1, OO.preloadSounds([fE, mE, GE])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(OO) {
        const yO = this.hint;
        this.hint = OO, "none" !== OO.santaHintState && (yO && yO.santaHintContract === OO.santaHintContract ? null === yO.santaHintScarf && null !== OO.santaHintScarf ? this.play(vE) : null === yO.santaHintHat && null !== OO.santaHintHat && this.play(JE) : this.play(ZE))
      }
      receiveStatus(OO) {
        (OO.santaStatusKnown && !this.spotted || OO.santaStatusHatKnown && !this.hatSpotted) && this.play(pE), this.spotted = OO.santaStatusKnown, this.hatSpotted = OO.santaStatusHatKnown;
        const yO = !0 === OO.santaStatusRush;
        if (yO !== this.rush) {
          if (this.rush = yO, yO) {
            const [OO, yO] = sE;
            this.api.playSound(this.localPlayerId, mE, OO, yO), this.play(oE)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, GE, .5, 1.2)
      }
      setBells(OO) {
        this.bells = OO;
        const yO = jE[OO],
          [EO, kO] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((OO, LO) => {
          var zO;
          const [nO, dO] = null !== (zO = yO[LO]) && void 0 !== zO ? zO : [0, 1], BO = Math.min(1, nO * EO), HO = dO * kO;
          var QO;
          (0 === BO && OO.target > 0 && OO.sound && this.stopLater(OO), OO.target = BO, BO > 0 && HO !== OO.rate) && (OO.rate = HO, null === (QO = OO.sound) || void 0 === QO || QO.rate(HO))
        }))
      }
      receiveFx(OO) {
        let {
          santaFxKind: yO,
          santaFxAt: EO
        } = OO;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === yO) EO && this.burst(KE(EO));
          else if ("toTunnel" === yO) this.later(300, (() => {
          const [OO, yO, EO] = this.ahead();
          this.burst([cE([OO, yO - 1, EO], 36)])
        }));
        else {
          const [OO, yO, EO] = this.ahead();
          this.burst(KE([OO, yO - .6, EO], .8))
        }
      }
      frame(OO) {
        const {
          cameraPosition: yO,
          cameraDirection: EO
        } = OO;
        this.camera[0] = yO[0], this.camera[1] = yO[1], this.camera[2] = yO[2], this.look[0] = EO[0], this.look[1] = EO[1], this.look[2] = EO[2];
        const kO = performance.now(),
          LO = Math.min(.1, (kO - (this.lastFrameAt || kO)) / 1e3);
        this.lastFrameAt = kO;
        for (const nO of this.layers) {
          if (0 === nO.volume && 0 === nO.target && !nO.sound) continue;
          nO.target > 0 && !nO.sound && (nO.sound = this.api.playSound(this.localPlayerId, mE, 0, nO.rate, void 0, !0));
          const OO = (nO.target > nO.volume ? 3 : 1.2) * LO;
          var zO;
          if (nO.volume = nO.target > nO.volume ? Math.min(nO.target, nO.volume + OO) : Math.max(nO.target, nO.volume - OO), nO.volume <= 0 && 0 === nO.target) this.silence(nO);
          else null === (zO = nO.sound) || void 0 === zO || zO.setRelativeVolume(nO.volume)
        }
      }
      dispose() {
        for (const OO of this.timers) window.clearTimeout(OO);
        this.timers.clear();
        for (const OO of this.layers) OO.target = 0, this.silence(OO)
      }
      silence(OO) {
        var yO;
        null === (yO = OO.sound) || void 0 === yO || yO.stop(), OO.sound = null, OO.volume = 0
      }
      stopLater(OO) {
        const yO = OO.sound,
          EO = window.setTimeout((() => {
            this.timers.delete(EO), OO.sound === yO && 0 === OO.target && this.silence(OO)
          }), OO.volume / 1.2 * 1e3 + 150);
        this.timers.add(EO)
      }
      ahead() {
        const [OO, yO, EO] = this.camera, [kO, LO, zO] = this.look;
        return [OO + 1.8 * kO, yO + 1.8 * LO - .35, EO + 1.8 * zO]
      }
      later(OO, yO) {
        const EO = window.setTimeout((() => {
          this.timers.delete(EO), yO()
        }), OO);
        this.timers.add(EO)
      }
      play(OO) {
        for (const [yO, EO, kO] of OO) 0 === yO ? this.api.playSound(this.localPlayerId, fE, EO, kO) : this.later(yO, (() => {
          this.api.playSound(this.localPlayerId, fE, EO, kO)
        }))
      }
      burst(OO) {
        for (const yO of OO) this.api.playParticleEffect(iE(yO, this.particleShare))
      }
    }
    class TE {
      constructor(OO) {
        this.api = OO, this.wait = null
      }
      Th(OO) {
        const yO = performance.now();
        this.wait = {
          min: OO.santaFlyoverMin,
          max: OO.santaFlyoverMax,
          start: OO.santaFlyoverStart,
          until: yO + OO.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: yO
        }
      }
      frame(OO) {
        const yO = this.wait;
        if (!yO) return;
        const EO = performance.now(),
          kO = EO - yO.lastFrameAt;
        yO.lastFrameAt = EO, EO > yO.until ? this.wait = null : null !== yO.loadedAt ? (yO.settledFrames = kO <= 60 ? yO.settledFrames + 1 : 0, yO.settledFrames >= 6 && EO - yO.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : OO && this.isLoaded(yO, OO) && (yO.loadedAt = EO)
      }
      isLoaded(OO, yO) {
        let {
          min: EO,
          max: kO,
          start: LO
        } = OO;
        if (yO[0] < EO[0] || yO[0] > kO[0] || yO[2] < EO[2] || yO[2] > kO[2]) return !1;
        const zO = MO.i.Zh,
          nO = OO => OO.map((OO => Math.floor(OO / zO))),
          dO = [nO(yO), nO(LO)],
          [BO, HO] = [nO(EO), nO(kO)];
        for (let QO = BO[0]; QO <= HO[0]; QO++)
          for (let OO = BO[1]; OO <= HO[1]; OO++)
            for (let yO = BO[2]; yO <= HO[2]; yO++) {
              if (dO.some((EO => {
                  let [kO, LO, zO] = EO;
                  return (QO - kO) ** 2 + (OO - LO) ** 2 + (yO - zO) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(QO * zO, OO * zO, yO * zO)) return !1
            }
        return !0
      }
    }
    var uE = EO(1478);
    class qE {
      constructor(OO) {
        this.api = OO, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.Dh()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.Dh()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.Dh()
      }
      resend() {
        this.sent = null, this.Dh()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      Dh() {
        var OO, yO, EO;
        const kO = (0, uE.T)().gameRender(),
          LO = null !== (OO = null === kO || void 0 === kO ? void 0 : kO.backing) && void 0 !== OO ? OO : null === kO || void 0 === kO ? void 0 : kO.canvas,
          zO = null !== (yO = null === LO || void 0 === LO ? void 0 : LO.width) && void 0 !== yO ? yO : 0,
          nO = null !== (EO = null === LO || void 0 === LO ? void 0 : LO.height) && void 0 !== EO ? EO : 0;
        if (zO <= 0 || nO <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const dO = window.innerWidth / window.innerHeight,
          BO = function(OO, yO) {
            const EO = Math.max(OO, yO);
            return EO < 1400 ? Math.pow(1400 / EO, .45) : 1
          }(zO, nO),
          HO = this.sent;
        if (HO && Math.abs(dO / HO.aspect - 1) < .02 && Math.abs(BO / HO.tagScale - 1) < .02) return;
        this.sent = {
          aspect: dO,
          tagScale: BO
        };
        const QO = {
          santaViewAspect: dO,
          santaTagScale: BO
        };
        this.api.sendMessageToServer("secretSantaView", QO)
      }
    }
    var xE = EO(65646),
      NE = EO(65648),
      IE = EO(41225);
    const YE = [{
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
      XE = (0, LO.memo)((function() {
        const {
          t: OO
        } = (0, hO.B)();
        return (0, YO.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [YE.map((yO => {
            let {
              icon: EO,
              title: kO,
              line: LO,
              points: zO
            } = yO;
            return (0, YO.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, YO.jsx)(dy.b, {
                as: "span",
                level: 2,
                className: "SecretSantaIntroBadge",
                children: (0, YO.jsx)(PO.c, {
                  name: EO
                })
              }), (0, YO.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, YO.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: OO(kO)
                }), (0, YO.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: OO(LO, {
                    points: zO
                  })
                })]
              })]
            }, kO)
          })), (0, YO.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, YO.jsx)(PO.c, {
              name: "coins",
              fixedWidth: !0
            }), (0, YO.jsx)("span", {
              children: OO("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      aE = "secretSantaIntroShown";
    class CE {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = OO => {
          this.element = OO, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(OO) {
        this.armedUntil = performance.now() + OO + 3e3
      }
      close() {
        const OO = performance.now();
        this.closable(OO) && this.fadeOut(OO, 1)
      }
      frame(OO) {
        const yO = performance.now(),
          EO = this.snowAlpha(yO);
        if ("off" === this.stage) {
          if (!(EO >= 1 && (!OO || yO < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", yO)
        }
        const kO = Math.min(1, (yO - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (EO >= 1) return void this.draw(kO);
          if (!(yO < this.armedUntil)) return EO > 0 ? void this.draw(kO * EO) : (this.setStage("off", yO), void this.draw(0));
          this.armedUntil = 0, this.startIntro(yO, kO)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(yO)), this.snowCleared ||= EO <= 0, !(yO >= this.introUntil || this.snowCleared && EO > 0)) return void this.draw(kO);
          this.fadeOut(yO, this.drawn)
        }
        const LO = this.outFrom * (1 - (yO - this.stageAt) / 200);
        LO <= 0 && this.setStage("off", yO), this.draw(Math.max(0, LO))
      }
      closable(OO) {
        return "intro" === this.stage && OO - this.stageAt >= 1e3
      }
      setStage(OO, yO) {
        this.stage = OO, this.stageAt = yO, this.drawClosable(!1)
      }
      startIntro(OO, yO) {
        const EO = this.introCount();
        QO.i.setItem(aE, EO + 1), this.introUntil = OO + (EO < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", OO), this.stageAt = OO - 300 * yO
      }
      fadeOut(OO, yO) {
        this.outFrom = Math.max(0, yO), this.setStage("out", OO)
      }
      introCount() {
        var OO;
        return null !== (OO = QO.i.getItem(aE)) && void 0 !== OO ? OO : 0
      }
      snowAlpha(OO) {
        var yO, EO, kO, LO;
        (null === (yO = this.fade) || void 0 === yO || !yO.isConnected) && OO - this.fadeLookedAt >= 250 && (this.fadeLookedAt = OO, this.fade = document.querySelector(`[${IE.b}]`));
        const zO = null === (EO = this.fade) || void 0 === EO ? void 0 : EO.style;
        if (!zO || "none" === zO.display) return 0;
        const nO = null !== (kO = null === (LO = zO.backgroundColor.match(/\d+/g)) || void 0 === LO ? void 0 : LO.slice(0, 3).map(Number)) && void 0 !== kO ? kO : [];
        return 3 === nO.length && nO.every((OO => OO >= 200)) && Number(zO.opacity) || 0
      }
      draw(OO) {
        const yO = Math.round(100 * OO) / 100;
        this.element && yO !== this.drawn && (this.drawn = yO, this.element.style.opacity = String(yO), this.element.style.display = yO > 0 ? "flex" : "none")
      }
      drawClosable(OO) {
        this.element && OO !== this.drawnClosable && (this.drawnClosable = OO, this.element.classList.toggle("Closable", OO))
      }
    }
    const PE = (0, LO.memo)((function(OO) {
        let {
          controller: yO
        } = OO;
        const {
          t: EO
        } = (0, hO.B)(), {
          isTouchScreen: kO
        } = (0, BO.r)(["isTouchScreen"]), zO = (0, HO.x)();
        return (0, LO.useEffect)((() => {
          const OO = () => {
            yO.close()
          };
          return window.addEventListener("pointerdown", OO, !0), () => {
            window.removeEventListener("pointerdown", OO, !0)
          }
        }), [yO]), (0, YO.jsx)("div", {
          ref: yO.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, YO.jsxs)(dy.b, {
            level: 3,
            surface: "panel",
            className: "SecretSantaSnowTitleCard",
            children: [(0, YO.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, YO.jsx)(PO.c, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), EO("secretSantaHud:titleName")]
            }), (0, YO.jsx)(XE, {}), !zO && (0, YO.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, YO.jsx)(PO.c, {
                name: kO ? "hand-back-point-up" : "computer-mouse"
              }), EO(kO ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      rE = "SecretSantaMode";

    function WE(OO) {
      document.body.classList.toggle("SecretSantaPodium", OO)
    }
    const AE = function(OO, yO, EO, kO) {
      let {
        localPlayerId: nO
      } = kO;
      const dO = new NO((() => {
          var OO;
          null === (OO = VO) || void 0 === OO || OO.wrapStarted()
        })),
        BO = new CE,
        HO = [0, 0, 0];
      let QO = null,
        hO = null,
        VO = null,
        tO = null,
        gO = null,
        wO = null,
        bO = null,
        DO = null;
      const UO = OO => {
          QO && null !== OO && OO !== nO && !DO && (DO = {
            target: OO,
            at: performance.now(),
            first: null
          })
        },
        RO = (OO, yO) => {
          DO = null, dO.pressGift(OO.at, yO)
        },
        KO = (OO, yO, EO) => {
          const kO = [0, 0, 0];
          EO && OO.readDrawnPosition(yO.target, kO) ? yO.first ? RO(yO, function(OO, yO, EO, kO) {
            const LO = EO[0] - OO[0],
              zO = EO[1] - OO[1],
              nO = EO[2] - OO[2],
              dO = Math.hypot(LO, zO, nO);
            return 0 === dO || kO <= 0 ? {
              distance: dO,
              awaySpeed: 0
            } : {
              distance: dO,
              awaySpeed: (LO * (EO[0] - yO[0]) + zO * (EO[1] - yO[1]) + nO * (EO[2] - yO[2])) / dO / kO
            }
          }(EO, yO.first.pos, kO, (performance.now() - yO.first.at) / 1e3)) : yO.first = {
            pos: kO,
            at: performance.now()
          } : RO(yO, null)
        };
      return {
        onCreate: OO => {
          QO = OO, document.body.classList.add(rE), VO = new lE(OO, nO), tO = new xE.d(OO, NE.f), gO = new TE(OO), wO = new qE(OO);
          const yO = new ky(OO, (yO => {
            const EO = {
              santaGiveTarget: yO
            };
            OO.sendMessageToServer("secretSantaGive", EO), UO(yO)
          }));
          bO = yO, hO = (0, zO.S)((0, LO.createElement)(LO.Fragment, null, (0, LO.createElement)(yE, {
            controller: dO
          }), (0, LO.createElement)(eO, {
            controller: dO,
            aim: yO
          }), (0, LO.createElement)(aO, {
            controller: dO
          }), (0, LO.createElement)(PE, {
            controller: BO
          })))
        },
        onClose: () => {
          var OO, yO, EO, kO, LO;
          document.body.classList.remove(rE), WE(!1), null === (OO = hO) || void 0 === OO || OO(), hO = null, dO.dispose(), null === (yO = VO) || void 0 === yO || yO.dispose(), VO = null, null === (EO = tO) || void 0 === EO || EO.dispose(), tO = null, gO = null, null === (kO = wO) || void 0 === kO || kO.dispose(), wO = null, null === (LO = bO) || void 0 === LO || LO.dispose(), bO = null, QO = null
        },
        onPlayerAltAction: (OO, yO, EO, kO, LO, zO) => {
          UO(zO)
        },
        onPlayerAttackEntity: (OO, yO) => {
          UO(yO)
        },
        onAfterRender: (OO, yO) => {
          var EO, kO, LO, zO, hO;
          const wO = null !== (EO = QO) && void 0 !== EO && EO.readDrawnPosition(nO, HO) ? HO : null;
          DO && QO && KO(QO, DO, wO), null === (kO = bO) || void 0 === kO || kO.frame(yO, wO, dO.getView().naughtyEndsAt > performance.now()), dO.frame(yO.cameraHeading, wO), null === (LO = VO) || void 0 === LO || LO.frame(yO), null === (zO = tO) || void 0 === zO || zO.onAfterRender(yO.cameraPosition), null === (hO = gO) || void 0 === hO || hO.frame(wO), BO.frame(dO.getView().shown)
        },
        onReceivedMessageFromServer: (OO, yO) => {
          var EO;
          if ("secretSantaHint" === OO) dO.receiveHint(yO), null === (EO = VO) || void 0 === EO || EO.receiveHint(yO);
          else if ("secretSantaStatus" === OO) {
            var kO;
            dO.receiveStatus(yO), null === (kO = VO) || void 0 === kO || kO.receiveStatus(yO)
          } else if ("secretSantaWrap" === OO) {
            DO && RO(DO, null);
            const {
              santaWrapMs: OO,
              santaWrapDone: EO
            } = yO;
            dO.receiveWrap(OO, EO)
          } else if ("secretSantaMarket" === OO) {
            var LO;
            null === (LO = VO) || void 0 === LO || LO.reset(), dO.receiveMarket(yO)
          } else if ("secretSantaBells" === OO) {
            var zO;
            const {
              santaBellsLevel: OO
            } = yO;
            dO.receiveBells(OO), null === (zO = VO) || void 0 === zO || zO.setBells(OO)
          } else if ("secretSantaFx" === OO) {
            var nO;
            const OO = yO;
            "toTunnel" === OO.santaFxKind && dO.snowBlink(), null === (nO = VO) || void 0 === nO || nO.receiveFx(OO)
          } else if ("secretSantaTip" === OO) dO.tips.Th(yO.santaTipMoment);
          else if ("secretSantaFlyover" === OO) {
            var HO, hO;
            if (null === (HO = gO) || void 0 === HO || HO.Th(yO), BO.receiveFlyover(yO.santaFlyoverWaitMs), BO.isFirstMatches()) null === (hO = QO) || void 0 === hO || hO.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === OO) {
            const {
              santaPodiumShown: OO
            } = yO;
            var tO;
            if (WE(OO), !OO) null === (tO = wO) || void 0 === tO || tO.resend()
          }
        }
      }
    }
  },
  65789: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => zO,
      f: () => LO
    });
    var kO = EO(404);
    const LO = (0, kO.nb)([0, 0, -1]),
      zO = [{
        name: "S",
        bearing: (0, kO.nb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, kO.nb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: LO
      }, {
        name: "W",
        bearing: (0, kO.nb)([1, 0, 0])
      }]
  },
  65792: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO,
      e: () => zO
    });
    var kO = EO(65789);

    function LO(OO, yO, EO) {
      return [100 * (EO.mapMaxX - OO) / (EO.mapMaxX - EO.mapMinX), 100 * (yO - EO.mapMinZ) / (EO.mapMaxZ - EO.mapMinZ)]
    }

    function zO(OO, yO, EO, zO) {
      const [nO, dO] = LO(OO, yO, zO), BO = kO.f - EO;
      return {
        rotation: BO,
        transform: `rotate(${BO}rad) translate(-${nO}%, -${dO}%)`
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);