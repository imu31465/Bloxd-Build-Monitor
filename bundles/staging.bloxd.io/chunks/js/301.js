export const id = 301;
export const ids = [301];
export const modules = {
  42089: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => pj
    });
    var nU = eU(70),
      FU = eU(2051);
    const OU = "newPlayerDeal",
      pU = 36e5,
      KU = [4, 12, 20, 20, 30];
    const TU = 12 * pU;

    function wU(UU) {
      return UU - TU
    }

    function qU(UU, jU, eU) {
      const nU = wU(eU);
      return jU >= nU && jU < eU && (null === UU.lastShownAt || UU.lastShownAt < nU)
    }

    function uU(UU, jU) {
      const {
        arrival: eU,
        now: nU,
        endsAt: FU,
        playedOnDevice: OU
      } = jU;
      return !(nU >= FU || !OU) && (!(!qU(UU, nU, FU) && 0 !== UU.shownCount && null !== UU.lastShownAt) || "open" === eU && nU - UU.lastShownAt >= (TU = UU.shownCount, KU[Math.min(Math.max(TU, 1), KU.length) - 1] * pU));
      var TU
    }
    var AU = eU(460),
      lU = eU(2004),
      JU = eU(15),
      WU = eU(2228),
      aU = eU(2776),
      zU = eU(4786),
      fU = eU(4791),
      tU = eU(2711),
      HU = eU(1538),
      DU = eU(1475);
    var RU = eU(1853),
      LU = eU(32),
      SU = eU(1246),
      cU = eU(3263),
      NU = eU(4607),
      XU = eU(1858),
      oU = eU(4615),
      EU = eU(3319),
      BU = eU(1468),
      ZU = eU(6902),
      rU = eU(4675),
      YU = eU(4677),
      IU = eU(1527),
      GU = eU(1979),
      hU = eU(1662),
      VU = eU(5142),
      yU = eU(39523),
      iU = eU(4680),
      gU = eU(39535),
      QU = eU(1435);

    function CU(UU) {
      let {
        shownView: jU,
        close: eU,
        shownAt: FU
      } = UU;
      const {
        t: OU
      } = (0, IU.P)(), pU = (0, rU.I)(), {
        purchaseUnderWay: KU,
        notice: TU,
        needsLogin: wU,
        buyPack: qU
      } = (0, gU.c)("popup", (() => {
        eU(!1)
      })), uU = null === pU;
      (0, nU.useEffect)((() => {
        uU && eU(!1)
      }), [uU, eU]);
      const AU = null !== pU && void 0 !== pU ? pU : jU;
      (0, nU.useLayoutEffect)((() => {
        FU.current = performance.now()
      }), [FU]);
      const lU = UU => {
        (0, iU.l)(FU.current, performance.now()) || UU()
      };
      return (0, QU.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, QU.jsx)(hU.c, {
          children: OU("newPlayerDeal:title")
        }), (0, QU.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: OU("newPlayerDeal:samePrice")
        }), (0, QU.jsx)(yU.d, {
          className: "NewPlayerDealClockBig",
          endsAt: AU.endsAt,
          children: (0, QU.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: OU("newPlayerDeal:limit")
          })
        }), (0, QU.jsx)(yU.f, {
          view: AU,
          needsLogin: wU,
          busy: KU,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: UU => {
            lU((() => {
              qU(AU, UU)
            }))
          }
        }), (0, QU.jsx)(VU.e, {
          notice: TU,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        }), (0, QU.jsx)(GU.i, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            lU((() => {
              eU(!0)
            }))
          },
          children: OU("newPlayerDeal:noThanks")
        })]
      })
    }

    function mU(UU) {
      let {
        arm: jU,
        children: eU
      } = UU;
      return (0, nU.useEffect)((() => {
        (0, rU.E)(!0)
      }), []), (0, rU.K)(jU, "popup"), eU
    }

    function kU(UU) {
      let jU = null;
      const eU = {
        current: 1 / 0
      };
      let nU = () => {};
      RU.NotificationProvider.showCustomPopup({
        body: FU => (nU = FU, (0, QU.jsx)(mU, {
          arm: UU.arm,
          children: (0, QU.jsx)(CU, {
            shownView: UU,
            close: UU => {
              jU ??= UU, FU()
            },
            shownAt: eU
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, iU.l)(eU.current, performance.now()) || nU()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((eU => {
        (0, rU.E)(!1), !1 !== jU && "notificationTornDown" !== eU && (0, rU.y)("new_player_deal.close", (0, iU.d)(UU.arm, "popup"))
      }))
    }
    const sU = 2500,
      bU = 6e4;
    const MU = 500,
      xU = 6e4;

    function vU(UU) {
      const jU = Date.now() + xU;
      return new Promise((eU => {
        const nU = () => {
          UU() ? (0, oU.f)() || RU.NotificationProvider.hasPopup() || (0, XU.o)() || (0, rU.o)() || (0, WU.t)() ? Date.now() > jU ? eU(!1) : setTimeout(nU, MU) : eU(!0) : eU(!1)
        };
        nU()
      }))
    }
    const PU = "newPlayerDealPointerDeferred_";
    let dU = !1,
      Uj = null;

    function jj(UU, jU) {
      var eU;
      return (null === (eU = Uj) || void 0 === eU ? void 0 : eU.accountId) === jU && Uj.shownCount === UU.shownCount
    }

    function ej(UU, jU, eU) {
      return !!jj(jU, eU) && (Uj = null, (0, rU.t)(eU), kU(UU), !0)
    }
    async function nj(UU, jU, eU, nU) {
      if (dU) return !1;
      let FU;
      dU = !0;
      try {
        FU = await async function(UU) {
          const {
            newPlayerDeal: jU,
            counted: eU
          } = await (0, DU.postJsonWithMetricsCookiesAndJsonResponse)(`${HU.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: UU
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: jU,
            counted: !0 === eU
          }
        }(jU.shownCount)
      } catch (OU) {
        return console.error("New player deal: counting a showing of its popup failed", OU), !1
      } finally {
        dU = !1
      }
      return (0, rU.F)(eU, FU.newPlayerDeal), FU.counted && null !== FU.newPlayerDeal && (Uj = {
        accountId: nU,
        shownCount: FU.newPlayerDeal.shownCount
      }, (0, cU.g)() && ej(UU, FU.newPlayerDeal, nU)), !0
    }
    let Fj = null;

    function Oj(UU, jU, eU, OU, pU) {
      var KU;
      const {
        gameState: TU
      } = (0, JU.p)(["gameState"]), lU = (0, cU.d)(TU, (0, FU.u)().pathname), {
        pointing: WU
      } = (0, NU.h)(), aU = (0, nU.useRef)(WU);
      aU.current = WU;
      const zU = (0, nU.useRef)(UU);
      zU.current = UU;
      const fU = (0, nU.useRef)(jU);
      fU.current = jU;
      const HU = (0, nU.useRef)(eU);
      HU.current = eU;
      const [DU, RU] = (0, nU.useState)(null), XU = (0, nU.useRef)(0), oU = (0, nU.useRef)(0), EU = (0, nU.useRef)(!1), BU = (0, nU.useCallback)((UU => {
        "open" === function(UU) {
          const jU = UU ? (0, SU.getVisitSessionId)() : (0, SU.peekVisitSessionId)(),
            eU = null !== jU && jU === Fj ? "return" : "open";
          return Fj = jU, eU
        }(UU) && (EU.current = !0), XU.current++, RU({
          seq: XU.current,
          kind: EU.current ? "open" : "return"
        })
      }), []);
      (0, nU.useEffect)((() => {
        if (!lU) return void RU(null);
        BU(!0);
        const UU = () => {
          "visible" === document.visibilityState && BU(!0)
        };
        return document.addEventListener("visibilitychange", UU), () => {
          document.removeEventListener("visibilitychange", UU)
        }
      }), [lU, BU]);
      const ZU = null !== (KU = null === UU || void 0 === UU ? void 0 : UU.endsAt) && void 0 !== KU ? KU : null;
      (0, nU.useEffect)((() => {
        if (!lU || null === ZU) return;
        const UU = wU(ZU) - Date.now();
        if (UU <= 0 || UU > tU.e) return;
        const jU = setTimeout((() => {
          BU(!1)
        }), UU);
        return () => {
          clearTimeout(jU)
        }
      }), [lU, ZU, BU]);
      const rU = null !== UU && null !== OU && null === pU;
      (0, nU.useEffect)((() => {
        if (null === DU || !rU || oU.current >= DU.seq) return;
        const UU = () => XU.current === DU.seq && (0, cU.g)(),
          jU = setTimeout((() => {
            const jU = zU.current,
              eU = fU.current;
            if (null === jU || null === eU || !UU()) return;
            oU.current = DU.seq;
            const nU = Date.now(),
              FU = jj(eU, OU);
            if (!(FU || uU(eU, {
                arrival: DU.kind,
                now: nU,
                endsAt: jU.endsAt,
                playedOnDevice: LU.g.getItem(AU.Qb) > 0
              }))) return void(EU.current = !1);
            const pU = qU(eU, nU, jU.endsAt);
            vU(UU).then((async UU => {
              const jU = zU.current;
              UU && null !== jU && fU.current === eU && (!aU.current || pU || function(UU, jU) {
                return LU.g.getItem(PU + UU) === jU
              }(OU, eU.shownCount) ? FU ? ej(jU, eU, OU) && (EU.current = !1) : await nj(jU, eU, HU.current, OU) && (EU.current = !1) : function(UU, jU) {
                LU.g.setItem(PU + UU, jU)
              }(OU, eU.shownCount))
            }))
          }), sU);
        return () => {
          clearTimeout(jU)
        }
      }), [DU, rU, OU])
    }

    function pj() {
      const {
        userContext: UU
      } = (0, BU.b)(), jU = (0, aU.usePurchasesAllowed)(), [eU, FU] = (0, nU.useState)(YU.f);
      (0, nU.useEffect)((() => (FU((0, YU.f)()), (0, YU.h)(FU))), []);
      const pU = (0, rU.e)(UU);
      ! function(UU, jU, eU) {
        const [FU, pU] = (0, nU.useState)(0);
        (0, nU.useEffect)((() => {
          if (!jU || null === UU) return;
          if (null !== eU) return void(0, rU.A)(UU, (0, YU.c)());
          if (null !== (0, rU.i)(UU)) return;
          let nU, FU = !1;
          return (0, fU.getBillingClient)().getOfferings(OU).then((jU => {
            let {
              offering: eU
            } = jU;
            (0, rU.A)(UU, null === eU ? [] : eU.packages.filter(zU.g))
          }), (UU => {
            console.error("New player deal: loading its prices failed", UU), FU || (nU = setTimeout((() => {
              pU((UU => UU + 1))
            }), bU))
          })), () => {
            FU = !0, clearTimeout(nU)
          }
        }), [UU, jU, eU, FU])
      }(pU, null !== (0, rU.j)(UU) && (jU || null !== eU), eU);
      const KU = (0, rU.I)();
      return Oj(KU, (0, rU.j)(UU), UU, pU, eU),
        function() {
          const {
            userContext: UU
          } = (0, BU.b)(), {
            gameState: jU
          } = (0, JU.p)(["gameState"]);
          (0, nU.useEffect)((() => {
            if ("landingPage" !== jU || !UU.isLoggedIn()) return;
            const eU = (0, rU.f)(UU),
              nU = (0, EU.y)((UU => eU.includes(UU.item)));
            null !== nU && ((0, lU.reportAnalyticsClick)({
              id: "store.login_resume",
              value: nU.item
            }), (0, EU.s)({
              mode: "self",
              source: "loginResume",
              highlight: nU.item
            }))
          }), [UU, jU])
        }(),
        function(UU, jU, eU) {
          const FU = (0, nU.useRef)(null);
          (0, nU.useEffect)((() => {
            if (null === eU || null === UU || null === jU || FU.current === eU) return;
            FU.current = eU;
            const nU = UU.packs[0].pack;
            switch (eU.show) {
              case "popup":
                (0, rU.t)(jU), kU(UU);
                break;
              case "store":
                (0, EU.s)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, EU.s)({
                  mode: "self",
                  source: "loginResume",
                  highlight: nU.packageId
                });
                break;
              case "bought":
                (0, EU.s)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, rU.q)(jU), (0, gU.b)(nU.gems);
                break;
              case "gift":
                (0, EU.s)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, ZU.f)()
            }
          }), [eU, UU, jU])
        }(KU, pU, eU), null
    }
  },
  39523: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => WU,
      f: () => zU
    });
    eU(39530);
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(1527),
      KU = eU(1621),
      TU = eU(1979),
      wU = eU(4691),
      qU = eU(1899),
      uU = eU(4297),
      AU = eU(5106),
      lU = eU(3321),
      JU = eU(1435);

    function WU(UU) {
      let {
        endsAt: jU,
        className: eU,
        children: nU
      } = UU;
      return (0, JU.jsxs)(KU.c, {
        level: 2,
        as: "span",
        className: OU()("NewPlayerDealClock", eU),
        children: [(0, JU.jsx)(qU.c, {
          name: "hourglass"
        }), (0, JU.jsx)(wU.d, {
          toTime: jU
        }), nU]
      })
    }

    function aU(UU) {
      let {
        offered: jU,
        needsLogin: eU,
        busy: nU,
        highlight: FU,
        lit: wU,
        onBuy: qU
      } = UU;
      const {
        t: WU
      } = (0, pU.P)(), {
        pack: aU
      } = jU, zU = (0, AU.f)(jU.package), fU = WU("newPlayerDeal:split", {
        usual: aU.usualGems.toLocaleString(),
        bonus: (aU.gems - aU.usualGems).toLocaleString()
      });
      return (0, JU.jsxs)(KU.c, {
        level: 2,
        className: OU()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: FU
        }),
        children: [(0, JU.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [wU && (0, JU.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, JU.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, JU.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, JU.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, JU.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, JU.jsx)("img", {
            src: lU.e[jU.tier],
            alt: "",
            draggable: !1
          }), (0, JU.jsx)(KU.c, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: WU("newPlayerDeal:tag")
          })]
        }), (0, JU.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, JU.jsx)(uU.f, {
            className: "NewPlayerDealPackAmount",
            amount: aU.gems
          }), wU && (0, JU.jsx)(KU.c, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: fU
          }), !wU && (0, JU.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: fU
          })]
        }), (0, JU.jsx)(TU.o, {
          className: "NewPlayerDealBuy",
          loading: nU,
          onClick: qU,
          ariaLabel: WU("newPlayerDeal:buyLabel", {
            amount: aU.gems.toLocaleString(),
            price: zU
          }),
          children: WU(eU ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: zU
          })
        })]
      })
    }

    function zU(UU) {
      let {
        view: jU,
        needsLogin: eU,
        busy: FU,
        highlight: TU,
        lit: wU = !1,
        limitBelow: qU = !0,
        onBuy: uU
      } = UU;
      const {
        t: AU
      } = (0, pU.P)();
      return (0, JU.jsxs)("div", {
        className: OU()("NewPlayerDealPacks", jU.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [jU.packs.map(((UU, jU) => (0, JU.jsxs)(nU.Fragment, {
          children: [jU > 0 && (0, JU.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, JU.jsx)("i", {})
          }), (0, JU.jsx)(aU, {
            offered: UU,
            needsLogin: eU,
            busy: FU,
            highlight: TU === UU.pack.packageId,
            lit: wU,
            onBuy: () => {
              uU(UU)
            }
          })]
        }, UU.pack.packageId))), qU && (0, JU.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, JU.jsx)(KU.c, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: AU("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  39535: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => LU,
      c: () => cU
    });
    eU(39530);
    var nU = eU(4763),
      FU = eU(2004),
      OU = eU(4750),
      pU = eU(4814),
      KU = eU(4885),
      TU = eU(4791),
      wU = eU(1527),
      qU = eU(1853),
      uU = eU(1468),
      AU = eU(1979),
      lU = eU(1899),
      JU = eU(4297),
      WU = eU(4702),
      aU = eU(4828),
      zU = eU(4675),
      fU = eU(4677),
      tU = eU(4680),
      HU = eU(1435);
    const DU = new KU.b(TU.getBillingClient, TU.addPurchaseRecordListener);

    function RU(UU, jU) {
      return (null === UU || !(0, zU.m)(UU)) && ((0, FU.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${jU.pack.packageId}`
      }), null !== UU && (0, zU.q)(UU), (0, aU.s)() || LU(jU.pack.gems), !0)
    }

    function LU(UU) {
      qU.NotificationProvider.showCustomPopup({
        body: jU => (0, HU.jsx)(SU, {
          gems: UU,
          close: jU
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function SU(UU) {
      let {
        gems: jU,
        close: eU
      } = UU;
      const {
        t: nU
      } = (0, wU.P)();
      return (0, HU.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, HU.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, HU.jsx)(lU.c, {
            name: "circle-check"
          }), (0, HU.jsx)(JU.f, {
            amount: jU
          }), (0, HU.jsx)("span", {
            children: nU("newPlayerDeal:added")
          })]
        }), (0, HU.jsx)(AU.o, {
          className: "NewPlayerDealAddedOk",
          onClick: eU,
          children: nU("general:ok")
        })]
      })
    }

    function cU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: eU
      } = (0, uU.b)(), FU = (UU, eU) => {
        jU(), (0, OU.b)(UU, eU, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: KU,
        notice: wU,
        buy: qU
      } = (0, pU.b)(FU), AU = (0, TU.usePageBillingEligible)(eU), lU = (0, fU.f)(), JU = null === lU ? !AU : lU.guest && !eU.isLoggedIn();
      return {
        purchaseUnderWay: KU,
        notice: wU,
        needsLogin: JU,
        buyPack: function(jU, OU) {
          (0, zU.y)("new_player_deal.buy", (0, tU.d)(jU.arm, UU, OU.pack.packageId)), null === lU ? qU(function(UU) {
            return {
              sku: UU.pack.packageId,
              tier: UU.tier,
              amount: UU.pack.gems,
              bonusPercent: 0,
              package: UU.package
            }
          }(OU), null, "newPlayerDeal", {
            followPending: !1
          }).then((UU => {
            ! function(UU, jU, eU) {
              const FU = (0, zU.e)(jU);
              switch (UU.kind) {
                case "completed":
                  RU(FU, eU);
                  break;
                case "pending":
                case "blocked":
                  DU.followForPage(UU.intentId, (() => {
                    WU.premiumCurrencyWalletStore.refresh(), RU(FU, eU)
                  }));
                  break;
                case "unknownPackage":
                  (0, zU.F)(jU, null);
                  break;
                case "failed":
                  UU.errorKey === nU.g.newPlayerDealUnavailable && (0, zU.F)(jU, null)
              }
            }(UU, eU, OU)
          })) : JU ? FU(OU.pack.packageId, null) : RU((0, zU.e)(eU), OU) && (0, aU.s)() && (0, aU.y)({
            amount: OU.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: OU.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  39530: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);