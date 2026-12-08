export const id = 253;
export const ids = [253];
export const modules = {
  39991: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => RJ
    });
    var AP = RP(71);
    const fP = "newPlayerDeal",
      sP = 36e5,
      SP = [4, 12, 20, 20, 30];
    const GP = 12 * sP;

    function lP(PP) {
      return PP - GP
    }

    function wP(PP, JP, RP) {
      const AP = lP(RP);
      return JP >= AP && JP < RP && (null === PP.lastShownAt || PP.lastShownAt < AP)
    }

    function IP(PP, JP) {
      const {
        arrival: RP,
        now: AP,
        endsAt: fP,
        playedOnDevice: GP
      } = JP;
      return !(AP >= fP || !GP) && (!(!wP(PP, AP, fP) && 0 !== PP.shownCount && null !== PP.lastShownAt) || "open" === RP && AP - PP.lastShownAt >= (lP = PP.shownCount, SP[Math.min(Math.max(lP, 1), SP.length) - 1] * sP));
      var lP
    }
    var gP = RP(445),
      jP = RP(1826),
      vP = RP(16),
      yP = RP(2492),
      zP = RP(4287),
      pP = RP(4293),
      xP = RP(2430),
      LP = RP(1453),
      HP = RP(1364);
    var ZP = RP(1658),
      nP = RP(36),
      DP = RP(1070),
      TP = RP(4107),
      hP = RP(1664),
      aP = RP(4113),
      YP = RP(2869),
      iP = RP(1357),
      WP = RP(5901),
      mP = RP(4176),
      OP = RP(4185),
      rP = RP(1442),
      XP = RP(1784),
      oP = RP(4523),
      NP = RP(37200),
      cP = RP(4188),
      FP = RP(37209),
      kP = RP(1536);

    function qP(PP) {
      let {
        shownView: JP,
        close: RP,
        shownAt: fP
      } = PP;
      const {
        t: sP
      } = (0, rP.A)(), SP = (0, mP.M)(), {
        purchaseUnderWay: GP,
        notice: lP,
        needsLogin: wP,
        buyPack: IP
      } = (0, FP.g)("popup", (() => {
        RP(!1)
      })), gP = null === SP;
      (0, AP.useEffect)((() => {
        gP && RP(!1)
      }), [gP, RP]);
      const jP = null !== SP && void 0 !== SP ? SP : JP;
      (0, AP.useLayoutEffect)((() => {
        fP.current = performance.now()
      }), [fP]);
      const vP = PP => {
        (0, cP.k)(fP.current, performance.now()) || PP()
      };
      return (0, kP.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, kP.jsx)("div", {
          className: "NewPlayerDealPopupTitle",
          children: sP("newPlayerDeal:title")
        }), (0, kP.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: sP("newPlayerDeal:samePrice")
        }), (0, kP.jsx)(NP.d, {
          className: "NewPlayerDealClockBig",
          endsAt: jP.endsAt,
          children: (0, kP.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: sP("newPlayerDeal:limit")
          })
        }), (0, kP.jsx)(NP.g, {
          view: jP,
          needsLogin: wP,
          busy: GP,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: PP => {
            vP((() => {
              IP(jP, PP)
            }))
          }
        }), (0, kP.jsx)(oP.h, {
          notice: lP,
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, kP.jsx)(XP.f, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            vP((() => {
              RP(!0)
            }))
          },
          children: sP("newPlayerDeal:noThanks")
        })]
      })
    }

    function eP(PP) {
      let {
        arm: JP,
        children: RP
      } = PP;
      return (0, AP.useEffect)((() => {
        (0, mP.F)(!0)
      }), []), (0, mP.N)(JP, "popup"), RP
    }

    function dP(PP) {
      let JP = null;
      const RP = {
        current: 1 / 0
      };
      let AP = () => {};
      ZP.NotificationProvider.showCustomPopup({
        body: fP => (AP = fP, (0, kP.jsx)(eP, {
          arm: PP.arm,
          children: (0, kP.jsx)(qP, {
            shownView: PP,
            close: PP => {
              JP ??= PP, fP()
            },
            shownAt: RP
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, cP.k)(RP.current, performance.now()) || AP()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((RP => {
        (0, mP.F)(!1), !1 !== JP && "notificationTornDown" !== RP && (0, mP.B)("new_player_deal.close", (0, cP.d)(PP.arm, "popup"))
      }))
    }
    const KP = 2500,
      BP = 6e4;
    const QP = 500,
      CP = 6e4;

    function MP(PP) {
      const JP = Date.now() + CP;
      return new Promise((RP => {
        const AP = () => {
          PP() ? (0, aP.d)() || ZP.NotificationProvider.hasPopup() || (0, hP.n)() || (0, mP.n)() || null !== vP.e.get("openEverythingMenuName") ? Date.now() > JP ? RP(!1) : setTimeout(AP, QP) : RP(!0) : RP(!1)
        };
        AP()
      }))
    }
    const UP = "newPlayerDealPointerDeferred_";
    let tP = !1,
      bP = null;

    function VP(PP, JP) {
      var RP;
      return (null === (RP = bP) || void 0 === RP ? void 0 : RP.accountId) === JP && bP.shownCount === PP.shownCount
    }

    function EP(PP, JP, RP) {
      return !!VP(JP, RP) && (bP = null, (0, mP.t)(RP), dP(PP), !0)
    }
    async function uP(PP, JP, RP, AP) {
      if (tP) return !1;
      let fP;
      tP = !0;
      try {
        fP = await async function(PP) {
          const {
            newPlayerDeal: JP,
            counted: RP
          } = await (0, HP.postJsonWithMetricsCookiesAndJsonResponse)(`${LP.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: PP
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: JP,
            counted: !0 === RP
          }
        }(JP.shownCount)
      } catch (sP) {
        return console.error("New player deal: counting a showing of its popup failed", sP), !1
      } finally {
        tP = !1
      }
      return (0, mP.I)(RP, fP.newPlayerDeal), fP.counted && null !== fP.newPlayerDeal && (bP = {
        accountId: AP,
        shownCount: fP.newPlayerDeal.shownCount
      }, "landingPage" === vP.e.get("gameState") && EP(PP, fP.newPlayerDeal, AP)), !0
    }
    let PJ = null;

    function JJ(PP, JP, RP, fP, sP) {
      var SP;
      const {
        gameState: GP
      } = (0, vP.q)(["gameState"]), jP = "landingPage" === GP, {
        pointing: yP
      } = (0, TP.k)(), zP = (0, AP.useRef)(yP);
      zP.current = yP;
      const pP = (0, AP.useRef)(PP);
      pP.current = PP;
      const LP = (0, AP.useRef)(JP);
      LP.current = JP;
      const HP = (0, AP.useRef)(RP);
      HP.current = RP;
      const [ZP, hP] = (0, AP.useState)(null), aP = (0, AP.useRef)(0), YP = (0, AP.useRef)(0), iP = (0, AP.useRef)(!1), WP = (0, AP.useCallback)((PP => {
        "open" === function(PP) {
          const JP = PP ? (0, DP.getVisitSessionId)() : (0, DP.peekVisitSessionId)(),
            RP = null !== JP && JP === PJ ? "return" : "open";
          return PJ = JP, RP
        }(PP) && (iP.current = !0), aP.current++, hP({
          seq: aP.current,
          kind: iP.current ? "open" : "return"
        })
      }), []);
      (0, AP.useEffect)((() => {
        if (!jP) return void hP(null);
        WP(!0);
        const PP = () => {
          "visible" === document.visibilityState && WP(!0)
        };
        return document.addEventListener("visibilitychange", PP), () => {
          document.removeEventListener("visibilitychange", PP)
        }
      }), [jP, WP]);
      const mP = null !== (SP = null === PP || void 0 === PP ? void 0 : PP.endsAt) && void 0 !== SP ? SP : null;
      (0, AP.useEffect)((() => {
        if (!jP || null === mP) return;
        const PP = lP(mP) - Date.now();
        if (PP <= 0 || PP > xP.c) return;
        const JP = setTimeout((() => {
          WP(!1)
        }), PP);
        return () => {
          clearTimeout(JP)
        }
      }), [jP, mP, WP]);
      const OP = null !== PP && null !== fP && null === sP;
      (0, AP.useEffect)((() => {
        if (null === ZP || !OP || YP.current >= ZP.seq) return;
        const PP = () => aP.current === ZP.seq && "landingPage" === vP.e.get("gameState"),
          JP = setTimeout((() => {
            const JP = pP.current,
              RP = LP.current;
            if (null === JP || null === RP || !PP()) return;
            YP.current = ZP.seq;
            const AP = Date.now(),
              sP = VP(RP, fP);
            if (!(sP || IP(RP, {
                arrival: ZP.kind,
                now: AP,
                endsAt: JP.endsAt,
                playedOnDevice: nP.h.getItem(gP.Sb) > 0
              }))) return void(iP.current = !1);
            const SP = wP(RP, AP, JP.endsAt);
            MP(PP).then((async PP => {
              const JP = pP.current;
              PP && null !== JP && LP.current === RP && (!zP.current || SP || function(PP, JP) {
                return nP.h.getItem(UP + PP) === JP
              }(fP, RP.shownCount) ? sP ? EP(JP, RP, fP) && (iP.current = !1) : await uP(JP, RP, HP.current, fP) && (iP.current = !1) : function(PP, JP) {
                nP.h.setItem(UP + PP, JP)
              }(fP, RP.shownCount))
            }))
          }), KP);
        return () => {
          clearTimeout(JP)
        }
      }), [ZP, OP, fP])
    }

    function RJ() {
      const {
        userContext: PP
      } = (0, iP.e)(), JP = (0, yP.usePurchasesAllowed)(), [RP, sP] = (0, AP.useState)(OP.j);
      (0, AP.useEffect)((() => (sP((0, OP.j)()), (0, OP.m)(sP))), []);
      const SP = (0, mP.b)(PP);
      ! function(PP, JP, RP) {
        const [sP, SP] = (0, AP.useState)(0);
        (0, AP.useEffect)((() => {
          if (!JP || null === PP) return;
          if (null !== RP) return void(0, mP.D)(PP, (0, OP.e)());
          if (null !== (0, mP.d)(PP)) return;
          let AP, sP = !1;
          return (0, pP.getBillingClient)().getOfferings(fP).then((JP => {
            let {
              offering: RP
            } = JP;
            (0, mP.D)(PP, null === RP ? [] : RP.packages.filter(zP.isPricedPackage))
          }), (PP => {
            console.error("New player deal: loading its prices failed", PP), sP || (AP = setTimeout((() => {
              SP((PP => PP + 1))
            }), BP))
          })), () => {
            sP = !0, clearTimeout(AP)
          }
        }), [PP, JP, RP, sP])
      }(SP, null !== (0, mP.f)(PP) && (JP || null !== RP), RP);
      const GP = (0, mP.M)();
      return JJ(GP, (0, mP.f)(PP), PP, SP, RP),
        function() {
          const {
            userContext: PP
          } = (0, iP.e)(), {
            gameState: JP
          } = (0, vP.q)(["gameState"]);
          (0, AP.useEffect)((() => {
            if ("landingPage" !== JP || !PP.isLoggedIn()) return;
            const RP = (0, mP.c)(PP),
              AP = (0, YP.B)((PP => RP.includes(PP.item)));
            null !== AP && ((0, jP.reportAnalyticsClick)({
              id: "store.login_resume",
              value: AP.item
            }), (0, YP.o)({
              mode: "self",
              source: "loginResume",
              highlight: AP.item
            }))
          }), [PP, JP])
        }(),
        function(PP, JP, RP) {
          const fP = (0, AP.useRef)(null);
          (0, AP.useEffect)((() => {
            if (null === RP || null === PP || null === JP || fP.current === RP) return;
            fP.current = RP;
            const AP = PP.packs[0].pack;
            switch (RP.show) {
              case "popup":
                (0, mP.t)(JP), dP(PP);
                break;
              case "store":
                (0, YP.o)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, YP.o)({
                  mode: "self",
                  source: "loginResume",
                  highlight: AP.packageId
                });
                break;
              case "bought":
                (0, YP.o)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, mP.r)(JP), (0, FP.c)(AP.gems);
                break;
              case "gift":
                (0, YP.o)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, WP.f)()
            }
          }), [RP, PP, JP])
        }(GP, SP, RP), null
    }
  },
  37200: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => yP,
      g: () => pP
    });
    RP(37202);
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(1442),
      GP = RP(1784),
      lP = RP(4194),
      wP = RP(1706),
      IP = RP(3825),
      gP = RP(4502),
      jP = RP(2876),
      vP = RP(1536);

    function yP(PP) {
      let {
        endsAt: JP,
        className: RP,
        children: AP
      } = PP;
      return (0, vP.jsxs)("span", {
        className: sP()("NewPlayerDealClock", RP),
        children: [(0, vP.jsx)(wP.b, {
          name: "hourglass"
        }), (0, vP.jsx)(lP.f, {
          toTime: JP
        }), AP]
      })
    }

    function zP(PP) {
      let {
        offered: JP,
        needsLogin: RP,
        busy: AP,
        highlight: fP,
        lit: lP,
        onBuy: wP
      } = PP;
      const {
        t: yP
      } = (0, SP.A)(), {
        pack: zP
      } = JP, pP = (0, gP.c)(JP.package);
      return (0, vP.jsxs)("div", {
        className: sP()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: fP
        }),
        children: [(0, vP.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [lP && (0, vP.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, vP.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, vP.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, vP.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, vP.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, vP.jsx)("img", {
            src: jP.e[JP.tier],
            alt: "",
            draggable: !1
          }), (0, vP.jsx)("span", {
            className: "NewPlayerDealTag",
            children: yP("newPlayerDeal:tag")
          })]
        }), (0, vP.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, vP.jsx)(IP.c, {
            className: "NewPlayerDealPackAmount",
            amount: zP.gems
          }), (0, vP.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: yP("newPlayerDeal:split", {
              usual: zP.usualGems.toLocaleString(),
              bonus: (zP.gems - zP.usualGems).toLocaleString()
            })
          })]
        }), (0, vP.jsx)(GP.j, {
          className: "NewPlayerDealBuy",
          loading: AP,
          onClick: wP,
          ariaLabel: yP("newPlayerDeal:buyLabel", {
            amount: zP.gems.toLocaleString(),
            price: pP
          }),
          children: yP(RP ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: pP
          })
        })]
      })
    }

    function pP(PP) {
      let {
        view: JP,
        needsLogin: RP,
        busy: fP,
        highlight: GP,
        lit: lP = !1,
        limitBelow: wP = !0,
        onBuy: IP
      } = PP;
      const {
        t: gP
      } = (0, SP.A)();
      return (0, vP.jsxs)("div", {
        className: sP()("NewPlayerDealPacks", JP.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [JP.packs.map(((PP, JP) => (0, vP.jsxs)(AP.Fragment, {
          children: [JP > 0 && (0, vP.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, vP.jsx)("i", {})
          }), (0, vP.jsx)(zP, {
            offered: PP,
            needsLogin: RP,
            busy: fP,
            highlight: GP === PP.pack.packageId,
            lit: lP,
            onBuy: () => {
              IP(PP)
            }
          })]
        }, PP.pack.packageId))), wP && (0, vP.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, vP.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: gP("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  37209: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => DP,
      g: () => hP
    });
    RP(37202);
    var AP = RP(4275),
      fP = RP(1826),
      sP = RP(4262),
      SP = RP(4313),
      GP = RP(4347),
      lP = RP(4293),
      wP = RP(1442),
      IP = RP(1658),
      gP = RP(1357),
      jP = RP(1784),
      vP = RP(1706),
      yP = RP(3825),
      zP = RP(4214),
      pP = RP(4176),
      xP = RP(4185),
      LP = RP(4188),
      HP = RP(1536);
    const ZP = new GP.d(lP.getBillingClient, lP.addPurchaseRecordListener);

    function nP(PP, JP) {
      null !== PP && (0, pP.k)(PP) || ((0, fP.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${JP.pack.packageId}`
      }), null !== PP && (0, pP.r)(PP), DP(JP.pack.gems))
    }

    function DP(PP) {
      IP.NotificationProvider.showCustomPopup({
        body: JP => (0, HP.jsx)(TP, {
          gems: PP,
          close: JP
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function TP(PP) {
      let {
        gems: JP,
        close: RP
      } = PP;
      const {
        t: AP
      } = (0, wP.A)();
      return (0, HP.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, HP.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, HP.jsx)(vP.b, {
            name: "circle-check"
          }), (0, HP.jsx)(yP.c, {
            amount: JP
          }), (0, HP.jsx)("span", {
            children: AP("newPlayerDeal:added")
          })]
        }), (0, HP.jsx)(jP.j, {
          className: "NewPlayerDealAddedOk",
          onClick: RP,
          children: AP("general:ok")
        })]
      })
    }

    function hP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: RP
      } = (0, gP.e)(), fP = (PP, RP) => {
        JP(), (0, sP.b)(PP, RP, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: GP,
        notice: wP,
        buy: IP
      } = (0, SP.d)(fP), jP = (0, lP.usePageBillingEligible)(RP), vP = (0, xP.j)(), yP = null === vP ? !jP : vP.guest && !RP.isLoggedIn();
      return {
        purchaseUnderWay: GP,
        notice: wP,
        needsLogin: yP,
        buyPack: function(JP, sP) {
          (0, pP.B)("new_player_deal.buy", (0, LP.d)(JP.arm, PP, sP.pack.packageId)), null === vP ? IP(function(PP) {
            return {
              sku: PP.pack.packageId,
              tier: PP.tier,
              amount: PP.pack.gems,
              bonusPercent: 0,
              package: PP.package
            }
          }(sP), null, "newPlayerDeal", {
            followPending: !1
          }).then((PP => {
            ! function(PP, JP, RP) {
              const fP = (0, pP.b)(JP);
              switch (PP.kind) {
                case "completed":
                  nP(fP, RP);
                  break;
                case "pending":
                case "blocked":
                  ZP.followForPage(PP.intentId, (() => {
                    zP.premiumCurrencyWalletStore.refresh(), nP(fP, RP)
                  }));
                  break;
                case "unknownPackage":
                  (0, pP.I)(JP, null);
                  break;
                case "failed":
                  PP.errorKey === AP.b.newPlayerDealUnavailable && (0, pP.I)(JP, null)
              }
            }(PP, RP, sP)
          })) : yP ? fP(sP.pack.packageId, null) : nP((0, pP.b)(RP), sP)
        }
      }
    }
  },
  37202: () => {}
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);