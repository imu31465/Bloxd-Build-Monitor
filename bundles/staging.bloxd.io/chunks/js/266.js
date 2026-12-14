export const id = 266;
export const ids = [266, 279];
export const modules = {
  38546: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => pY
    });
    var lY = bY(1011),
      HY = bY(2235),
      vY = bY(2623),
      qY = bY(1517),
      BY = bY(4674),
      VY = bY(1418);

    function yY() {
      return (0, BY.d)(lY.H, null !== HY.appBridge.appHello && null === (0, vY.appHelloStore)())
    }

    function pY() {
      const {
        t: YY
      } = (0, qY.B)();
      return yY() ? (0, VY.jsx)("div", {
        className: "StoreAppUpdateLine SmallTextLight",
        children: YY("dailyDrop:updateAppToBuy")
      }) : null
    }
  },
  38351: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => LY,
      f: () => AY
    });
    bY(38356);
    var lY = bY(64),
      HY = bY(1914),
      vY = bY(38038),
      qY = bY(1440),
      BY = bY(2623),
      VY = bY(4719),
      yY = bY(1447),
      pY = bY(438),
      ZY = bY(3140),
      fY = bY(700),
      CY = bY(1393),
      oY = bY(18),
      FY = bY(1897),
      xY = bY(5085),
      KY = bY(1517),
      eY = bY(1418);
    const DY = (0, lY.lazy)((() => (0, VY.c)((YY => YY.loadCharacterCustomisationUI()), (YY => YY.CharacterCustomisationUI)))),
      GY = "openCustomisationTab";

    function AY(YY) {
      oY.n.Rp(GY, YY), CY.c.openPage(pY.n.CUSTOMISATION)
    }

    function LY(YY) {
      var QY, bY, VY;
      let {
        show: CY
      } = YY;
      const {
        t: oY
      } = (0, KY.B)(), {
        userContext: AY
      } = (0, qY.c)(), LY = (0, BY.usePurchasesAllowed)(), mY = (0, lY.useRef)(null);
      var PY, rY;
      AY !== yY.NULL_USER_CONTEXT && (null === (QY = mY.current) || void 0 === QY ? void 0 : QY.whamm) !== AY.whamm && (mY.current = {
        whamm: AY.whamm,
        mountKey: (null !== (PY = null === (rY = mY.current) || void 0 === rY ? void 0 : rY.mountKey) && void 0 !== PY ? PY : -1) + 1
      });
      const [jY, cY] = (0, lY.useState)("characters"), [hY, wY] = (0, lY.useState)({
        tab: "characters",
        seq: 0
      }), dY = YY => {
        wY((QY => ({
          tab: YY,
          seq: QY.seq + 1
        })))
      };
      (0, FY.e)(GY, dY);
      const gY = null !== (0, xY.g)(),
        zY = AY.getOwnedCosmeticPacks(),
        iY = pY.Zb.filter((YY => "pet" === YY || "aura" === YY || "hands" === YY || "walk" === YY ? gY || (0, ZY.w)(YY).some((QY => QY !== `${YY}_none` && (0, ZY.G)(YY, QY, zY))) : "cape" !== YY && "nameColour" !== YY || ((0, fY.e)(AY.getPlayerRanks()) || LY || "cape" === YY && (0, ZY.w)(YY).some((QY => !(0, ZY.y)(YY, QY) && (0, ZY.G)(YY, QY, zY)))))).join(),
        uY = (0, lY.useMemo)((() => iY.split(",")), [iY]);
      return CY ? (0, eY.jsx)(vY.d, {
        tabs: uY.map((YY => ({
          value: YY,
          icon: pY.G[YY],
          label: oY(pY.K[YY])
        }))),
        value: jY,
        ariaLabel: oY("general:customize"),
        reselectable: !0,
        onChange: dY,
        children: (0, eY.jsx)("div", {
          className: "Menu CharCustomisation",
          children: (0, eY.jsx)("div", {
            className: "CharCustomisationMain",
            children: (0, eY.jsx)(lY.Suspense, {
              fallback: (0, eY.jsx)("div", {
                className: "CharacterCustomisationLoading",
                children: (0, eY.jsx)(HY.d, {})
              }),
              children: (0, eY.jsx)(DY, {
                sections: uY,
                jump: hY,
                onSectionShown: cY
              }, null !== (bY = null === (VY = mY.current) || void 0 === VY ? void 0 : VY.mountKey) && void 0 !== bY ? bY : 0)
            })
          })
        })
      }) : null
    }
  },
  38543: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => QQ,
      f: () => YQ
    });
    bY(4518);
    var lY = bY(1517),
      HY = bY(3059),
      vY = bY(4414),
      qY = bY(64),
      BY = bY(438),
      VY = bY(1393);
    var yY = bY(1391),
      pY = bY.n(yY),
      ZY = bY(1587),
      fY = bY(1900),
      CY = bY(2750),
      oY = bY(1921),
      FY = bY(4454),
      xY = bY(1418);

    function KY(YY) {
      let {
        state: QY,
        view: bY,
        claiming: HY,
        onOpen: vY
      } = YY;
      const {
        t: BY
      } = (0, lY.B)(), VY = (0, qY.useRef)(null), yY = "ready" === bY.kind;
      return (0, oY.d)(VY, yY), (0, xY.jsxs)(ZY.c, {
        level: 3,
        ref: VY,
        className: pY()("DailyDropTile", {
          DailyDropTileReady: yY
        }),
        children: [yY && (0, xY.jsx)(CY.c, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, xY.jsx)("div", {
          className: "DailyDropTileTitle",
          children: BY("dailyDrop:name")
        }), (0, xY.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, xY.jsx)(FY.b, {
            className: "DailyDropTileBlock"
          }), (0, xY.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, xY.jsx)("span", {
              children: BY("dailyDrop:basicItems")
            }), " ", (0, xY.jsx)("span", {
              children: BY("dailyDrop:collected", {
                count: QY.collected.length,
                total: QY.total
              })
            })]
          })]
        }), "ready" === bY.kind && (0, xY.jsx)(fY.n, {
          className: "DailyDropTileOpen",
          onClick: vY,
          loading: HY,
          children: BY("dailyDrop:open")
        }), "waiting" === bY.kind && (0, xY.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: BY("dailyDrop:nextIn", {
            count: bY.hours
          })
        })]
      })
    }
    var eY = bY(3148),
      DY = bY(38351),
      GY = bY(1440),
      AY = bY(2860),
      LY = bY(16),
      mY = bY(6682),
      PY = bY(2827),
      rY = bY(1813),
      jY = bY(4710);
    const cY = 24,
      hY = Math.PI / 180;

    function wY(YY) {
      return YY / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cY) * 2 * Math.PI
    }

    function dY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cY;
      const lY = (YY / (2 * Math.PI / bY) % bY + bY) % bY;
      let HY = null,
        vY = 1 / 0;
      for (let qY = 0; qY < bY; qY++) {
        if (!QY[qY]) continue;
        const YY = Math.abs(qY - lY),
          BY = Math.min(YY, bY - YY);
        BY < vY && (HY = qY, vY = BY)
      }
      return HY
    }

    function gY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cY;
      const lY = dY(YY, QY, bY);
      if (null === lY) return YY;
      const HY = wY(lY, bY) - YY;
      return YY + HY - 2 * Math.PI * Math.round(HY / (2 * Math.PI))
    }
    const zY = 32,
      iY = 1e3,
      uY = 3e3;

    function OY(YY) {
      if (0 === YY.width || 0 === YY.height) return !0;
      const QY = document.createElement("canvas");
      QY.width = zY, QY.height = zY;
      const bY = QY.getContext("2d", {
        willReadFrequently: !0
      });
      if (!bY) return !0;
      bY.drawImage(YY, 0, 0, zY, zY);
      const {
        data: lY
      } = bY.getImageData(0, 0, zY, zY);
      for (let HY = 3; HY < lY.length; HY += 4)
        if (lY[HY] > 0) return !1;
      return !0
    }

    function WY(YY) {
      YY.width = 0, YY.height = 0
    }

    function tY() {
      return "hidden" === document.visibilityState
    }
    async function EY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => iY;
      for (;;) {
        await (tY() ? new Promise((YY => {
          const QY = () => {
            tY() || (document.removeEventListener("visibilitychange", QY), YY())
          };
          document.addEventListener("visibilitychange", QY)
        })) : Promise.resolve());
        const bY = Math.min(QY(), iY);
        if (bY <= 0) return null;
        const lY = await YY.captureFrame(bY);
        if (null !== lY || !tY()) return null !== lY && OY(lY) ? (WY(lY), null) : lY
      }
    }
    async function UY(YY, QY) {
      const bY = performance.now();
      let lY = 0,
        HY = tY() ? bY : null;
      const vY = () => {
          tY() ? HY ??= performance.now() : null !== HY && (lY += performance.now() - HY, HY = null)
        },
        qY = () => {
          const YY = performance.now();
          return uY - (YY - bY - lY - (null === HY ? 0 : YY - HY))
        };
      document.addEventListener("visibilitychange", vY);
      try {
        let bY = await EY(YY);
        for (; null === bY && QY() && qY() > 0;) bY = await EY(YY, qY);
        return bY
      } finally {
        document.removeEventListener("visibilitychange", vY)
      }
    }
    var NY = bY(1914),
      IY = bY(4110);
    const sY = 1e4;

    function nY(YY) {
      let {
        cosmetics: QY
      } = YY;
      return (0, xY.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, xY.jsx)(IY.e, {
          cosmetics: QY
        })
      })
    }

    function MY(YY) {
      let {
        worn: QY,
        Yl: bY,
        Ql: HY,
        prompting: BY,
        className: VY
      } = YY;
      const {
        t: yY
      } = (0, lY.B)(), fY = (0, qY.useRef)(null), [CY, oY] = (0, qY.useState)(null), [FY, KY] = (0, qY.useState)(!1), eY = (0, qY.useRef)([]), DY = (0, qY.useRef)(null), GY = (0, qY.useRef)(0), AY = (0, qY.useRef)(null), LY = (0, qY.useRef)(!0), mY = (0, qY.useCallback)((() => {
        const YY = DY.current,
          QY = eY.current,
          bY = dY(GY.current, QY),
          lY = null === bY ? null : QY[bY],
          HY = null === YY || void 0 === YY ? void 0 : YY.getContext("2d");
        YY && lY && HY && (YY.width === lY.width && YY.height === lY.height || (YY.width = lY.width, YY.height = lY.height), HY.clearRect(0, 0, YY.width, YY.height), HY.drawImage(lY, 0, 0))
      }), []);
      async function PY(YY, QY) {
        const bY = performance.now(),
          lY = () => fY.current === YY;
        let HY = 0;
        for (const vY of function() {
            let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cY;
            const QY = [],
              bY = new Set;
            for (let lY = YY / 2; lY >= 1 && Number.isInteger(lY); lY /= 2)
              for (let HY = 0; HY < YY; HY += lY) bY.has(HY) || (bY.add(HY), QY.push(HY));
            for (let lY = 0; lY < YY; lY++) bY.has(lY) || QY.push(lY);
            return QY
          }()) {
          if (!lY()) break;
          YY.turnCamera(wY(vY));
          const bY = 0 === vY ? await UY(QY, lY) : await EY(QY);
          if (!lY()) {
            null !== bY && WY(bY);
            break
          }
          if (null !== bY) eY.current[vY] = bY, HY++, 0 === vY && oY("stills");
          else if (0 === vY) break
        }
        HY > 0 && console.info(`Lucky Skin Block's Before: ${HY} stills in ${Math.round(performance.now()-bY)} ms`)
      }

      function zY(YY) {
        var QY, bY;
        (null === (QY = AY.current) || void 0 === QY ? void 0 : QY.pointerId) === YY.pointerId && (AY.current = null, LY.current || (GY.current = gY(GY.current, eY.current), mY(), null === (bY = fY.current) || void 0 === bY || bY.turnCamera(GY.current)))
      }(0, qY.useEffect)((() => {
        "stills" === CY && mY()
      }), [CY, mY]), (0, qY.useEffect)((() => () => {
        for (const YY of eY.current) YY && WY(YY);
        eY.current = []
      }), []);
      const iY = BY,
        uY = iY ? {
          onPointerDown: YY => {
            null === AY.current && (YY.currentTarget.setPointerCapture(YY.pointerId), AY.current = {
              pointerId: YY.pointerId,
              startX: YY.clientX,
              startTurn: GY.current
            })
          },
          onPointerMove: YY => {
            const QY = AY.current;
            var bY;
            null !== QY && QY.pointerId === YY.pointerId && (GY.current = QY.startTurn - (YY.clientX - QY.startX) * hY, mY(), LY.current || null === (bY = fY.current) || void 0 === bY || bY.turnCamera(GY.current))
          },
          onPointerUp: zY,
          onPointerCancel: zY
        } : {};
      return (0, xY.jsxs)("div", {
        className: pY()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: iY
        }, VY),
        children: [(0, xY.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, xY.jsxs)(ZY.c, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            ...uY,
            children: ["stills" === CY && (0, xY.jsx)("canvas", {
              ref: DY,
              className: "DailyDropRevealBeforeStill"
            }), "head" === CY && (0, xY.jsx)(nY, {
              cosmetics: QY
            }), null === CY && (0, xY.jsx)(NY.d, {})]
          }), (0, xY.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: yY("dailyDrop:before")
          })]
        }), (0, xY.jsx)(rY.e, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, xY.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, xY.jsxs)(ZY.c, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            children: [(0, xY.jsx)("div", {
              className: pY()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: FY
              }),
              children: (0, xY.jsx)(qY.Suspense, {
                fallback: null,
                children: (0, xY.jsx)(jY.e, {
                  ref: fY,
                  onReady: () => {
                    var YY, bY;
                    null === (YY = fY.current) || void 0 === YY || YY.resetCamera(), null === (bY = fY.current) || void 0 === bY || bY.setAllCosmetics(QY)
                  },
                  onDrawn: () => {
                    requestAnimationFrame((() => {
                      !async function() {
                        const YY = fY.current;
                        if (!YY) return;
                        const QY = YY.getDevTools();
                        try {
                          QY && await PY(YY, QY)
                        } catch (qY) {
                          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", qY)
                        } finally {
                          LY.current = !1
                        }
                        if (fY.current !== YY) return;
                        eY.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, vY.s)("daily_drop.before_head", "no_front_still"), oY("head")), null === AY.current && (GY.current = gY(GY.current, eY.current)), YY.turnCamera(GY.current), mY(), YY.updateCosmetic(bY, HY);
                        const lY = new Promise((YY => {
                          setTimeout(YY, sY)
                        }));
                        await Promise.race([YY.ensureReadyForCapture(bY), lY]).catch((YY => {
                          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", YY)
                        })), fY.current === YY && KY(!0)
                      }()
                    }))
                  }
                })
              })
            }), !FY && (0, xY.jsx)(NY.d, {}), (0, xY.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...uY
            })]
          }), (0, xY.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: yY("dailyDrop:after")
          })]
        })]
      })
    }
    var aY = bY(38177),
      XY = bY(3009);
    const TY = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      RY = {
        opening: 900,
        shrinking: 700
      };

    function SY(YY) {
      let {
        drop: QY,
        onClose: bY
      } = YY;
      const {
        t: HY
      } = (0, lY.B)(), {
        userContext: BY
      } = (0, GY.c)(), {
        state: VY,
        view: yY
      } = (0, vY.x)(), [CY, oY] = (0, qY.useState)("closed"), [KY] = (0, qY.useState)((() => ({
        ...BY.getPlayerCosmetics()
      }))), [jY] = (0, qY.useState)((() => (0, vY.i)(QY, KY))), [cY, hY] = (0, qY.useState)(!1), [wY, dY] = (0, qY.useState)(!1), [gY] = (0, qY.useState)((() => null === VY ? Promise.resolve(null) : (0, aY.e)(VY))), [zY, iY] = (0, qY.useState)(null), uY = (0, AY.e)(), {
        gameState: OY
      } = (0, LY.o)(["gameState"]);
      async function WY() {
        const YY = await gY;
        uY.current && (null === YY ? (bY(), (0, aY.i)(VY)) : ((0, XY.h)(), iY(YY), oY("remind")))
      }

      function tY(YY) {
        null !== zY && (0, aY.d)(zY, YY), bY()
      }(0, qY.useEffect)((() => {
        (0, vY.s)("daily_drop.reveal_step", CY)
      }), [CY]), (0, qY.useEffect)((() => {
        const YY = RY[CY];
        if (void 0 === YY) return;
        const QY = setTimeout((() => {
          oY(TY[CY])
        }), YY);
        return () => {
          clearTimeout(QY)
        }
      }), [CY]);
      const EY = HY(`dailyDrop:kind_${jY.Yl}`),
        UY = VY && HY("dailyDrop:collected", {
          count: VY.collected.length,
          total: VY.total
        }),
        NY = "revealed" === CY || "shrinking" === CY,
        IY = "equip" !== CY && "remind" !== CY;
      return (0, xY.jsx)(mY.c, {
        className: "DailyDropRevealScreen",
        close: "remind" === CY ? () => {
          tY(!1)
        } : bY,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, xY.jsxs)(ZY.c, {
          level: 3,
          size: "large",
          surface: "panel",
          className: pY()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === CY,
            DailyDropRevealShrinking: "shrinking" === CY,
            DailyDropRevealFiguresShown: "shrinking" === CY || "equip" === CY || "remind" === CY
          }),
          children: [(0, xY.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, xY.jsx)(MY, {
              className: "DailyDropRevealStageFigures",
              worn: KY,
              Yl: jY.Yl,
              Ql: jY.Ql,
              prompting: !IY
            }), ("closed" === CY || "opening" === CY) && (0, xY.jsx)(FY.b, {
              className: "DailyDropRevealBlock",
              open: "opening" === CY
            }), NY && (0, xY.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, xY.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,eY.k)(jY.Yl,jY.Ql).previewTex}.png`,
                alt: EY,
                draggable: !1
              })
            })]
          }), IY && (0, xY.jsxs)(xY.Fragment, {
            children: [(0, xY.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, xY.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: NY ? EY : HY("dailyDrop:name")
              }), "closed" === CY && (0, xY.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: HY("dailyDrop:tapToOpen")
              }), "revealed" === CY && (0, xY.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: HY("dailyDrop:tapToContinue")
              })]
            }), (0, xY.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": HY("closed" === CY ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                oY(TY[CY])
              }
            })]
          }), "equip" === CY && (0, xY.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, xY.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: EY
            }), (0, xY.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: HY("dailyDrop:equipQuestion")
            }), (0, xY.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, xY.jsx)(fY.e, {
                className: "DailyDropRevealButton",
                disabled: cY,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, vY.s)("daily_drop.not_now", QY), WY()
                },
                children: HY("dailyDrop:notNow")
              }), (0, xY.jsx)(fY.e, {
                className: "DailyDropRevealButton",
                loading: cY,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, vY.s)("daily_drop.equip", QY), hY(!0), dY(!1);
                    try {
                      await (0, vY.h)(BY, jY.Yl, jY.Ql)
                    } catch (YY) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", YY), hY(!1), void dY(!0)
                    }
                    await WY()
                  }()
                },
                children: HY("dailyDrop:equip")
              })]
            }), wY && (0, xY.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: HY("dailyDrop:equipFailed")
            }), !(0, LY.f)(OY) && (0, xY.jsxs)(PY.e, {
              disabled: cY,
              onClick: () => {
                (0, vY.s)("daily_drop.customise", QY), (0, DY.f)(jY.Yl), bY()
              },
              children: [HY("dailyDrop:customise"), " ", (0, xY.jsx)(rY.e, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), UY && (0, xY.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [UY, "waiting" === (null === yY || void 0 === yY ? void 0 : yY.kind) && ` \xb7 ${HY("dailyDrop:nextInInline",{count:yY.hours})}`]
            })]
          }), "remind" === CY && (0, xY.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, xY.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: HY("dailyDrop:remindTitle")
            }), (0, xY.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: HY("dailyDrop:remindSubtitle")
            }), (0, xY.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, xY.jsx)(fY.e, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  tY(!1)
                },
                children: HY("dailyDrop:remindNo")
              }), (0, xY.jsx)(fY.n, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  tY(!0)
                },
                children: HY("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }
    var JY = bY(38546),
      kY = bY(38038);

    function YQ(YY, QY) {
      const {
        t: bY
      } = (0, lY.B)(), HY = function(YY, QY) {
        const {
          state: bY,
          view: lY
        } = (0, vY.x)(), [HY, yY] = (0, qY.useState)(!1), [pY, ZY] = (0, qY.useState)(!1), [fY, CY] = (0, qY.useState)(null), oY = (0, qY.useRef)(null), FY = (0, qY.useRef)(!1), xY = QY && "ready" === (null === lY || void 0 === lY ? void 0 : lY.kind);
        (0, qY.useEffect)((() => {
          YY ? xY && !FY.current && (FY.current = !0, (0, vY.s)("daily_drop.shown", "tile")) : FY.current = !1
        }), [YY, xY]), (0, qY.useEffect)((() => {
          YY || (GY(), ZY(!1))
        }), [YY]);
        const KY = YY && null === fY && !(0, vY.o)(lY);
        (0, qY.useEffect)((() => {
          KY && VY.c.openPage(BY.n.CUSTOMISATION)
        }), [KY]);
        const eY = (0, qY.useRef)(!1),
          DY = (0, qY.useRef)(YY);

        function GY() {
          null !== oY.current && (oY.current = null, CY(null))
        }
        return DY.current = YY, {
          state: bY,
          view: lY,
          claiming: HY,
          claimFailed: pY,
          reveal: fY,
          open: async function() {
            if (!eY.current) {
              eY.current = !0, yY(!0), ZY(!1);
              try {
                const {
                  state: YY,
                  drop: QY
                } = await (0, vY.e)();
                if (null === YY || null === QY) return;
                if (!DY.current) return;
                (0, vY.s)("daily_drop.open", QY), oY.current = {
                  state: YY,
                  drop: QY
                }, CY(oY.current)
              } catch (YY) {
                console.error("Failed to claim the Lucky Skin Block", YY), DY.current && ZY(!0)
              } finally {
                eY.current = !1, yY(!1)
              }
            }
          },
          closeReveal: GY
        }
      }(YY, QY);
      return {
        shown: (0, vY.o)(HY.view) || null !== HY.reveal,
        tile: HY.state && HY.view && (0, xY.jsx)(KY, {
          state: HY.state,
          view: HY.view,
          claiming: HY.claiming,
          onOpen: HY.open
        }),
        claimFailed: HY.claimFailed && (0, xY.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: bY("dailyDrop:claimFailed")
        }),
        reveal: HY.reveal && (0, xY.jsx)(SY, {
          drop: HY.reveal.drop,
          onClose: HY.closeReveal
        })
      }
    }

    function QQ(YY) {
      let {
        show: QY
      } = YY;
      const bY = YQ(QY, QY);
      return (0, HY.B)(QY && bY.shown, (0, HY.D)(), (YY => {
        (0, vY.s)("daily_drop.store_only_open", YY)
      })), QY && bY.shown ? (0, xY.jsx)(kY.b, {
        className: "Store",
        children: (0, xY.jsxs)("div", {
          className: "StoreScroller StoreDailyDropOnly",
          children: [bY.claimFailed, bY.tile && (0, xY.jsxs)("div", {
            className: "StoreDailyDropOnlyTile",
            children: [bY.tile, (0, xY.jsx)(JY.c, {})]
          }), bY.reveal]
        })
      }) : null
    }
  },
  38177: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => oY,
      e: () => CY,
      h: () => KY,
      i: () => eY
    });
    var lY = bY(16),
      HY = bY(3009),
      vY = bY(3025),
      qY = bY(2116),
      BY = bY(3034),
      VY = bY(29),
      yY = bY(1447),
      pY = bY(4414);
    const ZY = "dailyDropReminderAsked_";
    async function fY() {
      const YY = await yY.userContextManager.getCurrentUserContext();
      return ZY + YY.whamm
    }

    function CY(YY) {
      return async function(YY) {
        if (YY.remindersOn || (0, lY.f)(lY.d.get("gameState"))) return null;
        const QY = await fY();
        if (null !== VY.k.getItem(QY)) return null;
        const [bY, qY] = await Promise.all([(0, vY.d)().catch((YY => (console.error("Couldn't tell whether this device can take push notifications:", YY), null))), FY()]);
        if (null === bY && !qY) return null;
        if (null !== bY && ((0, HY.d)() || (0, vY.h)())) return null;
        return {
          askedKey: QY,
          requester: bY
        }
      }(YY).catch((YY => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", YY), null)))
    }

    function oY(YY, QY) {
      VY.k.setItem(YY.askedKey, !0), (0, vY.j)(), (0, pY.s)("daily_drop.remind", QY ? "yes" : "no"), QY && xY(YY.requester)
    }

    function FY() {
      return (0, BY.b)().then((YY => YY.app + YY.browser + YY.msnPlay > 0), (YY => (console.error("Couldn't tell where push notifications reach this account:", YY), !0)))
    }
    async function xY(YY) {
      const QY = (0, pY.w)({
          remindersOn: !0
        }),
        bY = null === YY ? Promise.resolve() : YY(),
        [lY, HY] = await Promise.allSettled([QY, bY]);
      "rejected" === lY.status && console.error("Failed to turn on Lucky Skin Block reminders:", lY.reason), "rejected" === HY.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", HY.reason), "rejected" !== lY.status && "rejected" !== HY.status || qY.j.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }

    function KY() {
      fY().then((YY => {
        VY.k.setItem(YY, !0)
      }), (YY => {
        console.error("Failed to keep the Lucky Skin Block reminders choice:", YY)
      }))
    }
    async function eY(YY) {
      let QY = null;
      try {
        const bY = await fY();
        null === YY || YY.remindersOn || null !== VY.k.getItem(bY) || (QY = bY)
      } catch (lY) {
        console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", lY)
      }
      if (null === QY) return void await (0, HY.m)("dailyDrop");
      const bY = QY;
      await (0, HY.m)("dailyDrop", {
        copy: {
          title: "mobilePushNotifications:optInTitle",
          subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
        },
        onAllow: () => {
          VY.k.setItem(bY, !0), xY(null)
        }
      })
    }
  },
  38337: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => KY,
      h: () => CY
    });
    var lY = bY(64),
      HY = bY(105),
      vY = bY(5767),
      qY = bY(1517),
      BY = bY(1813),
      VY = bY(1587),
      yY = bY(1900),
      pY = bY(38334),
      ZY = bY(1418);
    const fY = 1024;

    function CY() {
      return !(0, HY.isMobileApp)()
    }
    const oY = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function FY(YY) {
      var QY;
      const bY = null === (QY = /\.([a-z0-9]+)$/i.exec(YY.name)) || void 0 === QY ? void 0 : QY[1].toLowerCase(),
        lY = "" === YY.type && void 0 !== bY ? oY[bY] : void 0;
      return void 0 === lY ? YY : new File([YY], YY.name, {
        type: lY,
        lastModified: YY.lastModified
      })
    }

    function xY(YY, QY) {
      return YY.contentTypes.some((YY => YY === QY))
    }

    function KY(YY) {
      let {
        files: QY,
        onChange: bY,
        limits: HY,
        disabled: CY
      } = YY;
      const {
        t: oY
      } = (0, qY.B)(), KY = (0, lY.useRef)(null), [eY, DY] = (0, lY.useState)(null), GY = (0, pY.p)(HY);
      return (0, ZY.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, ZY.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, ZY.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [(0, pY.x)(HY) && oY("feedback:attachHintClips", GY), !(0, pY.x)(HY) && oY("feedback:attachHintImages", GY)]
          }), (0, ZY.jsx)("input", {
            ref: KY,
            type: "file",
            accept: HY.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: YY => {
              var lY;
              const vY = Array.from(null !== (lY = YY.target.files) && void 0 !== lY ? lY : []);
              YY.target.value = "";
              const qY = function(YY, QY, bY) {
                const lY = [...YY];
                let HY = null;
                for (const vY of QY.map(FY)) {
                  let YY = null;
                  xY(bY, vY.type) ? 0 === vY.size ? YY = "invalid" : vY.size > bY.maxFileBytes ? YY = "attachmentTooLarge" : lY.length >= bY.maxFiles && (YY = "tooManyAttachments") : YY = "attachmentTypeNotAllowed", null === YY ? lY.push(vY) : HY ??= YY
                }
                return {
                  files: lY,
                  refusal: HY
                }
              }(QY, vY, HY);
              DY(qY.refusal), bY(qY.files)
            }
          }), (0, ZY.jsx)(yY.e, {
            className: "PlayerFeedbackAttachButton",
            disabled: CY || QY.length >= HY.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, vY.e)(KY.current)
            },
            children: oY("feedback:attach")
          })]
        }), QY.length > 0 && (0, ZY.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: QY.map(((YY, lY) => {
            return (0, ZY.jsxs)(VY.c, {
              level: 2,
              surface: "card",
              as: "li",
              className: "PlayerFeedbackFile",
              children: [(0, ZY.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: YY.name
              }), (0, ZY.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (HY = YY.size, HY >= pY.c ? `${(HY/pY.c).toFixed(1)} MB` : `${Math.max(1,Math.round(HY/fY))} KB`)
              }), (0, ZY.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": oY("feedback:removeFile", {
                  name: YY.name
                }),
                onClick: () => {
                  DY(null), bY(QY.filter(((YY, QY) => QY !== lY)))
                },
                children: (0, ZY.jsx)(BY.e, {
                  name: "xmark"
                })
              })]
            }, `${lY}:${YY.name}`);
            var HY
          }))
        }), null !== eY && (0, ZY.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: oY((0, pY.r)(eY, HY), GY)
        })]
      })
    }
  },
  38325: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => oY,
      g: () => FY,
      k: () => ZY,
      m: () => CY,
      n: () => fY
    });
    var lY = bY(1447);
    const HY = "guest",
      vY = {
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
    let qY = vY,
      BY = null,
      VY = 0;

    function yY() {
      var YY;
      const QY = lY.userContextManager.peekCurrentUserContextOwner();
      return null === QY ? null : null !== (YY = QY.signedInAccountId()) && void 0 !== YY ? YY : HY
    }

    function pY(YY, QY) {
      return YY.kind === QY.kind && YY.categories.bug === QY.categories.bug && YY.categories.feedback === QY.categories.feedback && YY.severities.bug === QY.severities.bug && YY.severities.feedback === QY.severities.feedback && YY.text === QY.text && YY.game === QY.game
    }

    function ZY() {
      const YY = yY();
      return null !== YY && null !== BY && YY !== BY && xY(), {
        opened: qY,
        owner: null !== YY && void 0 !== YY ? YY : BY,
        confirmedSends: VY
      }
    }

    function fY(YY, QY) {
      qY = function(YY) {
        let {
          categories: QY,
          text: bY,
          game: lY
        } = YY;
        return null === QY.bug && null === QY.feedback && "" === bY && "" === lY
      }(YY) ? vY : YY, BY = null !== QY && void 0 !== QY ? QY : yY()
    }

    function CY(YY, QY) {
      QY.confirmedSends !== VY && pY(YY, QY.opened) || fY(YY, QY.owner)
    }

    function oY(YY) {
      VY++, pY(qY, YY) && xY()
    }

    function FY(YY) {
      const QY = yY();
      return pY(qY, YY) && (null === QY || null === BY || QY === BY)
    }

    function xY() {
      qY = vY, BY = null
    }
  },
  38334: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => pY,
      e: () => HY,
      h: () => VY,
      k: () => vY,
      m: () => lY,
      p: () => fY,
      r: () => oY,
      s: () => yY,
      u: () => BY,
      w: () => qY,
      x: () => ZY
    });
    const lY = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      HY = {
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
      vY = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      qY = {
        bug: "feedback:howBad",
        feedback: "feedback:howImportant"
      },
      BY = {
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
      VY = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      yY = {
        bug: "feedback:sent",
        feedback: "feedback:sentFeedback"
      },
      pY = 1048576;

    function ZY(YY) {
      return YY.contentTypes.some((YY => YY.startsWith("video/")))
    }

    function fY(YY) {
      return {
        min: String(YY.minTextLength),
        max: String(YY.maxFiles),
        size: String(Math.floor(YY.maxFileBytes / pY))
      }
    }
    const CY = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function oY(YY, QY) {
      return "attachmentTypeNotAllowed" !== YY || ZY(QY) ? CY[YY] : "feedback:fileTypeImages"
    }
  },
  38346: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => BY
    });
    var lY = bY(438),
      HY = bY(1393),
      vY = bY(105),
      qY = bY(2116);

    function BY(YY) {
      "inGame" === YY ? (HY.c.openPage(lY.n.LOBBY_LEADERBOARD), qY.j.showMessage({
        translationKey: "feedback:reportPlayerInGame"
      })) : vY.featureFlags.useSocialFeatures ? (HY.c.openPage(lY.n.SOCIAL), qY.j.showMessage({
        translationKey: "feedback:reportPlayerOutOfGame"
      })) : qY.j.showMessage({
        translationKey: "general:reportFromGame"
      })
    }
  },
  38008: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => vY
    });
    var lY = bY(64),
      HY = bY(38012);

    function vY() {
      const [YY, QY] = (0, lY.useState)(HY.n);
      return (0, lY.useEffect)((() => {
        const YY = () => {
          QY((0, HY.n)())
        };
        return YY(), (0, HY.c)(YY)
      }), []), YY
    }
  },
  38551: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => ZY
    });
    var lY = bY(64),
      HY = bY(1517),
      vY = bY(4830),
      qY = bY(1587),
      BY = bY(4460),
      VY = bY(38555),
      yY = bY(38565),
      pY = bY(1418);

    function ZY(YY) {
      let {
        view: QY,
        highlight: bY,
        scrollSignal: ZY,
        onScrolledIntoView: fY
      } = YY;
      const {
        t: CY
      } = (0, HY.B)(), {
        purchaseUnderWay: oY,
        notice: FY,
        needsLogin: xY,
        buyPack: KY
      } = (0, yY.i)("banner");
      (0, BY.R)(QY.arm, "banner");
      const eY = (0, lY.useRef)(null);
      return (0, lY.useEffect)((() => {
        var YY;
        ZY > 0 && (null === (YY = eY.current) || void 0 === YY || YY.scrollIntoView({
          block: "nearest"
        }), fY())
      }), [ZY]), (0, pY.jsxs)(qY.c, {
        level: 3,
        size: "medium",
        ref: eY,
        className: "NewPlayerDealBanner",
        children: [(0, pY.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, pY.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: CY("newPlayerDeal:title")
          }), (0, pY.jsx)(VY.c, {
            endsAt: QY.endsAt
          })]
        }), (0, pY.jsx)(VY.f, {
          view: QY,
          needsLogin: xY,
          busy: oY,
          highlight: bY,
          onBuy: YY => {
            KY(QY, YY)
          }
        }), (0, pY.jsx)(vY.f, {
          notice: FY,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        })]
      })
    }
  },
  38555: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => FY,
      f: () => KY
    });
    bY(38557);
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(1517),
      BY = bY(1587),
      VY = bY(1900),
      yY = bY(4476),
      pY = bY(1813),
      ZY = bY(4120),
      fY = bY(4815),
      CY = bY(3067),
      oY = bY(1418);

    function FY(YY) {
      let {
        endsAt: QY,
        className: bY,
        children: lY
      } = YY;
      return (0, oY.jsxs)(BY.c, {
        level: 2,
        as: "span",
        className: vY()("NewPlayerDealClock", bY),
        children: [(0, oY.jsx)(pY.e, {
          name: "hourglass"
        }), (0, oY.jsx)(yY.g, {
          toTime: QY
        }), lY]
      })
    }

    function xY(YY) {
      let {
        offered: QY,
        needsLogin: bY,
        busy: lY,
        highlight: HY,
        lit: yY,
        onBuy: pY
      } = YY;
      const {
        t: FY
      } = (0, qY.B)(), {
        pack: xY
      } = QY, KY = (0, fY.g)(QY.package), eY = FY("newPlayerDeal:split", {
        usual: xY.usualGems.toLocaleString(),
        bonus: (xY.gems - xY.usualGems).toLocaleString()
      });
      return (0, oY.jsxs)(BY.c, {
        level: 2,
        className: vY()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: HY
        }),
        children: [(0, oY.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [yY && (0, oY.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, oY.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, oY.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, oY.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, oY.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, oY.jsx)("img", {
            src: CY.b[QY.tier],
            alt: "",
            draggable: !1
          }), (0, oY.jsx)(BY.c, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: FY("newPlayerDeal:tag")
          })]
        }), (0, oY.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, oY.jsx)(ZY.c, {
            className: "NewPlayerDealPackAmount",
            amount: xY.gems
          }), yY && (0, oY.jsx)(BY.c, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: eY
          }), !yY && (0, oY.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: eY
          })]
        }), (0, oY.jsx)(VY.n, {
          className: "NewPlayerDealBuy",
          loading: lY,
          onClick: pY,
          ariaLabel: FY("newPlayerDeal:buyLabel", {
            amount: xY.gems.toLocaleString(),
            price: KY
          }),
          children: FY(bY ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: KY
          })
        })]
      })
    }

    function KY(YY) {
      let {
        view: QY,
        needsLogin: bY,
        busy: HY,
        highlight: VY,
        lit: yY = !1,
        limitBelow: pY = !0,
        onBuy: ZY
      } = YY;
      const {
        t: fY
      } = (0, qY.B)();
      return (0, oY.jsxs)("div", {
        className: vY()("NewPlayerDealPacks", QY.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [QY.packs.map(((YY, QY) => (0, oY.jsxs)(lY.Fragment, {
          children: [QY > 0 && (0, oY.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, oY.jsx)("i", {})
          }), (0, oY.jsx)(xY, {
            offered: YY,
            needsLogin: bY,
            busy: HY,
            highlight: VY === YY.pack.packageId,
            lit: yY,
            onBuy: () => {
              ZY(YY)
            }
          })]
        }, YY.pack.packageId))), pY && (0, oY.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, oY.jsx)(BY.c, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: fY("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  38569: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => fY
    });
    bY(38557);
    var lY = bY(1517),
      HY = bY(1776),
      vY = bY(4492),
      qY = bY(1900),
      BY = bY(4120),
      VY = bY(4462),
      yY = bY(1418);

    function pY(YY) {
      let {
        wallet: QY,
        close: bY
      } = YY;
      const {
        t: HY
      } = (0, lY.B)();
      return (0, yY.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, yY.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, yY.jsx)("span", {
            children: HY("newPlayerDeal:giftable")
          }), (0, yY.jsx)(BY.c, {
            amount: (0, vY.getGiftableBalance)(QY)
          }), (0, yY.jsx)("span", {
            children: HY("newPlayerDeal:ungiftable")
          }), (0, yY.jsx)(BY.c, {
            amount: QY.ungiftable
          })]
        }), (0, yY.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: HY("newPlayerDeal:ungiftableWhy")
        }), (0, yY.jsx)(qY.n, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: bY,
          children: HY("general:ok")
        })]
      })
    }

    function ZY(YY) {
      HY.NotificationProvider.showCustomPopup({
        body: QY => (0, yY.jsx)(pY, {
          wallet: YY,
          close: QY
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    async function fY(YY) {
      var QY;
      if ("gift" === (null === (QY = (0, VY.n)()) || void 0 === QY ? void 0 : QY.show)) return void ZY(VY.e);
      const bY = await (0, vY.getPremiumCurrencyWallet)();
      null !== bY && bY.ungiftable > 0 && YY() && ZY(bY)
    }
  },
  38565: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => mY,
      i: () => rY
    });
    bY(38557);
    var lY = bY(4550),
      HY = bY(1932),
      vY = bY(4539),
      qY = bY(4584),
      BY = bY(4639),
      VY = bY(4570),
      yY = bY(1517),
      pY = bY(1776),
      ZY = bY(1440),
      fY = bY(1900),
      CY = bY(1813),
      oY = bY(4120),
      FY = bY(4492),
      xY = bY(4608),
      KY = bY(4460),
      eY = bY(4462),
      DY = bY(4466),
      GY = bY(1418);
    const AY = new BY.d(VY.getBillingClient, VY.addPurchaseRecordListener);

    function LY(YY, QY) {
      return (null === YY || !(0, KY.p)(YY)) && ((0, HY.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${QY.pack.packageId}`
      }), null !== YY && (0, KY.r)(YY), (0, xY.r)() || mY(QY.pack.gems), !0)
    }

    function mY(YY) {
      pY.NotificationProvider.showCustomPopup({
        body: QY => (0, GY.jsx)(PY, {
          gems: YY,
          close: QY
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function PY(YY) {
      let {
        gems: QY,
        close: bY
      } = YY;
      const {
        t: lY
      } = (0, yY.B)();
      return (0, GY.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, GY.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, GY.jsx)(CY.e, {
            name: "circle-check"
          }), (0, GY.jsx)(oY.c, {
            amount: QY
          }), (0, GY.jsx)("span", {
            children: lY("newPlayerDeal:added")
          })]
        }), (0, GY.jsx)(fY.n, {
          className: "NewPlayerDealAddedOk",
          onClick: bY,
          children: lY("general:ok")
        })]
      })
    }

    function rY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: bY
      } = (0, ZY.c)(), HY = (YY, bY) => {
        QY(), (0, vY.c)(YY, bY, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: BY,
        notice: yY,
        buy: pY
      } = (0, qY.d)(HY), fY = (0, VY.usePageBillingEligible)(bY), CY = (0, eY.n)(), oY = null === CY ? !fY : CY.guest && !bY.isLoggedIn();
      return {
        purchaseUnderWay: BY,
        notice: yY,
        needsLogin: oY,
        buyPack: function(QY, vY) {
          (0, KY.B)("new_player_deal.buy", (0, DY.e)(QY.arm, YY, vY.pack.packageId)), null === CY ? pY(function(YY) {
            return {
              sku: YY.pack.packageId,
              tier: YY.tier,
              amount: YY.pack.gems,
              bonusPercent: 0,
              package: YY.package
            }
          }(vY), null, "newPlayerDeal", {
            followPending: !1
          }).then((YY => {
            ! function(YY, QY, bY) {
              const HY = (0, KY.b)(QY);
              switch (YY.kind) {
                case "completed":
                  LY(HY, bY);
                  break;
                case "pending":
                case "blocked":
                  AY.followForPage(YY.intentId, (() => {
                    FY.premiumCurrencyWalletStore.refresh(), LY(HY, bY)
                  }));
                  break;
                case "unknownPackage":
                  (0, KY.I)(QY, null);
                  break;
                case "failed":
                  YY.errorKey === lY.c.newPlayerDealUnavailable && (0, KY.I)(QY, null)
              }
            }(YY, bY, vY)
          })) : oY ? HY(vY.pack.packageId, null) : LY((0, KY.b)(bY), vY) && (0, xY.r)() && (0, xY.y)({
            amount: vY.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: vY.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  38640: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => MY
    });
    bY(38644);
    var lY = bY(1517),
      HY = bY(6826),
      vY = bY(1914),
      qY = bY(1440),
      BY = bY(1391),
      VY = bY.n(BY),
      yY = bY(1587),
      pY = bY(1813),
      ZY = bY(1792),
      fY = bY(2001),
      CY = bY(4801);

    function oY(YY, QY) {
      return null === YY ? {
        name: QY("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : FY(YY)
    }

    function FY(YY) {
      var QY;
      return {
        name: null !== (QY = fY.c[YY].displayName) && void 0 !== QY ? QY : YY,
        previewUrl: (0, CY.b)(YY)
      }
    }
    var xY = bY(64),
      KY = bY(4904),
      eY = bY(1621),
      DY = bY(4120),
      GY = bY(4787),
      AY = bY(2623),
      LY = bY(3059),
      mY = bY(1900),
      PY = bY(1418);

    function rY(YY) {
      let {
        className: QY,
        onBeforeOpen: bY
      } = YY;
      const {
        t: HY
      } = (0, lY.B)();
      return (0, AY.usePurchasesAllowed)() ? (0, PY.jsxs)(mY.n, {
        className: QY,
        onClick: () => {
          null === bY || void 0 === bY || bY(), (0, LY.o)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, PY.jsx)(pY.e, {
          name: "gift"
        }), " ", HY("store:sendGift")]
      }) : null
    }
    var jY = bY(38596);

    function cY(YY, QY, bY) {
      let lY = null;
      return null !== bY && (lY = bY.unlocked[QY] ? 0 : YY.superGems - bY.superGems), {
        pack: YY.pack,
        earnedBy: (0, PY.jsx)(DY.c, {
          amount: YY.superGems
        }),
        toGo: lY
      }
    }

    function hY(YY, QY) {
      (0, jY.i)((0, PY.jsx)(wY, {
        prize: YY,
        accruing: QY
      }))
    }

    function wY(YY) {
      let {
        prize: {
          pack: QY,
          earnedBy: bY,
          toGo: HY,
          topPlaces: vY
        },
        accruing: qY
      } = YY;
      const {
        t: BY
      } = (0, lY.B)(), yY = oY(QY, BY), ZY = (0, xY.useMemo)((() => null === QY ? null : (0, KY.l)(QY)), [QY]), CY = function(YY, QY, bY) {
        if (null === QY) return null;
        if (0 === QY) return YY("seasonPass:giftingUnlocked");
        return bY ? YY("seasonPass:giftingPreviewLocked", {
          superGems: QY.toLocaleString()
        }) : YY("seasonPass:seasonOver")
      }(BY, HY, qY);
      return (0, PY.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, PY.jsx)(eY.e, {
          children: yY.name
        }), (0, PY.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, PY.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: bY
          }), (0, PY.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, PY.jsx)(pY.e, {
              name: "gift"
            }), BY("seasonPass:giftingTab")]
          })]
        }), (0, PY.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== ZY && (0, PY.jsx)(jY.d, {
            outfit: ZY
          }), null === ZY && (0, PY.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, PY.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== yY.previewUrl && (0, PY.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: yY.previewUrl,
                alt: "",
                draggable: !1
              }), null === yY.previewUrl && (0, PY.jsx)(pY.e, {
                name: "crown"
              })]
            })
          })]
        }), null === QY && (0, PY.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: BY("seasonPass:giftingUltraCharacterText")
        }), null !== QY && void 0 !== vY && (0, PY.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, PY.jsx)(GY.b, {
            tier: fY.c[QY].tier
          }), BY("seasonPass:giftingTopPrizeText", {
            places: vY
          })]
        }), null !== CY && (0, PY.jsxs)("div", {
          className: VY()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === HY
          }),
          children: [(0, PY.jsx)(pY.e, {
            name: 0 === HY ? "check" : "lock"
          }), CY]
        }), 0 !== HY && qY && (0, PY.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, PY.jsx)(rY, {
            onBeforeOpen: jY.f
          })
        })]
      })
    }
    var dY = bY(5056);

    function gY(YY) {
      let {
        config: QY,
        own: bY,
        accruing: HY
      } = YY;
      const {
        t: vY
      } = (0, lY.B)(), qY = (0, AY.usePurchasesAllowed)(), BY = (0, dY.d)(HY && qY);
      return (0, PY.jsxs)(yY.c, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "aside",
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, PY.jsxs)("div", {
          children: [(0, PY.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, PY.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: vY("seasonPass:giftingExplainerTitle")
            }), (0, PY.jsx)(ZY.d, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, PY.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, PY.jsx)("li", {
                  children: vY("seasonPass:giftingUltraCharacterText")
                }), (0, PY.jsx)("li", {
                  children: vY("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, PY.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: vY("seasonPass:giftingExplainerText")
          })]
        }), (0, PY.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [QY.tiers.map(((YY, QY) => (0, PY.jsx)(zY, {
            prize: cY(YY, QY, bY),
            accruing: HY
          }, YY.pack))), (0, PY.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), QY.topPacks.map(((YY, QY) => {
            let {
              pack: lY,
              places: qY
            } = YY;
            return (0, PY.jsx)(zY, {
              prize: {
                pack: lY,
                earnedBy: vY("seasonPass:giftingTopPlaces", {
                  places: qY
                }),
                toGo: null !== bY && void 0 !== bY && bY.topPacksOwned[QY] ? 0 : null,
                topPlaces: qY
              },
              accruing: HY
            }, lY)
          })), (0, PY.jsx)(zY, {
            prize: {
              pack: null,
              earnedBy: vY("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: HY
          })]
        }), HY && (0, PY.jsx)(rY, {
          className: "SeasonGiftingExplainerCta"
        }), BY && (0, PY.jsx)(dY.c, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function zY(YY) {
      let {
        prize: QY,
        accruing: bY
      } = YY;
      const {
        t: HY
      } = (0, lY.B)(), vY = oY(QY.pack, HY);
      return (0, PY.jsxs)("button", {
        type: "button",
        className: VY()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === QY.pack
        }),
        onClick: () => {
          hY(QY, bY)
        },
        children: [(0, PY.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== vY.previewUrl && (0, PY.jsx)("img", {
            src: vY.previewUrl,
            alt: "",
            draggable: !1
          }), null === vY.previewUrl && (0, PY.jsx)(pY.e, {
            name: "crown"
          })]
        }), (0, PY.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: vY.name
        }), (0, PY.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: QY.earnedBy
        })]
      })
    }
    bY(38649);
    var iY = bY(6833),
      uY = bY(4937),
      OY = bY(4734);

    function WY(YY) {
      var QY, bY;
      let {
        leaderboard: vY,
        config: BY,
        accruing: ZY
      } = YY;
      const {
        t: fY
      } = (0, lY.B)(), oY = (0, HY.i)(vY), FY = (0, CY.b)((0, iY.f)(BY).pack), {
        userContext: xY
      } = (0, qY.c)(), KY = (0, iY.h)(BY.tiers, vY.own.superGems, xY.playerHasRank("developer"), !0 === vY.totalsForAll) ? vY.own.superGems : null, eY = BY.tiers.length, DY = void 0 !== vY.around && vY.around.length > 0 ? vY.around : null, GY = null !== DY && DY[0].rank > (null !== (QY = null === (bY = vY.entries.at(-1)) || void 0 === bY ? void 0 : bY.rank) && void 0 !== QY ? QY : 0) + 1;
      return (0, PY.jsxs)(yY.c, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, PY.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: fY("seasonPass:giftingLeaderboard")
        }), 0 === vY.entries.length && (0, PY.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: fY("seasonPass:giftingEmpty")
        }), vY.entries.length > 0 && (0, PY.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: vY.entries.map((YY => (0, PY.jsx)(tY, {
            entry: YY,
            totalsForAll: !0 === vY.totalsForAll,
            config: BY,
            accruing: ZY,
            topPackUrl: FY,
            lastTier: eY
          }, YY.player.name)))
        }), null !== DY && (0, PY.jsxs)("div", {
          className: VY()("SeasonGiftingAround", {
            SeasonGiftingAroundPinned: !0 === vY.totalsForAll
          }),
          children: [GY && (0, PY.jsx)("span", {
            className: "SeasonGiftingAroundGap",
            "aria-hidden": "true",
            children: (0, PY.jsx)(pY.e, {
              name: "ellipsis"
            })
          }), (0, PY.jsx)("ol", {
            className: VY()("SeasonGiftingAroundRows", {
              SeasonGiftingAroundRowsFirst: !GY
            }),
            role: "list",
            children: DY.map((YY => (0, PY.jsx)(tY, {
              entry: YY,
              totalsForAll: !0 === vY.totalsForAll,
              config: BY,
              accruing: ZY,
              topPackUrl: FY,
              lastTier: eY
            }, YY.player.name)))
          })]
        }), null === DY && null !== oY && (0, PY.jsxs)("div", {
          className: VY()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === vY.totalsForAll
          }),
          children: ["number" === typeof oY && (0, PY.jsxs)(PY.Fragment, {
            children: [(0, PY.jsx)("span", {
              className: "SeasonGiftingRank",
              children: oY.toLocaleString()
            }), (0, PY.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: fY("seasonPass:giftingYou")
            })]
          }), "unnumbered" === oY && (0, PY.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: fY("seasonPass:giftingYou")
          }), "unranked" === oY && (0, PY.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: fY("seasonPass:giftingNotRanked", {
              places: uY.g.toLocaleString()
            })
          }), (0, PY.jsx)(NY, {
            superGems: KY,
            lastTier: eY
          })]
        })]
      })
    }

    function tY(YY) {
      let {
        entry: QY,
        totalsForAll: bY,
        config: HY,
        accruing: vY,
        topPackUrl: qY,
        lastTier: BY
      } = YY;
      const {
        t: yY
      } = (0, lY.B)();
      return (0, PY.jsxs)("li", {
        className: VY()("SeasonGiftingRow", {
          SeasonGiftingRowOwn: QY.isOwn,
          SeasonGiftingRowTop: null !== QY.topPlace
        }),
        children: [(0, PY.jsx)("span", {
          className: "SeasonGiftingRank",
          children: QY.rank.toLocaleString()
        }), (0, PY.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, PY.jsx)(OY.f, {
            playerSocialPreview: {
              ...QY.player,
              location: {
                status: "offline"
              }
            },
            showLocation: !1
          })
        }), bY && (0, PY.jsx)(UY, {
          topPlace: QY.topPlace,
          config: HY,
          accruing: vY
        }), !bY && (0, PY.jsxs)(PY.Fragment, {
          children: [1 === QY.topPlace && (0, PY.jsx)("span", {
            className: "SeasonGiftingRowCrown",
            title: yY("seasonPass:giftingWinsCharacter"),
            "aria-label": yY("seasonPass:giftingWinsCharacter"),
            role: "img",
            children: (0, PY.jsx)(pY.e, {
              name: "crown"
            })
          }), null !== QY.topPlace && null !== qY && (0, PY.jsx)("img", {
            className: "SeasonGiftingRowCape",
            src: qY,
            alt: yY("seasonPass:giftingWinsCape"),
            title: yY("seasonPass:giftingWinsCape"),
            draggable: !1
          })]
        }), (0, PY.jsx)(NY, {
          superGems: QY.superGems,
          lastTier: BY
        })]
      })
    }
    const EY = {
      seasonGifting1GiftBot: "robot"
    };

    function UY(YY) {
      let {
        topPlace: QY,
        config: bY,
        accruing: HY
      } = YY;
      const {
        t: vY
      } = (0, lY.B)(), BY = (0, qY.c)().userContext.getOwnedCosmeticPacks();
      if (null === QY) return null;
      const yY = [];
      1 === QY && yY.push({
        key: "ultra",
        name: vY("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: vY("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const ZY = [...bY.topPacks].sort(((YY, QY) => YY.places - QY.places));
      for (const {
          pack: lY,
          places: qY
        }
        of ZY)
        if (QY <= qY) {
          var fY;
          const YY = FY(lY);
          yY.push({
            key: lY,
            name: YY.name,
            previewUrl: YY.previewUrl,
            icon: null !== (fY = EY[lY]) && void 0 !== fY ? fY : null,
            prize: {
              pack: lY,
              earnedBy: vY("seasonPass:giftingTopPlaces", {
                places: qY
              }),
              toGo: BY.includes(lY) ? 0 : null,
              topPlaces: qY
            }
          })
        } return (0, PY.jsx)(PY.Fragment, {
        children: yY.map((YY => {
          let {
            key: QY,
            name: bY,
            previewUrl: lY,
            icon: vY,
            prize: qY
          } = YY;
          return (0, PY.jsxs)("button", {
            type: "button",
            className: VY()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === vY
            }),
            title: bY,
            "aria-label": bY,
            onClick: () => {
              hY(qY, HY)
            },
            children: [null !== vY && (0, PY.jsx)(pY.e, {
              name: vY
            }), null === vY && null !== lY && (0, PY.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: lY,
              alt: "",
              draggable: !1
            })]
          }, QY)
        }))
      })
    }

    function NY(YY) {
      let {
        superGems: QY,
        lastTier: bY
      } = YY;
      const {
        t: HY
      } = (0, lY.B)();
      return null === QY ? (0, PY.jsx)(ZY.d, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: HY("seasonPass:giftingTotalsHidden", {
          tier: bY
        })
      }) : (0, PY.jsx)(DY.c, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: QY
      })
    }

    function IY(YY) {
      var QY, bY;
      let {
        config: vY,
        own: qY,
        accruing: BY
      } = YY;
      const {
        t: ZY
      } = (0, lY.B)(), fY = null !== (QY = null === qY || void 0 === qY ? void 0 : qY.superGems) && void 0 !== QY ? QY : 0, CY = null !== (bY = null === qY || void 0 === qY ? void 0 : qY.unlocked) && void 0 !== bY ? bY : [], oY = vY.tiers[vY.tiers.length - 1], KY = null !== qY && CY.every(Boolean), eY = Math.min((0, iY.e)(vY.tiers, fY), vY.tiers.length - 1);
      return (0, PY.jsxs)(yY.c, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, PY.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, PY.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: ZY("seasonPass:giftingYourGifts")
          }), KY && BY && (0, PY.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: ZY("seasonPass:giftingAllUnlocked")
          }), !BY && (0, PY.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: ZY("seasonPass:seasonOver")
          })]
        }), null !== qY && (0, PY.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": ZY("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": oY.superGems,
          "aria-valuenow": Math.min(fY, oY.superGems),
          "aria-valuetext": ZY("seasonPass:giftingTotalA11y", {
            superGems: fY.toLocaleString()
          })
        }), (0, PY.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: vY.tiers.map(((YY, QY) => {
            const bY = FY(YY.pack),
              lY = (0, HY.e)(vY.tiers, QY, fY);
            return (0, PY.jsxs)(xY.Fragment, {
              children: [(0, PY.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, PY.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * lY + "%"
                  }
                }), null !== qY && QY === eY && (0, PY.jsx)(yY.c, {
                  level: 3,
                  surface: "raised",
                  as: "span",
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": lY
                  },
                  children: (0, PY.jsx)(DY.c, {
                    amount: fY
                  })
                })]
              }), (0, PY.jsxs)("button", {
                type: "button",
                className: VY()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: CY[QY]
                }),
                onClick: () => {
                  hY(cY(YY, QY, qY), BY)
                },
                children: [(0, PY.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, PY.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: ZY("seasonPass:previewTier", {
                      tier: QY + 1
                    })
                  }), null !== bY.previewUrl && (0, PY.jsx)("img", {
                    src: bY.previewUrl,
                    alt: "",
                    draggable: !1
                  }), CY[QY] && (0, PY.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: ZY("seasonPass:giftingUnlocked"),
                    children: (0, PY.jsx)(pY.e, {
                      name: "check"
                    })
                  })]
                }), (0, PY.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: bY.name
                }), (0, PY.jsx)(DY.c, {
                  className: "SeasonGiftingRoadAmount",
                  amount: YY.superGems
                })]
              })]
            }, YY.pack)
          }))
        })]
      })
    }
    var sY = bY(38652),
      nY = bY(6838);

    function MY(YY) {
      let {
        seasonId: QY,
        config: bY,
        accruing: BY
      } = YY;
      const {
        t: VY
      } = (0, lY.B)(), {
        state: yY,
        retry: pY
      } = (0, nY.d)(QY, !0), ZY = (0, qY.c)().userContext.getOwnedCosmeticPacks(), fY = "loaded" === yY.status ? {
        superGems: yY.leaderboard.own.superGems,
        unlocked: (0, HY.m)(bY.tiers, yY.leaderboard.own.superGems, ZY),
        topPacksOwned: bY.topPacks.map((YY => {
          let {
            pack: QY
          } = YY;
          return ZY.includes(QY)
        }))
      } : null;
      return (0, PY.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, PY.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === yY.status && (0, PY.jsxs)(PY.Fragment, {
            children: [(0, PY.jsx)(IY, {
              config: bY,
              own: null,
              accruing: BY
            }), (0, PY.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, PY.jsx)(vY.d, {})
            })]
          }), "error" === yY.status && (0, PY.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, PY.jsx)(sY.e, {
              message: VY("seasonPass:errorLoadGifting"),
              onRetry: pY
            })
          }), "loaded" === yY.status && null !== fY && (0, PY.jsxs)(PY.Fragment, {
            children: [(0, PY.jsx)(IY, {
              config: bY,
              own: fY,
              accruing: BY
            }), (0, PY.jsx)(WY, {
              leaderboard: yY.leaderboard,
              config: bY,
              accruing: BY
            })]
          })]
        }), (0, PY.jsx)(gY, {
          config: bY,
          own: fY,
          accruing: BY
        })]
      })
    }
  },
  38583: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => BY
    });
    var lY = bY(1517),
      HY = bY(5085),
      vY = bY(1900),
      qY = bY(1418);

    function BY(YY) {
      let {
        count: QY,
        claiming: bY
      } = YY;
      const {
        t: BY
      } = (0, lY.B)();
      return 0 === QY ? null : (0, qY.jsx)(vY.n, {
        className: "SeasonPassClaimAllButton",
        loading: bY,
        onClick: () => {
          HY.d.claimAll().catch((YY => {
            console.error("Failed to claim all season pass rewards", YY)
          }))
        },
        children: BY("seasonPass:claimAll", {
          count: QY
        })
      })
    }
  },
  38652: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY
    });
    var lY = bY(1517),
      HY = bY(1900),
      vY = bY(1418);

    function qY(YY) {
      let {
        message: QY,
        onRetry: bY
      } = YY;
      const {
        t: qY
      } = (0, lY.B)();
      return (0, vY.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, vY.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: QY
        }), (0, vY.jsx)(HY.e, {
          className: "SeasonPassScreenRetry",
          onClick: bY,
          children: qY("seasonPass:retry")
        })]
      })
    }
  },
  38631: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY
    });
    const lY = {
        left: 1,
        right: 1
      },
      HY = {
        left: 0,
        right: 0
      };

    function vY(YY, QY, bY, vY, qY) {
      const BY = Math.max(0, Math.min(1, qY));
      if (YY < QY) return lY;
      const VY = vY && QY < bY;
      return YY === QY ? VY ? {
        left: 1,
        right: Math.min(1, 2 * BY)
      } : lY : VY && YY === QY + 1 ? {
        left: 0 === QY ? BY : Math.max(0, 2 * BY - 1),
        right: 0
      } : HY
    }
  },
  38129: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => pY,
      i: () => yY
    });
    var lY = bY(438),
      HY = bY(38105),
      vY = bY(1517),
      qY = bY(4312),
      BY = bY(1418);
    const VY = {
      appStore: {
        name: HY.k.appStore,
        ...lY.fc.appStore
      },
      googlePlay: {
        name: HY.k.googlePlay,
        ...lY.fc.googlePlay
      },
      discord: {
        name: HY.k.discord,
        ...lY.fc.discord
      }
    };

    function yY(YY) {
      let {
        warning: QY,
        subscriptions: bY
      } = YY;
      const {
        t: lY
      } = (0, vY.B)();
      return null !== bY && 0 === bY.length ? (0, BY.jsx)(BY.Fragment, {
        children: lY(QY)
      }) : (0, BY.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [lY(QY), null === bY && (0, BY.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: lY("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== bY && (0, BY.jsxs)(BY.Fragment, {
          children: [(0, BY.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: lY("auth:deleteAccountStoreSubscriptions")
          }), (0, BY.jsx)(qY.b, {
            className: "DeleteAccountSubtitleLinks",
            links: bY.map((YY => {
              let {
                store: QY,
                managementUrl: bY
              } = YY;
              return {
                ...VY[QY],
                url: bY
              }
            }))
          })]
        })]
      })
    }

    function pY(YY) {
      let {
        deletion: QY
      } = YY;
      const {
        t: bY,
        selectedLanguage: lY
      } = (0, vY.B)(), HY = YY => null === YY ? "" : (0, vY.e)(lY.code, QY.message, YY, {
        dateStyle: "medium"
      });
      return (0, BY.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [bY(QY.message, {
          date: HY(QY.erasesAt),
          until: HY(QY.keptUntil),
          reviewDate: HY(QY.reviewAt)
        }), (0, BY.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: bY("auth:accountDeletionFooter")
        })]
      })
    }
  },
  38180: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => ZY
    });
    var lY = bY(64),
      HY = bY(16),
      vY = bY(1192),
      qY = bY(1517),
      BY = bY(1203),
      VY = bY(1197);
    var yY = bY(9493),
      pY = bY(1418);

    function ZY() {
      const {
        t: YY
      } = (0, qY.B)(), {
        clientEscMenuOptions: QY
      } = (0, HY.o)(["clientEscMenuOptions"]), bY = (0, VY.n)(vY.p), ZY = (0, lY.useRef)({
        landscape: !1,
        portrait: !1
      });
      ZY.current.landscape ||= (0, BY.c)(), ZY.current.portrait ||= (0, BY.d)();
      const fY = function(YY, QY, bY) {
        return YY ? QY ? ["portrait", "landscape"] : ["portrait"] : bY ? ["landscape", "portrait"] : ["landscape"]
      }(bY, ZY.current.landscape, ZY.current.portrait);
      return (0, pY.jsx)(pY.Fragment, {
        children: fY.map((bY => {
          const lY = function(YY) {
              return "portrait" === YY ? "cameraFOVPortrait" : "cameraFOV"
            }(bY),
            qY = "portrait" === bY || fY.length > 1,
            BY = YY("portrait" === bY ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, pY.jsx)(yY.k, {
            name: qY ? `${YY("settingsMenu:fieldOfView")} (${BY})` : YY("settingsMenu:fieldOfView"),
            min: vY.h,
            max: vY.g,
            step: 1,
            initValue: QY[lY],
            onChange: YY => {
              HY.d.setClientEscMenuOptions("cameraFOVPortrait" === lY ? {
                cameraFOVPortrait: YY
              } : {
                cameraFOV: YY
              })
            }
          }, bY)
        }))
      })
    }
  },
  38205: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => CY
    });
    var lY = bY(64),
      HY = bY(16),
      vY = bY(105),
      qY = bY(6621),
      BY = bY(1517),
      VY = bY(38210),
      yY = bY(1900),
      pY = bY(1897),
      ZY = bY(9493),
      fY = bY(1418);

    function CY() {
      var YY;
      const {
        t: QY
      } = (0, BY.B)(), {
        clientEscMenuOptions: bY
      } = (0, HY.o)(["clientEscMenuOptions"]), [vY, yY] = (0, lY.useState)(!1), [CY, FY] = (0, lY.useState)(!1), xY = () => {
        yY((0, VY.u)()), FY((0, qY.i)("pixelScale"))
      };
      (0, lY.useEffect)((() => (xY(), (0, VY.A)(xY))), []), (0, pY.e)("appManagerUpdated|clientEscMenuOptions", xY);
      const KY = bY.pixelSmoothing && (CY || vY) ? (0, fY.jsx)(oY, {
        on: !CY
      }) : null;
      return (0, fY.jsx)(ZY.k, {
        name: QY("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (YY = bY.pixelScale) && void 0 !== YY ? YY : 1,
        onChange: YY => {
          const QY = YY !== HY.d.get("clientEscMenuOptions").pixelScale || (0, VY.t)();
          QY && (0, qY.k)("pixelScale"), HY.d.setClientEscMenuOptions({
            pixelScale: YY
          }), QY && (0, VY.f)()
        },
        circleInfoText: QY("settingsMenu:pixelScaleInfo"),
        note: vY ? QY("settingsMenu:pixelScaleLowered") : void 0,
        format: YY => `${YY}x`,
        labelAction: KY
      })
    }

    function oY(YY) {
      let {
        on: QY
      } = YY;
      const {
        t: bY
      } = (0, BY.B)();
      return (0, fY.jsx)(yY.Y, {
        ariaLabel: bY("settingsMenu:pixelScaleAutoLabel"),
        active: QY,
        pressed: QY,
        onClick: () => {
          QY ? (0, qY.k)("pixelScale") : ((0, qY.e)("pixelScale"), HY.d.setClientEscMenuOptions({
            pixelScale: (0, vY.getDeviceDefaultPixelScale)()
          })), (0, VY.f)()
        },
        children: bY("settingsMenu:pixelScaleAuto")
      })
    }
  },
  38175: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => CY
    });
    var lY = bY(64),
      HY = bY(1517),
      vY = bY(16),
      qY = bY(1897),
      BY = bY(3034),
      VY = bY(3025),
      yY = bY(2860),
      pY = bY(1900),
      ZY = bY(1418);
    const fY = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function CY() {
      const {
        t: YY
      } = (0, HY.B)(), QY = (0, yY.e)(), {
        mobilePushNotificationsCanAsk: bY
      } = (0, vY.o)(["mobilePushNotificationsCanAsk"]), [CY, oY] = (0, lY.useState)(null), [FY, xY] = (0, lY.useState)(!1), [KY, eY] = (0, lY.useState)(null), [DY, GY] = (0, lY.useState)(!1), AY = (0, lY.useCallback)((() => {
        (0, BY.b)().then((YY => {
          QY.current && (oY(YY), xY(!1))
        })).catch((YY => {
          console.error("Failed to load push notification targets:", YY), QY.current && xY(!0)
        }))
      }), [QY]), LY = (0, lY.useCallback)((() => {
        (0, VY.d)().then((YY => {
          QY.current && eY((() => YY))
        }))
      }), [QY]);
      (0, lY.useEffect)((() => {
        AY()
      }), [AY]), (0, lY.useEffect)((() => {
        LY()
      }), [LY, bY]), (0, qY.e)(BY.g, AY);
      const mY = null === CY ? [] : Object.keys(fY).filter((YY => CY[YY] > 0));
      return (0, ZY.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, ZY.jsx)("div", {
          className: "SliderText",
          children: YY("notificationSettings:pushNotifications")
        }), null === CY && FY && (0, ZY.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: YY("notificationSettings:pushTargetsLoadFailed")
        }), null !== CY && 0 === mY.length && (0, ZY.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: YY("notificationSettings:pushTargetsNone")
        }), mY.length > 0 && (0, ZY.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: mY.map((QY => {
            var bY;
            return (0, ZY.jsx)("li", {
              children: YY(fY[QY], {
                count: null !== (bY = null === CY || void 0 === CY ? void 0 : CY[QY]) && void 0 !== bY ? bY : 0
              })
            }, QY)
          }))
        }), null !== KY && (0, ZY.jsx)(pY.e, {
          className: "PushNotificationSettingsButton",
          loading: DY,
          onClick: () => {
            GY(!0), KY().catch((YY => {
              console.error("Failed to turn on push notifications:", YY)
            })).finally((() => {
              QY.current && (GY(!1), LY())
            }))
          },
          children: YY("notificationSettings:pushTurnOn")
        })]
      })
    }
  },
  38119: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => ZY
    });
    var lY = bY(64),
      HY = bY(2623),
      vY = bY(1517),
      qY = bY(4997),
      BY = bY(5030),
      VY = bY(4079),
      yY = bY(1900),
      pY = bY(1418);

    function ZY(YY) {
      let {
        subscribable: QY,
        days: bY,
        price: ZY,
        buying: fY,
        onBuyDays: CY
      } = YY;
      const {
        t: oY
      } = (0, vY.B)(), [FY, xY] = (0, lY.useState)(HY.subscriptionsSold), KY = (0, qY.e)(QY && FY);
      return (0, pY.jsxs)(pY.Fragment, {
        children: [QY && (0, pY.jsx)("div", {
          className: "AccountSettingsHyperRankSubscribe",
          children: (0, pY.jsx)(BY.d, {
            onOfferedChange: xY,
            source: "accountSettings"
          })
        }), KY && (0, pY.jsx)(qY.c, {
          days: bY,
          price: ZY,
          disabled: fY,
          onClick: CY
        }), !KY && (0, pY.jsxs)(yY.n, {
          className: "AccountSettingsHyperRankProlong",
          loading: fY,
          onClick: CY,
          children: [(0, pY.jsx)(VY.k, {}), oY("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: bY,
            price: ZY
          })]
        })]
      })
    }
  },
  38302: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => GY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(1900),
      BY = bY(38307),
      VY = bY(2547),
      yY = bY(2596),
      pY = bY(6310),
      ZY = bY(16),
      fY = bY(1393),
      CY = bY(2506),
      oY = bY(9493),
      FY = bY(4158),
      xY = bY(38313),
      KY = bY(12191),
      eY = bY(1150),
      DY = bY(1418);
    const GY = (0, lY.memo)((function() {
      const {
        clientEscMenuOptions: YY
      } = (0, ZY.o)(["clientEscMenuOptions"]), {
        recording: QY,
        clipping: bY,
        hasClipBuffer: HY
      } = (0, yY.k)("replayRecorder"), GY = (0, yY.h)("connectedGame", (YY => YY.replay)), AY = (0, pY.j)(), LY = !1 === (0, FY.k)("canRecordReplays"), mY = !(0, xY.j)();
      (0, lY.useEffect)((() => {
        VY.gameBridge.send("setRecorderPrefs", {
          clipping: YY.enableClipping,
          clipSeconds: YY.clipDurationSeconds
        })
      }), [YY.enableClipping, YY.clipDurationSeconds]);
      const PY = AY || GY,
        rY = !PY && !LY && !mY,
        jY = QY || rY,
        cY = rY,
        hY = cY && bY && !QY;

      function wY() {
        jY && VY.gameBridge.send("toggleRecording", null)
      }
      return (0, DY.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, DY.jsxs)("div", {
          className: "SettingBox",
          children: [(0, DY.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: QY ? (0, DY.jsxs)(DY.Fragment, {
              children: [(0, DY.jsxs)(qY.R, {
                className: "ReplayViewerCategoryButton",
                onClick: wY,
                disabled: !jY,
                children: [(0, DY.jsx)("span", {
                  children: "Stop Recording"
                }), (0, DY.jsx)(CY.b, {
                  noaAction: "recordGame"
                })]
              }), (0, DY.jsx)(BY.d, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, DY.jsxs)(qY.e, {
              className: "ReplayViewerCategoryButton",
              onClick: wY,
              disabled: !jY,
              children: [(0, DY.jsx)("span", {
                children: "Start Recording"
              }), (0, DY.jsx)(CY.b, {
                noaAction: "recordGame"
              })]
            })
          }), mY && (0, DY.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: KY.e.appCantSave.text
          }), LY && !mY && (0, DY.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), PY && !QY && !mY && (0, DY.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, DY.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, DY.jsx)(oY.c, {
            label: "Enable clipping",
            checked: YY.enableClipping,
            disabled: !cY,
            onClick: function(YY) {
              cY && ZY.d.setClientEscMenuOptions({
                enableClipping: YY
              })
            },
            className: vY()({
              SettingBoxDisabled: !cY
            })
          }), (0, DY.jsx)(oY.k, {
            name: "Clip duration (seconds)",
            min: eY.n,
            max: eY.k,
            step: eY.e,
            initValue: YY.clipDurationSeconds,
            onChange: function(YY) {
              ZY.d.setClientEscMenuOptions({
                clipDurationSeconds: YY
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !cY || !YY.enableClipping
          })]
        }), (0, DY.jsxs)("div", {
          className: "SettingBox",
          children: [(0, DY.jsxs)(qY.e, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              hY && VY.gameBridge.send("saveClip", null)
            },
            disabled: !hY,
            children: [(0, DY.jsx)("span", {
              children: "Record clip"
            }), (0, DY.jsx)(CY.b, {
              noaAction: "recordClip"
            })]
          }), YY.enableClipping && !HY && cY && !QY && (0, DY.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), QY && (0, DY.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, DY.jsxs)("div", {
          className: "SettingBox",
          children: [(0, DY.jsxs)(qY.e, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, pY.h)(!0), fY.c.close()
            },
            disabled: AY,
            children: [(0, DY.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, DY.jsx)(CY.b, {
              noaAction: "replayViewerOpen"
            })]
          }), AY && (0, DY.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, DY.jsxs)("div", {
          className: "SettingBox",
          children: [(0, DY.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, DY.jsx)("iframe", {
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
  37999: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => KY,
      f: () => CY,
      g: () => xY,
      h: () => FY,
      j: () => eY
    });
    var lY = bY(2494),
      HY = bY(38006),
      vY = bY(739),
      qY = bY(16),
      BY = bY(2547),
      VY = bY(6617),
      yY = bY(29),
      pY = bY(6496);
    const ZY = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function fY(YY) {
      return ZY.has(YY) ? BY.gameBridge.lookup("lG", null) : null
    }

    function CY(YY) {
      if (!(0, vY.E)(qY.d.get("clientEscMenuOptions")[YY])) return qY.d.get("clientEscMenuOptions")[YY];
      const QY = fY(YY);
      return null !== QY ? QY[ZY.get(YY)] : yY.k.getItem(YY)
    }

    function oY(YY, QY, bY) {
      return null !== bY && YY >= QY && bY > YY
    }

    function FY(YY) {
      let QY, bY = null;
      const qY = {
        own(qY) {
          const BY = function(YY, QY) {
            if ((0, vY.E)(yY.k.getItem(YY))) return null;
            const bY = "vertical" === ZY.get(YY) ? 1 : 0;
            return (0, lY.g)((0, VY.h)()[bY], QY[bY], (0, HY.d)(QY)[bY])
          }(YY, qY);
          return void 0 !== QY && BY === QY || (bY = BY), bY
        },
        toSave(YY, bY, lY) {
          const HY = qY.own(lY);
          return QY = oY(YY, bY, HY) ? HY : YY, QY
        }
      };
      return qY
    }

    function xY(YY, QY, bY) {
      return lY => {
        const HY = QY.own(bY);
        return oY(lY, YY, HY) ? `\u2066${`${HY}\xa0\u2192\xa0${lY}`}\u2069` : String(lY)
      }
    }

    function KY(YY, QY) {
      return !0 === YY.showFog && YY.fogChunkDistance > QY
    }

    function eY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : QY;
      if ("useTouchControls" === YY) return void(0, pY.d)(QY);
      YY in qY.d.get("clientEscMenuOptions") && qY.d.setClientEscMenuOptions({
        [YY]: QY
      });
      const lY = fY(YY);
      null !== lY && BY.gameBridge.send("setChunkAddDistance", {
        ...lY,
        [ZY.get(YY)]: QY
      }), yY.k.setItem(YY, bY)
    }
  },
  38189: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY
    });
    var lY = bY(38198);

    function HY(YY, QY, bY, HY, vY, qY) {
      return qY ? {
        translationKey: "ios27WebGpuPause:graphicsLabel",
        checked: !1,
        disabled: !0
      } : (0, lY.d)(bY, HY) && !0 === QY ? {
        translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
        checked: !0,
        disabled: !0
      } : {
        translationKey: !1 !== QY ? "settingsMenu:newWebGpu" : vY ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
        checked: YY && !1 !== QY,
        disabled: !0 !== QY
      }
    }
  },
  38374: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => jl
    });
    var lY = bY(1587),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(1393),
      BY = bY(1900),
      VY = bY(438),
      yY = bY(5223),
      pY = bY(105),
      ZY = bY(11898),
      fY = bY(2547),
      CY = bY(2596),
      oY = bY(38383),
      FY = bY(446),
      xY = bY(38394),
      KY = bY(1760),
      eY = bY(6057),
      DY = bY(739),
      GY = bY(1813),
      AY = bY(2676),
      LY = bY(7568),
      mY = bY(1418);

    function PY(YY) {
      let {
        item: QY,
        size: bY
      } = YY;
      const {
        image: lY,
        schematicId: HY,
        imageColour: vY
      } = QY;
      if (HY) return (0, mY.jsx)("div", {
        className: "ShopSchematic",
        style: bY && {
          width: `${bY.width}rem`,
          height: `${bY.height}rem`
        },
        children: (0, mY.jsx)(LY.c, {
          game: {
            schematicId: HY
          }
        })
      });
      var qY, BY, VY;
      if ((0, AY.f)(lY)) return bY ? (0, mY.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${bY.width}rem`,
          height: "0",
          minHeight: `${bY.height}rem`
        },
        children: (0, mY.jsx)(AY.d, {
          itemName: lY,
          amount: null !== (qY = QY.amount) && void 0 !== qY ? qY : 0,
          amountFontSize: bY.height / 4 + "rem",
          enchantmentTier: null === (BY = QY.enchant) || void 0 === BY ? void 0 : BY.tier
        })
      }) : (0, mY.jsx)(AY.d, {
        itemName: lY,
        amount: 0,
        enchantmentTier: null === (VY = QY.enchant) || void 0 === VY ? void 0 : VY.tier
      });
      const yY = lY.slice(-4);
      return ".jpg" === yY || ".png" === yY ? (0, mY.jsx)(rY, {
        image: lY,
        width: null === bY || void 0 === bY ? void 0 : bY.width
      }) : (0, mY.jsx)(GY.e, {
        name: lY,
        className: "SelectedItemImage",
        style: {
          color: vY
        }
      })
    }

    function rY(YY) {
      let {
        image: QY,
        width: bY
      } = YY;
      const {
        gameNameWithVariation: lY
      } = (0, CY.k)("connectedGame"), HY = QY.endsWith(".jpg");
      return (0, mY.jsx)("img", {
        className: vY()({
          ShopPixelImage: !HY
        }),
        style: void 0 === bY ? void 0 : {
          width: `${HY?1.6*bY:bY}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,FY.Wb)(lY)}/${QY}`,
        alt: QY,
        draggable: !1
      })
    }
    var jY = bY(18),
      cY = bY(1897),
      hY = bY(4158),
      wY = bY(2750),
      dY = bY(38068),
      gY = bY(2503),
      zY = bY(38401),
      iY = bY(2213),
      uY = bY(64),
      OY = bY(1517),
      WY = bY(1574),
      tY = bY(425),
      EY = bY(2193),
      UY = bY(12006),
      NY = bY(4179),
      IY = bY(4186),
      sY = bY(38403);
    const nY = [{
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

    function MY(YY) {
      for (const {
          threshold: QY,
          suffix: bY
        }
        of nY)
        if (YY >= QY) {
          const lY = YY / QY;
          return lY >= 100 ? `${Math.floor(lY)}${bY}` : lY >= 10 ? `${lY.toFixed(1).replace(/\.0$/,"")}${bY}` : `${lY.toFixed(2).replace(/\.?0+$/,"")}${bY}`
        } return String(YY)
    }
    var aY = bY(1914),
      XY = bY(4846);
    const TY = {
        normal: "0.8em",
        big: "1em"
      },
      RY = (0, uY.memo)((function(YY) {
        let {
          item: QY,
          amount: bY = 0,
          size: lY = "normal",
          tier: HY = null
        } = YY;
        return (0, mY.jsx)("div", {
          className: vY()("SmpSlot", `SmpSlot-${lY}`),
          children: QY && (0, mY.jsx)(AY.d, {
            itemName: QY,
            amount: bY > 1 ? bY : 0,
            amountFontSize: TY[lY],
            enchantmentTier: HY
          })
        })
      }));

    function SY(YY) {
      let {
        enchant: QY
      } = YY;
      const bY = QY ? (0, oY.i)(QY.enchantments) : [];
      return 0 === bY.length ? null : (0, mY.jsx)("small", {
        className: "SmpEnchantments",
        children: bY.map((YY => {
          let [bY, lY] = YY;
          return (0, mY.jsxs)("span", {
            children: [(0, mY.jsx)(gY.b, {
              text: [{
                icon: (0, oY.f)(bY, null === QY || void 0 === QY ? void 0 : QY.enchantmentData)
              }]
            }), (0, oY.h)(bY, lY)]
          }, bY)
        }))
      })
    }

    function JY(YY) {
      let {
        amount: QY,
        exact: bY = !1,
        className: lY
      } = YY;
      return (0, mY.jsxs)("span", {
        className: vY()("SmpGold", lY),
        children: [(0, mY.jsx)("span", {
          className: "SmpCoin",
          children: (0, mY.jsx)(AY.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), bY ? QY.toLocaleString("en-US") : MY(QY)]
      })
    }

    function kY(YY) {
      let {
        count: QY = 5,
        grid: bY = !1
      } = YY;
      return (0, mY.jsx)("div", {
        className: bY ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: QY
        }, ((YY, QY) => (0, mY.jsxs)("div", {
          className: vY()(bY ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, mY.jsx)("div", {
            className: vY()("SmpSlot", bY ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, mY.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, mY.jsx)("b", {}), (0, mY.jsx)("small", {})]
          }), (0, mY.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, QY)))
      })
    }

    function YQ(YY) {
      let {
        title: QY,
        children: bY
      } = YY;
      return (0, mY.jsxs)(lY.c, {
        level: 2,
        surface: "raised",
        className: "SmpEmpty",
        children: [(0, mY.jsx)("b", {
          children: QY
        }), bY && (0, mY.jsx)("small", {
          children: bY
        })]
      })
    }

    function QQ(YY) {
      let {
        entry: QY
      } = YY;
      return (0, mY.jsx)(YQ, {
        title: (0, mY.jsx)(gY.b, {
          text: QY.item.customTitle
        }),
        children: (0, mY.jsx)(gY.b, {
          text: QY.item.description
        })
      })
    }

    function bQ(YY) {
      return (0, mY.jsx)(XY.e, {
        ...YY,
        className: vY()("SmpChoice", YY.className),
        reselectable: !0
      })
    }

    function lQ() {
      return (0, mY.jsx)("span", {
        className: "SmpLoader",
        children: (0, mY.jsx)(aY.d, {})
      })
    }

    function HQ(YY) {
      let {
        value: QY,
        onChange: bY,
        min: lY = 1,
        max: HY,
        step: vY = 1,
        label: qY
      } = YY;
      const BY = (0, uY.useRef)(null),
        VY = (0, uY.useRef)(QY);
      VY.current = QY;
      const [yY, pY] = (0, uY.useState)(null), ZY = YY => Math.max(lY, Math.min(HY, Math.floor(YY))), fY = YY => {
        const QY = VY.current,
          lY = "function" === typeof vY ? vY(QY, YY) : vY,
          HY = ZY(QY + lY * YY);
        VY.current = HY, bY(HY)
      };
      (0, uY.useEffect)((() => {
        if (null === yY) return;
        let YY;
        const QY = () => {
            pY(null)
          },
          bY = setTimeout((() => {
            YY = setInterval((() => {
              fY(yY);
              const YY = VY.current;
              (yY > 0 ? YY >= HY : YY <= lY) && QY()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", QY), window.addEventListener("pointercancel", QY), window.addEventListener("blur", QY), () => {
          clearTimeout(bY), clearInterval(YY), window.removeEventListener("pointerup", QY), window.removeEventListener("pointercancel", QY), window.removeEventListener("blur", QY)
        }
      }), [yY]), (0, uY.useEffect)((() => {
        const YY = BY.current;
        YY && document.activeElement !== YY && YY.value !== String(QY) && (YY.value = String(QY))
      }), [QY]), (0, uY.useEffect)((() => {
        const YY = BY.current;
        if (!YY) return;
        const QY = () => {
          YY.value = String(VY.current)
        };
        return YY.addEventListener("blur", QY), () => {
          YY.removeEventListener("blur", QY)
        }
      }), []);
      const CY = YY => (0, mY.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${YY>0?"More":"Less"} ${qY}`,
        disabled: YY > 0 ? QY >= HY : QY <= lY,
        onPointerDown: QY => {
          0 === QY.button && (fY(YY), pY(YY))
        },
        onKeyDown: QY => {
          "Enter" !== QY.key && " " !== QY.key || fY(YY)
        },
        onContextMenu: YY => {
          YY.preventDefault()
        },
        children: YY > 0 ? "+" : "\u2212"
      });
      return (0, mY.jsxs)("div", {
        className: "SmpStepper",
        children: [CY(-1), (0, mY.jsx)(iY.b, {
          className: "SmpStepperInput",
          domRef: BY,
          defaultValue: String(QY),
          ariaLabel: qY,
          type: "text",
          blurOnEnter: !0,
          onValueChange: YY => {
            const QY = YY.replace(/[^\d]/g, "");
            BY.current && QY !== YY && (BY.current.value = QY), "" !== QY && bY(ZY(Number(QY)))
          }
        }), CY(1)]
      })
    }

    function vQ(YY) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, YY))) - 1))
    }
    var qQ = bY(38412),
      BQ = bY(769);
    const VQ = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    BQ.r, FY.Pc.length;
    new Map;
    var yQ = bY(5916);

    function pQ(YY, QY) {
      var bY;
      return QY && (null === (bY = YY[QY]) || void 0 === bY ? void 0 : bY.smp) || null
    }

    function ZQ(YY, QY) {
      const bY = [];
      for (const HY of (0, sY.r)(YY)) {
        var lY;
        const vY = YY[HY];
        (null === (lY = vY.smp) || void 0 === lY ? void 0 : lY.kind) === QY && bY.push({
          key: HY,
          item: vY,
          meta: vY.smp
        })
      }
      return bY
    }

    function fQ(YY, QY) {
      var bY;
      return null !== (bY = ZQ(YY, QY)[0]) && void 0 !== bY ? bY : null
    }
    const CQ = "50% 0% 50% 0%",
      oQ = [{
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

    function FQ(YY) {
      const QY = YY - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: bY,
          suffix: lY
        }
        of oQ)
        if (QY >= bY) return `${Math.floor(QY/bY)}${lY}`;
      return "<1s"
    }

    function xQ(YY) {
      const QY = YY.map(ZY.i),
        bY = [];
      return QY.forEach(((YY, lY) => {
        const HY = function(YY) {
            const QY = YY.match(/\d+/);
            return QY ? Number(QY[0]) : 0
          }(YY),
          vY = lY === QY.length - 1;
        (vY || 1 === HY || 10 === HY || 100 === HY) && bY.push({
          label: YY,
          quantity: HY,
          isAll: vY
        })
      })), bY
    }
    let KQ = null;

    function eQ(YY, QY) {
      const bY = QY.trim().toLowerCase();
      if (!bY) return [];
      const lY = YY => {
          if (YY === bY) return 0;
          if (YY.startsWith(bY)) return 1;
          const QY = YY.indexOf(bY);
          return -1 === QY ? -1 : 2 + QY
        },
        HY = [];
      for (const BY of YY) {
        const YY = [lY(BY.lowerLabel), lY(BY.lowerName)].filter((YY => -1 !== YY));
        YY.length && HY.push({
          item: BY,
          rank: Math.min(...YY)
        })
      }
      if (HY.length > 0) return HY.sort(((YY, QY) => YY.rank - QY.rank)).map((YY => YY.item));
      const vY = [...bY],
        qY = YY => {
          let QY = 0;
          for (const bY of vY) {
            if (QY = YY.indexOf(bY, QY), -1 === QY) return !1;
            QY++
          }
          return !0
        };
      return YY.filter((YY => qY(YY.lowerLabel) || qY(YY.lowerName)))
    }

    function DQ(YY, QY) {
      var bY;
      return null !== (bY = null === YY || void 0 === YY ? void 0 : YY[QY]) && void 0 !== bY ? bY : QY
    }

    function GQ(YY, QY) {
      const bY = YY.userInput;
      return void 0 !== QY && "dropdown" === (null === bY || void 0 === bY ? void 0 : bY.type) && bY.dropdownOptions.map(ZY.i).includes(QY) ? QY : function(YY) {
        const QY = YY.userInput;
        if ("dropdown" !== (null === QY || void 0 === QY ? void 0 : QY.type) || 0 === QY.dropdownOptions.length) return null;
        const bY = QY.dropdownOptions.map(ZY.i);
        return QY.initialValue && bY.includes(QY.initialValue) ? QY.initialValue : bY[bY.length - 1]
      }(YY)
    }

    function AQ(YY) {
      return void 0 === YY ? "" : JSON.stringify(YY)
    }
    const LQ = (0, uY.createContext)(null);

    function mQ() {
      return (0, uY.useContext)(LQ)
    }
    var PQ = bY(5267);
    const rQ = (0, uY.memo)((function(YY) {
        let {
          name: QY,
          label: bY,
          onPick: lY
        } = YY;
        return (0, mY.jsxs)("button", {
          type: "button",
          className: "SmpCatalogueTile",
          title: bY,
          onClick: () => {
            lY(QY)
          },
          children: [(0, mY.jsx)(RY, {
            item: QY,
            size: "big"
          }), (0, mY.jsx)("span", {
            children: bY
          })]
        })
      })),
      jQ = (0, uY.memo)((function(YY) {
        let {
          items: QY,
          query: bY,
          onPick: lY
        } = YY;
        const {
          t: HY
        } = (0, OY.B)(), [vY, qY] = (0, uY.useState)(new Set), BY = (0, uY.useMemo)((() => function(YY) {
          const QY = new Map;
          for (const bY of YY) {
            let YY = QY.get(bY.category);
            YY || (YY = [], QY.set(bY.category, YY)), YY.push(bY)
          }
          return [...VQ, "other"].filter((YY => QY.has(YY))).map((YY => ({
            category: YY,
            items: QY.get(YY)
          })))
        }(QY)), [QY]), VY = (0, uY.useMemo)((() => eQ(QY, bY).slice(0, 60)), [QY, bY]);
        return bY.trim() ? 0 === VY.length ? (0, mY.jsx)(YQ, {
          title: HY("smpShop:noItemsFound", {
            query: bY.trim()
          }),
          children: HY("smpShop:tryShorterName")
        }) : (0, mY.jsx)(PQ.b, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: CQ,
          observerUpdateDeps: [bY],
          children: VY.map((YY => (0, mY.jsx)(rQ, {
            name: YY.name,
            label: YY.label,
            onPick: lY
          }, YY.name)))
        }) : (0, mY.jsx)(mY.Fragment, {
          children: BY.map((YY => {
            let {
              category: QY,
              items: bY
            } = YY;
            const BY = vY.has(QY) || bY.length <= 48,
              VY = BY ? bY : bY.slice(0, 48);
            return (0, mY.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, mY.jsxs)("h4", {
                children: [HY("other" === QY ? "smpShop:otherItems" : `creativeInventory:${QY}`), !BY && (0, mY.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    qY(new Set([...vY, QY]))
                  },
                  children: HY("smpShop:showAll", {
                    count: bY.length
                  })
                })]
              }), (0, mY.jsx)(PQ.b, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: CQ,
                observerUpdateDeps: [BY],
                children: VY.map((YY => (0, mY.jsx)(rQ, {
                  name: YY.name,
                  label: YY.label,
                  onPick: lY
                }, YY.name)))
              })]
            }, QY)
          }))
        })
      }));

    function cQ(YY, QY) {
      const {
        searched: bY,
        shown: lY,
        searchFor: HY,
        loading: vY
      } = function(YY, QY) {
        var bY;
        const lY = mQ(),
          [HY, vY] = (0, uY.useState)(void 0),
          qY = (0, uY.useRef)(void 0),
          BY = (0, uY.useRef)(0),
          VY = (0, uY.useRef)(void 0),
          yY = null !== (bY = null === YY || void 0 === YY ? void 0 : YY.meta.item) && void 0 !== bY ? bY : null,
          pY = !!YY && lY.isPending(YY.key);
        (0, uY.useEffect)((() => {
          if (!YY || pY || !QY || void 0 === HY || HY === yY) return;
          const bY = HY === qY.current && lY.gaveUpAt(YY.key) > BY.current && VY.current !== HY;
          (HY !== qY.current || bY) && lY.act(YY.key, null !== HY && void 0 !== HY ? HY : "*", bY) && (bY && (VY.current = HY), qY.current = HY, BY.current = Date.now())
        }), [YY, pY, QY, HY, yY, lY]);
        const ZY = (0, uY.useCallback)((YY => {
            qY.current = void 0, VY.current = void 0, vY(YY)
          }), []),
          fY = void 0 !== HY && HY !== yY && (pY || qY.current !== HY);
        return {
          searched: yY,
          shown: fY ? HY : yY,
          searchFor: ZY,
          loading: fY || pY || null !== yY && !QY
        }
      }(YY, QY), qY = (0, uY.useMemo)((() => function() {
        var YY;
        let QY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          bY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          lY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const HY = `${(0,yQ.h)()}\x1f${QY.join("\x1e")}\x1f${bY.join("\x1e")}\x1f${JSON.stringify(lY)}`;
        if ((null === (YY = KQ) || void 0 === YY ? void 0 : YY.key) === HY) return KQ.items;
        const vY = new Set(bY),
          qY = new Set,
          BY = [],
          VY = (YY, QY) => {
            var bY;
            if (!YY || qY.has(YY) || vY.has(YY)) return;
            qY.add(YY);
            const HY = null !== (bY = lY[YY]) && void 0 !== bY ? bY : YY;
            BY.push({
              name: YY,
              label: HY,
              lowerLabel: HY.toLowerCase(),
              lowerName: YY.toLowerCase(),
              category: QY
            })
          };
        for (const pY of (0, qQ.creativeItemIds)()) {
          var yY;
          (0, qQ.itemIsDisabled)(pY, !0, !0, !1) || (0, qQ.showOnlyInCreativeSearch)(pY) || VY((0, yQ.g)(pY), null !== (yY = (0, qQ.creativeCategoryOf)(pY)) && void 0 !== yY ? yY : "other")
        }
        for (const pY of QY) VY(pY, "other");
        return KQ = {
          key: HY,
          items: BY
        }, BY
      }(null === YY || void 0 === YY ? void 0 : YY.meta.extra, null === YY || void 0 === YY ? void 0 : YY.meta.excluded, null === YY || void 0 === YY ? void 0 : YY.meta.names)), [null === YY || void 0 === YY ? void 0 : YY.meta.extra, null === YY || void 0 === YY ? void 0 : YY.meta.excluded, null === YY || void 0 === YY ? void 0 : YY.meta.names]), [BY, VY] = (0, uY.useState)(""), [yY, pY] = (0, uY.useState)(0), [ZY, fY] = (0, uY.useState)("recent"), CY = (0, uY.useCallback)((YY => {
        VY(""), pY((YY => YY + 1)), HY(YY)
      }), [HY]), oY = "browse" === ZY || "" !== BY.trim();
      return {
        searched: bY,
        shown: lY,
        searchFor: HY,
        loading: vY,
        catalogue: qY,
        names: null === YY || void 0 === YY ? void 0 : YY.meta.names,
        query: BY,
        setQuery: VY,
        searchBoxKey: yY,
        pickItem: CY,
        setView: fY,
        browsing: oY
      }
    }

    function hQ(YY) {
      let {
        browser: QY,
        children: bY
      } = YY;
      const {
        t: lY
      } = (0, OY.B)(), HY = mQ();
      return (0, mY.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, mY.jsx)("div", {
          className: "SmpSearch",
          children: (0, mY.jsx)(iY.b, {
            className: "SmpSearchInput",
            placeholderText: lY("smpShop:searchPlaceholder"),
            defaultValue: QY.query,
            onValueChange: YY => {
              QY.setQuery(YY), QY.searched && YY.trim() && QY.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const YY = eQ(QY.catalogue, QY.query)[0];
              YY ? QY.pickItem(YY.name) : QY.query.trim() && HY.notify(lY("smpShop:noItemsFound", {
                query: QY.query.trim()
              }))
            }
          }, QY.searchBoxKey)
        }), bY]
      })
    }

    function wQ(YY) {
      let {
        browser: QY,
        recentLabel: bY,
        children: lY
      } = YY;
      const {
        t: HY
      } = (0, OY.B)();
      return (0, mY.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, mY.jsx)(bQ, {
          options: [{
            value: "recent",
            label: bY
          }, {
            value: "browse",
            label: HY("smpShop:browseItems")
          }],
          value: QY.browsing ? "browse" : "recent",
          onChange: QY.setView,
          ariaLabel: HY("smpShop:show")
        }), !QY.browsing && lY]
      })
    }

    function dQ(YY) {
      let {
        item: QY,
        names: bY,
        summary: lY,
        onBack: HY,
        children: vY
      } = YY;
      const {
        t: qY
      } = (0, OY.B)();
      return (0, mY.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, mY.jsx)(BY.c, {
          className: "SmpBackButton",
          onClick: HY,
          children: qY("general:back")
        }), (0, mY.jsx)(RY, {
          item: QY,
          size: "big"
        }), (0, mY.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, mY.jsx)("b", {
            children: DQ(bY, QY)
          }), lY && (0, mY.jsx)("small", {
            children: lY
          })]
        }), vY]
      })
    }

    function gQ(YY) {
      let {
        browser: QY,
        className: bY,
        action: lY,
        above: HY,
        list: qY,
        summary: BY,
        recentLabel: VY,
        listControls: yY,
        onBack: pY
      } = YY;
      return (0, mY.jsxs)("div", {
        className: vY()("SmpScreen", bY),
        children: [(0, mY.jsx)(hQ, {
          browser: QY,
          children: lY
        }), QY.shown && (0, mY.jsx)(dQ, {
          item: QY.shown,
          names: QY.names,
          summary: !QY.loading && BY,
          onBack: () => {
            null === pY || void 0 === pY || pY(), QY.searchFor(null)
          },
          children: yY
        }), HY, QY.shown ? qY : (0, mY.jsxs)(mY.Fragment, {
          children: [(0, mY.jsx)(wQ, {
            browser: QY,
            recentLabel: VY,
            children: yY
          }), QY.browsing ? (0, mY.jsx)(jQ, {
            items: QY.catalogue,
            query: QY.query,
            onPick: QY.pickItem
          }) : qY]
        })]
      })
    }

    function zQ(YY, QY) {
      const bY = YY.map((YY => {
        let {
          meta: QY
        } = YY;
        return QY.pricePerItem
      }));
      return "min" === QY ? Math.min(...bY) : Math.max(...bY)
    }
    var iQ = bY(9403);
    const uQ = (0, uY.memo)((function(YY) {
      var QY, bY, lY;
      const {
        t: HY
      } = (0, OY.B)(), vY = null === YY.seller, qY = YY.quantity * YY.pricePerItem;
      return (0, mY.jsxs)("div", {
        className: YY.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, mY.jsx)(RY, {
          item: YY.item,
          amount: YY.quantity,
          size: YY.grid ? "big" : "normal",
          tier: null !== (QY = null === (bY = YY.enchant) || void 0 === bY ? void 0 : bY.tier) && void 0 !== QY ? QY : null
        }), (0, mY.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, mY.jsx)("b", {
            children: (0, mY.jsx)(gY.b, {
              text: null !== (lY = YY.title) && void 0 !== lY ? lY : `${YY.quantity}x ${YY.item}`
            })
          }), (0, mY.jsx)(SY, {
            enchant: YY.enchant
          }), (0, mY.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, mY.jsx)("span", {
              children: vY ? HY("smpShop:you") : (0, mY.jsx)(gY.b, {
                text: [{
                  entityName: YY.seller
                }]
              })
            }), (0, mY.jsx)("span", {
              children: HY("smpShop:timeLeft", {
                time: FQ(YY.expiresAt)
              })
            })]
          })]
        }), (0, mY.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, mY.jsx)(JY, {
            amount: YY.pricePerItem
          }), (0, mY.jsx)("small", {
            children: HY("smpShop:each")
          })]
        }), (0, mY.jsx)(BY.e, {
          className: "SmpBuyButton",
          disabled: vY || !YY.canAfford && !YY.busy,
          loading: YY.busy,
          onClick: () => {
            YY.onBuy(YY.itemKey)
          },
          children: vY ? HY("smpShop:yours") : (0, mY.jsx)(JY, {
            amount: qY
          })
        })]
      })
    }));

    function OQ(YY) {
      let {
        view: QY,
        onChange: bY
      } = YY;
      const {
        t: lY
      } = (0, OY.B)();
      return (0, mY.jsx)(XY.e, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: lY("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, mY.jsx)(GY.e, {
            name: "list"
          }),
          ariaLabel: lY("smpShop:listView")
        }, {
          value: "grid",
          label: (0, mY.jsx)(GY.e, {
            name: "grid-2"
          }),
          ariaLabel: lY("smpShop:gridView")
        }],
        value: QY,
        onChange: bY
      })
    }

    function WQ(YY) {
      let {
        entries: QY,
        view: bY
      } = YY;
      const {
        t: lY
      } = (0, OY.B)(), HY = mQ(), vY = "grid" === bY;
      return (0, mY.jsxs)(mY.Fragment, {
        children: [!vY && (0, mY.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, mY.jsx)("span", {}), (0, mY.jsx)("span", {
            children: lY("smpShop:columnItem")
          }), (0, mY.jsx)("span", {
            children: lY("smpShop:columnPriceEach")
          }), (0, mY.jsx)("span", {
            children: lY("smpShop:columnTotal")
          })]
        }), (0, mY.jsx)(PQ.b, {
          lazyLoadedClassName: vY ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: CQ,
          observerUpdateDeps: [QY.length],
          children: QY.map((YY => {
            let {
              key: QY,
              item: bY,
              meta: lY
            } = YY;
            const qY = lY.quantity * lY.pricePerItem;
            return (0, mY.jsx)(uQ, {
              itemKey: QY,
              item: lY.item,
              title: bY.customTitle,
              quantity: lY.quantity,
              pricePerItem: lY.pricePerItem,
              seller: lY.seller,
              expiresAt: lY.expiresAt,
              enchant: bY.enchant,
              busy: HY.isPending(QY) || null !== lY.seller && !1 === bY.canBuy,
              canAfford: HY.canAfford(bY, qY),
              grid: vY,
              onBuy: HY.act
            }, QY)
          }))
        }, bY)]
      })
    }
    const tQ = [1, 10, 100],
      EQ = [1, 10, 100, 999];

    function UQ(YY) {
      var QY, bY, HY, qY, VY, yY, pY, ZY, fY, CY;
      const {
        t: oY
      } = (0, OY.B)(), FY = mQ(), {
        creator: xY,
        mode: KY
      } = YY, [eY, DY] = (0, uY.useState)(null !== (QY = null === xY || void 0 === xY ? void 0 : xY.meta.item) && void 0 !== QY ? QY : null), [AY, LY] = (0, uY.useState)(1), [PY, rY] = (0, uY.useState)(0), [jY, cY] = (0, uY.useState)(""), [hY, wY] = (0, uY.useState)(0), dY = (0, uY.useRef)(eY), gY = (0, uY.useRef)(!1), [zY, WY] = (0, uY.useState)(!1), tY = null !== (bY = null === xY || void 0 === xY ? void 0 : xY.meta.item) && void 0 !== bY ? bY : null, EY = null !== (HY = null === xY || void 0 === xY ? void 0 : xY.meta.owned) && void 0 !== HY ? HY : 0;
      (0, uY.useEffect)((() => {
        YY.searching || null === tY || tY === dY.current || (dY.current = tY, gY.current = !1, DY(tY), rY(0), LY("list" === KY ? Math.max(1, EY) : 1))
      }), [tY, YY.searching]);
      const UY = !!xY && !!eY && xY.meta.item === eY,
        NY = UY ? xY.meta.owned : null !== (qY = null === (VY = YY.inventory) || void 0 === VY || null === (yY = VY.find((YY => YY.item === eY))) || void 0 === yY ? void 0 : yY.quantity) && void 0 !== qY ? qY : 0,
        IY = "list" === KY ? Math.max(1, NY) : 45954,
        sY = null !== (pY = YY.prices[0]) && void 0 !== pY ? pY : null,
        nY = YY.prices.length ? Math.round(YY.prices.reduce(((YY, QY) => YY + QY), 0) / YY.prices.length) : null,
        aY = null === (ZY = YY.inventory) || void 0 === ZY || null === (fY = ZY.find((YY => YY.item === eY))) || void 0 === fY ? void 0 : fY.sellPrice;
      (0, uY.useEffect)((() => {
        var YY;
        UY && (LY((YY => "list" === KY ? Math.min(Math.max(1, YY), Math.max(1, NY)) : YY)), gY.current || rY(null !== (YY = null !== sY && void 0 !== sY ? sY : nY) && void 0 !== YY ? YY : Math.max(1, null !== aY && void 0 !== aY ? aY : 1)))
      }), [UY, NY, eY, sY, nY]);
      const XY = YY => {
          gY.current = !0, rY(YY)
        },
        TY = QY => {
          var bY, lY, HY;
          dY.current = QY, gY.current = !1, WY(!1), cY(""), wY((YY => YY + 1)), DY(QY), rY(0), LY("list" === KY && null !== (bY = null === (lY = YY.inventory) || void 0 === lY || null === (HY = lY.find((YY => YY.item === QY))) || void 0 === HY ? void 0 : HY.quantity) && void 0 !== bY ? bY : 1), (null === xY || void 0 === xY ? void 0 : xY.meta.item) !== QY && YY.onPickItem(QY)
        },
        SY = AY * PY,
        kY = "list" === KY && null !== xY && void 0 !== xY && xY.meta.fee ? function(YY, QY) {
          const bY = Math.max(0, QY - YY.taxFreeAllowance);
          return Math.ceil(Math.round(bY * YY.rate * 1e6) / 1e6)
        }(xY.meta.fee, SY) : 0,
        YQ = !!xY && FY.isPending(xY.key),
        QQ = UY && !YY.searching && AY >= 1 && PY >= 1 && ("order" === KY || NY >= AY) && !YQ,
        qQ = !!eY && !UY && !YY.searching && AY >= 1 && PY >= 1,
        BQ = () => {
          QQ ? FY.act(xY.key, `${AY}|${PY}`) : qQ && (YY.onPickItem(eY), WY(!0))
        };
      (0, uY.useEffect)((() => {
        zY && UY && !YY.searching && (WY(!1), BQ())
      }), [zY, UY, YY.searching]);
      const VQ = !!eY && !UY && (YY.searching || zY),
        yQ = eY ? DQ(YY.names, eY) : "",
        pQ = (0, uY.useMemo)((() => eQ(YY.catalogue, jY).slice(0, 8)), [YY.catalogue, jY]),
        ZQ = ("list" === KY ? tQ.filter((YY => YY < NY)) : EQ).map((YY => ({
          value: YY,
          label: String(YY)
        })));
      "list" === KY && NY > 0 && ZQ.push({
        value: NY,
        label: oY("smpShop:all", {
          count: NY
        })
      });
      const fQ = [];
      return null !== sY && (sY > 1 && fQ.push({
        value: sY - 1,
        label: oY("smpShop:undercut", {
          price: MY(sY - 1)
        })
      }), fQ.push({
        value: sY,
        label: oY("smpShop:lowest", {
          price: MY(sY)
        })
      })), null !== nY && nY !== sY && fQ.push({
        value: nY,
        label: oY("smpShop:average", {
          price: MY(nY)
        })
      }), (0, mY.jsxs)(lY.c, {
        level: 3,
        surface: "panel",
        className: "SmpTradeForm",
        children: [(0, mY.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, mY.jsx)("b", {
            children: oY("list" === KY ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, mY.jsx)("button", {
            type: "button",
            className: "SmpIconButton",
            "aria-label": oY("smpShop:close"),
            onClick: YY.onClose,
            children: (0, mY.jsx)(GY.e, {
              name: "xmark"
            })
          })]
        }), "list" === KY && (0, mY.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (CY = YY.inventory) && void 0 !== CY && CY.length ? YY.inventory.map((YY => {
            let {
              item: QY,
              quantity: bY
            } = YY;
            return (0, mY.jsx)("button", {
              type: "button",
              title: QY,
              className: vY()("SmpPickerSlot", {
                SmpPickerSlotOn: QY === eY
              }),
              onClick: () => {
                TY(QY)
              },
              children: (0, mY.jsx)(RY, {
                item: QY,
                amount: bY
              })
            }, QY)
          })) : (0, mY.jsx)("span", {
            className: "SmpMuted",
            children: oY("smpShop:nothingToList")
          })
        }), ("list" === KY || !eY) && (0, mY.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, mY.jsx)(iY.b, {
            className: "SmpSearchInput",
            placeholderText: oY("list" === KY ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: jY,
            onValueChange: cY,
            blurOnEnter: !0,
            onEnter: () => {
              pQ[0] && TY(pQ[0].name)
            }
          }, hY), pQ.length > 0 && (0, mY.jsx)("div", {
            className: "SmpPicker",
            children: pQ.map((YY => {
              let {
                name: QY
              } = YY;
              return (0, mY.jsx)("button", {
                type: "button",
                title: QY,
                className: vY()("SmpPickerSlot", {
                  SmpPickerSlotOn: QY === eY
                }),
                onClick: () => {
                  TY(QY)
                },
                children: (0, mY.jsx)(RY, {
                  item: QY
                })
              }, QY)
            }))
          })]
        }), eY && (0, mY.jsxs)(mY.Fragment, {
          children: [(0, mY.jsxs)("div", {
            className: "SmpPickedName",
            children: [yQ, VQ && (0, mY.jsx)(lQ, {})]
          }), (0, mY.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, mY.jsxs)("div", {
              className: "SmpField",
              children: [(0, mY.jsxs)("span", {
                children: [oY("smpShop:quantity"), "list" === KY && UY && (0, mY.jsx)("small", {
                  children: oY("smpShop:youHave", {
                    count: NY
                  })
                })]
              }), (0, mY.jsx)(HQ, {
                value: AY,
                onChange: LY,
                max: IY,
                label: oY("smpShop:quantity")
              }), (0, mY.jsx)(bQ, {
                options: ZQ,
                value: AY,
                onChange: LY,
                ariaLabel: oY("smpShop:quantity")
              })]
            }), (0, mY.jsxs)("div", {
              className: "SmpField",
              children: [(0, mY.jsx)("span", {
                children: oY("smpShop:pricePerItem")
              }), (0, mY.jsx)(HQ, {
                value: Math.max(1, PY),
                onChange: XY,
                max: 9999999,
                step: vQ,
                label: oY("smpShop:pricePerItem")
              }), (0, mY.jsx)(bQ, {
                options: fQ,
                value: PY,
                onChange: XY,
                ariaLabel: oY("smpShop:pricePerItem")
              })]
            })]
          }), "list" === KY && (0, mY.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, mY.jsxs)("span", {
              children: [oY("smpShop:youGet"), " ", (0, mY.jsx)(JY, {
                amount: Math.max(0, SY - kY),
                exact: !0
              })]
            }), (0, mY.jsx)("small", {
              children: kY > 0 ? oY("smpShop:listingFee", {
                fee: kY.toLocaleString("en-US")
              }) : oY("smpShop:listingRules")
            })]
          }), (0, mY.jsx)(BY.s, {
            className: "SmpSubmit",
            disabled: !QQ && !qQ && !YQ,
            loading: YQ || VQ || UY && YY.searching,
            onClick: BQ,
            children: "list" === KY ? oY("smpShop:listButton", {
              count: AY,
              item: yQ
            }) : (0, mY.jsxs)(mY.Fragment, {
              children: [oY("smpShop:orderButton", {
                count: AY,
                item: yQ
              }), " ", PY >= 1 && (0, mY.jsx)(JY, {
                amount: SY
              })]
            })
          })]
        })]
      })
    }

    function NQ() {
      var YY;
      const {
        t: QY
      } = (0, OY.B)(), bY = mQ(), lY = null === (YY = bY.shopInfo[bY.categoryKey]) || void 0 === YY ? void 0 : YY.items, HY = fQ(lY, "search"), vY = fQ(lY, "creator"), qY = ZQ(lY, "enchantedCreator"), VY = ZQ(lY, "listing"), yY = fQ(lY, "empty"), pY = cQ(HY, VY.length > 0 || null !== yY), {
        searched: ZY,
        shown: fY,
        loading: CY
      } = pY, [oY, FY] = (0, uY.useState)(!1), [xY, KY] = function() {
        const [YY, QY] = (0, iQ.b)("smpMarketView", "list");
        return ["grid" === YY ? "grid" : "list", QY]
      }(), eY = "grid" === xY, DY = (0, uY.useMemo)((() => VY.filter((YY => {
        let {
          meta: QY
        } = YY;
        return null !== QY.seller && QY.item === ZY
      })).map((YY => {
        let {
          meta: QY
        } = YY;
        return QY.pricePerItem
      })).sort(((YY, QY) => YY - QY))), [VY, ZY]), GY = (0, uY.useMemo)((() => {
        const YY = new Set(pY.catalogue.map((YY => {
          let {
            name: QY
          } = YY;
          return QY
        })));
        return function(YY) {
          for (const QY in YY)
            if ("sell" === YY[QY].smp) return ZQ(YY[QY].items, "sell").filter((YY => {
              let {
                item: QY
              } = YY;
              return !QY.enchant
            })).map((YY => {
              let {
                meta: QY
              } = YY;
              return {
                item: QY.item,
                quantity: QY.quantity,
                sellPrice: QY.pricePerItem
              }
            }));
          return []
        }(bY.shopInfo).filter((QY => {
          let {
            item: bY
          } = QY;
          return YY.has(bY)
        }))
      }), [bY.shopInfo, pY.catalogue]);
      return (0, mY.jsx)(gQ, {
        browser: pY,
        className: "SmpMarketTab",
        recentLabel: QY("smpShop:recentlyListed"),
        action: (0, mY.jsx)(BY.s, {
          className: "SmpSellButton",
          onClick: () => {
            FY((YY => !YY))
          },
          children: QY("smpShop:sell")
        }),
        above: oY && (0, mY.jsxs)(mY.Fragment, {
          children: [(0, mY.jsx)(UQ, {
            mode: "list",
            creator: vY,
            inventory: GY,
            catalogue: pY.catalogue,
            names: pY.names,
            searching: CY,
            prices: DY,
            onPickItem: pY.searchFor,
            onClose: () => {
              FY(!1)
            }
          }), qY.length > 0 && (0, mY.jsx)(IQ, {
            entries: qY
          })]
        }),
        listControls: (0, mY.jsx)(OQ, {
          view: xY,
          onChange: KY
        }),
        summary: fY && (VY.length > 0 ? QY(1 === VY.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: VY.length,
          price: MY(zQ(VY, "min"))
        }) : QY("smpShop:noOneSelling", {
          item: DQ(pY.names, fY)
        })),
        list: CY ? (0, mY.jsx)(kY, {
          grid: eY
        }) : VY.length > 0 ? (0, mY.jsx)(WQ, {
          entries: VY,
          view: xY
        }) : yY ? (0, mY.jsx)(QQ, {
          entry: yY
        }) : (0, mY.jsx)(kY, {
          count: 3,
          grid: eY
        })
      })
    }

    function IQ(YY) {
      let {
        entries: QY
      } = YY;
      const {
        t: bY
      } = (0, OY.B)(), lY = mQ(), [HY, vY] = (0, uY.useState)({});
      return (0, mY.jsx)("div", {
        className: "SmpList",
        children: QY.map((YY => {
          var QY, qY, VY;
          let {
            key: yY,
            item: pY,
            meta: ZY
          } = YY;
          const fY = null !== (QY = HY[yY]) && void 0 !== QY ? QY : 1;
          return (0, mY.jsxs)("div", {
            className: "SmpRow",
            children: [(0, mY.jsx)(RY, {
              item: ZY.item,
              amount: ZY.quantity,
              tier: null !== (qY = null === (VY = pY.enchant) || void 0 === VY ? void 0 : VY.tier) && void 0 !== qY ? qY : null
            }), (0, mY.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, mY.jsx)("b", {
                children: (0, mY.jsx)(gY.b, {
                  text: pY.customTitle
                })
              }), (0, mY.jsx)(SY, {
                enchant: pY.enchant
              })]
            }), (0, mY.jsx)(HQ, {
              value: fY,
              onChange: YY => {
                vY({
                  ...HY,
                  [yY]: YY
                })
              },
              max: 9999999,
              step: vQ,
              label: bY("smpShop:pricePerItem")
            }), (0, mY.jsxs)(BY.s, {
              loading: lY.isPending(yY),
              onClick: () => {
                lY.act(yY, String(fY))
              },
              children: [bY("smpShop:list"), " ", (0, mY.jsx)(JY, {
                amount: fY
              })]
            })]
          }, yY)
        }))
      })
    }
    const sQ = (0, uY.memo)((function(YY) {
      let {
        itemKey: QY,
        item: bY,
        quantity: lY,
        pricePerItem: HY,
        tier: qY,
        selected: BY,
        onSelect: VY
      } = YY;
      return (0, mY.jsxs)("button", {
        type: "button",
        className: vY()("SmpInventorySlot", {
          SmpInventorySlotOn: BY
        }),
        title: bY,
        onClick: () => {
          VY(QY)
        },
        children: [(0, mY.jsx)(RY, {
          item: bY,
          amount: lY,
          tier: qY
        }), (0, mY.jsx)(JY, {
          amount: HY
        })]
      })
    }));

    function nQ() {
      var YY;
      const {
        t: QY
      } = (0, OY.B)(), bY = mQ(), HY = null === (YY = bY.shopInfo[bY.categoryKey]) || void 0 === YY ? void 0 : YY.items, qY = ZQ(HY, "sell"), BY = fQ(HY, "empty"), [VY, yY] = (0, uY.useState)(null), [pY, ZY] = (0, uY.useState)({}), fY = qY.find((YY => {
        let {
          key: QY
        } = YY;
        return QY === VY
      }));
      return 0 === qY.length ? (0, mY.jsx)("div", {
        className: "SmpScreen",
        children: (0, mY.jsx)(YQ, {
          title: BY ? (0, mY.jsx)(gY.b, {
            text: BY.item.customTitle
          }) : QY("smpShop:nothingToSell"),
          children: BY && (0, mY.jsx)(gY.b, {
            text: BY.item.description
          })
        })
      }) : (0, mY.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, mY.jsx)("div", {
          className: "SmpInventoryGrid",
          children: qY.map((YY => {
            var QY, bY;
            let {
              key: lY,
              item: HY,
              meta: vY
            } = YY;
            return (0, mY.jsx)(sQ, {
              itemKey: lY,
              item: vY.item,
              quantity: vY.quantity,
              pricePerItem: vY.pricePerItem,
              tier: null !== (QY = null === (bY = HY.enchant) || void 0 === bY ? void 0 : bY.tier) && void 0 !== QY ? QY : null,
              selected: lY === VY,
              onSelect: yY
            }, lY)
          }))
        }), (0, mY.jsx)(lY.c, {
          level: 3,
          surface: "panel",
          className: vY()("SmpSellBar", {
            SmpSellBarIdle: !fY
          }),
          children: fY ? (0, mY.jsx)(MQ, {
            entry: fY,
            choice: GQ(fY.item, pY[fY.key]),
            onChoose: YY => {
              ZY({
                ...pY,
                [fY.key]: YY
              })
            }
          }) : (0, mY.jsx)("span", {
            className: "SmpMuted",
            children: QY("smpShop:tapToSell")
          })
        })]
      })
    }

    function MQ(YY) {
      var QY, bY, lY, HY;
      let {
        entry: vY,
        choice: qY,
        onChoose: VY
      } = YY;
      const {
        t: yY
      } = (0, OY.B)(), pY = mQ(), {
        key: fY,
        item: CY,
        meta: oY
      } = vY, FY = xQ("dropdown" === (null === (QY = CY.userInput) || void 0 === QY ? void 0 : QY.type) ? CY.userInput.dropdownOptions : []), xY = null === qY ? 0 : -(0, ZY.e)(CY, qY);
      return (0, mY.jsxs)(mY.Fragment, {
        children: [(0, mY.jsx)(RY, {
          item: oY.item,
          amount: oY.quantity,
          tier: null !== (bY = null === (lY = CY.enchant) || void 0 === lY ? void 0 : lY.tier) && void 0 !== bY ? bY : null
        }), (0, mY.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, mY.jsx)("b", {
            children: (0, mY.jsx)(gY.b, {
              text: null !== (HY = CY.customTitle) && void 0 !== HY ? HY : oY.item
            })
          }), (0, mY.jsx)(SY, {
            enchant: CY.enchant
          }), (0, mY.jsx)("small", {
            children: yY("smpShop:sellEach", {
              count: oY.quantity
            })
          })]
        }), (0, mY.jsx)(bQ, {
          options: FY.map((YY => {
            let {
              label: QY,
              quantity: bY,
              isAll: lY
            } = YY;
            return {
              value: QY,
              label: lY ? yY("smpShop:all", {
                count: bY
              }) : String(bY)
            }
          })),
          value: qY,
          onChange: VY,
          ariaLabel: yY("smpShop:quantity")
        }), (0, mY.jsxs)(BY.s, {
          loading: pY.isPending(fY),
          disabled: null === qY,
          onClick: () => {
            pY.act(fY, qY)
          },
          children: [yY("smpShop:sellButton"), " ", (0, mY.jsx)(JY, {
            amount: xY
          })]
        })]
      })
    }
    var aQ = bY(700),
      XQ = bY(3876),
      TQ = bY(1440),
      RQ = bY(2693),
      SQ = bY(2617),
      JQ = bY(3874);

    function kQ(YY) {
      let {
        count: QY
      } = YY;
      const {
        t: bY
      } = (0, OY.B)(), lY = (0, TQ.c)().userContext.getPlayerRanks().includes(aQ.g.rank), HY = (0, SQ.d)(), vY = lY ? XQ.i : XQ.g;
      return (0, mY.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [bY(QY > vY ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: QY,
          limit: vY
        }), !lY && HY && (0, mY.jsxs)("button", {
          type: "button",
          className: "SmpLink SmpHyperLimit",
          onClick: () => {
            (0, JQ.p)("smpListings", "hyperLimit:smpListings")
          },
          children: [(0, mY.jsx)(RQ.d, {}), " ", bY("smpShop:hyperRankUpTo", {
            count: XQ.i
          })]
        })]
      })
    }

    function Yb() {
      var YY;
      const {
        t: QY
      } = (0, OY.B)(), bY = mQ(), lY = null === (YY = bY.shopInfo[bY.categoryKey]) || void 0 === YY ? void 0 : YY.items, HY = ZQ(lY, "collect"), vY = ZQ(lY, "myListing"), qY = (YY, QY) => bY.isPending(YY) || !1 === QY.canBuy;
      return (0, mY.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, mY.jsx)("h3", {
          className: "SmpSectionTitle",
          children: QY("smpShop:readyToCollect")
        }), HY.length > 0 ? (0, mY.jsx)("div", {
          className: "SmpList",
          children: HY.map((YY => {
            var lY, HY;
            let {
              key: vY,
              item: VY,
              meta: yY
            } = YY;
            return (0, mY.jsxs)("div", {
              className: "SmpRow",
              children: [(0, mY.jsx)(RY, {
                item: "sold" === yY.type ? "Gold Coin" : yY.item,
                amount: "sold" === yY.type ? 0 : yY.quantity,
                tier: null !== (lY = null === (HY = VY.enchant) || void 0 === HY ? void 0 : HY.tier) && void 0 !== lY ? lY : null
              }), (0, mY.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, mY.jsx)("b", {
                  children: (0, mY.jsx)(gY.b, {
                    text: VY.customTitle
                  })
                }), (0, mY.jsx)(SY, {
                  enchant: VY.enchant
                }), (0, mY.jsx)("small", {
                  children: (0, mY.jsx)(gY.b, {
                    text: VY.description
                  })
                })]
              }), (0, mY.jsx)(BY.n, {
                loading: qY(vY, VY),
                onClick: () => {
                  bY.act(vY)
                },
                children: QY("smpShop:collect")
              })]
            }, vY)
          }))
        }) : (0, mY.jsx)(YQ, {
          title: QY("smpShop:nothingToCollect"),
          children: QY("smpShop:nothingToCollectHint")
        }), (0, mY.jsx)(kQ, {
          count: vY.length
        }), vY.length > 0 ? (0, mY.jsx)("div", {
          className: "SmpList",
          children: vY.map((YY => {
            var lY, HY;
            let {
              key: vY,
              item: VY,
              meta: yY
            } = YY;
            return (0, mY.jsxs)("div", {
              className: "SmpRow",
              children: [(0, mY.jsx)(RY, {
                item: yY.item,
                amount: yY.quantity,
                tier: null !== (lY = null === (HY = VY.enchant) || void 0 === HY ? void 0 : HY.tier) && void 0 !== lY ? lY : null
              }), (0, mY.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, mY.jsx)("b", {
                  children: (0, mY.jsx)(gY.b, {
                    text: VY.customTitle
                  })
                }), (0, mY.jsx)(SY, {
                  enchant: VY.enchant
                }), (0, mY.jsx)("small", {
                  children: QY("smpShop:timeLeft", {
                    time: FQ(yY.expiresAt)
                  })
                })]
              }), (0, mY.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, mY.jsx)(JY, {
                  amount: yY.pricePerItem
                }), (0, mY.jsx)("small", {
                  children: QY("smpShop:each")
                })]
              }), (0, mY.jsx)(BY.R, {
                loading: qY(vY, VY),
                onClick: () => {
                  bY.act(vY)
                },
                children: QY("smpShop:cancel")
              })]
            }, vY)
          }))
        }) : (0, mY.jsx)(YQ, {
          title: QY("smpShop:noActiveListings"),
          children: QY("smpShop:noActiveListingsHint")
        })]
      })
    }

    function Qb(YY) {
      let {
        done: QY,
        of: bY
      } = YY;
      return (0, mY.jsx)("span", {
        className: "SmpProgress",
        children: (0, mY.jsx)("i", {
          style: {
            width: `${Math.min(100,QY/Math.max(1,bY)*100)}%`
          }
        })
      })
    }

    function bb(YY) {
      var QY, bY, lY;
      let {
        entry: HY,
        choice: vY,
        onChoose: qY
      } = YY;
      const {
        t: VY
      } = (0, OY.B)(), yY = mQ(), {
        key: pY,
        item: ZY,
        meta: fY
      } = HY, CY = "dropdown" === (null === (QY = ZY.userInput) || void 0 === QY ? void 0 : QY.type) ? ZY.userInput.dropdownOptions : [], oY = !0 === fY.processing, FY = null !== fY.creator && (fY.owned > 0 || oY), xY = FY && fY.owned > 0 ? xQ(CY) : [], KY = null === vY ? 0 : null !== (bY = null === (lY = xY.find((YY => YY.label === vY))) || void 0 === lY ? void 0 : lY.quantity) && void 0 !== bY ? bY : 0;
      return (0, mY.jsxs)("div", {
        className: "SmpRow SmpOrderRow",
        children: [(0, mY.jsx)(RY, {
          item: fY.item
        }), (0, mY.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, mY.jsx)("b", {
            children: (0, mY.jsx)(gY.b, {
              text: ZY.customTitle
            })
          }), (0, mY.jsxs)("small", {
            children: [(0, mY.jsx)(JY, {
              amount: fY.pricePerItem
            }), " ", VY("smpShop:each"), " \xb7", " ", null === fY.creator ? VY("smpShop:you") : (0, mY.jsx)(gY.b, {
              text: [{
                entityName: fY.creator
              }]
            })]
          }), (0, mY.jsx)(Qb, {
            done: fY.delivered,
            of: fY.wanted
          })]
        }), FY ? (0, mY.jsxs)(mY.Fragment, {
          children: [(0, mY.jsx)(bQ, {
            options: xY.map((YY => {
              let {
                label: QY,
                quantity: bY,
                isAll: lY
              } = YY;
              return {
                value: QY,
                label: lY ? VY("smpShop:max", {
                  count: bY
                }) : String(bY)
              }
            })),
            value: vY,
            onChange: qY,
            ariaLabel: VY("smpShop:quantity")
          }), (0, mY.jsxs)(BY.s, {
            loading: yY.isPending(pY) || oY,
            disabled: null === vY,
            onClick: () => {
              yY.act(pY, vY)
            },
            children: [VY("smpShop:deliver"), " ", (0, mY.jsx)(JY, {
              amount: KY * fY.pricePerItem
            })]
          })]
        }) : (0, mY.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === fY.creator ? VY("smpShop:yourOrder") : VY("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function lb() {
      var YY;
      const {
        t: QY
      } = (0, OY.B)(), bY = mQ(), lY = null === (YY = bY.shopInfo[bY.categoryKey]) || void 0 === YY ? void 0 : YY.items, HY = fQ(lY, "search"), vY = fQ(lY, "creator"), qY = ZQ(lY, "order"), VY = fQ(lY, "empty"), yY = cQ(HY, qY.length > 0 || null !== VY), [pY, ZY] = (0, uY.useState)(!1), [fY, CY] = (0, uY.useState)({});
      return (0, mY.jsx)(gQ, {
        browser: yY,
        recentLabel: QY("smpShop:recentOrders"),
        action: (0, mY.jsx)(BY.s, {
          onClick: () => {
            ZY((YY => !YY))
          },
          children: QY("smpShop:createOrder")
        }),
        above: pY && (0, mY.jsx)(UQ, {
          mode: "order",
          creator: vY,
          catalogue: yY.catalogue,
          names: yY.names,
          searching: yY.loading,
          prices: [],
          onPickItem: yY.searchFor,
          onClose: () => {
            ZY(!1)
          }
        }),
        onBack: () => {
          ZY(!1)
        },
        summary: qY.length > 0 && QY(1 === qY.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: qY.length,
          price: MY(zQ(qY, "max"))
        }),
        list: yY.loading ? (0, mY.jsx)(kY, {}) : qY.length > 0 ? (0, mY.jsx)(PQ.b, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: CQ,
          observerUpdateDeps: [qY.length],
          children: qY.map((YY => (0, mY.jsx)(bb, {
            entry: YY,
            choice: GQ(YY.item, fY[YY.key]),
            onChoose: QY => {
              CY({
                ...fY,
                [YY.key]: QY
              })
            }
          }, YY.key)))
        }) : VY ? (0, mY.jsx)(QQ, {
          entry: VY
        }) : (0, mY.jsx)(kY, {
          count: 3
        })
      })
    }

    function Hb() {
      var YY;
      const {
        t: QY
      } = (0, OY.B)(), bY = mQ(), lY = ZQ(null === (YY = bY.shopInfo[bY.categoryKey]) || void 0 === YY ? void 0 : YY.items, "myOrder");
      return 0 === lY.length ? (0, mY.jsx)("div", {
        className: "SmpScreen",
        children: (0, mY.jsx)(YQ, {
          title: QY("smpShop:noOrders"),
          children: QY("smpShop:noOrdersHint")
        })
      }) : (0, mY.jsx)("div", {
        className: "SmpScreen",
        children: (0, mY.jsx)("div", {
          className: "SmpList",
          children: lY.map((YY => {
            let {
              key: lY,
              item: HY,
              meta: vY
            } = YY;
            const qY = bY.isPending(lY) || !1 === HY.canBuy;
            return (0, mY.jsxs)("div", {
              className: "SmpRow",
              children: [(0, mY.jsx)(RY, {
                item: vY.item,
                amount: vY.collectable
              }), (0, mY.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, mY.jsx)("b", {
                  children: (0, mY.jsx)(gY.b, {
                    text: HY.customTitle
                  })
                }), (0, mY.jsxs)("small", {
                  children: [(0, mY.jsx)(JY, {
                    amount: vY.pricePerItem
                  }), " ", QY("smpShop:each"), vY.collectable > 0 && ` \xb7 ${QY("smpShop:readyCount",{count:vY.collectable})}`]
                }), (0, mY.jsx)(Qb, {
                  done: vY.delivered,
                  of: vY.wanted
                })]
              }), vY.collectable > 0 ? (0, mY.jsx)(BY.n, {
                loading: qY,
                onClick: () => {
                  bY.act(lY)
                },
                children: QY("smpShop:collectCount", {
                  count: vY.collectable
                })
              }) : (0, mY.jsx)(BY.R, {
                loading: qY,
                onClick: () => {
                  bY.act(lY)
                },
                children: QY("smpShop:cancel")
              })]
            }, lY)
          }))
        })
      })
    }
    const vb = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      qb = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function Bb(YY, QY) {
      let bY = !1;
      const lY = {};
      for (const HY in YY) QY(HY, YY[HY]) ? lY[HY] = YY[HY] : bY = !0;
      return bY ? lY : YY
    }

    function Vb(YY) {
      var QY, bY, HY, qY;
      const {
        show: BY,
        shopInfo: VY,
        selectedCategoryKey: yY
      } = YY, {
        t: pY
      } = (0, OY.B)(), fY = null !== yY && void 0 !== yY ? yY : "", CY = pQ(VY, fY), oY = null === (QY = VY[fY]) || void 0 === QY ? void 0 : QY.items, FY = null !== CY, [xY, KY] = (0, uY.useState)({}), [eY, DY] = (0, uY.useState)([]), [AY, LY] = (0, uY.useState)(!1), [PY, rY] = (0, uY.useState)(null), [, jY] = (0, uY.useState)(0), cY = (0, uY.useRef)(0), hY = (0, uY.useRef)({}), wY = (0, uY.useRef)({
        items: oY,
        pending: xY,
        shopInfo: VY,
        active: FY,
        show: BY,
        canAfford: YY.canAfford,
        buy: YY.buy
      });
      wY.current = {
        items: oY,
        pending: xY,
        shopInfo: VY,
        active: FY,
        show: BY,
        canAfford: YY.canAfford,
        buy: YY.buy
      };
      const dY = (0, uY.useCallback)((YY => {
        cY.current++;
        const QY = cY.current;
        DY((bY => [{
          id: QY,
          text: YY
        }, ...bY].slice(0, 8))), rY(QY)
      }), []);
      (0, uY.useEffect)((() => {
        if (null === PY) return;
        const YY = setTimeout((() => {
          rY(null)
        }), sY.b);
        return () => {
          clearTimeout(YY)
        }
      }), [PY]), (0, uY.useEffect)((() => {
        const QY = YY.message;
        if (!QY) return;
        const {
          shopInfo: bY,
          active: lY,
          items: HY
        } = wY.current, vY = null !== QY.categoryKey ? null !== pQ(bY, QY.categoryKey) : lY;
        (vY || lY) && dY(QY.text), vY && KY((YY => Bb(YY, (YY => {
          var QY, bY;
          return !vb.has(null === HY || void 0 === HY || null === (QY = HY[YY]) || void 0 === QY || null === (bY = QY.smp) || void 0 === bY ? void 0 : bY.kind)
        }))))
      }), [YY.message, dY]), (0, uY.useEffect)((() => {
        KY((YY => Bb(YY, ((YY, QY) => AQ(null === oY || void 0 === oY ? void 0 : oY[YY]) === QY.snapshot))))
      }), [VY, oY]);
      const zY = Object.keys(xY).length > 0;
      (0, uY.useEffect)((() => {
        if (!zY) return;
        const YY = setInterval((() => {
          const {
            pending: YY,
            items: QY,
            show: bY
          } = wY.current;
          if (!bY) return;
          jY((YY => YY + 1));
          const lY = Date.now(),
            HY = Object.keys(YY).filter((bY => lY - YY[bY].at >= 12e3 && AQ(null === QY || void 0 === QY ? void 0 : QY[bY]) === YY[bY].snapshot));
          if (0 === HY.length) return;
          const vY = HY.some((bY => {
            var lY, HY;
            return "search" !== (null === QY || void 0 === QY || null === (lY = QY[bY]) || void 0 === lY || null === (HY = lY.smp) || void 0 === HY ? void 0 : HY.kind) || YY[bY].resend
          }));
          for (const qY of HY) hY.current[qY] = lY;
          KY((YY => Bb(YY, (YY => !HY.includes(YY))))), vY && dY(pY("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(YY)
        }
      }), [zY]), (0, uY.useEffect)((() => {
        KY({})
      }), [fY]), (0, uY.useEffect)((() => {
        BY || LY(!1)
      }), [BY]);
      const iY = (0, uY.useCallback)((function(YY, QY) {
          let bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: lY,
            pending: HY,
            canAfford: vY,
            buy: qY
          } = wY.current, BY = null === lY || void 0 === lY ? void 0 : lY[YY];
          if (!BY || YY in HY || !1 === BY.canBuy) return !1;
          if (!vY(BY, (0, ZY.e)(BY, QY))) return !1;
          qY(YY, BY, QY);
          const VY = {
            snapshot: AQ(BY),
            at: Date.now(),
            resend: bY
          };
          return wY.current.pending = {
            ...wY.current.pending,
            [YY]: VY
          }, KY((QY => ({
            ...QY,
            [YY]: VY
          }))), !0
        }), []),
        WY = (0, uY.useMemo)((() => ({
          shopInfo: VY,
          categoryKey: fY,
          canAfford: YY.canAfford,
          isPending: YY => YY in xY,
          gaveUpAt: YY => {
            var QY;
            return null !== (QY = hY.current[YY]) && void 0 !== QY ? QY : 0
          },
          act: iY,
          notify: dY
        })), [VY, fY, YY.canAfford, xY, iY, dY]),
        tY = Math.min(...Object.values(xY).map((YY => YY.at))),
        EY = zY && Date.now() - tY > 1500,
        UY = eY.length > 1,
        NY = null !== (bY = null === (HY = VY[fY]) || void 0 === HY ? void 0 : HY.customTitle) && void 0 !== bY ? bY : fY,
        IY = null === (qY = VY[fY]) || void 0 === qY ? void 0 : qY.description;
      let nY = null;
      return "market" === CY ? nY = (0, mY.jsx)(NQ, {}) : "sell" === CY ? nY = (0, mY.jsx)(nQ, {}) : "collect" === CY ? nY = (0, mY.jsx)(Yb, {}) : "orders" === CY ? nY = (0, mY.jsx)(lb, {}) : "myOrders" === CY && (nY = (0, mY.jsx)(Hb, {})), (0, mY.jsx)(LQ.Provider, {
        value: WY,
        children: (0, mY.jsx)("div", {
          className: "SmpShopHost",
          hidden: !FY,
          children: (0, mY.jsxs)("div", {
            className: "SmpShop",
            children: [(0, mY.jsx)("header", {
              className: "SmpHeader",
              children: (0, mY.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, mY.jsxs)("h2", {
                  children: [CY && (0, mY.jsx)(GY.e, {
                    name: qb[CY]
                  }), pY(NY)]
                }), IY && (0, mY.jsx)("p", {
                  children: (0, mY.jsx)(gY.b, {
                    text: IY
                  })
                })]
              })
            }), (0, mY.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: BY && nY
            }), (0, mY.jsxs)("button", {
              type: "button",
              className: vY()("SmpStatus", {
                SmpStatusWaiting: zY,
                SmpStatusFresh: !zY && null !== PY,
                SmpStatusHasHistory: UY
              }),
              "aria-live": "polite",
              "aria-expanded": UY ? AY : void 0,
              onClick: () => {
                UY && LY((YY => !YY))
              },
              children: [zY ? (0, mY.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, mY.jsx)(lQ, {}), pY(EY ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : eY[0] ? (0, mY.jsx)("span", {
                className: "SmpStatusText",
                children: (0, mY.jsx)(gY.b, {
                  text: eY[0].text
                })
              }, eY[0].id) : (0, mY.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: pY("smpShop:ready")
              }), UY && (0, mY.jsx)("small", {
                children: pY("smpShop:recentMessages", {
                  count: eY.length
                })
              })]
            }), AY && UY && (0, mY.jsx)(lY.c, {
              level: 3,
              surface: "panel",
              className: "SmpStatusHistory",
              children: eY.map((YY => (0, mY.jsx)("div", {
                children: (0, mY.jsx)(gY.b, {
                  text: YY.text
                })
              }, YY.id)))
            })]
          })
        })
      })
    }
    var yb = bY(2569),
      pb = bY(38415);
    const Zb = "\x1floadout";

    function fb(YY) {
      const QY = [];
      for (const bY in YY) {
        const lY = YY[bY].loadout;
        lY && QY.push({
          categoryKey: bY,
          config: lY
        })
      }
      return QY.sort(((YY, QY) => Cb(YY.config) - Cb(QY.config)))
    }

    function Cb(YY) {
      return "gun" === YY.slot ? 0 : YY.tier
    }

    function ob(YY) {
      const QY = [];
      for (const bY of (0, sY.r)(YY)) YY[bY].loadout ? QY.includes(Zb) || QY.push(Zb) : QY.push(bY);
      return QY
    }

    function Fb(YY, QY) {
      const bY = [];
      for (const lY in YY) {
        const HY = YY[lY].loadout;
        (null === HY || void 0 === HY ? void 0 : HY.kind) === QY && bY.push({
          key: lY,
          item: YY[lY],
          meta: HY
        })
      }
      return bY.sort(((YY, QY) => {
        const bY = Kb(YY.meta) - Kb(QY.meta);
        return 0 !== bY ? bY : YY.meta.free !== QY.meta.free ? YY.meta.free ? -1 : 1 : YY.key.localeCompare(QY.key)
      }))
    }
    const xb = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function Kb(YY) {
      return "gun" === YY.kind ? xb.indexOf(YY.gunClass) : 0
    }
    const eb = ["damage", "fireRate", "accuracy"];

    function Db(YY, QY) {
      var bY, lY, HY;
      const vY = pb.e[YY];
      if (!vY) return null;
      const qY = {
        ...vY,
        ...QY
      };
      return {
        damage: qY.damage * (null !== (bY = qY.shotPelletCount) && void 0 !== bY ? bY : 1),
        fireRate: Gb(qY.fireRate, null !== (lY = qY.burstCount) && void 0 !== lY ? lY : 1, null !== (HY = qY.burstDelay) && void 0 !== HY ? HY : 0),
        accuracy: -(qY.altInaccuracyStanding + qY.altInaccuracyFromShot),
        clipSize: qY.clipSize
      }
    }

    function Gb(YY, QY, bY) {
      return 6e4 * QY / (6e4 / YY + (QY - 1) * bY)
    }

    function Ab(YY, QY, bY, lY) {
      if ("accuracy" !== YY) return bY <= 0 ? 1 : QY / bY;
      const HY = Math.sqrt(-lY) - Math.sqrt(-bY);
      return HY <= 0 ? 1 : 1 - (Math.sqrt(-QY) - Math.sqrt(-bY)) / HY * .94
    }

    function Lb(YY) {
      let {
        iconName: QY
      } = YY;
      return fY.gameBridge.lookup("isItemName", QY) ? (0, mY.jsx)(AY.d, {
        itemName: QY,
        amount: 1
      }) : (0, mY.jsx)(GY.e, {
        name: QY,
        className: "2x"
      })
    }

    function mb(YY) {
      let {
        currency: QY,
        className: bY,
        iconRef: lY
      } = YY;
      return (0, mY.jsx)("span", {
        ref: lY,
        className: bY,
        style: {
          color: QY.iconColour
        },
        children: (0, mY.jsx)(Lb, {
          iconName: QY.icon
        })
      })
    }
    const Pb = {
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

    function rb(YY) {
      let {
        entry: QY,
        stats: bY,
        bars: lY,
        compared: HY,
        buy: qY,
        canAfford: BY,
        currency: VY
      } = YY;
      const {
        t: yY
      } = (0, OY.B)(), {
        meta: pY
      } = QY;
      return (0, mY.jsxs)("div", {
        className: vY()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: pY.equipped,
          LoadoutCardLocked: !pY.unlocked
        }),
        children: [!pY.unlocked && (0, mY.jsx)(GY.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, mY.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, mY.jsx)(AY.d, {
            itemName: pY.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, mY.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, mY.jsx)("b", {
            children: QY.key
          }), (0, mY.jsxs)("small", {
            children: [yY(Pb[pY.gunClass]), bY && (0, mY.jsxs)(mY.Fragment, {
              children: [" \xb7 ", yY("loadoutShop:rounds", {
                count: bY.clipSize
              })]
            })]
          })]
        }), bY && lY && (0, mY.jsx)("div", {
          className: "LoadoutStats",
          children: eb.map((YY => {
            const QY = HY ? function(YY, QY) {
              const bY = Math.max(Math.abs(YY), Math.abs(QY), 1);
              return Math.abs(YY - QY) / bY < .05 ? null : YY > QY ? "better" : "worse"
            }(bY[YY], HY[YY]) : null;
            return (0, mY.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, mY.jsx)("span", {
                children: yY(`loadoutShop:${YY}`)
              }), (0, mY.jsx)("div", {
                className: "LoadoutBar",
                children: (0, mY.jsx)("i", {
                  className: vY()({
                    LoadoutBarBetter: "better" === QY,
                    LoadoutBarWorse: "worse" === QY
                  }),
                  style: {
                    width: 100 * lY[YY] + "%"
                  }
                })
              })]
            }, YY)
          }))
        }), (0, mY.jsx)(cb, {
          entry: QY,
          buy: qY,
          canAfford: BY,
          currency: VY
        })]
      })
    }

    function jb(YY) {
      let {
        entry: QY,
        buy: bY,
        canAfford: lY,
        currency: HY
      } = YY;
      const {
        meta: qY
      } = QY;
      return (0, mY.jsxs)("div", {
        className: vY()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: qY.equipped,
          LoadoutCardLocked: !qY.unlocked
        }),
        children: [!qY.unlocked && (0, mY.jsx)(GY.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, mY.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, mY.jsx)(GY.e, {
            name: qY.icon
          })
        }), (0, mY.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, mY.jsx)("b", {
            children: QY.key
          }), (0, mY.jsx)("small", {
            children: qY.description
          })]
        }), (0, mY.jsx)(cb, {
          entry: QY,
          buy: bY,
          canAfford: lY,
          currency: HY
        })]
      })
    }

    function cb(YY) {
      let {
        entry: QY,
        buy: bY,
        canAfford: lY,
        currency: HY
      } = YY;
      const {
        t: qY
      } = (0, OY.B)(), {
        meta: VY,
        item: yY
      } = QY, pY = () => {
        bY(QY.key, yY)
      };
      return (0, mY.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [VY.equipped && (0, mY.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, mY.jsx)(GY.e, {
            name: "check"
          }), qY("loadoutShop:equipped")]
        }), VY.unlocked && !VY.equipped && (0, mY.jsxs)(mY.Fragment, {
          children: [(0, mY.jsx)("span", {
            className: "LoadoutCardState",
            children: VY.free ? qY("loadoutShop:free") : qY("loadoutShop:owned")
          }), (0, mY.jsx)(BY.e, {
            className: "LoadoutCardButton",
            disabled: !lY,
            onClick: pY,
            children: qY("loadoutShop:equip")
          })]
        }), !VY.unlocked && (0, mY.jsxs)(mY.Fragment, {
          children: [(0, mY.jsxs)("span", {
            className: vY()("LoadoutPrice", {
              LoadoutPriceShort: !lY
            }),
            children: [HY && (0, mY.jsx)(mb, {
              currency: HY,
              className: "LoadoutPriceIcon"
            }), yY.cost]
          }), (0, mY.jsx)(BY.n, {
            className: "LoadoutCardButton",
            disabled: !lY,
            onClick: pY,
            children: qY("loadoutShop:unlock")
          })]
        })]
      })
    }

    function hb(YY) {
      let {
        shopInfo: QY,
        selectedCategoryKey: bY,
        selectCategory: lY,
        buy: HY,
        canAfford: vY,
        currencyAmounts: qY
      } = YY;
      const {
        t: BY
      } = (0, OY.B)(), VY = fb(QY), {
        loadout: yY,
        items: pY
      } = QY[bY], fY = YY => vY(YY, (0, ZY.e)(YY, null)), CY = {
        buy: (YY, QY) => {
          fY(QY) && HY(YY, QY)
        },
        affordable: fY,
        currencyAmounts: qY
      };
      return (0, mY.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, mY.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, mY.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, mY.jsx)("h2", {
              children: BY("loadoutShop:title")
            }), (0, mY.jsx)("p", {
              children: BY("loadoutShop:subtitle")
            })]
          }), (0, mY.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: VY.map((YY => {
              var HY, vY;
              const {
                config: BY
              } = YY;
              return (0, mY.jsxs)(uY.Fragment, {
                children: ["perk" === BY.slot && (0, mY.jsx)(db, {
                  points: BY.points,
                  reached: (null !== (HY = null === qY || void 0 === qY || null === (vY = qY[BY.pointsCurrency]) || void 0 === vY ? void 0 : vY.amount) && void 0 !== HY ? HY : 0) >= BY.points
                }), (0, mY.jsx)(gb, {
                  slot: YY,
                  items: QY[YY.categoryKey].items,
                  selected: YY.categoryKey === bY,
                  onClick: () => {
                    lY(YY.categoryKey)
                  }
                })]
              }, YY.categoryKey)
            }))
          }), (0, mY.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === yY || void 0 === yY ? void 0 : yY.slot) && (0, mY.jsx)(ib, {
              items: pY,
              ...CY
            }), "perk" === (null === yY || void 0 === yY ? void 0 : yY.slot) && (0, mY.jsxs)(mY.Fragment, {
              children: [(0, mY.jsx)("p", {
                className: "LoadoutPickerNote",
                children: BY("loadoutShop:tierPicker", {
                  tier: yY.tier,
                  points: yY.points
                })
              }), (0, mY.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: Fb(pY, "perk").map((YY => (0, mY.jsx)(jb, {
                  entry: YY,
                  buy: CY.buy,
                  canAfford: fY(YY.item),
                  currency: wb(qY, YY.item)
                }, YY.key)))
              })]
            })]
          })]
        })
      })
    }

    function wb(YY, QY) {
      return QY.currency ? null === YY || void 0 === YY ? void 0 : YY[QY.currency] : void 0
    }

    function db(YY) {
      let {
        points: QY,
        reached: bY
      } = YY;
      const {
        t: lY
      } = (0, OY.B)();
      return (0, mY.jsxs)("div", {
        className: vY()("LoadoutStep", {
          LoadoutStepReached: bY
        }),
        title: lY("loadoutShop:pointsTooltip", {
          points: QY
        }),
        children: [(0, mY.jsx)(GY.e, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, mY.jsxs)("span", {
          children: [bY && (0, mY.jsx)(GY.e, {
            name: "check"
          }), lY("loadoutShop:points", {
            points: QY
          })]
        })]
      })
    }

    function gb(YY) {
      let {
        slot: QY,
        items: bY,
        selected: lY,
        onClick: HY
      } = YY;
      const {
        t: qY
      } = (0, OY.B)(), {
        config: BY
      } = QY, VY = "gun" === BY.slot ? zb(Fb(bY, "gun")) : zb(Fb(bY, "perk")), yY = "gun" === BY.slot ? qY("loadoutShop:gun") : qY("loadoutShop:tier", {
        tier: BY.tier
      });
      return (0, mY.jsxs)("button", {
        type: "button",
        className: vY()("LoadoutSlot", {
          LoadoutSlotSelected: lY,
          LoadoutSlotEmpty: !VY
        }),
        "data-pad-tab": !0,
        "data-pad-selected": lY ? "true" : void 0,
        "aria-pressed": lY,
        onClick: HY,
        children: [(0, mY.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === VY || void 0 === VY ? void 0 : VY.meta.kind) && (0, mY.jsx)(AY.d, {
            itemName: VY.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === VY || void 0 === VY ? void 0 : VY.meta.kind) && (0, mY.jsx)(GY.e, {
            name: VY.meta.icon
          }), !VY && (0, mY.jsx)(GY.e, {
            name: "plus"
          })]
        }), (0, mY.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, mY.jsx)("small", {
            children: yY
          }), (0, mY.jsx)("b", {
            children: VY ? VY.key : qY("gun" === BY.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function zb(YY) {
      var QY;
      return null !== (QY = YY.find((YY => YY.meta.equipped))) && void 0 !== QY ? QY : null
    }

    function ib(YY) {
      let {
        items: QY,
        buy: bY,
        affordable: lY,
        currencyAmounts: HY
      } = YY;
      const {
        t: vY
      } = (0, OY.B)(), qY = Fb(QY, "gun"), BY = zb(qY), VY = {};
      for (const {
          meta: CY
        }
        of qY) {
        const YY = yb.c.get(`${CY.gun}GunStats`),
          QY = Db(CY.gun, YY);
        QY && (VY[CY.gun] = QY)
      }
      const yY = function(YY) {
          const QY = {},
            bY = {};
          for (const HY of eb) {
            QY[HY] = -1 / 0, bY[HY] = 1 / 0;
            for (const lY in YY) QY[HY] = Math.max(QY[HY], YY[lY][HY]), bY[HY] = Math.min(bY[HY], YY[lY][HY])
          }
          const lY = {};
          for (const HY in YY) {
            lY[HY] = {};
            for (const vY of eb) lY[HY][vY] = Math.max(.06, Ab(vY, YY[HY][vY], QY[vY], bY[vY]))
          }
          return lY
        }(VY),
        pY = BY ? VY[BY.meta.gun] : void 0,
        [ZY, fY] = vY("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, mY.jsxs)(mY.Fragment, {
        children: [BY && (0, mY.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [ZY, (0, mY.jsx)("b", {
            className: "LoadoutGold",
            children: BY.key
          }), fY]
        }), (0, mY.jsx)("div", {
          className: "LoadoutGunGrid",
          children: qY.map((YY => (0, mY.jsx)(rb, {
            entry: YY,
            stats: VY[YY.meta.gun],
            bars: yY[YY.meta.gun],
            compared: YY.meta.equipped ? void 0 : pY,
            buy: bY,
            canAfford: lY(YY.item),
            currency: wb(HY, YY.item)
          }, YY.key)))
        })]
      })
    }
    var ub = bY(16),
      Ob = bY(2297),
      Wb = bY(38417),
      tb = bY(1197),
      Eb = bY(6048),
      Ub = bY(38419);

    function Nb(YY, QY, bY) {
      const lY = YY.filter((YY => YY !== QY));
      return lY.splice(bY, 0, QY), lY
    }

    function Ib(YY, QY) {
      return YY.length === QY.length && YY.every(((YY, bY) => YY === QY[bY]))
    }
    var sb = bY(38430);

    function nb(YY) {
      let {
        count: QY,
        max: bY,
        canReset: HY,
        onReset: qY,
        onDone: BY
      } = YY;
      const {
        t: VY
      } = (0, OY.B)(), [yY, pY] = (0, uY.useState)(!1);
      return (0, uY.useEffect)((() => {
        if (!yY) return;
        const YY = window.setTimeout((() => {
          pY(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(YY)
        }
      }), [yY]), (0, mY.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, mY.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: VY("bedwarsShop:editing")
        }), (0, mY.jsxs)(lY.c, {
          level: 2,
          surface: "sunken",
          as: "span",
          className: vY()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: QY >= bY
          }),
          title: VY("bedwarsShop:pinnedCount", {
            pinned: QY,
            max: bY
          }),
          children: [(0, mY.jsx)(GY.e, {
            name: "thumbs-up"
          }), QY, "/", bY]
        }), (0, mY.jsxs)(lY.c, {
          level: 2,
          surface: "raised",
          as: "button",
          type: "button",
          className: vY()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: yY
          }),
          disabled: !HY,
          "aria-label": VY("bedwarsShop:resetQuickBuy"),
          title: VY("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            yY ? (pY(!1), qY()) : pY(!0)
          },
          children: [(0, mY.jsx)(GY.e, {
            name: "rotate-left"
          }), yY && VY("bedwarsShop:resetConfirm")]
        }), (0, mY.jsxs)(lY.c, {
          level: 2,
          surface: "raised",
          as: "button",
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: BY,
          children: [(0, mY.jsx)(GY.e, {
            name: "check"
          }), VY("bedwarsShop:done")]
        })]
      })
    }
    var Mb = bY(2506),
      ab = bY(38433),
      Xb = bY(1929);

    function Tb(YY) {
      let {
        item: QY,
        state: bY,
        currency: lY
      } = YY;
      const {
        t: HY
      } = (0, OY.B)();
      if ("done" === bY || "lost" === bY) {
        var vY;
        const YY = null === (vY = QY.bedwars) || void 0 === vY ? void 0 : vY.tiers,
          lY = void 0 !== YY && YY.owned >= YY.total;
        return (0, mY.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, mY.jsx)(GY.e, {
            name: "done" === bY ? "check" : "xmark"
          }), lY && HY("bedwarsShop:max"), !lY && QY.buyButtonText && (0, mY.jsx)(gY.b, {
            text: QY.buyButtonText
          })]
        })
      }
      return (0, mY.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [lY && (0, mY.jsx)(mb, {
          currency: lY,
          className: "BedwarsTilePriceIcon"
        }), (0, mY.jsx)("b", {
          children: (0, ZY.e)(QY, null)
        }), "short" === bY && (0, mY.jsx)(GY.e, {
          name: "lock"
        })]
      })
    }

    function Rb(YY) {
      let {
        paid: QY,
        price: bY
      } = YY;
      return (0, mY.jsxs)("span", {
        className: "BedwarsTileChipIn",
        children: [(0, mY.jsx)("span", {
          className: "BedwarsTileChipInFill",
          style: {
            width: 100 * QY / bY + "%"
          }
        }), (0, mY.jsxs)("b", {
          children: [QY, "/", bY]
        })]
      })
    }

    function Sb(YY) {
      var QY;
      let {
        item: bY
      } = YY;
      return (0, mY.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, mY.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [bY.image && (0, mY.jsx)(PY, {
            item: bY
          }), (null !== (QY = bY.amount) && void 0 !== QY ? QY : 0) > 1 && (0, mY.jsx)("b", {
            className: "BedwarsTileAmount",
            children: bY.amount
          })]
        })
      })
    }

    function Jb(YY) {
      var QY, bY, HY, qY, BY, VY;
      let {
        itemKey: yY,
        keyCode: pY,
        touch: ZY,
        item: fY,
        state: CY,
        currency: oY,
        waiting: FY,
        actions: xY
      } = YY;
      const {
        t: KY
      } = (0, OY.B)(), eY = (0, uY.useRef)(null), DY = (0, uY.useRef)({
        itemKey: yY,
        state: CY,
        actions: xY
      });
      DY.current = {
        itemKey: yY,
        state: CY,
        actions: xY
      };
      const AY = (0, uY.useRef)(null),
        LY = (0, uY.useRef)(0),
        PY = (0, uY.useRef)(0),
        rY = (0, uY.useRef)(null),
        jY = (0, uY.useRef)(!1),
        cY = !0 === (null === (QY = fY.bedwars) || void 0 === QY ? void 0 : QY.stackable),
        hY = null === (bY = fY.bedwars) || void 0 === bY ? void 0 : bY.board,
        wY = () => {
          var YY, QY;
          window.clearTimeout(LY.current), window.clearInterval(PY.current), null === (YY = rY.current) || void 0 === YY || YY.abort(), rY.current = null, AY.current = null, null === (QY = eY.current) || void 0 === QY || QY.classList.remove("BedwarsTileHolding")
        };
      (0, uY.useEffect)((() => wY), []);
      return (0, mY.jsxs)("button", {
        ref: eY,
        type: "button",
        className: vY()("BedwarsTile", `BedwarsTile-${CY}`),
        "data-key-code": null !== pY && void 0 !== pY ? pY : void 0,
        "aria-disabled": "done" === CY || "lost" === CY || void 0,
        "data-pad-repeat": null !== (HY = (0, UY.d)(fY)) && void 0 !== HY ? HY : void 0,
        "data-pad-repeat-wait": FY || void 0,
        onPointerDown: YY => {
          if (YY.button > 0 || (0, EY.k)(YY.nativeEvent)) return;
          wY(), jY.current = !1, AY.current = {
            x: YY.clientX,
            y: YY.clientY
          };
          const QY = "mouse" !== YY.pointerType;
          LY.current = window.setTimeout((() => {
            (YY => {
              const QY = eY.current;
              if (!AY.current || !QY) return;
              const bY = cY && "buy" === DY.current.state;
              if ((bY || YY) && (jY.current = !0, YY && DY.current.actions.showTip(DY.current.itemKey, QY), bY && DY.current.actions.attempt(DY.current.itemKey, QY, !1))) {
                QY.classList.add("BedwarsTileHolding");
                const YY = new AbortController;
                window.addEventListener("pointerdown", wY, {
                  capture: !0,
                  signal: YY.signal
                }), window.addEventListener("blur", wY, {
                  signal: YY.signal
                }), document.addEventListener("visibilitychange", wY, {
                  signal: YY.signal
                }), rY.current = YY;
                let bY = 0;
                PY.current = window.setInterval((() => {
                  (++bY > 16 || !DY.current.actions.attempt(DY.current.itemKey, QY, !0)) && wY()
                }), 250)
              }
            })(QY)
          }), 380)
        },
        onPointerMove: YY => {
          const QY = AY.current;
          !QY || jY.current || (0, Xb.e)(QY, YY) || window.clearTimeout(LY.current)
        },
        onPointerUp: wY,
        onPointerCancel: wY,
        onPointerLeave: YY => {
          wY(), "mouse" === YY.pointerType && xY.showTip(null, null)
        },
        onPointerEnter: YY => {
          "mouse" === YY.pointerType && eY.current && xY.showTip(yY, eY.current)
        },
        onContextMenu: YY => {
          YY.preventDefault()
        },
        onClick: YY => {
          const QY = jY.current && YY.detail > 0;
          YY.detail > 0 && (jY.current = !1), QY || eY.current && xY.attempt(yY, eY.current, !1)
        },
        children: [(pY || ZY || fY.badge) && (0, mY.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [pY && (0, mY.jsx)(Mb.b, {
            keyCode: pY,
            padHidesKey: !0
          }), ZY && (0, mY.jsx)(lY.c, {
            level: 2,
            surface: "raised",
            as: "span",
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: YY => {
              YY.stopPropagation()
            },
            onClick: YY => {
              YY.stopPropagation(), xY.showTip(yY, eY.current)
            },
            children: (0, mY.jsx)(GY.e, {
              name: "circle-info"
            })
          }), fY.badge && (0, mY.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, mY.jsx)(gY.b, {
              text: fY.badge.text
            })
          })]
        }), (null === (qY = fY.bedwars) || void 0 === qY ? void 0 : qY.tiers) && (0, mY.jsx)(ab.b, {
          owned: fY.bedwars.tiers.owned,
          total: fY.bedwars.tiers.total
        }), (0, mY.jsx)(Sb, {
          item: fY
        }), (0, mY.jsxs)("span", {
          className: "BedwarsTileName",
          children: [hY && KY(`bedwarsShop:${hY}`), !hY && (0, mY.jsx)(gY.b, {
            text: null !== (BY = fY.customTitle) && void 0 !== BY ? BY : yY
          })]
        }), hY && (0, mY.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, mY.jsx)(gY.b, {
            text: fY.description
          })
        }), (null === (VY = fY.bedwars) || void 0 === VY ? void 0 : VY.chipIn) && (0, mY.jsx)(Rb, {
          paid: fY.bedwars.chipIn.paid,
          price: fY.bedwars.chipIn.price
        }), (0, mY.jsx)(Tb, {
          item: fY,
          state: CY,
          currency: oY
        })]
      })
    }

    function kb(YY) {
      YY.animate([{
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

    function Yl(YY) {
      var QY, bY;
      let {
        itemKey: lY,
        item: HY,
        className: qY,
        corner: BY,
        extra: VY,
        bar: yY,
        ...pY
      } = YY;
      return (0, mY.jsxs)("button", {
        type: "button",
        className: vY()("BedwarsTile", "BedwarsEditTile", qY),
        onContextMenu: YY => {
          YY.preventDefault()
        },
        ...pY,
        children: [(0, mY.jsx)("span", {
          className: "BedwarsTileCorner",
          children: BY
        }), VY, (null === (QY = HY.bedwars) || void 0 === QY ? void 0 : QY.tiers) && (0, mY.jsx)(ab.b, {
          owned: HY.bedwars.tiers.owned,
          total: HY.bedwars.tiers.total
        }), (0, mY.jsx)(Sb, {
          item: HY
        }), (0, mY.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, mY.jsx)(gY.b, {
            text: null !== (bY = HY.customTitle) && void 0 !== bY ? bY : lY
          })
        }), yY]
      })
    }

    function Ql(YY) {
      let {
        shopInfo: QY,
        categoryKey: bY,
        editable: HY,
        draft: qY,
        setDraft: BY,
        touch: VY,
        tileStateOf: yY,
        currencyOf: pY,
        keyCodes: ZY
      } = YY;
      const {
        t: fY
      } = (0, OY.B)(), CY = HY.maxPins, [oY, FY] = (0, uY.useState)(null), xY = null !== oY && qY.includes(oY) ? oY : null, KY = function(YY) {
        const [QY, bY] = (0, uY.useState)(null), lY = (0, uY.useRef)(null), HY = (0, uY.useRef)(null), vY = (0, uY.useRef)(!1), qY = (0, uY.useRef)(YY);
        return qY.current = YY, (0, uY.useEffect)((() => () => {
          var YY;
          null === (YY = HY.current) || void 0 === YY || YY.abort()
        }), []), {
          dragging: QY,
          ghostRef: lY,
          onPointerDown: (YY, QY) => {
            var BY;
            if (vY.current = !1, QY.button > 0 || (0, EY.k)(QY.nativeEvent)) return;
            null === (BY = HY.current) || void 0 === BY || BY.abort();
            const VY = new AbortController;
            HY.current = VY;
            const yY = {
                x: QY.clientX,
                y: QY.clientY
              },
              pY = QY.pointerId;
            let ZY = !1;
            window.addEventListener("pointermove", (QY => {
              if (QY.pointerId !== pY || !ZY && (0, Xb.e)(yY, QY)) return;
              ZY || (ZY = !0, bY({
                pin: YY,
                x: QY.clientX,
                y: QY.clientY
              }));
              const HY = lY.current;
              HY && (HY.style.left = `${QY.clientX}px`, HY.style.top = `${QY.clientY}px`), qY.current(YY, QY.clientX, QY.clientY)
            }), {
              signal: VY.signal
            });
            const fY = YY => {
              YY.pointerId === pY && (VY.abort(), ZY && (vY.current = !0, bY(null)))
            };
            window.addEventListener("pointerup", fY, {
              signal: VY.signal
            }), window.addEventListener("pointercancel", fY, {
              signal: VY.signal
            })
          },
          endsDrag: () => {
            const YY = vY.current;
            return vY.current = !1, YY
          }
        }
      }(((YY, QY, bY) => {
        var lY;
        const HY = null === (lY = document.elementFromPoint(QY, bY)) || void 0 === lY ? void 0 : lY.closest("[data-qb-slot]"),
          vY = HY ? Math.min(Number(HY.dataset.qbSlot), qY.length - 1) : -1; - 1 !== vY && qY[vY] !== YY && BY(Nb(qY, YY, vY))
      })), eY = QY[bY].items;
      if (bY !== HY.categoryKey) return (0, mY.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, Ub.I)(eY).map((YY => {
          var QY;
          const bY = eY[YY],
            lY = null === (QY = bY.bedwars) || void 0 === QY ? void 0 : QY.pin,
            HY = void 0 !== lY && qY.includes(lY);
          return (0, mY.jsx)(Yl, {
            itemKey: YY,
            item: bY,
            className: vY()({
              BedwarsEditTilePinned: HY,
              BedwarsEditTileOff: void 0 === lY || !HY && qY.length >= CY
            }),
            "aria-disabled": void 0 === lY || void 0,
            "aria-pressed": HY,
            corner: null,
            bar: (0, mY.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, mY.jsx)(GY.e, {
                name: HY ? "check" : "plus"
              }), fY(HY ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: YY => {
              const QY = void 0 === lY ? null : function(YY, QY, bY) {
                return YY.includes(QY) ? YY.filter((YY => YY !== QY)) : YY.length < bY ? [...YY, QY] : null
              }(qY, lY, CY);
              QY ? BY(QY) : kb(YY.currentTarget)
            }
          }, YY)
        }))
      });
      const DY = function(YY) {
          const QY = new Map;
          for (const {
              categoryKey: lY,
              tab: HY
            }
            of(0, Ub.j)(YY)) {
            if (null === HY || "quickBuy" === HY) continue;
            const vY = YY[lY].items;
            for (const YY in vY) {
              var bY;
              const HY = null === (bY = vY[YY].bedwars) || void 0 === bY ? void 0 : bY.pin;
              void 0 === HY || QY.has(HY) || QY.set(HY, {
                categoryKey: lY,
                itemKey: YY
              })
            }
          }
          return QY
        }(QY),
        AY = qY.flatMap((YY => {
          const bY = DY.get(YY);
          return bY ? [{
            pin: YY,
            ...bY,
            item: QY[bY.categoryKey].items[bY.itemKey]
          }] : []
        })),
        LY = function(YY) {
          return (0, Ub.I)(YY).filter((QY => {
            var bY;
            return void 0 === (null === (bY = YY[QY].bedwars) || void 0 === bY ? void 0 : bY.pin)
          }))
        }(eY),
        rY = Math.max(0, CY - AY.length),
        jY = KY.dragging && DY.get(KY.dragging.pin),
        cY = YY => {
          null !== xY && BY(Nb(qY, xY, Math.min(YY, qY.length - 1))), FY(null)
        };
      return (0, mY.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [AY.map(((YY, QY) => {
          var bY, HY;
          let {
            pin: CY,
            itemKey: oY,
            item: eY
          } = YY;
          const DY = VY ? null : null !== (bY = ZY[QY]) && void 0 !== bY ? bY : null;
          return (0, mY.jsx)(Yl, {
            itemKey: oY,
            item: eY,
            className: vY()("BedwarsEditTileMovable", `BedwarsTile-${yY(eY)}`, {
              BedwarsEditTileSelected: xY === CY,
              BedwarsEditTileDragging: (null === (HY = KY.dragging) || void 0 === HY ? void 0 : HY.pin) === CY
            }),
            "data-qb-slot": QY,
            "data-pad-key": `quickBuy-${CY}`,
            "aria-pressed": xY === CY,
            corner: (0, mY.jsxs)(mY.Fragment, {
              children: [DY && (0, mY.jsx)(Mb.b, {
                keyCode: DY,
                padHidesKey: !0
              }), VY && (0, mY.jsx)(GY.e, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, mY.jsx)(lY.c, {
              level: 2,
              as: "span",
              className: "BedwarsEditRemove",
              "aria-label": fY("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: YY => {
                YY.stopPropagation()
              },
              onClick: YY => {
                YY.stopPropagation(), FY(null), BY(qY.filter((YY => YY !== CY)))
              },
              children: (0, mY.jsx)(GY.e, {
                name: "xmark"
              })
            }),
            bar: (0, mY.jsx)(Tb, {
              item: eY,
              state: yY(eY),
              currency: pY(eY)
            }),
            onPointerDown: YY => {
              KY.onPointerDown(CY, YY)
            },
            onClick: () => {
              KY.endsDrag() || (null === xY || xY === CY ? FY(xY === CY ? null : CY) : cY(QY))
            }
          }, CY)
        })), LY.map(((YY, QY) => {
          var bY;
          const lY = eY[YY],
            HY = VY ? null : null !== (bY = ZY[AY.length + QY]) && void 0 !== bY ? bY : null;
          return (0, mY.jsx)(Yl, {
            itemKey: YY,
            item: lY,
            className: vY()("BedwarsEditTileLocked", `BedwarsTile-${yY(lY)}`),
            "data-qb-slot": AY.length + QY,
            title: fY("bedwarsShop:luckyLocked"),
            corner: (0, mY.jsxs)(mY.Fragment, {
              children: [HY && (0, mY.jsx)(Mb.b, {
                keyCode: HY,
                padHidesKey: !0
              }), lY.badge && (0, mY.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, mY.jsx)(gY.b, {
                  text: lY.badge.text
                })
              })]
            }),
            extra: (0, mY.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, mY.jsx)(GY.e, {
                name: "lock"
              })
            }),
            bar: (0, mY.jsx)(Tb, {
              item: lY,
              state: yY(lY),
              currency: pY(lY)
            }),
            onClick: YY => {
              null === xY ? kb(YY.currentTarget) : cY(qY.length - 1)
            }
          }, YY)
        })), Array.from({
          length: rY
        }, ((YY, QY) => (0, mY.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": AY.length + LY.length + QY,
          children: (0, mY.jsx)(GY.e, {
            name: "plus"
          })
        }, QY))), KY.dragging && jY && (0, mY.jsx)("span", {
          ref: KY.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: KY.dragging.x,
            top: KY.dragging.y
          },
          children: (0, mY.jsx)(PY, {
            item: QY[jY.categoryKey].items[jY.itemKey]
          })
        })]
      })
    }
    var bl = bY(2575);
    const ll = {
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
      Hl = new Map([
        [bl.i, "shield-halved"],
        [bl.m, "gavel"],
        [bl.o, "hammer"]
      ]);

    function vl(YY) {
      let {
        tabs: QY,
        labels: bY,
        named: HY,
        selectedCategoryKey: qY,
        selectCategory: BY,
        traderDot: VY,
        disabled: yY,
        editKey: pY,
        manageLobby: ZY
      } = YY;
      const {
        t: fY
      } = (0, OY.B)();
      return (0, mY.jsxs)("nav", {
        className: vY()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: HY
        }),
        "data-pad-tabs": "2",
        children: [QY.map(((YY, QY) => {
          var pY;
          const {
            categoryKey: ZY,
            tab: fY
          } = YY, CY = ZY === qY, oY = bY[QY];
          return (0, mY.jsxs)(lY.c, {
            level: 2,
            surface: "raised",
            as: "button",
            type: "button",
            className: vY()("BedwarsShopTab", {
              BedwarsShopTabSelected: CY
            }),
            "aria-label": HY ? void 0 : oY,
            title: HY ? void 0 : oY,
            "aria-pressed": CY,
            disabled: yY(YY),
            "data-pad-tab": !0,
            "data-pad-selected": CY ? "true" : void 0,
            "data-pad-default-focus": CY && (0, UY.e)(ZY) || void 0,
            onClick: () => {
              BY(ZY)
            },
            children: [(0, mY.jsx)(GY.e, {
              name: null === fY ? null !== (pY = Hl.get(ZY)) && void 0 !== pY ? pY : "list" : ll[fY]
            }), HY && (0, mY.jsx)("span", {
              className: "BedwarsShopTabName",
              children: oY
            }), (0, Ub.z)(fY) && !CY && VY && (0, mY.jsx)(wY.c, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, ZY)
        })), pY && (0, mY.jsx)(lY.c, {
          level: 2,
          surface: "raised",
          as: "button",
          type: "button",
          className: vY()("BedwarsShopTab", {
            BedwarsShopTabSelected: pY.editing
          }),
          "aria-label": fY(pY.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: fY(pY.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": pY.editing,
          disabled: pY.disabled,
          onClick: pY.toggle,
          children: (0, mY.jsx)(GY.e, {
            name: pY.editing ? "check" : "pen"
          })
        }), ZY && (0, mY.jsx)(lY.c, {
          level: 2,
          surface: "raised",
          as: "button",
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": fY("lobbyManageEntry:manageLobby"),
          title: fY("lobbyManageEntry:manageLobby"),
          onClick: ZY,
          "data-pad-destructive": !0,
          children: (0, mY.jsx)(GY.e, {
            name: "users-gear"
          })
        })]
      })
    }

    function ql(YY) {
      var QY;
      const bY = function(YY) {
          var QY;
          const bY = (0, Ub.j)(YY).find((YY => {
              let {
                tab: QY
              } = YY;
              return "quickBuy" === QY
            })),
            lY = bY && (null === (QY = YY[bY.categoryKey].bedwars) || void 0 === QY ? void 0 : QY.quickBuy);
          return bY && lY ? {
            categoryKey: bY.categoryKey,
            ...lY
          } : null
        }(YY),
        [lY, HY] = (0, uY.useState)(null),
        vY = (0, uY.useRef)(lY);
      vY.current = lY;
      const qY = null === bY || void 0 === bY ? void 0 : bY.pins,
        BY = (0, uY.useRef)(qY);
      BY.current = qY;
      const [VY, yY] = (0, uY.useState)(null), pY = () => {
        var YY;
        const QY = vY.current;
        if (!QY) return null;
        const bY = null !== (YY = BY.current) && void 0 !== YY ? YY : QY.from;
        return Ib(QY.pins, QY.from) || Ib(QY.pins, bY) ? null : (fY.gameBridge.send("saveBedwarsQuickBuy", {
          pins: QY.pins
        }), bY)
      }, ZY = () => {
        const YY = pY();
        YY && yY(YY), HY(null)
      }, CY = null !== bY;
      (0, uY.useEffect)((() => {
        !CY && vY.current && ZY()
      }), [CY]), (0, uY.useEffect)((() => () => {
        pY()
      }), []);
      const oY = null !== VY && void 0 !== qY && Ib(qY, VY);
      return VY && !oY && yY(null), {
        editable: bY,
        saving: oY,
        draft: null !== (QY = null === lY || void 0 === lY ? void 0 : lY.pins) && void 0 !== QY ? QY : null,
        setDraft: YY => {
          HY((QY => QY && {
            from: QY.from,
            pins: YY
          }))
        },
        start: () => {
          bY && HY({
            from: bY.pins,
            pins: [...bY.pins]
          })
        },
        finish: ZY
      }
    }

    function Bl(YY) {
      let {
        scrollerRef: QY
      } = YY;
      const bY = (0, uY.useRef)(null),
        HY = (0, uY.useRef)(null);
      (0, uY.useEffect)((() => {
        const YY = QY.current,
          lY = bY.current,
          vY = HY.current;
        if (!YY || !lY || !vY) return;
        const qY = () => {
          const QY = YY.clientHeight / Math.max(1, YY.scrollHeight);
          lY.classList.toggle("BedwarsShopScrollbarIdle", YY.scrollHeight - YY.clientHeight <= 1);
          const bY = Math.max(28, Math.round(lY.clientHeight * Math.min(1, QY))),
            HY = Math.max(1, YY.scrollHeight - YY.clientHeight);
          vY.style.height = `${bY}px`, vY.style.transform = `translateY(${Math.round((lY.clientHeight-bY)*YY.scrollTop/HY)}px)`
        };
        qY(), YY.addEventListener("scroll", qY, {
          passive: !0
        });
        const BY = new ResizeObserver(qY);
        return BY.observe(YY), YY.firstElementChild && BY.observe(YY.firstElementChild), () => {
          YY.removeEventListener("scroll", qY), BY.disconnect()
        }
      }), [QY]);
      return (0, mY.jsx)("div", {
        ref: bY,
        className: "BedwarsShopScrollbar",
        onPointerDown: YY => {
          const bY = QY.current,
            lY = HY.current;
          if (!bY || !lY || YY.target !== YY.currentTarget) return;
          const vY = YY.clientY < lY.getBoundingClientRect().top;
          bY.scrollBy({
            top: (vY ? -1 : 1) * bY.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, mY.jsx)(lY.c, {
          level: 2,
          surface: "control",
          ref: HY,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: YY => {
            const lY = QY.current,
              vY = bY.current,
              qY = HY.current;
            if (!lY || !vY || !qY) return;
            YY.preventDefault(), YY.stopPropagation(), qY.setPointerCapture(YY.pointerId);
            const BY = YY.clientY,
              VY = lY.scrollTop,
              yY = (lY.scrollHeight - lY.clientHeight) / Math.max(1, vY.clientHeight - qY.offsetHeight),
              pY = YY => {
                lY.scrollTop = VY + (YY.clientY - BY) * yY
              },
              ZY = () => {
                qY.removeEventListener("pointermove", pY), qY.removeEventListener("pointerup", ZY), qY.removeEventListener("pointercancel", ZY)
              };
            qY.addEventListener("pointermove", pY), qY.addEventListener("pointerup", ZY), qY.addEventListener("pointercancel", ZY)
          }
        })
      })
    }
    var Vl = bY(38443),
      yl = bY(4499),
      pl = bY(38435);

    function Zl(YY) {
      let {
        currencyAmounts: QY,
        fx: bY,
        onFxEnd: lY
      } = YY;
      return (0, mY.jsx)("div", {
        className: "BedwarsShopWallet",
        children: QY && fl(Object.keys(QY)).map((YY => {
          const HY = QY[YY];
          return HY.hidden ? null : (0, mY.jsx)(Cl, {
            currency: YY,
            info: HY,
            fx: bY.filter((QY => QY.currency === YY)),
            onFxEnd: lY
          }, YY)
        }))
      })
    }

    function fl(YY) {
      const QY = YY => {
        const QY = pl.c.indexOf(YY);
        return -1 === QY ? pl.c.length : QY
      };
      return [...YY].sort(((YY, bY) => QY(YY) - QY(bY)))
    }

    function Cl(YY) {
      var QY;
      let {
        currency: bY,
        info: HY,
        fx: qY,
        onFxEnd: BY
      } = YY;
      const VY = (0, uY.useRef)(null),
        yY = (0, uY.useRef)(null);
      (0, yl.k)(bY, yY);
      const pY = (0, yl.m)(bY, HY.amount),
        ZY = null === (QY = qY.findLast((YY => null === YY.amount))) || void 0 === QY ? void 0 : QY.id;
      return (0, uY.useEffect)((() => {
        var YY;
        void 0 !== ZY && (null === (YY = VY.current) || void 0 === YY || YY.animate([{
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
      }), [ZY]), (0, mY.jsxs)(lY.c, {
        level: 2,
        surface: "sunken",
        as: "span",
        ref: VY,
        className: vY()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === pY
        }),
        title: bY,
        children: [(0, mY.jsx)(mb, {
          currency: HY,
          className: "BedwarsShopChipIcon",
          iconRef: yY
        }), (0, mY.jsx)("b", {
          children: (0, Vl.c)(pY, 4)
        }), qY.map((YY => (0, mY.jsx)("i", {
          className: null === YY.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            BY(YY.id)
          },
          children: null !== YY.amount && `-${YY.amount}`
        }, YY.id)))]
      })
    }
    var ol = bY(38447);
    const Fl = ["upgrades", "luckyUpgrades"],
      xl = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function Kl(YY) {
      var QY, bY, HY;
      const {
        shopInfo: qY,
        selectedCategoryKey: BY,
        selectCategory: VY,
        canAfford: yY,
        currencyAmounts: pY,
        awaitingPurchase: fY,
        message: CY,
        renderCategoryRows: oY,
        manageLobby: FY
      } = YY, {
        t: xY
      } = (0, OY.B)(), {
        isTouchScreen: KY
      } = (0, ub.o)(["isTouchScreen"]), eY = !0 === (null === (QY = (0, sb.e)()) || void 0 === QY ? void 0 : QY.goldDot), DY = (0, uY.useContext)(Wb.e), GY = (0, tb.n)(Ub.g), AY = (0, Ub.d)(qY, GY), {
        rows: LY,
        scrolls: rY
      } = (0, Ub.C)(qY, AY), jY = (0, uY.useRef)(null), cY = (0, uY.useRef)(0), [hY, wY] = (0, uY.useState)(null), [dY, zY] = (0, uY.useState)([]), [iY, WY] = (0, uY.useState)([]), tY = ql(qY), EY = tY.draft, UY = (0, Ub.j)(qY), NY = (0, uY.useRef)(null), IY = UY.map((YY => {
        var QY;
        let {
          categoryKey: bY,
          tab: lY
        } = YY;
        return xY(null === lY ? null !== (QY = qY[bY].customTitle) && void 0 !== QY ? QY : bY : `bedwarsShop:${lY}`)
      })), sY = function(YY, QY) {
        const [bY, lY] = (0, uY.useState)(""), [HY, vY] = (0, uY.useState)("measureIcons"), qY = (0, uY.useRef)(0);
        return (0, uY.useLayoutEffect)((() => {
          const QY = YY.current,
            bY = null === QY || void 0 === QY ? void 0 : QY.querySelector(".BedwarsShopWallet");
          if (!QY || !bY) return;
          const HY = new ResizeObserver((() => {
            lY(`${QY.offsetWidth}:${bY.offsetWidth}`)
          }));
          return HY.observe(QY), HY.observe(bY), () => {
            HY.disconnect()
          }
        }), [YY]), (0, uY.useLayoutEffect)((() => {
          vY("measureIcons")
        }), [bY, QY]), (0, uY.useLayoutEffect)((() => {
          const QY = YY.current;
          QY && 0 !== QY.offsetWidth && ("measureIcons" === HY ? (qY.current = QY.offsetHeight, vY("measureNames")) : "measureNames" === HY && vY(QY.offsetHeight > qY.current || QY.scrollWidth > QY.clientWidth + 1 ? "icons" : "names"))
        }), [HY, bY, YY]), "names" === HY || "measureNames" === HY
      }(NY, [...IY, FY && "manageLobby", tY.editable && "editQuickBuy", EY && "editing"].join()), nY = null === (bY = UY.find((YY => YY.categoryKey === BY))) || void 0 === bY ? void 0 : bY.tab, MY = (0, Ub.y)(null !== nY && void 0 !== nY ? nY : null), aY = qY[BY].items, XY = (0, Ub.l)(aY), TY = (0, Ub.I)(aY), RY = (0, Ub.N)(qY, BY, GY), SY = YY => yY(YY, (0, ZY.e)(YY, null)), JY = YY => YY.currency ? null === pY || void 0 === pY ? void 0 : pY[YY.currency] : void 0, kY = (0, uY.useRef)({
        props: YY,
        items: aY,
        selectedTab: nY
      });
      kY.current = {
        props: YY,
        items: aY,
        selectedTab: nY
      }, (0, uY.useEffect)((() => {
        var YY;
        null === (YY = jY.current) || void 0 === YY || YY.scrollTo({
          top: 0
        }), wY(null)
      }), [BY]), (0, Eb.b)((YY => !KY && xl.includes(YY.code) && !YY.ctrlKey && !YY.altKey && !YY.metaKey && !(0, Ob.isTypingInInput)()), (YY => {
        var QY, bY;
        (YY.stopPropagation(), YY.repeat) || (null === (QY = jY.current) || void 0 === QY || null === (bY = QY.querySelector(`.BedwarsTile[data-key-code="${YY.code}"]`)) || void 0 === bY || bY.click())
      }));
      const YQ = YY => {
          zY((QY => [...QY, YY]))
        },
        QQ = {
          attempt: (YY, QY, bY) => {
            const {
              props: lY,
              items: HY,
              selectedTab: vY
            } = kY.current, qY = HY[YY];
            if (!qY) return !1;
            if (bY && lY.awaitingPurchase) return !0;
            const BY = (0, ZY.e)(qY, null),
              VY = (0, Ub.J)(qY, lY.canAfford(qY, BY));
            if ("buy" !== VY) return QY.animate([{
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
            }), "short" === VY && qY.currency && YQ({
              id: cY.current++,
              currency: qY.currency,
              amount: null
            }), !1;
            lY.buy(YY, qY), QY.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), qY.currency && BY > 0 && YQ({
              id: cY.current++,
              currency: qY.currency,
              amount: BY
            });
            const yY = QY.querySelector(".BedwarsTileArtBox");
            if (yY && vY && !Fl.includes(vY)) {
              const YY = yY.getBoundingClientRect(),
                QY = {
                  id: cY.current++,
                  item: qY,
                  left: YY.left,
                  top: YY.top,
                  size: YY.width,
                  drop: window.innerHeight - YY.top
                };
              WY((YY => [...YY, QY]))
            }
            return !0
          },
          showTip: (YY, QY) => {
            if (null === YY || null === QY) return void wY(null);
            const bY = QY.getBoundingClientRect();
            wY({
              itemKey: YY,
              left: bY.left + bY.width / 2,
              top: bY.top,
              bottom: bY.bottom
            })
          }
        },
        bQ = (YY, QY, bY) => {
          var lY;
          const HY = aY[QY];
          return (0, mY.jsx)(Jb, {
            itemKey: QY,
            keyCode: null !== (lY = xl[bY]) && void 0 !== lY ? lY : null,
            touch: KY,
            item: HY,
            state: (0, Ub.J)(HY, SY(HY)),
            currency: JY(HY),
            waiting: fY,
            actions: QQ
          }, YY)
        },
        lQ = tY.editable,
        HQ = lQ && {
          editing: null !== EY,
          disabled: tY.saving,
          toggle: () => {
            null === EY ? tY.start() : tY.finish(), VY(lQ.categoryKey)
          }
        },
        vQ = hY ? aY[hY.itemKey] : void 0;
      (0, ol.k)(void 0 !== vQ, wY);
      const qQ = {
        "--bwRows": LY,
        "--bwCols": AY.columns,
        "--bwTileMinW": `${AY.minTileWidth}px`,
        "--bwRepeat": "250ms"
      };
      return (0, mY.jsxs)("div", {
        className: vY()("BedwarsShopHost", {
          BedwarsShopTouch: KY,
          BedwarsShopScrolls: rY,
          BedwarsShopFullTiles: AY.fullTiles
        }),
        style: qQ,
        children: [(0, mY.jsxs)(lY.c, {
          level: 3,
          surface: "panel",
          className: vY()("BedwarsShop", {
            BedwarsShopEditing: EY
          }),
          children: [(0, mY.jsx)("div", {
            ref: DY,
            className: "BedwarsShopClose"
          }), (0, mY.jsxs)("header", {
            ref: NY,
            className: "BedwarsShopHead",
            children: [(0, mY.jsx)(vl, {
              tabs: UY,
              labels: IY,
              named: sY,
              selectedCategoryKey: BY,
              selectCategory: VY,
              traderDot: eY,
              disabled: YY => {
                let {
                  categoryKey: QY,
                  tab: bY
                } = YY;
                return null !== EY && ! function(YY, QY) {
                  return "quickBuy" === YY || Object.values(QY).some((YY => {
                    var QY;
                    return void 0 !== (null === (QY = YY.bedwars) || void 0 === QY ? void 0 : QY.pin)
                  }))
                }(bY, qY[QY].items)
              },
              editKey: HQ,
              manageLobby: FY
            }), EY && lQ && HQ && (0, mY.jsx)(nb, {
              count: EY.length,
              max: lQ.maxPins,
              canReset: !Ib(EY, lQ.defaults),
              onReset: () => {
                tY.setDraft([...lQ.defaults])
              },
              onDone: HQ.toggle
            }), !EY && (0, mY.jsx)(Zl, {
              currencyAmounts: pY,
              fx: dY,
              onFxEnd: YY => {
                zY((QY => QY.filter((QY => QY.id !== YY))))
              }
            })]
          }), (0, mY.jsxs)(lY.c, {
            level: 2,
            surface: "sunken",
            className: "BedwarsShopMain",
            children: [(0, mY.jsx)("div", {
              ref: jY,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              onScroll: () => {
                wY(null)
              },
              children: (0, mY.jsxs)("div", {
                className: vY()("BedwarsShopWellInner", {
                  BedwarsShopWellChipIn: (0, Ub.t)(aY)
                }),
                children: [MY && (0, mY.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: oY()
                }), XY.length > 0 && (0, mY.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": XY.length
                  },
                  children: XY.map(((YY, QY) => {
                    let {
                      stat: bY,
                      itemKey: lY
                    } = YY;
                    return bQ(bY, lY, QY)
                  }))
                }), EY && lQ && !MY && (0, mY.jsx)(Ql, {
                  shopInfo: qY,
                  categoryKey: BY,
                  editable: lQ,
                  draft: EY,
                  setDraft: tY.setDraft,
                  touch: KY,
                  tileStateOf: YY => (0, Ub.J)(YY, SY(YY)),
                  currencyOf: JY,
                  keyCodes: xl
                }, BY), !EY && !MY && (0, mY.jsx)("div", {
                  className: vY()("BedwarsShopGrid", {
                    BedwarsShopGridTransposed: null !== RY
                  }),
                  style: null === RY ? void 0 : {
                    "--bwGridRows": RY
                  },
                  children: TY.map(((YY, QY) => bQ(YY, YY, XY.length + QY)))
                })]
              })
            }), (0, mY.jsx)(Bl, {
              scrollerRef: jY
            })]
          }), CY]
        }), hY && vQ && (0, mY.jsxs)(lY.c, {
          level: 3,
          surface: "page",
          className: vY()("BedwarsShopTip", {
            BedwarsShopTipBelow: hY.top < 120
          }),
          style: {
            "--bwTipX": `${hY.left}px`,
            top: hY.top < 120 ? hY.bottom : hY.top
          },
          children: [(0, mY.jsx)("b", {
            children: (0, mY.jsx)(gY.b, {
              text: null !== (HY = vQ.customTitle) && void 0 !== HY ? HY : hY.itemKey
            })
          }), (0, mY.jsx)(gY.b, {
            text: vQ.description
          })]
        }), iY.map((YY => (0, mY.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: YY.left,
            top: YY.top,
            width: YY.size,
            height: YY.size,
            "--bwDrop": `${YY.drop}px`
          },
          onAnimationEnd: () => {
            WY((QY => QY.filter((QY => QY.id !== YY.id))))
          },
          children: YY.item.image && (0, mY.jsx)(PY, {
            item: YY.item
          })
        }, YY.id)))]
      })
    }

    function el(YY) {
      let {
        currency: QY,
        info: bY,
        smaller: lY,
        show: HY
      } = YY;
      const qY = (0, uY.useRef)(null);
      (0, yl.k)(QY, qY, HY);
      const BY = (0, yl.m)(QY, bY.amount);
      return (0, mY.jsxs)("div", {
        className: vY()("ShopCurrencyDiv", {
          SmallText: lY
        }),
        children: [(0, mY.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, mY.jsx)("div", {
            ref: qY,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: bY.iconColour
            },
            children: (0, mY.jsx)(Lb, {
              iconName: bY.icon
            })
          }), "\xa0", (0, Vl.c)(BY, 6)]
        }), void 0 !== bY.subtext && bY.subtext.length > 0 && (0, mY.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, mY.jsx)(gY.b, {
            text: bY.subtext
          })
        })]
      })
    }
    var Dl = bY(802);
    class Gl {
      constructor(YY) {
        this.info = YY
      }
      static fromShopInfo(YY) {
        const QY = {};
        for (const bY in YY) {
          const lY = !0 === YY[bY].redDot && !0 !== YY[bY].forceRemoveRedDot;
          QY[bY] = {
            redDot: lY,
            items: {}
          };
          for (const HY in YY[bY].items) {
            const lY = YY[bY].items[HY],
              vY = !0 === lY.redDot && !0 !== lY.forceRemoveRedDot;
            QY[bY].items[HY] = {
              redDot: vY
            }
          }
        }
        return new Gl(QY)
      }
      anyCategoryHasRedDots() {
        for (const YY in this.info)
          if (this.categoryHasRedDot(YY)) return !0;
        return !1
      }
      doesCategoryExist(YY) {
        return !(0, DY.E)(this.info[YY])
      }
      categoryHasRedDot(YY) {
        return !0 === this.info[YY].redDot
      }
      updateCategoryRedDot(YY, QY) {
        this.info[YY].redDot = QY
      }
      doesItemExist(YY, QY) {
        return this.doesCategoryExist(YY) && !(0, DY.E)(this.info[YY].items[QY])
      }
      itemHasRedDot(YY, QY) {
        return !0 === this.info[YY].items[QY].redDot
      }
      updateItemRedDot(YY, QY, bY) {
        this.info[YY].items[QY].redDot = bY
      }
      shallowCopy() {
        return new Gl(this.info)
      }
    }

    function Al(YY, QY) {
      return `${YY}\x1f${QY}`
    }

    function Ll(YY, QY, bY) {
      const lY = Gl.fromShopInfo(YY);
      for (const BY in YY) {
        var HY;
        if (bY.doesCategoryExist(BY)) {
          (null === (HY = QY[BY]) || void 0 === HY ? void 0 : HY.redDot) === YY[BY].redDot && lY.updateCategoryRedDot(BY, bY.categoryHasRedDot(BY));
          for (const HY in YY[BY].items) {
            var vY, qY;
            bY.doesItemExist(BY, HY) && ((null === (vY = QY[BY]) || void 0 === vY || null === (qY = vY.items[HY]) || void 0 === qY ? void 0 : qY.redDot) === YY[BY].items[HY].redDot && lY.updateItemRedDot(BY, HY, bY.itemHasRedDot(BY, HY)))
          }
        }
      }
      return lY
    }

    function ml(YY, QY, bY, lY, HY) {
      if (null !== QY && !lY) return QY;
      if (null === bY || !YY[bY] || HY && !lY) {
        const QY = (0, Ub.p)(YY);
        return QY.length > 0 ? QY[0] : null
      }
      return bY
    }

    function Pl(YY, QY, bY) {
      if ((0, DY.E)(YY) || 0 === Object.keys(YY).length) return {
        shopInfo: {},
        redDotInfo: Gl.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: lY,
        autoSelectCategory: HY
      } = function(YY) {
        const QY = Dl.siteUsedData[Dl.siteUsed].adConfig.showRewardedAds,
          bY = {};
        let lY = null;
        for (const HY in YY) {
          const vY = YY[HY],
            qY = {};
          let BY = !1;
          for (const YY in vY.items) {
            const bY = vY.items[YY];
            (0, ZY.n)(bY, QY) && (qY[YY] = bY, BY = !0)
          }
          BY && (bY[HY] = {
            ...vY,
            items: qY
          }, !0 === vY.autoSelectCategory && (lY = HY))
        }
        return {
          shopInfo: bY,
          autoSelectCategory: lY
        }
      }(YY);
      return {
        shopInfo: lY,
        redDotInfo: Ll(lY, QY.shopInfo, QY.redDotInfo),
        selectedCategoryKey: ml(lY, HY, QY.selectedCategoryKey, bY, (0, Ub.x)(lY) && !(0, Ub.x)(QY.shopInfo))
      }
    }

    function rl(YY, QY, bY, lY, HY) {
      const vY = {},
        qY = (YY, QY, qY, BY) => {
          var VY, yY;
          const pY = Al(YY, QY),
            fY = null !== (VY = bY[pY]) && void 0 !== VY ? VY : bY[QY];
          if (null !== (yY = BY.userInput) && void 0 !== yY && yY.type) switch (BY.userInput.type) {
            case "dropdown": {
              var CY;
              const YY = !fY || !BY.userInput.dropdownOptions.some((YY => (0, ZY.i)(YY) === fY)),
                QY = BY.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === qY || void 0 === qY || null === (CY = qY.userInput) || void 0 === CY ? void 0 : CY.type) || JSON.stringify(qY.userInput.dropdownOptions) !== JSON.stringify(BY.userInput.dropdownOptions)),
                bY = BY.userInput,
                lY = !(0, DY.E)(bY.initialValue) && bY.dropdownOptions.some((YY => (0, ZY.i)(YY) === bY.initialValue));
              var oY;
              if (YY || QY)
                if (lY) vY[pY] = null !== (oY = BY.userInput.initialValue) && void 0 !== oY ? oY : null;
                else BY.userInput.dropdownOptions.length > 0 ? vY[pY] = (0, ZY.i)(BY.userInput.dropdownOptions[0]) : vY[pY] = null;
              else vY[pY] = fY;
              return
            }
            case "text":
            case "number":
              var FY, xY, KY;
              if ((null === qY || void 0 === qY ? void 0 : qY.userInput) !== BY.userInput) vY[pY] = null !== (FY = null !== (xY = BY.userInput.initialValue) && void 0 !== xY ? xY : fY) && void 0 !== FY ? FY : "";
              else vY[pY] = null !== (KY = null !== fY && void 0 !== fY ? fY : BY.userInput.initialValue) && void 0 !== KY ? KY : "";
              return;
            case "color":
              var eY, GY, AY;
              if ((null === qY || void 0 === qY ? void 0 : qY.userInput) !== BY.userInput) vY[pY] = null !== (eY = null !== (GY = BY.userInput.initialValue) && void 0 !== GY ? GY : fY) && void 0 !== eY ? eY : "#000000";
              else vY[pY] = null !== (AY = null !== fY && void 0 !== fY ? fY : BY.userInput.initialValue) && void 0 !== AY ? AY : "#000000";
              return;
            case "player": {
              const YY = (0, ZY.l)(lY, HY, BY.userInput);
              return void(fY && YY.includes(fY) ? vY[pY] = fY : vY[pY] = YY.length > 0 ? YY[0] : null)
            }
          }
        };
      for (const VY in YY)
        for (const bY in YY[VY].items) {
          var BY;
          const lY = YY[VY].items[bY];
          qY(VY, bY, null === (BY = QY[VY]) || void 0 === BY ? void 0 : BY.items[bY], lY)
        }
      return vY
    }
    const jl = (0, uY.memo)((function(YY) {
      let {
        show: QY,
        LegacySidebar: bY
      } = YY;
      const {
        t: HY
      } = (0, OY.B)(), yY = (0, CY.h)("players", dl), pY = (0, CY.h)("players", gl), DY = (0, NY.b)(), [GY, AY] = (0, uY.useState)({
        shopInfo: {},
        userInputsPerItem: {},
        redDotInfo: Gl.fromShopInfo({}),
        currencyAmounts: {},
        selectedCategoryKey: null,
        onBoughtInfo: null,
        awaitingPurchase: !1
      }), LY = (0, uY.useRef)(""), rY = (0, uY.useRef)(null), iY = (0, uY.useRef)(0), WY = (0, uY.useRef)(void 0), tY = (0, uY.useRef)(null), nY = (0, uY.useRef)(GY), MY = (0, uY.useRef)(null), aY = (0, uY.useRef)(!1), XY = GY.redDotInfo.anyCategoryHasRedDots(), [TY, RY] = (0, uY.useState)(null), SY = (0, uY.useRef)(!1);
      let JY = !1,
        kY = 0,
        YQ = 0;
      if (GY.currencyAmounts) {
        for (const YY in GY.currencyAmounts) {
          var QQ;
          const QY = GY.currencyAmounts[YY];
          QY.hidden || (kY++, (null === (QQ = QY.subtext) || void 0 === QQ ? void 0 : QQ.length) > 0 && YQ++)
        }
        JY = kY + YQ > 4
      }(0, uY.useEffect)((() => {
        jY.n.Rp("showShopIconRedDot", XY, !0)
      }), [XY]), (0, uY.useEffect)((() => {
        fY.gameBridge.send("setShopOpen", QY), QY || (clearTimeout(WY.current), AY((YY => YY.awaitingPurchase ? {
          ...YY,
          awaitingPurchase: !1
        } : YY)))
      }), [QY]), (0, uY.useEffect)((() => () => {
        fY.gameBridge.send("setShopOpen", !1), clearTimeout(WY.current)
      }), []), (0, uY.useEffect)((() => {
        var YY;
        nY.current = GY, (0, sb.c)((null !== (YY = MY.current) && void 0 !== YY ? YY : GY).shopInfo, GY.currencyAmounts)
      }), [GY]), (0, uY.useEffect)((() => {
        if (null === TY) return;
        return (0, EY.b)("pointerdown", (YY => {
          const QY = YY.target;
          null !== QY && void 0 !== QY && QY.closest(".ShopItem") || RY(null)
        }))
      }), [TY]);
      const bQ = YY => {
          AY((QY => ({
            ...QY,
            ...YY
          })))
        },
        lQ = YY => {
          var QY;
          clearTimeout(null === (QY = GY.onBoughtInfo) || void 0 === QY ? void 0 : QY.timeout);
          const bY = setTimeout((() => {
            bQ({
              onBoughtInfo: null
            })
          }), sY.b);
          LY.current = YY, bQ({
            onBoughtInfo: {
              text: YY,
              timeout: bY,
              categoryKey: rY.current
            }
          })
        },
        HQ = YY => {
          const QY = Pl(YY, GY, !0);
          return (0 === Object.keys(QY.shopInfo).length || aY.current && !(0, Ub.x)(QY.shopInfo)) && qY.c.closePage(VY.n.SHOP), {
            ...QY,
            userInputsPerItem: rl(QY.shopInfo, GY.shopInfo, GY.userInputsPerItem, yY, pY)
          }
        },
        vQ = () => {
          var YY;
          return null !== (YY = MY.current) && void 0 !== YY ? YY : GY
        },
        qQ = YY => {
          const QY = vQ(),
            bY = Pl(YY, QY, !1);
          MY.current = bY, (0, sb.c)(bY.shopInfo, nY.current.currencyAmounts);
          const lY = bY.redDotInfo.anyCategoryHasRedDots();
          lY !== QY.redDotInfo.anyCategoryHasRedDots() && jY.n.Rp("showShopIconRedDot", lY, !0)
        },
        BQ = () => {
          const YY = MY.current;
          null !== YY && (MY.current = null, AY((QY => {
            const bY = rl(YY.shopInfo, QY.shopInfo, QY.userInputsPerItem, yY, pY);
            return {
              ...QY,
              ...YY,
              userInputsPerItem: bY
            }
          })))
        },
        VQ = (YY, QY, bY) => {
          const lY = GY.selectedCategoryKey,
            HY = Al(lY, YY),
            vY = null !== bY && void 0 !== bY ? bY : GY.userInputsPerItem[HY],
            qY = {
              categoryKey: lY,
              itemKey: YY,
              userInput: vY
            };
          if (rY.current = lY, QY.isRewardedAd) {
            if (Date.now() - iY.current < 5e3) return;
            (0, KY.jb)((() => {
              var bY, lY, vY;
              console.log("bought rewarded ad");
              const BY = MY.current,
                VY = (null !== BY && void 0 !== BY ? BY : nY.current).shopInfo,
                yY = qY.categoryKey ? null === (bY = VY[qY.categoryKey]) || void 0 === bY ? void 0 : bY.items[YY] : null;
              if (!yY || !yY.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (lY = QY.userInput) || void 0 === lY ? void 0 : lY.type) === (null === yY || void 0 === yY || null === (vY = yY.userInput) || void 0 === vY ? void 0 : vY.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: pY,
                userInputsPerItem: ZY
              } = nY.current, CY = fQ.current;
              qY.userInput = (null === BY ? ZY : rl(BY.shopInfo, pY, ZY, CY.playerIds, CY.localPlayerId))[HY], fY.gameBridge.send("buyShopItem", qY), QY.onBoughtMessage && lQ(QY.onBoughtMessage)
            })), iY.current = Date.now()
          } else {
            fY.gameBridge.send("buyShopItem", qY), bQ({
              awaitingPurchase: !0
            }), clearTimeout(WY.current), WY.current = setTimeout((() => {
              tY.current = null, bQ({
                awaitingPurchase: !1
              })
            }), 1e3);
            const YY = (0, ZY.e)(QY, vY);
            if (tY.current = null, !isNaN(YY) && (0, sY.j)(GY.currencyAmounts, QY.currency)) {
              0 !== YY && (tY.current = {
                currency: QY.currency,
                amountBefore: GY.currencyAmounts[QY.currency].amount
              });
              const bY = {
                ...GY.currencyAmounts
              };
              bY[QY.currency].amount -= YY, bQ({
                currencyAmounts: bY
              })
            }
            QY.onBoughtMessage && lQ(QY.onBoughtMessage)
          }
        },
        yQ = (YY, QY) => {
          if (null === QY || !YY.shopInfo[QY]) return YY;
          let bY = YY.redDotInfo;
          return bY.categoryHasRedDot(QY) && (bY.updateCategoryRedDot(QY, !1), bY = bY.shallowCopy()), {
            ...YY,
            selectedCategoryKey: QY,
            redDotInfo: bY
          }
        },
        ZQ = YY => {
          BQ(), AY((QY => yQ(QY, YY)))
        };
      (0, cY.e)(UY.j, (() => {
        BQ(), AY((YY => {
          const QY = (0, UY.l)((0, Ub.p)(YY.shopInfo), YY.selectedCategoryKey, (QY => (0, UY.i)(YY.shopInfo[QY].items)));
          return QY === YY.selectedCategoryKey ? YY : yQ(YY, QY)
        }))
      })), (0, cY.e)("showShopFromServer", (YY => {
        let {
          toggle: bY,
          aH: lY
        } = YY;
        const HY = 0 !== Object.keys(vQ().shopInfo).length;
        lY && ZQ(lY), !HY || bY && QY ? qY.c.closePage(VY.n.SHOP) : qY.c.openPage(VY.n.SHOP)
      })), (0, cY.e)(sY.n, (YY => {
        ZQ(YY), qY.c.openPage(VY.n.SHOP)
      })), (0, cY.e)("closeShopOnDamaged", (() => {
        QY && qY.c.close()
      })), (0, cY.e)("overShopInfo", (YY => {
        lQ(YY)
      })), (0, hY.h)("currencyAmounts", (YY => {
        var QY;
        const bY = tY.current;
        bY && (null === YY || void 0 === YY || null === (QY = YY[bY.currency]) || void 0 === QY ? void 0 : QY.amount) === bY.amountBefore ? bQ({
          currencyAmounts: YY
        }) : (tY.current = null, bQ({
          currencyAmounts: YY,
          awaitingPurchase: !1
        }))
      })), (0, hY.h)("shopInfo", (YY => {
        QY ? bQ({
          ...HQ(YY),
          awaitingPurchase: !1
        }) : qQ(YY)
      })), (0, uY.useLayoutEffect)((() => {
        QY && (aY.current = (0, Ub.x)(vQ().shopInfo), BQ())
      }), [QY]);
      const fQ = (0, uY.useRef)({
        playerIds: yY,
        localPlayerId: pY
      });
      (0, uY.useEffect)((() => {
        fQ.current.playerIds === yY && fQ.current.localPlayerId === pY || (fQ.current = {
          playerIds: yY,
          localPlayerId: pY
        }, QY ? AY((YY => {
          const QY = HQ(YY.shopInfo);
          return {
            ...YY,
            ...QY
          }
        })) : qQ(vQ().shopInfo))
      }), [yY, pY]);
      const CQ = GY.selectedCategoryKey,
        oQ = (0, SQ.d)(),
        FQ = (YY, QY) => (0, sY.f)(GY.currencyAmounts, YY, QY),
        xQ = (YY, QY) => {
          var bY, HY, qY;
          const VY = Al(CQ, YY),
            yY = GY.shopInfo[CQ].items[YY],
            pY = oQ ? yY : function(YY) {
              var QY, bY, lY, HY, vY;
              const qY = YY.ifHyperRankUnsold;
              if (!qY) return YY;
              return {
                ...YY,
                canBuy: null !== (QY = qY.canBuy) && void 0 !== QY ? QY : YY.canBuy,
                buyButtonText: null !== (bY = qY.buyButtonText) && void 0 !== bY ? bY : YY.buyButtonText,
                customTitle: null !== (lY = qY.customTitle) && void 0 !== lY ? lY : YY.customTitle,
                description: null !== (HY = qY.description) && void 0 !== HY ? HY : YY.description,
                hidden: null !== (vY = qY.hidden) && void 0 !== vY ? vY : YY.hidden
              }
            }(yY);
          if (pY.hidden) return null;
          const fY = GY.userInputsPerItem[VY],
            CY = (0, ZY.e)(pY, fY),
            KY = FQ(pY, CY),
            eY = pY.enchant,
            DY = eY ? (0, FY.vb)(null !== (bY = pY.customTitle) && void 0 !== bY ? bY : YY, {
              colour: FY.mb[eY.tier]
            }) : null !== (HY = pY.customTitle) && void 0 !== HY ? HY : YY,
            AY = QY => {
              const bY = null !== QY && void 0 !== QY ? QY : fY,
                lY = void 0 !== QY ? (0, ZY.e)(pY, QY) : CY;
              FQ(pY, lY) && null !== bY && VQ(YY, pY, QY);
              let HY = GY.redDotInfo;
              HY.itemHasRedDot(CQ, YY) && (HY.updateItemRedDot(CQ, YY, !1), HY = HY.shallowCopy()), bQ({
                redDotInfo: HY
              })
            };
          return pY.hyperRankOffer && !pY.userInput ? (0, mY.jsx)(zY.b, {
            title: DY,
            buttonText: pY.buyButtonText,
            onClick: () => {
              AY()
            }
          }, VY) : (0, mY.jsxs)(lY.c, {
            level: 3,
            size: "medium",
            interactive: !pY.userInput && KY,
            className: vY()("ShopItem", {
              ShopItemNoInput: !pY.userInput,
              ShopItemNoInputCanBuy: !pY.userInput && KY,
              ShopItemNoInputSelected: pY.isSelected,
              ShopItemEnchant: !!eY
            }),
            "data-pad-focusable": !pY.userInput || void 0,
            "data-pad-unavailable": !pY.userInput && !KY || void 0,
            "data-pad-repeat": null !== (qY = (0, UY.d)(pY)) && void 0 !== qY ? qY : void 0,
            "data-pad-repeat-wait": GY.awaitingPurchase || void 0,
            onClick: () => {
              if (eY && SY.current) {
                if (TY !== VY) return void RY(VY);
                RY(null)
              }
              pY.userInput || AY()
            },
            onPointerDown: YY => {
              eY && (SY.current = (0, xY.v)(YY))
            },
            onPointerEnter: YY => {
              eY && !(0, xY.v)(YY) && RY(VY)
            },
            onPointerLeave: YY => {
              eY && !(0, xY.v)(YY) && RY((YY => YY === VY ? null : YY))
            },
            style: {
              zIndex: Object.keys(GY.shopInfo[CQ].items).length - QY
            },
            children: [GY.redDotInfo.itemHasRedDot(CQ, YY) && (0, mY.jsx)(wY.c, {
              top: "-6px",
              right: "-6px"
            }), pY.badge && (0, mY.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, mY.jsx)("div", {
                className: vY()("ShopBadgeMain", pY.badge.type),
                children: (0, mY.jsx)(gY.b, {
                  text: pY.badge.text
                })
              })
            }), (0, mY.jsx)("div", {
              className: "ShopItemLeft",
              children: pY.image && (0, mY.jsx)(PY, {
                item: pY,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, mY.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, mY.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, mY.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, mY.jsx)(gY.b, {
                    text: DY
                  })
                }), (0, mY.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, mY.jsx)(gY.b, {
                    text: pY.description
                  })
                })]
              }), pY.userInput && (0, mY.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: YY => {
                  YY.stopPropagation()
                },
                children: [(0, mY.jsx)(hl, {
                  item: pY,
                  currInput: fY,
                  updateInput: QY => {
                    ((YY, QY, bY) => {
                      const lY = Al(YY, QY),
                        HY = {
                          ...GY.userInputsPerItem
                        };
                      HY[lY] = bY, bQ({
                        userInputsPerItem: HY
                      })
                    })(CQ, YY, QY)
                  },
                  onSubmit: YY => {
                    AY(YY)
                  }
                }), ("dropdown" !== pY.userInput.type || !pY.userInput.autoSubmit) && (0, mY.jsx)(BY.e, {
                  className: "ItemCostButton",
                  disabled: !KY && null !== fY,
                  onClick: () => {
                    AY()
                  },
                  children: (0, mY.jsx)(cl, {
                    item: pY,
                    cost: CY,
                    currencyAmounts: GY.currencyAmounts
                  })
                })]
              })]
            }), !pY.userInput && (0, mY.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, mY.jsx)(cl, {
                item: pY,
                cost: CY,
                currencyAmounts: GY.currencyAmounts
              })
            }), eY && TY === VY && (0, mY.jsxs)(lY.c, {
              level: 2,
              surface: "page",
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, mY.jsx)(gY.b, {
                text: DY
              }), (0, mY.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, mY.jsx)(gY.b, {
                  text: (0, oY.c)("", eY.enchantments, eY.enchantmentData)
                })
              })]
            })]
          }, VY)
        },
        KQ = function(YY) {
          for (const QY in YY)
            if (YY[QY].smp) return !0;
          return !1
        }(GY.shopInfo),
        eQ = pQ(GY.shopInfo, CQ),
        DQ = function(YY, QY) {
          var bY;
          return !!QY && !(null === (bY = YY[QY]) || void 0 === bY || !bY.loadout)
        }(GY.shopInfo, CQ),
        GQ = () => {
          (0, IY.g)({
            page: (0, IY.c)(),
            source: "shop"
          })
        },
        AQ = (0, Ub.x)(GY.shopInfo),
        LQ = AQ && QY,
        mQ = () => {
          var YY, bY;
          return (0, mY.jsxs)(mY.Fragment, {
            children: [(null === (YY = GY.shopInfo[CQ]) || void 0 === YY ? void 0 : YY.description) && (0, mY.jsx)(lY.c, {
              level: 2,
              surface: "raised",
              className: "ShopCategoryDescription",
              children: (0, mY.jsx)(gY.b, {
                text: GY.shopInfo[CQ].description
              })
            }), QY && (0, mY.jsx)("div", {
              className: "ShopItems",
              "data-pad-initial-area": !0,
              children: (0, sY.r)(null === (bY = GY.shopInfo[CQ]) || void 0 === bY ? void 0 : bY.items).map(((YY, QY) => xQ(YY, QY)))
            })]
          })
        },
        PQ = (0, mY.jsx)("div", {
          className: vY()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== GY.onBoughtInfo
          }),
          children: (0, mY.jsx)(gY.b, {
            text: LY.current
          })
        });
      return (0, mY.jsxs)(eY.e, {
        className: vY()("Menu ShopBody", {
          ShopBodyBedwars: LQ
        }),
        show: QY,
        children: [LQ && GY.shopInfo[CQ] && (0, mY.jsx)(Kl, {
          shopInfo: GY.shopInfo,
          selectedCategoryKey: CQ,
          selectCategory: ZQ,
          buy: VQ,
          canAfford: FQ,
          currencyAmounts: GY.currencyAmounts,
          awaitingPurchase: GY.awaitingPurchase,
          message: PQ,
          renderCategoryRows: mQ,
          manageLobby: DY ? GQ : null
        }), 0 !== Object.keys(GY.shopInfo).length && !AQ && (0, mY.jsxs)(mY.Fragment, {
          children: [(0, mY.jsxs)("div", {
            className: "MenuSideBar",
            children: [(() => {
              const YY = YY => bY ? YY : HY(YY),
                QY = {
                  items: ob(GY.shopInfo).map((QY => {
                    var bY;
                    return QY === Zb ? {
                      id: QY,
                      title: YY("loadoutShop:title"),
                      redDot: !1
                    } : {
                      id: QY,
                      title: YY(null !== (bY = GY.shopInfo[QY].customTitle) && void 0 !== bY ? bY : QY),
                      redDot: GY.redDotInfo.categoryHasRedDot(QY)
                    }
                  })),
                  link: DY ? {
                    faIcon: "users-gear",
                    title: YY("lobbyManageEntry:manageLobby"),
                    onClick: GQ
                  } : void 0,
                  selectedItemId: DQ ? Zb : CQ,
                  onClick: YY => {
                    YY !== Zb ? ZQ(YY) : DQ || ZQ(fb(GY.shopInfo)[0].categoryKey)
                  },
                  padStartsOnTab: (0, UY.e)(CQ)
                };
              return bY ? (0, mY.jsx)(bY, {
                ...QY
              }) : (0, mY.jsx)(dY.c, {
                ...QY
              })
            })(), (0, mY.jsx)("div", {
              className: "MenuSideBarFooter",
              children: GY.currencyAmounts && Object.keys(GY.currencyAmounts).map((YY => {
                const bY = GY.currencyAmounts[YY];
                return bY.hidden ? null : (0, mY.jsx)(el, {
                  currency: YY,
                  info: bY,
                  smaller: JY,
                  show: QY
                }, YY)
              }))
            })]
          }), (0, mY.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [KQ && (0, mY.jsx)(Vb, {
              show: QY,
              shopInfo: GY.shopInfo,
              selectedCategoryKey: CQ,
              buy: (YY, QY, bY) => {
                VQ(YY, QY, bY)
              },
              canAfford: FQ,
              message: GY.onBoughtInfo
            }), DQ && QY && (0, mY.jsxs)(mY.Fragment, {
              children: [PQ, (0, mY.jsx)(hb, {
                shopInfo: GY.shopInfo,
                selectedCategoryKey: CQ,
                selectCategory: ZQ,
                buy: VQ,
                canAfford: FQ,
                currencyAmounts: GY.currencyAmounts
              })]
            }), null === eQ && !DQ && (0, mY.jsxs)(mY.Fragment, {
              children: [PQ, (0, mY.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, mY.jsx)("div", {
                  className: "ShopItemsInner",
                  children: mQ()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function cl(YY) {
      let {
        item: QY,
        cost: bY,
        currencyAmounts: lY
      } = YY;
      const HY = !isNaN(bY) && 0 !== bY && (0, sY.j)(lY, QY.currency);
      let vY = null;
      return QY.buyButtonText ? vY = QY.buyButtonText : HY ? (vY = bY, QY.sell && (vY = -1 * bY), vY = vY.toString()) : 0 === bY ? vY = "Free" : QY.isRewardedAd && (vY = "Watch ad"), (0, DY.E)(vY) || " " === vY ? null : (0, mY.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [HY && (0, mY.jsx)("div", {
          style: {
            color: lY[QY.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, mY.jsx)(Lb, {
            iconName: lY[QY.currency].icon
          })
        }), (0, mY.jsx)("div", {
          className: "BuyItemCost",
          children: (0, mY.jsx)(gY.b, {
            text: vY
          })
        })]
      })
    }

    function hl(YY) {
      let {
        item: QY,
        currInput: bY,
        updateInput: lY,
        onSubmit: HY
      } = YY;
      const {
        t: vY
      } = (0, OY.B)(), qY = (0, uY.useRef)(null);
      if ((0, uY.useEffect)((() => {
          const YY = qY.current;
          YY && YY.value !== bY && document.activeElement !== YY && (YY.value = null !== bY && void 0 !== bY ? bY : "")
        }), [bY]), !QY.userInput) return null;
      let BY = QY.userInput;
      if (pY.featureFlags.sanitizeShopInput && "text" === QY.userInput.type && (BY = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === BY.type || "number" === BY.type) {
        var VY, fY;
        console.assert(void 0 !== bY, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(QY)}`);
        const YY = "text" === BY.type && BY.wordCharsOnly;
        return (0, mY.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, mY.jsx)(iY.b, {
            className: "ShopItemUserInputText",
            placeholderText: vY(BY.placeholderText),
            defaultValue: bY,
            domRef: qY,
            onValueChange: (QY, bY) => {
              !0 === YY && (QY = (0, tY.ab)(QY)), qY.current.value = QY, lY(QY)
            },
            onEnter: HY,
            type: BY.type
          }, (null !== (VY = BY.initialValue) && void 0 !== VY ? VY : "") + (null !== (fY = BY.placeholderText) && void 0 !== fY ? fY : ""))
        })
      }
      if ("dropdown" === BY.type) {
        console.assert(void 0 !== bY, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(QY)}`);
        const YY = BY.autoSubmit;
        return (0, mY.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, mY.jsx)(yY.d, {
            revealOnOpen: !0,
            options: BY.dropdownOptions.map((YY => (0, ZY.i)(YY))),
            value: bY,
            onChange: QY => {
              let {
                value: bY
              } = QY;
              lY(bY), YY && HY(bY)
            }
          })
        })
      }
      return "player" === BY.type ? (0, mY.jsx)(wl, {
        userInput: BY,
        currInput: bY,
        updateInput: lY
      }) : "color" === BY.type ? (0, mY.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, mY.jsx)("input", {
          type: "color",
          value: bY,
          onChange: YY => {
            lY(YY.target.value)
          }
        })
      }) : null
    }

    function wl(YY) {
      let {
        userInput: QY,
        currInput: bY,
        updateInput: lY
      } = YY;
      const HY = (0, CY.k)("players"),
        vY = (0, CY.k)("hiddenPlayerNames"),
        qY = (0, ZY.l)(HY.ids, HY.localId, QY);
      return (0, mY.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, mY.jsx)(yY.d, {
          revealOnOpen: !0,
          options: qY.map((YY => {
            const {
              name: QY
            } = HY.byId[YY];
            return {
              value: YY,
              label: null === QY ? "" : (0, WY.g)(QY, vY)
            }
          })),
          value: bY,
          onChange: YY => {
            let {
              value: QY
            } = YY;
            lY(QY)
          }
        })
      })
    }

    function dl(YY) {
      let {
        ids: QY
      } = YY;
      return QY
    }

    function gl(YY) {
      let {
        localId: QY
      } = YY;
      return QY
    }
  },
  38401: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => fY
    });
    var lY = bY(1587),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(1932),
      BY = bY(1929),
      VY = bY(2693),
      yY = bY(2503),
      pY = bY(1418);

    function ZY(YY) {
      return Array.isArray(YY) ? YY.map((YY => "object" === typeof YY && "style" in YY && YY.style ? {
        ...YY,
        style: {
          ...YY.style,
          colour: void 0,
          color: void 0
        }
      } : YY)) : YY
    }

    function fY(YY) {
      var QY, bY;
      let {
        title: HY,
        buttonText: fY,
        onClick: CY,
        analyticsClick: oY,
        touchPressOn: FY,
        compact: xY = !1
      } = YY;
      return (0, pY.jsxs)(lY.c, {
        level: 2,
        className: vY()("ShopHyperOffer", {
          Compact: xY
        }),
        "data-pad-focusable": !0,
        ...(0, qY.getAnalyticsClickAttributes)(oY),
        ...FY ? (0, BY.i)(CY, FY) : {
          onClick: CY
        },
        children: [(0, pY.jsx)(VY.d, {
          className: "ShopHyperOfferLogo"
        }), (0, pY.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, pY.jsx)(yY.b, {
            text: null !== (QY = ZY(HY)) && void 0 !== QY ? QY : ""
          })
        }), !xY && void 0 !== fY && (0, pY.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, pY.jsx)(yY.b, {
            text: null !== (bY = ZY(fY)) && void 0 !== bY ? bY : ""
          })
        })]
      })
    }
  },
  38123: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => KY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(6799),
      qY = bY(1517),
      BY = bY(1813),
      VY = bY(1900),
      yY = bY(1956),
      pY = bY(1776),
      ZY = bY(4314),
      fY = bY(1587),
      CY = bY(1418);
    const oY = {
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

    function FY(YY) {
      let {
        platform: QY
      } = YY;
      const bY = "youtube" === QY;
      return (0, CY.jsxs)("span", {
        className: HY()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: bY
        }),
        children: [bY && (0, CY.jsx)(ZY.e, {
          variant: "white"
        }), !bY && (0, CY.jsx)(BY.e, {
          name: oY[QY].icon,
          kit: "brands"
        })]
      })
    }

    function xY(YY) {
      let {
        platform: QY,
        link: bY,
        editable: lY,
        userContext: HY,
        onLinksUpdated: ZY
      } = YY;
      const {
        t: xY
      } = (0, qY.B)(), KY = oY[QY];
      if (!bY && !lY) return null;

      function eY() {
        var YY;
        if (!HY || !ZY) return;
        pY.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: KY.name
            }
          },
          prefixText: vY.u[QY],
          placeholderText: "playBloxd",
          initialValue: null !== (YY = null === bY || void 0 === bY ? void 0 : bY.handle) && void 0 !== YY ? YY : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: bY ? "general:remove" : void 0
        }).getResult().then((async YY => {
          if ("notificationTornDown" !== YY && null !== YY) try {
            "submit" === YY.type ? await yY.c.setSocialLink(HY, QY, YY.value) : await yY.c.clearSocialLink(HY, QY), ZY()
          } catch (bY) {
            console.error("Failed to update social link", bY), pY.NotificationProvider.showAlertPopup({
              title: bY.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (bY) {
        const YY = `@${bY.handle}`;
        return (0, CY.jsxs)(fY.c, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": KY.color
          },
          href: bY.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, CY.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, CY.jsx)(FY, {
              platform: QY
            }), (0, CY.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, CY.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: YY
              })
            })]
          }), lY && (0, CY.jsx)(fY.c, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, VY.fb)({
              stopPropagation: !0
            }),
            onClick: YY => {
              YY.stopPropagation(), YY.preventDefault(), eY()
            },
            children: (0, CY.jsx)(BY.e, {
              name: "pen-to-square"
            })
          }), !lY && (0, CY.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, CY.jsx)(BY.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, CY.jsxs)(fY.c, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": KY.color
        },
        ...(0, VY.fb)(),
        onClick: () => {
          eY()
        },
        children: [(0, CY.jsx)(FY, {
          platform: QY
        }), (0, CY.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, CY.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: KY.name
          }), (0, CY.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: xY("homePage:profileSocialLinkAdd")
          })]
        }), (0, CY.jsx)(fY.c, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, CY.jsx)(BY.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function KY(YY) {
      let {
        socialLinks: QY,
        editable: bY = !1,
        userContext: lY,
        onLinksUpdated: HY
      } = YY;
      if (!bY && 0 === QY.length) return null;
      const qY = new Map(QY.map((YY => [YY.platform, YY]))),
        BY = bY ? vY.q : QY.map((YY => YY.platform));
      return (0, CY.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, CY.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: BY.map((YY => (0, CY.jsx)(xY, {
            platform: YY,
            link: qY.get(YY),
            editable: bY,
            userContext: lY,
            onLinksUpdated: HY
          }, YY)))
        })
      })
    }
  },
  38097: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => OY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(2623),
      qY = bY(38105),
      BY = bY(64),
      VY = bY(4581),
      yY = bY(4576),
      pY = bY(700),
      ZY = bY(139),
      fY = bY(446),
      CY = bY(2814),
      oY = bY(4079),
      FY = bY(1440),
      xY = bY(2107),
      KY = bY(802),
      eY = bY(1561),
      DY = bY(4354),
      GY = bY(4641),
      AY = bY(38111),
      LY = bY(4564),
      mY = bY(4570);
    const PY = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function rY() {
      (0, CY.e)({
        titleKey: "payments:logInToManageSubscription"
      })
    }
    async function jY() {
      try {
        var YY;
        const {
          offering: QY
        } = await (0, mY.getBillingClient)().getOfferings((0, oY.n)(pY.g.id).placementId);
        return null !== (YY = null === QY || void 0 === QY ? void 0 : QY.packages.find(LY.isPricedPackage)) && void 0 !== YY ? YY : null
      } catch (QY) {
        return console.warn("Billing: loading the rank plan's price failed:", QY), null
      }
    }

    function cY(YY) {
      const {
        userContext: QY
      } = (0, FY.c)(), {
        superRankInfo: bY
      } = QY, lY = (0, vY.usePurchasesAllowed)(), HY = (0, fY.Hc)(bY), CY = YY && lY && (HY || QY.ranksMayChange), [oY, LY] = (0, BY.useState)(null), [cY, hY] = (0, BY.useState)(!1), [wY, dY] = (0, BY.useState)(!1), [gY, zY] = (0, BY.useState)(null);
      (0, BY.useEffect)((() => {
        if (!CY) return;
        let YY = !1;
        const bY = () => {
          Promise.all([(0, mY.getBillingClient)().getSubscriptions(), jY()]).then((bY => {
            let [lY, HY] = bY;
            YY || (LY({
              for: QY,
              answer: lY,
              pkg: HY
            }), hY(!1))
          }), (QY => {
            console.error("Billing: loading the player's subscriptions failed:", QY), YY || hY(!0)
          }))
        };
        bY();
        const lY = xY.b.addRefetchListener("billing", bY);
        return () => {
          YY = !0, lY()
        }
      }), [CY, QY]);
      const iY = CY && HY && null !== oY && oY.for === QY ? function(YY, QY, bY, lY) {
        var HY;
        const {
          customerInfo: BY,
          actions: VY
        } = YY, fY = pY.o[(0, pY.j)(pY.o, QY)], CY = void 0 === fY ? void 0 : (0, ZY.e)(BY.entitlements, fY.entitlementId), oY = (0, AY.b)(BY, QY, lY);
        if (void 0 === CY || null === oY) return null;
        const FY = Object.entries(BY.subscriptions).find((YY => {
          let [, QY] = YY;
          return QY.productId === CY.productId && QY.store === CY.store && !(0, yY.i)(QY.status)
        }));
        if (void 0 === FY) return null;
        const [xY, KY] = FY, eY = (0, vY.getBillingStore)(), DY = (null === bY || void 0 === bY ? void 0 : bY.productId) === KY.productId && KY.store === eY;
        return {
          key: xY,
          tierId: QY,
          info: KY,
          actions: null !== (HY = (0, ZY.e)(VY, xY)) && void 0 !== HY ? HY : PY,
          date: oY,
          pkg: DY ? bY : null,
          storePage: (0, qY.g)(KY, eY)
        }
      }(oY.answer, bY.tier, oY.pkg, Date.now()) : null;

      function uY() {
        return !(0, vY.sessionActsForAccount)(QY) && (rY(), !0)
      }

      function OY(YY) {
        YY instanceof VY.c && "loginRequired" === YY.code ? rY() : zY(function(YY) {
          return YY instanceof VY.c && "storeUnavailable" === YY.code ? (console.warn("Billing: the store didn't take a subscription change:", YY), "store:subscriptionStoreUnavailable") : YY instanceof VY.c && "subscriptionActionUnavailable" === YY.code ? (console.warn("Billing: a subscription action billing no longer offers:", YY), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", YY), "store:subscriptionChangeFailed")
        }(YY))
      }
      return {
        subscription: iY,
        loadFailed: CY && HY && cY,
        busy: wY,
        errorKey: gY,
        change: async function(YY, bY) {
          if (null === iY || wY || uY()) return;
          if (void 0 !== bY && !await bY()) return;
          dY(!0), zY(null);
          const lY = (0, mY.getBillingClient)();
          try {
            const bY = await ("cancel" === YY ? lY.cancelSubscription(iY.key) : lY.resumeSubscription(iY.key));
            LY({
              for: QY,
              answer: bY,
              pkg: iY.pkg
            }), (0, GY.f)()
          } catch (HY) {
            OY(HY)
          } finally {
            dY(!1)
          }
        },
        openManagePage: async function() {
          if (null === iY || wY || uY()) return;
          const YY = (0, KY.isDiscordClient)() ? null : window.open("", "_blank");
          dY(!0), zY(null);
          try {
            const QY = await (0, mY.getBillingClient)().subscriptionManagementUrl(iY.key, eY.g.get().getCurrentLanguageCode());
            null === YY ? await (0, DY.i)(QY) : (YY.opener = null, YY.location.href = QY)
          } catch (QY) {
            null === YY || void 0 === YY || YY.close(), OY(QY)
          } finally {
            dY(!1)
          }
        }
      }
    }
    var hY = bY(1517),
      wY = bY(1776),
      dY = bY(4815),
      gY = bY(1813),
      zY = bY(1900),
      iY = bY(1418);

    function uY(YY, QY) {
      return new Date(YY).toLocaleDateString(QY, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function OY(YY) {
      var QY;
      let {
        showing: bY = !0,
        className: lY
      } = YY;
      const {
        t: BY,
        selectedLanguage: VY
      } = (0, hY.B)(), {
        subscription: yY,
        loadFailed: pY,
        busy: ZY,
        errorKey: fY,
        change: CY,
        openManagePage: FY
      } = cY(bY);
      if (pY) return (0, iY.jsx)("div", {
        className: HY()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", lY),
        children: BY("store:subscriptionLoadFailed")
      });
      if (null === yY) return null;
      const {
        date: xY,
        info: KY,
        actions: eY,
        pkg: GY,
        storePage: AY
      } = yY, LY = xY.renews ? "store:renewsOn" : "store:endsOn", mY = uY(xY.at, (0, hY.p)(VY.code, LY)), PY = BY((0, oY.n)(yY.tierId).nameKey), rY = null !== KY.billingIssueDetectedAt, jY = null === AY ? null : BY("store:manageInStore", {
        store: qY.k[AY.store]
      }), OY = null !== (QY = null === AY || void 0 === AY ? void 0 : AY.url) && void 0 !== QY ? QY : null;
      return (0, iY.jsxs)("div", {
        className: HY()("RankSubscriptionManage", lY),
        children: [(0, iY.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [BY(LY, {
            date: mY
          }), xY.renews && null !== GY && (0, vY.subscriptionsSold)() && (0, iY.jsxs)(iY.Fragment, {
            children: [" \xb7 ", BY("store:pricePerMonth", {
              price: (0, dY.g)(GY)
            })]
          })]
        }), rY && (0, iY.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, iY.jsx)(gY.e, {
            name: "triangle-exclamation"
          }), " ", BY("store:paymentFailing", {
            rank: PY
          })]
        }), null !== jY && null === OY && (0, iY.jsx)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: jY
        }), (0, iY.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [null !== OY && (0, iY.jsx)(zY.g, {
            onClick: () => {
              (0, DY.i)(OY).catch((() => {}))
            },
            children: jY
          }), eY.manage && (0, iY.jsx)(zY.g, {
            disabled: ZY,
            onClick: () => {
              FY()
            },
            children: BY(rY ? "store:updatePayment" : "payments:manageSubscription")
          }), eY.resume && (0, iY.jsx)(zY.e, {
            loading: ZY,
            onClick: () => {
              CY("resume")
            },
            children: BY("store:resumeSubscription")
          }), eY.cancel && (0, iY.jsx)(zY.R, {
            loading: ZY,
            onClick: () => {
              CY("cancel", (() => async function(YY, QY, bY) {
                const lY = Date.now() >= YY.info.currentPeriodEnd;
                return !0 === await wY.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: lY ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: QY
                    },
                    subtitle: {
                      rank: QY,
                      date: bY
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              }(yY, PY, uY(KY.currentPeriodEnd, (0, hY.p)(VY.code, "store:cancelKeepsUntil")))))
            },
            children: BY("store:cancelSubscription")
          })]
        }), null !== fY && (0, iY.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: BY(fY)
        })]
      })
    }
  },
  38086: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => eY
    });
    var lY = bY(64),
      HY = bY(1544),
      vY = bY(700),
      qY = bY(720),
      BY = bY(4544),
      VY = bY(1517),
      yY = bY(1776),
      pY = bY(4492),
      ZY = bY(1447),
      fY = bY(1900),
      CY = bY(4887),
      oY = bY(1418);

    function FY(YY) {
      let {
        preview: QY
      } = YY;
      const {
        t: bY
      } = (0, VY.B)(), lY = (0, CY.i)(QY, "store:retiredRankRefundText"), qY = QY.premiumCurrency.toLocaleString();
      return (0, oY.jsx)(oY.Fragment, {
        children: bY("store:retiredRankRefundText", {
          time: lY,
          amount: qY,
          superFriendLimit: (0, HY.d)([vY.r.rank]),
          friendLimit: (0, HY.d)([])
        })
      })
    }

    function xY(YY, QY) {
      yY.NotificationProvider.showAlertPopup({
        title: YY,
        textOpts: QY,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function KY(YY, QY, bY) {
      const lY = QY instanceof qY.d ? QY.errorMessageForUser : null;
      null === lY && console.error(`Retired rank refund: ${YY} failed:`, QY), xY(null !== lY && void 0 !== lY ? lY : bY)
    }

    function eY(YY) {
      let {
        className: QY
      } = YY;
      const {
        t: bY
      } = (0, VY.B)(), [HY, vY] = (0, lY.useState)(!1);
      return (0, oY.jsx)(fY.g, {
        className: QY,
        loading: HY,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          vY(!0), async function() {
            let YY;
            try {
              YY = await (0, BY.k)()
            } catch (QY) {
              return void KY("loading the preview", QY, "store:rankCheckFailed")
            }
            if (!0 === await yY.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, oY.jsx)(FY, {
                  preview: YY
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const YY = await (0, BY.n)();
              (await ZY.userContextManager.getCurrentUserContext()).setRanks(YY.ranks), pY.premiumCurrencyWalletStore.refresh(), xY("store:retiredRankRefunded", {
                title: {
                  amount: YY.premiumCurrency.toLocaleString()
                }
              })
            } catch (QY) {
              KY("refunding", QY, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            vY(!1)
          }))
        },
        children: bY("store:retiredRankRefund")
      })
    }
  },
  38484: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => XY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(64),
      qY = bY(4815),
      BY = bY(2001),
      VY = bY(4980),
      yY = bY(38488),
      pY = bY(1996),
      ZY = bY(4084),
      fY = bY(1517),
      CY = bY(1926),
      oY = bY(4904),
      FY = bY(2989),
      xY = bY(4688),
      KY = bY(1813),
      eY = bY(1968),
      DY = bY(1587),
      GY = bY(38474),
      AY = bY(1921),
      LY = bY(3067),
      mY = bY(2004),
      PY = bY(38514),
      rY = bY(4710),
      jY = bY(38506),
      cY = bY(1418);

    function hY(YY) {
      let {
        character: QY,
        drawn: bY,
        onDrawn: lY
      } = YY;
      const qY = (0, vY.useRef)(null);
      if ((0, vY.useContext)(jY.d)) return null;
      const BY = (0, PY.c)(QY);
      return (0, cY.jsx)("div", {
        className: HY()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: bY
        }),
        children: (0, cY.jsx)(vY.Suspense, {
          fallback: null,
          children: (0, cY.jsx)(rY.e, {
            ref: qY,
            framing: "store",
            turntableFromYaw: bY ? BY.yaw : null,
            onReady: () => {
              var YY, bY;
              null === (YY = qY.current) || void 0 === YY || YY.setOrbit(BY), null === (bY = qY.current) || void 0 === bY || bY.setAllCosmetics(mY.e[QY].cosmetics)
            },
            onDrawn: lY
          })
        })
      })
    }
    var wY = bY(4787),
      dY = bY(4790),
      gY = bY(4795),
      zY = bY(4929);
    const iY = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      uY = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function OY(YY) {
      var QY;
      let {
        tile: bY,
        seasonPass: lY,
        canGoLive: qY,
        live: yY,
        busy: FY,
        highlight: mY,
        onLiveStart: PY,
        onLiveEnd: rY,
        onOpen: jY,
        onAct: zY,
        onNeedRecipient: OY
      } = YY;
      const {
        t: WY
      } = (0, fY.B)(), {
        pack: tY,
        state: EY
      } = bY, UY = BY.c[tY], NY = (0, BY.f)(tY), IY = (0, LY.n)(tY), sY = xY.g[IY], nY = uY.has(IY), {
        tier: MY
      } = UY, aY = (0, gY.f)(tY), XY = "legendary" === MY || "mythic" === MY || "ultra" === MY, TY = (0, vY.useRef)(null);
      (0, AY.d)(TY, "epic" === MY || XY || nY);
      const [RY, SY] = (0, vY.useState)(!1);
      return !yY && RY && SY(!1), (0, cY.jsxs)(DY.c, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        ref: TY,
        className: HY()("StoreCharacterCard", iY[MY], {
          StoreCharacterCardOwned: "owned" === EY || "recipientOwns" === EY,
          StoreCharacterCardGift: (0, VY.l)(EY),
          StoreCharacterCardItem: void 0 === NY
        }),
        onPointerMove: YY => {
          "mouse" !== YY.pointerType || 0 === YY.movementX && 0 === YY.movementY || !qY || yY || void 0 === NY || PY()
        },
        onPointerLeave: rY,
        children: [(0, cY.jsx)("div", {
          className: "StoreCharacterBackdrop",
          children: sY && (0, cY.jsx)(sY, {
            simple: !0
          })
        }), XY && (0, cY.jsx)("div", {
          className: "StoreCharacterRays"
        }), (0, cY.jsxs)(eY.LinkPreserveSearch, {
          className: "StoreCharacterLink",
          to: (0, pY.h)({
            kind: "pack",
            pack: tY
          }, Date.now()),
          "data-store-item": tY,
          onClick: YY => {
            (0, CY.d)(YY) && (YY.preventDefault(), jY())
          },
          children: [(0, cY.jsxs)("div", {
            className: "StoreCharacterStage",
            children: [(0, cY.jsx)("div", {
              className: "StoreCharacterHalo"
            }), (0, cY.jsx)("div", {
              className: HY()("StoreCharacterFigure", {
                StoreCharacterFigureCovered: RY
              }),
              style: {
                backgroundImage: `url(${(0,LY.s)(tY)})`
              }
            }), yY && void 0 !== NY && (0, cY.jsx)(hY, {
              character: NY,
              drawn: RY,
              onDrawn: () => {
                SY(!0)
              }
            })]
          }), (0, cY.jsx)("div", {
            className: "StoreCharacterName",
            children: null !== (QY = UY.displayName) && void 0 !== QY ? QY : tY
          }), (0, cY.jsxs)("div", {
            className: "StoreCharacterTierLine",
            children: [(0, cY.jsx)(wY.b, {
              tier: MY
            }), aY && (0, cY.jsxs)("span", {
              className: "StoreTierLabel StoreCharacterAnimated",
              children: [(0, cY.jsx)(KY.e, {
                name: "film"
              }), WY("packPerks:badgeAnimated")]
            }), null !== lY && (0, oY.J)(lY, tY) && (0, cY.jsx)("span", {
              className: "StoreTierLabel StoreCharacterInSeasonPass",
              children: WY("store:inBlockPass", {
                emoji: lY.emoji
              })
            })]
          })]
        }), (0, cY.jsx)("div", {
          className: "StoreCharacterScrim"
        }), nY && (0, cY.jsx)("span", {
          className: "StoreCharacterNew",
          children: (0, cY.jsx)(GY.d, {})
        }), (0, cY.jsx)(dY.d, {
          pack: tY,
          iconOnly: !0,
          className: HY()({
            PackAnimatedBadgeBelowOwned: "owned" === EY
          })
        }), "owned" === EY && (0, cY.jsx)("span", {
          className: "StoreCharacterOwned",
          title: WY("general:owned"),
          "aria-label": WY("general:owned"),
          children: (0, cY.jsx)(KY.e, {
            name: "check"
          })
        }), (0, cY.jsx)("div", {
          className: "StoreCharacterPlate",
          children: (0, cY.jsx)(VY.i, {
            state: EY,
            item: tY,
            price: (0, ZY.e)(tY),
            busy: FY,
            highlight: mY,
            onAct: zY,
            onNeedRecipient: OY
          })
        })]
      })
    }

    function WY(YY) {
      let {
        tiles: QY,
        busy: bY,
        highlightItem: lY,
        onOpen: HY,
        onAct: qY,
        onNeedRecipient: BY,
        livePack: VY,
        setLivePack: yY
      } = YY;
      const [pY] = (0, vY.useState)(FY.k), ZY = (0, zY.d)();
      return (0, cY.jsx)("div", {
        className: "StoreCharacterGrid",
        children: QY.map((YY => (0, cY.jsx)(OY, {
          tile: YY,
          seasonPass: ZY,
          canGoLive: !pY,
          live: VY === YY.pack,
          busy: bY,
          highlight: lY === YY.pack,
          onLiveStart: () => {
            yY(YY.pack)
          },
          onLiveEnd: () => {
            yY((QY => QY === YY.pack ? null : QY))
          },
          onOpen: () => {
            HY(YY.pack)
          },
          onAct: () => {
            qY(YY.pack)
          },
          onNeedRecipient: BY
        }, YY.pack)))
      })
    }
    const tY = ["infernalCharacter", "wildSpiritsShark", "wildSpiritsWolfKnight"],
      EY = [
        ["edgarCharacter", "bubblesCharacter", "yetiCharacter", "camillaCharacter"],
        ["astroVex", "astroNova", "astroRex", "astroZara"],
        ["wildSpiritsKitsune", "wildSpiritsBear"],
        ["winter2026Snowman", "winter2026Jolly"],
        ["y2kRoy", "y2kTilly", "y2kEla", "y2kAlice"],
        ["springDaisy", "springHarry", "springGnome", "springPoppy"],
        ["snorklesonCharacter", "robinCharacter", "sableCharacter", "ronCharacter"]
      ].flat();
    var UY = bY(978);
    const NY = new URLSearchParams(window.location.search).has("storeFeatured"),
      IY = NY || "featured" === UY.b.store_featured_v1;
    var sY = bY(4079),
      nY = bY(38533);

    function MY(YY) {
      let {
        title: QY
      } = YY;
      return (0, cY.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, cY.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: QY
        })
      })
    }

    function aY(YY) {
      let {
        mountAtOnce: QY,
        children: bY
      } = YY;
      const lY = (0, vY.useRef)(null),
        [HY, qY] = (0, vY.useState)(QY),
        BY = (0, nY.c)();
      return (0, vY.useLayoutEffect)((() => {
        const YY = lY.current;
        YY && YY.getBoundingClientRect().top < YY.parentElement.getBoundingClientRect().bottom && qY(!0)
      }), []), HY || BY ? (0, cY.jsx)(cY.Fragment, {
        children: bY
      }) : (0, cY.jsx)("div", {
        ref: lY
      })
    }

    function XY(YY) {
      const [QY, bY] = (0, vY.useState)(null), [lY, HY] = (0, vY.useState)(YY.hidden);
      return lY !== YY.hidden && (HY(YY.hidden), YY.hidden || bY(null)), (0, cY.jsx)(jY.d.Provider, {
        value: YY.hidden,
        children: (0, cY.jsx)(TY, {
          ...YY,
          livePack: QY,
          setLivePack: bY
        })
      })
    }
    const TY = (0, vY.memo)(RY, ((YY, QY) => QY.hidden));

    function RY(YY) {
      let {
        layout: QY,
        livePack: bY,
        setLivePack: lY,
        mountAtOnce: pY,
        bundleGift: ZY,
        superRankTotalDays: CY,
        busy: oY,
        highlightItem: FY,
        onOpen: xY,
        onAct: KY,
        onNeedRecipient: eY,
        dailyDropTile: DY,
        dealBanner: GY,
        rankWearer: AY,
        portrait: LY
      } = YY;
      const {
        t: mY
      } = (0, fY.B)(), PY = QY.packs.filter((YY => void 0 === (0, BY.f)(YY.pack) && !(0, BY.i)(YY.pack))), rY = QY.packs.filter((YY => void 0 !== (0, BY.f)(YY.pack))), jY = QY.packs.filter((YY => (0, BY.i)(YY.pack))), {
        featured: hY,
        rest: wY
      } = IY ? function(YY, QY) {
        const bY = new Map(YY.map((YY => [YY.pack, YY]))),
          lY = YY => YY.flatMap((YY => {
            const QY = bY.get(YY);
            return QY ? [QY] : []
          })),
          HY = lY(tY),
          vY = QY ? HY.slice(0, HY.length - HY.length % 2) : HY,
          qY = new Set([...tY, ...EY]),
          BY = YY.filter((YY => !qY.has(YY.pack)));
        return {
          featured: vY,
          rest: [...HY.slice(vY.length), ...lY(EY), ...BY]
        }
      }(rY, LY) : {
        featured: [],
        rest: rY
      }, dY = hY.length > 0, gY = dY && null !== QY.superRank && "hyper" === (0, sY.u)(Date.now()).look;
      (0, vY.useEffect)((() => {
        !NY && (0, UY.n)("store_featured_v1") && (0, UY.r)("store_featured_v1")
      }), []);
      const zY = null === bY,
        iY = null !== QY.superRank && (0, cY.jsx)(yY.d, {
          state: QY.superRank.state,
          urgent: QY.superRank.urgent,
          daysLeft: QY.superRankDaysLeft,
          totalDays: CY,
          recipientHasSuperRank: QY.recipientHasSuperRank,
          wearer: AY,
          live: zY,
          portrait: LY,
          half: gY,
          busy: oY,
          highlight: "superRank" === FY,
          onOpen: () => {
            xY("superRank")
          },
          onAct: () => {
            KY("superRank")
          },
          onNeedRecipient: eY
        });
      return (0, cY.jsxs)(cY.Fragment, {
        children: [(0, cY.jsx)(qY.c, {
          className: "StoreSuperGems",
          gift: ZY,
          highlightSku: FY,
          leadingTile: DY,
          afterLeadingTile: GY
        }), iY && !gY && (0, cY.jsxs)(cY.Fragment, {
          children: [(0, cY.jsx)(MY, {
            title: mY("store:rank")
          }), iY]
        }), dY && (0, cY.jsxs)(cY.Fragment, {
          children: [(0, cY.jsx)(MY, {
            title: mY("store:featured")
          }), (0, cY.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, cY.jsxs)("div", {
              className: HY()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: gY
              }),
              style: {
                "--featuredCount": hY.length
              },
              children: [gY && iY, (0, cY.jsx)(WY, {
                tiles: hY,
                busy: oY,
                highlightItem: FY,
                onOpen: xY,
                onAct: KY,
                onNeedRecipient: eY,
                livePack: bY,
                setLivePack: lY
              })]
            })
          })]
        }), (0, cY.jsxs)(aY, {
          mountAtOnce: pY,
          children: [PY.length > 0 && (0, cY.jsxs)(cY.Fragment, {
            children: [(0, cY.jsx)(MY, {
              title: mY("store:bundles")
            }), (0, cY.jsx)("div", {
              className: "StorePackGrid",
              children: PY.map((YY => (0, cY.jsx)(VY.c, {
                pack: YY.pack,
                state: YY.state,
                busy: oY,
                onOpen: () => {
                  xY(YY.pack)
                },
                onAct: () => {
                  KY(YY.pack)
                },
                onNeedRecipient: eY
              }, YY.pack)))
            })]
          }), (0, cY.jsxs)(aY, {
            mountAtOnce: pY,
            children: [(0, cY.jsx)(MY, {
              title: mY("store:characters")
            }), (0, cY.jsx)(WY, {
              tiles: wY,
              busy: oY,
              highlightItem: FY,
              onOpen: xY,
              onAct: KY,
              onNeedRecipient: eY,
              livePack: bY,
              setLivePack: lY
            }), jY.length > 0 && (0, cY.jsxs)(cY.Fragment, {
              children: [(0, cY.jsx)(MY, {
                title: mY("store:premiumItems")
              }), (0, cY.jsx)(WY, {
                tiles: jY,
                busy: oY,
                highlightItem: FY,
                onOpen: xY,
                onAct: KY,
                onNeedRecipient: eY,
                livePack: bY,
                setLivePack: lY
              })]
            })]
          })]
        })]
      })
    }
  },
  38488: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => rY,
      g: () => mY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(1544),
      BY = bY(2007),
      VY = bY(1517),
      yY = bY(1813),
      pY = bY(1587),
      ZY = bY(38113),
      fY = bY(2623),
      CY = bY(38494),
      oY = bY(4980),
      FY = bY(4079),
      xY = bY(2651),
      KY = bY(5379),
      eY = bY(4955),
      DY = bY(5030),
      GY = bY(38506),
      AY = bY(1418);

    function LY() {
      const {
        t: YY
      } = (0, VY.B)();
      return (0, AY.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, AY.jsxs)("li", {
          children: [(0, AY.jsx)(yY.e, {
            name: "check"
          }), (0, AY.jsx)(oY.e, {
            text: YY("store:colourfulNames")
          })]
        }), (0, AY.jsxs)("li", {
          children: [(0, AY.jsx)(yY.e, {
            name: "check"
          }), YY("store:perkCapes")]
        }), (0, AY.jsxs)("li", {
          children: [(0, AY.jsx)(yY.e, {
            name: "check"
          }), YY("store:perkNoAdverts")]
        }), (0, AY.jsxs)("li", {
          children: [(0, AY.jsx)(yY.e, {
            name: "check"
          }), YY("store:perkFriends", {
            count: (0, qY.d)(["super"])
          })]
        })]
      })
    }

    function mY(YY, QY) {
      return 1 === QY ? YY("store:oneDayLeft") : YY("store:daysLeft", {
        days: QY
      })
    }

    function PY(YY) {
      let {
        daysLeft: QY,
        totalDays: bY,
        urgent: lY
      } = YY;
      const {
        t: HY
      } = (0, VY.B)(), qY = bY > 0 ? Math.min(1, Math.max(.03, QY / bY)) : 1;
      return (0, AY.jsxs)("div", {
        className: vY()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: lY
        }),
        children: [(0, AY.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: mY(HY, QY)
        }), (0, AY.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, AY.jsx)("i", {
            style: {
              width: 100 * qY + "%"
            }
          })
        })]
      })
    }

    function rY(YY) {
      var QY;
      let {
        state: bY,
        urgent: HY,
        daysLeft: qY,
        totalDays: yY,
        recipientHasSuperRank: mY,
        busy: rY,
        highlight: jY,
        onOpen: cY,
        onAct: hY,
        onNeedRecipient: wY,
        wearer: dY,
        live: gY,
        portrait: zY,
        half: iY = !1
      } = YY;
      const {
        t: uY
      } = (0, VY.B)(), OY = Date.now(), WY = (0, FY.u)(OY), tY = "hyper" === WY.look, EY = tY ? void 0 : CY.i, UY = (0, oY.l)(bY), NY = (0, FY.v)(OY), {
        days: IY
      } = NY.product, sY = uY("store:recipientHasSuperRank", {
        giftDays: IY
      }), nY = null === (QY = (0, ZY.e)("subscribed" === bY)) || void 0 === QY ? void 0 : QY.text, MY = tY && !UY && "subscribed" !== bY && "pending" !== bY && (0, fY.subscriptionsSold)(), [aY, XY] = (0, lY.useState)(!0), TY = (0, lY.useContext)(GY.d);
      return (0, AY.jsxs)(pY.c, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        className: vY()("StoreTile StoreSuperRankTile", {
          StoreTileGift: UY,
          StoreSuperRankTileUrgent: "recharge" === bY && HY,
          StoreSuperRankTileWithChip: mY,
          StoreSuperRankTileGiftReady: "gift" === bY,
          StoreHyperRankTile: tY,
          StoreHyperRankTileHalf: iY
        }),
        ...(0, oY.j)(uY(WY.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: EY,
        onFocus: EY,
        onClick: cY,
        children: [tY && (0, AY.jsx)(KY.b, {
          className: "StoreHyperRankTileStage",
          wearer: dY,
          active: gY && !TY,
          turnable: !0
        }), !tY && (0, AY.jsx)("div", {
          className: "StoreSuperRankArt",
          style: {
            backgroundImage: `url(${WY.artUrl})`
          }
        }), UY && (0, AY.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, AY.jsxs)("div", {
          className: "StoreTileContent",
          children: [mY && (0, AY.jsx)("span", {
            className: "StoreChip StoreChipGift",
            title: sY,
            children: sY
          }), (0, AY.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, AY.jsx)(FY.g, {
              tierId: (0, xY.j)(OY).id
            })
          }), UY && (0, AY.jsx)("div", {
            className: "StoreTilePitch",
            children: uY("store:giftPitch", {
              days: IY
            })
          }), "recharge" === bY && (0, AY.jsx)(PY, {
            daysLeft: qY,
            totalDays: yY,
            urgent: HY
          }), nY && (0, AY.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, AY.jsx)("span", {
              className: "StoreSuperRankDaysLeft",
              children: nY
            })
          }), tY && (0, AY.jsx)(eY.e, {
            portrait: zY,
            summary: iY
          }), !tY && (0, AY.jsx)(LY, {}), (0, AY.jsxs)("div", {
            className: "StoreTileActions",
            children: [MY && (0, AY.jsx)(DY.d, {
              onOfferedChange: XY
            }), (0, BY.h)(NY.product.tierId, OY) && (0, AY.jsx)(oY.i, {
              state: bY,
              item: "superRank",
              price: NY.price,
              busy: rY,
              highlight: jY,
              quiet: MY && aY,
              onAct: hY,
              onNeedRecipient: wY
            }), "needsRecipient" === bY && (0, AY.jsx)("span", {
              className: "StoreTileNote StoreTileNoteGift",
              children: uY("store:pickRecipientFirst")
            }), "recharge" === bY && HY && (0, AY.jsx)("span", {
              className: "StoreTileNote StoreSuperRankEnding",
              children: 1 === qY ? uY("store:endsInOneDay") : uY("store:endsInDays", {
                days: qY
              })
            })]
          })]
        })]
      })
    }
  },
  38538: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => AY
    });
    var lY = bY(64),
      HY = bY(700),
      vY = bY(2007),
      qY = bY(1517),
      BY = bY(4354),
      VY = bY(1900),
      yY = bY(3172),
      pY = bY(4980),
      ZY = bY(38488),
      fY = bY(38494),
      CY = bY(38113),
      oY = bY(2623),
      FY = bY(5030),
      xY = bY(38097),
      KY = bY(4079),
      eY = bY(2651),
      DY = bY(1418);

    function GY(YY) {
      let {
        giftName: QY,
        onChooseRecipient: bY
      } = YY;
      const {
        t: lY
      } = (0, qY.B)();
      return QY ? (0, DY.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: lY("store:giftFor", {
          name: QY
        }),
        children: [yY.c, " ", lY("store:giftFor", {
          name: QY
        })]
      }) : (0, DY.jsxs)("div", {
        ...(0, VY.fb)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: bY,
        children: [yY.c, " ", lY("store:chooseRecipient")]
      })
    }

    function AY(YY) {
      return (0, eY.e)(Date.now()) ? (0, DY.jsx)(mY, {
        ...YY
      }) : (0, DY.jsx)(LY, {
        ...YY
      })
    }

    function LY(YY) {
      let {
        state: QY,
        wearer: bY,
        mode: lY,
        giftName: vY,
        busy: VY,
        highlight: yY,
        purchaseError: ZY,
        onBack: oY,
        onChooseRecipient: FY,
        onAct: xY
      } = YY;
      const {
        t: eY
      } = (0, qY.B)(), AY = (0, CY.e)("gift" !== lY);
      return (0, DY.jsx)(fY.e, {
        tierId: HY.r.id,
        wearer: bY,
        onBack: oY,
        recipient: "gift" === lY && (0, DY.jsx)(GY, {
          giftName: vY,
          onChooseRecipient: FY
        }),
        cta: (0, DY.jsx)(pY.i, {
          state: QY,
          item: "superRank",
          price: (0, KY.v)(Date.now()).price,
          busy: VY,
          highlight: yY,
          onAct: xY,
          onNeedRecipient: FY
        }),
        afterCta: (0, DY.jsxs)(DY.Fragment, {
          children: [AY && (0, DY.jsx)("span", {
            className: "StoreTileNote",
            children: AY.text
          }), (null === AY || void 0 === AY ? void 0 : AY.manageUrl) && (0, DY.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: AY.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: YY => {
              (0, BY.h)(YY, AY.manageUrl)
            },
            children: eY("payments:manageSubscription")
          }), ZY && (0, DY.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: eY(ZY)
          })]
        })
      })
    }

    function mY(YY) {
      let {
        state: QY,
        daysLeft: bY,
        wearer: BY,
        mode: VY,
        giftName: yY,
        busy: CY,
        highlight: eY,
        purchaseError: AY,
        onBack: LY,
        onChooseRecipient: mY,
        onAct: PY
      } = YY;
      const {
        t: rY
      } = (0, qY.B)(), jY = Date.now(), cY = "gift" !== VY, hY = cY && "subscribed" === QY, wY = cY && !hY && "pending" !== QY && (0, oY.subscriptionsSold)(), [dY, gY] = (0, lY.useState)(!0);
      return (0, DY.jsx)(fY.e, {
        tierId: HY.g.id,
        wearer: BY,
        onBack: LY,
        recipient: !cY && (0, DY.jsx)(GY, {
          giftName: yY,
          onChooseRecipient: mY
        }),
        cta: (0, DY.jsxs)(DY.Fragment, {
          children: ["recharge" === QY && bY > 0 && (0, DY.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: (0, ZY.g)(rY, bY)
          }), wY && (0, DY.jsx)(FY.d, {
            onOfferedChange: gY
          }), cY && (0, DY.jsx)(xY.e, {}), !hY && (0, vY.h)(HY.g.id, jY) && (0, DY.jsx)(pY.i, {
            state: QY,
            item: "superRank",
            price: (0, KY.v)(jY).price,
            busy: CY,
            highlight: eY,
            quiet: wY && dY,
            onAct: PY,
            onNeedRecipient: mY
          })]
        }),
        afterCta: AY && (0, DY.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: rY(AY)
        })
      })
    }
  },
  38494: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => LY,
      i: () => GY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(64),
      qY = bY(1517),
      BY = bY(1521),
      VY = bY(6271),
      yY = bY(1900),
      pY = bY(2860),
      ZY = bY(1813),
      fY = bY(5757),
      CY = bY(4079),
      oY = bY(5379),
      FY = bY(1418);

    function xY(YY) {
      let {
        wearer: QY
      } = YY;
      return (0, FY.jsx)(oY.b, {
        className: "HyperRankShowcase",
        wearer: QY,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var KY = bY(4955),
      eY = bY(3088);
    const DY = bY.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function GY() {
      (0, eY.h)(DY, {
        lowPriority: !1
      })
    }

    function AY() {
      const {
        t: YY
      } = (0, qY.B)(), [QY, bY] = (0, vY.useState)("starting"), lY = (0, vY.useRef)(null), HY = (0, pY.e)(), fY = (0, vY.useRef)(null), CY = (0, vY.useCallback)((() => {
        const YY = lY.current;
        null !== YY.error && YY.load();
        const QY = YY.play();
        fY.current = QY, QY.catch((YY => {
          (0, VY.d)("Failed to play Super Rank video", YY), HY.current && fY.current === QY && bY("failed")
        }))
      }), [HY]);
      return (0, vY.useEffect)((() => {
        const YY = lY.current;
        let QY;

        function bY() {
          clearTimeout(QY), QY = setTimeout(CY, 3e3)
        }
        return CY(), YY.addEventListener("ended", bY), () => {
          clearTimeout(QY), YY.removeEventListener("ended", bY)
        }
      }), [CY]), (0, FY.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, FY.jsx)("video", {
          ref: lY,
          src: `${BY.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: DY,
          muted: !0,
          playsInline: !0,
          controls: "playing" === QY,
          onPlaying: () => {
            bY("playing")
          },
          onError: () => {
            bY("failed")
          }
        }), ("failed" === QY || "loading" === QY) && (0, FY.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, FY.jsx)(yY.e, {
            ariaLabel: YY("general:play"),
            loading: "loading" === QY,
            onClick: () => {
              bY("loading"), CY()
            },
            touchPressOn: "pointerup",
            children: (0, FY.jsx)(ZY.e, {
              name: "play"
            })
          })
        })]
      })
    }

    function LY(YY) {
      let {
        tierId: QY,
        wearer: bY,
        onBack: lY,
        cta: vY,
        recipient: BY,
        afterCta: VY
      } = YY;
      const {
        t: pY
      } = (0, qY.B)(), ZY = "hyper" === (0, CY.n)(QY).look;
      return (0, FY.jsxs)("div", {
        className: HY()("StoreSuperRankDetail", {
          StoreHyperRankDetail: ZY
        }),
        children: [(0, FY.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, FY.jsx)(yY.c, {
            className: "StoreDetailBackButton",
            onClick: lY,
            padBack: !0,
            showPress: !0,
            children: pY("general:back")
          }), (0, FY.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, FY.jsx)(CY.g, {
              tierId: QY
            })
          }), BY]
        }), (0, FY.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [ZY && (0, FY.jsx)(xY, {
            wearer: bY
          }), !ZY && (0, FY.jsx)(AY, {}), (0, FY.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [ZY && (0, FY.jsx)(KY.d, {}), !ZY && (0, FY.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, FY.jsx)(fY.c, {
                tierId: QY
              })
            }), (0, FY.jsxs)("div", {
              className: "StoreTileActions",
              children: [vY, VY]
            })]
          })]
        })]
      })
    }
  },
  38506: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => lY
    });
    const lY = (0, bY(64).createContext)(!1)
  },
  38482: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => fY
    });
    var lY = bY(64),
      HY = bY(6951),
      vY = bY(945),
      qY = bY(2989),
      BY = bY(4570),
      VY = bY(1843);
    const yY = 2e3,
      pY = 5e3,
      ZY = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];

    function fY(YY, QY) {
      const [fY] = (0, lY.useState)(qY.k), [CY, oY] = (0, lY.useState)(!1);
      fY && QY && !CY && oY(!0);
      const FY = (0, VY.y)(),
        xY = fY && CY && YY && !FY;
      (0, lY.useEffect)((() => {
        if (!xY) return;
        let YY = null,
          QY = null,
          lY = null;
        const qY = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, BY.getBillingClient)().purchaseUnderWay,
          VY = () => {
            var bY;
            null === (bY = lY) || void 0 === bY || bY(), lY = null, null !== YY && (clearTimeout(YY), YY = null), null !== QY && (clearTimeout(QY), QY = null)
          },
          fY = () => {
            (0, HY.l)(!1), (0, HY.i)(!1), VY(), YY = setTimeout((() => {
              YY = null, lY = (0, vY.d)((() => {
                lY = null, qY() ? fY() : ((0, HY.l)(!0), QY = setTimeout((() => {
                  QY = null, lY = (0, vY.d)((() => {
                    lY = null, qY() ? fY() : (0, HY.i)(!0)
                  }))
                }), pY - yY), Promise.resolve().then((() => bY(6939))).then((YY => {
                  YY.startBackgroundGameSetup()
                }), (YY => {
                  console.warn("Background game setup: its chunk failed to load", YY)
                })))
              }))
            }), yY)
          };
        for (const bY of ZY) window.addEventListener(bY, fY, {
          capture: !0,
          passive: !0
        });
        return fY(), () => {
          for (const YY of ZY) window.removeEventListener(YY, fY, {
            capture: !0
          });
          VY(), (0, HY.l)(!1), (0, HY.i)(!1)
        }
      }), [xY])
    }
  },
  38092: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => BY
    });
    var lY = bY(1011),
      HY = bY(4674),
      vY = bY(6443),
      qY = bY(6448);

    function BY() {
      var YY;
      return (0, HY.d)(lY.R, (null !== (YY = (0, qY.h)()) && void 0 !== YY ? YY : vY.n).settingsLine)
    }
  },
  38474: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY
    });
    var lY = bY(1418);

    function HY() {
      return (0, lY.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
  },
  38433: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => qY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(1418);

    function qY(YY) {
      let {
        owned: QY,
        total: bY
      } = YY;
      return bY <= 1 ? null : (0, vY.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: bY
        }, ((YY, bY) => (0, vY.jsx)("span", {
          className: HY()("TierPip", {
            Filled: bY < QY
          })
        }, bY)))
      })
    }
  },
  38533: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => vY
    });
    var lY = bY(64),
      HY = bY(6080);

    function vY() {
      const [YY, QY] = (0, lY.useState)(!1);
      return (0, lY.useLayoutEffect)((() => {
        let YY = !0;
        return (0, HY.f)().then((() => {
          YY && QY(!0)
        })), () => {
          YY = !1
        }
      }), []), YY
    }
  },
  38624: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      f: () => BY
    });
    var lY = bY(64),
      HY = bY(945);
    const vY = 2e3,
      qY = {
        display: "none"
      };

    function BY(YY) {
      const [QY, bY] = (0, lY.useState)({
        show: YY,
        key: 0,
        hiddenKeys: []
      });
      QY.show !== YY && bY(YY ? {
        ...QY,
        show: YY
      } : {
        show: YY,
        key: QY.key + 1,
        hiddenKeys: [...QY.hiddenKeys, QY.key]
      });
      const qY = QY.hiddenKeys.length > 0;
      return (0, lY.useEffect)((() => {
        if (qY) return (0, HY.d)((() => {
          bY((YY => ({
            ...YY,
            hiddenKeys: []
          })))
        }), {
          timeoutMs: vY
        })
      }), [qY]), YY ? {
        keys: [...QY.hiddenKeys, QY.key],
        shownKey: QY.key
      } : {
        keys: QY.hiddenKeys,
        shownKey: null
      }
    }
  },
  38447: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY,
      h: () => qY,
      k: () => BY
    });
    var lY = bY(64);
    const HY = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDiv", "EverythingMenuBody"];
    let vY = !1;

    function qY() {
      return !vY
    }

    function BY(YY, QY) {
      const bY = (0, lY.useRef)(YY);
      bY.current = YY, (0, lY.useEffect)((() => {
        const YY = () => {
          vY = bY.current, QY(null)
        };
        return window.addEventListener("pointerdown", YY, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", YY, {
            capture: !0
          }), vY = !1
        }
      }), [QY])
    }
  },
  38246: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => oY
    });
    var lY = bY(1517),
      HY = bY(9493),
      vY = bY(12147),
      qY = bY(38251),
      BY = bY(1418);
    const VY = {
        color: 16777215,
        name: "white"
      },
      yY = {
        color: 0,
        name: "black"
      },
      pY = [VY, {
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
      }, yY],
      ZY = [yY, VY];

    function fY(YY) {
      return `${YY} px`
    }

    function CY(YY) {
      return `${YY}%`
    }

    function oY(YY) {
      let {
        settings: QY,
        onChange: bY
      } = YY;
      const {
        t: VY
      } = (0, lY.B)(), yY = (YY, lY) => {
        bY((0, qY.t)(QY, YY, lY))
      }, oY = function(YY, bY) {
        let lY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fY;
        const {
          min: vY,
          max: VY,
          step: pY
        } = qY.c[YY];
        return (0, BY.jsx)(HY.k, {
          name: bY,
          min: vY,
          max: VY,
          step: pY,
          initValue: QY[YY],
          format: lY,
          onChange: QY => {
            yY(YY, QY)
          }
        }, YY)
      }, FY = (YY, bY, lY) => (0, BY.jsx)(vY.e, {
        label: YY,
        value: (0, qY.l)(QY[bY]),
        swatches: lY.map((YY => {
          let {
            color: QY,
            name: bY
          } = YY;
          return {
            colour: (0, qY.l)(QY),
            label: VY(`crosshairSettings:color_${bY}`)
          }
        })),
        customLabel: VY("crosshairSettings:customColor"),
        onChange: YY => {
          const QY = (0, qY.o)(YY);
          null !== QY && yY(bY, QY)
        }
      }), xY = ["lines", "dot", "circle"].filter((YY => QY[YY])), KY = (YY, bY, lY) => (0, BY.jsx)(HY.c, {
        label: bY,
        checked: QY[YY],
        disabled: 1 === xY.length && xY[0] === YY,
        circleInfoText: lY,
        onClick: QY => {
          yY(YY, QY)
        }
      }, YY), eY = "shapes" === QY.style;
      return (0, BY.jsxs)(BY.Fragment, {
        children: [(0, BY.jsx)(HY.g, {
          label: VY("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: VY("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: VY("crosshairSettings:styleShapes")
          }],
          value: QY.style,
          onChange: YY => {
            yY("style", YY)
          }
        }), FY(VY("crosshairSettings:color"), "color", pY), oY("opacity", VY("crosshairSettings:opacity"), CY), !eY && oY("size", VY("crosshairSettings:size"), CY), eY && (0, BY.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [KY("lines", VY("crosshairSettings:lines")), QY.lines && oY("lineLength", VY("crosshairSettings:lineLength")), QY.lines && oY("lineThickness", VY("crosshairSettings:lineThickness")), QY.lines && oY("gap", VY("crosshairSettings:gap")), QY.lines && KY("tStyle", VY("crosshairSettings:tStyle"))]
        }), eY && (0, BY.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [KY("dot", VY("crosshairSettings:dot")), QY.dot && oY("dotSize", VY("crosshairSettings:dotSize"))]
        }), eY && (0, BY.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [KY("circle", VY("crosshairSettings:circle")), QY.circle && oY("circleRadius", VY("crosshairSettings:circleRadius")), QY.circle && oY("circleThickness", VY("crosshairSettings:circleThickness"))]
        }), (0, BY.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [oY("outline", VY("crosshairSettings:outline"), (YY => YY > 0 ? fY(YY) : VY("crosshairSettings:off"))), QY.outline > 0 && FY(VY("crosshairSettings:outlineColor"), "outlineColor", ZY)]
        }), KY("growOnClick", VY("crosshairSettings:growOnClick")), eY && KY("forGuns", VY("crosshairSettings:forGuns"), VY("crosshairSettings:forGunsInfo"))]
      })
    }
  },
  38254: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => GY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(64),
      qY = bY(84),
      BY = bY(16),
      VY = bY(1598),
      yY = bY(1517),
      pY = bY(1587),
      ZY = bY(1900),
      fY = bY(1813),
      CY = bY(38262),
      oY = bY(38265),
      FY = bY(38246),
      xY = bY(38280),
      KY = bY(38267),
      eY = bY(1418);
    const DY = "crosshairFullScreen";

    function GY(YY) {
      let {
        settings: QY,
        touch: bY,
        backdrop: lY,
        onBackdrop: GY,
        inGame: AY,
        onChange: LY,
        onClose: mY
      } = YY;
      const {
        t: PY
      } = (0, yY.B)(), rY = (0, vY.useRef)(null);
      (0, VY.s)("popup", rY, mY),
      function(YY) {
        const QY = (0, vY.useRef)(YY);
        QY.current = YY, (0, vY.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [DY]: !0
          }, "");
          let YY = !1;
          const bY = () => {
            YY = !0, QY.current()
          };
          return window.addEventListener("popstate", bY), () => {
            var QY;
            window.removeEventListener("popstate", bY), !YY && null !== (QY = window.history.state) && void 0 !== QY && QY[DY] && window.history.back()
          }
        }), [])
      }(mY);
      const jY = (0, vY.useRef)(mY);
      jY.current = mY, (0, vY.useEffect)((() => {
        function YY(YY) {
          "Escape" === YY.key && (YY.stopPropagation(), jY.current())
        }
        return window.addEventListener("keydown", YY, !0), () => {
          window.removeEventListener("keydown", YY, !0)
        }
      }), []);
      const cY = (0, xY.g)(QY, ".CrosshairFullScreenPanel"),
        [hY, wY] = (0, vY.useState)(!0),
        dY = hY && AY;
      (0, vY.useEffect)((() => {
        if (dY) return BY.d.set({
          crosshairGameView: !0
        }), () => {
          BY.d.set({
            crosshairGameView: !1
          })
        }
      }), [dY]);
      const [gY, zY] = (0, vY.useState)(!0);
      return (0, qY.createPortal)((0, eY.jsxs)("div", {
        ref: rY,
        className: "CrosshairFullScreen",
        style: dY ? void 0 : (0, CY.e)(lY),
        ...cY.handlers,
        children: [(0, eY.jsx)(KY.d, {
          settings: QY,
          touch: bY,
          inEditor: !0,
          ...cY.view
        }), (0, eY.jsxs)(pY.c, {
          level: 2,
          className: HY()("CrosshairFullScreenPanel", {
            Collapsed: !gY
          }),
          children: [(0, eY.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, eY.jsx)(oY.e, {
              backdrop: lY,
              onChange: YY => {
                wY(!1), GY(YY)
              },
              game: AY ? {
                selected: dY,
                onSelect: () => {
                  wY(!0)
                }
              } : void 0
            }), (0, eY.jsx)(ZY.Y, {
              className: "CrosshairPanelToggle",
              ariaLabel: PY(gY ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                zY(!gY)
              },
              children: (0, eY.jsx)(fY.e, {
                name: gY ? "caret-up" : "pen"
              })
            }), (0, eY.jsx)(ZY.e, {
              className: "CrosshairFullScreenDone",
              onClick: mY,
              padDefaultFocus: !0,
              children: PY("crosshairSettings:done")
            })]
          }), gY && (0, eY.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, eY.jsx)(oY.i, {
              settings: QY,
              touch: bY,
              backdrop: lY,
              onChange: LY
            }), (0, eY.jsx)(FY.e, {
              settings: QY,
              onChange: LY
            })]
          })]
        })]
      }), document.body)
    }
  },
  38265: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => FY,
      i: () => xY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(1517),
      qY = bY(1813),
      BY = bY(38262),
      VY = bY(38251);

    function yY(YY) {
      return Object.freeze({
        ...VY.g,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...YY
      })
    }
    const pY = [{
        id: "default",
        settings: VY.g
      }, {
        id: "cross",
        settings: yY({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: yY({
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
        settings: yY({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: yY({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: yY({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: yY({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: yY({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      ZY = ["growOnClick", "forGuns"];
    var fY = bY(38267),
      CY = bY(1418);

    function oY(YY) {
      let {
        label: QY,
        selected: bY,
        onClick: lY,
        className: vY,
        style: qY,
        children: BY
      } = YY;
      return (0, CY.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": bY,
        title: QY,
        "aria-label": QY,
        "data-pad-focusable": !0,
        className: HY()("CrosshairBackdropSwatch", vY, {
          Selected: bY
        }),
        style: qY,
        onClick: lY,
        children: BY
      })
    }

    function FY(YY) {
      let {
        backdrop: QY,
        onChange: bY,
        game: lY
      } = YY;
      const {
        t: HY
      } = (0, vY.B)();
      return (0, CY.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": HY("crosshairSettings:background"),
        children: [lY && (0, CY.jsx)(oY, {
          label: HY("crosshairSettings:bg_game"),
          selected: lY.selected,
          onClick: lY.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, CY.jsx)(qY.e, {
            name: "cube"
          })
        }), BY.d.map((YY => (0, CY.jsx)(oY, {
          label: HY(`crosshairSettings:bg_${YY}`),
          selected: !(null !== lY && void 0 !== lY && lY.selected) && YY === QY,
          style: (0, BY.e)(YY),
          onClick: () => {
            bY(YY)
          }
        }, YY)))]
      })
    }

    function xY(YY) {
      let {
        settings: QY,
        touch: bY,
        backdrop: lY,
        onChange: qY
      } = YY;
      const {
        t: yY
      } = (0, vY.B)(), oY = function(YY) {
        var QY;
        return null !== (QY = pY.find((QY => (0, VY.s)(QY.settings, YY, ZY)))) && void 0 !== QY ? QY : null
      }(QY);
      return (0, CY.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": yY("crosshairSettings:presets"),
        children: pY.map((YY => {
          const vY = (null === oY || void 0 === oY ? void 0 : oY.id) === YY.id;
          return (0, CY.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": vY,
            "data-pad-focusable": !0,
            className: HY()("CrosshairPreset", {
              Selected: vY
            }),
            onClick: () => {
              qY(function(YY, QY) {
                return {
                  ...QY.settings,
                  growOnClick: YY.growOnClick,
                  forGuns: YY.forGuns
                }
              }(QY, YY))
            },
            children: [(0, CY.jsx)("div", {
              className: "CrosshairPresetStage",
              style: (0, BY.e)(lY),
              children: (0, CY.jsx)(fY.d, {
                settings: YY.settings,
                touch: bY,
                inPreview: !0
              })
            }), (0, CY.jsx)("div", {
              className: "CrosshairPresetName",
              children: yY(`crosshairSettings:preset_${YY.id}`)
            })]
          }, YY.id)
        }))
      })
    }
  },
  38287: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => CY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(64),
      qY = bY(1517),
      BY = bY(5163),
      VY = bY(1813),
      yY = bY(1900),
      pY = bY(2213),
      ZY = bY(38294),
      fY = bY(1418);

    function CY(YY) {
      let {
        settings: QY,
        onChange: bY
      } = YY;
      const {
        t: lY
      } = (0, qY.B)(), CY = (0, ZY.f)(QY), [oY, FY] = (0, BY.j)(), [xY, KY] = (0, vY.useState)(!1), eY = (0, vY.useRef)(null), [DY, GY] = (0, BY.j)(), [AY, LY] = (0, vY.useState)(!1);
      return (0, fY.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, fY.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, fY.jsxs)(yY.Y, {
            className: HY()("CrosshairCopy", {
              ActiveSecondaryButton: oY
            }),
            onClick: () => {
              (0, BY.g)(CY, {
                useShareSheet: !1,
                onOutcome: YY => {
                  KY("failed" === YY), "copied" === YY && FY()
                }
              })
            },
            children: [(0, fY.jsx)(VY.e, {
              name: oY ? "check" : "copy"
            }), " ", lY(oY ? "general:copied" : "crosshairSettings:copy")]
          }), (0, fY.jsx)(pY.b, {
            className: "CrosshairPaste",
            domRef: eY,
            ariaLabel: lY("crosshairSettings:paste"),
            placeholderText: lY("crosshairSettings:paste"),
            onValueChange: YY => {
              const QY = (0, ZY.d)(YY);
              LY(!QY && YY.trim().length >= ZY.c), QY && (bY(QY), eY.current.value = "", GY())
            }
          })]
        }), xY && (0, fY.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: CY,
          "aria-label": lY("crosshairSettings:copy"),
          onFocus: YY => {
            YY.currentTarget.select()
          }
        }), (0, fY.jsxs)("div", {
          "aria-live": "polite",
          children: [AY && (0, fY.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: lY("crosshairSettings:pasteInvalid")
          }), DY && !AY && (0, fY.jsx)("div", {
            className: "CrosshairShareNote",
            children: lY("crosshairSettings:applied")
          })]
        })]
      })
    }
  },
  38280: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => oY,
      g: () => CY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(64),
      qY = bY(2198),
      BY = bY(1587),
      VY = bY(38262),
      yY = bY(38267),
      pY = bY(1418);
    const ZY = 6,
      fY = 600;

    function CY(YY, QY) {
      const [bY, lY] = (0, vY.useState)(!1), HY = () => {
        lY(!1)
      }, [BY, VY] = (0, vY.useState)(!1), yY = (0, vY.useRef)({
        growOnClick: YY.growOnClick,
        forGuns: YY.forGuns
      });
      (0, vY.useEffect)((() => {
        const QY = yY.current;
        yY.current = {
          growOnClick: YY.growOnClick,
          forGuns: YY.forGuns
        }, (YY.growOnClick && !QY.growOnClick || YY.forGuns && !QY.forGuns) && VY(!0)
      }), [YY.growOnClick, YY.forGuns]), (0, vY.useEffect)((() => {
        if (!BY) return;
        const YY = setTimeout((() => {
          VY(!1)
        }), fY);
        return () => {
          clearTimeout(YY)
        }
      }), [BY]);
      const pY = bY || BY;
      return {
        view: {
          pressed: pY,
          spread: pY && YY.forGuns && !YY.growOnClick ? ZY : 0
        },
        handlers: {
          onPointerDown: YY => {
            !YY.target.closest(QY) && (0, qY.c)(YY.currentTarget, YY.pointerId) && lY(!0)
          },
          onPointerUp: HY,
          onPointerCancel: HY,
          onLostPointerCapture: HY
        }
      }
    }

    function oY(YY) {
      let {
        settings: QY,
        touch: bY,
        backdrop: lY,
        className: vY,
        children: qY,
        label: ZY
      } = YY;
      const fY = CY(QY, ".CrosshairStageControls");
      return (0, pY.jsxs)(BY.c, {
        level: 2,
        className: HY()("CrosshairStage", vY),
        style: (0, VY.e)(lY),
        ...fY.handlers,
        children: [(0, pY.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": ZY,
          children: (0, pY.jsx)(yY.d, {
            settings: QY,
            touch: bY,
            inPreview: !0,
            ...fY.view
          })
        }), qY]
      })
    }
  },
  38262: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => BY,
      e: () => pY
    });
    var lY = bY(7061),
      HY = bY(7177),
      vY = bY(7207),
      qY = bY(7222);
    const BY = ["sky", "grass", "stone", "sand", "snow", "night"],
      VY = "4rem";

    function yY(YY) {
      return {
        backgroundImage: `url(${YY})`,
        backgroundSize: `${VY} ${VY}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function pY(YY) {
      return {
        ...(() => {
          switch (YY) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return yY(lY);
            case "stone":
              return yY(HY);
            case "sand":
              return yY(vY);
            case "snow":
              return yY(qY);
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
  38417: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => lY
    });
    const lY = (0, bY(64).createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }))
  },
  38155: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => VY
    });
    var lY = bY(2596),
      HY = bY(1517),
      vY = bY(12074),
      qY = bY(38157),
      BY = bY(1418);

    function VY() {
      const {
        t: YY
      } = (0, HY.B)();
      return (0, lY.k)("localPlayerAlive") ? (0, BY.jsx)(vY.b, {
        icon: "camera-alt",
        title: YY("screenshotMode:title"),
        sub: YY("screenshotMode:entrySub"),
        onClick: qY.g
      }) : null
    }
  },
  38111: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => qY
    });
    var lY = bY(4576),
      HY = bY(700),
      vY = bY(139);

    function qY(YY, QY, bY) {
      const qY = HY.o[(0, HY.j)(HY.o, QY)],
        BY = void 0 === qY ? void 0 : (0, vY.e)(YY.entitlements, qY.entitlementId);
      return void 0 === BY || null === BY.expiresAt || (0, lY.d)(BY) <= bY ? null : BY.willRenew && null === BY.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(BY.expiresAt, bY)
      } : {
        renews: !1,
        at: (0, lY.d)(BY)
      }
    }
  },
  38105: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => ZY,
      g: () => pY,
      h: () => yY,
      k: () => BY
    });
    var lY = bY(4576),
      HY = bY(2634),
      vY = bY(1180),
      qY = bY(4570);
    const BY = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function VY(YY, QY) {
      return null !== QY && void 0 !== QY ? QY : lY.k[YY]
    }

    function yY(YY, QY) {
      const bY = Object.values(YY.subscriptions).find((YY => YY.store === QY && !(0, lY.i)(YY.status)));
      return void 0 === bY ? null : VY(QY, bY.managementUrl)
    }

    function pY(YY, QY) {
      let {
        store: bY,
        managementUrl: vY
      } = YY;
      if (!(0, lY.h)(bY)) return null;
      return {
        store: bY,
        url: bY === QY || !(0, HY.d)(QY) ? VY(bY, vY) : null
      }
    }
    async function ZY() {
      try {
        return function(YY) {
          const QY = new Map;
          for (const {
              store: bY,
              status: HY,
              autoRenewStatus: vY,
              managementUrl: qY
            }
            of Object.values(YY.subscriptions)) !(0, lY.h)(bY) || (0, lY.i)(HY) || "willNotRenew" === vY || QY.has(bY) || QY.set(bY, VY(bY, qY));
          return Array.from(QY, (YY => {
            let [QY, bY] = YY;
            return {
              store: QY,
              managementUrl: bY
            }
          }))
        }(await (0, vY.h)((0, qY.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (YY) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", YY), null
      }
    }
  },
  38113: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => oY
    });
    var lY = bY(64),
      HY = bY(4576),
      vY = bY(446),
      qY = bY(1440),
      BY = bY(4497),
      VY = bY(2107),
      yY = bY(1517),
      pY = bY(2623),
      ZY = bY(4641),
      fY = bY(38111),
      CY = bY(38105);

    function oY(YY) {
      const {
        t: QY,
        selectedLanguage: bY
      } = (0, yY.B)(), {
        userContext: oY
      } = (0, qY.c)(), {
        superRankInfo: FY
      } = oY, xY = (0, pY.usePurchasesAllowed)(), KY = YY && ((0, vY.Hc)(FY) || oY.ranksMayChange) && xY, {
        accountId: eY,
        data: DY
      } = (0, BY.j)(ZY.c, KY);
      if ((0, lY.useEffect)((() => {
          if (KY) return ZY.c.watchAccount(), VY.b.addRefetchListener("billing", ((YY, QY) => {
            "reconnected" === YY ? ZY.c.refreshAfterReconnect(QY) : ZY.c.refresh()
          }))
        }), [KY]), !KY || !(0, vY.Hc)(FY) || null === DY || eY !== oY.whamm) return null;
      const GY = (0, fY.b)(DY, FY.tier, Date.now());
      if (null === GY) return null;
      const AY = GY.renews ? "store:renewsOn" : "store:endsOn",
        LY = (0, yY.e)(bY.code, AY, GY.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        mY = (0, pY.getBillingStore)(),
        PY = null !== mY && (0, HY.h)(mY) ? (0, CY.h)(DY, mY) : null;
      return {
        text: QY(AY, {
          date: LY
        }),
        manageUrl: PY
      }
    }
  },
  38449: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => lY
    });
    const lY = (0, bY(1853).h)((YY => YY.PadLobbyShortcuts))
  },
  38012: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BQ,
      d: () => vY,
      e: () => qY,
      f: () => HY,
      i: () => yQ,
      k: () => VY,
      n: () => qQ,
      r: () => oQ
    });
    const lY = "/index/player-report/submit",
      HY = ["bug", "feedback"],
      vY = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      qY = ["idea", "balance", "like", "dislike", "other"],
      BY = {
        bug: vY,
        feedback: qY
      },
      VY = ["minor", "moderate", "urgent"];
    const yY = 10,
      pY = 1e3,
      ZY = ["image/png", "image/jpeg", "image/webp"],
      fY = [...ZY, "video/mp4", "video/webm"],
      CY = 10485760,
      oY = 5,
      FY = 2;
    const xY = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      KY = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var eY = bY(38028),
      DY = bY(720),
      GY = bY(1538),
      AY = bY(1521),
      LY = bY(1447);
    const mY = 1024 * Number.parseInt("32KB", 10),
      PY = 4096,
      rY = 512,
      jY = ["recentErrors", "deviceLines"];

    function cY(YY) {
      var QY;
      return (new TextEncoder).encode(null !== (QY = JSON.stringify(YY)) && void 0 !== QY ? QY : "").length
    }

    function hY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var YY, QY;
          const bY = null !== (YY = null === (QY = LY.userContextManager.peekCurrentUserContext()) || void 0 === QY ? void 0 : QY.getMetricsCookies()) && void 0 !== YY ? YY : null;
          return mY - (null === bY ? PY : cY(bY) + rY)
        }(),
        bY = YY;
      for (const lY of jY) {
        if (cY(bY) <= QY) break;
        const YY = {
          ...bY.context
        };
        delete YY[lY], bY = {
          ...bY,
          context: YY
        }
      }
      return bY
    }
    var wY = bY(745),
      dY = bY(425),
      gY = bY(1935),
      zY = bY(2235),
      iY = bY(5742),
      uY = bY(2393),
      OY = bY(1765),
      WY = bY(1273),
      tY = bY(802),
      EY = bY(1561);
    async function UY(YY, QY) {
      let bY;
      const lY = new Promise((YY => {
        bY = setTimeout((() => {
          YY(!1)
        }), QY)
      }));
      try {
        return await Promise.race([YY.then((() => !0)), lY])
      } finally {
        clearTimeout(bY)
      }
    }
    var NY = bY(1263),
      IY = bY(1767),
      sY = bY(38020),
      nY = bY(2367);
    const MY = 1500,
      aY = 300,
      XY = "private";
    async function TY(YY) {
      const QY = xY,
        lY = (0, WY.c)(),
        HY = {
          build: "" === lY ? String(wY.e) : `${wY.e}+${lY}`,
          client: uY.p.client,
          site: tY.siteUsed,
          userAgent: navigator.userAgent.slice(0, QY.userAgentLength),
          language: EY.g.get().getCurrentLanguageCode()
        },
        vY = (0, NY.peekVisitSessionId)();
      null !== vY && (HY.visitSessionId = vY);
      const qY = (0, gY.b)().route.slice(0, QY.routeLength);
      "" !== qY && (HY.route = qY), HY.viewport = (0, sY.g)().slice(0, QY.stringLength);
      const BY = (0, iY.j)();
      null !== BY && (HY.replayRecordingId = BY);
      const VY = zY.appBridge.appHello;
      if (VY) {
        HY.app = {
          platform: VY.platform
        };
        const YY = [VY.appVersion, "" === VY.build ? "" : `(${VY.build})`].filter(Boolean).join(" ");
        "" !== YY && (HY.app.version = YY.slice(0, QY.stringLength))
      }
      const yY = (0, IY.l)();
      null !== yY.renderBackend && (HY.renderBackend = yY.renderBackend.slice(0, QY.stringLength));
      const pY = (0, OY.e)();
      if (null !== pY.gameNameWithVariation) {
        HY.game = pY.gameNameWithVariation, null !== pY.lobbyName && (HY.lobby = (0, dY.B)(pY.lobbyName) ? String(pY.lobbyName) : XY);
        const YY = function(YY) {
          if (null !== YY) try {
            return new URL(YY).host || void 0
          } catch {
            return
          }
        }(pY.websocketUrl);
        void 0 !== YY && (HY.serverId = YY.slice(0, QY.stringLength)), null !== yY.fps && (HY.fps = Math.round(10 * yY.fps) / 10), null !== yY.pingMs && (HY.pingMs = Math.round(yY.pingMs))
      } else void 0 !== YY && "" !== YY && (HY.game = YY.slice(0, QY.stringLength));
      const ZY = function() {
        const YY = xY.recentErrorFieldLength;
        return (0, nY.s)().slice(-xY.recentErrors).map((QY => {
          let {
            atMs: bY,
            kind: lY,
            code: HY,
            message: vY,
            fingerprint: qY
          } = QY;
          const BY = {
            atMs: Math.round(bY),
            kind: lY.slice(0, YY),
            code: HY.slice(0, YY),
            message: vY
          };
          return null !== qY && (BY.fingerprint = qY), BY
        }))
      }();
      ZY.length > 0 && (HY.recentErrors = ZY);
      const fY = await async function() {
        let YY;
        return await UY((async () => {
          const QY = await bY.e(39).then((() => bY(9537)));
          await UY(QY.clientHintsRead, aY), YY = QY.debugDeviceLines().slice(0, xY.deviceLines).map((YY => YY.slice(0, xY.deviceLineLength)))
        })().catch((YY => {
          console.warn("The player report's device lines didn't load", YY)
        })), MY), YY
      }();
      return void 0 !== fY && (HY.deviceLines = fY), HY
    }
    var RY = bY(1011),
      SY = bY(1730);
    let JY = null,
      kY = !1,
      YQ = null,
      QQ = 0;
    const bQ = 6e4,
      lQ = new Set;

    function HQ() {
      return !0 === JY && !kY
    }

    function vQ() {
      for (const QY of [...lQ]) try {
        QY()
      } catch (YY) {
        console.warn("A player report listener threw", YY)
      }
    }

    function qQ() {
      return null !== YQ || null !== JY || performance.now() < QQ || (YQ = (0, SY.i)(RY.C).catch((YY => (console.warn("The player reports flag couldn't be read", YY), null))).then((YY => {
        if (YQ = null, null === YY) return void(QQ = performance.now() + bQ);
        const QY = HQ();
        JY = YY, HQ() !== QY && vQ()
      }))), HQ()
    }

    function BQ(YY) {
      return lQ.add(YY), () => {
        lQ.delete(YY)
      }
    }

    function VQ(YY) {
      const {
        maxAttachments: QY,
        contentTypes: bY
      } = function(YY) {
        return YY ? {
          maxAttachments: FY,
          contentTypes: ZY
        } : {
          maxAttachments: oY,
          contentTypes: fY
        }
      }(YY);
      return {
        maxFiles: QY,
        contentTypes: bY,
        maxFileBytes: CY,
        minTextLength: yY,
        maxTextLength: pY
      }
    }

    function yQ() {
      return VQ(function() {
        var YY;
        const QY = null === (YY = LY.userContextManager.peekCurrentUserContext()) || void 0 === YY ? void 0 : YY.signedInAccountId();
        return void 0 === QY || null === QY
      }())
    }

    function pQ(YY, QY) {
      let {
        kind: bY,
        category: lY,
        severity: HY,
        text: vY,
        files: qY
      } = YY;
      if (!(bY in BY)) return "invalid";
      if (!BY[bY].includes(lY)) return "badCategory";
      if (! function(YY, QY) {
          return void 0 === QY || null === QY ? "bug" !== YY : VY.includes(QY)
        }(bY, HY)) return "badSeverity";
      if (vY.length < QY.minTextLength) return "textTooShort";
      if (vY.length > QY.maxTextLength) return "textTooLong";
      if (qY.length > QY.maxFiles) return "tooManyAttachments";
      for (const BY of qY) {
        if (!QY.contentTypes.includes(BY.type)) return "attachmentTypeNotAllowed";
        if (BY.size < 1) return "invalid";
        if (BY.size > QY.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function ZQ(YY, QY) {
      const bY = new Set,
        lY = new Set;
      return await Promise.all(YY.map((async YY => {
        const HY = QY[YY.index];
        void 0 === HY || lY.has(YY.index) || (lY.add(YY.index), await async function(YY, QY) {
          try {
            const bY = await fetch(YY.uploadUrl, {
                method: "PUT",
                headers: YY.headers,
                body: QY,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, GY.q)(eY.q + (0, eY.t)(QY.size))
              }),
              lY = bY.ok || 412 === bY.status;
            return lY || console.warn(`A player report attachment's upload was answered ${bY.status}`), lY
          } catch (bY) {
            return console.warn("A player report attachment didn't upload", bY instanceof Error ? bY.name : ""), !1
          }
        }(YY, HY) && bY.add(YY.index))
      }))), QY.flatMap(((YY, QY) => bY.has(QY) ? [] : [QY]))
    }

    function fQ(YY) {
      if (!(YY instanceof DY.d)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === YY.httpCode) {
        const QY = YY.responseBody,
          bY = function(YY) {
            return "string" === typeof YY && KY.includes(YY)
          }(null === QY || void 0 === QY ? void 0 : QY.reason) ? QY.reason : "invalid";
        return "disabled" === bY ? (function() {
          const YY = HQ();
          kY = !0, YY && vQ()
        }(), {
          ok: !1,
          reason: bY
        }) : "rateLimited" === bY ? {
          ok: !1,
          reason: bY
        } : {
          ok: !1,
          reason: "refused",
          refusal: bY
        }
      }
      return 429 === YY.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === YY.httpCode || 400 === YY.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function CQ(YY) {
      return (0, LY.postJsonWithMetricsCookiesAndJsonResponse)(`${AY.clientSideServerUrls.indexUrl}${lY}`, YY, {
        retries: 0
      })
    }
    async function oQ(YY) {
      try {
        if (!1 === JY || kY) return {
          ok: !1,
          reason: "disabled"
        };
        const bY = {
            ...YY,
            text: YY.text.trim(),
            files: [...YY.files]
          },
          lY = pQ(bY, yQ());
        if (null !== lY) return {
          ok: !1,
          reason: "refused",
          refusal: lY
        };
        const HY = bY.files.map((YY => ({
            contentType: YY.type,
            byteLength: YY.size
          }))),
          vY = await TY(bY.game).catch((YY => (console.warn("A player report's context couldn't be read", YY), {}))),
          qY = {
            kind: bY.kind,
            category: bY.category,
            text: bY.text,
            attachments: HY,
            context: vY
          };
        let BY;
        void 0 !== bY.severity && (qY.severity = bY.severity);
        try {
          BY = await async function(YY) {
            const QY = hY(YY);
            try {
              return await CQ(QY)
            } catch (bY) {
              const lY = hY(YY, 0);
              if (!(bY instanceof DY.d) || 413 !== bY.httpCode || JSON.stringify(lY) === JSON.stringify(QY)) throw bY;
              return await CQ(lY)
            }
          }(qY)
        } catch (QY) {
          return fQ(QY)
        }
        const VY = !0 === BY.attachmentsRefused,
          yY = VY ? [] : await ZQ(Array.isArray(BY.uploads) ? BY.uploads : [], bY.files);
        return {
          ok: !0,
          reportId: String(BY.reportId),
          attachmentsFailed: yY.length,
          attachmentsRefused: VY
        }
      } catch (bY) {
        return console.warn("A player report couldn't be sent", bY instanceof Error ? bY.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
  },
  38020: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => yY,
      g: () => pY
    });
    var lY = bY(1882);

    function HY(YY, QY) {
      const bY = 10 ** QY;
      return Math.round(YY * bY) / bY
    }

    function vY(YY, QY) {
      return `${HY(YY,1)}x${HY(QY,1)}`
    }

    function qY(YY, QY, bY, lY) {
      return `${vY(YY,QY)}+${HY(bY,1)}+${HY(lY,1)}`
    }

    function BY() {
      var YY, QY;
      const bY = [`inner ${vY(window.innerWidth,window.innerHeight)}`, `screen ${vY(window.screen.width,window.screen.height)}`],
        BY = window.visualViewport;
      BY && bY.push(`visual ${qY(BY.width,BY.height,BY.offsetLeft,BY.offsetTop)}@${HY(BY.scale,2)}`), bY.push(`dpr ${HY(window.devicePixelRatio,2)}`, "fullscreen " + ((0, lY.u)() ? "yes" : "no"));
      const VY = null === (YY = window.screen.orientation) || void 0 === YY ? void 0 : YY.type;
      VY && bY.push(`orientation ${VY}`);
      const yY = null !== (QY = document.getElementById("wasm-game-canvas")) && void 0 !== QY ? QY : document.getElementById("noa-canvas");
      if (yY) {
        const YY = yY.getBoundingClientRect(),
          QY = "hidden" === getComputedStyle(yY).visibility ? " hidden" : "";
        bY.push(`canvas ${qY(YY.width,YY.height,YY.left,YY.top)}${QY}`)
      } else bY.push("canvas none");
      return bY.join(" ")
    }
    let VY = null;

    function yY() {
      try {
        VY = BY()
      } catch (YY) {
        VY = null, console.warn("The player report's viewport wasn't read", YY)
      }
    }

    function pY() {
      var YY;
      return null !== (YY = VY) && void 0 !== YY ? YY : BY()
    }
  },
  38435: (YY, QY, bY) => {
    bY.d(QY, {
      A: () => CY,
      E: () => fY,
      F: () => VY,
      I: () => pY,
      M: () => eY,
      c: () => vY,
      d: () => HY,
      f: () => BY,
      j: () => ZY,
      n: () => yY,
      r: () => qY,
      t: () => FY,
      x: () => xY,
      y: () => DY
    });
    var lY = bY(446);
    const HY = "bedwarsHud:",
      vY = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function qY(YY) {
      if ("" !== YY) return {
        "--team": (0, lY.U)(YY),
        "--teamText": (0, lY.V)(YY)
      }
    }

    function BY(YY) {
      return `${(0,lY.R)(YY)} Bed`
    }

    function VY(YY) {
      const QY = /^_?(\w+) Bed$/.exec(YY);
      return QY ? (0, lY.J)(QY[1]) : null
    }

    function yY(YY, QY) {
      return YY(`${HY}team_${QY}`)
    }

    function pY(YY, QY) {
      return [...YY.filter((YY => {
        let [bY] = YY;
        return bY === QY
      })), ...YY.filter((YY => {
        let [bY] = YY;
        return bY !== QY
      }))]
    }

    function ZY(YY, QY) {
      return YY(`${HY}phase_${QY}`)
    }

    function fY(YY) {
      switch (YY) {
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

    function CY(YY) {
      return "slowerRespawns" === YY ? "hourglass" : "shield-halved"
    }
    const oY = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function FY(YY, QY, bY) {
      return oY.has(QY) ? YY(`${HY}upgrade_${QY}`, {
        level: (0, lY.M)(bY)
      }) : YY("alarm" === QY && bY >= 2 ? `${HY}upgrade_recallAlarm` : `${HY}upgrade_${QY}`)
    }

    function xY(YY) {
      return YY.chest ? null : vY.map((QY => {
        let bY = 0;
        for (const HY of YY.player) {
          var lY;
          if ((null === HY || void 0 === HY ? void 0 : HY.name) === QY) bY += null !== (lY = HY.amount) && void 0 !== lY ? lY : 1
        }
        return bY
      })).join(",")
    }

    function KY(YY) {
      return YY.split(",").map(Number)
    }

    function eY(YY, QY) {
      const bY = null === QY ? void 0 : KY(QY);
      return Object.fromEntries(vY.map(((QY, lY) => {
        var HY;
        const vY = YY[QY],
          qY = null !== (HY = null === vY || void 0 === vY ? void 0 : vY.amount) && void 0 !== HY ? HY : 0,
          BY = null === vY || void 0 === vY ? void 0 : vY.inventoryAmount;
        return [QY, bY && void 0 !== BY ? Math.max(0, qY + bY[lY] - BY) : qY]
      })))
    }

    function DY(YY, QY) {
      const bY = KY(QY);
      return vY.every(((QY, lY) => {
        var HY;
        return (null === (HY = YY[QY]) || void 0 === HY ? void 0 : HY.inventoryAmount) === bY[lY]
      }))
    }
  },
  38198: (YY, QY, bY) => {
    function lY(YY, QY) {
      return YY && !QY
    }
    bY.d(QY, {
      d: () => lY
    })
  },
  38081: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => eY,
      f: () => yY,
      g: () => FY,
      h: () => oY
    });
    var lY = bY(720),
      HY = bY(1577),
      vY = bY(1521),
      qY = bY(1447),
      BY = bY(2289);
    const VY = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function yY(YY) {
      return VY[YY]
    }

    function pY(YY) {
      return (0, BY.b)(YY) ? "outdated" : YY instanceof lY.d ? 429 === YY.httpCode ? "busy" : "server" : "offline"
    }

    function ZY(YY, QY, bY) {
      return (0, qY.postJsonWithMetricsCookiesAndJsonResponse)(`${vY.clientSideServerUrls.indexUrl}${QY}`, bY, {
        retries: 3
      }, YY.getMetricsCookies()).catch((YY => (console.error("Bad response from the server when trying to change name:", QY, YY), {
        outcome: "failed",
        failure: pY(YY)
      })))
    }

    function fY(YY) {
      return "outcome" in YY && "failed" === YY.outcome
    }

    function CY(YY) {
      return console.error("Error when trying to get with new name from DB", YY), {
        outcome: "refused",
        message: YY
      }
    }
    async function oY(YY) {
      const QY = await ZY(YY, "/index/name/random", {});
      return fY(QY) ? QY : "err" in QY ? CY(QY.err) : (YY.setPlayerName(QY.name), {
        outcome: "changed",
        name: QY.name
      })
    }
    async function FY(YY, QY) {
      const bY = await ZY(YY, "/index/name/update", {
        name: QY
      });
      return fY(bY) ? bY : "err" in bY ? CY(bY.err) : bY.nameExists ? {
        outcome: "taken"
      } : (YY.setPlayerName(QY), {
        outcome: "changed",
        name: QY
      })
    }

    function xY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const lY = 1 === QY ? 1 : 10 ** (QY - 1),
        vY = String(lY + Math.floor(bY() * (10 ** QY - lY)));
      return `${YY.slice(0,HY.j-QY)}${vY}`
    }
    const KY = [1, 2, 3, 4];
    async function eY(YY, QY) {
      const bY = await FY(YY, QY);
      if ("taken" !== bY.outcome) return bY;
      for (const lY of KY) {
        const bY = xY(QY, lY),
          HY = await FY(YY, bY);
        if ("taken" !== HY.outcome) return HY
      }
      return {
        outcome: "taken"
      }
    }
  },
  38576: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => VY
    });
    var lY = bY(2012),
      HY = bY(5068),
      vY = bY(4929);
    let qY = null,
      BY = 0;

    function VY(YY) {
      var QY;
      let bY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const VY = (0, vY.z)(bY),
        yY = (0, lY.f)(VY);
      if (null === yY) return null;
      if ((null === (QY = qY) || void 0 === QY ? void 0 : QY.config) !== yY || qY.state.hasHyperRank !== YY || BY !== (0, vY.g)()) {
        BY = (0, vY.g)();
        const QY = {
          seasonId: yY.seasonId,
          seasonNumber: yY.seasonNumber,
          xp: 0,
          endsInMs: yY.endsAtMs - VY,
          claimEndsInMs: yY.endsAtMs + yY.claimGraceMs - VY,
          hasHyperRank: YY,
          claimedFree: [],
          claimedHyper: [],
          xpBoost: null
        };
        qY = {
          ...(0, HY.e)(yY, QY, bY),
          claimable: [],
          placeholder: !0
        }
      }
      return qY
    }
  },
  38229: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => BY,
      f: () => vY,
      h: () => qY
    });
    var lY = bY(38006);
    let HY = null;

    function vY(YY) {
      HY = null === YY ? null : {
        ...YY
      }
    }

    function qY(YY) {
      return null === HY ? YY : {
        horizontal: Math.min(YY.horizontal, HY.horizontal),
        vertical: Math.min(YY.vertical, HY.vertical)
      }
    }

    function BY(YY) {
      const [QY, bY] = (0, lY.d)(YY);
      return null === HY ? [QY, bY] : [Math.max(YY[0], Math.min(QY, HY.horizontal)), Math.max(YY[1], Math.min(bY, HY.vertical))]
    }
  },
  38225: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY,
      d: () => VY
    });
    var lY = bY(16);
    const HY = 24,
      vY = "farNametags",
      qY = 1e5;

    function BY() {
      var YY;
      return null === (YY = lY.d.get("showDistantNametags")) || void 0 === YY || YY
    }

    function VY() {
      var YY;
      return null !== (YY = function() {
        const YY = new URLSearchParams(window.location.search).get(vY),
          QY = null === YY || "" === YY ? NaN : Number(YY);
        return Number.isFinite(QY) && QY >= 0 ? Math.min(QY, qY) : null
      }()) && void 0 !== YY ? YY : BY() ? 0 : HY
    }
  },
  38233: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => VY,
      d: () => pY,
      g: () => yY
    });
    var lY = bY(962),
      HY = bY(105),
      vY = bY(792),
      qY = bY(1073);
    const BY = new Set;

    function VY() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : BY;
      if (qY.f) return;
      const QY = (0, HY.pageOperatingSystem)();
      if ("android" !== QY && "windows" !== QY) return;
      if ("windows" === QY) {
        if ((0, qY.e)("webgl_default")) return;
        return YY => "qualcomm" === (0, HY.normaliseGpuVendor)((0, vY.b)(YY).vendor)
      }
      const bY = (0, lY.r)();
      return null !== bY && YY.has(bY) ? YY => (0, lY.q)((0, vY.b)(YY).vendor, bY) : void 0
    }

    function yY(YY, QY) {
      return "override" === YY ? () => !0 : QY()
    }
    async function pY() {
      try {
        const YY = VY(),
          QY = navigator.gpu;
        if (void 0 === YY || void 0 === QY) return !1;
        const bY = await (0, vY.l)(QY, {
          seed: !1,
          compatibility: YY
        });
        return "string" !== typeof bY && bY.compatibility && !(0, vY.g)(bY.adapter)
      } catch (YY) {
        return console.error("WebGPU compatibility-mode adapter request failed.", YY), !1
      }
    }
  },
  38443: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => HY,
      g: () => qY
    });
    const lY = [{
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

    function HY(YY) {
      let QY, bY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof YY) {
        if (!Number.isFinite(YY)) return "0";
        if (Math.abs(YY) < 100) {
          const QY = YY < 0 ? "-" : "",
            bY = Math.abs(YY);
          return bY >= 10 ? `${QY}${bY.toFixed(1).replace(/\.0$/,"")}` : `${QY}${bY.toFixed(2).replace(/\.?0+$/,"")}`
        }
        QY = BigInt(Math.floor(YY))
      } else QY = YY;
      const HY = QY < 0n ? -QY : QY,
        vY = QY < 0n ? "-" : "",
        qY = HY.toString();
      if (qY.length <= bY) return `${vY}${qY}`;
      const BY = 3 * Math.floor((qY.length - 1) / 3);
      if (BY < 3) return `${vY}${qY}`;
      if (BY > 3 * lY.length) {
        const YY = qY[0],
          QY = qY.slice(1, 3).replace(/0+$/, "");
        return `${vY}${QY?`${YY}.${QY}`:YY}e${qY.length-1}`
      }
      const {
        threshold: VY,
        suffix: yY
      } = lY[lY.length - BY / 3], pY = HY / VY, ZY = Number(1000n * (HY % VY) / VY), fY = Number(pY) + ZY / 1e3;
      let CY;
      return CY = fY >= 100 ? Math.floor(fY).toString() : fY >= 10 ? fY.toFixed(1).replace(/\.0$/, "") : fY.toFixed(2).replace(/\.?0+$/, ""), `${vY}${CY}${yY}`
    }
    const vY = lY.map((YY => {
      let {
        threshold: QY,
        suffix: bY
      } = YY;
      return {
        threshold: Number(QY),
        suffix: bY
      }
    })).filter((YY => {
      let {
        threshold: QY
      } = YY;
      return Number.isFinite(QY)
    }));

    function qY(YY) {
      const QY = Math.abs(YY),
        bY = YY < 0 ? "-" : "";
      for (const {
          threshold: lY,
          suffix: HY
        }
        of vY)
        if (QY >= lY) {
          const YY = QY / lY;
          if (YY >= 1e3) return `${bY}${QY.toExponential(2).replace("e+","e")}`;
          let vY;
          return vY = YY >= 100 ? Math.floor(YY).toString() : YY >= 10 ? YY.toFixed(1).replace(/\.0$/, "") : YY.toFixed(2).replace(/\.?0+$/, ""), `${bY}${vY}${HY}`
        } return `${bY}${QY}`
    }
  },
  38006: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY
    });
    var lY = bY(912);

    function HY(YY) {
      return [Math.max(lY.f.maxChunkHorizAddDistance, YY[0]), Math.max(lY.f.maxChunkVertAddDistance, YY[1])]
    }
  },
  38588: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => lY
    });
    const lY = 10
  },
  38032: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => lY,
      h: () => HY,
      j: () => BY,
      k: () => vY,
      n: () => qY
    });
    const lY = 4194304,
      HY = 16777216,
      vY = 25,
      qY = 4096,
      BY = 8192
  },
  38028: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY,
      f: () => VY,
      g: () => HY,
      i: () => BY,
      l: () => qY,
      o: () => pY,
      q: () => yY,
      t: () => ZY
    });
    var lY = bY(38032);
    const HY = "/v1/part",
      vY = "/v1/finish",
      qY = "/v1/release",
      BY = "/v1/relay",
      VY = lY.d,
      yY = 6e4,
      pY = 15e3;

    function ZY(YY) {
      return Math.ceil(YY / 16384 * 1e3)
    }
  },
  38356: () => {},
  38320: () => {},
  38557: () => {},
  38079: () => {},
  38134: () => {},
  38138: () => {},
  38478: () => {},
  38239: () => {}
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);