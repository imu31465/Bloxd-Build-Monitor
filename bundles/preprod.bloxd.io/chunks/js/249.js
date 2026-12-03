export const id = 249;
export const ids = [249];
export const modules = {
  39638: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => Fu
    });
    var tU = FU(55);
    const aU = "newPlayerDeal",
      gU = 36e5,
      pU = [4, 12, 20, 20, 30];
    const nU = 12 * gU;

    function NU(UU) {
      return UU - nU
    }

    function dU(UU, uU, FU) {
      const tU = NU(FU);
      return uU >= tU && uU < FU && (null === UU.lastShownAt || UU.lastShownAt < tU)
    }

    function AU(UU, uU) {
      const {
        arrival: FU,
        now: tU,
        endsAt: aU,
        playedOnDevice: nU
      } = uU;
      return !(tU >= aU || !nU) && (!(!dU(UU, tU, aU) && 0 !== UU.shownCount && null !== UU.lastShownAt) || "open" === FU && tU - UU.lastShownAt >= (NU = UU.shownCount, pU[Math.min(Math.max(NU, 1), pU.length) - 1] * gU));
      var NU
    }
    var oU = FU(371),
      WU = FU(1833),
      KU = FU(22),
      xU = FU(2497),
      LU = FU(4899),
      eU = FU(4403),
      bU = FU(2425),
      qU = FU(1437),
      CU = FU(1345);
    var vU = FU(1667),
      iU = FU(34),
      sU = FU(763),
      GU = FU(4065),
      PU = FU(1670),
      hU = FU(4072),
      EU = FU(3458),
      yU = FU(1342),
      cU = FU(5799),
      zU = FU(4103),
      JU = FU(4112),
      SU = FU(1424),
      ZU = FU(1796),
      jU = FU(4946),
      QU = FU(36820),
      rU = FU(4119),
      IU = FU(36829),
      kU = FU(1548);

    function BU(UU) {
      let {
        shownView: uU,
        close: FU,
        shownAt: aU
      } = UU;
      const {
        t: gU
      } = (0, SU.C)(), pU = (0, zU.K)(), {
        purchaseUnderWay: nU,
        notice: NU,
        needsLogin: dU,
        buyPack: AU
      } = (0, IU.g)("popup", (() => {
        FU(!1)
      })), oU = null === pU;
      (0, tU.useEffect)((() => {
        oU && FU(!1)
      }), [oU, FU]);
      const WU = null !== pU && void 0 !== pU ? pU : uU;
      (0, tU.useLayoutEffect)((() => {
        aU.current = performance.now()
      }), [aU]);
      const KU = UU => {
        (0, rU.h)(aU.current, performance.now()) || UU()
      };
      return (0, kU.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, kU.jsx)("div", {
          className: "NewPlayerDealPopupTitle",
          children: gU("newPlayerDeal:title")
        }), (0, kU.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: gU("newPlayerDeal:samePrice")
        }), (0, kU.jsx)(QU.d, {
          className: "NewPlayerDealClockBig",
          endsAt: WU.endsAt
        }), (0, kU.jsx)(QU.f, {
          view: WU,
          needsLogin: dU,
          busy: nU,
          highlight: null,
          onBuy: UU => {
            KU((() => {
              AU(WU, UU)
            }))
          }
        }), (0, kU.jsx)(jU.c, {
          notice: NU,
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, kU.jsx)(ZU.W, {
          className: "NewPlayerDealNoThanks",
          onClick: () => {
            KU((() => {
              FU(!0)
            }))
          },
          children: gU("newPlayerDeal:noThanks")
        })]
      })
    }

    function MU(UU) {
      let {
        arm: uU,
        children: FU
      } = UU;
      return (0, tU.useEffect)((() => {
        (0, zU.E)(!0)
      }), []), (0, zU.L)(uU, "popup"), FU
    }

    function XU(UU) {
      let uU = null;
      const FU = {
        current: 1 / 0
      };
      let tU = () => {};
      vU.NotificationProvider.showCustomPopup({
        body: aU => (tU = aU, (0, kU.jsx)(MU, {
          arm: UU.arm,
          children: (0, kU.jsx)(BU, {
            shownView: UU,
            close: UU => {
              uU ??= UU, aU()
            },
            shownAt: FU
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, rU.h)(FU.current, performance.now()) || tU()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((FU => {
        (0, zU.E)(!1), !1 !== uU && "notificationTornDown" !== FU && (0, zU.B)("new_player_deal.close", (0, rU.d)(UU.arm, "popup"))
      }))
    }
    const RU = 2500,
      fU = 6e4;
    const lU = 500,
      OU = 6e4;

    function TU(UU) {
      const uU = Date.now() + OU;
      return new Promise((FU => {
        const tU = () => {
          UU() ? (0, hU.e)() || vU.NotificationProvider.hasPopup() || (0, PU.m)() || (0, zU.p)() || null !== KU.d.get("openEverythingMenuName") ? Date.now() > uU ? FU(!1) : setTimeout(tU, lU) : FU(!0) : FU(!1)
        };
        tU()
      }))
    }
    const HU = "newPlayerDealPointerDeferred_";
    let mU = !1,
      wU = null;

    function YU(UU, uU) {
      var FU;
      return (null === (FU = wU) || void 0 === FU ? void 0 : FU.accountId) === uU && wU.shownCount === UU.shownCount
    }

    function VU(UU, uU, FU) {
      return !!YU(uU, FU) && (wU = null, (0, zU.v)(FU), XU(UU), !0)
    }
    async function DU(UU, uU, FU, tU) {
      if (mU) return !1;
      let aU;
      mU = !0;
      try {
        aU = await async function(UU) {
          const {
            newPlayerDeal: uU,
            counted: FU
          } = await (0, CU.postJsonWithMetricsCookiesAndJsonResponse)(`${qU.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: UU
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: uU,
            counted: !0 === FU
          }
        }(uU.shownCount)
      } catch (gU) {
        return console.error("New player deal: counting a showing of its popup failed", gU), !1
      } finally {
        mU = !1
      }
      return (0, zU.F)(FU, aU.newPlayerDeal), aU.counted && null !== aU.newPlayerDeal && (wU = {
        accountId: tU,
        shownCount: aU.newPlayerDeal.shownCount
      }, "landingPage" === KU.d.get("gameState") && VU(UU, aU.newPlayerDeal, tU)), !0
    }
    let Uu = null;

    function uu(UU, uU, FU, aU, gU) {
      var pU;
      const {
        gameState: nU
      } = (0, KU.m)(["gameState"]), WU = "landingPage" === nU, {
        pointing: xU
      } = (0, GU.g)(), LU = (0, tU.useRef)(xU);
      LU.current = xU;
      const eU = (0, tU.useRef)(UU);
      eU.current = UU;
      const qU = (0, tU.useRef)(uU);
      qU.current = uU;
      const CU = (0, tU.useRef)(FU);
      CU.current = FU;
      const [vU, PU] = (0, tU.useState)(null), hU = (0, tU.useRef)(0), EU = (0, tU.useRef)(0), yU = (0, tU.useRef)(!1), cU = (0, tU.useCallback)((UU => {
        "open" === function(UU) {
          const uU = UU ? (0, sU.getVisitSessionId)() : (0, sU.peekVisitSessionId)(),
            FU = null !== uU && uU === Uu ? "return" : "open";
          return Uu = uU, FU
        }(UU) && (yU.current = !0), hU.current++, PU({
          seq: hU.current,
          kind: yU.current ? "open" : "return"
        })
      }), []);
      (0, tU.useEffect)((() => {
        if (!WU) return void PU(null);
        cU(!0);
        const UU = () => {
          "visible" === document.visibilityState && cU(!0)
        };
        return document.addEventListener("visibilitychange", UU), () => {
          document.removeEventListener("visibilitychange", UU)
        }
      }), [WU, cU]);
      const zU = null !== (pU = null === UU || void 0 === UU ? void 0 : UU.endsAt) && void 0 !== pU ? pU : null;
      (0, tU.useEffect)((() => {
        if (!WU || null === zU) return;
        const UU = NU(zU) - Date.now();
        if (UU <= 0 || UU > bU.c) return;
        const uU = setTimeout((() => {
          cU(!1)
        }), UU);
        return () => {
          clearTimeout(uU)
        }
      }), [WU, zU, cU]);
      const JU = null !== UU && null !== aU && null === gU;
      (0, tU.useEffect)((() => {
        if (null === vU || !JU || EU.current >= vU.seq) return;
        const UU = () => hU.current === vU.seq && "landingPage" === KU.d.get("gameState"),
          uU = setTimeout((() => {
            const uU = eU.current,
              FU = qU.current;
            if (null === uU || null === FU || !UU()) return;
            EU.current = vU.seq;
            const tU = Date.now(),
              gU = YU(FU, aU);
            if (!(gU || AU(FU, {
                arrival: vU.kind,
                now: tU,
                endsAt: uU.endsAt,
                playedOnDevice: iU.g.getItem(oU.Rb) > 0
              }))) return void(yU.current = !1);
            const pU = dU(FU, tU, uU.endsAt);
            TU(UU).then((async UU => {
              const uU = eU.current;
              UU && null !== uU && qU.current === FU && (!LU.current || pU || function(UU, uU) {
                return iU.g.getItem(HU + UU) === uU
              }(aU, FU.shownCount) ? gU ? VU(uU, FU, aU) && (yU.current = !1) : await DU(uU, FU, CU.current, aU) && (yU.current = !1) : function(UU, uU) {
                iU.g.setItem(HU + UU, uU)
              }(aU, FU.shownCount))
            }))
          }), RU);
        return () => {
          clearTimeout(uU)
        }
      }), [vU, JU, aU])
    }

    function Fu() {
      const {
        userContext: UU
      } = (0, yU.b)(), uU = (0, xU.usePurchasesAllowed)(), [FU, gU] = (0, tU.useState)(JU.i);
      (0, tU.useEffect)((() => (gU((0, JU.i)()), (0, JU.j)(gU))), []);
      const pU = (0, zU.e)(UU);
      ! function(UU, uU, FU) {
        const [gU, pU] = (0, tU.useState)(0);
        (0, tU.useEffect)((() => {
          if (!uU || null === UU) return;
          if (null !== FU) return void(0, zU.C)(UU, (0, JU.e)());
          if (null !== (0, zU.h)(UU)) return;
          let tU, gU = !1;
          return (0, eU.getBillingClient)().getOfferings(aU).then((uU => {
            let {
              offering: FU
            } = uU;
            (0, zU.C)(UU, null === FU ? [] : FU.packages.filter(LU.isPricedPackage))
          }), (UU => {
            console.error("New player deal: loading its prices failed", UU), gU || (tU = setTimeout((() => {
              pU((UU => UU + 1))
            }), fU))
          })), () => {
            gU = !0, clearTimeout(tU)
          }
        }), [UU, uU, FU, gU])
      }(pU, null !== (0, zU.j)(UU) && (uU || null !== FU), FU);
      const nU = (0, zU.K)();
      return uu(nU, (0, zU.j)(UU), UU, pU, FU),
        function() {
          const {
            userContext: UU
          } = (0, yU.b)(), {
            gameState: uU
          } = (0, KU.m)(["gameState"]);
          (0, tU.useEffect)((() => {
            if ("landingPage" !== uU || !UU.isLoggedIn()) return;
            const FU = (0, zU.f)(UU),
              tU = (0, EU.C)((UU => FU.includes(UU.item)));
            null !== tU && ((0, WU.reportAnalyticsClick)({
              id: "store.login_resume",
              value: tU.item
            }), (0, EU.p)({
              mode: "self",
              source: "loginResume",
              highlight: tU.item
            }))
          }), [UU, uU])
        }(),
        function(UU, uU, FU) {
          const aU = (0, tU.useRef)(null);
          (0, tU.useEffect)((() => {
            if (null === FU || null === UU || null === uU || aU.current === FU) return;
            aU.current = FU;
            const tU = UU.packs[0].pack;
            switch (FU.show) {
              case "popup":
                (0, zU.v)(uU), XU(UU);
                break;
              case "store":
                (0, EU.p)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, EU.p)({
                  mode: "self",
                  source: "loginResume",
                  highlight: tU.packageId
                });
                break;
              case "bought":
                (0, EU.p)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, zU.s)(uU), (0, IU.e)(tU.gems);
                break;
              case "gift":
                (0, EU.p)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, cU.g)()
            }
          }), [FU, UU, uU])
        }(nU, pU, FU), null
    }
  },
  36820: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => xU,
      f: () => eU
    });
    FU(36825);
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(1424),
      nU = FU(1796),
      NU = FU(4134),
      dU = FU(1712),
      AU = FU(3826),
      oU = FU(4940),
      WU = FU(3467),
      KU = FU(1548);

    function xU(UU) {
      let {
        endsAt: uU,
        className: FU
      } = UU;
      return (0, KU.jsxs)("span", {
        className: gU()("NewPlayerDealClock", FU),
        children: [(0, KU.jsx)(dU.c, {
          name: "hourglass"
        }), (0, KU.jsx)(NU.g, {
          toTime: uU
        })]
      })
    }

    function LU(UU) {
      let {
        offered: uU,
        needsLogin: FU,
        busy: tU,
        highlight: aU,
        onBuy: NU
      } = UU;
      const {
        t: dU
      } = (0, pU.C)(), {
        pack: xU
      } = uU, LU = (0, oU.h)(uU.package);
      return (0, KU.jsxs)("div", {
        className: gU()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: aU
        }),
        children: [(0, KU.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [(0, KU.jsx)("img", {
            src: WU.e[uU.tier],
            alt: "",
            draggable: !1
          }), (0, KU.jsx)("span", {
            className: "NewPlayerDealTag",
            children: dU("newPlayerDeal:tag")
          })]
        }), (0, KU.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, KU.jsx)(AU.d, {
            className: "NewPlayerDealPackAmount",
            amount: xU.gems
          }), (0, KU.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: dU("newPlayerDeal:split", {
              usual: xU.usualGems.toLocaleString(),
              bonus: (xU.gems - xU.usualGems).toLocaleString()
            })
          })]
        }), (0, KU.jsx)(nU.r, {
          className: "NewPlayerDealBuy",
          loading: tU,
          onClick: NU,
          ariaLabel: dU("newPlayerDeal:buyLabel", {
            amount: xU.gems.toLocaleString(),
            price: LU
          }),
          children: dU(FU ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: LU
          })
        })]
      })
    }

    function eU(UU) {
      let {
        view: uU,
        needsLogin: FU,
        busy: aU,
        highlight: nU,
        onBuy: NU
      } = UU;
      const {
        t: dU
      } = (0, pU.C)();
      return (0, KU.jsxs)("div", {
        className: gU()("NewPlayerDealPacks", uU.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [uU.packs.map(((UU, uU) => (0, KU.jsxs)(tU.Fragment, {
          children: [uU > 0 && (0, KU.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, KU.jsx)("i", {})
          }), (0, KU.jsx)(LU, {
            offered: UU,
            needsLogin: FU,
            busy: aU,
            highlight: nU === UU.pack.packageId,
            onBuy: () => {
              NU(UU)
            }
          })]
        }, UU.pack.packageId))), (0, KU.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, KU.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: dU("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  36829: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => sU,
      g: () => PU
    });
    FU(36825);
    var tU = FU(4929),
      aU = FU(1833),
      gU = FU(4918),
      pU = FU(4902),
      nU = FU(4391),
      NU = FU(4403),
      dU = FU(1424),
      AU = FU(1667),
      oU = FU(1342),
      WU = FU(1796),
      KU = FU(1712),
      xU = FU(3826),
      LU = FU(4157),
      eU = FU(4103),
      bU = FU(4112),
      qU = FU(4119),
      CU = FU(1548);
    const vU = new nU.c(NU.getBillingClient, NU.addPurchaseRecordListener);

    function iU(UU, uU) {
      null !== UU && (0, eU.l)(UU) || ((0, aU.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${uU.pack.packageId}`
      }), null !== UU && (0, eU.s)(UU), sU(uU.pack.gems))
    }

    function sU(UU) {
      AU.NotificationProvider.showCustomPopup({
        body: uU => (0, CU.jsx)(GU, {
          gems: UU,
          close: uU
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function GU(UU) {
      let {
        gems: uU,
        close: FU
      } = UU;
      const {
        t: tU
      } = (0, dU.C)();
      return (0, CU.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, CU.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, CU.jsx)(KU.c, {
            name: "circle-check"
          }), (0, CU.jsx)(xU.d, {
            amount: uU
          }), (0, CU.jsx)("span", {
            children: tU("newPlayerDeal:added")
          })]
        }), (0, CU.jsx)(WU.r, {
          className: "NewPlayerDealAddedOk",
          onClick: FU,
          children: tU("general:ok")
        })]
      })
    }

    function PU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: FU
      } = (0, oU.b)(), aU = (UU, FU) => {
        uU(), (0, gU.e)(UU, FU, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: nU,
        notice: dU,
        buy: AU
      } = (0, pU.c)(aU), WU = (0, NU.usePageBillingEligible)(FU), KU = (0, bU.i)(), xU = null === KU ? !WU : KU.guest && !FU.isLoggedIn();
      return {
        purchaseUnderWay: nU,
        notice: dU,
        needsLogin: xU,
        buyPack: function(uU, gU) {
          (0, eU.B)("new_player_deal.buy", (0, qU.d)(uU.arm, UU, gU.pack.packageId)), null === KU ? AU(function(UU) {
            return {
              sku: UU.pack.packageId,
              tier: UU.tier,
              amount: UU.pack.gems,
              bonusPercent: 0,
              package: UU.package
            }
          }(gU), null, "newPlayerDeal", {
            followPending: !1
          }).then((UU => {
            ! function(UU, uU, FU) {
              const aU = (0, eU.e)(uU);
              switch (UU.kind) {
                case "completed":
                  iU(aU, FU);
                  break;
                case "pending":
                case "blocked":
                  vU.followForPage(UU.intentId, (() => {
                    LU.premiumCurrencyWalletStore.refresh(), iU(aU, FU)
                  }));
                  break;
                case "unknownPackage":
                  (0, eU.F)(uU, null);
                  break;
                case "failed":
                  UU.errorKey === tU.c.newPlayerDealUnavailable && (0, eU.F)(uU, null)
              }
            }(UU, FU, gU)
          })) : xU ? aU(gU.pack.packageId, null) : iU((0, eU.e)(FU), gU)
        }
      }
    }
  },
  36825: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);