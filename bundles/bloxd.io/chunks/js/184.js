export const id = 184;
export const ids = [184];
export const modules = {
  38852: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      MetaInventoryTutorial: () => tk
    });
    jk(9898);
    var rk = jk(76),
      Yk = jk(94),
      Qk = jk(2044),
      wk = jk(21),
      Tk = jk(12584),
      ck = jk(1528),
      yk = jk(1970),
      Uk = jk(1842),
      Ak = jk(38855),
      Ck = jk(1454),
      Ek = jk(6674),
      Gk = jk(460),
      Lk = jk(1386),
      Dk = jk(1397),
      bk = jk(1828),
      Bk = jk(5320);

    function Ik() {
      const kk = (0, Lk.l)();
      if (function() {
          const [kk, Rk] = (0, rk.useState)((() => bk.NotificationProvider.hasPopup()));
          return (0, rk.useEffect)((() => {
            const kk = () => {
              Rk(bk.NotificationProvider.hasPopup())
            };
            return kk(), bk.NotificationProvider.subscribePopupChanges(kk)
          }), []), kk
        }()) return "other";
      if (0 === kk.length) return null;
      if ((0, Dk.j)(kk)) return "hub";
      const Rk = (0, Dk.p)(kk);
      return Rk === Gk.r.SETTINGS ? "settings" : Rk === Gk.r.SEASON_PASS && (0, Bk.C)() ? "blockPass" : "other"
    }
    var dk = jk(7593),
      lk = jk(1413);
    const Sk = {
        giftVoucher: "metaInventory:tutorialVoucher",
        xpBoost: "metaInventory:tutorialBoost",
        gameGold: "metaInventory:tutorialGold"
      },
      qk = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
      nk = ".PauseMenuHub .PauseMenuSettings",
      Kk = ".EverythingMenuCloseButton",
      ak = ".AccountSettingsViewProfile",
      pk = '[data-menu-tab="account"]',
      zk = ".MenuBarTabsDropdown",
      Fk = "[data-meta-inventory-row]";
    let Hk = !1;

    function Zk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      for (const jk of document.querySelectorAll(kk)) {
        const kk = jk.getBoundingClientRect(),
          rk = kk.width > 0 && kk.height > 0 && (Rk || kk.bottom > 0 && kk.right > 0 && kk.top < window.innerHeight && kk.left < window.innerWidth),
          Yk = "function" !== typeof jk.checkVisibility || jk.checkVisibility({
            opacityProperty: !0,
            visibilityProperty: !0
          });
        if (rk && Yk) return jk
      }
      return null
    }

    function tk() {
      var kk;
      const {
        t: Rk
      } = (0, ck.D)(), {
        userContext: jk
      } = (0, Ck.d)(), Gk = (0, Bk.A)(jk), {
        pathname: Lk
      } = (0, Qk.v)(), {
        gameState: Dk
      } = (0, wk.p)(["gameState"]), bk = Ik(), [tk, Xk] = (0, rk.useState)(null), [xk, Jk] = (0, rk.useState)(!1), Nk = (0, rk.useRef)(null), [vk, fk] = (0, rk.useState)(Hk), ik = null !== (kk = null === Gk || void 0 === Gk ? void 0 : Gk.items[Gk.items.length - 1]) && void 0 !== kk ? kk : null, Vk = !vk && null !== Gk && !Gk.tutorialSeen && null !== ik && "landingPage" === Dk && Lk !== dk.d && "other" !== bk;
      (0, rk.useEffect)((() => {
        if (Xk(null), Jk(!1), !Vk) return;
        let kk = 0;
        const Rk = () => {
          const Rk = function(kk) {
            if ("blockPass" === kk) {
              const kk = Zk(Kk, !0);
              return kk && {
                element: kk,
                step: "blockPassExit"
              }
            }
            if ("hub" === kk) {
              const kk = Zk(nk, !0);
              return kk && {
                element: kk,
                step: "hubSettings"
              }
            }
            if ("settings" === kk) {
              var Rk;
              const kk = Zk(ak, !0);
              if (kk) return {
                element: kk,
                step: "viewProfile"
              };
              const jk = null !== (Rk = Zk(pk, !0)) && void 0 !== Rk ? Rk : Zk(zk, !0);
              return jk && {
                element: jk,
                step: "accountTab"
              }
            }
            const jk = Zk(Fk, !0);
            if (jk) return {
              element: jk,
              step: "row"
            };
            const rk = Zk(qk);
            return rk && {
              element: rk,
              step: "opener"
            }
          }(bk);
          Xk((kk => null !== kk && null !== Rk && kk.element === Rk.element && kk.step === Rk.step ? kk : Rk)), kk++, null === Rk && kk >= 6 && Jk(!0)
        };
        Rk();
        const jk = setInterval(Rk, 500);
        return () => {
          clearInterval(jk)
        }
      }), [Vk, bk, Lk]);
      const sk = Vk && null !== ik && (null !== tk || null === tk && xk && null === bk),
        uk = null === tk || "row" === tk.step,
        Pk = uk ? () => {
          (0, Bk.l)(jk, !0)
        } : () => {
          Hk = !0, fk(!0)
        },
        mk = null !== tk && "blockPassExit" === tk.step;
      if ((0, Tk.r)("popup", Nk, Pk, sk && !mk), !sk) return null;
      let hk;
      hk = null === tk ? `${Rk(Sk[ik.kind])} ${Rk("metaInventory:tutorialWhere")}` : "opener" === tk.step ? `${Rk(Sk[ik.kind])} ${Rk("metaInventory:tutorialOpener")}` : "blockPassExit" === tk.step ? `${Rk(Sk.xpBoost)} ${Rk("metaInventory:tutorialOpener")}` : "hubSettings" === tk.step ? Rk("metaInventory:tutorialOpener") : "accountTab" === tk.step ? Rk("metaInventory:tutorialAccount") : "viewProfile" === tk.step ? Rk("metaInventory:tutorialViewProfile") : Rk("metaInventory:tutorialRow");
      const gk = (0, lk.jsxs)(lk.Fragment, {
        children: [(0, lk.jsxs)("div", {
          className: "TutorialStepText MetaInventoryTutorialText",
          children: [null !== tk && (0, lk.jsx)(Ek.c, {}), (0, lk.jsx)("span", {
            children: hk
          })]
        }), (0, lk.jsx)("div", {
          className: "TutorialStepButtons",
          children: (0, lk.jsx)(yk.e, {
            className: "TutorialStepButton",
            padDefaultFocus: !0,
            onClick: Pk,
            children: Rk(uk ? "tutorial:done" : "metaInventory:later")
          })
        })]
      });
      return null === tk ? (0, Yk.createPortal)((0, lk.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, lk.jsxs)("div", {
          ref: Nk,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: [(0, lk.jsx)(Ek.c, {
            className: "MetaInventoryTutorialIcon"
          }), gk]
        })
      }), (0, Uk.i)()) : (0, lk.jsx)(Ak.e, {
        target: tk.element,
        placement: "row" === tk.step ? "top" : "accountTab" === tk.step ? "bottom-start" : "bottom",
        boxRef: Nk,
        spotlight: !mk,
        children: gk
      })
    }
  },
  38855: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => nk,
      e: () => Sk,
      f: () => qk,
      j: () => Gk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(76),
      wk = jk(94),
      Tk = jk(1847),
      ck = jk(1970),
      yk = jk(1842),
      Uk = jk(1618),
      Ak = jk(1528),
      Ck = jk(38860),
      Ek = jk(1413);

    function Gk(kk) {
      const [Rk, jk] = (0, Qk.useState)((() => (0, Ck.m)(kk)));
      return (0, Qk.useEffect)((() => (jk((0, Ck.m)(kk)), (0, Ck.M)((() => {
        jk((0, Ck.m)(kk))
      })))), [kk]), Rk
    }

    function Lk(kk, Rk) {
      "function" === typeof kk ? kk(Rk) : kk && (kk.current = Rk)
    }

    function Dk(kk) {
      let {
        tutorial: Rk,
        step: jk,
        enabled: rk = !0
      } = kk;
      const Yk = Gk(Rk);
      return rk && Yk === jk
    }

    function bk(kk, Rk) {
      const jk = (0, Ck.n)(kk),
        rk = jk.indexOf(Rk);
      return !jk.slice(rk + 1).some((Rk => (0, Ck.y)(kk, Rk)))
    }

    function Bk(kk, Rk, jk, rk) {
      let {
        tutorial: Yk,
        step: Qk,
        waitForClick: wk = !1,
        onPrevious: Tk
      } = kk;
      const ck = Rk && (0, Ck.v)(Yk, Qk),
        yk = Rk && !bk(Yk, Qk),
        Ak = wk ? rk : jk;
      let Ek = null;
      ck ? Ek = () => {
        null === Tk || void 0 === Tk || Tk(), (0, Ck.r)(Yk, Qk)
      } : yk && (Ek = () => {
        (0, Ck.l)(Yk)
      }), (0, Uk.y)("popup", null !== Ak && void 0 !== Ak ? Ak : jk, Ek, Rk && null !== Ak, null, ck ? void 0 : "controller:menusSkipTutorial")
    }

    function Ik(kk) {
      let {
        tutorial: Rk,
        step: jk,
        text: rk,
        waitForClick: Yk = !1,
        onPrevious: Qk
      } = kk;
      const {
        t: wk
      } = (0, Ak.D)(), Tk = bk(Rk, jk);
      return (0, Ek.jsxs)(Ek.Fragment, {
        children: [(0, Ek.jsx)("div", {
          className: "TutorialStepText",
          children: rk
        }), (0, Ek.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, Ck.v)(Rk, jk) && (0, Ek.jsx)(ck.e, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Qk || void 0 === Qk || Qk(), (0, Ck.r)(Rk, jk)
            },
            children: wk("tutorial:back")
          }), !Yk && (0, Ek.jsx)(ck.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Ck.f)(jk)
            },
            padDefaultFocus: !0,
            children: wk(Tk ? "tutorial:done" : "tutorial:next")
          }), !Tk && (0, Ek.jsx)(ck.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Ck.l)(Rk)
            },
            children: wk("tutorial:skip")
          })]
        })]
      })
    }
    const dk = 6;

    function lk(kk) {
      let {
        rect: Rk,
        margin: jk
      } = kk;
      const rk = Math.max(0, Rk.top - jk),
        Yk = Rk.bottom + jk,
        Qk = Math.max(0, Rk.left - jk),
        wk = Rk.right + jk;
      return (0, Ek.jsxs)(Ek.Fragment, {
        children: [(0, Ek.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: rk
          }
        }), (0, Ek.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Yk,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Ek.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: rk,
            left: 0,
            width: Qk,
            height: Yk - rk
          }
        }), (0, Ek.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: rk,
            left: wk,
            right: 0,
            height: Yk - rk
          }
        })]
      })
    }

    function Sk(kk) {
      let {
        target: Rk,
        placement: jk,
        boxRef: rk,
        className: ck,
        spotlight: Uk = !0,
        spotlightMargin: Ak = dk,
        children: Ck
      } = kk;
      const {
        getArrowProps: Gk,
        getTooltipProps: Lk,
        setTooltipRef: Dk,
        setTriggerRef: bk,
        update: Bk
      } = (0, Tk.d)({
        placement: jk,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, Ak]
      });
      (0, Qk.useLayoutEffect)((() => {
        bk(Rk)
      }), [Rk, bk]);
      const Ik = function(kk, Rk) {
        const [jk, rk] = (0, Qk.useState)(null);
        return (0, Qk.useEffect)((() => {
          if (!Rk || !kk) return void rk(null);
          let jk = 0,
            Yk = null;
          const Qk = () => {
            const Rk = kk.getBoundingClientRect();
            Yk && Rk.left === Yk.left && Rk.top === Yk.top && Rk.width === Yk.width && Rk.height === Yk.height || (Yk = Rk, rk(Rk)), jk = requestAnimationFrame(Qk)
          };
          return Qk(), () => {
            cancelAnimationFrame(jk)
          }
        }), [kk, Rk]), jk
      }(Rk, Uk);
      (0, Qk.useEffect)((() => {
        null === Bk || void 0 === Bk || Bk()
      }), [Ik, Bk]), (0, Qk.useEffect)((() => {
        if (Uk || !Rk || !Bk) return;
        const kk = new ResizeObserver((() => {
          Bk()
        }));
        return kk.observe(Rk), Rk.parentElement && kk.observe(Rk.parentElement), () => {
          kk.disconnect()
        }
      }), [Rk, Uk, Bk]), (0, Qk.useEffect)((() => {
        Uk && (null === Rk || void 0 === Rk || Rk.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Rk, Uk]);
      const Sk = (0, Qk.useCallback)((kk => {
        Dk(kk), rk && (rk.current = kk)
      }), [Dk, rk]);
      return (0, wk.createPortal)((0, Ek.jsxs)(Ek.Fragment, {
        children: [Ik && (0, Ek.jsx)(lk, {
          rect: Ik,
          margin: Ak
        }), (0, Ek.jsxs)("div", {
          ref: Sk,
          ...Lk({
            className: Yk()("tooltip-container SmallTextLight TutorialStep", ck)
          }),
          children: [Ck, (0, Ek.jsx)("div", {
            ...Gk({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, yk.i)())
    }
    const qk = (0, Qk.forwardRef)((function(kk, Rk) {
      let {
        placement: jk = "right",
        children: rk,
        ...Yk
      } = kk;
      const wk = Dk(Yk),
        Tk = (0, Qk.useRef)(null),
        ck = (0, Qk.useRef)(null);
      Bk(Yk, wk, Tk, ck);
      const [yk, Uk] = (0, Qk.useState)(null), Ak = rk.ref, Ck = (0, Qk.useCallback)((kk => {
        ck.current = kk, Uk(kk), Lk(Rk, kk), Lk(Ak, kk)
      }), [Rk, Ak]);
      return (0, Ek.jsxs)(Ek.Fragment, {
        children: [(0, Qk.cloneElement)(rk, {
          ref: Ck
        }), wk && (0, Ek.jsx)(Sk, {
          target: yk,
          placement: jk,
          boxRef: Tk,
          children: (0, Ek.jsx)(Ik, {
            ...Yk
          })
        })]
      })
    }));

    function nk(kk) {
      const Rk = Dk(kk),
        jk = (0, Qk.useRef)(null);
      return Bk(kk, Rk, jk, null), Rk ? (0, wk.createPortal)((0, Ek.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Ek.jsx)("div", {
          ref: jk,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Ek.jsx)(Ik, {
            ...kk
          })
        })
      }), (0, yk.i)()) : null
    }
  },
  12584: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Ek,
      d: () => Ck,
      h: () => Yk.o,
      j: () => Yk.r,
      n: () => Yk.u,
      r: () => Yk.y
    });
    var rk = jk(3168),
      Yk = jk(1618);
    const Qk = kk => {
        const Rk = [];
        let jk = kk;
        for (; jk && jk !== document.body;) {
          const kk = getComputedStyle(jk).zIndex;
          "auto" !== kk && Rk.push(Number(kk) || 0), jk = jk.parentElement
        }
        return Rk.reverse()
      },
      wk = (kk, Rk) => {
        const jk = ((kk, Rk) => {
          const jk = Math.max(kk.length, Rk.length);
          for (let Qk = 0; Qk < jk; Qk++) {
            var rk, Yk;
            const jk = (null !== (rk = kk[Qk]) && void 0 !== rk ? rk : 0) - (null !== (Yk = Rk[Qk]) && void 0 !== Yk ? Yk : 0);
            if (0 !== jk) return jk
          }
          return 0
        })(Qk(kk), Qk(Rk));
        if (0 !== jk) return jk > 0;
        if (kk.contains(Rk)) return !1;
        if (Rk.contains(kk)) return !0;
        const rk = kk.compareDocumentPosition(Rk);
        return !!(rk & Node.DOCUMENT_POSITION_PRECEDING) || !(rk & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      Tk = (kk, Rk) => {
        var jk;
        return null !== (jk = wk(kk.root, Rk.root)) && void 0 !== jk ? jk : kk.order > Rk.order
      },
      ck = (kk, Rk) => Rk.some((Rk => !Rk.contains(kk) && !kk.contains(Rk) && !0 === wk(Rk, kk)));
    let yk = null,
      Uk = null,
      Ak = -1;
    const Ck = () => {
        var kk;
        const Rk = null === (kk = document.timeline) || void 0 === kk ? void 0 : kk.currentTime,
          jk = "number" === typeof Rk ? Rk : null;
        if (null !== jk && jk === Uk && Ak === (0, Yk.e)()) return yk;
        let Qk = null;
        const wk = [],
          Ck = [...document.querySelectorAll("[data-pad-covers]")].filter(rk.v);
        for (const yk of (0, Yk.i)()) {
          const kk = yk.getRoot(),
            Rk = !!kk && (0, rk.v)(kk) && !ck(kk, Ck);
          if (yk.shown && !Rk && wk.push(yk), yk.shown = Rk, !kk || !Rk) continue;
          const jk = {
            layer: yk,
            root: kk,
            order: yk.order
          };
          Qk && !Tk(jk, Qk) || (Qk = jk)
        }
        yk = Qk, Uk = jk, Ak = (0, Yk.e)();
        for (const rk of wk)(0, Yk.l)(rk);
        return yk
      },
      Ek = () => {
        const kk = Ck();
        return !(null === kk || void 0 === kk || !kk.layer.close) && (kk.layer.close(), Uk = null, !0)
      }
  },
  38860: (kk, Rk, jk) => {
    jk.d(Rk, {
      B: () => xk,
      F: () => Jk,
      H: () => Nk,
      L: () => Xk,
      M: () => vk,
      b: () => ck,
      f: () => zk,
      i: () => Tk,
      l: () => tk,
      m: () => ak,
      n: () => Sk,
      r: () => Zk,
      v: () => Hk,
      y: () => Kk
    });
    var rk = jk(39);
    const Yk = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Qk = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      wk = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Tk = Qk.filter((kk => "docsButton" !== kk)),
      ck = wk.filter((kk => "aiHelperButton" !== kk)),
      yk = "codeEditorTutorials",
      Uk = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      Ak = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let Ck = null,
      Ek = null;
    const Gk = new Set,
      Lk = new Set;
    let Dk = null;
    const bk = new Set,
      Bk = new Set;

    function Ik() {
      Bk.forEach((kk => {
        kk()
      }))
    }

    function dk() {
      if (!Ck) {
        const kk = rk.k.getItem(yk);
        Ck = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof kk && null !== kk ? kk : {}
        }
      }
      return Ck
    }

    function lk(kk) {
      const Rk = dk();
      Rk[kk] || (Ck = {
        ...Rk,
        [kk]: !0
      }, rk.k.setItem(yk, Ck))
    }

    function Sk(kk) {
      return "docsOverview" === kk ? Qk : "aiHelperOverview" === kk ? wk : Ek ? Yk[Ek] : []
    }

    function qk(kk) {
      return ("worldCodeButton" !== kk || !dk().worldCodeIntroShown) && !bk.has(kk)
    }

    function nk(kk) {
      var Rk;
      return (null === (Rk = Dk) || void 0 === Rk ? void 0 : Rk.name) === kk ? Dk.stepsDone : Gk
    }

    function Kk(kk, Rk) {
      if (! function(kk) {
          return Dk ? Dk.name === kk : "welcome" === kk
        }(kk) || !qk(Rk) || nk(kk).has(Rk)) return !1;
      if (Dk) return !0;
      const jk = Uk[Rk];
      return jk ? !dk()[jk] || Lk.has(Rk) : !dk()[Ak[kk]]
    }

    function ak(kk) {
      var Rk;
      return null !== (Rk = Sk(kk).find((Rk => Kk(kk, Rk)))) && void 0 !== Rk ? Rk : null
    }

    function pk(kk) {
      var Rk;
      lk(Ak[kk]), (null === (Rk = Dk) || void 0 === Rk ? void 0 : Rk.name) === kk && (Dk = null)
    }

    function zk(kk) {
      const Rk = (Dk ? [Dk.name] : ["welcome", "docsOverview"]).find((Rk => ak(Rk) === kk));
      if (!Rk) return;
      nk(Rk).add(kk);
      const jk = Uk[kk];
      jk && (lk(jk), Dk || Lk.add(kk)), null === ak(Rk) && pk(Rk), Ik()
    }

    function Fk(kk, Rk) {
      const jk = Sk(kk),
        rk = nk(kk);
      for (let Yk = jk.indexOf(Rk) - 1; Yk >= 0; Yk--)
        if (rk.has(jk[Yk]) && qk(jk[Yk])) return jk[Yk];
      return null
    }

    function Hk(kk, Rk) {
      return null !== Fk(kk, Rk)
    }

    function Zk(kk, Rk) {
      const jk = Fk(kk, Rk);
      jk && (nk(kk).delete(jk), Ik())
    }

    function tk(kk) {
      pk(kk), "welcome" === kk && Sk("welcome").forEach((kk => {
        const Rk = Uk[kk];
        Rk && lk(Rk)
      })), Ik()
    }

    function Xk(kk) {
      Dk = {
        name: kk,
        stepsDone: new Set
      }, Ik()
    }

    function xk() {
      (Dk || 0 !== Gk.size || 0 !== Lk.size) && (Dk = null, Gk.clear(), Lk.clear(), Ik())
    }

    function Jk(kk, Rk) {
      const jk = Rk ? kk : Ek === kk ? null : Ek;
      jk !== Ek && (Ek = jk, Ik())
    }

    function Nk(kk, Rk) {
      bk.has(kk) === Rk && (Rk ? bk.delete(kk) : bk.add(kk), Ik())
    }

    function vk(kk) {
      return Bk.add(kk), () => {
        Bk.delete(kk)
      }
    }
  },
  9898: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);