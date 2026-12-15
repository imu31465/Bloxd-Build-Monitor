export const id = 279;
export const ids = [279, 293];
export const modules = {
  38891: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => zD
    });
    var kD = FD(953),
      sD = FD(2235),
      UD = FD(2227),
      xD = FD(1447),
      dD = FD(4639),
      uD = FD(1349);

    function pD() {
      return (0, dD.d)(kD.F, null !== sD.appBridge.appHello && null === (0, UD.appHelloStore)())
    }

    function zD() {
      const {
        t: DD
      } = (0, xD.I)();
      return pD() ? (0, uD.jsx)("div", {
        className: "StoreAppUpdateLine SmallTextLight",
        children: DD("dailyDrop:updateAppToBuy")
      }) : null
    }
  },
  38694: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => CD,
      c: () => cD
    });
    FD(38702);
    var kD = FD(66),
      sD = FD(1875),
      UD = FD(38275),
      xD = FD(1788),
      dD = FD(1385),
      uD = FD(2227),
      pD = FD(4688),
      zD = FD(1393),
      jD = FD(414),
      tD = FD(2420),
      eD = FD(693),
      yD = FD(748),
      hD = FD(1324),
      rD = FD(22),
      GD = FD(1855),
      BD = FD(5147),
      LD = FD(1447),
      SD = FD(1942),
      fD = FD(2458),
      nD = FD(1349);
    const qD = (0, kD.lazy)((() => (0, pD.c)((DD => DD.loadCharacterCustomisationUI()), (DD => DD.CharacterCustomisationUI)))),
      ID = "openCustomisationTab";

    function cD(DD) {
      rD.h.zj(ID, DD), hD.d.openPage(jD.n.CUSTOMISATION)
    }

    function CD(DD) {
      var JD, FD, pD;
      let {
        show: rD
      } = DD;
      const {
        t: cD
      } = (0, LD.I)(), {
        userContext: CD
      } = (0, dD.b)(), ZD = (0, uD.usePurchasesAllowed)(), VD = (0, kD.useRef)(null);
      var bD, TD;
      CD !== zD.NULL_USER_CONTEXT && (null === (JD = VD.current) || void 0 === JD ? void 0 : JD.whamm) !== CD.whamm && (VD.current = {
        whamm: CD.whamm,
        mountKey: (null !== (bD = null === (TD = VD.current) || void 0 === TD ? void 0 : TD.mountKey) && void 0 !== bD ? bD : -1) + 1
      });
      const [iD, mD] = (0, kD.useState)("characters"), [KD, ED] = (0, kD.useState)({
        tab: "characters",
        seq: 0
      }), YD = DD => {
        ED((JD => ({
          tab: DD,
          seq: JD.seq + 1
        })))
      };
      (0, GD.f)(ID, YD);
      const MD = null !== (0, BD.f)(),
        ND = CD.getOwnedCosmeticPacks(),
        aD = jD.Xb.filter((DD => "pet" === DD || "aura" === DD || "hands" === DD || "walk" === DD ? MD || (0, tD.p)(DD).some((JD => JD !== `${DD}_none` && (0, tD.F)(DD, JD, ND))) : "cape" !== DD && "nameColour" !== DD || ((0, eD.b)(CD.getPlayerRanks()) || ZD || "cape" === DD && (0, tD.p)(DD).some((JD => !(0, tD.u)(DD, JD) && (0, tD.F)(DD, JD, ND)))))).join(),
        RD = (0, kD.useMemo)((() => aD.split(",")), [aD]);
      return rD ? (0, nD.jsx)(UD.g, {
        tabs: RD.map((DD => ({
          value: DD,
          icon: jD.D[DD],
          label: cD(jD.E[DD])
        }))),
        value: iD,
        ariaLabel: cD("general:customize"),
        reselectable: !0,
        onChange: YD,
        children: (0, nD.jsx)("div", {
          className: "Menu CharCustomisation",
          children: (0, nD.jsxs)("div", {
            className: "CharCustomisationMain",
            children: [(0, fD.c)() && (0, nD.jsxs)(SD.LinkPreserveSearch, {
              className: "CharCustomisationViewProfile",
              to: (0, yD.k)({
                name: CD.getPlayerName()
              }),
              onClick: () => {
                hD.d.close()
              },
              children: [(0, nD.jsx)(xD.e, {
                name: "arrow-up-right-from-square"
              }), " ", cD("profileCard:viewProfile")]
            }), (0, nD.jsx)(kD.Suspense, {
              fallback: (0, nD.jsx)("div", {
                className: "CharacterCustomisationLoading",
                children: (0, nD.jsx)(sD.c, {})
              }),
              children: (0, nD.jsx)(qD, {
                sections: RD,
                jump: KD,
                onSectionShown: mD
              }, null !== (FD = null === (pD = VD.current) || void 0 === pD ? void 0 : pD.mountKey) && void 0 !== FD ? FD : 0)
            })]
          })
        })
      }) : null
    }
  },
  38887: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => JJ,
      c: () => DJ
    });
    FD(4498);
    var kD = FD(1447),
      sD = FD(2342),
      UD = FD(4398),
      xD = FD(66),
      dD = FD(414),
      uD = FD(1324);
    var pD = FD(1319),
      zD = FD.n(pD),
      jD = FD(1530),
      tD = FD(1862),
      eD = FD(2894),
      yD = FD(1884),
      hD = FD(4433),
      rD = FD(1349);

    function GD(DD) {
      let {
        state: JD,
        view: FD,
        claiming: sD,
        onOpen: UD
      } = DD;
      const {
        t: dD
      } = (0, kD.I)(), uD = (0, xD.useRef)(null), pD = "ready" === FD.kind;
      return (0, yD.b)(uD, pD), (0, rD.jsxs)(jD.e, {
        level: 3,
        ref: uD,
        className: zD()("DailyDropTile", {
          DailyDropTileReady: pD
        }),
        children: [pD && (0, rD.jsx)(eD.d, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, rD.jsx)("div", {
          className: "DailyDropTileTitle",
          children: dD("dailyDrop:name")
        }), (0, rD.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, rD.jsx)(hD.b, {
            className: "DailyDropTileBlock"
          }), (0, rD.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, rD.jsx)("span", {
              children: dD("dailyDrop:basicItems")
            }), " ", (0, rD.jsx)("span", {
              children: dD("dailyDrop:collected", {
                count: JD.collected.length,
                total: JD.total
              })
            })]
          })]
        }), "ready" === FD.kind && (0, rD.jsx)(tD.q, {
          className: "DailyDropTileOpen",
          onClick: UD,
          loading: sD,
          children: dD("dailyDrop:open")
        }), "waiting" === FD.kind && (0, rD.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: dD("dailyDrop:nextIn", {
            count: FD.hours
          })
        })]
      })
    }
    var BD = FD(2428),
      LD = FD(38694),
      SD = FD(1385),
      fD = FD(3016),
      nD = FD(18),
      qD = FD(6738),
      ID = FD(2983),
      cD = FD(1788),
      CD = FD(4682),
      ZD = FD(4701);
    const VD = 24,
      bD = Math.PI / 180;

    function TD(DD) {
      return DD / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VD) * 2 * Math.PI
    }

    function iD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VD;
      const kD = (DD / (2 * Math.PI / FD) % FD + FD) % FD;
      let sD = null,
        UD = 1 / 0;
      for (let xD = 0; xD < FD; xD++) {
        if (!JD[xD]) continue;
        const DD = Math.abs(xD - kD),
          dD = Math.min(DD, FD - DD);
        dD < UD && (sD = xD, UD = dD)
      }
      return sD
    }

    function mD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VD;
      const kD = iD(DD, JD, FD);
      if (null === kD) return DD;
      const sD = TD(kD, FD) - DD;
      return DD + sD - 2 * Math.PI * Math.round(sD / (2 * Math.PI))
    }
    const KD = 32,
      ED = 1e3,
      YD = 3e3;

    function MD(DD) {
      if (0 === DD.width || 0 === DD.height) return !0;
      const JD = document.createElement("canvas");
      JD.width = KD, JD.height = KD;
      const FD = JD.getContext("2d", {
        willReadFrequently: !0
      });
      if (!FD) return !0;
      FD.drawImage(DD, 0, 0, KD, KD);
      const {
        data: kD
      } = FD.getImageData(0, 0, KD, KD);
      for (let sD = 3; sD < kD.length; sD += 4)
        if (kD[sD] > 0) return !1;
      return !0
    }

    function ND(DD) {
      DD.width = 0, DD.height = 0
    }

    function aD() {
      return "hidden" === document.visibilityState
    }
    async function RD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => ED;
      for (;;) {
        await (aD() ? new Promise((DD => {
          const JD = () => {
            aD() || (document.removeEventListener("visibilitychange", JD), DD())
          };
          document.addEventListener("visibilitychange", JD)
        })) : Promise.resolve());
        const FD = Math.min(JD(), ED);
        if (FD <= 0) return null;
        const kD = await DD.captureFrame(FD);
        if (null !== kD || !aD()) return null !== kD && MD(kD) ? (ND(kD), null) : kD
      }
    }
    async function HD(DD, JD) {
      const FD = performance.now();
      let kD = 0,
        sD = aD() ? FD : null;
      const UD = () => {
          aD() ? sD ??= performance.now() : null !== sD && (kD += performance.now() - sD, sD = null)
        },
        xD = () => {
          const DD = performance.now();
          return YD - (DD - FD - kD - (null === sD ? 0 : DD - sD))
        };
      document.addEventListener("visibilitychange", UD);
      try {
        let FD = await RD(DD);
        for (; null === FD && JD() && xD() > 0;) FD = await RD(DD, xD);
        return FD
      } finally {
        document.removeEventListener("visibilitychange", UD)
      }
    }
    var oD = FD(4108);
    const gD = 1e4;

    function vD(DD) {
      let {
        cosmetics: JD
      } = DD;
      return (0, rD.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, rD.jsx)(oD.b, {
          cosmetics: JD
        })
      })
    }

    function PD(DD) {
      let {
        worn: JD,
        BD: FD,
        LD: sD,
        prompting: dD,
        className: uD
      } = DD;
      const {
        t: pD
      } = (0, kD.I)(), tD = (0, xD.useRef)(null), [eD, yD] = (0, xD.useState)(null), [hD, GD] = (0, xD.useState)(!1), BD = (0, xD.useMemo)((() => ({
        ...JD,
        [FD]: sD
      })), [JD, FD, sD]), LD = (0, xD.useRef)([]), SD = (0, xD.useRef)(null), fD = (0, xD.useRef)(0), nD = (0, xD.useRef)(null), qD = (0, xD.useRef)(!0), ID = (0, xD.useCallback)((() => {
        const DD = SD.current,
          JD = LD.current,
          FD = iD(fD.current, JD),
          kD = null === FD ? null : JD[FD],
          sD = null === DD || void 0 === DD ? void 0 : DD.getContext("2d");
        DD && kD && sD && (DD.width === kD.width && DD.height === kD.height || (DD.width = kD.width, DD.height = kD.height), sD.clearRect(0, 0, DD.width, DD.height), sD.drawImage(kD, 0, 0))
      }), []);
      async function KD(DD, JD) {
        const FD = performance.now(),
          kD = () => tD.current === DD;
        let sD = 0;
        for (const UD of function() {
            let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VD;
            const JD = [],
              FD = new Set;
            for (let kD = DD / 2; kD >= 1 && Number.isInteger(kD); kD /= 2)
              for (let sD = 0; sD < DD; sD += kD) FD.has(sD) || (FD.add(sD), JD.push(sD));
            for (let kD = 0; kD < DD; kD++) FD.has(kD) || JD.push(kD);
            return JD
          }()) {
          if (!kD()) break;
          DD.turnCamera(TD(UD));
          const FD = 0 === UD ? await HD(JD, kD) : await RD(JD);
          if (!kD()) {
            null !== FD && ND(FD);
            break
          }
          if (null !== FD) LD.current[UD] = FD, sD++, 0 === UD && yD("stills");
          else if (0 === UD) break
        }
        sD > 0 && console.info(`Lucky Skin Block's Before: ${sD} stills in ${Math.round(performance.now()-FD)} ms`)
      }

      function ED(DD) {
        var JD, FD;
        (null === (JD = nD.current) || void 0 === JD ? void 0 : JD.pointerId) === DD.pointerId && (nD.current = null, qD.current || (fD.current = mD(fD.current, LD.current), ID(), null === (FD = tD.current) || void 0 === FD || FD.turnCamera(fD.current)))
      }(0, xD.useEffect)((() => {
        "stills" === eD && ID()
      }), [eD, ID]), (0, xD.useEffect)((() => () => {
        for (const DD of LD.current) DD && ND(DD);
        LD.current = []
      }), []);
      const YD = dD,
        MD = YD ? {
          onPointerDown: DD => {
            null === nD.current && (DD.currentTarget.setPointerCapture(DD.pointerId), nD.current = {
              pointerId: DD.pointerId,
              startX: DD.clientX,
              startTurn: fD.current
            })
          },
          onPointerMove: DD => {
            const JD = nD.current;
            var FD;
            null !== JD && JD.pointerId === DD.pointerId && (fD.current = JD.startTurn - (DD.clientX - JD.startX) * bD, ID(), qD.current || null === (FD = tD.current) || void 0 === FD || FD.turnCamera(fD.current))
          },
          onPointerUp: ED,
          onPointerCancel: ED
        } : {};
      return (0, rD.jsxs)("div", {
        className: zD()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: YD
        }, uD),
        children: [(0, rD.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, rD.jsxs)(jD.e, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            ...MD,
            children: ["stills" === eD && (0, rD.jsx)("canvas", {
              ref: SD,
              className: "DailyDropRevealBeforeStill"
            }), "head" === eD && (0, rD.jsx)(vD, {
              cosmetics: JD
            }), null === eD && (0, rD.jsx)(ZD.g, {
              outfit: JD
            })]
          }), (0, rD.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: pD("dailyDrop:before")
          })]
        }), (0, rD.jsx)(cD.e, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, rD.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, rD.jsxs)(jD.e, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            children: [(0, rD.jsx)("div", {
              className: zD()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: hD
              }),
              children: (0, rD.jsx)(xD.Suspense, {
                fallback: null,
                children: (0, rD.jsx)(CD.b, {
                  ref: tD,
                  loadingCover: !1,
                  onReady: () => {
                    var DD, FD;
                    null === (DD = tD.current) || void 0 === DD || DD.resetCamera(), null === (FD = tD.current) || void 0 === FD || FD.setAllCosmetics(JD)
                  },
                  onDrawn: () => {
                    requestAnimationFrame((() => {
                      !async function() {
                        const DD = tD.current;
                        if (!DD) return;
                        const JD = DD.getDevTools();
                        try {
                          JD && await KD(DD, JD)
                        } catch (xD) {
                          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", xD)
                        } finally {
                          qD.current = !1
                        }
                        if (tD.current !== DD) return;
                        LD.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, UD.t)("daily_drop.before_head", "no_front_still"), yD("head")), null === nD.current && (fD.current = mD(fD.current, LD.current)), DD.turnCamera(fD.current), ID(), DD.updateCosmetic(FD, sD);
                        const kD = new Promise((DD => {
                          setTimeout(DD, gD)
                        }));
                        await Promise.race([DD.ensureReadyForCapture(FD), kD]).catch((DD => {
                          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", DD)
                        })), tD.current === DD && GD(!0)
                      }()
                    }))
                  }
                })
              })
            }), !hD && (0, rD.jsx)(ZD.g, {
              outfit: BD
            }), (0, rD.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...MD
            })]
          }), (0, rD.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: pD("dailyDrop:after")
          })]
        })]
      })
    }
    var lD = FD(38524),
      OD = FD(3180);
    const QD = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      XD = {
        opening: 900,
        shrinking: 700
      };

    function wD(DD) {
      let {
        drop: JD,
        onClose: FD
      } = DD;
      const {
        t: sD
      } = (0, kD.I)(), {
        userContext: dD
      } = (0, SD.b)(), {
        state: uD,
        view: pD
      } = (0, UD.x)(), [eD, yD] = (0, xD.useState)("closed"), [GD] = (0, xD.useState)((() => ({
        ...dD.getPlayerCosmetics()
      }))), [CD] = (0, xD.useState)((() => (0, UD.i)(JD, GD))), [ZD, VD] = (0, xD.useState)(!1), [bD, TD] = (0, xD.useState)(!1), [iD] = (0, xD.useState)((() => null === uD ? Promise.resolve(null) : (0, lD.h)(uD))), [mD, KD] = (0, xD.useState)(null), ED = (0, fD.b)(), {
        gameState: YD
      } = (0, nD.p)(["gameState"]);
      async function MD() {
        const DD = await iD;
        ED.current && (null === DD ? (FD(), (0, lD.m)(uD)) : ((0, OD.e)(), KD(DD), yD("remind")))
      }

      function ND(DD) {
        null !== mD && (0, lD.e)(mD, DD), FD()
      }(0, xD.useEffect)((() => {
        (0, UD.t)("daily_drop.reveal_step", eD)
      }), [eD]), (0, xD.useEffect)((() => {
        const DD = XD[eD];
        if (void 0 === DD) return;
        const JD = setTimeout((() => {
          yD(QD[eD])
        }), DD);
        return () => {
          clearTimeout(JD)
        }
      }), [eD]);
      const aD = sD(`dailyDrop:kind_${CD.BD}`),
        RD = uD && sD("dailyDrop:collected", {
          count: uD.collected.length,
          total: uD.total
        }),
        HD = "revealed" === eD || "shrinking" === eD,
        oD = "equip" !== eD && "remind" !== eD;
      return (0, rD.jsx)(qD.d, {
        className: "DailyDropRevealScreen",
        close: "remind" === eD ? () => {
          ND(!1)
        } : FD,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, rD.jsxs)(jD.e, {
          level: 3,
          size: "large",
          surface: "panel",
          className: zD()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === eD,
            DailyDropRevealShrinking: "shrinking" === eD,
            DailyDropRevealFiguresShown: "shrinking" === eD || "equip" === eD || "remind" === eD
          }),
          children: [(0, rD.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, rD.jsx)(PD, {
              className: "DailyDropRevealStageFigures",
              worn: GD,
              BD: CD.BD,
              LD: CD.LD,
              prompting: !oD
            }), ("closed" === eD || "opening" === eD) && (0, rD.jsx)(hD.b, {
              className: "DailyDropRevealBlock",
              open: "opening" === eD
            }), HD && (0, rD.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, rD.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,BD.m)(CD.BD,CD.LD).previewTex}.png`,
                alt: aD,
                draggable: !1
              })
            })]
          }), oD && (0, rD.jsxs)(rD.Fragment, {
            children: [(0, rD.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, rD.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: HD ? aD : sD("dailyDrop:name")
              }), "closed" === eD && (0, rD.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: sD("dailyDrop:tapToOpen")
              }), "revealed" === eD && (0, rD.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: sD("dailyDrop:tapToContinue")
              })]
            }), (0, rD.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": sD("closed" === eD ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                yD(QD[eD])
              }
            })]
          }), "equip" === eD && (0, rD.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, rD.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: aD
            }), (0, rD.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: sD("dailyDrop:equipQuestion")
            }), (0, rD.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, rD.jsx)(tD.h, {
                className: "DailyDropRevealButton",
                disabled: ZD,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, UD.t)("daily_drop.not_now", JD), MD()
                },
                children: sD("dailyDrop:notNow")
              }), (0, rD.jsx)(tD.h, {
                className: "DailyDropRevealButton",
                loading: ZD,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, UD.t)("daily_drop.equip", JD), VD(!0), TD(!1);
                    try {
                      await (0, UD.g)(dD, CD.BD, CD.LD)
                    } catch (DD) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", DD), VD(!1), void TD(!0)
                    }
                    await MD()
                  }()
                },
                children: sD("dailyDrop:equip")
              })]
            }), bD && (0, rD.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: sD("dailyDrop:equipFailed")
            }), !(0, nD.i)(YD) && (0, rD.jsxs)(ID.c, {
              disabled: ZD,
              onClick: () => {
                (0, UD.t)("daily_drop.customise", JD), (0, LD.c)(CD.BD), FD()
              },
              children: [sD("dailyDrop:customise"), " ", (0, rD.jsx)(cD.e, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), RD && (0, rD.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [RD, "waiting" === (null === pD || void 0 === pD ? void 0 : pD.kind) && ` \xb7 ${sD("dailyDrop:nextInInline",{count:pD.hours})}`]
            })]
          }), "remind" === eD && (0, rD.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, rD.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: sD("dailyDrop:remindTitle")
            }), (0, rD.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: sD("dailyDrop:remindSubtitle")
            }), (0, rD.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, rD.jsx)(tD.h, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  ND(!1)
                },
                children: sD("dailyDrop:remindNo")
              }), (0, rD.jsx)(tD.q, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  ND(!0)
                },
                children: sD("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }
    var WD = FD(38891),
      AD = FD(38275);

    function DJ(DD, JD) {
      const {
        t: FD
      } = (0, kD.I)(), sD = function(DD, JD) {
        const {
          state: FD,
          view: kD
        } = (0, UD.x)(), [sD, pD] = (0, xD.useState)(!1), [zD, jD] = (0, xD.useState)(!1), [tD, eD] = (0, xD.useState)(null), yD = (0, xD.useRef)(null), hD = (0, xD.useRef)(!1), rD = JD && "ready" === (null === kD || void 0 === kD ? void 0 : kD.kind);
        (0, xD.useEffect)((() => {
          DD ? rD && !hD.current && (hD.current = !0, (0, UD.t)("daily_drop.shown", "tile")) : hD.current = !1
        }), [DD, rD]), (0, xD.useEffect)((() => {
          DD || (SD(), jD(!1))
        }), [DD]);
        const GD = DD && null === tD && !(0, UD.p)(kD);
        (0, xD.useEffect)((() => {
          GD && uD.d.openPage(dD.n.CUSTOMISATION)
        }), [GD]);
        const BD = (0, xD.useRef)(!1),
          LD = (0, xD.useRef)(DD);

        function SD() {
          null !== yD.current && (yD.current = null, eD(null))
        }
        return LD.current = DD, {
          state: FD,
          view: kD,
          claiming: sD,
          claimFailed: zD,
          reveal: tD,
          open: async function() {
            if (!BD.current) {
              BD.current = !0, pD(!0), jD(!1);
              try {
                const {
                  state: DD,
                  drop: JD
                } = await (0, UD.e)();
                if (null === DD || null === JD) return;
                if (!LD.current) return;
                (0, UD.t)("daily_drop.open", JD), yD.current = {
                  state: DD,
                  drop: JD
                }, eD(yD.current)
              } catch (DD) {
                console.error("Failed to claim the Lucky Skin Block", DD), LD.current && jD(!0)
              } finally {
                BD.current = !1, pD(!1)
              }
            }
          },
          closeReveal: SD
        }
      }(DD, JD);
      return {
        shown: (0, UD.p)(sD.view) || null !== sD.reveal,
        tile: sD.state && sD.view && (0, rD.jsx)(GD, {
          state: sD.state,
          view: sD.view,
          claiming: sD.claiming,
          onOpen: sD.open
        }),
        claimFailed: sD.claimFailed && (0, rD.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: FD("dailyDrop:claimFailed")
        }),
        reveal: sD.reveal && (0, rD.jsx)(wD, {
          drop: sD.reveal.drop,
          onClose: sD.closeReveal
        })
      }
    }

    function JJ(DD) {
      let {
        show: JD
      } = DD;
      const FD = DJ(JD, JD);
      return (0, sD.A)(JD && FD.shown, (0, sD.C)(), (DD => {
        (0, UD.t)("daily_drop.store_only_open", DD)
      })), JD && FD.shown ? (0, rD.jsx)(AD.e, {
        className: "Store",
        children: (0, rD.jsxs)("div", {
          className: "StoreScroller StoreDailyDropOnly",
          children: [FD.claimFailed, FD.tile && (0, rD.jsxs)("div", {
            className: "StoreDailyDropOnlyTile",
            children: [FD.tile, (0, rD.jsx)(WD.e, {})]
          }), FD.reveal]
        })
      }) : null
    }
  },
  38524: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => yD,
      h: () => eD,
      i: () => GD,
      m: () => BD
    });
    var kD = FD(18),
      sD = FD(3180),
      UD = FD(3193),
      xD = FD(2114),
      dD = FD(3202),
      uD = FD(27),
      pD = FD(1393),
      zD = FD(4398);
    const jD = "dailyDropReminderAsked_";
    async function tD() {
      const DD = await pD.userContextManager.getCurrentUserContext();
      return jD + DD.whamm
    }

    function eD(DD) {
      return async function(DD) {
        if (DD.remindersOn || (0, kD.i)(kD.e.get("gameState"))) return null;
        const JD = await tD();
        if (null !== uD.h.getItem(JD)) return null;
        const [FD, xD] = await Promise.all([(0, UD.f)().catch((DD => (console.error("Couldn't tell whether this device can take push notifications:", DD), null))), hD()]);
        if (null === FD && !xD) return null;
        if (null !== FD && ((0, sD.c)() || (0, UD.j)())) return null;
        return {
          askedKey: JD,
          requester: FD
        }
      }(DD).catch((DD => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", DD), null)))
    }

    function yD(DD, JD) {
      uD.h.setItem(DD.askedKey, !0), (0, UD.l)(), (0, zD.t)("daily_drop.remind", JD ? "yes" : "no"), JD && rD(DD.requester)
    }

    function hD() {
      return (0, dD.c)().then((DD => DD.app + DD.browser + DD.msnPlay > 0), (DD => (console.error("Couldn't tell where push notifications reach this account:", DD), !0)))
    }
    async function rD(DD) {
      const JD = (0, zD.v)({
          remindersOn: !0
        }),
        FD = null === DD ? Promise.resolve() : DD(),
        [kD, sD] = await Promise.allSettled([JD, FD]);
      "rejected" === kD.status && console.error("Failed to turn on Lucky Skin Block reminders:", kD.reason), "rejected" === sD.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", sD.reason), "rejected" !== kD.status && "rejected" !== sD.status || xD.h.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }

    function GD() {
      tD().then((DD => {
        uD.h.setItem(DD, !0)
      }), (DD => {
        console.error("Failed to keep the Lucky Skin Block reminders choice:", DD)
      }))
    }
    async function BD(DD) {
      let JD = null;
      try {
        const FD = await tD();
        null === DD || DD.remindersOn || null !== uD.h.getItem(FD) || (JD = FD)
      } catch (kD) {
        console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", kD)
      }
      if (null === JD) return void await (0, sD.j)("dailyDrop");
      const FD = JD;
      await (0, sD.j)("dailyDrop", {
        copy: {
          title: "mobilePushNotifications:optInTitle",
          subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
        },
        onAllow: () => {
          uD.h.setItem(FD, !0), rD(null)
        }
      })
    }
  },
  38683: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => GD,
      e: () => eD
    });
    var kD = FD(66),
      sD = FD(105),
      UD = FD(5864),
      xD = FD(1447),
      dD = FD(1788),
      uD = FD(1530),
      pD = FD(1862),
      zD = FD(38681),
      jD = FD(1349);
    const tD = 1024;

    function eD() {
      return !(0, sD.isMobileApp)()
    }
    const yD = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function hD(DD) {
      var JD;
      const FD = null === (JD = /\.([a-z0-9]+)$/i.exec(DD.name)) || void 0 === JD ? void 0 : JD[1].toLowerCase(),
        kD = "" === DD.type && void 0 !== FD ? yD[FD] : void 0;
      return void 0 === kD ? DD : new File([DD], DD.name, {
        type: kD,
        lastModified: DD.lastModified
      })
    }

    function rD(DD, JD) {
      return DD.contentTypes.some((DD => DD === JD))
    }

    function GD(DD) {
      let {
        files: JD,
        onChange: FD,
        limits: sD,
        disabled: eD
      } = DD;
      const {
        t: yD
      } = (0, xD.I)(), GD = (0, kD.useRef)(null), [BD, LD] = (0, kD.useState)(null), SD = (0, zD.k)(sD);
      return (0, jD.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, jD.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, jD.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [(0, zD.t)(sD) && yD("feedback:attachHintClips", SD), !(0, zD.t)(sD) && yD("feedback:attachHintImages", SD)]
          }), (0, jD.jsx)("input", {
            ref: GD,
            type: "file",
            accept: sD.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: DD => {
              var kD;
              const UD = Array.from(null !== (kD = DD.target.files) && void 0 !== kD ? kD : []);
              DD.target.value = "";
              const xD = function(DD, JD, FD) {
                const kD = [...DD];
                let sD = null;
                for (const UD of JD.map(hD)) {
                  let DD = null;
                  rD(FD, UD.type) ? 0 === UD.size ? DD = "invalid" : UD.size > FD.maxFileBytes ? DD = "attachmentTooLarge" : kD.length >= FD.maxFiles && (DD = "tooManyAttachments") : DD = "attachmentTypeNotAllowed", null === DD ? kD.push(UD) : sD ??= DD
                }
                return {
                  files: kD,
                  refusal: sD
                }
              }(JD, UD, sD);
              LD(xD.refusal), FD(xD.files)
            }
          }), (0, jD.jsx)(pD.h, {
            className: "PlayerFeedbackAttachButton",
            disabled: eD || JD.length >= sD.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, UD.e)(GD.current)
            },
            children: yD("feedback:attach")
          })]
        }), JD.length > 0 && (0, jD.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: JD.map(((DD, kD) => {
            return (0, jD.jsxs)(uD.e, {
              level: 2,
              surface: "card",
              as: "li",
              className: "PlayerFeedbackFile",
              children: [(0, jD.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: DD.name
              }), (0, jD.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (sD = DD.size, sD >= zD.b ? `${(sD/zD.b).toFixed(1)} MB` : `${Math.max(1,Math.round(sD/tD))} KB`)
              }), (0, jD.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": yD("feedback:removeFile", {
                  name: DD.name
                }),
                onClick: () => {
                  LD(null), FD(JD.filter(((DD, JD) => JD !== kD)))
                },
                children: (0, jD.jsx)(dD.e, {
                  name: "xmark"
                })
              })]
            }, `${kD}:${DD.name}`);
            var sD
          }))
        }), null !== BD && (0, jD.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: yD((0, zD.l)(BD, sD), SD)
        })]
      })
    }
  },
  38678: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => yD,
      e: () => hD,
      f: () => jD,
      j: () => eD,
      m: () => tD
    });
    var kD = FD(1393);
    const sD = "guest",
      UD = {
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
    let xD = UD,
      dD = null,
      uD = 0;

    function pD() {
      var DD;
      const JD = kD.userContextManager.peekCurrentUserContextOwner();
      return null === JD ? null : null !== (DD = JD.signedInAccountId()) && void 0 !== DD ? DD : sD
    }

    function zD(DD, JD) {
      return DD.kind === JD.kind && DD.categories.bug === JD.categories.bug && DD.categories.feedback === JD.categories.feedback && DD.severities.bug === JD.severities.bug && DD.severities.feedback === JD.severities.feedback && DD.text === JD.text && DD.game === JD.game
    }

    function jD() {
      const DD = pD();
      return null !== DD && null !== dD && DD !== dD && rD(), {
        opened: xD,
        owner: null !== DD && void 0 !== DD ? DD : dD,
        confirmedSends: uD
      }
    }

    function tD(DD, JD) {
      xD = function(DD) {
        let {
          categories: JD,
          text: FD,
          game: kD
        } = DD;
        return null === JD.bug && null === JD.feedback && "" === FD && "" === kD
      }(DD) ? UD : DD, dD = null !== JD && void 0 !== JD ? JD : pD()
    }

    function eD(DD, JD) {
      JD.confirmedSends !== uD && zD(DD, JD.opened) || tD(DD, JD.owner)
    }

    function yD(DD) {
      uD++, zD(xD, DD) && rD()
    }

    function hD(DD) {
      const JD = pD();
      return zD(xD, DD) && (null === JD || null === dD || JD === dD)
    }

    function rD() {
      xD = UD, dD = null
    }
  },
  38681: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => zD,
      d: () => sD,
      e: () => uD,
      g: () => UD,
      j: () => kD,
      k: () => tD,
      l: () => yD,
      m: () => pD,
      q: () => dD,
      r: () => xD,
      t: () => jD
    });
    const kD = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      sD = {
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
      UD = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      xD = {
        bug: "feedback:howBad",
        feedback: "feedback:howImportant"
      },
      dD = {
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
      uD = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      pD = {
        bug: "feedback:sent",
        feedback: "feedback:sentFeedback"
      },
      zD = 1048576;

    function jD(DD) {
      return DD.contentTypes.some((DD => DD.startsWith("video/")))
    }

    function tD(DD) {
      return {
        min: String(DD.minTextLength),
        max: String(DD.maxFiles),
        size: String(Math.floor(DD.maxFileBytes / zD))
      }
    }
    const eD = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function yD(DD, JD) {
      return "attachmentTypeNotAllowed" !== DD || jD(JD) ? eD[DD] : "feedback:fileTypeImages"
    }
  },
  38685: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => dD
    });
    var kD = FD(414),
      sD = FD(1324),
      UD = FD(105),
      xD = FD(2114);

    function dD(DD) {
      "inGame" === DD ? (sD.d.openPage(kD.n.LOBBY_LEADERBOARD), xD.h.showMessage({
        translationKey: "feedback:reportPlayerInGame"
      })) : UD.featureFlags.useSocialFeatures ? (sD.d.openPage(kD.n.SOCIAL), xD.h.showMessage({
        translationKey: "feedback:reportPlayerOutOfGame"
      })) : xD.h.showMessage({
        translationKey: "general:reportFromGame"
      })
    }
  },
  38246: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => UD
    });
    var kD = FD(66),
      sD = FD(38249);

    function UD() {
      const [DD, JD] = (0, kD.useState)(sD.x);
      return (0, kD.useEffect)((() => {
        const DD = () => {
          JD((0, sD.x)())
        };
        return DD(), (0, sD.e)(DD)
      }), []), DD
    }
  },
  38898: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => SD
    });
    var kD = FD(66),
      sD = FD(2053),
      UD = FD(18),
      xD = FD(1334),
      dD = FD(1447),
      uD = FD(1748),
      pD = FD(1788),
      zD = FD(5226),
      jD = FD(1862),
      tD = FD(6565),
      eD = FD(1558),
      yD = FD(2342),
      hD = FD(5078),
      rD = FD(5060),
      GD = FD(5069),
      BD = FD(1349);

    function LD(DD) {
      let {
        close: JD
      } = DD;
      const {
        t: FD
      } = (0, dD.I)(), [UD, xD] = (0, kD.useState)(!1), uD = (yD = window.location.origin, rD = FD("giftCard:heading"), {
        link: `${yD}${sD.f}`,
        text: rD
      });
      var yD, rD;
      return (0, BD.jsxs)("div", {
        className: "GiftCardExitPrompt",
        children: [(0, BD.jsx)(eD.c, {
          children: FD("giftCardExitPrompt:title")
        }), (0, BD.jsx)("div", {
          className: "GiftCardExitPromptText",
          children: FD("giftCardExitPrompt:text")
        }), (0, BD.jsxs)("div", {
          className: "GiftCardExitPromptActions",
          children: [(0, BD.jsxs)(jD.q, {
            className: "GiftCardExitPromptView",
            padDefaultFocus: !0,
            onClick: () => {
              (0, GD.b)(), JD()
            },
            children: [FD("giftCardExitPrompt:view"), " ", (0, BD.jsx)(pD.e, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, BD.jsx)(zD.e, {
            getLink: () => uD.link,
            shareText: uD.text,
            label: DD => DD ? (0, BD.jsxs)(BD.Fragment, {
              children: [(0, BD.jsx)(pD.e, {
                name: "up-from-bracket"
              }), " ", FD("giftCardExitPrompt:share")]
            }) : (0, BD.jsxs)(BD.Fragment, {
              children: [(0, BD.jsx)(pD.e, {
                name: "copy"
              }), " ", FD("giftCardExitPrompt:copyLink")]
            })
          })]
        }), (0, BD.jsxs)("label", {
          className: "GiftCardExitPromptNever SmallTextLight",
          children: [(0, BD.jsx)(tD.d, {
            checked: UD,
            onChange: DD => {
              var JD;
              JD = DD.target.checked, xD(JD), (0, hD.o)(JD)
            }
          }), FD("giftCardExitPrompt:neverAgain")]
        }), (0, BD.jsx)(jD.S, {
          className: "GiftCardExitPromptCancel",
          onClick: JD,
          children: FD("general:cancel")
        })]
      })
    }

    function SD(DD) {
      const JD = (0, rD.n)(),
        FD = (0, kD.useRef)(null);
      (0, kD.useEffect)((() => {
        var kD, sD;
        if (DD) return void(FD.current = (0, hD.g)());
        const dD = FD.current;
        if (null === dD) return;
        FD.current = null;
        const pD = (0, hD.s)(Date.now());
        (0, hD.e)({
          giftCardsInStore: JD,
          menuClosed: "pause" === (null !== (kD = null === (sD = (0, xD.F)(UD.e.get("menuStack"))) || void 0 === sD ? void 0 : sD.kind) && void 0 !== kD ? kD : "pause"),
          inGame: (0, UD.i)(UD.e.get("gameState")),
          idleVisit: (0, hD.u)(dD) && "giftCardRedeem" !== (0, yD.h)(),
          ...(0, hD.m)(),
          today: pD
        }) && ((0, hD.r)(pD), uD.NotificationProvider.showCustomPopup({
          body: DD => (0, BD.jsx)(LD, {
            close: DD
          }),
          disableExitButton: !0,
          unlockPointerKey: "GiftCardExitPrompt"
        }))
      }), [DD])
    }
  },
  38404: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => uD
    });
    var kD = FD(1447),
      sD = FD(2983),
      UD = FD(38413),
      xD = FD(38417),
      dD = FD(1349);

    function uD() {
      const {
        t: DD
      } = (0, kD.I)();
      return (0, UD.f)() ? (0, dD.jsxs)("div", {
        className: "SettingBox",
        children: [(0, dD.jsx)("div", {
          className: "AccountSettingsLabel",
          children: DD("giftCardRedeem:settingsLabel")
        }), (0, dD.jsx)(sD.c, {
          onClick: xD.b,
          children: DD("giftCardRedeem:link")
        })]
      }) : null
    }
  },
  38417: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => dD
    });
    var kD = FD(1748),
      sD = FD(2342),
      UD = FD(38424),
      xD = FD(1349);

    function dD() {
      kD.NotificationProvider.showCustomPopup({
        body: DD => (0, xD.jsx)(UD.c, {
          initialCode: null,
          onSpend: () => {
            DD(), (0, sD.m)({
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
  38907: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => jD
    });
    var kD = FD(66),
      sD = FD(1447),
      UD = FD(4841),
      xD = FD(1530),
      dD = FD(4444),
      uD = FD(38910),
      pD = FD(38925),
      zD = FD(1349);

    function jD(DD) {
      let {
        view: JD,
        highlight: FD,
        scrollSignal: jD,
        onScrolledIntoView: tD
      } = DD;
      const {
        t: eD
      } = (0, sD.I)(), {
        purchaseUnderWay: yD,
        notice: hD,
        needsLogin: rD,
        buyPack: GD
      } = (0, pD.i)("banner");
      (0, dD.T)(JD.arm, "banner");
      const BD = (0, kD.useRef)(null);
      return (0, kD.useEffect)((() => {
        var DD;
        jD > 0 && (null === (DD = BD.current) || void 0 === DD || DD.scrollIntoView({
          block: "nearest"
        }), tD())
      }), [jD]), (0, zD.jsxs)(xD.e, {
        level: 3,
        size: "medium",
        ref: BD,
        className: "NewPlayerDealBanner",
        children: [(0, zD.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, zD.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: eD("newPlayerDeal:title")
          }), (0, zD.jsx)(uD.b, {
            endsAt: JD.endsAt
          })]
        }), (0, zD.jsx)(uD.c, {
          view: JD,
          needsLogin: rD,
          busy: yD,
          highlight: FD,
          onBuy: DD => {
            GD(JD, DD)
          }
        }), (0, zD.jsx)(UD.g, {
          notice: hD,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        })]
      })
    }
  },
  38910: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => hD,
      c: () => GD
    });
    FD(38919);
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(1447),
      dD = FD(1530),
      uD = FD(1862),
      pD = FD(4467),
      zD = FD(1788),
      jD = FD(2449),
      tD = FD(4814),
      eD = FD(2349),
      yD = FD(1349);

    function hD(DD) {
      let {
        endsAt: JD,
        className: FD,
        children: kD
      } = DD;
      return (0, yD.jsxs)(dD.e, {
        level: 2,
        as: "span",
        className: UD()("NewPlayerDealClock", FD),
        children: [(0, yD.jsx)(zD.e, {
          name: "hourglass"
        }), (0, yD.jsx)(pD.e, {
          toTime: JD
        }), kD]
      })
    }

    function rD(DD) {
      let {
        offered: JD,
        needsLogin: FD,
        busy: kD,
        highlight: sD,
        lit: pD,
        onBuy: zD
      } = DD;
      const {
        t: hD
      } = (0, xD.I)(), {
        pack: rD
      } = JD, GD = (0, tD.d)(JD.package), BD = hD("newPlayerDeal:split", {
        usual: rD.usualGems.toLocaleString(),
        bonus: (rD.gems - rD.usualGems).toLocaleString()
      });
      return (0, yD.jsxs)(dD.e, {
        level: 2,
        className: UD()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: sD
        }),
        children: [(0, yD.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [pD && (0, yD.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, yD.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, yD.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, yD.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, yD.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, yD.jsx)("img", {
            src: eD.e[JD.tier],
            alt: "",
            draggable: !1
          }), (0, yD.jsx)(dD.e, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: hD("newPlayerDeal:tag")
          })]
        }), (0, yD.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, yD.jsx)(jD.d, {
            className: "NewPlayerDealPackAmount",
            amount: rD.gems
          }), pD && (0, yD.jsx)(dD.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: BD
          }), !pD && (0, yD.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: BD
          })]
        }), (0, yD.jsx)(uD.q, {
          className: "NewPlayerDealBuy",
          loading: kD,
          onClick: zD,
          ariaLabel: hD("newPlayerDeal:buyLabel", {
            amount: rD.gems.toLocaleString(),
            price: GD
          }),
          children: hD(FD ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: GD
          })
        })]
      })
    }

    function GD(DD) {
      let {
        view: JD,
        needsLogin: FD,
        busy: sD,
        highlight: uD,
        lit: pD = !1,
        limitBelow: zD = !0,
        onBuy: jD
      } = DD;
      const {
        t: tD
      } = (0, xD.I)();
      return (0, yD.jsxs)("div", {
        className: UD()("NewPlayerDealPacks", JD.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [JD.packs.map(((DD, JD) => (0, yD.jsxs)(kD.Fragment, {
          children: [JD > 0 && (0, yD.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, yD.jsx)("i", {})
          }), (0, yD.jsx)(rD, {
            offered: DD,
            needsLogin: FD,
            busy: sD,
            highlight: uD === DD.pack.packageId,
            lit: pD,
            onBuy: () => {
              jD(DD)
            }
          })]
        }, DD.pack.packageId))), zD && (0, yD.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, yD.jsx)(dD.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: tD("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  38931: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => tD
    });
    FD(38919);
    var kD = FD(1447),
      sD = FD(1748),
      UD = FD(2326),
      xD = FD(1862),
      dD = FD(2449),
      uD = FD(4447),
      pD = FD(1349);

    function zD(DD) {
      let {
        wallet: JD,
        close: FD
      } = DD;
      const {
        t: sD
      } = (0, kD.I)();
      return (0, pD.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, pD.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, pD.jsx)("span", {
            children: sD("newPlayerDeal:giftable")
          }), (0, pD.jsx)(dD.d, {
            amount: (0, UD.getGiftableBalance)(JD)
          }), (0, pD.jsx)("span", {
            children: sD("newPlayerDeal:ungiftable")
          }), (0, pD.jsx)(dD.d, {
            amount: JD.ungiftable
          })]
        }), (0, pD.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: sD("newPlayerDeal:ungiftableWhy")
        }), (0, pD.jsx)(xD.q, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: FD,
          children: sD("general:ok")
        })]
      })
    }

    function jD(DD) {
      sD.NotificationProvider.showCustomPopup({
        body: JD => (0, pD.jsx)(zD, {
          wallet: DD,
          close: JD
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    async function tD(DD) {
      var JD;
      if ("gift" === (null === (JD = (0, uD.j)()) || void 0 === JD ? void 0 : JD.show)) return void jD(uD.c);
      const FD = await (0, UD.getPremiumCurrencyWallet)();
      null !== FD && FD.ungiftable > 0 && DD() && jD(FD)
    }
  },
  38925: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => qD,
      i: () => cD
    });
    FD(38919);
    var kD = FD(4514),
      sD = FD(1902),
      UD = FD(4509),
      xD = FD(4549),
      dD = FD(4578),
      uD = FD(4532),
      pD = FD(1447),
      zD = FD(1748),
      jD = FD(1385),
      tD = FD(1862),
      eD = FD(1788),
      yD = FD(2449),
      hD = FD(2326),
      rD = FD(4563),
      GD = FD(4444),
      BD = FD(4447),
      LD = FD(4454),
      SD = FD(1349);
    const fD = new dD.d(uD.getBillingClient, uD.addPurchaseRecordListener);

    function nD(DD, JD) {
      return (null === DD || !(0, GD.q)(DD)) && ((0, sD.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${JD.pack.packageId}`
      }), null !== DD && (0, GD.u)(DD), (0, rD.t)() || qD(JD.pack.gems), !0)
    }

    function qD(DD) {
      zD.NotificationProvider.showCustomPopup({
        body: JD => (0, SD.jsx)(ID, {
          gems: DD,
          close: JD
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function ID(DD) {
      let {
        gems: JD,
        close: FD
      } = DD;
      const {
        t: kD
      } = (0, pD.I)();
      return (0, SD.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, SD.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, SD.jsx)(eD.e, {
            name: "circle-check"
          }), (0, SD.jsx)(yD.d, {
            amount: JD
          }), (0, SD.jsx)("span", {
            children: kD("newPlayerDeal:added")
          })]
        }), (0, SD.jsx)(tD.q, {
          className: "NewPlayerDealAddedOk",
          onClick: FD,
          children: kD("general:ok")
        })]
      })
    }

    function cD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: FD
      } = (0, jD.b)(), sD = (DD, FD) => {
        JD(), (0, UD.c)(DD, FD, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: dD,
        notice: pD,
        buy: zD
      } = (0, xD.o)(sD), tD = (0, uD.usePageBillingEligible)(FD), eD = (0, BD.j)(), yD = null === eD ? !tD : eD.guest && !FD.isLoggedIn();
      return {
        purchaseUnderWay: dD,
        notice: pD,
        needsLogin: yD,
        buyPack: function(JD, UD) {
          (0, GD.B)("new_player_deal.buy", (0, LD.b)(JD.arm, DD, UD.pack.packageId)), null === eD ? zD(function(DD) {
            return {
              sku: DD.pack.packageId,
              tier: DD.tier,
              amount: DD.pack.gems,
              bonusPercent: 0,
              package: DD.package
            }
          }(UD), null, "newPlayerDeal", {
            followPending: !1
          }).then((DD => {
            ! function(DD, JD, FD) {
              const sD = (0, GD.e)(JD);
              switch (DD.kind) {
                case "completed":
                  nD(sD, FD);
                  break;
                case "pending":
                case "blocked":
                  fD.followForPage(DD.intentId, (() => {
                    hD.premiumCurrencyWalletStore.refresh(), nD(sD, FD)
                  }));
                  break;
                case "unknownPackage":
                  (0, GD.J)(JD, null);
                  break;
                case "failed":
                  DD.errorKey === kD.f.newPlayerDealUnavailable && (0, GD.J)(JD, null)
              }
            }(DD, FD, UD)
          })) : yD ? sD(UD.pack.packageId, null) : nD((0, GD.e)(FD), UD) && (0, rD.t)() && (0, rD.D)({
            amount: UD.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: UD.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  38991: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => PD
    });
    FD(38993);
    var kD = FD(1447),
      sD = FD(6867),
      UD = FD(1875),
      xD = FD(1385),
      dD = FD(1319),
      uD = FD.n(dD),
      pD = FD(1530),
      zD = FD(1788),
      jD = FD(1761),
      tD = FD(1978),
      eD = FD(4801);

    function yD(DD, JD) {
      return null === DD ? {
        name: JD("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : hD(DD)
    }

    function hD(DD) {
      var JD;
      return {
        name: null !== (JD = tD.e[DD].displayName) && void 0 !== JD ? JD : DD,
        previewUrl: (0, eD.e)(DD)
      }
    }
    var rD = FD(66),
      GD = FD(4915),
      BD = FD(1558),
      LD = FD(2449),
      SD = FD(4780),
      fD = FD(2227),
      nD = FD(2342),
      qD = FD(1862),
      ID = FD(1349);

    function cD(DD) {
      let {
        className: JD,
        onBeforeOpen: FD
      } = DD;
      const {
        t: sD
      } = (0, kD.I)();
      return (0, fD.usePurchasesAllowed)() ? (0, ID.jsxs)(qD.q, {
        className: JD,
        onClick: () => {
          null === FD || void 0 === FD || FD(), (0, nD.m)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, ID.jsx)(zD.e, {
          name: "gift"
        }), " ", sD("store:sendGift")]
      }) : null
    }
    var CD = FD(38955);

    function ZD(DD, JD, FD) {
      let kD = null;
      return null !== FD && (kD = FD.unlocked[JD] ? 0 : DD.superGems - FD.superGems), {
        pack: DD.pack,
        earnedBy: (0, ID.jsx)(LD.d, {
          amount: DD.superGems
        }),
        toGo: kD
      }
    }

    function VD(DD, JD) {
      (0, CD.l)((0, ID.jsx)(bD, {
        prize: DD,
        accruing: JD
      }))
    }

    function bD(DD) {
      let {
        prize: {
          pack: JD,
          earnedBy: FD,
          toGo: sD,
          topPlaces: UD
        },
        accruing: xD
      } = DD;
      const {
        t: dD
      } = (0, kD.I)(), pD = yD(JD, dD), jD = (0, rD.useMemo)((() => null === JD ? null : (0, GD.i)(JD)), [JD]), eD = function(DD, JD, FD) {
        if (null === JD) return null;
        if (0 === JD) return DD("seasonPass:giftingUnlocked");
        return FD ? DD("seasonPass:giftingPreviewLocked", {
          superGems: JD.toLocaleString()
        }) : DD("seasonPass:seasonOver")
      }(dD, sD, xD);
      return (0, ID.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, ID.jsx)(BD.c, {
          children: pD.name
        }), (0, ID.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, ID.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: FD
          }), (0, ID.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, ID.jsx)(zD.e, {
              name: "gift"
            }), dD("seasonPass:giftingTab")]
          })]
        }), (0, ID.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== jD && (0, ID.jsx)(CD.e, {
            outfit: jD
          }), null === jD && (0, ID.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, ID.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== pD.previewUrl && (0, ID.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: pD.previewUrl,
                alt: "",
                draggable: !1
              }), null === pD.previewUrl && (0, ID.jsx)(zD.e, {
                name: "crown"
              })]
            })
          })]
        }), null === JD && (0, ID.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: dD("seasonPass:giftingUltraCharacterText")
        }), null !== JD && void 0 !== UD && (0, ID.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, ID.jsx)(SD.e, {
            tier: tD.e[JD].tier
          }), dD("seasonPass:giftingTopPrizeText", {
            places: UD
          })]
        }), null !== eD && (0, ID.jsxs)("div", {
          className: uD()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === sD
          }),
          children: [(0, ID.jsx)(zD.e, {
            name: 0 === sD ? "check" : "lock"
          }), eD]
        }), 0 !== sD && xD && (0, ID.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, ID.jsx)(cD, {
            onBeforeOpen: CD.h
          })
        })]
      })
    }
    var TD = FD(5112);

    function iD(DD) {
      let {
        config: JD,
        own: FD,
        accruing: sD
      } = DD;
      const {
        t: UD
      } = (0, kD.I)(), xD = (0, fD.usePurchasesAllowed)(), dD = (0, TD.i)(sD && xD);
      return (0, ID.jsxs)(pD.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "aside",
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, ID.jsxs)("div", {
          children: [(0, ID.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, ID.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: UD("seasonPass:giftingExplainerTitle")
            }), (0, ID.jsx)(jD.c, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, ID.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, ID.jsx)("li", {
                  children: UD("seasonPass:giftingUltraCharacterText")
                }), (0, ID.jsx)("li", {
                  children: UD("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, ID.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: UD("seasonPass:giftingExplainerText")
          })]
        }), (0, ID.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [JD.tiers.map(((DD, JD) => (0, ID.jsx)(mD, {
            prize: ZD(DD, JD, FD),
            accruing: sD
          }, DD.pack))), (0, ID.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), JD.topPacks.map(((DD, JD) => {
            let {
              pack: kD,
              places: xD
            } = DD;
            return (0, ID.jsx)(mD, {
              prize: {
                pack: kD,
                earnedBy: UD("seasonPass:giftingTopPlaces", {
                  places: xD
                }),
                toGo: null !== FD && void 0 !== FD && FD.topPacksOwned[JD] ? 0 : null,
                topPlaces: xD
              },
              accruing: sD
            }, kD)
          })), (0, ID.jsx)(mD, {
            prize: {
              pack: null,
              earnedBy: UD("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: sD
          })]
        }), sD && (0, ID.jsx)(cD, {
          className: "SeasonGiftingExplainerCta"
        }), dD && (0, ID.jsx)(TD.e, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function mD(DD) {
      let {
        prize: JD,
        accruing: FD
      } = DD;
      const {
        t: sD
      } = (0, kD.I)(), UD = yD(JD.pack, sD);
      return (0, ID.jsxs)("button", {
        type: "button",
        className: uD()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === JD.pack
        }),
        onClick: () => {
          VD(JD, FD)
        },
        children: [(0, ID.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== UD.previewUrl && (0, ID.jsx)("img", {
            src: UD.previewUrl,
            alt: "",
            draggable: !1
          }), null === UD.previewUrl && (0, ID.jsx)(zD.e, {
            name: "crown"
          })]
        }), (0, ID.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: UD.name
        }), (0, ID.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: JD.earnedBy
        })]
      })
    }
    FD(39001);
    var KD = FD(6870),
      ED = FD(4949),
      YD = FD(4724);

    function MD(DD) {
      var JD, FD;
      let {
        leaderboard: UD,
        config: dD,
        accruing: jD
      } = DD;
      const {
        t: tD
      } = (0, kD.I)(), yD = (0, sD.h)(UD), hD = (0, eD.e)((0, KD.e)(dD).pack), {
        userContext: rD
      } = (0, xD.b)(), GD = (0, KD.h)(dD.tiers, UD.own.superGems, rD.playerHasRank("developer"), !0 === UD.totalsForAll) ? UD.own.superGems : null, BD = dD.tiers.length, LD = void 0 !== UD.around && UD.around.length > 0 ? UD.around : null, SD = null !== LD && LD[0].rank > (null !== (JD = null === (FD = UD.entries.at(-1)) || void 0 === FD ? void 0 : FD.rank) && void 0 !== JD ? JD : 0) + 1;
      return (0, ID.jsxs)(pD.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, ID.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: tD("seasonPass:giftingLeaderboard")
        }), 0 === UD.entries.length && (0, ID.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: tD("seasonPass:giftingEmpty")
        }), UD.entries.length > 0 && (0, ID.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: UD.entries.map((DD => (0, ID.jsx)(ND, {
            entry: DD,
            totalsForAll: !0 === UD.totalsForAll,
            config: dD,
            accruing: jD,
            topPackUrl: hD,
            lastTier: BD
          }, DD.player.name)))
        }), null !== LD && (0, ID.jsxs)("div", {
          className: uD()("SeasonGiftingAround", {
            SeasonGiftingAroundPinned: !0 === UD.totalsForAll
          }),
          children: [SD && (0, ID.jsx)("span", {
            className: "SeasonGiftingAroundGap",
            "aria-hidden": "true",
            children: (0, ID.jsx)(zD.e, {
              name: "ellipsis"
            })
          }), (0, ID.jsx)("ol", {
            className: uD()("SeasonGiftingAroundRows", {
              SeasonGiftingAroundRowsFirst: !SD
            }),
            role: "list",
            children: LD.map((DD => (0, ID.jsx)(ND, {
              entry: DD,
              totalsForAll: !0 === UD.totalsForAll,
              config: dD,
              accruing: jD,
              topPackUrl: hD,
              lastTier: BD
            }, DD.player.name)))
          })]
        }), null === LD && null !== yD && (0, ID.jsxs)("div", {
          className: uD()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === UD.totalsForAll
          }),
          children: ["number" === typeof yD && (0, ID.jsxs)(ID.Fragment, {
            children: [(0, ID.jsx)("span", {
              className: "SeasonGiftingRank",
              children: yD.toLocaleString()
            }), (0, ID.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: tD("seasonPass:giftingYou")
            })]
          }), "unnumbered" === yD && (0, ID.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: tD("seasonPass:giftingYou")
          }), "unranked" === yD && (0, ID.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: tD("seasonPass:giftingNotRanked", {
              places: ED.h.toLocaleString()
            })
          }), (0, ID.jsx)(HD, {
            superGems: GD,
            lastTier: BD
          })]
        })]
      })
    }

    function ND(DD) {
      let {
        entry: JD,
        totalsForAll: FD,
        config: sD,
        accruing: UD,
        topPackUrl: xD,
        lastTier: dD
      } = DD;
      const {
        t: pD
      } = (0, kD.I)();
      return (0, ID.jsxs)("li", {
        className: uD()("SeasonGiftingRow", {
          SeasonGiftingRowOwn: JD.isOwn,
          SeasonGiftingRowTop: null !== JD.topPlace
        }),
        children: [(0, ID.jsx)("span", {
          className: "SeasonGiftingRank",
          children: JD.rank.toLocaleString()
        }), (0, ID.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, ID.jsx)(YD.d, {
            playerSocialPreview: {
              ...JD.player,
              location: {
                status: "offline"
              }
            },
            showLocation: !1
          })
        }), FD && (0, ID.jsx)(RD, {
          topPlace: JD.topPlace,
          config: sD,
          accruing: UD
        }), !FD && (0, ID.jsxs)(ID.Fragment, {
          children: [1 === JD.topPlace && (0, ID.jsx)("span", {
            className: "SeasonGiftingRowCrown",
            title: pD("seasonPass:giftingWinsCharacter"),
            "aria-label": pD("seasonPass:giftingWinsCharacter"),
            role: "img",
            children: (0, ID.jsx)(zD.e, {
              name: "crown"
            })
          }), null !== JD.topPlace && null !== xD && (0, ID.jsx)("img", {
            className: "SeasonGiftingRowCape",
            src: xD,
            alt: pD("seasonPass:giftingWinsCape"),
            title: pD("seasonPass:giftingWinsCape"),
            draggable: !1
          })]
        }), (0, ID.jsx)(HD, {
          superGems: JD.superGems,
          lastTier: dD
        })]
      })
    }
    const aD = {
      seasonGifting1GiftBot: "robot"
    };

    function RD(DD) {
      let {
        topPlace: JD,
        config: FD,
        accruing: sD
      } = DD;
      const {
        t: UD
      } = (0, kD.I)(), dD = (0, xD.b)().userContext.getOwnedCosmeticPacks();
      if (null === JD) return null;
      const pD = [];
      1 === JD && pD.push({
        key: "ultra",
        name: UD("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: UD("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const jD = [...FD.topPacks].sort(((DD, JD) => DD.places - JD.places));
      for (const {
          pack: kD,
          places: xD
        }
        of jD)
        if (JD <= xD) {
          var tD;
          const DD = hD(kD);
          pD.push({
            key: kD,
            name: DD.name,
            previewUrl: DD.previewUrl,
            icon: null !== (tD = aD[kD]) && void 0 !== tD ? tD : null,
            prize: {
              pack: kD,
              earnedBy: UD("seasonPass:giftingTopPlaces", {
                places: xD
              }),
              toGo: dD.includes(kD) ? 0 : null,
              topPlaces: xD
            }
          })
        } return (0, ID.jsx)(ID.Fragment, {
        children: pD.map((DD => {
          let {
            key: JD,
            name: FD,
            previewUrl: kD,
            icon: UD,
            prize: xD
          } = DD;
          return (0, ID.jsxs)("button", {
            type: "button",
            className: uD()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === UD
            }),
            title: FD,
            "aria-label": FD,
            onClick: () => {
              VD(xD, sD)
            },
            children: [null !== UD && (0, ID.jsx)(zD.e, {
              name: UD
            }), null === UD && null !== kD && (0, ID.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: kD,
              alt: "",
              draggable: !1
            })]
          }, JD)
        }))
      })
    }

    function HD(DD) {
      let {
        superGems: JD,
        lastTier: FD
      } = DD;
      const {
        t: sD
      } = (0, kD.I)();
      return null === JD ? (0, ID.jsx)(jD.c, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: sD("seasonPass:giftingTotalsHidden", {
          tier: FD
        })
      }) : (0, ID.jsx)(LD.d, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: JD
      })
    }

    function oD(DD) {
      var JD, FD;
      let {
        config: UD,
        own: xD,
        accruing: dD
      } = DD;
      const {
        t: jD
      } = (0, kD.I)(), tD = null !== (JD = null === xD || void 0 === xD ? void 0 : xD.superGems) && void 0 !== JD ? JD : 0, eD = null !== (FD = null === xD || void 0 === xD ? void 0 : xD.unlocked) && void 0 !== FD ? FD : [], yD = UD.tiers[UD.tiers.length - 1], GD = null !== xD && eD.every(Boolean), BD = Math.min((0, KD.b)(UD.tiers, tD), UD.tiers.length - 1);
      return (0, ID.jsxs)(pD.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, ID.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, ID.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: jD("seasonPass:giftingYourGifts")
          }), GD && dD && (0, ID.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: jD("seasonPass:giftingAllUnlocked")
          }), !dD && (0, ID.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: jD("seasonPass:seasonOver")
          })]
        }), null !== xD && (0, ID.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": jD("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": yD.superGems,
          "aria-valuenow": Math.min(tD, yD.superGems),
          "aria-valuetext": jD("seasonPass:giftingTotalA11y", {
            superGems: tD.toLocaleString()
          })
        }), (0, ID.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: UD.tiers.map(((DD, JD) => {
            const FD = hD(DD.pack),
              kD = (0, sD.d)(UD.tiers, JD, tD);
            return (0, ID.jsxs)(rD.Fragment, {
              children: [(0, ID.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, ID.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * kD + "%"
                  }
                }), null !== xD && JD === BD && (0, ID.jsx)(pD.e, {
                  level: 3,
                  surface: "raised",
                  as: "span",
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": kD
                  },
                  children: (0, ID.jsx)(LD.d, {
                    amount: tD
                  })
                })]
              }), (0, ID.jsxs)("button", {
                type: "button",
                className: uD()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: eD[JD]
                }),
                onClick: () => {
                  VD(ZD(DD, JD, xD), dD)
                },
                children: [(0, ID.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, ID.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: jD("seasonPass:previewTier", {
                      tier: JD + 1
                    })
                  }), null !== FD.previewUrl && (0, ID.jsx)("img", {
                    src: FD.previewUrl,
                    alt: "",
                    draggable: !1
                  }), eD[JD] && (0, ID.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: jD("seasonPass:giftingUnlocked"),
                    children: (0, ID.jsx)(zD.e, {
                      name: "check"
                    })
                  })]
                }), (0, ID.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: FD.name
                }), (0, ID.jsx)(LD.d, {
                  className: "SeasonGiftingRoadAmount",
                  amount: DD.superGems
                })]
              })]
            }, DD.pack)
          }))
        })]
      })
    }
    var gD = FD(39004),
      vD = FD(6874);

    function PD(DD) {
      let {
        seasonId: JD,
        config: FD,
        accruing: dD
      } = DD;
      const {
        t: uD
      } = (0, kD.I)(), {
        state: pD,
        retry: zD
      } = (0, vD.e)(JD, !0), jD = (0, xD.b)().userContext.getOwnedCosmeticPacks(), tD = "loaded" === pD.status ? {
        superGems: pD.leaderboard.own.superGems,
        unlocked: (0, sD.k)(FD.tiers, pD.leaderboard.own.superGems, jD),
        topPacksOwned: FD.topPacks.map((DD => {
          let {
            pack: JD
          } = DD;
          return jD.includes(JD)
        }))
      } : null;
      return (0, ID.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, ID.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === pD.status && (0, ID.jsxs)(ID.Fragment, {
            children: [(0, ID.jsx)(oD, {
              config: FD,
              own: null,
              accruing: dD
            }), (0, ID.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, ID.jsx)(UD.c, {})
            })]
          }), "error" === pD.status && (0, ID.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, ID.jsx)(gD.d, {
              message: uD("seasonPass:errorLoadGifting"),
              onRetry: zD
            })
          }), "loaded" === pD.status && null !== tD && (0, ID.jsxs)(ID.Fragment, {
            children: [(0, ID.jsx)(oD, {
              config: FD,
              own: tD,
              accruing: dD
            }), (0, ID.jsx)(MD, {
              leaderboard: pD.leaderboard,
              config: FD,
              accruing: dD
            })]
          })]
        }), (0, ID.jsx)(iD, {
          config: FD,
          own: tD,
          accruing: dD
        })]
      })
    }
  },
  38942: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD
    });
    var kD = FD(1447),
      sD = FD(5147),
      UD = FD(1862),
      xD = FD(1349);

    function dD(DD) {
      let {
        count: JD,
        claiming: FD
      } = DD;
      const {
        t: dD
      } = (0, kD.I)();
      return 0 === JD ? null : (0, xD.jsx)(UD.q, {
        className: "SeasonPassClaimAllButton",
        loading: FD,
        onClick: () => {
          sD.b.claimAll().catch((DD => {
            console.error("Failed to claim all season pass rewards", DD)
          }))
        },
        children: dD("seasonPass:claimAll", {
          count: JD
        })
      })
    }
  },
  39004: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => xD
    });
    var kD = FD(1447),
      sD = FD(1862),
      UD = FD(1349);

    function xD(DD) {
      let {
        message: JD,
        onRetry: FD
      } = DD;
      const {
        t: xD
      } = (0, kD.I)();
      return (0, UD.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, UD.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: JD
        }), (0, UD.jsx)(sD.h, {
          className: "SeasonPassScreenRetry",
          onClick: FD,
          children: xD("seasonPass:retry")
        })]
      })
    }
  },
  38985: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD
    });
    const kD = {
        left: 1,
        right: 1
      },
      sD = {
        left: 0,
        right: 0
      };

    function UD(DD, JD, FD, UD, xD) {
      const dD = Math.max(0, Math.min(1, xD));
      if (DD < JD) return kD;
      const uD = UD && JD < FD;
      return DD === JD ? uD ? {
        left: 1,
        right: Math.min(1, 2 * dD)
      } : kD : uD && DD === JD + 1 ? {
        left: 0 === JD ? dD : Math.max(0, 2 * dD - 1),
        right: 0
      } : sD
    }
  },
  38451: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => zD,
      c: () => pD
    });
    var kD = FD(414),
      sD = FD(38374),
      UD = FD(1447),
      xD = FD(4288),
      dD = FD(1349);
    const uD = {
      appStore: {
        name: sD.k.appStore,
        ...kD.ac.appStore
      },
      googlePlay: {
        name: sD.k.googlePlay,
        ...kD.ac.googlePlay
      },
      discord: {
        name: sD.k.discord,
        ...kD.ac.discord
      }
    };

    function pD(DD) {
      let {
        warning: JD,
        subscriptions: FD
      } = DD;
      const {
        t: kD
      } = (0, UD.I)();
      return null !== FD && 0 === FD.length ? (0, dD.jsx)(dD.Fragment, {
        children: kD(JD)
      }) : (0, dD.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [kD(JD), null === FD && (0, dD.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: kD("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== FD && (0, dD.jsxs)(dD.Fragment, {
          children: [(0, dD.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: kD("auth:deleteAccountStoreSubscriptions")
          }), (0, dD.jsx)(xD.e, {
            className: "DeleteAccountSubtitleLinks",
            links: FD.map((DD => {
              let {
                store: JD,
                managementUrl: FD
              } = DD;
              return {
                ...uD[JD],
                url: FD
              }
            }))
          })]
        })]
      })
    }

    function zD(DD) {
      let {
        deletion: JD
      } = DD;
      const {
        t: FD,
        selectedLanguage: kD
      } = (0, UD.I)(), sD = DD => null === DD ? "" : (0, UD.i)(kD.code, JD.message, DD, {
        dateStyle: "medium"
      });
      return (0, dD.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [FD(JD.message, {
          date: sD(JD.erasesAt),
          until: sD(JD.keptUntil),
          reviewDate: sD(JD.reviewAt)
        }), (0, dD.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: FD("auth:accountDeletionFooter")
        })]
      })
    }
  },
  38529: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => jD
    });
    var kD = FD(66),
      sD = FD(18),
      UD = FD(1119),
      xD = FD(1447),
      dD = FD(1131),
      uD = FD(1127);
    var pD = FD(9546),
      zD = FD(1349);

    function jD() {
      const {
        t: DD
      } = (0, xD.I)(), {
        clientEscMenuOptions: JD
      } = (0, sD.p)(["clientEscMenuOptions"]), FD = (0, uD.n)(UD.o), jD = (0, kD.useRef)({
        landscape: !1,
        portrait: !1
      });
      jD.current.landscape ||= (0, dD.e)(), jD.current.portrait ||= (0, dD.i)();
      const tD = function(DD, JD, FD) {
        return DD ? JD ? ["portrait", "landscape"] : ["portrait"] : FD ? ["landscape", "portrait"] : ["landscape"]
      }(FD, jD.current.landscape, jD.current.portrait);
      return (0, zD.jsx)(zD.Fragment, {
        children: tD.map((FD => {
          const kD = function(DD) {
              return "portrait" === DD ? "cameraFOVPortrait" : "cameraFOV"
            }(FD),
            xD = "portrait" === FD || tD.length > 1,
            dD = DD("portrait" === FD ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, zD.jsx)(pD.f, {
            name: xD ? `${DD("settingsMenu:fieldOfView")} (${dD})` : DD("settingsMenu:fieldOfView"),
            min: UD.i,
            max: UD.g,
            step: 1,
            initValue: JD[kD],
            onChange: DD => {
              sD.e.setClientEscMenuOptions("cameraFOVPortrait" === kD ? {
                cameraFOVPortrait: DD
              } : {
                cameraFOV: DD
              })
            }
          }, FD)
        }))
      })
    }
  },
  38459: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => ID,
      h: () => qD
    });
    FD(38463);
    var kD = FD(66),
      sD = FD(1447),
      UD = FD(18),
      xD = FD(105),
      dD = FD(38470),
      uD = FD(5051),
      pD = FD(1495),
      zD = FD(1851),
      jD = FD(38486),
      tD = FD(9546),
      eD = FD(4150),
      yD = FD(38491),
      hD = FD(38511),
      rD = FD(1324),
      GD = FD(6508),
      BD = FD(2458),
      LD = FD(1862),
      SD = FD(1349);

    function fD() {
      const {
        state: DD
      } = (0, GD.A)();
      return (0, BD.c)() && (0, GD.h)(DD) ? (0, SD.jsxs)("div", {
        className: "SettingBox SettingsGamePicks",
        children: [(0, SD.jsx)("span", {
          className: "SliderText",
          children: "Your game picks"
        }), (0, SD.jsx)(LD.h, {
          onClick: () => {
            var DD, JD;
            rD.d.close();
            (null !== (DD = null === (JD = (0, BD.g)()) || void 0 === JD ? void 0 : JD.changePicks) && void 0 !== DD ? DD : GD.j)()
          },
          children: "Change"
        })]
      }) : null
    }
    const nD = [.8, .9, 1, 1.1, 1.25];

    function qD(DD, JD) {
      if (null !== DD && "site" !== DD) return JD("disableChat" === DD ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
    }
    const ID = (0, kD.memo)((function(DD) {
      let {
        inGame: JD
      } = DD;
      const {
        t: FD,
        selectedLanguage: kD
      } = (0, sD.I)(), {
        clientEscMenuOptions: rD,
        showDebugOverlay: GD,
        isTouchScreen: BD
      } = (0, UD.p)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), LD = (0, eD.n)("hideCoordinates"), ID = (0, jD.h)();
      let cD = "settingsMenu:showCoordinates",
        CD = "settingsMenu:showChunkCoordinates";

      function ZD(DD) {
        const JD = new Intl.DisplayNames([DD], {
          type: "language"
        }).of(DD);
        return JD.charAt(0).toUpperCase() + JD.slice(1)
      }
      return LD && (cD = "settingsMenu:showCoordinatesHidden", CD = "settingsMenu:showChunkCoordinatesHidden"), (0, SD.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, SD.jsx)(fD, {}), JD && xD.featureFlags.canUseInviteLinks && (0, SD.jsxs)("div", {
          className: "SettingBox",
          children: [(0, SD.jsx)("div", {
            className: "SettingsMenuInviteHeader",
            children: FD("settingsMenu:inviteLink")
          }), (0, SD.jsx)(dD.d, {})]
        }), (0, SD.jsxs)("div", {
          className: "SettingBox",
          children: [(0, SD.jsx)("div", {
            className: "SliderText SettingsMenuLanguageLabel",
            children: FD("settingsMenu:language")
          }), (0, SD.jsx)(uD.e, {
            options: Object.entries(sD.o).map((DD => {
              let [JD, FD] = DD;
              return {
                label: (0, SD.jsxs)("div", {
                  className: "SettingsMenuLanguageOption",
                  children: [(0, SD.jsx)("img", {
                    src: FD.flagImg,
                    alt: "flag"
                  }), (0, SD.jsxs)("span", {
                    children: [ZD(JD), " ", (0, SD.jsxs)("span", {
                      className: "SettingsMenuLanguageOptionCode",
                      children: ["(", JD, ")"]
                    })]
                  })]
                }),
                value: JD
              }
            })),
            value: kD.code,
            onChange: DD => {
              pD.g.get().setCurrentLanguage(DD.value)
            }
          })]
        }), (0, SD.jsx)(tD.e, {
          label: FD("settingsMenu:uiSize"),
          options: nD.map((DD => ({
            value: String(DD),
            label: `${Math.round(100*DD)}%`
          }))),
          value: String(rD.uiSize),
          onChange: DD => {
            UD.e.setClientEscMenuOptions({
              uiSize: Number(DD)
            })
          },
          circleInfoText: FD("settingsMenu:uiSizeInfo")
        }), JD && BD && (0, hD.b)() && (0, SD.jsx)(yD.b, {}), !(0, xD.isMobileApp)() && (0, zD.i)() && xD.featureFlags.useForceRotateForceFullscreenOverlay && (0, SD.jsx)(tD.d, {
          label: FD("settingsMenu:disableFullscreenMode"),
          checked: rD.disableFullscreen,
          onClick: DD => {
            UD.e.setClientEscMenuOptions({
              disableFullscreen: DD
            })
          }
        }), (0, SD.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, SD.jsx)(tD.d, {
            label: FD(cD),
            checked: rD.showCoordinates,
            onClick: DD => {
              UD.e.setClientEscMenuOptions({
                showCoordinates: DD
              })
            },
            disabled: LD
          }), (0, SD.jsx)(tD.d, {
            label: FD(CD),
            checked: rD.showChunkCoordinates,
            onClick: DD => {
              UD.e.setClientEscMenuOptions({
                showChunkCoordinates: DD
              })
            },
            disabled: LD
          }), (0, SD.jsx)(tD.d, {
            label: FD("settingsMenu:showFps"),
            checked: rD.showFPS,
            onClick: DD => {
              UD.e.setClientEscMenuOptions({
                showFPS: DD
              })
            }
          }), "site" !== ID && (0, SD.jsx)(tD.d, {
            label: FD("settingsMenu:showChat"),
            checked: null === ID && rD.showChat,
            onClick: DD => {
              UD.e.setClientEscMenuOptions({
                showChat: DD
              })
            },
            disabled: null !== ID,
            note: qD(ID, FD)
          }), (0, SD.jsx)(tD.d, {
            label: FD("settingsMenu:showDebugOverlay"),
            checked: GD,
            onClick: DD => {
              UD.e.set({
                showDebugOverlay: DD
              })
            }
          }), (0, SD.jsx)(tD.d, {
            label: FD("settingsMenu:showNewItemIndicator"),
            checked: rD.showNewItemIndicator,
            onClick: DD => {
              UD.e.setClientEscMenuOptions({
                showNewItemIndicator: DD
              })
            }
          }), (0, SD.jsx)(tD.d, {
            label: FD("settingsMenu:showTeamSymbols"),
            checked: rD.showTeamSymbols,
            onClick: DD => {
              UD.e.setClientEscMenuOptions({
                showTeamSymbols: DD
              })
            },
            circleInfoText: FD("settingsMenu:showTeamSymbolsInfo")
          })]
        })]
      })
    }))
  },
  38551: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => eD
    });
    var kD = FD(66),
      sD = FD(18),
      UD = FD(105),
      xD = FD(6695),
      dD = FD(1447),
      uD = FD(38553),
      pD = FD(1862),
      zD = FD(1855),
      jD = FD(9546),
      tD = FD(1349);

    function eD() {
      var DD;
      const {
        t: JD
      } = (0, dD.I)(), {
        clientEscMenuOptions: FD
      } = (0, sD.p)(["clientEscMenuOptions"]), [UD, pD] = (0, kD.useState)(!1), [eD, hD] = (0, kD.useState)(!1), rD = () => {
        pD((0, uD.q)()), hD((0, xD.e)("pixelScale"))
      };
      (0, kD.useEffect)((() => (rD(), (0, uD.B)(rD))), []), (0, zD.f)("appManagerUpdated|clientEscMenuOptions", rD);
      const GD = FD.pixelSmoothing && (eD || UD) ? (0, tD.jsx)(yD, {
        on: !eD
      }) : null;
      return (0, tD.jsx)(jD.f, {
        name: JD("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (DD = FD.pixelScale) && void 0 !== DD ? DD : 1,
        onChange: DD => {
          const JD = DD !== sD.e.get("clientEscMenuOptions").pixelScale || (0, uD.p)();
          JD && (0, xD.f)("pixelScale"), sD.e.setClientEscMenuOptions({
            pixelScale: DD
          }), JD && (0, uD.e)()
        },
        circleInfoText: JD("settingsMenu:pixelScaleInfo"),
        note: UD ? JD("settingsMenu:pixelScaleLowered") : void 0,
        format: DD => `${DD}x`,
        labelAction: GD
      })
    }

    function yD(DD) {
      let {
        on: JD
      } = DD;
      const {
        t: FD
      } = (0, dD.I)();
      return (0, tD.jsx)(pD.X, {
        ariaLabel: FD("settingsMenu:pixelScaleAutoLabel"),
        active: JD,
        pressed: JD,
        onClick: () => {
          JD ? (0, xD.f)("pixelScale") : ((0, xD.d)("pixelScale"), sD.e.setClientEscMenuOptions({
            pixelScale: (0, UD.getDeviceDefaultPixelScale)()
          })), (0, uD.e)()
        },
        children: FD("settingsMenu:pixelScaleAuto")
      })
    }
  },
  38338: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => eD
    });
    var kD = FD(66),
      sD = FD(1517),
      UD = FD(1447),
      xD = FD(105),
      dD = FD(38343),
      uD = FD(1385),
      pD = FD(1862),
      zD = FD(2204),
      jD = FD(1788),
      tD = FD(1349);

    function eD(DD) {
      var JD;
      let {
        onRenamed: FD,
        passEscape: eD = !1,
        autoFocus: yD = !1
      } = DD;
      const {
        t: hD
      } = (0, UD.I)(), {
        userContext: rD
      } = (0, uD.b)(), [GD, BD] = (0, kD.useState)(null !== (JD = rD.getPlayerName()) && void 0 !== JD ? JD : ""), [LD, SD] = (0, kD.useState)(null), [fD, nD] = (0, kD.useState)(!1), qD = (0, kD.useRef)(null), ID = (0, kD.useRef)(FD);
      ID.current = FD;
      const cD = (0, kD.useRef)(!0);

      function CD(DD) {
        DD !== GD && ((0, sD.t)(DD) ? (DD = (0, sD.w)(DD), SD(hD("homePage:nameCharacters"))) : SD(null), qD.current && (qD.current.value = DD), BD(DD))
      }
      return (0, kD.useEffect)((() => (cD.current = !0, () => {
        cD.current = !1
      })), []), (0, kD.useEffect)((() => {
        var DD;
        BD(null !== (DD = rD.getPlayerName()) && void 0 !== DD ? DD : "")
      }), [rD]), (0, kD.useEffect)((() => {
        var DD;
        yD && (null === (DD = qD.current) || void 0 === DD || DD.focus())
      }), []), (0, tD.jsxs)(tD.Fragment, {
        children: [(0, tD.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, tD.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [xD.featureFlags.canChangeName && (0, tD.jsx)(zD.b, {
              className: "EnterName",
              placeholderText: hD("homePage:enterName"),
              maxLength: sD.l,
              defaultValue: GD,
              onValueChange: DD => {
                CD(DD)
              },
              forcedText: fD || !xD.featureFlags.canChangeName ? GD : null,
              blurOnEnter: !0,
              passEscape: eD,
              domRef: qD
            }), (0, tD.jsx)(pD.h, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                CD((0, sD.h)())
              },
              children: (0, tD.jsx)(jD.e, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !xD.featureFlags.canChangeName && (0, tD.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, sD.d)(GD, !xD.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, tD.jsx)(pD.h, {
            className: "ChooseNameButton",
            disabled: fD || GD === rD.getPlayerName(),
            onClick: () => {
              GD.length < sD.p ? SD(hD("homePage:changeNameMinLengthError", {
                length: sD.p
              })) : GD.length > sD.l ? SD(hD("homePage:changeNameMaxLengthError", {
                length: sD.l
              })) : (nD(!0), SD(null), (0, dD.h)(rD, GD).then((DD => {
                var JD;
                "changed" === DD.outcome && (null === (JD = ID.current) || void 0 === JD || JD.call(ID, DD.name));
                cD.current && (nD(!1), "taken" === DD.outcome ? SD(hD("homePage:nameTaken")) : "refused" === DD.outcome ? SD(DD.message) : "failed" === DD.outcome && SD(hD((0, dD.f)(DD.failure))))
              })))
            },
            children: hD("general:choose")
          })]
        }), LD && (0, tD.jsx)("div", {
          className: "ChooseAccNameError",
          children: LD
        })]
      })
    }
  },
  38516: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => eD
    });
    var kD = FD(66),
      sD = FD(1447),
      UD = FD(18),
      xD = FD(1855),
      dD = FD(3202),
      uD = FD(3193),
      pD = FD(3016),
      zD = FD(1862),
      jD = FD(1349);
    const tD = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function eD() {
      const {
        t: DD
      } = (0, sD.I)(), JD = (0, pD.b)(), {
        mobilePushNotificationsCanAsk: FD
      } = (0, UD.p)(["mobilePushNotificationsCanAsk"]), [eD, yD] = (0, kD.useState)(null), [hD, rD] = (0, kD.useState)(!1), [GD, BD] = (0, kD.useState)(null), [LD, SD] = (0, kD.useState)(!1), fD = (0, kD.useCallback)((() => {
        (0, dD.c)().then((DD => {
          JD.current && (yD(DD), rD(!1))
        })).catch((DD => {
          console.error("Failed to load push notification targets:", DD), JD.current && rD(!0)
        }))
      }), [JD]), nD = (0, kD.useCallback)((() => {
        (0, uD.f)().then((DD => {
          JD.current && BD((() => DD))
        }))
      }), [JD]);
      (0, kD.useEffect)((() => {
        fD()
      }), [fD]), (0, kD.useEffect)((() => {
        nD()
      }), [nD, FD]), (0, xD.f)(dD.h, fD);
      const qD = null === eD ? [] : Object.keys(tD).filter((DD => eD[DD] > 0));
      return (0, jD.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, jD.jsx)("div", {
          className: "SliderText",
          children: DD("notificationSettings:pushNotifications")
        }), null === eD && hD && (0, jD.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: DD("notificationSettings:pushTargetsLoadFailed")
        }), null !== eD && 0 === qD.length && (0, jD.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: DD("notificationSettings:pushTargetsNone")
        }), qD.length > 0 && (0, jD.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: qD.map((JD => {
            var FD;
            return (0, jD.jsx)("li", {
              children: DD(tD[JD], {
                count: null !== (FD = null === eD || void 0 === eD ? void 0 : eD[JD]) && void 0 !== FD ? FD : 0
              })
            }, JD)
          }))
        }), null !== GD && (0, jD.jsx)(zD.h, {
          className: "PushNotificationSettingsButton",
          loading: LD,
          onClick: () => {
            SD(!0), GD().catch((DD => {
              console.error("Failed to turn on push notifications:", DD)
            })).finally((() => {
              JD.current && (SD(!1), nD())
            }))
          },
          children: DD("notificationSettings:pushTurnOn")
        })]
      })
    }
  },
  38392: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => eD
    });
    var kD = FD(66),
      sD = FD(2227),
      UD = FD(1447),
      xD = FD(5004),
      dD = FD(5092),
      uD = FD(4084),
      pD = FD(1862),
      zD = FD(1319),
      jD = FD.n(zD),
      tD = FD(1349);

    function eD(DD) {
      let {
        subscribable: JD,
        days: FD,
        price: zD,
        buying: eD,
        onBuyDays: yD
      } = DD;
      const {
        t: hD
      } = (0, UD.I)(), [rD, GD] = (0, kD.useState)(sD.subscriptionsSold), BD = (0, xD.e)(JD && rD), LD = JD && rD && !BD;
      return (0, tD.jsxs)(tD.Fragment, {
        children: [JD && (0, tD.jsx)("div", {
          className: "AccountSettingsHyperRankSubscribe",
          children: (0, tD.jsx)(dD.d, {
            onOfferedChange: GD,
            source: "accountSettings"
          })
        }), LD && (0, tD.jsx)(xD.d, {
          days: FD,
          price: zD,
          disabled: eD,
          onClick: yD
        }), !LD && (0, tD.jsxs)(pD.q, {
          className: jD()("AccountSettingsHyperRankProlong", {
            GemSalientB: BD
          }),
          loading: eD,
          onClick: yD,
          children: [(0, tD.jsx)(uD.h, {}), hD("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: FD,
            price: zD
          })]
        })]
      })
    }
  },
  38654: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => SD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(1862),
      dD = FD(38657),
      uD = FD(2711),
      pD = FD(2772),
      zD = FD(6402),
      jD = FD(18),
      tD = FD(1324),
      eD = FD(2679),
      yD = FD(9546),
      hD = FD(4150),
      rD = FD(38665),
      GD = FD(12289),
      BD = FD(1082),
      LD = FD(1349);
    const SD = (0, kD.memo)((function() {
      const {
        clientEscMenuOptions: DD
      } = (0, jD.p)(["clientEscMenuOptions"]), {
        recording: JD,
        clipping: FD,
        hasClipBuffer: sD
      } = (0, pD.l)("replayRecorder"), SD = (0, pD.h)("connectedGame", (DD => DD.replay)), fD = (0, zD.n)(), nD = !1 === (0, hD.n)("canRecordReplays"), qD = !(0, rD.m)();
      (0, kD.useEffect)((() => {
        uD.gameBridge.send("setRecorderPrefs", {
          clipping: DD.enableClipping,
          clipSeconds: DD.clipDurationSeconds
        })
      }), [DD.enableClipping, DD.clipDurationSeconds]);
      const ID = fD || SD,
        cD = !ID && !nD && !qD,
        CD = JD || cD,
        ZD = cD,
        VD = ZD && FD && !JD;

      function bD() {
        CD && uD.gameBridge.send("toggleRecording", null)
      }
      return (0, LD.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, LD.jsxs)("div", {
          className: "SettingBox",
          children: [(0, LD.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: JD ? (0, LD.jsxs)(LD.Fragment, {
              children: [(0, LD.jsxs)(xD.S, {
                className: "ReplayViewerCategoryButton",
                onClick: bD,
                disabled: !CD,
                children: [(0, LD.jsx)("span", {
                  children: "Stop Recording"
                }), (0, LD.jsx)(eD.c, {
                  noaAction: "recordGame"
                })]
              }), (0, LD.jsx)(dD.c, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, LD.jsxs)(xD.h, {
              className: "ReplayViewerCategoryButton",
              onClick: bD,
              disabled: !CD,
              children: [(0, LD.jsx)("span", {
                children: "Start Recording"
              }), (0, LD.jsx)(eD.c, {
                noaAction: "recordGame"
              })]
            })
          }), qD && (0, LD.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: GD.e.appCantSave.text
          }), nD && !qD && (0, LD.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), ID && !JD && !qD && (0, LD.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, LD.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, LD.jsx)(yD.d, {
            label: "Enable clipping",
            checked: DD.enableClipping,
            disabled: !ZD,
            onClick: function(DD) {
              ZD && jD.e.setClientEscMenuOptions({
                enableClipping: DD
              })
            },
            className: UD()({
              SettingBoxDisabled: !ZD
            })
          }), (0, LD.jsx)(yD.f, {
            name: "Clip duration (seconds)",
            min: BD.m,
            max: BD.i,
            step: BD.d,
            initValue: DD.clipDurationSeconds,
            onChange: function(DD) {
              jD.e.setClientEscMenuOptions({
                clipDurationSeconds: DD
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !ZD || !DD.enableClipping
          })]
        }), (0, LD.jsxs)("div", {
          className: "SettingBox",
          children: [(0, LD.jsxs)(xD.h, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              VD && uD.gameBridge.send("saveClip", null)
            },
            disabled: !VD,
            children: [(0, LD.jsx)("span", {
              children: "Record clip"
            }), (0, LD.jsx)(eD.c, {
              noaAction: "recordClip"
            })]
          }), DD.enableClipping && !sD && ZD && !JD && (0, LD.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), JD && (0, LD.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, LD.jsxs)("div", {
          className: "SettingBox",
          children: [(0, LD.jsxs)(xD.h, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, zD.j)(!0), tD.d.close()
            },
            disabled: fD,
            children: [(0, LD.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, LD.jsx)(eD.c, {
              noaAction: "replayViewerOpen"
            })]
          }), fD && (0, LD.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, LD.jsxs)("div", {
          className: "SettingBox",
          children: [(0, LD.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, LD.jsx)("iframe", {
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
  38233: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => GD,
      g: () => eD,
      k: () => rD,
      n: () => hD,
      q: () => BD
    });
    var kD = FD(2673),
      sD = FD(38239),
      UD = FD(723),
      xD = FD(18),
      dD = FD(2711),
      uD = FD(6690),
      pD = FD(27),
      zD = FD(6573);
    const jD = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function tD(DD) {
      return jD.has(DD) ? dD.gameBridge.lookup("RL", null) : null
    }

    function eD(DD) {
      if (!(0, UD.B)(xD.e.get("clientEscMenuOptions")[DD])) return xD.e.get("clientEscMenuOptions")[DD];
      const JD = tD(DD);
      return null !== JD ? JD[jD.get(DD)] : pD.h.getItem(DD)
    }

    function yD(DD, JD, FD) {
      return null !== FD && DD >= JD && FD > DD
    }

    function hD(DD) {
      let JD, FD = null;
      const xD = {
        own(xD) {
          const dD = function(DD, JD) {
            if ((0, UD.B)(pD.h.getItem(DD))) return null;
            const FD = "vertical" === jD.get(DD) ? 1 : 0;
            return (0, kD.h)((0, uD.e)()[FD], JD[FD], (0, sD.b)(JD)[FD])
          }(DD, xD);
          return void 0 !== JD && dD === JD || (FD = dD), FD
        },
        toSave(DD, FD, kD) {
          const sD = xD.own(kD);
          return JD = yD(DD, FD, sD) ? sD : DD, JD
        }
      };
      return xD
    }

    function rD(DD, JD, FD) {
      return kD => {
        const sD = JD.own(FD);
        return yD(kD, DD, sD) ? `\u2066${`${sD}\xa0\u2192\xa0${kD}`}\u2069` : String(kD)
      }
    }

    function GD(DD, JD) {
      return !0 === DD.showFog && DD.fogChunkDistance > JD
    }

    function BD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JD;
      if ("useTouchControls" === DD) return void(0, zD.b)(JD);
      DD in xD.e.get("clientEscMenuOptions") && xD.e.setClientEscMenuOptions({
        [DD]: JD
      });
      const kD = tD(DD);
      null !== kD && dD.gameBridge.send("setChunkAddDistance", {
        ...kD,
        [jD.get(DD)]: JD
      }), pD.h.setItem(DD, FD)
    }
  },
  38535: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => sD
    });
    var kD = FD(38542);

    function sD(DD, JD, FD, sD, UD, xD) {
      return xD ? {
        translationKey: "ios27WebGpuPause:graphicsLabel",
        checked: !1,
        disabled: !0
      } : (0, kD.c)(FD, sD) && !0 === JD ? {
        translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
        checked: !0,
        disabled: !0
      } : {
        translationKey: !1 !== JD ? "settingsMenu:newWebGpu" : UD ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
        checked: DD && !1 !== JD,
        disabled: !0 !== JD
      }
    }
  },
  38710: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => Vk
    });
    var kD = FD(1530),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(1324),
      dD = FD(1862),
      uD = FD(414),
      pD = FD(5051),
      zD = FD(105),
      jD = FD(11994),
      tD = FD(2711),
      eD = FD(2772),
      yD = FD(38717),
      hD = FD(424),
      rD = FD(38723),
      GD = FD(1710),
      BD = FD(6159),
      LD = FD(723),
      SD = FD(1788),
      fD = FD(2822),
      nD = FD(7660),
      qD = FD(1349);

    function ID(DD) {
      let {
        item: JD,
        size: FD
      } = DD;
      const {
        image: kD,
        schematicId: sD,
        imageColour: UD
      } = JD;
      if (sD) return (0, qD.jsx)("div", {
        className: "ShopSchematic",
        style: FD && {
          width: `${FD.width}rem`,
          height: `${FD.height}rem`
        },
        children: (0, qD.jsx)(nD.b, {
          game: {
            schematicId: sD
          }
        })
      });
      var xD, dD, uD;
      if ((0, fD.f)(kD)) return FD ? (0, qD.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${FD.width}rem`,
          height: "0",
          minHeight: `${FD.height}rem`
        },
        children: (0, qD.jsx)(fD.c, {
          itemName: kD,
          amount: null !== (xD = JD.amount) && void 0 !== xD ? xD : 0,
          amountFontSize: FD.height / 4 + "rem",
          enchantmentTier: null === (dD = JD.enchant) || void 0 === dD ? void 0 : dD.tier
        })
      }) : (0, qD.jsx)(fD.c, {
        itemName: kD,
        amount: 0,
        enchantmentTier: null === (uD = JD.enchant) || void 0 === uD ? void 0 : uD.tier
      });
      const pD = kD.slice(-4);
      return ".jpg" === pD || ".png" === pD ? (0, qD.jsx)(cD, {
        image: kD,
        width: null === FD || void 0 === FD ? void 0 : FD.width
      }) : (0, qD.jsx)(SD.e, {
        name: kD,
        className: "SelectedItemImage",
        style: {
          color: UD
        }
      })
    }

    function cD(DD) {
      let {
        image: JD,
        width: FD
      } = DD;
      const {
        gameNameWithVariation: kD
      } = (0, eD.l)("connectedGame"), sD = JD.endsWith(".jpg");
      return (0, qD.jsx)("img", {
        className: UD()({
          ShopPixelImage: !sD
        }),
        style: void 0 === FD ? void 0 : {
          width: `${sD?1.6*FD:FD}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,hD.cc)(kD)}/${JD}`,
        alt: JD,
        draggable: !1
      })
    }
    var CD = FD(22),
      ZD = FD(1855),
      VD = FD(4150),
      bD = FD(2894),
      TD = FD(38313),
      iD = FD(2677),
      mD = FD(38730),
      KD = FD(2204),
      ED = FD(66),
      YD = FD(1447),
      MD = FD(1508),
      ND = FD(409),
      aD = FD(2192),
      RD = FD(12101),
      HD = FD(4168),
      oD = FD(4173),
      gD = FD(38736);
    const vD = [{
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

    function PD(DD) {
      for (const {
          threshold: JD,
          suffix: FD
        }
        of vD)
        if (DD >= JD) {
          const kD = DD / JD;
          return kD >= 100 ? `${Math.floor(kD)}${FD}` : kD >= 10 ? `${kD.toFixed(1).replace(/\.0$/,"")}${FD}` : `${kD.toFixed(2).replace(/\.?0+$/,"")}${FD}`
        } return String(DD)
    }
    var lD = FD(1875),
      OD = FD(4850);
    const QD = {
        normal: "0.8em",
        big: "1em"
      },
      XD = (0, ED.memo)((function(DD) {
        let {
          item: JD,
          amount: FD = 0,
          size: kD = "normal",
          tier: sD = null
        } = DD;
        return (0, qD.jsx)("div", {
          className: UD()("SmpSlot", `SmpSlot-${kD}`),
          children: JD && (0, qD.jsx)(fD.c, {
            itemName: JD,
            amount: FD > 1 ? FD : 0,
            amountFontSize: QD[kD],
            enchantmentTier: sD
          })
        })
      }));

    function wD(DD) {
      let {
        enchant: JD
      } = DD;
      const FD = JD ? (0, yD.j)(JD.enchantments) : [];
      return 0 === FD.length ? null : (0, qD.jsx)("small", {
        className: "SmpEnchantments",
        children: FD.map((DD => {
          let [FD, kD] = DD;
          return (0, qD.jsxs)("span", {
            children: [(0, qD.jsx)(iD.d, {
              text: [{
                icon: (0, yD.e)(FD, null === JD || void 0 === JD ? void 0 : JD.enchantmentData)
              }]
            }), (0, yD.h)(FD, kD)]
          }, FD)
        }))
      })
    }

    function WD(DD) {
      let {
        amount: JD,
        exact: FD = !1,
        className: kD
      } = DD;
      return (0, qD.jsxs)("span", {
        className: UD()("SmpGold", kD),
        children: [(0, qD.jsx)("span", {
          className: "SmpCoin",
          children: (0, qD.jsx)(fD.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), FD ? JD.toLocaleString("en-US") : PD(JD)]
      })
    }

    function AD(DD) {
      let {
        className: JD,
        children: FD
      } = DD;
      return (0, qD.jsx)(kD.e, {
        level: 3,
        size: "medium",
        surface: "raised",
        className: JD,
        children: FD
      })
    }

    function DJ(DD) {
      let {
        className: JD,
        children: FD,
        ...sD
      } = DD;
      return (0, qD.jsx)(kD.e, {
        ...sD,
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: JD,
        children: FD
      })
    }

    function JJ(DD) {
      let {
        count: JD = 5,
        grid: FD = !1
      } = DD;
      return (0, qD.jsx)("div", {
        className: FD ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: JD
        }, ((DD, JD) => (0, qD.jsxs)(AD, {
          className: UD()(FD ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, qD.jsx)("div", {
            className: UD()("SmpSlot", FD ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, qD.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, qD.jsx)("b", {}), (0, qD.jsx)("small", {})]
          }), (0, qD.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, JD)))
      })
    }

    function FJ(DD) {
      let {
        title: JD,
        children: FD
      } = DD;
      return (0, qD.jsxs)(kD.e, {
        level: 2,
        surface: "raised",
        className: "SmpEmpty",
        children: [(0, qD.jsx)("b", {
          children: JD
        }), FD && (0, qD.jsx)("small", {
          children: FD
        })]
      })
    }

    function kJ(DD) {
      let {
        entry: JD
      } = DD;
      return (0, qD.jsx)(FJ, {
        title: (0, qD.jsx)(iD.d, {
          text: JD.item.customTitle
        }),
        children: (0, qD.jsx)(iD.d, {
          text: JD.item.description
        })
      })
    }

    function sJ(DD) {
      return 0 === DD.options.length ? null : (0, qD.jsx)(OD.c, {
        ...DD,
        className: UD()("SmpChoice", DD.className),
        reselectable: !0
      })
    }

    function UJ() {
      return (0, qD.jsx)("span", {
        className: "SmpLoader",
        children: (0, qD.jsx)(lD.c, {})
      })
    }

    function xJ(DD) {
      let {
        value: JD,
        onChange: FD,
        min: kD = 1,
        max: sD,
        step: UD = 1,
        label: xD
      } = DD;
      const dD = (0, ED.useRef)(null),
        uD = (0, ED.useRef)(JD);
      uD.current = JD;
      const [pD, zD] = (0, ED.useState)(null), jD = DD => Math.max(kD, Math.min(sD, Math.floor(DD))), tD = DD => {
        const JD = uD.current,
          kD = "function" === typeof UD ? UD(JD, DD) : UD,
          sD = jD(JD + kD * DD);
        uD.current = sD, FD(sD)
      };
      (0, ED.useEffect)((() => {
        if (null === pD) return;
        let DD;
        const JD = () => {
            zD(null)
          },
          FD = setTimeout((() => {
            DD = setInterval((() => {
              tD(pD);
              const DD = uD.current;
              (pD > 0 ? DD >= sD : DD <= kD) && JD()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", JD), window.addEventListener("pointercancel", JD), window.addEventListener("blur", JD), () => {
          clearTimeout(FD), clearInterval(DD), window.removeEventListener("pointerup", JD), window.removeEventListener("pointercancel", JD), window.removeEventListener("blur", JD)
        }
      }), [pD]), (0, ED.useEffect)((() => {
        const DD = dD.current;
        DD && document.activeElement !== DD && DD.value !== String(JD) && (DD.value = String(JD))
      }), [JD]), (0, ED.useEffect)((() => {
        const DD = dD.current;
        if (!DD) return;
        const JD = () => {
          DD.value = String(uD.current)
        };
        return DD.addEventListener("blur", JD), () => {
          DD.removeEventListener("blur", JD)
        }
      }), []);
      const eD = DD => (0, qD.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${DD>0?"More":"Less"} ${xD}`,
        disabled: DD > 0 ? JD >= sD : JD <= kD,
        onPointerDown: JD => {
          0 === JD.button && (tD(DD), zD(DD))
        },
        onKeyDown: JD => {
          "Enter" !== JD.key && " " !== JD.key || tD(DD)
        },
        onContextMenu: DD => {
          DD.preventDefault()
        },
        children: DD > 0 ? "+" : "\u2212"
      });
      return (0, qD.jsxs)("div", {
        className: "SmpStepper",
        children: [eD(-1), (0, qD.jsx)(KD.b, {
          className: "SmpStepperInput",
          domRef: dD,
          defaultValue: String(JD),
          ariaLabel: xD,
          type: "text",
          blurOnEnter: !0,
          onValueChange: DD => {
            const JD = DD.replace(/[^\d]/g, "");
            dD.current && JD !== DD && (dD.current.value = JD), "" !== JD && FD(jD(Number(JD)))
          }
        }), eD(1)]
      })
    }

    function dJ(DD) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, DD))) - 1))
    }
    var uJ = FD(38742),
      pJ = FD(757);
    const zJ = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    pJ.u, hD.Vc.length;
    new Map;
    var jJ = FD(6027);

    function tJ(DD, JD) {
      var FD;
      return JD && (null === (FD = DD[JD]) || void 0 === FD ? void 0 : FD.smp) || null
    }

    function eJ(DD, JD) {
      const FD = [];
      for (const sD of (0, gD.o)(DD)) {
        var kD;
        const UD = DD[sD];
        (null === (kD = UD.smp) || void 0 === kD ? void 0 : kD.kind) === JD && FD.push({
          key: sD,
          item: UD,
          meta: UD.smp
        })
      }
      return FD
    }

    function yJ(DD, JD) {
      var FD;
      return null !== (FD = eJ(DD, JD)[0]) && void 0 !== FD ? FD : null
    }
    const hJ = "50% 0% 50% 0%",
      rJ = [{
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

    function GJ(DD) {
      const JD = DD - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: FD,
          suffix: kD
        }
        of rJ)
        if (JD >= FD) return `${Math.floor(JD/FD)}${kD}`;
      return "<1s"
    }

    function BJ(DD) {
      const JD = DD.map(jD.h),
        FD = [];
      return JD.forEach(((DD, kD) => {
        const sD = function(DD) {
            const JD = DD.match(/\d+/);
            return JD ? Number(JD[0]) : 0
          }(DD),
          UD = kD === JD.length - 1;
        (UD || 1 === sD || 10 === sD || 100 === sD) && FD.push({
          label: DD,
          quantity: sD,
          isAll: UD
        })
      })), FD
    }
    let LJ = null;

    function SJ(DD, JD) {
      const FD = JD.trim().toLowerCase();
      if (!FD) return [];
      const kD = DD => {
          if (DD === FD) return 0;
          if (DD.startsWith(FD)) return 1;
          const JD = DD.indexOf(FD);
          return -1 === JD ? -1 : 2 + JD
        },
        sD = [];
      for (const dD of DD) {
        const DD = [kD(dD.lowerLabel), kD(dD.lowerName)].filter((DD => -1 !== DD));
        DD.length && sD.push({
          item: dD,
          rank: Math.min(...DD)
        })
      }
      if (sD.length > 0) return sD.sort(((DD, JD) => DD.rank - JD.rank)).map((DD => DD.item));
      const UD = [...FD],
        xD = DD => {
          let JD = 0;
          for (const FD of UD) {
            if (JD = DD.indexOf(FD, JD), -1 === JD) return !1;
            JD++
          }
          return !0
        };
      return DD.filter((DD => xD(DD.lowerLabel) || xD(DD.lowerName)))
    }

    function fJ(DD, JD) {
      var FD;
      return null !== (FD = null === DD || void 0 === DD ? void 0 : DD[JD]) && void 0 !== FD ? FD : JD
    }

    function nJ(DD, JD) {
      const FD = DD.userInput;
      return void 0 !== JD && "dropdown" === (null === FD || void 0 === FD ? void 0 : FD.type) && FD.dropdownOptions.map(jD.h).includes(JD) ? JD : function(DD) {
        const JD = DD.userInput;
        if ("dropdown" !== (null === JD || void 0 === JD ? void 0 : JD.type) || 0 === JD.dropdownOptions.length) return null;
        const FD = JD.dropdownOptions.map(jD.h);
        return JD.initialValue && FD.includes(JD.initialValue) ? JD.initialValue : FD[FD.length - 1]
      }(DD)
    }

    function qJ(DD) {
      return void 0 === DD ? "" : JSON.stringify(DD)
    }
    const IJ = (0, ED.createContext)(null);

    function cJ() {
      return (0, ED.useContext)(IJ)
    }
    var CJ = FD(5333);
    const ZJ = (0, ED.memo)((function(DD) {
        let {
          name: JD,
          label: FD,
          onPick: kD
        } = DD;
        return (0, qD.jsxs)(DJ, {
          className: "SmpCatalogueTile",
          title: FD,
          onClick: () => {
            kD(JD)
          },
          children: [(0, qD.jsx)(XD, {
            item: JD,
            size: "big"
          }), (0, qD.jsx)("span", {
            children: FD
          })]
        })
      })),
      VJ = (0, ED.memo)((function(DD) {
        let {
          items: JD,
          query: FD,
          onPick: kD
        } = DD;
        const {
          t: sD
        } = (0, YD.I)(), [UD, xD] = (0, ED.useState)(new Set), dD = (0, ED.useMemo)((() => function(DD) {
          const JD = new Map;
          for (const FD of DD) {
            let DD = JD.get(FD.category);
            DD || (DD = [], JD.set(FD.category, DD)), DD.push(FD)
          }
          return [...zJ, "other"].filter((DD => JD.has(DD))).map((DD => ({
            category: DD,
            items: JD.get(DD)
          })))
        }(JD)), [JD]), uD = (0, ED.useMemo)((() => SJ(JD, FD).slice(0, 60)), [JD, FD]);
        return FD.trim() ? 0 === uD.length ? (0, qD.jsx)(FJ, {
          title: sD("smpShop:noItemsFound", {
            query: FD.trim()
          }),
          children: sD("smpShop:tryShorterName")
        }) : (0, qD.jsx)(CJ.e, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: hJ,
          observerUpdateDeps: [FD],
          children: uD.map((DD => (0, qD.jsx)(ZJ, {
            name: DD.name,
            label: DD.label,
            onPick: kD
          }, DD.name)))
        }) : (0, qD.jsx)(qD.Fragment, {
          children: dD.map((DD => {
            let {
              category: JD,
              items: FD
            } = DD;
            const dD = UD.has(JD) || FD.length <= 48,
              uD = dD ? FD : FD.slice(0, 48);
            return (0, qD.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, qD.jsxs)("h4", {
                children: [sD("other" === JD ? "smpShop:otherItems" : `creativeInventory:${JD}`), !dD && (0, qD.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    xD(new Set([...UD, JD]))
                  },
                  children: sD("smpShop:showAll", {
                    count: FD.length
                  })
                })]
              }), (0, qD.jsx)(CJ.e, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: hJ,
                observerUpdateDeps: [dD],
                children: uD.map((DD => (0, qD.jsx)(ZJ, {
                  name: DD.name,
                  label: DD.label,
                  onPick: kD
                }, DD.name)))
              })]
            }, JD)
          }))
        })
      }));

    function bJ(DD, JD) {
      const {
        searched: FD,
        shown: kD,
        searchFor: sD,
        loading: UD
      } = function(DD, JD) {
        var FD;
        const kD = cJ(),
          [sD, UD] = (0, ED.useState)(void 0),
          xD = (0, ED.useRef)(void 0),
          dD = (0, ED.useRef)(0),
          uD = (0, ED.useRef)(void 0),
          pD = null !== (FD = null === DD || void 0 === DD ? void 0 : DD.meta.item) && void 0 !== FD ? FD : null,
          zD = !!DD && kD.isPending(DD.key);
        (0, ED.useEffect)((() => {
          if (!DD || zD || !JD || void 0 === sD || sD === pD) return;
          const FD = sD === xD.current && kD.gaveUpAt(DD.key) > dD.current && uD.current !== sD;
          (sD !== xD.current || FD) && kD.act(DD.key, null !== sD && void 0 !== sD ? sD : "*", FD) && (FD && (uD.current = sD), xD.current = sD, dD.current = Date.now())
        }), [DD, zD, JD, sD, pD, kD]);
        const jD = (0, ED.useCallback)((DD => {
            xD.current = void 0, uD.current = void 0, UD(DD)
          }), []),
          tD = void 0 !== sD && sD !== pD && (zD || xD.current !== sD);
        return {
          searched: pD,
          shown: tD ? sD : pD,
          searchFor: jD,
          loading: tD || zD || null !== pD && !JD
        }
      }(DD, JD), xD = (0, ED.useMemo)((() => function() {
        var DD;
        let JD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          kD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const sD = `${(0,jJ.j)()}\x1f${JD.join("\x1e")}\x1f${FD.join("\x1e")}\x1f${JSON.stringify(kD)}`;
        if ((null === (DD = LJ) || void 0 === DD ? void 0 : DD.key) === sD) return LJ.items;
        const UD = new Set(FD),
          xD = new Set,
          dD = [],
          uD = (DD, JD) => {
            var FD;
            if (!DD || xD.has(DD) || UD.has(DD)) return;
            xD.add(DD);
            const sD = null !== (FD = kD[DD]) && void 0 !== FD ? FD : DD;
            dD.push({
              name: DD,
              label: sD,
              lowerLabel: sD.toLowerCase(),
              lowerName: DD.toLowerCase(),
              category: JD
            })
          };
        for (const zD of (0, uJ.creativeItemIds)()) {
          var pD;
          (0, uJ.itemIsDisabled)(zD, !0, !0, !1) || (0, uJ.showOnlyInCreativeSearch)(zD) || uD((0, jJ.g)(zD), null !== (pD = (0, uJ.creativeCategoryOf)(zD)) && void 0 !== pD ? pD : "other")
        }
        for (const zD of JD) uD(zD, "other");
        return LJ = {
          key: sD,
          items: dD
        }, dD
      }(null === DD || void 0 === DD ? void 0 : DD.meta.extra, null === DD || void 0 === DD ? void 0 : DD.meta.excluded, null === DD || void 0 === DD ? void 0 : DD.meta.names)), [null === DD || void 0 === DD ? void 0 : DD.meta.extra, null === DD || void 0 === DD ? void 0 : DD.meta.excluded, null === DD || void 0 === DD ? void 0 : DD.meta.names]), [dD, uD] = (0, ED.useState)(""), [pD, zD] = (0, ED.useState)(0), [jD, tD] = (0, ED.useState)("recent"), eD = (0, ED.useCallback)((DD => {
        uD(""), zD((DD => DD + 1)), sD(DD)
      }), [sD]), yD = "browse" === jD || "" !== dD.trim();
      return {
        searched: FD,
        shown: kD,
        searchFor: sD,
        loading: UD,
        catalogue: xD,
        names: null === DD || void 0 === DD ? void 0 : DD.meta.names,
        query: dD,
        setQuery: uD,
        searchBoxKey: pD,
        pickItem: eD,
        setView: tD,
        browsing: yD
      }
    }

    function TJ(DD) {
      let {
        browser: JD,
        children: FD
      } = DD;
      const {
        t: kD
      } = (0, YD.I)(), sD = cJ();
      return (0, qD.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, qD.jsx)("div", {
          className: "SmpSearch",
          children: (0, qD.jsx)(KD.b, {
            className: "SmpSearchInput",
            placeholderText: kD("smpShop:searchPlaceholder"),
            defaultValue: JD.query,
            onValueChange: DD => {
              JD.setQuery(DD), JD.searched && DD.trim() && JD.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const DD = SJ(JD.catalogue, JD.query)[0];
              DD ? JD.pickItem(DD.name) : JD.query.trim() && sD.notify(kD("smpShop:noItemsFound", {
                query: JD.query.trim()
              }))
            }
          }, JD.searchBoxKey)
        }), FD]
      })
    }

    function iJ(DD) {
      let {
        browser: JD,
        recentLabel: FD,
        children: kD
      } = DD;
      const {
        t: sD
      } = (0, YD.I)();
      return (0, qD.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, qD.jsx)(sJ, {
          options: [{
            value: "recent",
            label: FD
          }, {
            value: "browse",
            label: sD("smpShop:browseItems")
          }],
          value: JD.browsing ? "browse" : "recent",
          onChange: JD.setView,
          ariaLabel: sD("smpShop:show")
        }), !JD.browsing && kD]
      })
    }

    function mJ(DD) {
      let {
        item: JD,
        names: FD,
        summary: kD,
        onBack: sD,
        children: UD
      } = DD;
      const {
        t: xD
      } = (0, YD.I)();
      return (0, qD.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, qD.jsx)(dD.e, {
          className: "SmpBackButton",
          onClick: sD,
          children: xD("general:back")
        }), (0, qD.jsx)(XD, {
          item: JD,
          size: "big"
        }), (0, qD.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, qD.jsx)("b", {
            children: fJ(FD, JD)
          }), kD && (0, qD.jsx)("small", {
            children: kD
          })]
        }), UD]
      })
    }

    function KJ(DD) {
      let {
        browser: JD,
        className: FD,
        action: kD,
        above: sD,
        list: xD,
        summary: dD,
        recentLabel: uD,
        listControls: pD,
        onBack: zD
      } = DD;
      return (0, qD.jsxs)("div", {
        className: UD()("SmpScreen", FD),
        children: [(0, qD.jsx)(TJ, {
          browser: JD,
          children: kD
        }), JD.shown && (0, qD.jsx)(mJ, {
          item: JD.shown,
          names: JD.names,
          summary: !JD.loading && dD,
          onBack: () => {
            null === zD || void 0 === zD || zD(), JD.searchFor(null)
          },
          children: pD
        }), sD, JD.shown ? xD : (0, qD.jsxs)(qD.Fragment, {
          children: [(0, qD.jsx)(iJ, {
            browser: JD,
            recentLabel: uD,
            children: pD
          }), JD.browsing ? (0, qD.jsx)(VJ, {
            items: JD.catalogue,
            query: JD.query,
            onPick: JD.pickItem
          }) : xD]
        })]
      })
    }

    function EJ(DD, JD) {
      const FD = DD.map((DD => {
        let {
          meta: JD
        } = DD;
        return JD.pricePerItem
      }));
      return "min" === JD ? Math.min(...FD) : Math.max(...FD)
    }
    var YJ = FD(9440);
    const MJ = (0, ED.memo)((function(DD) {
      var JD, FD, kD;
      const {
        t: sD
      } = (0, YD.I)(), UD = null === DD.seller, xD = DD.quantity * DD.pricePerItem;
      return (0, qD.jsxs)(AD, {
        className: DD.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, qD.jsx)(XD, {
          item: DD.item,
          amount: DD.quantity,
          size: DD.grid ? "big" : "normal",
          tier: null !== (JD = null === (FD = DD.enchant) || void 0 === FD ? void 0 : FD.tier) && void 0 !== JD ? JD : null
        }), (0, qD.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, qD.jsx)("b", {
            children: (0, qD.jsx)(iD.d, {
              text: null !== (kD = DD.title) && void 0 !== kD ? kD : `${DD.quantity}x ${DD.item}`
            })
          }), (0, qD.jsx)(wD, {
            enchant: DD.enchant
          }), (0, qD.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, qD.jsx)("span", {
              children: UD ? sD("smpShop:you") : (0, qD.jsx)(iD.d, {
                text: [{
                  entityName: DD.seller
                }]
              })
            }), (0, qD.jsx)("span", {
              children: sD("smpShop:timeLeft", {
                time: GJ(DD.expiresAt)
              })
            })]
          })]
        }), (0, qD.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, qD.jsx)(WD, {
            amount: DD.pricePerItem
          }), (0, qD.jsx)("small", {
            children: sD("smpShop:each")
          })]
        }), (0, qD.jsx)(dD.h, {
          className: "SmpBuyButton",
          disabled: UD || !DD.canAfford && !DD.busy,
          loading: DD.busy,
          onClick: () => {
            DD.onBuy(DD.itemKey)
          },
          children: UD ? sD("smpShop:yours") : (0, qD.jsx)(WD, {
            amount: xD
          })
        })]
      })
    }));

    function NJ(DD) {
      let {
        view: JD,
        onChange: FD
      } = DD;
      const {
        t: kD
      } = (0, YD.I)();
      return (0, qD.jsx)(OD.c, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: kD("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, qD.jsx)(SD.e, {
            name: "list"
          }),
          ariaLabel: kD("smpShop:listView")
        }, {
          value: "grid",
          label: (0, qD.jsx)(SD.e, {
            name: "grid-2"
          }),
          ariaLabel: kD("smpShop:gridView")
        }],
        value: JD,
        onChange: FD
      })
    }

    function aJ(DD) {
      let {
        entries: JD,
        view: FD
      } = DD;
      const {
        t: kD
      } = (0, YD.I)(), sD = cJ(), UD = "grid" === FD;
      return (0, qD.jsxs)(qD.Fragment, {
        children: [!UD && (0, qD.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, qD.jsx)("span", {}), (0, qD.jsx)("span", {
            children: kD("smpShop:columnItem")
          }), (0, qD.jsx)("span", {
            children: kD("smpShop:columnPriceEach")
          }), (0, qD.jsx)("span", {
            children: kD("smpShop:columnTotal")
          })]
        }), (0, qD.jsx)(CJ.e, {
          lazyLoadedClassName: UD ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: hJ,
          observerUpdateDeps: [JD.length],
          children: JD.map((DD => {
            let {
              key: JD,
              item: FD,
              meta: kD
            } = DD;
            const xD = kD.quantity * kD.pricePerItem;
            return (0, qD.jsx)(MJ, {
              itemKey: JD,
              item: kD.item,
              title: FD.customTitle,
              quantity: kD.quantity,
              pricePerItem: kD.pricePerItem,
              seller: kD.seller,
              expiresAt: kD.expiresAt,
              enchant: FD.enchant,
              busy: sD.isPending(JD) || null !== kD.seller && !1 === FD.canBuy,
              canAfford: sD.canAfford(FD, xD),
              grid: UD,
              onBuy: sD.act
            }, JD)
          }))
        }, FD)]
      })
    }
    const RJ = [1, 10, 100],
      HJ = [1, 10, 100, 999];

    function oJ(DD) {
      var JD, FD, sD, xD, uD, pD, zD, jD, tD, eD;
      const {
        t: yD
      } = (0, YD.I)(), hD = cJ(), {
        creator: rD,
        mode: GD
      } = DD, [BD, LD] = (0, ED.useState)(null !== (JD = null === rD || void 0 === rD ? void 0 : rD.meta.item) && void 0 !== JD ? JD : null), [fD, nD] = (0, ED.useState)(1), [ID, cD] = (0, ED.useState)(0), [CD, ZD] = (0, ED.useState)(""), [VD, bD] = (0, ED.useState)(0), TD = (0, ED.useRef)(BD), iD = (0, ED.useRef)(!1), [mD, MD] = (0, ED.useState)(!1), ND = null !== (FD = null === rD || void 0 === rD ? void 0 : rD.meta.item) && void 0 !== FD ? FD : null, aD = null !== (sD = null === rD || void 0 === rD ? void 0 : rD.meta.owned) && void 0 !== sD ? sD : 0;
      (0, ED.useEffect)((() => {
        DD.searching || null === ND || ND === TD.current || (TD.current = ND, iD.current = !1, LD(ND), cD(0), nD("list" === GD ? Math.max(1, aD) : 1))
      }), [ND, DD.searching]);
      const RD = !!rD && !!BD && rD.meta.item === BD,
        HD = RD ? rD.meta.owned : null !== (xD = null === (uD = DD.inventory) || void 0 === uD || null === (pD = uD.find((DD => DD.item === BD))) || void 0 === pD ? void 0 : pD.quantity) && void 0 !== xD ? xD : 0,
        oD = "list" === GD ? Math.max(1, HD) : 45954,
        gD = null !== (zD = DD.prices[0]) && void 0 !== zD ? zD : null,
        vD = DD.prices.length ? Math.round(DD.prices.reduce(((DD, JD) => DD + JD), 0) / DD.prices.length) : null,
        lD = null === (jD = DD.inventory) || void 0 === jD || null === (tD = jD.find((DD => DD.item === BD))) || void 0 === tD ? void 0 : tD.sellPrice;
      (0, ED.useEffect)((() => {
        var DD;
        RD && (nD((DD => "list" === GD ? Math.min(Math.max(1, DD), Math.max(1, HD)) : DD)), iD.current || cD(null !== (DD = null !== gD && void 0 !== gD ? gD : vD) && void 0 !== DD ? DD : Math.max(1, null !== lD && void 0 !== lD ? lD : 1)))
      }), [RD, HD, BD, gD, vD]);
      const OD = DD => {
          iD.current = !0, cD(DD)
        },
        QD = JD => {
          var FD, kD, sD;
          TD.current = JD, iD.current = !1, MD(!1), ZD(""), bD((DD => DD + 1)), LD(JD), cD(0), nD("list" === GD && null !== (FD = null === (kD = DD.inventory) || void 0 === kD || null === (sD = kD.find((DD => DD.item === JD))) || void 0 === sD ? void 0 : sD.quantity) && void 0 !== FD ? FD : 1), (null === rD || void 0 === rD ? void 0 : rD.meta.item) !== JD && DD.onPickItem(JD)
        },
        wD = fD * ID,
        AD = "list" === GD && null !== rD && void 0 !== rD && rD.meta.fee ? function(DD, JD) {
          const FD = Math.max(0, JD - DD.taxFreeAllowance);
          return Math.ceil(Math.round(FD * DD.rate * 1e6) / 1e6)
        }(rD.meta.fee, wD) : 0,
        JJ = !!rD && hD.isPending(rD.key),
        FJ = RD && !DD.searching && fD >= 1 && ID >= 1 && ("order" === GD || HD >= fD) && !JJ,
        kJ = !!BD && !RD && !DD.searching && fD >= 1 && ID >= 1,
        uJ = () => {
          FJ ? hD.act(rD.key, `${fD}|${ID}`) : kJ && (DD.onPickItem(BD), MD(!0))
        };
      (0, ED.useEffect)((() => {
        mD && RD && !DD.searching && (MD(!1), uJ())
      }), [mD, RD, DD.searching]);
      const pJ = !!BD && !RD && (DD.searching || mD),
        zJ = BD ? fJ(DD.names, BD) : "",
        jJ = (0, ED.useMemo)((() => SJ(DD.catalogue, CD).slice(0, 8)), [DD.catalogue, CD]),
        tJ = ("list" === GD ? RJ.filter((DD => DD < HD)) : HJ).map((DD => ({
          value: DD,
          label: String(DD)
        })));
      "list" === GD && HD > 0 && tJ.push({
        value: HD,
        label: yD("smpShop:all", {
          count: HD
        })
      });
      const eJ = [];
      return null !== gD && (gD > 1 && eJ.push({
        value: gD - 1,
        label: yD("smpShop:undercut", {
          price: PD(gD - 1)
        })
      }), eJ.push({
        value: gD,
        label: yD("smpShop:lowest", {
          price: PD(gD)
        })
      })), null !== vD && vD !== gD && eJ.push({
        value: vD,
        label: yD("smpShop:average", {
          price: PD(vD)
        })
      }), (0, qD.jsxs)(kD.e, {
        level: 3,
        surface: "panel",
        className: "SmpTradeForm",
        children: [(0, qD.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, qD.jsx)("b", {
            children: yD("list" === GD ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, qD.jsx)(DJ, {
            className: "SmpIconButton",
            "aria-label": yD("smpShop:close"),
            onClick: DD.onClose,
            children: (0, qD.jsx)(SD.e, {
              name: "xmark"
            })
          })]
        }), "list" === GD && (0, qD.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (eD = DD.inventory) && void 0 !== eD && eD.length ? DD.inventory.map((DD => {
            let {
              item: JD,
              quantity: FD
            } = DD;
            return (0, qD.jsx)(DJ, {
              title: JD,
              className: UD()("SmpPickerSlot", {
                SmpPickerSlotOn: JD === BD
              }),
              onClick: () => {
                QD(JD)
              },
              children: (0, qD.jsx)(XD, {
                item: JD,
                amount: FD
              })
            }, JD)
          })) : (0, qD.jsx)("span", {
            className: "SmpMuted",
            children: yD("smpShop:nothingToList")
          })
        }), ("list" === GD || !BD) && (0, qD.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, qD.jsx)(KD.b, {
            className: "SmpSearchInput",
            placeholderText: yD("list" === GD ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: CD,
            onValueChange: ZD,
            blurOnEnter: !0,
            onEnter: () => {
              jJ[0] && QD(jJ[0].name)
            }
          }, VD), jJ.length > 0 && (0, qD.jsx)("div", {
            className: "SmpPicker",
            children: jJ.map((DD => {
              let {
                name: JD
              } = DD;
              return (0, qD.jsx)(DJ, {
                title: JD,
                className: UD()("SmpPickerSlot", {
                  SmpPickerSlotOn: JD === BD
                }),
                onClick: () => {
                  QD(JD)
                },
                children: (0, qD.jsx)(XD, {
                  item: JD
                })
              }, JD)
            }))
          })]
        }), BD && (0, qD.jsxs)(qD.Fragment, {
          children: [(0, qD.jsxs)("div", {
            className: "SmpPickedName",
            children: [zJ, pJ && (0, qD.jsx)(UJ, {})]
          }), (0, qD.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, qD.jsxs)("div", {
              className: "SmpField",
              children: [(0, qD.jsxs)("span", {
                children: [yD("smpShop:quantity"), "list" === GD && RD && (0, qD.jsx)("small", {
                  children: yD("smpShop:youHave", {
                    count: HD
                  })
                })]
              }), (0, qD.jsx)(xJ, {
                value: fD,
                onChange: nD,
                max: oD,
                label: yD("smpShop:quantity")
              }), (0, qD.jsx)(sJ, {
                options: tJ,
                value: fD,
                onChange: nD,
                ariaLabel: yD("smpShop:quantity")
              })]
            }), (0, qD.jsxs)("div", {
              className: "SmpField",
              children: [(0, qD.jsx)("span", {
                children: yD("smpShop:pricePerItem")
              }), (0, qD.jsx)(xJ, {
                value: Math.max(1, ID),
                onChange: OD,
                max: 9999999,
                step: dJ,
                label: yD("smpShop:pricePerItem")
              }), (0, qD.jsx)(sJ, {
                options: eJ,
                value: ID,
                onChange: OD,
                ariaLabel: yD("smpShop:pricePerItem")
              })]
            })]
          }), "list" === GD && (0, qD.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, qD.jsxs)("span", {
              children: [yD("smpShop:youGet"), " ", (0, qD.jsx)(WD, {
                amount: Math.max(0, wD - AD),
                exact: !0
              })]
            }), (0, qD.jsx)("small", {
              children: AD > 0 ? yD("smpShop:listingFee", {
                fee: AD.toLocaleString("en-US")
              }) : yD("smpShop:listingRules")
            })]
          }), (0, qD.jsx)(dD.v, {
            className: "SmpSubmit",
            disabled: !FJ && !kJ && !JJ,
            loading: JJ || pJ || RD && DD.searching,
            onClick: uJ,
            children: "list" === GD ? yD("smpShop:listButton", {
              count: fD,
              item: zJ
            }) : (0, qD.jsxs)(qD.Fragment, {
              children: [yD("smpShop:orderButton", {
                count: fD,
                item: zJ
              }), " ", ID >= 1 && (0, qD.jsx)(WD, {
                amount: wD
              })]
            })
          })]
        })]
      })
    }

    function gJ() {
      var DD;
      const {
        t: JD
      } = (0, YD.I)(), FD = cJ(), kD = null === (DD = FD.shopInfo[FD.categoryKey]) || void 0 === DD ? void 0 : DD.items, sD = yJ(kD, "search"), UD = yJ(kD, "creator"), xD = eJ(kD, "enchantedCreator"), uD = eJ(kD, "listing"), pD = yJ(kD, "empty"), zD = bJ(sD, uD.length > 0 || null !== pD), {
        searched: jD,
        shown: tD,
        loading: eD
      } = zD, [yD, hD] = (0, ED.useState)(!1), [rD, GD] = function() {
        const [DD, JD] = (0, YJ.c)("smpMarketView", "list");
        return ["grid" === DD ? "grid" : "list", JD]
      }(), BD = "grid" === rD, LD = (0, ED.useMemo)((() => uD.filter((DD => {
        let {
          meta: JD
        } = DD;
        return null !== JD.seller && JD.item === jD
      })).map((DD => {
        let {
          meta: JD
        } = DD;
        return JD.pricePerItem
      })).sort(((DD, JD) => DD - JD))), [uD, jD]), SD = (0, ED.useMemo)((() => {
        const DD = new Set(zD.catalogue.map((DD => {
          let {
            name: JD
          } = DD;
          return JD
        })));
        return function(DD) {
          for (const JD in DD)
            if ("sell" === DD[JD].smp) return eJ(DD[JD].items, "sell").filter((DD => {
              let {
                item: JD
              } = DD;
              return !JD.enchant
            })).map((DD => {
              let {
                meta: JD
              } = DD;
              return {
                item: JD.item,
                quantity: JD.quantity,
                sellPrice: JD.pricePerItem
              }
            }));
          return []
        }(FD.shopInfo).filter((JD => {
          let {
            item: FD
          } = JD;
          return DD.has(FD)
        }))
      }), [FD.shopInfo, zD.catalogue]);
      return (0, qD.jsx)(KJ, {
        browser: zD,
        className: "SmpMarketTab",
        recentLabel: JD("smpShop:recentlyListed"),
        action: (0, qD.jsx)(dD.v, {
          className: "SmpSellButton",
          onClick: () => {
            hD((DD => !DD))
          },
          children: JD("smpShop:sell")
        }),
        above: yD && (0, qD.jsxs)(qD.Fragment, {
          children: [(0, qD.jsx)(oJ, {
            mode: "list",
            creator: UD,
            inventory: SD,
            catalogue: zD.catalogue,
            names: zD.names,
            searching: eD,
            prices: LD,
            onPickItem: zD.searchFor,
            onClose: () => {
              hD(!1)
            }
          }), xD.length > 0 && (0, qD.jsx)(vJ, {
            entries: xD
          })]
        }),
        listControls: (0, qD.jsx)(NJ, {
          view: rD,
          onChange: GD
        }),
        summary: tD && (uD.length > 0 ? JD(1 === uD.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: uD.length,
          price: PD(EJ(uD, "min"))
        }) : JD("smpShop:noOneSelling", {
          item: fJ(zD.names, tD)
        })),
        list: eD ? (0, qD.jsx)(JJ, {
          grid: BD
        }) : uD.length > 0 ? (0, qD.jsx)(aJ, {
          entries: uD,
          view: rD
        }) : pD ? (0, qD.jsx)(kJ, {
          entry: pD
        }) : (0, qD.jsx)(JJ, {
          count: 3,
          grid: BD
        })
      })
    }

    function vJ(DD) {
      let {
        entries: JD
      } = DD;
      const {
        t: FD
      } = (0, YD.I)(), kD = cJ(), [sD, UD] = (0, ED.useState)({});
      return (0, qD.jsx)("div", {
        className: "SmpList",
        children: JD.map((DD => {
          var JD, xD, uD;
          let {
            key: pD,
            item: zD,
            meta: jD
          } = DD;
          const tD = null !== (JD = sD[pD]) && void 0 !== JD ? JD : 1;
          return (0, qD.jsxs)(AD, {
            className: "SmpRow",
            children: [(0, qD.jsx)(XD, {
              item: jD.item,
              amount: jD.quantity,
              tier: null !== (xD = null === (uD = zD.enchant) || void 0 === uD ? void 0 : uD.tier) && void 0 !== xD ? xD : null
            }), (0, qD.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, qD.jsx)("b", {
                children: (0, qD.jsx)(iD.d, {
                  text: zD.customTitle
                })
              }), (0, qD.jsx)(wD, {
                enchant: zD.enchant
              })]
            }), (0, qD.jsx)(xJ, {
              value: tD,
              onChange: DD => {
                UD({
                  ...sD,
                  [pD]: DD
                })
              },
              max: 9999999,
              step: dJ,
              label: FD("smpShop:pricePerItem")
            }), (0, qD.jsxs)(dD.v, {
              loading: kD.isPending(pD),
              onClick: () => {
                kD.act(pD, String(tD))
              },
              children: [FD("smpShop:list"), " ", (0, qD.jsx)(WD, {
                amount: tD
              })]
            })]
          }, pD)
        }))
      })
    }
    const PJ = (0, ED.memo)((function(DD) {
      let {
        itemKey: JD,
        item: FD,
        quantity: kD,
        pricePerItem: sD,
        tier: xD,
        selected: dD,
        onSelect: uD
      } = DD;
      return (0, qD.jsxs)(DJ, {
        className: UD()("SmpInventorySlot", {
          SmpInventorySlotOn: dD
        }),
        title: FD,
        onClick: () => {
          uD(JD)
        },
        children: [(0, qD.jsx)(XD, {
          item: FD,
          amount: kD,
          tier: xD
        }), (0, qD.jsx)(WD, {
          amount: sD
        })]
      })
    }));

    function lJ() {
      var DD;
      const {
        t: JD
      } = (0, YD.I)(), FD = cJ(), sD = null === (DD = FD.shopInfo[FD.categoryKey]) || void 0 === DD ? void 0 : DD.items, xD = eJ(sD, "sell"), dD = yJ(sD, "empty"), [uD, pD] = (0, ED.useState)(null), [zD, jD] = (0, ED.useState)({}), tD = xD.find((DD => {
        let {
          key: JD
        } = DD;
        return JD === uD
      }));
      return 0 === xD.length ? (0, qD.jsx)("div", {
        className: "SmpScreen",
        children: (0, qD.jsx)(FJ, {
          title: dD ? (0, qD.jsx)(iD.d, {
            text: dD.item.customTitle
          }) : JD("smpShop:nothingToSell"),
          children: dD && (0, qD.jsx)(iD.d, {
            text: dD.item.description
          })
        })
      }) : (0, qD.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, qD.jsx)("div", {
          className: "SmpInventoryGrid",
          children: xD.map((DD => {
            var JD, FD;
            let {
              key: kD,
              item: sD,
              meta: UD
            } = DD;
            return (0, qD.jsx)(PJ, {
              itemKey: kD,
              item: UD.item,
              quantity: UD.quantity,
              pricePerItem: UD.pricePerItem,
              tier: null !== (JD = null === (FD = sD.enchant) || void 0 === FD ? void 0 : FD.tier) && void 0 !== JD ? JD : null,
              selected: kD === uD,
              onSelect: pD
            }, kD)
          }))
        }), (0, qD.jsx)(kD.e, {
          level: 3,
          surface: "panel",
          className: UD()("SmpSellBar", {
            SmpSellBarIdle: !tD
          }),
          children: tD ? (0, qD.jsx)(OJ, {
            entry: tD,
            choice: nJ(tD.item, zD[tD.key]),
            onChoose: DD => {
              jD({
                ...zD,
                [tD.key]: DD
              })
            }
          }) : (0, qD.jsx)("span", {
            className: "SmpMuted",
            children: JD("smpShop:tapToSell")
          })
        })]
      })
    }

    function OJ(DD) {
      var JD, FD, kD, sD;
      let {
        entry: UD,
        choice: xD,
        onChoose: uD
      } = DD;
      const {
        t: pD
      } = (0, YD.I)(), zD = cJ(), {
        key: tD,
        item: eD,
        meta: yD
      } = UD, hD = BJ("dropdown" === (null === (JD = eD.userInput) || void 0 === JD ? void 0 : JD.type) ? eD.userInput.dropdownOptions : []), rD = null === xD ? 0 : -(0, jD.d)(eD, xD);
      return (0, qD.jsxs)(qD.Fragment, {
        children: [(0, qD.jsx)(XD, {
          item: yD.item,
          amount: yD.quantity,
          tier: null !== (FD = null === (kD = eD.enchant) || void 0 === kD ? void 0 : kD.tier) && void 0 !== FD ? FD : null
        }), (0, qD.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, qD.jsx)("b", {
            children: (0, qD.jsx)(iD.d, {
              text: null !== (sD = eD.customTitle) && void 0 !== sD ? sD : yD.item
            })
          }), (0, qD.jsx)(wD, {
            enchant: eD.enchant
          }), (0, qD.jsx)("small", {
            children: pD("smpShop:sellEach", {
              count: yD.quantity
            })
          })]
        }), (0, qD.jsx)(sJ, {
          options: hD.map((DD => {
            let {
              label: JD,
              quantity: FD,
              isAll: kD
            } = DD;
            return {
              value: JD,
              label: kD ? pD("smpShop:all", {
                count: FD
              }) : String(FD)
            }
          })),
          value: xD,
          onChange: uD,
          ariaLabel: pD("smpShop:quantity")
        }), (0, qD.jsxs)(dD.v, {
          loading: zD.isPending(tD),
          disabled: null === xD,
          onClick: () => {
            zD.act(tD, xD)
          },
          children: [pD("smpShop:sellButton"), " ", (0, qD.jsx)(WD, {
            amount: rD
          })]
        })]
      })
    }
    var QJ = FD(693),
      XJ = FD(3890),
      wJ = FD(1385),
      WJ = FD(2845),
      AJ = FD(2801),
      DF = FD(3881);

    function JF(DD) {
      let {
        count: JD
      } = DD;
      const {
        t: FD
      } = (0, YD.I)(), kD = (0, wJ.b)().userContext.getPlayerRanks().includes(QJ.d.rank), sD = (0, AJ.g)(), UD = kD ? XJ.h : XJ.e;
      return (0, qD.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [FD(JD > UD ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: JD,
          limit: UD
        }), !kD && sD && (0, qD.jsxs)(DJ, {
          className: "SmpHyperLimit",
          onClick: () => {
            (0, DF.x)("smpListings", "hyperLimit:smpListings")
          },
          children: [(0, qD.jsx)(WJ.e, {}), " ", FD("smpShop:hyperRankUpTo", {
            count: XJ.h
          })]
        })]
      })
    }

    function FF() {
      var DD;
      const {
        t: JD
      } = (0, YD.I)(), FD = cJ(), kD = null === (DD = FD.shopInfo[FD.categoryKey]) || void 0 === DD ? void 0 : DD.items, sD = eJ(kD, "collect"), UD = eJ(kD, "myListing"), xD = (DD, JD) => FD.isPending(DD) || !1 === JD.canBuy;
      return (0, qD.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, qD.jsx)("h3", {
          className: "SmpSectionTitle",
          children: JD("smpShop:readyToCollect")
        }), sD.length > 0 ? (0, qD.jsx)("div", {
          className: "SmpList",
          children: sD.map((DD => {
            var kD, sD;
            let {
              key: UD,
              item: uD,
              meta: pD
            } = DD;
            return (0, qD.jsxs)(AD, {
              className: "SmpRow",
              children: [(0, qD.jsx)(XD, {
                item: "sold" === pD.type ? "Gold Coin" : pD.item,
                amount: "sold" === pD.type ? 0 : pD.quantity,
                tier: null !== (kD = null === (sD = uD.enchant) || void 0 === sD ? void 0 : sD.tier) && void 0 !== kD ? kD : null
              }), (0, qD.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, qD.jsx)("b", {
                  children: (0, qD.jsx)(iD.d, {
                    text: uD.customTitle
                  })
                }), (0, qD.jsx)(wD, {
                  enchant: uD.enchant
                }), (0, qD.jsx)("small", {
                  children: (0, qD.jsx)(iD.d, {
                    text: uD.description
                  })
                })]
              }), (0, qD.jsx)(dD.q, {
                loading: xD(UD, uD),
                onClick: () => {
                  FD.act(UD)
                },
                children: JD("smpShop:collect")
              })]
            }, UD)
          }))
        }) : (0, qD.jsx)(FJ, {
          title: JD("smpShop:nothingToCollect"),
          children: JD("smpShop:nothingToCollectHint")
        }), (0, qD.jsx)(JF, {
          count: UD.length
        }), UD.length > 0 ? (0, qD.jsx)("div", {
          className: "SmpList",
          children: UD.map((DD => {
            var kD, sD;
            let {
              key: UD,
              item: uD,
              meta: pD
            } = DD;
            return (0, qD.jsxs)(AD, {
              className: "SmpRow",
              children: [(0, qD.jsx)(XD, {
                item: pD.item,
                amount: pD.quantity,
                tier: null !== (kD = null === (sD = uD.enchant) || void 0 === sD ? void 0 : sD.tier) && void 0 !== kD ? kD : null
              }), (0, qD.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, qD.jsx)("b", {
                  children: (0, qD.jsx)(iD.d, {
                    text: uD.customTitle
                  })
                }), (0, qD.jsx)(wD, {
                  enchant: uD.enchant
                }), (0, qD.jsx)("small", {
                  children: JD("smpShop:timeLeft", {
                    time: GJ(pD.expiresAt)
                  })
                })]
              }), (0, qD.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, qD.jsx)(WD, {
                  amount: pD.pricePerItem
                }), (0, qD.jsx)("small", {
                  children: JD("smpShop:each")
                })]
              }), (0, qD.jsx)(dD.S, {
                loading: xD(UD, uD),
                onClick: () => {
                  FD.act(UD)
                },
                children: JD("smpShop:cancel")
              })]
            }, UD)
          }))
        }) : (0, qD.jsx)(FJ, {
          title: JD("smpShop:noActiveListings"),
          children: JD("smpShop:noActiveListingsHint")
        })]
      })
    }

    function kF(DD) {
      let {
        done: JD,
        of: FD
      } = DD;
      return (0, qD.jsx)("span", {
        className: "SmpProgress",
        children: (0, qD.jsx)("i", {
          style: {
            width: `${Math.min(100,JD/Math.max(1,FD)*100)}%`
          }
        })
      })
    }

    function sF(DD) {
      var JD, FD, kD;
      let {
        entry: sD,
        choice: UD,
        onChoose: xD
      } = DD;
      const {
        t: uD
      } = (0, YD.I)(), pD = cJ(), {
        key: zD,
        item: jD,
        meta: tD
      } = sD, eD = "dropdown" === (null === (JD = jD.userInput) || void 0 === JD ? void 0 : JD.type) ? jD.userInput.dropdownOptions : [], yD = !0 === tD.processing, hD = null !== tD.creator && (tD.owned > 0 || yD), rD = hD && tD.owned > 0 ? BJ(eD) : [], GD = null === UD ? 0 : null !== (FD = null === (kD = rD.find((DD => DD.label === UD))) || void 0 === kD ? void 0 : kD.quantity) && void 0 !== FD ? FD : 0;
      return (0, qD.jsxs)(AD, {
        className: "SmpRow SmpOrderRow",
        children: [(0, qD.jsx)(XD, {
          item: tD.item
        }), (0, qD.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, qD.jsx)("b", {
            children: (0, qD.jsx)(iD.d, {
              text: jD.customTitle
            })
          }), (0, qD.jsxs)("small", {
            children: [(0, qD.jsx)(WD, {
              amount: tD.pricePerItem
            }), " ", uD("smpShop:each"), " \xb7", " ", null === tD.creator ? uD("smpShop:you") : (0, qD.jsx)(iD.d, {
              text: [{
                entityName: tD.creator
              }]
            })]
          }), (0, qD.jsx)(kF, {
            done: tD.delivered,
            of: tD.wanted
          })]
        }), hD ? (0, qD.jsxs)(qD.Fragment, {
          children: [(0, qD.jsx)(sJ, {
            options: rD.map((DD => {
              let {
                label: JD,
                quantity: FD,
                isAll: kD
              } = DD;
              return {
                value: JD,
                label: kD ? uD("smpShop:max", {
                  count: FD
                }) : String(FD)
              }
            })),
            value: UD,
            onChange: xD,
            ariaLabel: uD("smpShop:quantity")
          }), (0, qD.jsxs)(dD.v, {
            loading: pD.isPending(zD) || yD,
            disabled: null === UD,
            onClick: () => {
              pD.act(zD, UD)
            },
            children: [uD("smpShop:deliver"), " ", (0, qD.jsx)(WD, {
              amount: GD * tD.pricePerItem
            })]
          })]
        }) : (0, qD.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === tD.creator ? uD("smpShop:yourOrder") : uD("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function UF() {
      var DD;
      const {
        t: JD
      } = (0, YD.I)(), FD = cJ(), kD = null === (DD = FD.shopInfo[FD.categoryKey]) || void 0 === DD ? void 0 : DD.items, sD = yJ(kD, "search"), UD = yJ(kD, "creator"), xD = eJ(kD, "order"), uD = yJ(kD, "empty"), pD = bJ(sD, xD.length > 0 || null !== uD), [zD, jD] = (0, ED.useState)(!1), [tD, eD] = (0, ED.useState)({});
      return (0, qD.jsx)(KJ, {
        browser: pD,
        recentLabel: JD("smpShop:recentOrders"),
        action: (0, qD.jsx)(dD.v, {
          onClick: () => {
            jD((DD => !DD))
          },
          children: JD("smpShop:createOrder")
        }),
        above: zD && (0, qD.jsx)(oJ, {
          mode: "order",
          creator: UD,
          catalogue: pD.catalogue,
          names: pD.names,
          searching: pD.loading,
          prices: [],
          onPickItem: pD.searchFor,
          onClose: () => {
            jD(!1)
          }
        }),
        onBack: () => {
          jD(!1)
        },
        summary: xD.length > 0 && JD(1 === xD.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: xD.length,
          price: PD(EJ(xD, "max"))
        }),
        list: pD.loading ? (0, qD.jsx)(JJ, {}) : xD.length > 0 ? (0, qD.jsx)(CJ.e, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: hJ,
          observerUpdateDeps: [xD.length],
          children: xD.map((DD => (0, qD.jsx)(sF, {
            entry: DD,
            choice: nJ(DD.item, tD[DD.key]),
            onChoose: JD => {
              eD({
                ...tD,
                [DD.key]: JD
              })
            }
          }, DD.key)))
        }) : uD ? (0, qD.jsx)(kJ, {
          entry: uD
        }) : (0, qD.jsx)(JJ, {
          count: 3
        })
      })
    }

    function xF() {
      var DD;
      const {
        t: JD
      } = (0, YD.I)(), FD = cJ(), kD = eJ(null === (DD = FD.shopInfo[FD.categoryKey]) || void 0 === DD ? void 0 : DD.items, "myOrder");
      return 0 === kD.length ? (0, qD.jsx)("div", {
        className: "SmpScreen",
        children: (0, qD.jsx)(FJ, {
          title: JD("smpShop:noOrders"),
          children: JD("smpShop:noOrdersHint")
        })
      }) : (0, qD.jsx)("div", {
        className: "SmpScreen",
        children: (0, qD.jsx)("div", {
          className: "SmpList",
          children: kD.map((DD => {
            let {
              key: kD,
              item: sD,
              meta: UD
            } = DD;
            const xD = FD.isPending(kD) || !1 === sD.canBuy;
            return (0, qD.jsxs)(AD, {
              className: "SmpRow",
              children: [(0, qD.jsx)(XD, {
                item: UD.item,
                amount: UD.collectable
              }), (0, qD.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, qD.jsx)("b", {
                  children: (0, qD.jsx)(iD.d, {
                    text: sD.customTitle
                  })
                }), (0, qD.jsxs)("small", {
                  children: [(0, qD.jsx)(WD, {
                    amount: UD.pricePerItem
                  }), " ", JD("smpShop:each"), UD.collectable > 0 && ` \xb7 ${JD("smpShop:readyCount",{count:UD.collectable})}`]
                }), (0, qD.jsx)(kF, {
                  done: UD.delivered,
                  of: UD.wanted
                })]
              }), UD.collectable > 0 ? (0, qD.jsx)(dD.q, {
                loading: xD,
                onClick: () => {
                  FD.act(kD)
                },
                children: JD("smpShop:collectCount", {
                  count: UD.collectable
                })
              }) : (0, qD.jsx)(dD.S, {
                loading: xD,
                onClick: () => {
                  FD.act(kD)
                },
                children: JD("smpShop:cancel")
              })]
            }, kD)
          }))
        })
      })
    }
    const dF = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      uF = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function pF(DD, JD) {
      let FD = !1;
      const kD = {};
      for (const sD in DD) JD(sD, DD[sD]) ? kD[sD] = DD[sD] : FD = !0;
      return FD ? kD : DD
    }

    function zF(DD) {
      var JD, FD, sD, xD;
      const {
        show: dD,
        shopInfo: uD,
        selectedCategoryKey: pD
      } = DD, {
        t: zD
      } = (0, YD.I)(), tD = null !== pD && void 0 !== pD ? pD : "", eD = tJ(uD, tD), yD = null === (JD = uD[tD]) || void 0 === JD ? void 0 : JD.items, hD = null !== eD, [rD, GD] = (0, ED.useState)({}), [BD, LD] = (0, ED.useState)([]), [fD, nD] = (0, ED.useState)(!1), [ID, cD] = (0, ED.useState)(null), [, CD] = (0, ED.useState)(0), ZD = (0, ED.useRef)(0), VD = (0, ED.useRef)({}), bD = (0, ED.useRef)({
        items: yD,
        pending: rD,
        shopInfo: uD,
        active: hD,
        show: dD,
        canAfford: DD.canAfford,
        buy: DD.buy
      });
      bD.current = {
        items: yD,
        pending: rD,
        shopInfo: uD,
        active: hD,
        show: dD,
        canAfford: DD.canAfford,
        buy: DD.buy
      };
      const TD = (0, ED.useCallback)((DD => {
        ZD.current++;
        const JD = ZD.current;
        LD((FD => [{
          id: JD,
          text: DD
        }, ...FD].slice(0, 8))), cD(JD)
      }), []);
      (0, ED.useEffect)((() => {
        if (null === ID) return;
        const DD = setTimeout((() => {
          cD(null)
        }), gD.b);
        return () => {
          clearTimeout(DD)
        }
      }), [ID]), (0, ED.useEffect)((() => {
        const JD = DD.message;
        if (!JD) return;
        const {
          shopInfo: FD,
          active: kD,
          items: sD
        } = bD.current, UD = null !== JD.categoryKey ? null !== tJ(FD, JD.categoryKey) : kD;
        (UD || kD) && TD(JD.text), UD && GD((DD => pF(DD, (DD => {
          var JD, FD;
          return !dF.has(null === sD || void 0 === sD || null === (JD = sD[DD]) || void 0 === JD || null === (FD = JD.smp) || void 0 === FD ? void 0 : FD.kind)
        }))))
      }), [DD.message, TD]), (0, ED.useEffect)((() => {
        GD((DD => pF(DD, ((DD, JD) => qJ(null === yD || void 0 === yD ? void 0 : yD[DD]) === JD.snapshot))))
      }), [uD, yD]);
      const mD = Object.keys(rD).length > 0;
      (0, ED.useEffect)((() => {
        if (!mD) return;
        const DD = setInterval((() => {
          const {
            pending: DD,
            items: JD,
            show: FD
          } = bD.current;
          if (!FD) return;
          CD((DD => DD + 1));
          const kD = Date.now(),
            sD = Object.keys(DD).filter((FD => kD - DD[FD].at >= 12e3 && qJ(null === JD || void 0 === JD ? void 0 : JD[FD]) === DD[FD].snapshot));
          if (0 === sD.length) return;
          const UD = sD.some((FD => {
            var kD, sD;
            return "search" !== (null === JD || void 0 === JD || null === (kD = JD[FD]) || void 0 === kD || null === (sD = kD.smp) || void 0 === sD ? void 0 : sD.kind) || DD[FD].resend
          }));
          for (const xD of sD) VD.current[xD] = kD;
          GD((DD => pF(DD, (DD => !sD.includes(DD))))), UD && TD(zD("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(DD)
        }
      }), [mD]), (0, ED.useEffect)((() => {
        GD({})
      }), [tD]), (0, ED.useEffect)((() => {
        dD || nD(!1)
      }), [dD]);
      const KD = (0, ED.useCallback)((function(DD, JD) {
          let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: kD,
            pending: sD,
            canAfford: UD,
            buy: xD
          } = bD.current, dD = null === kD || void 0 === kD ? void 0 : kD[DD];
          if (!dD || DD in sD || !1 === dD.canBuy) return !1;
          if (!UD(dD, (0, jD.d)(dD, JD))) return !1;
          xD(DD, dD, JD);
          const uD = {
            snapshot: qJ(dD),
            at: Date.now(),
            resend: FD
          };
          return bD.current.pending = {
            ...bD.current.pending,
            [DD]: uD
          }, GD((JD => ({
            ...JD,
            [DD]: uD
          }))), !0
        }), []),
        MD = (0, ED.useMemo)((() => ({
          shopInfo: uD,
          categoryKey: tD,
          canAfford: DD.canAfford,
          isPending: DD => DD in rD,
          gaveUpAt: DD => {
            var JD;
            return null !== (JD = VD.current[DD]) && void 0 !== JD ? JD : 0
          },
          act: KD,
          notify: TD
        })), [uD, tD, DD.canAfford, rD, KD, TD]),
        ND = Math.min(...Object.values(rD).map((DD => DD.at))),
        aD = mD && Date.now() - ND > 1500,
        RD = BD.length > 1,
        HD = null !== (FD = null === (sD = uD[tD]) || void 0 === sD ? void 0 : sD.customTitle) && void 0 !== FD ? FD : tD,
        oD = null === (xD = uD[tD]) || void 0 === xD ? void 0 : xD.description;
      let vD = null;
      return "market" === eD ? vD = (0, qD.jsx)(gJ, {}) : "sell" === eD ? vD = (0, qD.jsx)(lJ, {}) : "collect" === eD ? vD = (0, qD.jsx)(FF, {}) : "orders" === eD ? vD = (0, qD.jsx)(UF, {}) : "myOrders" === eD && (vD = (0, qD.jsx)(xF, {})), (0, qD.jsx)(IJ.Provider, {
        value: MD,
        children: (0, qD.jsx)("div", {
          className: "SmpShopHost",
          hidden: !hD,
          children: (0, qD.jsxs)("div", {
            className: "SmpShop",
            children: [(0, qD.jsx)("header", {
              className: "SmpHeader",
              children: (0, qD.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, qD.jsxs)("h2", {
                  children: [eD && (0, qD.jsx)(SD.e, {
                    name: uF[eD]
                  }), zD(HD)]
                }), oD && (0, qD.jsx)("p", {
                  children: (0, qD.jsx)(iD.d, {
                    text: oD
                  })
                })]
              })
            }), (0, qD.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: dD && vD
            }), (0, qD.jsxs)("button", {
              type: "button",
              className: UD()("SmpStatus", {
                SmpStatusWaiting: mD,
                SmpStatusFresh: !mD && null !== ID,
                SmpStatusHasHistory: RD
              }),
              "aria-live": "polite",
              "aria-expanded": RD ? fD : void 0,
              onClick: () => {
                RD && nD((DD => !DD))
              },
              children: [mD ? (0, qD.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, qD.jsx)(UJ, {}), zD(aD ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : BD[0] ? (0, qD.jsx)("span", {
                className: "SmpStatusText",
                children: (0, qD.jsx)(iD.d, {
                  text: BD[0].text
                })
              }, BD[0].id) : (0, qD.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: zD("smpShop:ready")
              }), RD && (0, qD.jsx)("small", {
                children: zD("smpShop:recentMessages", {
                  count: BD.length
                })
              })]
            }), fD && RD && (0, qD.jsx)(kD.e, {
              level: 3,
              surface: "panel",
              className: "SmpStatusHistory",
              children: BD.map((DD => (0, qD.jsx)("div", {
                children: (0, qD.jsx)(iD.d, {
                  text: DD.text
                })
              }, DD.id)))
            })]
          })
        })
      })
    }
    var jF = FD(2742),
      tF = FD(38746);
    const eF = "\x1floadout";

    function yF(DD) {
      const JD = [];
      for (const FD in DD) {
        const kD = DD[FD].loadout;
        kD && JD.push({
          categoryKey: FD,
          config: kD
        })
      }
      return JD.sort(((DD, JD) => hF(DD.config) - hF(JD.config)))
    }

    function hF(DD) {
      return "gun" === DD.slot ? 0 : DD.tier
    }

    function rF(DD) {
      const JD = [];
      for (const FD of (0, gD.o)(DD)) DD[FD].loadout ? JD.includes(eF) || JD.push(eF) : JD.push(FD);
      return JD
    }

    function GF(DD, JD) {
      const FD = [];
      for (const kD in DD) {
        const sD = DD[kD].loadout;
        (null === sD || void 0 === sD ? void 0 : sD.kind) === JD && FD.push({
          key: kD,
          item: DD[kD],
          meta: sD
        })
      }
      return FD.sort(((DD, JD) => {
        const FD = LF(DD.meta) - LF(JD.meta);
        return 0 !== FD ? FD : DD.meta.free !== JD.meta.free ? DD.meta.free ? -1 : 1 : DD.key.localeCompare(JD.key)
      }))
    }
    const BF = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function LF(DD) {
      return "gun" === DD.kind ? BF.indexOf(DD.gunClass) : 0
    }
    const SF = ["damage", "fireRate", "accuracy"];

    function fF(DD, JD) {
      var FD, kD, sD;
      const UD = tF.d[DD];
      if (!UD) return null;
      const xD = {
        ...UD,
        ...JD
      };
      return {
        damage: xD.damage * (null !== (FD = xD.shotPelletCount) && void 0 !== FD ? FD : 1),
        fireRate: nF(xD.fireRate, null !== (kD = xD.burstCount) && void 0 !== kD ? kD : 1, null !== (sD = xD.burstDelay) && void 0 !== sD ? sD : 0),
        accuracy: -(xD.altInaccuracyStanding + xD.altInaccuracyFromShot),
        clipSize: xD.clipSize
      }
    }

    function nF(DD, JD, FD) {
      return 6e4 * JD / (6e4 / DD + (JD - 1) * FD)
    }

    function qF(DD, JD, FD, kD) {
      if ("accuracy" !== DD) return FD <= 0 ? 1 : JD / FD;
      const sD = Math.sqrt(-kD) - Math.sqrt(-FD);
      return sD <= 0 ? 1 : 1 - (Math.sqrt(-JD) - Math.sqrt(-FD)) / sD * .94
    }

    function IF(DD) {
      let {
        iconName: JD
      } = DD;
      return tD.gameBridge.lookup("isItemName", JD) ? (0, qD.jsx)(fD.c, {
        itemName: JD,
        amount: 1
      }) : (0, qD.jsx)(SD.e, {
        name: JD,
        className: "2x"
      })
    }

    function cF(DD) {
      let {
        currency: JD,
        className: FD,
        iconRef: kD
      } = DD;
      return (0, qD.jsx)("span", {
        ref: kD,
        className: FD,
        style: {
          color: JD.iconColour
        },
        children: (0, qD.jsx)(IF, {
          iconName: JD.icon
        })
      })
    }
    const CF = {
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

    function ZF(DD) {
      let {
        entry: JD,
        stats: FD,
        bars: kD,
        compared: sD,
        buy: xD,
        canAfford: dD,
        currency: uD
      } = DD;
      const {
        t: pD
      } = (0, YD.I)(), {
        meta: zD
      } = JD;
      return (0, qD.jsxs)("div", {
        className: UD()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: zD.equipped,
          LoadoutCardLocked: !zD.unlocked
        }),
        children: [!zD.unlocked && (0, qD.jsx)(SD.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, qD.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, qD.jsx)(fD.c, {
            itemName: zD.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, qD.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, qD.jsx)("b", {
            children: JD.key
          }), (0, qD.jsxs)("small", {
            children: [pD(CF[zD.gunClass]), FD && (0, qD.jsxs)(qD.Fragment, {
              children: [" \xb7 ", pD("loadoutShop:rounds", {
                count: FD.clipSize
              })]
            })]
          })]
        }), FD && kD && (0, qD.jsx)("div", {
          className: "LoadoutStats",
          children: SF.map((DD => {
            const JD = sD ? function(DD, JD) {
              const FD = Math.max(Math.abs(DD), Math.abs(JD), 1);
              return Math.abs(DD - JD) / FD < .05 ? null : DD > JD ? "better" : "worse"
            }(FD[DD], sD[DD]) : null;
            return (0, qD.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, qD.jsx)("span", {
                children: pD(`loadoutShop:${DD}`)
              }), (0, qD.jsx)("div", {
                className: "LoadoutBar",
                children: (0, qD.jsx)("i", {
                  className: UD()({
                    LoadoutBarBetter: "better" === JD,
                    LoadoutBarWorse: "worse" === JD
                  }),
                  style: {
                    width: 100 * kD[DD] + "%"
                  }
                })
              })]
            }, DD)
          }))
        }), (0, qD.jsx)(bF, {
          entry: JD,
          buy: xD,
          canAfford: dD,
          currency: uD
        })]
      })
    }

    function VF(DD) {
      let {
        entry: JD,
        buy: FD,
        canAfford: kD,
        currency: sD
      } = DD;
      const {
        meta: xD
      } = JD;
      return (0, qD.jsxs)("div", {
        className: UD()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: xD.equipped,
          LoadoutCardLocked: !xD.unlocked
        }),
        children: [!xD.unlocked && (0, qD.jsx)(SD.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, qD.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, qD.jsx)(SD.e, {
            name: xD.icon
          })
        }), (0, qD.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, qD.jsx)("b", {
            children: JD.key
          }), (0, qD.jsx)("small", {
            children: xD.description
          })]
        }), (0, qD.jsx)(bF, {
          entry: JD,
          buy: FD,
          canAfford: kD,
          currency: sD
        })]
      })
    }

    function bF(DD) {
      let {
        entry: JD,
        buy: FD,
        canAfford: kD,
        currency: sD
      } = DD;
      const {
        t: xD
      } = (0, YD.I)(), {
        meta: uD,
        item: pD
      } = JD, zD = () => {
        FD(JD.key, pD)
      };
      return (0, qD.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [uD.equipped && (0, qD.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, qD.jsx)(SD.e, {
            name: "check"
          }), xD("loadoutShop:equipped")]
        }), uD.unlocked && !uD.equipped && (0, qD.jsxs)(qD.Fragment, {
          children: [(0, qD.jsx)("span", {
            className: "LoadoutCardState",
            children: uD.free ? xD("loadoutShop:free") : xD("loadoutShop:owned")
          }), (0, qD.jsx)(dD.h, {
            className: "LoadoutCardButton",
            disabled: !kD,
            onClick: zD,
            children: xD("loadoutShop:equip")
          })]
        }), !uD.unlocked && (0, qD.jsxs)(qD.Fragment, {
          children: [(0, qD.jsxs)("span", {
            className: UD()("LoadoutPrice", {
              LoadoutPriceShort: !kD
            }),
            children: [sD && (0, qD.jsx)(cF, {
              currency: sD,
              className: "LoadoutPriceIcon"
            }), pD.cost]
          }), (0, qD.jsx)(dD.q, {
            className: "LoadoutCardButton",
            disabled: !kD,
            onClick: zD,
            children: xD("loadoutShop:unlock")
          })]
        })]
      })
    }

    function TF(DD) {
      let {
        shopInfo: JD,
        selectedCategoryKey: FD,
        selectCategory: kD,
        buy: sD,
        canAfford: UD,
        currencyAmounts: xD
      } = DD;
      const {
        t: dD
      } = (0, YD.I)(), uD = yF(JD), {
        loadout: pD,
        items: zD
      } = JD[FD], tD = DD => UD(DD, (0, jD.d)(DD, null)), eD = {
        buy: (DD, JD) => {
          tD(JD) && sD(DD, JD)
        },
        affordable: tD,
        currencyAmounts: xD
      };
      return (0, qD.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, qD.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, qD.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, qD.jsx)("h2", {
              children: dD("loadoutShop:title")
            }), (0, qD.jsx)("p", {
              children: dD("loadoutShop:subtitle")
            })]
          }), (0, qD.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: uD.map((DD => {
              var sD, UD;
              const {
                config: dD
              } = DD;
              return (0, qD.jsxs)(ED.Fragment, {
                children: ["perk" === dD.slot && (0, qD.jsx)(mF, {
                  points: dD.points,
                  reached: (null !== (sD = null === xD || void 0 === xD || null === (UD = xD[dD.pointsCurrency]) || void 0 === UD ? void 0 : UD.amount) && void 0 !== sD ? sD : 0) >= dD.points
                }), (0, qD.jsx)(KF, {
                  slot: DD,
                  items: JD[DD.categoryKey].items,
                  selected: DD.categoryKey === FD,
                  onClick: () => {
                    kD(DD.categoryKey)
                  }
                })]
              }, DD.categoryKey)
            }))
          }), (0, qD.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === pD || void 0 === pD ? void 0 : pD.slot) && (0, qD.jsx)(YF, {
              items: zD,
              ...eD
            }), "perk" === (null === pD || void 0 === pD ? void 0 : pD.slot) && (0, qD.jsxs)(qD.Fragment, {
              children: [(0, qD.jsx)("p", {
                className: "LoadoutPickerNote",
                children: dD("loadoutShop:tierPicker", {
                  tier: pD.tier,
                  points: pD.points
                })
              }), (0, qD.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: GF(zD, "perk").map((DD => (0, qD.jsx)(VF, {
                  entry: DD,
                  buy: eD.buy,
                  canAfford: tD(DD.item),
                  currency: iF(xD, DD.item)
                }, DD.key)))
              })]
            })]
          })]
        })
      })
    }

    function iF(DD, JD) {
      return JD.currency ? null === DD || void 0 === DD ? void 0 : DD[JD.currency] : void 0
    }

    function mF(DD) {
      let {
        points: JD,
        reached: FD
      } = DD;
      const {
        t: kD
      } = (0, YD.I)();
      return (0, qD.jsxs)("div", {
        className: UD()("LoadoutStep", {
          LoadoutStepReached: FD
        }),
        title: kD("loadoutShop:pointsTooltip", {
          points: JD
        }),
        children: [(0, qD.jsx)(SD.e, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, qD.jsxs)("span", {
          children: [FD && (0, qD.jsx)(SD.e, {
            name: "check"
          }), kD("loadoutShop:points", {
            points: JD
          })]
        })]
      })
    }

    function KF(DD) {
      let {
        slot: JD,
        items: FD,
        selected: kD,
        onClick: sD
      } = DD;
      const {
        t: xD
      } = (0, YD.I)(), {
        config: dD
      } = JD, uD = "gun" === dD.slot ? EF(GF(FD, "gun")) : EF(GF(FD, "perk")), pD = "gun" === dD.slot ? xD("loadoutShop:gun") : xD("loadoutShop:tier", {
        tier: dD.tier
      });
      return (0, qD.jsxs)("button", {
        type: "button",
        className: UD()("LoadoutSlot", {
          LoadoutSlotSelected: kD,
          LoadoutSlotEmpty: !uD
        }),
        "data-pad-tab": !0,
        "data-pad-selected": kD ? "true" : void 0,
        "aria-pressed": kD,
        onClick: sD,
        children: [(0, qD.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === uD || void 0 === uD ? void 0 : uD.meta.kind) && (0, qD.jsx)(fD.c, {
            itemName: uD.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === uD || void 0 === uD ? void 0 : uD.meta.kind) && (0, qD.jsx)(SD.e, {
            name: uD.meta.icon
          }), !uD && (0, qD.jsx)(SD.e, {
            name: "plus"
          })]
        }), (0, qD.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, qD.jsx)("small", {
            children: pD
          }), (0, qD.jsx)("b", {
            children: uD ? uD.key : xD("gun" === dD.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function EF(DD) {
      var JD;
      return null !== (JD = DD.find((DD => DD.meta.equipped))) && void 0 !== JD ? JD : null
    }

    function YF(DD) {
      let {
        items: JD,
        buy: FD,
        affordable: kD,
        currencyAmounts: sD
      } = DD;
      const {
        t: UD
      } = (0, YD.I)(), xD = GF(JD, "gun"), dD = EF(xD), uD = {};
      for (const {
          meta: eD
        }
        of xD) {
        const DD = jF.e.get(`${eD.gun}GunStats`),
          JD = fF(eD.gun, DD);
        JD && (uD[eD.gun] = JD)
      }
      const pD = function(DD) {
          const JD = {},
            FD = {};
          for (const sD of SF) {
            JD[sD] = -1 / 0, FD[sD] = 1 / 0;
            for (const kD in DD) JD[sD] = Math.max(JD[sD], DD[kD][sD]), FD[sD] = Math.min(FD[sD], DD[kD][sD])
          }
          const kD = {};
          for (const sD in DD) {
            kD[sD] = {};
            for (const UD of SF) kD[sD][UD] = Math.max(.06, qF(UD, DD[sD][UD], JD[UD], FD[UD]))
          }
          return kD
        }(uD),
        zD = dD ? uD[dD.meta.gun] : void 0,
        [jD, tD] = UD("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, qD.jsxs)(qD.Fragment, {
        children: [dD && (0, qD.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [jD, (0, qD.jsx)("b", {
            className: "LoadoutGold",
            children: dD.key
          }), tD]
        }), (0, qD.jsx)("div", {
          className: "LoadoutGunGrid",
          children: xD.map((DD => (0, qD.jsx)(ZF, {
            entry: DD,
            stats: uD[DD.meta.gun],
            bars: pD[DD.meta.gun],
            compared: DD.meta.equipped ? void 0 : zD,
            buy: FD,
            canAfford: kD(DD.item),
            currency: iF(sD, DD.item)
          }, DD.key)))
        })]
      })
    }
    var MF = FD(18),
      NF = FD(2481),
      aF = FD(38753),
      RF = FD(1127),
      HF = FD(6155),
      oF = FD(38756);

    function gF(DD, JD, FD) {
      const kD = DD.filter((DD => DD !== JD));
      return kD.splice(FD, 0, JD), kD
    }

    function vF(DD, JD) {
      return DD.length === JD.length && DD.every(((DD, FD) => DD === JD[FD]))
    }
    var PF = FD(38767);

    function lF(DD) {
      let {
        count: JD,
        max: FD,
        canReset: sD,
        onReset: xD,
        onDone: dD
      } = DD;
      const {
        t: uD
      } = (0, YD.I)(), [pD, zD] = (0, ED.useState)(!1);
      return (0, ED.useEffect)((() => {
        if (!pD) return;
        const DD = window.setTimeout((() => {
          zD(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(DD)
        }
      }), [pD]), (0, qD.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, qD.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: uD("bedwarsShop:editing")
        }), (0, qD.jsxs)(kD.e, {
          level: 2,
          surface: "sunken",
          as: "span",
          className: UD()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: JD >= FD
          }),
          title: uD("bedwarsShop:pinnedCount", {
            pinned: JD,
            max: FD
          }),
          children: [(0, qD.jsx)(SD.e, {
            name: "thumbs-up"
          }), JD, "/", FD]
        }), (0, qD.jsxs)(kD.e, {
          level: 2,
          surface: "raised",
          as: "button",
          type: "button",
          className: UD()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: pD
          }),
          disabled: !sD,
          "aria-label": uD("bedwarsShop:resetQuickBuy"),
          title: uD("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            pD ? (zD(!1), xD()) : zD(!0)
          },
          children: [(0, qD.jsx)(SD.e, {
            name: "rotate-left"
          }), pD && uD("bedwarsShop:resetConfirm")]
        }), (0, qD.jsxs)(kD.e, {
          level: 2,
          surface: "raised",
          as: "button",
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: dD,
          children: [(0, qD.jsx)(SD.e, {
            name: "check"
          }), uD("bedwarsShop:done")]
        })]
      })
    }
    var OF = FD(2679),
      QF = FD(38776),
      XF = FD(1896);

    function wF(DD) {
      let {
        item: JD,
        state: FD,
        currency: kD
      } = DD;
      const {
        t: sD
      } = (0, YD.I)();
      if ("done" === FD || "lost" === FD) {
        var UD;
        const DD = null === (UD = JD.bedwars) || void 0 === UD ? void 0 : UD.tiers,
          kD = void 0 !== DD && DD.owned >= DD.total;
        return (0, qD.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, qD.jsx)(SD.e, {
            name: "done" === FD ? "check" : "xmark"
          }), kD && sD("bedwarsShop:max"), !kD && JD.buyButtonText && (0, qD.jsx)(iD.d, {
            text: JD.buyButtonText
          })]
        })
      }
      return (0, qD.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [kD && (0, qD.jsx)(cF, {
          currency: kD,
          className: "BedwarsTilePriceIcon"
        }), (0, qD.jsx)("b", {
          children: (0, jD.d)(JD, null)
        }), "short" === FD && (0, qD.jsx)(SD.e, {
          name: "lock"
        })]
      })
    }

    function WF(DD) {
      let {
        paid: JD,
        price: FD
      } = DD;
      return (0, qD.jsxs)("span", {
        className: "BedwarsTileChipIn",
        children: [(0, qD.jsx)("span", {
          className: "BedwarsTileChipInFill",
          style: {
            width: 100 * JD / FD + "%"
          }
        }), (0, qD.jsxs)("b", {
          children: [JD, "/", FD]
        })]
      })
    }

    function AF(DD) {
      var JD;
      let {
        item: FD
      } = DD;
      return (0, qD.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, qD.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [FD.image && (0, qD.jsx)(ID, {
            item: FD
          }), (null !== (JD = FD.amount) && void 0 !== JD ? JD : 0) > 1 && (0, qD.jsx)("b", {
            className: "BedwarsTileAmount",
            children: FD.amount
          })]
        })
      })
    }

    function Dk(DD) {
      var JD, FD, sD, xD, dD, uD;
      let {
        itemKey: pD,
        keyCode: zD,
        touch: jD,
        item: tD,
        state: eD,
        currency: yD,
        waiting: hD,
        actions: rD
      } = DD;
      const {
        t: GD
      } = (0, YD.I)(), BD = (0, ED.useRef)(null), LD = (0, ED.useRef)({
        itemKey: pD,
        state: eD,
        actions: rD
      });
      LD.current = {
        itemKey: pD,
        state: eD,
        actions: rD
      };
      const fD = (0, ED.useRef)(null),
        nD = (0, ED.useRef)(0),
        ID = (0, ED.useRef)(0),
        cD = (0, ED.useRef)(null),
        CD = (0, ED.useRef)(!1),
        ZD = !0 === (null === (JD = tD.bedwars) || void 0 === JD ? void 0 : JD.stackable),
        VD = null === (FD = tD.bedwars) || void 0 === FD ? void 0 : FD.board,
        bD = () => {
          var DD, JD;
          window.clearTimeout(nD.current), window.clearInterval(ID.current), null === (DD = cD.current) || void 0 === DD || DD.abort(), cD.current = null, fD.current = null, null === (JD = BD.current) || void 0 === JD || JD.classList.remove("BedwarsTileHolding")
        };
      (0, ED.useEffect)((() => bD), []);
      return (0, qD.jsxs)("button", {
        ref: BD,
        type: "button",
        className: UD()("BedwarsTile", `BedwarsTile-${eD}`),
        "data-key-code": null !== zD && void 0 !== zD ? zD : void 0,
        "aria-disabled": "done" === eD || "lost" === eD || void 0,
        "data-pad-repeat": null !== (sD = (0, RD.b)(tD)) && void 0 !== sD ? sD : void 0,
        "data-pad-repeat-wait": hD || void 0,
        onPointerDown: DD => {
          if (DD.button > 0 || (0, aD.n)(DD.nativeEvent)) return;
          bD(), CD.current = !1, fD.current = {
            x: DD.clientX,
            y: DD.clientY
          };
          const JD = "mouse" !== DD.pointerType;
          nD.current = window.setTimeout((() => {
            (DD => {
              const JD = BD.current;
              if (!fD.current || !JD) return;
              const FD = ZD && "buy" === LD.current.state;
              if ((FD || DD) && (CD.current = !0, DD && LD.current.actions.showTip(LD.current.itemKey, JD), FD && LD.current.actions.attempt(LD.current.itemKey, JD, !1))) {
                JD.classList.add("BedwarsTileHolding");
                const DD = new AbortController;
                window.addEventListener("pointerdown", bD, {
                  capture: !0,
                  signal: DD.signal
                }), window.addEventListener("blur", bD, {
                  signal: DD.signal
                }), document.addEventListener("visibilitychange", bD, {
                  signal: DD.signal
                }), cD.current = DD;
                let FD = 0;
                ID.current = window.setInterval((() => {
                  (++FD > 16 || !LD.current.actions.attempt(LD.current.itemKey, JD, !0)) && bD()
                }), 250)
              }
            })(JD)
          }), 380)
        },
        onPointerMove: DD => {
          const JD = fD.current;
          !JD || CD.current || (0, XF.e)(JD, DD) || window.clearTimeout(nD.current)
        },
        onPointerUp: bD,
        onPointerCancel: bD,
        onPointerLeave: DD => {
          bD(), "mouse" === DD.pointerType && rD.showTip(null, null)
        },
        onPointerEnter: DD => {
          "mouse" === DD.pointerType && BD.current && rD.showTip(pD, BD.current)
        },
        onContextMenu: DD => {
          DD.preventDefault()
        },
        onClick: DD => {
          const JD = CD.current && DD.detail > 0;
          DD.detail > 0 && (CD.current = !1), JD || BD.current && rD.attempt(pD, BD.current, !1)
        },
        children: [(zD || jD || tD.badge) && (0, qD.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [zD && (0, qD.jsx)(OF.c, {
            keyCode: zD,
            padHidesKey: !0
          }), jD && (0, qD.jsx)(kD.e, {
            level: 2,
            surface: "raised",
            as: "span",
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: DD => {
              DD.stopPropagation()
            },
            onClick: DD => {
              DD.stopPropagation(), rD.showTip(pD, BD.current)
            },
            children: (0, qD.jsx)(SD.e, {
              name: "circle-info"
            })
          }), tD.badge && (0, qD.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, qD.jsx)(iD.d, {
              text: tD.badge.text
            })
          })]
        }), (null === (xD = tD.bedwars) || void 0 === xD ? void 0 : xD.tiers) && (0, qD.jsx)(QF.e, {
          owned: tD.bedwars.tiers.owned,
          total: tD.bedwars.tiers.total
        }), (0, qD.jsx)(AF, {
          item: tD
        }), (0, qD.jsxs)("span", {
          className: "BedwarsTileName",
          children: [VD && GD(`bedwarsShop:${VD}`), !VD && (0, qD.jsx)(iD.d, {
            text: null !== (dD = tD.customTitle) && void 0 !== dD ? dD : pD
          })]
        }), VD && (0, qD.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, qD.jsx)(iD.d, {
            text: tD.description
          })
        }), (null === (uD = tD.bedwars) || void 0 === uD ? void 0 : uD.chipIn) && (0, qD.jsx)(WF, {
          paid: tD.bedwars.chipIn.paid,
          price: tD.bedwars.chipIn.price
        }), (0, qD.jsx)(wF, {
          item: tD,
          state: eD,
          currency: yD
        })]
      })
    }

    function Jk(DD) {
      DD.animate([{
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

    function Fk(DD) {
      var JD, FD;
      let {
        itemKey: kD,
        item: sD,
        className: xD,
        corner: dD,
        extra: uD,
        bar: pD,
        ...zD
      } = DD;
      return (0, qD.jsxs)("button", {
        type: "button",
        className: UD()("BedwarsTile", "BedwarsEditTile", xD),
        onContextMenu: DD => {
          DD.preventDefault()
        },
        ...zD,
        children: [(0, qD.jsx)("span", {
          className: "BedwarsTileCorner",
          children: dD
        }), uD, (null === (JD = sD.bedwars) || void 0 === JD ? void 0 : JD.tiers) && (0, qD.jsx)(QF.e, {
          owned: sD.bedwars.tiers.owned,
          total: sD.bedwars.tiers.total
        }), (0, qD.jsx)(AF, {
          item: sD
        }), (0, qD.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, qD.jsx)(iD.d, {
            text: null !== (FD = sD.customTitle) && void 0 !== FD ? FD : kD
          })
        }), pD]
      })
    }

    function kk(DD) {
      let {
        shopInfo: JD,
        categoryKey: FD,
        editable: sD,
        draft: xD,
        setDraft: dD,
        touch: uD,
        tileStateOf: pD,
        currencyOf: zD,
        keyCodes: jD
      } = DD;
      const {
        t: tD
      } = (0, YD.I)(), eD = sD.maxPins, [yD, hD] = (0, ED.useState)(null), rD = null !== yD && xD.includes(yD) ? yD : null, GD = function(DD) {
        const [JD, FD] = (0, ED.useState)(null), kD = (0, ED.useRef)(null), sD = (0, ED.useRef)(null), UD = (0, ED.useRef)(!1), xD = (0, ED.useRef)(DD);
        return xD.current = DD, (0, ED.useEffect)((() => () => {
          var DD;
          null === (DD = sD.current) || void 0 === DD || DD.abort()
        }), []), {
          dragging: JD,
          ghostRef: kD,
          onPointerDown: (DD, JD) => {
            var dD;
            if (UD.current = !1, JD.button > 0 || (0, aD.n)(JD.nativeEvent)) return;
            null === (dD = sD.current) || void 0 === dD || dD.abort();
            const uD = new AbortController;
            sD.current = uD;
            const pD = {
                x: JD.clientX,
                y: JD.clientY
              },
              zD = JD.pointerId;
            let jD = !1;
            window.addEventListener("pointermove", (JD => {
              if (JD.pointerId !== zD || !jD && (0, XF.e)(pD, JD)) return;
              jD || (jD = !0, FD({
                pin: DD,
                x: JD.clientX,
                y: JD.clientY
              }));
              const sD = kD.current;
              sD && (sD.style.left = `${JD.clientX}px`, sD.style.top = `${JD.clientY}px`), xD.current(DD, JD.clientX, JD.clientY)
            }), {
              signal: uD.signal
            });
            const tD = DD => {
              DD.pointerId === zD && (uD.abort(), jD && (UD.current = !0, FD(null)))
            };
            window.addEventListener("pointerup", tD, {
              signal: uD.signal
            }), window.addEventListener("pointercancel", tD, {
              signal: uD.signal
            })
          },
          endsDrag: () => {
            const DD = UD.current;
            return UD.current = !1, DD
          }
        }
      }(((DD, JD, FD) => {
        var kD;
        const sD = null === (kD = document.elementFromPoint(JD, FD)) || void 0 === kD ? void 0 : kD.closest("[data-qb-slot]"),
          UD = sD ? Math.min(Number(sD.dataset.qbSlot), xD.length - 1) : -1; - 1 !== UD && xD[UD] !== DD && dD(gF(xD, DD, UD))
      })), BD = JD[FD].items;
      if (FD !== sD.categoryKey) return (0, qD.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, oF.G)(BD).map((DD => {
          var JD;
          const FD = BD[DD],
            kD = null === (JD = FD.bedwars) || void 0 === JD ? void 0 : JD.pin,
            sD = void 0 !== kD && xD.includes(kD);
          return (0, qD.jsx)(Fk, {
            itemKey: DD,
            item: FD,
            className: UD()({
              BedwarsEditTilePinned: sD,
              BedwarsEditTileOff: void 0 === kD || !sD && xD.length >= eD
            }),
            "aria-disabled": void 0 === kD || void 0,
            "aria-pressed": sD,
            corner: null,
            bar: (0, qD.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, qD.jsx)(SD.e, {
                name: sD ? "check" : "plus"
              }), tD(sD ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: DD => {
              const JD = void 0 === kD ? null : function(DD, JD, FD) {
                return DD.includes(JD) ? DD.filter((DD => DD !== JD)) : DD.length < FD ? [...DD, JD] : null
              }(xD, kD, eD);
              JD ? dD(JD) : Jk(DD.currentTarget)
            }
          }, DD)
        }))
      });
      const LD = function(DD) {
          const JD = new Map;
          for (const {
              categoryKey: kD,
              tab: sD
            }
            of(0, oF.k)(DD)) {
            if (null === sD || "quickBuy" === sD) continue;
            const UD = DD[kD].items;
            for (const DD in UD) {
              var FD;
              const sD = null === (FD = UD[DD].bedwars) || void 0 === FD ? void 0 : FD.pin;
              void 0 === sD || JD.has(sD) || JD.set(sD, {
                categoryKey: kD,
                itemKey: DD
              })
            }
          }
          return JD
        }(JD),
        fD = xD.flatMap((DD => {
          const FD = LD.get(DD);
          return FD ? [{
            pin: DD,
            ...FD,
            item: JD[FD.categoryKey].items[FD.itemKey]
          }] : []
        })),
        nD = function(DD) {
          return (0, oF.G)(DD).filter((JD => {
            var FD;
            return void 0 === (null === (FD = DD[JD].bedwars) || void 0 === FD ? void 0 : FD.pin)
          }))
        }(BD),
        cD = Math.max(0, eD - fD.length),
        CD = GD.dragging && LD.get(GD.dragging.pin),
        ZD = DD => {
          null !== rD && dD(gF(xD, rD, Math.min(DD, xD.length - 1))), hD(null)
        };
      return (0, qD.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [fD.map(((DD, JD) => {
          var FD, sD;
          let {
            pin: eD,
            itemKey: yD,
            item: BD
          } = DD;
          const LD = uD ? null : null !== (FD = jD[JD]) && void 0 !== FD ? FD : null;
          return (0, qD.jsx)(Fk, {
            itemKey: yD,
            item: BD,
            className: UD()("BedwarsEditTileMovable", `BedwarsTile-${pD(BD)}`, {
              BedwarsEditTileSelected: rD === eD,
              BedwarsEditTileDragging: (null === (sD = GD.dragging) || void 0 === sD ? void 0 : sD.pin) === eD
            }),
            "data-qb-slot": JD,
            "data-pad-key": `quickBuy-${eD}`,
            "aria-pressed": rD === eD,
            corner: (0, qD.jsxs)(qD.Fragment, {
              children: [LD && (0, qD.jsx)(OF.c, {
                keyCode: LD,
                padHidesKey: !0
              }), uD && (0, qD.jsx)(SD.e, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, qD.jsx)(kD.e, {
              level: 2,
              as: "span",
              className: "BedwarsEditRemove",
              "aria-label": tD("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: DD => {
                DD.stopPropagation()
              },
              onClick: DD => {
                DD.stopPropagation(), hD(null), dD(xD.filter((DD => DD !== eD)))
              },
              children: (0, qD.jsx)(SD.e, {
                name: "xmark"
              })
            }),
            bar: (0, qD.jsx)(wF, {
              item: BD,
              state: pD(BD),
              currency: zD(BD)
            }),
            onPointerDown: DD => {
              GD.onPointerDown(eD, DD)
            },
            onClick: () => {
              GD.endsDrag() || (null === rD || rD === eD ? hD(rD === eD ? null : eD) : ZD(JD))
            }
          }, eD)
        })), nD.map(((DD, JD) => {
          var FD;
          const kD = BD[DD],
            sD = uD ? null : null !== (FD = jD[fD.length + JD]) && void 0 !== FD ? FD : null;
          return (0, qD.jsx)(Fk, {
            itemKey: DD,
            item: kD,
            className: UD()("BedwarsEditTileLocked", `BedwarsTile-${pD(kD)}`),
            "data-qb-slot": fD.length + JD,
            title: tD("bedwarsShop:luckyLocked"),
            corner: (0, qD.jsxs)(qD.Fragment, {
              children: [sD && (0, qD.jsx)(OF.c, {
                keyCode: sD,
                padHidesKey: !0
              }), kD.badge && (0, qD.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, qD.jsx)(iD.d, {
                  text: kD.badge.text
                })
              })]
            }),
            extra: (0, qD.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, qD.jsx)(SD.e, {
                name: "lock"
              })
            }),
            bar: (0, qD.jsx)(wF, {
              item: kD,
              state: pD(kD),
              currency: zD(kD)
            }),
            onClick: DD => {
              null === rD ? Jk(DD.currentTarget) : ZD(xD.length - 1)
            }
          }, DD)
        })), Array.from({
          length: cD
        }, ((DD, JD) => (0, qD.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": fD.length + nD.length + JD,
          children: (0, qD.jsx)(SD.e, {
            name: "plus"
          })
        }, JD))), GD.dragging && CD && (0, qD.jsx)("span", {
          ref: GD.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: GD.dragging.x,
            top: GD.dragging.y
          },
          children: (0, qD.jsx)(ID, {
            item: JD[CD.categoryKey].items[CD.itemKey]
          })
        })]
      })
    }
    var sk = FD(2751);
    const Uk = {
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
      xk = new Map([
        [sk.f, "shield-halved"],
        [sk.j, "gavel"],
        [sk.n, "hammer"]
      ]);

    function dk(DD) {
      let {
        tabs: JD,
        labels: FD,
        named: sD,
        selectedCategoryKey: xD,
        selectCategory: dD,
        traderDot: uD,
        disabled: pD,
        editKey: zD,
        manageLobby: jD
      } = DD;
      const {
        t: tD
      } = (0, YD.I)();
      return (0, qD.jsxs)("nav", {
        className: UD()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: sD
        }),
        "data-pad-tabs": "2",
        children: [JD.map(((DD, JD) => {
          var zD;
          const {
            categoryKey: jD,
            tab: tD
          } = DD, eD = jD === xD, yD = FD[JD];
          return (0, qD.jsxs)(kD.e, {
            level: 2,
            surface: "raised",
            as: "button",
            type: "button",
            className: UD()("BedwarsShopTab", {
              BedwarsShopTabSelected: eD
            }),
            "aria-label": sD ? void 0 : yD,
            title: sD ? void 0 : yD,
            "aria-pressed": eD,
            disabled: pD(DD),
            "data-pad-tab": !0,
            "data-pad-selected": eD ? "true" : void 0,
            "data-pad-default-focus": eD && (0, RD.e)(jD) || void 0,
            onClick: () => {
              dD(jD)
            },
            children: [(0, qD.jsx)(SD.e, {
              name: null === tD ? null !== (zD = xk.get(jD)) && void 0 !== zD ? zD : "list" : Uk[tD]
            }), sD && (0, qD.jsx)("span", {
              className: "BedwarsShopTabName",
              children: yD
            }), (0, oF.y)(tD) && !eD && uD && (0, qD.jsx)(bD.d, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, jD)
        })), zD && (0, qD.jsx)(kD.e, {
          level: 2,
          surface: "raised",
          as: "button",
          type: "button",
          className: UD()("BedwarsShopTab", {
            BedwarsShopTabSelected: zD.editing
          }),
          "aria-label": tD(zD.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: tD(zD.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": zD.editing,
          disabled: zD.disabled,
          onClick: zD.toggle,
          children: (0, qD.jsx)(SD.e, {
            name: zD.editing ? "check" : "pen"
          })
        }), jD && (0, qD.jsx)(kD.e, {
          level: 2,
          surface: "raised",
          as: "button",
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": tD("lobbyManageEntry:manageLobby"),
          title: tD("lobbyManageEntry:manageLobby"),
          onClick: jD,
          "data-pad-destructive": !0,
          children: (0, qD.jsx)(SD.e, {
            name: "users-gear"
          })
        })]
      })
    }

    function uk(DD) {
      var JD;
      const FD = function(DD) {
          var JD;
          const FD = (0, oF.k)(DD).find((DD => {
              let {
                tab: JD
              } = DD;
              return "quickBuy" === JD
            })),
            kD = FD && (null === (JD = DD[FD.categoryKey].bedwars) || void 0 === JD ? void 0 : JD.quickBuy);
          return FD && kD ? {
            categoryKey: FD.categoryKey,
            ...kD
          } : null
        }(DD),
        [kD, sD] = (0, ED.useState)(null),
        UD = (0, ED.useRef)(kD);
      UD.current = kD;
      const xD = null === FD || void 0 === FD ? void 0 : FD.pins,
        dD = (0, ED.useRef)(xD);
      dD.current = xD;
      const [uD, pD] = (0, ED.useState)(null), zD = () => {
        var DD;
        const JD = UD.current;
        if (!JD) return null;
        const FD = null !== (DD = dD.current) && void 0 !== DD ? DD : JD.from;
        return vF(JD.pins, JD.from) || vF(JD.pins, FD) ? null : (tD.gameBridge.send("saveBedwarsQuickBuy", {
          pins: JD.pins
        }), FD)
      }, jD = () => {
        const DD = zD();
        DD && pD(DD), sD(null)
      }, eD = null !== FD;
      (0, ED.useEffect)((() => {
        !eD && UD.current && jD()
      }), [eD]), (0, ED.useEffect)((() => () => {
        zD()
      }), []);
      const yD = null !== uD && void 0 !== xD && vF(xD, uD);
      return uD && !yD && pD(null), {
        editable: FD,
        saving: yD,
        draft: null !== (JD = null === kD || void 0 === kD ? void 0 : kD.pins) && void 0 !== JD ? JD : null,
        setDraft: DD => {
          sD((JD => JD && {
            from: JD.from,
            pins: DD
          }))
        },
        start: () => {
          FD && sD({
            from: FD.pins,
            pins: [...FD.pins]
          })
        },
        finish: jD
      }
    }

    function pk(DD) {
      let {
        scrollerRef: JD
      } = DD;
      const FD = (0, ED.useRef)(null),
        sD = (0, ED.useRef)(null);
      (0, ED.useEffect)((() => {
        const DD = JD.current,
          kD = FD.current,
          UD = sD.current;
        if (!DD || !kD || !UD) return;
        const xD = () => {
          const JD = DD.clientHeight / Math.max(1, DD.scrollHeight);
          kD.classList.toggle("BedwarsShopScrollbarIdle", DD.scrollHeight - DD.clientHeight <= 1);
          const FD = Math.max(28, Math.round(kD.clientHeight * Math.min(1, JD))),
            sD = Math.max(1, DD.scrollHeight - DD.clientHeight);
          UD.style.height = `${FD}px`, UD.style.transform = `translateY(${Math.round((kD.clientHeight-FD)*DD.scrollTop/sD)}px)`
        };
        xD(), DD.addEventListener("scroll", xD, {
          passive: !0
        });
        const dD = new ResizeObserver(xD);
        return dD.observe(DD), DD.firstElementChild && dD.observe(DD.firstElementChild), () => {
          DD.removeEventListener("scroll", xD), dD.disconnect()
        }
      }), [JD]);
      return (0, qD.jsx)("div", {
        ref: FD,
        className: "BedwarsShopScrollbar",
        onPointerDown: DD => {
          const FD = JD.current,
            kD = sD.current;
          if (!FD || !kD || DD.target !== DD.currentTarget) return;
          const UD = DD.clientY < kD.getBoundingClientRect().top;
          FD.scrollBy({
            top: (UD ? -1 : 1) * FD.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, qD.jsx)(kD.e, {
          level: 2,
          surface: "control",
          ref: sD,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: DD => {
            const kD = JD.current,
              UD = FD.current,
              xD = sD.current;
            if (!kD || !UD || !xD) return;
            DD.preventDefault(), DD.stopPropagation(), xD.setPointerCapture(DD.pointerId);
            const dD = DD.clientY,
              uD = kD.scrollTop,
              pD = (kD.scrollHeight - kD.clientHeight) / Math.max(1, UD.clientHeight - xD.offsetHeight),
              zD = DD => {
                kD.scrollTop = uD + (DD.clientY - dD) * pD
              },
              jD = () => {
                xD.removeEventListener("pointermove", zD), xD.removeEventListener("pointerup", jD), xD.removeEventListener("pointercancel", jD)
              };
            xD.addEventListener("pointermove", zD), xD.addEventListener("pointerup", jD), xD.addEventListener("pointercancel", jD)
          }
        })
      })
    }
    var zk = FD(38785),
      jk = FD(2340),
      tk = FD(38779);

    function ek(DD) {
      let {
        currencyAmounts: JD,
        fx: FD,
        onFxEnd: kD
      } = DD;
      return (0, qD.jsx)("div", {
        className: "BedwarsShopWallet",
        children: JD && yk(Object.keys(JD)).map((DD => {
          const sD = JD[DD];
          return sD.hidden ? null : (0, qD.jsx)(hk, {
            currency: DD,
            info: sD,
            fx: FD.filter((JD => JD.currency === DD)),
            onFxEnd: kD
          }, DD)
        }))
      })
    }

    function yk(DD) {
      const JD = DD => {
        const JD = tk.c.indexOf(DD);
        return -1 === JD ? tk.c.length : JD
      };
      return [...DD].sort(((DD, FD) => JD(DD) - JD(FD)))
    }

    function hk(DD) {
      var JD;
      let {
        currency: FD,
        info: sD,
        fx: xD,
        onFxEnd: dD
      } = DD;
      const uD = (0, ED.useRef)(null),
        pD = (0, ED.useRef)(null);
      (0, jk.i)(FD, pD);
      const zD = (0, jk.l)(FD, sD.amount),
        jD = null === (JD = xD.findLast((DD => null === DD.amount))) || void 0 === JD ? void 0 : JD.id;
      return (0, ED.useEffect)((() => {
        var DD;
        void 0 !== jD && (null === (DD = uD.current) || void 0 === DD || DD.animate([{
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
      }), [jD]), (0, qD.jsxs)(kD.e, {
        level: 2,
        surface: "sunken",
        as: "span",
        ref: uD,
        className: UD()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === zD
        }),
        title: FD,
        children: [(0, qD.jsx)(cF, {
          currency: sD,
          className: "BedwarsShopChipIcon",
          iconRef: pD
        }), (0, qD.jsx)("b", {
          children: (0, zk.e)(zD, 4)
        }), xD.map((DD => (0, qD.jsx)("i", {
          className: null === DD.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            dD(DD.id)
          },
          children: null !== DD.amount && `-${DD.amount}`
        }, DD.id)))]
      })
    }
    var rk = FD(38792);
    const Gk = ["upgrades", "luckyUpgrades"],
      Bk = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function Lk(DD) {
      var JD, FD, sD;
      const {
        shopInfo: xD,
        selectedCategoryKey: dD,
        selectCategory: uD,
        canAfford: pD,
        currencyAmounts: zD,
        awaitingPurchase: tD,
        message: eD,
        renderCategoryRows: yD,
        manageLobby: hD
      } = DD, {
        t: rD
      } = (0, YD.I)(), {
        isTouchScreen: GD
      } = (0, MF.p)(["isTouchScreen"]), BD = !0 === (null === (JD = (0, PF.h)()) || void 0 === JD ? void 0 : JD.goldDot), LD = (0, ED.useContext)(aF.d), SD = (0, RF.n)(oF.g), fD = (0, oF.c)(xD, SD), {
        rows: nD,
        scrolls: cD
      } = (0, oF.z)(xD, fD), CD = (0, ED.useRef)(null), ZD = (0, ED.useRef)(0), [VD, bD] = (0, ED.useState)(null), [TD, mD] = (0, ED.useState)([]), [KD, MD] = (0, ED.useState)([]), ND = uk(xD), aD = ND.draft, RD = (0, oF.k)(xD), HD = (0, ED.useRef)(null), oD = RD.map((DD => {
        var JD;
        let {
          categoryKey: FD,
          tab: kD
        } = DD;
        return rD(null === kD ? null !== (JD = xD[FD].customTitle) && void 0 !== JD ? JD : FD : `bedwarsShop:${kD}`)
      })), gD = function(DD, JD) {
        const [FD, kD] = (0, ED.useState)(""), [sD, UD] = (0, ED.useState)("measureIcons"), xD = (0, ED.useRef)(0);
        return (0, ED.useLayoutEffect)((() => {
          const JD = DD.current,
            FD = null === JD || void 0 === JD ? void 0 : JD.querySelector(".BedwarsShopWallet");
          if (!JD || !FD) return;
          const sD = new ResizeObserver((() => {
            kD(`${JD.offsetWidth}:${FD.offsetWidth}`)
          }));
          return sD.observe(JD), sD.observe(FD), () => {
            sD.disconnect()
          }
        }), [DD]), (0, ED.useLayoutEffect)((() => {
          UD("measureIcons")
        }), [FD, JD]), (0, ED.useLayoutEffect)((() => {
          const JD = DD.current;
          JD && 0 !== JD.offsetWidth && ("measureIcons" === sD ? (xD.current = JD.offsetHeight, UD("measureNames")) : "measureNames" === sD && UD(JD.offsetHeight > xD.current || JD.scrollWidth > JD.clientWidth + 1 ? "icons" : "names"))
        }), [sD, FD, DD]), "names" === sD || "measureNames" === sD
      }(HD, [...oD, hD && "manageLobby", ND.editable && "editQuickBuy", aD && "editing"].join()), vD = null === (FD = RD.find((DD => DD.categoryKey === dD))) || void 0 === FD ? void 0 : FD.tab, PD = (0, oF.v)(null !== vD && void 0 !== vD ? vD : null), lD = xD[dD].items, OD = (0, oF.m)(lD), QD = (0, oF.G)(lD), XD = (0, oF.N)(xD, dD, SD), wD = DD => pD(DD, (0, jD.d)(DD, null)), WD = DD => DD.currency ? null === zD || void 0 === zD ? void 0 : zD[DD.currency] : void 0, AD = (0, ED.useRef)({
        props: DD,
        items: lD,
        selectedTab: vD
      });
      AD.current = {
        props: DD,
        items: lD,
        selectedTab: vD
      }, (0, ED.useEffect)((() => {
        var DD;
        null === (DD = CD.current) || void 0 === DD || DD.scrollTo({
          top: 0
        }), bD(null)
      }), [dD]), (0, HF.c)((DD => !GD && Bk.includes(DD.code) && !DD.ctrlKey && !DD.altKey && !DD.metaKey && !(0, NF.isTypingInInput)()), (DD => {
        var JD, FD;
        (DD.stopPropagation(), DD.repeat) || (null === (JD = CD.current) || void 0 === JD || null === (FD = JD.querySelector(`.BedwarsTile[data-key-code="${DD.code}"]`)) || void 0 === FD || FD.click())
      }));
      const DJ = DD => {
          mD((JD => [...JD, DD]))
        },
        JJ = {
          attempt: (DD, JD, FD) => {
            const {
              props: kD,
              items: sD,
              selectedTab: UD
            } = AD.current, xD = sD[DD];
            if (!xD) return !1;
            if (FD && kD.awaitingPurchase) return !0;
            const dD = (0, jD.d)(xD, null),
              uD = (0, oF.K)(xD, kD.canAfford(xD, dD));
            if ("buy" !== uD) return JD.animate([{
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
            }), "short" === uD && xD.currency && DJ({
              id: ZD.current++,
              currency: xD.currency,
              amount: null
            }), !1;
            kD.buy(DD, xD), JD.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), xD.currency && dD > 0 && DJ({
              id: ZD.current++,
              currency: xD.currency,
              amount: dD
            });
            const pD = JD.querySelector(".BedwarsTileArtBox");
            if (pD && UD && !Gk.includes(UD)) {
              const DD = pD.getBoundingClientRect(),
                JD = {
                  id: ZD.current++,
                  item: xD,
                  left: DD.left,
                  top: DD.top,
                  size: DD.width,
                  drop: window.innerHeight - DD.top
                };
              MD((DD => [...DD, JD]))
            }
            return !0
          },
          showTip: (DD, JD) => {
            if (null === DD || null === JD) return void bD(null);
            const FD = JD.getBoundingClientRect();
            bD({
              itemKey: DD,
              left: FD.left + FD.width / 2,
              top: FD.top,
              bottom: FD.bottom
            })
          }
        },
        FJ = (DD, JD, FD) => {
          var kD;
          const sD = lD[JD];
          return (0, qD.jsx)(Dk, {
            itemKey: JD,
            keyCode: null !== (kD = Bk[FD]) && void 0 !== kD ? kD : null,
            touch: GD,
            item: sD,
            state: (0, oF.K)(sD, wD(sD)),
            currency: WD(sD),
            waiting: tD,
            actions: JJ
          }, DD)
        },
        kJ = ND.editable,
        sJ = kJ && {
          editing: null !== aD,
          disabled: ND.saving,
          toggle: () => {
            null === aD ? ND.start() : ND.finish(), uD(kJ.categoryKey)
          }
        },
        UJ = VD ? lD[VD.itemKey] : void 0;
      (0, rk.h)(void 0 !== UJ, bD);
      const xJ = {
        "--bwRows": nD,
        "--bwCols": fD.columns,
        "--bwTileMinW": `${fD.minTileWidth}px`,
        "--bwRepeat": "250ms"
      };
      return (0, qD.jsxs)("div", {
        className: UD()("BedwarsShopHost", {
          BedwarsShopTouch: GD,
          BedwarsShopScrolls: cD,
          BedwarsShopFullTiles: fD.fullTiles
        }),
        style: xJ,
        children: [(0, qD.jsxs)(kD.e, {
          level: 3,
          surface: "panel",
          className: UD()("BedwarsShop", {
            BedwarsShopEditing: aD
          }),
          children: [(0, qD.jsx)("div", {
            ref: LD,
            className: "BedwarsShopClose"
          }), (0, qD.jsxs)("header", {
            ref: HD,
            className: "BedwarsShopHead",
            children: [(0, qD.jsx)(dk, {
              tabs: RD,
              labels: oD,
              named: gD,
              selectedCategoryKey: dD,
              selectCategory: uD,
              traderDot: BD,
              disabled: DD => {
                let {
                  categoryKey: JD,
                  tab: FD
                } = DD;
                return null !== aD && ! function(DD, JD) {
                  return "quickBuy" === DD || Object.values(JD).some((DD => {
                    var JD;
                    return void 0 !== (null === (JD = DD.bedwars) || void 0 === JD ? void 0 : JD.pin)
                  }))
                }(FD, xD[JD].items)
              },
              editKey: sJ,
              manageLobby: hD
            }), aD && kJ && sJ && (0, qD.jsx)(lF, {
              count: aD.length,
              max: kJ.maxPins,
              canReset: !vF(aD, kJ.defaults),
              onReset: () => {
                ND.setDraft([...kJ.defaults])
              },
              onDone: sJ.toggle
            }), !aD && (0, qD.jsx)(ek, {
              currencyAmounts: zD,
              fx: TD,
              onFxEnd: DD => {
                mD((JD => JD.filter((JD => JD.id !== DD))))
              }
            })]
          }), (0, qD.jsxs)(kD.e, {
            level: 2,
            surface: "sunken",
            className: "BedwarsShopMain",
            children: [(0, qD.jsx)("div", {
              ref: CD,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              onScroll: () => {
                bD(null)
              },
              children: (0, qD.jsxs)("div", {
                className: UD()("BedwarsShopWellInner", {
                  BedwarsShopWellChipIn: (0, oF.r)(lD)
                }),
                children: [PD && (0, qD.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: yD()
                }), OD.length > 0 && (0, qD.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": OD.length
                  },
                  children: OD.map(((DD, JD) => {
                    let {
                      stat: FD,
                      itemKey: kD
                    } = DD;
                    return FJ(FD, kD, JD)
                  }))
                }), aD && kJ && !PD && (0, qD.jsx)(kk, {
                  shopInfo: xD,
                  categoryKey: dD,
                  editable: kJ,
                  draft: aD,
                  setDraft: ND.setDraft,
                  touch: GD,
                  tileStateOf: DD => (0, oF.K)(DD, wD(DD)),
                  currencyOf: WD,
                  keyCodes: Bk
                }, dD), !aD && !PD && (0, qD.jsx)("div", {
                  className: UD()("BedwarsShopGrid", {
                    BedwarsShopGridTransposed: null !== XD
                  }),
                  style: null === XD ? void 0 : {
                    "--bwGridRows": XD
                  },
                  children: QD.map(((DD, JD) => FJ(DD, DD, OD.length + JD)))
                })]
              })
            }), (0, qD.jsx)(pk, {
              scrollerRef: CD
            })]
          }), eD]
        }), VD && UJ && (0, qD.jsxs)(kD.e, {
          level: 3,
          surface: "page",
          className: UD()("BedwarsShopTip", {
            BedwarsShopTipBelow: VD.top < 120
          }),
          style: {
            "--bwTipX": `${VD.left}px`,
            top: VD.top < 120 ? VD.bottom : VD.top
          },
          children: [(0, qD.jsx)("b", {
            children: (0, qD.jsx)(iD.d, {
              text: null !== (sD = UJ.customTitle) && void 0 !== sD ? sD : VD.itemKey
            })
          }), (0, qD.jsx)(iD.d, {
            text: UJ.description
          })]
        }), KD.map((DD => (0, qD.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: DD.left,
            top: DD.top,
            width: DD.size,
            height: DD.size,
            "--bwDrop": `${DD.drop}px`
          },
          onAnimationEnd: () => {
            MD((JD => JD.filter((JD => JD.id !== DD.id))))
          },
          children: DD.item.image && (0, qD.jsx)(ID, {
            item: DD.item
          })
        }, DD.id)))]
      })
    }

    function Sk(DD) {
      let {
        currency: JD,
        info: FD,
        smaller: kD,
        show: sD
      } = DD;
      const xD = (0, ED.useRef)(null);
      (0, jk.i)(JD, xD, sD);
      const dD = (0, jk.l)(JD, FD.amount);
      return (0, qD.jsxs)("div", {
        className: UD()("ShopCurrencyDiv", {
          SmallText: kD
        }),
        children: [(0, qD.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, qD.jsx)("div", {
            ref: xD,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: FD.iconColour
            },
            children: (0, qD.jsx)(IF, {
              iconName: FD.icon
            })
          }), "\xa0", (0, zk.e)(dD, 6)]
        }), void 0 !== FD.subtext && FD.subtext.length > 0 && (0, qD.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, qD.jsx)(iD.d, {
            text: FD.subtext
          })
        })]
      })
    }
    var fk = FD(791);
    class nk {
      constructor(DD) {
        this.info = DD
      }
      static fromShopInfo(DD) {
        const JD = {};
        for (const FD in DD) {
          const kD = !0 === DD[FD].redDot && !0 !== DD[FD].forceRemoveRedDot;
          JD[FD] = {
            redDot: kD,
            items: {}
          };
          for (const sD in DD[FD].items) {
            const kD = DD[FD].items[sD],
              UD = !0 === kD.redDot && !0 !== kD.forceRemoveRedDot;
            JD[FD].items[sD] = {
              redDot: UD
            }
          }
        }
        return new nk(JD)
      }
      anyCategoryHasRedDots() {
        for (const DD in this.info)
          if (this.categoryHasRedDot(DD)) return !0;
        return !1
      }
      doesCategoryExist(DD) {
        return !(0, LD.B)(this.info[DD])
      }
      categoryHasRedDot(DD) {
        return !0 === this.info[DD].redDot
      }
      updateCategoryRedDot(DD, JD) {
        this.info[DD].redDot = JD
      }
      doesItemExist(DD, JD) {
        return this.doesCategoryExist(DD) && !(0, LD.B)(this.info[DD].items[JD])
      }
      itemHasRedDot(DD, JD) {
        return !0 === this.info[DD].items[JD].redDot
      }
      updateItemRedDot(DD, JD, FD) {
        this.info[DD].items[JD].redDot = FD
      }
      shallowCopy() {
        return new nk(this.info)
      }
    }

    function qk(DD, JD) {
      return `${DD}\x1f${JD}`
    }

    function Ik(DD, JD, FD) {
      const kD = nk.fromShopInfo(DD);
      for (const dD in DD) {
        var sD;
        if (FD.doesCategoryExist(dD)) {
          (null === (sD = JD[dD]) || void 0 === sD ? void 0 : sD.redDot) === DD[dD].redDot && kD.updateCategoryRedDot(dD, FD.categoryHasRedDot(dD));
          for (const sD in DD[dD].items) {
            var UD, xD;
            FD.doesItemExist(dD, sD) && ((null === (UD = JD[dD]) || void 0 === UD || null === (xD = UD.items[sD]) || void 0 === xD ? void 0 : xD.redDot) === DD[dD].items[sD].redDot && kD.updateItemRedDot(dD, sD, FD.itemHasRedDot(dD, sD)))
          }
        }
      }
      return kD
    }

    function ck(DD, JD, FD, kD, sD) {
      if (null !== JD && !kD) return JD;
      if (null === FD || !DD[FD] || sD && !kD) {
        const JD = (0, oF.p)(DD);
        return JD.length > 0 ? JD[0] : null
      }
      return FD
    }

    function Ck(DD, JD, FD) {
      if ((0, LD.B)(DD) || 0 === Object.keys(DD).length) return {
        shopInfo: {},
        redDotInfo: nk.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: kD,
        autoSelectCategory: sD
      } = function(DD) {
        const JD = fk.siteUsedData[fk.siteUsed].adConfig.showRewardedAds,
          FD = {};
        let kD = null;
        for (const sD in DD) {
          const UD = DD[sD],
            xD = {};
          let dD = !1;
          for (const DD in UD.items) {
            const FD = UD.items[DD];
            (0, jD.n)(FD, JD) && (xD[DD] = FD, dD = !0)
          }
          dD && (FD[sD] = {
            ...UD,
            items: xD
          }, !0 === UD.autoSelectCategory && (kD = sD))
        }
        return {
          shopInfo: FD,
          autoSelectCategory: kD
        }
      }(DD);
      return {
        shopInfo: kD,
        redDotInfo: Ik(kD, JD.shopInfo, JD.redDotInfo),
        selectedCategoryKey: ck(kD, sD, JD.selectedCategoryKey, FD, (0, oF.t)(kD) && !(0, oF.t)(JD.shopInfo))
      }
    }

    function Zk(DD, JD, FD, kD, sD) {
      const UD = {},
        xD = (DD, JD, xD, dD) => {
          var uD, pD;
          const zD = qk(DD, JD),
            tD = null !== (uD = FD[zD]) && void 0 !== uD ? uD : FD[JD];
          if (null !== (pD = dD.userInput) && void 0 !== pD && pD.type) switch (dD.userInput.type) {
            case "dropdown": {
              var eD;
              const DD = !tD || !dD.userInput.dropdownOptions.some((DD => (0, jD.h)(DD) === tD)),
                JD = dD.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === xD || void 0 === xD || null === (eD = xD.userInput) || void 0 === eD ? void 0 : eD.type) || JSON.stringify(xD.userInput.dropdownOptions) !== JSON.stringify(dD.userInput.dropdownOptions)),
                FD = dD.userInput,
                kD = !(0, LD.B)(FD.initialValue) && FD.dropdownOptions.some((DD => (0, jD.h)(DD) === FD.initialValue));
              var yD;
              if (DD || JD)
                if (kD) UD[zD] = null !== (yD = dD.userInput.initialValue) && void 0 !== yD ? yD : null;
                else dD.userInput.dropdownOptions.length > 0 ? UD[zD] = (0, jD.h)(dD.userInput.dropdownOptions[0]) : UD[zD] = null;
              else UD[zD] = tD;
              return
            }
            case "text":
            case "number":
              var hD, rD, GD;
              if ((null === xD || void 0 === xD ? void 0 : xD.userInput) !== dD.userInput) UD[zD] = null !== (hD = null !== (rD = dD.userInput.initialValue) && void 0 !== rD ? rD : tD) && void 0 !== hD ? hD : "";
              else UD[zD] = null !== (GD = null !== tD && void 0 !== tD ? tD : dD.userInput.initialValue) && void 0 !== GD ? GD : "";
              return;
            case "color":
              var BD, SD, fD;
              if ((null === xD || void 0 === xD ? void 0 : xD.userInput) !== dD.userInput) UD[zD] = null !== (BD = null !== (SD = dD.userInput.initialValue) && void 0 !== SD ? SD : tD) && void 0 !== BD ? BD : "#000000";
              else UD[zD] = null !== (fD = null !== tD && void 0 !== tD ? tD : dD.userInput.initialValue) && void 0 !== fD ? fD : "#000000";
              return;
            case "player": {
              const DD = (0, jD.k)(kD, sD, dD.userInput);
              return void(tD && DD.includes(tD) ? UD[zD] = tD : UD[zD] = DD.length > 0 ? DD[0] : null)
            }
          }
        };
      for (const uD in DD)
        for (const FD in DD[uD].items) {
          var dD;
          const kD = DD[uD].items[FD];
          xD(uD, FD, null === (dD = JD[uD]) || void 0 === dD ? void 0 : dD.items[FD], kD)
        }
      return UD
    }
    const Vk = (0, ED.memo)((function(DD) {
      let {
        show: JD,
        LegacySidebar: FD
      } = DD;
      const {
        t: sD
      } = (0, YD.I)(), pD = (0, eD.h)("players", mk), zD = (0, eD.h)("players", Kk), LD = (0, HD.e)(), [SD, fD] = (0, ED.useState)({
        shopInfo: {},
        userInputsPerItem: {},
        redDotInfo: nk.fromShopInfo({}),
        currencyAmounts: {},
        selectedCategoryKey: null,
        onBoughtInfo: null,
        awaitingPurchase: !1
      }), nD = (0, ED.useRef)(""), cD = (0, ED.useRef)(null), KD = (0, ED.useRef)(0), MD = (0, ED.useRef)(void 0), ND = (0, ED.useRef)(null), vD = (0, ED.useRef)(SD), PD = (0, ED.useRef)(null), lD = (0, ED.useRef)(!1), OD = SD.redDotInfo.anyCategoryHasRedDots(), [QD, XD] = (0, ED.useState)(null), wD = (0, ED.useRef)(!1);
      let WD = !1,
        AD = 0,
        DJ = 0;
      if (SD.currencyAmounts) {
        for (const DD in SD.currencyAmounts) {
          var JJ;
          const JD = SD.currencyAmounts[DD];
          JD.hidden || (AD++, (null === (JJ = JD.subtext) || void 0 === JJ ? void 0 : JJ.length) > 0 && DJ++)
        }
        WD = AD + DJ > 4
      }(0, ED.useEffect)((() => {
        CD.h.zj("showShopIconRedDot", OD, !0)
      }), [OD]), (0, ED.useEffect)((() => {
        tD.gameBridge.send("setShopOpen", JD), JD || (clearTimeout(MD.current), fD((DD => DD.awaitingPurchase ? {
          ...DD,
          awaitingPurchase: !1
        } : DD)))
      }), [JD]), (0, ED.useEffect)((() => () => {
        tD.gameBridge.send("setShopOpen", !1), clearTimeout(MD.current)
      }), []), (0, ED.useEffect)((() => {
        var DD;
        vD.current = SD, (0, PF.d)((null !== (DD = PD.current) && void 0 !== DD ? DD : SD).shopInfo, SD.currencyAmounts)
      }), [SD]), (0, ED.useEffect)((() => {
        if (null === QD) return;
        return (0, aD.e)("pointerdown", (DD => {
          const JD = DD.target;
          null !== JD && void 0 !== JD && JD.closest(".ShopItem") || XD(null)
        }))
      }), [QD]);
      const FJ = DD => {
          fD((JD => ({
            ...JD,
            ...DD
          })))
        },
        kJ = DD => {
          var JD;
          clearTimeout(null === (JD = SD.onBoughtInfo) || void 0 === JD ? void 0 : JD.timeout);
          const FD = setTimeout((() => {
            FJ({
              onBoughtInfo: null
            })
          }), gD.b);
          nD.current = DD, FJ({
            onBoughtInfo: {
              text: DD,
              timeout: FD,
              categoryKey: cD.current
            }
          })
        },
        sJ = DD => {
          const JD = Ck(DD, SD, !0);
          return (0 === Object.keys(JD.shopInfo).length || lD.current && !(0, oF.t)(JD.shopInfo)) && xD.d.closePage(uD.n.SHOP), {
            ...JD,
            userInputsPerItem: Zk(JD.shopInfo, SD.shopInfo, SD.userInputsPerItem, pD, zD)
          }
        },
        UJ = () => {
          var DD;
          return null !== (DD = PD.current) && void 0 !== DD ? DD : SD
        },
        xJ = DD => {
          const JD = UJ(),
            FD = Ck(DD, JD, !1);
          PD.current = FD, (0, PF.d)(FD.shopInfo, vD.current.currencyAmounts);
          const kD = FD.redDotInfo.anyCategoryHasRedDots();
          kD !== JD.redDotInfo.anyCategoryHasRedDots() && CD.h.zj("showShopIconRedDot", kD, !0)
        },
        dJ = () => {
          const DD = PD.current;
          null !== DD && (PD.current = null, fD((JD => {
            const FD = Zk(DD.shopInfo, JD.shopInfo, JD.userInputsPerItem, pD, zD);
            return {
              ...JD,
              ...DD,
              userInputsPerItem: FD
            }
          })))
        },
        uJ = (DD, JD, FD) => {
          const kD = SD.selectedCategoryKey,
            sD = qk(kD, DD),
            UD = null !== FD && void 0 !== FD ? FD : SD.userInputsPerItem[sD],
            xD = {
              categoryKey: kD,
              itemKey: DD,
              userInput: UD
            };
          if (cD.current = kD, JD.isRewardedAd) {
            if (Date.now() - KD.current < 5e3) return;
            (0, GD._)((() => {
              var FD, kD, UD;
              console.log("bought rewarded ad");
              const dD = PD.current,
                uD = (null !== dD && void 0 !== dD ? dD : vD.current).shopInfo,
                pD = xD.categoryKey ? null === (FD = uD[xD.categoryKey]) || void 0 === FD ? void 0 : FD.items[DD] : null;
              if (!pD || !pD.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (kD = JD.userInput) || void 0 === kD ? void 0 : kD.type) === (null === pD || void 0 === pD || null === (UD = pD.userInput) || void 0 === UD ? void 0 : UD.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: zD,
                userInputsPerItem: jD
              } = vD.current, eD = jJ.current;
              xD.userInput = (null === dD ? jD : Zk(dD.shopInfo, zD, jD, eD.playerIds, eD.localPlayerId))[sD], tD.gameBridge.send("buyShopItem", xD), JD.onBoughtMessage && kJ(JD.onBoughtMessage)
            })), KD.current = Date.now()
          } else {
            tD.gameBridge.send("buyShopItem", xD), FJ({
              awaitingPurchase: !0
            }), clearTimeout(MD.current), MD.current = setTimeout((() => {
              ND.current = null, FJ({
                awaitingPurchase: !1
              })
            }), 1e3);
            const DD = (0, jD.d)(JD, UD);
            if (ND.current = null, !isNaN(DD) && (0, gD.j)(SD.currencyAmounts, JD.currency)) {
              0 !== DD && (ND.current = {
                currency: JD.currency,
                amountBefore: SD.currencyAmounts[JD.currency].amount
              });
              const FD = {
                ...SD.currencyAmounts
              };
              FD[JD.currency].amount -= DD, FJ({
                currencyAmounts: FD
              })
            }
            JD.onBoughtMessage && kJ(JD.onBoughtMessage)
          }
        },
        pJ = (DD, JD) => {
          if (null === JD || !DD.shopInfo[JD]) return DD;
          let FD = DD.redDotInfo;
          return FD.categoryHasRedDot(JD) && (FD.updateCategoryRedDot(JD, !1), FD = FD.shallowCopy()), {
            ...DD,
            selectedCategoryKey: JD,
            redDotInfo: FD
          }
        },
        zJ = DD => {
          dJ(), fD((JD => pJ(JD, DD)))
        };
      (0, ZD.f)(RD.k, (() => {
        dJ(), fD((DD => {
          const JD = (0, RD.n)((0, oF.p)(DD.shopInfo), DD.selectedCategoryKey, (JD => (0, RD.i)(DD.shopInfo[JD].items)));
          return JD === DD.selectedCategoryKey ? DD : pJ(DD, JD)
        }))
      })), (0, ZD.f)("showShopFromServer", (DD => {
        let {
          toggle: FD,
          zF: kD
        } = DD;
        const sD = 0 !== Object.keys(UJ().shopInfo).length;
        kD && zJ(kD), !sD || FD && JD ? xD.d.closePage(uD.n.SHOP) : xD.d.openPage(uD.n.SHOP)
      })), (0, ZD.f)(gD.k, (DD => {
        zJ(DD), xD.d.openPage(uD.n.SHOP)
      })), (0, ZD.f)("closeShopOnDamaged", (() => {
        JD && xD.d.close()
      })), (0, ZD.f)("overShopInfo", (DD => {
        kJ(DD)
      })), (0, VD.j)("currencyAmounts", (DD => {
        var JD;
        const FD = ND.current;
        FD && (null === DD || void 0 === DD || null === (JD = DD[FD.currency]) || void 0 === JD ? void 0 : JD.amount) === FD.amountBefore ? FJ({
          currencyAmounts: DD
        }) : (ND.current = null, FJ({
          currencyAmounts: DD,
          awaitingPurchase: !1
        }))
      })), (0, VD.j)("shopInfo", (DD => {
        JD ? FJ({
          ...sJ(DD),
          awaitingPurchase: !1
        }) : xJ(DD)
      })), (0, ED.useLayoutEffect)((() => {
        JD && (lD.current = (0, oF.t)(UJ().shopInfo), dJ())
      }), [JD]);
      const jJ = (0, ED.useRef)({
        playerIds: pD,
        localPlayerId: zD
      });
      (0, ED.useEffect)((() => {
        jJ.current.playerIds === pD && jJ.current.localPlayerId === zD || (jJ.current = {
          playerIds: pD,
          localPlayerId: zD
        }, JD ? fD((DD => {
          const JD = sJ(DD.shopInfo);
          return {
            ...DD,
            ...JD
          }
        })) : xJ(UJ().shopInfo))
      }), [pD, zD]);
      const eJ = SD.selectedCategoryKey,
        yJ = (0, AJ.g)(),
        hJ = (DD, JD) => (0, gD.f)(SD.currencyAmounts, DD, JD),
        rJ = (DD, JD) => {
          var FD, sD, xD;
          const uD = qk(eJ, DD),
            pD = SD.shopInfo[eJ].items[DD],
            zD = yJ ? pD : function(DD) {
              var JD, FD, kD, sD, UD;
              const xD = DD.ifHyperRankUnsold;
              if (!xD) return DD;
              return {
                ...DD,
                canBuy: null !== (JD = xD.canBuy) && void 0 !== JD ? JD : DD.canBuy,
                buyButtonText: null !== (FD = xD.buyButtonText) && void 0 !== FD ? FD : DD.buyButtonText,
                customTitle: null !== (kD = xD.customTitle) && void 0 !== kD ? kD : DD.customTitle,
                description: null !== (sD = xD.description) && void 0 !== sD ? sD : DD.description,
                hidden: null !== (UD = xD.hidden) && void 0 !== UD ? UD : DD.hidden
              }
            }(pD);
          if (zD.hidden) return null;
          const tD = SD.userInputsPerItem[uD],
            eD = (0, jD.d)(zD, tD),
            GD = hJ(zD, eD),
            BD = zD.enchant,
            LD = BD ? (0, hD.Cb)(null !== (FD = zD.customTitle) && void 0 !== FD ? FD : DD, {
              colour: hD.xb[BD.tier]
            }) : null !== (sD = zD.customTitle) && void 0 !== sD ? sD : DD,
            fD = JD => {
              const FD = null !== JD && void 0 !== JD ? JD : tD,
                kD = void 0 !== JD ? (0, jD.d)(zD, JD) : eD;
              hJ(zD, kD) && null !== FD && uJ(DD, zD, JD);
              let sD = SD.redDotInfo;
              sD.itemHasRedDot(eJ, DD) && (sD.updateItemRedDot(eJ, DD, !1), sD = sD.shallowCopy()), FJ({
                redDotInfo: sD
              })
            };
          return zD.hyperRankOffer && !zD.userInput ? (0, qD.jsx)(mD.b, {
            title: LD,
            buttonText: zD.buyButtonText,
            onClick: () => {
              fD()
            }
          }, uD) : (0, qD.jsxs)(kD.e, {
            level: 3,
            size: "medium",
            interactive: !zD.userInput && GD,
            className: UD()("ShopItem", {
              ShopItemNoInput: !zD.userInput,
              ShopItemNoInputCanBuy: !zD.userInput && GD,
              ShopItemNoInputSelected: zD.isSelected,
              ShopItemEnchant: !!BD
            }),
            "data-pad-focusable": !zD.userInput || void 0,
            "data-pad-unavailable": !zD.userInput && !GD || void 0,
            "data-pad-repeat": null !== (xD = (0, RD.b)(zD)) && void 0 !== xD ? xD : void 0,
            "data-pad-repeat-wait": SD.awaitingPurchase || void 0,
            onClick: () => {
              if (BD && wD.current) {
                if (QD !== uD) return void XD(uD);
                XD(null)
              }
              zD.userInput || fD()
            },
            onPointerDown: DD => {
              BD && (wD.current = (0, rD.t)(DD))
            },
            onPointerEnter: DD => {
              BD && !(0, rD.t)(DD) && XD(uD)
            },
            onPointerLeave: DD => {
              BD && !(0, rD.t)(DD) && XD((DD => DD === uD ? null : DD))
            },
            style: {
              zIndex: Object.keys(SD.shopInfo[eJ].items).length - JD
            },
            children: [SD.redDotInfo.itemHasRedDot(eJ, DD) && (0, qD.jsx)(bD.d, {
              top: "-6px",
              right: "-6px"
            }), zD.badge && (0, qD.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, qD.jsx)("div", {
                className: UD()("ShopBadgeMain", zD.badge.type),
                children: (0, qD.jsx)(iD.d, {
                  text: zD.badge.text
                })
              })
            }), (0, qD.jsx)("div", {
              className: "ShopItemLeft",
              children: zD.image && (0, qD.jsx)(ID, {
                item: zD,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, qD.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, qD.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, qD.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, qD.jsx)(iD.d, {
                    text: LD
                  })
                }), (0, qD.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, qD.jsx)(iD.d, {
                    text: zD.description
                  })
                })]
              }), zD.userInput && (0, qD.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: DD => {
                  DD.stopPropagation()
                },
                children: [(0, qD.jsx)(Tk, {
                  item: zD,
                  currInput: tD,
                  updateInput: JD => {
                    ((DD, JD, FD) => {
                      const kD = qk(DD, JD),
                        sD = {
                          ...SD.userInputsPerItem
                        };
                      sD[kD] = FD, FJ({
                        userInputsPerItem: sD
                      })
                    })(eJ, DD, JD)
                  },
                  onSubmit: DD => {
                    fD(DD)
                  }
                }), ("dropdown" !== zD.userInput.type || !zD.userInput.autoSubmit) && (0, qD.jsx)(dD.h, {
                  className: "ItemCostButton",
                  disabled: !GD && null !== tD,
                  onClick: () => {
                    fD()
                  },
                  children: (0, qD.jsx)(bk, {
                    item: zD,
                    cost: eD,
                    currencyAmounts: SD.currencyAmounts
                  })
                })]
              })]
            }), !zD.userInput && (0, qD.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, qD.jsx)(bk, {
                item: zD,
                cost: eD,
                currencyAmounts: SD.currencyAmounts
              })
            }), BD && QD === uD && (0, qD.jsxs)(kD.e, {
              level: 2,
              surface: "page",
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, qD.jsx)(iD.d, {
                text: LD
              }), (0, qD.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, qD.jsx)(iD.d, {
                  text: (0, yD.c)("", BD.enchantments, BD.enchantmentData)
                })
              })]
            })]
          }, uD)
        },
        GJ = function(DD) {
          for (const JD in DD)
            if (DD[JD].smp) return !0;
          return !1
        }(SD.shopInfo),
        BJ = tJ(SD.shopInfo, eJ),
        LJ = function(DD, JD) {
          var FD;
          return !!JD && !(null === (FD = DD[JD]) || void 0 === FD || !FD.loadout)
        }(SD.shopInfo, eJ),
        SJ = () => {
          (0, oD.f)({
            page: (0, oD.b)(),
            source: "shop"
          })
        },
        fJ = (0, oF.t)(SD.shopInfo),
        nJ = fJ && JD,
        qJ = () => {
          var DD, FD;
          return (0, qD.jsxs)(qD.Fragment, {
            children: [(null === (DD = SD.shopInfo[eJ]) || void 0 === DD ? void 0 : DD.description) && (0, qD.jsx)(kD.e, {
              level: 2,
              surface: "raised",
              className: "ShopCategoryDescription",
              children: (0, qD.jsx)(iD.d, {
                text: SD.shopInfo[eJ].description
              })
            }), JD && (0, qD.jsx)("div", {
              className: "ShopItems",
              "data-pad-initial-area": !0,
              children: (0, gD.o)(null === (FD = SD.shopInfo[eJ]) || void 0 === FD ? void 0 : FD.items).map(((DD, JD) => rJ(DD, JD)))
            })]
          })
        },
        IJ = (0, qD.jsx)("div", {
          className: UD()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== SD.onBoughtInfo
          }),
          children: (0, qD.jsx)(iD.d, {
            text: nD.current
          })
        });
      return (0, qD.jsxs)(BD.c, {
        className: UD()("Menu ShopBody", {
          ShopBodyBedwars: nJ
        }),
        show: JD,
        children: [nJ && SD.shopInfo[eJ] && (0, qD.jsx)(Lk, {
          shopInfo: SD.shopInfo,
          selectedCategoryKey: eJ,
          selectCategory: zJ,
          buy: uJ,
          canAfford: hJ,
          currencyAmounts: SD.currencyAmounts,
          awaitingPurchase: SD.awaitingPurchase,
          message: IJ,
          renderCategoryRows: qJ,
          manageLobby: LD ? SJ : null
        }), 0 !== Object.keys(SD.shopInfo).length && !fJ && (0, qD.jsxs)(qD.Fragment, {
          children: [(0, qD.jsxs)("div", {
            className: "MenuSideBar",
            children: [(() => {
              const DD = DD => FD ? DD : sD(DD),
                JD = {
                  items: rF(SD.shopInfo).map((JD => {
                    var FD;
                    return JD === eF ? {
                      id: JD,
                      title: DD("loadoutShop:title"),
                      redDot: !1
                    } : {
                      id: JD,
                      title: DD(null !== (FD = SD.shopInfo[JD].customTitle) && void 0 !== FD ? FD : JD),
                      redDot: SD.redDotInfo.categoryHasRedDot(JD)
                    }
                  })),
                  link: LD ? {
                    faIcon: "users-gear",
                    title: DD("lobbyManageEntry:manageLobby"),
                    onClick: SJ
                  } : void 0,
                  selectedItemId: LJ ? eF : eJ,
                  onClick: DD => {
                    DD !== eF ? zJ(DD) : LJ || zJ(yF(SD.shopInfo)[0].categoryKey)
                  },
                  padStartsOnTab: (0, RD.e)(eJ)
                };
              return FD ? (0, qD.jsx)(FD, {
                ...JD
              }) : (0, qD.jsx)(TD.b, {
                ...JD
              })
            })(), (0, qD.jsx)("div", {
              className: "MenuSideBarFooter",
              children: SD.currencyAmounts && Object.keys(SD.currencyAmounts).map((DD => {
                const FD = SD.currencyAmounts[DD];
                return FD.hidden ? null : (0, qD.jsx)(Sk, {
                  currency: DD,
                  info: FD,
                  smaller: WD,
                  show: JD
                }, DD)
              }))
            })]
          }), (0, qD.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [GJ && (0, qD.jsx)(zF, {
              show: JD,
              shopInfo: SD.shopInfo,
              selectedCategoryKey: eJ,
              buy: (DD, JD, FD) => {
                uJ(DD, JD, FD)
              },
              canAfford: hJ,
              message: SD.onBoughtInfo
            }), LJ && JD && (0, qD.jsxs)(qD.Fragment, {
              children: [IJ, (0, qD.jsx)(TF, {
                shopInfo: SD.shopInfo,
                selectedCategoryKey: eJ,
                selectCategory: zJ,
                buy: uJ,
                canAfford: hJ,
                currencyAmounts: SD.currencyAmounts
              })]
            }), null === BJ && !LJ && (0, qD.jsxs)(qD.Fragment, {
              children: [IJ, (0, qD.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, qD.jsx)("div", {
                  className: "ShopItemsInner",
                  children: qJ()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function bk(DD) {
      let {
        item: JD,
        cost: FD,
        currencyAmounts: kD
      } = DD;
      const sD = !isNaN(FD) && 0 !== FD && (0, gD.j)(kD, JD.currency);
      let UD = null;
      return JD.buyButtonText ? UD = JD.buyButtonText : sD ? (UD = FD, JD.sell && (UD = -1 * FD), UD = UD.toString()) : 0 === FD ? UD = "Free" : JD.isRewardedAd && (UD = "Watch ad"), (0, LD.B)(UD) || " " === UD ? null : (0, qD.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [sD && (0, qD.jsx)("div", {
          style: {
            color: kD[JD.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, qD.jsx)(IF, {
            iconName: kD[JD.currency].icon
          })
        }), (0, qD.jsx)("div", {
          className: "BuyItemCost",
          children: (0, qD.jsx)(iD.d, {
            text: UD
          })
        })]
      })
    }

    function Tk(DD) {
      let {
        item: JD,
        currInput: FD,
        updateInput: kD,
        onSubmit: sD
      } = DD;
      const {
        t: UD
      } = (0, YD.I)(), xD = (0, ED.useRef)(null);
      if ((0, ED.useEffect)((() => {
          const DD = xD.current;
          DD && DD.value !== FD && document.activeElement !== DD && (DD.value = null !== FD && void 0 !== FD ? FD : "")
        }), [FD]), !JD.userInput) return null;
      let dD = JD.userInput;
      if (zD.featureFlags.sanitizeShopInput && "text" === JD.userInput.type && (dD = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === dD.type || "number" === dD.type) {
        var uD, tD;
        console.assert(void 0 !== FD, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(JD)}`);
        const DD = "text" === dD.type && dD.wordCharsOnly;
        return (0, qD.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, qD.jsx)(KD.b, {
            className: "ShopItemUserInputText",
            placeholderText: UD(dD.placeholderText),
            defaultValue: FD,
            domRef: xD,
            onValueChange: (JD, FD) => {
              !0 === DD && (JD = (0, ND.cb)(JD)), xD.current.value = JD, kD(JD)
            },
            onEnter: sD,
            type: dD.type
          }, (null !== (uD = dD.initialValue) && void 0 !== uD ? uD : "") + (null !== (tD = dD.placeholderText) && void 0 !== tD ? tD : ""))
        })
      }
      if ("dropdown" === dD.type) {
        console.assert(void 0 !== FD, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(JD)}`);
        const DD = dD.autoSubmit;
        return (0, qD.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, qD.jsx)(pD.e, {
            revealOnOpen: !0,
            options: dD.dropdownOptions.map((DD => (0, jD.h)(DD))),
            value: FD,
            onChange: JD => {
              let {
                value: FD
              } = JD;
              kD(FD), DD && sD(FD)
            }
          })
        })
      }
      return "player" === dD.type ? (0, qD.jsx)(ik, {
        userInput: dD,
        currInput: FD,
        updateInput: kD
      }) : "color" === dD.type ? (0, qD.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, qD.jsx)("input", {
          type: "color",
          value: FD,
          onChange: DD => {
            kD(DD.target.value)
          }
        })
      }) : null
    }

    function ik(DD) {
      let {
        userInput: JD,
        currInput: FD,
        updateInput: kD
      } = DD;
      const sD = (0, eD.l)("players"),
        UD = (0, eD.l)("hiddenPlayerNames"),
        xD = (0, jD.k)(sD.ids, sD.localId, JD);
      return (0, qD.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, qD.jsx)(pD.e, {
          revealOnOpen: !0,
          options: xD.map((DD => {
            const {
              name: JD
            } = sD.byId[DD];
            return {
              value: DD,
              label: null === JD ? "" : (0, MD.f)(JD, UD)
            }
          })),
          value: FD,
          onChange: DD => {
            let {
              value: JD
            } = DD;
            kD(JD)
          }
        })
      })
    }

    function mk(DD) {
      let {
        ids: JD
      } = DD;
      return JD
    }

    function Kk(DD) {
      let {
        localId: JD
      } = DD;
      return JD
    }
  },
  38730: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => tD
    });
    var kD = FD(1530),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(1902),
      dD = FD(1896),
      uD = FD(2845),
      pD = FD(2677),
      zD = FD(1349);

    function jD(DD) {
      return Array.isArray(DD) ? DD.map((DD => "object" === typeof DD && "style" in DD && DD.style ? {
        ...DD,
        style: {
          ...DD.style,
          colour: void 0,
          color: void 0
        }
      } : DD)) : DD
    }

    function tD(DD) {
      var JD, FD;
      let {
        title: sD,
        buttonText: tD,
        onClick: eD,
        analyticsClick: yD,
        touchPressOn: hD,
        compact: rD = !1
      } = DD;
      return (0, zD.jsxs)(kD.e, {
        level: 2,
        className: UD()("ShopHyperOffer", {
          Compact: rD
        }),
        "data-pad-focusable": !0,
        ...(0, xD.getAnalyticsClickAttributes)(yD),
        ...hD ? (0, dD.g)(eD, hD) : {
          onClick: eD
        },
        children: [(0, zD.jsx)(uD.e, {
          className: "ShopHyperOfferLogo"
        }), (0, zD.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, zD.jsx)(pD.d, {
            text: null !== (JD = jD(sD)) && void 0 !== JD ? JD : ""
          })
        }), !rD && void 0 !== tD && (0, zD.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, zD.jsx)(pD.d, {
            text: null !== (FD = jD(tD)) && void 0 !== FD ? FD : ""
          })
        })]
      })
    }
  },
  38335: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => jD,
      f: () => zD
    });
    var kD = FD(1447),
      sD = FD(105),
      UD = FD(6962),
      xD = FD(1385),
      dD = FD(1862),
      uD = FD(1788),
      pD = FD(1349);

    function zD(DD) {
      return sD.featureFlags.useLogin && (null !== DD.loggedInInfo || DD.isLoggedIn())
    }

    function jD(DD) {
      let {
        className: JD
      } = DD;
      const {
        t: FD
      } = (0, kD.I)(), {
        userContext: sD
      } = (0, xD.b)();
      return zD(sD) ? (0, pD.jsxs)(dD.S, {
        onClick: () => {
          (0, UD.h)(sD.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: sD.type
        },
        className: JD,
        children: [(0, pD.jsx)(uD.e, {
          name: "right-from-bracket"
        }), FD("auth:signOut")]
      }) : null
    }
  },
  38400: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => GD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(6841),
      xD = FD(1447),
      dD = FD(1788),
      uD = FD(1862),
      pD = FD(1927),
      zD = FD(1748),
      jD = FD(4292),
      tD = FD(1530),
      eD = FD(1349);
    const yD = {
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

    function hD(DD) {
      let {
        platform: JD
      } = DD;
      const FD = "youtube" === JD;
      return (0, eD.jsxs)("span", {
        className: sD()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: FD
        }),
        children: [FD && (0, eD.jsx)(jD.c, {
          variant: "white"
        }), !FD && (0, eD.jsx)(dD.e, {
          name: yD[JD].icon,
          kit: "brands"
        })]
      })
    }

    function rD(DD) {
      let {
        platform: JD,
        link: FD,
        editable: kD,
        userContext: sD,
        onLinksUpdated: jD
      } = DD;
      const {
        t: rD
      } = (0, xD.I)(), GD = yD[JD];
      if (!FD && !kD) return null;

      function BD() {
        var DD;
        if (!sD || !jD) return;
        zD.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: GD.name
            }
          },
          prefixText: UD.w[JD],
          placeholderText: "playBloxd",
          initialValue: null !== (DD = null === FD || void 0 === FD ? void 0 : FD.handle) && void 0 !== DD ? DD : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: FD ? "general:remove" : void 0
        }).getResult().then((async DD => {
          if ("notificationTornDown" !== DD && null !== DD) try {
            "submit" === DD.type ? await pD.b.setSocialLink(sD, JD, DD.value) : await pD.b.clearSocialLink(sD, JD), jD()
          } catch (FD) {
            console.error("Failed to update social link", FD), zD.NotificationProvider.showAlertPopup({
              title: FD.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (FD) {
        const DD = `@${FD.handle}`;
        return (0, eD.jsxs)(tD.e, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": GD.color
          },
          href: FD.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, eD.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, eD.jsx)(hD, {
              platform: JD
            }), (0, eD.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, eD.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: DD
              })
            })]
          }), kD && (0, eD.jsx)(tD.e, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, uD.gb)({
              stopPropagation: !0
            }),
            onClick: DD => {
              DD.stopPropagation(), DD.preventDefault(), BD()
            },
            children: (0, eD.jsx)(dD.e, {
              name: "pen-to-square"
            })
          }), !kD && (0, eD.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, eD.jsx)(dD.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, eD.jsxs)(tD.e, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": GD.color
        },
        ...(0, uD.gb)(),
        onClick: () => {
          BD()
        },
        children: [(0, eD.jsx)(hD, {
          platform: JD
        }), (0, eD.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, eD.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: GD.name
          }), (0, eD.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: rD("homePage:profileSocialLinkAdd")
          })]
        }), (0, eD.jsx)(tD.e, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, eD.jsx)(dD.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function GD(DD) {
      let {
        socialLinks: JD,
        editable: FD = !1,
        userContext: kD,
        onLinksUpdated: sD
      } = DD;
      if (!FD && 0 === JD.length) return null;
      const xD = new Map(JD.map((DD => [DD.platform, DD]))),
        dD = FD ? UD.s : JD.map((DD => DD.platform));
      return (0, eD.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, eD.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: dD.map((DD => (0, eD.jsx)(rD, {
            platform: DD,
            link: xD.get(DD),
            editable: FD,
            userContext: kD,
            onLinksUpdated: sD
          }, DD)))
        })
      })
    }
  },
  38370: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => YD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(2227),
      xD = FD(38374),
      dD = FD(66),
      uD = FD(4543),
      pD = FD(4541),
      zD = FD(693),
      jD = FD(132),
      tD = FD(424),
      eD = FD(2974),
      yD = FD(4084),
      hD = FD(1385),
      rD = FD(2100),
      GD = FD(791),
      BD = FD(1495),
      LD = FD(4332),
      SD = FD(4587),
      fD = FD(38383),
      nD = FD(4527),
      qD = FD(4532);
    const ID = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function cD() {
      (0, eD.h)({
        titleKey: "payments:logInToManageSubscription"
      })
    }
    async function CD() {
      try {
        var DD;
        const {
          offering: JD
        } = await (0, qD.getBillingClient)().getOfferings((0, yD.j)(zD.d.id).placementId);
        return null !== (DD = null === JD || void 0 === JD ? void 0 : JD.packages.find(nD.isPricedPackage)) && void 0 !== DD ? DD : null
      } catch (JD) {
        return console.warn("Billing: loading the rank plan's price failed:", JD), null
      }
    }

    function ZD(DD) {
      const {
        userContext: JD
      } = (0, hD.b)(), {
        superRankInfo: FD
      } = JD, kD = (0, UD.usePurchasesAllowed)(), sD = (0, tD.Qc)(FD), eD = DD && kD && (sD || JD.ranksMayChange), [yD, nD] = (0, dD.useState)(null), [ZD, VD] = (0, dD.useState)(!1), [bD, TD] = (0, dD.useState)(!1), [iD, mD] = (0, dD.useState)(null);
      (0, dD.useEffect)((() => {
        if (!eD) return;
        let DD = !1;
        const FD = () => {
          Promise.all([(0, qD.getBillingClient)().getSubscriptions(), CD()]).then((FD => {
            let [kD, sD] = FD;
            DD || (nD({
              for: JD,
              answer: kD,
              pkg: sD
            }), VD(!1))
          }), (JD => {
            console.error("Billing: loading the player's subscriptions failed:", JD), DD || VD(!0)
          }))
        };
        FD();
        const kD = rD.c.addRefetchListener("billing", FD);
        return () => {
          DD = !0, kD()
        }
      }), [eD, JD]);
      const KD = eD && sD && null !== yD && yD.for === JD ? function(DD, JD, FD, kD) {
        var sD;
        const {
          customerInfo: dD,
          actions: uD
        } = DD, tD = zD.o[(0, zD.k)(zD.o, JD)], eD = void 0 === tD ? void 0 : (0, jD.b)(dD.entitlements, tD.entitlementId), yD = (0, fD.e)(dD, JD, kD);
        if (void 0 === eD || null === yD) return null;
        const hD = Object.entries(dD.subscriptions).find((DD => {
          let [, JD] = DD;
          return JD.productId === eD.productId && JD.store === eD.store && !(0, pD.i)(JD.status)
        }));
        if (void 0 === hD) return null;
        const [rD, GD] = hD, BD = (0, UD.getBillingStore)(), LD = (null === FD || void 0 === FD ? void 0 : FD.productId) === GD.productId && GD.store === BD;
        return {
          key: rD,
          tierId: JD,
          info: GD,
          actions: null !== (sD = (0, jD.b)(uD, rD)) && void 0 !== sD ? sD : ID,
          date: yD,
          pkg: LD ? FD : null,
          storePage: (0, xD.f)(GD, BD)
        }
      }(yD.answer, FD.tier, yD.pkg, Date.now()) : null;

      function ED() {
        return !(0, UD.sessionActsForAccount)(JD) && (cD(), !0)
      }

      function YD(DD) {
        DD instanceof uD.d && "loginRequired" === DD.code ? cD() : mD(function(DD) {
          return DD instanceof uD.d && "storeUnavailable" === DD.code ? (console.warn("Billing: the store didn't take a subscription change:", DD), "store:subscriptionStoreUnavailable") : DD instanceof uD.d && "subscriptionActionUnavailable" === DD.code ? (console.warn("Billing: a subscription action billing no longer offers:", DD), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", DD), "store:subscriptionChangeFailed")
        }(DD))
      }
      return {
        subscription: KD,
        loadFailed: eD && sD && ZD,
        busy: bD,
        errorKey: iD,
        change: async function(DD, FD) {
          if (null === KD || bD || ED()) return;
          if (void 0 !== FD && !await FD()) return;
          TD(!0), mD(null);
          const kD = (0, qD.getBillingClient)();
          try {
            const FD = await ("cancel" === DD ? kD.cancelSubscription(KD.key) : kD.resumeSubscription(KD.key));
            nD({
              for: JD,
              answer: FD,
              pkg: KD.pkg
            }), (0, SD.e)()
          } catch (sD) {
            YD(sD)
          } finally {
            TD(!1)
          }
        },
        openManagePage: async function() {
          if (null === KD || bD || ED()) return;
          const DD = (0, GD.isDiscordClient)() ? null : window.open("", "_blank");
          TD(!0), mD(null);
          try {
            const JD = await (0, qD.getBillingClient)().subscriptionManagementUrl(KD.key, BD.g.get().getCurrentLanguageCode());
            null === DD ? await (0, LD.f)(JD) : (DD.opener = null, DD.location.href = JD)
          } catch (JD) {
            null === DD || void 0 === DD || DD.close(), YD(JD)
          } finally {
            TD(!1)
          }
        }
      }
    }
    var VD = FD(1447),
      bD = FD(1748),
      TD = FD(4814),
      iD = FD(1788),
      mD = FD(1862),
      KD = FD(1349);

    function ED(DD, JD) {
      return new Date(DD).toLocaleDateString(JD, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function YD(DD) {
      var JD;
      let {
        showing: FD = !0,
        className: kD
      } = DD;
      const {
        t: dD,
        selectedLanguage: uD
      } = (0, VD.I)(), {
        subscription: pD,
        loadFailed: zD,
        busy: jD,
        errorKey: tD,
        change: eD,
        openManagePage: hD
      } = ZD(FD);
      if (zD) return (0, KD.jsx)("div", {
        className: sD()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", kD),
        children: dD("store:subscriptionLoadFailed")
      });
      if (null === pD) return null;
      const {
        date: rD,
        info: GD,
        actions: BD,
        pkg: SD,
        storePage: fD
      } = pD, nD = rD.renews ? "store:renewsOn" : "store:endsOn", qD = ED(rD.at, (0, VD.s)(uD.code, nD)), ID = dD((0, yD.j)(pD.tierId).nameKey), cD = null !== GD.billingIssueDetectedAt, CD = null === fD ? null : dD("store:manageInStore", {
        store: xD.k[fD.store]
      }), YD = null !== (JD = null === fD || void 0 === fD ? void 0 : fD.url) && void 0 !== JD ? JD : null;
      return (0, KD.jsxs)("div", {
        className: sD()("RankSubscriptionManage", kD),
        children: [(0, KD.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [dD(nD, {
            date: qD
          }), rD.renews && null !== SD && (0, UD.subscriptionsSold)() && (0, KD.jsxs)(KD.Fragment, {
            children: [" \xb7 ", dD("store:pricePerMonth", {
              price: (0, TD.d)(SD)
            })]
          })]
        }), cD && (0, KD.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, KD.jsx)(iD.e, {
            name: "triangle-exclamation"
          }), " ", dD("store:paymentFailing", {
            rank: ID
          })]
        }), null !== CD && null === YD && (0, KD.jsx)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: CD
        }), (0, KD.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [null !== YD && (0, KD.jsx)(mD.l, {
            onClick: () => {
              (0, LD.f)(YD).catch((() => {}))
            },
            children: CD
          }), BD.manage && (0, KD.jsx)(mD.l, {
            disabled: jD,
            onClick: () => {
              hD()
            },
            children: dD(cD ? "store:updatePayment" : "payments:manageSubscription")
          }), BD.resume && (0, KD.jsx)(mD.h, {
            loading: jD,
            onClick: () => {
              eD("resume")
            },
            children: dD("store:resumeSubscription")
          }), BD.cancel && (0, KD.jsx)(mD.S, {
            loading: jD,
            onClick: () => {
              eD("cancel", (() => async function(DD, JD, FD) {
                const kD = Date.now() >= DD.info.currentPeriodEnd;
                return !0 === await bD.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: kD ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: JD
                    },
                    subtitle: {
                      rank: JD,
                      date: FD
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              }(pD, ID, ED(GD.currentPeriodEnd, (0, VD.s)(uD.code, "store:cancelKeepsUntil")))))
            },
            children: dD("store:cancelSubscription")
          })]
        }), null !== tD && (0, KD.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: dD(tD)
        })]
      })
    }
  },
  38352: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => BD
    });
    var kD = FD(66),
      sD = FD(1477),
      UD = FD(693),
      xD = FD(708),
      dD = FD(4512),
      uD = FD(1447),
      pD = FD(1748),
      zD = FD(2326),
      jD = FD(1393),
      tD = FD(1862),
      eD = FD(4893),
      yD = FD(1349);

    function hD(DD) {
      let {
        preview: JD
      } = DD;
      const {
        t: FD
      } = (0, uD.I)(), kD = (0, eD.f)(JD, "store:retiredRankRefundText"), xD = JD.premiumCurrency.toLocaleString();
      return (0, yD.jsx)(yD.Fragment, {
        children: FD("store:retiredRankRefundText", {
          time: kD,
          amount: xD,
          superFriendLimit: (0, sD.b)([UD.r.rank]),
          friendLimit: (0, sD.b)([])
        })
      })
    }

    function rD(DD, JD) {
      pD.NotificationProvider.showAlertPopup({
        title: DD,
        textOpts: JD,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function GD(DD, JD, FD) {
      const kD = JD instanceof xD.c ? JD.errorMessageForUser : null;
      null === kD && console.error(`Retired rank refund: ${DD} failed:`, JD), rD(null !== kD && void 0 !== kD ? kD : FD)
    }

    function BD(DD) {
      let {
        className: JD
      } = DD;
      const {
        t: FD
      } = (0, uD.I)(), [sD, UD] = (0, kD.useState)(!1);
      return (0, yD.jsx)(tD.l, {
        className: JD,
        loading: sD,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          UD(!0), async function() {
            let DD;
            try {
              DD = await (0, dD.k)()
            } catch (JD) {
              return void GD("loading the preview", JD, "store:rankCheckFailed")
            }
            if (!0 === await pD.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, yD.jsx)(hD, {
                  preview: DD
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const DD = await (0, dD.p)();
              (await jD.userContextManager.getCurrentUserContext()).setRanks(DD.ranks), zD.premiumCurrencyWalletStore.refresh(), rD("store:retiredRankRefunded", {
                title: {
                  amount: DD.premiumCurrency.toLocaleString()
                }
              })
            } catch (JD) {
              GD("refunding", JD, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            UD(!1)
          }))
        },
        children: FD("store:retiredRankRefund")
      })
    }
  },
  38835: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => FJ
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(66),
      xD = FD(4814),
      dD = FD(1978),
      uD = FD(4996),
      pD = FD(38844),
      zD = FD(1976),
      jD = FD(4090),
      tD = FD(1447),
      eD = FD(1887),
      yD = FD(4915),
      hD = FD(3132),
      rD = FD(4655),
      GD = FD(1788),
      BD = FD(1942),
      LD = FD(1530),
      SD = FD(38820),
      fD = FD(1884),
      nD = FD(2349),
      qD = FD(1984),
      ID = FD(38865),
      cD = FD(4682),
      CD = FD(38860),
      ZD = FD(1349);

    function VD(DD) {
      let {
        character: JD,
        drawn: FD,
        onDrawn: kD
      } = DD;
      const xD = (0, UD.useRef)(null);
      if ((0, UD.useContext)(CD.d)) return null;
      const dD = (0, ID.d)(JD);
      return (0, ZD.jsx)("div", {
        className: sD()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: FD
        }),
        children: (0, ZD.jsx)(UD.Suspense, {
          fallback: null,
          children: (0, ZD.jsx)(cD.b, {
            ref: xD,
            framing: "store",
            turntableFromYaw: FD ? dD.yaw : null,
            loadingCover: FD,
            onReady: () => {
              var DD, FD;
              null === (DD = xD.current) || void 0 === DD || DD.setOrbit(dD), null === (FD = xD.current) || void 0 === FD || FD.setAllCosmetics(qD.d[JD].cosmetics)
            },
            onDrawn: kD
          })
        })
      })
    }
    var bD = FD(4780),
      TD = FD(4789),
      iD = FD(4792),
      mD = FD(4941);
    const KD = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      ED = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function YD(DD) {
      var JD;
      let {
        tile: FD,
        seasonPass: kD,
        canGoLive: xD,
        live: pD,
        busy: hD,
        highlight: qD,
        onLiveStart: ID,
        onLiveEnd: cD,
        onOpen: CD,
        onAct: mD,
        onNeedRecipient: YD
      } = DD;
      const {
        t: MD
      } = (0, tD.I)(), {
        pack: ND,
        state: aD
      } = FD, RD = dD.e[ND], HD = (0, dD.i)(ND), oD = (0, nD.s)(ND), gD = rD.i[oD], vD = ED.has(oD), {
        tier: PD
      } = RD, lD = (0, iD.g)(ND), OD = "legendary" === PD || "mythic" === PD || "ultra" === PD, QD = (0, UD.useRef)(null);
      (0, fD.b)(QD, "epic" === PD || OD || vD);
      const [XD, wD] = (0, UD.useState)(!1);
      return !pD && XD && wD(!1), (0, ZD.jsxs)(LD.e, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        ref: QD,
        className: sD()("StoreCharacterCard", KD[PD], {
          StoreCharacterCardOwned: "owned" === aD || "recipientOwns" === aD,
          StoreCharacterCardGift: (0, uD.r)(aD),
          StoreCharacterCardItem: void 0 === HD
        }),
        onPointerMove: DD => {
          "mouse" !== DD.pointerType || 0 === DD.movementX && 0 === DD.movementY || !xD || pD || void 0 === HD || ID()
        },
        onPointerLeave: cD,
        children: [(0, ZD.jsx)("div", {
          className: "StoreCharacterBackdrop",
          children: gD && (0, ZD.jsx)(gD, {
            simple: !0
          })
        }), OD && (0, ZD.jsx)("div", {
          className: "StoreCharacterRays"
        }), (0, ZD.jsxs)(BD.LinkPreserveSearch, {
          className: "StoreCharacterLink",
          to: (0, zD.f)({
            kind: "pack",
            pack: ND
          }, Date.now()),
          "data-store-item": ND,
          onClick: DD => {
            (0, eD.e)(DD) && (DD.preventDefault(), CD())
          },
          children: [(0, ZD.jsxs)("div", {
            className: "StoreCharacterStage",
            children: [(0, ZD.jsx)("div", {
              className: "StoreCharacterHalo"
            }), (0, ZD.jsx)("div", {
              className: sD()("StoreCharacterFigure", {
                StoreCharacterFigureCovered: XD
              }),
              style: {
                backgroundImage: `url(${(0,nD.E)(ND)})`
              }
            }), pD && void 0 !== HD && (0, ZD.jsx)(VD, {
              character: HD,
              drawn: XD,
              onDrawn: () => {
                wD(!0)
              }
            })]
          }), (0, ZD.jsx)("div", {
            className: "StoreCharacterName",
            children: null !== (JD = RD.displayName) && void 0 !== JD ? JD : ND
          }), (0, ZD.jsxs)("div", {
            className: "StoreCharacterTierLine",
            children: [(0, ZD.jsx)(bD.e, {
              tier: PD
            }), lD && (0, ZD.jsxs)("span", {
              className: "StoreTierLabel StoreCharacterAnimated",
              children: [(0, ZD.jsx)(GD.e, {
                name: "film"
              }), MD("packPerks:badgeAnimated")]
            }), null !== kD && (0, yD.K)(kD, ND) && (0, ZD.jsx)("span", {
              className: "StoreTierLabel StoreCharacterInSeasonPass",
              children: MD("store:inBlockPass", {
                emoji: kD.emoji
              })
            })]
          })]
        }), (0, ZD.jsx)("div", {
          className: "StoreCharacterScrim"
        }), vD && (0, ZD.jsx)("span", {
          className: "StoreCharacterNew",
          children: (0, ZD.jsx)(SD.d, {})
        }), (0, ZD.jsx)(TD.e, {
          pack: ND,
          iconOnly: !0,
          className: sD()({
            PackAnimatedBadgeBelowOwned: "owned" === aD
          })
        }), "owned" === aD && (0, ZD.jsx)("span", {
          className: "StoreCharacterOwned",
          title: MD("general:owned"),
          "aria-label": MD("general:owned"),
          children: (0, ZD.jsx)(GD.e, {
            name: "check"
          })
        }), (0, ZD.jsx)("div", {
          className: "StoreCharacterPlate",
          children: (0, ZD.jsx)(uD.l, {
            state: aD,
            item: ND,
            price: (0, jD.e)(ND),
            busy: hD,
            highlight: qD,
            onAct: mD,
            onNeedRecipient: YD
          })
        })]
      })
    }

    function MD(DD) {
      let {
        tiles: JD,
        busy: FD,
        highlightItem: kD,
        onOpen: sD,
        onAct: xD,
        onNeedRecipient: dD,
        livePack: uD,
        setLivePack: pD
      } = DD;
      const [zD] = (0, UD.useState)(hD.m), jD = (0, mD.c)();
      return (0, ZD.jsx)("div", {
        className: "StoreCharacterGrid",
        children: JD.map((DD => (0, ZD.jsx)(YD, {
          tile: DD,
          seasonPass: jD,
          canGoLive: !zD,
          live: uD === DD.pack,
          busy: FD,
          highlight: kD === DD.pack,
          onLiveStart: () => {
            pD(DD.pack)
          },
          onLiveEnd: () => {
            pD((JD => JD === DD.pack ? null : JD))
          },
          onOpen: () => {
            sD(DD.pack)
          },
          onAct: () => {
            xD(DD.pack)
          },
          onNeedRecipient: dD
        }, DD.pack)))
      })
    }
    const ND = ["infernalCharacter", "wildSpiritsShark", "wildSpiritsWolfKnight"],
      aD = [
        ["edgarCharacter", "bubblesCharacter", "yetiCharacter", "camillaCharacter"],
        ["astroVex", "astroNova", "astroRex", "astroZara"],
        ["wildSpiritsKitsune", "wildSpiritsBear"],
        ["winter2026Snowman", "winter2026Jolly"],
        ["y2kRoy", "y2kTilly", "y2kEla", "y2kAlice"],
        ["springDaisy", "springHarry", "springGnome", "springPoppy"],
        ["snorklesonCharacter", "robinCharacter", "sableCharacter", "ronCharacter"]
      ].flat();
    var RD = FD(916);
    const HD = new URLSearchParams(window.location.search).has("storeFeatured"),
      oD = HD || "featured" === RD.e.store_featured_v1;
    var gD = FD(4084),
      vD = FD(38871),
      PD = FD(38879),
      lD = FD(5060),
      OD = FD(2449),
      QD = FD(1862),
      XD = FD(5069),
      wD = FD(38417),
      WD = FD(5078);

    function AD() {
      (0, WD.k)(), (0, wD.b)()
    }

    function DJ() {
      const {
        t: DD
      } = (0, tD.I)();
      return (0, ZD.jsxs)(LD.e, {
        level: 3,
        className: "GiftCardStoreTile",
        children: [(0, ZD.jsxs)("div", {
          className: "GiftCardStoreTileCard",
          "aria-hidden": !0,
          children: [(0, ZD.jsx)("span", {
            className: "GiftCardStoreTileBrand",
            children: "bloxd.io"
          }), (0, ZD.jsx)(OD.f, {
            className: "GiftCardStoreTileGem"
          }), (0, ZD.jsx)(GD.e, {
            name: "gift",
            className: "GiftCardStoreTileBow"
          })]
        }), (0, ZD.jsx)("div", {
          className: "GiftCardStoreTileText",
          children: DD("giftCard:subline")
        }), (0, ZD.jsxs)("div", {
          className: "GiftCardStoreTileButtons",
          children: [(0, ZD.jsxs)(QD.q, {
            className: "GiftCardStoreTileBuy",
            onClick: XD.b,
            ariaLabel: DD("giftCard:storeTileBuyLabel"),
            children: [DD("general:buy"), " ", (0, ZD.jsx)(GD.e, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, ZD.jsx)(QD.X, {
            className: "GiftCardStoreTileRedeem",
            onClick: AD,
            children: DD("giftCardRedeem:redeem")
          })]
        })]
      })
    }

    function JJ(DD) {
      let {
        mountAtOnce: JD,
        children: FD
      } = DD;
      const kD = (0, UD.useRef)(null),
        [sD, xD] = (0, UD.useState)(JD),
        dD = (0, vD.d)();
      return (0, UD.useLayoutEffect)((() => {
        const DD = kD.current;
        DD && DD.getBoundingClientRect().top < DD.parentElement.getBoundingClientRect().bottom && xD(!0)
      }), []), sD || dD ? (0, ZD.jsx)(ZD.Fragment, {
        children: FD
      }) : (0, ZD.jsx)("div", {
        ref: kD
      })
    }

    function FJ(DD) {
      const [JD, FD] = (0, UD.useState)(null), [kD, sD] = (0, UD.useState)(DD.hidden);
      return kD !== DD.hidden && (sD(DD.hidden), DD.hidden || FD(null)), (0, ZD.jsx)(CD.d.Provider, {
        value: DD.hidden,
        children: (0, ZD.jsx)(kJ, {
          ...DD,
          livePack: JD,
          setLivePack: FD
        })
      })
    }
    const kJ = (0, UD.memo)(sJ, ((DD, JD) => JD.hidden));

    function sJ(DD) {
      let {
        layout: JD,
        livePack: FD,
        setLivePack: kD,
        mountAtOnce: zD,
        bundleGift: jD,
        superRankTotalDays: eD,
        busy: yD,
        highlightItem: hD,
        onOpen: rD,
        onAct: GD,
        onNeedRecipient: BD,
        dailyDropTile: LD,
        dealBanner: SD,
        rankWearer: fD,
        portrait: nD
      } = DD;
      const {
        t: qD
      } = (0, tD.I)(), ID = (0, lD.n)(), cD = JD.packs.filter((DD => void 0 === (0, dD.i)(DD.pack) && !(0, dD.n)(DD.pack))), CD = JD.packs.filter((DD => void 0 !== (0, dD.i)(DD.pack))), VD = JD.packs.filter((DD => (0, dD.n)(DD.pack))), {
        featured: bD,
        rest: TD
      } = oD ? function(DD, JD) {
        const FD = new Map(DD.map((DD => [DD.pack, DD]))),
          kD = DD => DD.flatMap((DD => {
            const JD = FD.get(DD);
            return JD ? [JD] : []
          })),
          sD = kD(ND),
          UD = JD ? sD.slice(0, sD.length - sD.length % 2) : sD,
          xD = new Set([...ND, ...aD]),
          dD = DD.filter((DD => !xD.has(DD.pack)));
        return {
          featured: UD,
          rest: [...sD.slice(UD.length), ...kD(aD), ...dD]
        }
      }(CD, nD) : {
        featured: [],
        rest: CD
      }, iD = bD.length > 0, mD = iD && null !== JD.superRank && "hyper" === (0, gD.o)(Date.now()).look;
      (0, UD.useEffect)((() => {
        !HD && (0, RD.l)("store_featured_v1") && (0, RD.n)("store_featured_v1")
      }), []);
      const KD = null === FD,
        ED = null !== JD.superRank && (0, ZD.jsx)(pD.d, {
          state: JD.superRank.state,
          urgent: JD.superRank.urgent,
          daysLeft: JD.superRankDaysLeft,
          totalDays: eD,
          recipientHasSuperRank: JD.recipientHasSuperRank,
          wearer: fD,
          live: KD,
          portrait: nD,
          half: mD,
          busy: yD,
          highlight: "superRank" === hD,
          onOpen: () => {
            rD("superRank")
          },
          onAct: () => {
            GD("superRank")
          },
          onNeedRecipient: BD
        });
      return (0, ZD.jsxs)(ZD.Fragment, {
        children: [(0, ZD.jsx)(xD.c, {
          className: "StoreSuperGems",
          gift: jD,
          highlightSku: hD,
          leadingTile: LD,
          afterLeadingTile: SD
        }), ED && !mD && (0, ZD.jsxs)(ZD.Fragment, {
          children: [(0, ZD.jsx)(PD.d, {
            title: qD("store:rank")
          }), ED]
        }), iD && (0, ZD.jsxs)(ZD.Fragment, {
          children: [(0, ZD.jsx)(PD.d, {
            title: qD("store:featured")
          }), (0, ZD.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, ZD.jsxs)("div", {
              className: sD()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: mD
              }),
              style: {
                "--featuredCount": bD.length
              },
              children: [mD && ED, (0, ZD.jsx)(MD, {
                tiles: bD,
                busy: yD,
                highlightItem: hD,
                onOpen: rD,
                onAct: GD,
                onNeedRecipient: BD,
                livePack: FD,
                setLivePack: kD
              })]
            })
          })]
        }), (0, ZD.jsxs)(JJ, {
          mountAtOnce: zD,
          children: [cD.length > 0 && (0, ZD.jsxs)(ZD.Fragment, {
            children: [(0, ZD.jsx)(PD.d, {
              title: qD("store:bundles")
            }), (0, ZD.jsx)("div", {
              className: "StorePackGrid",
              children: cD.map((DD => (0, ZD.jsx)(uD.d, {
                pack: DD.pack,
                state: DD.state,
                busy: yD,
                onOpen: () => {
                  rD(DD.pack)
                },
                onAct: () => {
                  GD(DD.pack)
                },
                onNeedRecipient: BD
              }, DD.pack)))
            })]
          }), (0, ZD.jsxs)(JJ, {
            mountAtOnce: zD,
            children: [(0, ZD.jsx)(PD.d, {
              title: qD("store:characters")
            }), (0, ZD.jsx)(MD, {
              tiles: TD,
              busy: yD,
              highlightItem: hD,
              onOpen: rD,
              onAct: GD,
              onNeedRecipient: BD,
              livePack: FD,
              setLivePack: kD
            }), VD.length > 0 && (0, ZD.jsxs)(ZD.Fragment, {
              children: [(0, ZD.jsx)(PD.d, {
                title: qD("store:premiumItems")
              }), (0, ZD.jsx)(MD, {
                tiles: VD,
                busy: yD,
                highlightItem: hD,
                onOpen: rD,
                onAct: GD,
                onNeedRecipient: BD,
                livePack: FD,
                setLivePack: kD
              })]
            }), ID && (0, ZD.jsxs)(ZD.Fragment, {
              children: [(0, ZD.jsx)(PD.d, {
                title: qD("giftCard:storeTileTitle")
              }), (0, ZD.jsx)(DJ, {})]
            })]
          })]
        })]
      })
    }
  },
  38844: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => CD,
      f: () => ID
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(1477),
      dD = FD(1988),
      uD = FD(1447),
      pD = FD(1788),
      zD = FD(1530),
      jD = FD(38390),
      tD = FD(2227),
      eD = FD(38853),
      yD = FD(4996),
      hD = FD(4084),
      rD = FD(2805),
      GD = FD(5456),
      BD = FD(4972),
      LD = FD(5092),
      SD = FD(38860),
      fD = FD(4828),
      nD = FD(1349);

    function qD() {
      const {
        t: DD
      } = (0, uD.I)();
      return (0, nD.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, nD.jsxs)("li", {
          children: [(0, nD.jsx)(pD.e, {
            name: "check"
          }), (0, nD.jsx)(yD.h, {
            text: DD("store:colourfulNames")
          })]
        }), (0, nD.jsxs)("li", {
          children: [(0, nD.jsx)(pD.e, {
            name: "check"
          }), DD("store:perkCapes")]
        }), (0, nD.jsxs)("li", {
          children: [(0, nD.jsx)(pD.e, {
            name: "check"
          }), DD("store:perkNoAdverts")]
        }), (0, nD.jsxs)("li", {
          children: [(0, nD.jsx)(pD.e, {
            name: "check"
          }), DD("store:perkFriends", {
            count: (0, xD.b)(["super"])
          })]
        })]
      })
    }

    function ID(DD, JD) {
      return 1 === JD ? DD("store:oneDayLeft") : DD("store:daysLeft", {
        days: JD
      })
    }

    function cD(DD) {
      let {
        daysLeft: JD,
        totalDays: FD,
        urgent: kD
      } = DD;
      const {
        t: sD
      } = (0, uD.I)(), xD = FD > 0 ? Math.min(1, Math.max(.03, JD / FD)) : 1;
      return (0, nD.jsxs)("div", {
        className: UD()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: kD
        }),
        children: [(0, nD.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: ID(sD, JD)
        }), (0, nD.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, nD.jsx)("i", {
            style: {
              width: 100 * xD + "%"
            }
          })
        })]
      })
    }

    function CD(DD) {
      var JD;
      let {
        state: FD,
        urgent: sD,
        daysLeft: xD,
        totalDays: pD,
        recipientHasSuperRank: ID,
        busy: CD,
        highlight: ZD,
        onOpen: VD,
        onAct: bD,
        onNeedRecipient: TD,
        wearer: iD,
        live: mD,
        portrait: KD,
        half: ED = !1
      } = DD;
      const {
        t: YD
      } = (0, uD.I)(), MD = Date.now(), ND = (0, hD.o)(MD), aD = "hyper" === ND.look, RD = aD ? void 0 : eD.c, HD = (0, yD.r)(FD), oD = (0, hD.s)(MD), {
        days: gD
      } = oD.product, vD = YD("store:recipientHasSuperRank", {
        giftDays: gD
      }), PD = null === (JD = (0, jD.c)("subscribed" === FD)) || void 0 === JD ? void 0 : JD.text, lD = aD && !HD && "subscribed" !== FD && "pending" !== FD && (0, tD.subscriptionsSold)(), [OD, QD] = (0, kD.useState)(!0), XD = (0, kD.useContext)(SD.d), wD = (0, kD.useRef)(null);
      return (0, fD.c)(wD), (0, nD.jsxs)(zD.e, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        className: UD()("StoreTile StoreSuperRankTile", {
          StoreTileGift: HD,
          StoreSuperRankTileUrgent: "recharge" === FD && sD,
          StoreSuperRankTileWithChip: ID,
          StoreSuperRankTileGiftReady: "gift" === FD,
          StoreHyperRankTile: aD,
          StoreHyperRankTileHalf: ED
        }),
        ...(0, yD.n)(YD(ND.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: RD,
        onFocus: RD,
        onClick: VD,
        children: [aD && (0, nD.jsx)(GD.e, {
          className: "StoreHyperRankTileStage",
          wearer: iD,
          active: mD && !XD,
          turnable: !0
        }), !aD && (0, nD.jsx)("div", {
          className: "StoreSuperRankArt",
          style: {
            backgroundImage: `url(${ND.artUrl})`
          }
        }), HD && (0, nD.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, nD.jsxs)("div", {
          className: "StoreTileContent",
          children: [ID && (0, nD.jsx)("span", {
            className: "StoreChip StoreChipGift",
            title: vD,
            children: vD
          }), (0, nD.jsx)("div", {
            ref: wD,
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, nD.jsx)(hD.e, {
              tierId: (0, rD.i)(MD).id
            })
          }), HD && (0, nD.jsx)("div", {
            className: "StoreTilePitch",
            children: YD("store:giftPitch", {
              days: gD
            })
          }), "recharge" === FD && (0, nD.jsx)(cD, {
            daysLeft: xD,
            totalDays: pD,
            urgent: sD
          }), PD && (0, nD.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, nD.jsx)("span", {
              className: "StoreSuperRankDaysLeft",
              children: PD
            })
          }), aD && (0, nD.jsx)(BD.g, {
            portrait: KD,
            summary: ED
          }), !aD && (0, nD.jsx)(qD, {}), (0, nD.jsxs)("div", {
            className: "StoreTileActions",
            children: [lD && (0, nD.jsx)(LD.d, {
              onOfferedChange: QD
            }), (0, dD.g)(oD.product.tierId, MD) && (0, nD.jsx)(yD.l, {
              state: FD,
              item: "superRank",
              price: oD.price,
              busy: CD,
              highlight: ZD,
              quiet: lD && OD,
              onAct: bD,
              onNeedRecipient: TD
            }), "needsRecipient" === FD && (0, nD.jsx)("span", {
              className: "StoreTileNote StoreTileNoteGift",
              children: YD("store:pickRecipientFirst")
            }), "recharge" === FD && sD && (0, nD.jsx)("span", {
              className: "StoreTileNote StoreSuperRankEnding",
              children: 1 === xD ? YD("store:endsInOneDay") : YD("store:endsInDays", {
                days: xD
              })
            })]
          })]
        })]
      })
    }
  },
  38879: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => sD
    });
    var kD = FD(1349);

    function sD(DD) {
      let {
        title: JD
      } = DD;
      return (0, kD.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, kD.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: JD
        })
      })
    }
  },
  38885: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => fD
    });
    var kD = FD(66),
      sD = FD(693),
      UD = FD(1988),
      xD = FD(1447),
      dD = FD(4332),
      uD = FD(1862),
      pD = FD(2445),
      zD = FD(4996),
      jD = FD(38844),
      tD = FD(38853),
      eD = FD(38390),
      yD = FD(2227),
      hD = FD(5092),
      rD = FD(38370),
      GD = FD(4084),
      BD = FD(2805),
      LD = FD(1349);

    function SD(DD) {
      let {
        giftName: JD,
        onChooseRecipient: FD
      } = DD;
      const {
        t: kD
      } = (0, xD.I)();
      return JD ? (0, LD.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: kD("store:giftFor", {
          name: JD
        }),
        children: [pD.e, " ", kD("store:giftFor", {
          name: JD
        })]
      }) : (0, LD.jsxs)("div", {
        ...(0, uD.gb)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: FD,
        children: [pD.e, " ", kD("store:chooseRecipient")]
      })
    }

    function fD(DD) {
      return (0, BD.e)(Date.now()) ? (0, LD.jsx)(qD, {
        ...DD
      }) : (0, LD.jsx)(nD, {
        ...DD
      })
    }

    function nD(DD) {
      let {
        state: JD,
        wearer: FD,
        mode: kD,
        giftName: UD,
        busy: uD,
        highlight: pD,
        purchaseError: jD,
        onBack: yD,
        onChooseRecipient: hD,
        onAct: rD
      } = DD;
      const {
        t: BD
      } = (0, xD.I)(), fD = (0, eD.c)("gift" !== kD);
      return (0, LD.jsx)(tD.b, {
        tierId: sD.r.id,
        wearer: FD,
        onBack: yD,
        recipient: "gift" === kD && (0, LD.jsx)(SD, {
          giftName: UD,
          onChooseRecipient: hD
        }),
        cta: (0, LD.jsx)(zD.l, {
          state: JD,
          item: "superRank",
          price: (0, GD.s)(Date.now()).price,
          busy: uD,
          highlight: pD,
          onAct: rD,
          onNeedRecipient: hD
        }),
        afterCta: (0, LD.jsxs)(LD.Fragment, {
          children: [fD && (0, LD.jsx)("span", {
            className: "StoreTileNote",
            children: fD.text
          }), (null === fD || void 0 === fD ? void 0 : fD.manageUrl) && (0, LD.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: fD.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: DD => {
              (0, dD.e)(DD, fD.manageUrl)
            },
            children: BD("payments:manageSubscription")
          }), jD && (0, LD.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: BD(jD)
          })]
        })
      })
    }

    function qD(DD) {
      let {
        state: JD,
        daysLeft: FD,
        wearer: dD,
        mode: uD,
        giftName: pD,
        busy: eD,
        highlight: BD,
        purchaseError: fD,
        onBack: nD,
        onChooseRecipient: qD,
        onAct: ID
      } = DD;
      const {
        t: cD
      } = (0, xD.I)(), CD = Date.now(), ZD = "gift" !== uD, VD = ZD && "subscribed" === JD, bD = ZD && !VD && "pending" !== JD && (0, yD.subscriptionsSold)(), [TD, iD] = (0, kD.useState)(!0);
      return (0, LD.jsx)(tD.b, {
        tierId: sD.d.id,
        wearer: dD,
        onBack: nD,
        recipient: !ZD && (0, LD.jsx)(SD, {
          giftName: pD,
          onChooseRecipient: qD
        }),
        cta: (0, LD.jsxs)(LD.Fragment, {
          children: ["recharge" === JD && FD > 0 && (0, LD.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: (0, jD.f)(cD, FD)
          }), bD && (0, LD.jsx)(hD.d, {
            onOfferedChange: iD
          }), ZD && (0, LD.jsx)(rD.b, {}), !VD && (0, UD.g)(sD.d.id, CD) && (0, LD.jsx)(zD.l, {
            state: JD,
            item: "superRank",
            price: (0, GD.s)(CD).price,
            busy: eD,
            highlight: BD,
            quiet: bD && TD,
            onAct: ID,
            onNeedRecipient: qD
          })]
        }),
        afterCta: fD && (0, LD.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: cD(fD)
        })
      })
    }
  },
  38853: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => nD,
      c: () => SD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(66),
      xD = FD(1447),
      dD = FD(1455),
      uD = FD(6349),
      pD = FD(1862),
      zD = FD(3016),
      jD = FD(1788),
      tD = FD(5846),
      eD = FD(4084),
      yD = FD(5456),
      hD = FD(1349);

    function rD(DD) {
      let {
        wearer: JD
      } = DD;
      return (0, hD.jsx)(yD.e, {
        className: "HyperRankShowcase",
        wearer: JD,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var GD = FD(4972),
      BD = FD(2374);
    const LD = FD.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function SD() {
      (0, BD.f)(LD, {
        lowPriority: !1
      })
    }

    function fD() {
      const {
        t: DD
      } = (0, xD.I)(), [JD, FD] = (0, UD.useState)("starting"), kD = (0, UD.useRef)(null), sD = (0, zD.b)(), tD = (0, UD.useRef)(null), eD = (0, UD.useCallback)((() => {
        const DD = kD.current;
        null !== DD.error && DD.load();
        const JD = DD.play();
        tD.current = JD, JD.catch((DD => {
          (0, uD.c)("Failed to play Super Rank video", DD), sD.current && tD.current === JD && FD("failed")
        }))
      }), [sD]);
      return (0, UD.useEffect)((() => {
        const DD = kD.current;
        let JD;

        function FD() {
          clearTimeout(JD), JD = setTimeout(eD, 3e3)
        }
        return eD(), DD.addEventListener("ended", FD), () => {
          clearTimeout(JD), DD.removeEventListener("ended", FD)
        }
      }), [eD]), (0, hD.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, hD.jsx)("video", {
          ref: kD,
          src: `${dD.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: LD,
          muted: !0,
          playsInline: !0,
          controls: "playing" === JD,
          onPlaying: () => {
            FD("playing")
          },
          onError: () => {
            FD("failed")
          }
        }), ("failed" === JD || "loading" === JD) && (0, hD.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, hD.jsx)(pD.h, {
            ariaLabel: DD("general:play"),
            loading: "loading" === JD,
            onClick: () => {
              FD("loading"), eD()
            },
            touchPressOn: "pointerup",
            children: (0, hD.jsx)(jD.e, {
              name: "play"
            })
          })
        })]
      })
    }

    function nD(DD) {
      let {
        tierId: JD,
        wearer: FD,
        onBack: kD,
        cta: UD,
        recipient: dD,
        afterCta: uD
      } = DD;
      const {
        t: zD
      } = (0, xD.I)(), jD = "hyper" === (0, eD.j)(JD).look;
      return (0, hD.jsxs)("div", {
        className: sD()("StoreSuperRankDetail", {
          StoreHyperRankDetail: jD
        }),
        children: [(0, hD.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, hD.jsx)(pD.e, {
            className: "StoreDetailBackButton",
            onClick: kD,
            padBack: !0,
            showPress: !0,
            children: zD("general:back")
          }), (0, hD.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, hD.jsx)(eD.e, {
              tierId: JD
            })
          }), dD]
        }), (0, hD.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [jD && (0, hD.jsx)(rD, {
            wearer: FD
          }), !jD && (0, hD.jsx)(fD, {}), (0, hD.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [jD && (0, hD.jsx)(GD.e, {}), !jD && (0, hD.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, hD.jsx)(tD.e, {
                tierId: JD
              })
            }), (0, hD.jsxs)("div", {
              className: "StoreTileActions",
              children: [UD, uD]
            })]
          })]
        })]
      })
    }
  },
  38860: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => kD
    });
    const kD = (0, FD(66).createContext)(!1)
  },
  38832: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => tD
    });
    var kD = FD(66),
      sD = FD(6980),
      UD = FD(892),
      xD = FD(3132),
      dD = FD(4532),
      uD = FD(1812);
    const pD = 2e3,
      zD = 5e3,
      jD = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];

    function tD(DD, JD) {
      const [tD] = (0, kD.useState)(xD.m), [eD, yD] = (0, kD.useState)(!1);
      tD && JD && !eD && yD(!0);
      const hD = (0, uD.w)(),
        rD = tD && eD && DD && !hD;
      (0, kD.useEffect)((() => {
        if (!rD) return;
        let DD = null,
          JD = null,
          kD = null;
        const xD = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, dD.getBillingClient)().purchaseUnderWay,
          uD = () => {
            var FD;
            null === (FD = kD) || void 0 === FD || FD(), kD = null, null !== DD && (clearTimeout(DD), DD = null), null !== JD && (clearTimeout(JD), JD = null)
          },
          tD = () => {
            (0, sD.m)(!1), (0, sD.l)(!1), uD(), DD = setTimeout((() => {
              DD = null, kD = (0, UD.d)((() => {
                kD = null, xD() ? tD() : ((0, sD.m)(!0), JD = setTimeout((() => {
                  JD = null, kD = (0, UD.d)((() => {
                    kD = null, xD() ? tD() : (0, sD.l)(!0)
                  }))
                }), zD - pD), Promise.resolve().then((() => FD(6969))).then((DD => {
                  DD.startBackgroundGameSetup()
                }), (DD => {
                  console.warn("Background game setup: its chunk failed to load", DD)
                })))
              }))
            }), pD)
          };
        for (const FD of jD) window.addEventListener(FD, tD, {
          capture: !0,
          passive: !0
        });
        return tD(), () => {
          for (const DD of jD) window.removeEventListener(DD, tD, {
            capture: !0
          });
          uD(), (0, sD.m)(!1), (0, sD.l)(!1)
        }
      }), [rD])
    }
  },
  38361: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD
    });
    var kD = FD(953),
      sD = FD(4639),
      UD = FD(6535),
      xD = FD(6538);

    function dD() {
      var DD;
      return (0, sD.d)(kD.J, (null !== (DD = (0, xD.e)()) && void 0 !== DD ? DD : UD.l).settingsLine)
    }
  },
  38820: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => sD
    });
    var kD = FD(1349);

    function sD() {
      return (0, kD.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
  },
  38776: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(1349);

    function xD(DD) {
      let {
        owned: JD,
        total: FD
      } = DD;
      return FD <= 1 ? null : (0, UD.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: FD
        }, ((DD, FD) => (0, UD.jsx)("span", {
          className: sD()("TierPip", {
            Filled: FD < JD
          })
        }, FD)))
      })
    }
  },
  38871: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD
    });
    var kD = FD(66),
      sD = FD(6184);

    function UD() {
      const [DD, JD] = (0, kD.useState)(!1);
      return (0, kD.useLayoutEffect)((() => {
        let DD = !0;
        return (0, sD.g)().then((() => {
          DD && JD(!0)
        })), () => {
          DD = !1
        }
      }), []), DD
    }
  },
  38983: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD,
      e: () => dD
    });
    var kD = FD(66),
      sD = FD(892);
    const UD = 2e3,
      xD = {
        display: "none"
      };

    function dD(DD) {
      const [JD, FD] = (0, kD.useState)({
        show: DD,
        key: 0,
        hiddenKeys: []
      });
      JD.show !== DD && FD(DD ? {
        ...JD,
        show: DD
      } : {
        show: DD,
        key: JD.key + 1,
        hiddenKeys: [...JD.hiddenKeys, JD.key]
      });
      const xD = JD.hiddenKeys.length > 0;
      return (0, kD.useEffect)((() => {
        if (xD) return (0, sD.d)((() => {
          FD((DD => ({
            ...DD,
            hiddenKeys: []
          })))
        }), {
          timeoutMs: UD
        })
      }), [xD]), DD ? {
        keys: [...JD.hiddenKeys, JD.key],
        shownKey: JD.key
      } : {
        keys: JD.hiddenKeys,
        shownKey: null
      }
    }
  },
  38792: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => sD,
      e: () => xD,
      h: () => dD
    });
    var kD = FD(66);
    const sD = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDiv", "EverythingMenuBody"];
    let UD = !1;

    function xD() {
      return !UD
    }

    function dD(DD, JD) {
      const FD = (0, kD.useRef)(DD);
      FD.current = DD, (0, kD.useEffect)((() => {
        const DD = () => {
          UD = FD.current, JD(null)
        };
        return window.addEventListener("pointerdown", DD, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", DD, {
            capture: !0
          }), UD = !1
        }
      }), [JD])
    }
  },
  38587: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => yD
    });
    var kD = FD(1447),
      sD = FD(9546),
      UD = FD(12248),
      xD = FD(38592),
      dD = FD(1349);
    const uD = {
        color: 16777215,
        name: "white"
      },
      pD = {
        color: 0,
        name: "black"
      },
      zD = [uD, {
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
      }, pD],
      jD = [pD, uD];

    function tD(DD) {
      return `${DD} px`
    }

    function eD(DD) {
      return `${DD}%`
    }

    function yD(DD) {
      let {
        settings: JD,
        onChange: FD
      } = DD;
      const {
        t: uD
      } = (0, kD.I)(), pD = (DD, kD) => {
        FD((0, xD.q)(JD, DD, kD))
      }, yD = function(DD, FD) {
        let kD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tD;
        const {
          min: UD,
          max: uD,
          step: zD
        } = xD.d[DD];
        return (0, dD.jsx)(sD.f, {
          name: FD,
          min: UD,
          max: uD,
          step: zD,
          initValue: JD[DD],
          format: kD,
          onChange: JD => {
            pD(DD, JD)
          }
        }, DD)
      }, hD = (DD, FD, kD) => (0, dD.jsx)(UD.d, {
        label: DD,
        value: (0, xD.j)(JD[FD]),
        swatches: kD.map((DD => {
          let {
            color: JD,
            name: FD
          } = DD;
          return {
            colour: (0, xD.j)(JD),
            label: uD(`crosshairSettings:color_${FD}`)
          }
        })),
        customLabel: uD("crosshairSettings:customColor"),
        onChange: DD => {
          const JD = (0, xD.n)(DD);
          null !== JD && pD(FD, JD)
        }
      }), rD = ["lines", "dot", "circle"].filter((DD => JD[DD])), GD = (DD, FD, kD) => (0, dD.jsx)(sD.d, {
        label: FD,
        checked: JD[DD],
        disabled: 1 === rD.length && rD[0] === DD,
        circleInfoText: kD,
        onClick: JD => {
          pD(DD, JD)
        }
      }, DD), BD = "shapes" === JD.style;
      return (0, dD.jsxs)(dD.Fragment, {
        children: [(0, dD.jsx)(sD.e, {
          label: uD("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: uD("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: uD("crosshairSettings:styleShapes")
          }],
          value: JD.style,
          onChange: DD => {
            pD("style", DD)
          }
        }), hD(uD("crosshairSettings:color"), "color", zD), yD("opacity", uD("crosshairSettings:opacity"), eD), !BD && yD("size", uD("crosshairSettings:size"), eD), BD && (0, dD.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [GD("lines", uD("crosshairSettings:lines")), JD.lines && yD("lineLength", uD("crosshairSettings:lineLength")), JD.lines && yD("lineThickness", uD("crosshairSettings:lineThickness")), JD.lines && yD("gap", uD("crosshairSettings:gap")), JD.lines && GD("tStyle", uD("crosshairSettings:tStyle"))]
        }), BD && (0, dD.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [GD("dot", uD("crosshairSettings:dot")), JD.dot && yD("dotSize", uD("crosshairSettings:dotSize"))]
        }), BD && (0, dD.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [GD("circle", uD("crosshairSettings:circle")), JD.circle && yD("circleRadius", uD("crosshairSettings:circleRadius")), JD.circle && yD("circleThickness", uD("crosshairSettings:circleThickness"))]
        }), (0, dD.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [yD("outline", uD("crosshairSettings:outline"), (DD => DD > 0 ? tD(DD) : uD("crosshairSettings:off"))), JD.outline > 0 && hD(uD("crosshairSettings:outlineColor"), "outlineColor", jD)]
        }), GD("growOnClick", uD("crosshairSettings:growOnClick")), BD && GD("forGuns", uD("crosshairSettings:forGuns"), uD("crosshairSettings:forGunsInfo"))]
      })
    }
  },
  38599: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => SD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(66),
      xD = FD(84),
      dD = FD(18),
      uD = FD(1536),
      pD = FD(1447),
      zD = FD(1530),
      jD = FD(1862),
      tD = FD(1788),
      eD = FD(38602),
      yD = FD(38608),
      hD = FD(38587),
      rD = FD(38631),
      GD = FD(38617),
      BD = FD(1349);
    const LD = "crosshairFullScreen";

    function SD(DD) {
      let {
        settings: JD,
        touch: FD,
        backdrop: kD,
        onBackdrop: SD,
        inGame: fD,
        onChange: nD,
        onClose: qD
      } = DD;
      const {
        t: ID
      } = (0, pD.I)(), cD = (0, UD.useRef)(null);
      (0, uD.o)("popup", cD, qD),
      function(DD) {
        const JD = (0, UD.useRef)(DD);
        JD.current = DD, (0, UD.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [LD]: !0
          }, "");
          let DD = !1;
          const FD = () => {
            DD = !0, JD.current()
          };
          return window.addEventListener("popstate", FD), () => {
            var JD;
            window.removeEventListener("popstate", FD), !DD && null !== (JD = window.history.state) && void 0 !== JD && JD[LD] && window.history.back()
          }
        }), [])
      }(qD);
      const CD = (0, UD.useRef)(qD);
      CD.current = qD, (0, UD.useEffect)((() => {
        function DD(DD) {
          "Escape" === DD.key && (DD.stopPropagation(), CD.current())
        }
        return window.addEventListener("keydown", DD, !0), () => {
          window.removeEventListener("keydown", DD, !0)
        }
      }), []);
      const ZD = (0, rD.h)(JD, ".CrosshairFullScreenPanel"),
        [VD, bD] = (0, UD.useState)(!0),
        TD = VD && fD;
      (0, UD.useEffect)((() => {
        if (TD) return dD.e.set({
          crosshairGameView: !0
        }), () => {
          dD.e.set({
            crosshairGameView: !1
          })
        }
      }), [TD]);
      const [iD, mD] = (0, UD.useState)(!0);
      return (0, xD.createPortal)((0, BD.jsxs)("div", {
        ref: cD,
        className: "CrosshairFullScreen",
        style: TD ? void 0 : (0, eD.f)(kD),
        ...ZD.handlers,
        children: [(0, BD.jsx)(GD.e, {
          settings: JD,
          touch: FD,
          inEditor: !0,
          ...ZD.view
        }), (0, BD.jsxs)(zD.e, {
          level: 2,
          className: sD()("CrosshairFullScreenPanel", {
            Collapsed: !iD
          }),
          children: [(0, BD.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, BD.jsx)(yD.d, {
              backdrop: kD,
              onChange: DD => {
                bD(!1), SD(DD)
              },
              game: fD ? {
                selected: TD,
                onSelect: () => {
                  bD(!0)
                }
              } : void 0
            }), (0, BD.jsx)(jD.X, {
              className: "CrosshairPanelToggle",
              ariaLabel: ID(iD ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                mD(!iD)
              },
              children: (0, BD.jsx)(tD.e, {
                name: iD ? "caret-up" : "pen"
              })
            }), (0, BD.jsx)(jD.h, {
              className: "CrosshairFullScreenDone",
              onClick: qD,
              padDefaultFocus: !0,
              children: ID("crosshairSettings:done")
            })]
          }), iD && (0, BD.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, BD.jsx)(yD.h, {
              settings: JD,
              touch: FD,
              backdrop: kD,
              onChange: nD
            }), (0, BD.jsx)(hD.c, {
              settings: JD,
              onChange: nD
            })]
          })]
        })]
      }), document.body)
    }
  },
  38608: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => hD,
      h: () => rD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(1447),
      xD = FD(1788),
      dD = FD(38602),
      uD = FD(38592);

    function pD(DD) {
      return Object.freeze({
        ...uD.e,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...DD
      })
    }
    const zD = [{
        id: "default",
        settings: uD.e
      }, {
        id: "cross",
        settings: pD({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: pD({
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
        settings: pD({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: pD({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: pD({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: pD({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: pD({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      jD = ["growOnClick", "forGuns"];
    var tD = FD(38617),
      eD = FD(1349);

    function yD(DD) {
      let {
        label: JD,
        selected: FD,
        onClick: kD,
        className: UD,
        style: xD,
        children: dD
      } = DD;
      return (0, eD.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": FD,
        title: JD,
        "aria-label": JD,
        "data-pad-focusable": !0,
        className: sD()("CrosshairBackdropSwatch", UD, {
          Selected: FD
        }),
        style: xD,
        onClick: kD,
        children: dD
      })
    }

    function hD(DD) {
      let {
        backdrop: JD,
        onChange: FD,
        game: kD
      } = DD;
      const {
        t: sD
      } = (0, UD.I)();
      return (0, eD.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": sD("crosshairSettings:background"),
        children: [kD && (0, eD.jsx)(yD, {
          label: sD("crosshairSettings:bg_game"),
          selected: kD.selected,
          onClick: kD.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, eD.jsx)(xD.e, {
            name: "cube"
          })
        }), dD.d.map((DD => (0, eD.jsx)(yD, {
          label: sD(`crosshairSettings:bg_${DD}`),
          selected: !(null !== kD && void 0 !== kD && kD.selected) && DD === JD,
          style: (0, dD.f)(DD),
          onClick: () => {
            FD(DD)
          }
        }, DD)))]
      })
    }

    function rD(DD) {
      let {
        settings: JD,
        touch: FD,
        backdrop: kD,
        onChange: xD
      } = DD;
      const {
        t: pD
      } = (0, UD.I)(), yD = function(DD) {
        var JD;
        return null !== (JD = zD.find((JD => (0, uD.o)(JD.settings, DD, jD)))) && void 0 !== JD ? JD : null
      }(JD);
      return (0, eD.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": pD("crosshairSettings:presets"),
        children: zD.map((DD => {
          const UD = (null === yD || void 0 === yD ? void 0 : yD.id) === DD.id;
          return (0, eD.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": UD,
            "data-pad-focusable": !0,
            className: sD()("CrosshairPreset", {
              Selected: UD
            }),
            onClick: () => {
              xD(function(DD, JD) {
                return {
                  ...JD.settings,
                  growOnClick: DD.growOnClick,
                  forGuns: DD.forGuns
                }
              }(JD, DD))
            },
            children: [(0, eD.jsx)("div", {
              className: "CrosshairPresetStage",
              style: (0, dD.f)(kD),
              children: (0, eD.jsx)(tD.e, {
                settings: DD.settings,
                touch: FD,
                inPreview: !0
              })
            }), (0, eD.jsx)("div", {
              className: "CrosshairPresetName",
              children: pD(`crosshairSettings:preset_${DD.id}`)
            })]
          }, DD.id)
        }))
      })
    }
  },
  38636: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => eD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(66),
      xD = FD(1447),
      dD = FD(5229),
      uD = FD(1788),
      pD = FD(1862),
      zD = FD(2204),
      jD = FD(38644),
      tD = FD(1349);

    function eD(DD) {
      let {
        settings: JD,
        onChange: FD
      } = DD;
      const {
        t: kD
      } = (0, xD.I)(), eD = (0, jD.g)(JD), [yD, hD] = (0, dD.g)(), [rD, GD] = (0, UD.useState)(!1), BD = (0, UD.useRef)(null), [LD, SD] = (0, dD.g)(), [fD, nD] = (0, UD.useState)(!1);
      return (0, tD.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, tD.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, tD.jsxs)(pD.X, {
            className: sD()("CrosshairCopy", {
              ActiveSecondaryButton: yD
            }),
            onClick: () => {
              (0, dD.f)(eD, {
                useShareSheet: !1,
                onOutcome: DD => {
                  GD("failed" === DD), "copied" === DD && hD()
                }
              })
            },
            children: [(0, tD.jsx)(uD.e, {
              name: yD ? "check" : "copy"
            }), " ", kD(yD ? "general:copied" : "crosshairSettings:copy")]
          }), (0, tD.jsx)(zD.b, {
            className: "CrosshairPaste",
            domRef: BD,
            ariaLabel: kD("crosshairSettings:paste"),
            placeholderText: kD("crosshairSettings:paste"),
            onValueChange: DD => {
              const JD = (0, jD.f)(DD);
              nD(!JD && DD.trim().length >= jD.b), JD && (FD(JD), BD.current.value = "", SD())
            }
          })]
        }), rD && (0, tD.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: eD,
          "aria-label": kD("crosshairSettings:copy"),
          onFocus: DD => {
            DD.currentTarget.select()
          }
        }), (0, tD.jsxs)("div", {
          "aria-live": "polite",
          children: [fD && (0, tD.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: kD("crosshairSettings:pasteInvalid")
          }), LD && !fD && (0, tD.jsx)("div", {
            className: "CrosshairShareNote",
            children: kD("crosshairSettings:applied")
          })]
        })]
      })
    }
  },
  38631: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => yD,
      h: () => eD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(66),
      xD = FD(2194),
      dD = FD(1530),
      uD = FD(38602),
      pD = FD(38617),
      zD = FD(1349);
    const jD = 6,
      tD = 600;

    function eD(DD, JD) {
      const [FD, kD] = (0, UD.useState)(!1), sD = () => {
        kD(!1)
      }, [dD, uD] = (0, UD.useState)(!1), pD = (0, UD.useRef)({
        growOnClick: DD.growOnClick,
        forGuns: DD.forGuns
      });
      (0, UD.useEffect)((() => {
        const JD = pD.current;
        pD.current = {
          growOnClick: DD.growOnClick,
          forGuns: DD.forGuns
        }, (DD.growOnClick && !JD.growOnClick || DD.forGuns && !JD.forGuns) && uD(!0)
      }), [DD.growOnClick, DD.forGuns]), (0, UD.useEffect)((() => {
        if (!dD) return;
        const DD = setTimeout((() => {
          uD(!1)
        }), tD);
        return () => {
          clearTimeout(DD)
        }
      }), [dD]);
      const zD = FD || dD;
      return {
        view: {
          pressed: zD,
          spread: zD && DD.forGuns && !DD.growOnClick ? jD : 0
        },
        handlers: {
          onPointerDown: DD => {
            !DD.target.closest(JD) && (0, xD.d)(DD.currentTarget, DD.pointerId) && kD(!0)
          },
          onPointerUp: sD,
          onPointerCancel: sD,
          onLostPointerCapture: sD
        }
      }
    }

    function yD(DD) {
      let {
        settings: JD,
        touch: FD,
        backdrop: kD,
        className: UD,
        children: xD,
        label: jD
      } = DD;
      const tD = eD(JD, ".CrosshairStageControls");
      return (0, zD.jsxs)(dD.e, {
        level: 2,
        className: sD()("CrosshairStage", UD),
        style: (0, uD.f)(kD),
        ...tD.handlers,
        children: [(0, zD.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": jD,
          children: (0, zD.jsx)(pD.e, {
            settings: JD,
            touch: FD,
            inPreview: !0,
            ...tD.view
          })
        }), xD]
      })
    }
  },
  38602: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD,
      f: () => zD
    });
    var kD = FD(7106),
      sD = FD(7227),
      UD = FD(7265),
      xD = FD(7281);
    const dD = ["sky", "grass", "stone", "sand", "snow", "night"],
      uD = "4rem";

    function pD(DD) {
      return {
        backgroundImage: `url(${DD})`,
        backgroundSize: `${uD} ${uD}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function zD(DD) {
      return {
        ...(() => {
          switch (DD) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return pD(kD);
            case "stone":
              return pD(sD);
            case "sand":
              return pD(UD);
            case "snow":
              return pD(xD);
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
  38753: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => kD
    });
    const kD = (0, FD(66).createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }))
  },
  38491: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => uD
    });
    var kD = FD(2772),
      sD = FD(1447),
      UD = FD(12179),
      xD = FD(38497),
      dD = FD(1349);

    function uD() {
      const {
        t: DD
      } = (0, sD.I)();
      return (0, kD.l)("localPlayerAlive") ? (0, dD.jsx)(UD.b, {
        icon: "camera-alt",
        title: DD("screenshotMode:title"),
        sub: DD("screenshotMode:entrySub"),
        onClick: xD.h
      }) : null
    }
  },
  38383: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD
    });
    var kD = FD(4541),
      sD = FD(693),
      UD = FD(132);

    function xD(DD, JD, FD) {
      const xD = sD.o[(0, sD.k)(sD.o, JD)],
        dD = void 0 === xD ? void 0 : (0, UD.b)(DD.entitlements, xD.entitlementId);
      return void 0 === dD || null === dD.expiresAt || (0, kD.c)(dD) <= FD ? null : dD.willRenew && null === dD.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(dD.expiresAt, FD)
      } : {
        renews: !1,
        at: (0, kD.c)(dD)
      }
    }
  },
  38374: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => jD,
      f: () => zD,
      g: () => pD,
      k: () => dD
    });
    var kD = FD(4541),
      sD = FD(2294),
      UD = FD(1104),
      xD = FD(4532);
    const dD = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function uD(DD, JD) {
      return null !== JD && void 0 !== JD ? JD : kD.j[DD]
    }

    function pD(DD, JD) {
      const FD = Object.values(DD.subscriptions).find((DD => DD.store === JD && !(0, kD.i)(DD.status)));
      return void 0 === FD ? null : uD(JD, FD.managementUrl)
    }

    function zD(DD, JD) {
      let {
        store: FD,
        managementUrl: UD
      } = DD;
      if (!(0, kD.f)(FD)) return null;
      return {
        store: FD,
        url: FD === JD || !(0, sD.c)(JD) ? uD(FD, UD) : null
      }
    }
    async function jD() {
      try {
        return function(DD) {
          const JD = new Map;
          for (const {
              store: FD,
              status: sD,
              autoRenewStatus: UD,
              managementUrl: xD
            }
            of Object.values(DD.subscriptions)) !(0, kD.f)(FD) || (0, kD.i)(sD) || "willNotRenew" === UD || JD.has(FD) || JD.set(FD, uD(FD, xD));
          return Array.from(JD, (DD => {
            let [JD, FD] = DD;
            return {
              store: JD,
              managementUrl: FD
            }
          }))
        }(await (0, UD.i)((0, xD.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (DD) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", DD), null
      }
    }
  },
  38390: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => yD
    });
    var kD = FD(66),
      sD = FD(4541),
      UD = FD(424),
      xD = FD(1385),
      dD = FD(2335),
      uD = FD(2100),
      pD = FD(1447),
      zD = FD(2227),
      jD = FD(4587),
      tD = FD(38383),
      eD = FD(38374);

    function yD(DD) {
      const {
        t: JD,
        selectedLanguage: FD
      } = (0, pD.I)(), {
        userContext: yD
      } = (0, xD.b)(), {
        superRankInfo: hD
      } = yD, rD = (0, zD.usePurchasesAllowed)(), GD = DD && ((0, UD.Qc)(hD) || yD.ranksMayChange) && rD, {
        accountId: BD,
        data: LD
      } = (0, dD.e)(jD.b, GD);
      if ((0, kD.useEffect)((() => {
          if (GD) return jD.b.watchAccount(), uD.c.addRefetchListener("billing", ((DD, JD) => {
            "reconnected" === DD ? jD.b.refreshAfterReconnect(JD) : jD.b.refresh()
          }))
        }), [GD]), !GD || !(0, UD.Qc)(hD) || null === LD || BD !== yD.whamm) return null;
      const SD = (0, tD.e)(LD, hD.tier, Date.now());
      if (null === SD) return null;
      const fD = SD.renews ? "store:renewsOn" : "store:endsOn",
        nD = (0, pD.i)(FD.code, fD, SD.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        qD = (0, zD.getBillingStore)(),
        ID = null !== qD && (0, sD.f)(qD) ? (0, eD.g)(LD, qD) : null;
      return {
        text: JD(fD, {
          date: nD
        }),
        manageUrl: ID
      }
    }
  },
  38795: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => kD
    });
    const kD = (0, FD(1825).i)((DD => DD.PadLobbyShortcuts))
  },
  38249: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => dJ,
      i: () => UD,
      l: () => xD,
      p: () => sD,
      r: () => pJ,
      u: () => uD,
      x: () => xJ,
      z: () => yJ
    });
    const kD = "/index/player-report/submit",
      sD = ["bug", "feedback"],
      UD = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      xD = ["idea", "balance", "like", "dislike", "other"],
      dD = {
        bug: UD,
        feedback: xD
      },
      uD = ["minor", "moderate", "urgent"];
    const pD = 10,
      zD = 1e3,
      jD = ["image/png", "image/jpeg", "image/webp"],
      tD = [...jD, "video/mp4", "video/webm"],
      eD = 10485760,
      yD = 5,
      hD = 2;
    const rD = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      GD = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var BD = FD(38259),
      LD = FD(708),
      SD = FD(1473),
      fD = FD(1455),
      nD = FD(1393);
    const qD = 1024 * Number.parseInt("32KB", 10),
      ID = 4096,
      cD = 512,
      CD = ["recentErrors", "deviceLines"];

    function ZD(DD) {
      var JD;
      return (new TextEncoder).encode(null !== (JD = JSON.stringify(DD)) && void 0 !== JD ? JD : "").length
    }

    function VD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var DD, JD;
          const FD = null !== (DD = null === (JD = nD.userContextManager.peekCurrentUserContext()) || void 0 === JD ? void 0 : JD.getMetricsCookies()) && void 0 !== DD ? DD : null;
          return qD - (null === FD ? ID : ZD(FD) + cD)
        }(),
        FD = DD;
      for (const kD of CD) {
        if (ZD(FD) <= JD) break;
        const DD = {
          ...FD.context
        };
        delete DD[kD], FD = {
          ...FD,
          context: DD
        }
      }
      return FD
    }
    var bD = FD(730),
      TD = FD(409),
      iD = FD(1908),
      mD = FD(2235),
      KD = FD(5830),
      ED = FD(2578),
      YD = FD(1725),
      MD = FD(1200),
      ND = FD(791),
      aD = FD(1495);
    async function RD(DD, JD) {
      let FD;
      const kD = new Promise((DD => {
        FD = setTimeout((() => {
          DD(!1)
        }), JD)
      }));
      try {
        return await Promise.race([DD.then((() => !0)), kD])
      } finally {
        clearTimeout(FD)
      }
    }
    var HD = FD(1186),
      oD = FD(1730),
      gD = FD(38253),
      vD = FD(2543);
    const PD = 1500,
      lD = 300,
      OD = "private";
    async function QD(DD) {
      const JD = rD,
        kD = (0, MD.f)(),
        sD = {
          build: "" === kD ? String(bD.e) : `${bD.e}+${kD}`,
          client: ED.r.client,
          site: ND.siteUsed,
          userAgent: navigator.userAgent.slice(0, JD.userAgentLength),
          language: aD.g.get().getCurrentLanguageCode()
        },
        UD = (0, HD.peekVisitSessionId)();
      null !== UD && (sD.visitSessionId = UD);
      const xD = (0, iD.b)().route.slice(0, JD.routeLength);
      "" !== xD && (sD.route = xD), sD.viewport = (0, gD.e)().slice(0, JD.stringLength);
      const dD = (0, KD.h)();
      null !== dD && (sD.replayRecordingId = dD);
      const uD = mD.appBridge.appHello;
      if (uD) {
        sD.app = {
          platform: uD.platform
        };
        const DD = [uD.appVersion, "" === uD.build ? "" : `(${uD.build})`].filter(Boolean).join(" ");
        "" !== DD && (sD.app.version = DD.slice(0, JD.stringLength))
      }
      const pD = (0, oD.n)();
      null !== pD.renderBackend && (sD.renderBackend = pD.renderBackend.slice(0, JD.stringLength));
      const zD = (0, YD.d)();
      if (null !== zD.gameNameWithVariation) {
        sD.game = zD.gameNameWithVariation, null !== zD.lobbyName && (sD.lobby = (0, TD.F)(zD.lobbyName) ? String(zD.lobbyName) : OD);
        const DD = function(DD) {
          if (null !== DD) try {
            return new URL(DD).host || void 0
          } catch {
            return
          }
        }(zD.websocketUrl);
        void 0 !== DD && (sD.serverId = DD.slice(0, JD.stringLength)), null !== pD.fps && (sD.fps = Math.round(10 * pD.fps) / 10), null !== pD.pingMs && (sD.pingMs = Math.round(pD.pingMs))
      } else void 0 !== DD && "" !== DD && (sD.game = DD.slice(0, JD.stringLength));
      const jD = function() {
        const DD = rD.recentErrorFieldLength;
        return (0, vD.g)().slice(-rD.recentErrors).map((JD => {
          let {
            atMs: FD,
            kind: kD,
            code: sD,
            message: UD,
            fingerprint: xD
          } = JD;
          const dD = {
            atMs: Math.round(FD),
            kind: kD.slice(0, DD),
            code: sD.slice(0, DD),
            message: UD
          };
          return null !== xD && (dD.fingerprint = xD), dD
        }))
      }();
      jD.length > 0 && (sD.recentErrors = jD);
      const tD = await async function() {
        let DD;
        return await RD((async () => {
          const JD = await FD.e(39).then((() => FD(9600)));
          await RD(JD.clientHintsRead, lD), DD = JD.debugDeviceLines().slice(0, rD.deviceLines).map((DD => DD.slice(0, rD.deviceLineLength)))
        })().catch((DD => {
          console.warn("The player report's device lines didn't load", DD)
        })), PD), DD
      }();
      return void 0 !== tD && (sD.deviceLines = tD), sD
    }
    var XD = FD(953),
      wD = FD(1689);
    let WD = null,
      AD = !1,
      DJ = null,
      JJ = 0;
    const FJ = 6e4,
      kJ = new Set;

    function sJ() {
      return !0 === WD && !AD
    }

    function UJ() {
      for (const JD of [...kJ]) try {
        JD()
      } catch (DD) {
        console.warn("A player report listener threw", DD)
      }
    }

    function xJ() {
      return null !== DJ || null !== WD || performance.now() < JJ || (DJ = (0, wD.i)(XD.A).catch((DD => (console.warn("The player reports flag couldn't be read", DD), null))).then((DD => {
        if (DJ = null, null === DD) return void(JJ = performance.now() + FJ);
        const JD = sJ();
        WD = DD, sJ() !== JD && UJ()
      }))), sJ()
    }

    function dJ(DD) {
      return kJ.add(DD), () => {
        kJ.delete(DD)
      }
    }

    function uJ(DD) {
      const {
        maxAttachments: JD,
        contentTypes: FD
      } = function(DD) {
        return DD ? {
          maxAttachments: hD,
          contentTypes: jD
        } : {
          maxAttachments: yD,
          contentTypes: tD
        }
      }(DD);
      return {
        maxFiles: JD,
        contentTypes: FD,
        maxFileBytes: eD,
        minTextLength: pD,
        maxTextLength: zD
      }
    }

    function pJ() {
      return uJ(function() {
        var DD;
        const JD = null === (DD = nD.userContextManager.peekCurrentUserContext()) || void 0 === DD ? void 0 : DD.signedInAccountId();
        return void 0 === JD || null === JD
      }())
    }

    function zJ(DD, JD) {
      let {
        kind: FD,
        category: kD,
        severity: sD,
        text: UD,
        files: xD
      } = DD;
      if (!(FD in dD)) return "invalid";
      if (!dD[FD].includes(kD)) return "badCategory";
      if (! function(DD, JD) {
          return void 0 === JD || null === JD ? "bug" !== DD : uD.includes(JD)
        }(FD, sD)) return "badSeverity";
      if (UD.length < JD.minTextLength) return "textTooShort";
      if (UD.length > JD.maxTextLength) return "textTooLong";
      if (xD.length > JD.maxFiles) return "tooManyAttachments";
      for (const dD of xD) {
        if (!JD.contentTypes.includes(dD.type)) return "attachmentTypeNotAllowed";
        if (dD.size < 1) return "invalid";
        if (dD.size > JD.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function jJ(DD, JD) {
      const FD = new Set,
        kD = new Set;
      return await Promise.all(DD.map((async DD => {
        const sD = JD[DD.index];
        void 0 === sD || kD.has(DD.index) || (kD.add(DD.index), await async function(DD, JD) {
          try {
            const FD = await fetch(DD.uploadUrl, {
                method: "PUT",
                headers: DD.headers,
                body: JD,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, SD.t)(BD.r + (0, BD.t)(JD.size))
              }),
              kD = FD.ok || 412 === FD.status;
            return kD || console.warn(`A player report attachment's upload was answered ${FD.status}`), kD
          } catch (FD) {
            return console.warn("A player report attachment didn't upload", FD instanceof Error ? FD.name : ""), !1
          }
        }(DD, sD) && FD.add(DD.index))
      }))), JD.flatMap(((DD, JD) => FD.has(JD) ? [] : [JD]))
    }

    function tJ(DD) {
      if (!(DD instanceof LD.c)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === DD.httpCode) {
        const JD = DD.responseBody,
          FD = function(DD) {
            return "string" === typeof DD && GD.includes(DD)
          }(null === JD || void 0 === JD ? void 0 : JD.reason) ? JD.reason : "invalid";
        return "disabled" === FD ? (function() {
          const DD = sJ();
          AD = !0, DD && UJ()
        }(), {
          ok: !1,
          reason: FD
        }) : "rateLimited" === FD ? {
          ok: !1,
          reason: FD
        } : {
          ok: !1,
          reason: "refused",
          refusal: FD
        }
      }
      return 429 === DD.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === DD.httpCode || 400 === DD.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function eJ(DD) {
      return (0, nD.postJsonWithMetricsCookiesAndJsonResponse)(`${fD.clientSideServerUrls.indexUrl}${kD}`, DD, {
        retries: 0
      })
    }
    async function yJ(DD) {
      try {
        if (!1 === WD || AD) return {
          ok: !1,
          reason: "disabled"
        };
        const FD = {
            ...DD,
            text: DD.text.trim(),
            files: [...DD.files]
          },
          kD = zJ(FD, pJ());
        if (null !== kD) return {
          ok: !1,
          reason: "refused",
          refusal: kD
        };
        const sD = FD.files.map((DD => ({
            contentType: DD.type,
            byteLength: DD.size
          }))),
          UD = await QD(FD.game).catch((DD => (console.warn("A player report's context couldn't be read", DD), {}))),
          xD = {
            kind: FD.kind,
            category: FD.category,
            text: FD.text,
            attachments: sD,
            context: UD
          };
        let dD;
        void 0 !== FD.severity && (xD.severity = FD.severity);
        try {
          dD = await async function(DD) {
            const JD = VD(DD);
            try {
              return await eJ(JD)
            } catch (FD) {
              const kD = VD(DD, 0);
              if (!(FD instanceof LD.c) || 413 !== FD.httpCode || JSON.stringify(kD) === JSON.stringify(JD)) throw FD;
              return await eJ(kD)
            }
          }(xD)
        } catch (JD) {
          return tJ(JD)
        }
        const uD = !0 === dD.attachmentsRefused,
          pD = uD ? [] : await jJ(Array.isArray(dD.uploads) ? dD.uploads : [], FD.files);
        return {
          ok: !0,
          reportId: String(dD.reportId),
          attachmentsFailed: pD.length,
          attachmentsRefused: uD
        }
      } catch (FD) {
        return console.warn("A player report couldn't be sent", FD instanceof Error ? FD.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
  },
  38253: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => pD,
      e: () => zD
    });
    var kD = FD(1851);

    function sD(DD, JD) {
      const FD = 10 ** JD;
      return Math.round(DD * FD) / FD
    }

    function UD(DD, JD) {
      return `${sD(DD,1)}x${sD(JD,1)}`
    }

    function xD(DD, JD, FD, kD) {
      return `${UD(DD,JD)}+${sD(FD,1)}+${sD(kD,1)}`
    }

    function dD() {
      var DD, JD;
      const FD = [`inner ${UD(window.innerWidth,window.innerHeight)}`, `screen ${UD(window.screen.width,window.screen.height)}`],
        dD = window.visualViewport;
      dD && FD.push(`visual ${xD(dD.width,dD.height,dD.offsetLeft,dD.offsetTop)}@${sD(dD.scale,2)}`), FD.push(`dpr ${sD(window.devicePixelRatio,2)}`, "fullscreen " + ((0, kD.p)() ? "yes" : "no"));
      const uD = null === (DD = window.screen.orientation) || void 0 === DD ? void 0 : DD.type;
      uD && FD.push(`orientation ${uD}`);
      const pD = null !== (JD = document.getElementById("wasm-game-canvas")) && void 0 !== JD ? JD : document.getElementById("noa-canvas");
      if (pD) {
        const DD = pD.getBoundingClientRect(),
          JD = "hidden" === getComputedStyle(pD).visibility ? " hidden" : "";
        FD.push(`canvas ${xD(DD.width,DD.height,DD.left,DD.top)}${JD}`)
      } else FD.push("canvas none");
      return FD.join(" ")
    }
    let uD = null;

    function pD() {
      try {
        uD = dD()
      } catch (DD) {
        uD = null, console.warn("The player report's viewport wasn't read", DD)
      }
    }

    function zD() {
      var DD;
      return null !== (DD = uD) && void 0 !== DD ? DD : dD()
    }
  },
  38779: (DD, JD, FD) => {
    FD.d(JD, {
      C: () => zD,
      F: () => BD,
      c: () => UD,
      d: () => sD,
      f: () => dD,
      h: () => jD,
      i: () => pD,
      m: () => xD,
      o: () => hD,
      p: () => rD,
      s: () => LD,
      t: () => eD,
      u: () => tD,
      y: () => uD
    });
    var kD = FD(424);
    const sD = "bedwarsHud:",
      UD = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function xD(DD) {
      if ("" !== DD) return {
        "--team": (0, kD.W)(DD),
        "--teamText": (0, kD._)(DD)
      }
    }

    function dD(DD) {
      return `${(0,kD.U)(DD)} Bed`
    }

    function uD(DD) {
      const JD = /^_?(\w+) Bed$/.exec(DD);
      return JD ? (0, kD.K)(JD[1]) : null
    }

    function pD(DD, JD) {
      return DD(`${sD}team_${JD}`)
    }

    function zD(DD, JD) {
      return [...DD.filter((DD => {
        let [FD] = DD;
        return FD === JD
      })), ...DD.filter((DD => {
        let [FD] = DD;
        return FD !== JD
      }))]
    }

    function jD(DD, JD) {
      return DD(`${sD}phase_${JD}`)
    }

    function tD(DD) {
      switch (DD) {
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

    function eD(DD) {
      return "slowerRespawns" === DD ? "hourglass" : "shield-halved"
    }
    const yD = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function hD(DD, JD, FD) {
      return yD.has(JD) ? DD(`${sD}upgrade_${JD}`, {
        level: (0, kD.O)(FD)
      }) : DD("alarm" === JD && FD >= 2 ? `${sD}upgrade_recallAlarm` : `${sD}upgrade_${JD}`)
    }

    function rD(DD) {
      return DD.chest ? null : UD.map((JD => {
        let FD = 0;
        for (const sD of DD.player) {
          var kD;
          if ((null === sD || void 0 === sD ? void 0 : sD.name) === JD) FD += null !== (kD = sD.amount) && void 0 !== kD ? kD : 1
        }
        return FD
      })).join(",")
    }

    function GD(DD) {
      return DD.split(",").map(Number)
    }

    function BD(DD, JD) {
      const FD = null === JD ? void 0 : GD(JD);
      return Object.fromEntries(UD.map(((JD, kD) => {
        var sD;
        const UD = DD[JD],
          xD = null !== (sD = null === UD || void 0 === UD ? void 0 : UD.amount) && void 0 !== sD ? sD : 0,
          dD = null === UD || void 0 === UD ? void 0 : UD.inventoryAmount;
        return [JD, FD && void 0 !== dD ? Math.max(0, xD + FD[kD] - dD) : xD]
      })))
    }

    function LD(DD, JD) {
      const FD = GD(JD);
      return UD.every(((JD, kD) => {
        var sD;
        return (null === (sD = DD[JD]) || void 0 === sD ? void 0 : sD.inventoryAmount) === FD[kD]
      }))
    }
  },
  38542: (DD, JD, FD) => {
    function kD(DD, JD) {
      return DD && !JD
    }
    FD.d(JD, {
      c: () => kD
    })
  },
  38343: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => BD,
      f: () => pD,
      h: () => hD,
      k: () => yD
    });
    var kD = FD(708),
      sD = FD(1517),
      UD = FD(1455),
      xD = FD(1393),
      dD = FD(2475);
    const uD = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function pD(DD) {
      return uD[DD]
    }

    function zD(DD) {
      return (0, dD.b)(DD) ? "outdated" : DD instanceof kD.c ? 429 === DD.httpCode ? "busy" : "server" : "offline"
    }

    function jD(DD, JD, FD) {
      return (0, xD.postJsonWithMetricsCookiesAndJsonResponse)(`${UD.clientSideServerUrls.indexUrl}${JD}`, FD, {
        retries: 3
      }, DD.getMetricsCookies()).catch((DD => (console.error("Bad response from the server when trying to change name:", JD, DD), {
        outcome: "failed",
        failure: zD(DD)
      })))
    }

    function tD(DD) {
      return "outcome" in DD && "failed" === DD.outcome
    }

    function eD(DD) {
      return console.error("Error when trying to get with new name from DB", DD), {
        outcome: "refused",
        message: DD
      }
    }
    async function yD(DD) {
      const JD = await jD(DD, "/index/name/random", {});
      return tD(JD) ? JD : "err" in JD ? eD(JD.err) : (DD.setPlayerName(JD.name), {
        outcome: "changed",
        name: JD.name
      })
    }
    async function hD(DD, JD) {
      const FD = await jD(DD, "/index/name/update", {
        name: JD
      });
      return tD(FD) ? FD : "err" in FD ? eD(FD.err) : FD.nameExists ? {
        outcome: "taken"
      } : (DD.setPlayerName(JD), {
        outcome: "changed",
        name: JD
      })
    }

    function rD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const kD = 1 === JD ? 1 : 10 ** (JD - 1),
        UD = String(kD + Math.floor(FD() * (10 ** JD - kD)));
      return `${DD.slice(0,sD.l-JD)}${UD}`
    }
    const GD = [1, 2, 3, 4];
    async function BD(DD, JD) {
      const FD = await hD(DD, JD);
      if ("taken" !== FD.outcome) return FD;
      for (const kD of GD) {
        const FD = rD(JD, kD),
          sD = await hD(DD, FD);
        if ("taken" !== sD.outcome) return sD
      }
      return {
        outcome: "taken"
      }
    }
  },
  38939: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => uD
    });
    var kD = FD(1996),
      sD = FD(5123),
      UD = FD(4941);
    let xD = null,
      dD = 0;

    function uD(DD) {
      var JD;
      let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const uD = (0, UD.x)(FD),
        pD = (0, kD.j)(uD);
      if (null === pD) return null;
      if ((null === (JD = xD) || void 0 === JD ? void 0 : JD.config) !== pD || xD.state.hasHyperRank !== DD || dD !== (0, UD.g)()) {
        dD = (0, UD.g)();
        const JD = {
          seasonId: pD.seasonId,
          seasonNumber: pD.seasonNumber,
          xp: 0,
          endsInMs: pD.endsAtMs - uD,
          claimEndsInMs: pD.endsAtMs + pD.claimGraceMs - uD,
          hasHyperRank: DD,
          claimedFree: [],
          claimedHyper: [],
          xpBoost: null
        };
        xD = {
          ...(0, sD.f)(pD, JD, FD),
          claimable: [],
          placeholder: !0
        }
      }
      return xD
    }
  },
  38573: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => dD,
      g: () => UD,
      h: () => xD
    });
    var kD = FD(38239);
    let sD = null;

    function UD(DD) {
      sD = null === DD ? null : {
        ...DD
      }
    }

    function xD(DD) {
      return null === sD ? DD : {
        horizontal: Math.min(DD.horizontal, sD.horizontal),
        vertical: Math.min(DD.vertical, sD.vertical)
      }
    }

    function dD(DD) {
      const [JD, FD] = (0, kD.b)(DD);
      return null === sD ? [JD, FD] : [Math.max(DD[0], Math.min(JD, sD.horizontal)), Math.max(DD[1], Math.min(FD, sD.vertical))]
    }
  },
  38566: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD,
      h: () => uD
    });
    var kD = FD(18);
    const sD = 24,
      UD = "farNametags",
      xD = 1e5;

    function dD() {
      var DD;
      return null === (DD = kD.e.get("showDistantNametags")) || void 0 === DD || DD
    }

    function uD() {
      var DD;
      return null !== (DD = function() {
        const DD = new URLSearchParams(window.location.search).get(UD),
          JD = null === DD || "" === DD ? NaN : Number(DD);
        return Number.isFinite(JD) && JD >= 0 ? Math.min(JD, xD) : null
      }()) && void 0 !== DD ? DD : dD() ? 0 : sD
    }
  },
  38580: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => uD,
      i: () => zD,
      m: () => pD
    });
    var kD = FD(905),
      sD = FD(105),
      UD = FD(777),
      xD = FD(1028);
    const dD = new Set;

    function uD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dD;
      if (xD.g) return;
      const JD = (0, sD.pageOperatingSystem)();
      if ("android" !== JD && "windows" !== JD) return;
      if ("windows" === JD) {
        if ((0, xD.d)("webgl_default")) return;
        return DD => "qualcomm" === (0, sD.normaliseGpuVendor)((0, UD.c)(DD).vendor)
      }
      const FD = (0, kD.q)();
      return null !== FD && DD.has(FD) ? DD => (0, kD.o)((0, UD.c)(DD).vendor, FD) : void 0
    }

    function pD(DD, JD) {
      return "override" === DD ? () => !0 : JD()
    }
    async function zD() {
      try {
        const DD = uD(),
          JD = navigator.gpu;
        if (void 0 === DD || void 0 === JD) return !1;
        const FD = await (0, UD.j)(JD, {
          seed: !1,
          compatibility: DD
        });
        return "string" !== typeof FD && FD.compatibility && !(0, UD.f)(FD.adapter)
      } catch (DD) {
        return console.error("WebGPU compatibility-mode adapter request failed.", DD), !1
      }
    }
  },
  38785: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => sD,
      f: () => xD
    });
    const kD = [{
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

    function sD(DD) {
      let JD, FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof DD) {
        if (!Number.isFinite(DD)) return "0";
        if (Math.abs(DD) < 100) {
          const JD = DD < 0 ? "-" : "",
            FD = Math.abs(DD);
          return FD >= 10 ? `${JD}${FD.toFixed(1).replace(/\.0$/,"")}` : `${JD}${FD.toFixed(2).replace(/\.?0+$/,"")}`
        }
        JD = BigInt(Math.floor(DD))
      } else JD = DD;
      const sD = JD < 0n ? -JD : JD,
        UD = JD < 0n ? "-" : "",
        xD = sD.toString();
      if (xD.length <= FD) return `${UD}${xD}`;
      const dD = 3 * Math.floor((xD.length - 1) / 3);
      if (dD < 3) return `${UD}${xD}`;
      if (dD > 3 * kD.length) {
        const DD = xD[0],
          JD = xD.slice(1, 3).replace(/0+$/, "");
        return `${UD}${JD?`${DD}.${JD}`:DD}e${xD.length-1}`
      }
      const {
        threshold: uD,
        suffix: pD
      } = kD[kD.length - dD / 3], zD = sD / uD, jD = Number(1000n * (sD % uD) / uD), tD = Number(zD) + jD / 1e3;
      let eD;
      return eD = tD >= 100 ? Math.floor(tD).toString() : tD >= 10 ? tD.toFixed(1).replace(/\.0$/, "") : tD.toFixed(2).replace(/\.?0+$/, ""), `${UD}${eD}${pD}`
    }
    const UD = kD.map((DD => {
      let {
        threshold: JD,
        suffix: FD
      } = DD;
      return {
        threshold: Number(JD),
        suffix: FD
      }
    })).filter((DD => {
      let {
        threshold: JD
      } = DD;
      return Number.isFinite(JD)
    }));

    function xD(DD) {
      const JD = Math.abs(DD),
        FD = DD < 0 ? "-" : "";
      for (const {
          threshold: kD,
          suffix: sD
        }
        of UD)
        if (JD >= kD) {
          const DD = JD / kD;
          if (DD >= 1e3) return `${FD}${JD.toExponential(2).replace("e+","e")}`;
          let UD;
          return UD = DD >= 100 ? Math.floor(DD).toString() : DD >= 10 ? DD.toFixed(1).replace(/\.0$/, "") : DD.toFixed(2).replace(/\.?0+$/, ""), `${FD}${UD}${sD}`
        } return `${FD}${JD}`
    }
  },
  38239: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => sD
    });
    var kD = FD(870);

    function sD(DD) {
      return [Math.max(kD.g.maxChunkHorizAddDistance, DD[0]), Math.max(kD.g.maxChunkVertAddDistance, DD[1])]
    }
  },
  38950: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => kD
    });
    const kD = 10
  },
  38263: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => kD,
      e: () => sD,
      h: () => dD,
      j: () => UD,
      m: () => xD
    });
    const kD = 4194304,
      sD = 16777216,
      UD = 25,
      xD = 4096,
      dD = 8192
  },
  38259: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => UD,
      f: () => uD,
      j: () => sD,
      m: () => dD,
      o: () => xD,
      q: () => zD,
      r: () => pD,
      t: () => jD
    });
    var kD = FD(38263);
    const sD = "/v1/part",
      UD = "/v1/finish",
      xD = "/v1/release",
      dD = "/v1/relay",
      uD = kD.b,
      pD = 6e4,
      zD = 15e3;

    function jD(DD) {
      return Math.ceil(DD / 16384 * 1e3)
    }
  },
  38702: () => {},
  38671: () => {},
  38919: () => {},
  38330: () => {},
  38455: () => {},
  38463: () => {},
  38823: () => {},
  38583: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);