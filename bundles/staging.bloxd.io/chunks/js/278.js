export const id = 278;
export const ids = [278];
export const modules = {
  41343: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => HQ
    });
    var lY = bY(64);
    const HY = "newPlayerDeal",
      vY = 36e5,
      qY = [4, 12, 20, 20, 30];
    const BY = 12 * vY;

    function VY(YY) {
      return YY - BY
    }

    function yY(YY, QY, bY) {
      const lY = VY(bY);
      return QY >= lY && QY < bY && (null === YY.lastShownAt || YY.lastShownAt < lY)
    }

    function pY(YY, QY) {
      const {
        arrival: bY,
        now: lY,
        endsAt: HY,
        playedOnDevice: BY
      } = QY;
      return !(lY >= HY || !BY) && (!(!yY(YY, lY, HY) && 0 !== YY.shownCount && null !== YY.lastShownAt) || "open" === bY && lY - YY.lastShownAt >= (VY = YY.shownCount, qY[Math.min(Math.max(VY, 1), qY.length) - 1] * vY));
      var VY
    }
    var ZY = bY(438),
      fY = bY(1932),
      CY = bY(16),
      oY = bY(2092),
      FY = bY(2623),
      xY = bY(4564),
      KY = bY(4570),
      eY = bY(2566),
      DY = bY(1521),
      GY = bY(1447);
    var AY = bY(1776),
      LY = bY(29),
      mY = bY(1263),
      PY = bY(4400),
      rY = bY(1785),
      jY = bY(4406),
      cY = bY(3059),
      hY = bY(1440),
      wY = bY(6437),
      dY = bY(4460),
      gY = bY(4462),
      zY = bY(1517),
      iY = bY(1900),
      uY = bY(1621),
      OY = bY(4830),
      WY = bY(38555),
      tY = bY(4466),
      EY = bY(38565),
      UY = bY(1418);

    function NY(YY) {
      let {
        shownView: QY,
        close: bY,
        shownAt: HY
      } = YY;
      const {
        t: vY
      } = (0, zY.B)(), qY = (0, dY.O)(), {
        purchaseUnderWay: BY,
        notice: VY,
        needsLogin: yY,
        buyPack: pY
      } = (0, EY.i)("popup", (() => {
        bY(!1)
      })), ZY = null === qY;
      (0, lY.useEffect)((() => {
        ZY && bY(!1)
      }), [ZY, bY]);
      const fY = null !== qY && void 0 !== qY ? qY : QY;
      (0, lY.useLayoutEffect)((() => {
        HY.current = performance.now()
      }), [HY]);
      const CY = YY => {
        (0, tY.n)(HY.current, performance.now()) || YY()
      };
      return (0, UY.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, UY.jsx)(uY.e, {
          children: vY("newPlayerDeal:title")
        }), (0, UY.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: vY("newPlayerDeal:samePrice")
        }), (0, UY.jsx)(WY.c, {
          className: "NewPlayerDealClockBig",
          endsAt: fY.endsAt,
          children: (0, UY.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: vY("newPlayerDeal:limit")
          })
        }), (0, UY.jsx)(WY.f, {
          view: fY,
          needsLogin: yY,
          busy: BY,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: YY => {
            CY((() => {
              pY(fY, YY)
            }))
          }
        }), (0, UY.jsx)(OY.f, {
          notice: VY,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        }), (0, UY.jsx)(iY.g, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            CY((() => {
              bY(!0)
            }))
          },
          children: vY("newPlayerDeal:noThanks")
        })]
      })
    }

    function IY(YY) {
      let {
        arm: QY,
        children: bY
      } = YY;
      return (0, lY.useEffect)((() => {
        (0, dY.E)(!0)
      }), []), (0, dY.R)(QY, "popup"), bY
    }

    function sY(YY) {
      let QY = null;
      const bY = {
        current: 1 / 0
      };
      let lY = () => {};
      AY.NotificationProvider.showCustomPopup({
        body: HY => (lY = HY, (0, UY.jsx)(IY, {
          arm: YY.arm,
          children: (0, UY.jsx)(NY, {
            shownView: YY,
            close: YY => {
              QY ??= YY, HY()
            },
            shownAt: bY
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, tY.n)(bY.current, performance.now()) || lY()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((bY => {
        (0, dY.E)(!1), !1 !== QY && "notificationTornDown" !== bY && (0, dY.B)("new_player_deal.close", (0, tY.e)(YY.arm, "popup"))
      }))
    }
    const nY = 2500,
      MY = 6e4;
    const aY = 500,
      XY = 6e4;

    function TY(YY) {
      const QY = Date.now() + XY;
      return new Promise((bY => {
        const lY = () => {
          YY() ? (0, jY.f)() || AY.NotificationProvider.hasPopup() || (0, rY.l)() || (0, dY.q)() || (0, oY.x)() ? Date.now() > QY ? bY(!1) : setTimeout(lY, aY) : bY(!0) : bY(!1)
        };
        lY()
      }))
    }
    const RY = "newPlayerDealPointerDeferred_";
    let SY = !1,
      JY = null;

    function kY(YY, QY) {
      var bY;
      return (null === (bY = JY) || void 0 === bY ? void 0 : bY.accountId) === QY && JY.shownCount === YY.shownCount
    }

    function YQ(YY, QY, bY) {
      return !!kY(QY, bY) && (JY = null, (0, dY.t)(bY), sY(YY), !0)
    }
    async function QQ(YY, QY, bY, lY) {
      if (SY) return !1;
      let HY;
      SY = !0;
      try {
        HY = await async function(YY) {
          const {
            newPlayerDeal: QY,
            counted: bY
          } = await (0, GY.postJsonWithMetricsCookiesAndJsonResponse)(`${DY.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: YY
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: QY,
            counted: !0 === bY
          }
        }(QY.shownCount)
      } catch (vY) {
        return console.error("New player deal: counting a showing of its popup failed", vY), !1
      } finally {
        SY = !1
      }
      return (0, dY.I)(bY, HY.newPlayerDeal), HY.counted && null !== HY.newPlayerDeal && (JY = {
        accountId: lY,
        shownCount: HY.newPlayerDeal.shownCount
      }, "landingPage" === CY.d.get("gameState") && YQ(YY, HY.newPlayerDeal, lY)), !0
    }
    let bQ = null;

    function lQ(YY, QY, bY, HY, vY) {
      var qY;
      const {
        gameState: BY
      } = (0, CY.o)(["gameState"]), fY = "landingPage" === BY, {
        pointing: oY
      } = (0, PY.g)(), FY = (0, lY.useRef)(oY);
      FY.current = oY;
      const xY = (0, lY.useRef)(YY);
      xY.current = YY;
      const KY = (0, lY.useRef)(QY);
      KY.current = QY;
      const DY = (0, lY.useRef)(bY);
      DY.current = bY;
      const [GY, AY] = (0, lY.useState)(null), rY = (0, lY.useRef)(0), jY = (0, lY.useRef)(0), cY = (0, lY.useRef)(!1), hY = (0, lY.useCallback)((YY => {
        "open" === function(YY) {
          const QY = YY ? (0, mY.getVisitSessionId)() : (0, mY.peekVisitSessionId)(),
            bY = null !== QY && QY === bQ ? "return" : "open";
          return bQ = QY, bY
        }(YY) && (cY.current = !0), rY.current++, AY({
          seq: rY.current,
          kind: cY.current ? "open" : "return"
        })
      }), []);
      (0, lY.useEffect)((() => {
        if (!fY) return void AY(null);
        hY(!0);
        const YY = () => {
          "visible" === document.visibilityState && hY(!0)
        };
        return document.addEventListener("visibilitychange", YY), () => {
          document.removeEventListener("visibilitychange", YY)
        }
      }), [fY, hY]);
      const wY = null !== (qY = null === YY || void 0 === YY ? void 0 : YY.endsAt) && void 0 !== qY ? qY : null;
      (0, lY.useEffect)((() => {
        if (!fY || null === wY) return;
        const YY = VY(wY) - Date.now();
        if (YY <= 0 || YY > eY.b) return;
        const QY = setTimeout((() => {
          hY(!1)
        }), YY);
        return () => {
          clearTimeout(QY)
        }
      }), [fY, wY, hY]);
      const dY = null !== YY && null !== HY && null === vY;
      (0, lY.useEffect)((() => {
        if (null === GY || !dY || jY.current >= GY.seq) return;
        const YY = () => rY.current === GY.seq && "landingPage" === CY.d.get("gameState"),
          QY = setTimeout((() => {
            const QY = xY.current,
              bY = KY.current;
            if (null === QY || null === bY || !YY()) return;
            jY.current = GY.seq;
            const lY = Date.now(),
              vY = kY(bY, HY);
            if (!(vY || pY(bY, {
                arrival: GY.kind,
                now: lY,
                endsAt: QY.endsAt,
                playedOnDevice: LY.k.getItem(ZY.Sb) > 0
              }))) return void(cY.current = !1);
            const qY = yY(bY, lY, QY.endsAt);
            TY(YY).then((async YY => {
              const QY = xY.current;
              YY && null !== QY && KY.current === bY && (!FY.current || qY || function(YY, QY) {
                return LY.k.getItem(RY + YY) === QY
              }(HY, bY.shownCount) ? vY ? YQ(QY, bY, HY) && (cY.current = !1) : await QQ(QY, bY, DY.current, HY) && (cY.current = !1) : function(YY, QY) {
                LY.k.setItem(RY + YY, QY)
              }(HY, bY.shownCount))
            }))
          }), nY);
        return () => {
          clearTimeout(QY)
        }
      }), [GY, dY, HY])
    }

    function HQ() {
      const {
        userContext: YY
      } = (0, hY.c)(), QY = (0, FY.usePurchasesAllowed)(), [bY, vY] = (0, lY.useState)(gY.n);
      (0, lY.useEffect)((() => (vY((0, gY.n)()), (0, gY.q)(vY))), []);
      const qY = (0, dY.b)(YY);
      ! function(YY, QY, bY) {
        const [vY, qY] = (0, lY.useState)(0);
        (0, lY.useEffect)((() => {
          if (!QY || null === YY) return;
          if (null !== bY) return void(0, dY.C)(YY, (0, gY.g)());
          if (null !== (0, dY.f)(YY)) return;
          let lY, vY = !1;
          return (0, KY.getBillingClient)().getOfferings(HY).then((QY => {
            let {
              offering: bY
            } = QY;
            (0, dY.C)(YY, null === bY ? [] : bY.packages.filter(xY.isPricedPackage))
          }), (YY => {
            console.error("New player deal: loading its prices failed", YY), vY || (lY = setTimeout((() => {
              qY((YY => YY + 1))
            }), MY))
          })), () => {
            vY = !0, clearTimeout(lY)
          }
        }), [YY, QY, bY, vY])
      }(qY, null !== (0, dY.j)(YY) && (QY || null !== bY), bY);
      const BY = (0, dY.O)();
      return lQ(BY, (0, dY.j)(YY), YY, qY, bY),
        function() {
          const {
            userContext: YY
          } = (0, hY.c)(), {
            gameState: QY
          } = (0, CY.o)(["gameState"]);
          (0, lY.useEffect)((() => {
            if ("landingPage" !== QY || !YY.isLoggedIn()) return;
            const bY = (0, dY.d)(YY),
              lY = (0, cY.A)((YY => bY.includes(YY.item)));
            null !== lY && ((0, fY.reportAnalyticsClick)({
              id: "store.login_resume",
              value: lY.item
            }), (0, cY.o)({
              mode: "self",
              source: "loginResume",
              highlight: lY.item
            }))
          }), [YY, QY])
        }(),
        function(YY, QY, bY) {
          const HY = (0, lY.useRef)(null);
          (0, lY.useEffect)((() => {
            if (null === bY || null === YY || null === QY || HY.current === bY) return;
            HY.current = bY;
            const lY = YY.packs[0].pack;
            switch (bY.show) {
              case "popup":
                (0, dY.t)(QY), sY(YY);
                break;
              case "store":
                (0, cY.o)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, cY.o)({
                  mode: "self",
                  source: "loginResume",
                  highlight: lY.packageId
                });
                break;
              case "bought":
                (0, cY.o)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, dY.r)(QY), (0, EY.e)(lY.gems);
                break;
              case "gift":
                (0, cY.o)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, wY.e)()
            }
          }), [bY, YY, QY])
        }(BY, qY, bY), null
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
  38557: () => {}
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);