export const id = 285;
export const ids = [285, 298];
export const modules = {
  39272: (II, JI, iI) => {
    iI.d(JI, {
      c: () => uI
    });
    var pI = iI(1015),
      rI = iI(2358),
      mI = iI(2771),
      EI = iI(1566),
      gI = iI(4936),
      wI = iI(1453);

    function MI() {
      return (0, gI.b)(pI.L, null !== rI.appBridge.appHello && null === (0, mI.appHelloStore)())
    }

    function uI() {
      const {
        t: II
      } = (0, EI.D)();
      return MI() ? (0, wI.jsx)("div", {
        className: "StoreAppUpdateLine SmallTextLight",
        children: II("dailyDrop:updateAppToBuy")
      }) : null
    }
  },
  39033: (II, JI, iI) => {
    iI.d(JI, {
      e: () => MI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(4977),
      gI = iI(1481),
      wI = iI(1453);

    function MI() {
      const {
        userContext: II
      } = (0, gI.b)(), [JI] = (0, pI.useState)(EI.g);
      return (0, wI.jsxs)("div", {
        className: "CharacterCustomisationLoading",
        children: [(0, wI.jsx)("div", {
          className: "CharacterCustomisationLoadingItems"
        }), (0, wI.jsx)("div", {
          className: mI()("CharacterCustomisationLoadingFigure", {
            CharacterCustomisationLoadingJsCanvas: JI
          }),
          children: (0, wI.jsx)(EI.c, {
            outfit: II.getPlayerCosmetics()
          })
        })]
      })
    }
  },
  39023: (II, JI, iI) => {
    iI.d(JI, {
      e: () => NI,
      f: () => CI
    });
    iI(39027);
    var pI = iI(66),
      rI = iI(39033),
      mI = iI(38624),
      EI = iI(38617),
      gI = iI(1908),
      wI = iI(1481),
      MI = iI(2771),
      uI = iI(5016),
      xI = iI(1488),
      kI = iI(453),
      eI = iI(805),
      PI = iI(3360),
      DI = iI(749),
      LI = iI(1429),
      XI = iI(19),
      HI = iI(2002),
      qI = iI(5426),
      hI = iI(1566),
      ZI = iI(2083),
      KI = iI(4646),
      yI = iI(1453);
    const cI = (0, pI.lazy)((() => (0, uI.c)((II => II.loadCharacterCustomisationUI()), (II => II.CharacterCustomisationUI)))),
      nI = "openCustomisationTab";

    function CI(II) {
      XI.p.Mx(nI, II), LI.b.openPage(kI.r.CUSTOMISATION)
    }

    function FI() {
      const {
        t: II
      } = (0, hI.D)(), {
        userContext: JI
      } = (0, wI.b)(), iI = (0, mI.g)(), pI = (0, yI.jsxs)(ZI.LinkPreserveSearch, {
        className: "CharCustomisationViewProfile",
        to: (0, eI.i)({
          name: JI.getPlayerName()
        }),
        onClick: () => {
          LI.b.close()
        },
        children: [(0, yI.jsx)(gI.d, {
          name: "arrow-up-right-from-square"
        }), " ", II("profileCard:viewProfile")]
      });
      return "sideways" === iI ? (0, yI.jsx)(EI.e, {
        children: pI
      }) : pI
    }

    function NI(II) {
      var JI, iI, EI;
      let {
        show: gI
      } = II;
      const {
        t: uI
      } = (0, hI.D)(), {
        userContext: eI
      } = (0, wI.b)(), LI = (0, MI.usePurchasesAllowed)(), XI = (0, pI.useRef)(null);
      var ZI, CI;
      eI !== xI.NULL_USER_CONTEXT && (null === (JI = XI.current) || void 0 === JI ? void 0 : JI.whamm) !== eI.whamm && (XI.current = {
        whamm: eI.whamm,
        mountKey: (null !== (ZI = null === (CI = XI.current) || void 0 === CI ? void 0 : CI.mountKey) && void 0 !== ZI ? ZI : -1) + 1
      });
      const [NI, AI] = (0, pI.useState)("characters"), [VI, bI] = (0, pI.useState)({
        tab: "characters",
        seq: 0
      }), WI = II => {
        bI((JI => ({
          tab: II,
          seq: JI.seq + 1
        })))
      };
      (0, HI.d)(nI, WI);
      const GI = null !== (0, qI.e)(),
        jI = eI.getOwnedCosmeticPacks(),
        oI = kI.qc.filter((II => "pet" === II || "aura" === II || "hands" === II || "walk" === II ? GI || (0, PI.k)(II).some((JI => JI !== `${II}_none` && (0, PI.E)(II, JI, jI))) : "cape" !== II && "nameColour" !== II || ((0, DI.c)(eI.getPlayerRanks()) || LI || "cape" === II && (0, PI.k)(II).some((JI => !(0, PI.r)(II, JI) && (0, PI.E)(II, JI, jI)))))).join(),
        fI = (0, pI.useMemo)((() => oI.split(",")), [oI]);
      return gI ? (0, yI.jsx)(mI.f, {
        tabs: fI.map((II => ({
          value: II,
          icon: kI.K[II],
          label: uI(kI.O[II])
        }))),
        value: NI,
        ariaLabel: uI("general:customize"),
        reselectable: !0,
        onChange: WI,
        children: (0, yI.jsx)("div", {
          className: "Menu CharCustomisation",
          children: (0, yI.jsxs)("div", {
            className: "CharCustomisationMain",
            children: [(0, KI.j)() && (0, yI.jsx)(FI, {}), (0, yI.jsx)(pI.Suspense, {
              fallback: (0, yI.jsx)(rI.e, {}),
              children: (0, yI.jsx)(cI, {
                sections: fI,
                jump: VI,
                onSectionShown: AI
              }, null !== (iI = null === (EI = XI.current) || void 0 === EI ? void 0 : EI.mountKey) && void 0 !== iI ? iI : 0)
            })]
          })
        })
      }) : null
    }
  },
  39266: (II, JI, iI) => {
    iI.d(JI, {
      d: () => JJ,
      f: () => IJ
    });
    iI(4802);
    var pI = iI(1566),
      rI = iI(3274),
      mI = iI(4667),
      EI = iI(66),
      gI = iI(453),
      wI = iI(1429);
    var MI = iI(1427),
      uI = iI.n(MI),
      xI = iI(1639),
      kI = iI(2008),
      eI = iI(2904),
      PI = iI(2028),
      DI = iI(4711),
      LI = iI(1453);

    function XI(II) {
      let {
        state: JI,
        view: iI,
        claiming: rI,
        onOpen: mI
      } = II;
      const {
        t: gI
      } = (0, pI.D)(), wI = (0, EI.useRef)(null), MI = "ready" === iI.kind;
      return (0, PI.d)(wI, MI), (0, LI.jsxs)(xI.d, {
        level: 3,
        ref: wI,
        className: uI()("DailyDropTile", {
          DailyDropTileReady: MI
        }),
        children: [MI && (0, LI.jsx)(eI.e, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, LI.jsx)("div", {
          className: "DailyDropTileTitle",
          children: gI("dailyDrop:name")
        }), (0, LI.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, LI.jsx)(DI.e, {
            className: "DailyDropTileBlock"
          }), (0, LI.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, LI.jsx)("span", {
              children: gI("dailyDrop:basicItems")
            }), " ", (0, LI.jsx)("span", {
              children: gI("dailyDrop:collected", {
                count: JI.collected.length,
                total: JI.total
              })
            })]
          })]
        }), "ready" === iI.kind && (0, LI.jsx)(kI.p, {
          className: "DailyDropTileOpen",
          onClick: mI,
          loading: rI,
          children: gI("dailyDrop:open")
        }), "waiting" === iI.kind && (0, LI.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: gI("dailyDrop:nextIn", {
            count: iI.hours
          })
        })]
      })
    }
    var HI = iI(3366),
      qI = iI(39023),
      hI = iI(1481),
      ZI = iI(3028),
      KI = iI(12),
      yI = iI(7080),
      cI = iI(2987),
      nI = iI(1908),
      CI = iI(4975),
      FI = iI(4977);
    const NI = 24,
      AI = Math.PI / 180;

    function VI(II) {
      return II / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NI) * 2 * Math.PI
    }

    function bI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : NI;
      const pI = (II / (2 * Math.PI / iI) % iI + iI) % iI;
      let rI = null,
        mI = 1 / 0;
      for (let EI = 0; EI < iI; EI++) {
        if (!JI[EI]) continue;
        const II = Math.abs(EI - pI),
          gI = Math.min(II, iI - II);
        gI < mI && (rI = EI, mI = gI)
      }
      return rI
    }

    function WI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : NI;
      const pI = bI(II, JI, iI);
      if (null === pI) return II;
      const rI = VI(pI, iI) - II;
      return II + rI - 2 * Math.PI * Math.round(rI / (2 * Math.PI))
    }
    const GI = 32,
      jI = 1e3,
      oI = 3e3;

    function fI(II) {
      if (0 === II.width || 0 === II.height) return !0;
      const JI = document.createElement("canvas");
      JI.width = GI, JI.height = GI;
      const iI = JI.getContext("2d", {
        willReadFrequently: !0
      });
      if (!iI) return !0;
      iI.drawImage(II, 0, 0, GI, GI);
      const {
        data: pI
      } = iI.getImageData(0, 0, GI, GI);
      for (let rI = 3; rI < pI.length; rI += 4)
        if (pI[rI] > 0) return !1;
      return !0
    }

    function sI(II) {
      II.width = 0, II.height = 0
    }

    function tI() {
      return "hidden" === document.visibilityState
    }
    async function SI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => jI;
      for (;;) {
        await (tI() ? new Promise((II => {
          const JI = () => {
            tI() || (document.removeEventListener("visibilitychange", JI), II())
          };
          document.addEventListener("visibilitychange", JI)
        })) : Promise.resolve());
        const iI = Math.min(JI(), jI);
        if (iI <= 0) return null;
        const pI = await II.captureFrame(iI);
        if (null !== pI || !tI()) return null !== pI && fI(pI) ? (sI(pI), null) : pI
      }
    }
    async function TI(II, JI) {
      const iI = performance.now();
      let pI = 0,
        rI = tI() ? iI : null;
      const mI = () => {
          tI() ? rI ??= performance.now() : null !== rI && (pI += performance.now() - rI, rI = null)
        },
        EI = () => {
          const II = performance.now();
          return oI - (II - iI - pI - (null === rI ? 0 : II - rI))
        };
      document.addEventListener("visibilitychange", mI);
      try {
        let iI = await SI(II);
        for (; null === iI && JI() && EI() > 0;) iI = await SI(II, EI);
        return iI
      } finally {
        document.removeEventListener("visibilitychange", mI)
      }
    }
    var dI = iI(4325);
    const aI = 1e4;

    function OI(II) {
      let {
        cosmetics: JI
      } = II;
      return (0, LI.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, LI.jsx)(dI.b, {
          cosmetics: JI
        })
      })
    }

    function YI(II) {
      let {
        worn: JI,
        EI: iI,
        gI: rI,
        prompting: gI,
        className: wI
      } = II;
      const {
        t: MI
      } = (0, pI.D)(), kI = (0, EI.useRef)(null), [eI, PI] = (0, EI.useState)(null), [DI, XI] = (0, EI.useState)(!1), HI = (0, EI.useMemo)((() => ({
        ...JI,
        [iI]: rI
      })), [JI, iI, rI]), qI = (0, EI.useRef)([]), hI = (0, EI.useRef)(null), ZI = (0, EI.useRef)(0), KI = (0, EI.useRef)(null), yI = (0, EI.useRef)(!0), cI = (0, EI.useCallback)((() => {
        const II = hI.current,
          JI = qI.current,
          iI = bI(ZI.current, JI),
          pI = null === iI ? null : JI[iI],
          rI = null === II || void 0 === II ? void 0 : II.getContext("2d");
        II && pI && rI && (II.width === pI.width && II.height === pI.height || (II.width = pI.width, II.height = pI.height), rI.clearRect(0, 0, II.width, II.height), rI.drawImage(pI, 0, 0))
      }), []);
      async function GI(II, JI) {
        const iI = performance.now(),
          pI = () => kI.current === II;
        let rI = 0;
        for (const mI of function() {
            let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : NI;
            const JI = [],
              iI = new Set;
            for (let pI = II / 2; pI >= 1 && Number.isInteger(pI); pI /= 2)
              for (let rI = 0; rI < II; rI += pI) iI.has(rI) || (iI.add(rI), JI.push(rI));
            for (let pI = 0; pI < II; pI++) iI.has(pI) || JI.push(pI);
            return JI
          }()) {
          if (!pI()) break;
          II.turnCamera(VI(mI));
          const iI = 0 === mI ? await TI(JI, pI) : await SI(JI);
          if (!pI()) {
            null !== iI && sI(iI);
            break
          }
          if (null !== iI) qI.current[mI] = iI, rI++, 0 === mI && PI("stills");
          else if (0 === mI) break
        }
        rI > 0 && console.info(`Lucky Skin Block's Before: ${rI} stills in ${Math.round(performance.now()-iI)} ms`)
      }

      function jI(II) {
        var JI, iI;
        (null === (JI = KI.current) || void 0 === JI ? void 0 : JI.pointerId) === II.pointerId && (KI.current = null, yI.current || (ZI.current = WI(ZI.current, qI.current), cI(), null === (iI = kI.current) || void 0 === iI || iI.turnCamera(ZI.current)))
      }(0, EI.useEffect)((() => {
        "stills" === eI && cI()
      }), [eI, cI]), (0, EI.useEffect)((() => () => {
        for (const II of qI.current) II && sI(II);
        qI.current = []
      }), []);
      const oI = gI,
        fI = oI ? {
          onPointerDown: II => {
            null === KI.current && (II.currentTarget.setPointerCapture(II.pointerId), KI.current = {
              pointerId: II.pointerId,
              startX: II.clientX,
              startTurn: ZI.current
            })
          },
          onPointerMove: II => {
            const JI = KI.current;
            var iI;
            null !== JI && JI.pointerId === II.pointerId && (ZI.current = JI.startTurn - (II.clientX - JI.startX) * AI, cI(), yI.current || null === (iI = kI.current) || void 0 === iI || iI.turnCamera(ZI.current))
          },
          onPointerUp: jI,
          onPointerCancel: jI
        } : {};
      return (0, LI.jsxs)("div", {
        className: uI()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: oI
        }, wI),
        children: [(0, LI.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, LI.jsxs)(xI.d, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            ...fI,
            children: ["stills" === eI && (0, LI.jsx)("canvas", {
              ref: hI,
              className: "DailyDropRevealBeforeStill"
            }), "head" === eI && (0, LI.jsx)(OI, {
              cosmetics: JI
            }), null === eI && (0, LI.jsx)(FI.e, {
              outfit: JI
            })]
          }), (0, LI.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: MI("dailyDrop:before")
          })]
        }), (0, LI.jsx)(nI.d, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, LI.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, LI.jsxs)(xI.d, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            children: [(0, LI.jsx)("div", {
              className: uI()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: DI
              }),
              children: (0, LI.jsx)(CI.d, {
                ref: kI,
                loadingCover: !1,
                onReady: () => {
                  var II, iI;
                  null === (II = kI.current) || void 0 === II || II.resetCamera(), null === (iI = kI.current) || void 0 === iI || iI.setAllCosmetics(JI)
                },
                onDrawn: () => {
                  requestAnimationFrame((() => {
                    !async function() {
                      const II = kI.current;
                      if (!II) return;
                      const JI = II.getDevTools();
                      try {
                        JI && await GI(II, JI)
                      } catch (EI) {
                        console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", EI)
                      } finally {
                        yI.current = !1
                      }
                      if (kI.current !== II) return;
                      qI.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, mI.r)("daily_drop.before_head", "no_front_still"), PI("head")), null === KI.current && (ZI.current = WI(ZI.current, qI.current)), II.turnCamera(ZI.current), cI(), II.updateCosmetic(iI, rI);
                      const pI = new Promise((II => {
                        setTimeout(II, aI)
                      }));
                      await Promise.race([II.ensureReadyForCapture(iI), pI]).catch((II => {
                        console.error("Failed to draw the Lucky Skin Block's piece on the character preview", II)
                      })), kI.current === II && XI(!0)
                    }()
                  }))
                }
              })
            }), !DI && (0, LI.jsx)(FI.e, {
              outfit: HI
            }), (0, LI.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...fI
            })]
          }), (0, LI.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: MI("dailyDrop:after")
          })]
        })]
      })
    }
    var RI = iI(38857),
      QI = iI(3218);
    const UI = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      lI = {
        opening: 900,
        shrinking: 700
      };

    function vI(II) {
      let {
        drop: JI,
        onClose: iI
      } = II;
      const {
        t: rI
      } = (0, pI.D)(), {
        userContext: gI
      } = (0, hI.b)(), {
        state: wI,
        view: MI
      } = (0, mI.w)(), [eI, PI] = (0, EI.useState)("closed"), [XI] = (0, EI.useState)((() => ({
        ...gI.getPlayerCosmetics()
      }))), [CI] = (0, EI.useState)((() => (0, mI.h)(JI, XI))), [FI, NI] = (0, EI.useState)(!1), [AI, VI] = (0, EI.useState)(!1), [bI] = (0, EI.useState)((() => null === wI ? Promise.resolve(null) : (0, RI.i)(wI))), [WI, GI] = (0, EI.useState)(null), jI = (0, ZI.b)(), {
        gameState: oI
      } = (0, KI.o)(["gameState"]);
      async function fI() {
        const II = await bI;
        jI.current && (null === II ? (iI(), (0, RI.n)(wI)) : ((0, QI.e)(), GI(II), PI("remind")))
      }

      function sI(II) {
        null !== WI && (0, RI.e)(WI, II), iI()
      }(0, EI.useEffect)((() => {
        (0, mI.r)("daily_drop.reveal_step", eI)
      }), [eI]), (0, EI.useEffect)((() => {
        const II = lI[eI];
        if (void 0 === II) return;
        const JI = setTimeout((() => {
          PI(UI[eI])
        }), II);
        return () => {
          clearTimeout(JI)
        }
      }), [eI]);
      const tI = rI(`dailyDrop:kind_${CI.EI}`),
        SI = wI && rI("dailyDrop:collected", {
          count: wI.collected.length,
          total: wI.total
        }),
        TI = "revealed" === eI || "shrinking" === eI,
        dI = "equip" !== eI && "remind" !== eI;
      return (0, LI.jsx)(yI.c, {
        className: "DailyDropRevealScreen",
        close: "remind" === eI ? () => {
          sI(!1)
        } : iI,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, LI.jsxs)(xI.d, {
          level: 3,
          size: "large",
          surface: "panel",
          className: uI()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === eI,
            DailyDropRevealShrinking: "shrinking" === eI,
            DailyDropRevealFiguresShown: "shrinking" === eI || "equip" === eI || "remind" === eI
          }),
          children: [(0, LI.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, LI.jsx)(YI, {
              className: "DailyDropRevealStageFigures",
              worn: XI,
              EI: CI.EI,
              gI: CI.gI,
              prompting: !dI
            }), ("closed" === eI || "opening" === eI) && (0, LI.jsx)(DI.e, {
              className: "DailyDropRevealBlock",
              open: "opening" === eI
            }), TI && (0, LI.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, LI.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,HI.k)(CI.EI,CI.gI).previewTex}.png`,
                alt: tI,
                draggable: !1
              })
            })]
          }), dI && (0, LI.jsxs)(LI.Fragment, {
            children: [(0, LI.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, LI.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: TI ? tI : rI("dailyDrop:name")
              }), "closed" === eI && (0, LI.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: rI("dailyDrop:tapToOpen")
              }), "revealed" === eI && (0, LI.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: rI("dailyDrop:tapToContinue")
              })]
            }), (0, LI.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": rI("closed" === eI ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                PI(UI[eI])
              }
            })]
          }), "equip" === eI && (0, LI.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, LI.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: tI
            }), (0, LI.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: rI("dailyDrop:equipQuestion")
            }), (0, LI.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, LI.jsx)(kI.g, {
                className: "DailyDropRevealButton",
                disabled: FI,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, mI.r)("daily_drop.not_now", JI), fI()
                },
                children: rI("dailyDrop:notNow")
              }), (0, LI.jsx)(kI.g, {
                className: "DailyDropRevealButton",
                loading: FI,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, mI.r)("daily_drop.equip", JI), NI(!0), VI(!1);
                    try {
                      await (0, mI.g)(gI, CI.EI, CI.gI)
                    } catch (II) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", II), NI(!1), void VI(!0)
                    }
                    await fI()
                  }()
                },
                children: rI("dailyDrop:equip")
              })]
            }), AI && (0, LI.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: rI("dailyDrop:equipFailed")
            }), !(0, KI.e)(oI) && (0, LI.jsxs)(cI.c, {
              disabled: FI,
              onClick: () => {
                (0, mI.r)("daily_drop.customise", JI), (0, qI.f)(CI.EI), iI()
              },
              children: [rI("dailyDrop:customise"), " ", (0, LI.jsx)(nI.d, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), SI && (0, LI.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [SI, "waiting" === (null === MI || void 0 === MI ? void 0 : MI.kind) && ` \xb7 ${rI("dailyDrop:nextInInline",{count:MI.hours})}`]
            })]
          }), "remind" === eI && (0, LI.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, LI.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: rI("dailyDrop:remindTitle")
            }), (0, LI.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: rI("dailyDrop:remindSubtitle")
            }), (0, LI.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, LI.jsx)(kI.g, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  sI(!1)
                },
                children: rI("dailyDrop:remindNo")
              }), (0, LI.jsx)(kI.p, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  sI(!0)
                },
                children: rI("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }
    var zI = iI(39272),
      BI = iI(38624);

    function IJ(II, JI) {
      const {
        t: iI
      } = (0, pI.D)(), rI = function(II, JI) {
        const {
          state: iI,
          view: pI
        } = (0, mI.w)(), [rI, MI] = (0, EI.useState)(!1), [uI, xI] = (0, EI.useState)(!1), [kI, eI] = (0, EI.useState)(null), PI = (0, EI.useRef)(null), DI = (0, EI.useRef)(!1), LI = JI && "ready" === (null === pI || void 0 === pI ? void 0 : pI.kind);
        (0, EI.useEffect)((() => {
          II ? LI && !DI.current && (DI.current = !0, (0, mI.r)("daily_drop.shown", "tile")) : DI.current = !1
        }), [II, LI]), (0, EI.useEffect)((() => {
          II || (hI(), xI(!1))
        }), [II]);
        const XI = II && null === kI && !(0, mI.o)(pI);
        (0, EI.useEffect)((() => {
          XI && wI.b.openPage(gI.r.CUSTOMISATION)
        }), [XI]);
        const HI = (0, EI.useRef)(!1),
          qI = (0, EI.useRef)(II);

        function hI() {
          null !== PI.current && (PI.current = null, eI(null))
        }
        return qI.current = II, {
          state: iI,
          view: pI,
          claiming: rI,
          claimFailed: uI,
          reveal: kI,
          open: async function() {
            if (!HI.current) {
              HI.current = !0, MI(!0), xI(!1);
              try {
                const {
                  state: II,
                  drop: JI
                } = await (0, mI.e)();
                if (null === II || null === JI) return;
                if (!qI.current) return;
                (0, mI.r)("daily_drop.open", JI), PI.current = {
                  state: II,
                  drop: JI
                }, eI(PI.current)
              } catch (II) {
                console.error("Failed to claim the Lucky Skin Block", II), qI.current && xI(!0)
              } finally {
                HI.current = !1, MI(!1)
              }
            }
          },
          closeReveal: hI
        }
      }(II, JI);
      return {
        shown: (0, mI.o)(rI.view) || null !== rI.reveal,
        tile: rI.state && rI.view && (0, LI.jsx)(XI, {
          state: rI.state,
          view: rI.view,
          claiming: rI.claiming,
          onOpen: rI.open
        }),
        claimFailed: rI.claimFailed && (0, LI.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: iI("dailyDrop:claimFailed")
        }),
        reveal: rI.reveal && (0, LI.jsx)(vI, {
          drop: rI.reveal.drop,
          onClose: rI.closeReveal
        })
      }
    }

    function JJ(II) {
      let {
        show: JI
      } = II;
      const iI = IJ(JI, JI);
      return (0, rI.z)(JI && iI.shown, (0, rI.B)(), (II => {
        (0, mI.r)("daily_drop.store_only_open", II)
      })), JI && iI.shown ? (0, LI.jsx)(BI.e, {
        className: "Store",
        children: (0, LI.jsxs)("div", {
          className: "StoreScroller StoreDailyDropOnly",
          children: [iI.claimFailed, iI.tile && (0, LI.jsxs)("div", {
            className: "StoreDailyDropOnlyTile",
            children: [iI.tile, (0, LI.jsx)(zI.c, {})]
          }), iI.reveal]
        })
      }) : null
    }
  },
  38857: (II, JI, iI) => {
    iI.d(JI, {
      e: () => PI,
      i: () => eI,
      k: () => XI,
      n: () => HI
    });
    var pI = iI(12),
      rI = iI(3218),
      mI = iI(3229),
      EI = iI(2253),
      gI = iI(3241),
      wI = iI(32),
      MI = iI(1488),
      uI = iI(4667);
    const xI = "dailyDropReminderAsked_";
    async function kI() {
      const II = await MI.userContextManager.getCurrentUserContext();
      return xI + II.whamm
    }

    function eI(II) {
      return async function(II) {
        if (II.remindersOn || (0, pI.e)(pI.d.get("gameState"))) return null;
        const JI = await kI();
        if (null !== wI.g.getItem(JI)) return null;
        const [iI, EI] = await Promise.all([(0, mI.h)().catch((II => (console.error("Couldn't tell whether this device can take push notifications:", II), null))), DI()]);
        if (null === iI && !EI) return null;
        if (null !== iI && ((0, rI.d)() || (0, mI.i)())) return null;
        return {
          askedKey: JI,
          requester: iI
        }
      }(II).catch((II => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", II), null)))
    }

    function PI(II, JI) {
      wI.g.setItem(II.askedKey, !0), (0, mI.k)(), (0, uI.r)("daily_drop.remind", JI ? "yes" : "no"), JI && LI(II.requester)
    }

    function DI() {
      return (0, gI.d)().then((II => II.app + II.browser + II.msnPlay > 0), (II => (console.error("Couldn't tell where push notifications reach this account:", II), !0)))
    }
    async function LI(II) {
      const JI = (0, uI.t)({
          remindersOn: !0
        }),
        iI = null === II ? Promise.resolve() : II(),
        [pI, rI] = await Promise.allSettled([JI, iI]);
      "rejected" === pI.status && console.error("Failed to turn on Lucky Skin Block reminders:", pI.reason), "rejected" === rI.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", rI.reason), "rejected" !== pI.status && "rejected" !== rI.status || EI.k.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }

    function XI() {
      kI().then((II => {
        wI.g.setItem(II, !0)
      }), (II => {
        console.error("Failed to keep the Lucky Skin Block reminders choice:", II)
      }))
    }
    async function HI(II) {
      let JI = null;
      try {
        const iI = await kI();
        null === II || II.remindersOn || null !== wI.g.getItem(iI) || (JI = iI)
      } catch (pI) {
        console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", pI)
      }
      if (null === JI) return void await (0, rI.j)("dailyDrop");
      const iI = JI;
      await (0, rI.j)("dailyDrop", {
        copy: {
          title: "mobilePushNotifications:optInTitle",
          subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
        },
        onAllow: () => {
          wI.g.setItem(iI, !0), LI(null)
        }
      })
    }
  },
  39014: (II, JI, iI) => {
    iI.d(JI, {
      b: () => XI,
      d: () => eI
    });
    var pI = iI(66),
      rI = iI(114),
      mI = iI(6138),
      EI = iI(1566),
      gI = iI(1908),
      wI = iI(1639),
      MI = iI(2008),
      uI = iI(39011),
      xI = iI(1453);
    const kI = 1024;

    function eI() {
      return !(0, rI.isMobileApp)()
    }
    const PI = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function DI(II) {
      var JI;
      const iI = null === (JI = /\.([a-z0-9]+)$/i.exec(II.name)) || void 0 === JI ? void 0 : JI[1].toLowerCase(),
        pI = "" === II.type && void 0 !== iI ? PI[iI] : void 0;
      return void 0 === pI ? II : new File([II], II.name, {
        type: pI,
        lastModified: II.lastModified
      })
    }

    function LI(II, JI) {
      return II.contentTypes.some((II => II === JI))
    }

    function XI(II) {
      let {
        files: JI,
        onChange: iI,
        limits: rI,
        disabled: eI
      } = II;
      const {
        t: PI
      } = (0, EI.D)(), XI = (0, pI.useRef)(null), [HI, qI] = (0, pI.useState)(null), hI = (0, uI.t)(rI);
      return (0, xI.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, xI.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, xI.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [(0, uI.G)(rI) && PI("feedback:attachHintClips", hI), !(0, uI.G)(rI) && PI("feedback:attachHintImages", hI)]
          }), (0, xI.jsx)("input", {
            ref: XI,
            type: "file",
            accept: rI.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: II => {
              var pI;
              const mI = Array.from(null !== (pI = II.target.files) && void 0 !== pI ? pI : []);
              II.target.value = "";
              const EI = function(II, JI, iI) {
                const pI = [...II];
                let rI = null;
                for (const mI of JI.map(DI)) {
                  let II = null;
                  LI(iI, mI.type) ? 0 === mI.size ? II = "invalid" : mI.size > iI.maxFileBytes ? II = "attachmentTooLarge" : pI.length >= iI.maxFiles && (II = "tooManyAttachments") : II = "attachmentTypeNotAllowed", null === II ? pI.push(mI) : rI ??= II
                }
                return {
                  files: pI,
                  refusal: rI
                }
              }(JI, mI, rI);
              qI(EI.refusal), iI(EI.files)
            }
          }), (0, xI.jsx)(MI.g, {
            className: "PlayerFeedbackAttachButton",
            disabled: eI || JI.length >= rI.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, mI.f)(XI.current)
            },
            children: PI("feedback:attach")
          })]
        }), JI.length > 0 && (0, xI.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: JI.map(((II, pI) => {
            return (0, xI.jsxs)(wI.d, {
              level: 2,
              surface: "card",
              as: "li",
              className: "PlayerFeedbackFile",
              children: [(0, xI.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: II.name
              }), (0, xI.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (rI = II.size, rI >= uI.d ? `${(rI/uI.d).toFixed(1)} MB` : `${Math.max(1,Math.round(rI/kI))} KB`)
              }), (0, xI.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": PI("feedback:removeFile", {
                  name: II.name
                }),
                onClick: () => {
                  qI(null), iI(JI.filter(((II, JI) => JI !== pI)))
                },
                children: (0, xI.jsx)(gI.d, {
                  name: "xmark"
                })
              })]
            }, `${pI}:${II.name}`);
            var rI
          }))
        }), null !== HI && (0, xI.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: PI((0, uI.x)(HI, rI), hI)
        })]
      })
    }
  },
  39004: (II, JI, iI) => {
    iI.d(JI, {
      e: () => PI,
      f: () => DI,
      i: () => xI,
      l: () => eI,
      p: () => kI
    });
    var pI = iI(1488);
    const rI = "guest",
      mI = {
        kind: "bug",
        categories: {
          bug: null,
          feedback: null
        },
        severities: {
          bug: "minor",
          feedback: null
        },
        text: "",
        game: ""
      };
    let EI = mI,
      gI = null,
      wI = 0;

    function MI() {
      var II;
      const JI = pI.userContextManager.peekCurrentUserContextOwner();
      return null === JI ? null : null !== (II = JI.signedInAccountId()) && void 0 !== II ? II : rI
    }

    function uI(II, JI) {
      return II.kind === JI.kind && II.categories.bug === JI.categories.bug && II.categories.feedback === JI.categories.feedback && II.severities.bug === JI.severities.bug && II.severities.feedback === JI.severities.feedback && II.text === JI.text && II.game === JI.game
    }

    function xI() {
      const II = MI();
      return null !== II && null !== gI && II !== gI && LI(), {
        opened: EI,
        owner: null !== II && void 0 !== II ? II : gI,
        confirmedSends: wI
      }
    }

    function kI(II, JI) {
      EI = function(II) {
        let {
          categories: JI,
          text: iI,
          game: pI
        } = II;
        return null === JI.bug && null === JI.feedback && "" === iI && "" === pI
      }(II) ? mI : II, gI = null !== JI && void 0 !== JI ? JI : MI()
    }

    function eI(II, JI) {
      JI.confirmedSends !== wI && uI(II, JI.opened) || kI(II, JI.owner)
    }

    function PI(II) {
      wI++, uI(EI, II) && LI()
    }

    function DI(II) {
      const JI = MI();
      return uI(EI, II) && (null === JI || null === gI || JI === gI)
    }

    function LI() {
      EI = mI, gI = null
    }
  },
  39011: (II, JI, iI) => {
    iI.d(JI, {
      B: () => gI,
      E: () => EI,
      G: () => xI,
      d: () => uI,
      h: () => rI,
      l: () => wI,
      n: () => mI,
      q: () => pI,
      t: () => kI,
      x: () => PI,
      y: () => MI
    });
    const pI = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      rI = {
        performance: "feedback:bugPerformance",
        connection: "feedback:bugConnection",
        gameplay: "feedback:bugGameplay",
        controls: "feedback:bugControls",
        graphics: "feedback:bugGraphics",
        ui: "feedback:bugUi",
        audio: "feedback:bugAudio",
        account: "feedback:bugAccount",
        shop: "feedback:bugShop",
        worlds: "feedback:bugWorlds",
        social: "feedback:bugSocial",
        other: "feedback:other"
      },
      mI = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      EI = {
        bug: "feedback:howBad",
        feedback: "feedback:howImportant"
      },
      gI = {
        bug: {
          minor: "feedback:severityMinor",
          moderate: "feedback:severityModerate",
          urgent: "feedback:severityUrgent"
        },
        feedback: {
          minor: "feedback:importanceLow",
          moderate: "feedback:importanceMedium",
          urgent: "feedback:importanceHigh"
        }
      },
      wI = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      MI = {
        bug: "feedback:sent",
        feedback: "feedback:sentFeedback"
      },
      uI = 1048576;

    function xI(II) {
      return II.contentTypes.some((II => II.startsWith("video/")))
    }

    function kI(II) {
      return {
        min: String(II.minTextLength),
        max: String(II.maxFiles),
        size: String(Math.floor(II.maxFileBytes / uI))
      }
    }
    const eI = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function PI(II, JI) {
      return "attachmentTypeNotAllowed" !== II || xI(JI) ? eI[II] : "feedback:fileTypeImages"
    }
  },
  39016: (II, JI, iI) => {
    iI.d(JI, {
      c: () => gI
    });
    var pI = iI(453),
      rI = iI(1429),
      mI = iI(114),
      EI = iI(2253);

    function gI(II) {
      "inGame" === II ? (rI.b.openPage(pI.r.LOBBY_LEADERBOARD), EI.k.showMessage({
        translationKey: "feedback:reportPlayerInGame"
      })) : mI.featureFlags.useSocialFeatures ? (rI.b.openPage(pI.r.SOCIAL), EI.k.showMessage({
        translationKey: "feedback:reportPlayerOutOfGame"
      })) : EI.k.showMessage({
        translationKey: "general:reportFromGame"
      })
    }
  },
  38596: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI
    });
    var pI = iI(66),
      rI = iI(38601);

    function mI() {
      const [II, JI] = (0, pI.useState)(rI.q);
      return (0, pI.useEffect)((() => {
        const II = () => {
          JI((0, rI.q)())
        };
        return II(), (0, rI.c)(II)
      }), []), II
    }
  },
  39279: (II, JI, iI) => {
    iI.d(JI, {
      c: () => hI
    });
    var pI = iI(66),
      rI = iI(2184),
      mI = iI(12),
      EI = iI(1441),
      gI = iI(1566),
      wI = iI(1857),
      MI = iI(1908),
      uI = iI(5518),
      xI = iI(2008),
      kI = iI(6857),
      eI = iI(1674),
      PI = iI(3274),
      DI = iI(4291),
      LI = iI(4308),
      XI = iI(4283),
      HI = iI(1453);

    function qI(II) {
      let {
        close: JI
      } = II;
      const {
        t: iI
      } = (0, gI.D)(), [mI, EI] = (0, pI.useState)(!1), wI = (PI = window.location.origin, LI = iI("giftCard:heading"), {
        link: `${PI}${rI.e}`,
        text: LI
      });
      var PI, LI;
      return (0, HI.jsxs)("div", {
        className: "GiftCardExitPrompt",
        children: [(0, HI.jsx)(eI.b, {
          children: iI("giftCardExitPrompt:title")
        }), (0, HI.jsx)("div", {
          className: "GiftCardExitPromptText",
          children: iI("giftCardExitPrompt:text")
        }), (0, HI.jsxs)("div", {
          className: "GiftCardExitPromptActions",
          children: [(0, HI.jsxs)(xI.p, {
            className: "GiftCardExitPromptView",
            padDefaultFocus: !0,
            onClick: () => {
              (0, XI.d)(), JI()
            },
            children: [iI("giftCardExitPrompt:view"), " ", (0, HI.jsx)(MI.d, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, HI.jsx)(uI.b, {
            getLink: () => wI.link,
            shareText: wI.text,
            label: II => II ? (0, HI.jsxs)(HI.Fragment, {
              children: [(0, HI.jsx)(MI.d, {
                name: "up-from-bracket"
              }), " ", iI("giftCardExitPrompt:share")]
            }) : (0, HI.jsxs)(HI.Fragment, {
              children: [(0, HI.jsx)(MI.d, {
                name: "copy"
              }), " ", iI("giftCardExitPrompt:copyLink")]
            })
          })]
        }), (0, HI.jsxs)("label", {
          className: "GiftCardExitPromptNever SmallTextLight",
          children: [(0, HI.jsx)(kI.b, {
            checked: mI,
            onChange: II => {
              var JI;
              JI = II.target.checked, EI(JI), (0, DI.l)(JI)
            }
          }), iI("giftCardExitPrompt:neverAgain")]
        }), (0, HI.jsx)(xI.Q, {
          className: "GiftCardExitPromptCancel",
          onClick: JI,
          children: iI("general:cancel")
        })]
      })
    }

    function hI(II) {
      const JI = (0, LI.k)(),
        iI = (0, pI.useRef)(null);
      (0, pI.useEffect)((() => {
        var pI, rI;
        if (II) return void(iI.current = (0, DI.e)());
        const gI = iI.current;
        if (null === gI) return;
        iI.current = null;
        const MI = (0, DI.r)(Date.now());
        (0, DI.b)({
          giftCardsInStore: JI,
          menuClosed: "pause" === (null !== (pI = null === (rI = (0, EI.D)(mI.d.get("menuStack"))) || void 0 === rI ? void 0 : rI.kind) && void 0 !== pI ? pI : "pause"),
          inGame: (0, mI.e)(mI.d.get("gameState")),
          idleVisit: (0, DI.u)(gI) && "giftCardRedeem" !== (0, PI.f)(),
          ...(0, DI.i)(),
          today: MI
        }) && ((0, DI.o)(MI), wI.NotificationProvider.showCustomPopup({
          body: II => (0, HI.jsx)(qI, {
            close: II
          }),
          disableExitButton: !0,
          unlockPointerKey: "GiftCardExitPrompt"
        }))
      }), [II])
    }
  },
  38748: (II, JI, iI) => {
    iI.d(JI, {
      c: () => wI
    });
    var pI = iI(1566),
      rI = iI(2987),
      mI = iI(38750),
      EI = iI(38756),
      gI = iI(1453);

    function wI() {
      const {
        t: II
      } = (0, pI.D)();
      return (0, mI.f)() ? (0, gI.jsxs)("div", {
        className: "SettingBox",
        children: [(0, gI.jsx)("div", {
          className: "AccountSettingsLabel",
          children: II("giftCardRedeem:settingsLabel")
        }), (0, gI.jsx)(rI.c, {
          onClick: EI.e,
          children: II("giftCardRedeem:link")
        })]
      }) : null
    }
  },
  39225: (II, JI, iI) => {
    iI.d(JI, {
      e: () => MI,
      i: () => uI
    });
    const pI = iI.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      rI = iI.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      mI = iI.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      EI = iI.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      gI = iI.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      wI = new Map([
        [2100, pI],
        [5250, mI],
        [11e3, EI],
        [22e3, gI]
      ]);

    function MI(II) {
      return wI.get(II)
    }
    const uI = rI
  },
  38756: (II, JI, iI) => {
    iI.d(JI, {
      e: () => gI
    });
    var pI = iI(1857),
      rI = iI(3274),
      mI = iI(38759),
      EI = iI(1453);

    function gI() {
      pI.NotificationProvider.showCustomPopup({
        body: II => (0, EI.jsx)(mI.e, {
          initialCode: null,
          onSpend: () => {
            II(), (0, rI.j)({
              mode: "self",
              source: "giftCardRedeem"
            })
          }
        }),
        middleScreenPopupClassName: "GiftCardRedeemPopup",
        ignoreBackgroundPress: !0,
        unlockPointerKey: "GiftCardRedeemPopup"
      })
    }
  },
  39283: (II, JI, iI) => {
    iI.d(JI, {
      d: () => xI
    });
    var pI = iI(66),
      rI = iI(1566),
      mI = iI(5139),
      EI = iI(1639),
      gI = iI(4724),
      wI = iI(39291),
      MI = iI(39306),
      uI = iI(1453);

    function xI(II) {
      let {
        view: JI,
        highlight: iI,
        scrollSignal: xI,
        onScrolledIntoView: kI
      } = II;
      const {
        t: eI
      } = (0, rI.D)(), {
        purchaseUnderWay: PI,
        notice: DI,
        needsLogin: LI,
        buyPack: XI
      } = (0, MI.g)("banner");
      (0, gI.N)(JI.arm, "banner");
      const HI = (0, pI.useRef)(null);
      return (0, pI.useEffect)((() => {
        var II;
        xI > 0 && (null === (II = HI.current) || void 0 === II || II.scrollIntoView({
          block: "nearest"
        }), kI())
      }), [xI]), (0, uI.jsxs)(EI.d, {
        level: 3,
        size: "medium",
        ref: HI,
        className: "NewPlayerDealBanner",
        children: [(0, uI.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, uI.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: eI("newPlayerDeal:title")
          }), (0, uI.jsx)(wI.e, {
            endsAt: JI.endsAt
          })]
        }), (0, uI.jsx)(wI.f, {
          view: JI,
          needsLogin: LI,
          busy: PI,
          highlight: iI,
          onBuy: II => {
            XI(JI, II)
          }
        }), (0, uI.jsx)(mI.d, {
          notice: DI,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        })]
      })
    }
  },
  39291: (II, JI, iI) => {
    iI.d(JI, {
      e: () => DI,
      f: () => XI
    });
    iI(39300);
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(1566),
      gI = iI(1639),
      wI = iI(2008),
      MI = iI(4742),
      uI = iI(1908),
      xI = iI(4334),
      kI = iI(5112),
      eI = iI(3281),
      PI = iI(1453);

    function DI(II) {
      let {
        endsAt: JI,
        className: iI,
        children: pI
      } = II;
      return (0, PI.jsxs)(gI.d, {
        level: 2,
        as: "span",
        className: mI()("NewPlayerDealClock", iI),
        children: [(0, PI.jsx)(uI.d, {
          name: "hourglass"
        }), (0, PI.jsx)(MI.i, {
          toTime: JI
        }), pI]
      })
    }

    function LI(II) {
      let {
        offered: JI,
        needsLogin: iI,
        busy: pI,
        highlight: rI,
        lit: MI,
        onBuy: uI
      } = II;
      const {
        t: DI
      } = (0, EI.D)(), {
        pack: LI
      } = JI, XI = (0, kI.e)(JI.package), HI = DI("newPlayerDeal:split", {
        usual: LI.usualGems.toLocaleString(),
        bonus: (LI.gems - LI.usualGems).toLocaleString()
      });
      return (0, PI.jsxs)(gI.d, {
        level: 2,
        className: mI()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: rI
        }),
        children: [(0, PI.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [MI && (0, PI.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, PI.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, PI.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, PI.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, PI.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, PI.jsx)("img", {
            src: eI.b[JI.tier],
            alt: "",
            draggable: !1
          }), (0, PI.jsx)(gI.d, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: DI("newPlayerDeal:tag")
          })]
        }), (0, PI.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, PI.jsx)(xI.b, {
            className: "NewPlayerDealPackAmount",
            amount: LI.gems
          }), MI && (0, PI.jsx)(gI.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: HI
          }), !MI && (0, PI.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: HI
          })]
        }), (0, PI.jsx)(wI.p, {
          className: "NewPlayerDealBuy",
          loading: pI,
          onClick: uI,
          ariaLabel: DI("newPlayerDeal:buyLabel", {
            amount: LI.gems.toLocaleString(),
            price: XI
          }),
          children: DI(iI ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: XI
          })
        })]
      })
    }

    function XI(II) {
      let {
        view: JI,
        needsLogin: iI,
        busy: rI,
        highlight: wI,
        lit: MI = !1,
        limitBelow: uI = !0,
        onBuy: xI
      } = II;
      const {
        t: kI
      } = (0, EI.D)();
      return (0, PI.jsxs)("div", {
        className: mI()("NewPlayerDealPacks", JI.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [JI.packs.map(((II, JI) => (0, PI.jsxs)(pI.Fragment, {
          children: [JI > 0 && (0, PI.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, PI.jsx)("i", {})
          }), (0, PI.jsx)(LI, {
            offered: II,
            needsLogin: iI,
            busy: rI,
            highlight: wI === II.pack.packageId,
            lit: MI,
            onBuy: () => {
              xI(II)
            }
          })]
        }, II.pack.packageId))), uI && (0, PI.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, PI.jsx)(gI.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: kI("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  39315: (II, JI, iI) => {
    iI.d(JI, {
      e: () => kI
    });
    iI(39300);
    var pI = iI(1566),
      rI = iI(1857),
      mI = iI(4752),
      EI = iI(2008),
      gI = iI(4334),
      wI = iI(4727),
      MI = iI(1453);

    function uI(II) {
      let {
        wallet: JI,
        close: iI
      } = II;
      const {
        t: rI
      } = (0, pI.D)();
      return (0, MI.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, MI.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, MI.jsx)("span", {
            children: rI("newPlayerDeal:giftable")
          }), (0, MI.jsx)(gI.b, {
            amount: (0, mI.getGiftableBalance)(JI)
          }), (0, MI.jsx)("span", {
            children: rI("newPlayerDeal:ungiftable")
          }), (0, MI.jsx)(gI.b, {
            amount: JI.ungiftable
          })]
        }), (0, MI.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: rI("newPlayerDeal:ungiftableWhy")
        }), (0, MI.jsx)(EI.p, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: iI,
          children: rI("general:ok")
        })]
      })
    }

    function xI(II) {
      rI.NotificationProvider.showCustomPopup({
        body: JI => (0, MI.jsx)(uI, {
          wallet: II,
          close: JI
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    async function kI(II) {
      var JI;
      if ("gift" === (null === (JI = (0, wI.h)()) || void 0 === JI ? void 0 : JI.show)) return void xI(wI.c);
      const iI = await (0, mI.getPremiumCurrencyWallet)();
      null !== iI && iI.ungiftable > 0 && II() && xI(iI)
    }
  },
  39306: (II, JI, iI) => {
    iI.d(JI, {
      d: () => yI,
      g: () => nI
    });
    iI(39300);
    var pI = iI(4824),
      rI = iI(2048),
      mI = iI(4811),
      EI = iI(4861),
      gI = iI(4897),
      wI = iI(4841),
      MI = iI(1566),
      uI = iI(1857),
      xI = iI(1481),
      kI = iI(2008),
      eI = iI(1908),
      PI = iI(4334),
      DI = iI(4752),
      LI = iI(4878),
      XI = iI(4724),
      HI = iI(4727),
      qI = iI(4729),
      hI = iI(1453);
    const ZI = new gI.e(wI.getBillingClient, wI.addPurchaseRecordListener);

    function KI(II, JI) {
      return (null === II || !(0, XI.n)(II)) && ((0, rI.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${JI.pack.packageId}`
      }), null !== II && (0, XI.s)(II), (0, LI.w)() || yI(JI.pack.gems), !0)
    }

    function yI(II) {
      uI.NotificationProvider.showCustomPopup({
        body: JI => (0, hI.jsx)(cI, {
          gems: II,
          close: JI
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function cI(II) {
      let {
        gems: JI,
        close: iI
      } = II;
      const {
        t: pI
      } = (0, MI.D)();
      return (0, hI.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, hI.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, hI.jsx)(eI.d, {
            name: "circle-check"
          }), (0, hI.jsx)(PI.b, {
            amount: JI
          }), (0, hI.jsx)("span", {
            children: pI("newPlayerDeal:added")
          })]
        }), (0, hI.jsx)(kI.p, {
          className: "NewPlayerDealAddedOk",
          onClick: iI,
          children: pI("general:ok")
        })]
      })
    }

    function nI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: iI
      } = (0, xI.b)(), rI = (II, iI) => {
        JI(), (0, mI.d)(II, iI, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: gI,
        notice: MI,
        buy: uI
      } = (0, EI.o)(rI), kI = (0, wI.usePageBillingEligible)(iI), eI = (0, HI.h)(), PI = null === eI ? !kI : eI.guest && !iI.isLoggedIn();
      return {
        purchaseUnderWay: gI,
        notice: MI,
        needsLogin: PI,
        buyPack: function(JI, mI) {
          (0, XI.z)("new_player_deal.buy", (0, qI.e)(JI.arm, II, mI.pack.packageId)), null === eI ? uI(function(II) {
            return {
              sku: II.pack.packageId,
              tier: II.tier,
              amount: II.pack.gems,
              bonusPercent: 0,
              package: II.package
            }
          }(mI), null, "newPlayerDeal", {
            followPending: !1
          }).then((II => {
            ! function(II, JI, iI) {
              const rI = (0, XI.b)(JI);
              switch (II.kind) {
                case "completed":
                  KI(rI, iI);
                  break;
                case "pending":
                case "blocked":
                  ZI.followForPage(II.intentId, (() => {
                    DI.premiumCurrencyWalletStore.refresh(), KI(rI, iI)
                  }));
                  break;
                case "unknownPackage":
                  (0, XI.F)(JI, null);
                  break;
                case "failed":
                  II.errorKey === pI.h.newPlayerDealUnavailable && (0, XI.F)(JI, null)
              }
            }(II, iI, mI)
          })) : PI ? rI(mI.pack.packageId, null) : KI((0, XI.b)(iI), mI) && (0, LI.w)() && (0, LI.F)({
            amount: mI.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: mI.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  39416: (II, JI, iI) => {
    iI.d(JI, {
      d: () => KI,
      e: () => cI,
      f: () => yI
    });
    var pI = iI(66),
      rI = iI(453),
      mI = iI(4376),
      EI = iI(1639),
      gI = iI(2008),
      wI = iI(1908),
      MI = iI(1566),
      uI = iI(12),
      xI = iI(1441),
      kI = iI(39422),
      eI = iI(39431),
      PI = iI(39464);
    const DI = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function LI(II, JI) {
      const iI = 0 === II.kills ? null : JI(1 === II.kills && II.finalKill ? "postMatch:potgFinalKill" : DI[Math.min(II.kills, DI.length - 1)]);
      if (0 === II.beds) return null !== iI && void 0 !== iI ? iI : "";
      if (null === iI) return 1 === II.beds ? JI("postMatch:potgBedBreak") : JI("postMatch:potgBedBreaks", {
        count: String(II.beds)
      });
      const pI = 1 === II.beds ? JI("postMatch:potgBedBreakJoined") : JI("postMatch:potgBedBreaks", {
        count: String(II.beds)
      });
      return JI("postMatch:potgKillsAndBeds", {
        kills: iI,
        beds: pI
      })
    }
    var XI = iI(39471),
      HI = iI(1453);
    let qI = null;
    const hI = new Set;

    function ZI() {
      const II = yI(),
        JI = function() {
          const [II, JI] = (0, pI.useState)(qI);
          return (0, pI.useEffect)((() => {
            const II = () => {
              JI(qI)
            };
            return hI.add(II), II(), () => {
              hI.delete(II)
            }
          }), []), II
        }(),
        iI = (0, XI.j)(),
        rI = (0, kI.c)(),
        {
          isUiHidden: mI
        } = (0, uI.o)(["isUiHidden"]);
      return null === II || JI === II.key || iI || rI || mI ? null : II
    }

    function KI() {
      const II = ZI(),
        JI = function() {
          const {
            isTouchScreen: II,
            menuStack: JI
          } = (0, uI.o)(["isTouchScreen", "menuStack"]);
          return !II && (0, xI.g)(JI) && !(0, xI.h)(JI, rI.r.SHOP) && !(0, xI.h)(JI, rI.r.WORLD_CODE)
        }(),
        {
          crosshairGameView: iI
        } = (0, uI.o)(["crosshairGameView"]);
      return null === II || !JI || iI ? null : (0, HI.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, HI.jsx)(cI, {
          offer: II,
          close: () => {
            ! function(II) {
              qI = II;
              for (const JI of hI) JI()
            }(II.key)
          }
        })
      })
    }

    function yI() {
      const II = (0, mI.m)("matchReplay");
      return null !== II && (0, eI.d)(II.key) ? null : II
    }

    function cI(II) {
      let {
        offer: JI,
        close: iI
      } = II;
      const {
        t: pI
      } = (0, MI.D)();
      return (0, HI.jsxs)(EI.d, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== JI.play && (0, HI.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, HI.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: pI("postMatch:playOfTheGame", {
              name: JI.play.name
            })
          }), (0, HI.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: LI(JI.play, pI)
          })]
        }), (0, HI.jsxs)(gI.k, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var II, iI;
            (0, eI.i)(JI.key, null !== (II = null === (iI = JI.play) || void 0 === iI ? void 0 : iI.playerEntityId) && void 0 !== II ? II : null).catch(PI.d)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, HI.jsx)(wI.d, {
            name: "play"
          }), " ", null !== JI.play ? pI("postMatch:watch") : pI("postMatch:watchMatch")]
        }), void 0 !== iI && (0, HI.jsx)(gI.l, {
          className: "MatchReplayCardClose",
          onClick: iI,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  39388: (II, JI, iI) => {
    iI.d(JI, {
      d: () => YI
    });
    iI(39393);
    var pI = iI(1566),
      rI = iI(7202),
      mI = iI(2021),
      EI = iI(1481),
      gI = iI(1427),
      wI = iI.n(gI),
      MI = iI(1639),
      uI = iI(1908),
      xI = iI(1868),
      kI = iI(2123),
      eI = iI(5093);

    function PI(II, JI) {
      return null === II ? {
        name: JI("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : DI(II)
    }

    function DI(II) {
      var JI;
      return {
        name: null !== (JI = kI.d[II].displayName) && void 0 !== JI ? JI : II,
        previewUrl: (0, eI.e)(II)
      }
    }
    var LI = iI(66),
      XI = iI(5218),
      HI = iI(1674),
      qI = iI(4334),
      hI = iI(5081),
      ZI = iI(2771),
      KI = iI(3274),
      yI = iI(2008),
      cI = iI(1453);

    function nI(II) {
      let {
        className: JI,
        onBeforeOpen: iI
      } = II;
      const {
        t: rI
      } = (0, pI.D)();
      return (0, ZI.usePurchasesAllowed)() ? (0, cI.jsxs)(yI.p, {
        className: JI,
        onClick: () => {
          null === iI || void 0 === iI || iI(), (0, KI.j)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, cI.jsx)(uI.d, {
          name: "gift"
        }), " ", rI("store:sendGift")]
      }) : null
    }
    var CI = iI(39336);

    function FI(II, JI, iI) {
      let pI = null;
      return null !== iI && (pI = iI.unlocked[JI] ? 0 : II.superGems - iI.superGems), {
        pack: II.pack,
        earnedBy: (0, cI.jsx)(qI.b, {
          amount: II.superGems
        }),
        toGo: pI
      }
    }

    function NI(II, JI) {
      (0, CI.j)((0, cI.jsx)(AI, {
        prize: II,
        accruing: JI
      }))
    }

    function AI(II) {
      let {
        prize: {
          pack: JI,
          earnedBy: iI,
          toGo: rI,
          topPlaces: mI
        },
        accruing: EI
      } = II;
      const {
        t: gI
      } = (0, pI.D)(), MI = PI(JI, gI), xI = (0, LI.useMemo)((() => null === JI ? null : (0, XI.m)(JI)), [JI]), eI = function(II, JI, iI) {
        if (null === JI) return null;
        if (0 === JI) return II("seasonPass:giftingUnlocked");
        return iI ? II("seasonPass:giftingPreviewLocked", {
          superGems: JI.toLocaleString()
        }) : II("seasonPass:seasonOver")
      }(gI, rI, EI);
      return (0, cI.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, cI.jsx)(HI.b, {
          children: MI.name
        }), (0, cI.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, cI.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: iI
          }), (0, cI.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, cI.jsx)(uI.d, {
              name: "gift"
            }), gI("seasonPass:giftingTab")]
          })]
        }), (0, cI.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== xI && (0, cI.jsx)(CI.d, {
            outfit: xI
          }), null === xI && (0, cI.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, cI.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== MI.previewUrl && (0, cI.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: MI.previewUrl,
                alt: "",
                draggable: !1
              }), null === MI.previewUrl && (0, cI.jsx)(uI.d, {
                name: "crown"
              })]
            })
          })]
        }), null === JI && (0, cI.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: gI("seasonPass:giftingUltraCharacterText")
        }), null !== JI && void 0 !== mI && (0, cI.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, cI.jsx)(hI.e, {
            tier: kI.d[JI].tier
          }), gI("seasonPass:giftingTopPrizeText", {
            places: mI
          })]
        }), null !== eI && (0, cI.jsxs)("div", {
          className: wI()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === rI
          }),
          children: [(0, cI.jsx)(uI.d, {
            name: 0 === rI ? "check" : "lock"
          }), eI]
        }), 0 !== rI && EI && (0, cI.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, cI.jsx)(nI, {
            onBeforeOpen: CI.h
          })
        })]
      })
    }
    var VI = iI(5396);

    function bI(II) {
      let {
        config: JI,
        own: iI,
        accruing: rI
      } = II;
      const {
        t: mI
      } = (0, pI.D)(), EI = (0, ZI.usePurchasesAllowed)(), gI = (0, VI.c)(rI && EI);
      return (0, cI.jsxs)(MI.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "aside",
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, cI.jsxs)("div", {
          children: [(0, cI.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, cI.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: mI("seasonPass:giftingExplainerTitle")
            }), (0, cI.jsx)(xI.c, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, cI.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, cI.jsx)("li", {
                  children: mI("seasonPass:giftingUltraCharacterText")
                }), (0, cI.jsx)("li", {
                  children: mI("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, cI.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: mI("seasonPass:giftingExplainerText")
          })]
        }), (0, cI.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [JI.tiers.map(((II, JI) => (0, cI.jsx)(WI, {
            prize: FI(II, JI, iI),
            accruing: rI
          }, II.pack))), (0, cI.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), JI.topPacks.map(((II, JI) => {
            let {
              pack: pI,
              places: EI
            } = II;
            return (0, cI.jsx)(WI, {
              prize: {
                pack: pI,
                earnedBy: mI("seasonPass:giftingTopPlaces", {
                  places: EI
                }),
                toGo: null !== iI && void 0 !== iI && iI.topPacksOwned[JI] ? 0 : null,
                topPlaces: EI
              },
              accruing: rI
            }, pI)
          })), (0, cI.jsx)(WI, {
            prize: {
              pack: null,
              earnedBy: mI("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: rI
          })]
        }), rI && (0, cI.jsx)(nI, {
          className: "SeasonGiftingExplainerCta"
        }), gI && (0, cI.jsx)(VI.b, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function WI(II) {
      let {
        prize: JI,
        accruing: iI
      } = II;
      const {
        t: rI
      } = (0, pI.D)(), mI = PI(JI.pack, rI);
      return (0, cI.jsxs)("button", {
        type: "button",
        className: wI()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === JI.pack
        }),
        onClick: () => {
          NI(JI, iI)
        },
        children: [(0, cI.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== mI.previewUrl && (0, cI.jsx)("img", {
            src: mI.previewUrl,
            alt: "",
            draggable: !1
          }), null === mI.previewUrl && (0, cI.jsx)(uI.d, {
            name: "crown"
          })]
        }), (0, cI.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: mI.name
        }), (0, cI.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: JI.earnedBy
        })]
      })
    }
    iI(39401);
    var GI = iI(7208),
      jI = iI(5246),
      oI = iI(5030);

    function fI(II) {
      var JI, iI;
      let {
        leaderboard: mI,
        config: gI,
        accruing: xI
      } = II;
      const {
        t: kI
      } = (0, pI.D)(), PI = (0, rI.e)(mI), DI = (0, eI.e)((0, GI.f)(gI).pack), {
        userContext: LI
      } = (0, EI.b)(), XI = (0, GI.h)(gI.tiers, mI.own.superGems, LI.playerHasRank("developer"), !0 === mI.totalsForAll) ? mI.own.superGems : null, HI = gI.tiers.length, qI = void 0 !== mI.around && mI.around.length > 0 ? mI.around : null, hI = null !== qI && qI[0].rank > (null !== (JI = null === (iI = mI.entries.at(-1)) || void 0 === iI ? void 0 : iI.rank) && void 0 !== JI ? JI : 0) + 1;
      return (0, cI.jsxs)(MI.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, cI.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: kI("seasonPass:giftingLeaderboard")
        }), 0 === mI.entries.length && (0, cI.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: kI("seasonPass:giftingEmpty")
        }), mI.entries.length > 0 && (0, cI.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: mI.entries.map((II => (0, cI.jsx)(sI, {
            entry: II,
            totalsForAll: !0 === mI.totalsForAll,
            config: gI,
            accruing: xI,
            topPackUrl: DI,
            lastTier: HI
          }, II.player.name)))
        }), null !== qI && (0, cI.jsxs)("div", {
          className: wI()("SeasonGiftingAround", {
            SeasonGiftingAroundPinned: !0 === mI.totalsForAll
          }),
          children: [hI && (0, cI.jsx)("span", {
            className: "SeasonGiftingAroundGap",
            "aria-hidden": "true",
            children: (0, cI.jsx)(uI.d, {
              name: "ellipsis"
            })
          }), (0, cI.jsx)("ol", {
            className: wI()("SeasonGiftingAroundRows", {
              SeasonGiftingAroundRowsFirst: !hI
            }),
            role: "list",
            children: qI.map((II => (0, cI.jsx)(sI, {
              entry: II,
              totalsForAll: !0 === mI.totalsForAll,
              config: gI,
              accruing: xI,
              topPackUrl: DI,
              lastTier: HI
            }, II.player.name)))
          })]
        }), null === qI && null !== PI && (0, cI.jsxs)("div", {
          className: wI()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === mI.totalsForAll
          }),
          children: ["number" === typeof PI && (0, cI.jsxs)(cI.Fragment, {
            children: [(0, cI.jsx)("span", {
              className: "SeasonGiftingRank",
              children: PI.toLocaleString()
            }), (0, cI.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: kI("seasonPass:giftingYou")
            })]
          }), "unnumbered" === PI && (0, cI.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: kI("seasonPass:giftingYou")
          }), "unranked" === PI && (0, cI.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: kI("seasonPass:giftingNotRanked", {
              places: jI.h.toLocaleString()
            })
          }), (0, cI.jsx)(TI, {
            superGems: XI,
            lastTier: HI
          })]
        })]
      })
    }

    function sI(II) {
      let {
        entry: JI,
        totalsForAll: iI,
        config: rI,
        accruing: mI,
        topPackUrl: EI,
        lastTier: gI
      } = II;
      const {
        t: MI
      } = (0, pI.D)();
      return (0, cI.jsxs)("li", {
        className: wI()("SeasonGiftingRow", {
          SeasonGiftingRowOwn: JI.isOwn,
          SeasonGiftingRowTop: null !== JI.topPlace
        }),
        children: [(0, cI.jsx)("span", {
          className: "SeasonGiftingRank",
          children: JI.rank.toLocaleString()
        }), (0, cI.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, cI.jsx)(oI.e, {
            playerSocialPreview: {
              ...JI.player,
              location: {
                status: "offline"
              }
            },
            showLocation: !1
          })
        }), iI && (0, cI.jsx)(SI, {
          topPlace: JI.topPlace,
          config: rI,
          accruing: mI
        }), !iI && (0, cI.jsxs)(cI.Fragment, {
          children: [1 === JI.topPlace && (0, cI.jsx)("span", {
            className: "SeasonGiftingRowCrown",
            title: MI("seasonPass:giftingWinsCharacter"),
            "aria-label": MI("seasonPass:giftingWinsCharacter"),
            role: "img",
            children: (0, cI.jsx)(uI.d, {
              name: "crown"
            })
          }), null !== JI.topPlace && null !== EI && (0, cI.jsx)("img", {
            className: "SeasonGiftingRowCape",
            src: EI,
            alt: MI("seasonPass:giftingWinsCape"),
            title: MI("seasonPass:giftingWinsCape"),
            draggable: !1
          })]
        }), (0, cI.jsx)(TI, {
          superGems: JI.superGems,
          lastTier: gI
        })]
      })
    }
    const tI = {
      seasonGifting1GiftBot: "robot"
    };

    function SI(II) {
      let {
        topPlace: JI,
        config: iI,
        accruing: rI
      } = II;
      const {
        t: mI
      } = (0, pI.D)(), gI = (0, EI.b)().userContext.getOwnedCosmeticPacks();
      if (null === JI) return null;
      const MI = [];
      1 === JI && MI.push({
        key: "ultra",
        name: mI("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: mI("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const xI = [...iI.topPacks].sort(((II, JI) => II.places - JI.places));
      for (const {
          pack: pI,
          places: EI
        }
        of xI)
        if (JI <= EI) {
          var kI;
          const II = DI(pI);
          MI.push({
            key: pI,
            name: II.name,
            previewUrl: II.previewUrl,
            icon: null !== (kI = tI[pI]) && void 0 !== kI ? kI : null,
            prize: {
              pack: pI,
              earnedBy: mI("seasonPass:giftingTopPlaces", {
                places: EI
              }),
              toGo: gI.includes(pI) ? 0 : null,
              topPlaces: EI
            }
          })
        } return (0, cI.jsx)(cI.Fragment, {
        children: MI.map((II => {
          let {
            key: JI,
            name: iI,
            previewUrl: pI,
            icon: mI,
            prize: EI
          } = II;
          return (0, cI.jsxs)("button", {
            type: "button",
            className: wI()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === mI
            }),
            title: iI,
            "aria-label": iI,
            onClick: () => {
              NI(EI, rI)
            },
            children: [null !== mI && (0, cI.jsx)(uI.d, {
              name: mI
            }), null === mI && null !== pI && (0, cI.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: pI,
              alt: "",
              draggable: !1
            })]
          }, JI)
        }))
      })
    }

    function TI(II) {
      let {
        superGems: JI,
        lastTier: iI
      } = II;
      const {
        t: rI
      } = (0, pI.D)();
      return null === JI ? (0, cI.jsx)(xI.c, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: rI("seasonPass:giftingTotalsHidden", {
          tier: iI
        })
      }) : (0, cI.jsx)(qI.b, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: JI
      })
    }

    function dI(II) {
      var JI, iI;
      let {
        config: mI,
        own: EI,
        accruing: gI
      } = II;
      const {
        t: xI
      } = (0, pI.D)(), kI = null !== (JI = null === EI || void 0 === EI ? void 0 : EI.superGems) && void 0 !== JI ? JI : 0, eI = null !== (iI = null === EI || void 0 === EI ? void 0 : EI.unlocked) && void 0 !== iI ? iI : [], PI = mI.tiers[mI.tiers.length - 1], XI = null !== EI && eI.every(Boolean), HI = Math.min((0, GI.b)(mI.tiers, kI), mI.tiers.length - 1);
      return (0, cI.jsxs)(MI.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, cI.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, cI.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: xI("seasonPass:giftingYourGifts")
          }), XI && gI && (0, cI.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: xI("seasonPass:giftingAllUnlocked")
          }), !gI && (0, cI.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: xI("seasonPass:seasonOver")
          })]
        }), null !== EI && (0, cI.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": xI("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": PI.superGems,
          "aria-valuenow": Math.min(kI, PI.superGems),
          "aria-valuetext": xI("seasonPass:giftingTotalA11y", {
            superGems: kI.toLocaleString()
          })
        }), (0, cI.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: mI.tiers.map(((II, JI) => {
            const iI = DI(II.pack),
              pI = (0, rI.c)(mI.tiers, JI, kI);
            return (0, cI.jsxs)(LI.Fragment, {
              children: [(0, cI.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, cI.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * pI + "%"
                  }
                }), null !== EI && JI === HI && (0, cI.jsx)(MI.d, {
                  level: 3,
                  surface: "raised",
                  as: "span",
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": pI
                  },
                  children: (0, cI.jsx)(qI.b, {
                    amount: kI
                  })
                })]
              }), (0, cI.jsxs)("button", {
                type: "button",
                className: wI()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: eI[JI]
                }),
                onClick: () => {
                  NI(FI(II, JI, EI), gI)
                },
                children: [(0, cI.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, cI.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: xI("seasonPass:previewTier", {
                      tier: JI + 1
                    })
                  }), null !== iI.previewUrl && (0, cI.jsx)("img", {
                    src: iI.previewUrl,
                    alt: "",
                    draggable: !1
                  }), eI[JI] && (0, cI.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: xI("seasonPass:giftingUnlocked"),
                    children: (0, cI.jsx)(uI.d, {
                      name: "check"
                    })
                  })]
                }), (0, cI.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: iI.name
                }), (0, cI.jsx)(qI.b, {
                  className: "SeasonGiftingRoadAmount",
                  amount: II.superGems
                })]
              })]
            }, II.pack)
          }))
        })]
      })
    }
    var aI = iI(39403),
      OI = iI(7211);

    function YI(II) {
      let {
        seasonId: JI,
        config: iI,
        accruing: gI
      } = II;
      const {
        t: wI
      } = (0, pI.D)(), {
        state: MI,
        retry: uI
      } = (0, OI.c)(JI, !0), xI = (0, EI.b)().userContext.getOwnedCosmeticPacks(), kI = "loaded" === MI.status ? {
        superGems: MI.leaderboard.own.superGems,
        unlocked: (0, rI.i)(iI.tiers, MI.leaderboard.own.superGems, xI),
        topPacksOwned: iI.topPacks.map((II => {
          let {
            pack: JI
          } = II;
          return xI.includes(JI)
        }))
      } : null;
      return (0, cI.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, cI.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === MI.status && (0, cI.jsxs)(cI.Fragment, {
            children: [(0, cI.jsx)(dI, {
              config: iI,
              own: null,
              accruing: gI
            }), (0, cI.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, cI.jsx)(mI.d, {})
            })]
          }), "error" === MI.status && (0, cI.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, cI.jsx)(aI.d, {
              message: wI("seasonPass:errorLoadGifting"),
              onRetry: uI
            })
          }), "loaded" === MI.status && null !== kI && (0, cI.jsxs)(cI.Fragment, {
            children: [(0, cI.jsx)(dI, {
              config: iI,
              own: kI,
              accruing: gI
            }), (0, cI.jsx)(fI, {
              leaderboard: MI.leaderboard,
              config: iI,
              accruing: gI
            })]
          })]
        }), (0, cI.jsx)(bI, {
          config: iI,
          own: kI,
          accruing: gI
        })]
      })
    }
  },
  39326: (II, JI, iI) => {
    iI.d(JI, {
      b: () => gI
    });
    var pI = iI(1566),
      rI = iI(5426),
      mI = iI(2008),
      EI = iI(1453);

    function gI(II) {
      let {
        count: JI,
        claiming: iI
      } = II;
      const {
        t: gI
      } = (0, pI.D)();
      return 0 === JI ? null : (0, EI.jsx)(mI.p, {
        className: "SeasonPassClaimAllButton",
        loading: iI,
        onClick: () => {
          rI.c.claimAll().catch((II => {
            console.error("Failed to claim all season pass rewards", II)
          }))
        },
        children: gI("seasonPass:claimAll", {
          count: JI
        })
      })
    }
  },
  39403: (II, JI, iI) => {
    iI.d(JI, {
      d: () => EI
    });
    var pI = iI(1566),
      rI = iI(2008),
      mI = iI(1453);

    function EI(II) {
      let {
        message: JI,
        onRetry: iI
      } = II;
      const {
        t: EI
      } = (0, pI.D)();
      return (0, mI.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, mI.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: JI
        }), (0, mI.jsx)(rI.g, {
          className: "SeasonPassScreenRetry",
          onClick: iI,
          children: EI("seasonPass:retry")
        })]
      })
    }
  },
  39379: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI
    });
    const pI = {
        left: 1,
        right: 1
      },
      rI = {
        left: 0,
        right: 0
      };

    function mI(II, JI, iI, mI, EI) {
      const gI = Math.max(0, Math.min(1, EI));
      if (II < JI) return pI;
      const wI = mI && JI < iI;
      return II === JI ? wI ? {
        left: 1,
        right: Math.min(1, 2 * gI)
      } : pI : wI && II === JI + 1 ? {
        left: 0 === JI ? gI : Math.max(0, 2 * gI - 1),
        right: 0
      } : rI
    }
  },
  38779: (II, JI, iI) => {
    iI.d(JI, {
      d: () => uI,
      f: () => MI
    });
    var pI = iI(453),
      rI = iI(38725),
      mI = iI(1566),
      EI = iI(4534),
      gI = iI(1453);
    const wI = {
      appStore: {
        name: rI.h.appStore,
        ...pI.Ac.appStore
      },
      googlePlay: {
        name: rI.h.googlePlay,
        ...pI.Ac.googlePlay
      },
      discord: {
        name: rI.h.discord,
        ...pI.Ac.discord
      }
    };

    function MI(II) {
      let {
        warning: JI,
        subscriptions: iI
      } = II;
      const {
        t: pI
      } = (0, mI.D)();
      return null !== iI && 0 === iI.length ? (0, gI.jsx)(gI.Fragment, {
        children: pI(JI)
      }) : (0, gI.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [pI(JI), null === iI && (0, gI.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: pI("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== iI && (0, gI.jsxs)(gI.Fragment, {
          children: [(0, gI.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: pI("auth:deleteAccountStoreSubscriptions")
          }), (0, gI.jsx)(EI.d, {
            className: "DeleteAccountSubtitleLinks",
            links: iI.map((II => {
              let {
                store: JI,
                managementUrl: iI
              } = II;
              return {
                ...wI[JI],
                url: iI
              }
            }))
          })]
        })]
      })
    }

    function uI(II) {
      let {
        deletion: JI
      } = II;
      const {
        t: iI,
        selectedLanguage: pI
      } = (0, mI.D)(), rI = II => null === II ? "" : (0, mI.e)(pI.code, JI.message, II, {
        dateStyle: "medium"
      });
      return (0, gI.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [iI(JI.message, {
          date: rI(JI.erasesAt),
          until: rI(JI.keptUntil),
          reviewDate: rI(JI.reviewAt)
        }), (0, gI.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: iI("auth:accountDeletionFooter")
        })]
      })
    }
  },
  38860: (II, JI, iI) => {
    iI.d(JI, {
      e: () => xI
    });
    var pI = iI(66),
      rI = iI(12),
      mI = iI(1177),
      EI = iI(1566),
      gI = iI(1195),
      wI = iI(1182);
    var MI = iI(9932),
      uI = iI(1453);

    function xI() {
      const {
        t: II
      } = (0, EI.D)(), {
        clientEscMenuOptions: JI
      } = (0, rI.o)(["clientEscMenuOptions"]), iI = (0, wI.n)(mI.p), xI = (0, pI.useRef)({
        landscape: !1,
        portrait: !1
      });
      xI.current.landscape ||= (0, gI.c)(), xI.current.portrait ||= (0, gI.f)();
      const kI = function(II, JI, iI) {
        return II ? JI ? ["portrait", "landscape"] : ["portrait"] : iI ? ["landscape", "portrait"] : ["landscape"]
      }(iI, xI.current.landscape, xI.current.portrait);
      return (0, uI.jsx)(uI.Fragment, {
        children: kI.map((iI => {
          const pI = function(II) {
              return "portrait" === II ? "cameraFOVPortrait" : "cameraFOV"
            }(iI),
            EI = "portrait" === iI || kI.length > 1,
            gI = II("portrait" === iI ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, uI.jsx)(MI.j, {
            name: EI ? `${II("settingsMenu:fieldOfView")} (${gI})` : II("settingsMenu:fieldOfView"),
            min: mI.j,
            max: mI.f,
            step: 1,
            initValue: JI[pI],
            onChange: II => {
              rI.d.setClientEscMenuOptions("cameraFOVPortrait" === pI ? {
                cameraFOVPortrait: II
              } : {
                cameraFOV: II
              })
            }
          }, iI)
        }))
      })
    }
  },
  38795: (II, JI, iI) => {
    iI.d(JI, {
      c: () => cI,
      g: () => yI
    });
    iI(38804);
    var pI = iI(66),
      rI = iI(1566),
      mI = iI(12),
      EI = iI(114),
      gI = iI(38810),
      wI = iI(5349),
      MI = iI(1612),
      uI = iI(1991),
      xI = iI(38822),
      kI = iI(9932),
      eI = iI(4376),
      PI = iI(38826),
      DI = iI(38844),
      LI = iI(1429),
      XI = iI(6787),
      HI = iI(4646),
      qI = iI(2008),
      hI = iI(1453);

    function ZI() {
      const {
        state: II
      } = (0, XI.C)();
      return (0, HI.j)() && (0, XI.j)(II) ? (0, hI.jsxs)("div", {
        className: "SettingBox SettingsGamePicks",
        children: [(0, hI.jsx)("span", {
          className: "SliderText",
          children: "Your game picks"
        }), (0, hI.jsx)(qI.g, {
          onClick: () => {
            var II, JI;
            LI.b.close();
            (null !== (II = null === (JI = (0, HI.r)()) || void 0 === JI ? void 0 : JI.changePicks) && void 0 !== II ? II : XI.k)()
          },
          children: "Change"
        })]
      }) : null
    }
    const KI = [.8, .9, 1, 1.1, 1.25];

    function yI(II, JI) {
      if (null !== II && "site" !== II) return JI("disableChat" === II ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
    }
    const cI = (0, pI.memo)((function(II) {
      let {
        inGame: JI
      } = II;
      const {
        t: iI,
        selectedLanguage: pI
      } = (0, rI.D)(), {
        clientEscMenuOptions: LI,
        showDebugOverlay: XI,
        isTouchScreen: HI
      } = (0, mI.o)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), qI = (0, eI.m)("hideCoordinates"), cI = (0, xI.g)();
      let nI = "settingsMenu:showCoordinates",
        CI = "settingsMenu:showChunkCoordinates";

      function FI(II) {
        const JI = new Intl.DisplayNames([II], {
          type: "language"
        }).of(II);
        return JI.charAt(0).toUpperCase() + JI.slice(1)
      }
      return qI && (nI = "settingsMenu:showCoordinatesHidden", CI = "settingsMenu:showChunkCoordinatesHidden"), (0, hI.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, hI.jsx)(ZI, {}), JI && EI.featureFlags.canUseInviteLinks && (0, hI.jsxs)("div", {
          className: "SettingBox",
          children: [(0, hI.jsx)("div", {
            className: "SettingsMenuInviteHeader",
            children: iI("settingsMenu:inviteLink")
          }), (0, hI.jsx)(gI.f, {})]
        }), (0, hI.jsxs)("div", {
          className: "SettingBox",
          children: [(0, hI.jsx)("div", {
            className: "SliderText SettingsMenuLanguageLabel",
            children: iI("settingsMenu:language")
          }), (0, hI.jsx)(wI.e, {
            options: Object.entries(rI.k).map((II => {
              let [JI, iI] = II;
              return {
                label: (0, hI.jsxs)("div", {
                  className: "SettingsMenuLanguageOption",
                  children: [(0, hI.jsx)("img", {
                    src: iI.flagImg,
                    alt: "flag"
                  }), (0, hI.jsxs)("span", {
                    children: [FI(JI), " ", (0, hI.jsxs)("span", {
                      className: "SettingsMenuLanguageOptionCode",
                      children: ["(", JI, ")"]
                    })]
                  })]
                }),
                value: JI
              }
            })),
            value: pI.code,
            onChange: II => {
              MI.i.get().setCurrentLanguage(II.value)
            }
          })]
        }), (0, hI.jsx)(kI.i, {
          label: iI("settingsMenu:uiSize"),
          options: KI.map((II => ({
            value: String(II),
            label: `${Math.round(100*II)}%`
          }))),
          value: String(LI.uiSize),
          onChange: II => {
            mI.d.setClientEscMenuOptions({
              uiSize: Number(II)
            })
          },
          circleInfoText: iI("settingsMenu:uiSizeInfo")
        }), JI && HI && (0, DI.b)() && (0, hI.jsx)(PI.b, {}), !(0, EI.isMobileApp)() && (0, uI.j)() && EI.featureFlags.useForceRotateForceFullscreenOverlay && (0, hI.jsx)(kI.e, {
          label: iI("settingsMenu:disableFullscreenMode"),
          checked: LI.disableFullscreen,
          onClick: II => {
            mI.d.setClientEscMenuOptions({
              disableFullscreen: II
            })
          }
        }), (0, hI.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, hI.jsx)(kI.e, {
            label: iI(nI),
            checked: LI.showCoordinates,
            onClick: II => {
              mI.d.setClientEscMenuOptions({
                showCoordinates: II
              })
            },
            disabled: qI
          }), (0, hI.jsx)(kI.e, {
            label: iI(CI),
            checked: LI.showChunkCoordinates,
            onClick: II => {
              mI.d.setClientEscMenuOptions({
                showChunkCoordinates: II
              })
            },
            disabled: qI
          }), (0, hI.jsx)(kI.e, {
            label: iI("settingsMenu:showFps"),
            checked: LI.showFPS,
            onClick: II => {
              mI.d.setClientEscMenuOptions({
                showFPS: II
              })
            }
          }), "site" !== cI && (0, hI.jsx)(kI.e, {
            label: iI("settingsMenu:showChat"),
            checked: null === cI && LI.showChat,
            onClick: II => {
              mI.d.setClientEscMenuOptions({
                showChat: II
              })
            },
            disabled: null !== cI,
            note: yI(cI, iI)
          }), (0, hI.jsx)(kI.e, {
            label: iI("settingsMenu:showDebugOverlay"),
            checked: XI,
            onClick: II => {
              mI.d.set({
                showDebugOverlay: II
              })
            }
          }), (0, hI.jsx)(kI.e, {
            label: iI("settingsMenu:showNewItemIndicator"),
            checked: LI.showNewItemIndicator,
            onClick: II => {
              mI.d.setClientEscMenuOptions({
                showNewItemIndicator: II
              })
            }
          }), (0, hI.jsx)(kI.e, {
            label: iI("settingsMenu:showTeamSymbols"),
            checked: LI.showTeamSymbols,
            onClick: II => {
              mI.d.setClientEscMenuOptions({
                showTeamSymbols: II
              })
            },
            circleInfoText: iI("settingsMenu:showTeamSymbolsInfo")
          })]
        })]
      })
    }))
  },
  38877: (II, JI, iI) => {
    iI.d(JI, {
      c: () => eI
    });
    var pI = iI(66),
      rI = iI(12),
      mI = iI(114),
      EI = iI(6994),
      gI = iI(1566),
      wI = iI(38882),
      MI = iI(2008),
      uI = iI(2002),
      xI = iI(9932),
      kI = iI(1453);

    function eI() {
      var II;
      const {
        t: JI
      } = (0, gI.D)(), {
        clientEscMenuOptions: iI
      } = (0, rI.o)(["clientEscMenuOptions"]), [mI, MI] = (0, pI.useState)(!1), [eI, DI] = (0, pI.useState)(!1), LI = () => {
        MI((0, wI.v)()), DI((0, EI.g)("pixelScale"))
      };
      (0, pI.useEffect)((() => (LI(), (0, wI.D)(LI))), []), (0, uI.d)("appManagerUpdated|clientEscMenuOptions", LI);
      const XI = iI.pixelSmoothing && (eI || mI) ? (0, kI.jsx)(PI, {
        on: !eI
      }) : null;
      return (0, kI.jsx)(xI.j, {
        name: JI("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (II = iI.pixelScale) && void 0 !== II ? II : 1,
        onChange: II => {
          const JI = II !== rI.d.get("clientEscMenuOptions").pixelScale || (0, wI.s)();
          JI && (0, EI.h)("pixelScale"), rI.d.setClientEscMenuOptions({
            pixelScale: II
          }), JI && (0, wI.e)()
        },
        circleInfoText: JI("settingsMenu:pixelScaleInfo"),
        note: mI ? JI("settingsMenu:pixelScaleLowered") : void 0,
        format: II => `${II}x`,
        labelAction: XI
      })
    }

    function PI(II) {
      let {
        on: JI
      } = II;
      const {
        t: iI
      } = (0, gI.D)();
      return (0, kI.jsx)(MI.V, {
        ariaLabel: iI("settingsMenu:pixelScaleAutoLabel"),
        active: JI,
        pressed: JI,
        onClick: () => {
          JI ? (0, EI.h)("pixelScale") : ((0, EI.e)("pixelScale"), rI.d.setClientEscMenuOptions({
            pixelScale: (0, mI.getDeviceDefaultPixelScale)()
          })), (0, wI.e)()
        },
        children: iI("settingsMenu:pixelScaleAuto")
      })
    }
  },
  38690: (II, JI, iI) => {
    iI.d(JI, {
      d: () => eI
    });
    var pI = iI(66),
      rI = iI(1630),
      mI = iI(1566),
      EI = iI(114),
      gI = iI(38698),
      wI = iI(1481),
      MI = iI(2008),
      uI = iI(2346),
      xI = iI(1908),
      kI = iI(1453);

    function eI(II) {
      var JI;
      let {
        onRenamed: iI,
        passEscape: eI = !1,
        autoFocus: PI = !1
      } = II;
      const {
        t: DI
      } = (0, mI.D)(), {
        userContext: LI
      } = (0, wI.b)(), [XI, HI] = (0, pI.useState)(null !== (JI = LI.getPlayerName()) && void 0 !== JI ? JI : ""), [qI, hI] = (0, pI.useState)(null), [ZI, KI] = (0, pI.useState)(!1), yI = (0, pI.useRef)(null), cI = (0, pI.useRef)(iI);
      cI.current = iI;
      const nI = (0, pI.useRef)(!0);

      function CI(II) {
        II !== XI && ((0, rI.n)(II) ? (II = (0, rI.o)(II), hI(DI("homePage:nameCharacters"))) : hI(null), yI.current && (yI.current.value = II), HI(II))
      }
      return (0, pI.useEffect)((() => (nI.current = !0, () => {
        nI.current = !1
      })), []), (0, pI.useEffect)((() => {
        var II;
        HI(null !== (II = LI.getPlayerName()) && void 0 !== II ? II : "")
      }), [LI]), (0, pI.useEffect)((() => {
        var II;
        PI && (null === (II = yI.current) || void 0 === II || II.focus())
      }), []), (0, kI.jsxs)(kI.Fragment, {
        children: [(0, kI.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, kI.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [EI.featureFlags.canChangeName && (0, kI.jsx)(uI.e, {
              className: "EnterName",
              placeholderText: DI("homePage:enterName"),
              maxLength: rI.j,
              defaultValue: XI,
              onValueChange: II => {
                CI(II)
              },
              forcedText: ZI || !EI.featureFlags.canChangeName ? XI : null,
              blurOnEnter: !0,
              passEscape: eI,
              domRef: yI
            }), (0, kI.jsx)(MI.g, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                CI((0, rI.h)())
              },
              children: (0, kI.jsx)(xI.d, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !EI.featureFlags.canChangeName && (0, kI.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, rI.e)(XI, !EI.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, kI.jsx)(MI.g, {
            className: "ChooseNameButton",
            disabled: ZI || XI === LI.getPlayerName(),
            onClick: () => {
              XI.length < rI.l ? hI(DI("homePage:changeNameMinLengthError", {
                length: rI.l
              })) : XI.length > rI.j ? hI(DI("homePage:changeNameMaxLengthError", {
                length: rI.j
              })) : (KI(!0), hI(null), (0, gI.j)(LI, XI).then((II => {
                var JI;
                "changed" === II.outcome && (null === (JI = cI.current) || void 0 === JI || JI.call(cI, II.name));
                nI.current && (KI(!1), "taken" === II.outcome ? hI(DI("homePage:nameTaken")) : "refused" === II.outcome ? hI(II.message) : "failed" === II.outcome && hI(DI((0, gI.f)(II.failure))))
              })))
            },
            children: DI("general:choose")
          })]
        }), qI && (0, kI.jsx)("div", {
          className: "ChooseAccNameError",
          children: qI
        })]
      })
    }
  },
  38852: (II, JI, iI) => {
    iI.d(JI, {
      c: () => eI
    });
    var pI = iI(66),
      rI = iI(1566),
      mI = iI(12),
      EI = iI(2002),
      gI = iI(3241),
      wI = iI(3229),
      MI = iI(3028),
      uI = iI(2008),
      xI = iI(1453);
    const kI = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function eI() {
      const {
        t: II
      } = (0, rI.D)(), JI = (0, MI.b)(), {
        mobilePushNotificationsCanAsk: iI
      } = (0, mI.o)(["mobilePushNotificationsCanAsk"]), [eI, PI] = (0, pI.useState)(null), [DI, LI] = (0, pI.useState)(!1), [XI, HI] = (0, pI.useState)(null), [qI, hI] = (0, pI.useState)(!1), ZI = (0, pI.useCallback)((() => {
        (0, gI.d)().then((II => {
          JI.current && (PI(II), LI(!1))
        })).catch((II => {
          console.error("Failed to load push notification targets:", II), JI.current && LI(!0)
        }))
      }), [JI]), KI = (0, pI.useCallback)((() => {
        (0, wI.h)().then((II => {
          JI.current && HI((() => II))
        }))
      }), [JI]);
      (0, pI.useEffect)((() => {
        ZI()
      }), [ZI]), (0, pI.useEffect)((() => {
        KI()
      }), [KI, iI]), (0, EI.d)(gI.h, ZI);
      const yI = null === eI ? [] : Object.keys(kI).filter((II => eI[II] > 0));
      return (0, xI.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, xI.jsx)("div", {
          className: "SliderText",
          children: II("notificationSettings:pushNotifications")
        }), null === eI && DI && (0, xI.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: II("notificationSettings:pushTargetsLoadFailed")
        }), null !== eI && 0 === yI.length && (0, xI.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: II("notificationSettings:pushTargetsNone")
        }), yI.length > 0 && (0, xI.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: yI.map((JI => {
            var iI;
            return (0, xI.jsx)("li", {
              children: II(kI[JI], {
                count: null !== (iI = null === eI || void 0 === eI ? void 0 : eI[JI]) && void 0 !== iI ? iI : 0
              })
            }, JI)
          }))
        }), null !== XI && (0, xI.jsx)(uI.g, {
          className: "PushNotificationSettingsButton",
          loading: qI,
          onClick: () => {
            hI(!0), XI().catch((II => {
              console.error("Failed to turn on push notifications:", II)
            })).finally((() => {
              JI.current && (hI(!1), KI())
            }))
          },
          children: II("notificationSettings:pushTurnOn")
        })]
      })
    }
  },
  38740: (II, JI, iI) => {
    iI.d(JI, {
      e: () => eI
    });
    var pI = iI(66),
      rI = iI(2771),
      mI = iI(1566),
      EI = iI(5309),
      gI = iI(5375),
      wI = iI(4260),
      MI = iI(2008),
      uI = iI(1427),
      xI = iI.n(uI),
      kI = iI(1453);

    function eI(II) {
      let {
        subscribable: JI,
        days: iI,
        price: uI,
        buying: eI,
        onBuyDays: PI
      } = II;
      const {
        t: DI
      } = (0, mI.D)(), [LI, XI] = (0, pI.useState)(rI.subscriptionsSold), HI = (0, EI.i)(JI && LI), qI = JI && LI && !HI;
      return (0, kI.jsxs)(kI.Fragment, {
        children: [JI && (0, kI.jsx)("div", {
          className: "AccountSettingsHyperRankSubscribe",
          children: (0, kI.jsx)(gI.d, {
            onOfferedChange: XI,
            source: "accountSettings"
          })
        }), qI && (0, kI.jsx)(EI.e, {
          days: iI,
          price: uI,
          disabled: eI,
          onClick: PI
        }), !qI && (0, kI.jsxs)(MI.p, {
          className: xI()("AccountSettingsHyperRankProlong", {
            GemSalientB: HI
          }),
          loading: eI,
          onClick: PI,
          children: [(0, kI.jsx)(wI.h, {}), DI("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: iI,
            price: uI
          })]
        })]
      })
    }
  },
  38974: (II, JI, iI) => {
    iI.d(JI, {
      d: () => hI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(2008),
      gI = iI(38983),
      wI = iI(2679),
      MI = iI(2734),
      uI = iI(6684),
      xI = iI(12),
      kI = iI(1429),
      eI = iI(2648),
      PI = iI(9932),
      DI = iI(4376),
      LI = iI(38988),
      XI = iI(12644),
      HI = iI(1145),
      qI = iI(1453);
    const hI = (0, pI.memo)((function() {
      const {
        clientEscMenuOptions: II
      } = (0, xI.o)(["clientEscMenuOptions"]), {
        recording: JI,
        clipping: iI,
        hasClipBuffer: rI
      } = (0, MI.n)("replayRecorder"), hI = (0, MI.l)("connectedGame", (II => II.replay)), ZI = (0, uI.l)(), KI = !1 === (0, DI.m)("canRecordReplays"), yI = !(0, LI.l)();
      (0, pI.useEffect)((() => {
        wI.gameBridge.send("setRecorderPrefs", {
          clipping: II.enableClipping,
          clipSeconds: II.clipDurationSeconds
        })
      }), [II.enableClipping, II.clipDurationSeconds]);
      const cI = ZI || hI,
        nI = !cI && !KI && !yI,
        CI = JI || nI,
        FI = nI,
        NI = FI && iI && !JI;

      function AI() {
        CI && wI.gameBridge.send("toggleRecording", null)
      }
      return (0, qI.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, qI.jsxs)("div", {
          className: "SettingBox",
          children: [(0, qI.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: JI ? (0, qI.jsxs)(qI.Fragment, {
              children: [(0, qI.jsxs)(EI.Q, {
                className: "ReplayViewerCategoryButton",
                onClick: AI,
                disabled: !CI,
                children: [(0, qI.jsx)("span", {
                  children: "Stop Recording"
                }), (0, qI.jsx)(eI.d, {
                  noaAction: "recordGame"
                })]
              }), (0, qI.jsx)(gI.c, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, qI.jsxs)(EI.g, {
              className: "ReplayViewerCategoryButton",
              onClick: AI,
              disabled: !CI,
              children: [(0, qI.jsx)("span", {
                children: "Start Recording"
              }), (0, qI.jsx)(eI.d, {
                noaAction: "recordGame"
              })]
            })
          }), yI && (0, qI.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: XI.b.appCantSave.text
          }), KI && !yI && (0, qI.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), cI && !JI && !yI && (0, qI.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, qI.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, qI.jsx)(PI.e, {
            label: "Enable clipping",
            checked: II.enableClipping,
            disabled: !FI,
            onClick: function(II) {
              FI && xI.d.setClientEscMenuOptions({
                enableClipping: II
              })
            },
            className: mI()({
              SettingBoxDisabled: !FI
            })
          }), (0, qI.jsx)(PI.j, {
            name: "Clip duration (seconds)",
            min: HI.m,
            max: HI.j,
            step: HI.c,
            initValue: II.clipDurationSeconds,
            onChange: function(II) {
              xI.d.setClientEscMenuOptions({
                clipDurationSeconds: II
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !FI || !II.enableClipping
          })]
        }), (0, qI.jsxs)("div", {
          className: "SettingBox",
          children: [(0, qI.jsxs)(EI.g, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              NI && wI.gameBridge.send("saveClip", null)
            },
            disabled: !NI,
            children: [(0, qI.jsx)("span", {
              children: "Record clip"
            }), (0, qI.jsx)(eI.d, {
              noaAction: "recordClip"
            })]
          }), II.enableClipping && !rI && FI && !JI && (0, qI.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), JI && (0, qI.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, qI.jsxs)("div", {
          className: "SettingBox",
          children: [(0, qI.jsxs)(EI.g, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, uI.k)(!0), kI.b.close()
            },
            disabled: ZI,
            children: [(0, qI.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, qI.jsx)(eI.d, {
              noaAction: "replayViewerOpen"
            })]
          }), ZI && (0, qI.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, qI.jsxs)("div", {
          className: "SettingBox",
          children: [(0, qI.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, qI.jsx)("iframe", {
            className: "ReplayViewerCategoryTutorial",
            src: "https://www.youtube.com/embed/-FsT0rNSuYA?playsinline=1&rel=0",
            title: "How to use Replay Mode",
            allow: "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
            allowFullScreen: !0,
            loading: "lazy"
          })]
        })]
      })
    }))
  },
  38586: (II, JI, iI) => {
    iI.d(JI, {
      c: () => XI,
      f: () => eI,
      i: () => LI,
      l: () => DI,
      p: () => HI
    });
    var pI = iI(2632),
      rI = iI(38592),
      mI = iI(784),
      EI = iI(12),
      gI = iI(2679),
      wI = iI(6986),
      MI = iI(32),
      uI = iI(6863);
    const xI = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function kI(II) {
      return xI.has(II) ? gI.gameBridge.lookup("iK", null) : null
    }

    function eI(II) {
      if (!(0, mI.G)(EI.d.get("clientEscMenuOptions")[II])) return EI.d.get("clientEscMenuOptions")[II];
      const JI = kI(II);
      return null !== JI ? JI[xI.get(II)] : MI.g.getItem(II)
    }

    function PI(II, JI, iI) {
      return null !== iI && II >= JI && iI > II
    }

    function DI(II) {
      let JI, iI = null;
      const EI = {
        own(EI) {
          const gI = function(II, JI) {
            if ((0, mI.G)(MI.g.getItem(II))) return null;
            const iI = "vertical" === xI.get(II) ? 1 : 0;
            return (0, pI.f)((0, wI.d)()[iI], JI[iI], (0, rI.e)(JI)[iI])
          }(II, EI);
          return void 0 !== JI && gI === JI || (iI = gI), iI
        },
        toSave(II, iI, pI) {
          const rI = EI.own(pI);
          return JI = PI(II, iI, rI) ? rI : II, JI
        }
      };
      return EI
    }

    function LI(II, JI, iI) {
      return pI => {
        const rI = JI.own(iI);
        return PI(pI, II, rI) ? `\u2066${`${rI}\xa0\u2192\xa0${pI}`}\u2069` : String(pI)
      }
    }

    function XI(II, JI) {
      return !0 === II.showFog && II.fogChunkDistance > JI
    }

    function HI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JI;
      if ("useTouchControls" === II) return void(0, uI.c)(JI);
      II in EI.d.get("clientEscMenuOptions") && EI.d.setClientEscMenuOptions({
        [II]: JI
      });
      const pI = kI(II);
      null !== pI && gI.gameBridge.send("setChunkAddDistance", {
        ...pI,
        [xI.get(II)]: JI
      }), MI.g.setItem(II, iI)
    }
  },
  38869: (II, JI, iI) => {
    iI.d(JI, {
      d: () => rI
    });
    var pI = iI(38871);

    function rI(II, JI, iI, rI, mI, EI) {
      return EI ? {
        translationKey: "ios27WebGpuPause:graphicsLabel",
        checked: !1,
        disabled: !0
      } : (0, pI.d)(iI, rI) && !0 === JI ? {
        translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
        checked: !0,
        disabled: !0
      } : {
        translationKey: !1 !== JI ? "settingsMenu:newWebGpu" : mI ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
        checked: II && !1 !== JI,
        disabled: !0 !== JI
      }
    }
  },
  39043: (II, JI, iI) => {
    iI.d(JI, {
      c: () => Wp
    });
    var pI = iI(1639),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(1429),
      gI = iI(2008),
      wI = iI(453),
      MI = iI(5349),
      uI = iI(114),
      xI = iI(12343),
      kI = iI(2679),
      eI = iI(2734),
      PI = iI(39048),
      DI = iI(468),
      LI = iI(39059),
      XI = iI(1821),
      HI = iI(6452),
      qI = iI(784),
      hI = iI(1908),
      ZI = iI(2821),
      KI = iI(7969),
      yI = iI(1453);

    function cI(II) {
      let {
        item: JI,
        size: iI
      } = II;
      const {
        image: pI,
        schematicId: rI,
        imageColour: mI
      } = JI;
      if (rI) return (0, yI.jsx)("div", {
        className: "ShopSchematic",
        style: iI && {
          width: `${iI.width}rem`,
          height: `${iI.height}rem`
        },
        children: (0, yI.jsx)(KI.d, {
          game: {
            schematicId: rI
          }
        })
      });
      var EI, gI, wI;
      if ((0, ZI.f)(pI)) return iI ? (0, yI.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${iI.width}rem`,
          height: "0",
          minHeight: `${iI.height}rem`
        },
        children: (0, yI.jsx)(ZI.e, {
          itemName: pI,
          amount: null !== (EI = JI.amount) && void 0 !== EI ? EI : 0,
          amountFontSize: iI.height / 4 + "rem",
          enchantmentTier: null === (gI = JI.enchant) || void 0 === gI ? void 0 : gI.tier
        })
      }) : (0, yI.jsx)(ZI.e, {
        itemName: pI,
        amount: 0,
        enchantmentTier: null === (wI = JI.enchant) || void 0 === wI ? void 0 : wI.tier
      });
      const MI = pI.slice(-4);
      return ".jpg" === MI || ".png" === MI ? (0, yI.jsx)(nI, {
        image: pI,
        width: null === iI || void 0 === iI ? void 0 : iI.width
      }) : (0, yI.jsx)(hI.d, {
        name: pI,
        className: "SelectedItemImage",
        style: {
          color: mI
        }
      })
    }

    function nI(II) {
      let {
        image: JI,
        width: iI
      } = II;
      const {
        gameNameWithVariation: pI
      } = (0, eI.n)("connectedGame"), rI = JI.endsWith(".jpg");
      return (0, yI.jsx)("img", {
        className: mI()({
          ShopPixelImage: !rI
        }),
        style: void 0 === iI ? void 0 : {
          width: `${rI?1.6*iI:iI}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,DI.Xb)(pI)}/${JI}`,
        alt: JI,
        draggable: !1
      })
    }
    var CI = iI(19),
      FI = iI(2002),
      NI = iI(4376),
      AI = iI(2904),
      VI = iI(38661),
      bI = iI(2640),
      WI = iI(39070),
      GI = iI(2346),
      jI = iI(66),
      oI = iI(1566),
      fI = iI(1622),
      sI = iI(441),
      tI = iI(2327),
      SI = iI(12454),
      TI = iI(4394),
      dI = iI(4398),
      aI = iI(39075);
    const OI = [{
      threshold: 1e12,
      suffix: "T"
    }, {
      threshold: 1e9,
      suffix: "B"
    }, {
      threshold: 1e6,
      suffix: "M"
    }, {
      threshold: 1e3,
      suffix: "K"
    }];

    function YI(II) {
      for (const {
          threshold: JI,
          suffix: iI
        }
        of OI)
        if (II >= JI) {
          const pI = II / JI;
          return pI >= 100 ? `${Math.floor(pI)}${iI}` : pI >= 10 ? `${pI.toFixed(1).replace(/\.0$/,"")}${iI}` : `${pI.toFixed(2).replace(/\.?0+$/,"")}${iI}`
        } return String(II)
    }
    var RI = iI(2021),
      QI = iI(5158);
    const UI = {
        normal: "0.8em",
        big: "1em"
      },
      lI = (0, jI.memo)((function(II) {
        let {
          item: JI,
          amount: iI = 0,
          size: pI = "normal",
          tier: rI = null
        } = II;
        return (0, yI.jsx)("div", {
          className: mI()("SmpSlot", `SmpSlot-${pI}`),
          children: JI && (0, yI.jsx)(ZI.e, {
            itemName: JI,
            amount: iI > 1 ? iI : 0,
            amountFontSize: UI[pI],
            enchantmentTier: rI
          })
        })
      }));

    function vI(II) {
      let {
        enchant: JI
      } = II;
      const iI = JI ? (0, PI.n)(JI.enchantments) : [];
      return 0 === iI.length ? null : (0, yI.jsx)("small", {
        className: "SmpEnchantments",
        children: iI.map((II => {
          let [iI, pI] = II;
          return (0, yI.jsxs)("span", {
            children: [(0, yI.jsx)(bI.c, {
              text: [{
                icon: (0, PI.g)(iI, null === JI || void 0 === JI ? void 0 : JI.enchantmentData)
              }]
            }), (0, PI.k)(iI, pI)]
          }, iI)
        }))
      })
    }

    function zI(II) {
      let {
        amount: JI,
        exact: iI = !1,
        className: pI
      } = II;
      return (0, yI.jsxs)("span", {
        className: mI()("SmpGold", pI),
        children: [(0, yI.jsx)("span", {
          className: "SmpCoin",
          children: (0, yI.jsx)(ZI.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), iI ? JI.toLocaleString("en-US") : YI(JI)]
      })
    }

    function BI(II) {
      let {
        className: JI,
        children: iI
      } = II;
      return (0, yI.jsx)(pI.d, {
        level: 3,
        size: "medium",
        surface: "raised",
        className: JI,
        children: iI
      })
    }

    function IJ(II) {
      let {
        className: JI,
        children: iI,
        ...rI
      } = II;
      return (0, yI.jsx)(pI.d, {
        ...rI,
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: JI,
        children: iI
      })
    }

    function JJ(II) {
      let {
        count: JI = 5,
        grid: iI = !1
      } = II;
      return (0, yI.jsx)("div", {
        className: iI ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: JI
        }, ((II, JI) => (0, yI.jsxs)(BI, {
          className: mI()(iI ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, yI.jsx)("div", {
            className: mI()("SmpSlot", iI ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, yI.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, yI.jsx)("b", {}), (0, yI.jsx)("small", {})]
          }), (0, yI.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, JI)))
      })
    }

    function iJ(II) {
      let {
        title: JI,
        children: iI
      } = II;
      return (0, yI.jsxs)(pI.d, {
        level: 2,
        surface: "raised",
        className: "SmpEmpty",
        children: [(0, yI.jsx)("b", {
          children: JI
        }), iI && (0, yI.jsx)("small", {
          children: iI
        })]
      })
    }

    function pJ(II) {
      let {
        entry: JI
      } = II;
      return (0, yI.jsx)(iJ, {
        title: (0, yI.jsx)(bI.c, {
          text: JI.item.customTitle
        }),
        children: (0, yI.jsx)(bI.c, {
          text: JI.item.description
        })
      })
    }

    function rJ(II) {
      return 0 === II.options.length ? null : (0, yI.jsx)(QI.c, {
        ...II,
        className: mI()("SmpChoice", II.className),
        reselectable: !0
      })
    }

    function mJ() {
      return (0, yI.jsx)("span", {
        className: "SmpLoader",
        children: (0, yI.jsx)(RI.d, {})
      })
    }

    function EJ(II) {
      let {
        value: JI,
        onChange: iI,
        min: pI = 1,
        max: rI,
        step: mI = 1,
        label: EI
      } = II;
      const gI = (0, jI.useRef)(null),
        wI = (0, jI.useRef)(JI);
      wI.current = JI;
      const [MI, uI] = (0, jI.useState)(null), xI = II => Math.max(pI, Math.min(rI, Math.floor(II))), kI = II => {
        const JI = wI.current,
          pI = "function" === typeof mI ? mI(JI, II) : mI,
          rI = xI(JI + pI * II);
        wI.current = rI, iI(rI)
      };
      (0, jI.useEffect)((() => {
        if (null === MI) return;
        let II;
        const JI = () => {
            uI(null)
          },
          iI = setTimeout((() => {
            II = setInterval((() => {
              kI(MI);
              const II = wI.current;
              (MI > 0 ? II >= rI : II <= pI) && JI()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", JI), window.addEventListener("pointercancel", JI), window.addEventListener("blur", JI), () => {
          clearTimeout(iI), clearInterval(II), window.removeEventListener("pointerup", JI), window.removeEventListener("pointercancel", JI), window.removeEventListener("blur", JI)
        }
      }), [MI]), (0, jI.useEffect)((() => {
        const II = gI.current;
        II && document.activeElement !== II && II.value !== String(JI) && (II.value = String(JI))
      }), [JI]), (0, jI.useEffect)((() => {
        const II = gI.current;
        if (!II) return;
        const JI = () => {
          II.value = String(wI.current)
        };
        return II.addEventListener("blur", JI), () => {
          II.removeEventListener("blur", JI)
        }
      }), []);
      const eI = II => (0, yI.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${II>0?"More":"Less"} ${EI}`,
        disabled: II > 0 ? JI >= rI : JI <= pI,
        onPointerDown: JI => {
          0 === JI.button && (kI(II), uI(II))
        },
        onKeyDown: JI => {
          "Enter" !== JI.key && " " !== JI.key || kI(II)
        },
        onContextMenu: II => {
          II.preventDefault()
        },
        children: II > 0 ? "+" : "\u2212"
      });
      return (0, yI.jsxs)("div", {
        className: "SmpStepper",
        children: [eI(-1), (0, yI.jsx)(GI.e, {
          className: "SmpStepperInput",
          domRef: gI,
          defaultValue: String(JI),
          ariaLabel: EI,
          type: "text",
          blurOnEnter: !0,
          onValueChange: II => {
            const JI = II.replace(/[^\d]/g, "");
            gI.current && JI !== II && (gI.current.value = JI), "" !== JI && iI(xI(Number(JI)))
          }
        }), eI(1)]
      })
    }

    function gJ(II) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, II))) - 1))
    }
    var wJ = iI(39084),
      MJ = iI(813);
    const uJ = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    MJ.v, DI.Qc.length;
    new Map;
    var xJ = iI(6334);

    function kJ(II, JI) {
      var iI;
      return JI && (null === (iI = II[JI]) || void 0 === iI ? void 0 : iI.smp) || null
    }

    function eJ(II, JI) {
      const iI = [];
      for (const rI of (0, aI.m)(II)) {
        var pI;
        const mI = II[rI];
        (null === (pI = mI.smp) || void 0 === pI ? void 0 : pI.kind) === JI && iI.push({
          key: rI,
          item: mI,
          meta: mI.smp
        })
      }
      return iI
    }

    function PJ(II, JI) {
      var iI;
      return null !== (iI = eJ(II, JI)[0]) && void 0 !== iI ? iI : null
    }
    const DJ = "50% 0% 50% 0%",
      LJ = [{
        divisor: 864e5,
        suffix: "d"
      }, {
        divisor: 36e5,
        suffix: "h"
      }, {
        divisor: 6e4,
        suffix: "m"
      }, {
        divisor: 1e3,
        suffix: "s"
      }];

    function XJ(II) {
      const JI = II - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: iI,
          suffix: pI
        }
        of LJ)
        if (JI >= iI) return `${Math.floor(JI/iI)}${pI}`;
      return "<1s"
    }

    function HJ(II) {
      const JI = II.map(xI.f),
        iI = [];
      return JI.forEach(((II, pI) => {
        const rI = function(II) {
            const JI = II.match(/\d+/);
            return JI ? Number(JI[0]) : 0
          }(II),
          mI = pI === JI.length - 1;
        (mI || 1 === rI || 10 === rI || 100 === rI) && iI.push({
          label: II,
          quantity: rI,
          isAll: mI
        })
      })), iI
    }
    let qJ = null;

    function hJ(II, JI) {
      const iI = JI.trim().toLowerCase();
      if (!iI) return [];
      const pI = II => {
          if (II === iI) return 0;
          if (II.startsWith(iI)) return 1;
          const JI = II.indexOf(iI);
          return -1 === JI ? -1 : 2 + JI
        },
        rI = [];
      for (const gI of II) {
        const II = [pI(gI.lowerLabel), pI(gI.lowerName)].filter((II => -1 !== II));
        II.length && rI.push({
          item: gI,
          rank: Math.min(...II)
        })
      }
      if (rI.length > 0) return rI.sort(((II, JI) => II.rank - JI.rank)).map((II => II.item));
      const mI = [...iI],
        EI = II => {
          let JI = 0;
          for (const iI of mI) {
            if (JI = II.indexOf(iI, JI), -1 === JI) return !1;
            JI++
          }
          return !0
        };
      return II.filter((II => EI(II.lowerLabel) || EI(II.lowerName)))
    }

    function ZJ(II, JI) {
      var iI;
      return null !== (iI = null === II || void 0 === II ? void 0 : II[JI]) && void 0 !== iI ? iI : JI
    }

    function KJ(II, JI) {
      const iI = II.userInput;
      return void 0 !== JI && "dropdown" === (null === iI || void 0 === iI ? void 0 : iI.type) && iI.dropdownOptions.map(xI.f).includes(JI) ? JI : function(II) {
        const JI = II.userInput;
        if ("dropdown" !== (null === JI || void 0 === JI ? void 0 : JI.type) || 0 === JI.dropdownOptions.length) return null;
        const iI = JI.dropdownOptions.map(xI.f);
        return JI.initialValue && iI.includes(JI.initialValue) ? JI.initialValue : iI[iI.length - 1]
      }(II)
    }

    function yJ(II) {
      return void 0 === II ? "" : JSON.stringify(II)
    }
    const cJ = (0, jI.createContext)(null);

    function nJ() {
      return (0, jI.useContext)(cJ)
    }
    var CJ = iI(5600);
    const FJ = (0, jI.memo)((function(II) {
        let {
          name: JI,
          label: iI,
          onPick: pI
        } = II;
        return (0, yI.jsxs)(IJ, {
          className: "SmpCatalogueTile",
          title: iI,
          onClick: () => {
            pI(JI)
          },
          children: [(0, yI.jsx)(lI, {
            item: JI,
            size: "big"
          }), (0, yI.jsx)("span", {
            children: iI
          })]
        })
      })),
      NJ = (0, jI.memo)((function(II) {
        let {
          items: JI,
          query: iI,
          onPick: pI
        } = II;
        const {
          t: rI
        } = (0, oI.D)(), [mI, EI] = (0, jI.useState)(new Set), gI = (0, jI.useMemo)((() => function(II) {
          const JI = new Map;
          for (const iI of II) {
            let II = JI.get(iI.category);
            II || (II = [], JI.set(iI.category, II)), II.push(iI)
          }
          return [...uJ, "other"].filter((II => JI.has(II))).map((II => ({
            category: II,
            items: JI.get(II)
          })))
        }(JI)), [JI]), wI = (0, jI.useMemo)((() => hJ(JI, iI).slice(0, 60)), [JI, iI]);
        return iI.trim() ? 0 === wI.length ? (0, yI.jsx)(iJ, {
          title: rI("smpShop:noItemsFound", {
            query: iI.trim()
          }),
          children: rI("smpShop:tryShorterName")
        }) : (0, yI.jsx)(CJ.b, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: DJ,
          observerUpdateDeps: [iI],
          children: wI.map((II => (0, yI.jsx)(FJ, {
            name: II.name,
            label: II.label,
            onPick: pI
          }, II.name)))
        }) : (0, yI.jsx)(yI.Fragment, {
          children: gI.map((II => {
            let {
              category: JI,
              items: iI
            } = II;
            const gI = mI.has(JI) || iI.length <= 48,
              wI = gI ? iI : iI.slice(0, 48);
            return (0, yI.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, yI.jsxs)("h4", {
                children: [rI("other" === JI ? "smpShop:otherItems" : `creativeInventory:${JI}`), !gI && (0, yI.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    EI(new Set([...mI, JI]))
                  },
                  children: rI("smpShop:showAll", {
                    count: iI.length
                  })
                })]
              }), (0, yI.jsx)(CJ.b, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: DJ,
                observerUpdateDeps: [gI],
                children: wI.map((II => (0, yI.jsx)(FJ, {
                  name: II.name,
                  label: II.label,
                  onPick: pI
                }, II.name)))
              })]
            }, JI)
          }))
        })
      }));

    function AJ(II, JI) {
      const {
        searched: iI,
        shown: pI,
        searchFor: rI,
        loading: mI
      } = function(II, JI) {
        var iI;
        const pI = nJ(),
          [rI, mI] = (0, jI.useState)(void 0),
          EI = (0, jI.useRef)(void 0),
          gI = (0, jI.useRef)(0),
          wI = (0, jI.useRef)(void 0),
          MI = null !== (iI = null === II || void 0 === II ? void 0 : II.meta.item) && void 0 !== iI ? iI : null,
          uI = !!II && pI.isPending(II.key);
        (0, jI.useEffect)((() => {
          if (!II || uI || !JI || void 0 === rI || rI === MI) return;
          const iI = rI === EI.current && pI.gaveUpAt(II.key) > gI.current && wI.current !== rI;
          (rI !== EI.current || iI) && pI.act(II.key, null !== rI && void 0 !== rI ? rI : "*", iI) && (iI && (wI.current = rI), EI.current = rI, gI.current = Date.now())
        }), [II, uI, JI, rI, MI, pI]);
        const xI = (0, jI.useCallback)((II => {
            EI.current = void 0, wI.current = void 0, mI(II)
          }), []),
          kI = void 0 !== rI && rI !== MI && (uI || EI.current !== rI);
        return {
          searched: MI,
          shown: kI ? rI : MI,
          searchFor: xI,
          loading: kI || uI || null !== MI && !JI
        }
      }(II, JI), EI = (0, jI.useMemo)((() => function() {
        var II;
        let JI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          pI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const rI = `${(0,xJ.h)()}\x1f${JI.join("\x1e")}\x1f${iI.join("\x1e")}\x1f${JSON.stringify(pI)}`;
        if ((null === (II = qJ) || void 0 === II ? void 0 : II.key) === rI) return qJ.items;
        const mI = new Set(iI),
          EI = new Set,
          gI = [],
          wI = (II, JI) => {
            var iI;
            if (!II || EI.has(II) || mI.has(II)) return;
            EI.add(II);
            const rI = null !== (iI = pI[II]) && void 0 !== iI ? iI : II;
            gI.push({
              name: II,
              label: rI,
              lowerLabel: rI.toLowerCase(),
              lowerName: II.toLowerCase(),
              category: JI
            })
          };
        for (const uI of (0, wJ.creativeItemIds)()) {
          var MI;
          (0, wJ.itemIsDisabled)(uI, !0, !0, !1) || (0, wJ.showOnlyInCreativeSearch)(uI) || wI((0, xJ.f)(uI), null !== (MI = (0, wJ.creativeCategoryOf)(uI)) && void 0 !== MI ? MI : "other")
        }
        for (const uI of JI) wI(uI, "other");
        return qJ = {
          key: rI,
          items: gI
        }, gI
      }(null === II || void 0 === II ? void 0 : II.meta.extra, null === II || void 0 === II ? void 0 : II.meta.excluded, null === II || void 0 === II ? void 0 : II.meta.names)), [null === II || void 0 === II ? void 0 : II.meta.extra, null === II || void 0 === II ? void 0 : II.meta.excluded, null === II || void 0 === II ? void 0 : II.meta.names]), [gI, wI] = (0, jI.useState)(""), [MI, uI] = (0, jI.useState)(0), [xI, kI] = (0, jI.useState)("recent"), eI = (0, jI.useCallback)((II => {
        wI(""), uI((II => II + 1)), rI(II)
      }), [rI]), PI = "browse" === xI || "" !== gI.trim();
      return {
        searched: iI,
        shown: pI,
        searchFor: rI,
        loading: mI,
        catalogue: EI,
        names: null === II || void 0 === II ? void 0 : II.meta.names,
        query: gI,
        setQuery: wI,
        searchBoxKey: MI,
        pickItem: eI,
        setView: kI,
        browsing: PI
      }
    }

    function VJ(II) {
      let {
        browser: JI,
        children: iI
      } = II;
      const {
        t: pI
      } = (0, oI.D)(), rI = nJ();
      return (0, yI.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, yI.jsx)("div", {
          className: "SmpSearch",
          children: (0, yI.jsx)(GI.e, {
            className: "SmpSearchInput",
            placeholderText: pI("smpShop:searchPlaceholder"),
            defaultValue: JI.query,
            onValueChange: II => {
              JI.setQuery(II), JI.searched && II.trim() && JI.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const II = hJ(JI.catalogue, JI.query)[0];
              II ? JI.pickItem(II.name) : JI.query.trim() && rI.notify(pI("smpShop:noItemsFound", {
                query: JI.query.trim()
              }))
            }
          }, JI.searchBoxKey)
        }), iI]
      })
    }

    function bJ(II) {
      let {
        browser: JI,
        recentLabel: iI,
        children: pI
      } = II;
      const {
        t: rI
      } = (0, oI.D)();
      return (0, yI.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, yI.jsx)(rJ, {
          options: [{
            value: "recent",
            label: iI
          }, {
            value: "browse",
            label: rI("smpShop:browseItems")
          }],
          value: JI.browsing ? "browse" : "recent",
          onChange: JI.setView,
          ariaLabel: rI("smpShop:show")
        }), !JI.browsing && pI]
      })
    }

    function WJ(II) {
      let {
        item: JI,
        names: iI,
        summary: pI,
        onBack: rI,
        children: mI
      } = II;
      const {
        t: EI
      } = (0, oI.D)();
      return (0, yI.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, yI.jsx)(gI.e, {
          className: "SmpBackButton",
          onClick: rI,
          children: EI("general:back")
        }), (0, yI.jsx)(lI, {
          item: JI,
          size: "big"
        }), (0, yI.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, yI.jsx)("b", {
            children: ZJ(iI, JI)
          }), pI && (0, yI.jsx)("small", {
            children: pI
          })]
        }), mI]
      })
    }

    function GJ(II) {
      let {
        browser: JI,
        className: iI,
        action: pI,
        above: rI,
        list: EI,
        summary: gI,
        recentLabel: wI,
        listControls: MI,
        onBack: uI
      } = II;
      return (0, yI.jsxs)("div", {
        className: mI()("SmpScreen", iI),
        children: [(0, yI.jsx)(VJ, {
          browser: JI,
          children: pI
        }), JI.shown && (0, yI.jsx)(WJ, {
          item: JI.shown,
          names: JI.names,
          summary: !JI.loading && gI,
          onBack: () => {
            null === uI || void 0 === uI || uI(), JI.searchFor(null)
          },
          children: MI
        }), rI, JI.shown ? EI : (0, yI.jsxs)(yI.Fragment, {
          children: [(0, yI.jsx)(bJ, {
            browser: JI,
            recentLabel: wI,
            children: MI
          }), JI.browsing ? (0, yI.jsx)(NJ, {
            items: JI.catalogue,
            query: JI.query,
            onPick: JI.pickItem
          }) : EI]
        })]
      })
    }

    function jJ(II, JI) {
      const iI = II.map((II => {
        let {
          meta: JI
        } = II;
        return JI.pricePerItem
      }));
      return "min" === JI ? Math.min(...iI) : Math.max(...iI)
    }
    var oJ = iI(9826);
    const fJ = (0, jI.memo)((function(II) {
      var JI, iI, pI;
      const {
        t: rI
      } = (0, oI.D)(), mI = null === II.seller, EI = II.quantity * II.pricePerItem;
      return (0, yI.jsxs)(BI, {
        className: II.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, yI.jsx)(lI, {
          item: II.item,
          amount: II.quantity,
          size: II.grid ? "big" : "normal",
          tier: null !== (JI = null === (iI = II.enchant) || void 0 === iI ? void 0 : iI.tier) && void 0 !== JI ? JI : null
        }), (0, yI.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, yI.jsx)("b", {
            children: (0, yI.jsx)(bI.c, {
              text: null !== (pI = II.title) && void 0 !== pI ? pI : `${II.quantity}x ${II.item}`
            })
          }), (0, yI.jsx)(vI, {
            enchant: II.enchant
          }), (0, yI.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, yI.jsx)("span", {
              children: mI ? rI("smpShop:you") : (0, yI.jsx)(bI.c, {
                text: [{
                  entityName: II.seller
                }]
              })
            }), (0, yI.jsx)("span", {
              children: rI("smpShop:timeLeft", {
                time: XJ(II.expiresAt)
              })
            })]
          })]
        }), (0, yI.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, yI.jsx)(zI, {
            amount: II.pricePerItem
          }), (0, yI.jsx)("small", {
            children: rI("smpShop:each")
          })]
        }), (0, yI.jsx)(gI.g, {
          className: "SmpBuyButton",
          disabled: mI || !II.canAfford && !II.busy,
          loading: II.busy,
          onClick: () => {
            II.onBuy(II.itemKey)
          },
          children: mI ? rI("smpShop:yours") : (0, yI.jsx)(zI, {
            amount: EI
          })
        })]
      })
    }));

    function sJ(II) {
      let {
        view: JI,
        onChange: iI
      } = II;
      const {
        t: pI
      } = (0, oI.D)();
      return (0, yI.jsx)(QI.c, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: pI("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, yI.jsx)(hI.d, {
            name: "list"
          }),
          ariaLabel: pI("smpShop:listView")
        }, {
          value: "grid",
          label: (0, yI.jsx)(hI.d, {
            name: "grid-2"
          }),
          ariaLabel: pI("smpShop:gridView")
        }],
        value: JI,
        onChange: iI
      })
    }

    function tJ(II) {
      let {
        entries: JI,
        view: iI
      } = II;
      const {
        t: pI
      } = (0, oI.D)(), rI = nJ(), mI = "grid" === iI;
      return (0, yI.jsxs)(yI.Fragment, {
        children: [!mI && (0, yI.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, yI.jsx)("span", {}), (0, yI.jsx)("span", {
            children: pI("smpShop:columnItem")
          }), (0, yI.jsx)("span", {
            children: pI("smpShop:columnPriceEach")
          }), (0, yI.jsx)("span", {
            children: pI("smpShop:columnTotal")
          })]
        }), (0, yI.jsx)(CJ.b, {
          lazyLoadedClassName: mI ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: DJ,
          observerUpdateDeps: [JI.length],
          children: JI.map((II => {
            let {
              key: JI,
              item: iI,
              meta: pI
            } = II;
            const EI = pI.quantity * pI.pricePerItem;
            return (0, yI.jsx)(fJ, {
              itemKey: JI,
              item: pI.item,
              title: iI.customTitle,
              quantity: pI.quantity,
              pricePerItem: pI.pricePerItem,
              seller: pI.seller,
              expiresAt: pI.expiresAt,
              enchant: iI.enchant,
              busy: rI.isPending(JI) || null !== pI.seller && !1 === iI.canBuy,
              canAfford: rI.canAfford(iI, EI),
              grid: mI,
              onBuy: rI.act
            }, JI)
          }))
        }, iI)]
      })
    }
    const SJ = [1, 10, 100],
      TJ = [1, 10, 100, 999];

    function dJ(II) {
      var JI, iI, rI, EI, wI, MI, uI, xI, kI, eI;
      const {
        t: PI
      } = (0, oI.D)(), DI = nJ(), {
        creator: LI,
        mode: XI
      } = II, [HI, qI] = (0, jI.useState)(null !== (JI = null === LI || void 0 === LI ? void 0 : LI.meta.item) && void 0 !== JI ? JI : null), [ZI, KI] = (0, jI.useState)(1), [cI, nI] = (0, jI.useState)(0), [CI, FI] = (0, jI.useState)(""), [NI, AI] = (0, jI.useState)(0), VI = (0, jI.useRef)(HI), bI = (0, jI.useRef)(!1), [WI, fI] = (0, jI.useState)(!1), sI = null !== (iI = null === LI || void 0 === LI ? void 0 : LI.meta.item) && void 0 !== iI ? iI : null, tI = null !== (rI = null === LI || void 0 === LI ? void 0 : LI.meta.owned) && void 0 !== rI ? rI : 0;
      (0, jI.useEffect)((() => {
        II.searching || null === sI || sI === VI.current || (VI.current = sI, bI.current = !1, qI(sI), nI(0), KI("list" === XI ? Math.max(1, tI) : 1))
      }), [sI, II.searching]);
      const SI = !!LI && !!HI && LI.meta.item === HI,
        TI = SI ? LI.meta.owned : null !== (EI = null === (wI = II.inventory) || void 0 === wI || null === (MI = wI.find((II => II.item === HI))) || void 0 === MI ? void 0 : MI.quantity) && void 0 !== EI ? EI : 0,
        dI = "list" === XI ? Math.max(1, TI) : 45954,
        aI = null !== (uI = II.prices[0]) && void 0 !== uI ? uI : null,
        OI = II.prices.length ? Math.round(II.prices.reduce(((II, JI) => II + JI), 0) / II.prices.length) : null,
        RI = null === (xI = II.inventory) || void 0 === xI || null === (kI = xI.find((II => II.item === HI))) || void 0 === kI ? void 0 : kI.sellPrice;
      (0, jI.useEffect)((() => {
        var II;
        SI && (KI((II => "list" === XI ? Math.min(Math.max(1, II), Math.max(1, TI)) : II)), bI.current || nI(null !== (II = null !== aI && void 0 !== aI ? aI : OI) && void 0 !== II ? II : Math.max(1, null !== RI && void 0 !== RI ? RI : 1)))
      }), [SI, TI, HI, aI, OI]);
      const QI = II => {
          bI.current = !0, nI(II)
        },
        UI = JI => {
          var iI, pI, rI;
          VI.current = JI, bI.current = !1, fI(!1), FI(""), AI((II => II + 1)), qI(JI), nI(0), KI("list" === XI && null !== (iI = null === (pI = II.inventory) || void 0 === pI || null === (rI = pI.find((II => II.item === JI))) || void 0 === rI ? void 0 : rI.quantity) && void 0 !== iI ? iI : 1), (null === LI || void 0 === LI ? void 0 : LI.meta.item) !== JI && II.onPickItem(JI)
        },
        vI = ZI * cI,
        BI = "list" === XI && null !== LI && void 0 !== LI && LI.meta.fee ? function(II, JI) {
          const iI = Math.max(0, JI - II.taxFreeAllowance);
          return Math.ceil(Math.round(iI * II.rate * 1e6) / 1e6)
        }(LI.meta.fee, vI) : 0,
        JJ = !!LI && DI.isPending(LI.key),
        iJ = SI && !II.searching && ZI >= 1 && cI >= 1 && ("order" === XI || TI >= ZI) && !JJ,
        pJ = !!HI && !SI && !II.searching && ZI >= 1 && cI >= 1,
        wJ = () => {
          iJ ? DI.act(LI.key, `${ZI}|${cI}`) : pJ && (II.onPickItem(HI), fI(!0))
        };
      (0, jI.useEffect)((() => {
        WI && SI && !II.searching && (fI(!1), wJ())
      }), [WI, SI, II.searching]);
      const MJ = !!HI && !SI && (II.searching || WI),
        uJ = HI ? ZJ(II.names, HI) : "",
        xJ = (0, jI.useMemo)((() => hJ(II.catalogue, CI).slice(0, 8)), [II.catalogue, CI]),
        kJ = ("list" === XI ? SJ.filter((II => II < TI)) : TJ).map((II => ({
          value: II,
          label: String(II)
        })));
      "list" === XI && TI > 0 && kJ.push({
        value: TI,
        label: PI("smpShop:all", {
          count: TI
        })
      });
      const eJ = [];
      return null !== aI && (aI > 1 && eJ.push({
        value: aI - 1,
        label: PI("smpShop:undercut", {
          price: YI(aI - 1)
        })
      }), eJ.push({
        value: aI,
        label: PI("smpShop:lowest", {
          price: YI(aI)
        })
      })), null !== OI && OI !== aI && eJ.push({
        value: OI,
        label: PI("smpShop:average", {
          price: YI(OI)
        })
      }), (0, yI.jsxs)(pI.d, {
        level: 3,
        surface: "panel",
        className: "SmpTradeForm",
        children: [(0, yI.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, yI.jsx)("b", {
            children: PI("list" === XI ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, yI.jsx)(IJ, {
            className: "SmpIconButton",
            "aria-label": PI("smpShop:close"),
            onClick: II.onClose,
            children: (0, yI.jsx)(hI.d, {
              name: "xmark"
            })
          })]
        }), "list" === XI && (0, yI.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (eI = II.inventory) && void 0 !== eI && eI.length ? II.inventory.map((II => {
            let {
              item: JI,
              quantity: iI
            } = II;
            return (0, yI.jsx)(IJ, {
              title: JI,
              className: mI()("SmpPickerSlot", {
                SmpPickerSlotOn: JI === HI
              }),
              onClick: () => {
                UI(JI)
              },
              children: (0, yI.jsx)(lI, {
                item: JI,
                amount: iI
              })
            }, JI)
          })) : (0, yI.jsx)("span", {
            className: "SmpMuted",
            children: PI("smpShop:nothingToList")
          })
        }), ("list" === XI || !HI) && (0, yI.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, yI.jsx)(GI.e, {
            className: "SmpSearchInput",
            placeholderText: PI("list" === XI ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: CI,
            onValueChange: FI,
            blurOnEnter: !0,
            onEnter: () => {
              xJ[0] && UI(xJ[0].name)
            }
          }, NI), xJ.length > 0 && (0, yI.jsx)("div", {
            className: "SmpPicker",
            children: xJ.map((II => {
              let {
                name: JI
              } = II;
              return (0, yI.jsx)(IJ, {
                title: JI,
                className: mI()("SmpPickerSlot", {
                  SmpPickerSlotOn: JI === HI
                }),
                onClick: () => {
                  UI(JI)
                },
                children: (0, yI.jsx)(lI, {
                  item: JI
                })
              }, JI)
            }))
          })]
        }), HI && (0, yI.jsxs)(yI.Fragment, {
          children: [(0, yI.jsxs)("div", {
            className: "SmpPickedName",
            children: [uJ, MJ && (0, yI.jsx)(mJ, {})]
          }), (0, yI.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, yI.jsxs)("div", {
              className: "SmpField",
              children: [(0, yI.jsxs)("span", {
                children: [PI("smpShop:quantity"), "list" === XI && SI && (0, yI.jsx)("small", {
                  children: PI("smpShop:youHave", {
                    count: TI
                  })
                })]
              }), (0, yI.jsx)(EJ, {
                value: ZI,
                onChange: KI,
                max: dI,
                label: PI("smpShop:quantity")
              }), (0, yI.jsx)(rJ, {
                options: kJ,
                value: ZI,
                onChange: KI,
                ariaLabel: PI("smpShop:quantity")
              })]
            }), (0, yI.jsxs)("div", {
              className: "SmpField",
              children: [(0, yI.jsx)("span", {
                children: PI("smpShop:pricePerItem")
              }), (0, yI.jsx)(EJ, {
                value: Math.max(1, cI),
                onChange: QI,
                max: 9999999,
                step: gJ,
                label: PI("smpShop:pricePerItem")
              }), (0, yI.jsx)(rJ, {
                options: eJ,
                value: cI,
                onChange: QI,
                ariaLabel: PI("smpShop:pricePerItem")
              })]
            })]
          }), "list" === XI && (0, yI.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, yI.jsxs)("span", {
              children: [PI("smpShop:youGet"), " ", (0, yI.jsx)(zI, {
                amount: Math.max(0, vI - BI),
                exact: !0
              })]
            }), (0, yI.jsx)("small", {
              children: BI > 0 ? PI("smpShop:listingFee", {
                fee: BI.toLocaleString("en-US")
              }) : PI("smpShop:listingRules")
            })]
          }), (0, yI.jsx)(gI.u, {
            className: "SmpSubmit",
            disabled: !iJ && !pJ && !JJ,
            loading: JJ || MJ || SI && II.searching,
            onClick: wJ,
            children: "list" === XI ? PI("smpShop:listButton", {
              count: ZI,
              item: uJ
            }) : (0, yI.jsxs)(yI.Fragment, {
              children: [PI("smpShop:orderButton", {
                count: ZI,
                item: uJ
              }), " ", cI >= 1 && (0, yI.jsx)(zI, {
                amount: vI
              })]
            })
          })]
        })]
      })
    }

    function aJ() {
      var II;
      const {
        t: JI
      } = (0, oI.D)(), iI = nJ(), pI = null === (II = iI.shopInfo[iI.categoryKey]) || void 0 === II ? void 0 : II.items, rI = PJ(pI, "search"), mI = PJ(pI, "creator"), EI = eJ(pI, "enchantedCreator"), wI = eJ(pI, "listing"), MI = PJ(pI, "empty"), uI = AJ(rI, wI.length > 0 || null !== MI), {
        searched: xI,
        shown: kI,
        loading: eI
      } = uI, [PI, DI] = (0, jI.useState)(!1), [LI, XI] = function() {
        const [II, JI] = (0, oJ.b)("smpMarketView", "list");
        return ["grid" === II ? "grid" : "list", JI]
      }(), HI = "grid" === LI, qI = (0, jI.useMemo)((() => wI.filter((II => {
        let {
          meta: JI
        } = II;
        return null !== JI.seller && JI.item === xI
      })).map((II => {
        let {
          meta: JI
        } = II;
        return JI.pricePerItem
      })).sort(((II, JI) => II - JI))), [wI, xI]), hI = (0, jI.useMemo)((() => {
        const II = new Set(uI.catalogue.map((II => {
          let {
            name: JI
          } = II;
          return JI
        })));
        return function(II) {
          for (const JI in II)
            if ("sell" === II[JI].smp) return eJ(II[JI].items, "sell").filter((II => {
              let {
                item: JI
              } = II;
              return !JI.enchant
            })).map((II => {
              let {
                meta: JI
              } = II;
              return {
                item: JI.item,
                quantity: JI.quantity,
                sellPrice: JI.pricePerItem
              }
            }));
          return []
        }(iI.shopInfo).filter((JI => {
          let {
            item: iI
          } = JI;
          return II.has(iI)
        }))
      }), [iI.shopInfo, uI.catalogue]);
      return (0, yI.jsx)(GJ, {
        browser: uI,
        className: "SmpMarketTab",
        recentLabel: JI("smpShop:recentlyListed"),
        action: (0, yI.jsx)(gI.u, {
          className: "SmpSellButton",
          onClick: () => {
            DI((II => !II))
          },
          children: JI("smpShop:sell")
        }),
        above: PI && (0, yI.jsxs)(yI.Fragment, {
          children: [(0, yI.jsx)(dJ, {
            mode: "list",
            creator: mI,
            inventory: hI,
            catalogue: uI.catalogue,
            names: uI.names,
            searching: eI,
            prices: qI,
            onPickItem: uI.searchFor,
            onClose: () => {
              DI(!1)
            }
          }), EI.length > 0 && (0, yI.jsx)(OJ, {
            entries: EI
          })]
        }),
        listControls: (0, yI.jsx)(sJ, {
          view: LI,
          onChange: XI
        }),
        summary: kI && (wI.length > 0 ? JI(1 === wI.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: wI.length,
          price: YI(jJ(wI, "min"))
        }) : JI("smpShop:noOneSelling", {
          item: ZJ(uI.names, kI)
        })),
        list: eI ? (0, yI.jsx)(JJ, {
          grid: HI
        }) : wI.length > 0 ? (0, yI.jsx)(tJ, {
          entries: wI,
          view: LI
        }) : MI ? (0, yI.jsx)(pJ, {
          entry: MI
        }) : (0, yI.jsx)(JJ, {
          count: 3,
          grid: HI
        })
      })
    }

    function OJ(II) {
      let {
        entries: JI
      } = II;
      const {
        t: iI
      } = (0, oI.D)(), pI = nJ(), [rI, mI] = (0, jI.useState)({});
      return (0, yI.jsx)("div", {
        className: "SmpList",
        children: JI.map((II => {
          var JI, EI, wI;
          let {
            key: MI,
            item: uI,
            meta: xI
          } = II;
          const kI = null !== (JI = rI[MI]) && void 0 !== JI ? JI : 1;
          return (0, yI.jsxs)(BI, {
            className: "SmpRow",
            children: [(0, yI.jsx)(lI, {
              item: xI.item,
              amount: xI.quantity,
              tier: null !== (EI = null === (wI = uI.enchant) || void 0 === wI ? void 0 : wI.tier) && void 0 !== EI ? EI : null
            }), (0, yI.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, yI.jsx)("b", {
                children: (0, yI.jsx)(bI.c, {
                  text: uI.customTitle
                })
              }), (0, yI.jsx)(vI, {
                enchant: uI.enchant
              })]
            }), (0, yI.jsx)(EJ, {
              value: kI,
              onChange: II => {
                mI({
                  ...rI,
                  [MI]: II
                })
              },
              max: 9999999,
              step: gJ,
              label: iI("smpShop:pricePerItem")
            }), (0, yI.jsxs)(gI.u, {
              loading: pI.isPending(MI),
              onClick: () => {
                pI.act(MI, String(kI))
              },
              children: [iI("smpShop:list"), " ", (0, yI.jsx)(zI, {
                amount: kI
              })]
            })]
          }, MI)
        }))
      })
    }
    const YJ = (0, jI.memo)((function(II) {
      let {
        itemKey: JI,
        item: iI,
        quantity: pI,
        pricePerItem: rI,
        tier: EI,
        selected: gI,
        onSelect: wI
      } = II;
      return (0, yI.jsxs)(IJ, {
        className: mI()("SmpInventorySlot", {
          SmpInventorySlotOn: gI
        }),
        title: iI,
        onClick: () => {
          wI(JI)
        },
        children: [(0, yI.jsx)(lI, {
          item: iI,
          amount: pI,
          tier: EI
        }), (0, yI.jsx)(zI, {
          amount: rI
        })]
      })
    }));

    function RJ() {
      var II;
      const {
        t: JI
      } = (0, oI.D)(), iI = nJ(), rI = null === (II = iI.shopInfo[iI.categoryKey]) || void 0 === II ? void 0 : II.items, EI = eJ(rI, "sell"), gI = PJ(rI, "empty"), [wI, MI] = (0, jI.useState)(null), [uI, xI] = (0, jI.useState)({}), kI = EI.find((II => {
        let {
          key: JI
        } = II;
        return JI === wI
      }));
      return 0 === EI.length ? (0, yI.jsx)("div", {
        className: "SmpScreen",
        children: (0, yI.jsx)(iJ, {
          title: gI ? (0, yI.jsx)(bI.c, {
            text: gI.item.customTitle
          }) : JI("smpShop:nothingToSell"),
          children: gI && (0, yI.jsx)(bI.c, {
            text: gI.item.description
          })
        })
      }) : (0, yI.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, yI.jsx)("div", {
          className: "SmpInventoryGrid",
          children: EI.map((II => {
            var JI, iI;
            let {
              key: pI,
              item: rI,
              meta: mI
            } = II;
            return (0, yI.jsx)(YJ, {
              itemKey: pI,
              item: mI.item,
              quantity: mI.quantity,
              pricePerItem: mI.pricePerItem,
              tier: null !== (JI = null === (iI = rI.enchant) || void 0 === iI ? void 0 : iI.tier) && void 0 !== JI ? JI : null,
              selected: pI === wI,
              onSelect: MI
            }, pI)
          }))
        }), (0, yI.jsx)(pI.d, {
          level: 3,
          surface: "panel",
          className: mI()("SmpSellBar", {
            SmpSellBarIdle: !kI
          }),
          children: kI ? (0, yI.jsx)(QJ, {
            entry: kI,
            choice: KJ(kI.item, uI[kI.key]),
            onChoose: II => {
              xI({
                ...uI,
                [kI.key]: II
              })
            }
          }) : (0, yI.jsx)("span", {
            className: "SmpMuted",
            children: JI("smpShop:tapToSell")
          })
        })]
      })
    }

    function QJ(II) {
      var JI, iI, pI, rI;
      let {
        entry: mI,
        choice: EI,
        onChoose: wI
      } = II;
      const {
        t: MI
      } = (0, oI.D)(), uI = nJ(), {
        key: kI,
        item: eI,
        meta: PI
      } = mI, DI = HJ("dropdown" === (null === (JI = eI.userInput) || void 0 === JI ? void 0 : JI.type) ? eI.userInput.dropdownOptions : []), LI = null === EI ? 0 : -(0, xI.d)(eI, EI);
      return (0, yI.jsxs)(yI.Fragment, {
        children: [(0, yI.jsx)(lI, {
          item: PI.item,
          amount: PI.quantity,
          tier: null !== (iI = null === (pI = eI.enchant) || void 0 === pI ? void 0 : pI.tier) && void 0 !== iI ? iI : null
        }), (0, yI.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, yI.jsx)("b", {
            children: (0, yI.jsx)(bI.c, {
              text: null !== (rI = eI.customTitle) && void 0 !== rI ? rI : PI.item
            })
          }), (0, yI.jsx)(vI, {
            enchant: eI.enchant
          }), (0, yI.jsx)("small", {
            children: MI("smpShop:sellEach", {
              count: PI.quantity
            })
          })]
        }), (0, yI.jsx)(rJ, {
          options: DI.map((II => {
            let {
              label: JI,
              quantity: iI,
              isAll: pI
            } = II;
            return {
              value: JI,
              label: pI ? MI("smpShop:all", {
                count: iI
              }) : String(iI)
            }
          })),
          value: EI,
          onChange: wI,
          ariaLabel: MI("smpShop:quantity")
        }), (0, yI.jsxs)(gI.u, {
          loading: uI.isPending(kI),
          disabled: null === EI,
          onClick: () => {
            uI.act(kI, EI)
          },
          children: [MI("smpShop:sellButton"), " ", (0, yI.jsx)(zI, {
            amount: LI
          })]
        })]
      })
    }
    var UJ = iI(749),
      lJ = iI(4067),
      vJ = iI(1481),
      zJ = iI(2845),
      BJ = iI(2764),
      Ii = iI(4063);

    function Ji(II) {
      let {
        count: JI
      } = II;
      const {
        t: iI
      } = (0, oI.D)(), pI = (0, vJ.b)().userContext.getPlayerRanks().includes(UJ.g.rank), rI = (0, BJ.i)(), mI = pI ? lJ.h : lJ.f;
      return (0, yI.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [iI(JI > mI ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: JI,
          limit: mI
        }), !pI && rI && (0, yI.jsxs)(IJ, {
          className: "SmpHyperLimit",
          onClick: () => {
            (0, Ii.p)("smpListings", "hyperLimit:smpListings")
          },
          children: [(0, yI.jsx)(zJ.c, {}), " ", iI("smpShop:hyperRankUpTo", {
            count: lJ.h
          })]
        })]
      })
    }

    function ii() {
      var II;
      const {
        t: JI
      } = (0, oI.D)(), iI = nJ(), pI = null === (II = iI.shopInfo[iI.categoryKey]) || void 0 === II ? void 0 : II.items, rI = eJ(pI, "collect"), mI = eJ(pI, "myListing"), EI = (II, JI) => iI.isPending(II) || !1 === JI.canBuy;
      return (0, yI.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, yI.jsx)("h3", {
          className: "SmpSectionTitle",
          children: JI("smpShop:readyToCollect")
        }), rI.length > 0 ? (0, yI.jsx)("div", {
          className: "SmpList",
          children: rI.map((II => {
            var pI, rI;
            let {
              key: mI,
              item: wI,
              meta: MI
            } = II;
            return (0, yI.jsxs)(BI, {
              className: "SmpRow",
              children: [(0, yI.jsx)(lI, {
                item: "sold" === MI.type ? "Gold Coin" : MI.item,
                amount: "sold" === MI.type ? 0 : MI.quantity,
                tier: null !== (pI = null === (rI = wI.enchant) || void 0 === rI ? void 0 : rI.tier) && void 0 !== pI ? pI : null
              }), (0, yI.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, yI.jsx)("b", {
                  children: (0, yI.jsx)(bI.c, {
                    text: wI.customTitle
                  })
                }), (0, yI.jsx)(vI, {
                  enchant: wI.enchant
                }), (0, yI.jsx)("small", {
                  children: (0, yI.jsx)(bI.c, {
                    text: wI.description
                  })
                })]
              }), (0, yI.jsx)(gI.p, {
                loading: EI(mI, wI),
                onClick: () => {
                  iI.act(mI)
                },
                children: JI("smpShop:collect")
              })]
            }, mI)
          }))
        }) : (0, yI.jsx)(iJ, {
          title: JI("smpShop:nothingToCollect"),
          children: JI("smpShop:nothingToCollectHint")
        }), (0, yI.jsx)(Ji, {
          count: mI.length
        }), mI.length > 0 ? (0, yI.jsx)("div", {
          className: "SmpList",
          children: mI.map((II => {
            var pI, rI;
            let {
              key: mI,
              item: wI,
              meta: MI
            } = II;
            return (0, yI.jsxs)(BI, {
              className: "SmpRow",
              children: [(0, yI.jsx)(lI, {
                item: MI.item,
                amount: MI.quantity,
                tier: null !== (pI = null === (rI = wI.enchant) || void 0 === rI ? void 0 : rI.tier) && void 0 !== pI ? pI : null
              }), (0, yI.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, yI.jsx)("b", {
                  children: (0, yI.jsx)(bI.c, {
                    text: wI.customTitle
                  })
                }), (0, yI.jsx)(vI, {
                  enchant: wI.enchant
                }), (0, yI.jsx)("small", {
                  children: JI("smpShop:timeLeft", {
                    time: XJ(MI.expiresAt)
                  })
                })]
              }), (0, yI.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, yI.jsx)(zI, {
                  amount: MI.pricePerItem
                }), (0, yI.jsx)("small", {
                  children: JI("smpShop:each")
                })]
              }), (0, yI.jsx)(gI.Q, {
                loading: EI(mI, wI),
                onClick: () => {
                  iI.act(mI)
                },
                children: JI("smpShop:cancel")
              })]
            }, mI)
          }))
        }) : (0, yI.jsx)(iJ, {
          title: JI("smpShop:noActiveListings"),
          children: JI("smpShop:noActiveListingsHint")
        })]
      })
    }

    function ri(II) {
      let {
        done: JI,
        of: iI
      } = II;
      return (0, yI.jsx)("span", {
        className: "SmpProgress",
        children: (0, yI.jsx)("i", {
          style: {
            width: `${Math.min(100,JI/Math.max(1,iI)*100)}%`
          }
        })
      })
    }

    function mi(II) {
      var JI, iI, pI;
      let {
        entry: rI,
        choice: mI,
        onChoose: EI
      } = II;
      const {
        t: wI
      } = (0, oI.D)(), MI = nJ(), {
        key: uI,
        item: xI,
        meta: kI
      } = rI, eI = "dropdown" === (null === (JI = xI.userInput) || void 0 === JI ? void 0 : JI.type) ? xI.userInput.dropdownOptions : [], PI = !0 === kI.processing, DI = null !== kI.creator && (kI.owned > 0 || PI), LI = DI && kI.owned > 0 ? HJ(eI) : [], XI = null === mI ? 0 : null !== (iI = null === (pI = LI.find((II => II.label === mI))) || void 0 === pI ? void 0 : pI.quantity) && void 0 !== iI ? iI : 0;
      return (0, yI.jsxs)(BI, {
        className: "SmpRow SmpOrderRow",
        children: [(0, yI.jsx)(lI, {
          item: kI.item
        }), (0, yI.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, yI.jsx)("b", {
            children: (0, yI.jsx)(bI.c, {
              text: xI.customTitle
            })
          }), (0, yI.jsxs)("small", {
            children: [(0, yI.jsx)(zI, {
              amount: kI.pricePerItem
            }), " ", wI("smpShop:each"), " \xb7", " ", null === kI.creator ? wI("smpShop:you") : (0, yI.jsx)(bI.c, {
              text: [{
                entityName: kI.creator
              }]
            })]
          }), (0, yI.jsx)(ri, {
            done: kI.delivered,
            of: kI.wanted
          })]
        }), DI ? (0, yI.jsxs)(yI.Fragment, {
          children: [(0, yI.jsx)(rJ, {
            options: LI.map((II => {
              let {
                label: JI,
                quantity: iI,
                isAll: pI
              } = II;
              return {
                value: JI,
                label: pI ? wI("smpShop:max", {
                  count: iI
                }) : String(iI)
              }
            })),
            value: mI,
            onChange: EI,
            ariaLabel: wI("smpShop:quantity")
          }), (0, yI.jsxs)(gI.u, {
            loading: MI.isPending(uI) || PI,
            disabled: null === mI,
            onClick: () => {
              MI.act(uI, mI)
            },
            children: [wI("smpShop:deliver"), " ", (0, yI.jsx)(zI, {
              amount: XI * kI.pricePerItem
            })]
          })]
        }) : (0, yI.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === kI.creator ? wI("smpShop:yourOrder") : wI("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function Ei() {
      var II;
      const {
        t: JI
      } = (0, oI.D)(), iI = nJ(), pI = null === (II = iI.shopInfo[iI.categoryKey]) || void 0 === II ? void 0 : II.items, rI = PJ(pI, "search"), mI = PJ(pI, "creator"), EI = eJ(pI, "order"), wI = PJ(pI, "empty"), MI = AJ(rI, EI.length > 0 || null !== wI), [uI, xI] = (0, jI.useState)(!1), [kI, eI] = (0, jI.useState)({});
      return (0, yI.jsx)(GJ, {
        browser: MI,
        recentLabel: JI("smpShop:recentOrders"),
        action: (0, yI.jsx)(gI.u, {
          onClick: () => {
            xI((II => !II))
          },
          children: JI("smpShop:createOrder")
        }),
        above: uI && (0, yI.jsx)(dJ, {
          mode: "order",
          creator: mI,
          catalogue: MI.catalogue,
          names: MI.names,
          searching: MI.loading,
          prices: [],
          onPickItem: MI.searchFor,
          onClose: () => {
            xI(!1)
          }
        }),
        onBack: () => {
          xI(!1)
        },
        summary: EI.length > 0 && JI(1 === EI.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: EI.length,
          price: YI(jJ(EI, "max"))
        }),
        list: MI.loading ? (0, yI.jsx)(JJ, {}) : EI.length > 0 ? (0, yI.jsx)(CJ.b, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: DJ,
          observerUpdateDeps: [EI.length],
          children: EI.map((II => (0, yI.jsx)(mi, {
            entry: II,
            choice: KJ(II.item, kI[II.key]),
            onChoose: JI => {
              eI({
                ...kI,
                [II.key]: JI
              })
            }
          }, II.key)))
        }) : wI ? (0, yI.jsx)(pJ, {
          entry: wI
        }) : (0, yI.jsx)(JJ, {
          count: 3
        })
      })
    }

    function gi() {
      var II;
      const {
        t: JI
      } = (0, oI.D)(), iI = nJ(), pI = eJ(null === (II = iI.shopInfo[iI.categoryKey]) || void 0 === II ? void 0 : II.items, "myOrder");
      return 0 === pI.length ? (0, yI.jsx)("div", {
        className: "SmpScreen",
        children: (0, yI.jsx)(iJ, {
          title: JI("smpShop:noOrders"),
          children: JI("smpShop:noOrdersHint")
        })
      }) : (0, yI.jsx)("div", {
        className: "SmpScreen",
        children: (0, yI.jsx)("div", {
          className: "SmpList",
          children: pI.map((II => {
            let {
              key: pI,
              item: rI,
              meta: mI
            } = II;
            const EI = iI.isPending(pI) || !1 === rI.canBuy;
            return (0, yI.jsxs)(BI, {
              className: "SmpRow",
              children: [(0, yI.jsx)(lI, {
                item: mI.item,
                amount: mI.collectable
              }), (0, yI.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, yI.jsx)("b", {
                  children: (0, yI.jsx)(bI.c, {
                    text: rI.customTitle
                  })
                }), (0, yI.jsxs)("small", {
                  children: [(0, yI.jsx)(zI, {
                    amount: mI.pricePerItem
                  }), " ", JI("smpShop:each"), mI.collectable > 0 && ` \xb7 ${JI("smpShop:readyCount",{count:mI.collectable})}`]
                }), (0, yI.jsx)(ri, {
                  done: mI.delivered,
                  of: mI.wanted
                })]
              }), mI.collectable > 0 ? (0, yI.jsx)(gI.p, {
                loading: EI,
                onClick: () => {
                  iI.act(pI)
                },
                children: JI("smpShop:collectCount", {
                  count: mI.collectable
                })
              }) : (0, yI.jsx)(gI.Q, {
                loading: EI,
                onClick: () => {
                  iI.act(pI)
                },
                children: JI("smpShop:cancel")
              })]
            }, pI)
          }))
        })
      })
    }
    const wi = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      Mi = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function ui(II, JI) {
      let iI = !1;
      const pI = {};
      for (const rI in II) JI(rI, II[rI]) ? pI[rI] = II[rI] : iI = !0;
      return iI ? pI : II
    }

    function xi(II) {
      var JI, iI, rI, EI;
      const {
        show: gI,
        shopInfo: wI,
        selectedCategoryKey: MI
      } = II, {
        t: uI
      } = (0, oI.D)(), kI = null !== MI && void 0 !== MI ? MI : "", eI = kJ(wI, kI), PI = null === (JI = wI[kI]) || void 0 === JI ? void 0 : JI.items, DI = null !== eI, [LI, XI] = (0, jI.useState)({}), [HI, qI] = (0, jI.useState)([]), [ZI, KI] = (0, jI.useState)(!1), [cI, nI] = (0, jI.useState)(null), [, CI] = (0, jI.useState)(0), FI = (0, jI.useRef)(0), NI = (0, jI.useRef)({}), AI = (0, jI.useRef)({
        items: PI,
        pending: LI,
        shopInfo: wI,
        active: DI,
        show: gI,
        canAfford: II.canAfford,
        buy: II.buy
      });
      AI.current = {
        items: PI,
        pending: LI,
        shopInfo: wI,
        active: DI,
        show: gI,
        canAfford: II.canAfford,
        buy: II.buy
      };
      const VI = (0, jI.useCallback)((II => {
        FI.current++;
        const JI = FI.current;
        qI((iI => [{
          id: JI,
          text: II
        }, ...iI].slice(0, 8))), nI(JI)
      }), []);
      (0, jI.useEffect)((() => {
        if (null === cI) return;
        const II = setTimeout((() => {
          nI(null)
        }), aI.d);
        return () => {
          clearTimeout(II)
        }
      }), [cI]), (0, jI.useEffect)((() => {
        const JI = II.message;
        if (!JI) return;
        const {
          shopInfo: iI,
          active: pI,
          items: rI
        } = AI.current, mI = null !== JI.categoryKey ? null !== kJ(iI, JI.categoryKey) : pI;
        (mI || pI) && VI(JI.text), mI && XI((II => ui(II, (II => {
          var JI, iI;
          return !wi.has(null === rI || void 0 === rI || null === (JI = rI[II]) || void 0 === JI || null === (iI = JI.smp) || void 0 === iI ? void 0 : iI.kind)
        }))))
      }), [II.message, VI]), (0, jI.useEffect)((() => {
        XI((II => ui(II, ((II, JI) => yJ(null === PI || void 0 === PI ? void 0 : PI[II]) === JI.snapshot))))
      }), [wI, PI]);
      const WI = Object.keys(LI).length > 0;
      (0, jI.useEffect)((() => {
        if (!WI) return;
        const II = setInterval((() => {
          const {
            pending: II,
            items: JI,
            show: iI
          } = AI.current;
          if (!iI) return;
          CI((II => II + 1));
          const pI = Date.now(),
            rI = Object.keys(II).filter((iI => pI - II[iI].at >= 12e3 && yJ(null === JI || void 0 === JI ? void 0 : JI[iI]) === II[iI].snapshot));
          if (0 === rI.length) return;
          const mI = rI.some((iI => {
            var pI, rI;
            return "search" !== (null === JI || void 0 === JI || null === (pI = JI[iI]) || void 0 === pI || null === (rI = pI.smp) || void 0 === rI ? void 0 : rI.kind) || II[iI].resend
          }));
          for (const EI of rI) NI.current[EI] = pI;
          XI((II => ui(II, (II => !rI.includes(II))))), mI && VI(uI("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(II)
        }
      }), [WI]), (0, jI.useEffect)((() => {
        XI({})
      }), [kI]), (0, jI.useEffect)((() => {
        gI || KI(!1)
      }), [gI]);
      const GI = (0, jI.useCallback)((function(II, JI) {
          let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: pI,
            pending: rI,
            canAfford: mI,
            buy: EI
          } = AI.current, gI = null === pI || void 0 === pI ? void 0 : pI[II];
          if (!gI || II in rI || !1 === gI.canBuy) return !1;
          if (!mI(gI, (0, xI.d)(gI, JI))) return !1;
          EI(II, gI, JI);
          const wI = {
            snapshot: yJ(gI),
            at: Date.now(),
            resend: iI
          };
          return AI.current.pending = {
            ...AI.current.pending,
            [II]: wI
          }, XI((JI => ({
            ...JI,
            [II]: wI
          }))), !0
        }), []),
        fI = (0, jI.useMemo)((() => ({
          shopInfo: wI,
          categoryKey: kI,
          canAfford: II.canAfford,
          isPending: II => II in LI,
          gaveUpAt: II => {
            var JI;
            return null !== (JI = NI.current[II]) && void 0 !== JI ? JI : 0
          },
          act: GI,
          notify: VI
        })), [wI, kI, II.canAfford, LI, GI, VI]),
        sI = Math.min(...Object.values(LI).map((II => II.at))),
        tI = WI && Date.now() - sI > 1500,
        SI = HI.length > 1,
        TI = null !== (iI = null === (rI = wI[kI]) || void 0 === rI ? void 0 : rI.customTitle) && void 0 !== iI ? iI : kI,
        dI = null === (EI = wI[kI]) || void 0 === EI ? void 0 : EI.description;
      let OI = null;
      return "market" === eI ? OI = (0, yI.jsx)(aJ, {}) : "sell" === eI ? OI = (0, yI.jsx)(RJ, {}) : "collect" === eI ? OI = (0, yI.jsx)(ii, {}) : "orders" === eI ? OI = (0, yI.jsx)(Ei, {}) : "myOrders" === eI && (OI = (0, yI.jsx)(gi, {})), (0, yI.jsx)(cJ.Provider, {
        value: fI,
        children: (0, yI.jsx)("div", {
          className: "SmpShopHost",
          hidden: !DI,
          children: (0, yI.jsxs)("div", {
            className: "SmpShop",
            children: [(0, yI.jsx)("header", {
              className: "SmpHeader",
              children: (0, yI.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, yI.jsxs)("h2", {
                  children: [eI && (0, yI.jsx)(hI.d, {
                    name: Mi[eI]
                  }), uI(TI)]
                }), dI && (0, yI.jsx)("p", {
                  children: (0, yI.jsx)(bI.c, {
                    text: dI
                  })
                })]
              })
            }), (0, yI.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: gI && OI
            }), (0, yI.jsxs)("button", {
              type: "button",
              className: mI()("SmpStatus", {
                SmpStatusWaiting: WI,
                SmpStatusFresh: !WI && null !== cI,
                SmpStatusHasHistory: SI
              }),
              "aria-live": "polite",
              "aria-expanded": SI ? ZI : void 0,
              onClick: () => {
                SI && KI((II => !II))
              },
              children: [WI ? (0, yI.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, yI.jsx)(mJ, {}), uI(tI ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : HI[0] ? (0, yI.jsx)("span", {
                className: "SmpStatusText",
                children: (0, yI.jsx)(bI.c, {
                  text: HI[0].text
                })
              }, HI[0].id) : (0, yI.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: uI("smpShop:ready")
              }), SI && (0, yI.jsx)("small", {
                children: uI("smpShop:recentMessages", {
                  count: HI.length
                })
              })]
            }), ZI && SI && (0, yI.jsx)(pI.d, {
              level: 3,
              surface: "panel",
              className: "SmpStatusHistory",
              children: HI.map((II => (0, yI.jsx)("div", {
                children: (0, yI.jsx)(bI.c, {
                  text: II.text
                })
              }, II.id)))
            })]
          })
        })
      })
    }
    var ki = iI(2706),
      ei = iI(39088);
    const Pi = "\x1floadout";

    function Di(II) {
      const JI = [];
      for (const iI in II) {
        const pI = II[iI].loadout;
        pI && JI.push({
          categoryKey: iI,
          config: pI
        })
      }
      return JI.sort(((II, JI) => Li(II.config) - Li(JI.config)))
    }

    function Li(II) {
      return "gun" === II.slot ? 0 : II.tier
    }

    function Xi(II) {
      const JI = [];
      for (const iI of (0, aI.m)(II)) II[iI].loadout ? JI.includes(Pi) || JI.push(Pi) : JI.push(iI);
      return JI
    }

    function Hi(II, JI) {
      const iI = [];
      for (const pI in II) {
        const rI = II[pI].loadout;
        (null === rI || void 0 === rI ? void 0 : rI.kind) === JI && iI.push({
          key: pI,
          item: II[pI],
          meta: rI
        })
      }
      return iI.sort(((II, JI) => {
        const iI = Zi(II.meta) - Zi(JI.meta);
        return 0 !== iI ? iI : II.meta.free !== JI.meta.free ? II.meta.free ? -1 : 1 : II.key.localeCompare(JI.key)
      }))
    }
    const qi = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function Zi(II) {
      return "gun" === II.kind ? qi.indexOf(II.gunClass) : 0
    }
    const Ki = ["damage", "fireRate", "accuracy"];

    function yi(II, JI) {
      var iI, pI, rI;
      const mI = ei.d[II];
      if (!mI) return null;
      const EI = {
        ...mI,
        ...JI
      };
      return {
        damage: EI.damage * (null !== (iI = EI.shotPelletCount) && void 0 !== iI ? iI : 1),
        fireRate: ci(EI.fireRate, null !== (pI = EI.burstCount) && void 0 !== pI ? pI : 1, null !== (rI = EI.burstDelay) && void 0 !== rI ? rI : 0),
        accuracy: -(EI.altInaccuracyStanding + EI.altInaccuracyFromShot),
        clipSize: EI.clipSize
      }
    }

    function ci(II, JI, iI) {
      return 6e4 * JI / (6e4 / II + (JI - 1) * iI)
    }

    function ni(II, JI, iI, pI) {
      if ("accuracy" !== II) return iI <= 0 ? 1 : JI / iI;
      const rI = Math.sqrt(-pI) - Math.sqrt(-iI);
      return rI <= 0 ? 1 : 1 - (Math.sqrt(-JI) - Math.sqrt(-iI)) / rI * .94
    }

    function Ci(II) {
      let {
        iconName: JI
      } = II;
      return kI.gameBridge.lookup("isItemName", JI) ? (0, yI.jsx)(ZI.e, {
        itemName: JI,
        amount: 1
      }) : (0, yI.jsx)(hI.d, {
        name: JI,
        className: "2x"
      })
    }

    function Fi(II) {
      let {
        currency: JI,
        className: iI,
        iconRef: pI
      } = II;
      return (0, yI.jsx)("span", {
        ref: pI,
        className: iI,
        style: {
          color: JI.iconColour
        },
        children: (0, yI.jsx)(Ci, {
          iconName: JI.icon
        })
      })
    }
    const Ni = {
      assaultRifle: "loadoutShop:classAssaultRifle",
      battleRifle: "loadoutShop:classBattleRifle",
      smg: "loadoutShop:classSmg",
      shotgun: "loadoutShop:classShotgun",
      marksman: "loadoutShop:classMarksman",
      sniper: "loadoutShop:classSniper",
      machineGun: "loadoutShop:classMachineGun",
      pistol: "loadoutShop:classPistol",
      machinePistol: "loadoutShop:classMachinePistol"
    };

    function Ai(II) {
      let {
        entry: JI,
        stats: iI,
        bars: pI,
        compared: rI,
        buy: EI,
        canAfford: gI,
        currency: wI
      } = II;
      const {
        t: MI
      } = (0, oI.D)(), {
        meta: uI
      } = JI;
      return (0, yI.jsxs)("div", {
        className: mI()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: uI.equipped,
          LoadoutCardLocked: !uI.unlocked
        }),
        children: [!uI.unlocked && (0, yI.jsx)(hI.d, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, yI.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, yI.jsx)(ZI.e, {
            itemName: uI.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, yI.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, yI.jsx)("b", {
            children: JI.key
          }), (0, yI.jsxs)("small", {
            children: [MI(Ni[uI.gunClass]), iI && (0, yI.jsxs)(yI.Fragment, {
              children: [" \xb7 ", MI("loadoutShop:rounds", {
                count: iI.clipSize
              })]
            })]
          })]
        }), iI && pI && (0, yI.jsx)("div", {
          className: "LoadoutStats",
          children: Ki.map((II => {
            const JI = rI ? function(II, JI) {
              const iI = Math.max(Math.abs(II), Math.abs(JI), 1);
              return Math.abs(II - JI) / iI < .05 ? null : II > JI ? "better" : "worse"
            }(iI[II], rI[II]) : null;
            return (0, yI.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, yI.jsx)("span", {
                children: MI(`loadoutShop:${II}`)
              }), (0, yI.jsx)("div", {
                className: "LoadoutBar",
                children: (0, yI.jsx)("i", {
                  className: mI()({
                    LoadoutBarBetter: "better" === JI,
                    LoadoutBarWorse: "worse" === JI
                  }),
                  style: {
                    width: 100 * pI[II] + "%"
                  }
                })
              })]
            }, II)
          }))
        }), (0, yI.jsx)(bi, {
          entry: JI,
          buy: EI,
          canAfford: gI,
          currency: wI
        })]
      })
    }

    function Vi(II) {
      let {
        entry: JI,
        buy: iI,
        canAfford: pI,
        currency: rI
      } = II;
      const {
        meta: EI
      } = JI;
      return (0, yI.jsxs)("div", {
        className: mI()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: EI.equipped,
          LoadoutCardLocked: !EI.unlocked
        }),
        children: [!EI.unlocked && (0, yI.jsx)(hI.d, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, yI.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, yI.jsx)(hI.d, {
            name: EI.icon
          })
        }), (0, yI.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, yI.jsx)("b", {
            children: JI.key
          }), (0, yI.jsx)("small", {
            children: EI.description
          })]
        }), (0, yI.jsx)(bi, {
          entry: JI,
          buy: iI,
          canAfford: pI,
          currency: rI
        })]
      })
    }

    function bi(II) {
      let {
        entry: JI,
        buy: iI,
        canAfford: pI,
        currency: rI
      } = II;
      const {
        t: EI
      } = (0, oI.D)(), {
        meta: wI,
        item: MI
      } = JI, uI = () => {
        iI(JI.key, MI)
      };
      return (0, yI.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [wI.equipped && (0, yI.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, yI.jsx)(hI.d, {
            name: "check"
          }), EI("loadoutShop:equipped")]
        }), wI.unlocked && !wI.equipped && (0, yI.jsxs)(yI.Fragment, {
          children: [(0, yI.jsx)("span", {
            className: "LoadoutCardState",
            children: wI.free ? EI("loadoutShop:free") : EI("loadoutShop:owned")
          }), (0, yI.jsx)(gI.g, {
            className: "LoadoutCardButton",
            disabled: !pI,
            onClick: uI,
            children: EI("loadoutShop:equip")
          })]
        }), !wI.unlocked && (0, yI.jsxs)(yI.Fragment, {
          children: [(0, yI.jsxs)("span", {
            className: mI()("LoadoutPrice", {
              LoadoutPriceShort: !pI
            }),
            children: [rI && (0, yI.jsx)(Fi, {
              currency: rI,
              className: "LoadoutPriceIcon"
            }), MI.cost]
          }), (0, yI.jsx)(gI.p, {
            className: "LoadoutCardButton",
            disabled: !pI,
            onClick: uI,
            children: EI("loadoutShop:unlock")
          })]
        })]
      })
    }

    function Wi(II) {
      let {
        shopInfo: JI,
        selectedCategoryKey: iI,
        selectCategory: pI,
        buy: rI,
        canAfford: mI,
        currencyAmounts: EI
      } = II;
      const {
        t: gI
      } = (0, oI.D)(), wI = Di(JI), {
        loadout: MI,
        items: uI
      } = JI[iI], kI = II => mI(II, (0, xI.d)(II, null)), eI = {
        buy: (II, JI) => {
          kI(JI) && rI(II, JI)
        },
        affordable: kI,
        currencyAmounts: EI
      };
      return (0, yI.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, yI.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, yI.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, yI.jsx)("h2", {
              children: gI("loadoutShop:title")
            }), (0, yI.jsx)("p", {
              children: gI("loadoutShop:subtitle")
            })]
          }), (0, yI.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: wI.map((II => {
              var rI, mI;
              const {
                config: gI
              } = II;
              return (0, yI.jsxs)(jI.Fragment, {
                children: ["perk" === gI.slot && (0, yI.jsx)(ji, {
                  points: gI.points,
                  reached: (null !== (rI = null === EI || void 0 === EI || null === (mI = EI[gI.pointsCurrency]) || void 0 === mI ? void 0 : mI.amount) && void 0 !== rI ? rI : 0) >= gI.points
                }), (0, yI.jsx)(oi, {
                  slot: II,
                  items: JI[II.categoryKey].items,
                  selected: II.categoryKey === iI,
                  onClick: () => {
                    pI(II.categoryKey)
                  }
                })]
              }, II.categoryKey)
            }))
          }), (0, yI.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === MI || void 0 === MI ? void 0 : MI.slot) && (0, yI.jsx)(si, {
              items: uI,
              ...eI
            }), "perk" === (null === MI || void 0 === MI ? void 0 : MI.slot) && (0, yI.jsxs)(yI.Fragment, {
              children: [(0, yI.jsx)("p", {
                className: "LoadoutPickerNote",
                children: gI("loadoutShop:tierPicker", {
                  tier: MI.tier,
                  points: MI.points
                })
              }), (0, yI.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: Hi(uI, "perk").map((II => (0, yI.jsx)(Vi, {
                  entry: II,
                  buy: eI.buy,
                  canAfford: kI(II.item),
                  currency: Gi(EI, II.item)
                }, II.key)))
              })]
            })]
          })]
        })
      })
    }

    function Gi(II, JI) {
      return JI.currency ? null === II || void 0 === II ? void 0 : II[JI.currency] : void 0
    }

    function ji(II) {
      let {
        points: JI,
        reached: iI
      } = II;
      const {
        t: pI
      } = (0, oI.D)();
      return (0, yI.jsxs)("div", {
        className: mI()("LoadoutStep", {
          LoadoutStepReached: iI
        }),
        title: pI("loadoutShop:pointsTooltip", {
          points: JI
        }),
        children: [(0, yI.jsx)(hI.d, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, yI.jsxs)("span", {
          children: [iI && (0, yI.jsx)(hI.d, {
            name: "check"
          }), pI("loadoutShop:points", {
            points: JI
          })]
        })]
      })
    }

    function oi(II) {
      let {
        slot: JI,
        items: iI,
        selected: pI,
        onClick: rI
      } = II;
      const {
        t: EI
      } = (0, oI.D)(), {
        config: gI
      } = JI, wI = "gun" === gI.slot ? fi(Hi(iI, "gun")) : fi(Hi(iI, "perk")), MI = "gun" === gI.slot ? EI("loadoutShop:gun") : EI("loadoutShop:tier", {
        tier: gI.tier
      });
      return (0, yI.jsxs)("button", {
        type: "button",
        className: mI()("LoadoutSlot", {
          LoadoutSlotSelected: pI,
          LoadoutSlotEmpty: !wI
        }),
        "data-pad-tab": !0,
        "data-pad-selected": pI ? "true" : void 0,
        "aria-pressed": pI,
        onClick: rI,
        children: [(0, yI.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === wI || void 0 === wI ? void 0 : wI.meta.kind) && (0, yI.jsx)(ZI.e, {
            itemName: wI.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === wI || void 0 === wI ? void 0 : wI.meta.kind) && (0, yI.jsx)(hI.d, {
            name: wI.meta.icon
          }), !wI && (0, yI.jsx)(hI.d, {
            name: "plus"
          })]
        }), (0, yI.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, yI.jsx)("small", {
            children: MI
          }), (0, yI.jsx)("b", {
            children: wI ? wI.key : EI("gun" === gI.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function fi(II) {
      var JI;
      return null !== (JI = II.find((II => II.meta.equipped))) && void 0 !== JI ? JI : null
    }

    function si(II) {
      let {
        items: JI,
        buy: iI,
        affordable: pI,
        currencyAmounts: rI
      } = II;
      const {
        t: mI
      } = (0, oI.D)(), EI = Hi(JI, "gun"), gI = fi(EI), wI = {};
      for (const {
          meta: eI
        }
        of EI) {
        const II = ki.d.get(`${eI.gun}GunStats`),
          JI = yi(eI.gun, II);
        JI && (wI[eI.gun] = JI)
      }
      const MI = function(II) {
          const JI = {},
            iI = {};
          for (const rI of Ki) {
            JI[rI] = -1 / 0, iI[rI] = 1 / 0;
            for (const pI in II) JI[rI] = Math.max(JI[rI], II[pI][rI]), iI[rI] = Math.min(iI[rI], II[pI][rI])
          }
          const pI = {};
          for (const rI in II) {
            pI[rI] = {};
            for (const mI of Ki) pI[rI][mI] = Math.max(.06, ni(mI, II[rI][mI], JI[mI], iI[mI]))
          }
          return pI
        }(wI),
        uI = gI ? wI[gI.meta.gun] : void 0,
        [xI, kI] = mI("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, yI.jsxs)(yI.Fragment, {
        children: [gI && (0, yI.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [xI, (0, yI.jsx)("b", {
            className: "LoadoutGold",
            children: gI.key
          }), kI]
        }), (0, yI.jsx)("div", {
          className: "LoadoutGunGrid",
          children: EI.map((II => (0, yI.jsx)(Ai, {
            entry: II,
            stats: wI[II.meta.gun],
            bars: MI[II.meta.gun],
            compared: II.meta.equipped ? void 0 : uI,
            buy: iI,
            canAfford: pI(II.item),
            currency: Gi(rI, II.item)
          }, II.key)))
        })]
      })
    }
    var ti = iI(12),
      Si = iI(2421),
      Ti = iI(39095),
      di = iI(1182),
      ai = iI(6449),
      Oi = iI(39101);

    function Yi(II, JI, iI) {
      const pI = II.filter((II => II !== JI));
      return pI.splice(iI, 0, JI), pI
    }

    function Ri(II, JI) {
      return II.length === JI.length && II.every(((II, iI) => II === JI[iI]))
    }
    var Qi = iI(39109);

    function Ui(II) {
      let {
        count: JI,
        max: iI,
        canReset: rI,
        onReset: EI,
        onDone: gI
      } = II;
      const {
        t: wI
      } = (0, oI.D)(), [MI, uI] = (0, jI.useState)(!1);
      return (0, jI.useEffect)((() => {
        if (!MI) return;
        const II = window.setTimeout((() => {
          uI(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(II)
        }
      }), [MI]), (0, yI.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, yI.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: wI("bedwarsShop:editing")
        }), (0, yI.jsxs)(pI.d, {
          level: 2,
          surface: "sunken",
          as: "span",
          className: mI()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: JI >= iI
          }),
          title: wI("bedwarsShop:pinnedCount", {
            pinned: JI,
            max: iI
          }),
          children: [(0, yI.jsx)(hI.d, {
            name: "thumbs-up"
          }), JI, "/", iI]
        }), (0, yI.jsxs)(pI.d, {
          level: 3,
          surface: "raised",
          interactive: rI,
          as: "button",
          type: "button",
          className: mI()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: MI
          }),
          disabled: !rI,
          "aria-label": wI("bedwarsShop:resetQuickBuy"),
          title: wI("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            MI ? (uI(!1), EI()) : uI(!0)
          },
          children: [(0, yI.jsx)(hI.d, {
            name: "rotate-left"
          }), MI && wI("bedwarsShop:resetConfirm")]
        }), (0, yI.jsxs)(pI.d, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: gI,
          children: [(0, yI.jsx)(hI.d, {
            name: "check"
          }), wI("bedwarsShop:done")]
        })]
      })
    }
    var li = iI(2648),
      vi = iI(39116),
      zi = iI(2046);

    function Bi(II) {
      let {
        item: JI,
        state: iI,
        currency: pI
      } = II;
      const {
        t: rI
      } = (0, oI.D)();
      if ((0, Oi.v)(iI)) {
        var mI;
        const II = null === (mI = JI.bedwars) || void 0 === mI ? void 0 : mI.tiers,
          pI = void 0 !== II && II.owned >= II.total;
        return (0, yI.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, yI.jsx)(hI.d, {
            name: "done" === iI ? "check" : "xmark"
          }), pI && rI("bedwarsShop:max"), !pI && JI.buyButtonText && (0, yI.jsx)(bI.c, {
            text: JI.buyButtonText
          })]
        })
      }
      return (0, yI.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [pI && (0, yI.jsx)(Fi, {
          currency: pI,
          className: "BedwarsTilePriceIcon"
        }), (0, yI.jsx)("b", {
          children: (0, xI.d)(JI, null)
        }), "short" === iI && (0, yI.jsx)(hI.d, {
          name: "lock"
        })]
      })
    }

    function Ip(II) {
      let {
        paid: JI,
        price: iI
      } = II;
      return (0, yI.jsxs)("span", {
        className: "BedwarsTileChipIn",
        children: [(0, yI.jsx)("span", {
          className: "BedwarsTileChipInFill",
          style: {
            width: 100 * JI / iI + "%"
          }
        }), (0, yI.jsxs)("b", {
          children: [JI, "/", iI]
        })]
      })
    }

    function Jp(II) {
      var JI;
      let {
        item: iI
      } = II;
      return (0, yI.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, yI.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [iI.image && (0, yI.jsx)(cI, {
            item: iI
          }), (null !== (JI = iI.amount) && void 0 !== JI ? JI : 0) > 1 && (0, yI.jsx)("b", {
            className: "BedwarsTileAmount",
            children: iI.amount
          })]
        })
      })
    }

    function ip(II) {
      var JI, iI, rI, EI, gI, wI;
      let {
        itemKey: MI,
        keyCode: uI,
        touch: xI,
        item: kI,
        state: eI,
        currency: PI,
        waiting: DI,
        actions: LI
      } = II;
      const {
        t: XI
      } = (0, oI.D)(), HI = (0, jI.useRef)(null), qI = (0, jI.useRef)({
        itemKey: MI,
        state: eI,
        actions: LI
      });
      qI.current = {
        itemKey: MI,
        state: eI,
        actions: LI
      };
      const ZI = (0, jI.useRef)(null),
        KI = (0, jI.useRef)(0),
        cI = (0, jI.useRef)(0),
        nI = (0, jI.useRef)(null),
        CI = (0, jI.useRef)(!1),
        FI = !0 === (null === (JI = kI.bedwars) || void 0 === JI ? void 0 : JI.stackable),
        NI = null === (iI = kI.bedwars) || void 0 === iI ? void 0 : iI.board,
        AI = () => {
          var II, JI;
          window.clearTimeout(KI.current), window.clearInterval(cI.current), null === (II = nI.current) || void 0 === II || II.abort(), nI.current = null, ZI.current = null, null === (JI = HI.current) || void 0 === JI || JI.classList.remove("BedwarsTileHolding")
        };
      (0, jI.useEffect)((() => AI), []);
      const VI = (0, Oi.v)(eI);
      return (0, yI.jsxs)(pI.d, {
        as: "button",
        level: 3,
        interactive: !VI,
        ref: HI,
        type: "button",
        className: mI()("BedwarsTile", `BedwarsTile-${eI}`),
        "data-key-code": null !== uI && void 0 !== uI ? uI : void 0,
        "aria-disabled": VI || void 0,
        "data-pad-repeat": null !== (rI = (0, SI.b)(kI)) && void 0 !== rI ? rI : void 0,
        "data-pad-repeat-wait": DI || void 0,
        onPointerDown: II => {
          if (II.button > 0 || (0, tI.q)(II.nativeEvent)) return;
          AI(), CI.current = !1, ZI.current = {
            x: II.clientX,
            y: II.clientY
          };
          const JI = "mouse" !== II.pointerType;
          KI.current = window.setTimeout((() => {
            (II => {
              const JI = HI.current;
              if (!ZI.current || !JI) return;
              const iI = FI && "buy" === qI.current.state;
              if ((iI || II) && (CI.current = !0, II && qI.current.actions.showTip(qI.current.itemKey, JI), iI && qI.current.actions.attempt(qI.current.itemKey, JI, !1))) {
                JI.classList.add("BedwarsTileHolding");
                const II = new AbortController;
                window.addEventListener("pointerdown", AI, {
                  capture: !0,
                  signal: II.signal
                }), window.addEventListener("blur", AI, {
                  signal: II.signal
                }), document.addEventListener("visibilitychange", AI, {
                  signal: II.signal
                }), nI.current = II;
                let iI = 0;
                cI.current = window.setInterval((() => {
                  (++iI > 16 || !qI.current.actions.attempt(qI.current.itemKey, JI, !0)) && AI()
                }), 250)
              }
            })(JI)
          }), 380)
        },
        onPointerMove: II => {
          const JI = ZI.current;
          !JI || CI.current || (0, zi.d)(JI, II) || window.clearTimeout(KI.current)
        },
        onPointerUp: AI,
        onPointerCancel: AI,
        onPointerLeave: II => {
          AI(), "mouse" === II.pointerType && LI.showTip(null, null)
        },
        onPointerEnter: II => {
          "mouse" === II.pointerType && HI.current && LI.showTip(MI, HI.current)
        },
        onContextMenu: II => {
          II.preventDefault()
        },
        onClick: II => {
          const JI = CI.current && II.detail > 0;
          II.detail > 0 && (CI.current = !1), JI || HI.current && LI.attempt(MI, HI.current, !1)
        },
        children: [(uI || xI || kI.badge) && (0, yI.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [uI && (0, yI.jsx)(li.d, {
            keyCode: uI,
            padHidesKey: !0
          }), xI && (0, yI.jsx)(pI.d, {
            level: 2,
            surface: "raised",
            as: "span",
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: II => {
              II.stopPropagation()
            },
            onClick: II => {
              II.stopPropagation(), LI.showTip(MI, HI.current)
            },
            children: (0, yI.jsx)(hI.d, {
              name: "circle-info"
            })
          }), kI.badge && (0, yI.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, yI.jsx)(bI.c, {
              text: kI.badge.text
            })
          })]
        }), (null === (EI = kI.bedwars) || void 0 === EI ? void 0 : EI.tiers) && (0, yI.jsx)(vi.c, {
          owned: kI.bedwars.tiers.owned,
          total: kI.bedwars.tiers.total
        }), (0, yI.jsx)(Jp, {
          item: kI
        }), (0, yI.jsxs)("span", {
          className: "BedwarsTileName",
          children: [NI && XI(`bedwarsShop:${NI}`), !NI && (0, yI.jsx)(bI.c, {
            text: null !== (gI = kI.customTitle) && void 0 !== gI ? gI : MI
          })]
        }), NI && (0, yI.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, yI.jsx)(bI.c, {
            text: kI.description
          })
        }), (null === (wI = kI.bedwars) || void 0 === wI ? void 0 : wI.chipIn) && (0, yI.jsx)(Ip, {
          paid: kI.bedwars.chipIn.paid,
          price: kI.bedwars.chipIn.price
        }), (0, yI.jsx)(Bi, {
          item: kI,
          state: eI,
          currency: PI
        })]
      })
    }

    function pp(II) {
      II.animate([{
        translate: "0"
      }, {
        translate: "-6px"
      }, {
        translate: "5px"
      }, {
        translate: "-4px"
      }, {
        translate: "3px"
      }, {
        translate: "0"
      }], {
        duration: 420
      })
    }

    function rp(II) {
      var JI, iI;
      let {
        itemKey: rI,
        item: EI,
        className: gI,
        corner: wI,
        extra: MI,
        bar: uI,
        ...xI
      } = II;
      return (0, yI.jsxs)(pI.d, {
        as: "button",
        level: 3,
        type: "button",
        className: mI()("BedwarsTile", "BedwarsEditTile", gI),
        onContextMenu: II => {
          II.preventDefault()
        },
        ...xI,
        children: [(0, yI.jsx)("span", {
          className: "BedwarsTileCorner",
          children: wI
        }), MI, (null === (JI = EI.bedwars) || void 0 === JI ? void 0 : JI.tiers) && (0, yI.jsx)(vi.c, {
          owned: EI.bedwars.tiers.owned,
          total: EI.bedwars.tiers.total
        }), (0, yI.jsx)(Jp, {
          item: EI
        }), (0, yI.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, yI.jsx)(bI.c, {
            text: null !== (iI = EI.customTitle) && void 0 !== iI ? iI : rI
          })
        }), uI]
      })
    }

    function mp(II) {
      let {
        shopInfo: JI,
        categoryKey: iI,
        editable: rI,
        draft: EI,
        setDraft: gI,
        touch: wI,
        tileStateOf: MI,
        currencyOf: uI,
        keyCodes: xI
      } = II;
      const {
        t: kI
      } = (0, oI.D)(), eI = rI.maxPins, [PI, DI] = (0, jI.useState)(null), LI = null !== PI && EI.includes(PI) ? PI : null, XI = function(II) {
        const [JI, iI] = (0, jI.useState)(null), pI = (0, jI.useRef)(null), rI = (0, jI.useRef)(null), mI = (0, jI.useRef)(!1), EI = (0, jI.useRef)(II);
        return EI.current = II, (0, jI.useEffect)((() => () => {
          var II;
          null === (II = rI.current) || void 0 === II || II.abort()
        }), []), {
          dragging: JI,
          ghostRef: pI,
          onPointerDown: (II, JI) => {
            var gI;
            if (mI.current = !1, JI.button > 0 || (0, tI.q)(JI.nativeEvent)) return;
            null === (gI = rI.current) || void 0 === gI || gI.abort();
            const wI = new AbortController;
            rI.current = wI;
            const MI = {
                x: JI.clientX,
                y: JI.clientY
              },
              uI = JI.pointerId;
            let xI = !1;
            window.addEventListener("pointermove", (JI => {
              if (JI.pointerId !== uI || !xI && (0, zi.d)(MI, JI)) return;
              xI || (xI = !0, iI({
                pin: II,
                x: JI.clientX,
                y: JI.clientY
              }));
              const rI = pI.current;
              rI && (rI.style.left = `${JI.clientX}px`, rI.style.top = `${JI.clientY}px`), EI.current(II, JI.clientX, JI.clientY)
            }), {
              signal: wI.signal
            });
            const kI = II => {
              II.pointerId === uI && (wI.abort(), xI && (mI.current = !0, iI(null)))
            };
            window.addEventListener("pointerup", kI, {
              signal: wI.signal
            }), window.addEventListener("pointercancel", kI, {
              signal: wI.signal
            })
          },
          endsDrag: () => {
            const II = mI.current;
            return mI.current = !1, II
          }
        }
      }(((II, JI, iI) => {
        var pI;
        const rI = null === (pI = document.elementFromPoint(JI, iI)) || void 0 === pI ? void 0 : pI.closest("[data-qb-slot]"),
          mI = rI ? Math.min(Number(rI.dataset.qbSlot), EI.length - 1) : -1; - 1 !== mI && EI[mI] !== II && gI(Yi(EI, II, mI))
      })), HI = JI[iI].items;
      if (iI !== rI.categoryKey) return (0, yI.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, Oi.F)(HI).map((II => {
          var JI;
          const iI = HI[II],
            pI = null === (JI = iI.bedwars) || void 0 === JI ? void 0 : JI.pin,
            rI = void 0 !== pI && EI.includes(pI);
          return (0, yI.jsx)(rp, {
            itemKey: II,
            item: iI,
            className: mI()({
              BedwarsEditTilePinned: rI,
              BedwarsEditTileOff: void 0 === pI || !rI && EI.length >= eI
            }),
            "aria-disabled": void 0 === pI || void 0,
            "aria-pressed": rI,
            corner: null,
            bar: (0, yI.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, yI.jsx)(hI.d, {
                name: rI ? "check" : "plus"
              }), kI(rI ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: II => {
              const JI = void 0 === pI ? null : function(II, JI, iI) {
                return II.includes(JI) ? II.filter((II => II !== JI)) : II.length < iI ? [...II, JI] : null
              }(EI, pI, eI);
              JI ? gI(JI) : pp(II.currentTarget)
            }
          }, II)
        }))
      });
      const qI = function(II) {
          const JI = new Map;
          for (const {
              categoryKey: pI,
              tab: rI
            }
            of(0, Oi.k)(II)) {
            if (null === rI || "quickBuy" === rI) continue;
            const mI = II[pI].items;
            for (const II in mI) {
              var iI;
              const rI = null === (iI = mI[II].bedwars) || void 0 === iI ? void 0 : iI.pin;
              void 0 === rI || JI.has(rI) || JI.set(rI, {
                categoryKey: pI,
                itemKey: II
              })
            }
          }
          return JI
        }(JI),
        ZI = EI.flatMap((II => {
          const iI = qI.get(II);
          return iI ? [{
            pin: II,
            ...iI,
            item: JI[iI.categoryKey].items[iI.itemKey]
          }] : []
        })),
        KI = function(II) {
          return (0, Oi.F)(II).filter((JI => {
            var iI;
            return void 0 === (null === (iI = II[JI].bedwars) || void 0 === iI ? void 0 : iI.pin)
          }))
        }(HI),
        nI = Math.max(0, eI - ZI.length),
        CI = XI.dragging && qI.get(XI.dragging.pin),
        FI = II => {
          null !== LI && gI(Yi(EI, LI, Math.min(II, EI.length - 1))), DI(null)
        };
      return (0, yI.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [ZI.map(((II, JI) => {
          var iI, rI;
          let {
            pin: eI,
            itemKey: PI,
            item: HI
          } = II;
          const qI = wI ? null : null !== (iI = xI[JI]) && void 0 !== iI ? iI : null;
          return (0, yI.jsx)(rp, {
            itemKey: PI,
            item: HI,
            className: mI()("BedwarsEditTileMovable", `BedwarsTile-${MI(HI)}`, {
              BedwarsEditTileSelected: LI === eI,
              BedwarsEditTileDragging: (null === (rI = XI.dragging) || void 0 === rI ? void 0 : rI.pin) === eI
            }),
            "data-qb-slot": JI,
            "data-pad-key": `quickBuy-${eI}`,
            "aria-pressed": LI === eI,
            corner: (0, yI.jsxs)(yI.Fragment, {
              children: [qI && (0, yI.jsx)(li.d, {
                keyCode: qI,
                padHidesKey: !0
              }), wI && (0, yI.jsx)(hI.d, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, yI.jsx)(pI.d, {
              level: 2,
              as: "span",
              className: "BedwarsEditRemove",
              "aria-label": kI("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: II => {
                II.stopPropagation()
              },
              onClick: II => {
                II.stopPropagation(), DI(null), gI(EI.filter((II => II !== eI)))
              },
              children: (0, yI.jsx)(hI.d, {
                name: "xmark"
              })
            }),
            bar: (0, yI.jsx)(Bi, {
              item: HI,
              state: MI(HI),
              currency: uI(HI)
            }),
            onPointerDown: II => {
              XI.onPointerDown(eI, II)
            },
            onClick: () => {
              XI.endsDrag() || (null === LI || LI === eI ? DI(LI === eI ? null : eI) : FI(JI))
            }
          }, eI)
        })), KI.map(((II, JI) => {
          var iI;
          const pI = HI[II],
            rI = wI ? null : null !== (iI = xI[ZI.length + JI]) && void 0 !== iI ? iI : null;
          return (0, yI.jsx)(rp, {
            itemKey: II,
            item: pI,
            className: mI()("BedwarsEditTileLocked", `BedwarsTile-${MI(pI)}`),
            "data-qb-slot": ZI.length + JI,
            title: kI("bedwarsShop:luckyLocked"),
            corner: (0, yI.jsxs)(yI.Fragment, {
              children: [rI && (0, yI.jsx)(li.d, {
                keyCode: rI,
                padHidesKey: !0
              }), pI.badge && (0, yI.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, yI.jsx)(bI.c, {
                  text: pI.badge.text
                })
              })]
            }),
            extra: (0, yI.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, yI.jsx)(hI.d, {
                name: "lock"
              })
            }),
            bar: (0, yI.jsx)(Bi, {
              item: pI,
              state: MI(pI),
              currency: uI(pI)
            }),
            onClick: II => {
              null === LI ? pp(II.currentTarget) : FI(EI.length - 1)
            }
          }, II)
        })), Array.from({
          length: nI
        }, ((II, JI) => (0, yI.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": ZI.length + KI.length + JI,
          children: (0, yI.jsx)(hI.d, {
            name: "plus"
          })
        }, JI))), XI.dragging && CI && (0, yI.jsx)("span", {
          ref: XI.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: XI.dragging.x,
            top: XI.dragging.y
          },
          children: (0, yI.jsx)(cI, {
            item: JI[CI.categoryKey].items[CI.itemKey]
          })
        })]
      })
    }
    var Ep = iI(2710);
    const gp = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up",
        luckyBlocks: "cube",
        recycle: "recycle"
      },
      wp = new Map([
        [Ep.i, "shield-halved"],
        [Ep.j, "gavel"],
        [Ep.n, "hammer"]
      ]);

    function Mp(II) {
      let {
        tabs: JI,
        labels: iI,
        named: rI,
        selectedCategoryKey: EI,
        selectCategory: gI,
        traderDot: wI,
        disabled: MI,
        editKey: uI,
        manageLobby: xI
      } = II;
      const {
        t: kI
      } = (0, oI.D)();
      return (0, yI.jsxs)("nav", {
        className: mI()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: rI
        }),
        "data-pad-tabs": "2",
        children: [JI.map(((II, JI) => {
          var uI;
          const {
            categoryKey: xI,
            tab: kI
          } = II, eI = xI === EI, PI = iI[JI], DI = MI(II);
          return (0, yI.jsxs)(pI.d, {
            level: 3,
            surface: "raised",
            interactive: !DI,
            as: "button",
            type: "button",
            className: mI()("BedwarsShopTab", {
              BedwarsShopTabSelected: eI
            }),
            "aria-label": rI ? void 0 : PI,
            title: rI ? void 0 : PI,
            "aria-pressed": eI,
            disabled: DI,
            "data-pad-tab": !0,
            "data-pad-selected": eI ? "true" : void 0,
            "data-pad-default-focus": eI && (0, SI.f)(xI) || void 0,
            onClick: () => {
              gI(xI)
            },
            children: [(0, yI.jsx)(hI.d, {
              name: null === kI ? null !== (uI = wp.get(xI)) && void 0 !== uI ? uI : "list" : gp[kI]
            }), rI && (0, yI.jsx)("span", {
              className: "BedwarsShopTabName",
              children: PI
            }), (0, Oi.y)(kI) && !eI && wI && (0, yI.jsx)(AI.e, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, xI)
        })), uI && (0, yI.jsx)(pI.d, {
          level: 3,
          surface: "raised",
          interactive: !uI.disabled,
          as: "button",
          type: "button",
          className: mI()("BedwarsShopTab", {
            BedwarsShopTabSelected: uI.editing
          }),
          "aria-label": kI(uI.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: kI(uI.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": uI.editing,
          disabled: uI.disabled,
          onClick: uI.toggle,
          children: (0, yI.jsx)(hI.d, {
            name: uI.editing ? "check" : "pen"
          })
        }), xI && (0, yI.jsx)(pI.d, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": kI("lobbyManageEntry:manageLobby"),
          title: kI("lobbyManageEntry:manageLobby"),
          onClick: xI,
          "data-pad-destructive": !0,
          children: (0, yI.jsx)(hI.d, {
            name: "users-gear"
          })
        })]
      })
    }

    function xp(II) {
      var JI;
      const iI = function(II) {
          var JI;
          const iI = (0, Oi.k)(II).find((II => {
              let {
                tab: JI
              } = II;
              return "quickBuy" === JI
            })),
            pI = iI && (null === (JI = II[iI.categoryKey].bedwars) || void 0 === JI ? void 0 : JI.quickBuy);
          return iI && pI ? {
            categoryKey: iI.categoryKey,
            ...pI
          } : null
        }(II),
        [pI, rI] = (0, jI.useState)(null),
        mI = (0, jI.useRef)(pI);
      mI.current = pI;
      const EI = null === iI || void 0 === iI ? void 0 : iI.pins,
        gI = (0, jI.useRef)(EI);
      gI.current = EI;
      const [wI, MI] = (0, jI.useState)(null), uI = () => {
        var II;
        const JI = mI.current;
        if (!JI) return null;
        const iI = null !== (II = gI.current) && void 0 !== II ? II : JI.from;
        return Ri(JI.pins, JI.from) || Ri(JI.pins, iI) ? null : (kI.gameBridge.send("saveBedwarsQuickBuy", {
          pins: JI.pins
        }), iI)
      }, xI = () => {
        const II = uI();
        II && MI(II), rI(null)
      }, eI = null !== iI;
      (0, jI.useEffect)((() => {
        !eI && mI.current && xI()
      }), [eI]), (0, jI.useEffect)((() => () => {
        uI()
      }), []);
      const PI = null !== wI && void 0 !== EI && Ri(EI, wI);
      return wI && !PI && MI(null), {
        editable: iI,
        saving: PI,
        draft: null !== (JI = null === pI || void 0 === pI ? void 0 : pI.pins) && void 0 !== JI ? JI : null,
        setDraft: II => {
          rI((JI => JI && {
            from: JI.from,
            pins: II
          }))
        },
        start: () => {
          iI && rI({
            from: iI.pins,
            pins: [...iI.pins]
          })
        },
        finish: xI
      }
    }

    function kp(II) {
      let {
        scrollerRef: JI
      } = II;
      const iI = (0, jI.useRef)(null),
        rI = (0, jI.useRef)(null);
      (0, jI.useEffect)((() => {
        const II = JI.current,
          pI = iI.current,
          mI = rI.current;
        if (!II || !pI || !mI) return;
        const EI = () => {
          const JI = II.clientHeight / Math.max(1, II.scrollHeight);
          pI.classList.toggle("BedwarsShopScrollbarIdle", II.scrollHeight - II.clientHeight <= 1);
          const iI = Math.max(28, Math.round(pI.clientHeight * Math.min(1, JI))),
            rI = Math.max(1, II.scrollHeight - II.clientHeight);
          mI.style.height = `${iI}px`, mI.style.transform = `translateY(${Math.round((pI.clientHeight-iI)*II.scrollTop/rI)}px)`
        };
        EI(), II.addEventListener("scroll", EI, {
          passive: !0
        });
        const gI = new ResizeObserver(EI);
        return gI.observe(II), II.firstElementChild && gI.observe(II.firstElementChild), () => {
          II.removeEventListener("scroll", EI), gI.disconnect()
        }
      }), [JI]);
      return (0, yI.jsx)("div", {
        ref: iI,
        className: "BedwarsShopScrollbar",
        onPointerDown: II => {
          const iI = JI.current,
            pI = rI.current;
          if (!iI || !pI || II.target !== II.currentTarget) return;
          const mI = II.clientY < pI.getBoundingClientRect().top;
          iI.scrollBy({
            top: (mI ? -1 : 1) * iI.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, yI.jsx)(pI.d, {
          level: 2,
          surface: "control",
          ref: rI,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: II => {
            const pI = JI.current,
              mI = iI.current,
              EI = rI.current;
            if (!pI || !mI || !EI) return;
            II.preventDefault(), II.stopPropagation(), EI.setPointerCapture(II.pointerId);
            const gI = II.clientY,
              wI = pI.scrollTop,
              MI = (pI.scrollHeight - pI.clientHeight) / Math.max(1, mI.clientHeight - EI.offsetHeight),
              uI = II => {
                pI.scrollTop = wI + (II.clientY - gI) * MI
              },
              xI = () => {
                EI.removeEventListener("pointermove", uI), EI.removeEventListener("pointerup", xI), EI.removeEventListener("pointercancel", xI)
              };
            EI.addEventListener("pointermove", uI), EI.addEventListener("pointerup", xI), EI.addEventListener("pointercancel", xI)
          }
        })
      })
    }
    var ep = iI(39130),
      Pp = iI(4766),
      Dp = iI(39124);

    function Lp(II) {
      let {
        currencyAmounts: JI,
        fx: iI,
        onFxEnd: pI
      } = II;
      return (0, yI.jsx)("div", {
        className: "BedwarsShopWallet",
        children: JI && Xp(Object.keys(JI)).map((II => {
          const rI = JI[II];
          return rI.hidden ? null : (0, yI.jsx)(Hp, {
            currency: II,
            info: rI,
            fx: iI.filter((JI => JI.currency === II)),
            onFxEnd: pI
          }, II)
        }))
      })
    }

    function Xp(II) {
      const JI = II => {
        const JI = Dp.b.indexOf(II);
        return -1 === JI ? Dp.b.length : JI
      };
      return [...II].sort(((II, iI) => JI(II) - JI(iI)))
    }

    function Hp(II) {
      var JI;
      let {
        currency: iI,
        info: rI,
        fx: EI,
        onFxEnd: gI
      } = II;
      const wI = (0, jI.useRef)(null),
        MI = (0, jI.useRef)(null);
      (0, Pp.k)(iI, MI);
      const uI = (0, Pp.o)(iI, rI.amount),
        xI = null === (JI = EI.findLast((II => null === II.amount))) || void 0 === JI ? void 0 : JI.id;
      return (0, jI.useEffect)((() => {
        var II;
        void 0 !== xI && (null === (II = wI.current) || void 0 === II || II.animate([{
          scale: "1"
        }, {
          scale: "1.12"
        }, {
          scale: "1"
        }, {
          scale: "1.12"
        }, {
          scale: "1"
        }], {
          duration: 700
        }))
      }), [xI]), (0, yI.jsxs)(pI.d, {
        level: 2,
        surface: "sunken",
        as: "span",
        ref: wI,
        className: mI()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === uI
        }),
        title: iI,
        children: [(0, yI.jsx)(Fi, {
          currency: rI,
          className: "BedwarsShopChipIcon",
          iconRef: MI
        }), (0, yI.jsx)("b", {
          children: (0, ep.d)(uI, 4)
        }), EI.map((II => (0, yI.jsx)("i", {
          className: null === II.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            gI(II.id)
          },
          children: null !== II.amount && `-${II.amount}`
        }, II.id)))]
      })
    }
    const qp = ".BedwarsShopWallet, .BedwarsQuickBuyEditBar";
    var hp = iI(39133);
    const Zp = ["upgrades", "luckyUpgrades"],
      Kp = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function yp(II) {
      var JI, iI, rI;
      const {
        shopInfo: EI,
        selectedCategoryKey: gI,
        selectCategory: wI,
        canAfford: MI,
        currencyAmounts: uI,
        awaitingPurchase: kI,
        message: eI,
        renderCategoryRows: PI,
        manageLobby: DI
      } = II, {
        t: LI
      } = (0, oI.D)(), {
        isTouchScreen: XI
      } = (0, ti.o)(["isTouchScreen"]), HI = !0 === (null === (JI = (0, Qi.h)()) || void 0 === JI ? void 0 : JI.goldDot), qI = (0, jI.useContext)(Ti.d), hI = (0, di.n)(Oi.g), ZI = (0, Oi.d)(EI, hI), KI = (0, Oi.B)(EI, ZI), nI = (0, Oi.N)(EI, ZI, hI), CI = (0, jI.useRef)(null), FI = (0, jI.useRef)(null), NI = (0, jI.useRef)(null), AI = (0, jI.useRef)(0), [VI, WI] = (0, jI.useState)(null), [GI, fI] = (0, jI.useState)([]), [sI, tI] = (0, jI.useState)([]), SI = xp(EI), TI = SI.draft, dI = (0, Oi.k)(EI), aI = (0, jI.useRef)(null), OI = dI.map((II => {
        var JI;
        let {
          categoryKey: iI,
          tab: pI
        } = II;
        return LI(null === pI ? null !== (JI = EI[iI].customTitle) && void 0 !== JI ? JI : iI : `bedwarsShop:${pI}`)
      })), YI = [...OI, DI && "manageLobby", SI.editable && "editQuickBuy", TI && "editing"].join(), RI = function(II, JI) {
        const [iI, pI] = (0, jI.useState)(""), [rI, mI] = (0, jI.useState)("measureIcons"), EI = (0, jI.useRef)(0), [gI, wI] = (0, jI.useState)(""), MI = `${iI}|${JI}`, uI = (0, jI.useRef)(null);
        return (0, jI.useLayoutEffect)((() => {
          const JI = II.current;
          if (!JI) return;
          const iI = new ResizeObserver((() => {
            var II, iI;
            const rI = JI.querySelector(qp);
            pI(`${JI.offsetWidth}:${null!==(II=null===rI||void 0===rI?void 0:rI.offsetWidth)&&void 0!==II?II:0}x${null!==(iI=null===rI||void 0===rI?void 0:rI.offsetHeight)&&void 0!==iI?iI:0}`)
          }));
          return iI.observe(JI), uI.current = iI, () => {
            iI.disconnect(), uI.current = null
          }
        }), [II]), (0, jI.useLayoutEffect)((() => {
          var JI;
          const iI = uI.current,
            pI = null === (JI = II.current) || void 0 === JI ? void 0 : JI.querySelector(qp);
          if (iI && pI) return iI.observe(pI), () => {
            iI.unobserve(pI)
          }
        }), [II, JI]), (0, jI.useLayoutEffect)((() => {
          mI("measureIcons")
        }), [iI, JI]), (0, jI.useLayoutEffect)((() => {
          const JI = II.current;
          if (JI && 0 !== JI.offsetWidth)
            if ("measureIcons" === rI) EI.current = JI.offsetHeight, mI("measureNames");
            else if ("measureNames" === rI) {
            wI(MI);
            const II = JI.querySelector(".BedwarsShopTabs"),
              iI = JI.getBoundingClientRect().right - parseFloat(getComputedStyle(JI).paddingRight),
              pI = JI.scrollWidth > JI.clientWidth + 1 || null !== II && II.getBoundingClientRect().right > iI + 1;
            mI(JI.offsetHeight > EI.current || pI ? "icons" : "names")
          }
        }), [rI, iI, II, MI]), {
          named: "names" === rI || "measureNames" === rI,
          settled: ("names" === rI || "icons" === rI) && gI === MI
        }
      }(aI, YI), QI = function(II, JI, iI, pI, rI) {
        const [mI, EI] = (0, jI.useState)(""), [gI, wI] = (0, jI.useState)(!1);
        return (0, jI.useLayoutEffect)((() => {
          const JI = II.current;
          if (!JI) return;
          const iI = new ResizeObserver((() => {
            EI(`${JI.offsetWidth}x${JI.offsetHeight}`)
          }));
          return iI.observe(JI), () => {
            iI.disconnect()
          }
        }), [II]), (0, jI.useLayoutEffect)((() => {
          wI(!1)
        }), [mI, pI]), (0, jI.useLayoutEffect)((() => {
          const II = JI.current,
            pI = iI.current;
          !gI && rI && II && pI && II.offsetHeight > 0 && pI.offsetHeight > II.offsetHeight + 1 && wI(!0)
        }), [JI, iI, gI, rI, mI, pI]), gI
      }(CI, FI, NI, `${nI}|${YI}`, RI.settled), UI = null === (iI = dI.find((II => II.categoryKey === gI))) || void 0 === iI ? void 0 : iI.tab, lI = (0, Oi.s)(null !== UI && void 0 !== UI ? UI : null), vI = EI[gI].items, zI = (0, Oi.l)(vI), BI = (0, Oi.F)(vI), IJ = (0, Oi.J)(EI, gI, hI), JJ = II => MI(II, (0, xI.d)(II, null)), iJ = II => II.currency ? null === uI || void 0 === uI ? void 0 : uI[II.currency] : void 0, pJ = (0, jI.useRef)({
        props: II,
        items: vI,
        selectedTab: UI
      });
      pJ.current = {
        props: II,
        items: vI,
        selectedTab: UI
      }, (0, jI.useEffect)((() => {
        var II;
        null === (II = FI.current) || void 0 === II || II.scrollTo({
          top: 0
        }), WI(null)
      }), [gI]), (0, ai.d)((II => !XI && Kp.includes(II.code) && !II.ctrlKey && !II.altKey && !II.metaKey && !(0, Si.isTypingInInput)()), (II => {
        var JI, iI;
        (II.stopPropagation(), II.repeat) || (null === (JI = FI.current) || void 0 === JI || null === (iI = JI.querySelector(`.BedwarsTile[data-key-code="${II.code}"]`)) || void 0 === iI || iI.click())
      }));
      const rJ = II => {
          fI((JI => [...JI, II]))
        },
        mJ = {
          attempt: (II, JI, iI) => {
            const {
              props: pI,
              items: rI,
              selectedTab: mI
            } = pJ.current, EI = rI[II];
            if (!EI) return !1;
            if (iI && pI.awaitingPurchase) return !0;
            const gI = (0, xI.d)(EI, null),
              wI = (0, Oi.I)(EI, pI.canAfford(EI, gI));
            if ("buy" !== wI) return JI.animate([{
              translate: "0"
            }, {
              translate: "-6px"
            }, {
              translate: "5px"
            }, {
              translate: "-4px"
            }, {
              translate: "3px"
            }, {
              translate: "0"
            }], {
              duration: 420
            }), "short" === wI && EI.currency && rJ({
              id: AI.current++,
              currency: EI.currency,
              amount: null
            }), !1;
            pI.buy(II, EI), JI.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), EI.currency && gI > 0 && rJ({
              id: AI.current++,
              currency: EI.currency,
              amount: gI
            });
            const MI = JI.querySelector(".BedwarsTileArtBox");
            if (MI && mI && !Zp.includes(mI)) {
              const II = MI.getBoundingClientRect(),
                JI = {
                  id: AI.current++,
                  item: EI,
                  left: II.left,
                  top: II.top,
                  size: II.width,
                  drop: window.innerHeight - II.top
                };
              tI((II => [...II, JI]))
            }
            return !0
          },
          showTip: (II, JI) => {
            if (null === II || null === JI) return void WI(null);
            const iI = JI.getBoundingClientRect();
            WI({
              itemKey: II,
              left: iI.left + iI.width / 2,
              top: iI.top,
              bottom: iI.bottom
            })
          }
        },
        EJ = (II, JI, iI) => {
          var pI;
          const rI = vI[JI];
          return (0, yI.jsx)(ip, {
            itemKey: JI,
            keyCode: null !== (pI = Kp[iI]) && void 0 !== pI ? pI : null,
            touch: XI,
            item: rI,
            state: (0, Oi.I)(rI, JJ(rI)),
            currency: iJ(rI),
            waiting: kI,
            actions: mJ
          }, II)
        },
        gJ = SI.editable,
        wJ = gJ && {
          editing: null !== TI,
          disabled: SI.saving,
          toggle: () => {
            null === TI ? SI.start() : SI.finish(), wI(gJ.categoryKey)
          }
        },
        MJ = VI ? vI[VI.itemKey] : void 0;
      (0, hp.g)(void 0 !== MJ, WI);
      const uJ = {
        "--bwRows": KI,
        "--bwCols": ZI.columns,
        "--bwTileMinW": `${ZI.minTileWidth}px`,
        "--bwRepeat": "250ms"
      };
      return (0, yI.jsxs)("div", {
        ref: CI,
        className: mI()("BedwarsShopHost", {
          BedwarsShopTouch: XI,
          BedwarsShopScrolls: QI,
          BedwarsShopFullTiles: ZI.fullTiles
        }),
        style: uJ,
        children: [(0, yI.jsxs)(pI.d, {
          level: 3,
          size: "large",
          surface: "panel",
          className: mI()("BedwarsShop", {
            BedwarsShopEditing: TI
          }),
          children: [(0, yI.jsxs)("header", {
            ref: aI,
            className: "BedwarsShopHead",
            children: [(0, yI.jsx)(Mp, {
              tabs: dI,
              labels: OI,
              named: RI.named,
              selectedCategoryKey: gI,
              selectCategory: wI,
              traderDot: HI,
              disabled: II => {
                let {
                  categoryKey: JI,
                  tab: iI
                } = II;
                return null !== TI && ! function(II, JI) {
                  return "quickBuy" === II || Object.values(JI).some((II => {
                    var JI;
                    return void 0 !== (null === (JI = II.bedwars) || void 0 === JI ? void 0 : JI.pin)
                  }))
                }(iI, EI[JI].items)
              },
              editKey: wJ,
              manageLobby: DI
            }), TI && gJ && wJ && (0, yI.jsx)(Ui, {
              count: TI.length,
              max: gJ.maxPins,
              canReset: !Ri(TI, gJ.defaults),
              onReset: () => {
                SI.setDraft([...gJ.defaults])
              },
              onDone: wJ.toggle
            }), !TI && (0, yI.jsx)(Lp, {
              currencyAmounts: uI,
              fx: GI,
              onFxEnd: II => {
                fI((JI => JI.filter((JI => JI.id !== II))))
              }
            }), (0, yI.jsx)("div", {
              ref: qI,
              className: "BedwarsShopClose"
            })]
          }), (0, yI.jsxs)(pI.d, {
            level: 2,
            surface: "sunken",
            className: "BedwarsShopMain",
            style: {
              "--bwWellH": nI
            },
            children: [(0, yI.jsx)("div", {
              ref: NI,
              className: "BedwarsShopRuler",
              "aria-hidden": !0
            }), (0, yI.jsx)("div", {
              ref: FI,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              onScroll: () => {
                WI(null)
              },
              children: (0, yI.jsxs)("div", {
                className: mI()("BedwarsShopWellInner", {
                  BedwarsShopWellChipIn: (0, Oi.q)(vI)
                }),
                children: [lI && (0, yI.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: PI()
                }), zI.length > 0 && (0, yI.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": zI.length
                  },
                  children: zI.map(((II, JI) => {
                    let {
                      stat: iI,
                      itemKey: pI
                    } = II;
                    return EJ(iI, pI, JI)
                  }))
                }), TI && gJ && !lI && (0, yI.jsx)(mp, {
                  shopInfo: EI,
                  categoryKey: gI,
                  editable: gJ,
                  draft: TI,
                  setDraft: SI.setDraft,
                  touch: XI,
                  tileStateOf: II => (0, Oi.I)(II, JJ(II)),
                  currencyOf: iJ,
                  keyCodes: Kp
                }, gI), !TI && !lI && (0, yI.jsx)("div", {
                  className: mI()("BedwarsShopGrid", {
                    BedwarsShopGridTransposed: null !== IJ
                  }),
                  style: null === IJ ? void 0 : {
                    "--bwGridRows": IJ
                  },
                  children: BI.map(((II, JI) => EJ(II, II, zI.length + JI)))
                })]
              })
            }), (0, yI.jsx)(kp, {
              scrollerRef: FI
            })]
          }), eI]
        }), VI && MJ && (0, yI.jsxs)(pI.d, {
          level: 3,
          surface: "page",
          className: mI()("BedwarsShopTip", {
            BedwarsShopTipBelow: VI.top < 120
          }),
          style: {
            "--bwTipX": `${VI.left}px`,
            top: VI.top < 120 ? VI.bottom : VI.top
          },
          children: [(0, yI.jsx)("b", {
            children: (0, yI.jsx)(bI.c, {
              text: null !== (rI = MJ.customTitle) && void 0 !== rI ? rI : VI.itemKey
            })
          }), (0, yI.jsx)(bI.c, {
            text: MJ.description
          })]
        }), sI.map((II => (0, yI.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: II.left,
            top: II.top,
            width: II.size,
            height: II.size,
            "--bwDrop": `${II.drop}px`
          },
          onAnimationEnd: () => {
            tI((JI => JI.filter((JI => JI.id !== II.id))))
          },
          children: II.item.image && (0, yI.jsx)(cI, {
            item: II.item
          })
        }, II.id)))]
      })
    }

    function cp(II) {
      let {
        currency: JI,
        info: iI,
        smaller: pI,
        show: rI
      } = II;
      const EI = (0, jI.useRef)(null);
      (0, Pp.k)(JI, EI, rI);
      const gI = (0, Pp.o)(JI, iI.amount);
      return (0, yI.jsxs)("div", {
        className: mI()("ShopCurrencyDiv", {
          SmallText: pI
        }),
        children: [(0, yI.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, yI.jsx)("div", {
            ref: EI,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: iI.iconColour
            },
            children: (0, yI.jsx)(Ci, {
              iconName: iI.icon
            })
          }), "\xa0", (0, ep.d)(gI, 6)]
        }), void 0 !== iI.subtext && iI.subtext.length > 0 && (0, yI.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, yI.jsx)(bI.c, {
            text: iI.subtext
          })
        })]
      })
    }
    var np = iI(870);
    class Cp {
      constructor(II) {
        this.info = II
      }
      static fromShopInfo(II) {
        const JI = {};
        for (const iI in II) {
          const pI = !0 === II[iI].redDot && !0 !== II[iI].forceRemoveRedDot;
          JI[iI] = {
            redDot: pI,
            items: {}
          };
          for (const rI in II[iI].items) {
            const pI = II[iI].items[rI],
              mI = !0 === pI.redDot && !0 !== pI.forceRemoveRedDot;
            JI[iI].items[rI] = {
              redDot: mI
            }
          }
        }
        return new Cp(JI)
      }
      anyCategoryHasRedDots() {
        for (const II in this.info)
          if (this.categoryHasRedDot(II)) return !0;
        return !1
      }
      doesCategoryExist(II) {
        return !(0, qI.G)(this.info[II])
      }
      categoryHasRedDot(II) {
        return !0 === this.info[II].redDot
      }
      updateCategoryRedDot(II, JI) {
        this.info[II].redDot = JI
      }
      doesItemExist(II, JI) {
        return this.doesCategoryExist(II) && !(0, qI.G)(this.info[II].items[JI])
      }
      itemHasRedDot(II, JI) {
        return !0 === this.info[II].items[JI].redDot
      }
      updateItemRedDot(II, JI, iI) {
        this.info[II].items[JI].redDot = iI
      }
      shallowCopy() {
        return new Cp(this.info)
      }
    }

    function Fp(II, JI) {
      return `${II}\x1f${JI}`
    }

    function Np(II, JI, iI) {
      const pI = Cp.fromShopInfo(II);
      for (const gI in II) {
        var rI;
        if (iI.doesCategoryExist(gI)) {
          (null === (rI = JI[gI]) || void 0 === rI ? void 0 : rI.redDot) === II[gI].redDot && pI.updateCategoryRedDot(gI, iI.categoryHasRedDot(gI));
          for (const rI in II[gI].items) {
            var mI, EI;
            iI.doesItemExist(gI, rI) && ((null === (mI = JI[gI]) || void 0 === mI || null === (EI = mI.items[rI]) || void 0 === EI ? void 0 : EI.redDot) === II[gI].items[rI].redDot && pI.updateItemRedDot(gI, rI, iI.itemHasRedDot(gI, rI)))
          }
        }
      }
      return pI
    }

    function Ap(II, JI, iI, pI, rI) {
      if (null !== JI && !pI) return JI;
      if (null === iI || !II[iI] || rI && !pI) {
        const JI = (0, Oi.m)(II);
        return JI.length > 0 ? JI[0] : null
      }
      return iI
    }

    function Vp(II, JI, iI) {
      if ((0, qI.G)(II) || 0 === Object.keys(II).length) return {
        shopInfo: {},
        redDotInfo: Cp.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: pI,
        autoSelectCategory: rI
      } = function(II) {
        const JI = np.siteUsedData[np.siteUsed].adConfig.showRewardedAds,
          iI = {};
        let pI = null;
        for (const rI in II) {
          const mI = II[rI],
            EI = {};
          let gI = !1;
          for (const II in mI.items) {
            const iI = mI.items[II];
            (0, xI.j)(iI, JI) && (EI[II] = iI, gI = !0)
          }
          gI && (iI[rI] = {
            ...mI,
            items: EI
          }, !0 === mI.autoSelectCategory && (pI = rI))
        }
        return {
          shopInfo: iI,
          autoSelectCategory: pI
        }
      }(II);
      return {
        shopInfo: pI,
        redDotInfo: Np(pI, JI.shopInfo, JI.redDotInfo),
        selectedCategoryKey: Ap(pI, rI, JI.selectedCategoryKey, iI, (0, Oi.r)(pI) && !(0, Oi.r)(JI.shopInfo))
      }
    }

    function bp(II, JI, iI, pI, rI) {
      const mI = {},
        EI = (II, JI, EI, gI) => {
          var wI, MI;
          const uI = Fp(II, JI),
            kI = null !== (wI = iI[uI]) && void 0 !== wI ? wI : iI[JI];
          if (null !== (MI = gI.userInput) && void 0 !== MI && MI.type) switch (gI.userInput.type) {
            case "dropdown": {
              var eI;
              const II = !kI || !gI.userInput.dropdownOptions.some((II => (0, xI.f)(II) === kI)),
                JI = gI.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === EI || void 0 === EI || null === (eI = EI.userInput) || void 0 === eI ? void 0 : eI.type) || JSON.stringify(EI.userInput.dropdownOptions) !== JSON.stringify(gI.userInput.dropdownOptions)),
                iI = gI.userInput,
                pI = !(0, qI.G)(iI.initialValue) && iI.dropdownOptions.some((II => (0, xI.f)(II) === iI.initialValue));
              var PI;
              if (II || JI)
                if (pI) mI[uI] = null !== (PI = gI.userInput.initialValue) && void 0 !== PI ? PI : null;
                else gI.userInput.dropdownOptions.length > 0 ? mI[uI] = (0, xI.f)(gI.userInput.dropdownOptions[0]) : mI[uI] = null;
              else mI[uI] = kI;
              return
            }
            case "text":
            case "number":
              var DI, LI, XI;
              if ((null === EI || void 0 === EI ? void 0 : EI.userInput) !== gI.userInput) mI[uI] = null !== (DI = null !== (LI = gI.userInput.initialValue) && void 0 !== LI ? LI : kI) && void 0 !== DI ? DI : "";
              else mI[uI] = null !== (XI = null !== kI && void 0 !== kI ? kI : gI.userInput.initialValue) && void 0 !== XI ? XI : "";
              return;
            case "color":
              var HI, hI, ZI;
              if ((null === EI || void 0 === EI ? void 0 : EI.userInput) !== gI.userInput) mI[uI] = null !== (HI = null !== (hI = gI.userInput.initialValue) && void 0 !== hI ? hI : kI) && void 0 !== HI ? HI : "#000000";
              else mI[uI] = null !== (ZI = null !== kI && void 0 !== kI ? kI : gI.userInput.initialValue) && void 0 !== ZI ? ZI : "#000000";
              return;
            case "player": {
              const II = (0, xI.g)(pI, rI, gI.userInput);
              return void(kI && II.includes(kI) ? mI[uI] = kI : mI[uI] = II.length > 0 ? II[0] : null)
            }
          }
        };
      for (const wI in II)
        for (const iI in II[wI].items) {
          var gI;
          const pI = II[wI].items[iI];
          EI(wI, iI, null === (gI = JI[wI]) || void 0 === gI ? void 0 : gI.items[iI], pI)
        }
      return mI
    }
    const Wp = (0, jI.memo)((function(II) {
      let {
        show: JI,
        LegacySidebar: iI
      } = II;
      const {
        t: rI
      } = (0, oI.D)(), MI = (0, eI.l)("players", fp), uI = (0, eI.l)("players", sp), qI = (0, TI.b)(), [hI, ZI] = (0, jI.useState)({
        shopInfo: {},
        userInputsPerItem: {},
        redDotInfo: Cp.fromShopInfo({}),
        currencyAmounts: {},
        selectedCategoryKey: null,
        onBoughtInfo: null,
        awaitingPurchase: !1
      }), KI = (0, jI.useRef)(""), nI = (0, jI.useRef)(null), GI = (0, jI.useRef)(0), fI = (0, jI.useRef)(void 0), sI = (0, jI.useRef)(null), OI = (0, jI.useRef)(hI), YI = (0, jI.useRef)(null), RI = (0, jI.useRef)(!1), QI = hI.redDotInfo.anyCategoryHasRedDots(), [UI, lI] = (0, jI.useState)(null), vI = (0, jI.useRef)(!1);
      let zI = !1,
        BI = 0,
        IJ = 0;
      if (hI.currencyAmounts) {
        for (const II in hI.currencyAmounts) {
          var JJ;
          const JI = hI.currencyAmounts[II];
          JI.hidden || (BI++, (null === (JJ = JI.subtext) || void 0 === JJ ? void 0 : JJ.length) > 0 && IJ++)
        }
        zI = BI + IJ > 4
      }(0, jI.useEffect)((() => {
        CI.p.Mx("showShopIconRedDot", QI, !0)
      }), [QI]), (0, jI.useEffect)((() => {
        kI.gameBridge.send("setShopOpen", JI), JI || (clearTimeout(fI.current), ZI((II => II.awaitingPurchase ? {
          ...II,
          awaitingPurchase: !1
        } : II)))
      }), [JI]), (0, jI.useEffect)((() => () => {
        kI.gameBridge.send("setShopOpen", !1), clearTimeout(fI.current)
      }), []), (0, jI.useEffect)((() => {
        var II;
        OI.current = hI, (0, Qi.d)((null !== (II = YI.current) && void 0 !== II ? II : hI).shopInfo, hI.currencyAmounts)
      }), [hI]), (0, jI.useEffect)((() => {
        if (null === UI) return;
        return (0, tI.b)("pointerdown", (II => {
          const JI = II.target;
          null !== JI && void 0 !== JI && JI.closest(".ShopItem") || lI(null)
        }))
      }), [UI]);
      const iJ = II => {
          ZI((JI => ({
            ...JI,
            ...II
          })))
        },
        pJ = II => {
          var JI;
          clearTimeout(null === (JI = hI.onBoughtInfo) || void 0 === JI ? void 0 : JI.timeout);
          const iI = setTimeout((() => {
            iJ({
              onBoughtInfo: null
            })
          }), aI.d);
          KI.current = II, iJ({
            onBoughtInfo: {
              text: II,
              timeout: iI,
              categoryKey: nI.current
            }
          })
        },
        rJ = II => {
          const JI = Vp(II, hI, !0);
          return (0 === Object.keys(JI.shopInfo).length || RI.current && !(0, Oi.r)(JI.shopInfo)) && EI.b.closePage(wI.r.SHOP), {
            ...JI,
            userInputsPerItem: bp(JI.shopInfo, hI.shopInfo, hI.userInputsPerItem, MI, uI)
          }
        },
        mJ = () => {
          var II;
          return null !== (II = YI.current) && void 0 !== II ? II : hI
        },
        EJ = II => {
          const JI = mJ(),
            iI = Vp(II, JI, !1);
          YI.current = iI, (0, Qi.d)(iI.shopInfo, OI.current.currencyAmounts);
          const pI = iI.redDotInfo.anyCategoryHasRedDots();
          pI !== JI.redDotInfo.anyCategoryHasRedDots() && CI.p.Mx("showShopIconRedDot", pI, !0)
        },
        gJ = () => {
          const II = YI.current;
          null !== II && (YI.current = null, ZI((JI => {
            const iI = bp(II.shopInfo, JI.shopInfo, JI.userInputsPerItem, MI, uI);
            return {
              ...JI,
              ...II,
              userInputsPerItem: iI
            }
          })))
        },
        wJ = (II, JI, iI) => {
          const pI = hI.selectedCategoryKey,
            rI = Fp(pI, II),
            mI = null !== iI && void 0 !== iI ? iI : hI.userInputsPerItem[rI],
            EI = {
              categoryKey: pI,
              itemKey: II,
              userInput: mI
            };
          if (nI.current = pI, JI.isRewardedAd) {
            if (Date.now() - GI.current < 5e3) return;
            (0, XI.cb)((() => {
              var iI, pI, mI;
              console.log("bought rewarded ad");
              const gI = YI.current,
                wI = (null !== gI && void 0 !== gI ? gI : OI.current).shopInfo,
                MI = EI.categoryKey ? null === (iI = wI[EI.categoryKey]) || void 0 === iI ? void 0 : iI.items[II] : null;
              if (!MI || !MI.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (pI = JI.userInput) || void 0 === pI ? void 0 : pI.type) === (null === MI || void 0 === MI || null === (mI = MI.userInput) || void 0 === mI ? void 0 : mI.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: uI,
                userInputsPerItem: xI
              } = OI.current, eI = xJ.current;
              EI.userInput = (null === gI ? xI : bp(gI.shopInfo, uI, xI, eI.playerIds, eI.localPlayerId))[rI], kI.gameBridge.send("buyShopItem", EI), JI.onBoughtMessage && pJ(JI.onBoughtMessage)
            })), GI.current = Date.now()
          } else {
            kI.gameBridge.send("buyShopItem", EI), iJ({
              awaitingPurchase: !0
            }), clearTimeout(fI.current), fI.current = setTimeout((() => {
              sI.current = null, iJ({
                awaitingPurchase: !1
              })
            }), 1e3);
            const II = (0, xI.d)(JI, mI);
            if (sI.current = null, !isNaN(II) && (0, aI.i)(hI.currencyAmounts, JI.currency)) {
              0 !== II && (sI.current = {
                currency: JI.currency,
                amountBefore: hI.currencyAmounts[JI.currency].amount
              });
              const iI = {
                ...hI.currencyAmounts
              };
              iI[JI.currency].amount -= II, iJ({
                currencyAmounts: iI
              })
            }
            JI.onBoughtMessage && pJ(JI.onBoughtMessage)
          }
        },
        MJ = (II, JI) => {
          if (null === JI || !II.shopInfo[JI]) return II;
          let iI = II.redDotInfo;
          return iI.categoryHasRedDot(JI) && (iI.updateCategoryRedDot(JI, !1), iI = iI.shallowCopy()), {
            ...II,
            selectedCategoryKey: JI,
            redDotInfo: iI
          }
        },
        uJ = II => {
          gJ(), ZI((JI => MJ(JI, II)))
        };
      (0, FI.d)(SI.l, (() => {
        gJ(), ZI((II => {
          const JI = (0, SI.o)((0, Oi.m)(II.shopInfo), II.selectedCategoryKey, (JI => (0, SI.j)(II.shopInfo[JI].items)));
          return JI === II.selectedCategoryKey ? II : MJ(II, JI)
        }))
      })), (0, FI.d)("showShopFromServer", (II => {
        let {
          toggle: iI,
          mE: pI
        } = II;
        const rI = 0 !== Object.keys(mJ().shopInfo).length;
        pI && uJ(pI), !rI || iI && JI ? EI.b.closePage(wI.r.SHOP) : EI.b.openPage(wI.r.SHOP)
      })), (0, FI.d)(aI.k, (II => {
        uJ(II), EI.b.openPage(wI.r.SHOP)
      })), (0, FI.d)("closeShopOnDamaged", (() => {
        JI && EI.b.close()
      })), (0, FI.d)("overShopInfo", (II => {
        pJ(II)
      })), (0, NI.i)("currencyAmounts", (II => {
        var JI;
        const iI = sI.current;
        iI && (null === II || void 0 === II || null === (JI = II[iI.currency]) || void 0 === JI ? void 0 : JI.amount) === iI.amountBefore ? iJ({
          currencyAmounts: II
        }) : (sI.current = null, iJ({
          currencyAmounts: II,
          awaitingPurchase: !1
        }))
      })), (0, NI.i)("shopInfo", (II => {
        JI ? iJ({
          ...rJ(II),
          awaitingPurchase: !1
        }) : EJ(II)
      })), (0, jI.useLayoutEffect)((() => {
        JI && (RI.current = (0, Oi.r)(mJ().shopInfo), gJ())
      }), [JI]);
      const xJ = (0, jI.useRef)({
        playerIds: MI,
        localPlayerId: uI
      });
      (0, jI.useEffect)((() => {
        xJ.current.playerIds === MI && xJ.current.localPlayerId === uI || (xJ.current = {
          playerIds: MI,
          localPlayerId: uI
        }, JI ? ZI((II => {
          const JI = rJ(II.shopInfo);
          return {
            ...II,
            ...JI
          }
        })) : EJ(mJ().shopInfo))
      }), [MI, uI]);
      const eJ = hI.selectedCategoryKey,
        PJ = (0, BJ.i)(),
        DJ = (II, JI) => (0, aI.f)(hI.currencyAmounts, II, JI),
        LJ = (II, JI) => {
          var iI, rI, EI;
          const wI = Fp(eJ, II),
            MI = hI.shopInfo[eJ].items[II],
            uI = PJ ? MI : function(II) {
              var JI, iI, pI, rI, mI;
              const EI = II.ifHyperRankUnsold;
              if (!EI) return II;
              return {
                ...II,
                canBuy: null !== (JI = EI.canBuy) && void 0 !== JI ? JI : II.canBuy,
                buyButtonText: null !== (iI = EI.buyButtonText) && void 0 !== iI ? iI : II.buyButtonText,
                customTitle: null !== (pI = EI.customTitle) && void 0 !== pI ? pI : II.customTitle,
                description: null !== (rI = EI.description) && void 0 !== rI ? rI : II.description,
                hidden: null !== (mI = EI.hidden) && void 0 !== mI ? mI : II.hidden
              }
            }(MI);
          if (uI.hidden) return null;
          const kI = hI.userInputsPerItem[wI],
            eI = (0, xI.d)(uI, kI),
            XI = DJ(uI, eI),
            HI = uI.enchant,
            qI = HI ? (0, DI.Eb)(null !== (iI = uI.customTitle) && void 0 !== iI ? iI : II, {
              colour: DI.vb[HI.tier]
            }) : null !== (rI = uI.customTitle) && void 0 !== rI ? rI : II,
            ZI = JI => {
              const iI = null !== JI && void 0 !== JI ? JI : kI,
                pI = void 0 !== JI ? (0, xI.d)(uI, JI) : eI;
              DJ(uI, pI) && null !== iI && wJ(II, uI, JI);
              let rI = hI.redDotInfo;
              rI.itemHasRedDot(eJ, II) && (rI.updateItemRedDot(eJ, II, !1), rI = rI.shallowCopy()), iJ({
                redDotInfo: rI
              })
            };
          return uI.hyperRankOffer && !uI.userInput ? (0, yI.jsx)(WI.b, {
            title: qI,
            buttonText: uI.buyButtonText,
            onClick: () => {
              ZI()
            }
          }, wI) : (0, yI.jsxs)(pI.d, {
            level: 3,
            size: "medium",
            interactive: !uI.userInput && XI,
            className: mI()("ShopItem", {
              ShopItemNoInput: !uI.userInput,
              ShopItemNoInputCanBuy: !uI.userInput && XI,
              ShopItemNoInputSelected: uI.isSelected,
              ShopItemEnchant: !!HI
            }),
            "data-pad-focusable": !uI.userInput || void 0,
            "data-pad-unavailable": !uI.userInput && !XI || void 0,
            "data-pad-repeat": null !== (EI = (0, SI.b)(uI)) && void 0 !== EI ? EI : void 0,
            "data-pad-repeat-wait": hI.awaitingPurchase || void 0,
            onClick: () => {
              if (HI && vI.current) {
                if (UI !== wI) return void lI(wI);
                lI(null)
              }
              uI.userInput || ZI()
            },
            onPointerDown: II => {
              HI && (vI.current = (0, LI.p)(II))
            },
            onPointerEnter: II => {
              HI && !(0, LI.p)(II) && lI(wI)
            },
            onPointerLeave: II => {
              HI && !(0, LI.p)(II) && lI((II => II === wI ? null : II))
            },
            style: {
              zIndex: Object.keys(hI.shopInfo[eJ].items).length - JI
            },
            children: [hI.redDotInfo.itemHasRedDot(eJ, II) && (0, yI.jsx)(AI.e, {
              top: "-6px",
              right: "-6px"
            }), uI.badge && (0, yI.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, yI.jsx)("div", {
                className: mI()("ShopBadgeMain", uI.badge.type),
                children: (0, yI.jsx)(bI.c, {
                  text: uI.badge.text
                })
              })
            }), (0, yI.jsx)("div", {
              className: "ShopItemLeft",
              children: uI.image && (0, yI.jsx)(cI, {
                item: uI,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, yI.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, yI.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, yI.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, yI.jsx)(bI.c, {
                    text: qI
                  })
                }), (0, yI.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, yI.jsx)(bI.c, {
                    text: uI.description
                  })
                })]
              }), uI.userInput && (0, yI.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: II => {
                  II.stopPropagation()
                },
                children: [(0, yI.jsx)(jp, {
                  item: uI,
                  currInput: kI,
                  updateInput: JI => {
                    ((II, JI, iI) => {
                      const pI = Fp(II, JI),
                        rI = {
                          ...hI.userInputsPerItem
                        };
                      rI[pI] = iI, iJ({
                        userInputsPerItem: rI
                      })
                    })(eJ, II, JI)
                  },
                  onSubmit: II => {
                    ZI(II)
                  }
                }), ("dropdown" !== uI.userInput.type || !uI.userInput.autoSubmit) && (0, yI.jsx)(gI.g, {
                  className: "ItemCostButton",
                  disabled: !XI && null !== kI,
                  onClick: () => {
                    ZI()
                  },
                  children: (0, yI.jsx)(Gp, {
                    item: uI,
                    cost: eI,
                    currencyAmounts: hI.currencyAmounts
                  })
                })]
              })]
            }), !uI.userInput && (0, yI.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, yI.jsx)(Gp, {
                item: uI,
                cost: eI,
                currencyAmounts: hI.currencyAmounts
              })
            }), HI && UI === wI && (0, yI.jsxs)(pI.d, {
              level: 2,
              surface: "page",
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, yI.jsx)(bI.c, {
                text: qI
              }), (0, yI.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, yI.jsx)(bI.c, {
                  text: (0, PI.d)("", HI.enchantments, HI.enchantmentData)
                })
              })]
            })]
          }, wI)
        },
        XJ = function(II) {
          for (const JI in II)
            if (II[JI].smp) return !0;
          return !1
        }(hI.shopInfo),
        HJ = kJ(hI.shopInfo, eJ),
        qJ = function(II, JI) {
          var iI;
          return !!JI && !(null === (iI = II[JI]) || void 0 === iI || !iI.loadout)
        }(hI.shopInfo, eJ),
        hJ = () => {
          (0, dI.e)({
            page: (0, dI.b)(),
            source: "shop"
          })
        },
        ZJ = (0, Oi.r)(hI.shopInfo),
        KJ = ZJ && JI,
        yJ = () => {
          var II, iI;
          return (0, yI.jsxs)(yI.Fragment, {
            children: [(null === (II = hI.shopInfo[eJ]) || void 0 === II ? void 0 : II.description) && (0, yI.jsx)(pI.d, {
              level: 2,
              surface: "raised",
              className: "ShopCategoryDescription",
              children: (0, yI.jsx)(bI.c, {
                text: hI.shopInfo[eJ].description
              })
            }), JI && (0, yI.jsx)("div", {
              className: "ShopItems",
              "data-pad-initial-area": !0,
              children: (0, aI.m)(null === (iI = hI.shopInfo[eJ]) || void 0 === iI ? void 0 : iI.items).map(((II, JI) => LJ(II, JI)))
            })]
          })
        },
        cJ = (0, yI.jsx)("div", {
          className: mI()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== hI.onBoughtInfo
          }),
          children: (0, yI.jsx)(bI.c, {
            text: KI.current
          })
        });
      return (0, yI.jsxs)(HI.d, {
        className: mI()("Menu ShopBody", {
          ShopBodyBedwars: KJ
        }),
        show: JI,
        children: [KJ && hI.shopInfo[eJ] && (0, yI.jsx)(yp, {
          shopInfo: hI.shopInfo,
          selectedCategoryKey: eJ,
          selectCategory: uJ,
          buy: wJ,
          canAfford: DJ,
          currencyAmounts: hI.currencyAmounts,
          awaitingPurchase: hI.awaitingPurchase,
          message: cJ,
          renderCategoryRows: yJ,
          manageLobby: qI ? hJ : null
        }), 0 !== Object.keys(hI.shopInfo).length && !ZJ && (0, yI.jsxs)(yI.Fragment, {
          children: [(0, yI.jsxs)("div", {
            className: "MenuSideBar",
            children: [(() => {
              const II = II => iI ? II : rI(II),
                JI = {
                  items: Xi(hI.shopInfo).map((JI => {
                    var iI;
                    return JI === Pi ? {
                      id: JI,
                      title: II("loadoutShop:title"),
                      redDot: !1
                    } : {
                      id: JI,
                      title: II(null !== (iI = hI.shopInfo[JI].customTitle) && void 0 !== iI ? iI : JI),
                      redDot: hI.redDotInfo.categoryHasRedDot(JI)
                    }
                  })),
                  link: qI ? {
                    faIcon: "users-gear",
                    title: II("lobbyManageEntry:manageLobby"),
                    onClick: hJ
                  } : void 0,
                  selectedItemId: qJ ? Pi : eJ,
                  onClick: II => {
                    II !== Pi ? uJ(II) : qJ || uJ(Di(hI.shopInfo)[0].categoryKey)
                  },
                  padStartsOnTab: (0, SI.f)(eJ)
                };
              return iI ? (0, yI.jsx)(iI, {
                ...JI
              }) : (0, yI.jsx)(VI.d, {
                ...JI
              })
            })(), (0, yI.jsx)("div", {
              className: "MenuSideBarFooter",
              children: hI.currencyAmounts && Object.keys(hI.currencyAmounts).map((II => {
                const iI = hI.currencyAmounts[II];
                return iI.hidden ? null : (0, yI.jsx)(cp, {
                  currency: II,
                  info: iI,
                  smaller: zI,
                  show: JI
                }, II)
              }))
            })]
          }), (0, yI.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [XJ && (0, yI.jsx)(xi, {
              show: JI,
              shopInfo: hI.shopInfo,
              selectedCategoryKey: eJ,
              buy: (II, JI, iI) => {
                wJ(II, JI, iI)
              },
              canAfford: DJ,
              message: hI.onBoughtInfo
            }), qJ && JI && (0, yI.jsxs)(yI.Fragment, {
              children: [cJ, (0, yI.jsx)(Wi, {
                shopInfo: hI.shopInfo,
                selectedCategoryKey: eJ,
                selectCategory: uJ,
                buy: wJ,
                canAfford: DJ,
                currencyAmounts: hI.currencyAmounts
              })]
            }), null === HJ && !qJ && (0, yI.jsxs)(yI.Fragment, {
              children: [cJ, (0, yI.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, yI.jsx)("div", {
                  className: "ShopItemsInner",
                  children: yJ()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function Gp(II) {
      let {
        item: JI,
        cost: iI,
        currencyAmounts: pI
      } = II;
      const rI = !isNaN(iI) && 0 !== iI && (0, aI.i)(pI, JI.currency);
      let mI = null;
      return JI.buyButtonText ? mI = JI.buyButtonText : rI ? (mI = iI, JI.sell && (mI = -1 * iI), mI = mI.toString()) : 0 === iI ? mI = "Free" : JI.isRewardedAd && (mI = "Watch ad"), (0, qI.G)(mI) || " " === mI ? null : (0, yI.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [rI && (0, yI.jsx)("div", {
          style: {
            color: pI[JI.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, yI.jsx)(Ci, {
            iconName: pI[JI.currency].icon
          })
        }), (0, yI.jsx)("div", {
          className: "BuyItemCost",
          children: (0, yI.jsx)(bI.c, {
            text: mI
          })
        })]
      })
    }

    function jp(II) {
      let {
        item: JI,
        currInput: iI,
        updateInput: pI,
        onSubmit: rI
      } = II;
      const {
        t: mI
      } = (0, oI.D)(), EI = (0, jI.useRef)(null);
      if ((0, jI.useEffect)((() => {
          const II = EI.current;
          II && II.value !== iI && document.activeElement !== II && (II.value = null !== iI && void 0 !== iI ? iI : "")
        }), [iI]), !JI.userInput) return null;
      let gI = JI.userInput;
      if (uI.featureFlags.sanitizeShopInput && "text" === JI.userInput.type && (gI = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === gI.type || "number" === gI.type) {
        var wI, kI;
        console.assert(void 0 !== iI, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(JI)}`);
        const II = "text" === gI.type && gI.wordCharsOnly;
        return (0, yI.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, yI.jsx)(GI.e, {
            className: "ShopItemUserInputText",
            placeholderText: mI(gI.placeholderText),
            defaultValue: iI,
            domRef: EI,
            onValueChange: (JI, iI) => {
              !0 === II && (JI = (0, sI.Q)(JI)), EI.current.value = JI, pI(JI)
            },
            onEnter: rI,
            type: gI.type
          }, (null !== (wI = gI.initialValue) && void 0 !== wI ? wI : "") + (null !== (kI = gI.placeholderText) && void 0 !== kI ? kI : ""))
        })
      }
      if ("dropdown" === gI.type) {
        console.assert(void 0 !== iI, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(JI)}`);
        const II = gI.autoSubmit;
        return (0, yI.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, yI.jsx)(MI.e, {
            revealOnOpen: !0,
            options: gI.dropdownOptions.map((II => (0, xI.f)(II))),
            value: iI,
            onChange: JI => {
              let {
                value: iI
              } = JI;
              pI(iI), II && rI(iI)
            }
          })
        })
      }
      return "player" === gI.type ? (0, yI.jsx)(op, {
        userInput: gI,
        currInput: iI,
        updateInput: pI
      }) : "color" === gI.type ? (0, yI.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, yI.jsx)("input", {
          type: "color",
          value: iI,
          onChange: II => {
            pI(II.target.value)
          }
        })
      }) : null
    }

    function op(II) {
      let {
        userInput: JI,
        currInput: iI,
        updateInput: pI
      } = II;
      const rI = (0, eI.n)("players"),
        mI = (0, eI.n)("hiddenPlayerNames"),
        EI = (0, xI.g)(rI.ids, rI.localId, JI);
      return (0, yI.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, yI.jsx)(MI.e, {
          revealOnOpen: !0,
          options: EI.map((II => {
            const {
              name: JI
            } = rI.byId[II];
            return {
              value: II,
              label: null === JI ? "" : (0, fI.d)(JI, mI)
            }
          })),
          value: iI,
          onChange: II => {
            let {
              value: JI
            } = II;
            pI(JI)
          }
        })
      })
    }

    function fp(II) {
      let {
        ids: JI
      } = II;
      return JI
    }

    function sp(II) {
      let {
        localId: JI
      } = II;
      return JI
    }
  },
  39070: (II, JI, iI) => {
    iI.d(JI, {
      b: () => kI
    });
    var pI = iI(1639),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(2048),
      gI = iI(2046),
      wI = iI(2845),
      MI = iI(2640),
      uI = iI(1453);

    function xI(II) {
      return Array.isArray(II) ? II.map((II => "object" === typeof II && "style" in II && II.style ? {
        ...II,
        style: {
          ...II.style,
          colour: void 0,
          color: void 0
        }
      } : II)) : II
    }

    function kI(II) {
      var JI, iI;
      let {
        title: rI,
        buttonText: kI,
        onClick: eI,
        analyticsClick: PI,
        touchPressOn: DI,
        compact: LI = !1
      } = II;
      return (0, uI.jsxs)(pI.d, {
        level: 2,
        className: mI()("ShopHyperOffer", {
          Compact: LI
        }),
        "data-pad-focusable": !0,
        ...(0, EI.getAnalyticsClickAttributes)(PI),
        ...DI ? (0, gI.h)(eI, DI) : {
          onClick: eI
        },
        children: [(0, uI.jsx)(wI.c, {
          className: "ShopHyperOfferLogo"
        }), (0, uI.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, uI.jsx)(MI.c, {
            text: null !== (JI = xI(rI)) && void 0 !== JI ? JI : ""
          })
        }), !LI && void 0 !== kI && (0, uI.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, uI.jsx)(MI.c, {
            text: null !== (iI = xI(kI)) && void 0 !== iI ? iI : ""
          })
        })]
      })
    }
  },
  38687: (II, JI, iI) => {
    iI.d(JI, {
      b: () => xI,
      f: () => uI
    });
    var pI = iI(1566),
      rI = iI(114),
      mI = iI(7304),
      EI = iI(1481),
      gI = iI(2008),
      wI = iI(1908),
      MI = iI(1453);

    function uI(II) {
      return rI.featureFlags.useLogin && (null !== II.loggedInInfo || II.isLoggedIn())
    }

    function xI(II) {
      let {
        className: JI
      } = II;
      const {
        t: iI
      } = (0, pI.D)(), {
        userContext: rI
      } = (0, EI.b)();
      return uI(rI) ? (0, MI.jsxs)(gI.Q, {
        onClick: () => {
          (0, mI.g)(rI.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: rI.type
        },
        className: JI,
        children: [(0, MI.jsx)(wI.d, {
          name: "right-from-bracket"
        }), iI("auth:signOut")]
      }) : null
    }
  },
  38743: (II, JI, iI) => {
    iI.d(JI, {
      c: () => XI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(7177),
      EI = iI(1566),
      gI = iI(1908),
      wI = iI(2008),
      MI = iI(2066),
      uI = iI(1857),
      xI = iI(4541),
      kI = iI(1639),
      eI = iI(1453);
    const PI = {
      youtube: {
        icon: "youtube",
        color: "#FF0033",
        name: "YouTube"
      },
      tiktok: {
        icon: "tiktok",
        color: "#0F0F0F",
        name: "TikTok"
      },
      instagram: {
        icon: "instagram",
        color: "#E1306C",
        name: "Instagram"
      },
      twitter: {
        icon: "x-twitter",
        color: "#0F0F0F",
        name: "X"
      },
      twitch: {
        icon: "twitch",
        color: "#9146FF",
        name: "Twitch"
      }
    };

    function DI(II) {
      let {
        platform: JI
      } = II;
      const iI = "youtube" === JI;
      return (0, eI.jsxs)("span", {
        className: rI()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: iI
        }),
        children: [iI && (0, eI.jsx)(xI.d, {
          variant: "white"
        }), !iI && (0, eI.jsx)(gI.d, {
          name: PI[JI].icon,
          kit: "brands"
        })]
      })
    }

    function LI(II) {
      let {
        platform: JI,
        link: iI,
        editable: pI,
        userContext: rI,
        onLinksUpdated: xI
      } = II;
      const {
        t: LI
      } = (0, EI.D)(), XI = PI[JI];
      if (!iI && !pI) return null;

      function HI() {
        var II;
        if (!rI || !xI) return;
        uI.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: XI.name
            }
          },
          prefixText: mI.v[JI],
          placeholderText: "playBloxd",
          initialValue: null !== (II = null === iI || void 0 === iI ? void 0 : iI.handle) && void 0 !== II ? II : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: iI ? "general:remove" : void 0
        }).getResult().then((async II => {
          if ("notificationTornDown" !== II && null !== II) try {
            "submit" === II.type ? await MI.e.setSocialLink(rI, JI, II.value) : await MI.e.clearSocialLink(rI, JI), xI()
          } catch (iI) {
            console.error("Failed to update social link", iI), uI.NotificationProvider.showAlertPopup({
              title: iI.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (iI) {
        const II = `@${iI.handle}`;
        return (0, eI.jsxs)(kI.d, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": XI.color
          },
          href: iI.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, eI.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, eI.jsx)(DI, {
              platform: JI
            }), (0, eI.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, eI.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: II
              })
            })]
          }), pI && (0, eI.jsx)(kI.d, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, wI.fb)({
              stopPropagation: !0
            }),
            onClick: II => {
              II.stopPropagation(), II.preventDefault(), HI()
            },
            children: (0, eI.jsx)(gI.d, {
              name: "pen-to-square"
            })
          }), !pI && (0, eI.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, eI.jsx)(gI.d, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, eI.jsxs)(kI.d, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": XI.color
        },
        ...(0, wI.fb)(),
        onClick: () => {
          HI()
        },
        children: [(0, eI.jsx)(DI, {
          platform: JI
        }), (0, eI.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, eI.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: XI.name
          }), (0, eI.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: LI("homePage:profileSocialLinkAdd")
          })]
        }), (0, eI.jsx)(kI.d, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, eI.jsx)(gI.d, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function XI(II) {
      let {
        socialLinks: JI,
        editable: iI = !1,
        userContext: pI,
        onLinksUpdated: rI
      } = II;
      if (!iI && 0 === JI.length) return null;
      const EI = new Map(JI.map((II => [II.platform, II]))),
        gI = iI ? mI.u : JI.map((II => II.platform));
      return (0, eI.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, eI.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: gI.map((II => (0, eI.jsx)(LI, {
            platform: II,
            link: EI.get(II),
            editable: iI,
            userContext: pI,
            onLinksUpdated: rI
          }, II)))
        })
      })
    }
  },
  38723: (II, JI, iI) => {
    iI.d(JI, {
      d: () => oI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(2771),
      EI = iI(38725),
      gI = iI(66),
      wI = iI(4856),
      MI = iI(4851),
      uI = iI(749),
      xI = iI(139),
      kI = iI(468),
      eI = iI(2976),
      PI = iI(4260),
      DI = iI(1481),
      LI = iI(2243),
      XI = iI(870),
      HI = iI(1612),
      qI = iI(4286),
      hI = iI(4899),
      ZI = iI(38731),
      KI = iI(4836),
      yI = iI(4841);
    const cI = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function nI() {
      (0, eI.g)({
        titleKey: "payments:logInToManageSubscription"
      })
    }
    async function CI() {
      try {
        var II;
        const {
          offering: JI
        } = await (0, yI.getBillingClient)().getOfferings((0, PI.n)(uI.g.id).placementId);
        return null !== (II = null === JI || void 0 === JI ? void 0 : JI.packages.find(KI.isPricedPackage)) && void 0 !== II ? II : null
      } catch (JI) {
        return console.warn("Billing: loading the rank plan's price failed:", JI), null
      }
    }

    function FI(II) {
      const {
        userContext: JI
      } = (0, DI.b)(), {
        superRankInfo: iI
      } = JI, pI = (0, mI.usePurchasesAllowed)(), rI = (0, kI.Ic)(iI), eI = II && pI && (rI || JI.ranksMayChange), [PI, KI] = (0, gI.useState)(null), [FI, NI] = (0, gI.useState)(!1), [AI, VI] = (0, gI.useState)(!1), [bI, WI] = (0, gI.useState)(null);
      (0, gI.useEffect)((() => {
        if (!eI) return;
        let II = !1;
        const iI = () => {
          Promise.all([(0, yI.getBillingClient)().getSubscriptions(), CI()]).then((iI => {
            let [pI, rI] = iI;
            II || (KI({
              for: JI,
              answer: pI,
              pkg: rI
            }), NI(!1))
          }), (JI => {
            console.error("Billing: loading the player's subscriptions failed:", JI), II || NI(!0)
          }))
        };
        iI();
        const pI = LI.d.addRefetchListener("billing", iI);
        return () => {
          II = !0, pI()
        }
      }), [eI, JI]);
      const GI = eI && rI && null !== PI && PI.for === JI ? function(II, JI, iI, pI) {
        var rI;
        const {
          customerInfo: gI,
          actions: wI
        } = II, kI = uI.p[(0, uI.n)(uI.p, JI)], eI = void 0 === kI ? void 0 : (0, xI.b)(gI.entitlements, kI.entitlementId), PI = (0, ZI.c)(gI, JI, pI);
        if (void 0 === eI || null === PI) return null;
        const DI = Object.entries(gI.subscriptions).find((II => {
          let [, JI] = II;
          return JI.productId === eI.productId && JI.store === eI.store && !(0, MI.i)(JI.status)
        }));
        if (void 0 === DI) return null;
        const [LI, XI] = DI, HI = (0, mI.getBillingStore)(), qI = (null === iI || void 0 === iI ? void 0 : iI.productId) === XI.productId && XI.store === HI;
        return {
          key: LI,
          tierId: JI,
          info: XI,
          actions: null !== (rI = (0, xI.b)(wI, LI)) && void 0 !== rI ? rI : cI,
          date: PI,
          pkg: qI ? iI : null,
          storePage: (0, EI.d)(XI, HI)
        }
      }(PI.answer, iI.tier, PI.pkg, Date.now()) : null;

      function jI() {
        return !(0, mI.sessionActsForAccount)(JI) && (nI(), !0)
      }

      function oI(II) {
        II instanceof wI.b && "loginRequired" === II.code ? nI() : WI(function(II) {
          return II instanceof wI.b && "storeUnavailable" === II.code ? (console.warn("Billing: the store didn't take a subscription change:", II), "store:subscriptionStoreUnavailable") : II instanceof wI.b && "subscriptionActionUnavailable" === II.code ? (console.warn("Billing: a subscription action billing no longer offers:", II), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", II), "store:subscriptionChangeFailed")
        }(II))
      }
      return {
        subscription: GI,
        loadFailed: eI && rI && FI,
        busy: AI,
        errorKey: bI,
        change: async function(II, iI) {
          if (null === GI || AI || jI()) return;
          if (void 0 !== iI && !await iI()) return;
          VI(!0), WI(null);
          const pI = (0, yI.getBillingClient)();
          try {
            const iI = await ("cancel" === II ? pI.cancelSubscription(GI.key) : pI.resumeSubscription(GI.key));
            KI({
              for: JI,
              answer: iI,
              pkg: GI.pkg
            }), (0, hI.h)()
          } catch (rI) {
            oI(rI)
          } finally {
            VI(!1)
          }
        },
        openManagePage: async function() {
          if (null === GI || AI || jI()) return;
          const II = (0, XI.isDiscordClient)() ? null : window.open("", "_blank");
          VI(!0), WI(null);
          try {
            const JI = await (0, yI.getBillingClient)().subscriptionManagementUrl(GI.key, HI.i.get().getCurrentLanguageCode());
            null === II ? await (0, qI.h)(JI) : (II.opener = null, II.location.href = JI)
          } catch (JI) {
            null === II || void 0 === II || II.close(), oI(JI)
          } finally {
            VI(!1)
          }
        }
      }
    }
    var NI = iI(1566),
      AI = iI(1857),
      VI = iI(5112),
      bI = iI(1908),
      WI = iI(2008),
      GI = iI(1453);

    function jI(II, JI) {
      return new Date(II).toLocaleDateString(JI, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function oI(II) {
      var JI;
      let {
        showing: iI = !0,
        className: pI
      } = II;
      const {
        t: gI,
        selectedLanguage: wI
      } = (0, NI.D)(), {
        subscription: MI,
        loadFailed: uI,
        busy: xI,
        errorKey: kI,
        change: eI,
        openManagePage: DI
      } = FI(iI);
      if (uI) return (0, GI.jsx)("div", {
        className: rI()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", pI),
        children: gI("store:subscriptionLoadFailed")
      });
      if (null === MI) return null;
      const {
        date: LI,
        info: XI,
        actions: HI,
        pkg: hI,
        storePage: ZI
      } = MI, KI = LI.renews ? "store:renewsOn" : "store:endsOn", yI = jI(LI.at, (0, NI.m)(wI.code, KI)), cI = gI((0, PI.n)(MI.tierId).nameKey), nI = null !== XI.billingIssueDetectedAt, CI = null === ZI ? null : gI("store:manageInStore", {
        store: EI.h[ZI.store]
      }), oI = null !== (JI = null === ZI || void 0 === ZI ? void 0 : ZI.url) && void 0 !== JI ? JI : null;
      return (0, GI.jsxs)("div", {
        className: rI()("RankSubscriptionManage", pI),
        children: [(0, GI.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [gI(KI, {
            date: yI
          }), LI.renews && null !== hI && (0, mI.subscriptionsSold)() && (0, GI.jsxs)(GI.Fragment, {
            children: [" \xb7 ", gI("store:pricePerMonth", {
              price: (0, VI.e)(hI)
            })]
          })]
        }), nI && (0, GI.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, GI.jsx)(bI.d, {
            name: "triangle-exclamation"
          }), " ", gI("store:paymentFailing", {
            rank: cI
          })]
        }), null !== CI && null === oI && (0, GI.jsx)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: CI
        }), (0, GI.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [null !== oI && (0, GI.jsx)(WI.k, {
            onClick: () => {
              (0, qI.h)(oI).catch((() => {}))
            },
            children: CI
          }), HI.manage && (0, GI.jsx)(WI.k, {
            disabled: xI,
            onClick: () => {
              DI()
            },
            children: gI(nI ? "store:updatePayment" : "payments:manageSubscription")
          }), HI.resume && (0, GI.jsx)(WI.g, {
            loading: xI,
            onClick: () => {
              eI("resume")
            },
            children: gI("store:resumeSubscription")
          }), HI.cancel && (0, GI.jsx)(WI.Q, {
            loading: xI,
            onClick: () => {
              eI("cancel", (() => async function(II, JI, iI) {
                const pI = Date.now() >= II.info.currentPeriodEnd;
                return !0 === await AI.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: pI ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: JI
                    },
                    subtitle: {
                      rank: JI,
                      date: iI
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              }(MI, cI, jI(XI.currentPeriodEnd, (0, NI.m)(wI.code, "store:cancelKeepsUntil")))))
            },
            children: gI("store:cancelSubscription")
          })]
        }), null !== kI && (0, GI.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: gI(kI)
        })]
      })
    }
  },
  38706: (II, JI, iI) => {
    iI.d(JI, {
      c: () => HI
    });
    var pI = iI(66),
      rI = iI(1596),
      mI = iI(749),
      EI = iI(765),
      gI = iI(4816),
      wI = iI(1566),
      MI = iI(1857),
      uI = iI(4752),
      xI = iI(1488),
      kI = iI(2008),
      eI = iI(5188),
      PI = iI(1453);

    function DI(II) {
      let {
        preview: JI
      } = II;
      const {
        t: iI
      } = (0, wI.D)(), pI = (0, eI.h)(JI, "store:retiredRankRefundText"), EI = JI.premiumCurrency.toLocaleString();
      return (0, PI.jsx)(PI.Fragment, {
        children: iI("store:retiredRankRefundText", {
          time: pI,
          amount: EI,
          superFriendLimit: (0, rI.b)([mI.s.rank]),
          friendLimit: (0, rI.b)([])
        })
      })
    }

    function LI(II, JI) {
      MI.NotificationProvider.showAlertPopup({
        title: II,
        textOpts: JI,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function XI(II, JI, iI) {
      const pI = JI instanceof EI.b ? JI.errorMessageForUser : null;
      null === pI && console.error(`Retired rank refund: ${II} failed:`, JI), LI(null !== pI && void 0 !== pI ? pI : iI)
    }

    function HI(II) {
      let {
        className: JI
      } = II;
      const {
        t: iI
      } = (0, wI.D)(), [rI, mI] = (0, pI.useState)(!1);
      return (0, PI.jsx)(kI.k, {
        className: JI,
        loading: rI,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          mI(!0), async function() {
            let II;
            try {
              II = await (0, gI.j)()
            } catch (JI) {
              return void XI("loading the preview", JI, "store:rankCheckFailed")
            }
            if (!0 === await MI.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, PI.jsx)(DI, {
                  preview: II
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const II = await (0, gI.q)();
              (await xI.userContextManager.getCurrentUserContext()).setRanks(II.ranks), uI.premiumCurrencyWalletStore.refresh(), LI("store:retiredRankRefunded", {
                title: {
                  amount: II.premiumCurrency.toLocaleString()
                }
              })
            } catch (JI) {
              XI("refunding", JI, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            mI(!1)
          }))
        },
        children: iI("store:retiredRankRefund")
      })
    }
  },
  39174: (II, JI, iI) => {
    iI.d(JI, {
      c: () => iJ
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(66),
      EI = iI(5112),
      gI = iI(2123),
      wI = iI(5301),
      MI = iI(39176),
      uI = iI(2121),
      xI = iI(4268),
      kI = iI(1566),
      eI = iI(2037),
      PI = iI(5218),
      DI = iI(3174),
      LI = iI(4948),
      XI = iI(1908),
      HI = iI(2083),
      qI = iI(1639),
      hI = iI(39162),
      ZI = iI(2028),
      KI = iI(3281),
      yI = iI(2129),
      cI = iI(39196),
      nI = iI(4975),
      CI = iI(39194),
      FI = iI(1453);

    function NI(II) {
      let {
        character: JI,
        drawn: iI,
        onDrawn: pI
      } = II;
      const EI = (0, mI.useRef)(null);
      if ((0, mI.useContext)(CI.d)) return null;
      const gI = (0, cI.b)(JI);
      return (0, FI.jsx)("div", {
        className: rI()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: iI
        }),
        children: (0, FI.jsx)(nI.d, {
          ref: EI,
          framing: "store",
          turntableFromYaw: iI ? gI.yaw : null,
          loadingCover: iI,
          onReady: () => {
            var II, iI;
            null === (II = EI.current) || void 0 === II || II.setOrbit(gI), null === (iI = EI.current) || void 0 === iI || iI.setAllCosmetics(yI.d[JI].cosmetics)
          },
          onDrawn: pI
        })
      })
    }
    var AI = iI(5081),
      VI = iI(5087),
      bI = iI(5089),
      WI = iI(5231);
    const GI = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      jI = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function oI(II) {
      var JI;
      let {
        tile: iI,
        seasonPass: pI,
        canGoLive: EI,
        live: MI,
        busy: DI,
        highlight: yI,
        onLiveStart: cI,
        onLiveEnd: nI,
        onOpen: CI,
        onAct: WI,
        onNeedRecipient: oI
      } = II;
      const {
        t: fI
      } = (0, kI.D)(), {
        pack: sI,
        state: tI
      } = iI, SI = gI.d[sI], TI = (0, gI.f)(sI), dI = (0, KI.m)(sI), aI = LI.j[dI], OI = jI.has(dI), {
        tier: YI
      } = SI, RI = (0, bI.g)(sI), QI = "legendary" === YI || "mythic" === YI || "ultra" === YI, UI = (0, mI.useRef)(null);
      (0, ZI.d)(UI, "epic" === YI || QI || OI);
      const [lI, vI] = (0, mI.useState)(!1);
      return !MI && lI && vI(!1), (0, FI.jsx)(qI.d, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        ref: UI,
        className: rI()("StoreCharacterCard", GI[YI], {
          StoreCharacterCardOwned: "owned" === tI || "recipientOwns" === tI,
          StoreCharacterCardGift: (0, wI.j)(tI),
          StoreCharacterCardItem: void 0 === TI
        }),
        onPointerMove: II => {
          "mouse" !== II.pointerType || 0 === II.movementX && 0 === II.movementY || !EI || MI || void 0 === TI || cI()
        },
        onPointerLeave: nI,
        children: (0, FI.jsxs)("div", {
          className: "StoreCharacterCardClip",
          children: [(0, FI.jsx)("div", {
            className: "StoreCharacterBackdrop",
            children: aI && (0, FI.jsx)(aI, {
              simple: !0
            })
          }), QI && (0, FI.jsx)("div", {
            className: "StoreCharacterRays"
          }), (0, FI.jsxs)(HI.LinkPreserveSearch, {
            className: "StoreCharacterLink",
            to: (0, uI.d)({
              kind: "pack",
              pack: sI
            }, Date.now()),
            "data-store-item": sI,
            onClick: II => {
              (0, eI.b)(II) && (II.preventDefault(), CI())
            },
            children: [(0, FI.jsxs)("div", {
              className: "StoreCharacterStage",
              children: [(0, FI.jsx)("div", {
                className: "StoreCharacterHalo"
              }), (0, FI.jsx)("div", {
                className: rI()("StoreCharacterFigure", {
                  StoreCharacterFigureCovered: lI
                }),
                style: {
                  backgroundImage: `url(${(0,KI.t)(sI)})`
                }
              }), MI && void 0 !== TI && (0, FI.jsx)(NI, {
                character: TI,
                drawn: lI,
                onDrawn: () => {
                  vI(!0)
                }
              })]
            }), (0, FI.jsx)("div", {
              className: "StoreCharacterName",
              children: null !== (JI = SI.displayName) && void 0 !== JI ? JI : sI
            }), (0, FI.jsxs)("div", {
              className: "StoreCharacterTierLine",
              children: [(0, FI.jsx)(AI.e, {
                tier: YI
              }), RI && (0, FI.jsxs)("span", {
                className: "StoreTierLabel StoreCharacterAnimated",
                children: [(0, FI.jsx)(XI.d, {
                  name: "film"
                }), fI("packPerks:badgeAnimated")]
              }), null !== pI && (0, PI.K)(pI, sI) && (0, FI.jsx)("span", {
                className: "StoreTierLabel StoreCharacterInSeasonPass",
                children: fI("store:inBlockPass", {
                  emoji: pI.emoji
                })
              })]
            })]
          }), (0, FI.jsx)("div", {
            className: "StoreCharacterScrim"
          }), OI && (0, FI.jsx)("span", {
            className: "StoreCharacterNew",
            children: (0, FI.jsx)(hI.b, {})
          }), (0, FI.jsx)(VI.b, {
            pack: sI,
            iconOnly: !0,
            className: rI()({
              PackAnimatedBadgeBelowOwned: "owned" === tI
            })
          }), "owned" === tI && (0, FI.jsx)("span", {
            className: "StoreCharacterOwned",
            title: fI("general:owned"),
            "aria-label": fI("general:owned"),
            children: (0, FI.jsx)(XI.d, {
              name: "check"
            })
          }), (0, FI.jsx)("div", {
            className: "StoreCharacterPlate",
            children: (0, FI.jsx)(wI.g, {
              state: tI,
              item: sI,
              price: (0, xI.f)(sI),
              busy: DI,
              highlight: yI,
              onAct: WI,
              onNeedRecipient: oI
            })
          })]
        })
      })
    }

    function fI(II) {
      let {
        tiles: JI,
        busy: iI,
        highlightItem: pI,
        onOpen: rI,
        onAct: EI,
        onNeedRecipient: gI,
        livePack: wI,
        setLivePack: MI
      } = II;
      const [uI] = (0, mI.useState)(DI.k), xI = (0, WI.b)();
      return (0, FI.jsx)("div", {
        className: "StoreCharacterGrid",
        children: JI.map((II => (0, FI.jsx)(oI, {
          tile: II,
          seasonPass: xI,
          canGoLive: !uI,
          live: wI === II.pack,
          busy: iI,
          highlight: pI === II.pack,
          onLiveStart: () => {
            MI(II.pack)
          },
          onLiveEnd: () => {
            MI((JI => JI === II.pack ? null : JI))
          },
          onOpen: () => {
            rI(II.pack)
          },
          onAct: () => {
            EI(II.pack)
          },
          onNeedRecipient: gI
        }, II.pack)))
      })
    }
    const sI = ["infernalCharacter", "wildSpiritsShark", "wildSpiritsWolfKnight"],
      tI = [
        ["edgarCharacter", "bubblesCharacter", "yetiCharacter", "camillaCharacter"],
        ["astroVex", "astroNova", "astroRex", "astroZara"],
        ["wildSpiritsKitsune", "wildSpiritsBear"],
        ["winter2026Snowman", "winter2026Jolly"],
        ["y2kRoy", "y2kTilly", "y2kEla", "y2kAlice"],
        ["springDaisy", "springHarry", "springGnome", "springPoppy"],
        ["snorklesonCharacter", "robinCharacter", "sableCharacter", "ronCharacter"]
      ].flat();
    var SI = iI(853);
    const TI = new URLSearchParams(window.location.search).has("storeFeatured"),
      dI = TI || "featured" === SI.c.store_featured_v1;
    var aI = iI(4260),
      OI = iI(39209),
      YI = iI(39217),
      RI = iI(4308),
      QI = iI(2008),
      UI = iI(39225),
      lI = iI(4283),
      vI = iI(38756),
      zI = iI(4291);

    function BI() {
      (0, zI.g)(), (0, vI.e)()
    }

    function IJ() {
      const {
        t: II
      } = (0, kI.D)();
      return (0, FI.jsxs)(qI.d, {
        level: 3,
        className: "GiftCardStoreTile",
        children: [(0, FI.jsxs)("div", {
          className: "GiftCardStoreTileCard",
          "aria-hidden": !0,
          children: [(0, FI.jsx)("img", {
            className: "GiftCardStoreTileCardArt",
            src: UI.i,
            alt: "",
            draggable: !1
          }), (0, FI.jsx)(XI.d, {
            name: "gift",
            className: "GiftCardStoreTileBow"
          })]
        }), (0, FI.jsx)("div", {
          className: "GiftCardStoreTileText",
          children: II("giftCard:subline")
        }), (0, FI.jsxs)("div", {
          className: "GiftCardStoreTileButtons",
          children: [(0, FI.jsxs)(QI.p, {
            className: "GiftCardStoreTileBuy",
            onClick: lI.d,
            ariaLabel: II("giftCard:storeTileBuyLabel"),
            children: [II("general:buy"), " ", (0, FI.jsx)(XI.d, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, FI.jsx)(QI.V, {
            className: "GiftCardStoreTileRedeem",
            onClick: BI,
            children: II("giftCardRedeem:redeem")
          })]
        })]
      })
    }

    function JJ(II) {
      let {
        mountAtOnce: JI,
        children: iI
      } = II;
      const pI = (0, mI.useRef)(null),
        [rI, EI] = (0, mI.useState)(JI),
        gI = (0, OI.c)();
      return (0, mI.useLayoutEffect)((() => {
        const II = pI.current;
        II && II.getBoundingClientRect().top < II.parentElement.getBoundingClientRect().bottom && EI(!0)
      }), []), rI || gI ? (0, FI.jsx)(FI.Fragment, {
        children: iI
      }) : (0, FI.jsx)("div", {
        ref: pI
      })
    }

    function iJ(II) {
      const [JI, iI] = (0, mI.useState)(null), [pI, rI] = (0, mI.useState)(II.hidden);
      return pI !== II.hidden && (rI(II.hidden), II.hidden || iI(null)), (0, FI.jsx)(CI.d.Provider, {
        value: II.hidden,
        children: (0, FI.jsx)(pJ, {
          ...II,
          livePack: JI,
          setLivePack: iI
        })
      })
    }
    const pJ = (0, mI.memo)(rJ, ((II, JI) => JI.hidden));

    function rJ(II) {
      let {
        layout: JI,
        livePack: iI,
        setLivePack: pI,
        mountAtOnce: uI,
        bundleGift: xI,
        superRankTotalDays: eI,
        busy: PI,
        highlightItem: DI,
        onOpen: LI,
        onAct: XI,
        onNeedRecipient: HI,
        dailyDropTile: qI,
        dealBanner: hI,
        rankWearer: ZI,
        portrait: KI
      } = II;
      const {
        t: yI
      } = (0, kI.D)(), cI = (0, RI.k)(), nI = JI.packs.filter((II => void 0 === (0, gI.f)(II.pack) && !(0, gI.j)(II.pack))), CI = JI.packs.filter((II => void 0 !== (0, gI.f)(II.pack))), NI = JI.packs.filter((II => (0, gI.j)(II.pack))), {
        featured: AI,
        rest: VI
      } = dI ? function(II, JI) {
        const iI = new Map(II.map((II => [II.pack, II]))),
          pI = II => II.flatMap((II => {
            const JI = iI.get(II);
            return JI ? [JI] : []
          })),
          rI = pI(sI),
          mI = JI ? rI.slice(0, rI.length - rI.length % 2) : rI,
          EI = new Set([...sI, ...tI]),
          gI = II.filter((II => !EI.has(II.pack)));
        return {
          featured: mI,
          rest: [...rI.slice(mI.length), ...pI(tI), ...gI]
        }
      }(CI, KI) : {
        featured: [],
        rest: CI
      }, bI = AI.length > 0, WI = bI && null !== JI.superRank && "hyper" === (0, aI.q)(Date.now()).look;
      (0, mI.useEffect)((() => {
        !TI && (0, SI.h)("store_featured_v1") && (0, SI.k)("store_featured_v1")
      }), []);
      const GI = null === iI,
        jI = null !== JI.superRank && (0, FI.jsx)(MI.c, {
          state: JI.superRank.state,
          urgent: JI.superRank.urgent,
          daysLeft: JI.superRankDaysLeft,
          totalDays: eI,
          recipientHasSuperRank: JI.recipientHasSuperRank,
          wearer: ZI,
          live: GI,
          portrait: KI,
          half: WI,
          busy: PI,
          highlight: "superRank" === DI,
          onOpen: () => {
            LI("superRank")
          },
          onAct: () => {
            XI("superRank")
          },
          onNeedRecipient: HI
        });
      return (0, FI.jsxs)(FI.Fragment, {
        children: [(0, FI.jsx)(EI.b, {
          className: "StoreSuperGems",
          gift: xI,
          highlightSku: DI,
          leadingTile: qI,
          afterLeadingTile: hI
        }), jI && !WI && (0, FI.jsxs)(FI.Fragment, {
          children: [(0, FI.jsx)(YI.d, {
            title: yI("store:rank")
          }), jI]
        }), bI && (0, FI.jsxs)(FI.Fragment, {
          children: [(0, FI.jsx)(YI.d, {
            title: yI("store:featured")
          }), (0, FI.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, FI.jsxs)("div", {
              className: rI()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: WI
              }),
              style: {
                "--featuredCount": AI.length
              },
              children: [WI && jI, (0, FI.jsx)(fI, {
                tiles: AI,
                busy: PI,
                highlightItem: DI,
                onOpen: LI,
                onAct: XI,
                onNeedRecipient: HI,
                livePack: iI,
                setLivePack: pI
              })]
            })
          })]
        }), (0, FI.jsxs)(JJ, {
          mountAtOnce: uI,
          children: [nI.length > 0 && (0, FI.jsxs)(FI.Fragment, {
            children: [(0, FI.jsx)(YI.d, {
              title: yI("store:bundles")
            }), (0, FI.jsx)("div", {
              className: "StorePackGrid",
              children: nI.map((II => (0, FI.jsx)(wI.d, {
                pack: II.pack,
                state: II.state,
                busy: PI,
                onOpen: () => {
                  LI(II.pack)
                },
                onAct: () => {
                  XI(II.pack)
                },
                onNeedRecipient: HI
              }, II.pack)))
            })]
          }), (0, FI.jsxs)(JJ, {
            mountAtOnce: uI,
            children: [(0, FI.jsx)(YI.d, {
              title: yI("store:characters")
            }), (0, FI.jsx)(fI, {
              tiles: VI,
              busy: PI,
              highlightItem: DI,
              onOpen: LI,
              onAct: XI,
              onNeedRecipient: HI,
              livePack: iI,
              setLivePack: pI
            }), NI.length > 0 && (0, FI.jsxs)(FI.Fragment, {
              children: [(0, FI.jsx)(YI.d, {
                title: yI("store:premiumItems")
              }), (0, FI.jsx)(fI, {
                tiles: NI,
                busy: PI,
                highlightItem: DI,
                onOpen: LI,
                onAct: XI,
                onNeedRecipient: HI,
                livePack: iI,
                setLivePack: pI
              })]
            }), cI && (0, FI.jsxs)(FI.Fragment, {
              children: [(0, FI.jsx)(YI.d, {
                title: yI("giftCard:storeTileTitle")
              }), (0, FI.jsx)(IJ, {})]
            })]
          })]
        })]
      })
    }
  },
  39176: (II, JI, iI) => {
    iI.d(JI, {
      c: () => CI,
      d: () => cI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(1596),
      gI = iI(2135),
      wI = iI(1566),
      MI = iI(1908),
      uI = iI(1639),
      xI = iI(38737),
      kI = iI(2771),
      eI = iI(39184),
      PI = iI(5301),
      DI = iI(4260),
      LI = iI(2797),
      XI = iI(5721),
      HI = iI(5266),
      qI = iI(5375),
      hI = iI(39194),
      ZI = iI(5121),
      KI = iI(1453);

    function yI() {
      const {
        t: II
      } = (0, wI.D)();
      return (0, KI.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, KI.jsxs)("li", {
          children: [(0, KI.jsx)(MI.d, {
            name: "check"
          }), (0, KI.jsx)(PI.f, {
            text: II("store:colourfulNames")
          })]
        }), (0, KI.jsxs)("li", {
          children: [(0, KI.jsx)(MI.d, {
            name: "check"
          }), II("store:perkCapes")]
        }), (0, KI.jsxs)("li", {
          children: [(0, KI.jsx)(MI.d, {
            name: "check"
          }), II("store:perkNoAdverts")]
        }), (0, KI.jsxs)("li", {
          children: [(0, KI.jsx)(MI.d, {
            name: "check"
          }), II("store:perkFriends", {
            count: (0, EI.b)(["super"])
          })]
        })]
      })
    }

    function cI(II, JI) {
      return 1 === JI ? II("store:oneDayLeft") : II("store:daysLeft", {
        days: JI
      })
    }

    function nI(II) {
      let {
        daysLeft: JI,
        totalDays: iI,
        urgent: pI
      } = II;
      const {
        t: rI
      } = (0, wI.D)(), EI = iI > 0 ? Math.min(1, Math.max(.03, JI / iI)) : 1;
      return (0, KI.jsxs)("div", {
        className: mI()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: pI
        }),
        children: [(0, KI.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: cI(rI, JI)
        }), (0, KI.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, KI.jsx)("i", {
            style: {
              width: 100 * EI + "%"
            }
          })
        })]
      })
    }

    function CI(II) {
      var JI;
      let {
        state: iI,
        urgent: rI,
        daysLeft: EI,
        totalDays: MI,
        recipientHasSuperRank: cI,
        busy: CI,
        highlight: FI,
        onOpen: NI,
        onAct: AI,
        onNeedRecipient: VI,
        wearer: bI,
        live: WI,
        portrait: GI,
        half: jI = !1
      } = II;
      const {
        t: oI
      } = (0, wI.D)(), fI = Date.now(), sI = (0, DI.q)(fI), tI = "hyper" === sI.look, SI = tI ? void 0 : eI.h, TI = (0, PI.j)(iI), dI = (0, DI.s)(fI), {
        days: aI
      } = dI.product, OI = oI("store:recipientHasSuperRank", {
        giftDays: aI
      }), YI = null === (JI = (0, xI.c)("subscribed" === iI)) || void 0 === JI ? void 0 : JI.text, RI = tI && !TI && "subscribed" !== iI && "pending" !== iI && (0, kI.subscriptionsSold)(), [QI, UI] = (0, pI.useState)(!0), lI = (0, pI.useContext)(hI.d), vI = (0, pI.useRef)(null);
      return (0, ZI.d)(vI), (0, KI.jsx)(uI.d, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        className: mI()("StoreTile StoreSuperRankTile", {
          StoreTileGift: TI,
          StoreSuperRankTileUrgent: "recharge" === iI && rI,
          StoreSuperRankTileWithChip: cI,
          StoreSuperRankTileGiftReady: "gift" === iI,
          StoreHyperRankTile: tI,
          StoreHyperRankTileHalf: jI
        }),
        ...(0, PI.h)(oI(sI.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: SI,
        onFocus: SI,
        onClick: NI,
        children: (0, KI.jsxs)("div", {
          className: "StoreTileClip",
          children: [tI && (0, KI.jsx)(XI.b, {
            className: "StoreHyperRankTileStage",
            wearer: bI,
            active: WI && !lI,
            turnable: !0
          }), !tI && (0, KI.jsx)("div", {
            className: "StoreSuperRankArt",
            style: {
              backgroundImage: `url(${sI.artUrl})`
            }
          }), TI && (0, KI.jsx)("div", {
            className: "StoreGiftRibbon"
          }), (0, KI.jsxs)("div", {
            className: "StoreTileContent",
            children: [cI && (0, KI.jsx)("span", {
              className: "StoreChip StoreChipGift",
              title: OI,
              children: OI
            }), (0, KI.jsx)("div", {
              ref: vI,
              className: "StoreTileTitle StoreSuperRankTitle",
              children: (0, KI.jsx)(DI.g, {
                tierId: (0, LI.j)(fI).id
              })
            }), TI && (0, KI.jsx)("div", {
              className: "StoreTilePitch",
              children: oI("store:giftPitch", {
                days: aI
              })
            }), "recharge" === iI && (0, KI.jsx)(nI, {
              daysLeft: EI,
              totalDays: MI,
              urgent: rI
            }), YI && (0, KI.jsx)("div", {
              className: "StoreSuperRankMeterArea",
              children: (0, KI.jsx)("span", {
                className: "StoreSuperRankDaysLeft",
                children: YI
              })
            }), tI && (0, KI.jsx)(HI.f, {
              portrait: GI,
              summary: jI
            }), !tI && (0, KI.jsx)(yI, {}), (0, KI.jsxs)("div", {
              className: "StoreTileActions",
              children: [RI && (0, KI.jsx)(qI.d, {
                onOfferedChange: UI
              }), (0, gI.i)(dI.product.tierId, fI) && (0, KI.jsx)(PI.g, {
                state: iI,
                item: "superRank",
                price: dI.price,
                busy: CI,
                highlight: FI,
                quiet: RI && QI,
                onAct: AI,
                onNeedRecipient: VI
              }), "needsRecipient" === iI && (0, KI.jsx)("span", {
                className: "StoreTileNote StoreTileNoteGift",
                children: oI("store:pickRecipientFirst")
              }), "recharge" === iI && rI && (0, KI.jsx)("span", {
                className: "StoreTileNote StoreSuperRankEnding",
                children: 1 === EI ? oI("store:endsInOneDay") : oI("store:endsInDays", {
                  days: EI
                })
              })]
            })]
          })]
        })
      })
    }
  },
  39217: (II, JI, iI) => {
    iI.d(JI, {
      d: () => rI
    });
    var pI = iI(1453);

    function rI(II) {
      let {
        title: JI
      } = II;
      return (0, pI.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, pI.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: JI
        })
      })
    }
  },
  39257: (II, JI, iI) => {
    iI.d(JI, {
      e: () => ZI
    });
    var pI = iI(66),
      rI = iI(749),
      mI = iI(2135),
      EI = iI(1566),
      gI = iI(4286),
      wI = iI(2008),
      MI = iI(3386),
      uI = iI(5301),
      xI = iI(39176),
      kI = iI(39184),
      eI = iI(38737),
      PI = iI(2771),
      DI = iI(5375),
      LI = iI(38723),
      XI = iI(4260),
      HI = iI(2797),
      qI = iI(1453);

    function hI(II) {
      let {
        giftName: JI,
        onChooseRecipient: iI
      } = II;
      const {
        t: pI
      } = (0, EI.D)();
      return JI ? (0, qI.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: pI("store:giftFor", {
          name: JI
        }),
        children: [MI.e, " ", pI("store:giftFor", {
          name: JI
        })]
      }) : (0, qI.jsxs)("div", {
        ...(0, wI.fb)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: iI,
        children: [MI.e, " ", pI("store:chooseRecipient")]
      })
    }

    function ZI(II) {
      return (0, HI.d)(Date.now()) ? (0, qI.jsx)(yI, {
        ...II
      }) : (0, qI.jsx)(KI, {
        ...II
      })
    }

    function KI(II) {
      let {
        state: JI,
        wearer: iI,
        mode: pI,
        giftName: mI,
        busy: wI,
        highlight: MI,
        purchaseError: xI,
        onBack: PI,
        onChooseRecipient: DI,
        onAct: LI
      } = II;
      const {
        t: HI
      } = (0, EI.D)(), ZI = (0, eI.c)("gift" !== pI);
      return (0, qI.jsx)(kI.d, {
        tierId: rI.s.id,
        wearer: iI,
        onBack: PI,
        recipient: "gift" === pI && (0, qI.jsx)(hI, {
          giftName: mI,
          onChooseRecipient: DI
        }),
        cta: (0, qI.jsx)(uI.g, {
          state: JI,
          item: "superRank",
          price: (0, XI.s)(Date.now()).price,
          busy: wI,
          highlight: MI,
          onAct: LI,
          onNeedRecipient: DI
        }),
        afterCta: (0, qI.jsxs)(qI.Fragment, {
          children: [ZI && (0, qI.jsx)("span", {
            className: "StoreTileNote",
            children: ZI.text
          }), (null === ZI || void 0 === ZI ? void 0 : ZI.manageUrl) && (0, qI.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: ZI.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: II => {
              (0, gI.d)(II, ZI.manageUrl)
            },
            children: HI("payments:manageSubscription")
          }), xI && (0, qI.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: HI(xI)
          })]
        })
      })
    }

    function yI(II) {
      let {
        state: JI,
        daysLeft: iI,
        wearer: gI,
        mode: wI,
        giftName: MI,
        busy: eI,
        highlight: HI,
        purchaseError: ZI,
        onBack: KI,
        onChooseRecipient: yI,
        onAct: cI
      } = II;
      const {
        t: nI
      } = (0, EI.D)(), CI = Date.now(), FI = "gift" !== wI, NI = FI && "subscribed" === JI, AI = FI && !NI && "pending" !== JI && (0, PI.subscriptionsSold)(), [VI, bI] = (0, pI.useState)(!0);
      return (0, qI.jsx)(kI.d, {
        tierId: rI.g.id,
        wearer: gI,
        onBack: KI,
        recipient: !FI && (0, qI.jsx)(hI, {
          giftName: MI,
          onChooseRecipient: yI
        }),
        cta: (0, qI.jsxs)(qI.Fragment, {
          children: ["recharge" === JI && iI > 0 && (0, qI.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: (0, xI.d)(nI, iI)
          }), AI && (0, qI.jsx)(DI.d, {
            onOfferedChange: bI
          }), FI && (0, qI.jsx)(LI.d, {}), !NI && (0, mI.i)(rI.g.id, CI) && (0, qI.jsx)(uI.g, {
            state: JI,
            item: "superRank",
            price: (0, XI.s)(CI).price,
            busy: eI,
            highlight: HI,
            quiet: AI && VI,
            onAct: cI,
            onNeedRecipient: yI
          })]
        }),
        afterCta: ZI && (0, qI.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: nI(ZI)
        })
      })
    }
  },
  39184: (II, JI, iI) => {
    iI.d(JI, {
      d: () => KI,
      h: () => hI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(66),
      EI = iI(1566),
      gI = iI(1574),
      wI = iI(6631),
      MI = iI(2008),
      uI = iI(3028),
      xI = iI(1908),
      kI = iI(6115),
      eI = iI(4260),
      PI = iI(5721),
      DI = iI(1453);

    function LI(II) {
      let {
        wearer: JI
      } = II;
      return (0, DI.jsx)(PI.b, {
        className: "HyperRankShowcase",
        wearer: JI,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var XI = iI(5266),
      HI = iI(3302);
    const qI = iI.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function hI() {
      (0, HI.l)(qI, {
        lowPriority: !1
      })
    }

    function ZI() {
      const {
        t: II
      } = (0, EI.D)(), [JI, iI] = (0, mI.useState)("starting"), pI = (0, mI.useRef)(null), rI = (0, uI.b)(), kI = (0, mI.useRef)(null), eI = (0, mI.useCallback)((() => {
        const II = pI.current;
        null !== II.error && II.load();
        const JI = II.play();
        kI.current = JI, JI.catch((II => {
          (0, wI.b)("Failed to play Super Rank video", II), rI.current && kI.current === JI && iI("failed")
        }))
      }), [rI]);
      return (0, mI.useEffect)((() => {
        const II = pI.current;
        let JI;

        function iI() {
          clearTimeout(JI), JI = setTimeout(eI, 3e3)
        }
        return eI(), II.addEventListener("ended", iI), () => {
          clearTimeout(JI), II.removeEventListener("ended", iI)
        }
      }), [eI]), (0, DI.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, DI.jsx)("video", {
          ref: pI,
          src: `${gI.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: qI,
          muted: !0,
          playsInline: !0,
          controls: "playing" === JI,
          onPlaying: () => {
            iI("playing")
          },
          onError: () => {
            iI("failed")
          }
        }), ("failed" === JI || "loading" === JI) && (0, DI.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, DI.jsx)(MI.g, {
            ariaLabel: II("general:play"),
            loading: "loading" === JI,
            onClick: () => {
              iI("loading"), eI()
            },
            touchPressOn: "pointerup",
            children: (0, DI.jsx)(xI.d, {
              name: "play"
            })
          })
        })]
      })
    }

    function KI(II) {
      let {
        tierId: JI,
        wearer: iI,
        onBack: pI,
        cta: mI,
        recipient: gI,
        afterCta: wI
      } = II;
      const {
        t: uI
      } = (0, EI.D)(), xI = "hyper" === (0, eI.n)(JI).look;
      return (0, DI.jsxs)("div", {
        className: rI()("StoreSuperRankDetail", {
          StoreHyperRankDetail: xI
        }),
        children: [(0, DI.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, DI.jsx)(MI.e, {
            className: "StoreDetailBackButton",
            onClick: pI,
            padBack: !0,
            showPress: !0,
            children: uI("general:back")
          }), (0, DI.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, DI.jsx)(eI.g, {
              tierId: JI
            })
          }), gI]
        }), (0, DI.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [xI && (0, DI.jsx)(LI, {
            wearer: iI
          }), !xI && (0, DI.jsx)(ZI, {}), (0, DI.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [xI && (0, DI.jsx)(XI.c, {}), !xI && (0, DI.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, DI.jsx)(kI.b, {
                tierId: JI
              })
            }), (0, DI.jsxs)("div", {
              className: "StoreTileActions",
              children: [mI, wI]
            })]
          })]
        })]
      })
    }
  },
  39194: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI
    });
    const pI = (0, iI(66).createContext)(!1)
  },
  39168: (II, JI, iI) => {
    iI.d(JI, {
      b: () => kI
    });
    var pI = iI(66),
      rI = iI(7322),
      mI = iI(976),
      EI = iI(3174),
      gI = iI(4841),
      wI = iI(1928);
    const MI = 2e3,
      uI = 5e3,
      xI = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];

    function kI(II, JI) {
      const [kI] = (0, pI.useState)(EI.k), [eI, PI] = (0, pI.useState)(!1);
      kI && JI && !eI && PI(!0);
      const DI = (0, wI.D)(),
        LI = kI && eI && II && !DI;
      (0, pI.useEffect)((() => {
        if (!LI) return;
        let II = null,
          JI = null,
          pI = null;
        const EI = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, gI.getBillingClient)().purchaseUnderWay,
          wI = () => {
            var iI;
            null === (iI = pI) || void 0 === iI || iI(), pI = null, null !== II && (clearTimeout(II), II = null), null !== JI && (clearTimeout(JI), JI = null)
          },
          kI = () => {
            (0, rI.k)(!1), (0, rI.j)(!1), wI(), II = setTimeout((() => {
              II = null, pI = (0, mI.b)((() => {
                pI = null, EI() ? kI() : ((0, rI.k)(!0), JI = setTimeout((() => {
                  JI = null, pI = (0, mI.b)((() => {
                    pI = null, EI() ? kI() : (0, rI.j)(!0)
                  }))
                }), uI - MI), Promise.resolve().then((() => iI(7313))).then((II => {
                  II.startBackgroundGameSetup()
                }), (II => {
                  console.warn("Background game setup: its chunk failed to load", II)
                })))
              }))
            }), MI)
          };
        for (const iI of xI) window.addEventListener(iI, kI, {
          capture: !0,
          passive: !0
        });
        return kI(), () => {
          for (const II of xI) window.removeEventListener(II, kI, {
            capture: !0
          });
          wI(), (0, rI.k)(!1), (0, rI.j)(!1)
        }
      }), [LI])
    }
  },
  38714: (II, JI, iI) => {
    iI.d(JI, {
      e: () => gI
    });
    var pI = iI(1015),
      rI = iI(4936),
      mI = iI(6810),
      EI = iI(6813);

    function gI() {
      var II;
      return (0, rI.b)(pI.T, (null !== (II = (0, EI.h)()) && void 0 !== II ? II : mI.j).settingsLine)
    }
  },
  39162: (II, JI, iI) => {
    iI.d(JI, {
      b: () => rI
    });
    var pI = iI(1453);

    function rI() {
      return (0, pI.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
  },
  39116: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(1453);

    function EI(II) {
      let {
        owned: JI,
        total: iI
      } = II;
      return iI <= 1 ? null : (0, mI.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: iI
        }, ((II, iI) => (0, mI.jsx)("span", {
          className: rI()("TierPip", {
            Filled: iI < JI
          })
        }, iI)))
      })
    }
  },
  39209: (II, JI, iI) => {
    iI.d(JI, {
      c: () => mI
    });
    var pI = iI(66),
      rI = iI(6468);

    function mI() {
      const [II, JI] = (0, pI.useState)(!1);
      return (0, pI.useLayoutEffect)((() => {
        let II = !0;
        return (0, rI.i)().then((() => {
          II && JI(!0)
        })), () => {
          II = !1
        }
      }), []), II
    }
  },
  39372: (II, JI, iI) => {
    iI.d(JI, {
      d: () => EI,
      e: () => gI
    });
    var pI = iI(66),
      rI = iI(976);
    const mI = 2e3,
      EI = {
        display: "none"
      };

    function gI(II) {
      const [JI, iI] = (0, pI.useState)({
        show: II,
        key: 0,
        hiddenKeys: []
      });
      JI.show !== II && iI(II ? {
        ...JI,
        show: II
      } : {
        show: II,
        key: JI.key + 1,
        hiddenKeys: [...JI.hiddenKeys, JI.key]
      });
      const EI = JI.hiddenKeys.length > 0;
      return (0, pI.useEffect)((() => {
        if (EI) return (0, rI.b)((() => {
          iI((II => ({
            ...II,
            hiddenKeys: []
          })))
        }), {
          timeoutMs: mI
        })
      }), [EI]), II ? {
        keys: [...JI.hiddenKeys, JI.key],
        shownKey: JI.key
      } : {
        keys: JI.hiddenKeys,
        shownKey: null
      }
    }
  },
  39133: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI,
      f: () => EI,
      g: () => gI
    });
    var pI = iI(66);
    const rI = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDiv", "EverythingMenuBody"];
    let mI = !1;

    function EI() {
      return !mI
    }

    function gI(II, JI) {
      const iI = (0, pI.useRef)(II);
      iI.current = II, (0, pI.useEffect)((() => {
        const II = () => {
          mI = iI.current, JI(null)
        };
        return window.addEventListener("pointerdown", II, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", II, {
            capture: !0
          }), mI = !1
        }
      }), [JI])
    }
  },
  38923: (II, JI, iI) => {
    iI.d(JI, {
      c: () => PI
    });
    var pI = iI(1566),
      rI = iI(9932),
      mI = iI(12615),
      EI = iI(38927),
      gI = iI(1453);
    const wI = {
        color: 16777215,
        name: "white"
      },
      MI = {
        color: 0,
        name: "black"
      },
      uI = [wI, {
        color: 5046092,
        name: "green"
      }, {
        color: 16776960,
        name: "yellow"
      }, {
        color: 65535,
        name: "cyan"
      }, {
        color: 16731391,
        name: "pink"
      }, {
        color: 16726843,
        name: "red"
      }, MI],
      xI = [MI, wI];

    function kI(II) {
      return `${II} px`
    }

    function eI(II) {
      return `${II}%`
    }

    function PI(II) {
      let {
        settings: JI,
        onChange: iI
      } = II;
      const {
        t: wI
      } = (0, pI.D)(), MI = (II, pI) => {
        iI((0, EI.s)(JI, II, pI))
      }, PI = function(II, iI) {
        let pI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kI;
        const {
          min: mI,
          max: wI,
          step: uI
        } = EI.b[II];
        return (0, gI.jsx)(rI.j, {
          name: iI,
          min: mI,
          max: wI,
          step: uI,
          initValue: JI[II],
          format: pI,
          onChange: JI => {
            MI(II, JI)
          }
        }, II)
      }, DI = (II, iI, pI) => (0, gI.jsx)(mI.e, {
        label: II,
        value: (0, EI.k)(JI[iI]),
        swatches: pI.map((II => {
          let {
            color: JI,
            name: iI
          } = II;
          return {
            colour: (0, EI.k)(JI),
            label: wI(`crosshairSettings:color_${iI}`)
          }
        })),
        customLabel: wI("crosshairSettings:customColor"),
        onChange: II => {
          const JI = (0, EI.p)(II);
          null !== JI && MI(iI, JI)
        }
      }), LI = ["lines", "dot", "circle"].filter((II => JI[II])), XI = (II, iI, pI) => (0, gI.jsx)(rI.e, {
        label: iI,
        checked: JI[II],
        disabled: 1 === LI.length && LI[0] === II,
        circleInfoText: pI,
        onClick: JI => {
          MI(II, JI)
        }
      }, II), HI = "shapes" === JI.style;
      return (0, gI.jsxs)(gI.Fragment, {
        children: [(0, gI.jsx)(rI.i, {
          label: wI("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: wI("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: wI("crosshairSettings:styleShapes")
          }],
          value: JI.style,
          onChange: II => {
            MI("style", II)
          }
        }), DI(wI("crosshairSettings:color"), "color", uI), PI("opacity", wI("crosshairSettings:opacity"), eI), !HI && PI("size", wI("crosshairSettings:size"), eI), HI && (0, gI.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [XI("lines", wI("crosshairSettings:lines")), JI.lines && PI("lineLength", wI("crosshairSettings:lineLength")), JI.lines && PI("lineThickness", wI("crosshairSettings:lineThickness")), JI.lines && PI("gap", wI("crosshairSettings:gap")), JI.lines && XI("tStyle", wI("crosshairSettings:tStyle"))]
        }), HI && (0, gI.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [XI("dot", wI("crosshairSettings:dot")), JI.dot && PI("dotSize", wI("crosshairSettings:dotSize"))]
        }), HI && (0, gI.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [XI("circle", wI("crosshairSettings:circle")), JI.circle && PI("circleRadius", wI("crosshairSettings:circleRadius")), JI.circle && PI("circleThickness", wI("crosshairSettings:circleThickness"))]
        }), (0, gI.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [PI("outline", wI("crosshairSettings:outline"), (II => II > 0 ? kI(II) : wI("crosshairSettings:off"))), JI.outline > 0 && DI(wI("crosshairSettings:outlineColor"), "outlineColor", xI)]
        }), XI("growOnClick", wI("crosshairSettings:growOnClick")), HI && XI("forGuns", wI("crosshairSettings:forGuns"), wI("crosshairSettings:forGunsInfo"))]
      })
    }
  },
  38931: (II, JI, iI) => {
    iI.d(JI, {
      c: () => hI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(66),
      EI = iI(88),
      gI = iI(12),
      wI = iI(1653),
      MI = iI(1566),
      uI = iI(1639),
      xI = iI(2008),
      kI = iI(1908),
      eI = iI(38936),
      PI = iI(38941),
      DI = iI(38923),
      LI = iI(38960),
      XI = iI(38948),
      HI = iI(1453);
    const qI = "crosshairFullScreen";

    function hI(II) {
      let {
        settings: JI,
        touch: iI,
        backdrop: pI,
        onBackdrop: hI,
        inGame: ZI,
        onChange: KI,
        onClose: yI
      } = II;
      const {
        t: cI
      } = (0, MI.D)(), nI = (0, mI.useRef)(null);
      (0, wI.m)("popup", nI, yI),
      function(II) {
        const JI = (0, mI.useRef)(II);
        JI.current = II, (0, mI.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [qI]: !0
          }, "");
          let II = !1;
          const iI = () => {
            II = !0, JI.current()
          };
          return window.addEventListener("popstate", iI), () => {
            var JI;
            window.removeEventListener("popstate", iI), !II && null !== (JI = window.history.state) && void 0 !== JI && JI[qI] && window.history.back()
          }
        }), [])
      }(yI);
      const CI = (0, mI.useRef)(yI);
      CI.current = yI, (0, mI.useEffect)((() => {
        function II(II) {
          "Escape" === II.key && (II.stopPropagation(), CI.current())
        }
        return window.addEventListener("keydown", II, !0), () => {
          window.removeEventListener("keydown", II, !0)
        }
      }), []);
      const FI = (0, LI.g)(JI, ".CrosshairFullScreenPanel"),
        [NI, AI] = (0, mI.useState)(!0),
        VI = NI && ZI;
      (0, mI.useEffect)((() => {
        if (VI) return gI.d.set({
          crosshairGameView: !0
        }), () => {
          gI.d.set({
            crosshairGameView: !1
          })
        }
      }), [VI]);
      const [bI, WI] = (0, mI.useState)(!0);
      return (0, EI.createPortal)((0, HI.jsxs)("div", {
        ref: nI,
        className: "CrosshairFullScreen",
        style: VI ? void 0 : (0, eI.e)(pI),
        ...FI.handlers,
        children: [(0, HI.jsx)(XI.e, {
          settings: JI,
          touch: iI,
          inEditor: !0,
          ...FI.view
        }), (0, HI.jsxs)(uI.d, {
          level: 2,
          className: rI()("CrosshairFullScreenPanel", {
            Collapsed: !bI
          }),
          children: [(0, HI.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, HI.jsx)(PI.d, {
              backdrop: pI,
              onChange: II => {
                AI(!1), hI(II)
              },
              game: ZI ? {
                selected: VI,
                onSelect: () => {
                  AI(!0)
                }
              } : void 0
            }), (0, HI.jsx)(xI.V, {
              className: "CrosshairPanelToggle",
              ariaLabel: cI(bI ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                WI(!bI)
              },
              children: (0, HI.jsx)(kI.d, {
                name: bI ? "caret-up" : "pen"
              })
            }), (0, HI.jsx)(xI.g, {
              className: "CrosshairFullScreenDone",
              onClick: yI,
              padDefaultFocus: !0,
              children: cI("crosshairSettings:done")
            })]
          }), bI && (0, HI.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, HI.jsx)(PI.f, {
              settings: JI,
              touch: iI,
              backdrop: pI,
              onChange: KI
            }), (0, HI.jsx)(DI.c, {
              settings: JI,
              onChange: KI
            })]
          })]
        })]
      }), document.body)
    }
  },
  38941: (II, JI, iI) => {
    iI.d(JI, {
      d: () => DI,
      f: () => LI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(1566),
      EI = iI(1908),
      gI = iI(38936),
      wI = iI(38927);

    function MI(II) {
      return Object.freeze({
        ...wI.e,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...II
      })
    }
    const uI = [{
        id: "default",
        settings: wI.e
      }, {
        id: "cross",
        settings: MI({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: MI({
          color: 65535,
          lines: !0,
          lineLength: 6,
          lineThickness: 2,
          gap: 4,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "dot",
        settings: MI({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: MI({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: MI({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: MI({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: MI({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      xI = ["growOnClick", "forGuns"];
    var kI = iI(38948),
      eI = iI(1453);

    function PI(II) {
      let {
        label: JI,
        selected: iI,
        onClick: pI,
        className: mI,
        style: EI,
        children: gI
      } = II;
      return (0, eI.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": iI,
        title: JI,
        "aria-label": JI,
        "data-pad-focusable": !0,
        className: rI()("CrosshairBackdropSwatch", mI, {
          Selected: iI
        }),
        style: EI,
        onClick: pI,
        children: gI
      })
    }

    function DI(II) {
      let {
        backdrop: JI,
        onChange: iI,
        game: pI
      } = II;
      const {
        t: rI
      } = (0, mI.D)();
      return (0, eI.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": rI("crosshairSettings:background"),
        children: [pI && (0, eI.jsx)(PI, {
          label: rI("crosshairSettings:bg_game"),
          selected: pI.selected,
          onClick: pI.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, eI.jsx)(EI.d, {
            name: "cube"
          })
        }), gI.b.map((II => (0, eI.jsx)(PI, {
          label: rI(`crosshairSettings:bg_${II}`),
          selected: !(null !== pI && void 0 !== pI && pI.selected) && II === JI,
          style: (0, gI.e)(II),
          onClick: () => {
            iI(II)
          }
        }, II)))]
      })
    }

    function LI(II) {
      let {
        settings: JI,
        touch: iI,
        backdrop: pI,
        onChange: EI
      } = II;
      const {
        t: MI
      } = (0, mI.D)(), PI = function(II) {
        var JI;
        return null !== (JI = uI.find((JI => (0, wI.q)(JI.settings, II, xI)))) && void 0 !== JI ? JI : null
      }(JI);
      return (0, eI.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": MI("crosshairSettings:presets"),
        children: uI.map((II => {
          const mI = (null === PI || void 0 === PI ? void 0 : PI.id) === II.id;
          return (0, eI.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": mI,
            "data-pad-focusable": !0,
            className: rI()("CrosshairPreset", {
              Selected: mI
            }),
            onClick: () => {
              EI(function(II, JI) {
                return {
                  ...JI.settings,
                  growOnClick: II.growOnClick,
                  forGuns: II.forGuns
                }
              }(JI, II))
            },
            children: [(0, eI.jsx)("div", {
              className: "CrosshairPresetStage",
              style: (0, gI.e)(pI),
              children: (0, eI.jsx)(kI.e, {
                settings: II.settings,
                touch: iI,
                inPreview: !0
              })
            }), (0, eI.jsx)("div", {
              className: "CrosshairPresetName",
              children: MI(`crosshairSettings:preset_${II.id}`)
            })]
          }, II.id)
        }))
      })
    }
  },
  38964: (II, JI, iI) => {
    iI.d(JI, {
      b: () => eI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(66),
      EI = iI(1566),
      gI = iI(5520),
      wI = iI(1908),
      MI = iI(2008),
      uI = iI(2346),
      xI = iI(38968),
      kI = iI(1453);

    function eI(II) {
      let {
        settings: JI,
        onChange: iI
      } = II;
      const {
        t: pI
      } = (0, EI.D)(), eI = (0, xI.i)(JI), [PI, DI] = (0, gI.g)(), [LI, XI] = (0, mI.useState)(!1), HI = (0, mI.useRef)(null), [qI, hI] = (0, gI.g)(), [ZI, KI] = (0, mI.useState)(!1);
      return (0, kI.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, kI.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, kI.jsxs)(MI.V, {
            className: rI()("CrosshairCopy", {
              ActiveSecondaryButton: PI
            }),
            onClick: () => {
              (0, gI.f)(eI, {
                useShareSheet: !1,
                onOutcome: II => {
                  XI("failed" === II), "copied" === II && DI()
                }
              })
            },
            children: [(0, kI.jsx)(wI.d, {
              name: PI ? "check" : "copy"
            }), " ", pI(PI ? "general:copied" : "crosshairSettings:copy")]
          }), (0, kI.jsx)(uI.e, {
            className: "CrosshairPaste",
            domRef: HI,
            ariaLabel: pI("crosshairSettings:paste"),
            placeholderText: pI("crosshairSettings:paste"),
            onValueChange: II => {
              const JI = (0, xI.g)(II);
              KI(!JI && II.trim().length >= xI.e), JI && (iI(JI), HI.current.value = "", hI())
            }
          })]
        }), LI && (0, kI.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: eI,
          "aria-label": pI("crosshairSettings:copy"),
          onFocus: II => {
            II.currentTarget.select()
          }
        }), (0, kI.jsxs)("div", {
          "aria-live": "polite",
          children: [ZI && (0, kI.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: pI("crosshairSettings:pasteInvalid")
          }), qI && !ZI && (0, kI.jsx)("div", {
            className: "CrosshairShareNote",
            children: pI("crosshairSettings:applied")
          })]
        })]
      })
    }
  },
  38960: (II, JI, iI) => {
    iI.d(JI, {
      c: () => PI,
      g: () => eI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(66),
      EI = iI(2334),
      gI = iI(1639),
      wI = iI(38936),
      MI = iI(38948),
      uI = iI(1453);
    const xI = 6,
      kI = 600;

    function eI(II, JI) {
      const [iI, pI] = (0, mI.useState)(!1), rI = () => {
        pI(!1)
      }, [gI, wI] = (0, mI.useState)(!1), MI = (0, mI.useRef)({
        growOnClick: II.growOnClick,
        forGuns: II.forGuns
      });
      (0, mI.useEffect)((() => {
        const JI = MI.current;
        MI.current = {
          growOnClick: II.growOnClick,
          forGuns: II.forGuns
        }, (II.growOnClick && !JI.growOnClick || II.forGuns && !JI.forGuns) && wI(!0)
      }), [II.growOnClick, II.forGuns]), (0, mI.useEffect)((() => {
        if (!gI) return;
        const II = setTimeout((() => {
          wI(!1)
        }), kI);
        return () => {
          clearTimeout(II)
        }
      }), [gI]);
      const uI = iI || gI;
      return {
        view: {
          pressed: uI,
          spread: uI && II.forGuns && !II.growOnClick ? xI : 0
        },
        handlers: {
          onPointerDown: II => {
            !II.target.closest(JI) && (0, EI.c)(II.currentTarget, II.pointerId) && pI(!0)
          },
          onPointerUp: rI,
          onPointerCancel: rI,
          onLostPointerCapture: rI
        }
      }
    }

    function PI(II) {
      let {
        settings: JI,
        touch: iI,
        backdrop: pI,
        className: mI,
        children: EI,
        label: xI
      } = II;
      const kI = eI(JI, ".CrosshairStageControls");
      return (0, uI.jsxs)(gI.d, {
        level: 2,
        className: rI()("CrosshairStage", mI),
        style: (0, wI.e)(pI),
        ...kI.handlers,
        children: [(0, uI.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": xI,
          children: (0, uI.jsx)(MI.e, {
            settings: JI,
            touch: iI,
            inPreview: !0,
            ...kI.view
          })
        }), EI]
      })
    }
  },
  38936: (II, JI, iI) => {
    iI.d(JI, {
      b: () => gI,
      e: () => uI
    });
    var pI = iI(7450),
      rI = iI(7562),
      mI = iI(7593),
      EI = iI(7602);
    const gI = ["sky", "grass", "stone", "sand", "snow", "night"],
      wI = "4rem";

    function MI(II) {
      return {
        backgroundImage: `url(${II})`,
        backgroundSize: `${wI} ${wI}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function uI(II) {
      return {
        ...(() => {
          switch (II) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return MI(pI);
            case "stone":
              return MI(rI);
            case "sand":
              return MI(mI);
            case "snow":
              return MI(EI);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }
  },
  39095: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI
    });
    const pI = (0, iI(66).createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }))
  },
  38826: (II, JI, iI) => {
    iI.d(JI, {
      b: () => wI
    });
    var pI = iI(2734),
      rI = iI(1566),
      mI = iI(12538),
      EI = iI(38835),
      gI = iI(1453);

    function wI() {
      const {
        t: II
      } = (0, rI.D)();
      return (0, pI.n)("localPlayerAlive") ? (0, gI.jsx)(mI.e, {
        icon: "camera-alt",
        title: II("screenshotMode:title"),
        sub: II("screenshotMode:entrySub"),
        onClick: EI.d
      }) : null
    }
  },
  38731: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI
    });
    var pI = iI(4851),
      rI = iI(749),
      mI = iI(139);

    function EI(II, JI, iI) {
      const EI = rI.p[(0, rI.n)(rI.p, JI)],
        gI = void 0 === EI ? void 0 : (0, mI.b)(II.entitlements, EI.entitlementId);
      return void 0 === gI || null === gI.expiresAt || (0, pI.e)(gI) <= iI ? null : gI.willRenew && null === gI.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(gI.expiresAt, iI)
      } : {
        renews: !1,
        at: (0, pI.e)(gI)
      }
    }
  },
  38725: (II, JI, iI) => {
    iI.d(JI, {
      c: () => xI,
      d: () => uI,
      f: () => MI,
      h: () => gI
    });
    var pI = iI(4851),
      rI = iI(2783),
      mI = iI(1169),
      EI = iI(4841);
    const gI = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function wI(II, JI) {
      return null !== JI && void 0 !== JI ? JI : pI.k[II]
    }

    function MI(II, JI) {
      const iI = Object.values(II.subscriptions).find((II => II.store === JI && !(0, pI.i)(II.status)));
      return void 0 === iI ? null : wI(JI, iI.managementUrl)
    }

    function uI(II, JI) {
      let {
        store: iI,
        managementUrl: mI
      } = II;
      if (!(0, pI.f)(iI)) return null;
      return {
        store: iI,
        url: iI === JI || !(0, rI.b)(JI) ? wI(iI, mI) : null
      }
    }
    async function xI() {
      try {
        return function(II) {
          const JI = new Map;
          for (const {
              store: iI,
              status: rI,
              autoRenewStatus: mI,
              managementUrl: EI
            }
            of Object.values(II.subscriptions)) !(0, pI.f)(iI) || (0, pI.i)(rI) || "willNotRenew" === mI || JI.has(iI) || JI.set(iI, wI(iI, EI));
          return Array.from(JI, (II => {
            let [JI, iI] = II;
            return {
              store: JI,
              managementUrl: iI
            }
          }))
        }(await (0, mI.i)((0, EI.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (II) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", II), null
      }
    }
  },
  38737: (II, JI, iI) => {
    iI.d(JI, {
      c: () => PI
    });
    var pI = iI(66),
      rI = iI(4851),
      mI = iI(468),
      EI = iI(1481),
      gI = iI(4759),
      wI = iI(2243),
      MI = iI(1566),
      uI = iI(2771),
      xI = iI(4899),
      kI = iI(38731),
      eI = iI(38725);

    function PI(II) {
      const {
        t: JI,
        selectedLanguage: iI
      } = (0, MI.D)(), {
        userContext: PI
      } = (0, EI.b)(), {
        superRankInfo: DI
      } = PI, LI = (0, uI.usePurchasesAllowed)(), XI = II && ((0, mI.Ic)(DI) || PI.ranksMayChange) && LI, {
        accountId: HI,
        data: qI
      } = (0, gI.h)(xI.e, XI);
      if ((0, pI.useEffect)((() => {
          if (XI) return xI.e.watchAccount(), wI.d.addRefetchListener("billing", ((II, JI) => {
            "reconnected" === II ? xI.e.refreshAfterReconnect(JI) : xI.e.refresh()
          }))
        }), [XI]), !XI || !(0, mI.Ic)(DI) || null === qI || HI !== PI.whamm) return null;
      const hI = (0, kI.c)(qI, DI.tier, Date.now());
      if (null === hI) return null;
      const ZI = hI.renews ? "store:renewsOn" : "store:endsOn",
        KI = (0, MI.e)(iI.code, ZI, hI.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        yI = (0, uI.getBillingStore)(),
        cI = null !== yI && (0, rI.f)(yI) ? (0, eI.f)(qI, yI) : null;
      return {
        text: JI(ZI, {
          date: KI
        }),
        manageUrl: cI
      }
    }
  },
  39137: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI
    });
    const pI = (0, iI(1946).k)((II => II.PadLobbyShortcuts))
  },
  38601: (II, JI, iI) => {
    iI.d(JI, {
      c: () => gJ,
      f: () => mI,
      i: () => EI,
      j: () => rI,
      m: () => MJ,
      o: () => wI,
      q: () => EJ,
      s: () => PJ
    });
    const pI = "/index/player-report/submit",
      rI = ["bug", "feedback"],
      mI = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      EI = ["idea", "balance", "like", "dislike", "other"],
      gI = {
        bug: mI,
        feedback: EI
      },
      wI = ["minor", "moderate", "urgent"];
    const MI = 10,
      uI = 1e3,
      xI = ["image/png", "image/jpeg", "image/webp"],
      kI = [...xI, "video/mp4", "video/webm"],
      eI = 10485760,
      PI = 5,
      DI = 2;
    const LI = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      XI = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var HI = iI(38613),
      qI = iI(765),
      hI = iI(1592),
      ZI = iI(1574),
      KI = iI(1488);
    const yI = 1024 * Number.parseInt("32KB", 10),
      cI = 4096,
      nI = 512,
      CI = ["recentErrors", "deviceLines"];

    function FI(II) {
      var JI;
      return (new TextEncoder).encode(null !== (JI = JSON.stringify(II)) && void 0 !== JI ? JI : "").length
    }

    function NI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var II, JI;
          const iI = null !== (II = null === (JI = KI.userContextManager.peekCurrentUserContext()) || void 0 === JI ? void 0 : JI.getMetricsCookies()) && void 0 !== II ? II : null;
          return yI - (null === iI ? cI : FI(iI) + nI)
        }(),
        iI = II;
      for (const pI of CI) {
        if (FI(iI) <= JI) break;
        const II = {
          ...iI.context
        };
        delete II[pI], iI = {
          ...iI,
          context: II
        }
      }
      return iI
    }
    var AI = iI(789),
      VI = iI(441),
      bI = iI(2051),
      WI = iI(2358),
      GI = iI(6094),
      jI = iI(2513),
      oI = iI(1829),
      fI = iI(1270),
      sI = iI(870),
      tI = iI(1612);
    async function SI(II, JI) {
      let iI;
      const pI = new Promise((II => {
        iI = setTimeout((() => {
          II(!1)
        }), JI)
      }));
      try {
        return await Promise.race([II.then((() => !0)), pI])
      } finally {
        clearTimeout(iI)
      }
    }
    var TI = iI(1259),
      dI = iI(1836),
      aI = iI(38609),
      OI = iI(2479);
    const YI = 1500,
      RI = 300,
      QI = "private";
    async function UI(II) {
      const JI = LI,
        pI = (0, fI.f)(),
        rI = {
          build: "" === pI ? String(AI.c) : `${AI.c}+${pI}`,
          client: jI.r.client,
          site: sI.siteUsed,
          userAgent: navigator.userAgent.slice(0, JI.userAgentLength),
          language: tI.i.get().getCurrentLanguageCode()
        },
        mI = (0, TI.peekVisitSessionId)();
      null !== mI && (rI.visitSessionId = mI);
      const EI = (0, bI.d)().route.slice(0, JI.routeLength);
      "" !== EI && (rI.route = EI), rI.viewport = (0, aI.f)().slice(0, JI.stringLength);
      const gI = (0, GI.d)();
      null !== gI && (rI.replayRecordingId = gI);
      const wI = WI.appBridge.appHello;
      if (wI) {
        rI.app = {
          platform: wI.platform
        };
        const II = [wI.appVersion, "" === wI.build ? "" : `(${wI.build})`].filter(Boolean).join(" ");
        "" !== II && (rI.app.version = II.slice(0, JI.stringLength))
      }
      const MI = (0, dI.k)();
      null !== MI.renderBackend && (rI.renderBackend = MI.renderBackend.slice(0, JI.stringLength));
      const uI = (0, oI.c)();
      if (null !== uI.gameNameWithVariation) {
        rI.game = uI.gameNameWithVariation, null !== uI.lobbyName && (rI.lobby = (0, VI.w)(uI.lobbyName) ? String(uI.lobbyName) : QI);
        const II = function(II) {
          if (null !== II) try {
            return new URL(II).host || void 0
          } catch {
            return
          }
        }(uI.websocketUrl);
        void 0 !== II && (rI.serverId = II.slice(0, JI.stringLength)), null !== MI.fps && (rI.fps = Math.round(10 * MI.fps) / 10), null !== MI.pingMs && (rI.pingMs = Math.round(MI.pingMs))
      } else void 0 !== II && "" !== II && (rI.game = II.slice(0, JI.stringLength));
      const xI = function() {
        const II = LI.recentErrorFieldLength;
        return (0, OI.l)().slice(-LI.recentErrors).map((JI => {
          let {
            atMs: iI,
            kind: pI,
            code: rI,
            message: mI,
            fingerprint: EI
          } = JI;
          const gI = {
            atMs: Math.round(iI),
            kind: pI.slice(0, II),
            code: rI.slice(0, II),
            message: mI
          };
          return null !== EI && (gI.fingerprint = EI), gI
        }))
      }();
      xI.length > 0 && (rI.recentErrors = xI);
      const kI = await async function() {
        let II;
        return await SI((async () => {
          const JI = await iI.e(39).then((() => iI(9979)));
          await SI(JI.clientHintsRead, RI), II = JI.debugDeviceLines().slice(0, LI.deviceLines).map((II => II.slice(0, LI.deviceLineLength)))
        })().catch((II => {
          console.warn("The player report's device lines didn't load", II)
        })), YI), II
      }();
      return void 0 !== kI && (rI.deviceLines = kI), rI
    }
    var lI = iI(1015),
      vI = iI(1795);
    let zI = null,
      BI = !1,
      IJ = null,
      JJ = 0;
    const iJ = 6e4,
      pJ = new Set;

    function rJ() {
      return !0 === zI && !BI
    }

    function mJ() {
      for (const JI of [...pJ]) try {
        JI()
      } catch (II) {
        console.warn("A player report listener threw", II)
      }
    }

    function EJ() {
      return null !== IJ || null !== zI || performance.now() < JJ || (IJ = (0, vI.j)(lI.D).catch((II => (console.warn("The player reports flag couldn't be read", II), null))).then((II => {
        if (IJ = null, null === II) return void(JJ = performance.now() + iJ);
        const JI = rJ();
        zI = II, rJ() !== JI && mJ()
      }))), rJ()
    }

    function gJ(II) {
      return pJ.add(II), () => {
        pJ.delete(II)
      }
    }

    function wJ(II) {
      const {
        maxAttachments: JI,
        contentTypes: iI
      } = function(II) {
        return II ? {
          maxAttachments: DI,
          contentTypes: xI
        } : {
          maxAttachments: PI,
          contentTypes: kI
        }
      }(II);
      return {
        maxFiles: JI,
        contentTypes: iI,
        maxFileBytes: eI,
        minTextLength: MI,
        maxTextLength: uI
      }
    }

    function MJ() {
      return wJ(function() {
        var II;
        const JI = null === (II = KI.userContextManager.peekCurrentUserContext()) || void 0 === II ? void 0 : II.signedInAccountId();
        return void 0 === JI || null === JI
      }())
    }

    function uJ(II, JI) {
      let {
        kind: iI,
        category: pI,
        severity: rI,
        text: mI,
        files: EI
      } = II;
      if (!(iI in gI)) return "invalid";
      if (!gI[iI].includes(pI)) return "badCategory";
      if (! function(II, JI) {
          return void 0 === JI || null === JI ? "bug" !== II : wI.includes(JI)
        }(iI, rI)) return "badSeverity";
      if (mI.length < JI.minTextLength) return "textTooShort";
      if (mI.length > JI.maxTextLength) return "textTooLong";
      if (EI.length > JI.maxFiles) return "tooManyAttachments";
      for (const gI of EI) {
        if (!JI.contentTypes.includes(gI.type)) return "attachmentTypeNotAllowed";
        if (gI.size < 1) return "invalid";
        if (gI.size > JI.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function xJ(II, JI) {
      const iI = new Set,
        pI = new Set;
      return await Promise.all(II.map((async II => {
        const rI = JI[II.index];
        void 0 === rI || pI.has(II.index) || (pI.add(II.index), await async function(II, JI) {
          try {
            const iI = await fetch(II.uploadUrl, {
                method: "PUT",
                headers: II.headers,
                body: JI,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, hI.v)(HI.u + (0, HI.x)(JI.size))
              }),
              pI = iI.ok || 412 === iI.status;
            return pI || console.warn(`A player report attachment's upload was answered ${iI.status}`), pI
          } catch (iI) {
            return console.warn("A player report attachment didn't upload", iI instanceof Error ? iI.name : ""), !1
          }
        }(II, rI) && iI.add(II.index))
      }))), JI.flatMap(((II, JI) => iI.has(JI) ? [] : [JI]))
    }

    function kJ(II) {
      if (!(II instanceof qI.b)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === II.httpCode) {
        const JI = II.responseBody,
          iI = function(II) {
            return "string" === typeof II && XI.includes(II)
          }(null === JI || void 0 === JI ? void 0 : JI.reason) ? JI.reason : "invalid";
        return "disabled" === iI ? (function() {
          const II = rJ();
          BI = !0, II && mJ()
        }(), {
          ok: !1,
          reason: iI
        }) : "rateLimited" === iI ? {
          ok: !1,
          reason: iI
        } : {
          ok: !1,
          reason: "refused",
          refusal: iI
        }
      }
      return 429 === II.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === II.httpCode || 400 === II.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function eJ(II) {
      return (0, KI.postJsonWithMetricsCookiesAndJsonResponse)(`${ZI.clientSideServerUrls.indexUrl}${pI}`, II, {
        retries: 0
      })
    }
    async function PJ(II) {
      try {
        if (!1 === zI || BI) return {
          ok: !1,
          reason: "disabled"
        };
        const iI = {
            ...II,
            text: II.text.trim(),
            files: [...II.files]
          },
          pI = uJ(iI, MJ());
        if (null !== pI) return {
          ok: !1,
          reason: "refused",
          refusal: pI
        };
        const rI = iI.files.map((II => ({
            contentType: II.type,
            byteLength: II.size
          }))),
          mI = await UI(iI.game).catch((II => (console.warn("A player report's context couldn't be read", II), {}))),
          EI = {
            kind: iI.kind,
            category: iI.category,
            text: iI.text,
            attachments: rI,
            context: mI
          };
        let gI;
        void 0 !== iI.severity && (EI.severity = iI.severity);
        try {
          gI = await async function(II) {
            const JI = NI(II);
            try {
              return await eJ(JI)
            } catch (iI) {
              const pI = NI(II, 0);
              if (!(iI instanceof qI.b) || 413 !== iI.httpCode || JSON.stringify(pI) === JSON.stringify(JI)) throw iI;
              return await eJ(pI)
            }
          }(EI)
        } catch (JI) {
          return kJ(JI)
        }
        const wI = !0 === gI.attachmentsRefused,
          MI = wI ? [] : await xJ(Array.isArray(gI.uploads) ? gI.uploads : [], iI.files);
        return {
          ok: !0,
          reportId: String(gI.reportId),
          attachmentsFailed: MI.length,
          attachmentsRefused: wI
        }
      } catch (iI) {
        return console.warn("A player report couldn't be sent", iI instanceof Error ? iI.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
  },
  38609: (II, JI, iI) => {
    iI.d(JI, {
      e: () => MI,
      f: () => uI
    });
    var pI = iI(1991);

    function rI(II, JI) {
      const iI = 10 ** JI;
      return Math.round(II * iI) / iI
    }

    function mI(II, JI) {
      return `${rI(II,1)}x${rI(JI,1)}`
    }

    function EI(II, JI, iI, pI) {
      return `${mI(II,JI)}+${rI(iI,1)}+${rI(pI,1)}`
    }

    function gI() {
      var II, JI;
      const iI = [`inner ${mI(window.innerWidth,window.innerHeight)}`, `screen ${mI(window.screen.width,window.screen.height)}`],
        gI = window.visualViewport;
      gI && iI.push(`visual ${EI(gI.width,gI.height,gI.offsetLeft,gI.offsetTop)}@${rI(gI.scale,2)}`), iI.push(`dpr ${rI(window.devicePixelRatio,2)}`, "fullscreen " + ((0, pI.m)() ? "yes" : "no"));
      const wI = null === (II = window.screen.orientation) || void 0 === II ? void 0 : II.type;
      wI && iI.push(`orientation ${wI}`);
      const MI = null !== (JI = document.getElementById("wasm-game-canvas")) && void 0 !== JI ? JI : document.getElementById("noa-canvas");
      if (MI) {
        const II = MI.getBoundingClientRect(),
          JI = "hidden" === getComputedStyle(MI).visibility ? " hidden" : "";
        iI.push(`canvas ${EI(II.width,II.height,II.left,II.top)}${JI}`)
      } else iI.push("canvas none");
      return iI.join(" ")
    }
    let wI = null;

    function MI() {
      try {
        wI = gI()
      } catch (II) {
        wI = null, console.warn("The player report's viewport wasn't read", II)
      }
    }

    function uI() {
      var II;
      return null !== (II = wI) && void 0 !== II ? II : gI()
    }
  },
  39124: (II, JI, iI) => {
    iI.d(JI, {
      B: () => wI,
      C: () => uI,
      G: () => HI,
      b: () => mI,
      d: () => rI,
      e: () => gI,
      h: () => xI,
      k: () => MI,
      l: () => EI,
      o: () => DI,
      q: () => LI,
      u: () => qI,
      w: () => eI,
      x: () => kI
    });
    var pI = iI(468);
    const rI = "bedwarsHud:",
      mI = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function EI(II) {
      if ("" !== II) return {
        "--team": (0, pI.V)(II),
        "--teamText": (0, pI.Z)(II)
      }
    }

    function gI(II) {
      return `${(0,pI.T)(II)} Bed`
    }

    function wI(II) {
      const JI = /^_?(\w+) Bed$/.exec(II);
      return JI ? (0, pI.K)(JI[1]) : null
    }

    function MI(II, JI) {
      return II(`${rI}team_${JI}`)
    }

    function uI(II, JI) {
      return [...II.filter((II => {
        let [iI] = II;
        return iI === JI
      })), ...II.filter((II => {
        let [iI] = II;
        return iI !== JI
      }))]
    }

    function xI(II, JI) {
      return II(`${rI}phase_${JI}`)
    }

    function kI(II) {
      switch (II) {
        case "moonstone2":
        case "moonstone3":
          return "Moonstone";
        case "diamond2":
        case "diamond3":
          return "Diamond";
        case "centreGensRare":
          return "Rare Lucky Block";
        case "outerGensSuper":
          return "Super Lucky Block";
        case "bedsGone":
          return "Red Bed";
        case "unfortifyBeds":
        case "slowerRespawns":
          return null
      }
    }

    function eI(II) {
      return "slowerRespawns" === II ? "hourglass" : "shield-halved"
    }
    const PI = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function DI(II, JI, iI) {
      return PI.has(JI) ? II(`${rI}upgrade_${JI}`, {
        level: (0, pI.M)(iI)
      }) : II("alarm" === JI && iI >= 2 ? `${rI}upgrade_recallAlarm` : `${rI}upgrade_${JI}`)
    }

    function LI(II) {
      return II.chest ? null : mI.map((JI => {
        let iI = 0;
        for (const rI of II.player) {
          var pI;
          if ((null === rI || void 0 === rI ? void 0 : rI.name) === JI) iI += null !== (pI = rI.amount) && void 0 !== pI ? pI : 1
        }
        return iI
      })).join(",")
    }

    function XI(II) {
      return II.split(",").map(Number)
    }

    function HI(II, JI) {
      const iI = null === JI ? void 0 : XI(JI);
      return Object.fromEntries(mI.map(((JI, pI) => {
        var rI;
        const mI = II[JI],
          EI = null !== (rI = null === mI || void 0 === mI ? void 0 : mI.amount) && void 0 !== rI ? rI : 0,
          gI = null === mI || void 0 === mI ? void 0 : mI.inventoryAmount;
        return [JI, iI && void 0 !== gI ? Math.max(0, EI + iI[pI] - gI) : EI]
      })))
    }

    function qI(II, JI) {
      const iI = XI(JI);
      return mI.every(((JI, pI) => {
        var rI;
        return (null === (rI = II[JI]) || void 0 === rI ? void 0 : rI.inventoryAmount) === iI[pI]
      }))
    }
  },
  38871: (II, JI, iI) => {
    function pI(II, JI) {
      return II && !JI
    }
    iI.d(JI, {
      d: () => pI
    })
  },
  38698: (II, JI, iI) => {
    iI.d(JI, {
      b: () => HI,
      f: () => MI,
      j: () => DI,
      m: () => PI
    });
    var pI = iI(765),
      rI = iI(1630),
      mI = iI(1574),
      EI = iI(1488),
      gI = iI(2412);
    const wI = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function MI(II) {
      return wI[II]
    }

    function uI(II) {
      return (0, gI.c)(II) ? "outdated" : II instanceof pI.b ? 429 === II.httpCode ? "busy" : "server" : "offline"
    }

    function xI(II, JI, iI) {
      return (0, EI.postJsonWithMetricsCookiesAndJsonResponse)(`${mI.clientSideServerUrls.indexUrl}${JI}`, iI, {
        retries: 3
      }, II.getMetricsCookies()).catch((II => (console.error("Bad response from the server when trying to change name:", JI, II), {
        outcome: "failed",
        failure: uI(II)
      })))
    }

    function kI(II) {
      return "outcome" in II && "failed" === II.outcome
    }

    function eI(II) {
      return console.error("Error when trying to get with new name from DB", II), {
        outcome: "refused",
        message: II
      }
    }
    async function PI(II) {
      const JI = await xI(II, "/index/name/random", {});
      return kI(JI) ? JI : "err" in JI ? eI(JI.err) : (II.setPlayerName(JI.name), {
        outcome: "changed",
        name: JI.name
      })
    }
    async function DI(II, JI) {
      const iI = await xI(II, "/index/name/update", {
        name: JI
      });
      return kI(iI) ? iI : "err" in iI ? eI(iI.err) : iI.nameExists ? {
        outcome: "taken"
      } : (II.setPlayerName(JI), {
        outcome: "changed",
        name: JI
      })
    }

    function LI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const pI = 1 === JI ? 1 : 10 ** (JI - 1),
        mI = String(pI + Math.floor(iI() * (10 ** JI - pI)));
      return `${II.slice(0,rI.j-JI)}${mI}`
    }
    const XI = [1, 2, 3, 4];
    async function HI(II, JI) {
      const iI = await DI(II, JI);
      if ("taken" !== iI.outcome) return iI;
      for (const pI of XI) {
        const iI = LI(JI, pI),
          rI = await DI(II, iI);
        if ("taken" !== rI.outcome) return rI
      }
      return {
        outcome: "taken"
      }
    }
  },
  39323: (II, JI, iI) => {
    iI.d(JI, {
      e: () => wI
    });
    var pI = iI(2143),
      rI = iI(5405),
      mI = iI(5231);
    let EI = null,
      gI = 0;

    function wI(II) {
      var JI;
      let iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const wI = (0, mI.r)(iI),
        MI = (0, pI.i)(wI);
      if (null === MI) return null;
      if ((null === (JI = EI) || void 0 === JI ? void 0 : JI.config) !== MI || EI.state.hasHyperRank !== II || gI !== (0, mI.c)()) {
        gI = (0, mI.c)();
        const JI = {
          seasonId: MI.seasonId,
          seasonNumber: MI.seasonNumber,
          xp: 0,
          endsInMs: MI.endsAtMs - wI,
          claimEndsInMs: MI.endsAtMs + MI.claimGraceMs - wI,
          hasHyperRank: II,
          claimedFree: [],
          claimedHyper: [],
          xpBoost: null
        };
        EI = {
          ...(0, rI.f)(MI, JI, iI),
          claimable: [],
          placeholder: !0
        }
      }
      return EI
    }
  },
  38902: (II, JI, iI) => {
    iI.d(JI, {
      e: () => gI,
      i: () => mI,
      l: () => EI
    });
    var pI = iI(38592);
    let rI = null;

    function mI(II) {
      rI = null === II ? null : {
        ...II
      }
    }

    function EI(II) {
      return null === rI ? II : {
        horizontal: Math.min(II.horizontal, rI.horizontal),
        vertical: Math.min(II.vertical, rI.vertical)
      }
    }

    function gI(II) {
      const [JI, iI] = (0, pI.e)(II);
      return null === rI ? [JI, iI] : [Math.max(II[0], Math.min(JI, rI.horizontal)), Math.max(II[1], Math.min(iI, rI.vertical))]
    }
  },
  38894: (II, JI, iI) => {
    iI.d(JI, {
      b: () => gI,
      f: () => wI
    });
    var pI = iI(12);
    const rI = 24,
      mI = "farNametags",
      EI = 1e5;

    function gI() {
      var II;
      return null === (II = pI.d.get("showDistantNametags")) || void 0 === II || II
    }

    function wI() {
      var II;
      return null !== (II = function() {
        const II = new URLSearchParams(window.location.search).get(mI),
          JI = null === II || "" === II ? NaN : Number(II);
        return Number.isFinite(JI) && JI >= 0 ? Math.min(JI, EI) : null
      }()) && void 0 !== II ? II : gI() ? 0 : rI
    }
  },
  38906: (II, JI, iI) => {
    iI.d(JI, {
      e: () => wI,
      g: () => uI,
      k: () => MI
    });
    var pI = iI(991),
      rI = iI(114),
      mI = iI(836),
      EI = iI(1082);
    const gI = new Set;

    function wI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gI;
      if (EI.g) return;
      const JI = (0, rI.pageOperatingSystem)();
      if ("android" !== JI && "windows" !== JI) return;
      if ("windows" === JI) {
        if ((0, EI.c)("webgl_default")) return;
        return II => "qualcomm" === (0, rI.normaliseGpuVendor)((0, mI.c)(II).vendor)
      }
      const iI = (0, pI.n)();
      return null !== iI && II.has(iI) ? II => (0, pI.k)((0, mI.c)(II).vendor, iI) : void 0
    }

    function MI(II, JI) {
      return "override" === II ? () => !0 : JI()
    }
    async function uI() {
      try {
        const II = wI(),
          JI = navigator.gpu;
        if (void 0 === II || void 0 === JI) return !1;
        const iI = await (0, mI.i)(JI, {
          seed: !1,
          compatibility: II
        });
        return "string" !== typeof iI && iI.compatibility && !(0, mI.g)(iI.adapter)
      } catch (II) {
        return console.error("WebGPU compatibility-mode adapter request failed.", II), !1
      }
    }
  },
  39130: (II, JI, iI) => {
    iI.d(JI, {
      d: () => rI,
      e: () => EI
    });
    const pI = [{
      threshold: 10n ** 180n,
      suffix: "NoQig"
    }, {
      threshold: 10n ** 177n,
      suffix: "OcQig"
    }, {
      threshold: 10n ** 174n,
      suffix: "SpQig"
    }, {
      threshold: 10n ** 171n,
      suffix: "SQig"
    }, {
      threshold: 10n ** 168n,
      suffix: "QiQig"
    }, {
      threshold: 10n ** 165n,
      suffix: "QaQig"
    }, {
      threshold: 10n ** 162n,
      suffix: "TQig"
    }, {
      threshold: 10n ** 159n,
      suffix: "DQig"
    }, {
      threshold: 10n ** 156n,
      suffix: "UQig"
    }, {
      threshold: 10n ** 153n,
      suffix: "Qig"
    }, {
      threshold: 10n ** 150n,
      suffix: "NoQag"
    }, {
      threshold: 10n ** 147n,
      suffix: "OcQag"
    }, {
      threshold: 10n ** 144n,
      suffix: "SpQag"
    }, {
      threshold: 10n ** 141n,
      suffix: "SQag"
    }, {
      threshold: 10n ** 138n,
      suffix: "QiQag"
    }, {
      threshold: 10n ** 135n,
      suffix: "QaQag"
    }, {
      threshold: 10n ** 132n,
      suffix: "TQag"
    }, {
      threshold: 10n ** 129n,
      suffix: "DQag"
    }, {
      threshold: 10n ** 126n,
      suffix: "UQag"
    }, {
      threshold: 10n ** 123n,
      suffix: "Qag"
    }, {
      threshold: 10n ** 120n,
      suffix: "NoTg"
    }, {
      threshold: 10n ** 117n,
      suffix: "OcTg"
    }, {
      threshold: 10n ** 114n,
      suffix: "SpTg"
    }, {
      threshold: 10n ** 111n,
      suffix: "STg"
    }, {
      threshold: 10n ** 108n,
      suffix: "QiTg"
    }, {
      threshold: 10n ** 105n,
      suffix: "QaTg"
    }, {
      threshold: 10n ** 102n,
      suffix: "TTg"
    }, {
      threshold: 10n ** 99n,
      suffix: "DTg"
    }, {
      threshold: 10n ** 96n,
      suffix: "UTg"
    }, {
      threshold: 10n ** 93n,
      suffix: "Tg"
    }, {
      threshold: 10n ** 90n,
      suffix: "NoVg"
    }, {
      threshold: 10n ** 87n,
      suffix: "OcVg"
    }, {
      threshold: 10n ** 84n,
      suffix: "SpVg"
    }, {
      threshold: 10n ** 81n,
      suffix: "SVg"
    }, {
      threshold: 10n ** 78n,
      suffix: "QiVg"
    }, {
      threshold: 10n ** 75n,
      suffix: "QaVg"
    }, {
      threshold: 10n ** 72n,
      suffix: "TVg"
    }, {
      threshold: 10n ** 69n,
      suffix: "DVg"
    }, {
      threshold: 10n ** 66n,
      suffix: "UVg"
    }, {
      threshold: 10n ** 63n,
      suffix: "Vg"
    }, {
      threshold: 10n ** 60n,
      suffix: "NoD"
    }, {
      threshold: 10n ** 57n,
      suffix: "OcD"
    }, {
      threshold: 10n ** 54n,
      suffix: "SpD"
    }, {
      threshold: 10n ** 51n,
      suffix: "SD"
    }, {
      threshold: 10n ** 48n,
      suffix: "QiD"
    }, {
      threshold: 10n ** 45n,
      suffix: "QaD"
    }, {
      threshold: 10n ** 42n,
      suffix: "TD"
    }, {
      threshold: 10n ** 39n,
      suffix: "DD"
    }, {
      threshold: 10n ** 36n,
      suffix: "UD"
    }, {
      threshold: 10n ** 33n,
      suffix: "D"
    }, {
      threshold: 10n ** 30n,
      suffix: "No"
    }, {
      threshold: 10n ** 27n,
      suffix: "Oc"
    }, {
      threshold: 10n ** 24n,
      suffix: "Sep"
    }, {
      threshold: 10n ** 21n,
      suffix: "S"
    }, {
      threshold: 10n ** 18n,
      suffix: "Qi"
    }, {
      threshold: 10n ** 15n,
      suffix: "Qa"
    }, {
      threshold: 10n ** 12n,
      suffix: "T"
    }, {
      threshold: 10n ** 9n,
      suffix: "B"
    }, {
      threshold: 10n ** 6n,
      suffix: "M"
    }, {
      threshold: 1000n,
      suffix: "K"
    }];

    function rI(II) {
      let JI, iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof II) {
        if (!Number.isFinite(II)) return "0";
        if (Math.abs(II) < 100) {
          const JI = II < 0 ? "-" : "",
            iI = Math.abs(II);
          return iI >= 10 ? `${JI}${iI.toFixed(1).replace(/\.0$/,"")}` : `${JI}${iI.toFixed(2).replace(/\.?0+$/,"")}`
        }
        JI = BigInt(Math.floor(II))
      } else JI = II;
      const rI = JI < 0n ? -JI : JI,
        mI = JI < 0n ? "-" : "",
        EI = rI.toString();
      if (EI.length <= iI) return `${mI}${EI}`;
      const gI = 3 * Math.floor((EI.length - 1) / 3);
      if (gI < 3) return `${mI}${EI}`;
      if (gI > 3 * pI.length) {
        const II = EI[0],
          JI = EI.slice(1, 3).replace(/0+$/, "");
        return `${mI}${JI?`${II}.${JI}`:II}e${EI.length-1}`
      }
      const {
        threshold: wI,
        suffix: MI
      } = pI[pI.length - gI / 3], uI = rI / wI, xI = Number(1000n * (rI % wI) / wI), kI = Number(uI) + xI / 1e3;
      let eI;
      return eI = kI >= 100 ? Math.floor(kI).toString() : kI >= 10 ? kI.toFixed(1).replace(/\.0$/, "") : kI.toFixed(2).replace(/\.?0+$/, ""), `${mI}${eI}${MI}`
    }
    const mI = pI.map((II => {
      let {
        threshold: JI,
        suffix: iI
      } = II;
      return {
        threshold: Number(JI),
        suffix: iI
      }
    })).filter((II => {
      let {
        threshold: JI
      } = II;
      return Number.isFinite(JI)
    }));

    function EI(II) {
      const JI = Math.abs(II),
        iI = II < 0 ? "-" : "";
      for (const {
          threshold: pI,
          suffix: rI
        }
        of mI)
        if (JI >= pI) {
          const II = JI / pI;
          if (II >= 1e3) return `${iI}${JI.toExponential(2).replace("e+","e")}`;
          let mI;
          return mI = II >= 100 ? Math.floor(II).toString() : II >= 10 ? II.toFixed(1).replace(/\.0$/, "") : II.toFixed(2).replace(/\.?0+$/, ""), `${iI}${mI}${rI}`
        } return `${iI}${JI}`
    }
  },
  38592: (II, JI, iI) => {
    iI.d(JI, {
      e: () => rI
    });
    var pI = iI(955);

    function rI(II) {
      return [Math.max(pI.g.maxChunkHorizAddDistance, II[0]), Math.max(pI.g.maxChunkVertAddDistance, II[1])]
    }
  },
  39331: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI
    });
    const pI = 10
  },
  38615: (II, JI, iI) => {
    iI.d(JI, {
      c: () => pI,
      f: () => rI,
      j: () => gI,
      n: () => mI,
      q: () => EI
    });
    const pI = 4194304,
      rI = 16777216,
      mI = 25,
      EI = 4096,
      gI = 8192
  },
  38613: (II, JI, iI) => {
    iI.d(JI, {
      c: () => mI,
      f: () => wI,
      i: () => rI,
      k: () => gI,
      m: () => EI,
      q: () => uI,
      u: () => MI,
      x: () => xI
    });
    var pI = iI(38615);
    const rI = "/v1/part",
      mI = "/v1/finish",
      EI = "/v1/release",
      gI = "/v1/relay",
      wI = pI.c,
      MI = 6e4,
      uI = 15e3;

    function xI(II) {
      return Math.ceil(II / 16384 * 1e3)
    }
  },
  39027: () => {},
  38995: () => {},
  39300: () => {},
  38682: () => {},
  38786: () => {},
  38804: () => {},
  39164: () => {},
  38915: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);