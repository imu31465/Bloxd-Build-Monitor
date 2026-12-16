export const id = 297;
export const ids = [297];
export const modules = {
  41648: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => uP
    });
    var Fw = Uw(76);
    const Dw = "newPlayerDeal",
      uw = 36e5,
      jw = [4, 12, 20, 20, 30];
    const pw = 12 * uw;

    function ow(ww) {
      return ww - pw
    }

    function Lw(ww, Pw, Uw) {
      const Fw = ow(Uw);
      return Pw >= Fw && Pw < Uw && (null === ww.lastShownAt || ww.lastShownAt < Fw)
    }

    function Kw(ww, Pw) {
      const {
        arrival: Uw,
        now: Fw,
        endsAt: Dw,
        playedOnDevice: pw
      } = Pw;
      return !(Fw >= Dw || !pw) && (!(!Lw(ww, Fw, Dw) && 0 !== ww.shownCount && null !== ww.lastShownAt) || "open" === Uw && Fw - ww.lastShownAt >= (ow = ww.shownCount, jw[Math.min(Math.max(ow, 1), jw.length) - 1] * uw));
      var ow
    }
    var tw = Uw(459),
      ew = Uw(1972),
      Qw = Uw(18),
      hw = Uw(2162),
      Ew = Uw(2725),
      Zw = Uw(4746),
      gw = Uw(4753),
      Ww = Uw(2652),
      nw = Uw(1538),
      sw = Uw(1462);
    var aw = Uw(1813),
      Aw = Uw(36),
      lw = Uw(1235),
      dw = Uw(4569),
      Hw = Uw(1817),
      qw = Uw(4576),
      Mw = Uw(3239),
      mw = Uw(1455),
      fw = Uw(6721),
      Bw = Uw(4636),
      zw = Uw(4644),
      Yw = Uw(1527),
      Sw = Uw(1943),
      iw = Uw(1629),
      kw = Uw(5064),
      xw = Uw(38914),
      Gw = Uw(4652),
      vw = Uw(38921),
      Cw = Uw(1428);

    function yw(ww) {
      let {
        shownView: Pw,
        close: Uw,
        shownAt: Dw
      } = ww;
      const {
        t: uw
      } = (0, Yw.F)(), jw = (0, Bw.M)(), {
        purchaseUnderWay: pw,
        notice: ow,
        needsLogin: Lw,
        buyPack: Kw
      } = (0, vw.f)("popup", (() => {
        Uw(!1)
      })), tw = null === jw;
      (0, Fw.useEffect)((() => {
        tw && Uw(!1)
      }), [tw, Uw]);
      const ew = null !== jw && void 0 !== jw ? jw : Pw;
      (0, Fw.useLayoutEffect)((() => {
        Dw.current = performance.now()
      }), [Dw]);
      const Qw = ww => {
        (0, Gw.k)(Dw.current, performance.now()) || ww()
      };
      return (0, Cw.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, Cw.jsx)(iw.c, {
          children: uw("newPlayerDeal:title")
        }), (0, Cw.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: uw("newPlayerDeal:samePrice")
        }), (0, Cw.jsx)(xw.b, {
          className: "NewPlayerDealClockBig",
          endsAt: ew.endsAt,
          children: (0, Cw.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: uw("newPlayerDeal:limit")
          })
        }), (0, Cw.jsx)(xw.c, {
          view: ew,
          needsLogin: Lw,
          busy: pw,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: ww => {
            Qw((() => {
              Kw(ew, ww)
            }))
          }
        }), (0, Cw.jsx)(kw.d, {
          notice: ow,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        }), (0, Cw.jsx)(Sw.k, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            Qw((() => {
              Uw(!0)
            }))
          },
          children: uw("newPlayerDeal:noThanks")
        })]
      })
    }

    function Rw(ww) {
      let {
        arm: Pw,
        children: Uw
      } = ww;
      return (0, Fw.useEffect)((() => {
        (0, Bw.D)(!0)
      }), []), (0, Bw.N)(Pw, "popup"), Uw
    }

    function Ow(ww) {
      let Pw = null;
      const Uw = {
        current: 1 / 0
      };
      let Fw = () => {};
      aw.NotificationProvider.showCustomPopup({
        body: Dw => (Fw = Dw, (0, Cw.jsx)(Rw, {
          arm: ww.arm,
          children: (0, Cw.jsx)(yw, {
            shownView: ww,
            close: ww => {
              Pw ??= ww, Dw()
            },
            shownAt: Uw
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, Gw.k)(Uw.current, performance.now()) || Fw()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((Uw => {
        (0, Bw.D)(!1), !1 !== Pw && "notificationTornDown" !== Uw && (0, Bw.z)("new_player_deal.close", (0, Gw.c)(ww.arm, "popup"))
      }))
    }
    const Tw = 2500,
      Jw = 6e4;
    const Vw = 500,
      rw = 6e4;

    function Iw(ww) {
      const Pw = Date.now() + rw;
      return new Promise((Uw => {
        const Fw = () => {
          ww() ? (0, qw.e)() || aw.NotificationProvider.hasPopup() || (0, Hw.h)() || (0, Bw.q)() || (0, hw.u)() ? Date.now() > Pw ? Uw(!1) : setTimeout(Fw, Vw) : Uw(!0) : Uw(!1)
        };
        Fw()
      }))
    }
    const Xw = "newPlayerDealPointerDeferred_";
    let Nw = !1,
      bw = null;

    function wP(ww, Pw) {
      var Uw;
      return (null === (Uw = bw) || void 0 === Uw ? void 0 : Uw.accountId) === Pw && bw.shownCount === ww.shownCount
    }

    function PP(ww, Pw, Uw) {
      return !!wP(Pw, Uw) && (bw = null, (0, Bw.u)(Uw), Ow(ww), !0)
    }
    async function UP(ww, Pw, Uw, Fw) {
      if (Nw) return !1;
      let Dw;
      Nw = !0;
      try {
        Dw = await async function(ww) {
          const {
            newPlayerDeal: Pw,
            counted: Uw
          } = await (0, sw.postJsonWithMetricsCookiesAndJsonResponse)(`${nw.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: ww
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: Pw,
            counted: !0 === Uw
          }
        }(Pw.shownCount)
      } catch (uw) {
        return console.error("New player deal: counting a showing of its popup failed", uw), !1
      } finally {
        Nw = !1
      }
      return (0, Bw.F)(Uw, Dw.newPlayerDeal), Dw.counted && null !== Dw.newPlayerDeal && (bw = {
        accountId: Fw,
        shownCount: Dw.newPlayerDeal.shownCount
      }, "landingPage" === Qw.d.get("gameState") && PP(ww, Dw.newPlayerDeal, Fw)), !0
    }
    let FP = null;

    function DP(ww, Pw, Uw, Dw, uw) {
      var jw;
      const {
        gameState: pw
      } = (0, Qw.p)(["gameState"]), ew = "landingPage" === pw, {
        pointing: hw
      } = (0, dw.e)(), Ew = (0, Fw.useRef)(hw);
      Ew.current = hw;
      const Zw = (0, Fw.useRef)(ww);
      Zw.current = ww;
      const gw = (0, Fw.useRef)(Pw);
      gw.current = Pw;
      const nw = (0, Fw.useRef)(Uw);
      nw.current = Uw;
      const [sw, aw] = (0, Fw.useState)(null), Hw = (0, Fw.useRef)(0), qw = (0, Fw.useRef)(0), Mw = (0, Fw.useRef)(!1), mw = (0, Fw.useCallback)((ww => {
        "open" === function(ww) {
          const Pw = ww ? (0, lw.getVisitSessionId)() : (0, lw.peekVisitSessionId)(),
            Uw = null !== Pw && Pw === FP ? "return" : "open";
          return FP = Pw, Uw
        }(ww) && (Mw.current = !0), Hw.current++, aw({
          seq: Hw.current,
          kind: Mw.current ? "open" : "return"
        })
      }), []);
      (0, Fw.useEffect)((() => {
        if (!ew) return void aw(null);
        mw(!0);
        const ww = () => {
          "visible" === document.visibilityState && mw(!0)
        };
        return document.addEventListener("visibilitychange", ww), () => {
          document.removeEventListener("visibilitychange", ww)
        }
      }), [ew, mw]);
      const fw = null !== (jw = null === ww || void 0 === ww ? void 0 : ww.endsAt) && void 0 !== jw ? jw : null;
      (0, Fw.useEffect)((() => {
        if (!ew || null === fw) return;
        const ww = ow(fw) - Date.now();
        if (ww <= 0 || ww > Ww.d) return;
        const Pw = setTimeout((() => {
          mw(!1)
        }), ww);
        return () => {
          clearTimeout(Pw)
        }
      }), [ew, fw, mw]);
      const Bw = null !== ww && null !== Dw && null === uw;
      (0, Fw.useEffect)((() => {
        if (null === sw || !Bw || qw.current >= sw.seq) return;
        const ww = () => Hw.current === sw.seq && "landingPage" === Qw.d.get("gameState"),
          Pw = setTimeout((() => {
            const Pw = Zw.current,
              Uw = gw.current;
            if (null === Pw || null === Uw || !ww()) return;
            qw.current = sw.seq;
            const Fw = Date.now(),
              uw = wP(Uw, Dw);
            if (!(uw || Kw(Uw, {
                arrival: sw.kind,
                now: Fw,
                endsAt: Pw.endsAt,
                playedOnDevice: Aw.h.getItem(tw.Vb) > 0
              }))) return void(Mw.current = !1);
            const jw = Lw(Uw, Fw, Pw.endsAt);
            Iw(ww).then((async ww => {
              const Pw = Zw.current;
              ww && null !== Pw && gw.current === Uw && (!Ew.current || jw || function(ww, Pw) {
                return Aw.h.getItem(Xw + ww) === Pw
              }(Dw, Uw.shownCount) ? uw ? PP(Pw, Uw, Dw) && (Mw.current = !1) : await UP(Pw, Uw, nw.current, Dw) && (Mw.current = !1) : function(ww, Pw) {
                Aw.h.setItem(Xw + ww, Pw)
              }(Dw, Uw.shownCount))
            }))
          }), Tw);
        return () => {
          clearTimeout(Pw)
        }
      }), [sw, Bw, Dw])
    }

    function uP() {
      const {
        userContext: ww
      } = (0, mw.b)(), Pw = (0, Ew.usePurchasesAllowed)(), [Uw, uw] = (0, Fw.useState)(zw.i);
      (0, Fw.useEffect)((() => (uw((0, zw.i)()), (0, zw.k)(uw))), []);
      const jw = (0, Bw.b)(ww);
      ! function(ww, Pw, Uw) {
        const [uw, jw] = (0, Fw.useState)(0);
        (0, Fw.useEffect)((() => {
          if (!Pw || null === ww) return;
          if (null !== Uw) return void(0, Bw.B)(ww, (0, zw.e)());
          if (null !== (0, Bw.h)(ww)) return;
          let Fw, uw = !1;
          return (0, gw.getBillingClient)().getOfferings(Dw).then((Pw => {
            let {
              offering: Uw
            } = Pw;
            (0, Bw.B)(ww, null === Uw ? [] : Uw.packages.filter(Zw.isPricedPackage))
          }), (ww => {
            console.error("New player deal: loading its prices failed", ww), uw || (Fw = setTimeout((() => {
              jw((ww => ww + 1))
            }), Jw))
          })), () => {
            uw = !0, clearTimeout(Fw)
          }
        }), [ww, Pw, Uw, uw])
      }(jw, null !== (0, Bw.l)(ww) && (Pw || null !== Uw), Uw);
      const pw = (0, Bw.M)();
      return DP(pw, (0, Bw.l)(ww), ww, jw, Uw),
        function() {
          const {
            userContext: ww
          } = (0, mw.b)(), {
            gameState: Pw
          } = (0, Qw.p)(["gameState"]);
          (0, Fw.useEffect)((() => {
            if ("landingPage" !== Pw || !ww.isLoggedIn()) return;
            const Uw = (0, Bw.f)(ww),
              Fw = (0, Mw.G)((ww => Uw.includes(ww.item)));
            null !== Fw && ((0, ew.reportAnalyticsClick)({
              id: "store.login_resume",
              value: Fw.item
            }), (0, Mw.t)({
              mode: "self",
              source: "loginResume",
              highlight: Fw.item
            }))
          }), [ww, Pw])
        }(),
        function(ww, Pw, Uw) {
          const Dw = (0, Fw.useRef)(null);
          (0, Fw.useEffect)((() => {
            if (null === Uw || null === ww || null === Pw || Dw.current === Uw) return;
            Dw.current = Uw;
            const Fw = ww.packs[0].pack;
            switch (Uw.show) {
              case "popup":
                (0, Bw.u)(Pw), Ow(ww);
                break;
              case "store":
                (0, Mw.t)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, Mw.t)({
                  mode: "self",
                  source: "loginResume",
                  highlight: Fw.packageId
                });
                break;
              case "bought":
                (0, Mw.t)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, Bw.t)(Pw), (0, vw.e)(Fw.gems);
                break;
              case "gift":
                (0, Mw.t)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, fw.g)()
            }
          }), [Uw, ww, Pw])
        }(pw, jw, Uw), null
    }
  },
  38914: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Ew,
      c: () => gw
    });
    Uw(38916);
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(1527),
      pw = Uw(1597),
      ow = Uw(1943),
      Lw = Uw(4665),
      Kw = Uw(1853),
      tw = Uw(4297),
      ew = Uw(5037),
      Qw = Uw(3248),
      hw = Uw(1428);

    function Ew(ww) {
      let {
        endsAt: Pw,
        className: Uw,
        children: Fw
      } = ww;
      return (0, hw.jsxs)(pw.d, {
        level: 2,
        as: "span",
        className: uw()("NewPlayerDealClock", Uw),
        children: [(0, hw.jsx)(Kw.b, {
          name: "hourglass"
        }), (0, hw.jsx)(Lw.e, {
          toTime: Pw
        }), Fw]
      })
    }

    function Zw(ww) {
      let {
        offered: Pw,
        needsLogin: Uw,
        busy: Fw,
        highlight: Dw,
        lit: Lw,
        onBuy: Kw
      } = ww;
      const {
        t: Ew
      } = (0, jw.F)(), {
        pack: Zw
      } = Pw, gw = (0, ew.f)(Pw.package), Ww = Ew("newPlayerDeal:split", {
        usual: Zw.usualGems.toLocaleString(),
        bonus: (Zw.gems - Zw.usualGems).toLocaleString()
      });
      return (0, hw.jsxs)(pw.d, {
        level: 2,
        className: uw()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: Dw
        }),
        children: [(0, hw.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [Lw && (0, hw.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, hw.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, hw.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, hw.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, hw.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, hw.jsx)("img", {
            src: Qw.b[Pw.tier],
            alt: "",
            draggable: !1
          }), (0, hw.jsx)(pw.d, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: Ew("newPlayerDeal:tag")
          })]
        }), (0, hw.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, hw.jsx)(tw.e, {
            className: "NewPlayerDealPackAmount",
            amount: Zw.gems
          }), Lw && (0, hw.jsx)(pw.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: Ww
          }), !Lw && (0, hw.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: Ww
          })]
        }), (0, hw.jsx)(ow.n, {
          className: "NewPlayerDealBuy",
          loading: Fw,
          onClick: Kw,
          ariaLabel: Ew("newPlayerDeal:buyLabel", {
            amount: Zw.gems.toLocaleString(),
            price: gw
          }),
          children: Ew(Uw ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: gw
          })
        })]
      })
    }

    function gw(ww) {
      let {
        view: Pw,
        needsLogin: Uw,
        busy: Dw,
        highlight: ow,
        lit: Lw = !1,
        limitBelow: Kw = !0,
        onBuy: tw
      } = ww;
      const {
        t: ew
      } = (0, jw.F)();
      return (0, hw.jsxs)("div", {
        className: uw()("NewPlayerDealPacks", Pw.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [Pw.packs.map(((ww, Pw) => (0, hw.jsxs)(Fw.Fragment, {
          children: [Pw > 0 && (0, hw.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, hw.jsx)("i", {})
          }), (0, hw.jsx)(Zw, {
            offered: ww,
            needsLogin: Uw,
            busy: Dw,
            highlight: ow === ww.pack.packageId,
            lit: Lw,
            onBuy: () => {
              tw(ww)
            }
          })]
        }, ww.pack.packageId))), Kw && (0, hw.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, hw.jsx)(pw.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: ew("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  38921: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => lw,
      f: () => Hw
    });
    Uw(38916);
    var Fw = Uw(4733),
      Dw = Uw(1972),
      uw = Uw(4724),
      jw = Uw(4779),
      pw = Uw(4828),
      ow = Uw(4753),
      Lw = Uw(1527),
      Kw = Uw(1813),
      tw = Uw(1455),
      ew = Uw(1943),
      Qw = Uw(1853),
      hw = Uw(4297),
      Ew = Uw(4670),
      Zw = Uw(4802),
      gw = Uw(4636),
      Ww = Uw(4644),
      nw = Uw(4652),
      sw = Uw(1428);
    const aw = new pw.e(ow.getBillingClient, ow.addPurchaseRecordListener);

    function Aw(ww, Pw) {
      return (null === ww || !(0, gw.p)(ww)) && ((0, Dw.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${Pw.pack.packageId}`
      }), null !== ww && (0, gw.t)(ww), (0, Zw.m)() || lw(Pw.pack.gems), !0)
    }

    function lw(ww) {
      Kw.NotificationProvider.showCustomPopup({
        body: Pw => (0, sw.jsx)(dw, {
          gems: ww,
          close: Pw
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function dw(ww) {
      let {
        gems: Pw,
        close: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Lw.F)();
      return (0, sw.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, sw.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, sw.jsx)(Qw.b, {
            name: "circle-check"
          }), (0, sw.jsx)(hw.e, {
            amount: Pw
          }), (0, sw.jsx)("span", {
            children: Fw("newPlayerDeal:added")
          })]
        }), (0, sw.jsx)(ew.n, {
          className: "NewPlayerDealAddedOk",
          onClick: Uw,
          children: Fw("general:ok")
        })]
      })
    }

    function Hw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: Uw
      } = (0, tw.b)(), Dw = (ww, Uw) => {
        Pw(), (0, uw.c)(ww, Uw, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: pw,
        notice: Lw,
        buy: Kw
      } = (0, jw.s)(Dw), ew = (0, ow.usePageBillingEligible)(Uw), Qw = (0, Ww.i)(), hw = null === Qw ? !ew : Qw.guest && !Uw.isLoggedIn();
      return {
        purchaseUnderWay: pw,
        notice: Lw,
        needsLogin: hw,
        buyPack: function(Pw, uw) {
          (0, gw.z)("new_player_deal.buy", (0, nw.c)(Pw.arm, ww, uw.pack.packageId)), null === Qw ? Kw(function(ww) {
            return {
              sku: ww.pack.packageId,
              tier: ww.tier,
              amount: ww.pack.gems,
              bonusPercent: 0,
              package: ww.package
            }
          }(uw), null, "newPlayerDeal", {
            followPending: !1
          }).then((ww => {
            ! function(ww, Pw, Uw) {
              const Dw = (0, gw.b)(Pw);
              switch (ww.kind) {
                case "completed":
                  Aw(Dw, Uw);
                  break;
                case "pending":
                case "blocked":
                  aw.followForPage(ww.intentId, (() => {
                    Ew.premiumCurrencyWalletStore.refresh(), Aw(Dw, Uw)
                  }));
                  break;
                case "unknownPackage":
                  (0, gw.F)(Pw, null);
                  break;
                case "failed":
                  ww.errorKey === Fw.f.newPlayerDealUnavailable && (0, gw.F)(Pw, null)
              }
            }(ww, Uw, uw)
          })) : hw ? Dw(uw.pack.packageId, null) : Aw((0, gw.b)(Uw), uw) && (0, Zw.m)() && (0, Zw.y)({
            amount: uw.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: uw.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  38916: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);