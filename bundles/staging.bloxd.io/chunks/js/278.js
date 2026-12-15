export const id = 278;
export const ids = [278];
export const modules = {
  41019: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => Ly
    });
    var kO = EO(58);
    const LO = "newPlayerDeal",
      zO = 36e5,
      nO = [4, 12, 20, 20, 30];
    const dO = 12 * zO;

    function BO(OO) {
      return OO - dO
    }

    function HO(OO, yO, EO) {
      const kO = BO(EO);
      return yO >= kO && yO < EO && (null === OO.lastShownAt || OO.lastShownAt < kO)
    }

    function QO(OO, yO) {
      const {
        arrival: EO,
        now: kO,
        endsAt: LO,
        playedOnDevice: dO
      } = yO;
      return !(kO >= LO || !dO) && (!(!HO(OO, kO, LO) && 0 !== OO.shownCount && null !== OO.lastShownAt) || "open" === EO && kO - OO.lastShownAt >= (BO = OO.shownCount, nO[Math.min(Math.max(BO, 1), nO.length) - 1] * zO));
      var BO
    }
    var hO = EO(399),
      VO = EO(1787),
      tO = EO(21),
      gO = EO(1962),
      wO = EO(2531),
      bO = EO(4462),
      DO = EO(4466),
      UO = EO(2456),
      RO = EO(1363),
      KO = EO(1286);
    var cO = EO(1631),
      FO = EO(32),
      fO = EO(1136),
      GO = EO(4272),
      ZO = EO(1637),
      vO = EO(4275),
      JO = EO(2992),
      pO = EO(1284),
      mO = EO(6252),
      jO = EO(4331),
      sO = EO(4335),
      oO = EO(1358),
      iO = EO(1768),
      lO = EO(1461),
      TO = EO(4720),
      uO = EO(38266),
      qO = EO(4342),
      xO = EO(38271),
      NO = EO(1265);

    function IO(OO) {
      let {
        shownView: yO,
        close: EO,
        shownAt: LO
      } = OO;
      const {
        t: zO
      } = (0, oO.B)(), nO = (0, jO.N)(), {
        purchaseUnderWay: dO,
        notice: BO,
        needsLogin: HO,
        buyPack: QO
      } = (0, xO.h)("popup", (() => {
        EO(!1)
      })), hO = null === nO;
      (0, kO.useEffect)((() => {
        hO && EO(!1)
      }), [hO, EO]);
      const VO = null !== nO && void 0 !== nO ? nO : yO;
      (0, kO.useLayoutEffect)((() => {
        LO.current = performance.now()
      }), [LO]);
      const tO = OO => {
        (0, qO.l)(LO.current, performance.now()) || OO()
      };
      return (0, NO.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, NO.jsx)(lO.c, {
          children: zO("newPlayerDeal:title")
        }), (0, NO.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: zO("newPlayerDeal:samePrice")
        }), (0, NO.jsx)(uO.b, {
          className: "NewPlayerDealClockBig",
          endsAt: VO.endsAt,
          children: (0, NO.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: zO("newPlayerDeal:limit")
          })
        }), (0, NO.jsx)(uO.e, {
          view: VO,
          needsLogin: HO,
          busy: dO,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: OO => {
            tO((() => {
              QO(VO, OO)
            }))
          }
        }), (0, NO.jsx)(TO.f, {
          notice: BO,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        }), (0, NO.jsx)(iO.g, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            tO((() => {
              EO(!0)
            }))
          },
          children: zO("newPlayerDeal:noThanks")
        })]
      })
    }

    function YO(OO) {
      let {
        arm: yO,
        children: EO
      } = OO;
      return (0, kO.useEffect)((() => {
        (0, jO.K)(!0)
      }), []), (0, jO.Q)(yO, "popup"), EO
    }

    function XO(OO) {
      let yO = null;
      const EO = {
        current: 1 / 0
      };
      let kO = () => {};
      cO.NotificationProvider.showCustomPopup({
        body: LO => (kO = LO, (0, NO.jsx)(YO, {
          arm: OO.arm,
          children: (0, NO.jsx)(IO, {
            shownView: OO,
            close: OO => {
              yO ??= OO, LO()
            },
            shownAt: EO
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, qO.l)(EO.current, performance.now()) || kO()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((EO => {
        (0, jO.K)(!1), !1 !== yO && "notificationTornDown" !== EO && (0, jO.D)("new_player_deal.close", (0, qO.d)(OO.arm, "popup"))
      }))
    }
    const aO = 2500,
      CO = 6e4;
    const PO = 500,
      rO = 6e4;

    function WO(OO) {
      const yO = Date.now() + rO;
      return new Promise((EO => {
        const kO = () => {
          OO() ? (0, vO.f)() || cO.NotificationProvider.hasPopup() || (0, ZO.i)() || (0, jO.s)() || (0, gO.s)() ? Date.now() > yO ? EO(!1) : setTimeout(kO, PO) : EO(!0) : EO(!1)
        };
        kO()
      }))
    }
    const AO = "newPlayerDealPointerDeferred_";
    let eO = !1,
      SO = null;

    function MO(OO, yO) {
      var EO;
      return (null === (EO = SO) || void 0 === EO ? void 0 : EO.accountId) === yO && SO.shownCount === OO.shownCount
    }

    function Oy(OO, yO, EO) {
      return !!MO(yO, EO) && (SO = null, (0, jO.w)(EO), XO(OO), !0)
    }
    async function yy(OO, yO, EO, kO) {
      if (eO) return !1;
      let LO;
      eO = !0;
      try {
        LO = await async function(OO) {
          const {
            newPlayerDeal: yO,
            counted: EO
          } = await (0, KO.postJsonWithMetricsCookiesAndJsonResponse)(`${RO.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: OO
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: yO,
            counted: !0 === EO
          }
        }(yO.shownCount)
      } catch (zO) {
        return console.error("New player deal: counting a showing of its popup failed", zO), !1
      } finally {
        eO = !1
      }
      return (0, jO.L)(EO, LO.newPlayerDeal), LO.counted && null !== LO.newPlayerDeal && (SO = {
        accountId: kO,
        shownCount: LO.newPlayerDeal.shownCount
      }, "landingPage" === tO.e.get("gameState") && Oy(OO, LO.newPlayerDeal, kO)), !0
    }
    let Ey = null;

    function ky(OO, yO, EO, LO, zO) {
      var nO;
      const {
        gameState: dO
      } = (0, tO.r)(["gameState"]), VO = "landingPage" === dO, {
        pointing: gO
      } = (0, GO.j)(), wO = (0, kO.useRef)(gO);
      wO.current = gO;
      const bO = (0, kO.useRef)(OO);
      bO.current = OO;
      const DO = (0, kO.useRef)(yO);
      DO.current = yO;
      const RO = (0, kO.useRef)(EO);
      RO.current = EO;
      const [KO, cO] = (0, kO.useState)(null), ZO = (0, kO.useRef)(0), vO = (0, kO.useRef)(0), JO = (0, kO.useRef)(!1), pO = (0, kO.useCallback)((OO => {
        "open" === function(OO) {
          const yO = OO ? (0, fO.getVisitSessionId)() : (0, fO.peekVisitSessionId)(),
            EO = null !== yO && yO === Ey ? "return" : "open";
          return Ey = yO, EO
        }(OO) && (JO.current = !0), ZO.current++, cO({
          seq: ZO.current,
          kind: JO.current ? "open" : "return"
        })
      }), []);
      (0, kO.useEffect)((() => {
        if (!VO) return void cO(null);
        pO(!0);
        const OO = () => {
          "visible" === document.visibilityState && pO(!0)
        };
        return document.addEventListener("visibilitychange", OO), () => {
          document.removeEventListener("visibilitychange", OO)
        }
      }), [VO, pO]);
      const mO = null !== (nO = null === OO || void 0 === OO ? void 0 : OO.endsAt) && void 0 !== nO ? nO : null;
      (0, kO.useEffect)((() => {
        if (!VO || null === mO) return;
        const OO = BO(mO) - Date.now();
        if (OO <= 0 || OO > UO.e) return;
        const yO = setTimeout((() => {
          pO(!1)
        }), OO);
        return () => {
          clearTimeout(yO)
        }
      }), [VO, mO, pO]);
      const jO = null !== OO && null !== LO && null === zO;
      (0, kO.useEffect)((() => {
        if (null === KO || !jO || vO.current >= KO.seq) return;
        const OO = () => ZO.current === KO.seq && "landingPage" === tO.e.get("gameState"),
          yO = setTimeout((() => {
            const yO = bO.current,
              EO = DO.current;
            if (null === yO || null === EO || !OO()) return;
            vO.current = KO.seq;
            const kO = Date.now(),
              zO = MO(EO, LO);
            if (!(zO || QO(EO, {
                arrival: KO.kind,
                now: kO,
                endsAt: yO.endsAt,
                playedOnDevice: FO.i.getItem(hO.ub) > 0
              }))) return void(JO.current = !1);
            const nO = HO(EO, kO, yO.endsAt);
            WO(OO).then((async OO => {
              const yO = bO.current;
              OO && null !== yO && DO.current === EO && (!wO.current || nO || function(OO, yO) {
                return FO.i.getItem(AO + OO) === yO
              }(LO, EO.shownCount) ? zO ? Oy(yO, EO, LO) && (JO.current = !1) : await yy(yO, EO, RO.current, LO) && (JO.current = !1) : function(OO, yO) {
                FO.i.setItem(AO + OO, yO)
              }(LO, EO.shownCount))
            }))
          }), aO);
        return () => {
          clearTimeout(yO)
        }
      }), [KO, jO, LO])
    }

    function Ly() {
      const {
        userContext: OO
      } = (0, pO.d)(), yO = (0, wO.usePurchasesAllowed)(), [EO, zO] = (0, kO.useState)(sO.m);
      (0, kO.useEffect)((() => (zO((0, sO.m)()), (0, sO.n)(zO))), []);
      const nO = (0, jO.c)(OO);
      ! function(OO, yO, EO) {
        const [zO, nO] = (0, kO.useState)(0);
        (0, kO.useEffect)((() => {
          if (!yO || null === OO) return;
          if (null !== EO) return void(0, jO.H)(OO, (0, sO.g)());
          if (null !== (0, jO.j)(OO)) return;
          let kO, zO = !1;
          return (0, DO.getBillingClient)().getOfferings(LO).then((yO => {
            let {
              offering: EO
            } = yO;
            (0, jO.H)(OO, null === EO ? [] : EO.packages.filter(bO.isPricedPackage))
          }), (OO => {
            console.error("New player deal: loading its prices failed", OO), zO || (kO = setTimeout((() => {
              nO((OO => OO + 1))
            }), CO))
          })), () => {
            zO = !0, clearTimeout(kO)
          }
        }), [OO, yO, EO, zO])
      }(nO, null !== (0, jO.k)(OO) && (yO || null !== EO), EO);
      const dO = (0, jO.N)();
      return ky(dO, (0, jO.k)(OO), OO, nO, EO),
        function() {
          const {
            userContext: OO
          } = (0, pO.d)(), {
            gameState: yO
          } = (0, tO.r)(["gameState"]);
          (0, kO.useEffect)((() => {
            if ("landingPage" !== yO || !OO.isLoggedIn()) return;
            const EO = (0, jO.f)(OO),
              kO = (0, JO.D)((OO => EO.includes(OO.item)));
            null !== kO && ((0, VO.reportAnalyticsClick)({
              id: "store.login_resume",
              value: kO.item
            }), (0, JO.r)({
              mode: "self",
              source: "loginResume",
              highlight: kO.item
            }))
          }), [OO, yO])
        }(),
        function(OO, yO, EO) {
          const LO = (0, kO.useRef)(null);
          (0, kO.useEffect)((() => {
            if (null === EO || null === OO || null === yO || LO.current === EO) return;
            LO.current = EO;
            const kO = OO.packs[0].pack;
            switch (EO.show) {
              case "popup":
                (0, jO.w)(yO), XO(OO);
                break;
              case "store":
                (0, JO.r)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, JO.r)({
                  mode: "self",
                  source: "loginResume",
                  highlight: kO.packageId
                });
                break;
              case "bought":
                (0, JO.r)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, jO.t)(yO), (0, xO.e)(kO.gems);
                break;
              case "gift":
                (0, JO.r)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, mO.f)()
            }
          }), [EO, OO, yO])
        }(dO, nO, EO), null
    }
  },
  38266: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => wO,
      e: () => DO
    });
    EO(38268);
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(1358),
      dO = EO(1431),
      BO = EO(1768),
      HO = EO(4358),
      QO = EO(1674),
      hO = EO(4038),
      VO = EO(4696),
      tO = EO(2998),
      gO = EO(1265);

    function wO(OO) {
      let {
        endsAt: yO,
        className: EO,
        children: kO
      } = OO;
      return (0, gO.jsxs)(dO.b, {
        level: 2,
        as: "span",
        className: zO()("NewPlayerDealClock", EO),
        children: [(0, gO.jsx)(QO.c, {
          name: "hourglass"
        }), (0, gO.jsx)(HO.i, {
          toTime: yO
        }), kO]
      })
    }

    function bO(OO) {
      let {
        offered: yO,
        needsLogin: EO,
        busy: kO,
        highlight: LO,
        lit: HO,
        onBuy: QO
      } = OO;
      const {
        t: wO
      } = (0, nO.B)(), {
        pack: bO
      } = yO, DO = (0, VO.e)(yO.package), UO = wO("newPlayerDeal:split", {
        usual: bO.usualGems.toLocaleString(),
        bonus: (bO.gems - bO.usualGems).toLocaleString()
      });
      return (0, gO.jsxs)(dO.b, {
        level: 2,
        className: zO()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: LO
        }),
        children: [(0, gO.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [HO && (0, gO.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, gO.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, gO.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, gO.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, gO.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, gO.jsx)("img", {
            src: tO.d[yO.tier],
            alt: "",
            draggable: !1
          }), (0, gO.jsx)(dO.b, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: wO("newPlayerDeal:tag")
          })]
        }), (0, gO.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, gO.jsx)(hO.b, {
            className: "NewPlayerDealPackAmount",
            amount: bO.gems
          }), HO && (0, gO.jsx)(dO.b, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: UO
          }), !HO && (0, gO.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: UO
          })]
        }), (0, gO.jsx)(BO.j, {
          className: "NewPlayerDealBuy",
          loading: kO,
          onClick: QO,
          ariaLabel: wO("newPlayerDeal:buyLabel", {
            amount: bO.gems.toLocaleString(),
            price: DO
          }),
          children: wO(EO ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: DO
          })
        })]
      })
    }

    function DO(OO) {
      let {
        view: yO,
        needsLogin: EO,
        busy: LO,
        highlight: BO,
        lit: HO = !1,
        limitBelow: QO = !0,
        onBuy: hO
      } = OO;
      const {
        t: VO
      } = (0, nO.B)();
      return (0, gO.jsxs)("div", {
        className: zO()("NewPlayerDealPacks", yO.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [yO.packs.map(((OO, yO) => (0, gO.jsxs)(kO.Fragment, {
          children: [yO > 0 && (0, gO.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, gO.jsx)("i", {})
          }), (0, gO.jsx)(bO, {
            offered: OO,
            needsLogin: EO,
            busy: LO,
            highlight: BO === OO.pack.packageId,
            lit: HO,
            onBuy: () => {
              hO(OO)
            }
          })]
        }, OO.pack.packageId))), QO && (0, gO.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, gO.jsx)(dO.b, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: VO("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  38271: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => fO,
      h: () => ZO
    });
    EO(38268);
    var kO = EO(4449),
      LO = EO(1787),
      zO = EO(4432),
      nO = EO(4486),
      dO = EO(4533),
      BO = EO(4466),
      HO = EO(1358),
      QO = EO(1631),
      hO = EO(1284),
      VO = EO(1768),
      tO = EO(1674),
      gO = EO(4038),
      wO = EO(4374),
      bO = EO(4506),
      DO = EO(4331),
      UO = EO(4335),
      RO = EO(4342),
      KO = EO(1265);
    const cO = new dO.d(BO.getBillingClient, BO.addPurchaseRecordListener);

    function FO(OO, yO) {
      return (null === OO || !(0, DO.r)(OO)) && ((0, LO.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${yO.pack.packageId}`
      }), null !== OO && (0, DO.t)(OO), (0, bO.v)() || fO(yO.pack.gems), !0)
    }

    function fO(OO) {
      QO.NotificationProvider.showCustomPopup({
        body: yO => (0, KO.jsx)(GO, {
          gems: OO,
          close: yO
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function GO(OO) {
      let {
        gems: yO,
        close: EO
      } = OO;
      const {
        t: kO
      } = (0, HO.B)();
      return (0, KO.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, KO.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, KO.jsx)(tO.c, {
            name: "circle-check"
          }), (0, KO.jsx)(gO.b, {
            amount: yO
          }), (0, KO.jsx)("span", {
            children: kO("newPlayerDeal:added")
          })]
        }), (0, KO.jsx)(VO.j, {
          className: "NewPlayerDealAddedOk",
          onClick: EO,
          children: kO("general:ok")
        })]
      })
    }

    function ZO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: EO
      } = (0, hO.d)(), LO = (OO, EO) => {
        yO(), (0, zO.e)(OO, EO, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: dO,
        notice: HO,
        buy: QO
      } = (0, nO.c)(LO), VO = (0, BO.usePageBillingEligible)(EO), tO = (0, UO.m)(), gO = null === tO ? !VO : tO.guest && !EO.isLoggedIn();
      return {
        purchaseUnderWay: dO,
        notice: HO,
        needsLogin: gO,
        buyPack: function(yO, zO) {
          (0, DO.D)("new_player_deal.buy", (0, RO.d)(yO.arm, OO, zO.pack.packageId)), null === tO ? QO(function(OO) {
            return {
              sku: OO.pack.packageId,
              tier: OO.tier,
              amount: OO.pack.gems,
              bonusPercent: 0,
              package: OO.package
            }
          }(zO), null, "newPlayerDeal", {
            followPending: !1
          }).then((OO => {
            ! function(OO, yO, EO) {
              const LO = (0, DO.c)(yO);
              switch (OO.kind) {
                case "completed":
                  FO(LO, EO);
                  break;
                case "pending":
                case "blocked":
                  cO.followForPage(OO.intentId, (() => {
                    wO.premiumCurrencyWalletStore.refresh(), FO(LO, EO)
                  }));
                  break;
                case "unknownPackage":
                  (0, DO.L)(yO, null);
                  break;
                case "failed":
                  OO.errorKey === kO.b.newPlayerDealUnavailable && (0, DO.L)(yO, null)
              }
            }(OO, EO, zO)
          })) : gO ? LO(zO.pack.packageId, null) : FO((0, DO.c)(EO), zO) && (0, bO.v)() && (0, bO.J)({
            amount: zO.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: zO.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  38268: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);