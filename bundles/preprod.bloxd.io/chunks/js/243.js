export const id = 243;
export const ids = [243];
export const modules = {
  38712: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => pj
    });
    var HF = pF(51);
    const oF = "newPlayerDeal",
      vF = 36e5,
      WF = [4, 12, 20, 20, 30];
    const tF = 12 * vF;

    function KF(FF) {
      return FF - tF
    }

    function zF(FF, jF, pF) {
      const HF = KF(pF);
      return jF >= HF && jF < pF && (null === FF.lastShownAt || FF.lastShownAt < HF)
    }

    function CF(FF, jF) {
      const {
        arrival: pF,
        now: HF,
        endsAt: oF,
        playedOnDevice: tF
      } = jF;
      return !(HF >= oF || !tF) && (!(!zF(FF, HF, oF) && 0 !== FF.shownCount && null !== FF.lastShownAt) || "open" === pF && HF - FF.lastShownAt >= (KF = FF.shownCount, WF[Math.min(Math.max(KF, 1), WF.length) - 1] * vF));
      var KF
    }
    var qF = pF(344),
      gF = pF(1692),
      iF = pF(20),
      lF = pF(3143),
      sF = pF(4380),
      ZF = pF(4389),
      yF = pF(2242),
      JF = pF(1324),
      RF = pF(1252);
    var DF = pF(1571),
      hF = pF(29),
      bF = pF(708),
      OF = pF(3736),
      YF = pF(1579),
      XF = pF(3743),
      QF = pF(3169),
      mF = pF(1247),
      IF = pF(5413),
      MF = pF(3779),
      TF = pF(3785),
      LF = pF(1314),
      xF = pF(1665),
      fF = pF(4449),
      aF = pF(36123),
      VF = pF(3788),
      EF = pF(36139),
      dF = pF(1429);

    function nF(FF) {
      let {
        shownView: jF,
        close: pF,
        shownAt: oF
      } = FF;
      const {
        t: vF
      } = (0, LF.C)(), WF = (0, MF.S)(), {
        purchaseUnderWay: tF,
        notice: KF,
        needsLogin: zF,
        buyPack: CF
      } = (0, EF.d)("popup", (() => {
        pF(!1)
      })), qF = null === WF;
      (0, HF.useEffect)((() => {
        qF && pF(!1)
      }), [qF, pF]);
      const gF = null !== WF && void 0 !== WF ? WF : jF;
      (0, HF.useLayoutEffect)((() => {
        oF.current = performance.now()
      }), [oF]);
      const iF = FF => {
        (0, VF.f)(oF.current, performance.now()) || FF()
      };
      return (0, dF.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, dF.jsx)("div", {
          className: "NewPlayerDealPopupTitle",
          children: vF("newPlayerDeal:title")
        }), (0, dF.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: vF("newPlayerDeal:samePrice")
        }), (0, dF.jsx)(aF.e, {
          className: "NewPlayerDealClockBig",
          endsAt: gF.endsAt
        }), (0, dF.jsx)(aF.i, {
          view: gF,
          needsLogin: zF,
          busy: tF,
          highlight: null,
          onBuy: FF => {
            iF((() => {
              CF(gF, FF)
            }))
          }
        }), (0, dF.jsx)(fF.f, {
          notice: KF,
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, dF.jsx)(xF.H, {
          className: "NewPlayerDealNoThanks",
          onClick: () => {
            iF((() => {
              pF(!0)
            }))
          },
          children: vF("newPlayerDeal:noThanks")
        })]
      })
    }

    function BF(FF) {
      let {
        arm: jF,
        children: pF
      } = FF;
      return (0, HF.useEffect)((() => {
        (0, MF.I)(!0)
      }), []), (0, MF.V)(jF, "popup"), pF
    }

    function AF(FF) {
      let jF = null;
      const pF = {
        current: 1 / 0
      };
      let HF = () => {};
      DF.NotificationProvider.showCustomPopup({
        body: oF => (HF = oF, (0, dF.jsx)(BF, {
          arm: FF.arm,
          children: (0, dF.jsx)(nF, {
            shownView: FF,
            close: FF => {
              jF ??= FF, oF()
            },
            shownAt: pF
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, VF.f)(pF.current, performance.now()) || HF()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((pF => {
        (0, MF.I)(!1), !1 !== jF && "notificationTornDown" !== pF && (0, MF.A)("new_player_deal.close", (0, VF.d)(FF.arm, "popup"))
      }))
    }
    const UF = 2500,
      eF = 6e4;
    const GF = 500,
      SF = 6e4;

    function wF(FF) {
      const jF = Date.now() + SF;
      return new Promise((pF => {
        const HF = () => {
          FF() ? (0, XF.i)() || DF.NotificationProvider.hasPopup() || (0, YF.h)() || (0, MF.q)() || null !== iF.e.get("openEverythingMenuName") ? Date.now() > jF ? pF(!1) : setTimeout(HF, GF) : pF(!0) : pF(!1)
        };
        HF()
      }))
    }
    const cF = "newPlayerDealPointerDeferred_";
    let uF = !1,
      rF = null;

    function kF(FF, jF) {
      var pF;
      return (null === (pF = rF) || void 0 === pF ? void 0 : pF.accountId) === jF && rF.shownCount === FF.shownCount
    }

    function PF(FF, jF, pF) {
      return !!kF(jF, pF) && (rF = null, (0, MF.v)(pF), AF(FF), !0)
    }
    async function NF(FF, jF, pF, HF) {
      if (uF) return !1;
      let oF;
      uF = !0;
      try {
        oF = await async function(FF) {
          const {
            newPlayerDeal: jF,
            counted: pF
          } = await (0, RF.postJsonWithMetricsCookiesAndJsonResponse)(`${JF.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: FF
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: jF,
            counted: !0 === pF
          }
        }(jF.shownCount)
      } catch (vF) {
        return console.error("New player deal: counting a showing of its popup failed", vF), !1
      } finally {
        uF = !1
      }
      return (0, MF.M)(pF, oF.newPlayerDeal), oF.counted && null !== oF.newPlayerDeal && (rF = {
        accountId: HF,
        shownCount: oF.newPlayerDeal.shownCount
      }, "landingPage" === iF.e.get("gameState") && PF(FF, oF.newPlayerDeal, HF)), !0
    }
    let Fj = null;

    function jj(FF, jF, pF, oF, vF) {
      var WF;
      const {
        gameState: tF
      } = (0, iF.p)(["gameState"]), gF = "landingPage" === tF, {
        pointing: lF
      } = (0, OF.h)(), sF = (0, HF.useRef)(lF);
      sF.current = lF;
      const ZF = (0, HF.useRef)(FF);
      ZF.current = FF;
      const JF = (0, HF.useRef)(jF);
      JF.current = jF;
      const RF = (0, HF.useRef)(pF);
      RF.current = pF;
      const [DF, YF] = (0, HF.useState)(null), XF = (0, HF.useRef)(0), QF = (0, HF.useRef)(0), mF = (0, HF.useRef)(!1), IF = (0, HF.useCallback)((FF => {
        "open" === function(FF) {
          const jF = FF ? (0, bF.getVisitSessionId)() : (0, bF.peekVisitSessionId)(),
            pF = null !== jF && jF === Fj ? "return" : "open";
          return Fj = jF, pF
        }(FF) && (mF.current = !0), XF.current++, YF({
          seq: XF.current,
          kind: mF.current ? "open" : "return"
        })
      }), []);
      (0, HF.useEffect)((() => {
        if (!gF) return void YF(null);
        IF(!0);
        const FF = () => {
          "visible" === document.visibilityState && IF(!0)
        };
        return document.addEventListener("visibilitychange", FF), () => {
          document.removeEventListener("visibilitychange", FF)
        }
      }), [gF, IF]);
      const MF = null !== (WF = null === FF || void 0 === FF ? void 0 : FF.endsAt) && void 0 !== WF ? WF : null;
      (0, HF.useEffect)((() => {
        if (!gF || null === MF) return;
        const FF = KF(MF) - Date.now();
        if (FF <= 0 || FF > yF.e) return;
        const jF = setTimeout((() => {
          IF(!1)
        }), FF);
        return () => {
          clearTimeout(jF)
        }
      }), [gF, MF, IF]);
      const TF = null !== FF && null !== oF && null === vF;
      (0, HF.useEffect)((() => {
        if (null === DF || !TF || QF.current >= DF.seq) return;
        const FF = () => XF.current === DF.seq && "landingPage" === iF.e.get("gameState"),
          jF = setTimeout((() => {
            const jF = ZF.current,
              pF = JF.current;
            if (null === jF || null === pF || !FF()) return;
            QF.current = DF.seq;
            const HF = Date.now(),
              vF = kF(pF, oF);
            if (!(vF || CF(pF, {
                arrival: DF.kind,
                now: HF,
                endsAt: jF.endsAt,
                playedOnDevice: hF.j.getItem(qF.Lb) > 0
              }))) return void(mF.current = !1);
            const WF = zF(pF, HF, jF.endsAt);
            wF(FF).then((async FF => {
              const jF = ZF.current;
              FF && null !== jF && JF.current === pF && (!sF.current || WF || function(FF, jF) {
                return hF.j.getItem(cF + FF) === jF
              }(oF, pF.shownCount) ? vF ? PF(jF, pF, oF) && (mF.current = !1) : await NF(jF, pF, RF.current, oF) && (mF.current = !1) : function(FF, jF) {
                hF.j.setItem(cF + FF, jF)
              }(oF, pF.shownCount))
            }))
          }), UF);
        return () => {
          clearTimeout(jF)
        }
      }), [DF, TF, oF])
    }

    function pj() {
      const {
        userContext: FF
      } = (0, mF.c)(), jF = (0, lF.usePurchasesAllowed)(), [pF, vF] = (0, HF.useState)(TF.g);
      (0, HF.useEffect)((() => (vF((0, TF.g)()), (0, TF.k)(vF))), []);
      const WF = (0, MF.b)(FF);
      ! function(FF, jF, pF) {
        const [vF, WF] = (0, HF.useState)(0);
        (0, HF.useEffect)((() => {
          if (!jF || null === FF) return;
          if (null !== pF) return void(0, MF.E)(FF, (0, TF.d)());
          if (null !== (0, MF.g)(FF)) return;
          let HF, vF = !1;
          return (0, ZF.getBillingClient)().getOfferings(oF).then((jF => {
            let {
              offering: pF
            } = jF;
            (0, MF.E)(FF, null === pF ? [] : pF.packages.filter(sF.isPricedPackage))
          }), (FF => {
            console.error("New player deal: loading its prices failed", FF), vF || (HF = setTimeout((() => {
              WF((FF => FF + 1))
            }), eF))
          })), () => {
            vF = !0, clearTimeout(HF)
          }
        }), [FF, jF, pF, vF])
      }(WF, null !== (0, MF.i)(FF) && (jF || null !== pF), pF);
      const tF = (0, MF.S)();
      return jj(tF, (0, MF.i)(FF), FF, WF, pF),
        function() {
          const {
            userContext: FF
          } = (0, mF.c)(), {
            gameState: jF
          } = (0, iF.p)(["gameState"]);
          (0, HF.useEffect)((() => {
            if ("landingPage" !== jF || !FF.isLoggedIn() && !(0, lF.guestsMayBuy)()) return;
            const pF = (0, MF.c)(FF),
              HF = (0, QF.A)((FF => pF.includes(FF.item)));
            null !== HF && ((0, gF.reportAnalyticsClick)({
              id: "store.login_resume",
              value: HF.item
            }), (0, QF.q)({
              mode: "self",
              source: "loginResume",
              highlight: HF.item
            }))
          }), [FF, jF])
        }(),
        function(FF, jF, pF) {
          const oF = (0, HF.useRef)(null);
          (0, HF.useEffect)((() => {
            if (null === pF || null === FF || null === jF || oF.current === pF) return;
            oF.current = pF;
            const HF = FF.packs[0].pack;
            switch (pF.show) {
              case "popup":
                (0, MF.v)(jF), AF(FF);
                break;
              case "store":
                (0, QF.q)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, QF.q)({
                  mode: "self",
                  source: "loginResume",
                  highlight: HF.packageId
                });
                break;
              case "bought":
                (0, QF.q)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, MF.t)(jF), (0, EF.b)(HF.gems);
                break;
              case "gift":
                (0, QF.q)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, IF.d)()
            }
          }), [pF, FF, jF])
        }(tF, WF, pF), null
    }
  },
  36123: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => lF,
      i: () => ZF
    });
    pF(36132);
    var HF = pF(51),
      oF = pF(1233),
      vF = pF.n(oF),
      WF = pF(1314),
      tF = pF(1665),
      KF = pF(3796),
      zF = pF(1550),
      CF = pF(3492),
      qF = pF(4444),
      gF = pF(3173),
      iF = pF(1429);

    function lF(FF) {
      let {
        endsAt: jF,
        className: pF
      } = FF;
      return (0, iF.jsxs)("span", {
        className: vF()("NewPlayerDealClock", pF),
        children: [(0, iF.jsx)(zF.e, {
          name: "hourglass"
        }), (0, iF.jsx)(KF.e, {
          toTime: jF
        })]
      })
    }

    function sF(FF) {
      let {
        offered: jF,
        needsLogin: pF,
        busy: HF,
        highlight: oF,
        onBuy: KF
      } = FF;
      const {
        t: zF
      } = (0, WF.C)(), {
        pack: lF
      } = jF, sF = (0, qF.f)(jF.package);
      return (0, iF.jsxs)("div", {
        className: vF()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: oF
        }),
        children: [(0, iF.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [(0, iF.jsx)("img", {
            src: gF.d[jF.tier],
            alt: "",
            draggable: !1
          }), (0, iF.jsx)("span", {
            className: "NewPlayerDealTag",
            children: zF("newPlayerDeal:tag")
          })]
        }), (0, iF.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, iF.jsx)(CF.c, {
            className: "NewPlayerDealPackAmount",
            amount: lF.gems
          }), (0, iF.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: zF("newPlayerDeal:split", {
              usual: lF.usualGems.toLocaleString(),
              bonus: (lF.gems - lF.usualGems).toLocaleString()
            })
          })]
        }), (0, iF.jsx)(tF.l, {
          className: "NewPlayerDealBuy",
          loading: HF,
          onClick: KF,
          ariaLabel: zF("newPlayerDeal:buyLabel", {
            amount: lF.gems.toLocaleString(),
            price: sF
          }),
          children: zF(pF ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: sF
          })
        })]
      })
    }

    function ZF(FF) {
      let {
        view: jF,
        needsLogin: pF,
        busy: oF,
        highlight: tF,
        onBuy: KF
      } = FF;
      const {
        t: zF
      } = (0, WF.C)();
      return (0, iF.jsxs)("div", {
        className: vF()("NewPlayerDealPacks", jF.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [jF.packs.map(((FF, jF) => (0, iF.jsxs)(HF.Fragment, {
          children: [jF > 0 && (0, iF.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, iF.jsx)("i", {})
          }), (0, iF.jsx)(sF, {
            offered: FF,
            needsLogin: pF,
            busy: oF,
            highlight: tF === FF.pack.packageId,
            onBuy: () => {
              KF(FF)
            }
          })]
        }, FF.pack.packageId))), (0, iF.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, iF.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: zF("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  36139: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => XF,
      d: () => mF
    });
    pF(36132);
    var HF = pF(4437),
      oF = pF(1692),
      vF = pF(3143),
      WF = pF(4427),
      tF = pF(4403),
      KF = pF(4433),
      zF = pF(4389),
      CF = pF(1314),
      qF = pF(1571),
      gF = pF(1247),
      iF = pF(1665),
      lF = pF(1550),
      sF = pF(3492),
      ZF = pF(3819),
      yF = pF(3779),
      JF = pF(3785),
      RF = pF(3788),
      DF = pF(1429);
    const hF = new KF.c(zF.getBillingClient, zF.addPurchaseRecordListener);
    let bF = !1;

    function OF(FF, jF) {
      null !== FF && (0, yF.n)(FF) || ((0, oF.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${jF.pack.packageId}`
      }), null !== FF && (0, yF.t)(FF), XF(jF.pack.gems))
    }

    function YF(FF, jF, pF) {
      const oF = (0, yF.b)(jF);
      switch (FF.kind) {
        case "completed":
          OF(oF, pF);
          break;
        case "pending":
        case "blocked":
          vF = FF.intentId, WF = () => {
            ZF.i.refresh(), OF(oF, pF)
          }, bF || (bF = !0, hF.listen()), hF.follow(vF, WF);
          break;
        case "unknownPackage":
          (0, yF.M)(jF, null);
          break;
        case "failed":
          FF.errorKey === HF.b.newPlayerDealUnavailable && (0, yF.M)(jF, null)
      }
      var vF, WF
    }

    function XF(FF) {
      qF.NotificationProvider.showCustomPopup({
        body: jF => (0, DF.jsx)(QF, {
          gems: FF,
          close: jF
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function QF(FF) {
      let {
        gems: jF,
        close: pF
      } = FF;
      const {
        t: HF
      } = (0, CF.C)();
      return (0, DF.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, DF.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, DF.jsx)(lF.e, {
            name: "circle-check"
          }), (0, DF.jsx)(sF.c, {
            amount: jF
          }), (0, DF.jsx)("span", {
            children: HF("newPlayerDeal:added")
          })]
        }), (0, DF.jsx)(iF.l, {
          className: "NewPlayerDealAddedOk",
          onClick: pF,
          children: HF("general:ok")
        })]
      })
    }

    function mF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: pF
      } = (0, gF.c)(), HF = (FF, pF) => {
        jF(), (0, WF.c)(FF, pF, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: oF,
        notice: KF,
        buy: zF
      } = (0, tF.e)(HF), CF = (0, JF.g)(), qF = pF.mayBuy() || (0, vF.guestsMayBuy)(), iF = null === CF ? !qF : CF.guest && !pF.isLoggedIn();
      return {
        purchaseUnderWay: oF,
        notice: KF,
        needsLogin: iF,
        buyPack: function(jF, oF) {
          (0, yF.A)("new_player_deal.buy", (0, RF.d)(jF.arm, FF, oF.pack.packageId)), null === CF ? zF(function(FF) {
            return {
              sku: FF.pack.packageId,
              tier: FF.tier,
              amount: FF.pack.gems,
              bonusPercent: 0,
              package: FF.package
            }
          }(oF), null, {
            followPending: !1
          }).then((FF => {
            YF(FF, pF, oF)
          })) : iF ? HF(oF.pack.packageId, null) : OF((0, yF.b)(pF), oF)
        }
      }
    }
  },
  36132: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);