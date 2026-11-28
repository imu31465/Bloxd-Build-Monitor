export const id = 231;
export const ids = [231];
export const modules = {
  37871: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => cZ
    });
    var eJ = cJ(45);
    const sJ = "newPlayerDeal",
      nJ = 36e5,
      WJ = [4, 12, 20, 20, 30];
    const PJ = 12 * nJ;

    function xJ(JJ) {
      return JJ - PJ
    }

    function FJ(JJ, ZJ, cJ) {
      const eJ = xJ(cJ);
      return ZJ >= eJ && ZJ < cJ && (null === JJ.lastShownAt || JJ.lastShownAt < eJ)
    }

    function iJ(JJ, ZJ) {
      const {
        arrival: cJ,
        now: eJ,
        endsAt: sJ,
        playedOnDevice: PJ
      } = ZJ;
      return !(eJ >= sJ || !PJ) && (!(!FJ(JJ, eJ, sJ) && 0 !== JJ.shownCount && null !== JJ.lastShownAt) || "open" === cJ && eJ - JJ.lastShownAt >= (xJ = JJ.shownCount, WJ[Math.min(Math.max(xJ, 1), WJ.length) - 1] * nJ));
      var xJ
    }
    var hJ = cJ(365),
      SJ = cJ(1572),
      RJ = cJ(16),
      CJ = cJ(3237),
      tJ = cJ(4232),
      gJ = cJ(4241),
      pJ = cJ(2108),
      qJ = cJ(1215),
      jJ = cJ(1140);
    var IJ = cJ(1427),
      wJ = cJ(31),
      LJ = cJ(689),
      AJ = cJ(3667),
      bJ = cJ(1433),
      EJ = cJ(3669),
      HJ = cJ(3232),
      aJ = cJ(1138),
      vJ = cJ(3711),
      zJ = cJ(3717),
      QJ = cJ(4283),
      VJ = cJ(1201),
      GJ = cJ(1536),
      kJ = cJ(4302),
      dJ = cJ(35525),
      MJ = cJ(3719),
      YJ = cJ(35534),
      uJ = cJ(1317);

    function OJ(JJ) {
      let {
        shownView: ZJ,
        close: cJ
      } = JJ;
      const {
        t: sJ
      } = (0, VJ.y)(), nJ = (0, vJ.L)(), {
        purchaseUnderWay: WJ,
        notice: PJ,
        needsLogin: xJ,
        buyPack: FJ
      } = (0, YJ.e)("popup", ((JJ, ZJ) => {
        cJ(!1), (0, QJ.d)(JJ, ZJ)
      })), iJ = null === nJ;
      (0, eJ.useEffect)((() => {
        iJ && cJ(!1)
      }), [iJ, cJ]);
      const hJ = null !== nJ && void 0 !== nJ ? nJ : ZJ;
      return (0, uJ.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, uJ.jsx)("div", {
          className: "NewPlayerDealPopupTitle",
          children: sJ("newPlayerDeal:title")
        }), (0, uJ.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: sJ("newPlayerDeal:samePrice")
        }), (0, uJ.jsx)(dJ.b, {
          className: "NewPlayerDealClockBig",
          endsAt: hJ.endsAt
        }), (0, uJ.jsx)(dJ.f, {
          view: hJ,
          needsLogin: xJ,
          busy: WJ,
          highlight: null,
          onBuy: JJ => {
            FJ(hJ, JJ)
          }
        }), (0, uJ.jsx)(kJ.i, {
          notice: PJ,
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, uJ.jsx)(kJ.c, {
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, uJ.jsx)(GJ.Q, {
          className: "NewPlayerDealNoThanks",
          onClick: () => {
            cJ(!0)
          },
          children: sJ("newPlayerDeal:noThanks")
        })]
      })
    }

    function KJ(JJ) {
      let {
        arm: ZJ,
        children: cJ
      } = JJ;
      return (0, eJ.useEffect)((() => {
        (0, vJ.G)(!0)
      }), []), (0, vJ.P)(ZJ, "popup"), cJ
    }

    function lJ(JJ) {
      let ZJ = null;
      IJ.NotificationProvider.showCustomPopup({
        body: cJ => (0, uJ.jsx)(KJ, {
          arm: JJ.arm,
          children: (0, uJ.jsx)(OJ, {
            shownView: JJ,
            close: JJ => {
              ZJ ??= JJ, cJ()
            }
          })
        }),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((cJ => {
        (0, vJ.G)(!1), !1 !== ZJ && "notificationTornDown" !== cJ && (0, vJ.C)("new_player_deal.close", (0, MJ.b)(JJ.arm, "popup"))
      }))
    }
    const NJ = 2500,
      yJ = 6e4;
    const DJ = 500,
      BJ = 6e4;

    function rJ(JJ) {
      const ZJ = Date.now() + BJ;
      return new Promise((cJ => {
        const eJ = () => {
          JJ() ? (0, EJ.d)() || IJ.NotificationProvider.hasPopup() || (0, bJ.k)() || (0, vJ.s)() || null !== RJ.d.get("openEverythingMenuName") ? Date.now() > ZJ ? cJ(!1) : setTimeout(eJ, DJ) : cJ(!0) : cJ(!1)
        };
        eJ()
      }))
    }
    const mJ = "newPlayerDealPointerDeferred_";
    let fJ = !1,
      XJ = null;

    function UJ(JJ, ZJ) {
      var cJ;
      return (null === (cJ = XJ) || void 0 === cJ ? void 0 : cJ.accountId) === ZJ && XJ.shownCount === JJ.shownCount
    }

    function TJ(JJ, ZJ, cJ) {
      return !!UJ(ZJ, cJ) && (XJ = null, (0, vJ.x)(cJ), lJ(JJ), !0)
    }
    async function oJ(JJ, ZJ, cJ, eJ) {
      if (fJ) return !1;
      let sJ;
      fJ = !0;
      try {
        sJ = await async function(JJ) {
          const {
            newPlayerDeal: ZJ,
            counted: cJ
          } = await (0, jJ.postJsonWithMetricsCookiesAndJsonResponse)(`${qJ.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: JJ
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: ZJ,
            counted: !0 === cJ
          }
        }(ZJ.shownCount)
      } catch (nJ) {
        return console.error("New player deal: counting a showing of its popup failed", nJ), !1
      } finally {
        fJ = !1
      }
      return (0, vJ.J)(cJ, sJ.newPlayerDeal), sJ.counted && null !== sJ.newPlayerDeal && (XJ = {
        accountId: eJ,
        shownCount: sJ.newPlayerDeal.shownCount
      }, "landingPage" === RJ.d.get("gameState") && TJ(JJ, sJ.newPlayerDeal, eJ)), !0
    }
    let JZ = null;

    function ZZ(JJ, ZJ, cJ, sJ, nJ) {
      var WJ;
      const {
        gameState: PJ
      } = (0, RJ.n)(["gameState"]), SJ = "landingPage" === PJ, {
        pointing: CJ
      } = (0, AJ.h)(), tJ = (0, eJ.useRef)(CJ);
      tJ.current = CJ;
      const gJ = (0, eJ.useRef)(JJ);
      gJ.current = JJ;
      const qJ = (0, eJ.useRef)(ZJ);
      qJ.current = ZJ;
      const jJ = (0, eJ.useRef)(cJ);
      jJ.current = cJ;
      const [IJ, bJ] = (0, eJ.useState)(null), EJ = (0, eJ.useRef)(0), HJ = (0, eJ.useRef)(0), aJ = (0, eJ.useRef)(!1), vJ = (0, eJ.useCallback)((JJ => {
        "open" === function(JJ) {
          const ZJ = JJ ? (0, LJ.getVisitSessionId)() : (0, LJ.peekVisitSessionId)(),
            cJ = null !== ZJ && ZJ === JZ ? "return" : "open";
          return JZ = ZJ, cJ
        }(JJ) && (aJ.current = !0), EJ.current++, bJ({
          seq: EJ.current,
          kind: aJ.current ? "open" : "return"
        })
      }), []);
      (0, eJ.useEffect)((() => {
        if (!SJ) return void bJ(null);
        vJ(!0);
        const JJ = () => {
          "visible" === document.visibilityState && vJ(!0)
        };
        return document.addEventListener("visibilitychange", JJ), () => {
          document.removeEventListener("visibilitychange", JJ)
        }
      }), [SJ, vJ]);
      const zJ = null !== (WJ = null === JJ || void 0 === JJ ? void 0 : JJ.endsAt) && void 0 !== WJ ? WJ : null;
      (0, eJ.useEffect)((() => {
        if (!SJ || null === zJ) return;
        const JJ = xJ(zJ) - Date.now();
        if (JJ <= 0 || JJ > pJ.d) return;
        const ZJ = setTimeout((() => {
          vJ(!1)
        }), JJ);
        return () => {
          clearTimeout(ZJ)
        }
      }), [SJ, zJ, vJ]);
      const QJ = null !== JJ && null !== sJ && null === nJ;
      (0, eJ.useEffect)((() => {
        if (null === IJ || !QJ || HJ.current >= IJ.seq) return;
        const JJ = () => EJ.current === IJ.seq && "landingPage" === RJ.d.get("gameState"),
          ZJ = setTimeout((() => {
            const ZJ = gJ.current,
              cJ = qJ.current;
            if (null === ZJ || null === cJ || !JJ()) return;
            HJ.current = IJ.seq;
            const eJ = Date.now(),
              nJ = UJ(cJ, sJ);
            if (!(nJ || iJ(cJ, {
                arrival: IJ.kind,
                now: eJ,
                endsAt: ZJ.endsAt,
                playedOnDevice: wJ.k.getItem(hJ.Ib) > 0
              }))) return void(aJ.current = !1);
            const WJ = FJ(cJ, eJ, ZJ.endsAt);
            rJ(JJ).then((async JJ => {
              const ZJ = gJ.current;
              JJ && null !== ZJ && qJ.current === cJ && (!tJ.current || WJ || function(JJ, ZJ) {
                return wJ.k.getItem(mJ + JJ) === ZJ
              }(sJ, cJ.shownCount) ? nJ ? TJ(ZJ, cJ, sJ) && (aJ.current = !1) : await oJ(ZJ, cJ, jJ.current, sJ) && (aJ.current = !1) : function(JJ, ZJ) {
                wJ.k.setItem(mJ + JJ, ZJ)
              }(sJ, cJ.shownCount))
            }))
          }), NJ);
        return () => {
          clearTimeout(ZJ)
        }
      }), [IJ, QJ, sJ])
    }

    function cZ() {
      const {
        userContext: JJ
      } = (0, aJ.b)(), ZJ = (0, CJ.usePurchasesAllowed)(), [cJ, nJ] = (0, eJ.useState)(zJ.l);
      (0, eJ.useEffect)((() => (nJ((0, zJ.l)()), (0, zJ.o)(nJ))), []);
      const WJ = (0, vJ.e)(JJ);
      ! function(JJ, ZJ, cJ) {
        const [nJ, WJ] = (0, eJ.useState)(0);
        (0, eJ.useEffect)((() => {
          if (!ZJ || null === JJ) return;
          if (null !== cJ) return void(0, vJ.E)(JJ, (0, zJ.f)());
          if (null !== (0, vJ.j)(JJ)) return;
          let eJ, nJ = !1;
          return (0, gJ.getBillingClient)().getOfferings(sJ).then((ZJ => {
            let {
              offering: cJ
            } = ZJ;
            (0, vJ.E)(JJ, null === cJ ? [] : cJ.packages.filter(tJ.isPricedPackage))
          }), (JJ => {
            console.error("New player deal: loading its prices failed", JJ), nJ || (eJ = setTimeout((() => {
              WJ((JJ => JJ + 1))
            }), yJ))
          })), () => {
            nJ = !0, clearTimeout(eJ)
          }
        }), [JJ, ZJ, cJ, nJ])
      }(WJ, null !== (0, vJ.l)(JJ) && (ZJ || null !== cJ), cJ);
      const PJ = (0, vJ.L)();
      return ZZ(PJ, (0, vJ.l)(JJ), JJ, WJ, cJ),
        function() {
          const {
            userContext: JJ
          } = (0, aJ.b)(), {
            gameState: ZJ
          } = (0, RJ.n)(["gameState"]);
          (0, eJ.useEffect)((() => {
            if ("landingPage" !== ZJ || !JJ.isLoggedIn() && !(0, CJ.guestsMayBuy)()) return;
            const cJ = (0, vJ.i)(JJ),
              eJ = (0, HJ.t)((JJ => cJ.includes(JJ.item)));
            null !== eJ && ((0, SJ.reportAnalyticsClick)({
              id: "store.login_resume",
              value: eJ.item
            }), (0, HJ.h)({
              mode: "self",
              source: "loginResume",
              highlight: eJ.item
            }))
          }), [JJ, ZJ])
        }(),
        function(JJ, ZJ, cJ) {
          const sJ = (0, eJ.useRef)(null);
          (0, eJ.useEffect)((() => {
            if (null === cJ || null === JJ || null === ZJ || sJ.current === cJ) return;
            sJ.current = cJ;
            const eJ = JJ.packs[0].pack;
            switch (cJ.show) {
              case "popup":
                (0, vJ.x)(ZJ), lJ(JJ);
                break;
              case "store":
                (0, HJ.h)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, HJ.h)({
                  mode: "self",
                  source: "loginResume",
                  highlight: eJ.packageId
                });
                break;
              case "bought":
                (0, HJ.h)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, vJ.w)(ZJ), (0, YJ.c)(eJ.gems);
                break;
              case "gift":
                (0, HJ.h)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                })
            }
          }), [cJ, JJ, ZJ])
        }(PJ, WJ, cJ), null
    }
  },
  35525: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => CJ,
      f: () => gJ
    });
    cJ(35530);
    var eJ = cJ(45),
      sJ = cJ(1116),
      nJ = cJ.n(sJ),
      WJ = cJ(1201),
      PJ = cJ(1536),
      xJ = cJ(3732),
      FJ = cJ(1409),
      iJ = cJ(3425),
      hJ = cJ(4294),
      SJ = cJ(3255),
      RJ = cJ(1317);

    function CJ(JJ) {
      let {
        endsAt: ZJ,
        className: cJ
      } = JJ;
      return (0, RJ.jsxs)("span", {
        className: nJ()("NewPlayerDealClock", cJ),
        children: [(0, RJ.jsx)(FJ.e, {
          name: "hourglass"
        }), (0, RJ.jsx)(xJ.c, {
          toTime: ZJ
        })]
      })
    }

    function tJ(JJ) {
      let {
        offered: ZJ,
        needsLogin: cJ,
        busy: eJ,
        highlight: sJ,
        onBuy: xJ
      } = JJ;
      const {
        t: FJ
      } = (0, WJ.y)(), {
        pack: CJ
      } = ZJ, tJ = (0, hJ.f)(ZJ.package);
      return (0, RJ.jsxs)("div", {
        className: nJ()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: sJ
        }),
        children: [(0, RJ.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [(0, RJ.jsx)("img", {
            src: SJ.e[ZJ.tier],
            alt: "",
            draggable: !1
          }), (0, RJ.jsx)("span", {
            className: "NewPlayerDealTag",
            children: FJ("newPlayerDeal:tag")
          })]
        }), (0, RJ.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, RJ.jsx)(iJ.e, {
            className: "NewPlayerDealPackAmount",
            amount: CJ.gems
          }), (0, RJ.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: FJ("newPlayerDeal:split", {
              usual: CJ.usualGems.toLocaleString(),
              bonus: (CJ.gems - CJ.usualGems).toLocaleString()
            })
          })]
        }), (0, RJ.jsx)(PJ.o, {
          className: "NewPlayerDealBuy",
          loading: eJ,
          onClick: xJ,
          ariaLabel: FJ("newPlayerDeal:buyLabel", {
            amount: CJ.gems.toLocaleString(),
            price: tJ
          }),
          children: FJ(cJ ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: tJ
          })
        })]
      })
    }

    function gJ(JJ) {
      let {
        view: ZJ,
        needsLogin: cJ,
        busy: sJ,
        highlight: PJ,
        onBuy: xJ
      } = JJ;
      const {
        t: FJ
      } = (0, WJ.y)();
      return (0, RJ.jsxs)("div", {
        className: nJ()("NewPlayerDealPacks", ZJ.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [ZJ.packs.map(((JJ, ZJ) => (0, RJ.jsxs)(eJ.Fragment, {
          children: [ZJ > 0 && (0, RJ.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, RJ.jsx)("i", {})
          }), (0, RJ.jsx)(tJ, {
            offered: JJ,
            needsLogin: cJ,
            busy: sJ,
            highlight: PJ === JJ.pack.packageId,
            onBuy: () => {
              xJ(JJ)
            }
          })]
        }, JJ.pack.packageId))), (0, RJ.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, RJ.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: FJ("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  35534: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => EJ,
      e: () => aJ
    });
    cJ(35530);
    var eJ = cJ(4291),
      sJ = cJ(1572),
      nJ = cJ(3237),
      WJ = cJ(4283),
      PJ = cJ(4261),
      xJ = cJ(4285),
      FJ = cJ(4241),
      iJ = cJ(1201),
      hJ = cJ(1427),
      SJ = cJ(1138),
      RJ = cJ(1536),
      CJ = cJ(1409),
      tJ = cJ(3425),
      gJ = cJ(3856),
      pJ = cJ(3711),
      qJ = cJ(3717),
      jJ = cJ(3719),
      IJ = cJ(1317);
    const wJ = new xJ.d(FJ.getBillingClient, FJ.addPurchaseRecordListener);
    let LJ = !1;

    function AJ(JJ, ZJ) {
      null !== JJ && (0, pJ.q)(JJ) || ((0, sJ.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${ZJ.pack.packageId}`
      }), null !== JJ && (0, pJ.w)(JJ), EJ(ZJ.pack.gems))
    }

    function bJ(JJ, ZJ, cJ) {
      const sJ = (0, pJ.e)(ZJ);
      switch (JJ.kind) {
        case "completed":
          AJ(sJ, cJ);
          break;
        case "pending":
          nJ = JJ.intentId, WJ = () => {
            gJ.g.refresh(), AJ(sJ, cJ)
          }, LJ || (LJ = !0, wJ.listen()), wJ.follow(nJ, WJ);
          break;
        case "unknownPackage":
          (0, pJ.J)(ZJ, null);
          break;
        case "failed":
          JJ.errorKey === eJ.d.newPlayerDealUnavailable && (0, pJ.J)(ZJ, null)
      }
      var nJ, WJ
    }

    function EJ(JJ) {
      hJ.NotificationProvider.showCustomPopup({
        body: ZJ => (0, IJ.jsx)(HJ, {
          gems: JJ,
          close: ZJ
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function HJ(JJ) {
      let {
        gems: ZJ,
        close: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, iJ.y)();
      return (0, IJ.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, IJ.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, IJ.jsx)(CJ.e, {
            name: "circle-check"
          }), (0, IJ.jsx)(tJ.e, {
            amount: ZJ
          }), (0, IJ.jsx)("span", {
            children: eJ("newPlayerDeal:added")
          })]
        }), (0, IJ.jsx)(RJ.o, {
          className: "NewPlayerDealAddedOk",
          onClick: cJ,
          children: eJ("general:ok")
        })]
      })
    }

    function aJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WJ.d;
      const {
        userContext: cJ
      } = (0, SJ.b)(), {
        purchaseUnderWay: eJ,
        notice: sJ,
        buy: xJ
      } = (0, PJ.b)(ZJ), FJ = (0, qJ.l)(), iJ = cJ.mayBuy() || (0, nJ.guestsMayBuy)(), hJ = null === FJ ? !iJ : FJ.guest && !cJ.isLoggedIn();
      return {
        purchaseUnderWay: eJ,
        notice: sJ,
        needsLogin: hJ,
        buyPack: function(eJ, sJ) {
          (0, pJ.C)("new_player_deal.buy", (0, jJ.b)(eJ.arm, JJ, sJ.pack.packageId)), null === FJ ? xJ(function(JJ) {
            return {
              sku: JJ.pack.packageId,
              tier: JJ.tier,
              amount: JJ.pack.gems,
              bonusPercent: 0,
              package: JJ.package
            }
          }(sJ), null, {
            followPending: !1
          }).then((JJ => {
            bJ(JJ, cJ, sJ)
          })) : hJ ? ZJ(sJ.pack.packageId, null) : AJ((0, pJ.e)(cJ), sJ)
        }
      }
    }
  },
  35530: () => {}
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);