export const id = 234;
export const ids = [234];
export const modules = {
  38461: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => lD
    });
    var oC = lC(81);
    const aC = "newPlayerDeal",
      PC = 36e5,
      AC = [4, 12, 20, 20, 30];
    const KC = 12 * PC;

    function LC(CC) {
      return CC - KC
    }

    function vC(CC, DC, lC) {
      const oC = LC(lC);
      return DC >= oC && DC < lC && (null === CC.lastShownAt || CC.lastShownAt < oC)
    }

    function bC(CC, DC) {
      const {
        arrival: lC,
        now: oC,
        endsAt: aC,
        playedOnDevice: KC
      } = DC;
      return !(oC >= aC || !KC) && (!(!vC(CC, oC, aC) && 0 !== CC.shownCount && null !== CC.lastShownAt) || "open" === lC && oC - CC.lastShownAt >= (LC = CC.shownCount, AC[Math.min(Math.max(LC, 1), AC.length) - 1] * PC));
      var LC
    }
    var cC = lC(368),
      hC = lC(1727),
      kC = lC(22),
      QC = lC(3200),
      rC = lC(4336),
      yC = lC(4339),
      iC = lC(2230),
      XC = lC(1321),
      RC = lC(1237);
    var EC = lC(1607),
      xC = lC(46),
      nC = lC(748),
      wC = lC(3742),
      uC = lC(1615),
      jC = lC(3744),
      SC = lC(3308),
      BC = lC(1228),
      sC = lC(3789),
      ZC = lC(3796),
      UC = lC(4373),
      TC = lC(1312),
      dC = lC(1700),
      MC = lC(4410),
      IC = lC(35908),
      eC = lC(3803),
      qC = lC(35917),
      tC = lC(1431);

    function FC(CC) {
      let {
        shownView: DC,
        close: lC
      } = CC;
      const {
        t: aC
      } = (0, TC.E)(), PC = (0, sC.P)(), {
        purchaseUnderWay: AC,
        notice: KC,
        needsLogin: LC,
        buyPack: vC
      } = (0, qC.h)("popup", ((CC, DC) => {
        lC(!1), (0, UC.b)(CC, DC)
      })), bC = null === PC;
      (0, oC.useEffect)((() => {
        bC && lC(!1)
      }), [bC, lC]);
      const cC = null !== PC && void 0 !== PC ? PC : DC;
      return (0, tC.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, tC.jsx)("div", {
          className: "NewPlayerDealPopupTitle",
          children: aC("newPlayerDeal:title")
        }), (0, tC.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: aC("newPlayerDeal:samePrice")
        }), (0, tC.jsx)(IC.b, {
          className: "NewPlayerDealClockBig",
          endsAt: cC.endsAt
        }), (0, tC.jsx)(IC.d, {
          view: cC,
          needsLogin: LC,
          busy: AC,
          highlight: null,
          onBuy: CC => {
            vC(cC, CC)
          }
        }), (0, tC.jsx)(MC.j, {
          notice: KC,
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, tC.jsx)(MC.c, {
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, tC.jsx)(dC.J, {
          className: "NewPlayerDealNoThanks",
          onClick: () => {
            lC(!0)
          },
          children: aC("newPlayerDeal:noThanks")
        })]
      })
    }

    function JC(CC) {
      let {
        arm: DC,
        children: lC
      } = CC;
      return (0, oC.useEffect)((() => {
        (0, sC.G)(!0)
      }), []), (0, sC.T)(DC, "popup"), lC
    }

    function OC(CC) {
      let DC = null;
      EC.NotificationProvider.showCustomPopup({
        body: lC => (0, tC.jsx)(JC, {
          arm: CC.arm,
          children: (0, tC.jsx)(FC, {
            shownView: CC,
            close: CC => {
              DC ??= CC, lC()
            }
          })
        }),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((lC => {
        (0, sC.G)(!1), !1 !== DC && "notificationTornDown" !== lC && (0, sC.A)("new_player_deal.close", (0, eC.b)(CC.arm, "popup"))
      }))
    }
    const VC = 2500,
      HC = 6e4;
    const WC = 500,
      mC = 6e4;

    function fC(CC) {
      const DC = Date.now() + mC;
      return new Promise((lC => {
        const oC = () => {
          CC() ? (0, jC.f)() || EC.NotificationProvider.hasPopup() || (0, uC.i)() || (0, sC.p)() || null !== kC.e.get("openEverythingMenuName") ? Date.now() > DC ? lC(!1) : setTimeout(oC, WC) : lC(!0) : lC(!1)
        };
        oC()
      }))
    }
    const GC = "newPlayerDealPointerDeferred_";
    let gC = !1,
      zC = null;

    function YC(CC, DC) {
      var lC;
      return (null === (lC = zC) || void 0 === lC ? void 0 : lC.accountId) === DC && zC.shownCount === CC.shownCount
    }

    function NC(CC, DC, lC) {
      return !!YC(DC, lC) && (zC = null, (0, sC.u)(lC), OC(CC), !0)
    }
    async function pC(CC, DC, lC, oC) {
      if (gC) return !1;
      let aC;
      gC = !0;
      try {
        aC = await async function(CC) {
          const {
            newPlayerDeal: DC,
            counted: lC
          } = await (0, RC.postJsonWithMetricsCookiesAndJsonResponse)(`${XC.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: CC
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: DC,
            counted: !0 === lC
          }
        }(DC.shownCount)
      } catch (PC) {
        return console.error("New player deal: counting a showing of its popup failed", PC), !1
      } finally {
        gC = !1
      }
      return (0, sC.J)(lC, aC.newPlayerDeal), aC.counted && null !== aC.newPlayerDeal && (zC = {
        accountId: oC,
        shownCount: aC.newPlayerDeal.shownCount
      }, "landingPage" === kC.e.get("gameState") && NC(CC, aC.newPlayerDeal, oC)), !0
    }
    let CD = null;

    function DD(CC, DC, lC, aC, PC) {
      var AC;
      const {
        gameState: KC
      } = (0, kC.n)(["gameState"]), hC = "landingPage" === KC, {
        pointing: QC
      } = (0, wC.d)(), rC = (0, oC.useRef)(QC);
      rC.current = QC;
      const yC = (0, oC.useRef)(CC);
      yC.current = CC;
      const XC = (0, oC.useRef)(DC);
      XC.current = DC;
      const RC = (0, oC.useRef)(lC);
      RC.current = lC;
      const [EC, uC] = (0, oC.useState)(null), jC = (0, oC.useRef)(0), SC = (0, oC.useRef)(0), BC = (0, oC.useRef)(!1), sC = (0, oC.useCallback)((CC => {
        "open" === function(CC) {
          const DC = CC ? (0, nC.getVisitSessionId)() : (0, nC.peekVisitSessionId)(),
            lC = null !== DC && DC === CD ? "return" : "open";
          return CD = DC, lC
        }(CC) && (BC.current = !0), jC.current++, uC({
          seq: jC.current,
          kind: BC.current ? "open" : "return"
        })
      }), []);
      (0, oC.useEffect)((() => {
        if (!hC) return void uC(null);
        sC(!0);
        const CC = () => {
          "visible" === document.visibilityState && sC(!0)
        };
        return document.addEventListener("visibilitychange", CC), () => {
          document.removeEventListener("visibilitychange", CC)
        }
      }), [hC, sC]);
      const ZC = null !== (AC = null === CC || void 0 === CC ? void 0 : CC.endsAt) && void 0 !== AC ? AC : null;
      (0, oC.useEffect)((() => {
        if (!hC || null === ZC) return;
        const CC = LC(ZC) - Date.now();
        if (CC <= 0 || CC > iC.d) return;
        const DC = setTimeout((() => {
          sC(!1)
        }), CC);
        return () => {
          clearTimeout(DC)
        }
      }), [hC, ZC, sC]);
      const UC = null !== CC && null !== aC && null === PC;
      (0, oC.useEffect)((() => {
        if (null === EC || !UC || SC.current >= EC.seq) return;
        const CC = () => jC.current === EC.seq && "landingPage" === kC.e.get("gameState"),
          DC = setTimeout((() => {
            const DC = yC.current,
              lC = XC.current;
            if (null === DC || null === lC || !CC()) return;
            SC.current = EC.seq;
            const oC = Date.now(),
              PC = YC(lC, aC);
            if (!(PC || bC(lC, {
                arrival: EC.kind,
                now: oC,
                endsAt: DC.endsAt,
                playedOnDevice: xC.i.getItem(cC.Hb) > 0
              }))) return void(BC.current = !1);
            const AC = vC(lC, oC, DC.endsAt);
            fC(CC).then((async CC => {
              const DC = yC.current;
              CC && null !== DC && XC.current === lC && (!rC.current || AC || function(CC, DC) {
                return xC.i.getItem(GC + CC) === DC
              }(aC, lC.shownCount) ? PC ? NC(DC, lC, aC) && (BC.current = !1) : await pC(DC, lC, RC.current, aC) && (BC.current = !1) : function(CC, DC) {
                xC.i.setItem(GC + CC, DC)
              }(aC, lC.shownCount))
            }))
          }), VC);
        return () => {
          clearTimeout(DC)
        }
      }), [EC, UC, aC])
    }

    function lD() {
      const {
        userContext: CC
      } = (0, BC.b)(), DC = (0, QC.usePurchasesAllowed)(), [lC, PC] = (0, oC.useState)(ZC.o);
      (0, oC.useEffect)((() => (PC((0, ZC.o)()), (0, ZC.r)(PC))), []);
      const AC = (0, sC.b)(CC);
      ! function(CC, DC, lC) {
        const [PC, AC] = (0, oC.useState)(0);
        (0, oC.useEffect)((() => {
          if (!DC || null === CC) return;
          if (null !== lC) return void(0, sC.E)(CC, (0, ZC.i)());
          if (null !== (0, sC.h)(CC)) return;
          let oC, PC = !1;
          return (0, yC.getBillingClient)().getOfferings(aC).then((DC => {
            let {
              offering: lC
            } = DC;
            (0, sC.E)(CC, null === lC ? [] : lC.packages.filter(rC.isPricedPackage))
          }), (CC => {
            console.error("New player deal: loading its prices failed", CC), PC || (oC = setTimeout((() => {
              AC((CC => CC + 1))
            }), HC))
          })), () => {
            PC = !0, clearTimeout(oC)
          }
        }), [CC, DC, lC, PC])
      }(AC, null !== (0, sC.i)(CC) && (DC || null !== lC), lC);
      const KC = (0, sC.P)();
      return DD(KC, (0, sC.i)(CC), CC, AC, lC),
        function() {
          const {
            userContext: CC
          } = (0, BC.b)(), {
            gameState: DC
          } = (0, kC.n)(["gameState"]);
          (0, oC.useEffect)((() => {
            if ("landingPage" !== DC || !CC.isLoggedIn() && !(0, QC.guestsMayBuy)()) return;
            const lC = (0, sC.f)(CC),
              oC = (0, SC.z)((CC => lC.includes(CC.item)));
            null !== oC && ((0, hC.reportAnalyticsClick)({
              id: "store.login_resume",
              value: oC.item
            }), (0, SC.l)({
              mode: "self",
              source: "loginResume",
              highlight: oC.item
            }))
          }), [CC, DC])
        }(),
        function(CC, DC, lC) {
          const aC = (0, oC.useRef)(null);
          (0, oC.useEffect)((() => {
            if (null === lC || null === CC || null === DC || aC.current === lC) return;
            aC.current = lC;
            const oC = CC.packs[0].pack;
            switch (lC.show) {
              case "popup":
                (0, sC.u)(DC), OC(CC);
                break;
              case "store":
                (0, SC.l)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, SC.l)({
                  mode: "self",
                  source: "loginResume",
                  highlight: oC.packageId
                });
                break;
              case "bought":
                (0, SC.l)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, sC.q)(DC), (0, qC.d)(oC.gems);
                break;
              case "gift":
                (0, SC.l)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                })
            }
          }), [lC, CC, DC])
        }(KC, AC, lC), null
    }
  },
  35908: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => QC,
      d: () => yC
    });
    lC(35911);
    var oC = lC(81),
      aC = lC(1214),
      PC = lC.n(aC),
      AC = lC(1312),
      KC = lC(1700),
      LC = lC(3820),
      vC = lC(1581),
      bC = lC(3511),
      cC = lC(4395),
      hC = lC(3229),
      kC = lC(1431);

    function QC(CC) {
      let {
        endsAt: DC,
        className: lC
      } = CC;
      return (0, kC.jsxs)("span", {
        className: PC()("NewPlayerDealClock", lC),
        children: [(0, kC.jsx)(vC.b, {
          name: "hourglass"
        }), (0, kC.jsx)(LC.f, {
          toTime: DC
        })]
      })
    }

    function rC(CC) {
      let {
        offered: DC,
        needsLogin: lC,
        busy: oC,
        highlight: aC,
        onBuy: LC
      } = CC;
      const {
        t: vC
      } = (0, AC.E)(), {
        pack: QC
      } = DC, rC = (0, cC.e)(DC.package);
      return (0, kC.jsxs)("div", {
        className: PC()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: aC
        }),
        children: [(0, kC.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [(0, kC.jsx)("img", {
            src: hC.c[DC.tier],
            alt: "",
            draggable: !1
          }), (0, kC.jsx)("span", {
            className: "NewPlayerDealTag",
            children: vC("newPlayerDeal:tag")
          })]
        }), (0, kC.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, kC.jsx)(bC.b, {
            className: "NewPlayerDealPackAmount",
            amount: QC.gems
          }), (0, kC.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: vC("newPlayerDeal:split", {
              usual: QC.usualGems.toLocaleString(),
              bonus: (QC.gems - QC.usualGems).toLocaleString()
            })
          })]
        }), (0, kC.jsx)(KC.k, {
          className: "NewPlayerDealBuy",
          loading: oC,
          onClick: LC,
          ariaLabel: vC("newPlayerDeal:buyLabel", {
            amount: QC.gems.toLocaleString(),
            price: rC
          }),
          children: vC(lC ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: rC
          })
        })]
      })
    }

    function yC(CC) {
      let {
        view: DC,
        needsLogin: lC,
        busy: aC,
        highlight: KC,
        onBuy: LC
      } = CC;
      const {
        t: vC
      } = (0, AC.E)();
      return (0, kC.jsxs)("div", {
        className: PC()("NewPlayerDealPacks", DC.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [DC.packs.map(((CC, DC) => (0, kC.jsxs)(oC.Fragment, {
          children: [DC > 0 && (0, kC.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, kC.jsx)("i", {})
          }), (0, kC.jsx)(rC, {
            offered: CC,
            needsLogin: lC,
            busy: aC,
            highlight: KC === CC.pack.packageId,
            onBuy: () => {
              LC(CC)
            }
          })]
        }, CC.pack.packageId))), (0, kC.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, kC.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: vC("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  35917: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => jC,
      h: () => BC
    });
    lC(35911);
    var oC = lC(4388),
      aC = lC(1727),
      PC = lC(3200),
      AC = lC(4373),
      KC = lC(4360),
      LC = lC(4382),
      vC = lC(4339),
      bC = lC(1312),
      cC = lC(1607),
      hC = lC(1228),
      kC = lC(1700),
      QC = lC(1581),
      rC = lC(3511),
      yC = lC(3842),
      iC = lC(3789),
      XC = lC(3796),
      RC = lC(3803),
      EC = lC(1431);
    const xC = new LC.b(vC.getBillingClient, vC.addPurchaseRecordListener);
    let nC = !1;

    function wC(CC, DC) {
      null !== CC && (0, iC.n)(CC) || ((0, aC.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${DC.pack.packageId}`
      }), null !== CC && (0, iC.q)(CC), jC(DC.pack.gems))
    }

    function uC(CC, DC, lC) {
      const aC = (0, iC.b)(DC);
      switch (CC.kind) {
        case "completed":
          wC(aC, lC);
          break;
        case "pending":
          PC = CC.intentId, AC = () => {
            yC.i.refresh(), wC(aC, lC)
          }, nC || (nC = !0, xC.listen()), xC.follow(PC, AC);
          break;
        case "unknownPackage":
          (0, iC.J)(DC, null);
          break;
        case "failed":
          CC.errorKey === oC.b.newPlayerDealUnavailable && (0, iC.J)(DC, null)
      }
      var PC, AC
    }

    function jC(CC) {
      cC.NotificationProvider.showCustomPopup({
        body: DC => (0, EC.jsx)(SC, {
          gems: CC,
          close: DC
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function SC(CC) {
      let {
        gems: DC,
        close: lC
      } = CC;
      const {
        t: oC
      } = (0, bC.E)();
      return (0, EC.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, EC.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, EC.jsx)(QC.b, {
            name: "circle-check"
          }), (0, EC.jsx)(rC.b, {
            amount: DC
          }), (0, EC.jsx)("span", {
            children: oC("newPlayerDeal:added")
          })]
        }), (0, EC.jsx)(kC.k, {
          className: "NewPlayerDealAddedOk",
          onClick: lC,
          children: oC("general:ok")
        })]
      })
    }

    function BC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AC.b;
      const {
        userContext: lC
      } = (0, hC.b)(), {
        purchaseUnderWay: oC,
        notice: aC,
        buy: LC
      } = (0, KC.d)(DC), vC = (0, XC.o)(), bC = lC.mayBuy() || (0, PC.guestsMayBuy)(), cC = null === vC ? !bC : vC.guest && !lC.isLoggedIn();
      return {
        purchaseUnderWay: oC,
        notice: aC,
        needsLogin: cC,
        buyPack: function(oC, aC) {
          (0, iC.A)("new_player_deal.buy", (0, RC.b)(oC.arm, CC, aC.pack.packageId)), null === vC ? LC(function(CC) {
            return {
              sku: CC.pack.packageId,
              tier: CC.tier,
              amount: CC.pack.gems,
              bonusPercent: 0,
              package: CC.package
            }
          }(aC), null, {
            followPending: !1
          }).then((CC => {
            uC(CC, lC, aC)
          })) : cC ? DC(aC.pack.packageId, null) : wC((0, iC.b)(lC), aC)
        }
      }
    }
  },
  35911: () => {}
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);