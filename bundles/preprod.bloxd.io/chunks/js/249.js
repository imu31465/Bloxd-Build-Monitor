export const id = 249;
export const ids = [249];
export const modules = {
  39437: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => sR
    });
    var WI = sI(73);
    const QI = "newPlayerDeal",
      TI = 36e5,
      eI = [4, 12, 20, 20, 30];
    const gI = 12 * TI;

    function MI(II) {
      return II - gI
    }

    function OI(II, RI, sI) {
      const WI = MI(sI);
      return RI >= WI && RI < sI && (null === II.lastShownAt || II.lastShownAt < WI)
    }

    function lI(II, RI) {
      const {
        arrival: sI,
        now: WI,
        endsAt: QI,
        playedOnDevice: gI
      } = RI;
      return !(WI >= QI || !gI) && (!(!OI(II, WI, QI) && 0 !== II.shownCount && null !== II.lastShownAt) || "open" === sI && WI - II.lastShownAt >= (MI = II.shownCount, eI[Math.min(Math.max(MI, 1), eI.length) - 1] * TI));
      var MI
    }
    var AI = sI(406),
      cI = sI(1872),
      zI = sI(30),
      JI = sI(2528),
      qI = sI(4806),
      XI = sI(4340),
      wI = sI(2469),
      EI = sI(1475),
      kI = sI(1394);
    var bI = sI(1703),
      xI = sI(43),
      SI = sI(795),
      HI = sI(4026),
      pI = sI(1710),
      vI = sI(4032),
      KI = sI(3464),
      rI = sI(1388),
      dI = sI(5745),
      jI = sI(4074),
      nI = sI(4078),
      ZI = sI(1468),
      LI = sI(1829),
      CI = sI(4865),
      FI = sI(36683),
      iI = sI(4087),
      mI = sI(36694),
      VI = sI(1575);

    function DI(II) {
      let {
        shownView: RI,
        close: sI,
        shownAt: QI
      } = II;
      const {
        t: TI
      } = (0, ZI.H)(), eI = (0, jI.K)(), {
        purchaseUnderWay: gI,
        notice: MI,
        needsLogin: OI,
        buyPack: lI
      } = (0, mI.d)("popup", (() => {
        sI(!1)
      })), AI = null === eI;
      (0, WI.useEffect)((() => {
        AI && sI(!1)
      }), [AI, sI]);
      const cI = null !== eI && void 0 !== eI ? eI : RI;
      (0, WI.useLayoutEffect)((() => {
        QI.current = performance.now()
      }), [QI]);
      const zI = II => {
        (0, iI.j)(QI.current, performance.now()) || II()
      };
      return (0, VI.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, VI.jsx)("div", {
          className: "NewPlayerDealPopupTitle",
          children: TI("newPlayerDeal:title")
        }), (0, VI.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: TI("newPlayerDeal:samePrice")
        }), (0, VI.jsx)(FI.b, {
          className: "NewPlayerDealClockBig",
          endsAt: cI.endsAt
        }), (0, VI.jsx)(FI.e, {
          view: cI,
          needsLogin: OI,
          busy: gI,
          highlight: null,
          onBuy: II => {
            zI((() => {
              lI(cI, II)
            }))
          }
        }), (0, VI.jsx)(CI.f, {
          notice: MI,
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, VI.jsx)(LI.R, {
          className: "NewPlayerDealNoThanks",
          onClick: () => {
            zI((() => {
              sI(!0)
            }))
          },
          children: TI("newPlayerDeal:noThanks")
        })]
      })
    }

    function BI(II) {
      let {
        arm: RI,
        children: sI
      } = II;
      return (0, WI.useEffect)((() => {
        (0, jI.D)(!0)
      }), []), (0, jI.O)(RI, "popup"), sI
    }

    function tI(II) {
      let RI = null;
      const sI = {
        current: 1 / 0
      };
      let WI = () => {};
      bI.NotificationProvider.showCustomPopup({
        body: QI => (WI = QI, (0, VI.jsx)(BI, {
          arm: II.arm,
          children: (0, VI.jsx)(DI, {
            shownView: II,
            close: II => {
              RI ??= II, QI()
            },
            shownAt: sI
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, iI.j)(sI.current, performance.now()) || WI()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((sI => {
        (0, jI.D)(!1), !1 !== RI && "notificationTornDown" !== sI && (0, jI.A)("new_player_deal.close", (0, iI.c)(II.arm, "popup"))
      }))
    }
    const fI = 2500,
      YI = 6e4;
    const UI = 500,
      GI = 6e4;

    function uI(II) {
      const RI = Date.now() + GI;
      return new Promise((sI => {
        const WI = () => {
          II() ? (0, vI.g)() || bI.NotificationProvider.hasPopup() || (0, pI.m)() || (0, jI.r)() || null !== zI.b.get("openEverythingMenuName") ? Date.now() > RI ? sI(!1) : setTimeout(WI, UI) : sI(!0) : sI(!1)
        };
        WI()
      }))
    }
    const NI = "newPlayerDealPointerDeferred_";
    let aI = !1,
      oI = null;

    function PI(II, RI) {
      var sI;
      return (null === (sI = oI) || void 0 === sI ? void 0 : sI.accountId) === RI && oI.shownCount === II.shownCount
    }

    function yI(II, RI, sI) {
      return !!PI(RI, sI) && (oI = null, (0, jI.w)(sI), tI(II), !0)
    }
    async function hI(II, RI, sI, WI) {
      if (aI) return !1;
      let QI;
      aI = !0;
      try {
        QI = await async function(II) {
          const {
            newPlayerDeal: RI,
            counted: sI
          } = await (0, kI.postJsonWithMetricsCookiesAndJsonResponse)(`${EI.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: II
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: RI,
            counted: !0 === sI
          }
        }(RI.shownCount)
      } catch (TI) {
        return console.error("New player deal: counting a showing of its popup failed", TI), !1
      } finally {
        aI = !1
      }
      return (0, jI.E)(sI, QI.newPlayerDeal), QI.counted && null !== QI.newPlayerDeal && (oI = {
        accountId: WI,
        shownCount: QI.newPlayerDeal.shownCount
      }, "landingPage" === zI.b.get("gameState") && yI(II, QI.newPlayerDeal, WI)), !0
    }
    let IR = null;

    function RR(II, RI, sI, QI, TI) {
      var eI;
      const {
        gameState: gI
      } = (0, zI.n)(["gameState"]), cI = "landingPage" === gI, {
        pointing: JI
      } = (0, HI.g)(), qI = (0, WI.useRef)(JI);
      qI.current = JI;
      const XI = (0, WI.useRef)(II);
      XI.current = II;
      const EI = (0, WI.useRef)(RI);
      EI.current = RI;
      const kI = (0, WI.useRef)(sI);
      kI.current = sI;
      const [bI, pI] = (0, WI.useState)(null), vI = (0, WI.useRef)(0), KI = (0, WI.useRef)(0), rI = (0, WI.useRef)(!1), dI = (0, WI.useCallback)((II => {
        "open" === function(II) {
          const RI = II ? (0, SI.getVisitSessionId)() : (0, SI.peekVisitSessionId)(),
            sI = null !== RI && RI === IR ? "return" : "open";
          return IR = RI, sI
        }(II) && (rI.current = !0), vI.current++, pI({
          seq: vI.current,
          kind: rI.current ? "open" : "return"
        })
      }), []);
      (0, WI.useEffect)((() => {
        if (!cI) return void pI(null);
        dI(!0);
        const II = () => {
          "visible" === document.visibilityState && dI(!0)
        };
        return document.addEventListener("visibilitychange", II), () => {
          document.removeEventListener("visibilitychange", II)
        }
      }), [cI, dI]);
      const jI = null !== (eI = null === II || void 0 === II ? void 0 : II.endsAt) && void 0 !== eI ? eI : null;
      (0, WI.useEffect)((() => {
        if (!cI || null === jI) return;
        const II = MI(jI) - Date.now();
        if (II <= 0 || II > wI.e) return;
        const RI = setTimeout((() => {
          dI(!1)
        }), II);
        return () => {
          clearTimeout(RI)
        }
      }), [cI, jI, dI]);
      const nI = null !== II && null !== QI && null === TI;
      (0, WI.useEffect)((() => {
        if (null === bI || !nI || KI.current >= bI.seq) return;
        const II = () => vI.current === bI.seq && "landingPage" === zI.b.get("gameState"),
          RI = setTimeout((() => {
            const RI = XI.current,
              sI = EI.current;
            if (null === RI || null === sI || !II()) return;
            KI.current = bI.seq;
            const WI = Date.now(),
              TI = PI(sI, QI);
            if (!(TI || lI(sI, {
                arrival: bI.kind,
                now: WI,
                endsAt: RI.endsAt,
                playedOnDevice: xI.j.getItem(AI.Zb) > 0
              }))) return void(rI.current = !1);
            const eI = OI(sI, WI, RI.endsAt);
            uI(II).then((async II => {
              const RI = XI.current;
              II && null !== RI && EI.current === sI && (!qI.current || eI || function(II, RI) {
                return xI.j.getItem(NI + II) === RI
              }(QI, sI.shownCount) ? TI ? yI(RI, sI, QI) && (rI.current = !1) : await hI(RI, sI, kI.current, QI) && (rI.current = !1) : function(II, RI) {
                xI.j.setItem(NI + II, RI)
              }(QI, sI.shownCount))
            }))
          }), fI);
        return () => {
          clearTimeout(RI)
        }
      }), [bI, nI, QI])
    }

    function sR() {
      const {
        userContext: II
      } = (0, rI.b)(), RI = (0, JI.usePurchasesAllowed)(), [sI, TI] = (0, WI.useState)(nI.o);
      (0, WI.useEffect)((() => (TI((0, nI.o)()), (0, nI.r)(TI))), []);
      const eI = (0, jI.d)(II);
      ! function(II, RI, sI) {
        const [TI, eI] = (0, WI.useState)(0);
        (0, WI.useEffect)((() => {
          if (!RI || null === II) return;
          if (null !== sI) return void(0, jI.B)(II, (0, nI.g)());
          if (null !== (0, jI.j)(II)) return;
          let WI, TI = !1;
          return (0, XI.getBillingClient)().getOfferings(QI).then((RI => {
            let {
              offering: sI
            } = RI;
            (0, jI.B)(II, null === sI ? [] : sI.packages.filter(qI.isPricedPackage))
          }), (II => {
            console.error("New player deal: loading its prices failed", II), TI || (WI = setTimeout((() => {
              eI((II => II + 1))
            }), YI))
          })), () => {
            TI = !0, clearTimeout(WI)
          }
        }), [II, RI, sI, TI])
      }(eI, null !== (0, jI.m)(II) && (RI || null !== sI), sI);
      const gI = (0, jI.K)();
      return RR(gI, (0, jI.m)(II), II, eI, sI),
        function() {
          const {
            userContext: II
          } = (0, rI.b)(), {
            gameState: RI
          } = (0, zI.n)(["gameState"]);
          (0, WI.useEffect)((() => {
            if ("landingPage" !== RI || !II.isLoggedIn()) return;
            const sI = (0, jI.g)(II),
              WI = (0, KI.F)((II => sI.includes(II.item)));
            null !== WI && ((0, cI.reportAnalyticsClick)({
              id: "store.login_resume",
              value: WI.item
            }), (0, KI.t)({
              mode: "self",
              source: "loginResume",
              highlight: WI.item
            }))
          }), [II, RI])
        }(),
        function(II, RI, sI) {
          const QI = (0, WI.useRef)(null);
          (0, WI.useEffect)((() => {
            if (null === sI || null === II || null === RI || QI.current === sI) return;
            QI.current = sI;
            const WI = II.packs[0].pack;
            switch (sI.show) {
              case "popup":
                (0, jI.w)(RI), tI(II);
                break;
              case "store":
                (0, KI.t)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, KI.t)({
                  mode: "self",
                  source: "loginResume",
                  highlight: WI.packageId
                });
                break;
              case "bought":
                (0, KI.t)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, jI.s)(RI), (0, mI.c)(WI.gems);
                break;
              case "gift":
                (0, KI.t)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, dI.g)()
            }
          }), [sI, II, RI])
        }(gI, eI, sI), null
    }
  },
  36683: (II, RI, sI) => {
    sI.d(RI, {
      b: () => JI,
      e: () => XI
    });
    sI(36690);
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(1468),
      gI = sI(1829),
      MI = sI(4102),
      OI = sI(1747),
      lI = sI(3807),
      AI = sI(4860),
      cI = sI(3467),
      zI = sI(1575);

    function JI(II) {
      let {
        endsAt: RI,
        className: sI
      } = II;
      return (0, zI.jsxs)("span", {
        className: TI()("NewPlayerDealClock", sI),
        children: [(0, zI.jsx)(OI.b, {
          name: "hourglass"
        }), (0, zI.jsx)(MI.g, {
          toTime: RI
        })]
      })
    }

    function qI(II) {
      let {
        offered: RI,
        needsLogin: sI,
        busy: WI,
        highlight: QI,
        onBuy: MI
      } = II;
      const {
        t: OI
      } = (0, eI.H)(), {
        pack: JI
      } = RI, qI = (0, AI.d)(RI.package);
      return (0, zI.jsxs)("div", {
        className: TI()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: QI
        }),
        children: [(0, zI.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [(0, zI.jsx)("img", {
            src: cI.c[RI.tier],
            alt: "",
            draggable: !1
          }), (0, zI.jsx)("span", {
            className: "NewPlayerDealTag",
            children: OI("newPlayerDeal:tag")
          })]
        }), (0, zI.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, zI.jsx)(lI.c, {
            className: "NewPlayerDealPackAmount",
            amount: JI.gems
          }), (0, zI.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: OI("newPlayerDeal:split", {
              usual: JI.usualGems.toLocaleString(),
              bonus: (JI.gems - JI.usualGems).toLocaleString()
            })
          })]
        }), (0, zI.jsx)(gI.s, {
          className: "NewPlayerDealBuy",
          loading: WI,
          onClick: MI,
          ariaLabel: OI("newPlayerDeal:buyLabel", {
            amount: JI.gems.toLocaleString(),
            price: qI
          }),
          children: OI(sI ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: qI
          })
        })]
      })
    }

    function XI(II) {
      let {
        view: RI,
        needsLogin: sI,
        busy: QI,
        highlight: gI,
        onBuy: MI
      } = II;
      const {
        t: OI
      } = (0, eI.H)();
      return (0, zI.jsxs)("div", {
        className: TI()("NewPlayerDealPacks", RI.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [RI.packs.map(((II, RI) => (0, zI.jsxs)(WI.Fragment, {
          children: [RI > 0 && (0, zI.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, zI.jsx)("i", {})
          }), (0, zI.jsx)(qI, {
            offered: II,
            needsLogin: sI,
            busy: QI,
            highlight: gI === II.pack.packageId,
            onBuy: () => {
              MI(II)
            }
          })]
        }, II.pack.packageId))), (0, zI.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, zI.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: OI("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  36694: (II, RI, sI) => {
    sI.d(RI, {
      c: () => SI,
      d: () => pI
    });
    sI(36690);
    var WI = sI(4842),
      QI = sI(1872),
      TI = sI(4833),
      eI = sI(4811),
      gI = sI(4333),
      MI = sI(4340),
      OI = sI(1468),
      lI = sI(1703),
      AI = sI(1388),
      cI = sI(1829),
      zI = sI(1747),
      JI = sI(3807),
      qI = sI(4117),
      XI = sI(4074),
      wI = sI(4078),
      EI = sI(4087),
      kI = sI(1575);
    const bI = new gI.d(MI.getBillingClient, MI.addPurchaseRecordListener);

    function xI(II, RI) {
      null !== II && (0, XI.o)(II) || ((0, QI.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${RI.pack.packageId}`
      }), null !== II && (0, XI.s)(II), SI(RI.pack.gems))
    }

    function SI(II) {
      lI.NotificationProvider.showCustomPopup({
        body: RI => (0, kI.jsx)(HI, {
          gems: II,
          close: RI
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function HI(II) {
      let {
        gems: RI,
        close: sI
      } = II;
      const {
        t: WI
      } = (0, OI.H)();
      return (0, kI.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, kI.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, kI.jsx)(zI.b, {
            name: "circle-check"
          }), (0, kI.jsx)(JI.c, {
            amount: RI
          }), (0, kI.jsx)("span", {
            children: WI("newPlayerDeal:added")
          })]
        }), (0, kI.jsx)(cI.s, {
          className: "NewPlayerDealAddedOk",
          onClick: sI,
          children: WI("general:ok")
        })]
      })
    }

    function pI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: sI
      } = (0, AI.b)(), QI = (II, sI) => {
        RI(), (0, TI.b)(II, sI, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: gI,
        notice: OI,
        buy: lI
      } = (0, eI.e)(QI), cI = (0, MI.usePageBillingEligible)(sI), zI = (0, wI.o)(), JI = null === zI ? !cI : zI.guest && !sI.isLoggedIn();
      return {
        purchaseUnderWay: gI,
        notice: OI,
        needsLogin: JI,
        buyPack: function(RI, TI) {
          (0, XI.A)("new_player_deal.buy", (0, EI.c)(RI.arm, II, TI.pack.packageId)), null === zI ? lI(function(II) {
            return {
              sku: II.pack.packageId,
              tier: II.tier,
              amount: II.pack.gems,
              bonusPercent: 0,
              package: II.package
            }
          }(TI), null, "newPlayerDeal", {
            followPending: !1
          }).then((II => {
            ! function(II, RI, sI) {
              const QI = (0, XI.d)(RI);
              switch (II.kind) {
                case "completed":
                  xI(QI, sI);
                  break;
                case "pending":
                case "blocked":
                  bI.followForPage(II.intentId, (() => {
                    qI.premiumCurrencyWalletStore.refresh(), xI(QI, sI)
                  }));
                  break;
                case "unknownPackage":
                  (0, XI.E)(RI, null);
                  break;
                case "failed":
                  II.errorKey === WI.b.newPlayerDealUnavailable && (0, XI.E)(RI, null)
              }
            }(II, sI, TI)
          })) : JI ? QI(TI.pack.packageId, null) : xI((0, XI.d)(sI), TI)
        }
      }
    }
  },
  36690: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);