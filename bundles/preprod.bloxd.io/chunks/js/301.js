export const id = 301;
export const ids = [301];
export const modules = {
  41699: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => ID
    });
    var TO = MO(63),
      SO = MO(2014);
    const HO = "newPlayerDeal",
      IO = 36e5,
      uO = [4, 12, 20, 20, 30];
    const kO = 12 * IO;

    function aO(OO) {
      return OO - kO
    }

    function QO(OO, DO, MO) {
      const TO = aO(MO);
      return DO >= TO && DO < MO && (null === OO.lastShownAt || OO.lastShownAt < TO)
    }

    function LO(OO, DO) {
      const {
        arrival: MO,
        now: TO,
        endsAt: SO,
        playedOnDevice: HO
      } = DO;
      return !(TO >= SO || !HO) && (!(!QO(OO, TO, SO) && 0 !== OO.shownCount && null !== OO.lastShownAt) || "open" === MO && TO - OO.lastShownAt >= (kO = OO.shownCount, uO[Math.min(Math.max(kO, 1), uO.length) - 1] * IO));
      var kO
    }
    var gO = MO(383),
      zO = MO(1960),
      EO = MO(13),
      PO = MO(2146),
      xO = MO(2685),
      XO = MO(4652),
      pO = MO(4654),
      wO = MO(2622),
      CO = MO(1501),
      ZO = MO(1415);
    var KO = MO(1804),
      UO = MO(27),
      sO = MO(1173),
      AO = MO(3140),
      RO = MO(4466),
      jO = MO(1809),
      eO = MO(4474),
      yO = MO(3204),
      iO = MO(1410),
      YO = MO(6734),
      WO = MO(4529),
      fO = MO(4538),
      NO = MO(1489),
      lO = MO(1940),
      dO = MO(1602),
      qO = MO(4970),
      hO = MO(39090),
      rO = MO(4547),
      cO = MO(39098),
      JO = MO(1386);

    function BO(OO) {
      let {
        shownView: DO,
        close: MO,
        shownAt: SO
      } = OO;
      const {
        t: HO
      } = (0, NO.E)(), IO = (0, WO.P)(), {
        purchaseUnderWay: uO,
        notice: kO,
        needsLogin: aO,
        buyPack: QO
      } = (0, cO.f)("popup", (() => {
        MO(!1)
      })), LO = null === IO;
      (0, TO.useEffect)((() => {
        LO && MO(!1)
      }), [LO, MO]);
      const gO = null !== IO && void 0 !== IO ? IO : DO;
      (0, TO.useLayoutEffect)((() => {
        SO.current = performance.now()
      }), [SO]);
      const zO = OO => {
        (0, rO.l)(SO.current, performance.now()) || OO()
      };
      return (0, JO.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, JO.jsx)(dO.b, {
          children: HO("newPlayerDeal:title")
        }), (0, JO.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: HO("newPlayerDeal:samePrice")
        }), (0, JO.jsx)(hO.c, {
          className: "NewPlayerDealClockBig",
          endsAt: gO.endsAt,
          children: (0, JO.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: HO("newPlayerDeal:limit")
          })
        }), (0, JO.jsx)(hO.f, {
          view: gO,
          needsLogin: aO,
          busy: uO,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: OO => {
            zO((() => {
              QO(gO, OO)
            }))
          }
        }), (0, JO.jsx)(qO.b, {
          notice: kO,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        }), (0, JO.jsx)(lO.i, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            zO((() => {
              MO(!0)
            }))
          },
          children: HO("newPlayerDeal:noThanks")
        })]
      })
    }

    function mO(OO) {
      let {
        arm: DO,
        children: MO
      } = OO;
      return (0, TO.useEffect)((() => {
        (0, WO.I)(!0)
      }), []), (0, WO.R)(DO, "popup"), MO
    }

    function FO(OO) {
      let DO = null;
      const MO = {
        current: 1 / 0
      };
      let TO = () => {};
      KO.NotificationProvider.showCustomPopup({
        body: SO => (TO = SO, (0, JO.jsx)(mO, {
          arm: OO.arm,
          children: (0, JO.jsx)(BO, {
            shownView: OO,
            close: OO => {
              DO ??= OO, SO()
            },
            shownAt: MO
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, rO.l)(MO.current, performance.now()) || TO()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((MO => {
        (0, WO.I)(!1), !1 !== DO && "notificationTornDown" !== MO && (0, WO.D)("new_player_deal.close", (0, rO.c)(OO.arm, "popup"))
      }))
    }
    const tO = 2500,
      oO = 6e4;
    const vO = 500,
      VO = 6e4;

    function bO(OO) {
      const DO = Date.now() + VO;
      return new Promise((MO => {
        const TO = () => {
          OO() ? (0, eO.e)() || KO.NotificationProvider.hasPopup() || (0, jO.k)() || (0, WO.v)() || (0, PO.w)() ? Date.now() > DO ? MO(!1) : setTimeout(TO, vO) : MO(!0) : MO(!1)
        };
        TO()
      }))
    }
    const GO = "newPlayerDealPointerDeferred_";
    let nO = !1,
      OD = null;

    function DD(OO, DO) {
      var MO;
      return (null === (MO = OD) || void 0 === MO ? void 0 : MO.accountId) === DO && OD.shownCount === OO.shownCount
    }

    function MD(OO, DO, MO) {
      return !!DD(DO, MO) && (OD = null, (0, WO.A)(MO), FO(OO), !0)
    }
    async function TD(OO, DO, MO, TO) {
      if (nO) return !1;
      let SO;
      nO = !0;
      try {
        SO = await async function(OO) {
          const {
            newPlayerDeal: DO,
            counted: MO
          } = await (0, ZO.postJsonWithMetricsCookiesAndJsonResponse)(`${CO.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: OO
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: DO,
            counted: !0 === MO
          }
        }(DO.shownCount)
      } catch (HO) {
        return console.error("New player deal: counting a showing of its popup failed", HO), !1
      } finally {
        nO = !1
      }
      return (0, WO.M)(MO, SO.newPlayerDeal), SO.counted && null !== SO.newPlayerDeal && (OD = {
        accountId: TO,
        shownCount: SO.newPlayerDeal.shownCount
      }, (0, AO.j)() && MD(OO, SO.newPlayerDeal, TO)), !0
    }
    let SD = null;

    function HD(OO, DO, MO, HO, IO) {
      var uO;
      const {
        gameState: kO
      } = (0, EO.n)(["gameState"]), zO = (0, AO.c)(kO, (0, SO.s)().pathname), {
        pointing: PO
      } = (0, RO.i)(), xO = (0, TO.useRef)(PO);
      xO.current = PO;
      const XO = (0, TO.useRef)(OO);
      XO.current = OO;
      const pO = (0, TO.useRef)(DO);
      pO.current = DO;
      const CO = (0, TO.useRef)(MO);
      CO.current = MO;
      const [ZO, KO] = (0, TO.useState)(null), jO = (0, TO.useRef)(0), eO = (0, TO.useRef)(0), yO = (0, TO.useRef)(!1), iO = (0, TO.useCallback)((OO => {
        "open" === function(OO) {
          const DO = OO ? (0, sO.getVisitSessionId)() : (0, sO.peekVisitSessionId)(),
            MO = null !== DO && DO === SD ? "return" : "open";
          return SD = DO, MO
        }(OO) && (yO.current = !0), jO.current++, KO({
          seq: jO.current,
          kind: yO.current ? "open" : "return"
        })
      }), []);
      (0, TO.useEffect)((() => {
        if (!zO) return void KO(null);
        iO(!0);
        const OO = () => {
          "visible" === document.visibilityState && iO(!0)
        };
        return document.addEventListener("visibilitychange", OO), () => {
          document.removeEventListener("visibilitychange", OO)
        }
      }), [zO, iO]);
      const YO = null !== (uO = null === OO || void 0 === OO ? void 0 : OO.endsAt) && void 0 !== uO ? uO : null;
      (0, TO.useEffect)((() => {
        if (!zO || null === YO) return;
        const OO = aO(YO) - Date.now();
        if (OO <= 0 || OO > wO.e) return;
        const DO = setTimeout((() => {
          iO(!1)
        }), OO);
        return () => {
          clearTimeout(DO)
        }
      }), [zO, YO, iO]);
      const WO = null !== OO && null !== HO && null === IO;
      (0, TO.useEffect)((() => {
        if (null === ZO || !WO || eO.current >= ZO.seq) return;
        const OO = () => jO.current === ZO.seq && (0, AO.j)(),
          DO = setTimeout((() => {
            const DO = XO.current,
              MO = pO.current;
            if (null === DO || null === MO || !OO()) return;
            eO.current = ZO.seq;
            const TO = Date.now(),
              SO = DD(MO, HO);
            if (!(SO || LO(MO, {
                arrival: ZO.kind,
                now: TO,
                endsAt: DO.endsAt,
                playedOnDevice: UO.g.getItem(gO.ec) > 0
              }))) return void(yO.current = !1);
            const IO = QO(MO, TO, DO.endsAt);
            bO(OO).then((async OO => {
              const DO = XO.current;
              OO && null !== DO && pO.current === MO && (!xO.current || IO || function(OO, DO) {
                return UO.g.getItem(GO + OO) === DO
              }(HO, MO.shownCount) ? SO ? MD(DO, MO, HO) && (yO.current = !1) : await TD(DO, MO, CO.current, HO) && (yO.current = !1) : function(OO, DO) {
                UO.g.setItem(GO + OO, DO)
              }(HO, MO.shownCount))
            }))
          }), tO);
        return () => {
          clearTimeout(DO)
        }
      }), [ZO, WO, HO])
    }

    function ID() {
      const {
        userContext: OO
      } = (0, iO.d)(), DO = (0, xO.usePurchasesAllowed)(), [MO, SO] = (0, TO.useState)(fO.l);
      (0, TO.useEffect)((() => (SO((0, fO.l)()), (0, fO.o)(SO))), []);
      const IO = (0, WO.e)(OO);
      ! function(OO, DO, MO) {
        const [SO, IO] = (0, TO.useState)(0);
        (0, TO.useEffect)((() => {
          if (!DO || null === OO) return;
          if (null !== MO) return void(0, WO.F)(OO, (0, fO.h)());
          if (null !== (0, WO.l)(OO)) return;
          let TO, SO = !1;
          return (0, pO.getBillingClient)().getOfferings(HO).then((DO => {
            let {
              offering: MO
            } = DO;
            (0, WO.F)(OO, null === MO ? [] : MO.packages.filter(XO.i))
          }), (OO => {
            console.error("New player deal: loading its prices failed", OO), SO || (TO = setTimeout((() => {
              IO((OO => OO + 1))
            }), oO))
          })), () => {
            SO = !0, clearTimeout(TO)
          }
        }), [OO, DO, MO, SO])
      }(IO, null !== (0, WO.m)(OO) && (DO || null !== MO), MO);
      const uO = (0, WO.P)();
      return HD(uO, (0, WO.m)(OO), OO, IO, MO),
        function() {
          const {
            userContext: OO
          } = (0, iO.d)(), {
            gameState: DO
          } = (0, EO.n)(["gameState"]);
          (0, TO.useEffect)((() => {
            if ("landingPage" !== DO || !OO.isLoggedIn()) return;
            const MO = (0, WO.i)(OO),
              TO = (0, yO.E)((OO => MO.includes(OO.item)));
            null !== TO && ((0, zO.reportAnalyticsClick)({
              id: "store.login_resume",
              value: TO.item
            }), (0, yO.s)({
              mode: "self",
              source: "loginResume",
              highlight: TO.item
            }))
          }), [OO, DO])
        }(),
        function(OO, DO, MO) {
          const SO = (0, TO.useRef)(null);
          (0, TO.useEffect)((() => {
            if (null === MO || null === OO || null === DO || SO.current === MO) return;
            SO.current = MO;
            const TO = OO.packs[0].pack;
            switch (MO.show) {
              case "popup":
                (0, WO.A)(DO), FO(OO);
                break;
              case "store":
                (0, yO.s)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, yO.s)({
                  mode: "self",
                  source: "loginResume",
                  highlight: TO.packageId
                });
                break;
              case "bought":
                (0, yO.s)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, WO.z)(DO), (0, cO.d)(TO.gems);
                break;
              case "gift":
                (0, yO.s)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, YO.g)()
            }
          }), [MO, OO, DO])
        }(uO, IO, MO), null
    }
  },
  39090: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => PO,
      f: () => XO
    });
    MO(39094);
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(1489),
      uO = MO(1564),
      kO = MO(1940),
      aO = MO(4557),
      QO = MO(1844),
      LO = MO(4203),
      gO = MO(4937),
      zO = MO(3208),
      EO = MO(1386);

    function PO(OO) {
      let {
        endsAt: DO,
        className: MO,
        children: TO
      } = OO;
      return (0, EO.jsxs)(uO.b, {
        level: 2,
        as: "span",
        className: HO()("NewPlayerDealClock", MO),
        children: [(0, EO.jsx)(QO.b, {
          name: "hourglass"
        }), (0, EO.jsx)(aO.f, {
          toTime: DO
        }), TO]
      })
    }

    function xO(OO) {
      let {
        offered: DO,
        needsLogin: MO,
        busy: TO,
        highlight: SO,
        lit: aO,
        onBuy: QO
      } = OO;
      const {
        t: PO
      } = (0, IO.E)(), {
        pack: xO
      } = DO, XO = (0, gO.e)(DO.package), pO = PO("newPlayerDeal:split", {
        usual: xO.usualGems.toLocaleString(),
        bonus: (xO.gems - xO.usualGems).toLocaleString()
      });
      return (0, EO.jsxs)(uO.b, {
        level: 2,
        className: HO()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: SO
        }),
        children: [(0, EO.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [aO && (0, EO.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, EO.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, EO.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, EO.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, EO.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, EO.jsx)("img", {
            src: zO.b[DO.tier],
            alt: "",
            draggable: !1
          }), (0, EO.jsx)(uO.b, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: PO("newPlayerDeal:tag")
          })]
        }), (0, EO.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, EO.jsx)(LO.j, {
            className: "NewPlayerDealPackAmount",
            amount: xO.gems
          }), aO && (0, EO.jsx)(uO.b, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: pO
          }), !aO && (0, EO.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: pO
          })]
        }), (0, EO.jsx)(kO.m, {
          className: "NewPlayerDealBuy",
          loading: TO,
          onClick: QO,
          ariaLabel: PO("newPlayerDeal:buyLabel", {
            amount: xO.gems.toLocaleString(),
            price: XO
          }),
          children: PO(MO ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: XO
          })
        })]
      })
    }

    function XO(OO) {
      let {
        view: DO,
        needsLogin: MO,
        busy: SO,
        highlight: kO,
        lit: aO = !1,
        limitBelow: QO = !0,
        onBuy: LO
      } = OO;
      const {
        t: gO
      } = (0, IO.E)();
      return (0, EO.jsxs)("div", {
        className: HO()("NewPlayerDealPacks", DO.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [DO.packs.map(((OO, DO) => (0, EO.jsxs)(TO.Fragment, {
          children: [DO > 0 && (0, EO.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, EO.jsx)("i", {})
          }), (0, EO.jsx)(xO, {
            offered: OO,
            needsLogin: MO,
            busy: SO,
            highlight: kO === OO.pack.packageId,
            lit: aO,
            onBuy: () => {
              LO(OO)
            }
          })]
        }, OO.pack.packageId))), QO && (0, EO.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, EO.jsx)(uO.b, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: gO("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  39098: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => UO,
      f: () => AO
    });
    MO(39094);
    var TO = MO(4636),
      SO = MO(1960),
      HO = MO(4626),
      IO = MO(4674),
      uO = MO(4737),
      kO = MO(4654),
      aO = MO(1489),
      QO = MO(1804),
      LO = MO(1410),
      gO = MO(1940),
      zO = MO(1844),
      EO = MO(4203),
      PO = MO(4571),
      xO = MO(4688),
      XO = MO(4529),
      pO = MO(4538),
      wO = MO(4547),
      CO = MO(1386);
    const ZO = new uO.c(kO.getBillingClient, kO.addPurchaseRecordListener);

    function KO(OO, DO) {
      return (null === OO || !(0, XO.r)(OO)) && ((0, SO.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${DO.pack.packageId}`
      }), null !== OO && (0, XO.z)(OO), (0, xO.t)() || UO(DO.pack.gems), !0)
    }

    function UO(OO) {
      QO.NotificationProvider.showCustomPopup({
        body: DO => (0, CO.jsx)(sO, {
          gems: OO,
          close: DO
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function sO(OO) {
      let {
        gems: DO,
        close: MO
      } = OO;
      const {
        t: TO
      } = (0, aO.E)();
      return (0, CO.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, CO.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, CO.jsx)(zO.b, {
            name: "circle-check"
          }), (0, CO.jsx)(EO.j, {
            amount: DO
          }), (0, CO.jsx)("span", {
            children: TO("newPlayerDeal:added")
          })]
        }), (0, CO.jsx)(gO.m, {
          className: "NewPlayerDealAddedOk",
          onClick: MO,
          children: TO("general:ok")
        })]
      })
    }

    function AO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: MO
      } = (0, LO.d)(), SO = (OO, MO) => {
        DO(), (0, HO.d)(OO, MO, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: uO,
        notice: aO,
        buy: QO
      } = (0, IO.c)(SO), gO = (0, kO.usePageBillingEligible)(MO), zO = (0, pO.l)(), EO = null === zO ? !gO : zO.guest && !MO.isLoggedIn();
      return {
        purchaseUnderWay: uO,
        notice: aO,
        needsLogin: EO,
        buyPack: function(DO, HO) {
          (0, XO.D)("new_player_deal.buy", (0, wO.c)(DO.arm, OO, HO.pack.packageId)), null === zO ? QO(function(OO) {
            return {
              sku: OO.pack.packageId,
              tier: OO.tier,
              amount: OO.pack.gems,
              bonusPercent: 0,
              package: OO.package
            }
          }(HO), null, "newPlayerDeal", {
            followPending: !1
          }).then((OO => {
            ! function(OO, DO, MO) {
              const SO = (0, XO.e)(DO);
              switch (OO.kind) {
                case "completed":
                  KO(SO, MO);
                  break;
                case "pending":
                case "blocked":
                  ZO.followForPage(OO.intentId, (() => {
                    PO.premiumCurrencyWalletStore.refresh(), KO(SO, MO)
                  }));
                  break;
                case "unknownPackage":
                  (0, XO.M)(DO, null);
                  break;
                case "failed":
                  OO.errorKey === TO.d.newPlayerDealUnavailable && (0, XO.M)(DO, null)
              }
            }(OO, MO, HO)
          })) : EO ? SO(HO.pack.packageId, null) : KO((0, XO.e)(MO), HO) && (0, xO.t)() && (0, xO.H)({
            amount: HO.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: HO.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  39094: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);