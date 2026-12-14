export const id = 163;
export const ids = [163];
export const modules = {
  37980: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      MetaInventoryTutorial: () => wY
    });
    bY(9320);
    var lY = bY(64),
      HY = bY(84),
      vY = bY(1976),
      qY = bY(16),
      BY = bY(11848),
      VY = bY(1517),
      yY = bY(1900),
      pY = bY(1792),
      ZY = bY(37987),
      fY = bY(1440),
      CY = bY(6342),
      oY = bY(9339),
      FY = bY(7258),
      xY = bY(5083),
      KY = bY(1400),
      eY = bY(1418);
    const DY = {
        giftVoucher: "metaInventory:tutorialVoucher",
        xpBoost: "metaInventory:tutorialBoost",
        gameGold: "metaInventory:tutorialGold"
      },
      GY = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
      AY = ".PauseMenuHub .PauseMenuSettings",
      LY = KY.b ? ".EverythingMenuCloseButton" : ".EverythingMenuTabSettings",
      mY = ".AccountSettingsViewProfile",
      PY = '[data-menu-tab="account"]',
      rY = ".MenuBarTabsDropdown",
      jY = "[data-meta-inventory-row]";
    let cY = !1;

    function hY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      for (const bY of document.querySelectorAll(YY)) {
        const YY = bY.getBoundingClientRect(),
          lY = YY.width > 0 && YY.height > 0 && (QY || YY.bottom > 0 && YY.right > 0 && YY.top < window.innerHeight && YY.left < window.innerWidth),
          HY = "function" !== typeof bY.checkVisibility || bY.checkVisibility({
            opacityProperty: !0,
            visibilityProperty: !0
          });
        if (lY && HY) return bY
      }
      return null
    }

    function wY() {
      var YY;
      const {
        t: QY
      } = (0, VY.B)(), {
        userContext: bY
      } = (0, fY.c)(), wY = (0, xY.A)(bY), {
        pathname: dY
      } = (0, vY.r)(), {
        gameState: gY
      } = (0, qY.o)(["gameState"]), zY = (0, oY.f)(), [iY, uY] = (0, lY.useState)(null), [OY, WY] = (0, lY.useState)(!1), tY = (0, lY.useRef)(null), [EY, UY] = (0, lY.useState)(cY), NY = null !== (YY = null === wY || void 0 === wY ? void 0 : wY.items[wY.items.length - 1]) && void 0 !== YY ? YY : null, IY = !EY && null !== wY && !wY.tutorialSeen && null !== NY && "landingPage" === gY && dY !== FY.c && "other" !== zY;
      (0, lY.useEffect)((() => {
        if (uY(null), WY(!1), !IY) return;
        let YY = 0;
        const QY = () => {
          const QY = function(YY) {
            if ("blockPass" === YY) {
              const YY = hY(LY, !0);
              return YY && {
                element: YY,
                step: "blockPassExit"
              }
            }
            if ("hub" === YY) {
              const YY = hY(AY, !0);
              return YY && {
                element: YY,
                step: "hubSettings"
              }
            }
            if ("settings" === YY) {
              var QY;
              const YY = hY(mY, !0);
              if (YY) return {
                element: YY,
                step: "viewProfile"
              };
              const bY = null !== (QY = hY(PY, !0)) && void 0 !== QY ? QY : hY(rY, !0);
              return bY && {
                element: bY,
                step: "accountTab"
              }
            }
            const bY = hY(jY, !0);
            if (bY) return {
              element: bY,
              step: "row"
            };
            const lY = hY(GY);
            return lY && {
              element: lY,
              step: "opener"
            }
          }(zY);
          uY((YY => null !== YY && null !== QY && YY.element === QY.element && YY.step === QY.step ? YY : QY)), YY++, null === QY && YY >= 6 && WY(!0)
        };
        QY();
        const bY = setInterval(QY, 500);
        return () => {
          clearInterval(bY)
        }
      }), [IY, zY, dY]);
      const sY = IY && null !== NY && (null !== iY || null === iY && OY && null === zY),
        nY = null === iY || "row" === iY.step,
        MY = nY ? () => {
          (0, xY.i)(bY, !0)
        } : () => {
          cY = !0, UY(!0)
        },
        aY = null !== iY && "blockPassExit" === iY.step;
      (0, BY.o)("popup", tY, MY, sY && !aY);
      const XY = !KY.b && aY ? iY.element : null;
      if ((0, lY.useEffect)((() => {
          null === XY || void 0 === XY || XY.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [XY]), !sY) return null;
      let TY;
      TY = null === iY ? `${QY(DY[NY.kind])} ${QY("metaInventory:tutorialWhere")}` : "opener" === iY.step ? `${QY(DY[NY.kind])} ${QY("metaInventory:tutorialOpener")}` : "blockPassExit" === iY.step ? `${QY(DY.xpBoost)} ${QY("metaInventory:tutorialOpener")}` : "hubSettings" === iY.step ? QY("metaInventory:tutorialOpener") : "accountTab" === iY.step ? QY("metaInventory:tutorialAccount") : "viewProfile" === iY.step ? QY("metaInventory:tutorialViewProfile") : QY("metaInventory:tutorialRow");
      const RY = (0, eY.jsxs)(eY.Fragment, {
        children: [(0, eY.jsxs)("div", {
          className: "TutorialStepText MetaInventoryTutorialText",
          children: [null !== iY && (0, eY.jsx)(CY.d, {}), (0, eY.jsx)("span", {
            children: TY
          })]
        }), (0, eY.jsx)("div", {
          className: "TutorialStepButtons",
          children: (0, eY.jsx)(yY.g, {
            className: "TutorialStepButton",
            padDefaultFocus: !0,
            onClick: MY,
            children: QY(nY ? "tutorial:done" : "metaInventory:later")
          })
        })]
      });
      return null === iY ? (0, HY.createPortal)((0, eY.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, eY.jsxs)("div", {
          ref: tY,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: [(0, eY.jsx)(CY.d, {
            className: "MetaInventoryTutorialIcon"
          }), RY]
        })
      }), (0, pY.j)()) : (0, eY.jsx)(ZY.g, {
        target: iY.element,
        placement: "row" === iY.step ? "top" : "accountTab" === iY.step ? "bottom-start" : "bottom",
        boxRef: tY,
        spotlight: !aY,
        children: RY
      })
    }
  },
  9339: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => pY,
      f: () => yY
    });
    var lY = bY(64),
      HY = bY(438),
      vY = bY(1393),
      qY = bY(1406),
      BY = bY(1776),
      VY = bY(5083);

    function yY() {
      const YY = (0, vY.h)();
      if (function() {
          const [YY, QY] = (0, lY.useState)((() => BY.NotificationProvider.hasPopup()));
          return (0, lY.useEffect)((() => {
            const YY = () => {
              QY(BY.NotificationProvider.hasPopup())
            };
            return YY(), BY.NotificationProvider.subscribePopupChanges(YY)
          }), []), YY
        }()) return "other";
      if (0 === YY.length) return null;
      if ((0, qY.l)(YY)) return "hub";
      const QY = (0, qY.w)(YY);
      return QY === HY.n.SETTINGS ? "settings" : QY === HY.n.SEASON_PASS && (0, VY.C)() ? "blockPass" : "other"
    }

    function pY() {
      vY.c.close({
        gameState: "landingPage"
      })
    }
  },
  37987: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => PY,
      g: () => LY,
      k: () => mY,
      m: () => oY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(64),
      qY = bY(84),
      BY = bY(1794),
      VY = bY(1900),
      yY = bY(1792),
      pY = bY(1598),
      ZY = bY(1517),
      fY = bY(37989),
      CY = bY(1418);

    function oY(YY) {
      const [QY, bY] = (0, vY.useState)((() => (0, fY.o)(YY)));
      return (0, vY.useEffect)((() => (bY((0, fY.o)(YY)), (0, fY.L)((() => {
        bY((0, fY.o)(YY))
      })))), [YY]), QY
    }

    function FY(YY, QY) {
      "function" === typeof YY ? YY(QY) : YY && (YY.current = QY)
    }

    function xY(YY) {
      let {
        tutorial: QY,
        step: bY,
        enabled: lY = !0
      } = YY;
      const HY = oY(QY);
      return lY && HY === bY
    }

    function KY(YY, QY) {
      const bY = (0, fY.s)(YY),
        lY = bY.indexOf(QY);
      return !bY.slice(lY + 1).some((QY => (0, fY.y)(YY, QY)))
    }

    function eY(YY, QY, bY, lY) {
      let {
        tutorial: HY,
        step: vY,
        waitForClick: qY = !1,
        onPrevious: BY
      } = YY;
      const VY = QY && (0, fY.x)(HY, vY),
        yY = QY && !KY(HY, vY),
        ZY = qY ? lY : bY;
      let CY = null;
      VY ? CY = () => {
        null === BY || void 0 === BY || BY(), (0, fY.v)(HY, vY)
      } : yY && (CY = () => {
        (0, fY.k)(HY)
      }), (0, pY.s)("popup", null !== ZY && void 0 !== ZY ? ZY : bY, CY, QY && null !== ZY, null, VY ? void 0 : "controller:menusSkipTutorial")
    }

    function DY(YY) {
      let {
        tutorial: QY,
        step: bY,
        text: lY,
        waitForClick: HY = !1,
        onPrevious: vY
      } = YY;
      const {
        t: qY
      } = (0, ZY.B)(), BY = KY(QY, bY);
      return (0, CY.jsxs)(CY.Fragment, {
        children: [(0, CY.jsx)("div", {
          className: "TutorialStepText",
          children: lY
        }), (0, CY.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, fY.x)(QY, bY) && (0, CY.jsx)(VY.g, {
            className: "TutorialStepButton",
            onClick: () => {
              null === vY || void 0 === vY || vY(), (0, fY.v)(QY, bY)
            },
            children: qY("tutorial:back")
          }), !HY && (0, CY.jsx)(VY.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, fY.h)(bY)
            },
            padDefaultFocus: !0,
            children: qY(BY ? "tutorial:done" : "tutorial:next")
          }), !BY && (0, CY.jsx)(VY.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, fY.k)(QY)
            },
            children: qY("tutorial:skip")
          })]
        })]
      })
    }
    const GY = 6;

    function AY(YY) {
      let {
        rect: QY,
        margin: bY
      } = YY;
      const lY = Math.max(0, QY.top - bY),
        HY = QY.bottom + bY,
        vY = Math.max(0, QY.left - bY),
        qY = QY.right + bY;
      return (0, CY.jsxs)(CY.Fragment, {
        children: [(0, CY.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: lY
          }
        }), (0, CY.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: HY,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, CY.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: lY,
            left: 0,
            width: vY,
            height: HY - lY
          }
        }), (0, CY.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: lY,
            left: qY,
            right: 0,
            height: HY - lY
          }
        })]
      })
    }

    function LY(YY) {
      let {
        target: QY,
        placement: bY,
        boxRef: lY,
        className: VY,
        spotlight: pY = !0,
        spotlightMargin: ZY = GY,
        children: fY
      } = YY;
      const {
        getArrowProps: oY,
        getTooltipProps: FY,
        setTooltipRef: xY,
        setTriggerRef: KY,
        update: eY
      } = (0, BY.e)({
        placement: bY,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, ZY]
      });
      (0, vY.useLayoutEffect)((() => {
        KY(QY)
      }), [QY, KY]);
      const DY = function(YY, QY) {
        const [bY, lY] = (0, vY.useState)(null);
        return (0, vY.useEffect)((() => {
          if (!QY || !YY) return void lY(null);
          let bY = 0,
            HY = null;
          const vY = () => {
            const QY = YY.getBoundingClientRect();
            HY && QY.left === HY.left && QY.top === HY.top && QY.width === HY.width && QY.height === HY.height || (HY = QY, lY(QY)), bY = requestAnimationFrame(vY)
          };
          return vY(), () => {
            cancelAnimationFrame(bY)
          }
        }), [YY, QY]), bY
      }(QY, pY);
      (0, vY.useEffect)((() => {
        null === eY || void 0 === eY || eY()
      }), [DY, eY]), (0, vY.useEffect)((() => {
        if (pY || !QY || !eY) return;
        const YY = new ResizeObserver((() => {
          eY()
        }));
        return YY.observe(QY), QY.parentElement && YY.observe(QY.parentElement), () => {
          YY.disconnect()
        }
      }), [QY, pY, eY]), (0, vY.useEffect)((() => {
        pY && (null === QY || void 0 === QY || QY.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [QY, pY]);
      const LY = (0, vY.useCallback)((YY => {
        xY(YY), lY && (lY.current = YY)
      }), [xY, lY]);
      return (0, qY.createPortal)((0, CY.jsxs)(CY.Fragment, {
        children: [DY && (0, CY.jsx)(AY, {
          rect: DY,
          margin: ZY
        }), (0, CY.jsxs)("div", {
          ref: LY,
          ...FY({
            className: HY()("tooltip-container SmallTextLight TutorialStep", VY)
          }),
          children: [fY, (0, CY.jsx)("div", {
            ...oY({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, yY.j)())
    }
    const mY = (0, vY.forwardRef)((function(YY, QY) {
      let {
        placement: bY = "right",
        children: lY,
        ...HY
      } = YY;
      const qY = xY(HY),
        BY = (0, vY.useRef)(null),
        VY = (0, vY.useRef)(null);
      eY(HY, qY, BY, VY);
      const [yY, pY] = (0, vY.useState)(null), ZY = lY.ref, fY = (0, vY.useCallback)((YY => {
        VY.current = YY, pY(YY), FY(QY, YY), FY(ZY, YY)
      }), [QY, ZY]);
      return (0, CY.jsxs)(CY.Fragment, {
        children: [(0, vY.cloneElement)(lY, {
          ref: fY
        }), qY && (0, CY.jsx)(LY, {
          target: yY,
          placement: bY,
          boxRef: BY,
          children: (0, CY.jsx)(DY, {
            ...HY
          })
        })]
      })
    }));

    function PY(YY) {
      const QY = xY(YY),
        bY = (0, vY.useRef)(null);
      return eY(YY, QY, bY, null), QY ? (0, qY.createPortal)((0, CY.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, CY.jsx)("div", {
          ref: bY,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, CY.jsx)(DY, {
            ...YY
          })
        })
      }), (0, yY.j)()) : null
    }
  },
  11848: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => CY,
      g: () => fY,
      i: () => HY.l,
      j: () => HY.m,
      m: () => HY.o,
      o: () => HY.s
    });
    var lY = bY(3017),
      HY = bY(1598);
    const vY = YY => {
        const QY = [];
        let bY = YY;
        for (; bY && bY !== document.body;) {
          const YY = getComputedStyle(bY).zIndex;
          "auto" !== YY && QY.push(Number(YY) || 0), bY = bY.parentElement
        }
        return QY.reverse()
      },
      qY = (YY, QY) => {
        const bY = ((YY, QY) => {
          const bY = Math.max(YY.length, QY.length);
          for (let vY = 0; vY < bY; vY++) {
            var lY, HY;
            const bY = (null !== (lY = YY[vY]) && void 0 !== lY ? lY : 0) - (null !== (HY = QY[vY]) && void 0 !== HY ? HY : 0);
            if (0 !== bY) return bY
          }
          return 0
        })(vY(YY), vY(QY));
        if (0 !== bY) return bY > 0;
        if (YY.contains(QY)) return !1;
        if (QY.contains(YY)) return !0;
        const lY = YY.compareDocumentPosition(QY);
        return !!(lY & Node.DOCUMENT_POSITION_PRECEDING) || !(lY & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      BY = (YY, QY) => {
        var bY;
        return null !== (bY = qY(YY.root, QY.root)) && void 0 !== bY ? bY : YY.order > QY.order
      },
      VY = (YY, QY) => QY.some((QY => !QY.contains(YY) && !YY.contains(QY) && !0 === qY(QY, YY)));
    let yY = null,
      pY = null,
      ZY = -1;
    const fY = () => {
        var YY;
        const QY = null === (YY = document.timeline) || void 0 === YY ? void 0 : YY.currentTime,
          bY = "number" === typeof QY ? QY : null;
        if (null !== bY && bY === pY && ZY === (0, HY.e)()) return yY;
        let vY = null;
        const qY = [],
          fY = [...document.querySelectorAll("[data-pad-covers]")].filter(lY.j);
        for (const yY of (0, HY.g)()) {
          const YY = yY.getRoot(),
            QY = !!YY && (0, lY.j)(YY) && !VY(YY, fY);
          if (yY.shown && !QY && qY.push(yY), yY.shown = QY, !YY || !QY) continue;
          const bY = {
            layer: yY,
            root: YY,
            order: yY.order
          };
          vY && !BY(bY, vY) || (vY = bY)
        }
        yY = vY, pY = bY, ZY = (0, HY.e)();
        for (const lY of qY)(0, HY.h)(lY);
        return yY
      },
      CY = () => {
        const YY = fY();
        return !(null === YY || void 0 === YY || !YY.layer.close) && (YY.layer.close(), pY = null, !0)
      }
  },
  37989: (YY, QY, bY) => {
    bY.d(QY, {
      C: () => OY,
      F: () => WY,
      H: () => iY,
      L: () => tY,
      e: () => VY,
      h: () => hY,
      j: () => BY,
      k: () => zY,
      o: () => jY,
      s: () => LY,
      v: () => gY,
      x: () => dY,
      y: () => rY,
      z: () => uY
    });
    var lY = bY(29);
    const HY = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      vY = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      qY = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      BY = vY.filter((YY => "docsButton" !== YY)),
      VY = qY.filter((YY => "aiHelperButton" !== YY)),
      yY = "codeEditorTutorials",
      pY = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      ZY = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let fY = null,
      CY = null;
    const oY = new Set,
      FY = new Set;
    let xY = null;
    const KY = new Set,
      eY = new Set;

    function DY() {
      eY.forEach((YY => {
        YY()
      }))
    }

    function GY() {
      if (!fY) {
        const YY = lY.k.getItem(yY);
        fY = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof YY && null !== YY ? YY : {}
        }
      }
      return fY
    }

    function AY(YY) {
      const QY = GY();
      QY[YY] || (fY = {
        ...QY,
        [YY]: !0
      }, lY.k.setItem(yY, fY))
    }

    function LY(YY) {
      return "docsOverview" === YY ? vY : "aiHelperOverview" === YY ? qY : CY ? HY[CY] : []
    }

    function mY(YY) {
      return ("worldCodeButton" !== YY || !GY().worldCodeIntroShown) && !KY.has(YY)
    }

    function PY(YY) {
      var QY;
      return (null === (QY = xY) || void 0 === QY ? void 0 : QY.name) === YY ? xY.stepsDone : oY
    }

    function rY(YY, QY) {
      if (! function(YY) {
          return xY ? xY.name === YY : "welcome" === YY
        }(YY) || !mY(QY) || PY(YY).has(QY)) return !1;
      if (xY) return !0;
      const bY = pY[QY];
      return bY ? !GY()[bY] || FY.has(QY) : !GY()[ZY[YY]]
    }

    function jY(YY) {
      var QY;
      return null !== (QY = LY(YY).find((QY => rY(YY, QY)))) && void 0 !== QY ? QY : null
    }

    function cY(YY) {
      var QY;
      AY(ZY[YY]), (null === (QY = xY) || void 0 === QY ? void 0 : QY.name) === YY && (xY = null)
    }

    function hY(YY) {
      const QY = (xY ? [xY.name] : ["welcome", "docsOverview"]).find((QY => jY(QY) === YY));
      if (!QY) return;
      PY(QY).add(YY);
      const bY = pY[YY];
      bY && (AY(bY), xY || FY.add(YY)), null === jY(QY) && cY(QY), DY()
    }

    function wY(YY, QY) {
      const bY = LY(YY),
        lY = PY(YY);
      for (let HY = bY.indexOf(QY) - 1; HY >= 0; HY--)
        if (lY.has(bY[HY]) && mY(bY[HY])) return bY[HY];
      return null
    }

    function dY(YY, QY) {
      return null !== wY(YY, QY)
    }

    function gY(YY, QY) {
      const bY = wY(YY, QY);
      bY && (PY(YY).delete(bY), DY())
    }

    function zY(YY) {
      cY(YY), "welcome" === YY && LY("welcome").forEach((YY => {
        const QY = pY[YY];
        QY && AY(QY)
      })), DY()
    }

    function iY(YY) {
      xY = {
        name: YY,
        stepsDone: new Set
      }, DY()
    }

    function uY() {
      (xY || 0 !== oY.size || 0 !== FY.size) && (xY = null, oY.clear(), FY.clear(), DY())
    }

    function OY(YY, QY) {
      const bY = QY ? YY : CY === YY ? null : CY;
      bY !== CY && (CY = bY, DY())
    }

    function WY(YY, QY) {
      KY.has(YY) === QY && (QY ? KY.delete(YY) : KY.add(YY), DY())
    }

    function tY(YY) {
      return eY.add(YY), () => {
        eY.delete(YY)
      }
    }
  },
  9320: () => {}
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);