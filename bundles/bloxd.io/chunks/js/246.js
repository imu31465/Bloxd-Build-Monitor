export const id = 246;
export const ids = [246];
export const modules = {
  39223: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      default: () => yo
    });
    var qU = yU(68);
    const RU = "newPlayerDeal",
      DU = 36e5,
      VU = [4, 12, 20, 20, 30];
    const kU = 12 * DU;

    function MU(UU) {
      return UU - kU
    }

    function ZU(UU, oU, yU) {
      const qU = MU(yU);
      return oU >= qU && oU < yU && (null === UU.lastShownAt || UU.lastShownAt < qU)
    }

    function nU(UU, oU) {
      const {
        arrival: yU,
        now: qU,
        endsAt: RU,
        playedOnDevice: kU
      } = oU;
      return !(qU >= RU || !kU) && (!(!ZU(UU, qU, RU) && 0 !== UU.shownCount && null !== UU.lastShownAt) || "open" === yU && qU - UU.lastShownAt >= (MU = UU.shownCount, VU[Math.min(Math.max(MU, 1), VU.length) - 1] * DU));
      var MU
    }
    var TU = yU(390),
      hU = yU(1833),
      PU = yU(21),
      pU = yU(2466),
      mU = yU(4733),
      CU = yU(4275),
      wU = yU(2359),
      KU = yU(1449),
      FU = yU(1377);
    var eU = yU(1687),
      lU = yU(38),
      sU = yU(794),
      rU = yU(3960),
      aU = yU(1691),
      OU = yU(3969),
      JU = yU(3392),
      GU = yU(1369),
      YU = yU(5632),
      QU = yU(4003),
      AU = yU(4008),
      HU = yU(1440),
      bU = yU(1799),
      xU = yU(4786),
      NU = yU(36516),
      zU = yU(4013),
      vU = yU(36523),
      tU = yU(1548);

    function gU(UU) {
      let {
        shownView: oU,
        close: yU,
        shownAt: RU
      } = UU;
      const {
        t: DU
      } = (0, HU.J)(), VU = (0, QU.O)(), {
        purchaseUnderWay: kU,
        notice: MU,
        needsLogin: ZU,
        buyPack: nU
      } = (0, vU.c)("popup", (() => {
        yU(!1)
      })), TU = null === VU;
      (0, qU.useEffect)((() => {
        TU && yU(!1)
      }), [TU, yU]);
      const hU = null !== VU && void 0 !== VU ? VU : oU;
      (0, qU.useLayoutEffect)((() => {
        RU.current = performance.now()
      }), [RU]);
      const PU = UU => {
        (0, zU.f)(RU.current, performance.now()) || UU()
      };
      return (0, tU.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, tU.jsx)("div", {
          className: "NewPlayerDealPopupTitle",
          children: DU("newPlayerDeal:title")
        }), (0, tU.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: DU("newPlayerDeal:samePrice")
        }), (0, tU.jsx)(NU.e, {
          className: "NewPlayerDealClockBig",
          endsAt: hU.endsAt
        }), (0, tU.jsx)(NU.g, {
          view: hU,
          needsLogin: ZU,
          busy: kU,
          highlight: null,
          onBuy: UU => {
            PU((() => {
              nU(hU, UU)
            }))
          }
        }), (0, tU.jsx)(xU.g, {
          notice: MU,
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, tU.jsx)(bU.L, {
          className: "NewPlayerDealNoThanks",
          onClick: () => {
            PU((() => {
              yU(!0)
            }))
          },
          children: DU("newPlayerDeal:noThanks")
        })]
      })
    }

    function LU(UU) {
      let {
        arm: oU,
        children: yU
      } = UU;
      return (0, qU.useEffect)((() => {
        (0, QU.H)(!0)
      }), []), (0, QU.S)(oU, "popup"), yU
    }

    function IU(UU) {
      let oU = null;
      const yU = {
        current: 1 / 0
      };
      let qU = () => {};
      eU.NotificationProvider.showCustomPopup({
        body: RU => (qU = RU, (0, tU.jsx)(LU, {
          arm: UU.arm,
          children: (0, tU.jsx)(gU, {
            shownView: UU,
            close: UU => {
              oU ??= UU, RU()
            },
            shownAt: yU
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, zU.f)(yU.current, performance.now()) || qU()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((yU => {
        (0, QU.H)(!1), !1 !== oU && "notificationTornDown" !== yU && (0, QU.B)("new_player_deal.close", (0, zU.c)(UU.arm, "popup"))
      }))
    }
    const BU = 2500,
      jU = 6e4;
    const SU = 500,
      dU = 6e4;

    function uU(UU) {
      const oU = Date.now() + dU;
      return new Promise((yU => {
        const qU = () => {
          UU() ? (0, OU.d)() || eU.NotificationProvider.hasPopup() || (0, aU.k)() || (0, QU.q)() || null !== PU.e.get("openEverythingMenuName") ? Date.now() > oU ? yU(!1) : setTimeout(qU, SU) : yU(!0) : yU(!1)
        };
        qU()
      }))
    }
    const XU = "newPlayerDealPointerDeferred_";
    let EU = !1,
      WU = null;

    function cU(UU, oU) {
      var yU;
      return (null === (yU = WU) || void 0 === yU ? void 0 : yU.accountId) === oU && WU.shownCount === UU.shownCount
    }

    function iU(UU, oU, yU) {
      return !!cU(oU, yU) && (WU = null, (0, QU.w)(yU), IU(UU), !0)
    }
    async function fU(UU, oU, yU, qU) {
      if (EU) return !1;
      let RU;
      EU = !0;
      try {
        RU = await async function(UU) {
          const {
            newPlayerDeal: oU,
            counted: yU
          } = await (0, FU.postJsonWithMetricsCookiesAndJsonResponse)(`${KU.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: UU
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: oU,
            counted: !0 === yU
          }
        }(oU.shownCount)
      } catch (DU) {
        return console.error("New player deal: counting a showing of its popup failed", DU), !1
      } finally {
        EU = !1
      }
      return (0, QU.J)(yU, RU.newPlayerDeal), RU.counted && null !== RU.newPlayerDeal && (WU = {
        accountId: qU,
        shownCount: RU.newPlayerDeal.shownCount
      }, "landingPage" === PU.e.get("gameState") && iU(UU, RU.newPlayerDeal, qU)), !0
    }
    let Uo = null;

    function oo(UU, oU, yU, RU, DU) {
      var VU;
      const {
        gameState: kU
      } = (0, PU.q)(["gameState"]), hU = "landingPage" === kU, {
        pointing: pU
      } = (0, rU.l)(), mU = (0, qU.useRef)(pU);
      mU.current = pU;
      const CU = (0, qU.useRef)(UU);
      CU.current = UU;
      const KU = (0, qU.useRef)(oU);
      KU.current = oU;
      const FU = (0, qU.useRef)(yU);
      FU.current = yU;
      const [eU, aU] = (0, qU.useState)(null), OU = (0, qU.useRef)(0), JU = (0, qU.useRef)(0), GU = (0, qU.useRef)(!1), YU = (0, qU.useCallback)((UU => {
        "open" === function(UU) {
          const oU = UU ? (0, sU.getVisitSessionId)() : (0, sU.peekVisitSessionId)(),
            yU = null !== oU && oU === Uo ? "return" : "open";
          return Uo = oU, yU
        }(UU) && (GU.current = !0), OU.current++, aU({
          seq: OU.current,
          kind: GU.current ? "open" : "return"
        })
      }), []);
      (0, qU.useEffect)((() => {
        if (!hU) return void aU(null);
        YU(!0);
        const UU = () => {
          "visible" === document.visibilityState && YU(!0)
        };
        return document.addEventListener("visibilitychange", UU), () => {
          document.removeEventListener("visibilitychange", UU)
        }
      }), [hU, YU]);
      const QU = null !== (VU = null === UU || void 0 === UU ? void 0 : UU.endsAt) && void 0 !== VU ? VU : null;
      (0, qU.useEffect)((() => {
        if (!hU || null === QU) return;
        const UU = MU(QU) - Date.now();
        if (UU <= 0 || UU > wU.b) return;
        const oU = setTimeout((() => {
          YU(!1)
        }), UU);
        return () => {
          clearTimeout(oU)
        }
      }), [hU, QU, YU]);
      const AU = null !== UU && null !== RU && null === DU;
      (0, qU.useEffect)((() => {
        if (null === eU || !AU || JU.current >= eU.seq) return;
        const UU = () => OU.current === eU.seq && "landingPage" === PU.e.get("gameState"),
          oU = setTimeout((() => {
            const oU = CU.current,
              yU = KU.current;
            if (null === oU || null === yU || !UU()) return;
            JU.current = eU.seq;
            const qU = Date.now(),
              DU = cU(yU, RU);
            if (!(DU || nU(yU, {
                arrival: eU.kind,
                now: qU,
                endsAt: oU.endsAt,
                playedOnDevice: lU.k.getItem(TU.Nb) > 0
              }))) return void(GU.current = !1);
            const VU = ZU(yU, qU, oU.endsAt);
            uU(UU).then((async UU => {
              const oU = CU.current;
              UU && null !== oU && KU.current === yU && (!mU.current || VU || function(UU, oU) {
                return lU.k.getItem(XU + UU) === oU
              }(RU, yU.shownCount) ? DU ? iU(oU, yU, RU) && (GU.current = !1) : await fU(oU, yU, FU.current, RU) && (GU.current = !1) : function(UU, oU) {
                lU.k.setItem(XU + UU, oU)
              }(RU, yU.shownCount))
            }))
          }), BU);
        return () => {
          clearTimeout(oU)
        }
      }), [eU, AU, RU])
    }

    function yo() {
      const {
        userContext: UU
      } = (0, GU.c)(), oU = (0, pU.usePurchasesAllowed)(), [yU, DU] = (0, qU.useState)(AU.o);
      (0, qU.useEffect)((() => (DU((0, AU.o)()), (0, AU.r)(DU))), []);
      const VU = (0, QU.e)(UU);
      ! function(UU, oU, yU) {
        const [DU, VU] = (0, qU.useState)(0);
        (0, qU.useEffect)((() => {
          if (!oU || null === UU) return;
          if (null !== yU) return void(0, QU.E)(UU, (0, AU.g)());
          if (null !== (0, QU.k)(UU)) return;
          let qU, DU = !1;
          return (0, CU.getBillingClient)().getOfferings(RU).then((oU => {
            let {
              offering: yU
            } = oU;
            (0, QU.E)(UU, null === yU ? [] : yU.packages.filter(mU.isPricedPackage))
          }), (UU => {
            console.error("New player deal: loading its prices failed", UU), DU || (qU = setTimeout((() => {
              VU((UU => UU + 1))
            }), jU))
          })), () => {
            DU = !0, clearTimeout(qU)
          }
        }), [UU, oU, yU, DU])
      }(VU, null !== (0, QU.l)(UU) && (oU || null !== yU), yU);
      const kU = (0, QU.O)();
      return oo(kU, (0, QU.l)(UU), UU, VU, yU),
        function() {
          const {
            userContext: UU
          } = (0, GU.c)(), {
            gameState: oU
          } = (0, PU.q)(["gameState"]);
          (0, qU.useEffect)((() => {
            if ("landingPage" !== oU || !UU.isLoggedIn()) return;
            const yU = (0, QU.g)(UU),
              qU = (0, JU.D)((UU => yU.includes(UU.item)));
            null !== qU && ((0, hU.reportAnalyticsClick)({
              id: "store.login_resume",
              value: qU.item
            }), (0, JU.m)({
              mode: "self",
              source: "loginResume",
              highlight: qU.item
            }))
          }), [UU, oU])
        }(),
        function(UU, oU, yU) {
          const RU = (0, qU.useRef)(null);
          (0, qU.useEffect)((() => {
            if (null === yU || null === UU || null === oU || RU.current === yU) return;
            RU.current = yU;
            const qU = UU.packs[0].pack;
            switch (yU.show) {
              case "popup":
                (0, QU.w)(oU), IU(UU);
                break;
              case "store":
                (0, JU.m)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, JU.m)({
                  mode: "self",
                  source: "loginResume",
                  highlight: qU.packageId
                });
                break;
              case "bought":
                (0, JU.m)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, QU.t)(oU), (0, vU.b)(qU.gems);
                break;
              case "gift":
                (0, JU.m)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, YU.f)()
            }
          }), [yU, UU, oU])
        }(kU, VU, yU), null
    }
  },
  36516: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => pU,
      g: () => CU
    });
    yU(36518);
    var qU = yU(68),
      RU = yU(1350),
      DU = yU.n(RU),
      VU = yU(1440),
      kU = yU(1799),
      MU = yU(4020),
      ZU = yU(1721),
      nU = yU(3711),
      TU = yU(4781),
      hU = yU(3396),
      PU = yU(1548);

    function pU(UU) {
      let {
        endsAt: oU,
        className: yU
      } = UU;
      return (0, PU.jsxs)("span", {
        className: DU()("NewPlayerDealClock", yU),
        children: [(0, PU.jsx)(ZU.c, {
          name: "hourglass"
        }), (0, PU.jsx)(MU.h, {
          toTime: oU
        })]
      })
    }

    function mU(UU) {
      let {
        offered: oU,
        needsLogin: yU,
        busy: qU,
        highlight: RU,
        onBuy: MU
      } = UU;
      const {
        t: ZU
      } = (0, VU.J)(), {
        pack: pU
      } = oU, mU = (0, TU.d)(oU.package);
      return (0, PU.jsxs)("div", {
        className: DU()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: RU
        }),
        children: [(0, PU.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [(0, PU.jsx)("img", {
            src: hU.e[oU.tier],
            alt: "",
            draggable: !1
          }), (0, PU.jsx)("span", {
            className: "NewPlayerDealTag",
            children: ZU("newPlayerDeal:tag")
          })]
        }), (0, PU.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, PU.jsx)(nU.c, {
            className: "NewPlayerDealPackAmount",
            amount: pU.gems
          }), (0, PU.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: ZU("newPlayerDeal:split", {
              usual: pU.usualGems.toLocaleString(),
              bonus: (pU.gems - pU.usualGems).toLocaleString()
            })
          })]
        }), (0, PU.jsx)(kU.l, {
          className: "NewPlayerDealBuy",
          loading: qU,
          onClick: MU,
          ariaLabel: ZU("newPlayerDeal:buyLabel", {
            amount: pU.gems.toLocaleString(),
            price: mU
          }),
          children: ZU(yU ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: mU
          })
        })]
      })
    }

    function CU(UU) {
      let {
        view: oU,
        needsLogin: yU,
        busy: RU,
        highlight: kU,
        onBuy: MU
      } = UU;
      const {
        t: ZU
      } = (0, VU.J)();
      return (0, PU.jsxs)("div", {
        className: DU()("NewPlayerDealPacks", oU.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [oU.packs.map(((UU, oU) => (0, PU.jsxs)(qU.Fragment, {
          children: [oU > 0 && (0, PU.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, PU.jsx)("i", {})
          }), (0, PU.jsx)(mU, {
            offered: UU,
            needsLogin: yU,
            busy: RU,
            highlight: kU === UU.pack.packageId,
            onBuy: () => {
              MU(UU)
            }
          })]
        }, UU.pack.packageId))), (0, PU.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, PU.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: ZU("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  36523: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => sU,
      c: () => aU
    });
    yU(36518);
    var qU = yU(4769),
      RU = yU(1833),
      DU = yU(4754),
      VU = yU(4738),
      kU = yU(4260),
      MU = yU(4275),
      ZU = yU(1440),
      nU = yU(1687),
      TU = yU(1369),
      hU = yU(1799),
      PU = yU(1721),
      pU = yU(3711),
      mU = yU(4044),
      CU = yU(4003),
      wU = yU(4008),
      KU = yU(4013),
      FU = yU(1548);
    const eU = new kU.c(MU.getBillingClient, MU.addPurchaseRecordListener);

    function lU(UU, oU) {
      null !== UU && (0, CU.p)(UU) || ((0, RU.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${oU.pack.packageId}`
      }), null !== UU && (0, CU.t)(UU), sU(oU.pack.gems))
    }

    function sU(UU) {
      nU.NotificationProvider.showCustomPopup({
        body: oU => (0, FU.jsx)(rU, {
          gems: UU,
          close: oU
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function rU(UU) {
      let {
        gems: oU,
        close: yU
      } = UU;
      const {
        t: qU
      } = (0, ZU.J)();
      return (0, FU.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, FU.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, FU.jsx)(PU.c, {
            name: "circle-check"
          }), (0, FU.jsx)(pU.c, {
            amount: oU
          }), (0, FU.jsx)("span", {
            children: qU("newPlayerDeal:added")
          })]
        }), (0, FU.jsx)(hU.l, {
          className: "NewPlayerDealAddedOk",
          onClick: yU,
          children: qU("general:ok")
        })]
      })
    }

    function aU(UU) {
      let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: yU
      } = (0, TU.c)(), RU = (UU, yU) => {
        oU(), (0, DU.d)(UU, yU, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: kU,
        notice: ZU,
        buy: nU
      } = (0, VU.e)(RU), hU = (0, MU.usePageBillingEligible)(yU), PU = (0, wU.o)(), pU = null === PU ? !hU : PU.guest && !yU.isLoggedIn();
      return {
        purchaseUnderWay: kU,
        notice: ZU,
        needsLogin: pU,
        buyPack: function(oU, DU) {
          (0, CU.B)("new_player_deal.buy", (0, KU.c)(oU.arm, UU, DU.pack.packageId)), null === PU ? nU(function(UU) {
            return {
              sku: UU.pack.packageId,
              tier: UU.tier,
              amount: UU.pack.gems,
              bonusPercent: 0,
              package: UU.package
            }
          }(DU), null, "newPlayerDeal", {
            followPending: !1
          }).then((UU => {
            ! function(UU, oU, yU) {
              const RU = (0, CU.e)(oU);
              switch (UU.kind) {
                case "completed":
                  lU(RU, yU);
                  break;
                case "pending":
                case "blocked":
                  eU.followForPage(UU.intentId, (() => {
                    mU.i.refresh(), lU(RU, yU)
                  }));
                  break;
                case "unknownPackage":
                  (0, CU.J)(oU, null);
                  break;
                case "failed":
                  UU.errorKey === qU.d.newPlayerDealUnavailable && (0, CU.J)(oU, null)
              }
            }(UU, yU, DU)
          })) : pU ? RU(DU.pack.packageId, null) : lU((0, CU.e)(yU), DU)
        }
      }
    }
  },
  36518: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);