export const id = 258;
export const ids = [258];
export const modules = {
  40304: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => en
    });
    var tN = eN(77);
    const ON = "newPlayerDeal",
      VN = 36e5,
      uN = [4, 12, 20, 20, 30];
    const KN = 12 * VN;

    function HN(NN) {
      return NN - KN
    }

    function FN(NN, nN, eN) {
      const tN = HN(eN);
      return nN >= tN && nN < eN && (null === NN.lastShownAt || NN.lastShownAt < tN)
    }

    function fN(NN, nN) {
      const {
        arrival: eN,
        now: tN,
        endsAt: ON,
        playedOnDevice: KN
      } = nN;
      return !(tN >= ON || !KN) && (!(!FN(NN, tN, ON) && 0 !== NN.shownCount && null !== NN.lastShownAt) || "open" === eN && tN - NN.lastShownAt >= (HN = NN.shownCount, uN[Math.min(Math.max(HN, 1), uN.length) - 1] * VN));
      var HN
    }
    var rN = eN(435),
      dN = eN(1842),
      LN = eN(21),
      BN = eN(2534),
      jN = eN(4422),
      TN = eN(4428),
      hN = eN(2459),
      RN = eN(1448),
      XN = eN(1375);
    var YN = eN(1666),
      gN = eN(40),
      JN = eN(1079),
      iN = eN(4234),
      wN = eN(1670),
      ZN = eN(4238),
      bN = eN(2987),
      GN = eN(1373),
      sN = eN(6232),
      cN = eN(4295),
      oN = eN(4297),
      yN = eN(1441),
      CN = eN(1797),
      MN = eN(4679),
      DN = eN(37506),
      pN = eN(4305),
      vN = eN(37514),
      IN = eN(1521);

    function SN(NN) {
      let {
        shownView: nN,
        close: eN,
        shownAt: ON
      } = NN;
      const {
        t: VN
      } = (0, yN.D)(), uN = (0, cN.S)(), {
        purchaseUnderWay: KN,
        notice: HN,
        needsLogin: FN,
        buyPack: fN
      } = (0, vN.e)("popup", (() => {
        eN(!1)
      })), rN = null === uN;
      (0, tN.useEffect)((() => {
        rN && eN(!1)
      }), [rN, eN]);
      const dN = null !== uN && void 0 !== uN ? uN : nN;
      (0, tN.useLayoutEffect)((() => {
        ON.current = performance.now()
      }), [ON]);
      const LN = NN => {
        (0, pN.h)(ON.current, performance.now()) || NN()
      };
      return (0, IN.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, IN.jsx)("div", {
          className: "NewPlayerDealPopupTitle",
          children: VN("newPlayerDeal:title")
        }), (0, IN.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: VN("newPlayerDeal:samePrice")
        }), (0, IN.jsx)(DN.d, {
          className: "NewPlayerDealClockBig",
          endsAt: dN.endsAt,
          children: (0, IN.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: VN("newPlayerDeal:limit")
          })
        }), (0, IN.jsx)(DN.g, {
          view: dN,
          needsLogin: FN,
          busy: KN,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: NN => {
            LN((() => {
              fN(dN, NN)
            }))
          }
        }), (0, IN.jsx)(MN.h, {
          notice: HN,
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, IN.jsx)(CN.h, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            LN((() => {
              eN(!0)
            }))
          },
          children: VN("newPlayerDeal:noThanks")
        })]
      })
    }

    function kN(NN) {
      let {
        arm: nN,
        children: eN
      } = NN;
      return (0, tN.useEffect)((() => {
        (0, cN.J)(!0)
      }), []), (0, cN.W)(nN, "popup"), eN
    }

    function UN(NN) {
      let nN = null;
      const eN = {
        current: 1 / 0
      };
      let tN = () => {};
      YN.NotificationProvider.showCustomPopup({
        body: ON => (tN = ON, (0, IN.jsx)(kN, {
          arm: NN.arm,
          children: (0, IN.jsx)(SN, {
            shownView: NN,
            close: NN => {
              nN ??= NN, ON()
            },
            shownAt: eN
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, pN.h)(eN.current, performance.now()) || tN()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((eN => {
        (0, cN.J)(!1), !1 !== nN && "notificationTornDown" !== eN && (0, cN.D)("new_player_deal.close", (0, pN.d)(NN.arm, "popup"))
      }))
    }
    const QN = 2500,
      lN = 6e4;
    const xN = 500,
      aN = 6e4;

    function PN(NN) {
      const nN = Date.now() + aN;
      return new Promise((eN => {
        const tN = () => {
          NN() ? (0, ZN.c)() || YN.NotificationProvider.hasPopup() || (0, wN.k)() || (0, cN.o)() || null !== LN.d.get("openEverythingMenuName") ? Date.now() > nN ? eN(!1) : setTimeout(tN, xN) : eN(!0) : eN(!1)
        };
        tN()
      }))
    }
    const EN = "newPlayerDealPointerDeferred_";
    let mN = !1,
      WN = null;

    function zN(NN, nN) {
      var eN;
      return (null === (eN = WN) || void 0 === eN ? void 0 : eN.accountId) === nN && WN.shownCount === NN.shownCount
    }

    function qN(NN, nN, eN) {
      return !!zN(nN, eN) && (WN = null, (0, cN.v)(eN), UN(NN), !0)
    }
    async function AN(NN, nN, eN, tN) {
      if (mN) return !1;
      let ON;
      mN = !0;
      try {
        ON = await async function(NN) {
          const {
            newPlayerDeal: nN,
            counted: eN
          } = await (0, XN.postJsonWithMetricsCookiesAndJsonResponse)(`${RN.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: NN
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: nN,
            counted: !0 === eN
          }
        }(nN.shownCount)
      } catch (VN) {
        return console.error("New player deal: counting a showing of its popup failed", VN), !1
      } finally {
        mN = !1
      }
      return (0, cN.M)(eN, ON.newPlayerDeal), ON.counted && null !== ON.newPlayerDeal && (WN = {
        accountId: tN,
        shownCount: ON.newPlayerDeal.shownCount
      }, "landingPage" === LN.d.get("gameState") && qN(NN, ON.newPlayerDeal, tN)), !0
    }
    let Nn = null;

    function nn(NN, nN, eN, ON, VN) {
      var uN;
      const {
        gameState: KN
      } = (0, LN.s)(["gameState"]), dN = "landingPage" === KN, {
        pointing: BN
      } = (0, iN.i)(), jN = (0, tN.useRef)(BN);
      jN.current = BN;
      const TN = (0, tN.useRef)(NN);
      TN.current = NN;
      const RN = (0, tN.useRef)(nN);
      RN.current = nN;
      const XN = (0, tN.useRef)(eN);
      XN.current = eN;
      const [YN, wN] = (0, tN.useState)(null), ZN = (0, tN.useRef)(0), bN = (0, tN.useRef)(0), GN = (0, tN.useRef)(!1), sN = (0, tN.useCallback)((NN => {
        "open" === function(NN) {
          const nN = NN ? (0, JN.getVisitSessionId)() : (0, JN.peekVisitSessionId)(),
            eN = null !== nN && nN === Nn ? "return" : "open";
          return Nn = nN, eN
        }(NN) && (GN.current = !0), ZN.current++, wN({
          seq: ZN.current,
          kind: GN.current ? "open" : "return"
        })
      }), []);
      (0, tN.useEffect)((() => {
        if (!dN) return void wN(null);
        sN(!0);
        const NN = () => {
          "visible" === document.visibilityState && sN(!0)
        };
        return document.addEventListener("visibilitychange", NN), () => {
          document.removeEventListener("visibilitychange", NN)
        }
      }), [dN, sN]);
      const cN = null !== (uN = null === NN || void 0 === NN ? void 0 : NN.endsAt) && void 0 !== uN ? uN : null;
      (0, tN.useEffect)((() => {
        if (!dN || null === cN) return;
        const NN = HN(cN) - Date.now();
        if (NN <= 0 || NN > hN.d) return;
        const nN = setTimeout((() => {
          sN(!1)
        }), NN);
        return () => {
          clearTimeout(nN)
        }
      }), [dN, cN, sN]);
      const oN = null !== NN && null !== ON && null === VN;
      (0, tN.useEffect)((() => {
        if (null === YN || !oN || bN.current >= YN.seq) return;
        const NN = () => ZN.current === YN.seq && "landingPage" === LN.d.get("gameState"),
          nN = setTimeout((() => {
            const nN = TN.current,
              eN = RN.current;
            if (null === nN || null === eN || !NN()) return;
            bN.current = YN.seq;
            const tN = Date.now(),
              VN = zN(eN, ON);
            if (!(VN || fN(eN, {
                arrival: YN.kind,
                now: tN,
                endsAt: nN.endsAt,
                playedOnDevice: gN.h.getItem(rN.Rb) > 0
              }))) return void(GN.current = !1);
            const uN = FN(eN, tN, nN.endsAt);
            PN(NN).then((async NN => {
              const nN = TN.current;
              NN && null !== nN && RN.current === eN && (!jN.current || uN || function(NN, nN) {
                return gN.h.getItem(EN + NN) === nN
              }(ON, eN.shownCount) ? VN ? qN(nN, eN, ON) && (GN.current = !1) : await AN(nN, eN, XN.current, ON) && (GN.current = !1) : function(NN, nN) {
                gN.h.setItem(EN + NN, nN)
              }(ON, eN.shownCount))
            }))
          }), QN);
        return () => {
          clearTimeout(nN)
        }
      }), [YN, oN, ON])
    }

    function en() {
      const {
        userContext: NN
      } = (0, GN.b)(), nN = (0, BN.usePurchasesAllowed)(), [eN, VN] = (0, tN.useState)(oN.l);
      (0, tN.useEffect)((() => (VN((0, oN.l)()), (0, oN.o)(VN))), []);
      const uN = (0, cN.d)(NN);
      ! function(NN, nN, eN) {
        const [VN, uN] = (0, tN.useState)(0);
        (0, tN.useEffect)((() => {
          if (!nN || null === NN) return;
          if (null !== eN) return void(0, cN.G)(NN, (0, oN.g)());
          if (null !== (0, cN.i)(NN)) return;
          let tN, VN = !1;
          return (0, TN.getBillingClient)().getOfferings(ON).then((nN => {
            let {
              offering: eN
            } = nN;
            (0, cN.G)(NN, null === eN ? [] : eN.packages.filter(jN.isPricedPackage))
          }), (NN => {
            console.error("New player deal: loading its prices failed", NN), VN || (tN = setTimeout((() => {
              uN((NN => NN + 1))
            }), lN))
          })), () => {
            VN = !0, clearTimeout(tN)
          }
        }), [NN, nN, eN, VN])
      }(uN, null !== (0, cN.k)(NN) && (nN || null !== eN), eN);
      const KN = (0, cN.S)();
      return nn(KN, (0, cN.k)(NN), NN, uN, eN),
        function() {
          const {
            userContext: NN
          } = (0, GN.b)(), {
            gameState: nN
          } = (0, LN.s)(["gameState"]);
          (0, tN.useEffect)((() => {
            if ("landingPage" !== nN || !NN.isLoggedIn()) return;
            const eN = (0, cN.h)(NN),
              tN = (0, bN.A)((NN => eN.includes(NN.item)));
            null !== tN && ((0, dN.reportAnalyticsClick)({
              id: "store.login_resume",
              value: tN.item
            }), (0, bN.m)({
              mode: "self",
              source: "loginResume",
              highlight: tN.item
            }))
          }), [NN, nN])
        }(),
        function(NN, nN, eN) {
          const ON = (0, tN.useRef)(null);
          (0, tN.useEffect)((() => {
            if (null === eN || null === NN || null === nN || ON.current === eN) return;
            ON.current = eN;
            const tN = NN.packs[0].pack;
            switch (eN.show) {
              case "popup":
                (0, cN.v)(nN), UN(NN);
                break;
              case "store":
                (0, bN.m)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, bN.m)({
                  mode: "self",
                  source: "loginResume",
                  highlight: tN.packageId
                });
                break;
              case "bought":
                (0, bN.m)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, cN.s)(nN), (0, vN.c)(tN.gems);
                break;
              case "gift":
                (0, bN.m)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, sN.e)()
            }
          }), [eN, NN, nN])
        }(KN, uN, eN), null
    }
  },
  37506: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => BN,
      g: () => TN
    });
    eN(37508);
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(1441),
      KN = eN(1797),
      HN = eN(4321),
      FN = eN(1709),
      fN = eN(3964),
      rN = eN(4660),
      dN = eN(2992),
      LN = eN(1521);

    function BN(NN) {
      let {
        endsAt: nN,
        className: eN,
        children: tN
      } = NN;
      return (0, LN.jsxs)("span", {
        className: VN()("NewPlayerDealClock", eN),
        children: [(0, LN.jsx)(FN.d, {
          name: "hourglass"
        }), (0, LN.jsx)(HN.d, {
          toTime: nN
        }), tN]
      })
    }

    function jN(NN) {
      let {
        offered: nN,
        needsLogin: eN,
        busy: tN,
        highlight: ON,
        lit: HN,
        onBuy: FN
      } = NN;
      const {
        t: BN
      } = (0, uN.D)(), {
        pack: jN
      } = nN, TN = (0, rN.f)(nN.package);
      return (0, LN.jsxs)("div", {
        className: VN()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: ON
        }),
        children: [(0, LN.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [HN && (0, LN.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, LN.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, LN.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, LN.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, LN.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, LN.jsx)("img", {
            src: dN.e[nN.tier],
            alt: "",
            draggable: !1
          }), (0, LN.jsx)("span", {
            className: "NewPlayerDealTag",
            children: BN("newPlayerDeal:tag")
          })]
        }), (0, LN.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, LN.jsx)(fN.e, {
            className: "NewPlayerDealPackAmount",
            amount: jN.gems
          }), (0, LN.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: BN("newPlayerDeal:split", {
              usual: jN.usualGems.toLocaleString(),
              bonus: (jN.gems - jN.usualGems).toLocaleString()
            })
          })]
        }), (0, LN.jsx)(KN.m, {
          className: "NewPlayerDealBuy",
          loading: tN,
          onClick: FN,
          ariaLabel: BN("newPlayerDeal:buyLabel", {
            amount: jN.gems.toLocaleString(),
            price: TN
          }),
          children: BN(eN ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: TN
          })
        })]
      })
    }

    function TN(NN) {
      let {
        view: nN,
        needsLogin: eN,
        busy: ON,
        highlight: KN,
        lit: HN = !1,
        limitBelow: FN = !0,
        onBuy: fN
      } = NN;
      const {
        t: rN
      } = (0, uN.D)();
      return (0, LN.jsxs)("div", {
        className: VN()("NewPlayerDealPacks", nN.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [nN.packs.map(((NN, nN) => (0, LN.jsxs)(tN.Fragment, {
          children: [nN > 0 && (0, LN.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, LN.jsx)("i", {})
          }), (0, LN.jsx)(jN, {
            offered: NN,
            needsLogin: eN,
            busy: ON,
            highlight: KN === NN.pack.packageId,
            lit: HN,
            onBuy: () => {
              fN(NN)
            }
          })]
        }, NN.pack.packageId))), FN && (0, LN.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, LN.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: rN("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  37514: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => JN,
      e: () => wN
    });
    eN(37508);
    var tN = eN(4415),
      ON = eN(1842),
      VN = eN(4403),
      uN = eN(4450),
      KN = eN(4484),
      HN = eN(4428),
      FN = eN(1441),
      fN = eN(1666),
      rN = eN(1373),
      dN = eN(1797),
      LN = eN(1709),
      BN = eN(3964),
      jN = eN(4334),
      TN = eN(4295),
      hN = eN(4297),
      RN = eN(4305),
      XN = eN(1521);
    const YN = new KN.e(HN.getBillingClient, HN.addPurchaseRecordListener);

    function gN(NN, nN) {
      null !== NN && (0, TN.n)(NN) || ((0, ON.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${nN.pack.packageId}`
      }), null !== NN && (0, TN.s)(NN), JN(nN.pack.gems))
    }

    function JN(NN) {
      fN.NotificationProvider.showCustomPopup({
        body: nN => (0, XN.jsx)(iN, {
          gems: NN,
          close: nN
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function iN(NN) {
      let {
        gems: nN,
        close: eN
      } = NN;
      const {
        t: tN
      } = (0, FN.D)();
      return (0, XN.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, XN.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, XN.jsx)(LN.d, {
            name: "circle-check"
          }), (0, XN.jsx)(BN.e, {
            amount: nN
          }), (0, XN.jsx)("span", {
            children: tN("newPlayerDeal:added")
          })]
        }), (0, XN.jsx)(dN.m, {
          className: "NewPlayerDealAddedOk",
          onClick: eN,
          children: tN("general:ok")
        })]
      })
    }

    function wN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: eN
      } = (0, rN.b)(), ON = (NN, eN) => {
        nN(), (0, VN.c)(NN, eN, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: KN,
        notice: FN,
        buy: fN
      } = (0, uN.c)(ON), dN = (0, HN.usePageBillingEligible)(eN), LN = (0, hN.l)(), BN = null === LN ? !dN : LN.guest && !eN.isLoggedIn();
      return {
        purchaseUnderWay: KN,
        notice: FN,
        needsLogin: BN,
        buyPack: function(nN, VN) {
          (0, TN.D)("new_player_deal.buy", (0, RN.d)(nN.arm, NN, VN.pack.packageId)), null === LN ? fN(function(NN) {
            return {
              sku: NN.pack.packageId,
              tier: NN.tier,
              amount: NN.pack.gems,
              bonusPercent: 0,
              package: NN.package
            }
          }(VN), null, "newPlayerDeal", {
            followPending: !1
          }).then((NN => {
            ! function(NN, nN, eN) {
              const ON = (0, TN.d)(nN);
              switch (NN.kind) {
                case "completed":
                  gN(ON, eN);
                  break;
                case "pending":
                case "blocked":
                  YN.followForPage(NN.intentId, (() => {
                    jN.premiumCurrencyWalletStore.refresh(), gN(ON, eN)
                  }));
                  break;
                case "unknownPackage":
                  (0, TN.M)(nN, null);
                  break;
                case "failed":
                  NN.errorKey === tN.e.newPlayerDealUnavailable && (0, TN.M)(nN, null)
              }
            }(NN, eN, VN)
          })) : BN ? ON(VN.pack.packageId, null) : gN((0, TN.d)(eN), VN)
        }
      }
    }
  },
  37508: () => {}
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);