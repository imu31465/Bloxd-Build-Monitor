export const id = 271;
export const ids = [271];
export const modules = {
  40121: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => dw
    });
    var dT = NT(78);
    const yT = "newPlayerDeal",
      rT = 36e5,
      xT = [4, 12, 20, 20, 30];
    const YT = 12 * rT;

    function GT(TT) {
      return TT - YT
    }

    function oT(TT, wT, NT) {
      const dT = GT(NT);
      return wT >= dT && wT < NT && (null === TT.lastShownAt || TT.lastShownAt < dT)
    }

    function VT(TT, wT) {
      const {
        arrival: NT,
        now: dT,
        endsAt: yT,
        playedOnDevice: YT
      } = wT;
      return !(dT >= yT || !YT) && (!(!oT(TT, dT, yT) && 0 !== TT.shownCount && null !== TT.lastShownAt) || "open" === NT && dT - TT.lastShownAt >= (GT = TT.shownCount, xT[Math.min(Math.max(GT, 1), xT.length) - 1] * rT));
      var GT
    }
    var hT = NT(425),
      mT = NT(1860),
      WT = NT(26),
      BT = NT(2581),
      FT = NT(4480),
      RT = NT(4482),
      ST = NT(2514),
      AT = NT(1424),
      DT = NT(1345);
    var MT = NT(1720),
      uT = NT(46),
      fT = NT(1205),
      kT = NT(4303),
      XT = NT(1725),
      UT = NT(4305),
      lT = NT(3040),
      bT = NT(1337),
      gT = NT(6265),
      eT = NT(4356),
      LT = NT(4364),
      ET = NT(1414),
      iT = NT(1828),
      cT = NT(1535),
      KT = NT(4752),
      jT = NT(37444),
      PT = NT(4367),
      qT = NT(37459),
      zT = NT(1513);

    function sT(TT) {
      let {
        shownView: wT,
        close: NT,
        shownAt: yT
      } = TT;
      const {
        t: rT
      } = (0, ET.G)(), xT = (0, eT.R)(), {
        purchaseUnderWay: YT,
        notice: GT,
        needsLogin: oT,
        buyPack: VT
      } = (0, qT.d)("popup", (() => {
        NT(!1)
      })), hT = null === xT;
      (0, dT.useEffect)((() => {
        hT && NT(!1)
      }), [hT, NT]);
      const mT = null !== xT && void 0 !== xT ? xT : wT;
      (0, dT.useLayoutEffect)((() => {
        yT.current = performance.now()
      }), [yT]);
      const WT = TT => {
        (0, PT.j)(yT.current, performance.now()) || TT()
      };
      return (0, zT.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, zT.jsx)(cT.b, {
          children: rT("newPlayerDeal:title")
        }), (0, zT.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: rT("newPlayerDeal:samePrice")
        }), (0, zT.jsx)(jT.e, {
          className: "NewPlayerDealClockBig",
          endsAt: mT.endsAt,
          children: (0, zT.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: rT("newPlayerDeal:limit")
          })
        }), (0, zT.jsx)(jT.f, {
          view: mT,
          needsLogin: oT,
          busy: YT,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: TT => {
            WT((() => {
              VT(mT, TT)
            }))
          }
        }), (0, zT.jsx)(KT.h, {
          notice: GT,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        }), (0, zT.jsx)(iT.j, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            WT((() => {
              NT(!0)
            }))
          },
          children: rT("newPlayerDeal:noThanks")
        })]
      })
    }

    function aT(TT) {
      let {
        arm: wT,
        children: NT
      } = TT;
      return (0, dT.useEffect)((() => {
        (0, eT.J)(!0)
      }), []), (0, eT.U)(wT, "popup"), NT
    }

    function pT(TT) {
      let wT = null;
      const NT = {
        current: 1 / 0
      };
      let dT = () => {};
      MT.NotificationProvider.showCustomPopup({
        body: yT => (dT = yT, (0, zT.jsx)(aT, {
          arm: TT.arm,
          children: (0, zT.jsx)(sT, {
            shownView: TT,
            close: TT => {
              wT ??= TT, yT()
            },
            shownAt: NT
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, PT.j)(NT.current, performance.now()) || dT()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((NT => {
        (0, eT.J)(!1), !1 !== wT && "notificationTornDown" !== NT && (0, eT.D)("new_player_deal.close", (0, PT.d)(TT.arm, "popup"))
      }))
    }
    const nT = 2500,
      vT = 6e4;
    const JT = 500,
      OT = 6e4;

    function CT(TT) {
      const wT = Date.now() + OT;
      return new Promise((NT => {
        const dT = () => {
          TT() ? (0, UT.e)() || MT.NotificationProvider.hasPopup() || (0, XT.j)() || (0, eT.q)() || null !== WT.b.get("openEverythingMenuName") ? Date.now() > wT ? NT(!1) : setTimeout(dT, JT) : NT(!0) : NT(!1)
        };
        dT()
      }))
    }
    const ZT = "newPlayerDealPointerDeferred_";
    let IT = !1,
      tT = null;

    function QT(TT, wT) {
      var NT;
      return (null === (NT = tT) || void 0 === NT ? void 0 : NT.accountId) === wT && tT.shownCount === TT.shownCount
    }

    function HT(TT, wT, NT) {
      return !!QT(wT, NT) && (tT = null, (0, eT.y)(NT), pT(TT), !0)
    }
    async function Tw(TT, wT, NT, dT) {
      if (IT) return !1;
      let yT;
      IT = !0;
      try {
        yT = await async function(TT) {
          const {
            newPlayerDeal: wT,
            counted: NT
          } = await (0, DT.postJsonWithMetricsCookiesAndJsonResponse)(`${AT.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: TT
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: wT,
            counted: !0 === NT
          }
        }(wT.shownCount)
      } catch (rT) {
        return console.error("New player deal: counting a showing of its popup failed", rT), !1
      } finally {
        IT = !1
      }
      return (0, eT.N)(NT, yT.newPlayerDeal), yT.counted && null !== yT.newPlayerDeal && (tT = {
        accountId: dT,
        shownCount: yT.newPlayerDeal.shownCount
      }, "landingPage" === WT.b.get("gameState") && HT(TT, yT.newPlayerDeal, dT)), !0
    }
    let ww = null;

    function Nw(TT, wT, NT, yT, rT) {
      var xT;
      const {
        gameState: YT
      } = (0, WT.i)(["gameState"]), mT = "landingPage" === YT, {
        pointing: BT
      } = (0, kT.e)(), FT = (0, dT.useRef)(BT);
      FT.current = BT;
      const RT = (0, dT.useRef)(TT);
      RT.current = TT;
      const AT = (0, dT.useRef)(wT);
      AT.current = wT;
      const DT = (0, dT.useRef)(NT);
      DT.current = NT;
      const [MT, XT] = (0, dT.useState)(null), UT = (0, dT.useRef)(0), lT = (0, dT.useRef)(0), bT = (0, dT.useRef)(!1), gT = (0, dT.useCallback)((TT => {
        "open" === function(TT) {
          const wT = TT ? (0, fT.getVisitSessionId)() : (0, fT.peekVisitSessionId)(),
            NT = null !== wT && wT === ww ? "return" : "open";
          return ww = wT, NT
        }(TT) && (bT.current = !0), UT.current++, XT({
          seq: UT.current,
          kind: bT.current ? "open" : "return"
        })
      }), []);
      (0, dT.useEffect)((() => {
        if (!mT) return void XT(null);
        gT(!0);
        const TT = () => {
          "visible" === document.visibilityState && gT(!0)
        };
        return document.addEventListener("visibilitychange", TT), () => {
          document.removeEventListener("visibilitychange", TT)
        }
      }), [mT, gT]);
      const eT = null !== (xT = null === TT || void 0 === TT ? void 0 : TT.endsAt) && void 0 !== xT ? xT : null;
      (0, dT.useEffect)((() => {
        if (!mT || null === eT) return;
        const TT = GT(eT) - Date.now();
        if (TT <= 0 || TT > ST.b) return;
        const wT = setTimeout((() => {
          gT(!1)
        }), TT);
        return () => {
          clearTimeout(wT)
        }
      }), [mT, eT, gT]);
      const LT = null !== TT && null !== yT && null === rT;
      (0, dT.useEffect)((() => {
        if (null === MT || !LT || lT.current >= MT.seq) return;
        const TT = () => UT.current === MT.seq && "landingPage" === WT.b.get("gameState"),
          wT = setTimeout((() => {
            const wT = RT.current,
              NT = AT.current;
            if (null === wT || null === NT || !TT()) return;
            lT.current = MT.seq;
            const dT = Date.now(),
              rT = QT(NT, yT);
            if (!(rT || VT(NT, {
                arrival: MT.kind,
                now: dT,
                endsAt: wT.endsAt,
                playedOnDevice: uT.i.getItem(hT.zb) > 0
              }))) return void(bT.current = !1);
            const xT = oT(NT, dT, wT.endsAt);
            CT(TT).then((async TT => {
              const wT = RT.current;
              TT && null !== wT && AT.current === NT && (!FT.current || xT || function(TT, wT) {
                return uT.i.getItem(ZT + TT) === wT
              }(yT, NT.shownCount) ? rT ? HT(wT, NT, yT) && (bT.current = !1) : await Tw(wT, NT, DT.current, yT) && (bT.current = !1) : function(TT, wT) {
                uT.i.setItem(ZT + TT, wT)
              }(yT, NT.shownCount))
            }))
          }), nT);
        return () => {
          clearTimeout(wT)
        }
      }), [MT, LT, yT])
    }

    function dw() {
      const {
        userContext: TT
      } = (0, bT.b)(), wT = (0, BT.usePurchasesAllowed)(), [NT, rT] = (0, dT.useState)(LT.o);
      (0, dT.useEffect)((() => (rT((0, LT.o)()), (0, LT.p)(rT))), []);
      const xT = (0, eT.b)(TT);
      ! function(TT, wT, NT) {
        const [rT, xT] = (0, dT.useState)(0);
        (0, dT.useEffect)((() => {
          if (!wT || null === TT) return;
          if (null !== NT) return void(0, eT.G)(TT, (0, LT.h)());
          if (null !== (0, eT.i)(TT)) return;
          let dT, rT = !1;
          return (0, RT.getBillingClient)().getOfferings(yT).then((wT => {
            let {
              offering: NT
            } = wT;
            (0, eT.G)(TT, null === NT ? [] : NT.packages.filter(FT.isPricedPackage))
          }), (TT => {
            console.error("New player deal: loading its prices failed", TT), rT || (dT = setTimeout((() => {
              xT((TT => TT + 1))
            }), vT))
          })), () => {
            rT = !0, clearTimeout(dT)
          }
        }), [TT, wT, NT, rT])
      }(xT, null !== (0, eT.k)(TT) && (wT || null !== NT), NT);
      const YT = (0, eT.R)();
      return Nw(YT, (0, eT.k)(TT), TT, xT, NT),
        function() {
          const {
            userContext: TT
          } = (0, bT.b)(), {
            gameState: wT
          } = (0, WT.i)(["gameState"]);
          (0, dT.useEffect)((() => {
            if ("landingPage" !== wT || !TT.isLoggedIn()) return;
            const NT = (0, eT.f)(TT),
              dT = (0, lT.x)((TT => NT.includes(TT.item)));
            null !== dT && ((0, mT.reportAnalyticsClick)({
              id: "store.login_resume",
              value: dT.item
            }), (0, lT.j)({
              mode: "self",
              source: "loginResume",
              highlight: dT.item
            }))
          }), [TT, wT])
        }(),
        function(TT, wT, NT) {
          const yT = (0, dT.useRef)(null);
          (0, dT.useEffect)((() => {
            if (null === NT || null === TT || null === wT || yT.current === NT) return;
            yT.current = NT;
            const dT = TT.packs[0].pack;
            switch (NT.show) {
              case "popup":
                (0, eT.y)(wT), pT(TT);
                break;
              case "store":
                (0, lT.j)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, lT.j)({
                  mode: "self",
                  source: "loginResume",
                  highlight: dT.packageId
                });
                break;
              case "bought":
                (0, lT.j)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, eT.u)(wT), (0, qT.b)(dT.gems);
                break;
              case "gift":
                (0, lT.j)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, gT.g)()
            }
          }), [NT, TT, wT])
        }(YT, xT, NT), null
    }
  },
  37444: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => FT,
      f: () => ST
    });
    NT(37451);
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(1414),
      YT = NT(1501),
      GT = NT(1828),
      oT = NT(4381),
      VT = NT(1763),
      hT = NT(4044),
      mT = NT(4729),
      WT = NT(3049),
      BT = NT(1513);

    function FT(TT) {
      let {
        endsAt: wT,
        className: NT,
        children: dT
      } = TT;
      return (0, BT.jsxs)(YT.d, {
        level: 2,
        as: "span",
        className: rT()("NewPlayerDealClock", NT),
        children: [(0, BT.jsx)(VT.d, {
          name: "hourglass"
        }), (0, BT.jsx)(oT.d, {
          toTime: wT
        }), dT]
      })
    }

    function RT(TT) {
      let {
        offered: wT,
        needsLogin: NT,
        busy: dT,
        highlight: yT,
        lit: oT,
        onBuy: VT
      } = TT;
      const {
        t: FT
      } = (0, xT.G)(), {
        pack: RT
      } = wT, ST = (0, mT.h)(wT.package), AT = FT("newPlayerDeal:split", {
        usual: RT.usualGems.toLocaleString(),
        bonus: (RT.gems - RT.usualGems).toLocaleString()
      });
      return (0, BT.jsxs)(YT.d, {
        level: 2,
        className: rT()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: yT
        }),
        children: [(0, BT.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [oT && (0, BT.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, BT.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, BT.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, BT.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, BT.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, BT.jsx)("img", {
            src: WT.d[wT.tier],
            alt: "",
            draggable: !1
          }), (0, BT.jsx)(YT.d, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: FT("newPlayerDeal:tag")
          })]
        }), (0, BT.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, BT.jsx)(hT.d, {
            className: "NewPlayerDealPackAmount",
            amount: RT.gems
          }), oT && (0, BT.jsx)(YT.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: AT
          }), !oT && (0, BT.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: AT
          })]
        }), (0, BT.jsx)(GT.m, {
          className: "NewPlayerDealBuy",
          loading: dT,
          onClick: VT,
          ariaLabel: FT("newPlayerDeal:buyLabel", {
            amount: RT.gems.toLocaleString(),
            price: ST
          }),
          children: FT(NT ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: ST
          })
        })]
      })
    }

    function ST(TT) {
      let {
        view: wT,
        needsLogin: NT,
        busy: yT,
        highlight: GT,
        lit: oT = !1,
        limitBelow: VT = !0,
        onBuy: hT
      } = TT;
      const {
        t: mT
      } = (0, xT.G)();
      return (0, BT.jsxs)("div", {
        className: rT()("NewPlayerDealPacks", wT.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [wT.packs.map(((TT, wT) => (0, BT.jsxs)(dT.Fragment, {
          children: [wT > 0 && (0, BT.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, BT.jsx)("i", {})
          }), (0, BT.jsx)(RT, {
            offered: TT,
            needsLogin: NT,
            busy: yT,
            highlight: GT === TT.pack.packageId,
            lit: oT,
            onBuy: () => {
              hT(TT)
            }
          })]
        }, TT.pack.packageId))), VT && (0, BT.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, BT.jsx)(YT.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: mT("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  37459: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => kT,
      d: () => UT
    });
    NT(37451);
    var dT = NT(4466),
      yT = NT(1860),
      rT = NT(4452),
      xT = NT(4498),
      YT = NT(4541),
      GT = NT(4482),
      oT = NT(1414),
      VT = NT(1720),
      hT = NT(1337),
      mT = NT(1828),
      WT = NT(1763),
      BT = NT(4044),
      FT = NT(4393),
      RT = NT(4516),
      ST = NT(4356),
      AT = NT(4364),
      DT = NT(4367),
      MT = NT(1513);
    const uT = new YT.b(GT.getBillingClient, GT.addPurchaseRecordListener);

    function fT(TT, wT) {
      return (null === TT || !(0, ST.n)(TT)) && ((0, yT.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${wT.pack.packageId}`
      }), null !== TT && (0, ST.u)(TT), (0, RT.u)() || kT(wT.pack.gems), !0)
    }

    function kT(TT) {
      VT.NotificationProvider.showCustomPopup({
        body: wT => (0, MT.jsx)(XT, {
          gems: TT,
          close: wT
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function XT(TT) {
      let {
        gems: wT,
        close: NT
      } = TT;
      const {
        t: dT
      } = (0, oT.G)();
      return (0, MT.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, MT.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, MT.jsx)(WT.d, {
            name: "circle-check"
          }), (0, MT.jsx)(BT.d, {
            amount: wT
          }), (0, MT.jsx)("span", {
            children: dT("newPlayerDeal:added")
          })]
        }), (0, MT.jsx)(mT.m, {
          className: "NewPlayerDealAddedOk",
          onClick: NT,
          children: dT("general:ok")
        })]
      })
    }

    function UT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: NT
      } = (0, hT.b)(), yT = (TT, NT) => {
        wT(), (0, rT.d)(TT, NT, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: YT,
        notice: oT,
        buy: VT
      } = (0, xT.d)(yT), mT = (0, GT.usePageBillingEligible)(NT), WT = (0, AT.o)(), BT = null === WT ? !mT : WT.guest && !NT.isLoggedIn();
      return {
        purchaseUnderWay: YT,
        notice: oT,
        needsLogin: BT,
        buyPack: function(wT, rT) {
          (0, ST.D)("new_player_deal.buy", (0, DT.d)(wT.arm, TT, rT.pack.packageId)), null === WT ? VT(function(TT) {
            return {
              sku: TT.pack.packageId,
              tier: TT.tier,
              amount: TT.pack.gems,
              bonusPercent: 0,
              package: TT.package
            }
          }(rT), null, "newPlayerDeal", {
            followPending: !1
          }).then((TT => {
            ! function(TT, wT, NT) {
              const yT = (0, ST.b)(wT);
              switch (TT.kind) {
                case "completed":
                  fT(yT, NT);
                  break;
                case "pending":
                case "blocked":
                  uT.followForPage(TT.intentId, (() => {
                    FT.premiumCurrencyWalletStore.refresh(), fT(yT, NT)
                  }));
                  break;
                case "unknownPackage":
                  (0, ST.N)(wT, null);
                  break;
                case "failed":
                  TT.errorKey === dT.d.newPlayerDealUnavailable && (0, ST.N)(wT, null)
              }
            }(TT, NT, rT)
          })) : BT ? yT(rT.pack.packageId, null) : fT((0, ST.b)(NT), rT) && (0, RT.u)() && (0, RT.E)({
            amount: rT.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: rT.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  37451: () => {}
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);