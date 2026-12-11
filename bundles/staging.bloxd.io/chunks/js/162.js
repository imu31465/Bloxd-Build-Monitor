export const id = 162;
export const ids = [162];
export const modules = {
  37307: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      MetaInventoryTutorial: () => bx
    });
    Hx(8916);
    var Kx = Hx(76),
      rx = Hx(89),
      vx = Hx(1857),
      Bx = Hx(25),
      ox = Hx(11386),
      fx = Hx(1391),
      cx = Hx(1772),
      Tx = Hx(1670),
      px = Hx(37310),
      hx = Hx(1326),
      Px = Hx(6127),
      Zx = Hx(8935),
      jx = Hx(6967),
      Yx = Hx(4902),
      Sx = Hx(1482);
    const dx = {
        giftVoucher: "metaInventory:tutorialVoucher",
        xpBoost: "metaInventory:tutorialBoost",
        giftDiscount: "metaInventory:tutorialDiscount",
        gameGold: "metaInventory:tutorialGold"
      },
      Gx = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
      ux = ".AccountSettingsViewProfile",
      ax = '.SettingsMenu [data-menu-tab="account"]',
      Rx = "[data-meta-inventory-row]";
    let tx = !1;

    function Ax(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      for (const Hx of document.querySelectorAll(xx)) {
        const xx = Hx.getBoundingClientRect(),
          Kx = xx.width > 0 && xx.height > 0 && (Ex || xx.bottom > 0 && xx.right > 0 && xx.top < window.innerHeight && xx.left < window.innerWidth),
          rx = "function" !== typeof Hx.checkVisibility || Hx.checkVisibility({
            opacityProperty: !0,
            visibilityProperty: !0
          });
        if (Kx && rx) return Hx
      }
      return null
    }

    function bx() {
      var xx;
      const {
        t: Ex
      } = (0, fx.J)(), {
        userContext: Hx
      } = (0, hx.c)(), bx = (0, Yx.x)(Hx), {
        pathname: Qx
      } = (0, vx.r)(), {
        gameState: nx
      } = (0, Bx.j)(["gameState"]), {
        settingsOpen: wx,
        otherMenuOpen: Dx
      } = (0, Zx.g)(), [Fx, Xx] = (0, Kx.useState)(null), [qx, gx] = (0, Kx.useState)(!1), Vx = (0, Kx.useRef)(null), [Ix, lx] = (0, Kx.useState)(tx), yx = null !== (xx = null === bx || void 0 === bx ? void 0 : bx.items[bx.items.length - 1]) && void 0 !== xx ? xx : null, Ux = !Ix && null !== bx && !bx.tutorialSeen && null !== yx && "landingPage" === nx && Qx !== jx.b && !Dx;
      (0, Kx.useEffect)((() => {
        if (Xx(null), gx(!1), !Ux) return;
        let xx = 0;
        const Ex = () => {
          const Ex = function(xx) {
            if (xx) {
              const xx = Ax(ux, !0);
              if (xx) return {
                element: xx,
                step: "viewProfile"
              };
              const Ex = Ax(ax, !0);
              return Ex && {
                element: Ex,
                step: "accountTab"
              }
            }
            const Ex = Ax(Rx, !0);
            if (Ex) return {
              element: Ex,
              step: "row"
            };
            const Hx = Ax(Gx);
            return Hx && {
              element: Hx,
              step: "opener"
            }
          }(wx);
          Xx((xx => null !== xx && null !== Ex && xx.element === Ex.element && xx.step === Ex.step ? xx : Ex)), xx++, null === Ex && xx >= 6 && gx(!0)
        };
        Ex();
        const Hx = setInterval(Ex, 500);
        return () => {
          clearInterval(Hx)
        }
      }), [Ux, wx, Qx]);
      const kx = Ux && null !== yx && (null !== Fx || null === Fx && qx && !wx),
        Mx = null === Fx || "row" === Fx.step,
        Jx = Mx ? () => {
          (0, Yx.k)(Hx, !0)
        } : () => {
          tx = !0, lx(!0)
        };
      if ((0, ox.s)("popup", Vx, Jx, kx), !kx) return null;
      let ex;
      ex = null === Fx ? `${Ex(dx[yx.kind])} ${Ex("metaInventory:tutorialWhere")}` : "opener" === Fx.step ? `${Ex(dx[yx.kind])} ${Ex("metaInventory:tutorialOpener")}` : "accountTab" === Fx.step ? Ex("metaInventory:tutorialAccount") : "viewProfile" === Fx.step ? Ex("metaInventory:tutorialViewProfile") : Ex("metaInventory:tutorialRow");
      const mx = (0, Sx.jsxs)(Sx.Fragment, {
        children: [(0, Sx.jsxs)("div", {
          className: "TutorialStepText MetaInventoryTutorialText",
          children: [null !== Fx && (0, Sx.jsx)(Px.e, {}), (0, Sx.jsx)("span", {
            children: ex
          })]
        }), (0, Sx.jsx)("div", {
          className: "TutorialStepButtons",
          children: (0, Sx.jsx)(cx.i, {
            className: "TutorialStepButton",
            padDefaultFocus: !0,
            onClick: Jx,
            children: Ex(Mx ? "tutorial:done" : "metaInventory:later")
          })
        })]
      });
      return null === Fx ? (0, rx.createPortal)((0, Sx.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Sx.jsxs)("div", {
          ref: Vx,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: [(0, Sx.jsx)(Px.e, {
            className: "MetaInventoryTutorialIcon"
          }), mx]
        })
      }), (0, Tx.l)()) : (0, Sx.jsx)(px.f, {
        target: Fx.element,
        placement: "row" === Fx.step ? "top" : "accountTab" === Fx.step ? "bottom-start" : "bottom",
        boxRef: Vx,
        children: mx
      })
    }
  },
  8935: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Bx,
      g: () => vx
    });
    var Kx = Hx(452),
      rx = Hx(25);

    function vx() {
      const {
        openEverythingMenuName: xx
      } = (0, rx.j)(["openEverythingMenuName"]), Ex = xx === Kx.l.SETTINGS;
      return {
        settingsOpen: Ex,
        otherMenuOpen: null !== xx && !Ex
      }
    }

    function Bx() {
      rx.d.set({
        gameState: "landingPage",
        openEverythingMenuName: null,
        openInGameMenuName: null
      })
    }
  },
  37310: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Ax,
      f: () => Rx,
      j: () => tx,
      l: () => Zx
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(76),
      Bx = Hx(89),
      ox = Hx(1676),
      fx = Hx(1772),
      cx = Hx(1670),
      Tx = Hx(1497),
      px = Hx(1391),
      hx = Hx(37319),
      Px = Hx(1482);

    function Zx(xx) {
      const [Ex, Hx] = (0, vx.useState)((() => (0, hx.l)(xx)));
      return (0, vx.useEffect)((() => (Hx((0, hx.l)(xx)), (0, hx.D)((() => {
        Hx((0, hx.l)(xx))
      })))), [xx]), Ex
    }

    function jx(xx, Ex) {
      "function" === typeof xx ? xx(Ex) : xx && (xx.current = Ex)
    }

    function Yx(xx) {
      let {
        tutorial: Ex,
        step: Hx,
        enabled: Kx = !0
      } = xx;
      const rx = Zx(Ex);
      return Kx && rx === Hx
    }

    function Sx(xx, Ex) {
      const Hx = (0, hx.o)(xx),
        Kx = Hx.indexOf(Ex);
      return !Hx.slice(Kx + 1).some((Ex => (0, hx.r)(xx, Ex)))
    }

    function dx(xx, Ex, Hx, Kx) {
      let {
        tutorial: rx,
        step: vx,
        waitForClick: Bx = !1,
        onPrevious: ox
      } = xx;
      const fx = Ex && (0, hx.q)(rx, vx),
        cx = Ex && !Sx(rx, vx),
        px = Bx ? Kx : Hx;
      let Px = null;
      fx ? Px = () => {
        null === ox || void 0 === ox || ox(), (0, hx.p)(rx, vx)
      } : cx && (Px = () => {
        (0, hx.j)(rx)
      }), (0, Tx.t)("popup", null !== px && void 0 !== px ? px : Hx, Px, Ex && null !== px, null, fx ? void 0 : "controller:menusSkipTutorial")
    }

    function Gx(xx) {
      let {
        tutorial: Ex,
        step: Hx,
        text: Kx,
        waitForClick: rx = !1,
        onPrevious: vx
      } = xx;
      const {
        t: Bx
      } = (0, px.J)(), ox = Sx(Ex, Hx);
      return (0, Px.jsxs)(Px.Fragment, {
        children: [(0, Px.jsx)("div", {
          className: "TutorialStepText",
          children: Kx
        }), (0, Px.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, hx.q)(Ex, Hx) && (0, Px.jsx)(fx.i, {
            className: "TutorialStepButton",
            onClick: () => {
              null === vx || void 0 === vx || vx(), (0, hx.p)(Ex, Hx)
            },
            children: Bx("tutorial:back")
          }), !rx && (0, Px.jsx)(fx.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, hx.e)(Hx)
            },
            padDefaultFocus: !0,
            children: Bx(ox ? "tutorial:done" : "tutorial:next")
          }), !ox && (0, Px.jsx)(fx.i, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, hx.j)(Ex)
            },
            children: Bx("tutorial:skip")
          })]
        })]
      })
    }
    const ux = 6;

    function ax(xx) {
      let {
        rect: Ex,
        margin: Hx
      } = xx;
      const Kx = Math.max(0, Ex.top - Hx),
        rx = Ex.bottom + Hx,
        vx = Math.max(0, Ex.left - Hx),
        Bx = Ex.right + Hx;
      return (0, Px.jsxs)(Px.Fragment, {
        children: [(0, Px.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Kx
          }
        }), (0, Px.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: rx,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Px.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Kx,
            left: 0,
            width: vx,
            height: rx - Kx
          }
        }), (0, Px.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Kx,
            left: Bx,
            right: 0,
            height: rx - Kx
          }
        })]
      })
    }

    function Rx(xx) {
      let {
        target: Ex,
        placement: Hx,
        boxRef: Kx,
        className: fx,
        spotlight: Tx = !0,
        spotlightMargin: px = ux,
        children: hx
      } = xx;
      const {
        getArrowProps: Zx,
        getTooltipProps: jx,
        setTooltipRef: Yx,
        setTriggerRef: Sx,
        update: dx
      } = (0, ox.c)({
        placement: Hx,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, px]
      });
      (0, vx.useLayoutEffect)((() => {
        Sx(Ex)
      }), [Ex, Sx]);
      const Gx = function(xx, Ex) {
        const [Hx, Kx] = (0, vx.useState)(null);
        return (0, vx.useEffect)((() => {
          if (!Ex || !xx) return void Kx(null);
          let Hx = 0,
            rx = null;
          const vx = () => {
            const Ex = xx.getBoundingClientRect();
            rx && Ex.left === rx.left && Ex.top === rx.top && Ex.width === rx.width && Ex.height === rx.height || (rx = Ex, Kx(Ex)), Hx = requestAnimationFrame(vx)
          };
          return vx(), () => {
            cancelAnimationFrame(Hx)
          }
        }), [xx, Ex]), Hx
      }(Ex, Tx);
      (0, vx.useEffect)((() => {
        null === dx || void 0 === dx || dx()
      }), [Gx, dx]), (0, vx.useEffect)((() => {
        if (Tx || !Ex || !dx) return;
        const xx = new ResizeObserver((() => {
          dx()
        }));
        return xx.observe(Ex), Ex.parentElement && xx.observe(Ex.parentElement), () => {
          xx.disconnect()
        }
      }), [Ex, Tx, dx]), (0, vx.useEffect)((() => {
        Tx && (null === Ex || void 0 === Ex || Ex.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Ex, Tx]);
      const Rx = (0, vx.useCallback)((xx => {
        Yx(xx), Kx && (Kx.current = xx)
      }), [Yx, Kx]);
      return (0, Bx.createPortal)((0, Px.jsxs)(Px.Fragment, {
        children: [Gx && (0, Px.jsx)(ax, {
          rect: Gx,
          margin: px
        }), (0, Px.jsxs)("div", {
          ref: Rx,
          ...jx({
            className: rx()("tooltip-container SmallTextLight TutorialStep", fx)
          }),
          children: [hx, (0, Px.jsx)("div", {
            ...Zx({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, cx.l)())
    }
    const tx = (0, vx.forwardRef)((function(xx, Ex) {
      let {
        placement: Hx = "right",
        children: Kx,
        ...rx
      } = xx;
      const Bx = Yx(rx),
        ox = (0, vx.useRef)(null),
        fx = (0, vx.useRef)(null);
      dx(rx, Bx, ox, fx);
      const [cx, Tx] = (0, vx.useState)(null), px = Kx.ref, hx = (0, vx.useCallback)((xx => {
        fx.current = xx, Tx(xx), jx(Ex, xx), jx(px, xx)
      }), [Ex, px]);
      return (0, Px.jsxs)(Px.Fragment, {
        children: [(0, vx.cloneElement)(Kx, {
          ref: hx
        }), Bx && (0, Px.jsx)(Rx, {
          target: cx,
          placement: Hx,
          boxRef: ox,
          children: (0, Px.jsx)(Gx, {
            ...rx
          })
        })]
      })
    }));

    function Ax(xx) {
      const Ex = Yx(xx),
        Hx = (0, vx.useRef)(null);
      return dx(xx, Ex, Hx, null), Ex ? (0, Bx.createPortal)((0, Px.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Px.jsx)("div", {
          ref: Hx,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Px.jsx)(Gx, {
            ...xx
          })
        })
      }), (0, cx.l)()) : null
    }
  },
  11386: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Px,
      f: () => hx,
      i: () => rx.j,
      m: () => rx.l,
      p: () => rx.p,
      s: () => rx.t
    });
    var Kx = Hx(2922),
      rx = Hx(1497);
    const vx = xx => {
        const Ex = [];
        let Hx = xx;
        for (; Hx && Hx !== document.body;) {
          const xx = getComputedStyle(Hx).zIndex;
          "auto" !== xx && Ex.push(Number(xx) || 0), Hx = Hx.parentElement
        }
        return Ex.reverse()
      },
      Bx = (xx, Ex) => {
        const Hx = ((xx, Ex) => {
          const Hx = Math.max(xx.length, Ex.length);
          for (let vx = 0; vx < Hx; vx++) {
            var Kx, rx;
            const Hx = (null !== (Kx = xx[vx]) && void 0 !== Kx ? Kx : 0) - (null !== (rx = Ex[vx]) && void 0 !== rx ? rx : 0);
            if (0 !== Hx) return Hx
          }
          return 0
        })(vx(xx), vx(Ex));
        if (0 !== Hx) return Hx > 0;
        if (xx.contains(Ex)) return !1;
        if (Ex.contains(xx)) return !0;
        const Kx = xx.compareDocumentPosition(Ex);
        return !!(Kx & Node.DOCUMENT_POSITION_PRECEDING) || !(Kx & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      ox = (xx, Ex) => {
        var Hx;
        return null !== (Hx = Bx(xx.root, Ex.root)) && void 0 !== Hx ? Hx : xx.order > Ex.order
      },
      fx = (xx, Ex) => Ex.some((Ex => !Ex.contains(xx) && !xx.contains(Ex) && !0 === Bx(Ex, xx)));
    let cx = null,
      Tx = null,
      px = -1;
    const hx = () => {
        var xx;
        const Ex = null === (xx = document.timeline) || void 0 === xx ? void 0 : xx.currentTime,
          Hx = "number" === typeof Ex ? Ex : null;
        if (null !== Hx && Hx === Tx && px === (0, rx.e)()) return cx;
        let vx = null;
        const Bx = [],
          hx = [...document.querySelectorAll("[data-pad-covers]")].filter(Kx.r);
        for (const cx of (0, rx.g)()) {
          const xx = cx.getRoot(),
            Ex = !!xx && (0, Kx.r)(xx) && !fx(xx, hx);
          if (cx.shown && !Ex && Bx.push(cx), cx.shown = Ex, !xx || !Ex) continue;
          const Hx = {
            layer: cx,
            root: xx,
            order: cx.order
          };
          vx && !ox(Hx, vx) || (vx = Hx)
        }
        cx = vx, Tx = Hx, px = (0, rx.e)();
        for (const Kx of Bx)(0, rx.h)(Kx);
        return cx
      },
      Px = () => {
        const xx = hx();
        return !(null === xx || void 0 === xx || !xx.layer.close) && (xx.layer.close(), Tx = null, !0)
      }
  },
  37319: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      B: () => gx,
      D: () => yx,
      d: () => fx,
      e: () => wx,
      f: () => ox,
      j: () => qx,
      l: () => Qx,
      o: () => Rx,
      p: () => Xx,
      q: () => Fx,
      r: () => bx,
      v: () => Vx,
      x: () => Ix,
      y: () => lx
    });
    var Kx = Hx(42);
    const rx = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      vx = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Bx = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      ox = vx.filter((xx => "docsButton" !== xx)),
      fx = Bx.filter((xx => "aiHelperButton" !== xx)),
      cx = "codeEditorTutorials",
      Tx = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      px = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let hx = null,
      Px = null;
    const Zx = new Set,
      jx = new Set;
    let Yx = null;
    const Sx = new Set,
      dx = new Set;

    function Gx() {
      dx.forEach((xx => {
        xx()
      }))
    }

    function ux() {
      if (!hx) {
        const xx = Kx.j.getItem(cx);
        hx = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof xx && null !== xx ? xx : {}
        }
      }
      return hx
    }

    function ax(xx) {
      const Ex = ux();
      Ex[xx] || (hx = {
        ...Ex,
        [xx]: !0
      }, Kx.j.setItem(cx, hx))
    }

    function Rx(xx) {
      return "docsOverview" === xx ? vx : "aiHelperOverview" === xx ? Bx : Px ? rx[Px] : []
    }

    function tx(xx) {
      return ("worldCodeButton" !== xx || !ux().worldCodeIntroShown) && !Sx.has(xx)
    }

    function Ax(xx) {
      var Ex;
      return (null === (Ex = Yx) || void 0 === Ex ? void 0 : Ex.name) === xx ? Yx.stepsDone : Zx
    }

    function bx(xx, Ex) {
      if (! function(xx) {
          return Yx ? Yx.name === xx : "welcome" === xx
        }(xx) || !tx(Ex) || Ax(xx).has(Ex)) return !1;
      if (Yx) return !0;
      const Hx = Tx[Ex];
      return Hx ? !ux()[Hx] || jx.has(Ex) : !ux()[px[xx]]
    }

    function Qx(xx) {
      var Ex;
      return null !== (Ex = Rx(xx).find((Ex => bx(xx, Ex)))) && void 0 !== Ex ? Ex : null
    }

    function nx(xx) {
      var Ex;
      ax(px[xx]), (null === (Ex = Yx) || void 0 === Ex ? void 0 : Ex.name) === xx && (Yx = null)
    }

    function wx(xx) {
      const Ex = (Yx ? [Yx.name] : ["welcome", "docsOverview"]).find((Ex => Qx(Ex) === xx));
      if (!Ex) return;
      Ax(Ex).add(xx);
      const Hx = Tx[xx];
      Hx && (ax(Hx), Yx || jx.add(xx)), null === Qx(Ex) && nx(Ex), Gx()
    }

    function Dx(xx, Ex) {
      const Hx = Rx(xx),
        Kx = Ax(xx);
      for (let rx = Hx.indexOf(Ex) - 1; rx >= 0; rx--)
        if (Kx.has(Hx[rx]) && tx(Hx[rx])) return Hx[rx];
      return null
    }

    function Fx(xx, Ex) {
      return null !== Dx(xx, Ex)
    }

    function Xx(xx, Ex) {
      const Hx = Dx(xx, Ex);
      Hx && (Ax(xx).delete(Hx), Gx())
    }

    function qx(xx) {
      nx(xx), "welcome" === xx && Rx("welcome").forEach((xx => {
        const Ex = Tx[xx];
        Ex && ax(Ex)
      })), Gx()
    }

    function gx(xx) {
      Yx = {
        name: xx,
        stepsDone: new Set
      }, Gx()
    }

    function Vx() {
      (Yx || 0 !== Zx.size || 0 !== jx.size) && (Yx = null, Zx.clear(), jx.clear(), Gx())
    }

    function Ix(xx, Ex) {
      const Hx = Ex ? xx : Px === xx ? null : Px;
      Hx !== Px && (Px = Hx, Gx())
    }

    function lx(xx, Ex) {
      Sx.has(xx) === Ex && (Ex ? Sx.delete(xx) : Sx.add(xx), Gx())
    }

    function yx(xx) {
      return dx.add(xx), () => {
        dx.delete(xx)
      }
    }
  },
  8916: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);