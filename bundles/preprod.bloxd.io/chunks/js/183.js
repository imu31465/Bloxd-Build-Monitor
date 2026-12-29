export const id = 183;
export const ids = [183];
export const modules = {
  39857: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      MetaInventoryTutorial: () => Mk
    });
    Ck(10784);
    var Xk = Ck(62),
      Sk = Ck(83),
      Tk = Ck(2092),
      wk = Ck(21),
      ik = Ck(13623),
      Gk = Ck(1510),
      Vk = Ck(2007),
      Yk = Ck(1884),
      dk = Ck(39864),
      uk = Ck(1414),
      Kk = Ck(7350),
      Qk = Ck(447),
      Jk = Ck(1369),
      Pk = Ck(1386),
      xk = Ck(1874),
      ck = Ck(5155);

    function Ak() {
      const kk = (0, Jk.m)();
      if (function() {
          const [kk, ek] = (0, Xk.useState)((() => xk.NotificationProvider.hasPopup()));
          return (0, Xk.useEffect)((() => {
            const kk = () => {
              ek(xk.NotificationProvider.hasPopup())
            };
            return kk(), xk.NotificationProvider.subscribePopupChanges(kk)
          }), []), kk
        }()) return "other";
      if (0 === kk.length) return null;
      if ((0, Pk.o)(kk)) return "hub";
      const ek = (0, Pk.A)(kk);
      return ek === Qk.q.SETTINGS ? "settings" : ek === Qk.q.SEASON_PASS && (0, ck.F)() ? "blockPass" : "other"
    }
    var yk = Ck(8313),
      Uk = Ck(1402);
    const Rk = {
        giftVoucher: "metaInventory:tutorialVoucher",
        xpBoost: "metaInventory:tutorialBoost",
        gameGold: "metaInventory:tutorialGold"
      },
      lk = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
      pk = ".PauseMenuHub .PauseMenuSettings",
      nk = ".EverythingMenuCloseButton",
      fk = ".AccountSettingsViewProfile",
      Zk = '[data-menu-tab="account"]',
      ak = ".MenuBarTabsDropdown",
      qk = "[data-meta-inventory-row]";
    let bk = !1;

    function rk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      for (const Ck of document.querySelectorAll(kk)) {
        const kk = Ck.getBoundingClientRect(),
          Xk = kk.width > 0 && kk.height > 0 && (ek || kk.bottom > 0 && kk.right > 0 && kk.top < window.innerHeight && kk.left < window.innerWidth),
          Sk = "function" !== typeof Ck.checkVisibility || Ck.checkVisibility({
            opacityProperty: !0,
            visibilityProperty: !0
          });
        if (Xk && Sk) return Ck
      }
      return null
    }

    function Mk() {
      var kk;
      const {
        t: ek
      } = (0, Gk.D)(), {
        userContext: Ck
      } = (0, uk.b)(), Qk = (0, ck.E)(Ck), {
        pathname: Jk
      } = (0, Tk.x)(), {
        gameState: Pk
      } = (0, wk.r)(["gameState"]), xk = Ak(), [Mk, jk] = (0, Xk.useState)(null), [Lk, zk] = (0, Xk.useState)(!1), hk = (0, Xk.useRef)(null), [Dk, Ek] = (0, Xk.useState)(bk), sk = null !== (kk = null === Qk || void 0 === Qk ? void 0 : Qk.items[Qk.items.length - 1]) && void 0 !== kk ? kk : null, Ik = !Dk && null !== Qk && !Qk.tutorialSeen && null !== sk && "landingPage" === Pk && Jk !== yk.c && "other" !== xk;
      (0, Xk.useEffect)((() => {
        if (jk(null), zk(!1), !Ik) return;
        let kk = 0;
        const ek = () => {
          const ek = function(kk) {
            var ek;
            if ("blockPass" === kk) {
              const kk = rk(nk, !0);
              return kk && {
                element: kk,
                step: "blockPassExit"
              }
            }
            if ("hub" === kk) {
              const kk = rk(pk, !0);
              return kk && {
                element: kk,
                step: "hubSettings"
              }
            }
            if ("settings" === kk) {
              var Ck;
              const kk = rk(fk, !0);
              if (kk) return {
                element: kk,
                step: "viewProfile"
              };
              const ek = null !== (Ck = rk(Zk, !0)) && void 0 !== Ck ? Ck : rk(ak, !0);
              return ek && {
                element: ek,
                step: "accountTab"
              }
            }
            const Xk = rk(qk, !0);
            if (Xk) return {
              element: Xk,
              step: "row"
            };
            const Sk = rk(lk);
            return Sk && {
              element: null !== (ek = Sk.closest("[data-pad-reticle-box]")) && void 0 !== ek ? ek : Sk,
              step: "opener"
            }
          }(xk);
          jk((kk => null !== kk && null !== ek && kk.element === ek.element && kk.step === ek.step ? kk : ek)), kk++, null === ek && kk >= 6 && zk(!0)
        };
        ek();
        const Ck = setInterval(ek, 500);
        return () => {
          clearInterval(Ck)
        }
      }), [Ik, xk, Jk]);
      const tk = Ik && null !== sk && (null !== Mk || null === Mk && Lk && null === xk),
        Wk = null === Mk || "row" === Mk.step,
        Hk = Wk ? () => {
          (0, ck.h)(Ck, !0)
        } : () => {
          bk = !0, Ek(!0)
        },
        vk = null !== Mk && "blockPassExit" === Mk.step;
      if ((0, ik.m)("popup", hk, Hk, tk && !vk), !tk) return null;
      let mk;
      mk = null === Mk ? `${ek(Rk[sk.kind])} ${ek("metaInventory:tutorialWhere")}` : "opener" === Mk.step ? `${ek(Rk[sk.kind])} ${ek("metaInventory:tutorialOpener")}` : "blockPassExit" === Mk.step ? `${ek(Rk.xpBoost)} ${ek("metaInventory:tutorialOpener")}` : "hubSettings" === Mk.step ? ek("metaInventory:tutorialOpener") : "accountTab" === Mk.step ? ek("metaInventory:tutorialAccount") : "viewProfile" === Mk.step ? ek("metaInventory:tutorialViewProfile") : ek("metaInventory:tutorialRow");
      const Ok = (0, Uk.jsxs)(Uk.Fragment, {
        children: [(0, Uk.jsxs)("div", {
          className: "TutorialStepText MetaInventoryTutorialText",
          children: [null !== Mk && (0, Uk.jsx)(Kk.b, {}), (0, Uk.jsx)("span", {
            children: mk
          })]
        }), (0, Uk.jsx)("div", {
          className: "TutorialStepButtons",
          children: (0, Uk.jsx)(Vk.g, {
            className: "TutorialStepButton",
            padDefaultFocus: !0,
            onClick: Hk,
            children: ek(Wk ? "tutorial:done" : "metaInventory:later")
          })
        })]
      });
      return null === Mk ? (0, Sk.createPortal)((0, Uk.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Uk.jsxs)("div", {
          ref: hk,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: [(0, Uk.jsx)(Kk.b, {
            className: "MetaInventoryTutorialIcon"
          }), Ok]
        })
      }), (0, Yk.n)()) : (0, Uk.jsx)(dk.f, {
        target: Mk.element,
        placement: "row" === Mk.step ? "top" : "accountTab" === Mk.step ? "bottom-start" : "bottom",
        boxRef: hk,
        spotlight: !vk,
        children: Ok
      })
    }
  },
  39864: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => pk,
      f: () => Rk,
      h: () => lk,
      j: () => Qk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(62),
      wk = Ck(83),
      ik = Ck(1893),
      Gk = Ck(2007),
      Vk = Ck(1884),
      Yk = Ck(1596),
      dk = Ck(1510),
      uk = Ck(39870),
      Kk = Ck(1402);

    function Qk(kk) {
      const [ek, Ck] = (0, Tk.useState)((() => (0, uk.k)(kk)));
      return (0, Tk.useEffect)((() => (Ck((0, uk.k)(kk)), (0, uk.G)((() => {
        Ck((0, uk.k)(kk))
      })))), [kk]), ek
    }

    function Jk(kk, ek) {
      "function" === typeof kk ? kk(ek) : kk && (kk.current = ek)
    }

    function Pk(kk) {
      let {
        tutorial: ek,
        step: Ck,
        enabled: Xk = !0
      } = kk;
      const Sk = Qk(ek);
      return Xk && Sk === Ck
    }

    function xk(kk, ek) {
      const Ck = (0, uk.l)(kk),
        Xk = Ck.indexOf(ek);
      return !Ck.slice(Xk + 1).some((ek => (0, uk.r)(kk, ek)))
    }

    function ck(kk, ek, Ck, Xk) {
      let {
        tutorial: Sk,
        step: Tk,
        waitForClick: wk = !1,
        onPrevious: ik
      } = kk;
      const Gk = ek && (0, uk.q)(Sk, Tk),
        Vk = ek && !xk(Sk, Tk),
        dk = wk ? Xk : Ck;
      let Kk = null;
      Gk ? Kk = () => {
        null === ik || void 0 === ik || ik(), (0, uk.p)(Sk, Tk)
      } : Vk && (Kk = () => {
        (0, uk.h)(Sk)
      }), (0, Yk.n)("popup", null !== dk && void 0 !== dk ? dk : Ck, Kk, ek && null !== dk, null, Gk ? void 0 : "controller:menusSkipTutorial")
    }

    function Ak(kk) {
      let {
        tutorial: ek,
        step: Ck,
        text: Xk,
        waitForClick: Sk = !1,
        onPrevious: Tk
      } = kk;
      const {
        t: wk
      } = (0, dk.D)(), ik = xk(ek, Ck);
      return (0, Kk.jsxs)(Kk.Fragment, {
        children: [(0, Kk.jsx)("div", {
          className: "TutorialStepText",
          children: Xk
        }), (0, Kk.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, uk.q)(ek, Ck) && (0, Kk.jsx)(Gk.g, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Tk || void 0 === Tk || Tk(), (0, uk.p)(ek, Ck)
            },
            children: wk("tutorial:back")
          }), !Sk && (0, Kk.jsx)(Gk.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, uk.f)(Ck)
            },
            padDefaultFocus: !0,
            children: wk(ik ? "tutorial:done" : "tutorial:next")
          }), !ik && (0, Kk.jsx)(Gk.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, uk.h)(ek)
            },
            children: wk("tutorial:skip")
          })]
        })]
      })
    }
    const yk = 6;

    function Uk(kk) {
      let {
        rect: ek,
        margin: Ck
      } = kk;
      const Xk = Math.max(0, ek.top - Ck),
        Sk = ek.bottom + Ck,
        Tk = Math.max(0, ek.left - Ck),
        wk = ek.right + Ck;
      return (0, Kk.jsxs)(Kk.Fragment, {
        children: [(0, Kk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Xk
          }
        }), (0, Kk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Sk,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Kk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Xk,
            left: 0,
            width: Tk,
            height: Sk - Xk
          }
        }), (0, Kk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Xk,
            left: wk,
            right: 0,
            height: Sk - Xk
          }
        })]
      })
    }

    function Rk(kk) {
      let {
        target: ek,
        placement: Ck,
        boxRef: Xk,
        className: Gk,
        spotlight: Yk = !0,
        spotlightMargin: dk = yk,
        children: uk
      } = kk;
      const {
        getArrowProps: Qk,
        getTooltipProps: Jk,
        setTooltipRef: Pk,
        setTriggerRef: xk,
        update: ck
      } = (0, ik.b)({
        placement: Ck,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, dk]
      });
      (0, Tk.useLayoutEffect)((() => {
        xk(ek)
      }), [ek, xk]);
      const Ak = function(kk, ek) {
        const [Ck, Xk] = (0, Tk.useState)(null);
        return (0, Tk.useEffect)((() => {
          if (!ek || !kk) return void Xk(null);
          let Ck = 0,
            Sk = null;
          const Tk = () => {
            const ek = kk.getBoundingClientRect();
            Sk && ek.left === Sk.left && ek.top === Sk.top && ek.width === Sk.width && ek.height === Sk.height || (Sk = ek, Xk(ek)), Ck = requestAnimationFrame(Tk)
          };
          return Tk(), () => {
            cancelAnimationFrame(Ck)
          }
        }), [kk, ek]), Ck
      }(ek, Yk);
      (0, Tk.useEffect)((() => {
        null === ck || void 0 === ck || ck()
      }), [Ak, ck]), (0, Tk.useEffect)((() => {
        if (Yk || !ek || !ck) return;
        const kk = new ResizeObserver((() => {
          ck()
        }));
        return kk.observe(ek), ek.parentElement && kk.observe(ek.parentElement), () => {
          kk.disconnect()
        }
      }), [ek, Yk, ck]), (0, Tk.useEffect)((() => {
        Yk && (null === ek || void 0 === ek || ek.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [ek, Yk]);
      const Rk = (0, Tk.useCallback)((kk => {
        Pk(kk), Xk && (Xk.current = kk)
      }), [Pk, Xk]);
      return (0, wk.createPortal)((0, Kk.jsxs)(Kk.Fragment, {
        children: [Ak && (0, Kk.jsx)(Uk, {
          rect: Ak,
          margin: dk
        }), (0, Kk.jsxs)("div", {
          ref: Rk,
          ...Jk({
            className: Sk()("tooltip-container SmallTextLight TutorialStep", Gk)
          }),
          children: [uk, (0, Kk.jsx)("div", {
            ...Qk({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Vk.n)())
    }
    const lk = (0, Tk.forwardRef)((function(kk, ek) {
      let {
        placement: Ck = "right",
        children: Xk,
        ...Sk
      } = kk;
      const wk = Pk(Sk),
        ik = (0, Tk.useRef)(null),
        Gk = (0, Tk.useRef)(null);
      ck(Sk, wk, ik, Gk);
      const [Vk, Yk] = (0, Tk.useState)(null), dk = Xk.ref, uk = (0, Tk.useCallback)((kk => {
        Gk.current = kk, Yk(kk), Jk(ek, kk), Jk(dk, kk)
      }), [ek, dk]);
      return (0, Kk.jsxs)(Kk.Fragment, {
        children: [(0, Tk.cloneElement)(Xk, {
          ref: uk
        }), wk && (0, Kk.jsx)(Rk, {
          target: Vk,
          placement: Ck,
          boxRef: ik,
          children: (0, Kk.jsx)(Ak, {
            ...Sk
          })
        })]
      })
    }));

    function pk(kk) {
      const ek = Pk(kk),
        Ck = (0, Tk.useRef)(null);
      return ck(kk, ek, Ck, null), ek ? (0, wk.createPortal)((0, Kk.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Kk.jsx)("div", {
          ref: Ck,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Kk.jsx)(Ak, {
            ...kk
          })
        })
      }), (0, Vk.n)()) : null
    }
  },
  13623: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Kk,
      f: () => uk,
      g: () => Sk.h,
      i: () => Sk.k,
      j: () => Sk.m,
      m: () => Sk.n
    });
    var Xk = Ck(3346),
      Sk = Ck(1596);
    const Tk = kk => {
        const ek = [];
        let Ck = kk;
        for (; Ck && Ck !== document.body;) {
          const kk = getComputedStyle(Ck).zIndex;
          "auto" !== kk && ek.push(Number(kk) || 0), Ck = Ck.parentElement
        }
        return ek.reverse()
      },
      wk = (kk, ek) => {
        const Ck = ((kk, ek) => {
          const Ck = Math.max(kk.length, ek.length);
          for (let Tk = 0; Tk < Ck; Tk++) {
            var Xk, Sk;
            const Ck = (null !== (Xk = kk[Tk]) && void 0 !== Xk ? Xk : 0) - (null !== (Sk = ek[Tk]) && void 0 !== Sk ? Sk : 0);
            if (0 !== Ck) return Ck
          }
          return 0
        })(Tk(kk), Tk(ek));
        if (0 !== Ck) return Ck > 0;
        if (kk.contains(ek)) return !1;
        if (ek.contains(kk)) return !0;
        const Xk = kk.compareDocumentPosition(ek);
        return !!(Xk & Node.DOCUMENT_POSITION_PRECEDING) || !(Xk & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      ik = (kk, ek) => {
        var Ck;
        return null !== (Ck = wk(kk.root, ek.root)) && void 0 !== Ck ? Ck : kk.order > ek.order
      },
      Gk = (kk, ek) => ek.some((ek => !ek.contains(kk) && !kk.contains(ek) && !0 === wk(ek, kk)));
    let Vk = null,
      Yk = null,
      dk = -1;
    const uk = () => {
        var kk;
        const ek = null === (kk = document.timeline) || void 0 === kk ? void 0 : kk.currentTime,
          Ck = "number" === typeof ek ? ek : null;
        if (null !== Ck && Ck === Yk && dk === (0, Sk.b)()) return Vk;
        let Tk = null;
        const wk = [],
          uk = [...document.querySelectorAll("[data-pad-covers]")].filter(Xk.r);
        for (const Vk of (0, Sk.c)()) {
          const kk = Vk.getRoot(),
            ek = !!kk && (0, Xk.r)(kk) && !Gk(kk, uk);
          if (Vk.shown && !ek && wk.push(Vk), Vk.shown = ek, !kk || !ek) continue;
          const Ck = {
            layer: Vk,
            root: kk,
            order: Vk.order
          };
          Tk && !ik(Ck, Tk) || (Tk = Ck)
        }
        Vk = Tk, Yk = Ck, dk = (0, Sk.b)();
        for (const Xk of wk)(0, Sk.e)(Xk);
        return Vk
      },
      Kk = () => {
        const kk = uk();
        return !(null === kk || void 0 === kk || !kk.layer.close) && (kk.layer.close(), Yk = null, !0)
      }
  },
  39870: (kk, ek, Ck) => {
    Ck.d(ek, {
      B: () => hk,
      D: () => jk,
      G: () => Dk,
      b: () => Gk,
      f: () => ak,
      g: () => ik,
      h: () => Mk,
      k: () => fk,
      l: () => Rk,
      p: () => rk,
      q: () => bk,
      r: () => nk,
      u: () => Lk,
      y: () => zk
    });
    var Xk = Ck(34);
    const Sk = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Tk = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      wk = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      ik = Tk.filter((kk => "docsButton" !== kk)),
      Gk = wk.filter((kk => "aiHelperButton" !== kk)),
      Vk = "codeEditorTutorials",
      Yk = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      dk = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let uk = null,
      Kk = null;
    const Qk = new Set,
      Jk = new Set;
    let Pk = null;
    const xk = new Set,
      ck = new Set;

    function Ak() {
      ck.forEach((kk => {
        kk()
      }))
    }

    function yk() {
      if (!uk) {
        const kk = Xk.f.getItem(Vk);
        uk = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof kk && null !== kk ? kk : {}
        }
      }
      return uk
    }

    function Uk(kk) {
      const ek = yk();
      ek[kk] || (uk = {
        ...ek,
        [kk]: !0
      }, Xk.f.setItem(Vk, uk))
    }

    function Rk(kk) {
      return "docsOverview" === kk ? Tk : "aiHelperOverview" === kk ? wk : Kk ? Sk[Kk] : []
    }

    function lk(kk) {
      return ("worldCodeButton" !== kk || !yk().worldCodeIntroShown) && !xk.has(kk)
    }

    function pk(kk) {
      var ek;
      return (null === (ek = Pk) || void 0 === ek ? void 0 : ek.name) === kk ? Pk.stepsDone : Qk
    }

    function nk(kk, ek) {
      if (! function(kk) {
          return Pk ? Pk.name === kk : "welcome" === kk
        }(kk) || !lk(ek) || pk(kk).has(ek)) return !1;
      if (Pk) return !0;
      const Ck = Yk[ek];
      return Ck ? !yk()[Ck] || Jk.has(ek) : !yk()[dk[kk]]
    }

    function fk(kk) {
      var ek;
      return null !== (ek = Rk(kk).find((ek => nk(kk, ek)))) && void 0 !== ek ? ek : null
    }

    function Zk(kk) {
      var ek;
      Uk(dk[kk]), (null === (ek = Pk) || void 0 === ek ? void 0 : ek.name) === kk && (Pk = null)
    }

    function ak(kk) {
      const ek = (Pk ? [Pk.name] : ["welcome", "docsOverview"]).find((ek => fk(ek) === kk));
      if (!ek) return;
      pk(ek).add(kk);
      const Ck = Yk[kk];
      Ck && (Uk(Ck), Pk || Jk.add(kk)), null === fk(ek) && Zk(ek), Ak()
    }

    function qk(kk, ek) {
      const Ck = Rk(kk),
        Xk = pk(kk);
      for (let Sk = Ck.indexOf(ek) - 1; Sk >= 0; Sk--)
        if (Xk.has(Ck[Sk]) && lk(Ck[Sk])) return Ck[Sk];
      return null
    }

    function bk(kk, ek) {
      return null !== qk(kk, ek)
    }

    function rk(kk, ek) {
      const Ck = qk(kk, ek);
      Ck && (pk(kk).delete(Ck), Ak())
    }

    function Mk(kk) {
      Zk(kk), "welcome" === kk && Rk("welcome").forEach((kk => {
        const ek = Yk[kk];
        ek && Uk(ek)
      })), Ak()
    }

    function jk(kk) {
      Pk = {
        name: kk,
        stepsDone: new Set
      }, Ak()
    }

    function Lk() {
      (Pk || 0 !== Qk.size || 0 !== Jk.size) && (Pk = null, Qk.clear(), Jk.clear(), Ak())
    }

    function zk(kk, ek) {
      const Ck = ek ? kk : Kk === kk ? null : Kk;
      Ck !== Kk && (Kk = Ck, Ak())
    }

    function hk(kk, ek) {
      xk.has(kk) === ek && (ek ? xk.delete(kk) : xk.add(kk), Ak())
    }

    function Dk(kk) {
      return ck.add(kk), () => {
        ck.delete(kk)
      }
    }
  },
  10784: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);