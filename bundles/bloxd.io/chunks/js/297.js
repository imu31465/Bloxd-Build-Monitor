export const id = 297;
export const ids = [297];
export const modules = {
  42112: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => rJ
    });
    var pI = iI(66);
    const rI = "newPlayerDeal",
      mI = 36e5,
      EI = [4, 12, 20, 20, 30];
    const gI = 12 * mI;

    function wI(II) {
      return II - gI
    }

    function MI(II, JI, iI) {
      const pI = wI(iI);
      return JI >= pI && JI < iI && (null === II.lastShownAt || II.lastShownAt < pI)
    }

    function uI(II, JI) {
      const {
        arrival: iI,
        now: pI,
        endsAt: rI,
        playedOnDevice: gI
      } = JI;
      return !(pI >= rI || !gI) && (!(!MI(II, pI, rI) && 0 !== II.shownCount && null !== II.lastShownAt) || "open" === iI && pI - II.lastShownAt >= (wI = II.shownCount, EI[Math.min(Math.max(wI, 1), EI.length) - 1] * mI));
      var wI
    }
    var xI = iI(453),
      kI = iI(2048),
      eI = iI(12),
      PI = iI(2228),
      DI = iI(2771),
      LI = iI(4836),
      XI = iI(4841),
      HI = iI(2704),
      qI = iI(1574),
      hI = iI(1488);
    var ZI = iI(1857),
      KI = iI(32),
      yI = iI(1259),
      cI = iI(4651),
      nI = iI(1866),
      CI = iI(4659),
      FI = iI(3274),
      NI = iI(1481),
      AI = iI(6807),
      VI = iI(4724),
      bI = iI(4727),
      WI = iI(1566),
      GI = iI(2008),
      jI = iI(1674),
      oI = iI(5139),
      fI = iI(39291),
      sI = iI(4729),
      tI = iI(39306),
      SI = iI(1453);

    function TI(II) {
      let {
        shownView: JI,
        close: iI,
        shownAt: rI
      } = II;
      const {
        t: mI
      } = (0, WI.D)(), EI = (0, VI.J)(), {
        purchaseUnderWay: gI,
        notice: wI,
        needsLogin: MI,
        buyPack: uI
      } = (0, tI.g)("popup", (() => {
        iI(!1)
      })), xI = null === EI;
      (0, pI.useEffect)((() => {
        xI && iI(!1)
      }), [xI, iI]);
      const kI = null !== EI && void 0 !== EI ? EI : JI;
      (0, pI.useLayoutEffect)((() => {
        rI.current = performance.now()
      }), [rI]);
      const eI = II => {
        (0, sI.i)(rI.current, performance.now()) || II()
      };
      return (0, SI.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, SI.jsx)(jI.b, {
          children: mI("newPlayerDeal:title")
        }), (0, SI.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: mI("newPlayerDeal:samePrice")
        }), (0, SI.jsx)(fI.e, {
          className: "NewPlayerDealClockBig",
          endsAt: kI.endsAt,
          children: (0, SI.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: mI("newPlayerDeal:limit")
          })
        }), (0, SI.jsx)(fI.f, {
          view: kI,
          needsLogin: MI,
          busy: gI,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: II => {
            eI((() => {
              uI(kI, II)
            }))
          }
        }), (0, SI.jsx)(oI.d, {
          notice: wI,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        }), (0, SI.jsx)(GI.k, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            eI((() => {
              iI(!0)
            }))
          },
          children: mI("newPlayerDeal:noThanks")
        })]
      })
    }

    function dI(II) {
      let {
        arm: JI,
        children: iI
      } = II;
      return (0, pI.useEffect)((() => {
        (0, VI.B)(!0)
      }), []), (0, VI.N)(JI, "popup"), iI
    }

    function aI(II) {
      let JI = null;
      const iI = {
        current: 1 / 0
      };
      let pI = () => {};
      ZI.NotificationProvider.showCustomPopup({
        body: rI => (pI = rI, (0, SI.jsx)(dI, {
          arm: II.arm,
          children: (0, SI.jsx)(TI, {
            shownView: II,
            close: II => {
              JI ??= II, rI()
            },
            shownAt: iI
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, sI.i)(iI.current, performance.now()) || pI()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((iI => {
        (0, VI.B)(!1), !1 !== JI && "notificationTornDown" !== iI && (0, VI.z)("new_player_deal.close", (0, sI.e)(II.arm, "popup"))
      }))
    }
    const OI = 2500,
      YI = 6e4;
    const RI = 500,
      QI = 6e4;

    function UI(II) {
      const JI = Date.now() + QI;
      return new Promise((iI => {
        const pI = () => {
          II() ? (0, CI.e)() || ZI.NotificationProvider.hasPopup() || (0, nI.i)() || (0, VI.r)() || (0, PI.w)() ? Date.now() > JI ? iI(!1) : setTimeout(pI, RI) : iI(!0) : iI(!1)
        };
        pI()
      }))
    }
    const lI = "newPlayerDealPointerDeferred_";
    let vI = !1,
      zI = null;

    function BI(II, JI) {
      var iI;
      return (null === (iI = zI) || void 0 === iI ? void 0 : iI.accountId) === JI && zI.shownCount === II.shownCount
    }

    function IJ(II, JI, iI) {
      return !!BI(JI, iI) && (zI = null, (0, VI.v)(iI), aI(II), !0)
    }
    async function JJ(II, JI, iI, pI) {
      if (vI) return !1;
      let rI;
      vI = !0;
      try {
        rI = await async function(II) {
          const {
            newPlayerDeal: JI,
            counted: iI
          } = await (0, hI.postJsonWithMetricsCookiesAndJsonResponse)(`${qI.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: II
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: JI,
            counted: !0 === iI
          }
        }(JI.shownCount)
      } catch (mI) {
        return console.error("New player deal: counting a showing of its popup failed", mI), !1
      } finally {
        vI = !1
      }
      return (0, VI.F)(iI, rI.newPlayerDeal), rI.counted && null !== rI.newPlayerDeal && (zI = {
        accountId: pI,
        shownCount: rI.newPlayerDeal.shownCount
      }, "landingPage" === eI.d.get("gameState") && IJ(II, rI.newPlayerDeal, pI)), !0
    }
    let iJ = null;

    function pJ(II, JI, iI, rI, mI) {
      var EI;
      const {
        gameState: gI
      } = (0, eI.o)(["gameState"]), kI = "landingPage" === gI, {
        pointing: PI
      } = (0, cI.f)(), DI = (0, pI.useRef)(PI);
      DI.current = PI;
      const LI = (0, pI.useRef)(II);
      LI.current = II;
      const XI = (0, pI.useRef)(JI);
      XI.current = JI;
      const qI = (0, pI.useRef)(iI);
      qI.current = iI;
      const [hI, ZI] = (0, pI.useState)(null), nI = (0, pI.useRef)(0), CI = (0, pI.useRef)(0), FI = (0, pI.useRef)(!1), NI = (0, pI.useCallback)((II => {
        "open" === function(II) {
          const JI = II ? (0, yI.getVisitSessionId)() : (0, yI.peekVisitSessionId)(),
            iI = null !== JI && JI === iJ ? "return" : "open";
          return iJ = JI, iI
        }(II) && (FI.current = !0), nI.current++, ZI({
          seq: nI.current,
          kind: FI.current ? "open" : "return"
        })
      }), []);
      (0, pI.useEffect)((() => {
        if (!kI) return void ZI(null);
        NI(!0);
        const II = () => {
          "visible" === document.visibilityState && NI(!0)
        };
        return document.addEventListener("visibilitychange", II), () => {
          document.removeEventListener("visibilitychange", II)
        }
      }), [kI, NI]);
      const AI = null !== (EI = null === II || void 0 === II ? void 0 : II.endsAt) && void 0 !== EI ? EI : null;
      (0, pI.useEffect)((() => {
        if (!kI || null === AI) return;
        const II = wI(AI) - Date.now();
        if (II <= 0 || II > HI.c) return;
        const JI = setTimeout((() => {
          NI(!1)
        }), II);
        return () => {
          clearTimeout(JI)
        }
      }), [kI, AI, NI]);
      const VI = null !== II && null !== rI && null === mI;
      (0, pI.useEffect)((() => {
        if (null === hI || !VI || CI.current >= hI.seq) return;
        const II = () => nI.current === hI.seq && "landingPage" === eI.d.get("gameState"),
          JI = setTimeout((() => {
            const JI = LI.current,
              iI = XI.current;
            if (null === JI || null === iI || !II()) return;
            CI.current = hI.seq;
            const pI = Date.now(),
              mI = BI(iI, rI);
            if (!(mI || uI(iI, {
                arrival: hI.kind,
                now: pI,
                endsAt: JI.endsAt,
                playedOnDevice: KI.g.getItem(xI.ec) > 0
              }))) return void(FI.current = !1);
            const EI = MI(iI, pI, JI.endsAt);
            UI(II).then((async II => {
              const JI = LI.current;
              II && null !== JI && XI.current === iI && (!DI.current || EI || function(II, JI) {
                return KI.g.getItem(lI + II) === JI
              }(rI, iI.shownCount) ? mI ? IJ(JI, iI, rI) && (FI.current = !1) : await JJ(JI, iI, qI.current, rI) && (FI.current = !1) : function(II, JI) {
                KI.g.setItem(lI + II, JI)
              }(rI, iI.shownCount))
            }))
          }), OI);
        return () => {
          clearTimeout(JI)
        }
      }), [hI, VI, rI])
    }

    function rJ() {
      const {
        userContext: II
      } = (0, NI.b)(), JI = (0, DI.usePurchasesAllowed)(), [iI, mI] = (0, pI.useState)(bI.h);
      (0, pI.useEffect)((() => (mI((0, bI.h)()), (0, bI.j)(mI))), []);
      const EI = (0, VI.b)(II);
      ! function(II, JI, iI) {
        const [mI, EI] = (0, pI.useState)(0);
        (0, pI.useEffect)((() => {
          if (!JI || null === II) return;
          if (null !== iI) return void(0, VI.A)(II, (0, bI.d)());
          if (null !== (0, VI.e)(II)) return;
          let pI, mI = !1;
          return (0, XI.getBillingClient)().getOfferings(rI).then((JI => {
            let {
              offering: iI
            } = JI;
            (0, VI.A)(II, null === iI ? [] : iI.packages.filter(LI.isPricedPackage))
          }), (II => {
            console.error("New player deal: loading its prices failed", II), mI || (pI = setTimeout((() => {
              EI((II => II + 1))
            }), YI))
          })), () => {
            mI = !0, clearTimeout(pI)
          }
        }), [II, JI, iI, mI])
      }(EI, null !== (0, VI.g)(II) && (JI || null !== iI), iI);
      const gI = (0, VI.J)();
      return pJ(gI, (0, VI.g)(II), II, EI, iI),
        function() {
          const {
            userContext: II
          } = (0, NI.b)(), {
            gameState: JI
          } = (0, eI.o)(["gameState"]);
          (0, pI.useEffect)((() => {
            if ("landingPage" !== JI || !II.isLoggedIn()) return;
            const iI = (0, VI.d)(II),
              pI = (0, FI.x)((II => iI.includes(II.item)));
            null !== pI && ((0, kI.reportAnalyticsClick)({
              id: "store.login_resume",
              value: pI.item
            }), (0, FI.j)({
              mode: "self",
              source: "loginResume",
              highlight: pI.item
            }))
          }), [II, JI])
        }(),
        function(II, JI, iI) {
          const rI = (0, pI.useRef)(null);
          (0, pI.useEffect)((() => {
            if (null === iI || null === II || null === JI || rI.current === iI) return;
            rI.current = iI;
            const pI = II.packs[0].pack;
            switch (iI.show) {
              case "popup":
                (0, VI.v)(JI), aI(II);
                break;
              case "store":
                (0, FI.j)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, FI.j)({
                  mode: "self",
                  source: "loginResume",
                  highlight: pI.packageId
                });
                break;
              case "bought":
                (0, FI.j)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, VI.s)(JI), (0, tI.d)(pI.gems);
                break;
              case "gift":
                (0, FI.j)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, AI.e)()
            }
          }), [iI, II, JI])
        }(gI, EI, iI), null
    }
  },
  39291: (II, JI, iI) => {
    iI.d(JI, {
      e: () => DI,
      f: () => XI
    });
    iI(39300);
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(1566),
      gI = iI(1639),
      wI = iI(2008),
      MI = iI(4742),
      uI = iI(1908),
      xI = iI(4334),
      kI = iI(5112),
      eI = iI(3281),
      PI = iI(1453);

    function DI(II) {
      let {
        endsAt: JI,
        className: iI,
        children: pI
      } = II;
      return (0, PI.jsxs)(gI.d, {
        level: 2,
        as: "span",
        className: mI()("NewPlayerDealClock", iI),
        children: [(0, PI.jsx)(uI.d, {
          name: "hourglass"
        }), (0, PI.jsx)(MI.i, {
          toTime: JI
        }), pI]
      })
    }

    function LI(II) {
      let {
        offered: JI,
        needsLogin: iI,
        busy: pI,
        highlight: rI,
        lit: MI,
        onBuy: uI
      } = II;
      const {
        t: DI
      } = (0, EI.D)(), {
        pack: LI
      } = JI, XI = (0, kI.e)(JI.package), HI = DI("newPlayerDeal:split", {
        usual: LI.usualGems.toLocaleString(),
        bonus: (LI.gems - LI.usualGems).toLocaleString()
      });
      return (0, PI.jsxs)(gI.d, {
        level: 2,
        className: mI()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: rI
        }),
        children: [(0, PI.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [MI && (0, PI.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, PI.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, PI.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, PI.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, PI.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, PI.jsx)("img", {
            src: eI.b[JI.tier],
            alt: "",
            draggable: !1
          }), (0, PI.jsx)(gI.d, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: DI("newPlayerDeal:tag")
          })]
        }), (0, PI.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, PI.jsx)(xI.b, {
            className: "NewPlayerDealPackAmount",
            amount: LI.gems
          }), MI && (0, PI.jsx)(gI.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: HI
          }), !MI && (0, PI.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: HI
          })]
        }), (0, PI.jsx)(wI.p, {
          className: "NewPlayerDealBuy",
          loading: pI,
          onClick: uI,
          ariaLabel: DI("newPlayerDeal:buyLabel", {
            amount: LI.gems.toLocaleString(),
            price: XI
          }),
          children: DI(iI ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: XI
          })
        })]
      })
    }

    function XI(II) {
      let {
        view: JI,
        needsLogin: iI,
        busy: rI,
        highlight: wI,
        lit: MI = !1,
        limitBelow: uI = !0,
        onBuy: xI
      } = II;
      const {
        t: kI
      } = (0, EI.D)();
      return (0, PI.jsxs)("div", {
        className: mI()("NewPlayerDealPacks", JI.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [JI.packs.map(((II, JI) => (0, PI.jsxs)(pI.Fragment, {
          children: [JI > 0 && (0, PI.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, PI.jsx)("i", {})
          }), (0, PI.jsx)(LI, {
            offered: II,
            needsLogin: iI,
            busy: rI,
            highlight: wI === II.pack.packageId,
            lit: MI,
            onBuy: () => {
              xI(II)
            }
          })]
        }, II.pack.packageId))), uI && (0, PI.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, PI.jsx)(gI.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: kI("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  39306: (II, JI, iI) => {
    iI.d(JI, {
      d: () => yI,
      g: () => nI
    });
    iI(39300);
    var pI = iI(4824),
      rI = iI(2048),
      mI = iI(4811),
      EI = iI(4861),
      gI = iI(4897),
      wI = iI(4841),
      MI = iI(1566),
      uI = iI(1857),
      xI = iI(1481),
      kI = iI(2008),
      eI = iI(1908),
      PI = iI(4334),
      DI = iI(4752),
      LI = iI(4878),
      XI = iI(4724),
      HI = iI(4727),
      qI = iI(4729),
      hI = iI(1453);
    const ZI = new gI.e(wI.getBillingClient, wI.addPurchaseRecordListener);

    function KI(II, JI) {
      return (null === II || !(0, XI.n)(II)) && ((0, rI.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${JI.pack.packageId}`
      }), null !== II && (0, XI.s)(II), (0, LI.w)() || yI(JI.pack.gems), !0)
    }

    function yI(II) {
      uI.NotificationProvider.showCustomPopup({
        body: JI => (0, hI.jsx)(cI, {
          gems: II,
          close: JI
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function cI(II) {
      let {
        gems: JI,
        close: iI
      } = II;
      const {
        t: pI
      } = (0, MI.D)();
      return (0, hI.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, hI.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, hI.jsx)(eI.d, {
            name: "circle-check"
          }), (0, hI.jsx)(PI.b, {
            amount: JI
          }), (0, hI.jsx)("span", {
            children: pI("newPlayerDeal:added")
          })]
        }), (0, hI.jsx)(kI.p, {
          className: "NewPlayerDealAddedOk",
          onClick: iI,
          children: pI("general:ok")
        })]
      })
    }

    function nI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: iI
      } = (0, xI.b)(), rI = (II, iI) => {
        JI(), (0, mI.d)(II, iI, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: gI,
        notice: MI,
        buy: uI
      } = (0, EI.o)(rI), kI = (0, wI.usePageBillingEligible)(iI), eI = (0, HI.h)(), PI = null === eI ? !kI : eI.guest && !iI.isLoggedIn();
      return {
        purchaseUnderWay: gI,
        notice: MI,
        needsLogin: PI,
        buyPack: function(JI, mI) {
          (0, XI.z)("new_player_deal.buy", (0, qI.e)(JI.arm, II, mI.pack.packageId)), null === eI ? uI(function(II) {
            return {
              sku: II.pack.packageId,
              tier: II.tier,
              amount: II.pack.gems,
              bonusPercent: 0,
              package: II.package
            }
          }(mI), null, "newPlayerDeal", {
            followPending: !1
          }).then((II => {
            ! function(II, JI, iI) {
              const rI = (0, XI.b)(JI);
              switch (II.kind) {
                case "completed":
                  KI(rI, iI);
                  break;
                case "pending":
                case "blocked":
                  ZI.followForPage(II.intentId, (() => {
                    DI.premiumCurrencyWalletStore.refresh(), KI(rI, iI)
                  }));
                  break;
                case "unknownPackage":
                  (0, XI.F)(JI, null);
                  break;
                case "failed":
                  II.errorKey === pI.h.newPlayerDealUnavailable && (0, XI.F)(JI, null)
              }
            }(II, iI, mI)
          })) : PI ? rI(mI.pack.packageId, null) : KI((0, XI.b)(iI), mI) && (0, LI.w)() && (0, LI.F)({
            amount: mI.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: mI.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  39300: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);