export const id = 266;
export const ids = [266, 279];
export const modules = {
  38262: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => QO
    });
    var kO = EO(892),
      LO = EO(2096),
      zO = EO(2531),
      nO = EO(1358),
      dO = EO(4572),
      BO = EO(1265);

    function HO() {
      return (0, dO.c)(kO.L, null !== LO.appBridge.appHello && null === (0, zO.appHelloStore)())
    }

    function QO() {
      const {
        t: OO
      } = (0, nO.B)();
      return HO() ? (0, BO.jsx)("div", {
        className: "StoreAppUpdateLine SmallTextLight",
        children: OO("dailyDrop:updateAppToBuy")
      }) : null
    }
  },
  38060: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => FO,
      h: () => cO
    });
    EO(38064);
    var kO = EO(58),
      LO = EO(1772),
      zO = EO(37715),
      nO = EO(1284),
      dO = EO(2531),
      BO = EO(4614),
      HO = EO(1286),
      QO = EO(399),
      hO = EO(3074),
      VO = EO(672),
      tO = EO(1235),
      gO = EO(24),
      wO = EO(1759),
      bO = EO(4978),
      DO = EO(1358),
      UO = EO(1265);
    const RO = (0, kO.lazy)((() => (0, BO.c)((OO => OO.loadCharacterCustomisationUI()), (OO => OO.CharacterCustomisationUI)))),
      KO = "openCustomisationTab";

    function cO(OO) {
      gO.l.Bh(KO, OO), tO.c.openPage(QO.m.CUSTOMISATION)
    }

    function FO(OO) {
      var yO, EO, BO;
      let {
        show: tO
      } = OO;
      const {
        t: gO
      } = (0, DO.B)(), {
        userContext: cO
      } = (0, nO.d)(), FO = (0, dO.usePurchasesAllowed)(), fO = (0, kO.useRef)(null);
      var GO, ZO;
      cO !== HO.NULL_USER_CONTEXT && (null === (yO = fO.current) || void 0 === yO ? void 0 : yO.whamm) !== cO.whamm && (fO.current = {
        whamm: cO.whamm,
        mountKey: (null !== (GO = null === (ZO = fO.current) || void 0 === ZO ? void 0 : ZO.mountKey) && void 0 !== GO ? GO : -1) + 1
      });
      const [vO, JO] = (0, kO.useState)("characters"), [pO, mO] = (0, kO.useState)({
        tab: "characters",
        seq: 0
      }), jO = OO => {
        mO((yO => ({
          tab: OO,
          seq: yO.seq + 1
        })))
      };
      (0, wO.g)(KO, jO);
      const sO = null !== (0, bO.j)(),
        oO = cO.getOwnedCosmeticPacks(),
        iO = QO.Db.filter((OO => "pet" === OO || "aura" === OO || "hands" === OO || "walk" === OO ? sO || (0, hO.k)(OO).some((yO => yO !== `${OO}_none` && (0, hO.z)(OO, yO, oO))) : "cape" !== OO && "nameColour" !== OO || ((0, VO.d)(cO.getPlayerRanks()) || FO || "cape" === OO && (0, hO.k)(OO).some((yO => !(0, hO.r)(OO, yO) && (0, hO.z)(OO, yO, oO)))))).join(),
        lO = (0, kO.useMemo)((() => iO.split(",")), [iO]);
      return tO ? (0, UO.jsx)(zO.g, {
        tabs: lO.map((OO => ({
          value: OO,
          icon: QO.C[OO],
          label: gO(QO.F[OO])
        }))),
        value: vO,
        ariaLabel: gO("general:customize"),
        reselectable: !0,
        onChange: jO,
        children: (0, UO.jsx)("div", {
          className: "Menu CharCustomisation",
          children: (0, UO.jsx)("div", {
            className: "CharCustomisationMain",
            children: (0, UO.jsx)(kO.Suspense, {
              fallback: (0, UO.jsx)("div", {
                className: "CharacterCustomisationLoading",
                children: (0, UO.jsx)(LO.d, {})
              }),
              children: (0, UO.jsx)(RO, {
                sections: lO,
                jump: pO,
                onSectionShown: JO
              }, null !== (EO = null === (BO = fO.current) || void 0 === BO ? void 0 : BO.mountKey) && void 0 !== EO ? EO : 0)
            })
          })
        })
      }) : null
    }
  },
  38254: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => yy,
      e: () => Oy
    });
    EO(4413);
    var kO = EO(1358),
      LO = EO(2992),
      zO = EO(4280),
      nO = EO(58),
      dO = EO(399),
      BO = EO(1235);
    var HO = EO(1230),
      QO = EO.n(HO),
      hO = EO(1431),
      VO = EO(1768),
      tO = EO(2648),
      gO = EO(1777),
      wO = EO(4317),
      bO = EO(1265);

    function DO(OO) {
      let {
        state: yO,
        view: EO,
        claiming: LO,
        onOpen: zO
      } = OO;
      const {
        t: dO
      } = (0, kO.B)(), BO = (0, nO.useRef)(null), HO = "ready" === EO.kind;
      return (0, gO.b)(BO, HO), (0, bO.jsxs)(hO.b, {
        level: 3,
        ref: BO,
        className: QO()("DailyDropTile", {
          DailyDropTileReady: HO
        }),
        children: [HO && (0, bO.jsx)(tO.c, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, bO.jsx)("div", {
          className: "DailyDropTileTitle",
          children: dO("dailyDrop:name")
        }), (0, bO.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, bO.jsx)(wO.b, {
            className: "DailyDropTileBlock"
          }), (0, bO.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, bO.jsx)("span", {
              children: dO("dailyDrop:basicItems")
            }), " ", (0, bO.jsx)("span", {
              children: dO("dailyDrop:collected", {
                count: yO.collected.length,
                total: yO.total
              })
            })]
          })]
        }), "ready" === EO.kind && (0, bO.jsx)(VO.j, {
          className: "DailyDropTileOpen",
          onClick: zO,
          loading: LO,
          children: dO("dailyDrop:open")
        }), "waiting" === EO.kind && (0, bO.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: dO("dailyDrop:nextIn", {
            count: EO.hours
          })
        })]
      })
    }
    var UO = EO(3080),
      RO = EO(38060),
      KO = EO(1284),
      cO = EO(2762),
      FO = EO(21),
      fO = EO(6501),
      GO = EO(2730),
      ZO = EO(1674),
      vO = EO(4606);
    const JO = 24,
      pO = Math.PI / 180;

    function mO(OO) {
      return OO / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JO) * 2 * Math.PI
    }

    function jO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JO;
      const kO = (OO / (2 * Math.PI / EO) % EO + EO) % EO;
      let LO = null,
        zO = 1 / 0;
      for (let nO = 0; nO < EO; nO++) {
        if (!yO[nO]) continue;
        const OO = Math.abs(nO - kO),
          dO = Math.min(OO, EO - OO);
        dO < zO && (LO = nO, zO = dO)
      }
      return LO
    }

    function sO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JO;
      const kO = jO(OO, yO, EO);
      if (null === kO) return OO;
      const LO = mO(kO, EO) - OO;
      return OO + LO - 2 * Math.PI * Math.round(LO / (2 * Math.PI))
    }
    const oO = 32,
      iO = 1e3,
      lO = 3e3;

    function TO(OO) {
      if (0 === OO.width || 0 === OO.height) return !0;
      const yO = document.createElement("canvas");
      yO.width = oO, yO.height = oO;
      const EO = yO.getContext("2d", {
        willReadFrequently: !0
      });
      if (!EO) return !0;
      EO.drawImage(OO, 0, 0, oO, oO);
      const {
        data: kO
      } = EO.getImageData(0, 0, oO, oO);
      for (let LO = 3; LO < kO.length; LO += 4)
        if (kO[LO] > 0) return !1;
      return !0
    }

    function uO(OO) {
      OO.width = 0, OO.height = 0
    }

    function qO() {
      return "hidden" === document.visibilityState
    }
    async function xO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => iO;
      for (;;) {
        await (qO() ? new Promise((OO => {
          const yO = () => {
            qO() || (document.removeEventListener("visibilitychange", yO), OO())
          };
          document.addEventListener("visibilitychange", yO)
        })) : Promise.resolve());
        const EO = Math.min(yO(), iO);
        if (EO <= 0) return null;
        const kO = await OO.captureFrame(EO);
        if (null !== kO || !qO()) return null !== kO && TO(kO) ? (uO(kO), null) : kO
      }
    }
    async function NO(OO, yO) {
      const EO = performance.now();
      let kO = 0,
        LO = qO() ? EO : null;
      const zO = () => {
          qO() ? LO ??= performance.now() : null !== LO && (kO += performance.now() - LO, LO = null)
        },
        nO = () => {
          const OO = performance.now();
          return lO - (OO - EO - kO - (null === LO ? 0 : OO - LO))
        };
      document.addEventListener("visibilitychange", zO);
      try {
        let EO = await xO(OO);
        for (; null === EO && yO() && nO() > 0;) EO = await xO(OO, nO);
        return EO
      } finally {
        document.removeEventListener("visibilitychange", zO)
      }
    }
    var IO = EO(1772),
      YO = EO(4028);
    const XO = 1e4;

    function aO(OO) {
      let {
        cosmetics: yO
      } = OO;
      return (0, bO.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, bO.jsx)(YO.d, {
          cosmetics: yO
        })
      })
    }

    function CO(OO) {
      let {
        worn: yO,
        nk: EO,
        dk: LO,
        prompting: dO,
        className: BO
      } = OO;
      const {
        t: HO
      } = (0, kO.B)(), VO = (0, nO.useRef)(null), [tO, gO] = (0, nO.useState)(null), [wO, DO] = (0, nO.useState)(!1), UO = (0, nO.useRef)([]), RO = (0, nO.useRef)(null), KO = (0, nO.useRef)(0), cO = (0, nO.useRef)(null), FO = (0, nO.useRef)(!0), fO = (0, nO.useCallback)((() => {
        const OO = RO.current,
          yO = UO.current,
          EO = jO(KO.current, yO),
          kO = null === EO ? null : yO[EO],
          LO = null === OO || void 0 === OO ? void 0 : OO.getContext("2d");
        OO && kO && LO && (OO.width === kO.width && OO.height === kO.height || (OO.width = kO.width, OO.height = kO.height), LO.clearRect(0, 0, OO.width, OO.height), LO.drawImage(kO, 0, 0))
      }), []);
      async function GO(OO, yO) {
        const EO = performance.now(),
          kO = () => VO.current === OO;
        let LO = 0;
        for (const zO of function() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : JO;
            const yO = [],
              EO = new Set;
            for (let kO = OO / 2; kO >= 1 && Number.isInteger(kO); kO /= 2)
              for (let LO = 0; LO < OO; LO += kO) EO.has(LO) || (EO.add(LO), yO.push(LO));
            for (let kO = 0; kO < OO; kO++) EO.has(kO) || yO.push(kO);
            return yO
          }()) {
          if (!kO()) break;
          OO.turnCamera(mO(zO));
          const EO = 0 === zO ? await NO(yO, kO) : await xO(yO);
          if (!kO()) {
            null !== EO && uO(EO);
            break
          }
          if (null !== EO) UO.current[zO] = EO, LO++, 0 === zO && gO("stills");
          else if (0 === zO) break
        }
        LO > 0 && console.info(`Lucky Skin Block's Before: ${LO} stills in ${Math.round(performance.now()-EO)} ms`)
      }

      function oO(OO) {
        var yO, EO;
        (null === (yO = cO.current) || void 0 === yO ? void 0 : yO.pointerId) === OO.pointerId && (cO.current = null, FO.current || (KO.current = sO(KO.current, UO.current), fO(), null === (EO = VO.current) || void 0 === EO || EO.turnCamera(KO.current)))
      }(0, nO.useEffect)((() => {
        "stills" === tO && fO()
      }), [tO, fO]), (0, nO.useEffect)((() => () => {
        for (const OO of UO.current) OO && uO(OO);
        UO.current = []
      }), []);
      const iO = dO,
        lO = iO ? {
          onPointerDown: OO => {
            null === cO.current && (OO.currentTarget.setPointerCapture(OO.pointerId), cO.current = {
              pointerId: OO.pointerId,
              startX: OO.clientX,
              startTurn: KO.current
            })
          },
          onPointerMove: OO => {
            const yO = cO.current;
            var EO;
            null !== yO && yO.pointerId === OO.pointerId && (KO.current = yO.startTurn - (OO.clientX - yO.startX) * pO, fO(), FO.current || null === (EO = VO.current) || void 0 === EO || EO.turnCamera(KO.current))
          },
          onPointerUp: oO,
          onPointerCancel: oO
        } : {};
      return (0, bO.jsxs)("div", {
        className: QO()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: iO
        }, BO),
        children: [(0, bO.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, bO.jsxs)(hO.b, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            ...lO,
            children: ["stills" === tO && (0, bO.jsx)("canvas", {
              ref: RO,
              className: "DailyDropRevealBeforeStill"
            }), "head" === tO && (0, bO.jsx)(aO, {
              cosmetics: yO
            }), null === tO && (0, bO.jsx)(IO.d, {})]
          }), (0, bO.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: HO("dailyDrop:before")
          })]
        }), (0, bO.jsx)(ZO.c, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, bO.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, bO.jsxs)(hO.b, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            children: [(0, bO.jsx)("div", {
              className: QO()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: wO
              }),
              children: (0, bO.jsx)(nO.Suspense, {
                fallback: null,
                children: (0, bO.jsx)(vO.b, {
                  ref: VO,
                  onReady: () => {
                    var OO, EO;
                    null === (OO = VO.current) || void 0 === OO || OO.resetCamera(), null === (EO = VO.current) || void 0 === EO || EO.setAllCosmetics(yO)
                  },
                  onDrawn: () => {
                    requestAnimationFrame((() => {
                      !async function() {
                        const OO = VO.current;
                        if (!OO) return;
                        const yO = OO.getDevTools();
                        try {
                          yO && await GO(OO, yO)
                        } catch (nO) {
                          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", nO)
                        } finally {
                          FO.current = !1
                        }
                        if (VO.current !== OO) return;
                        UO.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, zO.o)("daily_drop.before_head", "no_front_still"), gO("head")), null === cO.current && (KO.current = sO(KO.current, UO.current)), OO.turnCamera(KO.current), fO(), OO.updateCosmetic(EO, LO);
                        const kO = new Promise((OO => {
                          setTimeout(OO, XO)
                        }));
                        await Promise.race([OO.ensureReadyForCapture(EO), kO]).catch((OO => {
                          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", OO)
                        })), VO.current === OO && DO(!0)
                      }()
                    }))
                  }
                })
              })
            }), !wO && (0, bO.jsx)(IO.d, {}), (0, bO.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...lO
            })]
          }), (0, bO.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: HO("dailyDrop:after")
          })]
        })]
      })
    }
    var PO = EO(37868),
      rO = EO(2930);
    const WO = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      AO = {
        opening: 900,
        shrinking: 700
      };

    function eO(OO) {
      let {
        drop: yO,
        onClose: EO
      } = OO;
      const {
        t: LO
      } = (0, kO.B)(), {
        userContext: dO
      } = (0, KO.d)(), {
        state: BO,
        view: HO
      } = (0, zO.w)(), [tO, gO] = (0, nO.useState)("closed"), [DO] = (0, nO.useState)((() => ({
        ...dO.getPlayerCosmetics()
      }))), [vO] = (0, nO.useState)((() => (0, zO.g)(yO, DO))), [JO, pO] = (0, nO.useState)(!1), [mO, jO] = (0, nO.useState)(!1), [sO] = (0, nO.useState)((() => null === BO ? Promise.resolve(null) : (0, PO.g)(BO))), [oO, iO] = (0, nO.useState)(null), lO = (0, cO.e)(), {
        gameState: TO
      } = (0, FO.r)(["gameState"]);
      async function uO() {
        const OO = await sO;
        lO.current && (null === OO ? (EO(), (0, PO.o)(BO)) : ((0, rO.h)(), iO(OO), gO("remind")))
      }

      function qO(OO) {
        null !== oO && (0, PO.c)(oO, OO), EO()
      }(0, nO.useEffect)((() => {
        (0, zO.o)("daily_drop.reveal_step", tO)
      }), [tO]), (0, nO.useEffect)((() => {
        const OO = AO[tO];
        if (void 0 === OO) return;
        const yO = setTimeout((() => {
          gO(WO[tO])
        }), OO);
        return () => {
          clearTimeout(yO)
        }
      }), [tO]);
      const xO = LO(`dailyDrop:kind_${vO.nk}`),
        NO = BO && LO("dailyDrop:collected", {
          count: BO.collected.length,
          total: BO.total
        }),
        IO = "revealed" === tO || "shrinking" === tO,
        YO = "equip" !== tO && "remind" !== tO;
      return (0, bO.jsx)(fO.e, {
        className: "DailyDropRevealScreen",
        close: "remind" === tO ? () => {
          qO(!1)
        } : EO,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, bO.jsxs)(hO.b, {
          level: 3,
          size: "large",
          surface: "panel",
          className: QO()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === tO,
            DailyDropRevealShrinking: "shrinking" === tO,
            DailyDropRevealFiguresShown: "shrinking" === tO || "equip" === tO || "remind" === tO
          }),
          children: [(0, bO.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, bO.jsx)(CO, {
              className: "DailyDropRevealStageFigures",
              worn: DO,
              nk: vO.nk,
              dk: vO.dk,
              prompting: !YO
            }), ("closed" === tO || "opening" === tO) && (0, bO.jsx)(wO.b, {
              className: "DailyDropRevealBlock",
              open: "opening" === tO
            }), IO && (0, bO.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, bO.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,UO.j)(vO.nk,vO.dk).previewTex}.png`,
                alt: xO,
                draggable: !1
              })
            })]
          }), YO && (0, bO.jsxs)(bO.Fragment, {
            children: [(0, bO.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, bO.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: IO ? xO : LO("dailyDrop:name")
              }), "closed" === tO && (0, bO.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: LO("dailyDrop:tapToOpen")
              }), "revealed" === tO && (0, bO.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: LO("dailyDrop:tapToContinue")
              })]
            }), (0, bO.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": LO("closed" === tO ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                gO(WO[tO])
              }
            })]
          }), "equip" === tO && (0, bO.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, bO.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: xO
            }), (0, bO.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: LO("dailyDrop:equipQuestion")
            }), (0, bO.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, bO.jsx)(VO.d, {
                className: "DailyDropRevealButton",
                disabled: JO,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, zO.o)("daily_drop.not_now", yO), uO()
                },
                children: LO("dailyDrop:notNow")
              }), (0, bO.jsx)(VO.d, {
                className: "DailyDropRevealButton",
                loading: JO,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, zO.o)("daily_drop.equip", yO), pO(!0), jO(!1);
                    try {
                      await (0, zO.e)(dO, vO.nk, vO.dk)
                    } catch (OO) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", OO), pO(!1), void jO(!0)
                    }
                    await uO()
                  }()
                },
                children: LO("dailyDrop:equip")
              })]
            }), mO && (0, bO.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: LO("dailyDrop:equipFailed")
            }), !(0, FO.h)(TO) && (0, bO.jsxs)(GO.e, {
              disabled: JO,
              onClick: () => {
                (0, zO.o)("daily_drop.customise", yO), (0, RO.h)(vO.nk), EO()
              },
              children: [LO("dailyDrop:customise"), " ", (0, bO.jsx)(ZO.c, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), NO && (0, bO.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [NO, "waiting" === (null === HO || void 0 === HO ? void 0 : HO.kind) && ` \xb7 ${LO("dailyDrop:nextInInline",{count:HO.hours})}`]
            })]
          }), "remind" === tO && (0, bO.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, bO.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: LO("dailyDrop:remindTitle")
            }), (0, bO.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: LO("dailyDrop:remindSubtitle")
            }), (0, bO.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, bO.jsx)(VO.d, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  qO(!1)
                },
                children: LO("dailyDrop:remindNo")
              }), (0, bO.jsx)(VO.j, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  qO(!0)
                },
                children: LO("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }
    var SO = EO(38262),
      MO = EO(37715);

    function Oy(OO, yO) {
      const {
        t: EO
      } = (0, kO.B)(), LO = function(OO, yO) {
        const {
          state: EO,
          view: kO
        } = (0, zO.w)(), [LO, HO] = (0, nO.useState)(!1), [QO, hO] = (0, nO.useState)(!1), [VO, tO] = (0, nO.useState)(null), gO = (0, nO.useRef)(null), wO = (0, nO.useRef)(!1), bO = yO && "ready" === (null === kO || void 0 === kO ? void 0 : kO.kind);
        (0, nO.useEffect)((() => {
          OO ? bO && !wO.current && (wO.current = !0, (0, zO.o)("daily_drop.shown", "tile")) : wO.current = !1
        }), [OO, bO]), (0, nO.useEffect)((() => {
          OO || (KO(), hO(!1))
        }), [OO]);
        const DO = OO && null === VO && !(0, zO.m)(kO);
        (0, nO.useEffect)((() => {
          DO && BO.c.openPage(dO.m.CUSTOMISATION)
        }), [DO]);
        const UO = (0, nO.useRef)(!1),
          RO = (0, nO.useRef)(OO);

        function KO() {
          null !== gO.current && (gO.current = null, tO(null))
        }
        return RO.current = OO, {
          state: EO,
          view: kO,
          claiming: LO,
          claimFailed: QO,
          reveal: VO,
          open: async function() {
            if (!UO.current) {
              UO.current = !0, HO(!0), hO(!1);
              try {
                const {
                  state: OO,
                  drop: yO
                } = await (0, zO.b)();
                if (null === OO || null === yO) return;
                if (!RO.current) return;
                (0, zO.o)("daily_drop.open", yO), gO.current = {
                  state: OO,
                  drop: yO
                }, tO(gO.current)
              } catch (OO) {
                console.error("Failed to claim the Lucky Skin Block", OO), RO.current && hO(!0)
              } finally {
                UO.current = !1, HO(!1)
              }
            }
          },
          closeReveal: KO
        }
      }(OO, yO);
      return {
        shown: (0, zO.m)(LO.view) || null !== LO.reveal,
        tile: LO.state && LO.view && (0, bO.jsx)(DO, {
          state: LO.state,
          view: LO.view,
          claiming: LO.claiming,
          onOpen: LO.open
        }),
        claimFailed: LO.claimFailed && (0, bO.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: EO("dailyDrop:claimFailed")
        }),
        reveal: LO.reveal && (0, bO.jsx)(eO, {
          drop: LO.reveal.drop,
          onClose: LO.closeReveal
        })
      }
    }

    function yy(OO) {
      let {
        show: yO
      } = OO;
      const EO = Oy(yO, yO);
      return (0, LO.F)(yO && EO.shown, (0, LO.I)(), (OO => {
        (0, zO.o)("daily_drop.store_only_open", OO)
      })), yO && EO.shown ? (0, bO.jsx)(MO.c, {
        className: "Store",
        children: (0, bO.jsxs)("div", {
          className: "StoreScroller StoreDailyDropOnly",
          children: [EO.claimFailed, EO.tile && (0, bO.jsxs)("div", {
            className: "StoreDailyDropOnlyTile",
            children: [EO.tile, (0, bO.jsx)(SO.d, {})]
          }), EO.reveal]
        })
      }) : null
    }
  },
  37868: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => gO,
      g: () => tO,
      k: () => DO,
      o: () => UO
    });
    var kO = EO(21),
      LO = EO(2930),
      zO = EO(2944),
      nO = EO(1986),
      dO = EO(2955),
      BO = EO(32),
      HO = EO(1286),
      QO = EO(4280);
    const hO = "dailyDropReminderAsked_";
    async function VO() {
      const OO = await HO.userContextManager.getCurrentUserContext();
      return hO + OO.whamm
    }

    function tO(OO) {
      return async function(OO) {
        if (OO.remindersOn || (0, kO.h)(kO.e.get("gameState"))) return null;
        const yO = await VO();
        if (null !== BO.i.getItem(yO)) return null;
        const [EO, nO] = await Promise.all([(0, zO.f)().catch((OO => (console.error("Couldn't tell whether this device can take push notifications:", OO), null))), wO()]);
        if (null === EO && !nO) return null;
        if (null !== EO && ((0, LO.e)() || (0, zO.j)())) return null;
        return {
          askedKey: yO,
          requester: EO
        }
      }(OO).catch((OO => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", OO), null)))
    }

    function gO(OO, yO) {
      BO.i.setItem(OO.askedKey, !0), (0, zO.m)(), (0, QO.o)("daily_drop.remind", yO ? "yes" : "no"), yO && bO(OO.requester)
    }

    function wO() {
      return (0, dO.c)().then((OO => OO.app + OO.browser + OO.msnPlay > 0), (OO => (console.error("Couldn't tell where push notifications reach this account:", OO), !0)))
    }
    async function bO(OO) {
      const yO = (0, QO.s)({
          remindersOn: !0
        }),
        EO = null === OO ? Promise.resolve() : OO(),
        [kO, LO] = await Promise.allSettled([yO, EO]);
      "rejected" === kO.status && console.error("Failed to turn on Lucky Skin Block reminders:", kO.reason), "rejected" === LO.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", LO.reason), "rejected" !== kO.status && "rejected" !== LO.status || nO.k.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }

    function DO() {
      VO().then((OO => {
        BO.i.setItem(OO, !0)
      }), (OO => {
        console.error("Failed to keep the Lucky Skin Block reminders choice:", OO)
      }))
    }
    async function UO(OO) {
      let yO = null;
      try {
        const EO = await VO();
        null === OO || OO.remindersOn || null !== BO.i.getItem(EO) || (yO = EO)
      } catch (kO) {
        console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", kO)
      }
      if (null === yO) return void await (0, LO.o)("dailyDrop");
      const EO = yO;
      await (0, LO.o)("dailyDrop", {
        copy: {
          title: "mobilePushNotifications:optInTitle",
          subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
        },
        onAllow: () => {
          BO.i.setItem(EO, !0), bO(null)
        }
      })
    }
  },
  38048: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => DO,
      d: () => tO
    });
    var kO = EO(58),
      LO = EO(92),
      zO = EO(5651),
      nO = EO(1358),
      dO = EO(1674),
      BO = EO(1431),
      HO = EO(1768),
      QO = EO(38039),
      hO = EO(1265);
    const VO = 1024;

    function tO() {
      return !(0, LO.isMobileApp)()
    }
    const gO = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function wO(OO) {
      var yO;
      const EO = null === (yO = /\.([a-z0-9]+)$/i.exec(OO.name)) || void 0 === yO ? void 0 : yO[1].toLowerCase(),
        kO = "" === OO.type && void 0 !== EO ? gO[EO] : void 0;
      return void 0 === kO ? OO : new File([OO], OO.name, {
        type: kO,
        lastModified: OO.lastModified
      })
    }

    function bO(OO, yO) {
      return OO.contentTypes.some((OO => OO === yO))
    }

    function DO(OO) {
      let {
        files: yO,
        onChange: EO,
        limits: LO,
        disabled: tO
      } = OO;
      const {
        t: gO
      } = (0, nO.B)(), DO = (0, kO.useRef)(null), [UO, RO] = (0, kO.useState)(null), KO = (0, QO.p)(LO);
      return (0, hO.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, hO.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, hO.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [(0, QO.F)(LO) && gO("feedback:attachHintClips", KO), !(0, QO.F)(LO) && gO("feedback:attachHintImages", KO)]
          }), (0, hO.jsx)("input", {
            ref: DO,
            type: "file",
            accept: LO.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: OO => {
              var kO;
              const zO = Array.from(null !== (kO = OO.target.files) && void 0 !== kO ? kO : []);
              OO.target.value = "";
              const nO = function(OO, yO, EO) {
                const kO = [...OO];
                let LO = null;
                for (const zO of yO.map(wO)) {
                  let OO = null;
                  bO(EO, zO.type) ? 0 === zO.size ? OO = "invalid" : zO.size > EO.maxFileBytes ? OO = "attachmentTooLarge" : kO.length >= EO.maxFiles && (OO = "tooManyAttachments") : OO = "attachmentTypeNotAllowed", null === OO ? kO.push(zO) : LO ??= OO
                }
                return {
                  files: kO,
                  refusal: LO
                }
              }(yO, zO, LO);
              RO(nO.refusal), EO(nO.files)
            }
          }), (0, hO.jsx)(HO.d, {
            className: "PlayerFeedbackAttachButton",
            disabled: tO || yO.length >= LO.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, zO.f)(DO.current)
            },
            children: gO("feedback:attach")
          })]
        }), yO.length > 0 && (0, hO.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: yO.map(((OO, kO) => {
            return (0, hO.jsxs)(BO.b, {
              level: 2,
              surface: "card",
              as: "li",
              className: "PlayerFeedbackFile",
              children: [(0, hO.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: OO.name
              }), (0, hO.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (LO = OO.size, LO >= QO.c ? `${(LO/QO.c).toFixed(1)} MB` : `${Math.max(1,Math.round(LO/VO))} KB`)
              }), (0, hO.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": gO("feedback:removeFile", {
                  name: OO.name
                }),
                onClick: () => {
                  RO(null), EO(yO.filter(((OO, yO) => yO !== kO)))
                },
                children: (0, hO.jsx)(dO.c, {
                  name: "xmark"
                })
              })]
            }, `${kO}:${OO.name}`);
            var LO
          }))
        }), null !== UO && (0, hO.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: gO((0, QO.s)(UO, LO), KO)
        })]
      })
    }
  },
  38037: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => gO,
      d: () => wO,
      f: () => hO,
      j: () => tO,
      l: () => VO
    });
    var kO = EO(1286);
    const LO = "guest",
      zO = {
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
    let nO = zO,
      dO = null,
      BO = 0;

    function HO() {
      var OO;
      const yO = kO.userContextManager.peekCurrentUserContextOwner();
      return null === yO ? null : null !== (OO = yO.signedInAccountId()) && void 0 !== OO ? OO : LO
    }

    function QO(OO, yO) {
      return OO.kind === yO.kind && OO.categories.bug === yO.categories.bug && OO.categories.feedback === yO.categories.feedback && OO.severities.bug === yO.severities.bug && OO.severities.feedback === yO.severities.feedback && OO.text === yO.text && OO.game === yO.game
    }

    function hO() {
      const OO = HO();
      return null !== OO && null !== dO && OO !== dO && bO(), {
        opened: nO,
        owner: null !== OO && void 0 !== OO ? OO : dO,
        confirmedSends: BO
      }
    }

    function VO(OO, yO) {
      nO = function(OO) {
        let {
          categories: yO,
          text: EO,
          game: kO
        } = OO;
        return null === yO.bug && null === yO.feedback && "" === EO && "" === kO
      }(OO) ? zO : OO, dO = null !== yO && void 0 !== yO ? yO : HO()
    }

    function tO(OO, yO) {
      yO.confirmedSends !== BO && QO(OO, yO.opened) || VO(OO, yO.owner)
    }

    function gO(OO) {
      BO++, QO(nO, OO) && bO()
    }

    function wO(OO) {
      const yO = HO();
      return QO(nO, OO) && (null === yO || null === dO || yO === dO)
    }

    function bO() {
      nO = zO, dO = null
    }
  },
  38039: (OO, yO, EO) => {
    EO.d(yO, {
      C: () => nO,
      F: () => hO,
      c: () => QO,
      d: () => LO,
      h: () => BO,
      l: () => zO,
      o: () => kO,
      p: () => VO,
      s: () => gO,
      w: () => HO,
      y: () => dO
    });
    const kO = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      LO = {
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
      zO = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      nO = {
        bug: "feedback:howBad",
        feedback: "feedback:howImportant"
      },
      dO = {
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
      BO = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      HO = {
        bug: "feedback:sent",
        feedback: "feedback:sentFeedback"
      },
      QO = 1048576;

    function hO(OO) {
      return OO.contentTypes.some((OO => OO.startsWith("video/")))
    }

    function VO(OO) {
      return {
        min: String(OO.minTextLength),
        max: String(OO.maxFiles),
        size: String(Math.floor(OO.maxFileBytes / QO))
      }
    }
    const tO = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function gO(OO, yO) {
      return "attachmentTypeNotAllowed" !== OO || hO(yO) ? tO[OO] : "feedback:fileTypeImages"
    }
  },
  38056: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => dO
    });
    var kO = EO(399),
      LO = EO(1235),
      zO = EO(92),
      nO = EO(1986);

    function dO(OO) {
      "inGame" === OO ? (LO.c.openPage(kO.m.LOBBY_LEADERBOARD), nO.k.showMessage({
        translationKey: "feedback:reportPlayerInGame"
      })) : zO.featureFlags.useSocialFeatures ? (LO.c.openPage(kO.m.SOCIAL), nO.k.showMessage({
        translationKey: "feedback:reportPlayerOutOfGame"
      })) : nO.k.showMessage({
        translationKey: "general:reportFromGame"
      })
    }
  },
  37688: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO
    });
    var kO = EO(58),
      LO = EO(37696);

    function zO() {
      const [OO, yO] = (0, kO.useState)(LO.u);
      return (0, kO.useEffect)((() => {
        const OO = () => {
          yO((0, LO.u)())
        };
        return OO(), (0, LO.d)(OO)
      }), []), OO
    }
  },
  38264: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => hO
    });
    var kO = EO(58),
      LO = EO(1358),
      zO = EO(4720),
      nO = EO(1431),
      dO = EO(4331),
      BO = EO(38266),
      HO = EO(38271),
      QO = EO(1265);

    function hO(OO) {
      let {
        view: yO,
        highlight: EO,
        scrollSignal: hO,
        onScrolledIntoView: VO
      } = OO;
      const {
        t: tO
      } = (0, LO.B)(), {
        purchaseUnderWay: gO,
        notice: wO,
        needsLogin: bO,
        buyPack: DO
      } = (0, HO.h)("banner");
      (0, dO.Q)(yO.arm, "banner");
      const UO = (0, kO.useRef)(null);
      return (0, kO.useEffect)((() => {
        var OO;
        hO > 0 && (null === (OO = UO.current) || void 0 === OO || OO.scrollIntoView({
          block: "nearest"
        }), VO())
      }), [hO]), (0, QO.jsxs)(nO.b, {
        level: 3,
        size: "medium",
        ref: UO,
        className: "NewPlayerDealBanner",
        children: [(0, QO.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, QO.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: tO("newPlayerDeal:title")
          }), (0, QO.jsx)(BO.b, {
            endsAt: yO.endsAt
          })]
        }), (0, QO.jsx)(BO.e, {
          view: yO,
          needsLogin: bO,
          busy: gO,
          highlight: EO,
          onBuy: OO => {
            DO(yO, OO)
          }
        }), (0, QO.jsx)(zO.f, {
          notice: wO,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        })]
      })
    }
  },
  38266: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => wO,
      e: () => DO
    });
    EO(38268);
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(1358),
      dO = EO(1431),
      BO = EO(1768),
      HO = EO(4358),
      QO = EO(1674),
      hO = EO(4038),
      VO = EO(4696),
      tO = EO(2998),
      gO = EO(1265);

    function wO(OO) {
      let {
        endsAt: yO,
        className: EO,
        children: kO
      } = OO;
      return (0, gO.jsxs)(dO.b, {
        level: 2,
        as: "span",
        className: zO()("NewPlayerDealClock", EO),
        children: [(0, gO.jsx)(QO.c, {
          name: "hourglass"
        }), (0, gO.jsx)(HO.i, {
          toTime: yO
        }), kO]
      })
    }

    function bO(OO) {
      let {
        offered: yO,
        needsLogin: EO,
        busy: kO,
        highlight: LO,
        lit: HO,
        onBuy: QO
      } = OO;
      const {
        t: wO
      } = (0, nO.B)(), {
        pack: bO
      } = yO, DO = (0, VO.e)(yO.package), UO = wO("newPlayerDeal:split", {
        usual: bO.usualGems.toLocaleString(),
        bonus: (bO.gems - bO.usualGems).toLocaleString()
      });
      return (0, gO.jsxs)(dO.b, {
        level: 2,
        className: zO()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: LO
        }),
        children: [(0, gO.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [HO && (0, gO.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, gO.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, gO.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, gO.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, gO.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, gO.jsx)("img", {
            src: tO.d[yO.tier],
            alt: "",
            draggable: !1
          }), (0, gO.jsx)(dO.b, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: wO("newPlayerDeal:tag")
          })]
        }), (0, gO.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, gO.jsx)(hO.b, {
            className: "NewPlayerDealPackAmount",
            amount: bO.gems
          }), HO && (0, gO.jsx)(dO.b, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: UO
          }), !HO && (0, gO.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: UO
          })]
        }), (0, gO.jsx)(BO.j, {
          className: "NewPlayerDealBuy",
          loading: kO,
          onClick: QO,
          ariaLabel: wO("newPlayerDeal:buyLabel", {
            amount: bO.gems.toLocaleString(),
            price: DO
          }),
          children: wO(EO ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: DO
          })
        })]
      })
    }

    function DO(OO) {
      let {
        view: yO,
        needsLogin: EO,
        busy: LO,
        highlight: BO,
        lit: HO = !1,
        limitBelow: QO = !0,
        onBuy: hO
      } = OO;
      const {
        t: VO
      } = (0, nO.B)();
      return (0, gO.jsxs)("div", {
        className: zO()("NewPlayerDealPacks", yO.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [yO.packs.map(((OO, yO) => (0, gO.jsxs)(kO.Fragment, {
          children: [yO > 0 && (0, gO.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, gO.jsx)("i", {})
          }), (0, gO.jsx)(bO, {
            offered: OO,
            needsLogin: EO,
            busy: LO,
            highlight: BO === OO.pack.packageId,
            lit: HO,
            onBuy: () => {
              hO(OO)
            }
          })]
        }, OO.pack.packageId))), QO && (0, gO.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, gO.jsx)(dO.b, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: VO("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  38273: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => VO
    });
    EO(38268);
    var kO = EO(1358),
      LO = EO(1631),
      zO = EO(4374),
      nO = EO(1768),
      dO = EO(4038),
      BO = EO(4335),
      HO = EO(1265);

    function QO(OO) {
      let {
        wallet: yO,
        close: EO
      } = OO;
      const {
        t: LO
      } = (0, kO.B)();
      return (0, HO.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, HO.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, HO.jsx)("span", {
            children: LO("newPlayerDeal:giftable")
          }), (0, HO.jsx)(dO.b, {
            amount: (0, zO.getGiftableBalance)(yO)
          }), (0, HO.jsx)("span", {
            children: LO("newPlayerDeal:ungiftable")
          }), (0, HO.jsx)(dO.b, {
            amount: yO.ungiftable
          })]
        }), (0, HO.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: LO("newPlayerDeal:ungiftableWhy")
        }), (0, HO.jsx)(nO.j, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: EO,
          children: LO("general:ok")
        })]
      })
    }

    function hO(OO) {
      LO.NotificationProvider.showCustomPopup({
        body: yO => (0, HO.jsx)(QO, {
          wallet: OO,
          close: yO
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    async function VO(OO) {
      var yO;
      if ("gift" === (null === (yO = (0, BO.m)()) || void 0 === yO ? void 0 : yO.show)) return void hO(BO.e);
      const EO = await (0, zO.getPremiumCurrencyWallet)();
      null !== EO && EO.ungiftable > 0 && OO() && hO(EO)
    }
  },
  38271: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => fO,
      h: () => ZO
    });
    EO(38268);
    var kO = EO(4449),
      LO = EO(1787),
      zO = EO(4432),
      nO = EO(4486),
      dO = EO(4533),
      BO = EO(4466),
      HO = EO(1358),
      QO = EO(1631),
      hO = EO(1284),
      VO = EO(1768),
      tO = EO(1674),
      gO = EO(4038),
      wO = EO(4374),
      bO = EO(4506),
      DO = EO(4331),
      UO = EO(4335),
      RO = EO(4342),
      KO = EO(1265);
    const cO = new dO.d(BO.getBillingClient, BO.addPurchaseRecordListener);

    function FO(OO, yO) {
      return (null === OO || !(0, DO.r)(OO)) && ((0, LO.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${yO.pack.packageId}`
      }), null !== OO && (0, DO.t)(OO), (0, bO.v)() || fO(yO.pack.gems), !0)
    }

    function fO(OO) {
      QO.NotificationProvider.showCustomPopup({
        body: yO => (0, KO.jsx)(GO, {
          gems: OO,
          close: yO
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function GO(OO) {
      let {
        gems: yO,
        close: EO
      } = OO;
      const {
        t: kO
      } = (0, HO.B)();
      return (0, KO.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, KO.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, KO.jsx)(tO.c, {
            name: "circle-check"
          }), (0, KO.jsx)(gO.b, {
            amount: yO
          }), (0, KO.jsx)("span", {
            children: kO("newPlayerDeal:added")
          })]
        }), (0, KO.jsx)(VO.j, {
          className: "NewPlayerDealAddedOk",
          onClick: EO,
          children: kO("general:ok")
        })]
      })
    }

    function ZO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: EO
      } = (0, hO.d)(), LO = (OO, EO) => {
        yO(), (0, zO.e)(OO, EO, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: dO,
        notice: HO,
        buy: QO
      } = (0, nO.c)(LO), VO = (0, BO.usePageBillingEligible)(EO), tO = (0, UO.m)(), gO = null === tO ? !VO : tO.guest && !EO.isLoggedIn();
      return {
        purchaseUnderWay: dO,
        notice: HO,
        needsLogin: gO,
        buyPack: function(yO, zO) {
          (0, DO.D)("new_player_deal.buy", (0, RO.d)(yO.arm, OO, zO.pack.packageId)), null === tO ? QO(function(OO) {
            return {
              sku: OO.pack.packageId,
              tier: OO.tier,
              amount: OO.pack.gems,
              bonusPercent: 0,
              package: OO.package
            }
          }(zO), null, "newPlayerDeal", {
            followPending: !1
          }).then((OO => {
            ! function(OO, yO, EO) {
              const LO = (0, DO.c)(yO);
              switch (OO.kind) {
                case "completed":
                  FO(LO, EO);
                  break;
                case "pending":
                case "blocked":
                  cO.followForPage(OO.intentId, (() => {
                    wO.premiumCurrencyWalletStore.refresh(), FO(LO, EO)
                  }));
                  break;
                case "unknownPackage":
                  (0, DO.L)(yO, null);
                  break;
                case "failed":
                  OO.errorKey === kO.b.newPlayerDealUnavailable && (0, DO.L)(yO, null)
              }
            }(OO, EO, zO)
          })) : gO ? LO(zO.pack.packageId, null) : FO((0, DO.c)(EO), zO) && (0, bO.v)() && (0, bO.J)({
            amount: zO.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: zO.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  38346: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => CO
    });
    EO(38353);
    var kO = EO(1358),
      LO = EO(6631),
      zO = EO(1772),
      nO = EO(1284),
      dO = EO(1230),
      BO = EO.n(dO),
      HO = EO(1431),
      QO = EO(1674),
      hO = EO(1643),
      VO = EO(1868),
      tO = EO(4684);

    function gO(OO, yO) {
      return null === OO ? {
        name: yO("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : wO(OO)
    }

    function wO(OO) {
      var yO;
      return {
        name: null !== (yO = VO.b[OO].displayName) && void 0 !== yO ? yO : OO,
        previewUrl: (0, tO.c)(OO)
      }
    }
    var bO = EO(58),
      DO = EO(4794),
      UO = EO(1461),
      RO = EO(4038),
      KO = EO(4668),
      cO = EO(2531),
      FO = EO(2992),
      fO = EO(1768),
      GO = EO(1265);

    function ZO(OO) {
      let {
        className: yO,
        onBeforeOpen: EO
      } = OO;
      const {
        t: LO
      } = (0, kO.B)();
      return (0, cO.usePurchasesAllowed)() ? (0, GO.jsxs)(fO.j, {
        className: yO,
        onClick: () => {
          null === EO || void 0 === EO || EO(), (0, FO.r)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, GO.jsx)(QO.c, {
          name: "gift"
        }), " ", LO("store:sendGift")]
      }) : null
    }
    var vO = EO(38304);

    function JO(OO, yO, EO) {
      let kO = null;
      return null !== EO && (kO = EO.unlocked[yO] ? 0 : OO.superGems - EO.superGems), {
        pack: OO.pack,
        earnedBy: (0, GO.jsx)(RO.b, {
          amount: OO.superGems
        }),
        toGo: kO
      }
    }

    function pO(OO, yO) {
      (0, vO.h)((0, GO.jsx)(mO, {
        prize: OO,
        accruing: yO
      }))
    }

    function mO(OO) {
      let {
        prize: {
          pack: yO,
          earnedBy: EO,
          toGo: LO,
          topPlaces: zO
        },
        accruing: nO
      } = OO;
      const {
        t: dO
      } = (0, kO.B)(), HO = gO(yO, dO), hO = (0, bO.useMemo)((() => null === yO ? null : (0, DO.k)(yO)), [yO]), tO = function(OO, yO, EO) {
        if (null === yO) return null;
        if (0 === yO) return OO("seasonPass:giftingUnlocked");
        return EO ? OO("seasonPass:giftingPreviewLocked", {
          superGems: yO.toLocaleString()
        }) : OO("seasonPass:seasonOver")
      }(dO, LO, nO);
      return (0, GO.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, GO.jsx)(UO.c, {
          children: HO.name
        }), (0, GO.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, GO.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: EO
          }), (0, GO.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, GO.jsx)(QO.c, {
              name: "gift"
            }), dO("seasonPass:giftingTab")]
          })]
        }), (0, GO.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== hO && (0, GO.jsx)(vO.c, {
            outfit: hO
          }), null === hO && (0, GO.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, GO.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== HO.previewUrl && (0, GO.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: HO.previewUrl,
                alt: "",
                draggable: !1
              }), null === HO.previewUrl && (0, GO.jsx)(QO.c, {
                name: "crown"
              })]
            })
          })]
        }), null === yO && (0, GO.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: dO("seasonPass:giftingUltraCharacterText")
        }), null !== yO && void 0 !== zO && (0, GO.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, GO.jsx)(KO.d, {
            tier: VO.b[yO].tier
          }), dO("seasonPass:giftingTopPrizeText", {
            places: zO
          })]
        }), null !== tO && (0, GO.jsxs)("div", {
          className: BO()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === LO
          }),
          children: [(0, GO.jsx)(QO.c, {
            name: 0 === LO ? "check" : "lock"
          }), tO]
        }), 0 !== LO && nO && (0, GO.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, GO.jsx)(ZO, {
            onBeforeOpen: vO.e
          })
        })]
      })
    }
    var jO = EO(4945);

    function sO(OO) {
      let {
        config: yO,
        own: EO,
        accruing: LO
      } = OO;
      const {
        t: zO
      } = (0, kO.B)(), nO = (0, cO.usePurchasesAllowed)(), dO = (0, jO.i)(LO && nO);
      return (0, GO.jsxs)(HO.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "aside",
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, GO.jsxs)("div", {
          children: [(0, GO.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, GO.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: zO("seasonPass:giftingExplainerTitle")
            }), (0, GO.jsx)(hO.e, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, GO.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, GO.jsx)("li", {
                  children: zO("seasonPass:giftingUltraCharacterText")
                }), (0, GO.jsx)("li", {
                  children: zO("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, GO.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: zO("seasonPass:giftingExplainerText")
          })]
        }), (0, GO.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [yO.tiers.map(((OO, yO) => (0, GO.jsx)(oO, {
            prize: JO(OO, yO, EO),
            accruing: LO
          }, OO.pack))), (0, GO.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), yO.topPacks.map(((OO, yO) => {
            let {
              pack: kO,
              places: nO
            } = OO;
            return (0, GO.jsx)(oO, {
              prize: {
                pack: kO,
                earnedBy: zO("seasonPass:giftingTopPlaces", {
                  places: nO
                }),
                toGo: null !== EO && void 0 !== EO && EO.topPacksOwned[yO] ? 0 : null,
                topPlaces: nO
              },
              accruing: LO
            }, kO)
          })), (0, GO.jsx)(oO, {
            prize: {
              pack: null,
              earnedBy: zO("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: LO
          })]
        }), LO && (0, GO.jsx)(ZO, {
          className: "SeasonGiftingExplainerCta"
        }), dO && (0, GO.jsx)(jO.e, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function oO(OO) {
      let {
        prize: yO,
        accruing: EO
      } = OO;
      const {
        t: LO
      } = (0, kO.B)(), zO = gO(yO.pack, LO);
      return (0, GO.jsxs)("button", {
        type: "button",
        className: BO()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === yO.pack
        }),
        onClick: () => {
          pO(yO, EO)
        },
        children: [(0, GO.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== zO.previewUrl && (0, GO.jsx)("img", {
            src: zO.previewUrl,
            alt: "",
            draggable: !1
          }), null === zO.previewUrl && (0, GO.jsx)(QO.c, {
            name: "crown"
          })]
        }), (0, GO.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: zO.name
        }), (0, GO.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: yO.earnedBy
        })]
      })
    }
    EO(38356);
    var iO = EO(6640),
      lO = EO(4826),
      TO = EO(4626);

    function uO(OO) {
      var yO, EO;
      let {
        leaderboard: zO,
        config: dO,
        accruing: hO
      } = OO;
      const {
        t: VO
      } = (0, kO.B)(), gO = (0, LO.d)(zO), wO = (0, tO.c)((0, iO.g)(dO).pack), {
        userContext: bO
      } = (0, nO.d)(), DO = (0, iO.h)(dO.tiers, zO.own.superGems, bO.playerHasRank("developer"), !0 === zO.totalsForAll) ? zO.own.superGems : null, UO = dO.tiers.length, RO = void 0 !== zO.around && zO.around.length > 0 ? zO.around : null, KO = null !== RO && RO[0].rank > (null !== (yO = null === (EO = zO.entries.at(-1)) || void 0 === EO ? void 0 : EO.rank) && void 0 !== yO ? yO : 0) + 1;
      return (0, GO.jsxs)(HO.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, GO.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: VO("seasonPass:giftingLeaderboard")
        }), 0 === zO.entries.length && (0, GO.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: VO("seasonPass:giftingEmpty")
        }), zO.entries.length > 0 && (0, GO.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: zO.entries.map((OO => (0, GO.jsx)(qO, {
            entry: OO,
            totalsForAll: !0 === zO.totalsForAll,
            config: dO,
            accruing: hO,
            topPackUrl: wO,
            lastTier: UO
          }, OO.player.name)))
        }), null !== RO && (0, GO.jsxs)("div", {
          className: BO()("SeasonGiftingAround", {
            SeasonGiftingAroundPinned: !0 === zO.totalsForAll
          }),
          children: [KO && (0, GO.jsx)("span", {
            className: "SeasonGiftingAroundGap",
            "aria-hidden": "true",
            children: (0, GO.jsx)(QO.c, {
              name: "ellipsis"
            })
          }), (0, GO.jsx)("ol", {
            className: BO()("SeasonGiftingAroundRows", {
              SeasonGiftingAroundRowsFirst: !KO
            }),
            role: "list",
            children: RO.map((OO => (0, GO.jsx)(qO, {
              entry: OO,
              totalsForAll: !0 === zO.totalsForAll,
              config: dO,
              accruing: hO,
              topPackUrl: wO,
              lastTier: UO
            }, OO.player.name)))
          })]
        }), null === RO && null !== gO && (0, GO.jsxs)("div", {
          className: BO()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === zO.totalsForAll
          }),
          children: ["number" === typeof gO && (0, GO.jsxs)(GO.Fragment, {
            children: [(0, GO.jsx)("span", {
              className: "SeasonGiftingRank",
              children: gO.toLocaleString()
            }), (0, GO.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: VO("seasonPass:giftingYou")
            })]
          }), "unnumbered" === gO && (0, GO.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: VO("seasonPass:giftingYou")
          }), "unranked" === gO && (0, GO.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: VO("seasonPass:giftingNotRanked", {
              places: lO.e.toLocaleString()
            })
          }), (0, GO.jsx)(IO, {
            superGems: DO,
            lastTier: UO
          })]
        })]
      })
    }

    function qO(OO) {
      let {
        entry: yO,
        totalsForAll: EO,
        config: LO,
        accruing: zO,
        topPackUrl: nO,
        lastTier: dO
      } = OO;
      const {
        t: HO
      } = (0, kO.B)();
      return (0, GO.jsxs)("li", {
        className: BO()("SeasonGiftingRow", {
          SeasonGiftingRowOwn: yO.isOwn,
          SeasonGiftingRowTop: null !== yO.topPlace
        }),
        children: [(0, GO.jsx)("span", {
          className: "SeasonGiftingRank",
          children: yO.rank.toLocaleString()
        }), (0, GO.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, GO.jsx)(TO.d, {
            playerSocialPreview: {
              ...yO.player,
              location: {
                status: "offline"
              }
            },
            showLocation: !1
          })
        }), EO && (0, GO.jsx)(NO, {
          topPlace: yO.topPlace,
          config: LO,
          accruing: zO
        }), !EO && (0, GO.jsxs)(GO.Fragment, {
          children: [1 === yO.topPlace && (0, GO.jsx)("span", {
            className: "SeasonGiftingRowCrown",
            title: HO("seasonPass:giftingWinsCharacter"),
            "aria-label": HO("seasonPass:giftingWinsCharacter"),
            role: "img",
            children: (0, GO.jsx)(QO.c, {
              name: "crown"
            })
          }), null !== yO.topPlace && null !== nO && (0, GO.jsx)("img", {
            className: "SeasonGiftingRowCape",
            src: nO,
            alt: HO("seasonPass:giftingWinsCape"),
            title: HO("seasonPass:giftingWinsCape"),
            draggable: !1
          })]
        }), (0, GO.jsx)(IO, {
          superGems: yO.superGems,
          lastTier: dO
        })]
      })
    }
    const xO = {
      seasonGifting1GiftBot: "robot"
    };

    function NO(OO) {
      let {
        topPlace: yO,
        config: EO,
        accruing: LO
      } = OO;
      const {
        t: zO
      } = (0, kO.B)(), dO = (0, nO.d)().userContext.getOwnedCosmeticPacks();
      if (null === yO) return null;
      const HO = [];
      1 === yO && HO.push({
        key: "ultra",
        name: zO("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: zO("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const hO = [...EO.topPacks].sort(((OO, yO) => OO.places - yO.places));
      for (const {
          pack: kO,
          places: nO
        }
        of hO)
        if (yO <= nO) {
          var VO;
          const OO = wO(kO);
          HO.push({
            key: kO,
            name: OO.name,
            previewUrl: OO.previewUrl,
            icon: null !== (VO = xO[kO]) && void 0 !== VO ? VO : null,
            prize: {
              pack: kO,
              earnedBy: zO("seasonPass:giftingTopPlaces", {
                places: nO
              }),
              toGo: dO.includes(kO) ? 0 : null,
              topPlaces: nO
            }
          })
        } return (0, GO.jsx)(GO.Fragment, {
        children: HO.map((OO => {
          let {
            key: yO,
            name: EO,
            previewUrl: kO,
            icon: zO,
            prize: nO
          } = OO;
          return (0, GO.jsxs)("button", {
            type: "button",
            className: BO()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === zO
            }),
            title: EO,
            "aria-label": EO,
            onClick: () => {
              pO(nO, LO)
            },
            children: [null !== zO && (0, GO.jsx)(QO.c, {
              name: zO
            }), null === zO && null !== kO && (0, GO.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: kO,
              alt: "",
              draggable: !1
            })]
          }, yO)
        }))
      })
    }

    function IO(OO) {
      let {
        superGems: yO,
        lastTier: EO
      } = OO;
      const {
        t: LO
      } = (0, kO.B)();
      return null === yO ? (0, GO.jsx)(hO.e, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: LO("seasonPass:giftingTotalsHidden", {
          tier: EO
        })
      }) : (0, GO.jsx)(RO.b, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: yO
      })
    }

    function YO(OO) {
      var yO, EO;
      let {
        config: zO,
        own: nO,
        accruing: dO
      } = OO;
      const {
        t: hO
      } = (0, kO.B)(), VO = null !== (yO = null === nO || void 0 === nO ? void 0 : nO.superGems) && void 0 !== yO ? yO : 0, tO = null !== (EO = null === nO || void 0 === nO ? void 0 : nO.unlocked) && void 0 !== EO ? EO : [], gO = zO.tiers[zO.tiers.length - 1], DO = null !== nO && tO.every(Boolean), UO = Math.min((0, iO.d)(zO.tiers, VO), zO.tiers.length - 1);
      return (0, GO.jsxs)(HO.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, GO.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, GO.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: hO("seasonPass:giftingYourGifts")
          }), DO && dO && (0, GO.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: hO("seasonPass:giftingAllUnlocked")
          }), !dO && (0, GO.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: hO("seasonPass:seasonOver")
          })]
        }), null !== nO && (0, GO.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": hO("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": gO.superGems,
          "aria-valuenow": Math.min(VO, gO.superGems),
          "aria-valuetext": hO("seasonPass:giftingTotalA11y", {
            superGems: VO.toLocaleString()
          })
        }), (0, GO.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: zO.tiers.map(((OO, yO) => {
            const EO = wO(OO.pack),
              kO = (0, LO.c)(zO.tiers, yO, VO);
            return (0, GO.jsxs)(bO.Fragment, {
              children: [(0, GO.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, GO.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * kO + "%"
                  }
                }), null !== nO && yO === UO && (0, GO.jsx)(HO.b, {
                  level: 3,
                  surface: "raised",
                  as: "span",
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": kO
                  },
                  children: (0, GO.jsx)(RO.b, {
                    amount: VO
                  })
                })]
              }), (0, GO.jsxs)("button", {
                type: "button",
                className: BO()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: tO[yO]
                }),
                onClick: () => {
                  pO(JO(OO, yO, nO), dO)
                },
                children: [(0, GO.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, GO.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: hO("seasonPass:previewTier", {
                      tier: yO + 1
                    })
                  }), null !== EO.previewUrl && (0, GO.jsx)("img", {
                    src: EO.previewUrl,
                    alt: "",
                    draggable: !1
                  }), tO[yO] && (0, GO.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: hO("seasonPass:giftingUnlocked"),
                    children: (0, GO.jsx)(QO.c, {
                      name: "check"
                    })
                  })]
                }), (0, GO.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: EO.name
                }), (0, GO.jsx)(RO.b, {
                  className: "SeasonGiftingRoadAmount",
                  amount: OO.superGems
                })]
              })]
            }, OO.pack)
          }))
        })]
      })
    }
    var XO = EO(38360),
      aO = EO(6648);

    function CO(OO) {
      let {
        seasonId: yO,
        config: EO,
        accruing: dO
      } = OO;
      const {
        t: BO
      } = (0, kO.B)(), {
        state: HO,
        retry: QO
      } = (0, aO.d)(yO, !0), hO = (0, nO.d)().userContext.getOwnedCosmeticPacks(), VO = "loaded" === HO.status ? {
        superGems: HO.leaderboard.own.superGems,
        unlocked: (0, LO.f)(EO.tiers, HO.leaderboard.own.superGems, hO),
        topPacksOwned: EO.topPacks.map((OO => {
          let {
            pack: yO
          } = OO;
          return hO.includes(yO)
        }))
      } : null;
      return (0, GO.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, GO.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === HO.status && (0, GO.jsxs)(GO.Fragment, {
            children: [(0, GO.jsx)(YO, {
              config: EO,
              own: null,
              accruing: dO
            }), (0, GO.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, GO.jsx)(zO.d, {})
            })]
          }), "error" === HO.status && (0, GO.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, GO.jsx)(XO.b, {
              message: BO("seasonPass:errorLoadGifting"),
              onRetry: QO
            })
          }), "loaded" === HO.status && null !== VO && (0, GO.jsxs)(GO.Fragment, {
            children: [(0, GO.jsx)(YO, {
              config: EO,
              own: VO,
              accruing: dO
            }), (0, GO.jsx)(uO, {
              leaderboard: HO.leaderboard,
              config: EO,
              accruing: dO
            })]
          })]
        }), (0, GO.jsx)(sO, {
          config: EO,
          own: VO,
          accruing: dO
        })]
      })
    }
  },
  38291: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => dO
    });
    var kO = EO(1358),
      LO = EO(4978),
      zO = EO(1768),
      nO = EO(1265);

    function dO(OO) {
      let {
        count: yO,
        claiming: EO
      } = OO;
      const {
        t: dO
      } = (0, kO.B)();
      return 0 === yO ? null : (0, nO.jsx)(zO.j, {
        className: "SeasonPassClaimAllButton",
        loading: EO,
        onClick: () => {
          LO.e.claimAll().catch((OO => {
            console.error("Failed to claim all season pass rewards", OO)
          }))
        },
        children: dO("seasonPass:claimAll", {
          count: yO
        })
      })
    }
  },
  38360: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => nO
    });
    var kO = EO(1358),
      LO = EO(1768),
      zO = EO(1265);

    function nO(OO) {
      let {
        message: yO,
        onRetry: EO
      } = OO;
      const {
        t: nO
      } = (0, kO.B)();
      return (0, zO.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, zO.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: yO
        }), (0, zO.jsx)(LO.d, {
          className: "SeasonPassScreenRetry",
          onClick: EO,
          children: nO("seasonPass:retry")
        })]
      })
    }
  },
  38339: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => zO
    });
    const kO = {
        left: 1,
        right: 1
      },
      LO = {
        left: 0,
        right: 0
      };

    function zO(OO, yO, EO, zO, nO) {
      const dO = Math.max(0, Math.min(1, nO));
      if (OO < yO) return kO;
      const BO = zO && yO < EO;
      return OO === yO ? BO ? {
        left: 1,
        right: Math.min(1, 2 * dO)
      } : kO : BO && OO === yO + 1 ? {
        left: 0 === yO ? dO : Math.max(0, 2 * dO - 1),
        right: 0
      } : LO
    }
  },
  37808: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => QO,
      h: () => HO
    });
    var kO = EO(399),
      LO = EO(37780),
      zO = EO(1358),
      nO = EO(4200),
      dO = EO(1265);
    const BO = {
      appStore: {
        name: LO.j.appStore,
        ...kO.Jb.appStore
      },
      googlePlay: {
        name: LO.j.googlePlay,
        ...kO.Jb.googlePlay
      },
      discord: {
        name: LO.j.discord,
        ...kO.Jb.discord
      }
    };

    function HO(OO) {
      let {
        warning: yO,
        subscriptions: EO
      } = OO;
      const {
        t: kO
      } = (0, zO.B)();
      return null !== EO && 0 === EO.length ? (0, dO.jsx)(dO.Fragment, {
        children: kO(yO)
      }) : (0, dO.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [kO(yO), null === EO && (0, dO.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: kO("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== EO && (0, dO.jsxs)(dO.Fragment, {
          children: [(0, dO.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: kO("auth:deleteAccountStoreSubscriptions")
          }), (0, dO.jsx)(nO.d, {
            className: "DeleteAccountSubtitleLinks",
            links: EO.map((OO => {
              let {
                store: yO,
                managementUrl: EO
              } = OO;
              return {
                ...BO[yO],
                url: EO
              }
            }))
          })]
        })]
      })
    }

    function QO(OO) {
      let {
        deletion: yO
      } = OO;
      const {
        t: EO,
        selectedLanguage: kO
      } = (0, zO.B)(), LO = OO => null === OO ? "" : (0, zO.h)(kO.code, yO.message, OO, {
        dateStyle: "medium"
      });
      return (0, dO.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [EO(yO.message, {
          date: LO(yO.erasesAt),
          until: LO(yO.keptUntil),
          reviewDate: LO(yO.reviewAt)
        }), (0, dO.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: EO("auth:accountDeletionFooter")
        })]
      })
    }
  },
  37875: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => hO
    });
    var kO = EO(58),
      LO = EO(21),
      zO = EO(1069),
      nO = EO(1358),
      dO = EO(1085),
      BO = EO(1077);
    var HO = EO(9224),
      QO = EO(1265);

    function hO() {
      const {
        t: OO
      } = (0, nO.B)(), {
        clientEscMenuOptions: yO
      } = (0, LO.r)(["clientEscMenuOptions"]), EO = (0, BO.p)(zO.f), hO = (0, kO.useRef)({
        landscape: !1,
        portrait: !1
      });
      hO.current.landscape ||= (0, dO.b)(), hO.current.portrait ||= (0, dO.e)();
      const VO = function(OO, yO, EO) {
        return OO ? yO ? ["portrait", "landscape"] : ["portrait"] : EO ? ["landscape", "portrait"] : ["landscape"]
      }(EO, hO.current.landscape, hO.current.portrait);
      return (0, QO.jsx)(QO.Fragment, {
        children: VO.map((EO => {
          const kO = function(OO) {
              return "portrait" === OO ? "cameraFOVPortrait" : "cameraFOV"
            }(EO),
            nO = "portrait" === EO || VO.length > 1,
            dO = OO("portrait" === EO ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, QO.jsx)(HO.i, {
            name: nO ? `${OO("settingsMenu:fieldOfView")} (${dO})` : OO("settingsMenu:fieldOfView"),
            min: zO.d,
            max: zO.c,
            step: 1,
            initValue: yO[kO],
            onChange: OO => {
              LO.e.setClientEscMenuOptions("cameraFOVPortrait" === kO ? {
                cameraFOVPortrait: OO
              } : {
                cameraFOV: OO
              })
            }
          }, EO)
        }))
      })
    }
  },
  37897: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => tO
    });
    var kO = EO(58),
      LO = EO(21),
      zO = EO(92),
      nO = EO(6444),
      dO = EO(1358),
      BO = EO(37905),
      HO = EO(1768),
      QO = EO(1759),
      hO = EO(9224),
      VO = EO(1265);

    function tO() {
      var OO;
      const {
        t: yO
      } = (0, dO.B)(), {
        clientEscMenuOptions: EO
      } = (0, LO.r)(["clientEscMenuOptions"]), [zO, HO] = (0, kO.useState)(!1), [tO, wO] = (0, kO.useState)(!1), bO = () => {
        HO((0, BO.u)()), wO((0, nO.e)("pixelScale"))
      };
      (0, kO.useEffect)((() => (bO(), (0, BO.E)(bO))), []), (0, QO.g)("appManagerUpdated|clientEscMenuOptions", bO);
      const DO = EO.pixelSmoothing && (tO || zO) ? (0, VO.jsx)(gO, {
        on: !tO
      }) : null;
      return (0, VO.jsx)(hO.i, {
        name: yO("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (OO = EO.pixelScale) && void 0 !== OO ? OO : 1,
        onChange: OO => {
          const yO = OO !== LO.e.get("clientEscMenuOptions").pixelScale || (0, BO.q)();
          yO && (0, nO.i)("pixelScale"), LO.e.setClientEscMenuOptions({
            pixelScale: OO
          }), yO && (0, BO.f)()
        },
        circleInfoText: yO("settingsMenu:pixelScaleInfo"),
        note: zO ? yO("settingsMenu:pixelScaleLowered") : void 0,
        format: OO => `${OO}x`,
        labelAction: DO
      })
    }

    function gO(OO) {
      let {
        on: yO
      } = OO;
      const {
        t: EO
      } = (0, dO.B)();
      return (0, VO.jsx)(HO.X, {
        ariaLabel: EO("settingsMenu:pixelScaleAutoLabel"),
        active: yO,
        pressed: yO,
        onClick: () => {
          yO ? (0, nO.i)("pixelScale") : ((0, nO.b)("pixelScale"), LO.e.setClientEscMenuOptions({
            pixelScale: (0, zO.getDeviceDefaultPixelScale)()
          })), (0, BO.f)()
        },
        children: EO("settingsMenu:pixelScaleAuto")
      })
    }
  },
  37865: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => tO
    });
    var kO = EO(58),
      LO = EO(1358),
      zO = EO(21),
      nO = EO(1759),
      dO = EO(2955),
      BO = EO(2944),
      HO = EO(2762),
      QO = EO(1768),
      hO = EO(1265);
    const VO = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function tO() {
      const {
        t: OO
      } = (0, LO.B)(), yO = (0, HO.e)(), {
        mobilePushNotificationsCanAsk: EO
      } = (0, zO.r)(["mobilePushNotificationsCanAsk"]), [tO, gO] = (0, kO.useState)(null), [wO, bO] = (0, kO.useState)(!1), [DO, UO] = (0, kO.useState)(null), [RO, KO] = (0, kO.useState)(!1), cO = (0, kO.useCallback)((() => {
        (0, dO.c)().then((OO => {
          yO.current && (gO(OO), bO(!1))
        })).catch((OO => {
          console.error("Failed to load push notification targets:", OO), yO.current && bO(!0)
        }))
      }), [yO]), FO = (0, kO.useCallback)((() => {
        (0, BO.f)().then((OO => {
          yO.current && UO((() => OO))
        }))
      }), [yO]);
      (0, kO.useEffect)((() => {
        cO()
      }), [cO]), (0, kO.useEffect)((() => {
        FO()
      }), [FO, EO]), (0, nO.g)(dO.i, cO);
      const fO = null === tO ? [] : Object.keys(VO).filter((OO => tO[OO] > 0));
      return (0, hO.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, hO.jsx)("div", {
          className: "SliderText",
          children: OO("notificationSettings:pushNotifications")
        }), null === tO && wO && (0, hO.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: OO("notificationSettings:pushTargetsLoadFailed")
        }), null !== tO && 0 === fO.length && (0, hO.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: OO("notificationSettings:pushTargetsNone")
        }), fO.length > 0 && (0, hO.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: fO.map((yO => {
            var EO;
            return (0, hO.jsx)("li", {
              children: OO(VO[yO], {
                count: null !== (EO = null === tO || void 0 === tO ? void 0 : tO[yO]) && void 0 !== EO ? EO : 0
              })
            }, yO)
          }))
        }), null !== DO && (0, hO.jsx)(QO.d, {
          className: "PushNotificationSettingsButton",
          loading: RO,
          onClick: () => {
            KO(!0), DO().catch((OO => {
              console.error("Failed to turn on push notifications:", OO)
            })).finally((() => {
              yO.current && (KO(!1), FO())
            }))
          },
          children: OO("notificationSettings:pushTurnOn")
        })]
      })
    }
  },
  37802: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => hO
    });
    var kO = EO(58),
      LO = EO(2531),
      zO = EO(1358),
      nO = EO(4881),
      dO = EO(4919),
      BO = EO(3990),
      HO = EO(1768),
      QO = EO(1265);

    function hO(OO) {
      let {
        subscribable: yO,
        days: EO,
        price: hO,
        buying: VO,
        onBuyDays: tO
      } = OO;
      const {
        t: gO
      } = (0, zO.B)(), [wO, bO] = (0, kO.useState)(LO.subscriptionsSold), DO = (0, nO.i)(yO && wO);
      return (0, QO.jsxs)(QO.Fragment, {
        children: [yO && (0, QO.jsx)("div", {
          className: "AccountSettingsHyperRankSubscribe",
          children: (0, QO.jsx)(dO.e, {
            onOfferedChange: bO,
            source: "accountSettings"
          })
        }), DO && (0, QO.jsx)(nO.e, {
          days: EO,
          price: hO,
          disabled: VO,
          onClick: tO
        }), !DO && (0, QO.jsxs)(HO.j, {
          className: "AccountSettingsHyperRankProlong",
          loading: VO,
          onClick: tO,
          children: [(0, QO.jsx)(BO.h, {}), gO("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: EO,
            price: hO
          })]
        })]
      })
    }
  },
  38012: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => KO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(1768),
      dO = EO(38018),
      BO = EO(2436),
      HO = EO(2498),
      QO = EO(6153),
      hO = EO(21),
      VO = EO(1235),
      tO = EO(2400),
      gO = EO(9224),
      wO = EO(4082),
      bO = EO(38027),
      DO = EO(11939),
      UO = EO(1030),
      RO = EO(1265);
    const KO = (0, kO.memo)((function() {
      const {
        clientEscMenuOptions: OO
      } = (0, hO.r)(["clientEscMenuOptions"]), {
        recording: yO,
        clipping: EO,
        hasClipBuffer: LO
      } = (0, HO.k)("replayRecorder"), KO = (0, HO.h)("connectedGame", (OO => OO.replay)), cO = (0, QO.l)(), FO = !1 === (0, wO.k)("canRecordReplays"), fO = !(0, bO.j)();
      (0, kO.useEffect)((() => {
        BO.gameBridge.send("setRecorderPrefs", {
          clipping: OO.enableClipping,
          clipSeconds: OO.clipDurationSeconds
        })
      }), [OO.enableClipping, OO.clipDurationSeconds]);
      const GO = cO || KO,
        ZO = !GO && !FO && !fO,
        vO = yO || ZO,
        JO = ZO,
        pO = JO && EO && !yO;

      function mO() {
        vO && BO.gameBridge.send("toggleRecording", null)
      }
      return (0, RO.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, RO.jsxs)("div", {
          className: "SettingBox",
          children: [(0, RO.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: yO ? (0, RO.jsxs)(RO.Fragment, {
              children: [(0, RO.jsxs)(nO.N, {
                className: "ReplayViewerCategoryButton",
                onClick: mO,
                disabled: !vO,
                children: [(0, RO.jsx)("span", {
                  children: "Stop Recording"
                }), (0, RO.jsx)(tO.c, {
                  noaAction: "recordGame"
                })]
              }), (0, RO.jsx)(dO.d, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, RO.jsxs)(nO.d, {
              className: "ReplayViewerCategoryButton",
              onClick: mO,
              disabled: !vO,
              children: [(0, RO.jsx)("span", {
                children: "Start Recording"
              }), (0, RO.jsx)(tO.c, {
                noaAction: "recordGame"
              })]
            })
          }), fO && (0, RO.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: DO.c.appCantSave.text
          }), FO && !fO && (0, RO.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), GO && !yO && !fO && (0, RO.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, RO.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, RO.jsx)(gO.d, {
            label: "Enable clipping",
            checked: OO.enableClipping,
            disabled: !JO,
            onClick: function(OO) {
              JO && hO.e.setClientEscMenuOptions({
                enableClipping: OO
              })
            },
            className: zO()({
              SettingBoxDisabled: !JO
            })
          }), (0, RO.jsx)(gO.i, {
            name: "Clip duration (seconds)",
            min: UO.o,
            max: UO.k,
            step: UO.d,
            initValue: OO.clipDurationSeconds,
            onChange: function(OO) {
              hO.e.setClientEscMenuOptions({
                clipDurationSeconds: OO
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !JO || !OO.enableClipping
          })]
        }), (0, RO.jsxs)("div", {
          className: "SettingBox",
          children: [(0, RO.jsxs)(nO.d, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              pO && BO.gameBridge.send("saveClip", null)
            },
            disabled: !pO,
            children: [(0, RO.jsx)("span", {
              children: "Record clip"
            }), (0, RO.jsx)(tO.c, {
              noaAction: "recordClip"
            })]
          }), OO.enableClipping && !LO && JO && !yO && (0, RO.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), yO && (0, RO.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, RO.jsxs)("div", {
          className: "SettingBox",
          children: [(0, RO.jsxs)(nO.d, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, QO.k)(!0), VO.c.close()
            },
            disabled: cO,
            children: [(0, RO.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, RO.jsx)(tO.c, {
              noaAction: "replayViewerOpen"
            })]
          }), cO && (0, RO.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, RO.jsxs)("div", {
          className: "SettingBox",
          children: [(0, RO.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, RO.jsx)("iframe", {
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
  37684: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => DO,
      f: () => tO,
      j: () => bO,
      k: () => wO,
      l: () => UO
    });
    var kO = EO(2382),
      LO = EO(37686),
      zO = EO(692),
      nO = EO(21),
      dO = EO(2436),
      BO = EO(6435),
      HO = EO(32),
      QO = EO(6311);
    const hO = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function VO(OO) {
      return hO.has(OO) ? dO.gameBridge.lookup("GK", null) : null
    }

    function tO(OO) {
      if (!(0, zO.C)(nO.e.get("clientEscMenuOptions")[OO])) return nO.e.get("clientEscMenuOptions")[OO];
      const yO = VO(OO);
      return null !== yO ? yO[hO.get(OO)] : HO.i.getItem(OO)
    }

    function gO(OO, yO, EO) {
      return null !== EO && OO >= yO && EO > OO
    }

    function wO(OO) {
      let yO, EO = null;
      const nO = {
        own(nO) {
          const dO = function(OO, yO) {
            if ((0, zO.C)(HO.i.getItem(OO))) return null;
            const EO = "vertical" === hO.get(OO) ? 1 : 0;
            return (0, kO.c)((0, BO.g)()[EO], yO[EO], (0, LO.c)(yO)[EO])
          }(OO, nO);
          return void 0 !== yO && dO === yO || (EO = dO), EO
        },
        toSave(OO, EO, kO) {
          const LO = nO.own(kO);
          return yO = gO(OO, EO, LO) ? LO : OO, yO
        }
      };
      return nO
    }

    function bO(OO, yO, EO) {
      return kO => {
        const LO = yO.own(EO);
        return gO(kO, OO, LO) ? `\u2066${`${LO}\xa0\u2192\xa0${kO}`}\u2069` : String(kO)
      }
    }

    function DO(OO, yO) {
      return !0 === OO.showFog && OO.fogChunkDistance > yO
    }

    function UO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : yO;
      if ("useTouchControls" === OO) return void(0, QO.b)(yO);
      OO in nO.e.get("clientEscMenuOptions") && nO.e.setClientEscMenuOptions({
        [OO]: yO
      });
      const kO = VO(OO);
      null !== kO && dO.gameBridge.send("setChunkAddDistance", {
        ...kO,
        [hO.get(OO)]: yO
      }), HO.i.setItem(OO, EO)
    }
  },
  37881: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => LO
    });
    var kO = EO(37890);

    function LO(OO, yO, EO, LO, zO, nO) {
      return nO ? {
        translationKey: "ios27WebGpuPause:graphicsLabel",
        checked: !1,
        disabled: !0
      } : (0, kO.d)(EO, LO) && !0 === yO ? {
        translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
        checked: !0,
        disabled: !0
      } : {
        translationKey: !1 !== yO ? "settingsMenu:newWebGpu" : zO ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
        checked: OO && !1 !== yO,
        disabled: !0 !== yO
      }
    }
  },
  38075: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => vk
    });
    var kO = EO(1431),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(1235),
      dO = EO(1768),
      BO = EO(399),
      HO = EO(5107),
      QO = EO(92),
      hO = EO(11658),
      VO = EO(2436),
      tO = EO(2498),
      gO = EO(38077),
      wO = EO(404),
      bO = EO(38087),
      DO = EO(1603),
      UO = EO(5922),
      RO = EO(692),
      KO = EO(1674),
      cO = EO(2574),
      FO = EO(7374),
      fO = EO(1265);

    function GO(OO) {
      let {
        item: yO,
        size: EO
      } = OO;
      const {
        image: kO,
        schematicId: LO,
        imageColour: zO
      } = yO;
      if (LO) return (0, fO.jsx)("div", {
        className: "ShopSchematic",
        style: EO && {
          width: `${EO.width}rem`,
          height: `${EO.height}rem`
        },
        children: (0, fO.jsx)(FO.b, {
          game: {
            schematicId: LO
          }
        })
      });
      var nO, dO, BO;
      if ((0, cO.g)(kO)) return EO ? (0, fO.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${EO.width}rem`,
          height: "0",
          minHeight: `${EO.height}rem`
        },
        children: (0, fO.jsx)(cO.c, {
          itemName: kO,
          amount: null !== (nO = yO.amount) && void 0 !== nO ? nO : 0,
          amountFontSize: EO.height / 4 + "rem",
          enchantmentTier: null === (dO = yO.enchant) || void 0 === dO ? void 0 : dO.tier
        })
      }) : (0, fO.jsx)(cO.c, {
        itemName: kO,
        amount: 0,
        enchantmentTier: null === (BO = yO.enchant) || void 0 === BO ? void 0 : BO.tier
      });
      const HO = kO.slice(-4);
      return ".jpg" === HO || ".png" === HO ? (0, fO.jsx)(ZO, {
        image: kO,
        width: null === EO || void 0 === EO ? void 0 : EO.width
      }) : (0, fO.jsx)(KO.c, {
        name: kO,
        className: "SelectedItemImage",
        style: {
          color: zO
        }
      })
    }

    function ZO(OO) {
      let {
        image: yO,
        width: EO
      } = OO;
      const {
        gameNameWithVariation: kO
      } = (0, tO.k)("connectedGame"), LO = yO.endsWith(".jpg");
      return (0, fO.jsx)("img", {
        className: zO()({
          ShopPixelImage: !LO
        }),
        style: void 0 === EO ? void 0 : {
          width: `${LO?1.6*EO:EO}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,wO.Cb)(kO)}/${yO}`,
        alt: yO,
        draggable: !1
      })
    }
    var vO = EO(24),
      JO = EO(1759),
      pO = EO(4082),
      mO = EO(2648),
      jO = EO(37742),
      sO = EO(2391),
      oO = EO(38089),
      iO = EO(2086),
      lO = EO(58),
      TO = EO(1358),
      uO = EO(1409),
      qO = EO(393),
      xO = EO(2070),
      NO = EO(11763),
      IO = EO(4096),
      YO = EO(4102),
      XO = EO(38092);
    const aO = [{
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

    function CO(OO) {
      for (const {
          threshold: yO,
          suffix: EO
        }
        of aO)
        if (OO >= yO) {
          const kO = OO / yO;
          return kO >= 100 ? `${Math.floor(kO)}${EO}` : kO >= 10 ? `${kO.toFixed(1).replace(/\.0$/,"")}${EO}` : `${kO.toFixed(2).replace(/\.?0+$/,"")}${EO}`
        } return String(OO)
    }
    var PO = EO(1772),
      rO = EO(4740);
    const WO = {
        normal: "0.8em",
        big: "1em"
      },
      AO = (0, lO.memo)((function(OO) {
        let {
          item: yO,
          amount: EO = 0,
          size: kO = "normal",
          tier: LO = null
        } = OO;
        return (0, fO.jsx)("div", {
          className: zO()("SmpSlot", `SmpSlot-${kO}`),
          children: yO && (0, fO.jsx)(cO.c, {
            itemName: yO,
            amount: EO > 1 ? EO : 0,
            amountFontSize: WO[kO],
            enchantmentTier: LO
          })
        })
      }));

    function eO(OO) {
      let {
        enchant: yO
      } = OO;
      const EO = yO ? (0, gO.f)(yO.enchantments) : [];
      return 0 === EO.length ? null : (0, fO.jsx)("small", {
        className: "SmpEnchantments",
        children: EO.map((OO => {
          let [EO, kO] = OO;
          return (0, fO.jsxs)("span", {
            children: [(0, fO.jsx)(sO.b, {
              text: [{
                icon: (0, gO.d)(EO, null === yO || void 0 === yO ? void 0 : yO.enchantmentData)
              }]
            }), (0, gO.e)(EO, kO)]
          }, EO)
        }))
      })
    }

    function SO(OO) {
      let {
        amount: yO,
        exact: EO = !1,
        className: kO
      } = OO;
      return (0, fO.jsxs)("span", {
        className: zO()("SmpGold", kO),
        children: [(0, fO.jsx)("span", {
          className: "SmpCoin",
          children: (0, fO.jsx)(cO.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), EO ? yO.toLocaleString("en-US") : CO(yO)]
      })
    }

    function MO(OO) {
      let {
        count: yO = 5,
        grid: EO = !1
      } = OO;
      return (0, fO.jsx)("div", {
        className: EO ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: yO
        }, ((OO, yO) => (0, fO.jsxs)("div", {
          className: zO()(EO ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, fO.jsx)("div", {
            className: zO()("SmpSlot", EO ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, fO.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, fO.jsx)("b", {}), (0, fO.jsx)("small", {})]
          }), (0, fO.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, yO)))
      })
    }

    function Oy(OO) {
      let {
        title: yO,
        children: EO
      } = OO;
      return (0, fO.jsxs)(kO.b, {
        level: 2,
        surface: "raised",
        className: "SmpEmpty",
        children: [(0, fO.jsx)("b", {
          children: yO
        }), EO && (0, fO.jsx)("small", {
          children: EO
        })]
      })
    }

    function yy(OO) {
      let {
        entry: yO
      } = OO;
      return (0, fO.jsx)(Oy, {
        title: (0, fO.jsx)(sO.b, {
          text: yO.item.customTitle
        }),
        children: (0, fO.jsx)(sO.b, {
          text: yO.item.description
        })
      })
    }

    function Ey(OO) {
      return (0, fO.jsx)(rO.c, {
        ...OO,
        className: zO()("SmpChoice", OO.className),
        reselectable: !0
      })
    }

    function ky() {
      return (0, fO.jsx)("span", {
        className: "SmpLoader",
        children: (0, fO.jsx)(PO.d, {})
      })
    }

    function Ly(OO) {
      let {
        value: yO,
        onChange: EO,
        min: kO = 1,
        max: LO,
        step: zO = 1,
        label: nO
      } = OO;
      const dO = (0, lO.useRef)(null),
        BO = (0, lO.useRef)(yO);
      BO.current = yO;
      const [HO, QO] = (0, lO.useState)(null), hO = OO => Math.max(kO, Math.min(LO, Math.floor(OO))), VO = OO => {
        const yO = BO.current,
          kO = "function" === typeof zO ? zO(yO, OO) : zO,
          LO = hO(yO + kO * OO);
        BO.current = LO, EO(LO)
      };
      (0, lO.useEffect)((() => {
        if (null === HO) return;
        let OO;
        const yO = () => {
            QO(null)
          },
          EO = setTimeout((() => {
            OO = setInterval((() => {
              VO(HO);
              const OO = BO.current;
              (HO > 0 ? OO >= LO : OO <= kO) && yO()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", yO), window.addEventListener("pointercancel", yO), window.addEventListener("blur", yO), () => {
          clearTimeout(EO), clearInterval(OO), window.removeEventListener("pointerup", yO), window.removeEventListener("pointercancel", yO), window.removeEventListener("blur", yO)
        }
      }), [HO]), (0, lO.useEffect)((() => {
        const OO = dO.current;
        OO && document.activeElement !== OO && OO.value !== String(yO) && (OO.value = String(yO))
      }), [yO]), (0, lO.useEffect)((() => {
        const OO = dO.current;
        if (!OO) return;
        const yO = () => {
          OO.value = String(BO.current)
        };
        return OO.addEventListener("blur", yO), () => {
          OO.removeEventListener("blur", yO)
        }
      }), []);
      const tO = OO => (0, fO.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${OO>0?"More":"Less"} ${nO}`,
        disabled: OO > 0 ? yO >= LO : yO <= kO,
        onPointerDown: yO => {
          0 === yO.button && (VO(OO), QO(OO))
        },
        onKeyDown: yO => {
          "Enter" !== yO.key && " " !== yO.key || VO(OO)
        },
        onContextMenu: OO => {
          OO.preventDefault()
        },
        children: OO > 0 ? "+" : "\u2212"
      });
      return (0, fO.jsxs)("div", {
        className: "SmpStepper",
        children: [tO(-1), (0, fO.jsx)(iO.d, {
          className: "SmpStepperInput",
          domRef: dO,
          defaultValue: String(yO),
          ariaLabel: nO,
          type: "text",
          blurOnEnter: !0,
          onValueChange: OO => {
            const yO = OO.replace(/[^\d]/g, "");
            dO.current && yO !== OO && (dO.current.value = yO), "" !== yO && EO(hO(Number(yO)))
          }
        }), tO(1)]
      })
    }

    function zy(OO) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, OO))) - 1))
    }
    var ny = EO(38100),
      dy = EO(709);
    const By = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    dy.u, wO.vc.length;
    new Map;
    var Hy = EO(5807);

    function Qy(OO, yO) {
      var EO;
      return yO && (null === (EO = OO[yO]) || void 0 === EO ? void 0 : EO.smp) || null
    }

    function hy(OO, yO) {
      const EO = [];
      for (const LO of (0, XO.j)(OO)) {
        var kO;
        const zO = OO[LO];
        (null === (kO = zO.smp) || void 0 === kO ? void 0 : kO.kind) === yO && EO.push({
          key: LO,
          item: zO,
          meta: zO.smp
        })
      }
      return EO
    }

    function Vy(OO, yO) {
      var EO;
      return null !== (EO = hy(OO, yO)[0]) && void 0 !== EO ? EO : null
    }
    const ty = "50% 0% 50% 0%",
      gy = [{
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

    function wy(OO) {
      const yO = OO - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: EO,
          suffix: kO
        }
        of gy)
        if (yO >= EO) return `${Math.floor(yO/EO)}${kO}`;
      return "<1s"
    }

    function by(OO) {
      const yO = OO.map(hO.c),
        EO = [];
      return yO.forEach(((OO, kO) => {
        const LO = function(OO) {
            const yO = OO.match(/\d+/);
            return yO ? Number(yO[0]) : 0
          }(OO),
          zO = kO === yO.length - 1;
        (zO || 1 === LO || 10 === LO || 100 === LO) && EO.push({
          label: OO,
          quantity: LO,
          isAll: zO
        })
      })), EO
    }
    let Dy = null;

    function Uy(OO, yO) {
      const EO = yO.trim().toLowerCase();
      if (!EO) return [];
      const kO = OO => {
          if (OO === EO) return 0;
          if (OO.startsWith(EO)) return 1;
          const yO = OO.indexOf(EO);
          return -1 === yO ? -1 : 2 + yO
        },
        LO = [];
      for (const dO of OO) {
        const OO = [kO(dO.lowerLabel), kO(dO.lowerName)].filter((OO => -1 !== OO));
        OO.length && LO.push({
          item: dO,
          rank: Math.min(...OO)
        })
      }
      if (LO.length > 0) return LO.sort(((OO, yO) => OO.rank - yO.rank)).map((OO => OO.item));
      const zO = [...EO],
        nO = OO => {
          let yO = 0;
          for (const EO of zO) {
            if (yO = OO.indexOf(EO, yO), -1 === yO) return !1;
            yO++
          }
          return !0
        };
      return OO.filter((OO => nO(OO.lowerLabel) || nO(OO.lowerName)))
    }

    function Ry(OO, yO) {
      var EO;
      return null !== (EO = null === OO || void 0 === OO ? void 0 : OO[yO]) && void 0 !== EO ? EO : yO
    }

    function Ky(OO, yO) {
      const EO = OO.userInput;
      return void 0 !== yO && "dropdown" === (null === EO || void 0 === EO ? void 0 : EO.type) && EO.dropdownOptions.map(hO.c).includes(yO) ? yO : function(OO) {
        const yO = OO.userInput;
        if ("dropdown" !== (null === yO || void 0 === yO ? void 0 : yO.type) || 0 === yO.dropdownOptions.length) return null;
        const EO = yO.dropdownOptions.map(hO.c);
        return yO.initialValue && EO.includes(yO.initialValue) ? yO.initialValue : EO[EO.length - 1]
      }(OO)
    }

    function cy(OO) {
      return void 0 === OO ? "" : JSON.stringify(OO)
    }
    const Fy = (0, lO.createContext)(null);

    function fy() {
      return (0, lO.useContext)(Fy)
    }
    var Gy = EO(5155);
    const Zy = (0, lO.memo)((function(OO) {
        let {
          name: yO,
          label: EO,
          onPick: kO
        } = OO;
        return (0, fO.jsxs)("button", {
          type: "button",
          className: "SmpCatalogueTile",
          title: EO,
          onClick: () => {
            kO(yO)
          },
          children: [(0, fO.jsx)(AO, {
            item: yO,
            size: "big"
          }), (0, fO.jsx)("span", {
            children: EO
          })]
        })
      })),
      vy = (0, lO.memo)((function(OO) {
        let {
          items: yO,
          query: EO,
          onPick: kO
        } = OO;
        const {
          t: LO
        } = (0, TO.B)(), [zO, nO] = (0, lO.useState)(new Set), dO = (0, lO.useMemo)((() => function(OO) {
          const yO = new Map;
          for (const EO of OO) {
            let OO = yO.get(EO.category);
            OO || (OO = [], yO.set(EO.category, OO)), OO.push(EO)
          }
          return [...By, "other"].filter((OO => yO.has(OO))).map((OO => ({
            category: OO,
            items: yO.get(OO)
          })))
        }(yO)), [yO]), BO = (0, lO.useMemo)((() => Uy(yO, EO).slice(0, 60)), [yO, EO]);
        return EO.trim() ? 0 === BO.length ? (0, fO.jsx)(Oy, {
          title: LO("smpShop:noItemsFound", {
            query: EO.trim()
          }),
          children: LO("smpShop:tryShorterName")
        }) : (0, fO.jsx)(Gy.b, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: ty,
          observerUpdateDeps: [EO],
          children: BO.map((OO => (0, fO.jsx)(Zy, {
            name: OO.name,
            label: OO.label,
            onPick: kO
          }, OO.name)))
        }) : (0, fO.jsx)(fO.Fragment, {
          children: dO.map((OO => {
            let {
              category: yO,
              items: EO
            } = OO;
            const dO = zO.has(yO) || EO.length <= 48,
              BO = dO ? EO : EO.slice(0, 48);
            return (0, fO.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, fO.jsxs)("h4", {
                children: [LO("other" === yO ? "smpShop:otherItems" : `creativeInventory:${yO}`), !dO && (0, fO.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    nO(new Set([...zO, yO]))
                  },
                  children: LO("smpShop:showAll", {
                    count: EO.length
                  })
                })]
              }), (0, fO.jsx)(Gy.b, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: ty,
                observerUpdateDeps: [dO],
                children: BO.map((OO => (0, fO.jsx)(Zy, {
                  name: OO.name,
                  label: OO.label,
                  onPick: kO
                }, OO.name)))
              })]
            }, yO)
          }))
        })
      }));

    function Jy(OO, yO) {
      const {
        searched: EO,
        shown: kO,
        searchFor: LO,
        loading: zO
      } = function(OO, yO) {
        var EO;
        const kO = fy(),
          [LO, zO] = (0, lO.useState)(void 0),
          nO = (0, lO.useRef)(void 0),
          dO = (0, lO.useRef)(0),
          BO = (0, lO.useRef)(void 0),
          HO = null !== (EO = null === OO || void 0 === OO ? void 0 : OO.meta.item) && void 0 !== EO ? EO : null,
          QO = !!OO && kO.isPending(OO.key);
        (0, lO.useEffect)((() => {
          if (!OO || QO || !yO || void 0 === LO || LO === HO) return;
          const EO = LO === nO.current && kO.gaveUpAt(OO.key) > dO.current && BO.current !== LO;
          (LO !== nO.current || EO) && kO.act(OO.key, null !== LO && void 0 !== LO ? LO : "*", EO) && (EO && (BO.current = LO), nO.current = LO, dO.current = Date.now())
        }), [OO, QO, yO, LO, HO, kO]);
        const hO = (0, lO.useCallback)((OO => {
            nO.current = void 0, BO.current = void 0, zO(OO)
          }), []),
          VO = void 0 !== LO && LO !== HO && (QO || nO.current !== LO);
        return {
          searched: HO,
          shown: VO ? LO : HO,
          searchFor: hO,
          loading: VO || QO || null !== HO && !yO
        }
      }(OO, yO), nO = (0, lO.useMemo)((() => function() {
        var OO;
        let yO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          EO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          kO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const LO = `${(0,Hy.e)()}\x1f${yO.join("\x1e")}\x1f${EO.join("\x1e")}\x1f${JSON.stringify(kO)}`;
        if ((null === (OO = Dy) || void 0 === OO ? void 0 : OO.key) === LO) return Dy.items;
        const zO = new Set(EO),
          nO = new Set,
          dO = [],
          BO = (OO, yO) => {
            var EO;
            if (!OO || nO.has(OO) || zO.has(OO)) return;
            nO.add(OO);
            const LO = null !== (EO = kO[OO]) && void 0 !== EO ? EO : OO;
            dO.push({
              name: OO,
              label: LO,
              lowerLabel: LO.toLowerCase(),
              lowerName: OO.toLowerCase(),
              category: yO
            })
          };
        for (const QO of (0, ny.creativeItemIds)()) {
          var HO;
          (0, ny.itemIsDisabled)(QO, !0, !0, !1) || (0, ny.showOnlyInCreativeSearch)(QO) || BO((0, Hy.d)(QO), null !== (HO = (0, ny.creativeCategoryOf)(QO)) && void 0 !== HO ? HO : "other")
        }
        for (const QO of yO) BO(QO, "other");
        return Dy = {
          key: LO,
          items: dO
        }, dO
      }(null === OO || void 0 === OO ? void 0 : OO.meta.extra, null === OO || void 0 === OO ? void 0 : OO.meta.excluded, null === OO || void 0 === OO ? void 0 : OO.meta.names)), [null === OO || void 0 === OO ? void 0 : OO.meta.extra, null === OO || void 0 === OO ? void 0 : OO.meta.excluded, null === OO || void 0 === OO ? void 0 : OO.meta.names]), [dO, BO] = (0, lO.useState)(""), [HO, QO] = (0, lO.useState)(0), [hO, VO] = (0, lO.useState)("recent"), tO = (0, lO.useCallback)((OO => {
        BO(""), QO((OO => OO + 1)), LO(OO)
      }), [LO]), gO = "browse" === hO || "" !== dO.trim();
      return {
        searched: EO,
        shown: kO,
        searchFor: LO,
        loading: zO,
        catalogue: nO,
        names: null === OO || void 0 === OO ? void 0 : OO.meta.names,
        query: dO,
        setQuery: BO,
        searchBoxKey: HO,
        pickItem: tO,
        setView: VO,
        browsing: gO
      }
    }

    function py(OO) {
      let {
        browser: yO,
        children: EO
      } = OO;
      const {
        t: kO
      } = (0, TO.B)(), LO = fy();
      return (0, fO.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, fO.jsx)("div", {
          className: "SmpSearch",
          children: (0, fO.jsx)(iO.d, {
            className: "SmpSearchInput",
            placeholderText: kO("smpShop:searchPlaceholder"),
            defaultValue: yO.query,
            onValueChange: OO => {
              yO.setQuery(OO), yO.searched && OO.trim() && yO.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const OO = Uy(yO.catalogue, yO.query)[0];
              OO ? yO.pickItem(OO.name) : yO.query.trim() && LO.notify(kO("smpShop:noItemsFound", {
                query: yO.query.trim()
              }))
            }
          }, yO.searchBoxKey)
        }), EO]
      })
    }

    function my(OO) {
      let {
        browser: yO,
        recentLabel: EO,
        children: kO
      } = OO;
      const {
        t: LO
      } = (0, TO.B)();
      return (0, fO.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, fO.jsx)(Ey, {
          options: [{
            value: "recent",
            label: EO
          }, {
            value: "browse",
            label: LO("smpShop:browseItems")
          }],
          value: yO.browsing ? "browse" : "recent",
          onChange: yO.setView,
          ariaLabel: LO("smpShop:show")
        }), !yO.browsing && kO]
      })
    }

    function jy(OO) {
      let {
        item: yO,
        names: EO,
        summary: kO,
        onBack: LO,
        children: zO
      } = OO;
      const {
        t: nO
      } = (0, TO.B)();
      return (0, fO.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, fO.jsx)(dO.c, {
          className: "SmpBackButton",
          onClick: LO,
          children: nO("general:back")
        }), (0, fO.jsx)(AO, {
          item: yO,
          size: "big"
        }), (0, fO.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, fO.jsx)("b", {
            children: Ry(EO, yO)
          }), kO && (0, fO.jsx)("small", {
            children: kO
          })]
        }), zO]
      })
    }

    function sy(OO) {
      let {
        browser: yO,
        className: EO,
        action: kO,
        above: LO,
        list: nO,
        summary: dO,
        recentLabel: BO,
        listControls: HO,
        onBack: QO
      } = OO;
      return (0, fO.jsxs)("div", {
        className: zO()("SmpScreen", EO),
        children: [(0, fO.jsx)(py, {
          browser: yO,
          children: kO
        }), yO.shown && (0, fO.jsx)(jy, {
          item: yO.shown,
          names: yO.names,
          summary: !yO.loading && dO,
          onBack: () => {
            null === QO || void 0 === QO || QO(), yO.searchFor(null)
          },
          children: HO
        }), LO, yO.shown ? nO : (0, fO.jsxs)(fO.Fragment, {
          children: [(0, fO.jsx)(my, {
            browser: yO,
            recentLabel: BO,
            children: HO
          }), yO.browsing ? (0, fO.jsx)(vy, {
            items: yO.catalogue,
            query: yO.query,
            onPick: yO.pickItem
          }) : nO]
        })]
      })
    }

    function oy(OO, yO) {
      const EO = OO.map((OO => {
        let {
          meta: yO
        } = OO;
        return yO.pricePerItem
      }));
      return "min" === yO ? Math.min(...EO) : Math.max(...EO)
    }
    var iy = EO(9128);
    const ly = (0, lO.memo)((function(OO) {
      var yO, EO, kO;
      const {
        t: LO
      } = (0, TO.B)(), zO = null === OO.seller, nO = OO.quantity * OO.pricePerItem;
      return (0, fO.jsxs)("div", {
        className: OO.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, fO.jsx)(AO, {
          item: OO.item,
          amount: OO.quantity,
          size: OO.grid ? "big" : "normal",
          tier: null !== (yO = null === (EO = OO.enchant) || void 0 === EO ? void 0 : EO.tier) && void 0 !== yO ? yO : null
        }), (0, fO.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, fO.jsx)("b", {
            children: (0, fO.jsx)(sO.b, {
              text: null !== (kO = OO.title) && void 0 !== kO ? kO : `${OO.quantity}x ${OO.item}`
            })
          }), (0, fO.jsx)(eO, {
            enchant: OO.enchant
          }), (0, fO.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, fO.jsx)("span", {
              children: zO ? LO("smpShop:you") : (0, fO.jsx)(sO.b, {
                text: [{
                  entityName: OO.seller
                }]
              })
            }), (0, fO.jsx)("span", {
              children: LO("smpShop:timeLeft", {
                time: wy(OO.expiresAt)
              })
            })]
          })]
        }), (0, fO.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, fO.jsx)(SO, {
            amount: OO.pricePerItem
          }), (0, fO.jsx)("small", {
            children: LO("smpShop:each")
          })]
        }), (0, fO.jsx)(dO.d, {
          className: "SmpBuyButton",
          disabled: zO || !OO.canAfford && !OO.busy,
          loading: OO.busy,
          onClick: () => {
            OO.onBuy(OO.itemKey)
          },
          children: zO ? LO("smpShop:yours") : (0, fO.jsx)(SO, {
            amount: nO
          })
        })]
      })
    }));

    function Ty(OO) {
      let {
        view: yO,
        onChange: EO
      } = OO;
      const {
        t: kO
      } = (0, TO.B)();
      return (0, fO.jsx)(rO.c, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: kO("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, fO.jsx)(KO.c, {
            name: "list"
          }),
          ariaLabel: kO("smpShop:listView")
        }, {
          value: "grid",
          label: (0, fO.jsx)(KO.c, {
            name: "grid-2"
          }),
          ariaLabel: kO("smpShop:gridView")
        }],
        value: yO,
        onChange: EO
      })
    }

    function uy(OO) {
      let {
        entries: yO,
        view: EO
      } = OO;
      const {
        t: kO
      } = (0, TO.B)(), LO = fy(), zO = "grid" === EO;
      return (0, fO.jsxs)(fO.Fragment, {
        children: [!zO && (0, fO.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, fO.jsx)("span", {}), (0, fO.jsx)("span", {
            children: kO("smpShop:columnItem")
          }), (0, fO.jsx)("span", {
            children: kO("smpShop:columnPriceEach")
          }), (0, fO.jsx)("span", {
            children: kO("smpShop:columnTotal")
          })]
        }), (0, fO.jsx)(Gy.b, {
          lazyLoadedClassName: zO ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: ty,
          observerUpdateDeps: [yO.length],
          children: yO.map((OO => {
            let {
              key: yO,
              item: EO,
              meta: kO
            } = OO;
            const nO = kO.quantity * kO.pricePerItem;
            return (0, fO.jsx)(ly, {
              itemKey: yO,
              item: kO.item,
              title: EO.customTitle,
              quantity: kO.quantity,
              pricePerItem: kO.pricePerItem,
              seller: kO.seller,
              expiresAt: kO.expiresAt,
              enchant: EO.enchant,
              busy: LO.isPending(yO) || null !== kO.seller && !1 === EO.canBuy,
              canAfford: LO.canAfford(EO, nO),
              grid: zO,
              onBuy: LO.act
            }, yO)
          }))
        }, EO)]
      })
    }
    const qy = [1, 10, 100],
      xy = [1, 10, 100, 999];

    function Ny(OO) {
      var yO, EO, LO, nO, BO, HO, QO, hO, VO, tO;
      const {
        t: gO
      } = (0, TO.B)(), wO = fy(), {
        creator: bO,
        mode: DO
      } = OO, [UO, RO] = (0, lO.useState)(null !== (yO = null === bO || void 0 === bO ? void 0 : bO.meta.item) && void 0 !== yO ? yO : null), [cO, FO] = (0, lO.useState)(1), [GO, ZO] = (0, lO.useState)(0), [vO, JO] = (0, lO.useState)(""), [pO, mO] = (0, lO.useState)(0), jO = (0, lO.useRef)(UO), sO = (0, lO.useRef)(!1), [oO, uO] = (0, lO.useState)(!1), qO = null !== (EO = null === bO || void 0 === bO ? void 0 : bO.meta.item) && void 0 !== EO ? EO : null, xO = null !== (LO = null === bO || void 0 === bO ? void 0 : bO.meta.owned) && void 0 !== LO ? LO : 0;
      (0, lO.useEffect)((() => {
        OO.searching || null === qO || qO === jO.current || (jO.current = qO, sO.current = !1, RO(qO), ZO(0), FO("list" === DO ? Math.max(1, xO) : 1))
      }), [qO, OO.searching]);
      const NO = !!bO && !!UO && bO.meta.item === UO,
        IO = NO ? bO.meta.owned : null !== (nO = null === (BO = OO.inventory) || void 0 === BO || null === (HO = BO.find((OO => OO.item === UO))) || void 0 === HO ? void 0 : HO.quantity) && void 0 !== nO ? nO : 0,
        YO = "list" === DO ? Math.max(1, IO) : 45954,
        XO = null !== (QO = OO.prices[0]) && void 0 !== QO ? QO : null,
        aO = OO.prices.length ? Math.round(OO.prices.reduce(((OO, yO) => OO + yO), 0) / OO.prices.length) : null,
        PO = null === (hO = OO.inventory) || void 0 === hO || null === (VO = hO.find((OO => OO.item === UO))) || void 0 === VO ? void 0 : VO.sellPrice;
      (0, lO.useEffect)((() => {
        var OO;
        NO && (FO((OO => "list" === DO ? Math.min(Math.max(1, OO), Math.max(1, IO)) : OO)), sO.current || ZO(null !== (OO = null !== XO && void 0 !== XO ? XO : aO) && void 0 !== OO ? OO : Math.max(1, null !== PO && void 0 !== PO ? PO : 1)))
      }), [NO, IO, UO, XO, aO]);
      const rO = OO => {
          sO.current = !0, ZO(OO)
        },
        WO = yO => {
          var EO, kO, LO;
          jO.current = yO, sO.current = !1, uO(!1), JO(""), mO((OO => OO + 1)), RO(yO), ZO(0), FO("list" === DO && null !== (EO = null === (kO = OO.inventory) || void 0 === kO || null === (LO = kO.find((OO => OO.item === yO))) || void 0 === LO ? void 0 : LO.quantity) && void 0 !== EO ? EO : 1), (null === bO || void 0 === bO ? void 0 : bO.meta.item) !== yO && OO.onPickItem(yO)
        },
        eO = cO * GO,
        MO = "list" === DO && null !== bO && void 0 !== bO && bO.meta.fee ? function(OO, yO) {
          const EO = Math.max(0, yO - OO.taxFreeAllowance);
          return Math.ceil(Math.round(EO * OO.rate * 1e6) / 1e6)
        }(bO.meta.fee, eO) : 0,
        Oy = !!bO && wO.isPending(bO.key),
        yy = NO && !OO.searching && cO >= 1 && GO >= 1 && ("order" === DO || IO >= cO) && !Oy,
        ny = !!UO && !NO && !OO.searching && cO >= 1 && GO >= 1,
        dy = () => {
          yy ? wO.act(bO.key, `${cO}|${GO}`) : ny && (OO.onPickItem(UO), uO(!0))
        };
      (0, lO.useEffect)((() => {
        oO && NO && !OO.searching && (uO(!1), dy())
      }), [oO, NO, OO.searching]);
      const By = !!UO && !NO && (OO.searching || oO),
        Hy = UO ? Ry(OO.names, UO) : "",
        Qy = (0, lO.useMemo)((() => Uy(OO.catalogue, vO).slice(0, 8)), [OO.catalogue, vO]),
        hy = ("list" === DO ? qy.filter((OO => OO < IO)) : xy).map((OO => ({
          value: OO,
          label: String(OO)
        })));
      "list" === DO && IO > 0 && hy.push({
        value: IO,
        label: gO("smpShop:all", {
          count: IO
        })
      });
      const Vy = [];
      return null !== XO && (XO > 1 && Vy.push({
        value: XO - 1,
        label: gO("smpShop:undercut", {
          price: CO(XO - 1)
        })
      }), Vy.push({
        value: XO,
        label: gO("smpShop:lowest", {
          price: CO(XO)
        })
      })), null !== aO && aO !== XO && Vy.push({
        value: aO,
        label: gO("smpShop:average", {
          price: CO(aO)
        })
      }), (0, fO.jsxs)(kO.b, {
        level: 3,
        surface: "panel",
        className: "SmpTradeForm",
        children: [(0, fO.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, fO.jsx)("b", {
            children: gO("list" === DO ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, fO.jsx)("button", {
            type: "button",
            className: "SmpIconButton",
            "aria-label": gO("smpShop:close"),
            onClick: OO.onClose,
            children: (0, fO.jsx)(KO.c, {
              name: "xmark"
            })
          })]
        }), "list" === DO && (0, fO.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (tO = OO.inventory) && void 0 !== tO && tO.length ? OO.inventory.map((OO => {
            let {
              item: yO,
              quantity: EO
            } = OO;
            return (0, fO.jsx)("button", {
              type: "button",
              title: yO,
              className: zO()("SmpPickerSlot", {
                SmpPickerSlotOn: yO === UO
              }),
              onClick: () => {
                WO(yO)
              },
              children: (0, fO.jsx)(AO, {
                item: yO,
                amount: EO
              })
            }, yO)
          })) : (0, fO.jsx)("span", {
            className: "SmpMuted",
            children: gO("smpShop:nothingToList")
          })
        }), ("list" === DO || !UO) && (0, fO.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, fO.jsx)(iO.d, {
            className: "SmpSearchInput",
            placeholderText: gO("list" === DO ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: vO,
            onValueChange: JO,
            blurOnEnter: !0,
            onEnter: () => {
              Qy[0] && WO(Qy[0].name)
            }
          }, pO), Qy.length > 0 && (0, fO.jsx)("div", {
            className: "SmpPicker",
            children: Qy.map((OO => {
              let {
                name: yO
              } = OO;
              return (0, fO.jsx)("button", {
                type: "button",
                title: yO,
                className: zO()("SmpPickerSlot", {
                  SmpPickerSlotOn: yO === UO
                }),
                onClick: () => {
                  WO(yO)
                },
                children: (0, fO.jsx)(AO, {
                  item: yO
                })
              }, yO)
            }))
          })]
        }), UO && (0, fO.jsxs)(fO.Fragment, {
          children: [(0, fO.jsxs)("div", {
            className: "SmpPickedName",
            children: [Hy, By && (0, fO.jsx)(ky, {})]
          }), (0, fO.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, fO.jsxs)("div", {
              className: "SmpField",
              children: [(0, fO.jsxs)("span", {
                children: [gO("smpShop:quantity"), "list" === DO && NO && (0, fO.jsx)("small", {
                  children: gO("smpShop:youHave", {
                    count: IO
                  })
                })]
              }), (0, fO.jsx)(Ly, {
                value: cO,
                onChange: FO,
                max: YO,
                label: gO("smpShop:quantity")
              }), (0, fO.jsx)(Ey, {
                options: hy,
                value: cO,
                onChange: FO,
                ariaLabel: gO("smpShop:quantity")
              })]
            }), (0, fO.jsxs)("div", {
              className: "SmpField",
              children: [(0, fO.jsx)("span", {
                children: gO("smpShop:pricePerItem")
              }), (0, fO.jsx)(Ly, {
                value: Math.max(1, GO),
                onChange: rO,
                max: 9999999,
                step: zy,
                label: gO("smpShop:pricePerItem")
              }), (0, fO.jsx)(Ey, {
                options: Vy,
                value: GO,
                onChange: rO,
                ariaLabel: gO("smpShop:pricePerItem")
              })]
            })]
          }), "list" === DO && (0, fO.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, fO.jsxs)("span", {
              children: [gO("smpShop:youGet"), " ", (0, fO.jsx)(SO, {
                amount: Math.max(0, eO - MO),
                exact: !0
              })]
            }), (0, fO.jsx)("small", {
              children: MO > 0 ? gO("smpShop:listingFee", {
                fee: MO.toLocaleString("en-US")
              }) : gO("smpShop:listingRules")
            })]
          }), (0, fO.jsx)(dO.o, {
            className: "SmpSubmit",
            disabled: !yy && !ny && !Oy,
            loading: Oy || By || NO && OO.searching,
            onClick: dy,
            children: "list" === DO ? gO("smpShop:listButton", {
              count: cO,
              item: Hy
            }) : (0, fO.jsxs)(fO.Fragment, {
              children: [gO("smpShop:orderButton", {
                count: cO,
                item: Hy
              }), " ", GO >= 1 && (0, fO.jsx)(SO, {
                amount: eO
              })]
            })
          })]
        })]
      })
    }

    function Iy() {
      var OO;
      const {
        t: yO
      } = (0, TO.B)(), EO = fy(), kO = null === (OO = EO.shopInfo[EO.categoryKey]) || void 0 === OO ? void 0 : OO.items, LO = Vy(kO, "search"), zO = Vy(kO, "creator"), nO = hy(kO, "enchantedCreator"), BO = hy(kO, "listing"), HO = Vy(kO, "empty"), QO = Jy(LO, BO.length > 0 || null !== HO), {
        searched: hO,
        shown: VO,
        loading: tO
      } = QO, [gO, wO] = (0, lO.useState)(!1), [bO, DO] = function() {
        const [OO, yO] = (0, iy.c)("smpMarketView", "list");
        return ["grid" === OO ? "grid" : "list", yO]
      }(), UO = "grid" === bO, RO = (0, lO.useMemo)((() => BO.filter((OO => {
        let {
          meta: yO
        } = OO;
        return null !== yO.seller && yO.item === hO
      })).map((OO => {
        let {
          meta: yO
        } = OO;
        return yO.pricePerItem
      })).sort(((OO, yO) => OO - yO))), [BO, hO]), KO = (0, lO.useMemo)((() => {
        const OO = new Set(QO.catalogue.map((OO => {
          let {
            name: yO
          } = OO;
          return yO
        })));
        return function(OO) {
          for (const yO in OO)
            if ("sell" === OO[yO].smp) return hy(OO[yO].items, "sell").filter((OO => {
              let {
                item: yO
              } = OO;
              return !yO.enchant
            })).map((OO => {
              let {
                meta: yO
              } = OO;
              return {
                item: yO.item,
                quantity: yO.quantity,
                sellPrice: yO.pricePerItem
              }
            }));
          return []
        }(EO.shopInfo).filter((yO => {
          let {
            item: EO
          } = yO;
          return OO.has(EO)
        }))
      }), [EO.shopInfo, QO.catalogue]);
      return (0, fO.jsx)(sy, {
        browser: QO,
        className: "SmpMarketTab",
        recentLabel: yO("smpShop:recentlyListed"),
        action: (0, fO.jsx)(dO.o, {
          className: "SmpSellButton",
          onClick: () => {
            wO((OO => !OO))
          },
          children: yO("smpShop:sell")
        }),
        above: gO && (0, fO.jsxs)(fO.Fragment, {
          children: [(0, fO.jsx)(Ny, {
            mode: "list",
            creator: zO,
            inventory: KO,
            catalogue: QO.catalogue,
            names: QO.names,
            searching: tO,
            prices: RO,
            onPickItem: QO.searchFor,
            onClose: () => {
              wO(!1)
            }
          }), nO.length > 0 && (0, fO.jsx)(Yy, {
            entries: nO
          })]
        }),
        listControls: (0, fO.jsx)(Ty, {
          view: bO,
          onChange: DO
        }),
        summary: VO && (BO.length > 0 ? yO(1 === BO.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: BO.length,
          price: CO(oy(BO, "min"))
        }) : yO("smpShop:noOneSelling", {
          item: Ry(QO.names, VO)
        })),
        list: tO ? (0, fO.jsx)(MO, {
          grid: UO
        }) : BO.length > 0 ? (0, fO.jsx)(uy, {
          entries: BO,
          view: bO
        }) : HO ? (0, fO.jsx)(yy, {
          entry: HO
        }) : (0, fO.jsx)(MO, {
          count: 3,
          grid: UO
        })
      })
    }

    function Yy(OO) {
      let {
        entries: yO
      } = OO;
      const {
        t: EO
      } = (0, TO.B)(), kO = fy(), [LO, zO] = (0, lO.useState)({});
      return (0, fO.jsx)("div", {
        className: "SmpList",
        children: yO.map((OO => {
          var yO, nO, BO;
          let {
            key: HO,
            item: QO,
            meta: hO
          } = OO;
          const VO = null !== (yO = LO[HO]) && void 0 !== yO ? yO : 1;
          return (0, fO.jsxs)("div", {
            className: "SmpRow",
            children: [(0, fO.jsx)(AO, {
              item: hO.item,
              amount: hO.quantity,
              tier: null !== (nO = null === (BO = QO.enchant) || void 0 === BO ? void 0 : BO.tier) && void 0 !== nO ? nO : null
            }), (0, fO.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, fO.jsx)("b", {
                children: (0, fO.jsx)(sO.b, {
                  text: QO.customTitle
                })
              }), (0, fO.jsx)(eO, {
                enchant: QO.enchant
              })]
            }), (0, fO.jsx)(Ly, {
              value: VO,
              onChange: OO => {
                zO({
                  ...LO,
                  [HO]: OO
                })
              },
              max: 9999999,
              step: zy,
              label: EO("smpShop:pricePerItem")
            }), (0, fO.jsxs)(dO.o, {
              loading: kO.isPending(HO),
              onClick: () => {
                kO.act(HO, String(VO))
              },
              children: [EO("smpShop:list"), " ", (0, fO.jsx)(SO, {
                amount: VO
              })]
            })]
          }, HO)
        }))
      })
    }
    const Xy = (0, lO.memo)((function(OO) {
      let {
        itemKey: yO,
        item: EO,
        quantity: kO,
        pricePerItem: LO,
        tier: nO,
        selected: dO,
        onSelect: BO
      } = OO;
      return (0, fO.jsxs)("button", {
        type: "button",
        className: zO()("SmpInventorySlot", {
          SmpInventorySlotOn: dO
        }),
        title: EO,
        onClick: () => {
          BO(yO)
        },
        children: [(0, fO.jsx)(AO, {
          item: EO,
          amount: kO,
          tier: nO
        }), (0, fO.jsx)(SO, {
          amount: LO
        })]
      })
    }));

    function ay() {
      var OO;
      const {
        t: yO
      } = (0, TO.B)(), EO = fy(), LO = null === (OO = EO.shopInfo[EO.categoryKey]) || void 0 === OO ? void 0 : OO.items, nO = hy(LO, "sell"), dO = Vy(LO, "empty"), [BO, HO] = (0, lO.useState)(null), [QO, hO] = (0, lO.useState)({}), VO = nO.find((OO => {
        let {
          key: yO
        } = OO;
        return yO === BO
      }));
      return 0 === nO.length ? (0, fO.jsx)("div", {
        className: "SmpScreen",
        children: (0, fO.jsx)(Oy, {
          title: dO ? (0, fO.jsx)(sO.b, {
            text: dO.item.customTitle
          }) : yO("smpShop:nothingToSell"),
          children: dO && (0, fO.jsx)(sO.b, {
            text: dO.item.description
          })
        })
      }) : (0, fO.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, fO.jsx)("div", {
          className: "SmpInventoryGrid",
          children: nO.map((OO => {
            var yO, EO;
            let {
              key: kO,
              item: LO,
              meta: zO
            } = OO;
            return (0, fO.jsx)(Xy, {
              itemKey: kO,
              item: zO.item,
              quantity: zO.quantity,
              pricePerItem: zO.pricePerItem,
              tier: null !== (yO = null === (EO = LO.enchant) || void 0 === EO ? void 0 : EO.tier) && void 0 !== yO ? yO : null,
              selected: kO === BO,
              onSelect: HO
            }, kO)
          }))
        }), (0, fO.jsx)(kO.b, {
          level: 3,
          surface: "panel",
          className: zO()("SmpSellBar", {
            SmpSellBarIdle: !VO
          }),
          children: VO ? (0, fO.jsx)(Cy, {
            entry: VO,
            choice: Ky(VO.item, QO[VO.key]),
            onChoose: OO => {
              hO({
                ...QO,
                [VO.key]: OO
              })
            }
          }) : (0, fO.jsx)("span", {
            className: "SmpMuted",
            children: yO("smpShop:tapToSell")
          })
        })]
      })
    }

    function Cy(OO) {
      var yO, EO, kO, LO;
      let {
        entry: zO,
        choice: nO,
        onChoose: BO
      } = OO;
      const {
        t: HO
      } = (0, TO.B)(), QO = fy(), {
        key: VO,
        item: tO,
        meta: gO
      } = zO, wO = by("dropdown" === (null === (yO = tO.userInput) || void 0 === yO ? void 0 : yO.type) ? tO.userInput.dropdownOptions : []), bO = null === nO ? 0 : -(0, hO.b)(tO, nO);
      return (0, fO.jsxs)(fO.Fragment, {
        children: [(0, fO.jsx)(AO, {
          item: gO.item,
          amount: gO.quantity,
          tier: null !== (EO = null === (kO = tO.enchant) || void 0 === kO ? void 0 : kO.tier) && void 0 !== EO ? EO : null
        }), (0, fO.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, fO.jsx)("b", {
            children: (0, fO.jsx)(sO.b, {
              text: null !== (LO = tO.customTitle) && void 0 !== LO ? LO : gO.item
            })
          }), (0, fO.jsx)(eO, {
            enchant: tO.enchant
          }), (0, fO.jsx)("small", {
            children: HO("smpShop:sellEach", {
              count: gO.quantity
            })
          })]
        }), (0, fO.jsx)(Ey, {
          options: wO.map((OO => {
            let {
              label: yO,
              quantity: EO,
              isAll: kO
            } = OO;
            return {
              value: yO,
              label: kO ? HO("smpShop:all", {
                count: EO
              }) : String(EO)
            }
          })),
          value: nO,
          onChange: BO,
          ariaLabel: HO("smpShop:quantity")
        }), (0, fO.jsxs)(dO.o, {
          loading: QO.isPending(VO),
          disabled: null === nO,
          onClick: () => {
            QO.act(VO, nO)
          },
          children: [HO("smpShop:sellButton"), " ", (0, fO.jsx)(SO, {
            amount: bO
          })]
        })]
      })
    }
    var Py = EO(672),
      ry = EO(3820),
      Wy = EO(1284),
      Ay = EO(2593),
      ey = EO(2523),
      Sy = EO(3811);

    function My(OO) {
      let {
        count: yO
      } = OO;
      const {
        t: EO
      } = (0, TO.B)(), kO = (0, Wy.d)().userContext.getPlayerRanks().includes(Py.g.rank), LO = (0, ey.h)(), zO = kO ? ry.k : ry.h;
      return (0, fO.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [EO(yO > zO ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: yO,
          limit: zO
        }), !kO && LO && (0, fO.jsxs)("button", {
          type: "button",
          className: "SmpLink SmpHyperLimit",
          onClick: () => {
            (0, Sy.p)("smpListings", "hyperLimit:smpListings")
          },
          children: [(0, fO.jsx)(Ay.b, {}), " ", EO("smpShop:hyperRankUpTo", {
            count: ry.k
          })]
        })]
      })
    }

    function OE() {
      var OO;
      const {
        t: yO
      } = (0, TO.B)(), EO = fy(), kO = null === (OO = EO.shopInfo[EO.categoryKey]) || void 0 === OO ? void 0 : OO.items, LO = hy(kO, "collect"), zO = hy(kO, "myListing"), nO = (OO, yO) => EO.isPending(OO) || !1 === yO.canBuy;
      return (0, fO.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, fO.jsx)("h3", {
          className: "SmpSectionTitle",
          children: yO("smpShop:readyToCollect")
        }), LO.length > 0 ? (0, fO.jsx)("div", {
          className: "SmpList",
          children: LO.map((OO => {
            var kO, LO;
            let {
              key: zO,
              item: BO,
              meta: HO
            } = OO;
            return (0, fO.jsxs)("div", {
              className: "SmpRow",
              children: [(0, fO.jsx)(AO, {
                item: "sold" === HO.type ? "Gold Coin" : HO.item,
                amount: "sold" === HO.type ? 0 : HO.quantity,
                tier: null !== (kO = null === (LO = BO.enchant) || void 0 === LO ? void 0 : LO.tier) && void 0 !== kO ? kO : null
              }), (0, fO.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, fO.jsx)("b", {
                  children: (0, fO.jsx)(sO.b, {
                    text: BO.customTitle
                  })
                }), (0, fO.jsx)(eO, {
                  enchant: BO.enchant
                }), (0, fO.jsx)("small", {
                  children: (0, fO.jsx)(sO.b, {
                    text: BO.description
                  })
                })]
              }), (0, fO.jsx)(dO.j, {
                loading: nO(zO, BO),
                onClick: () => {
                  EO.act(zO)
                },
                children: yO("smpShop:collect")
              })]
            }, zO)
          }))
        }) : (0, fO.jsx)(Oy, {
          title: yO("smpShop:nothingToCollect"),
          children: yO("smpShop:nothingToCollectHint")
        }), (0, fO.jsx)(My, {
          count: zO.length
        }), zO.length > 0 ? (0, fO.jsx)("div", {
          className: "SmpList",
          children: zO.map((OO => {
            var kO, LO;
            let {
              key: zO,
              item: BO,
              meta: HO
            } = OO;
            return (0, fO.jsxs)("div", {
              className: "SmpRow",
              children: [(0, fO.jsx)(AO, {
                item: HO.item,
                amount: HO.quantity,
                tier: null !== (kO = null === (LO = BO.enchant) || void 0 === LO ? void 0 : LO.tier) && void 0 !== kO ? kO : null
              }), (0, fO.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, fO.jsx)("b", {
                  children: (0, fO.jsx)(sO.b, {
                    text: BO.customTitle
                  })
                }), (0, fO.jsx)(eO, {
                  enchant: BO.enchant
                }), (0, fO.jsx)("small", {
                  children: yO("smpShop:timeLeft", {
                    time: wy(HO.expiresAt)
                  })
                })]
              }), (0, fO.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, fO.jsx)(SO, {
                  amount: HO.pricePerItem
                }), (0, fO.jsx)("small", {
                  children: yO("smpShop:each")
                })]
              }), (0, fO.jsx)(dO.N, {
                loading: nO(zO, BO),
                onClick: () => {
                  EO.act(zO)
                },
                children: yO("smpShop:cancel")
              })]
            }, zO)
          }))
        }) : (0, fO.jsx)(Oy, {
          title: yO("smpShop:noActiveListings"),
          children: yO("smpShop:noActiveListingsHint")
        })]
      })
    }

    function yE(OO) {
      let {
        done: yO,
        of: EO
      } = OO;
      return (0, fO.jsx)("span", {
        className: "SmpProgress",
        children: (0, fO.jsx)("i", {
          style: {
            width: `${Math.min(100,yO/Math.max(1,EO)*100)}%`
          }
        })
      })
    }

    function EE(OO) {
      var yO, EO, kO;
      let {
        entry: LO,
        choice: zO,
        onChoose: nO
      } = OO;
      const {
        t: BO
      } = (0, TO.B)(), HO = fy(), {
        key: QO,
        item: hO,
        meta: VO
      } = LO, tO = "dropdown" === (null === (yO = hO.userInput) || void 0 === yO ? void 0 : yO.type) ? hO.userInput.dropdownOptions : [], gO = !0 === VO.processing, wO = null !== VO.creator && (VO.owned > 0 || gO), bO = wO && VO.owned > 0 ? by(tO) : [], DO = null === zO ? 0 : null !== (EO = null === (kO = bO.find((OO => OO.label === zO))) || void 0 === kO ? void 0 : kO.quantity) && void 0 !== EO ? EO : 0;
      return (0, fO.jsxs)("div", {
        className: "SmpRow SmpOrderRow",
        children: [(0, fO.jsx)(AO, {
          item: VO.item
        }), (0, fO.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, fO.jsx)("b", {
            children: (0, fO.jsx)(sO.b, {
              text: hO.customTitle
            })
          }), (0, fO.jsxs)("small", {
            children: [(0, fO.jsx)(SO, {
              amount: VO.pricePerItem
            }), " ", BO("smpShop:each"), " \xb7", " ", null === VO.creator ? BO("smpShop:you") : (0, fO.jsx)(sO.b, {
              text: [{
                entityName: VO.creator
              }]
            })]
          }), (0, fO.jsx)(yE, {
            done: VO.delivered,
            of: VO.wanted
          })]
        }), wO ? (0, fO.jsxs)(fO.Fragment, {
          children: [(0, fO.jsx)(Ey, {
            options: bO.map((OO => {
              let {
                label: yO,
                quantity: EO,
                isAll: kO
              } = OO;
              return {
                value: yO,
                label: kO ? BO("smpShop:max", {
                  count: EO
                }) : String(EO)
              }
            })),
            value: zO,
            onChange: nO,
            ariaLabel: BO("smpShop:quantity")
          }), (0, fO.jsxs)(dO.o, {
            loading: HO.isPending(QO) || gO,
            disabled: null === zO,
            onClick: () => {
              HO.act(QO, zO)
            },
            children: [BO("smpShop:deliver"), " ", (0, fO.jsx)(SO, {
              amount: DO * VO.pricePerItem
            })]
          })]
        }) : (0, fO.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === VO.creator ? BO("smpShop:yourOrder") : BO("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function kE() {
      var OO;
      const {
        t: yO
      } = (0, TO.B)(), EO = fy(), kO = null === (OO = EO.shopInfo[EO.categoryKey]) || void 0 === OO ? void 0 : OO.items, LO = Vy(kO, "search"), zO = Vy(kO, "creator"), nO = hy(kO, "order"), BO = Vy(kO, "empty"), HO = Jy(LO, nO.length > 0 || null !== BO), [QO, hO] = (0, lO.useState)(!1), [VO, tO] = (0, lO.useState)({});
      return (0, fO.jsx)(sy, {
        browser: HO,
        recentLabel: yO("smpShop:recentOrders"),
        action: (0, fO.jsx)(dO.o, {
          onClick: () => {
            hO((OO => !OO))
          },
          children: yO("smpShop:createOrder")
        }),
        above: QO && (0, fO.jsx)(Ny, {
          mode: "order",
          creator: zO,
          catalogue: HO.catalogue,
          names: HO.names,
          searching: HO.loading,
          prices: [],
          onPickItem: HO.searchFor,
          onClose: () => {
            hO(!1)
          }
        }),
        onBack: () => {
          hO(!1)
        },
        summary: nO.length > 0 && yO(1 === nO.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: nO.length,
          price: CO(oy(nO, "max"))
        }),
        list: HO.loading ? (0, fO.jsx)(MO, {}) : nO.length > 0 ? (0, fO.jsx)(Gy.b, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: ty,
          observerUpdateDeps: [nO.length],
          children: nO.map((OO => (0, fO.jsx)(EE, {
            entry: OO,
            choice: Ky(OO.item, VO[OO.key]),
            onChoose: yO => {
              tO({
                ...VO,
                [OO.key]: yO
              })
            }
          }, OO.key)))
        }) : BO ? (0, fO.jsx)(yy, {
          entry: BO
        }) : (0, fO.jsx)(MO, {
          count: 3
        })
      })
    }

    function LE() {
      var OO;
      const {
        t: yO
      } = (0, TO.B)(), EO = fy(), kO = hy(null === (OO = EO.shopInfo[EO.categoryKey]) || void 0 === OO ? void 0 : OO.items, "myOrder");
      return 0 === kO.length ? (0, fO.jsx)("div", {
        className: "SmpScreen",
        children: (0, fO.jsx)(Oy, {
          title: yO("smpShop:noOrders"),
          children: yO("smpShop:noOrdersHint")
        })
      }) : (0, fO.jsx)("div", {
        className: "SmpScreen",
        children: (0, fO.jsx)("div", {
          className: "SmpList",
          children: kO.map((OO => {
            let {
              key: kO,
              item: LO,
              meta: zO
            } = OO;
            const nO = EO.isPending(kO) || !1 === LO.canBuy;
            return (0, fO.jsxs)("div", {
              className: "SmpRow",
              children: [(0, fO.jsx)(AO, {
                item: zO.item,
                amount: zO.collectable
              }), (0, fO.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, fO.jsx)("b", {
                  children: (0, fO.jsx)(sO.b, {
                    text: LO.customTitle
                  })
                }), (0, fO.jsxs)("small", {
                  children: [(0, fO.jsx)(SO, {
                    amount: zO.pricePerItem
                  }), " ", yO("smpShop:each"), zO.collectable > 0 && ` \xb7 ${yO("smpShop:readyCount",{count:zO.collectable})}`]
                }), (0, fO.jsx)(yE, {
                  done: zO.delivered,
                  of: zO.wanted
                })]
              }), zO.collectable > 0 ? (0, fO.jsx)(dO.j, {
                loading: nO,
                onClick: () => {
                  EO.act(kO)
                },
                children: yO("smpShop:collectCount", {
                  count: zO.collectable
                })
              }) : (0, fO.jsx)(dO.N, {
                loading: nO,
                onClick: () => {
                  EO.act(kO)
                },
                children: yO("smpShop:cancel")
              })]
            }, kO)
          }))
        })
      })
    }
    const zE = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      nE = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function dE(OO, yO) {
      let EO = !1;
      const kO = {};
      for (const LO in OO) yO(LO, OO[LO]) ? kO[LO] = OO[LO] : EO = !0;
      return EO ? kO : OO
    }

    function BE(OO) {
      var yO, EO, LO, nO;
      const {
        show: dO,
        shopInfo: BO,
        selectedCategoryKey: HO
      } = OO, {
        t: QO
      } = (0, TO.B)(), VO = null !== HO && void 0 !== HO ? HO : "", tO = Qy(BO, VO), gO = null === (yO = BO[VO]) || void 0 === yO ? void 0 : yO.items, wO = null !== tO, [bO, DO] = (0, lO.useState)({}), [UO, RO] = (0, lO.useState)([]), [cO, FO] = (0, lO.useState)(!1), [GO, ZO] = (0, lO.useState)(null), [, vO] = (0, lO.useState)(0), JO = (0, lO.useRef)(0), pO = (0, lO.useRef)({}), mO = (0, lO.useRef)({
        items: gO,
        pending: bO,
        shopInfo: BO,
        active: wO,
        show: dO,
        canAfford: OO.canAfford,
        buy: OO.buy
      });
      mO.current = {
        items: gO,
        pending: bO,
        shopInfo: BO,
        active: wO,
        show: dO,
        canAfford: OO.canAfford,
        buy: OO.buy
      };
      const jO = (0, lO.useCallback)((OO => {
        JO.current++;
        const yO = JO.current;
        RO((EO => [{
          id: yO,
          text: OO
        }, ...EO].slice(0, 8))), ZO(yO)
      }), []);
      (0, lO.useEffect)((() => {
        if (null === GO) return;
        const OO = setTimeout((() => {
          ZO(null)
        }), XO.b);
        return () => {
          clearTimeout(OO)
        }
      }), [GO]), (0, lO.useEffect)((() => {
        const yO = OO.message;
        if (!yO) return;
        const {
          shopInfo: EO,
          active: kO,
          items: LO
        } = mO.current, zO = null !== yO.categoryKey ? null !== Qy(EO, yO.categoryKey) : kO;
        (zO || kO) && jO(yO.text), zO && DO((OO => dE(OO, (OO => {
          var yO, EO;
          return !zE.has(null === LO || void 0 === LO || null === (yO = LO[OO]) || void 0 === yO || null === (EO = yO.smp) || void 0 === EO ? void 0 : EO.kind)
        }))))
      }), [OO.message, jO]), (0, lO.useEffect)((() => {
        DO((OO => dE(OO, ((OO, yO) => cy(null === gO || void 0 === gO ? void 0 : gO[OO]) === yO.snapshot))))
      }), [BO, gO]);
      const oO = Object.keys(bO).length > 0;
      (0, lO.useEffect)((() => {
        if (!oO) return;
        const OO = setInterval((() => {
          const {
            pending: OO,
            items: yO,
            show: EO
          } = mO.current;
          if (!EO) return;
          vO((OO => OO + 1));
          const kO = Date.now(),
            LO = Object.keys(OO).filter((EO => kO - OO[EO].at >= 12e3 && cy(null === yO || void 0 === yO ? void 0 : yO[EO]) === OO[EO].snapshot));
          if (0 === LO.length) return;
          const zO = LO.some((EO => {
            var kO, LO;
            return "search" !== (null === yO || void 0 === yO || null === (kO = yO[EO]) || void 0 === kO || null === (LO = kO.smp) || void 0 === LO ? void 0 : LO.kind) || OO[EO].resend
          }));
          for (const nO of LO) pO.current[nO] = kO;
          DO((OO => dE(OO, (OO => !LO.includes(OO))))), zO && jO(QO("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(OO)
        }
      }), [oO]), (0, lO.useEffect)((() => {
        DO({})
      }), [VO]), (0, lO.useEffect)((() => {
        dO || FO(!1)
      }), [dO]);
      const iO = (0, lO.useCallback)((function(OO, yO) {
          let EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: kO,
            pending: LO,
            canAfford: zO,
            buy: nO
          } = mO.current, dO = null === kO || void 0 === kO ? void 0 : kO[OO];
          if (!dO || OO in LO || !1 === dO.canBuy) return !1;
          if (!zO(dO, (0, hO.b)(dO, yO))) return !1;
          nO(OO, dO, yO);
          const BO = {
            snapshot: cy(dO),
            at: Date.now(),
            resend: EO
          };
          return mO.current.pending = {
            ...mO.current.pending,
            [OO]: BO
          }, DO((yO => ({
            ...yO,
            [OO]: BO
          }))), !0
        }), []),
        uO = (0, lO.useMemo)((() => ({
          shopInfo: BO,
          categoryKey: VO,
          canAfford: OO.canAfford,
          isPending: OO => OO in bO,
          gaveUpAt: OO => {
            var yO;
            return null !== (yO = pO.current[OO]) && void 0 !== yO ? yO : 0
          },
          act: iO,
          notify: jO
        })), [BO, VO, OO.canAfford, bO, iO, jO]),
        qO = Math.min(...Object.values(bO).map((OO => OO.at))),
        xO = oO && Date.now() - qO > 1500,
        NO = UO.length > 1,
        IO = null !== (EO = null === (LO = BO[VO]) || void 0 === LO ? void 0 : LO.customTitle) && void 0 !== EO ? EO : VO,
        YO = null === (nO = BO[VO]) || void 0 === nO ? void 0 : nO.description;
      let aO = null;
      return "market" === tO ? aO = (0, fO.jsx)(Iy, {}) : "sell" === tO ? aO = (0, fO.jsx)(ay, {}) : "collect" === tO ? aO = (0, fO.jsx)(OE, {}) : "orders" === tO ? aO = (0, fO.jsx)(kE, {}) : "myOrders" === tO && (aO = (0, fO.jsx)(LE, {})), (0, fO.jsx)(Fy.Provider, {
        value: uO,
        children: (0, fO.jsx)("div", {
          className: "SmpShopHost",
          hidden: !wO,
          children: (0, fO.jsxs)("div", {
            className: "SmpShop",
            children: [(0, fO.jsx)("header", {
              className: "SmpHeader",
              children: (0, fO.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, fO.jsxs)("h2", {
                  children: [tO && (0, fO.jsx)(KO.c, {
                    name: nE[tO]
                  }), QO(IO)]
                }), YO && (0, fO.jsx)("p", {
                  children: (0, fO.jsx)(sO.b, {
                    text: YO
                  })
                })]
              })
            }), (0, fO.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: dO && aO
            }), (0, fO.jsxs)("button", {
              type: "button",
              className: zO()("SmpStatus", {
                SmpStatusWaiting: oO,
                SmpStatusFresh: !oO && null !== GO,
                SmpStatusHasHistory: NO
              }),
              "aria-live": "polite",
              "aria-expanded": NO ? cO : void 0,
              onClick: () => {
                NO && FO((OO => !OO))
              },
              children: [oO ? (0, fO.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, fO.jsx)(ky, {}), QO(xO ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : UO[0] ? (0, fO.jsx)("span", {
                className: "SmpStatusText",
                children: (0, fO.jsx)(sO.b, {
                  text: UO[0].text
                })
              }, UO[0].id) : (0, fO.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: QO("smpShop:ready")
              }), NO && (0, fO.jsx)("small", {
                children: QO("smpShop:recentMessages", {
                  count: UO.length
                })
              })]
            }), cO && NO && (0, fO.jsx)(kO.b, {
              level: 3,
              surface: "panel",
              className: "SmpStatusHistory",
              children: UO.map((OO => (0, fO.jsx)("div", {
                children: (0, fO.jsx)(sO.b, {
                  text: OO.text
                })
              }, OO.id)))
            })]
          })
        })
      })
    }
    var HE = EO(2463),
      QE = EO(38102);
    const hE = "\x1floadout";

    function VE(OO) {
      const yO = [];
      for (const EO in OO) {
        const kO = OO[EO].loadout;
        kO && yO.push({
          categoryKey: EO,
          config: kO
        })
      }
      return yO.sort(((OO, yO) => tE(OO.config) - tE(yO.config)))
    }

    function tE(OO) {
      return "gun" === OO.slot ? 0 : OO.tier
    }

    function gE(OO) {
      const yO = [];
      for (const EO of (0, XO.j)(OO)) OO[EO].loadout ? yO.includes(hE) || yO.push(hE) : yO.push(EO);
      return yO
    }

    function wE(OO, yO) {
      const EO = [];
      for (const kO in OO) {
        const LO = OO[kO].loadout;
        (null === LO || void 0 === LO ? void 0 : LO.kind) === yO && EO.push({
          key: kO,
          item: OO[kO],
          meta: LO
        })
      }
      return EO.sort(((OO, yO) => {
        const EO = DE(OO.meta) - DE(yO.meta);
        return 0 !== EO ? EO : OO.meta.free !== yO.meta.free ? OO.meta.free ? -1 : 1 : OO.key.localeCompare(yO.key)
      }))
    }
    const bE = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function DE(OO) {
      return "gun" === OO.kind ? bE.indexOf(OO.gunClass) : 0
    }
    const UE = ["damage", "fireRate", "accuracy"];

    function RE(OO, yO) {
      var EO, kO, LO;
      const zO = QE.d[OO];
      if (!zO) return null;
      const nO = {
        ...zO,
        ...yO
      };
      return {
        damage: nO.damage * (null !== (EO = nO.shotPelletCount) && void 0 !== EO ? EO : 1),
        fireRate: KE(nO.fireRate, null !== (kO = nO.burstCount) && void 0 !== kO ? kO : 1, null !== (LO = nO.burstDelay) && void 0 !== LO ? LO : 0),
        accuracy: -(nO.altInaccuracyStanding + nO.altInaccuracyFromShot),
        clipSize: nO.clipSize
      }
    }

    function KE(OO, yO, EO) {
      return 6e4 * yO / (6e4 / OO + (yO - 1) * EO)
    }

    function cE(OO, yO, EO, kO) {
      if ("accuracy" !== OO) return EO <= 0 ? 1 : yO / EO;
      const LO = Math.sqrt(-kO) - Math.sqrt(-EO);
      return LO <= 0 ? 1 : 1 - (Math.sqrt(-yO) - Math.sqrt(-EO)) / LO * .94
    }

    function FE(OO) {
      let {
        iconName: yO
      } = OO;
      return VO.gameBridge.lookup("isItemName", yO) ? (0, fO.jsx)(cO.c, {
        itemName: yO,
        amount: 1
      }) : (0, fO.jsx)(KO.c, {
        name: yO,
        className: "2x"
      })
    }

    function fE(OO) {
      let {
        currency: yO,
        className: EO,
        iconRef: kO
      } = OO;
      return (0, fO.jsx)("span", {
        ref: kO,
        className: EO,
        style: {
          color: yO.iconColour
        },
        children: (0, fO.jsx)(FE, {
          iconName: yO.icon
        })
      })
    }
    const GE = {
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

    function ZE(OO) {
      let {
        entry: yO,
        stats: EO,
        bars: kO,
        compared: LO,
        buy: nO,
        canAfford: dO,
        currency: BO
      } = OO;
      const {
        t: HO
      } = (0, TO.B)(), {
        meta: QO
      } = yO;
      return (0, fO.jsxs)("div", {
        className: zO()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: QO.equipped,
          LoadoutCardLocked: !QO.unlocked
        }),
        children: [!QO.unlocked && (0, fO.jsx)(KO.c, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, fO.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, fO.jsx)(cO.c, {
            itemName: QO.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, fO.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, fO.jsx)("b", {
            children: yO.key
          }), (0, fO.jsxs)("small", {
            children: [HO(GE[QO.gunClass]), EO && (0, fO.jsxs)(fO.Fragment, {
              children: [" \xb7 ", HO("loadoutShop:rounds", {
                count: EO.clipSize
              })]
            })]
          })]
        }), EO && kO && (0, fO.jsx)("div", {
          className: "LoadoutStats",
          children: UE.map((OO => {
            const yO = LO ? function(OO, yO) {
              const EO = Math.max(Math.abs(OO), Math.abs(yO), 1);
              return Math.abs(OO - yO) / EO < .05 ? null : OO > yO ? "better" : "worse"
            }(EO[OO], LO[OO]) : null;
            return (0, fO.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, fO.jsx)("span", {
                children: HO(`loadoutShop:${OO}`)
              }), (0, fO.jsx)("div", {
                className: "LoadoutBar",
                children: (0, fO.jsx)("i", {
                  className: zO()({
                    LoadoutBarBetter: "better" === yO,
                    LoadoutBarWorse: "worse" === yO
                  }),
                  style: {
                    width: 100 * kO[OO] + "%"
                  }
                })
              })]
            }, OO)
          }))
        }), (0, fO.jsx)(JE, {
          entry: yO,
          buy: nO,
          canAfford: dO,
          currency: BO
        })]
      })
    }

    function vE(OO) {
      let {
        entry: yO,
        buy: EO,
        canAfford: kO,
        currency: LO
      } = OO;
      const {
        meta: nO
      } = yO;
      return (0, fO.jsxs)("div", {
        className: zO()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: nO.equipped,
          LoadoutCardLocked: !nO.unlocked
        }),
        children: [!nO.unlocked && (0, fO.jsx)(KO.c, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, fO.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, fO.jsx)(KO.c, {
            name: nO.icon
          })
        }), (0, fO.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, fO.jsx)("b", {
            children: yO.key
          }), (0, fO.jsx)("small", {
            children: nO.description
          })]
        }), (0, fO.jsx)(JE, {
          entry: yO,
          buy: EO,
          canAfford: kO,
          currency: LO
        })]
      })
    }

    function JE(OO) {
      let {
        entry: yO,
        buy: EO,
        canAfford: kO,
        currency: LO
      } = OO;
      const {
        t: nO
      } = (0, TO.B)(), {
        meta: BO,
        item: HO
      } = yO, QO = () => {
        EO(yO.key, HO)
      };
      return (0, fO.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [BO.equipped && (0, fO.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, fO.jsx)(KO.c, {
            name: "check"
          }), nO("loadoutShop:equipped")]
        }), BO.unlocked && !BO.equipped && (0, fO.jsxs)(fO.Fragment, {
          children: [(0, fO.jsx)("span", {
            className: "LoadoutCardState",
            children: BO.free ? nO("loadoutShop:free") : nO("loadoutShop:owned")
          }), (0, fO.jsx)(dO.d, {
            className: "LoadoutCardButton",
            disabled: !kO,
            onClick: QO,
            children: nO("loadoutShop:equip")
          })]
        }), !BO.unlocked && (0, fO.jsxs)(fO.Fragment, {
          children: [(0, fO.jsxs)("span", {
            className: zO()("LoadoutPrice", {
              LoadoutPriceShort: !kO
            }),
            children: [LO && (0, fO.jsx)(fE, {
              currency: LO,
              className: "LoadoutPriceIcon"
            }), HO.cost]
          }), (0, fO.jsx)(dO.j, {
            className: "LoadoutCardButton",
            disabled: !kO,
            onClick: QO,
            children: nO("loadoutShop:unlock")
          })]
        })]
      })
    }

    function pE(OO) {
      let {
        shopInfo: yO,
        selectedCategoryKey: EO,
        selectCategory: kO,
        buy: LO,
        canAfford: zO,
        currencyAmounts: nO
      } = OO;
      const {
        t: dO
      } = (0, TO.B)(), BO = VE(yO), {
        loadout: HO,
        items: QO
      } = yO[EO], VO = OO => zO(OO, (0, hO.b)(OO, null)), tO = {
        buy: (OO, yO) => {
          VO(yO) && LO(OO, yO)
        },
        affordable: VO,
        currencyAmounts: nO
      };
      return (0, fO.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, fO.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, fO.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, fO.jsx)("h2", {
              children: dO("loadoutShop:title")
            }), (0, fO.jsx)("p", {
              children: dO("loadoutShop:subtitle")
            })]
          }), (0, fO.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: BO.map((OO => {
              var LO, zO;
              const {
                config: dO
              } = OO;
              return (0, fO.jsxs)(lO.Fragment, {
                children: ["perk" === dO.slot && (0, fO.jsx)(jE, {
                  points: dO.points,
                  reached: (null !== (LO = null === nO || void 0 === nO || null === (zO = nO[dO.pointsCurrency]) || void 0 === zO ? void 0 : zO.amount) && void 0 !== LO ? LO : 0) >= dO.points
                }), (0, fO.jsx)(sE, {
                  slot: OO,
                  items: yO[OO.categoryKey].items,
                  selected: OO.categoryKey === EO,
                  onClick: () => {
                    kO(OO.categoryKey)
                  }
                })]
              }, OO.categoryKey)
            }))
          }), (0, fO.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === HO || void 0 === HO ? void 0 : HO.slot) && (0, fO.jsx)(iE, {
              items: QO,
              ...tO
            }), "perk" === (null === HO || void 0 === HO ? void 0 : HO.slot) && (0, fO.jsxs)(fO.Fragment, {
              children: [(0, fO.jsx)("p", {
                className: "LoadoutPickerNote",
                children: dO("loadoutShop:tierPicker", {
                  tier: HO.tier,
                  points: HO.points
                })
              }), (0, fO.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: wE(QO, "perk").map((OO => (0, fO.jsx)(vE, {
                  entry: OO,
                  buy: tO.buy,
                  canAfford: VO(OO.item),
                  currency: mE(nO, OO.item)
                }, OO.key)))
              })]
            })]
          })]
        })
      })
    }

    function mE(OO, yO) {
      return yO.currency ? null === OO || void 0 === OO ? void 0 : OO[yO.currency] : void 0
    }

    function jE(OO) {
      let {
        points: yO,
        reached: EO
      } = OO;
      const {
        t: kO
      } = (0, TO.B)();
      return (0, fO.jsxs)("div", {
        className: zO()("LoadoutStep", {
          LoadoutStepReached: EO
        }),
        title: kO("loadoutShop:pointsTooltip", {
          points: yO
        }),
        children: [(0, fO.jsx)(KO.c, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, fO.jsxs)("span", {
          children: [EO && (0, fO.jsx)(KO.c, {
            name: "check"
          }), kO("loadoutShop:points", {
            points: yO
          })]
        })]
      })
    }

    function sE(OO) {
      let {
        slot: yO,
        items: EO,
        selected: kO,
        onClick: LO
      } = OO;
      const {
        t: nO
      } = (0, TO.B)(), {
        config: dO
      } = yO, BO = "gun" === dO.slot ? oE(wE(EO, "gun")) : oE(wE(EO, "perk")), HO = "gun" === dO.slot ? nO("loadoutShop:gun") : nO("loadoutShop:tier", {
        tier: dO.tier
      });
      return (0, fO.jsxs)("button", {
        type: "button",
        className: zO()("LoadoutSlot", {
          LoadoutSlotSelected: kO,
          LoadoutSlotEmpty: !BO
        }),
        "data-pad-tab": !0,
        "data-pad-selected": kO ? "true" : void 0,
        "aria-pressed": kO,
        onClick: LO,
        children: [(0, fO.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === BO || void 0 === BO ? void 0 : BO.meta.kind) && (0, fO.jsx)(cO.c, {
            itemName: BO.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === BO || void 0 === BO ? void 0 : BO.meta.kind) && (0, fO.jsx)(KO.c, {
            name: BO.meta.icon
          }), !BO && (0, fO.jsx)(KO.c, {
            name: "plus"
          })]
        }), (0, fO.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, fO.jsx)("small", {
            children: HO
          }), (0, fO.jsx)("b", {
            children: BO ? BO.key : nO("gun" === dO.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function oE(OO) {
      var yO;
      return null !== (yO = OO.find((OO => OO.meta.equipped))) && void 0 !== yO ? yO : null
    }

    function iE(OO) {
      let {
        items: yO,
        buy: EO,
        affordable: kO,
        currencyAmounts: LO
      } = OO;
      const {
        t: zO
      } = (0, TO.B)(), nO = wE(yO, "gun"), dO = oE(nO), BO = {};
      for (const {
          meta: tO
        }
        of nO) {
        const OO = HE.e.get(`${tO.gun}GunStats`),
          yO = RE(tO.gun, OO);
        yO && (BO[tO.gun] = yO)
      }
      const HO = function(OO) {
          const yO = {},
            EO = {};
          for (const LO of UE) {
            yO[LO] = -1 / 0, EO[LO] = 1 / 0;
            for (const kO in OO) yO[LO] = Math.max(yO[LO], OO[kO][LO]), EO[LO] = Math.min(EO[LO], OO[kO][LO])
          }
          const kO = {};
          for (const LO in OO) {
            kO[LO] = {};
            for (const zO of UE) kO[LO][zO] = Math.max(.06, cE(zO, OO[LO][zO], yO[zO], EO[zO]))
          }
          return kO
        }(BO),
        QO = dO ? BO[dO.meta.gun] : void 0,
        [hO, VO] = zO("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, fO.jsxs)(fO.Fragment, {
        children: [dO && (0, fO.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [hO, (0, fO.jsx)("b", {
            className: "LoadoutGold",
            children: dO.key
          }), VO]
        }), (0, fO.jsx)("div", {
          className: "LoadoutGunGrid",
          children: nO.map((OO => (0, fO.jsx)(ZE, {
            entry: OO,
            stats: BO[OO.meta.gun],
            bars: HO[OO.meta.gun],
            compared: OO.meta.equipped ? void 0 : QO,
            buy: EO,
            canAfford: kO(OO.item),
            currency: mE(LO, OO.item)
          }, OO.key)))
        })]
      })
    }
    var lE = EO(21),
      TE = EO(2158),
      uE = EO(38104),
      qE = EO(1077),
      xE = EO(5913),
      NE = EO(38111);

    function IE(OO, yO, EO) {
      const kO = OO.filter((OO => OO !== yO));
      return kO.splice(EO, 0, yO), kO
    }

    function YE(OO, yO) {
      return OO.length === yO.length && OO.every(((OO, EO) => OO === yO[EO]))
    }
    var XE = EO(38124);

    function aE(OO) {
      let {
        count: yO,
        max: EO,
        canReset: LO,
        onReset: nO,
        onDone: dO
      } = OO;
      const {
        t: BO
      } = (0, TO.B)(), [HO, QO] = (0, lO.useState)(!1);
      return (0, lO.useEffect)((() => {
        if (!HO) return;
        const OO = window.setTimeout((() => {
          QO(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(OO)
        }
      }), [HO]), (0, fO.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, fO.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: BO("bedwarsShop:editing")
        }), (0, fO.jsxs)(kO.b, {
          level: 2,
          surface: "sunken",
          as: "span",
          className: zO()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: yO >= EO
          }),
          title: BO("bedwarsShop:pinnedCount", {
            pinned: yO,
            max: EO
          }),
          children: [(0, fO.jsx)(KO.c, {
            name: "thumbs-up"
          }), yO, "/", EO]
        }), (0, fO.jsxs)(kO.b, {
          level: 2,
          surface: "raised",
          as: "button",
          type: "button",
          className: zO()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: HO
          }),
          disabled: !LO,
          "aria-label": BO("bedwarsShop:resetQuickBuy"),
          title: BO("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            HO ? (QO(!1), nO()) : QO(!0)
          },
          children: [(0, fO.jsx)(KO.c, {
            name: "rotate-left"
          }), HO && BO("bedwarsShop:resetConfirm")]
        }), (0, fO.jsxs)(kO.b, {
          level: 2,
          surface: "raised",
          as: "button",
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: dO,
          children: [(0, fO.jsx)(KO.c, {
            name: "check"
          }), BO("bedwarsShop:done")]
        })]
      })
    }
    var CE = EO(2400),
      PE = EO(38130),
      rE = EO(1784);

    function WE(OO) {
      let {
        item: yO,
        state: EO,
        currency: kO
      } = OO;
      const {
        t: LO
      } = (0, TO.B)();
      if ("done" === EO || "lost" === EO) {
        var zO;
        const OO = null === (zO = yO.bedwars) || void 0 === zO ? void 0 : zO.tiers,
          kO = void 0 !== OO && OO.owned >= OO.total;
        return (0, fO.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, fO.jsx)(KO.c, {
            name: "done" === EO ? "check" : "xmark"
          }), kO && LO("bedwarsShop:max"), !kO && yO.buyButtonText && (0, fO.jsx)(sO.b, {
            text: yO.buyButtonText
          })]
        })
      }
      return (0, fO.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [kO && (0, fO.jsx)(fE, {
          currency: kO,
          className: "BedwarsTilePriceIcon"
        }), (0, fO.jsx)("b", {
          children: (0, hO.b)(yO, null)
        }), "short" === EO && (0, fO.jsx)(KO.c, {
          name: "lock"
        })]
      })
    }

    function AE(OO) {
      let {
        paid: yO,
        price: EO
      } = OO;
      return (0, fO.jsxs)("span", {
        className: "BedwarsTileChipIn",
        children: [(0, fO.jsx)("span", {
          className: "BedwarsTileChipInFill",
          style: {
            width: 100 * yO / EO + "%"
          }
        }), (0, fO.jsxs)("b", {
          children: [yO, "/", EO]
        })]
      })
    }

    function eE(OO) {
      var yO;
      let {
        item: EO
      } = OO;
      return (0, fO.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, fO.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [EO.image && (0, fO.jsx)(GO, {
            item: EO
          }), (null !== (yO = EO.amount) && void 0 !== yO ? yO : 0) > 1 && (0, fO.jsx)("b", {
            className: "BedwarsTileAmount",
            children: EO.amount
          })]
        })
      })
    }

    function SE(OO) {
      var yO, EO, LO, nO, dO, BO;
      let {
        itemKey: HO,
        keyCode: QO,
        touch: hO,
        item: VO,
        state: tO,
        currency: gO,
        waiting: wO,
        actions: bO
      } = OO;
      const {
        t: DO
      } = (0, TO.B)(), UO = (0, lO.useRef)(null), RO = (0, lO.useRef)({
        itemKey: HO,
        state: tO,
        actions: bO
      });
      RO.current = {
        itemKey: HO,
        state: tO,
        actions: bO
      };
      const cO = (0, lO.useRef)(null),
        FO = (0, lO.useRef)(0),
        GO = (0, lO.useRef)(0),
        ZO = (0, lO.useRef)(null),
        vO = (0, lO.useRef)(!1),
        JO = !0 === (null === (yO = VO.bedwars) || void 0 === yO ? void 0 : yO.stackable),
        pO = null === (EO = VO.bedwars) || void 0 === EO ? void 0 : EO.board,
        mO = () => {
          var OO, yO;
          window.clearTimeout(FO.current), window.clearInterval(GO.current), null === (OO = ZO.current) || void 0 === OO || OO.abort(), ZO.current = null, cO.current = null, null === (yO = UO.current) || void 0 === yO || yO.classList.remove("BedwarsTileHolding")
        };
      (0, lO.useEffect)((() => mO), []);
      return (0, fO.jsxs)("button", {
        ref: UO,
        type: "button",
        className: zO()("BedwarsTile", `BedwarsTile-${tO}`),
        "data-key-code": null !== QO && void 0 !== QO ? QO : void 0,
        "aria-disabled": "done" === tO || "lost" === tO || void 0,
        "data-pad-repeat": null !== (LO = (0, NO.b)(VO)) && void 0 !== LO ? LO : void 0,
        "data-pad-repeat-wait": wO || void 0,
        onPointerDown: OO => {
          if (OO.button > 0 || (0, xO.m)(OO.nativeEvent)) return;
          mO(), vO.current = !1, cO.current = {
            x: OO.clientX,
            y: OO.clientY
          };
          const yO = "mouse" !== OO.pointerType;
          FO.current = window.setTimeout((() => {
            (OO => {
              const yO = UO.current;
              if (!cO.current || !yO) return;
              const EO = JO && "buy" === RO.current.state;
              if ((EO || OO) && (vO.current = !0, OO && RO.current.actions.showTip(RO.current.itemKey, yO), EO && RO.current.actions.attempt(RO.current.itemKey, yO, !1))) {
                yO.classList.add("BedwarsTileHolding");
                const OO = new AbortController;
                window.addEventListener("pointerdown", mO, {
                  capture: !0,
                  signal: OO.signal
                }), window.addEventListener("blur", mO, {
                  signal: OO.signal
                }), document.addEventListener("visibilitychange", mO, {
                  signal: OO.signal
                }), ZO.current = OO;
                let EO = 0;
                GO.current = window.setInterval((() => {
                  (++EO > 16 || !RO.current.actions.attempt(RO.current.itemKey, yO, !0)) && mO()
                }), 250)
              }
            })(yO)
          }), 380)
        },
        onPointerMove: OO => {
          const yO = cO.current;
          !yO || vO.current || (0, rE.e)(yO, OO) || window.clearTimeout(FO.current)
        },
        onPointerUp: mO,
        onPointerCancel: mO,
        onPointerLeave: OO => {
          mO(), "mouse" === OO.pointerType && bO.showTip(null, null)
        },
        onPointerEnter: OO => {
          "mouse" === OO.pointerType && UO.current && bO.showTip(HO, UO.current)
        },
        onContextMenu: OO => {
          OO.preventDefault()
        },
        onClick: OO => {
          const yO = vO.current && OO.detail > 0;
          OO.detail > 0 && (vO.current = !1), yO || UO.current && bO.attempt(HO, UO.current, !1)
        },
        children: [(QO || hO || VO.badge) && (0, fO.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [QO && (0, fO.jsx)(CE.c, {
            keyCode: QO,
            padHidesKey: !0
          }), hO && (0, fO.jsx)(kO.b, {
            level: 2,
            surface: "raised",
            as: "span",
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: OO => {
              OO.stopPropagation()
            },
            onClick: OO => {
              OO.stopPropagation(), bO.showTip(HO, UO.current)
            },
            children: (0, fO.jsx)(KO.c, {
              name: "circle-info"
            })
          }), VO.badge && (0, fO.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, fO.jsx)(sO.b, {
              text: VO.badge.text
            })
          })]
        }), (null === (nO = VO.bedwars) || void 0 === nO ? void 0 : nO.tiers) && (0, fO.jsx)(PE.d, {
          owned: VO.bedwars.tiers.owned,
          total: VO.bedwars.tiers.total
        }), (0, fO.jsx)(eE, {
          item: VO
        }), (0, fO.jsxs)("span", {
          className: "BedwarsTileName",
          children: [pO && DO(`bedwarsShop:${pO}`), !pO && (0, fO.jsx)(sO.b, {
            text: null !== (dO = VO.customTitle) && void 0 !== dO ? dO : HO
          })]
        }), pO && (0, fO.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, fO.jsx)(sO.b, {
            text: VO.description
          })
        }), (null === (BO = VO.bedwars) || void 0 === BO ? void 0 : BO.chipIn) && (0, fO.jsx)(AE, {
          paid: VO.bedwars.chipIn.paid,
          price: VO.bedwars.chipIn.price
        }), (0, fO.jsx)(WE, {
          item: VO,
          state: tO,
          currency: gO
        })]
      })
    }

    function ME(OO) {
      OO.animate([{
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

    function Ok(OO) {
      var yO, EO;
      let {
        itemKey: kO,
        item: LO,
        className: nO,
        corner: dO,
        extra: BO,
        bar: HO,
        ...QO
      } = OO;
      return (0, fO.jsxs)("button", {
        type: "button",
        className: zO()("BedwarsTile", "BedwarsEditTile", nO),
        onContextMenu: OO => {
          OO.preventDefault()
        },
        ...QO,
        children: [(0, fO.jsx)("span", {
          className: "BedwarsTileCorner",
          children: dO
        }), BO, (null === (yO = LO.bedwars) || void 0 === yO ? void 0 : yO.tiers) && (0, fO.jsx)(PE.d, {
          owned: LO.bedwars.tiers.owned,
          total: LO.bedwars.tiers.total
        }), (0, fO.jsx)(eE, {
          item: LO
        }), (0, fO.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, fO.jsx)(sO.b, {
            text: null !== (EO = LO.customTitle) && void 0 !== EO ? EO : kO
          })
        }), HO]
      })
    }

    function yk(OO) {
      let {
        shopInfo: yO,
        categoryKey: EO,
        editable: LO,
        draft: nO,
        setDraft: dO,
        touch: BO,
        tileStateOf: HO,
        currencyOf: QO,
        keyCodes: hO
      } = OO;
      const {
        t: VO
      } = (0, TO.B)(), tO = LO.maxPins, [gO, wO] = (0, lO.useState)(null), bO = null !== gO && nO.includes(gO) ? gO : null, DO = function(OO) {
        const [yO, EO] = (0, lO.useState)(null), kO = (0, lO.useRef)(null), LO = (0, lO.useRef)(null), zO = (0, lO.useRef)(!1), nO = (0, lO.useRef)(OO);
        return nO.current = OO, (0, lO.useEffect)((() => () => {
          var OO;
          null === (OO = LO.current) || void 0 === OO || OO.abort()
        }), []), {
          dragging: yO,
          ghostRef: kO,
          onPointerDown: (OO, yO) => {
            var dO;
            if (zO.current = !1, yO.button > 0 || (0, xO.m)(yO.nativeEvent)) return;
            null === (dO = LO.current) || void 0 === dO || dO.abort();
            const BO = new AbortController;
            LO.current = BO;
            const HO = {
                x: yO.clientX,
                y: yO.clientY
              },
              QO = yO.pointerId;
            let hO = !1;
            window.addEventListener("pointermove", (yO => {
              if (yO.pointerId !== QO || !hO && (0, rE.e)(HO, yO)) return;
              hO || (hO = !0, EO({
                pin: OO,
                x: yO.clientX,
                y: yO.clientY
              }));
              const LO = kO.current;
              LO && (LO.style.left = `${yO.clientX}px`, LO.style.top = `${yO.clientY}px`), nO.current(OO, yO.clientX, yO.clientY)
            }), {
              signal: BO.signal
            });
            const VO = OO => {
              OO.pointerId === QO && (BO.abort(), hO && (zO.current = !0, EO(null)))
            };
            window.addEventListener("pointerup", VO, {
              signal: BO.signal
            }), window.addEventListener("pointercancel", VO, {
              signal: BO.signal
            })
          },
          endsDrag: () => {
            const OO = zO.current;
            return zO.current = !1, OO
          }
        }
      }(((OO, yO, EO) => {
        var kO;
        const LO = null === (kO = document.elementFromPoint(yO, EO)) || void 0 === kO ? void 0 : kO.closest("[data-qb-slot]"),
          zO = LO ? Math.min(Number(LO.dataset.qbSlot), nO.length - 1) : -1; - 1 !== zO && nO[zO] !== OO && dO(IE(nO, OO, zO))
      })), UO = yO[EO].items;
      if (EO !== LO.categoryKey) return (0, fO.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, NE.H)(UO).map((OO => {
          var yO;
          const EO = UO[OO],
            kO = null === (yO = EO.bedwars) || void 0 === yO ? void 0 : yO.pin,
            LO = void 0 !== kO && nO.includes(kO);
          return (0, fO.jsx)(Ok, {
            itemKey: OO,
            item: EO,
            className: zO()({
              BedwarsEditTilePinned: LO,
              BedwarsEditTileOff: void 0 === kO || !LO && nO.length >= tO
            }),
            "aria-disabled": void 0 === kO || void 0,
            "aria-pressed": LO,
            corner: null,
            bar: (0, fO.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, fO.jsx)(KO.c, {
                name: LO ? "check" : "plus"
              }), VO(LO ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: OO => {
              const yO = void 0 === kO ? null : function(OO, yO, EO) {
                return OO.includes(yO) ? OO.filter((OO => OO !== yO)) : OO.length < EO ? [...OO, yO] : null
              }(nO, kO, tO);
              yO ? dO(yO) : ME(OO.currentTarget)
            }
          }, OO)
        }))
      });
      const RO = function(OO) {
          const yO = new Map;
          for (const {
              categoryKey: kO,
              tab: LO
            }
            of(0, NE.h)(OO)) {
            if (null === LO || "quickBuy" === LO) continue;
            const zO = OO[kO].items;
            for (const OO in zO) {
              var EO;
              const LO = null === (EO = zO[OO].bedwars) || void 0 === EO ? void 0 : EO.pin;
              void 0 === LO || yO.has(LO) || yO.set(LO, {
                categoryKey: kO,
                itemKey: OO
              })
            }
          }
          return yO
        }(yO),
        cO = nO.flatMap((OO => {
          const EO = RO.get(OO);
          return EO ? [{
            pin: OO,
            ...EO,
            item: yO[EO.categoryKey].items[EO.itemKey]
          }] : []
        })),
        FO = function(OO) {
          return (0, NE.H)(OO).filter((yO => {
            var EO;
            return void 0 === (null === (EO = OO[yO].bedwars) || void 0 === EO ? void 0 : EO.pin)
          }))
        }(UO),
        ZO = Math.max(0, tO - cO.length),
        vO = DO.dragging && RO.get(DO.dragging.pin),
        JO = OO => {
          null !== bO && dO(IE(nO, bO, Math.min(OO, nO.length - 1))), wO(null)
        };
      return (0, fO.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [cO.map(((OO, yO) => {
          var EO, LO;
          let {
            pin: tO,
            itemKey: gO,
            item: UO
          } = OO;
          const RO = BO ? null : null !== (EO = hO[yO]) && void 0 !== EO ? EO : null;
          return (0, fO.jsx)(Ok, {
            itemKey: gO,
            item: UO,
            className: zO()("BedwarsEditTileMovable", `BedwarsTile-${HO(UO)}`, {
              BedwarsEditTileSelected: bO === tO,
              BedwarsEditTileDragging: (null === (LO = DO.dragging) || void 0 === LO ? void 0 : LO.pin) === tO
            }),
            "data-qb-slot": yO,
            "data-pad-key": `quickBuy-${tO}`,
            "aria-pressed": bO === tO,
            corner: (0, fO.jsxs)(fO.Fragment, {
              children: [RO && (0, fO.jsx)(CE.c, {
                keyCode: RO,
                padHidesKey: !0
              }), BO && (0, fO.jsx)(KO.c, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, fO.jsx)(kO.b, {
              level: 2,
              as: "span",
              className: "BedwarsEditRemove",
              "aria-label": VO("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: OO => {
                OO.stopPropagation()
              },
              onClick: OO => {
                OO.stopPropagation(), wO(null), dO(nO.filter((OO => OO !== tO)))
              },
              children: (0, fO.jsx)(KO.c, {
                name: "xmark"
              })
            }),
            bar: (0, fO.jsx)(WE, {
              item: UO,
              state: HO(UO),
              currency: QO(UO)
            }),
            onPointerDown: OO => {
              DO.onPointerDown(tO, OO)
            },
            onClick: () => {
              DO.endsDrag() || (null === bO || bO === tO ? wO(bO === tO ? null : tO) : JO(yO))
            }
          }, tO)
        })), FO.map(((OO, yO) => {
          var EO;
          const kO = UO[OO],
            LO = BO ? null : null !== (EO = hO[cO.length + yO]) && void 0 !== EO ? EO : null;
          return (0, fO.jsx)(Ok, {
            itemKey: OO,
            item: kO,
            className: zO()("BedwarsEditTileLocked", `BedwarsTile-${HO(kO)}`),
            "data-qb-slot": cO.length + yO,
            title: VO("bedwarsShop:luckyLocked"),
            corner: (0, fO.jsxs)(fO.Fragment, {
              children: [LO && (0, fO.jsx)(CE.c, {
                keyCode: LO,
                padHidesKey: !0
              }), kO.badge && (0, fO.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, fO.jsx)(sO.b, {
                  text: kO.badge.text
                })
              })]
            }),
            extra: (0, fO.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, fO.jsx)(KO.c, {
                name: "lock"
              })
            }),
            bar: (0, fO.jsx)(WE, {
              item: kO,
              state: HO(kO),
              currency: QO(kO)
            }),
            onClick: OO => {
              null === bO ? ME(OO.currentTarget) : JO(nO.length - 1)
            }
          }, OO)
        })), Array.from({
          length: ZO
        }, ((OO, yO) => (0, fO.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": cO.length + FO.length + yO,
          children: (0, fO.jsx)(KO.c, {
            name: "plus"
          })
        }, yO))), DO.dragging && vO && (0, fO.jsx)("span", {
          ref: DO.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: DO.dragging.x,
            top: DO.dragging.y
          },
          children: (0, fO.jsx)(GO, {
            item: yO[vO.categoryKey].items[vO.itemKey]
          })
        })]
      })
    }
    var Ek = EO(2470);
    const kk = {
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
      Lk = new Map([
        [Ek.h, "shield-halved"],
        [Ek.k, "gavel"],
        [Ek.m, "hammer"]
      ]);

    function zk(OO) {
      let {
        tabs: yO,
        labels: EO,
        named: LO,
        selectedCategoryKey: nO,
        selectCategory: dO,
        traderDot: BO,
        disabled: HO,
        editKey: QO,
        manageLobby: hO
      } = OO;
      const {
        t: VO
      } = (0, TO.B)();
      return (0, fO.jsxs)("nav", {
        className: zO()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: LO
        }),
        "data-pad-tabs": "2",
        children: [yO.map(((OO, yO) => {
          var QO;
          const {
            categoryKey: hO,
            tab: VO
          } = OO, tO = hO === nO, gO = EO[yO];
          return (0, fO.jsxs)(kO.b, {
            level: 2,
            surface: "raised",
            as: "button",
            type: "button",
            className: zO()("BedwarsShopTab", {
              BedwarsShopTabSelected: tO
            }),
            "aria-label": LO ? void 0 : gO,
            title: LO ? void 0 : gO,
            "aria-pressed": tO,
            disabled: HO(OO),
            "data-pad-tab": !0,
            "data-pad-selected": tO ? "true" : void 0,
            "data-pad-default-focus": tO && (0, NO.e)(hO) || void 0,
            onClick: () => {
              dO(hO)
            },
            children: [(0, fO.jsx)(KO.c, {
              name: null === VO ? null !== (QO = Lk.get(hO)) && void 0 !== QO ? QO : "list" : kk[VO]
            }), LO && (0, fO.jsx)("span", {
              className: "BedwarsShopTabName",
              children: gO
            }), (0, NE.x)(VO) && !tO && BO && (0, fO.jsx)(mO.c, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, hO)
        })), QO && (0, fO.jsx)(kO.b, {
          level: 2,
          surface: "raised",
          as: "button",
          type: "button",
          className: zO()("BedwarsShopTab", {
            BedwarsShopTabSelected: QO.editing
          }),
          "aria-label": VO(QO.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: VO(QO.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": QO.editing,
          disabled: QO.disabled,
          onClick: QO.toggle,
          children: (0, fO.jsx)(KO.c, {
            name: QO.editing ? "check" : "pen"
          })
        }), hO && (0, fO.jsx)(kO.b, {
          level: 2,
          surface: "raised",
          as: "button",
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": VO("lobbyManageEntry:manageLobby"),
          title: VO("lobbyManageEntry:manageLobby"),
          onClick: hO,
          "data-pad-destructive": !0,
          children: (0, fO.jsx)(KO.c, {
            name: "users-gear"
          })
        })]
      })
    }

    function nk(OO) {
      var yO;
      const EO = function(OO) {
          var yO;
          const EO = (0, NE.h)(OO).find((OO => {
              let {
                tab: yO
              } = OO;
              return "quickBuy" === yO
            })),
            kO = EO && (null === (yO = OO[EO.categoryKey].bedwars) || void 0 === yO ? void 0 : yO.quickBuy);
          return EO && kO ? {
            categoryKey: EO.categoryKey,
            ...kO
          } : null
        }(OO),
        [kO, LO] = (0, lO.useState)(null),
        zO = (0, lO.useRef)(kO);
      zO.current = kO;
      const nO = null === EO || void 0 === EO ? void 0 : EO.pins,
        dO = (0, lO.useRef)(nO);
      dO.current = nO;
      const [BO, HO] = (0, lO.useState)(null), QO = () => {
        var OO;
        const yO = zO.current;
        if (!yO) return null;
        const EO = null !== (OO = dO.current) && void 0 !== OO ? OO : yO.from;
        return YE(yO.pins, yO.from) || YE(yO.pins, EO) ? null : (VO.gameBridge.send("saveBedwarsQuickBuy", {
          pins: yO.pins
        }), EO)
      }, hO = () => {
        const OO = QO();
        OO && HO(OO), LO(null)
      }, tO = null !== EO;
      (0, lO.useEffect)((() => {
        !tO && zO.current && hO()
      }), [tO]), (0, lO.useEffect)((() => () => {
        QO()
      }), []);
      const gO = null !== BO && void 0 !== nO && YE(nO, BO);
      return BO && !gO && HO(null), {
        editable: EO,
        saving: gO,
        draft: null !== (yO = null === kO || void 0 === kO ? void 0 : kO.pins) && void 0 !== yO ? yO : null,
        setDraft: OO => {
          LO((yO => yO && {
            from: yO.from,
            pins: OO
          }))
        },
        start: () => {
          EO && LO({
            from: EO.pins,
            pins: [...EO.pins]
          })
        },
        finish: hO
      }
    }

    function dk(OO) {
      let {
        scrollerRef: yO
      } = OO;
      const EO = (0, lO.useRef)(null),
        LO = (0, lO.useRef)(null);
      (0, lO.useEffect)((() => {
        const OO = yO.current,
          kO = EO.current,
          zO = LO.current;
        if (!OO || !kO || !zO) return;
        const nO = () => {
          const yO = OO.clientHeight / Math.max(1, OO.scrollHeight);
          kO.classList.toggle("BedwarsShopScrollbarIdle", OO.scrollHeight - OO.clientHeight <= 1);
          const EO = Math.max(28, Math.round(kO.clientHeight * Math.min(1, yO))),
            LO = Math.max(1, OO.scrollHeight - OO.clientHeight);
          zO.style.height = `${EO}px`, zO.style.transform = `translateY(${Math.round((kO.clientHeight-EO)*OO.scrollTop/LO)}px)`
        };
        nO(), OO.addEventListener("scroll", nO, {
          passive: !0
        });
        const dO = new ResizeObserver(nO);
        return dO.observe(OO), OO.firstElementChild && dO.observe(OO.firstElementChild), () => {
          OO.removeEventListener("scroll", nO), dO.disconnect()
        }
      }), [yO]);
      return (0, fO.jsx)("div", {
        ref: EO,
        className: "BedwarsShopScrollbar",
        onPointerDown: OO => {
          const EO = yO.current,
            kO = LO.current;
          if (!EO || !kO || OO.target !== OO.currentTarget) return;
          const zO = OO.clientY < kO.getBoundingClientRect().top;
          EO.scrollBy({
            top: (zO ? -1 : 1) * EO.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, fO.jsx)(kO.b, {
          level: 2,
          surface: "control",
          ref: LO,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: OO => {
            const kO = yO.current,
              zO = EO.current,
              nO = LO.current;
            if (!kO || !zO || !nO) return;
            OO.preventDefault(), OO.stopPropagation(), nO.setPointerCapture(OO.pointerId);
            const dO = OO.clientY,
              BO = kO.scrollTop,
              HO = (kO.scrollHeight - kO.clientHeight) / Math.max(1, zO.clientHeight - nO.offsetHeight),
              QO = OO => {
                kO.scrollTop = BO + (OO.clientY - dO) * HO
              },
              hO = () => {
                nO.removeEventListener("pointermove", QO), nO.removeEventListener("pointerup", hO), nO.removeEventListener("pointercancel", hO)
              };
            nO.addEventListener("pointermove", QO), nO.addEventListener("pointerup", hO), nO.addEventListener("pointercancel", hO)
          }
        })
      })
    }
    var Bk = EO(38142),
      Hk = EO(4380),
      Qk = EO(38137);

    function hk(OO) {
      let {
        currencyAmounts: yO,
        fx: EO,
        onFxEnd: kO
      } = OO;
      return (0, fO.jsx)("div", {
        className: "BedwarsShopWallet",
        children: yO && Vk(Object.keys(yO)).map((OO => {
          const LO = yO[OO];
          return LO.hidden ? null : (0, fO.jsx)(tk, {
            currency: OO,
            info: LO,
            fx: EO.filter((yO => yO.currency === OO)),
            onFxEnd: kO
          }, OO)
        }))
      })
    }

    function Vk(OO) {
      const yO = OO => {
        const yO = Qk.c.indexOf(OO);
        return -1 === yO ? Qk.c.length : yO
      };
      return [...OO].sort(((OO, EO) => yO(OO) - yO(EO)))
    }

    function tk(OO) {
      var yO;
      let {
        currency: EO,
        info: LO,
        fx: nO,
        onFxEnd: dO
      } = OO;
      const BO = (0, lO.useRef)(null),
        HO = (0, lO.useRef)(null);
      (0, Hk.g)(EO, HO);
      const QO = (0, Hk.h)(EO, LO.amount),
        hO = null === (yO = nO.findLast((OO => null === OO.amount))) || void 0 === yO ? void 0 : yO.id;
      return (0, lO.useEffect)((() => {
        var OO;
        void 0 !== hO && (null === (OO = BO.current) || void 0 === OO || OO.animate([{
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
      }), [hO]), (0, fO.jsxs)(kO.b, {
        level: 2,
        surface: "sunken",
        as: "span",
        ref: BO,
        className: zO()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === QO
        }),
        title: EO,
        children: [(0, fO.jsx)(fE, {
          currency: LO,
          className: "BedwarsShopChipIcon",
          iconRef: HO
        }), (0, fO.jsx)("b", {
          children: (0, Bk.b)(QO, 4)
        }), nO.map((OO => (0, fO.jsx)("i", {
          className: null === OO.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            dO(OO.id)
          },
          children: null !== OO.amount && `-${OO.amount}`
        }, OO.id)))]
      })
    }
    var gk = EO(38149);
    const wk = ["upgrades", "luckyUpgrades"],
      bk = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function Dk(OO) {
      var yO, EO, LO;
      const {
        shopInfo: nO,
        selectedCategoryKey: dO,
        selectCategory: BO,
        canAfford: HO,
        currencyAmounts: QO,
        awaitingPurchase: VO,
        message: tO,
        renderCategoryRows: gO,
        manageLobby: wO
      } = OO, {
        t: bO
      } = (0, TO.B)(), {
        isTouchScreen: DO
      } = (0, lE.r)(["isTouchScreen"]), UO = !0 === (null === (yO = (0, XE.g)()) || void 0 === yO ? void 0 : yO.goldDot), RO = (0, lO.useContext)(uE.d), KO = (0, qE.p)(NE.d), cO = (0, NE.b)(nO, KO), {
        rows: FO,
        scrolls: ZO
      } = (0, NE.B)(nO, cO), vO = (0, lO.useRef)(null), JO = (0, lO.useRef)(0), [pO, mO] = (0, lO.useState)(null), [jO, oO] = (0, lO.useState)([]), [iO, uO] = (0, lO.useState)([]), qO = nk(nO), xO = qO.draft, NO = (0, NE.h)(nO), IO = (0, lO.useRef)(null), YO = NO.map((OO => {
        var yO;
        let {
          categoryKey: EO,
          tab: kO
        } = OO;
        return bO(null === kO ? null !== (yO = nO[EO].customTitle) && void 0 !== yO ? yO : EO : `bedwarsShop:${kO}`)
      })), XO = function(OO, yO) {
        const [EO, kO] = (0, lO.useState)(""), [LO, zO] = (0, lO.useState)("measureIcons"), nO = (0, lO.useRef)(0);
        return (0, lO.useLayoutEffect)((() => {
          const yO = OO.current,
            EO = null === yO || void 0 === yO ? void 0 : yO.querySelector(".BedwarsShopWallet");
          if (!yO || !EO) return;
          const LO = new ResizeObserver((() => {
            kO(`${yO.offsetWidth}:${EO.offsetWidth}`)
          }));
          return LO.observe(yO), LO.observe(EO), () => {
            LO.disconnect()
          }
        }), [OO]), (0, lO.useLayoutEffect)((() => {
          zO("measureIcons")
        }), [EO, yO]), (0, lO.useLayoutEffect)((() => {
          const yO = OO.current;
          yO && 0 !== yO.offsetWidth && ("measureIcons" === LO ? (nO.current = yO.offsetHeight, zO("measureNames")) : "measureNames" === LO && zO(yO.offsetHeight > nO.current || yO.scrollWidth > yO.clientWidth + 1 ? "icons" : "names"))
        }), [LO, EO, OO]), "names" === LO || "measureNames" === LO
      }(IO, [...YO, wO && "manageLobby", qO.editable && "editQuickBuy", xO && "editing"].join()), aO = null === (EO = NO.find((OO => OO.categoryKey === dO))) || void 0 === EO ? void 0 : EO.tab, CO = (0, NE.t)(null !== aO && void 0 !== aO ? aO : null), PO = nO[dO].items, rO = (0, NE.i)(PO), WO = (0, NE.H)(PO), AO = (0, NE.K)(nO, dO, KO), eO = OO => HO(OO, (0, hO.b)(OO, null)), SO = OO => OO.currency ? null === QO || void 0 === QO ? void 0 : QO[OO.currency] : void 0, MO = (0, lO.useRef)({
        props: OO,
        items: PO,
        selectedTab: aO
      });
      MO.current = {
        props: OO,
        items: PO,
        selectedTab: aO
      }, (0, lO.useEffect)((() => {
        var OO;
        null === (OO = vO.current) || void 0 === OO || OO.scrollTo({
          top: 0
        }), mO(null)
      }), [dO]), (0, xE.d)((OO => !DO && bk.includes(OO.code) && !OO.ctrlKey && !OO.altKey && !OO.metaKey && !(0, TE.isTypingInInput)()), (OO => {
        var yO, EO;
        (OO.stopPropagation(), OO.repeat) || (null === (yO = vO.current) || void 0 === yO || null === (EO = yO.querySelector(`.BedwarsTile[data-key-code="${OO.code}"]`)) || void 0 === EO || EO.click())
      }));
      const Oy = OO => {
          oO((yO => [...yO, OO]))
        },
        yy = {
          attempt: (OO, yO, EO) => {
            const {
              props: kO,
              items: LO,
              selectedTab: zO
            } = MO.current, nO = LO[OO];
            if (!nO) return !1;
            if (EO && kO.awaitingPurchase) return !0;
            const dO = (0, hO.b)(nO, null),
              BO = (0, NE.J)(nO, kO.canAfford(nO, dO));
            if ("buy" !== BO) return yO.animate([{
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
            }), "short" === BO && nO.currency && Oy({
              id: JO.current++,
              currency: nO.currency,
              amount: null
            }), !1;
            kO.buy(OO, nO), yO.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), nO.currency && dO > 0 && Oy({
              id: JO.current++,
              currency: nO.currency,
              amount: dO
            });
            const HO = yO.querySelector(".BedwarsTileArtBox");
            if (HO && zO && !wk.includes(zO)) {
              const OO = HO.getBoundingClientRect(),
                yO = {
                  id: JO.current++,
                  item: nO,
                  left: OO.left,
                  top: OO.top,
                  size: OO.width,
                  drop: window.innerHeight - OO.top
                };
              uO((OO => [...OO, yO]))
            }
            return !0
          },
          showTip: (OO, yO) => {
            if (null === OO || null === yO) return void mO(null);
            const EO = yO.getBoundingClientRect();
            mO({
              itemKey: OO,
              left: EO.left + EO.width / 2,
              top: EO.top,
              bottom: EO.bottom
            })
          }
        },
        Ey = (OO, yO, EO) => {
          var kO;
          const LO = PO[yO];
          return (0, fO.jsx)(SE, {
            itemKey: yO,
            keyCode: null !== (kO = bk[EO]) && void 0 !== kO ? kO : null,
            touch: DO,
            item: LO,
            state: (0, NE.J)(LO, eO(LO)),
            currency: SO(LO),
            waiting: VO,
            actions: yy
          }, OO)
        },
        ky = qO.editable,
        Ly = ky && {
          editing: null !== xO,
          disabled: qO.saving,
          toggle: () => {
            null === xO ? qO.start() : qO.finish(), BO(ky.categoryKey)
          }
        },
        zy = pO ? PO[pO.itemKey] : void 0;
      (0, gk.i)(void 0 !== zy, mO);
      const ny = {
        "--bwRows": FO,
        "--bwCols": cO.columns,
        "--bwTileMinW": `${cO.minTileWidth}px`,
        "--bwRepeat": "250ms"
      };
      return (0, fO.jsxs)("div", {
        className: zO()("BedwarsShopHost", {
          BedwarsShopTouch: DO,
          BedwarsShopScrolls: ZO,
          BedwarsShopFullTiles: cO.fullTiles
        }),
        style: ny,
        children: [(0, fO.jsxs)(kO.b, {
          level: 3,
          surface: "panel",
          className: zO()("BedwarsShop", {
            BedwarsShopEditing: xO
          }),
          children: [(0, fO.jsx)("div", {
            ref: RO,
            className: "BedwarsShopClose"
          }), (0, fO.jsxs)("header", {
            ref: IO,
            className: "BedwarsShopHead",
            children: [(0, fO.jsx)(zk, {
              tabs: NO,
              labels: YO,
              named: XO,
              selectedCategoryKey: dO,
              selectCategory: BO,
              traderDot: UO,
              disabled: OO => {
                let {
                  categoryKey: yO,
                  tab: EO
                } = OO;
                return null !== xO && ! function(OO, yO) {
                  return "quickBuy" === OO || Object.values(yO).some((OO => {
                    var yO;
                    return void 0 !== (null === (yO = OO.bedwars) || void 0 === yO ? void 0 : yO.pin)
                  }))
                }(EO, nO[yO].items)
              },
              editKey: Ly,
              manageLobby: wO
            }), xO && ky && Ly && (0, fO.jsx)(aE, {
              count: xO.length,
              max: ky.maxPins,
              canReset: !YE(xO, ky.defaults),
              onReset: () => {
                qO.setDraft([...ky.defaults])
              },
              onDone: Ly.toggle
            }), !xO && (0, fO.jsx)(hk, {
              currencyAmounts: QO,
              fx: jO,
              onFxEnd: OO => {
                oO((yO => yO.filter((yO => yO.id !== OO))))
              }
            })]
          }), (0, fO.jsxs)(kO.b, {
            level: 2,
            surface: "sunken",
            className: "BedwarsShopMain",
            children: [(0, fO.jsx)("div", {
              ref: vO,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              onScroll: () => {
                mO(null)
              },
              children: (0, fO.jsxs)("div", {
                className: zO()("BedwarsShopWellInner", {
                  BedwarsShopWellChipIn: (0, NE.o)(PO)
                }),
                children: [CO && (0, fO.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: gO()
                }), rO.length > 0 && (0, fO.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": rO.length
                  },
                  children: rO.map(((OO, yO) => {
                    let {
                      stat: EO,
                      itemKey: kO
                    } = OO;
                    return Ey(EO, kO, yO)
                  }))
                }), xO && ky && !CO && (0, fO.jsx)(yk, {
                  shopInfo: nO,
                  categoryKey: dO,
                  editable: ky,
                  draft: xO,
                  setDraft: qO.setDraft,
                  touch: DO,
                  tileStateOf: OO => (0, NE.J)(OO, eO(OO)),
                  currencyOf: SO,
                  keyCodes: bk
                }, dO), !xO && !CO && (0, fO.jsx)("div", {
                  className: zO()("BedwarsShopGrid", {
                    BedwarsShopGridTransposed: null !== AO
                  }),
                  style: null === AO ? void 0 : {
                    "--bwGridRows": AO
                  },
                  children: WO.map(((OO, yO) => Ey(OO, OO, rO.length + yO)))
                })]
              })
            }), (0, fO.jsx)(dk, {
              scrollerRef: vO
            })]
          }), tO]
        }), pO && zy && (0, fO.jsxs)(kO.b, {
          level: 3,
          surface: "page",
          className: zO()("BedwarsShopTip", {
            BedwarsShopTipBelow: pO.top < 120
          }),
          style: {
            "--bwTipX": `${pO.left}px`,
            top: pO.top < 120 ? pO.bottom : pO.top
          },
          children: [(0, fO.jsx)("b", {
            children: (0, fO.jsx)(sO.b, {
              text: null !== (LO = zy.customTitle) && void 0 !== LO ? LO : pO.itemKey
            })
          }), (0, fO.jsx)(sO.b, {
            text: zy.description
          })]
        }), iO.map((OO => (0, fO.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: OO.left,
            top: OO.top,
            width: OO.size,
            height: OO.size,
            "--bwDrop": `${OO.drop}px`
          },
          onAnimationEnd: () => {
            uO((yO => yO.filter((yO => yO.id !== OO.id))))
          },
          children: OO.item.image && (0, fO.jsx)(GO, {
            item: OO.item
          })
        }, OO.id)))]
      })
    }

    function Uk(OO) {
      let {
        currency: yO,
        info: EO,
        smaller: kO,
        show: LO
      } = OO;
      const nO = (0, lO.useRef)(null);
      (0, Hk.g)(yO, nO, LO);
      const dO = (0, Hk.h)(yO, EO.amount);
      return (0, fO.jsxs)("div", {
        className: zO()("ShopCurrencyDiv", {
          SmallText: kO
        }),
        children: [(0, fO.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, fO.jsx)("div", {
            ref: nO,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: EO.iconColour
            },
            children: (0, fO.jsx)(FE, {
              iconName: EO.icon
            })
          }), "\xa0", (0, Bk.b)(dO, 6)]
        }), void 0 !== EO.subtext && EO.subtext.length > 0 && (0, fO.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, fO.jsx)(sO.b, {
            text: EO.subtext
          })
        })]
      })
    }
    var Rk = EO(741);
    class Kk {
      constructor(OO) {
        this.info = OO
      }
      static fromShopInfo(OO) {
        const yO = {};
        for (const EO in OO) {
          const kO = !0 === OO[EO].redDot && !0 !== OO[EO].forceRemoveRedDot;
          yO[EO] = {
            redDot: kO,
            items: {}
          };
          for (const LO in OO[EO].items) {
            const kO = OO[EO].items[LO],
              zO = !0 === kO.redDot && !0 !== kO.forceRemoveRedDot;
            yO[EO].items[LO] = {
              redDot: zO
            }
          }
        }
        return new Kk(yO)
      }
      anyCategoryHasRedDots() {
        for (const OO in this.info)
          if (this.categoryHasRedDot(OO)) return !0;
        return !1
      }
      doesCategoryExist(OO) {
        return !(0, RO.C)(this.info[OO])
      }
      categoryHasRedDot(OO) {
        return !0 === this.info[OO].redDot
      }
      updateCategoryRedDot(OO, yO) {
        this.info[OO].redDot = yO
      }
      doesItemExist(OO, yO) {
        return this.doesCategoryExist(OO) && !(0, RO.C)(this.info[OO].items[yO])
      }
      itemHasRedDot(OO, yO) {
        return !0 === this.info[OO].items[yO].redDot
      }
      updateItemRedDot(OO, yO, EO) {
        this.info[OO].items[yO].redDot = EO
      }
      shallowCopy() {
        return new Kk(this.info)
      }
    }

    function ck(OO, yO) {
      return `${OO}\x1f${yO}`
    }

    function Fk(OO, yO, EO) {
      const kO = Kk.fromShopInfo(OO);
      for (const dO in OO) {
        var LO;
        if (EO.doesCategoryExist(dO)) {
          (null === (LO = yO[dO]) || void 0 === LO ? void 0 : LO.redDot) === OO[dO].redDot && kO.updateCategoryRedDot(dO, EO.categoryHasRedDot(dO));
          for (const LO in OO[dO].items) {
            var zO, nO;
            EO.doesItemExist(dO, LO) && ((null === (zO = yO[dO]) || void 0 === zO || null === (nO = zO.items[LO]) || void 0 === nO ? void 0 : nO.redDot) === OO[dO].items[LO].redDot && kO.updateItemRedDot(dO, LO, EO.itemHasRedDot(dO, LO)))
          }
        }
      }
      return kO
    }

    function fk(OO, yO, EO, kO, LO) {
      if (null !== yO && !kO) return yO;
      if (null === EO || !OO[EO] || LO && !kO) {
        const yO = (0, NE.k)(OO);
        return yO.length > 0 ? yO[0] : null
      }
      return EO
    }

    function Gk(OO, yO, EO) {
      if ((0, RO.C)(OO) || 0 === Object.keys(OO).length) return {
        shopInfo: {},
        redDotInfo: Kk.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: kO,
        autoSelectCategory: LO
      } = function(OO) {
        const yO = Rk.siteUsedData[Rk.siteUsed].adConfig.showRewardedAds,
          EO = {};
        let kO = null;
        for (const LO in OO) {
          const zO = OO[LO],
            nO = {};
          let dO = !1;
          for (const OO in zO.items) {
            const EO = zO.items[OO];
            (0, hO.e)(EO, yO) && (nO[OO] = EO, dO = !0)
          }
          dO && (EO[LO] = {
            ...zO,
            items: nO
          }, !0 === zO.autoSelectCategory && (kO = LO))
        }
        return {
          shopInfo: EO,
          autoSelectCategory: kO
        }
      }(OO);
      return {
        shopInfo: kO,
        redDotInfo: Fk(kO, yO.shopInfo, yO.redDotInfo),
        selectedCategoryKey: fk(kO, LO, yO.selectedCategoryKey, EO, (0, NE.q)(kO) && !(0, NE.q)(yO.shopInfo))
      }
    }

    function Zk(OO, yO, EO, kO, LO) {
      const zO = {},
        nO = (OO, yO, nO, dO) => {
          var BO, HO;
          const QO = ck(OO, yO),
            VO = null !== (BO = EO[QO]) && void 0 !== BO ? BO : EO[yO];
          if (null !== (HO = dO.userInput) && void 0 !== HO && HO.type) switch (dO.userInput.type) {
            case "dropdown": {
              var tO;
              const OO = !VO || !dO.userInput.dropdownOptions.some((OO => (0, hO.c)(OO) === VO)),
                yO = dO.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === nO || void 0 === nO || null === (tO = nO.userInput) || void 0 === tO ? void 0 : tO.type) || JSON.stringify(nO.userInput.dropdownOptions) !== JSON.stringify(dO.userInput.dropdownOptions)),
                EO = dO.userInput,
                kO = !(0, RO.C)(EO.initialValue) && EO.dropdownOptions.some((OO => (0, hO.c)(OO) === EO.initialValue));
              var gO;
              if (OO || yO)
                if (kO) zO[QO] = null !== (gO = dO.userInput.initialValue) && void 0 !== gO ? gO : null;
                else dO.userInput.dropdownOptions.length > 0 ? zO[QO] = (0, hO.c)(dO.userInput.dropdownOptions[0]) : zO[QO] = null;
              else zO[QO] = VO;
              return
            }
            case "text":
            case "number":
              var wO, bO, DO;
              if ((null === nO || void 0 === nO ? void 0 : nO.userInput) !== dO.userInput) zO[QO] = null !== (wO = null !== (bO = dO.userInput.initialValue) && void 0 !== bO ? bO : VO) && void 0 !== wO ? wO : "";
              else zO[QO] = null !== (DO = null !== VO && void 0 !== VO ? VO : dO.userInput.initialValue) && void 0 !== DO ? DO : "";
              return;
            case "color":
              var UO, KO, cO;
              if ((null === nO || void 0 === nO ? void 0 : nO.userInput) !== dO.userInput) zO[QO] = null !== (UO = null !== (KO = dO.userInput.initialValue) && void 0 !== KO ? KO : VO) && void 0 !== UO ? UO : "#000000";
              else zO[QO] = null !== (cO = null !== VO && void 0 !== VO ? VO : dO.userInput.initialValue) && void 0 !== cO ? cO : "#000000";
              return;
            case "player": {
              const OO = (0, hO.d)(kO, LO, dO.userInput);
              return void(VO && OO.includes(VO) ? zO[QO] = VO : zO[QO] = OO.length > 0 ? OO[0] : null)
            }
          }
        };
      for (const BO in OO)
        for (const EO in OO[BO].items) {
          var dO;
          const kO = OO[BO].items[EO];
          nO(BO, EO, null === (dO = yO[BO]) || void 0 === dO ? void 0 : dO.items[EO], kO)
        }
      return zO
    }
    const vk = (0, lO.memo)((function(OO) {
      let {
        show: yO,
        LegacySidebar: EO
      } = OO;
      const {
        t: LO
      } = (0, TO.B)(), HO = (0, tO.h)("players", jk), QO = (0, tO.h)("players", sk), RO = (0, IO.e)(), [KO, cO] = (0, lO.useState)({
        shopInfo: {},
        userInputsPerItem: {},
        redDotInfo: Kk.fromShopInfo({}),
        currencyAmounts: {},
        selectedCategoryKey: null,
        onBoughtInfo: null,
        awaitingPurchase: !1
      }), FO = (0, lO.useRef)(""), ZO = (0, lO.useRef)(null), iO = (0, lO.useRef)(0), uO = (0, lO.useRef)(void 0), qO = (0, lO.useRef)(null), aO = (0, lO.useRef)(KO), CO = (0, lO.useRef)(null), PO = (0, lO.useRef)(!1), rO = KO.redDotInfo.anyCategoryHasRedDots(), [WO, AO] = (0, lO.useState)(null), eO = (0, lO.useRef)(!1);
      let SO = !1,
        MO = 0,
        Oy = 0;
      if (KO.currencyAmounts) {
        for (const OO in KO.currencyAmounts) {
          var yy;
          const yO = KO.currencyAmounts[OO];
          yO.hidden || (MO++, (null === (yy = yO.subtext) || void 0 === yy ? void 0 : yy.length) > 0 && Oy++)
        }
        SO = MO + Oy > 4
      }(0, lO.useEffect)((() => {
        vO.l.Bh("showShopIconRedDot", rO, !0)
      }), [rO]), (0, lO.useEffect)((() => {
        VO.gameBridge.send("setShopOpen", yO), yO || (clearTimeout(uO.current), cO((OO => OO.awaitingPurchase ? {
          ...OO,
          awaitingPurchase: !1
        } : OO)))
      }), [yO]), (0, lO.useEffect)((() => () => {
        VO.gameBridge.send("setShopOpen", !1), clearTimeout(uO.current)
      }), []), (0, lO.useEffect)((() => {
        var OO;
        aO.current = KO, (0, XE.c)((null !== (OO = CO.current) && void 0 !== OO ? OO : KO).shopInfo, KO.currencyAmounts)
      }), [KO]), (0, lO.useEffect)((() => {
        if (null === WO) return;
        return (0, xO.c)("pointerdown", (OO => {
          const yO = OO.target;
          null !== yO && void 0 !== yO && yO.closest(".ShopItem") || AO(null)
        }))
      }), [WO]);
      const Ey = OO => {
          cO((yO => ({
            ...yO,
            ...OO
          })))
        },
        ky = OO => {
          var yO;
          clearTimeout(null === (yO = KO.onBoughtInfo) || void 0 === yO ? void 0 : yO.timeout);
          const EO = setTimeout((() => {
            Ey({
              onBoughtInfo: null
            })
          }), XO.b);
          FO.current = OO, Ey({
            onBoughtInfo: {
              text: OO,
              timeout: EO,
              categoryKey: ZO.current
            }
          })
        },
        Ly = OO => {
          const yO = Gk(OO, KO, !0);
          return (0 === Object.keys(yO.shopInfo).length || PO.current && !(0, NE.q)(yO.shopInfo)) && nO.c.closePage(BO.m.SHOP), {
            ...yO,
            userInputsPerItem: Zk(yO.shopInfo, KO.shopInfo, KO.userInputsPerItem, HO, QO)
          }
        },
        zy = () => {
          var OO;
          return null !== (OO = CO.current) && void 0 !== OO ? OO : KO
        },
        ny = OO => {
          const yO = zy(),
            EO = Gk(OO, yO, !1);
          CO.current = EO, (0, XE.c)(EO.shopInfo, aO.current.currencyAmounts);
          const kO = EO.redDotInfo.anyCategoryHasRedDots();
          kO !== yO.redDotInfo.anyCategoryHasRedDots() && vO.l.Bh("showShopIconRedDot", kO, !0)
        },
        dy = () => {
          const OO = CO.current;
          null !== OO && (CO.current = null, cO((yO => {
            const EO = Zk(OO.shopInfo, yO.shopInfo, yO.userInputsPerItem, HO, QO);
            return {
              ...yO,
              ...OO,
              userInputsPerItem: EO
            }
          })))
        },
        By = (OO, yO, EO) => {
          const kO = KO.selectedCategoryKey,
            LO = ck(kO, OO),
            zO = null !== EO && void 0 !== EO ? EO : KO.userInputsPerItem[LO],
            nO = {
              categoryKey: kO,
              itemKey: OO,
              userInput: zO
            };
          if (ZO.current = kO, yO.isRewardedAd) {
            if (Date.now() - iO.current < 5e3) return;
            (0, DO.gb)((() => {
              var EO, kO, zO;
              console.log("bought rewarded ad");
              const dO = CO.current,
                BO = (null !== dO && void 0 !== dO ? dO : aO.current).shopInfo,
                HO = nO.categoryKey ? null === (EO = BO[nO.categoryKey]) || void 0 === EO ? void 0 : EO.items[OO] : null;
              if (!HO || !HO.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (kO = yO.userInput) || void 0 === kO ? void 0 : kO.type) === (null === HO || void 0 === HO || null === (zO = HO.userInput) || void 0 === zO ? void 0 : zO.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: QO,
                userInputsPerItem: hO
              } = aO.current, tO = Vy.current;
              nO.userInput = (null === dO ? hO : Zk(dO.shopInfo, QO, hO, tO.playerIds, tO.localPlayerId))[LO], VO.gameBridge.send("buyShopItem", nO), yO.onBoughtMessage && ky(yO.onBoughtMessage)
            })), iO.current = Date.now()
          } else {
            VO.gameBridge.send("buyShopItem", nO), Ey({
              awaitingPurchase: !0
            }), clearTimeout(uO.current), uO.current = setTimeout((() => {
              qO.current = null, Ey({
                awaitingPurchase: !1
              })
            }), 1e3);
            const OO = (0, hO.b)(yO, zO);
            if (qO.current = null, !isNaN(OO) && (0, XO.e)(KO.currencyAmounts, yO.currency)) {
              0 !== OO && (qO.current = {
                currency: yO.currency,
                amountBefore: KO.currencyAmounts[yO.currency].amount
              });
              const EO = {
                ...KO.currencyAmounts
              };
              EO[yO.currency].amount -= OO, Ey({
                currencyAmounts: EO
              })
            }
            yO.onBoughtMessage && ky(yO.onBoughtMessage)
          }
        },
        Hy = (OO, yO) => {
          if (null === yO || !OO.shopInfo[yO]) return OO;
          let EO = OO.redDotInfo;
          return EO.categoryHasRedDot(yO) && (EO.updateCategoryRedDot(yO, !1), EO = EO.shallowCopy()), {
            ...OO,
            selectedCategoryKey: yO,
            redDotInfo: EO
          }
        },
        hy = OO => {
          dy(), cO((yO => Hy(yO, OO)))
        };
      (0, JO.g)(NO.j, (() => {
        dy(), cO((OO => {
          const yO = (0, NO.n)((0, NE.k)(OO.shopInfo), OO.selectedCategoryKey, (yO => (0, NO.g)(OO.shopInfo[yO].items)));
          return yO === OO.selectedCategoryKey ? OO : Hy(OO, yO)
        }))
      })), (0, JO.g)("showShopFromServer", (OO => {
        let {
          toggle: EO,
          eL: kO
        } = OO;
        const LO = 0 !== Object.keys(zy().shopInfo).length;
        kO && hy(kO), !LO || EO && yO ? nO.c.closePage(BO.m.SHOP) : nO.c.openPage(BO.m.SHOP)
      })), (0, JO.g)(XO.h, (OO => {
        hy(OO), nO.c.openPage(BO.m.SHOP)
      })), (0, JO.g)("closeShopOnDamaged", (() => {
        yO && nO.c.close()
      })), (0, JO.g)("overShopInfo", (OO => {
        ky(OO)
      })), (0, pO.h)("currencyAmounts", (OO => {
        var yO;
        const EO = qO.current;
        EO && (null === OO || void 0 === OO || null === (yO = OO[EO.currency]) || void 0 === yO ? void 0 : yO.amount) === EO.amountBefore ? Ey({
          currencyAmounts: OO
        }) : (qO.current = null, Ey({
          currencyAmounts: OO,
          awaitingPurchase: !1
        }))
      })), (0, pO.h)("shopInfo", (OO => {
        yO ? Ey({
          ...Ly(OO),
          awaitingPurchase: !1
        }) : ny(OO)
      })), (0, lO.useLayoutEffect)((() => {
        yO && (PO.current = (0, NE.q)(zy().shopInfo), dy())
      }), [yO]);
      const Vy = (0, lO.useRef)({
        playerIds: HO,
        localPlayerId: QO
      });
      (0, lO.useEffect)((() => {
        Vy.current.playerIds === HO && Vy.current.localPlayerId === QO || (Vy.current = {
          playerIds: HO,
          localPlayerId: QO
        }, yO ? cO((OO => {
          const yO = Ly(OO.shopInfo);
          return {
            ...OO,
            ...yO
          }
        })) : ny(zy().shopInfo))
      }), [HO, QO]);
      const ty = KO.selectedCategoryKey,
        gy = (0, ey.h)(),
        wy = (OO, yO) => (0, XO.d)(KO.currencyAmounts, OO, yO),
        by = (OO, yO) => {
          var EO, LO, nO;
          const BO = ck(ty, OO),
            HO = KO.shopInfo[ty].items[OO],
            QO = gy ? HO : function(OO) {
              var yO, EO, kO, LO, zO;
              const nO = OO.ifHyperRankUnsold;
              if (!nO) return OO;
              return {
                ...OO,
                canBuy: null !== (yO = nO.canBuy) && void 0 !== yO ? yO : OO.canBuy,
                buyButtonText: null !== (EO = nO.buyButtonText) && void 0 !== EO ? EO : OO.buyButtonText,
                customTitle: null !== (kO = nO.customTitle) && void 0 !== kO ? kO : OO.customTitle,
                description: null !== (LO = nO.description) && void 0 !== LO ? LO : OO.description,
                hidden: null !== (zO = nO.hidden) && void 0 !== zO ? zO : OO.hidden
              }
            }(HO);
          if (QO.hidden) return null;
          const VO = KO.userInputsPerItem[BO],
            tO = (0, hO.b)(QO, VO),
            DO = wy(QO, tO),
            UO = QO.enchant,
            RO = UO ? (0, wO.kb)(null !== (EO = QO.customTitle) && void 0 !== EO ? EO : OO, {
              colour: wO.cb[UO.tier]
            }) : null !== (LO = QO.customTitle) && void 0 !== LO ? LO : OO,
            cO = yO => {
              const EO = null !== yO && void 0 !== yO ? yO : VO,
                kO = void 0 !== yO ? (0, hO.b)(QO, yO) : tO;
              wy(QO, kO) && null !== EO && By(OO, QO, yO);
              let LO = KO.redDotInfo;
              LO.itemHasRedDot(ty, OO) && (LO.updateItemRedDot(ty, OO, !1), LO = LO.shallowCopy()), Ey({
                redDotInfo: LO
              })
            };
          return QO.hyperRankOffer && !QO.userInput ? (0, fO.jsx)(oO.b, {
            title: RO,
            buttonText: QO.buyButtonText,
            onClick: () => {
              cO()
            }
          }, BO) : (0, fO.jsxs)(kO.b, {
            level: 3,
            size: "medium",
            interactive: !QO.userInput && DO,
            className: zO()("ShopItem", {
              ShopItemNoInput: !QO.userInput,
              ShopItemNoInputCanBuy: !QO.userInput && DO,
              ShopItemNoInputSelected: QO.isSelected,
              ShopItemEnchant: !!UO
            }),
            "data-pad-focusable": !QO.userInput || void 0,
            "data-pad-unavailable": !QO.userInput && !DO || void 0,
            "data-pad-repeat": null !== (nO = (0, NO.b)(QO)) && void 0 !== nO ? nO : void 0,
            "data-pad-repeat-wait": KO.awaitingPurchase || void 0,
            onClick: () => {
              if (UO && eO.current) {
                if (WO !== BO) return void AO(BO);
                AO(null)
              }
              QO.userInput || cO()
            },
            onPointerDown: OO => {
              UO && (eO.current = (0, bO.v)(OO))
            },
            onPointerEnter: OO => {
              UO && !(0, bO.v)(OO) && AO(BO)
            },
            onPointerLeave: OO => {
              UO && !(0, bO.v)(OO) && AO((OO => OO === BO ? null : OO))
            },
            style: {
              zIndex: Object.keys(KO.shopInfo[ty].items).length - yO
            },
            children: [KO.redDotInfo.itemHasRedDot(ty, OO) && (0, fO.jsx)(mO.c, {
              top: "-6px",
              right: "-6px"
            }), QO.badge && (0, fO.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, fO.jsx)("div", {
                className: zO()("ShopBadgeMain", QO.badge.type),
                children: (0, fO.jsx)(sO.b, {
                  text: QO.badge.text
                })
              })
            }), (0, fO.jsx)("div", {
              className: "ShopItemLeft",
              children: QO.image && (0, fO.jsx)(GO, {
                item: QO,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, fO.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, fO.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, fO.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, fO.jsx)(sO.b, {
                    text: RO
                  })
                }), (0, fO.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, fO.jsx)(sO.b, {
                    text: QO.description
                  })
                })]
              }), QO.userInput && (0, fO.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: OO => {
                  OO.stopPropagation()
                },
                children: [(0, fO.jsx)(pk, {
                  item: QO,
                  currInput: VO,
                  updateInput: yO => {
                    ((OO, yO, EO) => {
                      const kO = ck(OO, yO),
                        LO = {
                          ...KO.userInputsPerItem
                        };
                      LO[kO] = EO, Ey({
                        userInputsPerItem: LO
                      })
                    })(ty, OO, yO)
                  },
                  onSubmit: OO => {
                    cO(OO)
                  }
                }), ("dropdown" !== QO.userInput.type || !QO.userInput.autoSubmit) && (0, fO.jsx)(dO.d, {
                  className: "ItemCostButton",
                  disabled: !DO && null !== VO,
                  onClick: () => {
                    cO()
                  },
                  children: (0, fO.jsx)(Jk, {
                    item: QO,
                    cost: tO,
                    currencyAmounts: KO.currencyAmounts
                  })
                })]
              })]
            }), !QO.userInput && (0, fO.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, fO.jsx)(Jk, {
                item: QO,
                cost: tO,
                currencyAmounts: KO.currencyAmounts
              })
            }), UO && WO === BO && (0, fO.jsxs)(kO.b, {
              level: 2,
              surface: "page",
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, fO.jsx)(sO.b, {
                text: RO
              }), (0, fO.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, fO.jsx)(sO.b, {
                  text: (0, gO.b)("", UO.enchantments, UO.enchantmentData)
                })
              })]
            })]
          }, BO)
        },
        Dy = function(OO) {
          for (const yO in OO)
            if (OO[yO].smp) return !0;
          return !1
        }(KO.shopInfo),
        Uy = Qy(KO.shopInfo, ty),
        Ry = function(OO, yO) {
          var EO;
          return !!yO && !(null === (EO = OO[yO]) || void 0 === EO || !EO.loadout)
        }(KO.shopInfo, ty),
        Ky = () => {
          (0, YO.h)({
            page: (0, YO.d)(),
            source: "shop"
          })
        },
        cy = (0, NE.q)(KO.shopInfo),
        Fy = cy && yO,
        fy = () => {
          var OO, EO;
          return (0, fO.jsxs)(fO.Fragment, {
            children: [(null === (OO = KO.shopInfo[ty]) || void 0 === OO ? void 0 : OO.description) && (0, fO.jsx)(kO.b, {
              level: 2,
              surface: "raised",
              className: "ShopCategoryDescription",
              children: (0, fO.jsx)(sO.b, {
                text: KO.shopInfo[ty].description
              })
            }), yO && (0, fO.jsx)("div", {
              className: "ShopItems",
              "data-pad-initial-area": !0,
              children: (0, XO.j)(null === (EO = KO.shopInfo[ty]) || void 0 === EO ? void 0 : EO.items).map(((OO, yO) => by(OO, yO)))
            })]
          })
        },
        Gy = (0, fO.jsx)("div", {
          className: zO()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== KO.onBoughtInfo
          }),
          children: (0, fO.jsx)(sO.b, {
            text: FO.current
          })
        });
      return (0, fO.jsxs)(UO.b, {
        className: zO()("Menu ShopBody", {
          ShopBodyBedwars: Fy
        }),
        show: yO,
        children: [Fy && KO.shopInfo[ty] && (0, fO.jsx)(Dk, {
          shopInfo: KO.shopInfo,
          selectedCategoryKey: ty,
          selectCategory: hy,
          buy: By,
          canAfford: wy,
          currencyAmounts: KO.currencyAmounts,
          awaitingPurchase: KO.awaitingPurchase,
          message: Gy,
          renderCategoryRows: fy,
          manageLobby: RO ? Ky : null
        }), 0 !== Object.keys(KO.shopInfo).length && !cy && (0, fO.jsxs)(fO.Fragment, {
          children: [(0, fO.jsxs)("div", {
            className: "MenuSideBar",
            children: [(() => {
              const OO = OO => EO ? OO : LO(OO),
                yO = {
                  items: gE(KO.shopInfo).map((yO => {
                    var EO;
                    return yO === hE ? {
                      id: yO,
                      title: OO("loadoutShop:title"),
                      redDot: !1
                    } : {
                      id: yO,
                      title: OO(null !== (EO = KO.shopInfo[yO].customTitle) && void 0 !== EO ? EO : yO),
                      redDot: KO.redDotInfo.categoryHasRedDot(yO)
                    }
                  })),
                  link: RO ? {
                    faIcon: "users-gear",
                    title: OO("lobbyManageEntry:manageLobby"),
                    onClick: Ky
                  } : void 0,
                  selectedItemId: Ry ? hE : ty,
                  onClick: OO => {
                    OO !== hE ? hy(OO) : Ry || hy(VE(KO.shopInfo)[0].categoryKey)
                  },
                  padStartsOnTab: (0, NO.e)(ty)
                };
              return EO ? (0, fO.jsx)(EO, {
                ...yO
              }) : (0, fO.jsx)(jO.d, {
                ...yO
              })
            })(), (0, fO.jsx)("div", {
              className: "MenuSideBarFooter",
              children: KO.currencyAmounts && Object.keys(KO.currencyAmounts).map((OO => {
                const EO = KO.currencyAmounts[OO];
                return EO.hidden ? null : (0, fO.jsx)(Uk, {
                  currency: OO,
                  info: EO,
                  smaller: SO,
                  show: yO
                }, OO)
              }))
            })]
          }), (0, fO.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [Dy && (0, fO.jsx)(BE, {
              show: yO,
              shopInfo: KO.shopInfo,
              selectedCategoryKey: ty,
              buy: (OO, yO, EO) => {
                By(OO, yO, EO)
              },
              canAfford: wy,
              message: KO.onBoughtInfo
            }), Ry && yO && (0, fO.jsxs)(fO.Fragment, {
              children: [Gy, (0, fO.jsx)(pE, {
                shopInfo: KO.shopInfo,
                selectedCategoryKey: ty,
                selectCategory: hy,
                buy: By,
                canAfford: wy,
                currencyAmounts: KO.currencyAmounts
              })]
            }), null === Uy && !Ry && (0, fO.jsxs)(fO.Fragment, {
              children: [Gy, (0, fO.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, fO.jsx)("div", {
                  className: "ShopItemsInner",
                  children: fy()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function Jk(OO) {
      let {
        item: yO,
        cost: EO,
        currencyAmounts: kO
      } = OO;
      const LO = !isNaN(EO) && 0 !== EO && (0, XO.e)(kO, yO.currency);
      let zO = null;
      return yO.buyButtonText ? zO = yO.buyButtonText : LO ? (zO = EO, yO.sell && (zO = -1 * EO), zO = zO.toString()) : 0 === EO ? zO = "Free" : yO.isRewardedAd && (zO = "Watch ad"), (0, RO.C)(zO) || " " === zO ? null : (0, fO.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [LO && (0, fO.jsx)("div", {
          style: {
            color: kO[yO.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, fO.jsx)(FE, {
            iconName: kO[yO.currency].icon
          })
        }), (0, fO.jsx)("div", {
          className: "BuyItemCost",
          children: (0, fO.jsx)(sO.b, {
            text: zO
          })
        })]
      })
    }

    function pk(OO) {
      let {
        item: yO,
        currInput: EO,
        updateInput: kO,
        onSubmit: LO
      } = OO;
      const {
        t: zO
      } = (0, TO.B)(), nO = (0, lO.useRef)(null);
      if ((0, lO.useEffect)((() => {
          const OO = nO.current;
          OO && OO.value !== EO && document.activeElement !== OO && (OO.value = null !== EO && void 0 !== EO ? EO : "")
        }), [EO]), !yO.userInput) return null;
      let dO = yO.userInput;
      if (QO.featureFlags.sanitizeShopInput && "text" === yO.userInput.type && (dO = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === dO.type || "number" === dO.type) {
        var BO, VO;
        console.assert(void 0 !== EO, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(yO)}`);
        const OO = "text" === dO.type && dO.wordCharsOnly;
        return (0, fO.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, fO.jsx)(iO.d, {
            className: "ShopItemUserInputText",
            placeholderText: zO(dO.placeholderText),
            defaultValue: EO,
            domRef: nO,
            onValueChange: (yO, EO) => {
              !0 === OO && (yO = (0, qO.$)(yO)), nO.current.value = yO, kO(yO)
            },
            onEnter: LO,
            type: dO.type
          }, (null !== (BO = dO.initialValue) && void 0 !== BO ? BO : "") + (null !== (VO = dO.placeholderText) && void 0 !== VO ? VO : ""))
        })
      }
      if ("dropdown" === dO.type) {
        console.assert(void 0 !== EO, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(yO)}`);
        const OO = dO.autoSubmit;
        return (0, fO.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, fO.jsx)(HO.c, {
            revealOnOpen: !0,
            options: dO.dropdownOptions.map((OO => (0, hO.c)(OO))),
            value: EO,
            onChange: yO => {
              let {
                value: EO
              } = yO;
              kO(EO), OO && LO(EO)
            }
          })
        })
      }
      return "player" === dO.type ? (0, fO.jsx)(mk, {
        userInput: dO,
        currInput: EO,
        updateInput: kO
      }) : "color" === dO.type ? (0, fO.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, fO.jsx)("input", {
          type: "color",
          value: EO,
          onChange: OO => {
            kO(OO.target.value)
          }
        })
      }) : null
    }

    function mk(OO) {
      let {
        userInput: yO,
        currInput: EO,
        updateInput: kO
      } = OO;
      const LO = (0, tO.k)("players"),
        zO = (0, tO.k)("hiddenPlayerNames"),
        nO = (0, hO.d)(LO.ids, LO.localId, yO);
      return (0, fO.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, fO.jsx)(HO.c, {
          revealOnOpen: !0,
          options: nO.map((OO => {
            const {
              name: yO
            } = LO.byId[OO];
            return {
              value: OO,
              label: null === yO ? "" : (0, uO.h)(yO, zO)
            }
          })),
          value: EO,
          onChange: OO => {
            let {
              value: yO
            } = OO;
            kO(yO)
          }
        })
      })
    }

    function jk(OO) {
      let {
        ids: yO
      } = OO;
      return yO
    }

    function sk(OO) {
      let {
        localId: yO
      } = OO;
      return yO
    }
  },
  38089: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => VO
    });
    var kO = EO(1431),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(1787),
      dO = EO(1784),
      BO = EO(2593),
      HO = EO(2391),
      QO = EO(1265);

    function hO(OO) {
      return Array.isArray(OO) ? OO.map((OO => "object" === typeof OO && "style" in OO && OO.style ? {
        ...OO,
        style: {
          ...OO.style,
          colour: void 0,
          color: void 0
        }
      } : OO)) : OO
    }

    function VO(OO) {
      var yO, EO;
      let {
        title: LO,
        buttonText: VO,
        onClick: tO,
        analyticsClick: gO,
        touchPressOn: wO,
        compact: bO = !1
      } = OO;
      return (0, QO.jsxs)(kO.b, {
        level: 2,
        className: zO()("ShopHyperOffer", {
          Compact: bO
        }),
        "data-pad-focusable": !0,
        ...(0, nO.getAnalyticsClickAttributes)(gO),
        ...wO ? (0, dO.h)(tO, wO) : {
          onClick: tO
        },
        children: [(0, QO.jsx)(BO.b, {
          className: "ShopHyperOfferLogo"
        }), (0, QO.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, QO.jsx)(HO.b, {
            text: null !== (yO = hO(LO)) && void 0 !== yO ? yO : ""
          })
        }), !bO && void 0 !== VO && (0, QO.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, QO.jsx)(HO.b, {
            text: null !== (EO = hO(VO)) && void 0 !== EO ? EO : ""
          })
        })]
      })
    }
  },
  37804: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => DO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(6601),
      nO = EO(1358),
      dO = EO(1674),
      BO = EO(1768),
      HO = EO(1812),
      QO = EO(1631),
      hO = EO(4206),
      VO = EO(1431),
      tO = EO(1265);
    const gO = {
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

    function wO(OO) {
      let {
        platform: yO
      } = OO;
      const EO = "youtube" === yO;
      return (0, tO.jsxs)("span", {
        className: LO()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: EO
        }),
        children: [EO && (0, tO.jsx)(hO.d, {
          variant: "white"
        }), !EO && (0, tO.jsx)(dO.c, {
          name: gO[yO].icon,
          kit: "brands"
        })]
      })
    }

    function bO(OO) {
      let {
        platform: yO,
        link: EO,
        editable: kO,
        userContext: LO,
        onLinksUpdated: hO
      } = OO;
      const {
        t: bO
      } = (0, nO.B)(), DO = gO[yO];
      if (!EO && !kO) return null;

      function UO() {
        var OO;
        if (!LO || !hO) return;
        QO.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: DO.name
            }
          },
          prefixText: zO.s[yO],
          placeholderText: "playBloxd",
          initialValue: null !== (OO = null === EO || void 0 === EO ? void 0 : EO.handle) && void 0 !== OO ? OO : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: EO ? "general:remove" : void 0
        }).getResult().then((async OO => {
          if ("notificationTornDown" !== OO && null !== OO) try {
            "submit" === OO.type ? await HO.d.setSocialLink(LO, yO, OO.value) : await HO.d.clearSocialLink(LO, yO), hO()
          } catch (EO) {
            console.error("Failed to update social link", EO), QO.NotificationProvider.showAlertPopup({
              title: EO.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (EO) {
        const OO = `@${EO.handle}`;
        return (0, tO.jsxs)(VO.b, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": DO.color
          },
          href: EO.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, tO.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, tO.jsx)(wO, {
              platform: yO
            }), (0, tO.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, tO.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: OO
              })
            })]
          }), kO && (0, tO.jsx)(VO.b, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, BO.gb)({
              stopPropagation: !0
            }),
            onClick: OO => {
              OO.stopPropagation(), OO.preventDefault(), UO()
            },
            children: (0, tO.jsx)(dO.c, {
              name: "pen-to-square"
            })
          }), !kO && (0, tO.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, tO.jsx)(dO.c, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, tO.jsxs)(VO.b, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": DO.color
        },
        ...(0, BO.gb)(),
        onClick: () => {
          UO()
        },
        children: [(0, tO.jsx)(wO, {
          platform: yO
        }), (0, tO.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, tO.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: DO.name
          }), (0, tO.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: bO("homePage:profileSocialLinkAdd")
          })]
        }), (0, tO.jsx)(VO.b, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, tO.jsx)(dO.c, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function DO(OO) {
      let {
        socialLinks: yO,
        editable: EO = !1,
        userContext: kO,
        onLinksUpdated: LO
      } = OO;
      if (!EO && 0 === yO.length) return null;
      const nO = new Map(yO.map((OO => [OO.platform, OO]))),
        dO = EO ? zO.q : yO.map((OO => OO.platform));
      return (0, tO.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, tO.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: dO.map((OO => (0, tO.jsx)(bO, {
            platform: OO,
            link: nO.get(OO),
            editable: EO,
            userContext: kO,
            onLinksUpdated: LO
          }, OO)))
        })
      })
    }
  },
  37777: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => TO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(2531),
      nO = EO(37780),
      dO = EO(58),
      BO = EO(4480),
      HO = EO(4476),
      QO = EO(672),
      hO = EO(118),
      VO = EO(404),
      tO = EO(2710),
      gO = EO(3990),
      wO = EO(1284),
      bO = EO(1973),
      DO = EO(741),
      UO = EO(1400),
      RO = EO(4239),
      KO = EO(4539),
      cO = EO(37788),
      FO = EO(4462),
      fO = EO(4466);
    const GO = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function ZO() {
      (0, tO.d)({
        titleKey: "payments:logInToManageSubscription"
      })
    }
    async function vO() {
      try {
        var OO;
        const {
          offering: yO
        } = await (0, fO.getBillingClient)().getOfferings((0, gO.o)(QO.g.id).placementId);
        return null !== (OO = null === yO || void 0 === yO ? void 0 : yO.packages.find(FO.isPricedPackage)) && void 0 !== OO ? OO : null
      } catch (yO) {
        return console.warn("Billing: loading the rank plan's price failed:", yO), null
      }
    }

    function JO(OO) {
      const {
        userContext: yO
      } = (0, wO.d)(), {
        superRankInfo: EO
      } = yO, kO = (0, zO.usePurchasesAllowed)(), LO = (0, VO.nc)(EO), tO = OO && kO && (LO || yO.ranksMayChange), [gO, FO] = (0, dO.useState)(null), [JO, pO] = (0, dO.useState)(!1), [mO, jO] = (0, dO.useState)(!1), [sO, oO] = (0, dO.useState)(null);
      (0, dO.useEffect)((() => {
        if (!tO) return;
        let OO = !1;
        const EO = () => {
          Promise.all([(0, fO.getBillingClient)().getSubscriptions(), vO()]).then((EO => {
            let [kO, LO] = EO;
            OO || (FO({
              for: yO,
              answer: kO,
              pkg: LO
            }), pO(!1))
          }), (yO => {
            console.error("Billing: loading the player's subscriptions failed:", yO), OO || pO(!0)
          }))
        };
        EO();
        const kO = bO.e.addRefetchListener("billing", EO);
        return () => {
          OO = !0, kO()
        }
      }), [tO, yO]);
      const iO = tO && LO && null !== gO && gO.for === yO ? function(OO, yO, EO, kO) {
        var LO;
        const {
          customerInfo: dO,
          actions: BO
        } = OO, VO = QO.q[(0, QO.m)(QO.q, yO)], tO = void 0 === VO ? void 0 : (0, hO.e)(dO.entitlements, VO.entitlementId), gO = (0, cO.b)(dO, yO, kO);
        if (void 0 === tO || null === gO) return null;
        const wO = Object.entries(dO.subscriptions).find((OO => {
          let [, yO] = OO;
          return yO.productId === tO.productId && yO.store === tO.store && !(0, HO.i)(yO.status)
        }));
        if (void 0 === wO) return null;
        const [bO, DO] = wO, UO = (0, zO.getBillingStore)(), RO = (null === EO || void 0 === EO ? void 0 : EO.productId) === DO.productId && DO.store === UO;
        return {
          key: bO,
          tierId: yO,
          info: DO,
          actions: null !== (LO = (0, hO.e)(BO, bO)) && void 0 !== LO ? LO : GO,
          date: gO,
          pkg: RO ? EO : null,
          storePage: (0, nO.e)(DO, UO)
        }
      }(gO.answer, EO.tier, gO.pkg, Date.now()) : null;

      function lO() {
        return !(0, zO.sessionActsForAccount)(yO) && (ZO(), !0)
      }

      function TO(OO) {
        OO instanceof BO.e && "loginRequired" === OO.code ? ZO() : oO(function(OO) {
          return OO instanceof BO.e && "storeUnavailable" === OO.code ? (console.warn("Billing: the store didn't take a subscription change:", OO), "store:subscriptionStoreUnavailable") : OO instanceof BO.e && "subscriptionActionUnavailable" === OO.code ? (console.warn("Billing: a subscription action billing no longer offers:", OO), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", OO), "store:subscriptionChangeFailed")
        }(OO))
      }
      return {
        subscription: iO,
        loadFailed: tO && LO && JO,
        busy: mO,
        errorKey: sO,
        change: async function(OO, EO) {
          if (null === iO || mO || lO()) return;
          if (void 0 !== EO && !await EO()) return;
          jO(!0), oO(null);
          const kO = (0, fO.getBillingClient)();
          try {
            const EO = await ("cancel" === OO ? kO.cancelSubscription(iO.key) : kO.resumeSubscription(iO.key));
            FO({
              for: yO,
              answer: EO,
              pkg: iO.pkg
            }), (0, KO.i)()
          } catch (LO) {
            TO(LO)
          } finally {
            jO(!1)
          }
        },
        openManagePage: async function() {
          if (null === iO || mO || lO()) return;
          const OO = (0, DO.isDiscordClient)() ? null : window.open("", "_blank");
          jO(!0), oO(null);
          try {
            const yO = await (0, fO.getBillingClient)().subscriptionManagementUrl(iO.key, UO.d.get().getCurrentLanguageCode());
            null === OO ? await (0, RO.e)(yO) : (OO.opener = null, OO.location.href = yO)
          } catch (yO) {
            null === OO || void 0 === OO || OO.close(), TO(yO)
          } finally {
            jO(!1)
          }
        }
      }
    }
    var pO = EO(1358),
      mO = EO(1631),
      jO = EO(4696),
      sO = EO(1674),
      oO = EO(1768),
      iO = EO(1265);

    function lO(OO, yO) {
      return new Date(OO).toLocaleDateString(yO, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function TO(OO) {
      var yO;
      let {
        showing: EO = !0,
        className: kO
      } = OO;
      const {
        t: dO,
        selectedLanguage: BO
      } = (0, pO.B)(), {
        subscription: HO,
        loadFailed: QO,
        busy: hO,
        errorKey: VO,
        change: tO,
        openManagePage: wO
      } = JO(EO);
      if (QO) return (0, iO.jsx)("div", {
        className: LO()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", kO),
        children: dO("store:subscriptionLoadFailed")
      });
      if (null === HO) return null;
      const {
        date: bO,
        info: DO,
        actions: UO,
        pkg: KO,
        storePage: cO
      } = HO, FO = bO.renews ? "store:renewsOn" : "store:endsOn", fO = lO(bO.at, (0, pO.q)(BO.code, FO)), GO = dO((0, gO.o)(HO.tierId).nameKey), ZO = null !== DO.billingIssueDetectedAt, vO = null === cO ? null : dO("store:manageInStore", {
        store: nO.j[cO.store]
      }), TO = null !== (yO = null === cO || void 0 === cO ? void 0 : cO.url) && void 0 !== yO ? yO : null;
      return (0, iO.jsxs)("div", {
        className: LO()("RankSubscriptionManage", kO),
        children: [(0, iO.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [dO(FO, {
            date: fO
          }), bO.renews && null !== KO && (0, zO.subscriptionsSold)() && (0, iO.jsxs)(iO.Fragment, {
            children: [" \xb7 ", dO("store:pricePerMonth", {
              price: (0, jO.e)(KO)
            })]
          })]
        }), ZO && (0, iO.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, iO.jsx)(sO.c, {
            name: "triangle-exclamation"
          }), " ", dO("store:paymentFailing", {
            rank: GO
          })]
        }), null !== vO && null === TO && (0, iO.jsx)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: vO
        }), (0, iO.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [null !== TO && (0, iO.jsx)(oO.g, {
            onClick: () => {
              (0, RO.e)(TO).catch((() => {}))
            },
            children: vO
          }), UO.manage && (0, iO.jsx)(oO.g, {
            disabled: hO,
            onClick: () => {
              wO()
            },
            children: dO(ZO ? "store:updatePayment" : "payments:manageSubscription")
          }), UO.resume && (0, iO.jsx)(oO.d, {
            loading: hO,
            onClick: () => {
              tO("resume")
            },
            children: dO("store:resumeSubscription")
          }), UO.cancel && (0, iO.jsx)(oO.N, {
            loading: hO,
            onClick: () => {
              tO("cancel", (() => async function(OO, yO, EO) {
                const kO = Date.now() >= OO.info.currentPeriodEnd;
                return !0 === await mO.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: kO ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: yO
                    },
                    subtitle: {
                      rank: yO,
                      date: EO
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              }(HO, GO, lO(DO.currentPeriodEnd, (0, pO.q)(BO.code, "store:cancelKeepsUntil")))))
            },
            children: dO("store:cancelSubscription")
          })]
        }), null !== VO && (0, iO.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: dO(VO)
        })]
      })
    }
  },
  37764: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => UO
    });
    var kO = EO(58),
      LO = EO(1387),
      zO = EO(672),
      nO = EO(685),
      dO = EO(4441),
      BO = EO(1358),
      HO = EO(1631),
      QO = EO(4374),
      hO = EO(1286),
      VO = EO(1768),
      tO = EO(4776),
      gO = EO(1265);

    function wO(OO) {
      let {
        preview: yO
      } = OO;
      const {
        t: EO
      } = (0, BO.B)(), kO = (0, tO.f)(yO, "store:retiredRankRefundText"), nO = yO.premiumCurrency.toLocaleString();
      return (0, gO.jsx)(gO.Fragment, {
        children: EO("store:retiredRankRefundText", {
          time: kO,
          amount: nO,
          superFriendLimit: (0, LO.b)([zO.u.rank]),
          friendLimit: (0, LO.b)([])
        })
      })
    }

    function bO(OO, yO) {
      HO.NotificationProvider.showAlertPopup({
        title: OO,
        textOpts: yO,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function DO(OO, yO, EO) {
      const kO = yO instanceof nO.b ? yO.errorMessageForUser : null;
      null === kO && console.error(`Retired rank refund: ${OO} failed:`, yO), bO(null !== kO && void 0 !== kO ? kO : EO)
    }

    function UO(OO) {
      let {
        className: yO
      } = OO;
      const {
        t: EO
      } = (0, BO.B)(), [LO, zO] = (0, kO.useState)(!1);
      return (0, gO.jsx)(VO.g, {
        className: yO,
        loading: LO,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          zO(!0), async function() {
            let OO;
            try {
              OO = await (0, dO.h)()
            } catch (yO) {
              return void DO("loading the preview", yO, "store:rankCheckFailed")
            }
            if (!0 === await HO.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, gO.jsx)(wO, {
                  preview: OO
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const OO = await (0, dO.m)();
              (await hO.userContextManager.getCurrentUserContext()).setRanks(OO.ranks), QO.premiumCurrencyWalletStore.refresh(), bO("store:retiredRankRefunded", {
                title: {
                  amount: OO.premiumCurrency.toLocaleString()
                }
              })
            } catch (yO) {
              DO("refunding", yO, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            zO(!1)
          }))
        },
        children: EO("store:retiredRankRefund")
      })
    }
  },
  38199: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => rO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(58),
      nO = EO(4696),
      dO = EO(1868),
      BO = EO(4869),
      HO = EO(38202),
      QO = EO(1865),
      hO = EO(3998),
      VO = EO(1358),
      tO = EO(1779),
      gO = EO(4794),
      wO = EO(2900),
      bO = EO(4579),
      DO = EO(1674),
      UO = EO(1829),
      RO = EO(1431),
      KO = EO(38180),
      cO = EO(1777),
      FO = EO(2998),
      fO = EO(1877),
      GO = EO(38226),
      ZO = EO(4606),
      vO = EO(38217),
      JO = EO(1265);

    function pO(OO) {
      let {
        character: yO,
        drawn: EO,
        onDrawn: kO
      } = OO;
      const nO = (0, zO.useRef)(null);
      if ((0, zO.useContext)(vO.e)) return null;
      const dO = (0, GO.b)(yO);
      return (0, JO.jsx)("div", {
        className: LO()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: EO
        }),
        children: (0, JO.jsx)(zO.Suspense, {
          fallback: null,
          children: (0, JO.jsx)(ZO.b, {
            ref: nO,
            framing: "store",
            turntableFromYaw: EO ? dO.yaw : null,
            onReady: () => {
              var OO, EO;
              null === (OO = nO.current) || void 0 === OO || OO.setOrbit(dO), null === (EO = nO.current) || void 0 === EO || EO.setAllCosmetics(fO.b[yO].cosmetics)
            },
            onDrawn: kO
          })
        })
      })
    }
    var mO = EO(4668),
      jO = EO(4674),
      sO = EO(4681),
      oO = EO(4819);
    const iO = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      lO = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function TO(OO) {
      var yO;
      let {
        tile: EO,
        seasonPass: kO,
        canGoLive: nO,
        live: HO,
        busy: wO,
        highlight: fO,
        onLiveStart: GO,
        onLiveEnd: ZO,
        onOpen: vO,
        onAct: oO,
        onNeedRecipient: TO
      } = OO;
      const {
        t: uO
      } = (0, VO.B)(), {
        pack: qO,
        state: xO
      } = EO, NO = dO.b[qO], IO = (0, dO.d)(qO), YO = (0, FO.o)(qO), XO = bO.h[YO], aO = lO.has(YO), {
        tier: CO
      } = NO, PO = (0, sO.g)(qO), rO = "legendary" === CO || "mythic" === CO || "ultra" === CO, WO = (0, zO.useRef)(null);
      (0, cO.b)(WO, "epic" === CO || rO || aO);
      const [AO, eO] = (0, zO.useState)(!1);
      return !HO && AO && eO(!1), (0, JO.jsxs)(RO.b, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        ref: WO,
        className: LO()("StoreCharacterCard", iO[CO], {
          StoreCharacterCardOwned: "owned" === xO || "recipientOwns" === xO,
          StoreCharacterCardGift: (0, BO.j)(xO),
          StoreCharacterCardItem: void 0 === IO
        }),
        onPointerMove: OO => {
          "mouse" !== OO.pointerType || 0 === OO.movementX && 0 === OO.movementY || !nO || HO || void 0 === IO || GO()
        },
        onPointerLeave: ZO,
        children: [(0, JO.jsx)("div", {
          className: "StoreCharacterBackdrop",
          children: XO && (0, JO.jsx)(XO, {
            simple: !0
          })
        }), rO && (0, JO.jsx)("div", {
          className: "StoreCharacterRays"
        }), (0, JO.jsxs)(UO.LinkPreserveSearch, {
          className: "StoreCharacterLink",
          to: (0, QO.c)({
            kind: "pack",
            pack: qO
          }, Date.now()),
          "data-store-item": qO,
          onClick: OO => {
            (0, tO.e)(OO) && (OO.preventDefault(), vO())
          },
          children: [(0, JO.jsxs)("div", {
            className: "StoreCharacterStage",
            children: [(0, JO.jsx)("div", {
              className: "StoreCharacterHalo"
            }), (0, JO.jsx)("div", {
              className: LO()("StoreCharacterFigure", {
                StoreCharacterFigureCovered: AO
              }),
              style: {
                backgroundImage: `url(${(0,FO.w)(qO)})`
              }
            }), HO && void 0 !== IO && (0, JO.jsx)(pO, {
              character: IO,
              drawn: AO,
              onDrawn: () => {
                eO(!0)
              }
            })]
          }), (0, JO.jsx)("div", {
            className: "StoreCharacterName",
            children: null !== (yO = NO.displayName) && void 0 !== yO ? yO : qO
          }), (0, JO.jsxs)("div", {
            className: "StoreCharacterTierLine",
            children: [(0, JO.jsx)(mO.d, {
              tier: CO
            }), PO && (0, JO.jsxs)("span", {
              className: "StoreTierLabel StoreCharacterAnimated",
              children: [(0, JO.jsx)(DO.c, {
                name: "film"
              }), uO("packPerks:badgeAnimated")]
            }), null !== kO && (0, gO.J)(kO, qO) && (0, JO.jsx)("span", {
              className: "StoreTierLabel StoreCharacterInSeasonPass",
              children: uO("store:inBlockPass", {
                emoji: kO.emoji
              })
            })]
          })]
        }), (0, JO.jsx)("div", {
          className: "StoreCharacterScrim"
        }), aO && (0, JO.jsx)("span", {
          className: "StoreCharacterNew",
          children: (0, JO.jsx)(KO.e, {})
        }), (0, JO.jsx)(jO.e, {
          pack: qO,
          iconOnly: !0,
          className: LO()({
            PackAnimatedBadgeBelowOwned: "owned" === xO
          })
        }), "owned" === xO && (0, JO.jsx)("span", {
          className: "StoreCharacterOwned",
          title: uO("general:owned"),
          "aria-label": uO("general:owned"),
          children: (0, JO.jsx)(DO.c, {
            name: "check"
          })
        }), (0, JO.jsx)("div", {
          className: "StoreCharacterPlate",
          children: (0, JO.jsx)(BO.g, {
            state: xO,
            item: qO,
            price: (0, hO.h)(qO),
            busy: wO,
            highlight: fO,
            onAct: oO,
            onNeedRecipient: TO
          })
        })]
      })
    }

    function uO(OO) {
      let {
        tiles: yO,
        busy: EO,
        highlightItem: kO,
        onOpen: LO,
        onAct: nO,
        onNeedRecipient: dO,
        livePack: BO,
        setLivePack: HO
      } = OO;
      const [QO] = (0, zO.useState)(wO.k), hO = (0, oO.d)();
      return (0, JO.jsx)("div", {
        className: "StoreCharacterGrid",
        children: yO.map((OO => (0, JO.jsx)(TO, {
          tile: OO,
          seasonPass: hO,
          canGoLive: !QO,
          live: BO === OO.pack,
          busy: EO,
          highlight: kO === OO.pack,
          onLiveStart: () => {
            HO(OO.pack)
          },
          onLiveEnd: () => {
            HO((yO => yO === OO.pack ? null : yO))
          },
          onOpen: () => {
            LO(OO.pack)
          },
          onAct: () => {
            nO(OO.pack)
          },
          onNeedRecipient: dO
        }, OO.pack)))
      })
    }
    const qO = ["infernalCharacter", "wildSpiritsShark", "wildSpiritsWolfKnight"],
      xO = [
        ["edgarCharacter", "bubblesCharacter", "yetiCharacter", "camillaCharacter"],
        ["astroVex", "astroNova", "astroRex", "astroZara"],
        ["wildSpiritsKitsune", "wildSpiritsBear"],
        ["winter2026Snowman", "winter2026Jolly"],
        ["y2kRoy", "y2kTilly", "y2kEla", "y2kAlice"],
        ["springDaisy", "springHarry", "springGnome", "springPoppy"],
        ["snorklesonCharacter", "robinCharacter", "sableCharacter", "ronCharacter"]
      ].flat();
    var NO = EO(860);
    const IO = new URLSearchParams(window.location.search).has("storeFeatured"),
      YO = IO || "featured" === NO.c.store_featured_v1;
    var XO = EO(3990),
      aO = EO(38243);

    function CO(OO) {
      let {
        title: yO
      } = OO;
      return (0, JO.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, JO.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: yO
        })
      })
    }

    function PO(OO) {
      let {
        mountAtOnce: yO,
        children: EO
      } = OO;
      const kO = (0, zO.useRef)(null),
        [LO, nO] = (0, zO.useState)(yO),
        dO = (0, aO.c)();
      return (0, zO.useLayoutEffect)((() => {
        const OO = kO.current;
        OO && OO.getBoundingClientRect().top < OO.parentElement.getBoundingClientRect().bottom && nO(!0)
      }), []), LO || dO ? (0, JO.jsx)(JO.Fragment, {
        children: EO
      }) : (0, JO.jsx)("div", {
        ref: kO
      })
    }

    function rO(OO) {
      const [yO, EO] = (0, zO.useState)(null), [kO, LO] = (0, zO.useState)(OO.hidden);
      return kO !== OO.hidden && (LO(OO.hidden), OO.hidden || EO(null)), (0, JO.jsx)(vO.e.Provider, {
        value: OO.hidden,
        children: (0, JO.jsx)(WO, {
          ...OO,
          livePack: yO,
          setLivePack: EO
        })
      })
    }
    const WO = (0, zO.memo)(AO, ((OO, yO) => yO.hidden));

    function AO(OO) {
      let {
        layout: yO,
        livePack: EO,
        setLivePack: kO,
        mountAtOnce: QO,
        bundleGift: hO,
        superRankTotalDays: tO,
        busy: gO,
        highlightItem: wO,
        onOpen: bO,
        onAct: DO,
        onNeedRecipient: UO,
        dailyDropTile: RO,
        dealBanner: KO,
        rankWearer: cO,
        portrait: FO
      } = OO;
      const {
        t: fO
      } = (0, VO.B)(), GO = yO.packs.filter((OO => void 0 === (0, dO.d)(OO.pack) && !(0, dO.j)(OO.pack))), ZO = yO.packs.filter((OO => void 0 !== (0, dO.d)(OO.pack))), vO = yO.packs.filter((OO => (0, dO.j)(OO.pack))), {
        featured: pO,
        rest: mO
      } = YO ? function(OO, yO) {
        const EO = new Map(OO.map((OO => [OO.pack, OO]))),
          kO = OO => OO.flatMap((OO => {
            const yO = EO.get(OO);
            return yO ? [yO] : []
          })),
          LO = kO(qO),
          zO = yO ? LO.slice(0, LO.length - LO.length % 2) : LO,
          nO = new Set([...qO, ...xO]),
          dO = OO.filter((OO => !nO.has(OO.pack)));
        return {
          featured: zO,
          rest: [...LO.slice(zO.length), ...kO(xO), ...dO]
        }
      }(ZO, FO) : {
        featured: [],
        rest: ZO
      }, jO = pO.length > 0, sO = jO && null !== yO.superRank && "hyper" === (0, XO.s)(Date.now()).look;
      (0, zO.useEffect)((() => {
        !IO && (0, NO.m)("store_featured_v1") && (0, NO.p)("store_featured_v1")
      }), []);
      const oO = null === EO,
        iO = null !== yO.superRank && (0, JO.jsx)(HO.c, {
          state: yO.superRank.state,
          urgent: yO.superRank.urgent,
          daysLeft: yO.superRankDaysLeft,
          totalDays: tO,
          recipientHasSuperRank: yO.recipientHasSuperRank,
          wearer: cO,
          live: oO,
          portrait: FO,
          half: sO,
          busy: gO,
          highlight: "superRank" === wO,
          onOpen: () => {
            bO("superRank")
          },
          onAct: () => {
            DO("superRank")
          },
          onNeedRecipient: UO
        });
      return (0, JO.jsxs)(JO.Fragment, {
        children: [(0, JO.jsx)(nO.d, {
          className: "StoreSuperGems",
          gift: hO,
          highlightSku: wO,
          leadingTile: RO,
          afterLeadingTile: KO
        }), iO && !sO && (0, JO.jsxs)(JO.Fragment, {
          children: [(0, JO.jsx)(CO, {
            title: fO("store:rank")
          }), iO]
        }), jO && (0, JO.jsxs)(JO.Fragment, {
          children: [(0, JO.jsx)(CO, {
            title: fO("store:featured")
          }), (0, JO.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, JO.jsxs)("div", {
              className: LO()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: sO
              }),
              style: {
                "--featuredCount": pO.length
              },
              children: [sO && iO, (0, JO.jsx)(uO, {
                tiles: pO,
                busy: gO,
                highlightItem: wO,
                onOpen: bO,
                onAct: DO,
                onNeedRecipient: UO,
                livePack: EO,
                setLivePack: kO
              })]
            })
          })]
        }), (0, JO.jsxs)(PO, {
          mountAtOnce: QO,
          children: [GO.length > 0 && (0, JO.jsxs)(JO.Fragment, {
            children: [(0, JO.jsx)(CO, {
              title: fO("store:bundles")
            }), (0, JO.jsx)("div", {
              className: "StorePackGrid",
              children: GO.map((OO => (0, JO.jsx)(BO.d, {
                pack: OO.pack,
                state: OO.state,
                busy: gO,
                onOpen: () => {
                  bO(OO.pack)
                },
                onAct: () => {
                  DO(OO.pack)
                },
                onNeedRecipient: UO
              }, OO.pack)))
            })]
          }), (0, JO.jsxs)(PO, {
            mountAtOnce: QO,
            children: [(0, JO.jsx)(CO, {
              title: fO("store:characters")
            }), (0, JO.jsx)(uO, {
              tiles: mO,
              busy: gO,
              highlightItem: wO,
              onOpen: bO,
              onAct: DO,
              onNeedRecipient: UO,
              livePack: EO,
              setLivePack: kO
            }), vO.length > 0 && (0, JO.jsxs)(JO.Fragment, {
              children: [(0, JO.jsx)(CO, {
                title: fO("store:premiumItems")
              }), (0, JO.jsx)(uO, {
                tiles: vO,
                busy: gO,
                highlightItem: wO,
                onOpen: bO,
                onAct: DO,
                onNeedRecipient: UO,
                livePack: EO,
                setLivePack: kO
              })]
            })]
          })]
        })]
      })
    }
  },
  38202: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => ZO,
      g: () => fO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(1387),
      dO = EO(1885),
      BO = EO(1358),
      HO = EO(1674),
      QO = EO(1431),
      hO = EO(37795),
      VO = EO(2531),
      tO = EO(38211),
      gO = EO(4869),
      wO = EO(3990),
      bO = EO(2554),
      DO = EO(5262),
      UO = EO(4845),
      RO = EO(4919),
      KO = EO(38217),
      cO = EO(1265);

    function FO() {
      const {
        t: OO
      } = (0, BO.B)();
      return (0, cO.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, cO.jsxs)("li", {
          children: [(0, cO.jsx)(HO.c, {
            name: "check"
          }), (0, cO.jsx)(gO.f, {
            text: OO("store:colourfulNames")
          })]
        }), (0, cO.jsxs)("li", {
          children: [(0, cO.jsx)(HO.c, {
            name: "check"
          }), OO("store:perkCapes")]
        }), (0, cO.jsxs)("li", {
          children: [(0, cO.jsx)(HO.c, {
            name: "check"
          }), OO("store:perkNoAdverts")]
        }), (0, cO.jsxs)("li", {
          children: [(0, cO.jsx)(HO.c, {
            name: "check"
          }), OO("store:perkFriends", {
            count: (0, nO.b)(["super"])
          })]
        })]
      })
    }

    function fO(OO, yO) {
      return 1 === yO ? OO("store:oneDayLeft") : OO("store:daysLeft", {
        days: yO
      })
    }

    function GO(OO) {
      let {
        daysLeft: yO,
        totalDays: EO,
        urgent: kO
      } = OO;
      const {
        t: LO
      } = (0, BO.B)(), nO = EO > 0 ? Math.min(1, Math.max(.03, yO / EO)) : 1;
      return (0, cO.jsxs)("div", {
        className: zO()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: kO
        }),
        children: [(0, cO.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: fO(LO, yO)
        }), (0, cO.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, cO.jsx)("i", {
            style: {
              width: 100 * nO + "%"
            }
          })
        })]
      })
    }

    function ZO(OO) {
      var yO;
      let {
        state: EO,
        urgent: LO,
        daysLeft: nO,
        totalDays: HO,
        recipientHasSuperRank: fO,
        busy: ZO,
        highlight: vO,
        onOpen: JO,
        onAct: pO,
        onNeedRecipient: mO,
        wearer: jO,
        live: sO,
        portrait: oO,
        half: iO = !1
      } = OO;
      const {
        t: lO
      } = (0, BO.B)(), TO = Date.now(), uO = (0, wO.s)(TO), qO = "hyper" === uO.look, xO = qO ? void 0 : tO.f, NO = (0, gO.j)(EO), IO = (0, wO.t)(TO), {
        days: YO
      } = IO.product, XO = lO("store:recipientHasSuperRank", {
        giftDays: YO
      }), aO = null === (yO = (0, hO.b)("subscribed" === EO)) || void 0 === yO ? void 0 : yO.text, CO = qO && !NO && "subscribed" !== EO && "pending" !== EO && (0, VO.subscriptionsSold)(), [PO, rO] = (0, kO.useState)(!0), WO = (0, kO.useContext)(KO.e);
      return (0, cO.jsxs)(QO.b, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        className: zO()("StoreTile StoreSuperRankTile", {
          StoreTileGift: NO,
          StoreSuperRankTileUrgent: "recharge" === EO && LO,
          StoreSuperRankTileWithChip: fO,
          StoreSuperRankTileGiftReady: "gift" === EO,
          StoreHyperRankTile: qO,
          StoreHyperRankTileHalf: iO
        }),
        ...(0, gO.i)(lO(uO.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: xO,
        onFocus: xO,
        onClick: JO,
        children: [qO && (0, cO.jsx)(DO.c, {
          className: "StoreHyperRankTileStage",
          wearer: jO,
          active: sO && !WO,
          turnable: !0
        }), !qO && (0, cO.jsx)("div", {
          className: "StoreSuperRankArt",
          style: {
            backgroundImage: `url(${uO.artUrl})`
          }
        }), NO && (0, cO.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, cO.jsxs)("div", {
          className: "StoreTileContent",
          children: [fO && (0, cO.jsx)("span", {
            className: "StoreChip StoreChipGift",
            title: XO,
            children: XO
          }), (0, cO.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, cO.jsx)(wO.e, {
              tierId: (0, bO.g)(TO).id
            })
          }), NO && (0, cO.jsx)("div", {
            className: "StoreTilePitch",
            children: lO("store:giftPitch", {
              days: YO
            })
          }), "recharge" === EO && (0, cO.jsx)(GO, {
            daysLeft: nO,
            totalDays: HO,
            urgent: LO
          }), aO && (0, cO.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, cO.jsx)("span", {
              className: "StoreSuperRankDaysLeft",
              children: aO
            })
          }), qO && (0, cO.jsx)(UO.i, {
            portrait: oO,
            summary: iO
          }), !qO && (0, cO.jsx)(FO, {}), (0, cO.jsxs)("div", {
            className: "StoreTileActions",
            children: [CO && (0, cO.jsx)(RO.e, {
              onOfferedChange: rO
            }), (0, dO.e)(IO.product.tierId, TO) && (0, cO.jsx)(gO.g, {
              state: EO,
              item: "superRank",
              price: IO.price,
              busy: ZO,
              highlight: vO,
              quiet: CO && PO,
              onAct: pO,
              onNeedRecipient: mO
            }), "needsRecipient" === EO && (0, cO.jsx)("span", {
              className: "StoreTileNote StoreTileNoteGift",
              children: lO("store:pickRecipientFirst")
            }), "recharge" === EO && LO && (0, cO.jsx)("span", {
              className: "StoreTileNote StoreSuperRankEnding",
              children: 1 === nO ? lO("store:endsInOneDay") : lO("store:endsInDays", {
                days: nO
              })
            })]
          })]
        })]
      })
    }
  },
  38249: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => cO
    });
    var kO = EO(58),
      LO = EO(672),
      zO = EO(1885),
      nO = EO(1358),
      dO = EO(4239),
      BO = EO(1768),
      HO = EO(3104),
      QO = EO(4869),
      hO = EO(38202),
      VO = EO(38211),
      tO = EO(37795),
      gO = EO(2531),
      wO = EO(4919),
      bO = EO(37777),
      DO = EO(3990),
      UO = EO(2554),
      RO = EO(1265);

    function KO(OO) {
      let {
        giftName: yO,
        onChooseRecipient: EO
      } = OO;
      const {
        t: kO
      } = (0, nO.B)();
      return yO ? (0, RO.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: kO("store:giftFor", {
          name: yO
        }),
        children: [HO.c, " ", kO("store:giftFor", {
          name: yO
        })]
      }) : (0, RO.jsxs)("div", {
        ...(0, BO.gb)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: EO,
        children: [HO.c, " ", kO("store:chooseRecipient")]
      })
    }

    function cO(OO) {
      return (0, UO.d)(Date.now()) ? (0, RO.jsx)(fO, {
        ...OO
      }) : (0, RO.jsx)(FO, {
        ...OO
      })
    }

    function FO(OO) {
      let {
        state: yO,
        wearer: EO,
        mode: kO,
        giftName: zO,
        busy: BO,
        highlight: HO,
        purchaseError: hO,
        onBack: gO,
        onChooseRecipient: wO,
        onAct: bO
      } = OO;
      const {
        t: UO
      } = (0, nO.B)(), cO = (0, tO.b)("gift" !== kO);
      return (0, RO.jsx)(VO.e, {
        tierId: LO.u.id,
        wearer: EO,
        onBack: gO,
        recipient: "gift" === kO && (0, RO.jsx)(KO, {
          giftName: zO,
          onChooseRecipient: wO
        }),
        cta: (0, RO.jsx)(QO.g, {
          state: yO,
          item: "superRank",
          price: (0, DO.t)(Date.now()).price,
          busy: BO,
          highlight: HO,
          onAct: bO,
          onNeedRecipient: wO
        }),
        afterCta: (0, RO.jsxs)(RO.Fragment, {
          children: [cO && (0, RO.jsx)("span", {
            className: "StoreTileNote",
            children: cO.text
          }), (null === cO || void 0 === cO ? void 0 : cO.manageUrl) && (0, RO.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: cO.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: OO => {
              (0, dO.d)(OO, cO.manageUrl)
            },
            children: UO("payments:manageSubscription")
          }), hO && (0, RO.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: UO(hO)
          })]
        })
      })
    }

    function fO(OO) {
      let {
        state: yO,
        daysLeft: EO,
        wearer: dO,
        mode: BO,
        giftName: HO,
        busy: tO,
        highlight: UO,
        purchaseError: cO,
        onBack: FO,
        onChooseRecipient: fO,
        onAct: GO
      } = OO;
      const {
        t: ZO
      } = (0, nO.B)(), vO = Date.now(), JO = "gift" !== BO, pO = JO && "subscribed" === yO, mO = JO && !pO && "pending" !== yO && (0, gO.subscriptionsSold)(), [jO, sO] = (0, kO.useState)(!0);
      return (0, RO.jsx)(VO.e, {
        tierId: LO.g.id,
        wearer: dO,
        onBack: FO,
        recipient: !JO && (0, RO.jsx)(KO, {
          giftName: HO,
          onChooseRecipient: fO
        }),
        cta: (0, RO.jsxs)(RO.Fragment, {
          children: ["recharge" === yO && EO > 0 && (0, RO.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: (0, hO.g)(ZO, EO)
          }), mO && (0, RO.jsx)(wO.e, {
            onOfferedChange: sO
          }), JO && (0, RO.jsx)(bO.c, {}), !pO && (0, zO.e)(LO.g.id, vO) && (0, RO.jsx)(QO.g, {
            state: yO,
            item: "superRank",
            price: (0, DO.t)(vO).price,
            busy: tO,
            highlight: UO,
            quiet: mO && jO,
            onAct: GO,
            onNeedRecipient: fO
          })]
        }),
        afterCta: cO && (0, RO.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: ZO(cO)
        })
      })
    }
  },
  38211: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => FO,
      f: () => KO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(58),
      nO = EO(1358),
      dO = EO(1363),
      BO = EO(6123),
      HO = EO(1768),
      QO = EO(2762),
      hO = EO(1674),
      VO = EO(5635),
      tO = EO(3990),
      gO = EO(5262),
      wO = EO(1265);

    function bO(OO) {
      let {
        wearer: yO
      } = OO;
      return (0, wO.jsx)(gO.c, {
        className: "HyperRankShowcase",
        wearer: yO,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var DO = EO(4845),
      UO = EO(3026);
    const RO = EO.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function KO() {
      (0, UO.k)(RO, {
        lowPriority: !1
      })
    }

    function cO() {
      const {
        t: OO
      } = (0, nO.B)(), [yO, EO] = (0, zO.useState)("starting"), kO = (0, zO.useRef)(null), LO = (0, QO.e)(), VO = (0, zO.useRef)(null), tO = (0, zO.useCallback)((() => {
        const OO = kO.current;
        null !== OO.error && OO.load();
        const yO = OO.play();
        VO.current = yO, yO.catch((OO => {
          (0, BO.d)("Failed to play Super Rank video", OO), LO.current && VO.current === yO && EO("failed")
        }))
      }), [LO]);
      return (0, zO.useEffect)((() => {
        const OO = kO.current;
        let yO;

        function EO() {
          clearTimeout(yO), yO = setTimeout(tO, 3e3)
        }
        return tO(), OO.addEventListener("ended", EO), () => {
          clearTimeout(yO), OO.removeEventListener("ended", EO)
        }
      }), [tO]), (0, wO.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, wO.jsx)("video", {
          ref: kO,
          src: `${dO.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: RO,
          muted: !0,
          playsInline: !0,
          controls: "playing" === yO,
          onPlaying: () => {
            EO("playing")
          },
          onError: () => {
            EO("failed")
          }
        }), ("failed" === yO || "loading" === yO) && (0, wO.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, wO.jsx)(HO.d, {
            ariaLabel: OO("general:play"),
            loading: "loading" === yO,
            onClick: () => {
              EO("loading"), tO()
            },
            touchPressOn: "pointerup",
            children: (0, wO.jsx)(hO.c, {
              name: "play"
            })
          })
        })]
      })
    }

    function FO(OO) {
      let {
        tierId: yO,
        wearer: EO,
        onBack: kO,
        cta: zO,
        recipient: dO,
        afterCta: BO
      } = OO;
      const {
        t: QO
      } = (0, nO.B)(), hO = "hyper" === (0, tO.o)(yO).look;
      return (0, wO.jsxs)("div", {
        className: LO()("StoreSuperRankDetail", {
          StoreHyperRankDetail: hO
        }),
        children: [(0, wO.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, wO.jsx)(HO.c, {
            className: "StoreDetailBackButton",
            onClick: kO,
            padBack: !0,
            showPress: !0,
            children: QO("general:back")
          }), (0, wO.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, wO.jsx)(tO.e, {
              tierId: yO
            })
          }), dO]
        }), (0, wO.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [hO && (0, wO.jsx)(bO, {
            wearer: EO
          }), !hO && (0, wO.jsx)(cO, {}), (0, wO.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [hO && (0, wO.jsx)(DO.e, {}), !hO && (0, wO.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, wO.jsx)(VO.e, {
                tierId: yO
              })
            }), (0, wO.jsxs)("div", {
              className: "StoreTileActions",
              children: [zO, BO]
            })]
          })]
        })]
      })
    }
  },
  38217: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => kO
    });
    const kO = (0, EO(58).createContext)(!1)
  },
  38190: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => VO
    });
    var kO = EO(58),
      LO = EO(6746),
      zO = EO(834),
      nO = EO(2900),
      dO = EO(4466),
      BO = EO(1693);
    const HO = 2e3,
      QO = 5e3,
      hO = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];

    function VO(OO, yO) {
      const [VO] = (0, kO.useState)(nO.k), [tO, gO] = (0, kO.useState)(!1);
      VO && yO && !tO && gO(!0);
      const wO = (0, BO.x)(),
        bO = VO && tO && OO && !wO;
      (0, kO.useEffect)((() => {
        if (!bO) return;
        let OO = null,
          yO = null,
          kO = null;
        const nO = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, dO.getBillingClient)().purchaseUnderWay,
          BO = () => {
            var EO;
            null === (EO = kO) || void 0 === EO || EO(), kO = null, null !== OO && (clearTimeout(OO), OO = null), null !== yO && (clearTimeout(yO), yO = null)
          },
          VO = () => {
            (0, LO.r)(!1), (0, LO.n)(!1), BO(), OO = setTimeout((() => {
              OO = null, kO = (0, zO.b)((() => {
                kO = null, nO() ? VO() : ((0, LO.r)(!0), yO = setTimeout((() => {
                  yO = null, kO = (0, zO.b)((() => {
                    kO = null, nO() ? VO() : (0, LO.n)(!0)
                  }))
                }), QO - HO), Promise.resolve().then((() => EO(6736))).then((OO => {
                  OO.startBackgroundGameSetup()
                }), (OO => {
                  console.warn("Background game setup: its chunk failed to load", OO)
                })))
              }))
            }), HO)
          };
        for (const EO of hO) window.addEventListener(EO, VO, {
          capture: !0,
          passive: !0
        });
        return VO(), () => {
          for (const OO of hO) window.removeEventListener(OO, VO, {
            capture: !0
          });
          BO(), (0, LO.r)(!1), (0, LO.n)(!1)
        }
      }), [bO])
    }
  },
  37771: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO
    });
    var kO = EO(892),
      LO = EO(4572),
      zO = EO(6254),
      nO = EO(6262);

    function dO() {
      var OO;
      return (0, LO.c)(kO.U, (null !== (OO = (0, nO.g)()) && void 0 !== OO ? OO : zO.i).settingsLine)
    }
  },
  38180: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => LO
    });
    var kO = EO(1265);

    function LO() {
      return (0, kO.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
  },
  38130: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => nO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(1265);

    function nO(OO) {
      let {
        owned: yO,
        total: EO
      } = OO;
      return EO <= 1 ? null : (0, zO.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: EO
        }, ((OO, EO) => (0, zO.jsx)("span", {
          className: LO()("TierPip", {
            Filled: EO < yO
          })
        }, EO)))
      })
    }
  },
  38243: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO
    });
    var kO = EO(58),
      LO = EO(5947);

    function zO() {
      const [OO, yO] = (0, kO.useState)(!1);
      return (0, kO.useLayoutEffect)((() => {
        let OO = !0;
        return (0, LO.c)().then((() => {
          OO && yO(!0)
        })), () => {
          OO = !1
        }
      }), []), OO
    }
  },
  38330: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => nO,
      d: () => dO
    });
    var kO = EO(58),
      LO = EO(834);
    const zO = 2e3,
      nO = {
        display: "none"
      };

    function dO(OO) {
      const [yO, EO] = (0, kO.useState)({
        show: OO,
        key: 0,
        hiddenKeys: []
      });
      yO.show !== OO && EO(OO ? {
        ...yO,
        show: OO
      } : {
        show: OO,
        key: yO.key + 1,
        hiddenKeys: [...yO.hiddenKeys, yO.key]
      });
      const nO = yO.hiddenKeys.length > 0;
      return (0, kO.useEffect)((() => {
        if (nO) return (0, LO.b)((() => {
          EO((OO => ({
            ...OO,
            hiddenKeys: []
          })))
        }), {
          timeoutMs: zO
        })
      }), [nO]), OO ? {
        keys: [...yO.hiddenKeys, yO.key],
        shownKey: yO.key
      } : {
        keys: yO.hiddenKeys,
        shownKey: null
      }
    }
  },
  38149: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => LO,
      f: () => nO,
      i: () => dO
    });
    var kO = EO(58);
    const LO = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDiv", "EverythingMenuBody"];
    let zO = !1;

    function nO() {
      return !zO
    }

    function dO(OO, yO) {
      const EO = (0, kO.useRef)(OO);
      EO.current = OO, (0, kO.useEffect)((() => {
        const OO = () => {
          zO = EO.current, yO(null)
        };
        return window.addEventListener("pointerdown", OO, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", OO, {
            capture: !0
          }), zO = !1
        }
      }), [yO])
    }
  },
  37952: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => gO
    });
    var kO = EO(1358),
      LO = EO(9224),
      zO = EO(11893),
      nO = EO(37959),
      dO = EO(1265);
    const BO = {
        color: 16777215,
        name: "white"
      },
      HO = {
        color: 0,
        name: "black"
      },
      QO = [BO, {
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
      }, HO],
      hO = [HO, BO];

    function VO(OO) {
      return `${OO} px`
    }

    function tO(OO) {
      return `${OO}%`
    }

    function gO(OO) {
      let {
        settings: yO,
        onChange: EO
      } = OO;
      const {
        t: BO
      } = (0, kO.B)(), HO = (OO, kO) => {
        EO((0, nO.r)(yO, OO, kO))
      }, gO = function(OO, EO) {
        let kO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VO;
        const {
          min: zO,
          max: BO,
          step: QO
        } = nO.c[OO];
        return (0, dO.jsx)(LO.i, {
          name: EO,
          min: zO,
          max: BO,
          step: QO,
          initValue: yO[OO],
          format: kO,
          onChange: yO => {
            HO(OO, yO)
          }
        }, OO)
      }, wO = (OO, EO, kO) => (0, dO.jsx)(zO.b, {
        label: OO,
        value: (0, nO.j)(yO[EO]),
        swatches: kO.map((OO => {
          let {
            color: yO,
            name: EO
          } = OO;
          return {
            colour: (0, nO.j)(yO),
            label: BO(`crosshairSettings:color_${EO}`)
          }
        })),
        customLabel: BO("crosshairSettings:customColor"),
        onChange: OO => {
          const yO = (0, nO.l)(OO);
          null !== yO && HO(EO, yO)
        }
      }), bO = ["lines", "dot", "circle"].filter((OO => yO[OO])), DO = (OO, EO, kO) => (0, dO.jsx)(LO.d, {
        label: EO,
        checked: yO[OO],
        disabled: 1 === bO.length && bO[0] === OO,
        circleInfoText: kO,
        onClick: yO => {
          HO(OO, yO)
        }
      }, OO), UO = "shapes" === yO.style;
      return (0, dO.jsxs)(dO.Fragment, {
        children: [(0, dO.jsx)(LO.e, {
          label: BO("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: BO("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: BO("crosshairSettings:styleShapes")
          }],
          value: yO.style,
          onChange: OO => {
            HO("style", OO)
          }
        }), wO(BO("crosshairSettings:color"), "color", QO), gO("opacity", BO("crosshairSettings:opacity"), tO), !UO && gO("size", BO("crosshairSettings:size"), tO), UO && (0, dO.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [DO("lines", BO("crosshairSettings:lines")), yO.lines && gO("lineLength", BO("crosshairSettings:lineLength")), yO.lines && gO("lineThickness", BO("crosshairSettings:lineThickness")), yO.lines && gO("gap", BO("crosshairSettings:gap")), yO.lines && DO("tStyle", BO("crosshairSettings:tStyle"))]
        }), UO && (0, dO.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [DO("dot", BO("crosshairSettings:dot")), yO.dot && gO("dotSize", BO("crosshairSettings:dotSize"))]
        }), UO && (0, dO.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [DO("circle", BO("crosshairSettings:circle")), yO.circle && gO("circleRadius", BO("crosshairSettings:circleRadius")), yO.circle && gO("circleThickness", BO("crosshairSettings:circleThickness"))]
        }), (0, dO.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [gO("outline", BO("crosshairSettings:outline"), (OO => OO > 0 ? VO(OO) : BO("crosshairSettings:off"))), yO.outline > 0 && wO(BO("crosshairSettings:outlineColor"), "outlineColor", hO)]
        }), DO("growOnClick", BO("crosshairSettings:growOnClick")), UO && DO("forGuns", BO("crosshairSettings:forGuns"), BO("crosshairSettings:forGunsInfo"))]
      })
    }
  },
  37966: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => KO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(58),
      nO = EO(74),
      dO = EO(21),
      BO = EO(1443),
      HO = EO(1358),
      QO = EO(1431),
      hO = EO(1768),
      VO = EO(1674),
      tO = EO(37971),
      gO = EO(37980),
      wO = EO(37952),
      bO = EO(37992),
      DO = EO(37983),
      UO = EO(1265);
    const RO = "crosshairFullScreen";

    function KO(OO) {
      let {
        settings: yO,
        touch: EO,
        backdrop: kO,
        onBackdrop: KO,
        inGame: cO,
        onChange: FO,
        onClose: fO
      } = OO;
      const {
        t: GO
      } = (0, HO.B)(), ZO = (0, zO.useRef)(null);
      (0, BO.s)("popup", ZO, fO),
      function(OO) {
        const yO = (0, zO.useRef)(OO);
        yO.current = OO, (0, zO.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [RO]: !0
          }, "");
          let OO = !1;
          const EO = () => {
            OO = !0, yO.current()
          };
          return window.addEventListener("popstate", EO), () => {
            var yO;
            window.removeEventListener("popstate", EO), !OO && null !== (yO = window.history.state) && void 0 !== yO && yO[RO] && window.history.back()
          }
        }), [])
      }(fO);
      const vO = (0, zO.useRef)(fO);
      vO.current = fO, (0, zO.useEffect)((() => {
        function OO(OO) {
          "Escape" === OO.key && (OO.stopPropagation(), vO.current())
        }
        return window.addEventListener("keydown", OO, !0), () => {
          window.removeEventListener("keydown", OO, !0)
        }
      }), []);
      const JO = (0, bO.g)(yO, ".CrosshairFullScreenPanel"),
        [pO, mO] = (0, zO.useState)(!0),
        jO = pO && cO;
      (0, zO.useEffect)((() => {
        if (jO) return dO.e.set({
          crosshairGameView: !0
        }), () => {
          dO.e.set({
            crosshairGameView: !1
          })
        }
      }), [jO]);
      const [sO, oO] = (0, zO.useState)(!0);
      return (0, nO.createPortal)((0, UO.jsxs)("div", {
        ref: ZO,
        className: "CrosshairFullScreen",
        style: jO ? void 0 : (0, tO.d)(kO),
        ...JO.handlers,
        children: [(0, UO.jsx)(DO.e, {
          settings: yO,
          touch: EO,
          inEditor: !0,
          ...JO.view
        }), (0, UO.jsxs)(QO.b, {
          level: 2,
          className: LO()("CrosshairFullScreenPanel", {
            Collapsed: !sO
          }),
          children: [(0, UO.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, UO.jsx)(gO.e, {
              backdrop: kO,
              onChange: OO => {
                mO(!1), KO(OO)
              },
              game: cO ? {
                selected: jO,
                onSelect: () => {
                  mO(!0)
                }
              } : void 0
            }), (0, UO.jsx)(hO.X, {
              className: "CrosshairPanelToggle",
              ariaLabel: GO(sO ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                oO(!sO)
              },
              children: (0, UO.jsx)(VO.c, {
                name: sO ? "caret-up" : "pen"
              })
            }), (0, UO.jsx)(hO.d, {
              className: "CrosshairFullScreenDone",
              onClick: fO,
              padDefaultFocus: !0,
              children: GO("crosshairSettings:done")
            })]
          }), sO && (0, UO.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, UO.jsx)(gO.g, {
              settings: yO,
              touch: EO,
              backdrop: kO,
              onChange: FO
            }), (0, UO.jsx)(wO.b, {
              settings: yO,
              onChange: FO
            })]
          })]
        })]
      }), document.body)
    }
  },
  37980: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => wO,
      g: () => bO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(1358),
      nO = EO(1674),
      dO = EO(37971),
      BO = EO(37959);

    function HO(OO) {
      return Object.freeze({
        ...BO.d,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...OO
      })
    }
    const QO = [{
        id: "default",
        settings: BO.d
      }, {
        id: "cross",
        settings: HO({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: HO({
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
        settings: HO({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: HO({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: HO({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: HO({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: HO({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      hO = ["growOnClick", "forGuns"];
    var VO = EO(37983),
      tO = EO(1265);

    function gO(OO) {
      let {
        label: yO,
        selected: EO,
        onClick: kO,
        className: zO,
        style: nO,
        children: dO
      } = OO;
      return (0, tO.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": EO,
        title: yO,
        "aria-label": yO,
        "data-pad-focusable": !0,
        className: LO()("CrosshairBackdropSwatch", zO, {
          Selected: EO
        }),
        style: nO,
        onClick: kO,
        children: dO
      })
    }

    function wO(OO) {
      let {
        backdrop: yO,
        onChange: EO,
        game: kO
      } = OO;
      const {
        t: LO
      } = (0, zO.B)();
      return (0, tO.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": LO("crosshairSettings:background"),
        children: [kO && (0, tO.jsx)(gO, {
          label: LO("crosshairSettings:bg_game"),
          selected: kO.selected,
          onClick: kO.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, tO.jsx)(nO.c, {
            name: "cube"
          })
        }), dO.c.map((OO => (0, tO.jsx)(gO, {
          label: LO(`crosshairSettings:bg_${OO}`),
          selected: !(null !== kO && void 0 !== kO && kO.selected) && OO === yO,
          style: (0, dO.d)(OO),
          onClick: () => {
            EO(OO)
          }
        }, OO)))]
      })
    }

    function bO(OO) {
      let {
        settings: yO,
        touch: EO,
        backdrop: kO,
        onChange: nO
      } = OO;
      const {
        t: HO
      } = (0, zO.B)(), gO = function(OO) {
        var yO;
        return null !== (yO = QO.find((yO => (0, BO.p)(yO.settings, OO, hO)))) && void 0 !== yO ? yO : null
      }(yO);
      return (0, tO.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": HO("crosshairSettings:presets"),
        children: QO.map((OO => {
          const zO = (null === gO || void 0 === gO ? void 0 : gO.id) === OO.id;
          return (0, tO.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": zO,
            "data-pad-focusable": !0,
            className: LO()("CrosshairPreset", {
              Selected: zO
            }),
            onClick: () => {
              nO(function(OO, yO) {
                return {
                  ...yO.settings,
                  growOnClick: OO.growOnClick,
                  forGuns: OO.forGuns
                }
              }(yO, OO))
            },
            children: [(0, tO.jsx)("div", {
              className: "CrosshairPresetStage",
              style: (0, dO.d)(kO),
              children: (0, tO.jsx)(VO.e, {
                settings: OO.settings,
                touch: EO,
                inPreview: !0
              })
            }), (0, tO.jsx)("div", {
              className: "CrosshairPresetName",
              children: HO(`crosshairSettings:preset_${OO.id}`)
            })]
          }, OO.id)
        }))
      })
    }
  },
  37999: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => tO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(58),
      nO = EO(1358),
      dO = EO(5056),
      BO = EO(1674),
      HO = EO(1768),
      QO = EO(2086),
      hO = EO(38001),
      VO = EO(1265);

    function tO(OO) {
      let {
        settings: yO,
        onChange: EO
      } = OO;
      const {
        t: kO
      } = (0, nO.B)(), tO = (0, hO.j)(yO), [gO, wO] = (0, dO.h)(), [bO, DO] = (0, zO.useState)(!1), UO = (0, zO.useRef)(null), [RO, KO] = (0, dO.h)(), [cO, FO] = (0, zO.useState)(!1);
      return (0, VO.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, VO.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, VO.jsxs)(HO.X, {
            className: LO()("CrosshairCopy", {
              ActiveSecondaryButton: gO
            }),
            onClick: () => {
              (0, dO.g)(tO, {
                useShareSheet: !1,
                onOutcome: OO => {
                  DO("failed" === OO), "copied" === OO && wO()
                }
              })
            },
            children: [(0, VO.jsx)(BO.c, {
              name: gO ? "check" : "copy"
            }), " ", kO(gO ? "general:copied" : "crosshairSettings:copy")]
          }), (0, VO.jsx)(QO.d, {
            className: "CrosshairPaste",
            domRef: UO,
            ariaLabel: kO("crosshairSettings:paste"),
            placeholderText: kO("crosshairSettings:paste"),
            onValueChange: OO => {
              const yO = (0, hO.g)(OO);
              FO(!yO && OO.trim().length >= hO.c), yO && (EO(yO), UO.current.value = "", KO())
            }
          })]
        }), bO && (0, VO.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: tO,
          "aria-label": kO("crosshairSettings:copy"),
          onFocus: OO => {
            OO.currentTarget.select()
          }
        }), (0, VO.jsxs)("div", {
          "aria-live": "polite",
          children: [cO && (0, VO.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: kO("crosshairSettings:pasteInvalid")
          }), RO && !cO && (0, VO.jsx)("div", {
            className: "CrosshairShareNote",
            children: kO("crosshairSettings:applied")
          })]
        })]
      })
    }
  },
  37992: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => gO,
      g: () => tO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(58),
      nO = EO(2074),
      dO = EO(1431),
      BO = EO(37971),
      HO = EO(37983),
      QO = EO(1265);
    const hO = 6,
      VO = 600;

    function tO(OO, yO) {
      const [EO, kO] = (0, zO.useState)(!1), LO = () => {
        kO(!1)
      }, [dO, BO] = (0, zO.useState)(!1), HO = (0, zO.useRef)({
        growOnClick: OO.growOnClick,
        forGuns: OO.forGuns
      });
      (0, zO.useEffect)((() => {
        const yO = HO.current;
        HO.current = {
          growOnClick: OO.growOnClick,
          forGuns: OO.forGuns
        }, (OO.growOnClick && !yO.growOnClick || OO.forGuns && !yO.forGuns) && BO(!0)
      }), [OO.growOnClick, OO.forGuns]), (0, zO.useEffect)((() => {
        if (!dO) return;
        const OO = setTimeout((() => {
          BO(!1)
        }), VO);
        return () => {
          clearTimeout(OO)
        }
      }), [dO]);
      const QO = EO || dO;
      return {
        view: {
          pressed: QO,
          spread: QO && OO.forGuns && !OO.growOnClick ? hO : 0
        },
        handlers: {
          onPointerDown: OO => {
            !OO.target.closest(yO) && (0, nO.c)(OO.currentTarget, OO.pointerId) && kO(!0)
          },
          onPointerUp: LO,
          onPointerCancel: LO,
          onLostPointerCapture: LO
        }
      }
    }

    function gO(OO) {
      let {
        settings: yO,
        touch: EO,
        backdrop: kO,
        className: zO,
        children: nO,
        label: hO
      } = OO;
      const VO = tO(yO, ".CrosshairStageControls");
      return (0, QO.jsxs)(dO.b, {
        level: 2,
        className: LO()("CrosshairStage", zO),
        style: (0, BO.d)(kO),
        ...VO.handlers,
        children: [(0, QO.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": hO,
          children: (0, QO.jsx)(HO.e, {
            settings: yO,
            touch: EO,
            inPreview: !0,
            ...VO.view
          })
        }), nO]
      })
    }
  },
  37971: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO,
      d: () => QO
    });
    var kO = EO(6845),
      LO = EO(6967),
      zO = EO(7008),
      nO = EO(7022);
    const dO = ["sky", "grass", "stone", "sand", "snow", "night"],
      BO = "4rem";

    function HO(OO) {
      return {
        backgroundImage: `url(${OO})`,
        backgroundSize: `${BO} ${BO}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function QO(OO) {
      return {
        ...(() => {
          switch (OO) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return HO(kO);
            case "stone":
              return HO(LO);
            case "sand":
              return HO(zO);
            case "snow":
              return HO(nO);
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
  38104: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => kO
    });
    const kO = (0, EO(58).createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }))
  },
  37839: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => BO
    });
    var kO = EO(2498),
      LO = EO(1358),
      zO = EO(11841),
      nO = EO(37843),
      dO = EO(1265);

    function BO() {
      const {
        t: OO
      } = (0, LO.B)();
      return (0, kO.k)("localPlayerAlive") ? (0, dO.jsx)(zO.e, {
        icon: "camera-alt",
        title: OO("screenshotMode:title"),
        sub: OO("screenshotMode:entrySub"),
        onClick: nO.g
      }) : null
    }
  },
  37788: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => nO
    });
    var kO = EO(4476),
      LO = EO(672),
      zO = EO(118);

    function nO(OO, yO, EO) {
      const nO = LO.q[(0, LO.m)(LO.q, yO)],
        dO = void 0 === nO ? void 0 : (0, zO.e)(OO.entitlements, nO.entitlementId);
      return void 0 === dO || null === dO.expiresAt || (0, kO.e)(dO) <= EO ? null : dO.willRenew && null === dO.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(dO.expiresAt, EO)
      } : {
        renews: !1,
        at: (0, kO.e)(dO)
      }
    }
  },
  37780: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => hO,
      e: () => QO,
      f: () => HO,
      j: () => dO
    });
    var kO = EO(4476),
      LO = EO(2541),
      zO = EO(1056),
      nO = EO(4466);
    const dO = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function BO(OO, yO) {
      return null !== yO && void 0 !== yO ? yO : kO.l[OO]
    }

    function HO(OO, yO) {
      const EO = Object.values(OO.subscriptions).find((OO => OO.store === yO && !(0, kO.i)(OO.status)));
      return void 0 === EO ? null : BO(yO, EO.managementUrl)
    }

    function QO(OO, yO) {
      let {
        store: EO,
        managementUrl: zO
      } = OO;
      if (!(0, kO.f)(EO)) return null;
      return {
        store: EO,
        url: EO === yO || !(0, LO.d)(yO) ? BO(EO, zO) : null
      }
    }
    async function hO() {
      try {
        return function(OO) {
          const yO = new Map;
          for (const {
              store: EO,
              status: LO,
              autoRenewStatus: zO,
              managementUrl: nO
            }
            of Object.values(OO.subscriptions)) !(0, kO.f)(EO) || (0, kO.i)(LO) || "willNotRenew" === zO || yO.has(EO) || yO.set(EO, BO(EO, nO));
          return Array.from(yO, (OO => {
            let [yO, EO] = OO;
            return {
              store: yO,
              managementUrl: EO
            }
          }))
        }(await (0, zO.l)((0, nO.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (OO) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", OO), null
      }
    }
  },
  37795: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => gO
    });
    var kO = EO(58),
      LO = EO(4476),
      zO = EO(404),
      nO = EO(1284),
      dO = EO(4376),
      BO = EO(1973),
      HO = EO(1358),
      QO = EO(2531),
      hO = EO(4539),
      VO = EO(37788),
      tO = EO(37780);

    function gO(OO) {
      const {
        t: yO,
        selectedLanguage: EO
      } = (0, HO.B)(), {
        userContext: gO
      } = (0, nO.d)(), {
        superRankInfo: wO
      } = gO, bO = (0, QO.usePurchasesAllowed)(), DO = OO && ((0, zO.nc)(wO) || gO.ranksMayChange) && bO, {
        accountId: UO,
        data: RO
      } = (0, dO.g)(hO.e, DO);
      if ((0, kO.useEffect)((() => {
          if (DO) return hO.e.watchAccount(), BO.e.addRefetchListener("billing", ((OO, yO) => {
            "reconnected" === OO ? hO.e.refreshAfterReconnect(yO) : hO.e.refresh()
          }))
        }), [DO]), !DO || !(0, zO.nc)(wO) || null === RO || UO !== gO.whamm) return null;
      const KO = (0, VO.b)(RO, wO.tier, Date.now());
      if (null === KO) return null;
      const cO = KO.renews ? "store:renewsOn" : "store:endsOn",
        FO = (0, HO.h)(EO.code, cO, KO.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        fO = (0, QO.getBillingStore)(),
        GO = null !== fO && (0, LO.f)(fO) ? (0, tO.f)(RO, fO) : null;
      return {
        text: yO(cO, {
          date: FO
        }),
        manageUrl: GO
      }
    }
  },
  38151: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => kO
    });
    const kO = (0, EO(1710).i)((OO => OO.PadLobbyShortcuts))
  },
  37696: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => dy,
      g: () => zO,
      j: () => nO,
      l: () => LO,
      o: () => Hy,
      q: () => BO,
      u: () => ny,
      y: () => gy
    });
    const kO = "/index/player-report/submit",
      LO = ["bug", "feedback"],
      zO = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      nO = ["idea", "balance", "like", "dislike", "other"],
      dO = {
        bug: zO,
        feedback: nO
      },
      BO = ["minor", "moderate", "urgent"];
    const HO = 10,
      QO = 1e3,
      hO = ["image/png", "image/jpeg", "image/webp"],
      VO = [...hO, "video/mp4", "video/webm"],
      tO = 10485760,
      gO = 5,
      wO = 2;
    const bO = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      DO = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var UO = EO(37704),
      RO = EO(685),
      KO = EO(1378),
      cO = EO(1363),
      FO = EO(1286);
    const fO = 1024 * Number.parseInt("32KB", 10),
      GO = 4096,
      ZO = 512,
      vO = ["recentErrors", "deviceLines"];

    function JO(OO) {
      var yO;
      return (new TextEncoder).encode(null !== (yO = JSON.stringify(OO)) && void 0 !== yO ? yO : "").length
    }

    function pO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var OO, yO;
          const EO = null !== (OO = null === (yO = FO.userContextManager.peekCurrentUserContext()) || void 0 === yO ? void 0 : yO.getMetricsCookies()) && void 0 !== OO ? OO : null;
          return fO - (null === EO ? GO : JO(EO) + ZO)
        }(),
        EO = OO;
      for (const kO of vO) {
        if (JO(EO) <= yO) break;
        const OO = {
          ...EO.context
        };
        delete OO[kO], EO = {
          ...EO,
          context: OO
        }
      }
      return EO
    }
    var mO = EO(696),
      jO = EO(393),
      sO = EO(1796),
      oO = EO(2096),
      iO = EO(5619),
      lO = EO(2264),
      TO = EO(1611),
      uO = EO(1144),
      qO = EO(741),
      xO = EO(1400);
    async function NO(OO, yO) {
      let EO;
      const kO = new Promise((OO => {
        EO = setTimeout((() => {
          OO(!1)
        }), yO)
      }));
      try {
        return await Promise.race([OO.then((() => !0)), kO])
      } finally {
        clearTimeout(EO)
      }
    }
    var IO = EO(1136),
      YO = EO(1618),
      XO = EO(37701),
      aO = EO(2224);
    const CO = 1500,
      PO = 300,
      rO = "private";
    async function WO(OO) {
      const yO = bO,
        kO = (0, uO.i)(),
        LO = {
          build: "" === kO ? String(mO.b) : `${mO.b}+${kO}`,
          client: lO.s.client,
          site: qO.siteUsed,
          userAgent: navigator.userAgent.slice(0, yO.userAgentLength),
          language: xO.d.get().getCurrentLanguageCode()
        },
        zO = (0, IO.peekVisitSessionId)();
      null !== zO && (LO.visitSessionId = zO);
      const nO = (0, sO.d)().route.slice(0, yO.routeLength);
      "" !== nO && (LO.route = nO), LO.viewport = (0, XO.c)().slice(0, yO.stringLength);
      const dO = (0, iO.k)();
      null !== dO && (LO.replayRecordingId = dO);
      const BO = oO.appBridge.appHello;
      if (BO) {
        LO.app = {
          platform: BO.platform
        };
        const OO = [BO.appVersion, "" === BO.build ? "" : `(${BO.build})`].filter(Boolean).join(" ");
        "" !== OO && (LO.app.version = OO.slice(0, yO.stringLength))
      }
      const HO = (0, YO.m)();
      null !== HO.renderBackend && (LO.renderBackend = HO.renderBackend.slice(0, yO.stringLength));
      const QO = (0, TO.e)();
      if (null !== QO.gameNameWithVariation) {
        LO.game = QO.gameNameWithVariation, null !== QO.lobbyName && (LO.lobby = (0, jO.E)(QO.lobbyName) ? String(QO.lobbyName) : rO);
        const OO = function(OO) {
          if (null !== OO) try {
            return new URL(OO).host || void 0
          } catch {
            return
          }
        }(QO.websocketUrl);
        void 0 !== OO && (LO.serverId = OO.slice(0, yO.stringLength)), null !== HO.fps && (LO.fps = Math.round(10 * HO.fps) / 10), null !== HO.pingMs && (LO.pingMs = Math.round(HO.pingMs))
      } else void 0 !== OO && "" !== OO && (LO.game = OO.slice(0, yO.stringLength));
      const hO = function() {
        const OO = bO.recentErrorFieldLength;
        return (0, aO.m)().slice(-bO.recentErrors).map((yO => {
          let {
            atMs: EO,
            kind: kO,
            code: LO,
            message: zO,
            fingerprint: nO
          } = yO;
          const dO = {
            atMs: Math.round(EO),
            kind: kO.slice(0, OO),
            code: LO.slice(0, OO),
            message: zO
          };
          return null !== nO && (dO.fingerprint = nO), dO
        }))
      }();
      hO.length > 0 && (LO.recentErrors = hO);
      const VO = await async function() {
        let OO;
        return await NO((async () => {
          const yO = await EO.e(39).then((() => EO(9277)));
          await NO(yO.clientHintsRead, PO), OO = yO.debugDeviceLines().slice(0, bO.deviceLines).map((OO => OO.slice(0, bO.deviceLineLength)))
        })().catch((OO => {
          console.warn("The player report's device lines didn't load", OO)
        })), CO), OO
      }();
      return void 0 !== VO && (LO.deviceLines = VO), LO
    }
    var AO = EO(892),
      eO = EO(1571);
    let SO = null,
      MO = !1,
      Oy = null,
      yy = 0;
    const Ey = 6e4,
      ky = new Set;

    function Ly() {
      return !0 === SO && !MO
    }

    function zy() {
      for (const yO of [...ky]) try {
        yO()
      } catch (OO) {
        console.warn("A player report listener threw", OO)
      }
    }

    function ny() {
      return null !== Oy || null !== SO || performance.now() < yy || (Oy = (0, eO.n)(AO.F).catch((OO => (console.warn("The player reports flag couldn't be read", OO), null))).then((OO => {
        if (Oy = null, null === OO) return void(yy = performance.now() + Ey);
        const yO = Ly();
        SO = OO, Ly() !== yO && zy()
      }))), Ly()
    }

    function dy(OO) {
      return ky.add(OO), () => {
        ky.delete(OO)
      }
    }

    function By(OO) {
      const {
        maxAttachments: yO,
        contentTypes: EO
      } = function(OO) {
        return OO ? {
          maxAttachments: wO,
          contentTypes: hO
        } : {
          maxAttachments: gO,
          contentTypes: VO
        }
      }(OO);
      return {
        maxFiles: yO,
        contentTypes: EO,
        maxFileBytes: tO,
        minTextLength: HO,
        maxTextLength: QO
      }
    }

    function Hy() {
      return By(function() {
        var OO;
        const yO = null === (OO = FO.userContextManager.peekCurrentUserContext()) || void 0 === OO ? void 0 : OO.signedInAccountId();
        return void 0 === yO || null === yO
      }())
    }

    function Qy(OO, yO) {
      let {
        kind: EO,
        category: kO,
        severity: LO,
        text: zO,
        files: nO
      } = OO;
      if (!(EO in dO)) return "invalid";
      if (!dO[EO].includes(kO)) return "badCategory";
      if (! function(OO, yO) {
          return void 0 === yO || null === yO ? "bug" !== OO : BO.includes(yO)
        }(EO, LO)) return "badSeverity";
      if (zO.length < yO.minTextLength) return "textTooShort";
      if (zO.length > yO.maxTextLength) return "textTooLong";
      if (nO.length > yO.maxFiles) return "tooManyAttachments";
      for (const dO of nO) {
        if (!yO.contentTypes.includes(dO.type)) return "attachmentTypeNotAllowed";
        if (dO.size < 1) return "invalid";
        if (dO.size > yO.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function hy(OO, yO) {
      const EO = new Set,
        kO = new Set;
      return await Promise.all(OO.map((async OO => {
        const LO = yO[OO.index];
        void 0 === LO || kO.has(OO.index) || (kO.add(OO.index), await async function(OO, yO) {
          try {
            const EO = await fetch(OO.uploadUrl, {
                method: "PUT",
                headers: OO.headers,
                body: yO,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, KO.B)(UO.v + (0, UO.z)(yO.size))
              }),
              kO = EO.ok || 412 === EO.status;
            return kO || console.warn(`A player report attachment's upload was answered ${EO.status}`), kO
          } catch (EO) {
            return console.warn("A player report attachment didn't upload", EO instanceof Error ? EO.name : ""), !1
          }
        }(OO, LO) && EO.add(OO.index))
      }))), yO.flatMap(((OO, yO) => EO.has(yO) ? [] : [yO]))
    }

    function Vy(OO) {
      if (!(OO instanceof RO.b)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === OO.httpCode) {
        const yO = OO.responseBody,
          EO = function(OO) {
            return "string" === typeof OO && DO.includes(OO)
          }(null === yO || void 0 === yO ? void 0 : yO.reason) ? yO.reason : "invalid";
        return "disabled" === EO ? (function() {
          const OO = Ly();
          MO = !0, OO && zy()
        }(), {
          ok: !1,
          reason: EO
        }) : "rateLimited" === EO ? {
          ok: !1,
          reason: EO
        } : {
          ok: !1,
          reason: "refused",
          refusal: EO
        }
      }
      return 429 === OO.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === OO.httpCode || 400 === OO.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function ty(OO) {
      return (0, FO.postJsonWithMetricsCookiesAndJsonResponse)(`${cO.clientSideServerUrls.indexUrl}${kO}`, OO, {
        retries: 0
      })
    }
    async function gy(OO) {
      try {
        if (!1 === SO || MO) return {
          ok: !1,
          reason: "disabled"
        };
        const EO = {
            ...OO,
            text: OO.text.trim(),
            files: [...OO.files]
          },
          kO = Qy(EO, Hy());
        if (null !== kO) return {
          ok: !1,
          reason: "refused",
          refusal: kO
        };
        const LO = EO.files.map((OO => ({
            contentType: OO.type,
            byteLength: OO.size
          }))),
          zO = await WO(EO.game).catch((OO => (console.warn("A player report's context couldn't be read", OO), {}))),
          nO = {
            kind: EO.kind,
            category: EO.category,
            text: EO.text,
            attachments: LO,
            context: zO
          };
        let dO;
        void 0 !== EO.severity && (nO.severity = EO.severity);
        try {
          dO = await async function(OO) {
            const yO = pO(OO);
            try {
              return await ty(yO)
            } catch (EO) {
              const kO = pO(OO, 0);
              if (!(EO instanceof RO.b) || 413 !== EO.httpCode || JSON.stringify(kO) === JSON.stringify(yO)) throw EO;
              return await ty(kO)
            }
          }(nO)
        } catch (yO) {
          return Vy(yO)
        }
        const BO = !0 === dO.attachmentsRefused,
          HO = BO ? [] : await hy(Array.isArray(dO.uploads) ? dO.uploads : [], EO.files);
        return {
          ok: !0,
          reportId: String(dO.reportId),
          attachmentsFailed: HO.length,
          attachmentsRefused: BO
        }
      } catch (EO) {
        return console.warn("A player report couldn't be sent", EO instanceof Error ? EO.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
  },
  37701: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => HO,
      c: () => QO
    });
    var kO = EO(1745);

    function LO(OO, yO) {
      const EO = 10 ** yO;
      return Math.round(OO * EO) / EO
    }

    function zO(OO, yO) {
      return `${LO(OO,1)}x${LO(yO,1)}`
    }

    function nO(OO, yO, EO, kO) {
      return `${zO(OO,yO)}+${LO(EO,1)}+${LO(kO,1)}`
    }

    function dO() {
      var OO, yO;
      const EO = [`inner ${zO(window.innerWidth,window.innerHeight)}`, `screen ${zO(window.screen.width,window.screen.height)}`],
        dO = window.visualViewport;
      dO && EO.push(`visual ${nO(dO.width,dO.height,dO.offsetLeft,dO.offsetTop)}@${LO(dO.scale,2)}`), EO.push(`dpr ${LO(window.devicePixelRatio,2)}`, "fullscreen " + ((0, kO.l)() ? "yes" : "no"));
      const BO = null === (OO = window.screen.orientation) || void 0 === OO ? void 0 : OO.type;
      BO && EO.push(`orientation ${BO}`);
      const HO = null !== (yO = document.getElementById("wasm-game-canvas")) && void 0 !== yO ? yO : document.getElementById("noa-canvas");
      if (HO) {
        const OO = HO.getBoundingClientRect(),
          yO = "hidden" === getComputedStyle(HO).visibility ? " hidden" : "";
        EO.push(`canvas ${nO(OO.width,OO.height,OO.left,OO.top)}${yO}`)
      } else EO.push("canvas none");
      return EO.join(" ")
    }
    let BO = null;

    function HO() {
      try {
        BO = dO()
      } catch (OO) {
        BO = null, console.warn("The player report's viewport wasn't read", OO)
      }
    }

    function QO() {
      var OO;
      return null !== (OO = BO) && void 0 !== OO ? OO : dO()
    }
  },
  38137: (OO, yO, EO) => {
    EO.d(yO, {
      A: () => tO,
      D: () => VO,
      H: () => BO,
      I: () => QO,
      M: () => UO,
      c: () => zO,
      g: () => LO,
      h: () => dO,
      j: () => hO,
      n: () => HO,
      p: () => nO,
      t: () => wO,
      v: () => bO,
      w: () => RO
    });
    var kO = EO(404);
    const LO = "bedwarsHud:",
      zO = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function nO(OO) {
      if ("" !== OO) return {
        "--team": (0, kO.L)(OO),
        "--teamText": (0, kO.P)(OO)
      }
    }

    function dO(OO) {
      return `${(0,kO.J)(OO)} Bed`
    }

    function BO(OO) {
      const yO = /^_?(\w+) Bed$/.exec(OO);
      return yO ? (0, kO.D)(yO[1]) : null
    }

    function HO(OO, yO) {
      return OO(`${LO}team_${yO}`)
    }

    function QO(OO, yO) {
      return [...OO.filter((OO => {
        let [EO] = OO;
        return EO === yO
      })), ...OO.filter((OO => {
        let [EO] = OO;
        return EO !== yO
      }))]
    }

    function hO(OO, yO) {
      return OO(`${LO}phase_${yO}`)
    }

    function VO(OO) {
      switch (OO) {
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

    function tO(OO) {
      return "slowerRespawns" === OO ? "hourglass" : "shield-halved"
    }
    const gO = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function wO(OO, yO, EO) {
      return gO.has(yO) ? OO(`${LO}upgrade_${yO}`, {
        level: (0, kO.F)(EO)
      }) : OO("alarm" === yO && EO >= 2 ? `${LO}upgrade_recallAlarm` : `${LO}upgrade_${yO}`)
    }

    function bO(OO) {
      return OO.chest ? null : zO.map((yO => {
        let EO = 0;
        for (const LO of OO.player) {
          var kO;
          if ((null === LO || void 0 === LO ? void 0 : LO.name) === yO) EO += null !== (kO = LO.amount) && void 0 !== kO ? kO : 1
        }
        return EO
      })).join(",")
    }

    function DO(OO) {
      return OO.split(",").map(Number)
    }

    function UO(OO, yO) {
      const EO = null === yO ? void 0 : DO(yO);
      return Object.fromEntries(zO.map(((yO, kO) => {
        var LO;
        const zO = OO[yO],
          nO = null !== (LO = null === zO || void 0 === zO ? void 0 : zO.amount) && void 0 !== LO ? LO : 0,
          dO = null === zO || void 0 === zO ? void 0 : zO.inventoryAmount;
        return [yO, EO && void 0 !== dO ? Math.max(0, nO + EO[kO] - dO) : nO]
      })))
    }

    function RO(OO, yO) {
      const EO = DO(yO);
      return zO.every(((yO, kO) => {
        var LO;
        return (null === (LO = OO[yO]) || void 0 === LO ? void 0 : LO.inventoryAmount) === EO[kO]
      }))
    }
  },
  37890: (OO, yO, EO) => {
    function kO(OO, yO) {
      return OO && !yO
    }
    EO.d(yO, {
      d: () => kO
    })
  },
  37762: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => UO,
      f: () => HO,
      j: () => wO,
      l: () => gO
    });
    var kO = EO(685),
      LO = EO(1418),
      zO = EO(1363),
      nO = EO(1286),
      dO = EO(2149);
    const BO = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function HO(OO) {
      return BO[OO]
    }

    function QO(OO) {
      return (0, dO.d)(OO) ? "outdated" : OO instanceof kO.b ? 429 === OO.httpCode ? "busy" : "server" : "offline"
    }

    function hO(OO, yO, EO) {
      return (0, nO.postJsonWithMetricsCookiesAndJsonResponse)(`${zO.clientSideServerUrls.indexUrl}${yO}`, EO, {
        retries: 3
      }, OO.getMetricsCookies()).catch((OO => (console.error("Bad response from the server when trying to change name:", yO, OO), {
        outcome: "failed",
        failure: QO(OO)
      })))
    }

    function VO(OO) {
      return "outcome" in OO && "failed" === OO.outcome
    }

    function tO(OO) {
      return console.error("Error when trying to get with new name from DB", OO), {
        outcome: "refused",
        message: OO
      }
    }
    async function gO(OO) {
      const yO = await hO(OO, "/index/name/random", {});
      return VO(yO) ? yO : "err" in yO ? tO(yO.err) : (OO.setPlayerName(yO.name), {
        outcome: "changed",
        name: yO.name
      })
    }
    async function wO(OO, yO) {
      const EO = await hO(OO, "/index/name/update", {
        name: yO
      });
      return VO(EO) ? EO : "err" in EO ? tO(EO.err) : EO.nameExists ? {
        outcome: "taken"
      } : (OO.setPlayerName(yO), {
        outcome: "changed",
        name: yO
      })
    }

    function bO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const kO = 1 === yO ? 1 : 10 ** (yO - 1),
        zO = String(kO + Math.floor(EO() * (10 ** yO - kO)));
      return `${OO.slice(0,LO.i-yO)}${zO}`
    }
    const DO = [1, 2, 3, 4];
    async function UO(OO, yO) {
      const EO = await wO(OO, yO);
      if ("taken" !== EO.outcome) return EO;
      for (const kO of DO) {
        const EO = bO(yO, kO),
          LO = await wO(OO, EO);
        if ("taken" !== LO.outcome) return LO
      }
      return {
        outcome: "taken"
      }
    }
  },
  38282: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => BO
    });
    var kO = EO(1889),
      LO = EO(4960),
      zO = EO(4819);
    let nO = null,
      dO = 0;

    function BO(OO) {
      var yO;
      let EO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const BO = (0, zO.t)(EO),
        HO = (0, kO.g)(BO);
      if (null === HO) return null;
      if ((null === (yO = nO) || void 0 === yO ? void 0 : yO.config) !== HO || nO.state.hasHyperRank !== OO || dO !== (0, zO.e)()) {
        dO = (0, zO.e)();
        const yO = {
          seasonId: HO.seasonId,
          seasonNumber: HO.seasonNumber,
          xp: 0,
          endsInMs: HO.endsAtMs - BO,
          claimEndsInMs: HO.endsAtMs + HO.claimGraceMs - BO,
          hasHyperRank: OO,
          claimedFree: [],
          claimedHyper: [],
          xpBoost: null
        };
        nO = {
          ...(0, LO.h)(HO, yO, EO),
          claimable: [],
          placeholder: !0
        }
      }
      return nO
    }
  },
  37924: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => dO,
      f: () => zO,
      j: () => nO
    });
    var kO = EO(37686);
    let LO = null;

    function zO(OO) {
      LO = null === OO ? null : {
        ...OO
      }
    }

    function nO(OO) {
      return null === LO ? OO : {
        horizontal: Math.min(OO.horizontal, LO.horizontal),
        vertical: Math.min(OO.vertical, LO.vertical)
      }
    }

    function dO(OO) {
      const [yO, EO] = (0, kO.c)(OO);
      return null === LO ? [yO, EO] : [Math.max(OO[0], Math.min(yO, LO.horizontal)), Math.max(OO[1], Math.min(EO, LO.vertical))]
    }
  },
  37916: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => dO,
      e: () => BO
    });
    var kO = EO(21);
    const LO = 24,
      zO = "farNametags",
      nO = 1e5;

    function dO() {
      var OO;
      return null === (OO = kO.e.get("showDistantNametags")) || void 0 === OO || OO
    }

    function BO() {
      var OO;
      return null !== (OO = function() {
        const OO = new URLSearchParams(window.location.search).get(zO),
          yO = null === OO || "" === OO ? NaN : Number(OO);
        return Number.isFinite(yO) && yO >= 0 ? Math.min(yO, nO) : null
      }()) && void 0 !== OO ? OO : dO() ? 0 : LO
    }
  },
  37932: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => BO,
      c: () => QO,
      f: () => HO
    });
    var kO = EO(849),
      LO = EO(92),
      zO = EO(728),
      nO = EO(960);
    const dO = new Set;

    function BO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dO;
      if (nO.f) return;
      const yO = (0, LO.pageOperatingSystem)();
      if ("android" !== yO && "windows" !== yO) return;
      if ("windows" === yO) {
        if ((0, nO.d)("webgl_default")) return;
        return OO => "qualcomm" === (0, LO.normaliseGpuVendor)((0, zO.d)(OO).vendor)
      }
      const EO = (0, kO.o)();
      return null !== EO && OO.has(EO) ? OO => (0, kO.m)((0, zO.d)(OO).vendor, EO) : void 0
    }

    function HO(OO, yO) {
      return "override" === OO ? () => !0 : yO()
    }
    async function QO() {
      try {
        const OO = BO(),
          yO = navigator.gpu;
        if (void 0 === OO || void 0 === yO) return !1;
        const EO = await (0, zO.s)(yO, {
          seed: !1,
          compatibility: OO
        });
        return "string" !== typeof EO && EO.compatibility && !(0, zO.l)(EO.adapter)
      } catch (OO) {
        return console.error("WebGPU compatibility-mode adapter request failed.", OO), !1
      }
    }
  },
  38142: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => LO,
      c: () => nO
    });
    const kO = [{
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

    function LO(OO) {
      let yO, EO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof OO) {
        if (!Number.isFinite(OO)) return "0";
        if (Math.abs(OO) < 100) {
          const yO = OO < 0 ? "-" : "",
            EO = Math.abs(OO);
          return EO >= 10 ? `${yO}${EO.toFixed(1).replace(/\.0$/,"")}` : `${yO}${EO.toFixed(2).replace(/\.?0+$/,"")}`
        }
        yO = BigInt(Math.floor(OO))
      } else yO = OO;
      const LO = yO < 0n ? -yO : yO,
        zO = yO < 0n ? "-" : "",
        nO = LO.toString();
      if (nO.length <= EO) return `${zO}${nO}`;
      const dO = 3 * Math.floor((nO.length - 1) / 3);
      if (dO < 3) return `${zO}${nO}`;
      if (dO > 3 * kO.length) {
        const OO = nO[0],
          yO = nO.slice(1, 3).replace(/0+$/, "");
        return `${zO}${yO?`${OO}.${yO}`:OO}e${nO.length-1}`
      }
      const {
        threshold: BO,
        suffix: HO
      } = kO[kO.length - dO / 3], QO = LO / BO, hO = Number(1000n * (LO % BO) / BO), VO = Number(QO) + hO / 1e3;
      let tO;
      return tO = VO >= 100 ? Math.floor(VO).toString() : VO >= 10 ? VO.toFixed(1).replace(/\.0$/, "") : VO.toFixed(2).replace(/\.?0+$/, ""), `${zO}${tO}${HO}`
    }
    const zO = kO.map((OO => {
      let {
        threshold: yO,
        suffix: EO
      } = OO;
      return {
        threshold: Number(yO),
        suffix: EO
      }
    })).filter((OO => {
      let {
        threshold: yO
      } = OO;
      return Number.isFinite(yO)
    }));

    function nO(OO) {
      const yO = Math.abs(OO),
        EO = OO < 0 ? "-" : "";
      for (const {
          threshold: kO,
          suffix: LO
        }
        of zO)
        if (yO >= kO) {
          const OO = yO / kO;
          if (OO >= 1e3) return `${EO}${yO.toExponential(2).replace("e+","e")}`;
          let zO;
          return zO = OO >= 100 ? Math.floor(OO).toString() : OO >= 10 ? OO.toFixed(1).replace(/\.0$/, "") : OO.toFixed(2).replace(/\.?0+$/, ""), `${EO}${zO}${LO}`
        } return `${EO}${yO}`
    }
  },
  37686: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => LO
    });
    var kO = EO(809);

    function LO(OO) {
      return [Math.max(kO.i.maxChunkHorizAddDistance, OO[0]), Math.max(kO.i.maxChunkVertAddDistance, OO[1])]
    }
  },
  38300: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => kO
    });
    const kO = 10
  },
  37710: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => kO,
      f: () => LO,
      h: () => dO,
      i: () => zO,
      j: () => nO
    });
    const kO = 4194304,
      LO = 16777216,
      zO = 25,
      nO = 4096,
      dO = 8192
  },
  37704: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO,
      f: () => BO,
      j: () => LO,
      m: () => dO,
      q: () => nO,
      t: () => QO,
      v: () => HO,
      z: () => hO
    });
    var kO = EO(37710);
    const LO = "/v1/part",
      zO = "/v1/finish",
      nO = "/v1/release",
      dO = "/v1/relay",
      BO = kO.c,
      HO = 6e4,
      QO = 15e3;

    function hO(OO) {
      return Math.ceil(OO / 16384 * 1e3)
    }
  },
  38064: () => {},
  38035: () => {},
  38268: () => {},
  37759: () => {},
  37816: () => {},
  37820: () => {},
  38184: () => {},
  37939: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);