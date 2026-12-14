export const id = 163;
export const ids = [163];
export const modules = {
  37779: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      MetaInventoryTutorial: () => Lp
    });
    gp(9166);
    var Zp = gp(64),
      Tp = gp(79),
      zp = gp(2030),
      Op = gp(18),
      Dp = gp(11666),
      ap = gp(1521),
      Bp = gp(1954),
      Ip = gp(1847),
      lp = gp(37784),
      bp = gp(1437),
      jp = gp(6398),
      qp = gp(9181),
      Cp = gp(7213),
      ip = gp(5173),
      Up = gp(1407),
      rp = gp(1620);
    const dp = {
        giftVoucher: "metaInventory:tutorialVoucher",
        xpBoost: "metaInventory:tutorialBoost",
        gameGold: "metaInventory:tutorialGold"
      },
      Vp = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
      vp = ".PauseMenuHub .PauseMenuSettings",
      Sp = Up.c ? ".EverythingMenuCloseButton" : ".EverythingMenuTabSettings",
      Rp = ".AccountSettingsViewProfile",
      Fp = '[data-menu-tab="account"]',
      Ap = ".MenuBarTabsDropdown",
      yp = "[data-meta-inventory-row]";
    let sp = !1;

    function Jp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      for (const gp of document.querySelectorAll(pp)) {
        const pp = gp.getBoundingClientRect(),
          Zp = pp.width > 0 && pp.height > 0 && (op || pp.bottom > 0 && pp.right > 0 && pp.top < window.innerHeight && pp.left < window.innerWidth),
          Tp = "function" !== typeof gp.checkVisibility || gp.checkVisibility({
            opacityProperty: !0,
            visibilityProperty: !0
          });
        if (Zp && Tp) return gp
      }
      return null
    }

    function Lp() {
      var pp;
      const {
        t: op
      } = (0, ap.D)(), {
        userContext: gp
      } = (0, bp.d)(), Lp = (0, ip.F)(gp), {
        pathname: kp
      } = (0, zp.r)(), {
        gameState: Mp
      } = (0, Op.m)(["gameState"]), np = (0, qp.g)(), [Xp, mp] = (0, Zp.useState)(null), [Wp, cp] = (0, Zp.useState)(!1), Gp = (0, Zp.useRef)(null), [wp, Pp] = (0, Zp.useState)(sp), Hp = null !== (pp = null === Lp || void 0 === Lp ? void 0 : Lp.items[Lp.items.length - 1]) && void 0 !== pp ? pp : null, Yp = !wp && null !== Lp && !Lp.tutorialSeen && null !== Hp && "landingPage" === Mp && kp !== Cp.b && "other" !== np;
      (0, Zp.useEffect)((() => {
        if (mp(null), cp(!1), !Yp) return;
        let pp = 0;
        const op = () => {
          const op = function(pp) {
            if ("blockPass" === pp) {
              const pp = Jp(Sp, !0);
              return pp && {
                element: pp,
                step: "blockPassExit"
              }
            }
            if ("hub" === pp) {
              const pp = Jp(vp, !0);
              return pp && {
                element: pp,
                step: "hubSettings"
              }
            }
            if ("settings" === pp) {
              var op;
              const pp = Jp(Rp, !0);
              if (pp) return {
                element: pp,
                step: "viewProfile"
              };
              const gp = null !== (op = Jp(Fp, !0)) && void 0 !== op ? op : Jp(Ap, !0);
              return gp && {
                element: gp,
                step: "accountTab"
              }
            }
            const gp = Jp(yp, !0);
            if (gp) return {
              element: gp,
              step: "row"
            };
            const Zp = Jp(Vp);
            return Zp && {
              element: Zp,
              step: "opener"
            }
          }(np);
          mp((pp => null !== pp && null !== op && pp.element === op.element && pp.step === op.step ? pp : op)), pp++, null === op && pp >= 6 && cp(!0)
        };
        op();
        const gp = setInterval(op, 500);
        return () => {
          clearInterval(gp)
        }
      }), [Yp, np, kp]);
      const xp = Yp && null !== Hp && (null !== Xp || null === Xp && Wp && null === np),
        Qp = null === Xp || "row" === Xp.step,
        Ep = Qp ? () => {
          (0, ip.k)(gp, !0)
        } : () => {
          sp = !0, Pp(!0)
        },
        hp = null !== Xp && "blockPassExit" === Xp.step;
      (0, Dp.p)("popup", Gp, Ep, xp && !hp);
      const tp = !Up.c && hp ? Xp.element : null;
      if ((0, Zp.useEffect)((() => {
          null === tp || void 0 === tp || tp.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [tp]), !xp) return null;
      let ep;
      ep = null === Xp ? `${op(dp[Hp.kind])} ${op("metaInventory:tutorialWhere")}` : "opener" === Xp.step ? `${op(dp[Hp.kind])} ${op("metaInventory:tutorialOpener")}` : "blockPassExit" === Xp.step ? `${op(dp.xpBoost)} ${op("metaInventory:tutorialOpener")}` : "hubSettings" === Xp.step ? op("metaInventory:tutorialOpener") : "accountTab" === Xp.step ? op("metaInventory:tutorialAccount") : "viewProfile" === Xp.step ? op("metaInventory:tutorialViewProfile") : op("metaInventory:tutorialRow");
      const fp = (0, rp.jsxs)(rp.Fragment, {
        children: [(0, rp.jsxs)("div", {
          className: "TutorialStepText MetaInventoryTutorialText",
          children: [null !== Xp && (0, rp.jsx)(jp.e, {}), (0, rp.jsx)("span", {
            children: ep
          })]
        }), (0, rp.jsx)("div", {
          className: "TutorialStepButtons",
          children: (0, rp.jsx)(Bp.f, {
            className: "TutorialStepButton",
            padDefaultFocus: !0,
            onClick: Ep,
            children: op(Qp ? "tutorial:done" : "metaInventory:later")
          })
        })]
      });
      return null === Xp ? (0, Tp.createPortal)((0, rp.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, rp.jsxs)("div", {
          ref: Gp,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: [(0, rp.jsx)(jp.e, {
            className: "MetaInventoryTutorialIcon"
          }), fp]
        })
      }), (0, Ip.i)()) : (0, rp.jsx)(lp.e, {
        target: Xp.element,
        placement: "row" === Xp.step ? "top" : "accountTab" === Xp.step ? "bottom-start" : "bottom",
        boxRef: Gp,
        spotlight: !hp,
        children: fp
      })
    }
  },
  9181: (pp, op, gp) => {
    gp.d(op, {
      e: () => Ip,
      g: () => Bp
    });
    var Zp = gp(64),
      Tp = gp(432),
      zp = gp(1401),
      Op = gp(1415),
      Dp = gp(1840),
      ap = gp(5173);

    function Bp() {
      const pp = (0, zp.h)();
      if (function() {
          const [pp, op] = (0, Zp.useState)((() => Dp.NotificationProvider.hasPopup()));
          return (0, Zp.useEffect)((() => {
            const pp = () => {
              op(Dp.NotificationProvider.hasPopup())
            };
            return pp(), Dp.NotificationProvider.subscribePopupChanges(pp)
          }), []), pp
        }()) return "other";
      if (0 === pp.length) return null;
      if ((0, Op.o)(pp)) return "hub";
      const op = (0, Op.t)(pp);
      return op === Tp.t.SETTINGS ? "settings" : op === Tp.t.SEASON_PASS && (0, ap.J)() ? "blockPass" : "other"
    }

    function Ip() {
      zp.b.close({
        gameState: "landingPage"
      })
    }
  },
  37784: (pp, op, gp) => {
    gp.d(op, {
      c: () => Fp,
      e: () => Sp,
      h: () => Rp,
      i: () => qp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(64),
      Op = gp(79),
      Dp = gp(1854),
      ap = gp(1954),
      Bp = gp(1847),
      Ip = gp(1631),
      lp = gp(1521),
      bp = gp(37793),
      jp = gp(1620);

    function qp(pp) {
      const [op, gp] = (0, zp.useState)((() => (0, bp.p)(pp)));
      return (0, zp.useEffect)((() => (gp((0, bp.p)(pp)), (0, bp.G)((() => {
        gp((0, bp.p)(pp))
      })))), [pp]), op
    }

    function Cp(pp, op) {
      "function" === typeof pp ? pp(op) : pp && (pp.current = op)
    }

    function ip(pp) {
      let {
        tutorial: op,
        step: gp,
        enabled: Zp = !0
      } = pp;
      const Tp = qp(op);
      return Zp && Tp === gp
    }

    function Up(pp, op) {
      const gp = (0, bp.q)(pp),
        Zp = gp.indexOf(op);
      return !gp.slice(Zp + 1).some((op => (0, bp.u)(pp, op)))
    }

    function rp(pp, op, gp, Zp) {
      let {
        tutorial: Tp,
        step: zp,
        waitForClick: Op = !1,
        onPrevious: Dp
      } = pp;
      const ap = op && (0, bp.t)(Tp, zp),
        Bp = op && !Up(Tp, zp),
        lp = Op ? Zp : gp;
      let jp = null;
      ap ? jp = () => {
        null === Dp || void 0 === Dp || Dp(), (0, bp.s)(Tp, zp)
      } : Bp && (jp = () => {
        (0, bp.l)(Tp)
      }), (0, Ip.p)("popup", null !== lp && void 0 !== lp ? lp : gp, jp, op && null !== lp, null, ap ? void 0 : "controller:menusSkipTutorial")
    }

    function dp(pp) {
      let {
        tutorial: op,
        step: gp,
        text: Zp,
        waitForClick: Tp = !1,
        onPrevious: zp
      } = pp;
      const {
        t: Op
      } = (0, lp.D)(), Dp = Up(op, gp);
      return (0, jp.jsxs)(jp.Fragment, {
        children: [(0, jp.jsx)("div", {
          className: "TutorialStepText",
          children: Zp
        }), (0, jp.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, bp.t)(op, gp) && (0, jp.jsx)(ap.f, {
            className: "TutorialStepButton",
            onClick: () => {
              null === zp || void 0 === zp || zp(), (0, bp.s)(op, gp)
            },
            children: Op("tutorial:back")
          }), !Tp && (0, jp.jsx)(ap.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, bp.e)(gp)
            },
            padDefaultFocus: !0,
            children: Op(Dp ? "tutorial:done" : "tutorial:next")
          }), !Dp && (0, jp.jsx)(ap.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, bp.l)(op)
            },
            children: Op("tutorial:skip")
          })]
        })]
      })
    }
    const Vp = 6;

    function vp(pp) {
      let {
        rect: op,
        margin: gp
      } = pp;
      const Zp = Math.max(0, op.top - gp),
        Tp = op.bottom + gp,
        zp = Math.max(0, op.left - gp),
        Op = op.right + gp;
      return (0, jp.jsxs)(jp.Fragment, {
        children: [(0, jp.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Zp
          }
        }), (0, jp.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Tp,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, jp.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Zp,
            left: 0,
            width: zp,
            height: Tp - Zp
          }
        }), (0, jp.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Zp,
            left: Op,
            right: 0,
            height: Tp - Zp
          }
        })]
      })
    }

    function Sp(pp) {
      let {
        target: op,
        placement: gp,
        boxRef: Zp,
        className: ap,
        spotlight: Ip = !0,
        spotlightMargin: lp = Vp,
        children: bp
      } = pp;
      const {
        getArrowProps: qp,
        getTooltipProps: Cp,
        setTooltipRef: ip,
        setTriggerRef: Up,
        update: rp
      } = (0, Dp.d)({
        placement: gp,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, lp]
      });
      (0, zp.useLayoutEffect)((() => {
        Up(op)
      }), [op, Up]);
      const dp = function(pp, op) {
        const [gp, Zp] = (0, zp.useState)(null);
        return (0, zp.useEffect)((() => {
          if (!op || !pp) return void Zp(null);
          let gp = 0,
            Tp = null;
          const zp = () => {
            const op = pp.getBoundingClientRect();
            Tp && op.left === Tp.left && op.top === Tp.top && op.width === Tp.width && op.height === Tp.height || (Tp = op, Zp(op)), gp = requestAnimationFrame(zp)
          };
          return zp(), () => {
            cancelAnimationFrame(gp)
          }
        }), [pp, op]), gp
      }(op, Ip);
      (0, zp.useEffect)((() => {
        null === rp || void 0 === rp || rp()
      }), [dp, rp]), (0, zp.useEffect)((() => {
        if (Ip || !op || !rp) return;
        const pp = new ResizeObserver((() => {
          rp()
        }));
        return pp.observe(op), op.parentElement && pp.observe(op.parentElement), () => {
          pp.disconnect()
        }
      }), [op, Ip, rp]), (0, zp.useEffect)((() => {
        Ip && (null === op || void 0 === op || op.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [op, Ip]);
      const Sp = (0, zp.useCallback)((pp => {
        ip(pp), Zp && (Zp.current = pp)
      }), [ip, Zp]);
      return (0, Op.createPortal)((0, jp.jsxs)(jp.Fragment, {
        children: [dp && (0, jp.jsx)(vp, {
          rect: dp,
          margin: lp
        }), (0, jp.jsxs)("div", {
          ref: Sp,
          ...Cp({
            className: Tp()("tooltip-container SmallTextLight TutorialStep", ap)
          }),
          children: [bp, (0, jp.jsx)("div", {
            ...qp({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Bp.i)())
    }
    const Rp = (0, zp.forwardRef)((function(pp, op) {
      let {
        placement: gp = "right",
        children: Zp,
        ...Tp
      } = pp;
      const Op = ip(Tp),
        Dp = (0, zp.useRef)(null),
        ap = (0, zp.useRef)(null);
      rp(Tp, Op, Dp, ap);
      const [Bp, Ip] = (0, zp.useState)(null), lp = Zp.ref, bp = (0, zp.useCallback)((pp => {
        ap.current = pp, Ip(pp), Cp(op, pp), Cp(lp, pp)
      }), [op, lp]);
      return (0, jp.jsxs)(jp.Fragment, {
        children: [(0, zp.cloneElement)(Zp, {
          ref: bp
        }), Op && (0, jp.jsx)(Sp, {
          target: Bp,
          placement: gp,
          boxRef: Dp,
          children: (0, jp.jsx)(dp, {
            ...Tp
          })
        })]
      })
    }));

    function Fp(pp) {
      const op = ip(pp),
        gp = (0, zp.useRef)(null);
      return rp(pp, op, gp, null), op ? (0, Op.createPortal)((0, jp.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, jp.jsx)("div", {
          ref: gp,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, jp.jsx)(dp, {
            ...pp
          })
        })
      }), (0, Bp.i)()) : null
    }
  },
  11666: (pp, op, gp) => {
    gp.d(op, {
      b: () => jp,
      e: () => bp,
      h: () => Tp.i,
      l: () => Tp.k,
      o: () => Tp.n,
      p: () => Tp.p
    });
    var Zp = gp(3117),
      Tp = gp(1631);
    const zp = pp => {
        const op = [];
        let gp = pp;
        for (; gp && gp !== document.body;) {
          const pp = getComputedStyle(gp).zIndex;
          "auto" !== pp && op.push(Number(pp) || 0), gp = gp.parentElement
        }
        return op.reverse()
      },
      Op = (pp, op) => {
        const gp = ((pp, op) => {
          const gp = Math.max(pp.length, op.length);
          for (let zp = 0; zp < gp; zp++) {
            var Zp, Tp;
            const gp = (null !== (Zp = pp[zp]) && void 0 !== Zp ? Zp : 0) - (null !== (Tp = op[zp]) && void 0 !== Tp ? Tp : 0);
            if (0 !== gp) return gp
          }
          return 0
        })(zp(pp), zp(op));
        if (0 !== gp) return gp > 0;
        if (pp.contains(op)) return !1;
        if (op.contains(pp)) return !0;
        const Zp = pp.compareDocumentPosition(op);
        return !!(Zp & Node.DOCUMENT_POSITION_PRECEDING) || !(Zp & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      Dp = (pp, op) => {
        var gp;
        return null !== (gp = Op(pp.root, op.root)) && void 0 !== gp ? gp : pp.order > op.order
      },
      ap = (pp, op) => op.some((op => !op.contains(pp) && !pp.contains(op) && !0 === Op(op, pp)));
    let Bp = null,
      Ip = null,
      lp = -1;
    const bp = () => {
        var pp;
        const op = null === (pp = document.timeline) || void 0 === pp ? void 0 : pp.currentTime,
          gp = "number" === typeof op ? op : null;
        if (null !== gp && gp === Ip && lp === (0, Tp.b)()) return Bp;
        let zp = null;
        const Op = [],
          bp = [...document.querySelectorAll("[data-pad-covers]")].filter(Zp.q);
        for (const Bp of (0, Tp.e)()) {
          const pp = Bp.getRoot(),
            op = !!pp && (0, Zp.q)(pp) && !ap(pp, bp);
          if (Bp.shown && !op && Op.push(Bp), Bp.shown = op, !pp || !op) continue;
          const gp = {
            layer: Bp,
            root: pp,
            order: Bp.order
          };
          zp && !Dp(gp, zp) || (zp = gp)
        }
        Bp = zp, Ip = gp, lp = (0, Tp.b)();
        for (const Zp of Op)(0, Tp.h)(Zp);
        return Bp
      },
      jp = () => {
        const pp = bp();
        return !(null === pp || void 0 === pp || !pp.layer.close) && (pp.layer.close(), Ip = null, !0)
      }
  },
  37793: (pp, op, gp) => {
    gp.d(op, {
      C: () => cp,
      F: () => Xp,
      G: () => Gp,
      c: () => ap,
      e: () => Jp,
      i: () => Dp,
      l: () => np,
      p: () => yp,
      q: () => Sp,
      s: () => Mp,
      t: () => kp,
      u: () => Ap,
      x: () => mp,
      z: () => Wp
    });
    var Zp = gp(33);
    const Tp = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      zp = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Op = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Dp = zp.filter((pp => "docsButton" !== pp)),
      ap = Op.filter((pp => "aiHelperButton" !== pp)),
      Bp = "codeEditorTutorials",
      Ip = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      lp = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let bp = null,
      jp = null;
    const qp = new Set,
      Cp = new Set;
    let ip = null;
    const Up = new Set,
      rp = new Set;

    function dp() {
      rp.forEach((pp => {
        pp()
      }))
    }

    function Vp() {
      if (!bp) {
        const pp = Zp.j.getItem(Bp);
        bp = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof pp && null !== pp ? pp : {}
        }
      }
      return bp
    }

    function vp(pp) {
      const op = Vp();
      op[pp] || (bp = {
        ...op,
        [pp]: !0
      }, Zp.j.setItem(Bp, bp))
    }

    function Sp(pp) {
      return "docsOverview" === pp ? zp : "aiHelperOverview" === pp ? Op : jp ? Tp[jp] : []
    }

    function Rp(pp) {
      return ("worldCodeButton" !== pp || !Vp().worldCodeIntroShown) && !Up.has(pp)
    }

    function Fp(pp) {
      var op;
      return (null === (op = ip) || void 0 === op ? void 0 : op.name) === pp ? ip.stepsDone : qp
    }

    function Ap(pp, op) {
      if (! function(pp) {
          return ip ? ip.name === pp : "welcome" === pp
        }(pp) || !Rp(op) || Fp(pp).has(op)) return !1;
      if (ip) return !0;
      const gp = Ip[op];
      return gp ? !Vp()[gp] || Cp.has(op) : !Vp()[lp[pp]]
    }

    function yp(pp) {
      var op;
      return null !== (op = Sp(pp).find((op => Ap(pp, op)))) && void 0 !== op ? op : null
    }

    function sp(pp) {
      var op;
      vp(lp[pp]), (null === (op = ip) || void 0 === op ? void 0 : op.name) === pp && (ip = null)
    }

    function Jp(pp) {
      const op = (ip ? [ip.name] : ["welcome", "docsOverview"]).find((op => yp(op) === pp));
      if (!op) return;
      Fp(op).add(pp);
      const gp = Ip[pp];
      gp && (vp(gp), ip || Cp.add(pp)), null === yp(op) && sp(op), dp()
    }

    function Lp(pp, op) {
      const gp = Sp(pp),
        Zp = Fp(pp);
      for (let Tp = gp.indexOf(op) - 1; Tp >= 0; Tp--)
        if (Zp.has(gp[Tp]) && Rp(gp[Tp])) return gp[Tp];
      return null
    }

    function kp(pp, op) {
      return null !== Lp(pp, op)
    }

    function Mp(pp, op) {
      const gp = Lp(pp, op);
      gp && (Fp(pp).delete(gp), dp())
    }

    function np(pp) {
      sp(pp), "welcome" === pp && Sp("welcome").forEach((pp => {
        const op = Ip[pp];
        op && vp(op)
      })), dp()
    }

    function Xp(pp) {
      ip = {
        name: pp,
        stepsDone: new Set
      }, dp()
    }

    function mp() {
      (ip || 0 !== qp.size || 0 !== Cp.size) && (ip = null, qp.clear(), Cp.clear(), dp())
    }

    function Wp(pp, op) {
      const gp = op ? pp : jp === pp ? null : jp;
      gp !== jp && (jp = gp, dp())
    }

    function cp(pp, op) {
      Up.has(pp) === op && (op ? Up.delete(pp) : Up.add(pp), dp())
    }

    function Gp(pp) {
      return rp.add(pp), () => {
        rp.delete(pp)
      }
    }
  },
  9166: () => {}
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);