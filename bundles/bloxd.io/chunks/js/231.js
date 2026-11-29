export const id = 231;
export const ids = [231];
export const modules = {
  37824: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => CR
    });
    var fX = CX(58);
    const aX = "newPlayerDeal",
      nX = 36e5,
      AX = [4, 12, 20, 20, 30];
    const oX = 12 * nX;

    function iX(XX) {
      return XX - oX
    }

    function LX(XX, RX, CX) {
      const fX = iX(CX);
      return RX >= fX && RX < CX && (null === XX.lastShownAt || XX.lastShownAt < fX)
    }

    function cX(XX, RX) {
      const {
        arrival: CX,
        now: fX,
        endsAt: aX,
        playedOnDevice: oX
      } = RX;
      return !(fX >= aX || !oX) && (!(!LX(XX, fX, aX) && 0 !== XX.shownCount && null !== XX.lastShownAt) || "open" === CX && fX - XX.lastShownAt >= (iX = XX.shownCount, AX[Math.min(Math.max(iX, 1), AX.length) - 1] * nX));
      var iX
    }
    var dX = CX(381),
      hX = CX(1619),
      PX = CX(23),
      GX = CX(3228),
      NX = CX(4151),
      eX = CX(4153),
      bX = CX(2157),
      QX = CX(1288),
      TX = CX(1216);
    var uX = CX(1503),
      jX = CX(34),
      SX = CX(723),
      zX = CX(3617),
      WX = CX(1512),
      ZX = CX(3623),
      JX = CX(3224),
      pX = CX(1213),
      BX = CX(3663),
      VX = CX(3669),
      MX = CX(4185),
      UX = CX(1275),
      FX = CX(1590),
      xX = CX(4205),
      yX = CX(35556),
      kX = CX(3671),
      mX = CX(35567),
      vX = CX(1373);

    function KX(XX) {
      let {
        shownView: RX,
        close: CX
      } = XX;
      const {
        t: aX
      } = (0, UX.E)(), nX = (0, BX.P)(), {
        purchaseUnderWay: AX,
        notice: oX,
        needsLogin: iX,
        buyPack: LX
      } = (0, mX.c)("popup", ((XX, RX) => {
        CX(!1), (0, MX.c)(XX, RX)
      })), cX = null === nX;
      (0, fX.useEffect)((() => {
        cX && CX(!1)
      }), [cX, CX]);
      const dX = null !== nX && void 0 !== nX ? nX : RX;
      return (0, vX.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, vX.jsx)("div", {
          className: "NewPlayerDealPopupTitle",
          children: aX("newPlayerDeal:title")
        }), (0, vX.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: aX("newPlayerDeal:samePrice")
        }), (0, vX.jsx)(yX.b, {
          className: "NewPlayerDealClockBig",
          endsAt: dX.endsAt
        }), (0, vX.jsx)(yX.d, {
          view: dX,
          needsLogin: iX,
          busy: AX,
          highlight: null,
          onBuy: XX => {
            LX(dX, XX)
          }
        }), (0, vX.jsx)(xX.j, {
          notice: oX,
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, vX.jsx)(xX.c, {
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, vX.jsx)(FX.I, {
          className: "NewPlayerDealNoThanks",
          onClick: () => {
            CX(!0)
          },
          children: aX("newPlayerDeal:noThanks")
        })]
      })
    }

    function qX(XX) {
      let {
        arm: RX,
        children: CX
      } = XX;
      return (0, fX.useEffect)((() => {
        (0, BX.L)(!0)
      }), []), (0, BX.T)(RX, "popup"), CX
    }

    function lX(XX) {
      let RX = null;
      uX.NotificationProvider.showCustomPopup({
        body: CX => (0, vX.jsx)(qX, {
          arm: XX.arm,
          children: (0, vX.jsx)(KX, {
            shownView: XX,
            close: XX => {
              RX ??= XX, CX()
            }
          })
        }),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((CX => {
        (0, BX.L)(!1), !1 !== RX && "notificationTornDown" !== CX && (0, BX.H)("new_player_deal.close", (0, kX.c)(XX.arm, "popup"))
      }))
    }
    const YX = 2500,
      DX = 6e4;
    const IX = 500,
      wX = 6e4;

    function HX(XX) {
      const RX = Date.now() + wX;
      return new Promise((CX => {
        const fX = () => {
          XX() ? (0, ZX.g)() || uX.NotificationProvider.hasPopup() || (0, WX.i)() || (0, BX.x)() || null !== PX.d.get("openEverythingMenuName") ? Date.now() > RX ? CX(!1) : setTimeout(fX, IX) : CX(!0) : CX(!1)
        };
        fX()
      }))
    }
    const sX = "newPlayerDealPointerDeferred_";
    let OX = !1,
      gX = null;

    function EX(XX, RX) {
      var CX;
      return (null === (CX = gX) || void 0 === CX ? void 0 : CX.accountId) === RX && gX.shownCount === XX.shownCount
    }

    function tX(XX, RX, CX) {
      return !!EX(RX, CX) && (gX = null, (0, BX.B)(CX), lX(XX), !0)
    }
    async function rX(XX, RX, CX, fX) {
      if (OX) return !1;
      let aX;
      OX = !0;
      try {
        aX = await async function(XX) {
          const {
            newPlayerDeal: RX,
            counted: CX
          } = await (0, TX.postJsonWithMetricsCookiesAndJsonResponse)(`${QX.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: XX
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: RX,
            counted: !0 === CX
          }
        }(RX.shownCount)
      } catch (nX) {
        return console.error("New player deal: counting a showing of its popup failed", nX), !1
      } finally {
        OX = !1
      }
      return (0, BX.M)(CX, aX.newPlayerDeal), aX.counted && null !== aX.newPlayerDeal && (gX = {
        accountId: fX,
        shownCount: aX.newPlayerDeal.shownCount
      }, "landingPage" === PX.d.get("gameState") && tX(XX, aX.newPlayerDeal, fX)), !0
    }
    let XR = null;

    function RR(XX, RX, CX, aX, nX) {
      var AX;
      const {
        gameState: oX
      } = (0, PX.n)(["gameState"]), hX = "landingPage" === oX, {
        pointing: GX
      } = (0, zX.j)(), NX = (0, fX.useRef)(GX);
      NX.current = GX;
      const eX = (0, fX.useRef)(XX);
      eX.current = XX;
      const QX = (0, fX.useRef)(RX);
      QX.current = RX;
      const TX = (0, fX.useRef)(CX);
      TX.current = CX;
      const [uX, WX] = (0, fX.useState)(null), ZX = (0, fX.useRef)(0), JX = (0, fX.useRef)(0), pX = (0, fX.useRef)(!1), BX = (0, fX.useCallback)((XX => {
        "open" === function(XX) {
          const RX = XX ? (0, SX.getVisitSessionId)() : (0, SX.peekVisitSessionId)(),
            CX = null !== RX && RX === XR ? "return" : "open";
          return XR = RX, CX
        }(XX) && (pX.current = !0), ZX.current++, WX({
          seq: ZX.current,
          kind: pX.current ? "open" : "return"
        })
      }), []);
      (0, fX.useEffect)((() => {
        if (!hX) return void WX(null);
        BX(!0);
        const XX = () => {
          "visible" === document.visibilityState && BX(!0)
        };
        return document.addEventListener("visibilitychange", XX), () => {
          document.removeEventListener("visibilitychange", XX)
        }
      }), [hX, BX]);
      const VX = null !== (AX = null === XX || void 0 === XX ? void 0 : XX.endsAt) && void 0 !== AX ? AX : null;
      (0, fX.useEffect)((() => {
        if (!hX || null === VX) return;
        const XX = iX(VX) - Date.now();
        if (XX <= 0 || XX > bX.e) return;
        const RX = setTimeout((() => {
          BX(!1)
        }), XX);
        return () => {
          clearTimeout(RX)
        }
      }), [hX, VX, BX]);
      const MX = null !== XX && null !== aX && null === nX;
      (0, fX.useEffect)((() => {
        if (null === uX || !MX || JX.current >= uX.seq) return;
        const XX = () => ZX.current === uX.seq && "landingPage" === PX.d.get("gameState"),
          RX = setTimeout((() => {
            const RX = eX.current,
              CX = QX.current;
            if (null === RX || null === CX || !XX()) return;
            JX.current = uX.seq;
            const fX = Date.now(),
              nX = EX(CX, aX);
            if (!(nX || cX(CX, {
                arrival: uX.kind,
                now: fX,
                endsAt: RX.endsAt,
                playedOnDevice: jX.k.getItem(dX.Pb) > 0
              }))) return void(pX.current = !1);
            const AX = LX(CX, fX, RX.endsAt);
            HX(XX).then((async XX => {
              const RX = eX.current;
              XX && null !== RX && QX.current === CX && (!NX.current || AX || function(XX, RX) {
                return jX.k.getItem(sX + XX) === RX
              }(aX, CX.shownCount) ? nX ? tX(RX, CX, aX) && (pX.current = !1) : await rX(RX, CX, TX.current, aX) && (pX.current = !1) : function(XX, RX) {
                jX.k.setItem(sX + XX, RX)
              }(aX, CX.shownCount))
            }))
          }), YX);
        return () => {
          clearTimeout(RX)
        }
      }), [uX, MX, aX])
    }

    function CR() {
      const {
        userContext: XX
      } = (0, pX.e)(), RX = (0, GX.usePurchasesAllowed)(), [CX, nX] = (0, fX.useState)(VX.h);
      (0, fX.useEffect)((() => (nX((0, VX.h)()), (0, VX.l)(nX))), []);
      const AX = (0, BX.e)(XX);
      ! function(XX, RX, CX) {
        const [nX, AX] = (0, fX.useState)(0);
        (0, fX.useEffect)((() => {
          if (!RX || null === XX) return;
          if (null !== CX) return void(0, BX.J)(XX, (0, VX.e)());
          if (null !== (0, BX.k)(XX)) return;
          let fX, nX = !1;
          return (0, eX.getBillingClient)().getOfferings(aX).then((RX => {
            let {
              offering: CX
            } = RX;
            (0, BX.J)(XX, null === CX ? [] : CX.packages.filter(NX.isPricedPackage))
          }), (XX => {
            console.error("New player deal: loading its prices failed", XX), nX || (fX = setTimeout((() => {
              AX((XX => XX + 1))
            }), DX))
          })), () => {
            nX = !0, clearTimeout(fX)
          }
        }), [XX, RX, CX, nX])
      }(AX, null !== (0, BX.o)(XX) && (RX || null !== CX), CX);
      const oX = (0, BX.P)();
      return RR(oX, (0, BX.o)(XX), XX, AX, CX),
        function() {
          const {
            userContext: XX
          } = (0, pX.e)(), {
            gameState: RX
          } = (0, PX.n)(["gameState"]);
          (0, fX.useEffect)((() => {
            if ("landingPage" !== RX || !XX.isLoggedIn() && !(0, GX.guestsMayBuy)()) return;
            const CX = (0, BX.g)(XX),
              fX = (0, JX.A)((XX => CX.includes(XX.item)));
            null !== fX && ((0, hX.reportAnalyticsClick)({
              id: "store.login_resume",
              value: fX.item
            }), (0, JX.p)({
              mode: "self",
              source: "loginResume",
              highlight: fX.item
            }))
          }), [XX, RX])
        }(),
        function(XX, RX, CX) {
          const aX = (0, fX.useRef)(null);
          (0, fX.useEffect)((() => {
            if (null === CX || null === XX || null === RX || aX.current === CX) return;
            aX.current = CX;
            const fX = XX.packs[0].pack;
            switch (CX.show) {
              case "popup":
                (0, BX.B)(RX), lX(XX);
                break;
              case "store":
                (0, JX.p)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, JX.p)({
                  mode: "self",
                  source: "loginResume",
                  highlight: fX.packageId
                });
                break;
              case "bought":
                (0, JX.p)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, BX.A)(RX), (0, mX.b)(fX.gems);
                break;
              case "gift":
                (0, JX.p)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                })
            }
          }), [CX, XX, RX])
        }(oX, AX, CX), null
    }
  },
  35556: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => GX,
      d: () => eX
    });
    CX(35559);
    var fX = CX(58),
      aX = CX(1189),
      nX = CX.n(aX),
      AX = CX(1275),
      oX = CX(1590),
      iX = CX(3681),
      LX = CX(1482),
      cX = CX(3424),
      dX = CX(4200),
      hX = CX(3248),
      PX = CX(1373);

    function GX(XX) {
      let {
        endsAt: RX,
        className: CX
      } = XX;
      return (0, PX.jsxs)("span", {
        className: nX()("NewPlayerDealClock", CX),
        children: [(0, PX.jsx)(LX.c, {
          name: "hourglass"
        }), (0, PX.jsx)(iX.g, {
          toTime: RX
        })]
      })
    }

    function NX(XX) {
      let {
        offered: RX,
        needsLogin: CX,
        busy: fX,
        highlight: aX,
        onBuy: iX
      } = XX;
      const {
        t: LX
      } = (0, AX.E)(), {
        pack: GX
      } = RX, NX = (0, dX.f)(RX.package);
      return (0, PX.jsxs)("div", {
        className: nX()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: aX
        }),
        children: [(0, PX.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [(0, PX.jsx)("img", {
            src: hX.d[RX.tier],
            alt: "",
            draggable: !1
          }), (0, PX.jsx)("span", {
            className: "NewPlayerDealTag",
            children: LX("newPlayerDeal:tag")
          })]
        }), (0, PX.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, PX.jsx)(cX.c, {
            className: "NewPlayerDealPackAmount",
            amount: GX.gems
          }), (0, PX.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: LX("newPlayerDeal:split", {
              usual: GX.usualGems.toLocaleString(),
              bonus: (GX.gems - GX.usualGems).toLocaleString()
            })
          })]
        }), (0, PX.jsx)(oX.n, {
          className: "NewPlayerDealBuy",
          loading: fX,
          onClick: iX,
          ariaLabel: LX("newPlayerDeal:buyLabel", {
            amount: GX.gems.toLocaleString(),
            price: NX
          }),
          children: LX(CX ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: NX
          })
        })]
      })
    }

    function eX(XX) {
      let {
        view: RX,
        needsLogin: CX,
        busy: aX,
        highlight: oX,
        onBuy: iX
      } = XX;
      const {
        t: LX
      } = (0, AX.E)();
      return (0, PX.jsxs)("div", {
        className: nX()("NewPlayerDealPacks", RX.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [RX.packs.map(((XX, RX) => (0, PX.jsxs)(fX.Fragment, {
          children: [RX > 0 && (0, PX.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, PX.jsx)("i", {})
          }), (0, PX.jsx)(NX, {
            offered: XX,
            needsLogin: CX,
            busy: aX,
            highlight: oX === XX.pack.packageId,
            onBuy: () => {
              iX(XX)
            }
          })]
        }, XX.pack.packageId))), (0, PX.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, PX.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: LX("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  35567: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => ZX,
      c: () => pX
    });
    CX(35559);
    var fX = CX(4191),
      aX = CX(1619),
      nX = CX(3228),
      AX = CX(4185),
      oX = CX(4168),
      iX = CX(4188),
      LX = CX(4153),
      cX = CX(1275),
      dX = CX(1503),
      hX = CX(1213),
      PX = CX(1590),
      GX = CX(1482),
      NX = CX(3424),
      eX = CX(3780),
      bX = CX(3663),
      QX = CX(3669),
      TX = CX(3671),
      uX = CX(1373);
    const jX = new iX.e(LX.getBillingClient, LX.addPurchaseRecordListener);
    let SX = !1;

    function zX(XX, RX) {
      null !== XX && (0, bX.u)(XX) || ((0, aX.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${RX.pack.packageId}`
      }), null !== XX && (0, bX.A)(XX), ZX(RX.pack.gems))
    }

    function WX(XX, RX, CX) {
      const aX = (0, bX.e)(RX);
      switch (XX.kind) {
        case "completed":
          zX(aX, CX);
          break;
        case "pending":
          nX = XX.intentId, AX = () => {
            eX.g.refresh(), zX(aX, CX)
          }, SX || (SX = !0, jX.listen()), jX.follow(nX, AX);
          break;
        case "unknownPackage":
          (0, bX.M)(RX, null);
          break;
        case "failed":
          XX.errorKey === fX.b.newPlayerDealUnavailable && (0, bX.M)(RX, null)
      }
      var nX, AX
    }

    function ZX(XX) {
      dX.NotificationProvider.showCustomPopup({
        body: RX => (0, uX.jsx)(JX, {
          gems: XX,
          close: RX
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function JX(XX) {
      let {
        gems: RX,
        close: CX
      } = XX;
      const {
        t: fX
      } = (0, cX.E)();
      return (0, uX.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, uX.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, uX.jsx)(GX.c, {
            name: "circle-check"
          }), (0, uX.jsx)(NX.c, {
            amount: RX
          }), (0, uX.jsx)("span", {
            children: fX("newPlayerDeal:added")
          })]
        }), (0, uX.jsx)(PX.n, {
          className: "NewPlayerDealAddedOk",
          onClick: CX,
          children: fX("general:ok")
        })]
      })
    }

    function pX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AX.c;
      const {
        userContext: CX
      } = (0, hX.e)(), {
        purchaseUnderWay: fX,
        notice: aX,
        buy: iX
      } = (0, oX.c)(RX), LX = (0, QX.h)(), cX = CX.mayBuy() || (0, nX.guestsMayBuy)(), dX = null === LX ? !cX : LX.guest && !CX.isLoggedIn();
      return {
        purchaseUnderWay: fX,
        notice: aX,
        needsLogin: dX,
        buyPack: function(fX, aX) {
          (0, bX.H)("new_player_deal.buy", (0, TX.c)(fX.arm, XX, aX.pack.packageId)), null === LX ? iX(function(XX) {
            return {
              sku: XX.pack.packageId,
              tier: XX.tier,
              amount: XX.pack.gems,
              bonusPercent: 0,
              package: XX.package
            }
          }(aX), null, {
            followPending: !1
          }).then((XX => {
            WX(XX, CX, aX)
          })) : dX ? RX(aX.pack.packageId, null) : zX((0, bX.e)(CX), aX)
        }
      }
    }
  },
  35559: () => {}
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);