export const id = 292;
export const ids = [292];
export const modules = {
  41723: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => sJ
    });
    var kD = FD(66);
    const sD = "newPlayerDeal",
      UD = 36e5,
      xD = [4, 12, 20, 20, 30];
    const dD = 12 * UD;

    function uD(DD) {
      return DD - dD
    }

    function pD(DD, JD, FD) {
      const kD = uD(FD);
      return JD >= kD && JD < FD && (null === DD.lastShownAt || DD.lastShownAt < kD)
    }

    function zD(DD, JD) {
      const {
        arrival: FD,
        now: kD,
        endsAt: sD,
        playedOnDevice: dD
      } = JD;
      return !(kD >= sD || !dD) && (!(!pD(DD, kD, sD) && 0 !== DD.shownCount && null !== DD.lastShownAt) || "open" === FD && kD - DD.lastShownAt >= (uD = DD.shownCount, xD[Math.min(Math.max(uD, 1), xD.length) - 1] * UD));
      var uD
    }
    var jD = FD(414),
      tD = FD(1902),
      eD = FD(18),
      yD = FD(2088),
      hD = FD(2227),
      rD = FD(4527),
      GD = FD(4532),
      BD = FD(2736),
      LD = FD(1455),
      SD = FD(1393);
    var fD = FD(1748),
      nD = FD(27),
      qD = FD(1186),
      ID = FD(4388),
      cD = FD(1755),
      CD = FD(4396),
      ZD = FD(2342),
      VD = FD(1385),
      bD = FD(6528),
      TD = FD(4444),
      iD = FD(4447),
      mD = FD(1447),
      KD = FD(1862),
      ED = FD(1558),
      YD = FD(4841),
      MD = FD(38910),
      ND = FD(4454),
      aD = FD(38925),
      RD = FD(1349);

    function HD(DD) {
      let {
        shownView: JD,
        close: FD,
        shownAt: sD
      } = DD;
      const {
        t: UD
      } = (0, mD.I)(), xD = (0, TD.Q)(), {
        purchaseUnderWay: dD,
        notice: uD,
        needsLogin: pD,
        buyPack: zD
      } = (0, aD.i)("popup", (() => {
        FD(!1)
      })), jD = null === xD;
      (0, kD.useEffect)((() => {
        jD && FD(!1)
      }), [jD, FD]);
      const tD = null !== xD && void 0 !== xD ? xD : JD;
      (0, kD.useLayoutEffect)((() => {
        sD.current = performance.now()
      }), [sD]);
      const eD = DD => {
        (0, ND.k)(sD.current, performance.now()) || DD()
      };
      return (0, RD.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, RD.jsx)(ED.c, {
          children: UD("newPlayerDeal:title")
        }), (0, RD.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: UD("newPlayerDeal:samePrice")
        }), (0, RD.jsx)(MD.b, {
          className: "NewPlayerDealClockBig",
          endsAt: tD.endsAt,
          children: (0, RD.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: UD("newPlayerDeal:limit")
          })
        }), (0, RD.jsx)(MD.c, {
          view: tD,
          needsLogin: pD,
          busy: dD,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: DD => {
            eD((() => {
              zD(tD, DD)
            }))
          }
        }), (0, RD.jsx)(YD.g, {
          notice: uD,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        }), (0, RD.jsx)(KD.l, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            eD((() => {
              FD(!0)
            }))
          },
          children: UD("newPlayerDeal:noThanks")
        })]
      })
    }

    function oD(DD) {
      let {
        arm: JD,
        children: FD
      } = DD;
      return (0, kD.useEffect)((() => {
        (0, TD.I)(!0)
      }), []), (0, TD.T)(JD, "popup"), FD
    }

    function gD(DD) {
      let JD = null;
      const FD = {
        current: 1 / 0
      };
      let kD = () => {};
      fD.NotificationProvider.showCustomPopup({
        body: sD => (kD = sD, (0, RD.jsx)(oD, {
          arm: DD.arm,
          children: (0, RD.jsx)(HD, {
            shownView: DD,
            close: DD => {
              JD ??= DD, sD()
            },
            shownAt: FD
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, ND.k)(FD.current, performance.now()) || kD()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((FD => {
        (0, TD.I)(!1), !1 !== JD && "notificationTornDown" !== FD && (0, TD.B)("new_player_deal.close", (0, ND.b)(DD.arm, "popup"))
      }))
    }
    const vD = 2500,
      PD = 6e4;
    const lD = 500,
      OD = 6e4;

    function QD(DD) {
      const JD = Date.now() + OD;
      return new Promise((FD => {
        const kD = () => {
          DD() ? (0, CD.g)() || fD.NotificationProvider.hasPopup() || (0, cD.i)() || (0, TD.s)() || (0, yD.x)() ? Date.now() > JD ? FD(!1) : setTimeout(kD, lD) : FD(!0) : FD(!1)
        };
        kD()
      }))
    }
    const XD = "newPlayerDealPointerDeferred_";
    let wD = !1,
      WD = null;

    function AD(DD, JD) {
      var FD;
      return (null === (FD = WD) || void 0 === FD ? void 0 : FD.accountId) === JD && WD.shownCount === DD.shownCount
    }

    function DJ(DD, JD, FD) {
      return !!AD(JD, FD) && (WD = null, (0, TD.x)(FD), gD(DD), !0)
    }
    async function JJ(DD, JD, FD, kD) {
      if (wD) return !1;
      let sD;
      wD = !0;
      try {
        sD = await async function(DD) {
          const {
            newPlayerDeal: JD,
            counted: FD
          } = await (0, SD.postJsonWithMetricsCookiesAndJsonResponse)(`${LD.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: DD
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: JD,
            counted: !0 === FD
          }
        }(JD.shownCount)
      } catch (UD) {
        return console.error("New player deal: counting a showing of its popup failed", UD), !1
      } finally {
        wD = !1
      }
      return (0, TD.J)(FD, sD.newPlayerDeal), sD.counted && null !== sD.newPlayerDeal && (WD = {
        accountId: kD,
        shownCount: sD.newPlayerDeal.shownCount
      }, "landingPage" === eD.e.get("gameState") && DJ(DD, sD.newPlayerDeal, kD)), !0
    }
    let FJ = null;

    function kJ(DD, JD, FD, sD, UD) {
      var xD;
      const {
        gameState: dD
      } = (0, eD.p)(["gameState"]), tD = "landingPage" === dD, {
        pointing: yD
      } = (0, ID.h)(), hD = (0, kD.useRef)(yD);
      hD.current = yD;
      const rD = (0, kD.useRef)(DD);
      rD.current = DD;
      const GD = (0, kD.useRef)(JD);
      GD.current = JD;
      const LD = (0, kD.useRef)(FD);
      LD.current = FD;
      const [SD, fD] = (0, kD.useState)(null), cD = (0, kD.useRef)(0), CD = (0, kD.useRef)(0), ZD = (0, kD.useRef)(!1), VD = (0, kD.useCallback)((DD => {
        "open" === function(DD) {
          const JD = DD ? (0, qD.getVisitSessionId)() : (0, qD.peekVisitSessionId)(),
            FD = null !== JD && JD === FJ ? "return" : "open";
          return FJ = JD, FD
        }(DD) && (ZD.current = !0), cD.current++, fD({
          seq: cD.current,
          kind: ZD.current ? "open" : "return"
        })
      }), []);
      (0, kD.useEffect)((() => {
        if (!tD) return void fD(null);
        VD(!0);
        const DD = () => {
          "visible" === document.visibilityState && VD(!0)
        };
        return document.addEventListener("visibilitychange", DD), () => {
          document.removeEventListener("visibilitychange", DD)
        }
      }), [tD, VD]);
      const bD = null !== (xD = null === DD || void 0 === DD ? void 0 : DD.endsAt) && void 0 !== xD ? xD : null;
      (0, kD.useEffect)((() => {
        if (!tD || null === bD) return;
        const DD = uD(bD) - Date.now();
        if (DD <= 0 || DD > BD.c) return;
        const JD = setTimeout((() => {
          VD(!1)
        }), DD);
        return () => {
          clearTimeout(JD)
        }
      }), [tD, bD, VD]);
      const TD = null !== DD && null !== sD && null === UD;
      (0, kD.useEffect)((() => {
        if (null === SD || !TD || CD.current >= SD.seq) return;
        const DD = () => cD.current === SD.seq && "landingPage" === eD.e.get("gameState"),
          JD = setTimeout((() => {
            const JD = rD.current,
              FD = GD.current;
            if (null === JD || null === FD || !DD()) return;
            CD.current = SD.seq;
            const kD = Date.now(),
              UD = AD(FD, sD);
            if (!(UD || zD(FD, {
                arrival: SD.kind,
                now: kD,
                endsAt: JD.endsAt,
                playedOnDevice: nD.h.getItem(jD.Nb) > 0
              }))) return void(ZD.current = !1);
            const xD = pD(FD, kD, JD.endsAt);
            QD(DD).then((async DD => {
              const JD = rD.current;
              DD && null !== JD && GD.current === FD && (!hD.current || xD || function(DD, JD) {
                return nD.h.getItem(XD + DD) === JD
              }(sD, FD.shownCount) ? UD ? DJ(JD, FD, sD) && (ZD.current = !1) : await JJ(JD, FD, LD.current, sD) && (ZD.current = !1) : function(DD, JD) {
                nD.h.setItem(XD + DD, JD)
              }(sD, FD.shownCount))
            }))
          }), vD);
        return () => {
          clearTimeout(JD)
        }
      }), [SD, TD, sD])
    }

    function sJ() {
      const {
        userContext: DD
      } = (0, VD.b)(), JD = (0, hD.usePurchasesAllowed)(), [FD, UD] = (0, kD.useState)(iD.j);
      (0, kD.useEffect)((() => (UD((0, iD.j)()), (0, iD.k)(UD))), []);
      const xD = (0, TD.e)(DD);
      ! function(DD, JD, FD) {
        const [UD, xD] = (0, kD.useState)(0);
        (0, kD.useEffect)((() => {
          if (!JD || null === DD) return;
          if (null !== FD) return void(0, TD.E)(DD, (0, iD.d)());
          if (null !== (0, TD.h)(DD)) return;
          let kD, UD = !1;
          return (0, GD.getBillingClient)().getOfferings(sD).then((JD => {
            let {
              offering: FD
            } = JD;
            (0, TD.E)(DD, null === FD ? [] : FD.packages.filter(rD.isPricedPackage))
          }), (DD => {
            console.error("New player deal: loading its prices failed", DD), UD || (kD = setTimeout((() => {
              xD((DD => DD + 1))
            }), PD))
          })), () => {
            UD = !0, clearTimeout(kD)
          }
        }), [DD, JD, FD, UD])
      }(xD, null !== (0, TD.l)(DD) && (JD || null !== FD), FD);
      const dD = (0, TD.Q)();
      return kJ(dD, (0, TD.l)(DD), DD, xD, FD),
        function() {
          const {
            userContext: DD
          } = (0, VD.b)(), {
            gameState: JD
          } = (0, eD.p)(["gameState"]);
          (0, kD.useEffect)((() => {
            if ("landingPage" !== JD || !DD.isLoggedIn()) return;
            const FD = (0, TD.g)(DD),
              kD = (0, ZD.w)((DD => FD.includes(DD.item)));
            null !== kD && ((0, tD.reportAnalyticsClick)({
              id: "store.login_resume",
              value: kD.item
            }), (0, ZD.m)({
              mode: "self",
              source: "loginResume",
              highlight: kD.item
            }))
          }), [DD, JD])
        }(),
        function(DD, JD, FD) {
          const sD = (0, kD.useRef)(null);
          (0, kD.useEffect)((() => {
            if (null === FD || null === DD || null === JD || sD.current === FD) return;
            sD.current = FD;
            const kD = DD.packs[0].pack;
            switch (FD.show) {
              case "popup":
                (0, TD.x)(JD), gD(DD);
                break;
              case "store":
                (0, ZD.m)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, ZD.m)({
                  mode: "self",
                  source: "loginResume",
                  highlight: kD.packageId
                });
                break;
              case "bought":
                (0, ZD.m)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, TD.u)(JD), (0, aD.e)(kD.gems);
                break;
              case "gift":
                (0, ZD.m)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, bD.g)()
            }
          }), [FD, DD, JD])
        }(dD, xD, FD), null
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
  38919: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);