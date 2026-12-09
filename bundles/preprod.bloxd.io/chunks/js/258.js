export const id = 258;
export const ids = [258];
export const modules = {
  40292: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => Lp
    });
    var Lt = ht(64);
    const Rt = "newPlayerDeal",
      At = 36e5,
      bt = [4, 12, 20, 20, 30];
    const Ut = 12 * At;

    function Gt(tt) {
      return tt - Ut
    }

    function et(tt, pt, ht) {
      const Lt = Gt(ht);
      return pt >= Lt && pt < ht && (null === tt.lastShownAt || tt.lastShownAt < Lt)
    }

    function kt(tt, pt) {
      const {
        arrival: ht,
        now: Lt,
        endsAt: Rt,
        playedOnDevice: Ut
      } = pt;
      return !(Lt >= Rt || !Ut) && (!(!et(tt, Lt, Rt) && 0 !== tt.shownCount && null !== tt.lastShownAt) || "open" === ht && Lt - tt.lastShownAt >= (Gt = tt.shownCount, bt[Math.min(Math.max(Gt, 1), bt.length) - 1] * At));
      var Gt
    }
    var mt = ht(424),
      Tt = ht(1797),
      Ot = ht(22),
      rt = ht(2477),
      ft = ht(4346),
      Kt = ht(4354),
      it = ht(2413),
      qt = ht(1429),
      ot = ht(1348);
    var It = ht(1631),
      Qt = ht(39),
      Yt = ht(1036),
      Bt = ht(4177),
      Dt = ht(1640),
      Mt = ht(4181),
      Ct = ht(2876),
      jt = ht(1345),
      lt = ht(6139),
      Xt = ht(4235),
      st = ht(4238),
      dt = ht(1418),
      Wt = ht(1762),
      ut = ht(4573),
      Pt = ht(37517),
      gt = ht(4247),
      Ft = ht(37525),
      nt = ht(1504);

    function vt(tt) {
      let {
        shownView: pt,
        close: ht,
        shownAt: Rt
      } = tt;
      const {
        t: At
      } = (0, dt.A)(), bt = (0, Xt.L)(), {
        purchaseUnderWay: Ut,
        notice: Gt,
        needsLogin: et,
        buyPack: kt
      } = (0, Ft.c)("popup", (() => {
        ht(!1)
      })), mt = null === bt;
      (0, Lt.useEffect)((() => {
        mt && ht(!1)
      }), [mt, ht]);
      const Tt = null !== bt && void 0 !== bt ? bt : pt;
      (0, Lt.useLayoutEffect)((() => {
        Rt.current = performance.now()
      }), [Rt]);
      const Ot = tt => {
        (0, gt.g)(Rt.current, performance.now()) || tt()
      };
      return (0, nt.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, nt.jsx)("div", {
          className: "NewPlayerDealPopupTitle",
          children: At("newPlayerDeal:title")
        }), (0, nt.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: At("newPlayerDeal:samePrice")
        }), (0, nt.jsx)(Pt.d, {
          className: "NewPlayerDealClockBig",
          endsAt: Tt.endsAt,
          children: (0, nt.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: At("newPlayerDeal:limit")
          })
        }), (0, nt.jsx)(Pt.g, {
          view: Tt,
          needsLogin: et,
          busy: Ut,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: tt => {
            Ot((() => {
              kt(Tt, tt)
            }))
          }
        }), (0, nt.jsx)(ut.i, {
          notice: Gt,
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, nt.jsx)(Wt.h, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            Ot((() => {
              ht(!0)
            }))
          },
          children: At("newPlayerDeal:noThanks")
        })]
      })
    }

    function Zt(tt) {
      let {
        arm: pt,
        children: ht
      } = tt;
      return (0, Lt.useEffect)((() => {
        (0, Xt.B)(!0)
      }), []), (0, Xt.N)(pt, "popup"), ht
    }

    function yt(tt) {
      let pt = null;
      const ht = {
        current: 1 / 0
      };
      let Lt = () => {};
      It.NotificationProvider.showCustomPopup({
        body: Rt => (Lt = Rt, (0, nt.jsx)(Zt, {
          arm: tt.arm,
          children: (0, nt.jsx)(vt, {
            shownView: tt,
            close: tt => {
              pt ??= tt, Rt()
            },
            shownAt: ht
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, gt.g)(ht.current, performance.now()) || Lt()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((ht => {
        (0, Xt.B)(!1), !1 !== pt && "notificationTornDown" !== ht && (0, Xt.y)("new_player_deal.close", (0, gt.c)(tt.arm, "popup"))
      }))
    }
    const Nt = 2500,
      wt = 6e4;
    const xt = 500,
      Ht = 6e4;

    function Vt(tt) {
      const pt = Date.now() + Ht;
      return new Promise((ht => {
        const Lt = () => {
          tt() ? (0, Mt.g)() || It.NotificationProvider.hasPopup() || (0, Dt.l)() || (0, Xt.p)() || null !== Ot.b.get("openEverythingMenuName") ? Date.now() > pt ? ht(!1) : setTimeout(Lt, xt) : ht(!0) : ht(!1)
        };
        Lt()
      }))
    }
    const ct = "newPlayerDealPointerDeferred_";
    let zt = !1,
      Et = null;

    function St(tt, pt) {
      var ht;
      return (null === (ht = Et) || void 0 === ht ? void 0 : ht.accountId) === pt && Et.shownCount === tt.shownCount
    }

    function Jt(tt, pt, ht) {
      return !!St(pt, ht) && (Et = null, (0, Xt.t)(ht), yt(tt), !0)
    }
    async function tp(tt, pt, ht, Lt) {
      if (zt) return !1;
      let Rt;
      zt = !0;
      try {
        Rt = await async function(tt) {
          const {
            newPlayerDeal: pt,
            counted: ht
          } = await (0, ot.postJsonWithMetricsCookiesAndJsonResponse)(`${qt.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: tt
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: pt,
            counted: !0 === ht
          }
        }(pt.shownCount)
      } catch (At) {
        return console.error("New player deal: counting a showing of its popup failed", At), !1
      } finally {
        zt = !1
      }
      return (0, Xt.E)(ht, Rt.newPlayerDeal), Rt.counted && null !== Rt.newPlayerDeal && (Et = {
        accountId: Lt,
        shownCount: Rt.newPlayerDeal.shownCount
      }, "landingPage" === Ot.b.get("gameState") && Jt(tt, Rt.newPlayerDeal, Lt)), !0
    }
    let pp = null;

    function hp(tt, pt, ht, Rt, At) {
      var bt;
      const {
        gameState: Ut
      } = (0, Ot.l)(["gameState"]), Tt = "landingPage" === Ut, {
        pointing: rt
      } = (0, Bt.g)(), ft = (0, Lt.useRef)(rt);
      ft.current = rt;
      const Kt = (0, Lt.useRef)(tt);
      Kt.current = tt;
      const qt = (0, Lt.useRef)(pt);
      qt.current = pt;
      const ot = (0, Lt.useRef)(ht);
      ot.current = ht;
      const [It, Dt] = (0, Lt.useState)(null), Mt = (0, Lt.useRef)(0), Ct = (0, Lt.useRef)(0), jt = (0, Lt.useRef)(!1), lt = (0, Lt.useCallback)((tt => {
        "open" === function(tt) {
          const pt = tt ? (0, Yt.getVisitSessionId)() : (0, Yt.peekVisitSessionId)(),
            ht = null !== pt && pt === pp ? "return" : "open";
          return pp = pt, ht
        }(tt) && (jt.current = !0), Mt.current++, Dt({
          seq: Mt.current,
          kind: jt.current ? "open" : "return"
        })
      }), []);
      (0, Lt.useEffect)((() => {
        if (!Tt) return void Dt(null);
        lt(!0);
        const tt = () => {
          "visible" === document.visibilityState && lt(!0)
        };
        return document.addEventListener("visibilitychange", tt), () => {
          document.removeEventListener("visibilitychange", tt)
        }
      }), [Tt, lt]);
      const Xt = null !== (bt = null === tt || void 0 === tt ? void 0 : tt.endsAt) && void 0 !== bt ? bt : null;
      (0, Lt.useEffect)((() => {
        if (!Tt || null === Xt) return;
        const tt = Gt(Xt) - Date.now();
        if (tt <= 0 || tt > it.c) return;
        const pt = setTimeout((() => {
          lt(!1)
        }), tt);
        return () => {
          clearTimeout(pt)
        }
      }), [Tt, Xt, lt]);
      const st = null !== tt && null !== Rt && null === At;
      (0, Lt.useEffect)((() => {
        if (null === It || !st || Ct.current >= It.seq) return;
        const tt = () => Mt.current === It.seq && "landingPage" === Ot.b.get("gameState"),
          pt = setTimeout((() => {
            const pt = Kt.current,
              ht = qt.current;
            if (null === pt || null === ht || !tt()) return;
            Ct.current = It.seq;
            const Lt = Date.now(),
              At = St(ht, Rt);
            if (!(At || kt(ht, {
                arrival: It.kind,
                now: Lt,
                endsAt: pt.endsAt,
                playedOnDevice: Qt.g.getItem(mt.Rb) > 0
              }))) return void(jt.current = !1);
            const bt = et(ht, Lt, pt.endsAt);
            Vt(tt).then((async tt => {
              const pt = Kt.current;
              tt && null !== pt && qt.current === ht && (!ft.current || bt || function(tt, pt) {
                return Qt.g.getItem(ct + tt) === pt
              }(Rt, ht.shownCount) ? At ? Jt(pt, ht, Rt) && (jt.current = !1) : await tp(pt, ht, ot.current, Rt) && (jt.current = !1) : function(tt, pt) {
                Qt.g.setItem(ct + tt, pt)
              }(Rt, ht.shownCount))
            }))
          }), Nt);
        return () => {
          clearTimeout(pt)
        }
      }), [It, st, Rt])
    }

    function Lp() {
      const {
        userContext: tt
      } = (0, jt.d)(), pt = (0, rt.usePurchasesAllowed)(), [ht, At] = (0, Lt.useState)(st.j);
      (0, Lt.useEffect)((() => (At((0, st.j)()), (0, st.l)(At))), []);
      const bt = (0, Xt.d)(tt);
      ! function(tt, pt, ht) {
        const [At, bt] = (0, Lt.useState)(0);
        (0, Lt.useEffect)((() => {
          if (!pt || null === tt) return;
          if (null !== ht) return void(0, Xt.A)(tt, (0, st.f)());
          if (null !== (0, Xt.g)(tt)) return;
          let Lt, At = !1;
          return (0, Kt.getBillingClient)().getOfferings(Rt).then((pt => {
            let {
              offering: ht
            } = pt;
            (0, Xt.A)(tt, null === ht ? [] : ht.packages.filter(ft.isPricedPackage))
          }), (tt => {
            console.error("New player deal: loading its prices failed", tt), At || (Lt = setTimeout((() => {
              bt((tt => tt + 1))
            }), wt))
          })), () => {
            At = !0, clearTimeout(Lt)
          }
        }), [tt, pt, ht, At])
      }(bt, null !== (0, Xt.i)(tt) && (pt || null !== ht), ht);
      const Ut = (0, Xt.L)();
      return hp(Ut, (0, Xt.i)(tt), tt, bt, ht),
        function() {
          const {
            userContext: tt
          } = (0, jt.d)(), {
            gameState: pt
          } = (0, Ot.l)(["gameState"]);
          (0, Lt.useEffect)((() => {
            if ("landingPage" !== pt || !tt.isLoggedIn()) return;
            const ht = (0, Xt.f)(tt),
              Lt = (0, Ct.F)((tt => ht.includes(tt.item)));
            null !== Lt && ((0, Tt.reportAnalyticsClick)({
              id: "store.login_resume",
              value: Lt.item
            }), (0, Ct.s)({
              mode: "self",
              source: "loginResume",
              highlight: Lt.item
            }))
          }), [tt, pt])
        }(),
        function(tt, pt, ht) {
          const Rt = (0, Lt.useRef)(null);
          (0, Lt.useEffect)((() => {
            if (null === ht || null === tt || null === pt || Rt.current === ht) return;
            Rt.current = ht;
            const Lt = tt.packs[0].pack;
            switch (ht.show) {
              case "popup":
                (0, Xt.t)(pt), yt(tt);
                break;
              case "store":
                (0, Ct.s)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, Ct.s)({
                  mode: "self",
                  source: "loginResume",
                  highlight: Lt.packageId
                });
                break;
              case "bought":
                (0, Ct.s)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, Xt.s)(pt), (0, Ft.b)(Lt.gems);
                break;
              case "gift":
                (0, Ct.s)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, lt.f)()
            }
          }), [ht, tt, pt])
        }(Ut, bt, ht), null
    }
  },
  37517: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => rt,
      g: () => Kt
    });
    ht(37523);
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(1418),
      Ut = ht(1762),
      Gt = ht(4252),
      et = ht(1679),
      kt = ht(3907),
      mt = ht(4559),
      Tt = ht(2879),
      Ot = ht(1504);

    function rt(tt) {
      let {
        endsAt: pt,
        className: ht,
        children: Lt
      } = tt;
      return (0, Ot.jsxs)("span", {
        className: At()("NewPlayerDealClock", ht),
        children: [(0, Ot.jsx)(et.e, {
          name: "hourglass"
        }), (0, Ot.jsx)(Gt.g, {
          toTime: pt
        }), Lt]
      })
    }

    function ft(tt) {
      let {
        offered: pt,
        needsLogin: ht,
        busy: Lt,
        highlight: Rt,
        lit: Gt,
        onBuy: et
      } = tt;
      const {
        t: rt
      } = (0, bt.A)(), {
        pack: ft
      } = pt, Kt = (0, mt.g)(pt.package);
      return (0, Ot.jsxs)("div", {
        className: At()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: Rt
        }),
        children: [(0, Ot.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [Gt && (0, Ot.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, Ot.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, Ot.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Ot.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Ot.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, Ot.jsx)("img", {
            src: Tt.e[pt.tier],
            alt: "",
            draggable: !1
          }), (0, Ot.jsx)("span", {
            className: "NewPlayerDealTag",
            children: rt("newPlayerDeal:tag")
          })]
        }), (0, Ot.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, Ot.jsx)(kt.b, {
            className: "NewPlayerDealPackAmount",
            amount: ft.gems
          }), (0, Ot.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: rt("newPlayerDeal:split", {
              usual: ft.usualGems.toLocaleString(),
              bonus: (ft.gems - ft.usualGems).toLocaleString()
            })
          })]
        }), (0, Ot.jsx)(Ut.m, {
          className: "NewPlayerDealBuy",
          loading: Lt,
          onClick: et,
          ariaLabel: rt("newPlayerDeal:buyLabel", {
            amount: ft.gems.toLocaleString(),
            price: Kt
          }),
          children: rt(ht ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: Kt
          })
        })]
      })
    }

    function Kt(tt) {
      let {
        view: pt,
        needsLogin: ht,
        busy: Rt,
        highlight: Ut,
        lit: Gt = !1,
        limitBelow: et = !0,
        onBuy: kt
      } = tt;
      const {
        t: mt
      } = (0, bt.A)();
      return (0, Ot.jsxs)("div", {
        className: At()("NewPlayerDealPacks", pt.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [pt.packs.map(((tt, pt) => (0, Ot.jsxs)(Lt.Fragment, {
          children: [pt > 0 && (0, Ot.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, Ot.jsx)("i", {})
          }), (0, Ot.jsx)(ft, {
            offered: tt,
            needsLogin: ht,
            busy: Rt,
            highlight: Ut === tt.pack.packageId,
            lit: Gt,
            onBuy: () => {
              kt(tt)
            }
          })]
        }, tt.pack.packageId))), et && (0, Ot.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, Ot.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: mt("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  37525: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Yt,
      c: () => Dt
    });
    ht(37523);
    var Lt = ht(4337),
      Rt = ht(1797),
      At = ht(4327),
      bt = ht(4375),
      Ut = ht(4402),
      Gt = ht(4354),
      et = ht(1418),
      kt = ht(1631),
      mt = ht(1345),
      Tt = ht(1762),
      Ot = ht(1679),
      rt = ht(3907),
      ft = ht(4269),
      Kt = ht(4235),
      it = ht(4238),
      qt = ht(4247),
      ot = ht(1504);
    const It = new Ut.d(Gt.getBillingClient, Gt.addPurchaseRecordListener);

    function Qt(tt, pt) {
      null !== tt && (0, Kt.o)(tt) || ((0, Rt.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${pt.pack.packageId}`
      }), null !== tt && (0, Kt.s)(tt), Yt(pt.pack.gems))
    }

    function Yt(tt) {
      kt.NotificationProvider.showCustomPopup({
        body: pt => (0, ot.jsx)(Bt, {
          gems: tt,
          close: pt
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function Bt(tt) {
      let {
        gems: pt,
        close: ht
      } = tt;
      const {
        t: Lt
      } = (0, et.A)();
      return (0, ot.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, ot.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, ot.jsx)(Ot.e, {
            name: "circle-check"
          }), (0, ot.jsx)(rt.b, {
            amount: pt
          }), (0, ot.jsx)("span", {
            children: Lt("newPlayerDeal:added")
          })]
        }), (0, ot.jsx)(Tt.m, {
          className: "NewPlayerDealAddedOk",
          onClick: ht,
          children: Lt("general:ok")
        })]
      })
    }

    function Dt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: ht
      } = (0, mt.d)(), Rt = (tt, ht) => {
        pt(), (0, At.c)(tt, ht, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: Ut,
        notice: et,
        buy: kt
      } = (0, bt.b)(Rt), Tt = (0, Gt.usePageBillingEligible)(ht), Ot = (0, it.j)(), rt = null === Ot ? !Tt : Ot.guest && !ht.isLoggedIn();
      return {
        purchaseUnderWay: Ut,
        notice: et,
        needsLogin: rt,
        buyPack: function(pt, At) {
          (0, Kt.y)("new_player_deal.buy", (0, qt.c)(pt.arm, tt, At.pack.packageId)), null === Ot ? kt(function(tt) {
            return {
              sku: tt.pack.packageId,
              tier: tt.tier,
              amount: tt.pack.gems,
              bonusPercent: 0,
              package: tt.package
            }
          }(At), null, "newPlayerDeal", {
            followPending: !1
          }).then((tt => {
            ! function(tt, pt, ht) {
              const Rt = (0, Kt.d)(pt);
              switch (tt.kind) {
                case "completed":
                  Qt(Rt, ht);
                  break;
                case "pending":
                case "blocked":
                  It.followForPage(tt.intentId, (() => {
                    ft.premiumCurrencyWalletStore.refresh(), Qt(Rt, ht)
                  }));
                  break;
                case "unknownPackage":
                  (0, Kt.E)(pt, null);
                  break;
                case "failed":
                  tt.errorKey === Lt.e.newPlayerDealUnavailable && (0, Kt.E)(pt, null)
              }
            }(tt, ht, At)
          })) : rt ? Rt(At.pack.packageId, null) : Qt((0, Kt.d)(ht), At)
        }
      }
    }
  },
  37523: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);