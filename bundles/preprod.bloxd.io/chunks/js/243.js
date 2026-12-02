export const id = 243;
export const ids = [243];
export const modules = {
  39202: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => PX
    });
    var tV = PV(70);
    const pV = "newPlayerDeal",
      fV = 36e5,
      IV = [4, 12, 20, 20, 30];
    const SV = 12 * fV;

    function gV(VV) {
      return VV - SV
    }

    function jV(VV, XV, PV) {
      const tV = gV(PV);
      return XV >= tV && XV < PV && (null === VV.lastShownAt || VV.lastShownAt < tV)
    }

    function ZV(VV, XV) {
      const {
        arrival: PV,
        now: tV,
        endsAt: pV,
        playedOnDevice: SV
      } = XV;
      return !(tV >= pV || !SV) && (!(!jV(VV, tV, pV) && 0 !== VV.shownCount && null !== VV.lastShownAt) || "open" === PV && tV - VV.lastShownAt >= (gV = VV.shownCount, IV[Math.min(Math.max(gV, 1), IV.length) - 1] * fV));
      var gV
    }
    var cV = PV(396),
      bV = PV(1763),
      kV = PV(24),
      LV = PV(2421),
      TV = PV(4709),
      wV = PV(4237),
      nV = PV(2321),
      eV = PV(1351),
      sV = PV(1272);
    var YV = PV(1634),
      UV = PV(42),
      CV = PV(717),
      lV = PV(3911),
      EV = PV(1639),
      OV = PV(3918),
      FV = PV(3360),
      KV = PV(1270),
      rV = PV(5571),
      WV = PV(3945),
      dV = PV(3954),
      aV = PV(1338),
      iV = PV(1736),
      zV = PV(4766),
      uV = PV(36508),
      vV = PV(3957),
      DV = PV(36524),
      BV = PV(1452);

    function QV(VV) {
      let {
        shownView: XV,
        close: PV,
        shownAt: pV
      } = VV;
      const {
        t: fV
      } = (0, aV.F)(), IV = (0, WV.V)(), {
        purchaseUnderWay: SV,
        notice: gV,
        needsLogin: jV,
        buyPack: ZV
      } = (0, DV.g)("popup", (() => {
        PV(!1)
      })), cV = null === IV;
      (0, tV.useEffect)((() => {
        cV && PV(!1)
      }), [cV, PV]);
      const bV = null !== IV && void 0 !== IV ? IV : XV;
      (0, tV.useLayoutEffect)((() => {
        pV.current = performance.now()
      }), [pV]);
      const kV = VV => {
        (0, vV.i)(pV.current, performance.now()) || VV()
      };
      return (0, BV.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, BV.jsx)("div", {
          className: "NewPlayerDealPopupTitle",
          children: fV("newPlayerDeal:title")
        }), (0, BV.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: fV("newPlayerDeal:samePrice")
        }), (0, BV.jsx)(uV.d, {
          className: "NewPlayerDealClockBig",
          endsAt: bV.endsAt
        }), (0, BV.jsx)(uV.h, {
          view: bV,
          needsLogin: jV,
          busy: SV,
          highlight: null,
          onBuy: VV => {
            kV((() => {
              ZV(bV, VV)
            }))
          }
        }), (0, BV.jsx)(zV.c, {
          notice: gV,
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, BV.jsx)(iV.I, {
          className: "NewPlayerDealNoThanks",
          onClick: () => {
            kV((() => {
              PV(!0)
            }))
          },
          children: fV("newPlayerDeal:noThanks")
        })]
      })
    }

    function oV(VV) {
      let {
        arm: XV,
        children: PV
      } = VV;
      return (0, tV.useEffect)((() => {
        (0, WV.M)(!0)
      }), []), (0, WV.W)(XV, "popup"), PV
    }

    function hV(VV) {
      let XV = null;
      const PV = {
        current: 1 / 0
      };
      let tV = () => {};
      YV.NotificationProvider.showCustomPopup({
        body: pV => (tV = pV, (0, BV.jsx)(oV, {
          arm: VV.arm,
          children: (0, BV.jsx)(QV, {
            shownView: VV,
            close: VV => {
              XV ??= VV, pV()
            },
            shownAt: PV
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, vV.i)(PV.current, performance.now()) || tV()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((PV => {
        (0, WV.M)(!1), !1 !== XV && "notificationTornDown" !== PV && (0, WV.F)("new_player_deal.close", (0, vV.d)(VV.arm, "popup"))
      }))
    }
    const qV = 2500,
      GV = 6e4;
    const JV = 500,
      NV = 6e4;

    function RV(VV) {
      const XV = Date.now() + NV;
      return new Promise((PV => {
        const tV = () => {
          VV() ? (0, OV.g)() || YV.NotificationProvider.hasPopup() || (0, EV.l)() || (0, WV.v)() || null !== kV.b.get("openEverythingMenuName") ? Date.now() > XV ? PV(!1) : setTimeout(tV, JV) : PV(!0) : PV(!1)
        };
        tV()
      }))
    }
    const MV = "newPlayerDealPointerDeferred_";
    let AV = !1,
      yV = null;

    function xV(VV, XV) {
      var PV;
      return (null === (PV = yV) || void 0 === PV ? void 0 : PV.accountId) === XV && yV.shownCount === VV.shownCount
    }

    function HV(VV, XV, PV) {
      return !!xV(XV, PV) && (yV = null, (0, WV.A)(PV), hV(VV), !0)
    }
    async function mV(VV, XV, PV, tV) {
      if (AV) return !1;
      let pV;
      AV = !0;
      try {
        pV = await async function(VV) {
          const {
            newPlayerDeal: XV,
            counted: PV
          } = await (0, sV.postJsonWithMetricsCookiesAndJsonResponse)(`${eV.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: VV
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: XV,
            counted: !0 === PV
          }
        }(XV.shownCount)
      } catch (fV) {
        return console.error("New player deal: counting a showing of its popup failed", fV), !1
      } finally {
        AV = !1
      }
      return (0, WV.O)(PV, pV.newPlayerDeal), pV.counted && null !== pV.newPlayerDeal && (yV = {
        accountId: tV,
        shownCount: pV.newPlayerDeal.shownCount
      }, "landingPage" === kV.b.get("gameState") && HV(VV, pV.newPlayerDeal, tV)), !0
    }
    let VX = null;

    function XX(VV, XV, PV, pV, fV) {
      var IV;
      const {
        gameState: SV
      } = (0, kV.k)(["gameState"]), bV = "landingPage" === SV, {
        pointing: LV
      } = (0, lV.f)(), TV = (0, tV.useRef)(LV);
      TV.current = LV;
      const wV = (0, tV.useRef)(VV);
      wV.current = VV;
      const eV = (0, tV.useRef)(XV);
      eV.current = XV;
      const sV = (0, tV.useRef)(PV);
      sV.current = PV;
      const [YV, EV] = (0, tV.useState)(null), OV = (0, tV.useRef)(0), FV = (0, tV.useRef)(0), KV = (0, tV.useRef)(!1), rV = (0, tV.useCallback)((VV => {
        "open" === function(VV) {
          const XV = VV ? (0, CV.getVisitSessionId)() : (0, CV.peekVisitSessionId)(),
            PV = null !== XV && XV === VX ? "return" : "open";
          return VX = XV, PV
        }(VV) && (KV.current = !0), OV.current++, EV({
          seq: OV.current,
          kind: KV.current ? "open" : "return"
        })
      }), []);
      (0, tV.useEffect)((() => {
        if (!bV) return void EV(null);
        rV(!0);
        const VV = () => {
          "visible" === document.visibilityState && rV(!0)
        };
        return document.addEventListener("visibilitychange", VV), () => {
          document.removeEventListener("visibilitychange", VV)
        }
      }), [bV, rV]);
      const WV = null !== (IV = null === VV || void 0 === VV ? void 0 : VV.endsAt) && void 0 !== IV ? IV : null;
      (0, tV.useEffect)((() => {
        if (!bV || null === WV) return;
        const VV = gV(WV) - Date.now();
        if (VV <= 0 || VV > nV.d) return;
        const XV = setTimeout((() => {
          rV(!1)
        }), VV);
        return () => {
          clearTimeout(XV)
        }
      }), [bV, WV, rV]);
      const dV = null !== VV && null !== pV && null === fV;
      (0, tV.useEffect)((() => {
        if (null === YV || !dV || FV.current >= YV.seq) return;
        const VV = () => OV.current === YV.seq && "landingPage" === kV.b.get("gameState"),
          XV = setTimeout((() => {
            const XV = wV.current,
              PV = eV.current;
            if (null === XV || null === PV || !VV()) return;
            FV.current = YV.seq;
            const tV = Date.now(),
              fV = xV(PV, pV);
            if (!(fV || ZV(PV, {
                arrival: YV.kind,
                now: tV,
                endsAt: XV.endsAt,
                playedOnDevice: UV.l.getItem(cV.Gb) > 0
              }))) return void(KV.current = !1);
            const IV = jV(PV, tV, XV.endsAt);
            RV(VV).then((async VV => {
              const XV = wV.current;
              VV && null !== XV && eV.current === PV && (!TV.current || IV || function(VV, XV) {
                return UV.l.getItem(MV + VV) === XV
              }(pV, PV.shownCount) ? fV ? HV(XV, PV, pV) && (KV.current = !1) : await mV(XV, PV, sV.current, pV) && (KV.current = !1) : function(VV, XV) {
                UV.l.setItem(MV + VV, XV)
              }(pV, PV.shownCount))
            }))
          }), qV);
        return () => {
          clearTimeout(XV)
        }
      }), [YV, dV, pV])
    }

    function PX() {
      const {
        userContext: VV
      } = (0, KV.d)(), XV = (0, LV.usePurchasesAllowed)(), [PV, fV] = (0, tV.useState)(dV.m);
      (0, tV.useEffect)((() => (fV((0, dV.m)()), (0, dV.o)(fV))), []);
      const IV = (0, WV.d)(VV);
      ! function(VV, XV, PV) {
        const [fV, IV] = (0, tV.useState)(0);
        (0, tV.useEffect)((() => {
          if (!XV || null === VV) return;
          if (null !== PV) return void(0, WV.I)(VV, (0, dV.e)());
          if (null !== (0, WV.l)(VV)) return;
          let tV, fV = !1;
          return (0, wV.getBillingClient)().getOfferings(pV).then((XV => {
            let {
              offering: PV
            } = XV;
            (0, WV.I)(VV, null === PV ? [] : PV.packages.filter(TV.isPricedPackage))
          }), (VV => {
            console.error("New player deal: loading its prices failed", VV), fV || (tV = setTimeout((() => {
              IV((VV => VV + 1))
            }), GV))
          })), () => {
            fV = !0, clearTimeout(tV)
          }
        }), [VV, XV, PV, fV])
      }(IV, null !== (0, WV.m)(VV) && (XV || null !== PV), PV);
      const SV = (0, WV.V)();
      return XX(SV, (0, WV.m)(VV), VV, IV, PV),
        function() {
          const {
            userContext: VV
          } = (0, KV.d)(), {
            gameState: XV
          } = (0, kV.k)(["gameState"]);
          (0, tV.useEffect)((() => {
            if ("landingPage" !== XV || !VV.isLoggedIn()) return;
            const PV = (0, WV.h)(VV),
              tV = (0, FV.C)((VV => PV.includes(VV.item)));
            null !== tV && ((0, bV.reportAnalyticsClick)({
              id: "store.login_resume",
              value: tV.item
            }), (0, FV.q)({
              mode: "self",
              source: "loginResume",
              highlight: tV.item
            }))
          }), [VV, XV])
        }(),
        function(VV, XV, PV) {
          const pV = (0, tV.useRef)(null);
          (0, tV.useEffect)((() => {
            if (null === PV || null === VV || null === XV || pV.current === PV) return;
            pV.current = PV;
            const tV = VV.packs[0].pack;
            switch (PV.show) {
              case "popup":
                (0, WV.A)(XV), hV(VV);
                break;
              case "store":
                (0, FV.q)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, FV.q)({
                  mode: "self",
                  source: "loginResume",
                  highlight: tV.packageId
                });
                break;
              case "bought":
                (0, FV.q)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, WV.y)(XV), (0, DV.d)(tV.gems);
                break;
              case "gift":
                (0, FV.q)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, rV.d)()
            }
          }), [PV, VV, XV])
        }(SV, IV, PV), null
    }
  },
  36508: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => LV,
      h: () => wV
    });
    PV(36515);
    var tV = PV(70),
      pV = PV(1250),
      fV = PV.n(pV),
      IV = PV(1338),
      SV = PV(1736),
      gV = PV(3972),
      jV = PV(1596),
      ZV = PV(3688),
      cV = PV(4763),
      bV = PV(3364),
      kV = PV(1452);

    function LV(VV) {
      let {
        endsAt: XV,
        className: PV
      } = VV;
      return (0, kV.jsxs)("span", {
        className: fV()("NewPlayerDealClock", PV),
        children: [(0, kV.jsx)(jV.e, {
          name: "hourglass"
        }), (0, kV.jsx)(gV.d, {
          toTime: XV
        })]
      })
    }

    function TV(VV) {
      let {
        offered: XV,
        needsLogin: PV,
        busy: tV,
        highlight: pV,
        onBuy: gV
      } = VV;
      const {
        t: jV
      } = (0, IV.F)(), {
        pack: LV
      } = XV, TV = (0, cV.f)(XV.package);
      return (0, kV.jsxs)("div", {
        className: fV()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: pV
        }),
        children: [(0, kV.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [(0, kV.jsx)("img", {
            src: bV.c[XV.tier],
            alt: "",
            draggable: !1
          }), (0, kV.jsx)("span", {
            className: "NewPlayerDealTag",
            children: jV("newPlayerDeal:tag")
          })]
        }), (0, kV.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, kV.jsx)(ZV.e, {
            className: "NewPlayerDealPackAmount",
            amount: LV.gems
          }), (0, kV.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: jV("newPlayerDeal:split", {
              usual: LV.usualGems.toLocaleString(),
              bonus: (LV.gems - LV.usualGems).toLocaleString()
            })
          })]
        }), (0, kV.jsx)(SV.k, {
          className: "NewPlayerDealBuy",
          loading: tV,
          onClick: gV,
          ariaLabel: jV("newPlayerDeal:buyLabel", {
            amount: LV.gems.toLocaleString(),
            price: TV
          }),
          children: jV(PV ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: TV
          })
        })]
      })
    }

    function wV(VV) {
      let {
        view: XV,
        needsLogin: PV,
        busy: pV,
        highlight: SV,
        onBuy: gV
      } = VV;
      const {
        t: jV
      } = (0, IV.F)();
      return (0, kV.jsxs)("div", {
        className: fV()("NewPlayerDealPacks", XV.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [XV.packs.map(((VV, XV) => (0, kV.jsxs)(tV.Fragment, {
          children: [XV > 0 && (0, kV.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, kV.jsx)("i", {})
          }), (0, kV.jsx)(TV, {
            offered: VV,
            needsLogin: PV,
            busy: pV,
            highlight: SV === VV.pack.packageId,
            onBuy: () => {
              gV(VV)
            }
          })]
        }, VV.pack.packageId))), (0, kV.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, kV.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: jV("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  36524: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => CV,
      g: () => EV
    });
    PV(36515);
    var tV = PV(4753),
      pV = PV(1763),
      fV = PV(4740),
      IV = PV(4718),
      SV = PV(4226),
      gV = PV(4237),
      jV = PV(1338),
      ZV = PV(1634),
      cV = PV(1270),
      bV = PV(1736),
      kV = PV(1596),
      LV = PV(3688),
      TV = PV(3997),
      wV = PV(3945),
      nV = PV(3954),
      eV = PV(3957),
      sV = PV(1452);
    const YV = new SV.b(gV.getBillingClient, gV.addPurchaseRecordListener);

    function UV(VV, XV) {
      null !== VV && (0, wV.r)(VV) || ((0, pV.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${XV.pack.packageId}`
      }), null !== VV && (0, wV.y)(VV), CV(XV.pack.gems))
    }

    function CV(VV) {
      ZV.NotificationProvider.showCustomPopup({
        body: XV => (0, sV.jsx)(lV, {
          gems: VV,
          close: XV
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function lV(VV) {
      let {
        gems: XV,
        close: PV
      } = VV;
      const {
        t: tV
      } = (0, jV.F)();
      return (0, sV.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, sV.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, sV.jsx)(kV.e, {
            name: "circle-check"
          }), (0, sV.jsx)(LV.e, {
            amount: XV
          }), (0, sV.jsx)("span", {
            children: tV("newPlayerDeal:added")
          })]
        }), (0, sV.jsx)(bV.k, {
          className: "NewPlayerDealAddedOk",
          onClick: PV,
          children: tV("general:ok")
        })]
      })
    }

    function EV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: PV
      } = (0, cV.d)(), pV = (VV, PV) => {
        XV(), (0, fV.b)(VV, PV, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: SV,
        notice: jV,
        buy: ZV
      } = (0, IV.c)(pV), bV = (0, gV.usePageBillingEligible)(PV), kV = (0, nV.m)(), LV = null === kV ? !bV : kV.guest && !PV.isLoggedIn();
      return {
        purchaseUnderWay: SV,
        notice: jV,
        needsLogin: LV,
        buyPack: function(XV, fV) {
          (0, wV.F)("new_player_deal.buy", (0, eV.d)(XV.arm, VV, fV.pack.packageId)), null === kV ? ZV(function(VV) {
            return {
              sku: VV.pack.packageId,
              tier: VV.tier,
              amount: VV.pack.gems,
              bonusPercent: 0,
              package: VV.package
            }
          }(fV), null, {
            followPending: !1
          }).then((VV => {
            ! function(VV, XV, PV) {
              const pV = (0, wV.d)(XV);
              switch (VV.kind) {
                case "completed":
                  UV(pV, PV);
                  break;
                case "pending":
                case "blocked":
                  YV.followForPage(VV.intentId, (() => {
                    TV.i.refresh(), UV(pV, PV)
                  }));
                  break;
                case "unknownPackage":
                  (0, wV.O)(XV, null);
                  break;
                case "failed":
                  VV.errorKey === tV.c.newPlayerDealUnavailable && (0, wV.O)(XV, null)
              }
            }(VV, PV, fV)
          })) : LV ? pV(fV.pack.packageId, null) : UV((0, wV.d)(PV), fV)
        }
      }
    }
  },
  36515: () => {}
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);