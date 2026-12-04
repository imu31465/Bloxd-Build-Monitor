export const id = 249;
export const ids = [249];
export const modules = {
  39329: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => Ic
    });
    var KF = IF(83);
    const sF = "newPlayerDeal",
      AF = 36e5,
      uF = [4, 12, 20, 20, 30];
    const iF = 12 * AF;

    function bF(FF) {
      return FF - iF
    }

    function oF(FF, cF, IF) {
      const KF = bF(IF);
      return cF >= KF && cF < IF && (null === FF.lastShownAt || FF.lastShownAt < KF)
    }

    function rF(FF, cF) {
      const {
        arrival: IF,
        now: KF,
        endsAt: sF,
        playedOnDevice: iF
      } = cF;
      return !(KF >= sF || !iF) && (!(!oF(FF, KF, sF) && 0 !== FF.shownCount && null !== FF.lastShownAt) || "open" === IF && KF - FF.lastShownAt >= (bF = FF.shownCount, uF[Math.min(Math.max(bF, 1), uF.length) - 1] * AF));
      var bF
    }
    var GF = IF(440),
      kF = IF(1745),
      QF = IF(26),
      YF = IF(2387),
      zF = IF(4724),
      BF = IF(4252),
      JF = IF(2329),
      SF = IF(1400),
      VF = IF(1322);
    var tF = IF(1590),
      RF = IF(49),
      pF = IF(1048),
      fF = IF(3930),
      MF = IF(1598),
      eF = IF(3935),
      DF = IF(3368),
      LF = IF(1316),
      CF = IF(5598),
      xF = IF(3972),
      aF = IF(3976),
      qF = IF(1393),
      PF = IF(1714),
      TF = IF(4774),
      dF = IF(36554),
      XF = IF(3985),
      yF = IF(36571),
      lF = IF(1490);

    function HF(FF) {
      let {
        shownView: cF,
        close: IF,
        shownAt: sF
      } = FF;
      const {
        t: AF
      } = (0, qF.F)(), uF = (0, xF.I)(), {
        purchaseUnderWay: iF,
        notice: bF,
        needsLogin: oF,
        buyPack: rF
      } = (0, yF.c)("popup", (() => {
        IF(!1)
      })), GF = null === uF;
      (0, KF.useEffect)((() => {
        GF && IF(!1)
      }), [GF, IF]);
      const kF = null !== uF && void 0 !== uF ? uF : cF;
      (0, KF.useLayoutEffect)((() => {
        sF.current = performance.now()
      }), [sF]);
      const QF = FF => {
        (0, XF.h)(sF.current, performance.now()) || FF()
      };
      return (0, lF.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, lF.jsx)("div", {
          className: "NewPlayerDealPopupTitle",
          children: AF("newPlayerDeal:title")
        }), (0, lF.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: AF("newPlayerDeal:samePrice")
        }), (0, lF.jsx)(dF.d, {
          className: "NewPlayerDealClockBig",
          endsAt: kF.endsAt,
          children: (0, lF.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: AF("newPlayerDeal:limit")
          })
        }), (0, lF.jsx)(dF.g, {
          view: kF,
          needsLogin: oF,
          busy: iF,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: FF => {
            QF((() => {
              rF(kF, FF)
            }))
          }
        }), (0, lF.jsx)(TF.e, {
          notice: bF,
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, lF.jsx)(PF.h, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            QF((() => {
              IF(!0)
            }))
          },
          children: AF("newPlayerDeal:noThanks")
        })]
      })
    }

    function OF(FF) {
      let {
        arm: cF,
        children: IF
      } = FF;
      return (0, KF.useEffect)((() => {
        (0, xF.B)(!0)
      }), []), (0, xF.K)(cF, "popup"), IF
    }

    function UF(FF) {
      let cF = null;
      const IF = {
        current: 1 / 0
      };
      let KF = () => {};
      tF.NotificationProvider.showCustomPopup({
        body: sF => (KF = sF, (0, lF.jsx)(OF, {
          arm: FF.arm,
          children: (0, lF.jsx)(HF, {
            shownView: FF,
            close: FF => {
              cF ??= FF, sF()
            },
            shownAt: IF
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, XF.h)(IF.current, performance.now()) || KF()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((IF => {
        (0, xF.B)(!1), !1 !== cF && "notificationTornDown" !== IF && (0, xF.y)("new_player_deal.close", (0, XF.c)(FF.arm, "popup"))
      }))
    }
    const hF = 2500,
      mF = 6e4;
    const nF = 500,
      ZF = 6e4;

    function jF(FF) {
      const cF = Date.now() + ZF;
      return new Promise((IF => {
        const KF = () => {
          FF() ? (0, eF.g)() || tF.NotificationProvider.hasPopup() || (0, MF.i)() || (0, xF.n)() || null !== QF.c.get("openEverythingMenuName") ? Date.now() > cF ? IF(!1) : setTimeout(KF, nF) : IF(!0) : IF(!1)
        };
        KF()
      }))
    }
    const NF = "newPlayerDealPointerDeferred_";
    let wF = !1,
      EF = null;

    function gF(FF, cF) {
      var IF;
      return (null === (IF = EF) || void 0 === IF ? void 0 : IF.accountId) === cF && EF.shownCount === FF.shownCount
    }

    function WF(FF, cF, IF) {
      return !!gF(cF, IF) && (EF = null, (0, xF.t)(IF), UF(FF), !0)
    }
    async function vF(FF, cF, IF, KF) {
      if (wF) return !1;
      let sF;
      wF = !0;
      try {
        sF = await async function(FF) {
          const {
            newPlayerDeal: cF,
            counted: IF
          } = await (0, VF.postJsonWithMetricsCookiesAndJsonResponse)(`${SF.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: FF
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: cF,
            counted: !0 === IF
          }
        }(cF.shownCount)
      } catch (AF) {
        return console.error("New player deal: counting a showing of its popup failed", AF), !1
      } finally {
        wF = !1
      }
      return (0, xF.D)(IF, sF.newPlayerDeal), sF.counted && null !== sF.newPlayerDeal && (EF = {
        accountId: KF,
        shownCount: sF.newPlayerDeal.shownCount
      }, "landingPage" === QF.c.get("gameState") && WF(FF, sF.newPlayerDeal, KF)), !0
    }
    let Fc = null;

    function cc(FF, cF, IF, sF, AF) {
      var uF;
      const {
        gameState: iF
      } = (0, QF.n)(["gameState"]), kF = "landingPage" === iF, {
        pointing: YF
      } = (0, fF.g)(), zF = (0, KF.useRef)(YF);
      zF.current = YF;
      const BF = (0, KF.useRef)(FF);
      BF.current = FF;
      const SF = (0, KF.useRef)(cF);
      SF.current = cF;
      const VF = (0, KF.useRef)(IF);
      VF.current = IF;
      const [tF, MF] = (0, KF.useState)(null), eF = (0, KF.useRef)(0), DF = (0, KF.useRef)(0), LF = (0, KF.useRef)(!1), CF = (0, KF.useCallback)((FF => {
        "open" === function(FF) {
          const cF = FF ? (0, pF.getVisitSessionId)() : (0, pF.peekVisitSessionId)(),
            IF = null !== cF && cF === Fc ? "return" : "open";
          return Fc = cF, IF
        }(FF) && (LF.current = !0), eF.current++, MF({
          seq: eF.current,
          kind: LF.current ? "open" : "return"
        })
      }), []);
      (0, KF.useEffect)((() => {
        if (!kF) return void MF(null);
        CF(!0);
        const FF = () => {
          "visible" === document.visibilityState && CF(!0)
        };
        return document.addEventListener("visibilitychange", FF), () => {
          document.removeEventListener("visibilitychange", FF)
        }
      }), [kF, CF]);
      const xF = null !== (uF = null === FF || void 0 === FF ? void 0 : FF.endsAt) && void 0 !== uF ? uF : null;
      (0, KF.useEffect)((() => {
        if (!kF || null === xF) return;
        const FF = bF(xF) - Date.now();
        if (FF <= 0 || FF > JF.e) return;
        const cF = setTimeout((() => {
          CF(!1)
        }), FF);
        return () => {
          clearTimeout(cF)
        }
      }), [kF, xF, CF]);
      const aF = null !== FF && null !== sF && null === AF;
      (0, KF.useEffect)((() => {
        if (null === tF || !aF || DF.current >= tF.seq) return;
        const FF = () => eF.current === tF.seq && "landingPage" === QF.c.get("gameState"),
          cF = setTimeout((() => {
            const cF = BF.current,
              IF = SF.current;
            if (null === cF || null === IF || !FF()) return;
            DF.current = tF.seq;
            const KF = Date.now(),
              AF = gF(IF, sF);
            if (!(AF || rF(IF, {
                arrival: tF.kind,
                now: KF,
                endsAt: cF.endsAt,
                playedOnDevice: RF.g.getItem(GF.Ub) > 0
              }))) return void(LF.current = !1);
            const uF = oF(IF, KF, cF.endsAt);
            jF(FF).then((async FF => {
              const cF = BF.current;
              FF && null !== cF && SF.current === IF && (!zF.current || uF || function(FF, cF) {
                return RF.g.getItem(NF + FF) === cF
              }(sF, IF.shownCount) ? AF ? WF(cF, IF, sF) && (LF.current = !1) : await vF(cF, IF, VF.current, sF) && (LF.current = !1) : function(FF, cF) {
                RF.g.setItem(NF + FF, cF)
              }(sF, IF.shownCount))
            }))
          }), hF);
        return () => {
          clearTimeout(cF)
        }
      }), [tF, aF, sF])
    }

    function Ic() {
      const {
        userContext: FF
      } = (0, LF.e)(), cF = (0, YF.usePurchasesAllowed)(), [IF, AF] = (0, KF.useState)(aF.k);
      (0, KF.useEffect)((() => (AF((0, aF.k)()), (0, aF.o)(AF))), []);
      const uF = (0, xF.c)(FF);
      ! function(FF, cF, IF) {
        const [AF, uF] = (0, KF.useState)(0);
        (0, KF.useEffect)((() => {
          if (!cF || null === FF) return;
          if (null !== IF) return void(0, xF.z)(FF, (0, aF.g)());
          if (null !== (0, xF.e)(FF)) return;
          let KF, AF = !1;
          return (0, BF.getBillingClient)().getOfferings(sF).then((cF => {
            let {
              offering: IF
            } = cF;
            (0, xF.z)(FF, null === IF ? [] : IF.packages.filter(zF.isPricedPackage))
          }), (FF => {
            console.error("New player deal: loading its prices failed", FF), AF || (KF = setTimeout((() => {
              uF((FF => FF + 1))
            }), mF))
          })), () => {
            AF = !0, clearTimeout(KF)
          }
        }), [FF, cF, IF, AF])
      }(uF, null !== (0, xF.f)(FF) && (cF || null !== IF), IF);
      const iF = (0, xF.I)();
      return cc(iF, (0, xF.f)(FF), FF, uF, IF),
        function() {
          const {
            userContext: FF
          } = (0, LF.e)(), {
            gameState: cF
          } = (0, QF.n)(["gameState"]);
          (0, KF.useEffect)((() => {
            if ("landingPage" !== cF || !FF.isLoggedIn()) return;
            const IF = (0, xF.d)(FF),
              KF = (0, DF.C)((FF => IF.includes(FF.item)));
            null !== KF && ((0, kF.reportAnalyticsClick)({
              id: "store.login_resume",
              value: KF.item
            }), (0, DF.o)({
              mode: "self",
              source: "loginResume",
              highlight: KF.item
            }))
          }), [FF, cF])
        }(),
        function(FF, cF, IF) {
          const sF = (0, KF.useRef)(null);
          (0, KF.useEffect)((() => {
            if (null === IF || null === FF || null === cF || sF.current === IF) return;
            sF.current = IF;
            const KF = FF.packs[0].pack;
            switch (IF.show) {
              case "popup":
                (0, xF.t)(cF), UF(FF);
                break;
              case "store":
                (0, DF.o)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, DF.o)({
                  mode: "self",
                  source: "loginResume",
                  highlight: KF.packageId
                });
                break;
              case "bought":
                (0, DF.o)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, xF.q)(cF), (0, yF.b)(KF.gems);
                break;
              case "gift":
                (0, DF.o)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, CF.f)()
            }
          }), [IF, FF, cF])
        }(iF, uF, IF), null
    }
  },
  36554: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => YF,
      g: () => BF
    });
    IF(36562);
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(1393),
      iF = IF(1714),
      bF = IF(4e3),
      oF = IF(1625),
      rF = IF(3722),
      GF = IF(4772),
      kF = IF(3377),
      QF = IF(1490);

    function YF(FF) {
      let {
        endsAt: cF,
        className: IF,
        children: KF
      } = FF;
      return (0, QF.jsxs)("span", {
        className: AF()("NewPlayerDealClock", IF),
        children: [(0, QF.jsx)(oF.b, {
          name: "hourglass"
        }), (0, QF.jsx)(bF.f, {
          toTime: cF
        }), KF]
      })
    }

    function zF(FF) {
      let {
        offered: cF,
        needsLogin: IF,
        busy: KF,
        highlight: sF,
        lit: bF,
        onBuy: oF
      } = FF;
      const {
        t: YF
      } = (0, uF.F)(), {
        pack: zF
      } = cF, BF = (0, GF.f)(cF.package);
      return (0, QF.jsxs)("div", {
        className: AF()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: sF
        }),
        children: [(0, QF.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [bF && (0, QF.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, QF.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, QF.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, QF.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, QF.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, QF.jsx)("img", {
            src: kF.c[cF.tier],
            alt: "",
            draggable: !1
          }), (0, QF.jsx)("span", {
            className: "NewPlayerDealTag",
            children: YF("newPlayerDeal:tag")
          })]
        }), (0, QF.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, QF.jsx)(rF.e, {
            className: "NewPlayerDealPackAmount",
            amount: zF.gems
          }), (0, QF.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: YF("newPlayerDeal:split", {
              usual: zF.usualGems.toLocaleString(),
              bonus: (zF.gems - zF.usualGems).toLocaleString()
            })
          })]
        }), (0, QF.jsx)(iF.m, {
          className: "NewPlayerDealBuy",
          loading: KF,
          onClick: oF,
          ariaLabel: YF("newPlayerDeal:buyLabel", {
            amount: zF.gems.toLocaleString(),
            price: BF
          }),
          children: YF(IF ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: BF
          })
        })]
      })
    }

    function BF(FF) {
      let {
        view: cF,
        needsLogin: IF,
        busy: sF,
        highlight: iF,
        lit: bF = !1,
        limitBelow: oF = !0,
        onBuy: rF
      } = FF;
      const {
        t: GF
      } = (0, uF.F)();
      return (0, QF.jsxs)("div", {
        className: AF()("NewPlayerDealPacks", cF.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [cF.packs.map(((FF, cF) => (0, QF.jsxs)(KF.Fragment, {
          children: [cF > 0 && (0, QF.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, QF.jsx)("i", {})
          }), (0, QF.jsx)(zF, {
            offered: FF,
            needsLogin: IF,
            busy: sF,
            highlight: iF === FF.pack.packageId,
            lit: bF,
            onBuy: () => {
              rF(FF)
            }
          })]
        }, FF.pack.packageId))), oF && (0, QF.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, QF.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: GF("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  36571: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => pF,
      c: () => MF
    });
    IF(36562);
    var KF = IF(4763),
      sF = IF(1745),
      AF = IF(4752),
      uF = IF(4728),
      iF = IF(4243),
      bF = IF(4252),
      oF = IF(1393),
      rF = IF(1590),
      GF = IF(1316),
      kF = IF(1714),
      QF = IF(1625),
      YF = IF(3722),
      zF = IF(4029),
      BF = IF(3972),
      JF = IF(3976),
      SF = IF(3985),
      VF = IF(1490);
    const tF = new iF.d(bF.getBillingClient, bF.addPurchaseRecordListener);

    function RF(FF, cF) {
      null !== FF && (0, BF.l)(FF) || ((0, sF.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${cF.pack.packageId}`
      }), null !== FF && (0, BF.q)(FF), pF(cF.pack.gems))
    }

    function pF(FF) {
      rF.NotificationProvider.showCustomPopup({
        body: cF => (0, VF.jsx)(fF, {
          gems: FF,
          close: cF
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function fF(FF) {
      let {
        gems: cF,
        close: IF
      } = FF;
      const {
        t: KF
      } = (0, oF.F)();
      return (0, VF.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, VF.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, VF.jsx)(QF.b, {
            name: "circle-check"
          }), (0, VF.jsx)(YF.e, {
            amount: cF
          }), (0, VF.jsx)("span", {
            children: KF("newPlayerDeal:added")
          })]
        }), (0, VF.jsx)(kF.m, {
          className: "NewPlayerDealAddedOk",
          onClick: IF,
          children: KF("general:ok")
        })]
      })
    }

    function MF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: IF
      } = (0, GF.e)(), sF = (FF, IF) => {
        cF(), (0, AF.b)(FF, IF, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: iF,
        notice: oF,
        buy: rF
      } = (0, uF.d)(sF), kF = (0, bF.usePageBillingEligible)(IF), QF = (0, JF.k)(), YF = null === QF ? !kF : QF.guest && !IF.isLoggedIn();
      return {
        purchaseUnderWay: iF,
        notice: oF,
        needsLogin: YF,
        buyPack: function(cF, AF) {
          (0, BF.y)("new_player_deal.buy", (0, SF.c)(cF.arm, FF, AF.pack.packageId)), null === QF ? rF(function(FF) {
            return {
              sku: FF.pack.packageId,
              tier: FF.tier,
              amount: FF.pack.gems,
              bonusPercent: 0,
              package: FF.package
            }
          }(AF), null, "newPlayerDeal", {
            followPending: !1
          }).then((FF => {
            ! function(FF, cF, IF) {
              const sF = (0, BF.c)(cF);
              switch (FF.kind) {
                case "completed":
                  RF(sF, IF);
                  break;
                case "pending":
                case "blocked":
                  tF.followForPage(FF.intentId, (() => {
                    zF.premiumCurrencyWalletStore.refresh(), RF(sF, IF)
                  }));
                  break;
                case "unknownPackage":
                  (0, BF.D)(cF, null);
                  break;
                case "failed":
                  FF.errorKey === KF.e.newPlayerDealUnavailable && (0, BF.D)(cF, null)
              }
            }(FF, IF, AF)
          })) : YF ? sF(AF.pack.packageId, null) : RF((0, BF.c)(IF), AF)
        }
      }
    }
  },
  36562: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);