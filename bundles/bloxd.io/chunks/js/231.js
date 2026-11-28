export const id = 231;
export const ids = [231];
export const modules = {
  37801: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => dj
    });
    var dt = bt(44);
    const qt = "newPlayerDeal",
      Kt = 36e5,
      Wt = [4, 12, 20, 20, 30];
    const Dt = 12 * Kt;

    function Qt(tt) {
      return tt - Dt
    }

    function Ct(tt, jt, bt) {
      const dt = Qt(bt);
      return jt >= dt && jt < bt && (null === tt.lastShownAt || tt.lastShownAt < dt)
    }

    function Jt(tt, jt) {
      const {
        arrival: bt,
        now: dt,
        endsAt: qt,
        playedOnDevice: Dt
      } = jt;
      return !(dt >= qt || !Dt) && (!(!Ct(tt, dt, qt) && 0 !== tt.shownCount && null !== tt.lastShownAt) || "open" === bt && dt - tt.lastShownAt >= (Qt = tt.shownCount, Wt[Math.min(Math.max(Qt, 1), Wt.length) - 1] * Kt));
      var Qt
    }
    var Vt = bt(331),
      pt = bt(1572),
      It = bt(16),
      Tt = bt(3147),
      nt = bt(4138),
      ot = bt(4144),
      rt = bt(2078),
      it = bt(1215),
      Rt = bt(1145);
    var zt = bt(1461),
      lt = bt(27),
      Bt = bt(684),
      Yt = bt(3576),
      Nt = bt(1466),
      vt = bt(3584),
      Ot = bt(3144),
      St = bt(1136),
      Mt = bt(3625),
      Ht = bt(3633),
      ct = bt(4178),
      st = bt(1204),
      mt = bt(1545),
      et = bt(4200),
      Ut = bt(35521),
      Gt = bt(3635),
      xt = bt(35526),
      ht = bt(1317);

    function Zt(tt) {
      let {
        shownView: jt,
        close: bt
      } = tt;
      const {
        t: qt
      } = (0, st.J)(), Kt = (0, Mt.Q)(), {
        purchaseUnderWay: Wt,
        notice: Dt,
        needsLogin: Qt,
        buyPack: Ct
      } = (0, xt.h)("popup", ((tt, jt) => {
        bt(!1), (0, ct.e)(tt, jt)
      })), Jt = null === Kt;
      (0, dt.useEffect)((() => {
        Jt && bt(!1)
      }), [Jt, bt]);
      const Vt = null !== Kt && void 0 !== Kt ? Kt : jt;
      return (0, ht.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, ht.jsx)("div", {
          className: "NewPlayerDealPopupTitle",
          children: qt("newPlayerDeal:title")
        }), (0, ht.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: qt("newPlayerDeal:samePrice")
        }), (0, ht.jsx)(Ut.b, {
          className: "NewPlayerDealClockBig",
          endsAt: Vt.endsAt
        }), (0, ht.jsx)(Ut.f, {
          view: Vt,
          needsLogin: Qt,
          busy: Wt,
          highlight: null,
          onBuy: tt => {
            Ct(Vt, tt)
          }
        }), (0, ht.jsx)(et.f, {
          notice: Dt,
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, ht.jsx)(et.b, {
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, ht.jsx)(mt.H, {
          className: "NewPlayerDealNoThanks",
          onClick: () => {
            bt(!0)
          },
          children: qt("newPlayerDeal:noThanks")
        })]
      })
    }

    function Pt(tt) {
      let {
        arm: jt,
        children: bt
      } = tt;
      return (0, dt.useEffect)((() => {
        (0, Mt.F)(!0)
      }), []), (0, Mt.T)(jt, "popup"), bt
    }

    function ut(tt) {
      let jt = null;
      zt.NotificationProvider.showCustomPopup({
        body: bt => (0, ht.jsx)(Pt, {
          arm: tt.arm,
          children: (0, ht.jsx)(Zt, {
            shownView: tt,
            close: tt => {
              jt ??= tt, bt()
            }
          })
        }),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((bt => {
        (0, Mt.F)(!1), !1 !== jt && "notificationTornDown" !== bt && (0, Mt.D)("new_player_deal.close", (0, Gt.b)(tt.arm, "popup"))
      }))
    }
    const gt = 2500,
      Xt = 6e4;
    const Et = 500,
      Ft = 6e4;

    function yt(tt) {
      const jt = Date.now() + Ft;
      return new Promise((bt => {
        const dt = () => {
          tt() ? (0, vt.e)() || zt.NotificationProvider.hasPopup() || (0, Nt.m)() || (0, Mt.q)() || null !== It.e.get("openEverythingMenuName") ? Date.now() > jt ? bt(!1) : setTimeout(dt, Et) : bt(!0) : bt(!1)
        };
        dt()
      }))
    }
    const Lt = "newPlayerDealPointerDeferred_";
    let kt = !1,
      ft = null;

    function wt(tt, jt) {
      var bt;
      return (null === (bt = ft) || void 0 === bt ? void 0 : bt.accountId) === jt && ft.shownCount === tt.shownCount
    }

    function At(tt, jt, bt) {
      return !!wt(jt, bt) && (ft = null, (0, Mt.y)(bt), ut(tt), !0)
    }
    async function tj(tt, jt, bt, dt) {
      if (kt) return !1;
      let qt;
      kt = !0;
      try {
        qt = await async function(tt) {
          const {
            newPlayerDeal: jt,
            counted: bt
          } = await (0, Rt.postJsonWithMetricsCookiesAndJsonResponse)(`${it.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: tt
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: jt,
            counted: !0 === bt
          }
        }(jt.shownCount)
      } catch (Kt) {
        return console.error("New player deal: counting a showing of its popup failed", Kt), !1
      } finally {
        kt = !1
      }
      return (0, Mt.I)(bt, qt.newPlayerDeal), qt.counted && null !== qt.newPlayerDeal && (ft = {
        accountId: dt,
        shownCount: qt.newPlayerDeal.shownCount
      }, "landingPage" === It.e.get("gameState") && At(tt, qt.newPlayerDeal, dt)), !0
    }
    let jj = null;

    function bj(tt, jt, bt, qt, Kt) {
      var Wt;
      const {
        gameState: Dt
      } = (0, It.m)(["gameState"]), pt = "landingPage" === Dt, {
        pointing: Tt
      } = (0, Yt.k)(), nt = (0, dt.useRef)(Tt);
      nt.current = Tt;
      const ot = (0, dt.useRef)(tt);
      ot.current = tt;
      const it = (0, dt.useRef)(jt);
      it.current = jt;
      const Rt = (0, dt.useRef)(bt);
      Rt.current = bt;
      const [zt, Nt] = (0, dt.useState)(null), vt = (0, dt.useRef)(0), Ot = (0, dt.useRef)(0), St = (0, dt.useRef)(!1), Mt = (0, dt.useCallback)((tt => {
        "open" === function(tt) {
          const jt = tt ? (0, Bt.getVisitSessionId)() : (0, Bt.peekVisitSessionId)(),
            bt = null !== jt && jt === jj ? "return" : "open";
          return jj = jt, bt
        }(tt) && (St.current = !0), vt.current++, Nt({
          seq: vt.current,
          kind: St.current ? "open" : "return"
        })
      }), []);
      (0, dt.useEffect)((() => {
        if (!pt) return void Nt(null);
        Mt(!0);
        const tt = () => {
          "visible" === document.visibilityState && Mt(!0)
        };
        return document.addEventListener("visibilitychange", tt), () => {
          document.removeEventListener("visibilitychange", tt)
        }
      }), [pt, Mt]);
      const Ht = null !== (Wt = null === tt || void 0 === tt ? void 0 : tt.endsAt) && void 0 !== Wt ? Wt : null;
      (0, dt.useEffect)((() => {
        if (!pt || null === Ht) return;
        const tt = Qt(Ht) - Date.now();
        if (tt <= 0 || tt > rt.c) return;
        const jt = setTimeout((() => {
          Mt(!1)
        }), tt);
        return () => {
          clearTimeout(jt)
        }
      }), [pt, Ht, Mt]);
      const ct = null !== tt && null !== qt && null === Kt;
      (0, dt.useEffect)((() => {
        if (null === zt || !ct || Ot.current >= zt.seq) return;
        const tt = () => vt.current === zt.seq && "landingPage" === It.e.get("gameState"),
          jt = setTimeout((() => {
            const jt = ot.current,
              bt = it.current;
            if (null === jt || null === bt || !tt()) return;
            Ot.current = zt.seq;
            const dt = Date.now(),
              Kt = wt(bt, qt);
            if (!(Kt || Jt(bt, {
                arrival: zt.kind,
                now: dt,
                endsAt: jt.endsAt,
                playedOnDevice: lt.f.getItem(Vt.Rb) > 0
              }))) return void(St.current = !1);
            const Wt = Ct(bt, dt, jt.endsAt);
            yt(tt).then((async tt => {
              const jt = ot.current;
              tt && null !== jt && it.current === bt && (!nt.current || Wt || function(tt, jt) {
                return lt.f.getItem(Lt + tt) === jt
              }(qt, bt.shownCount) ? Kt ? At(jt, bt, qt) && (St.current = !1) : await tj(jt, bt, Rt.current, qt) && (St.current = !1) : function(tt, jt) {
                lt.f.setItem(Lt + tt, jt)
              }(qt, bt.shownCount))
            }))
          }), gt);
        return () => {
          clearTimeout(jt)
        }
      }), [zt, ct, qt])
    }

    function dj() {
      const {
        userContext: tt
      } = (0, St.d)(), jt = (0, Tt.usePurchasesAllowed)(), [bt, Kt] = (0, dt.useState)(Ht.i);
      (0, dt.useEffect)((() => (Kt((0, Ht.i)()), (0, Ht.l)(Kt))), []);
      const Wt = (0, Mt.c)(tt);
      ! function(tt, jt, bt) {
        const [Kt, Wt] = (0, dt.useState)(0);
        (0, dt.useEffect)((() => {
          if (!jt || null === tt) return;
          if (null !== bt) return void(0, Mt.E)(tt, (0, Ht.d)());
          if (null !== (0, Mt.f)(tt)) return;
          let dt, Kt = !1;
          return (0, ot.getBillingClient)().getOfferings(qt).then((jt => {
            let {
              offering: bt
            } = jt;
            (0, Mt.E)(tt, null === bt ? [] : bt.packages.filter(nt.isPricedPackage))
          }), (tt => {
            console.error("New player deal: loading its prices failed", tt), Kt || (dt = setTimeout((() => {
              Wt((tt => tt + 1))
            }), Xt))
          })), () => {
            Kt = !0, clearTimeout(dt)
          }
        }), [tt, jt, bt, Kt])
      }(Wt, null !== (0, Mt.g)(tt) && (jt || null !== bt), bt);
      const Dt = (0, Mt.Q)();
      return bj(Dt, (0, Mt.g)(tt), tt, Wt, bt),
        function() {
          const {
            userContext: tt
          } = (0, St.d)(), {
            gameState: jt
          } = (0, It.m)(["gameState"]);
          (0, dt.useEffect)((() => {
            if ("landingPage" !== jt || !tt.isLoggedIn() && !(0, Tt.guestsMayBuy)()) return;
            const bt = (0, Mt.e)(tt),
              dt = (0, Ot.t)((tt => bt.includes(tt.item)));
            null !== dt && ((0, pt.reportAnalyticsClick)({
              id: "store.login_resume",
              value: dt.item
            }), (0, Ot.k)({
              mode: "self",
              source: "loginResume",
              highlight: dt.item
            }))
          }), [tt, jt])
        }(),
        function(tt, jt, bt) {
          const qt = (0, dt.useRef)(null);
          (0, dt.useEffect)((() => {
            if (null === bt || null === tt || null === jt || qt.current === bt) return;
            qt.current = bt;
            const dt = tt.packs[0].pack;
            switch (bt.show) {
              case "popup":
                (0, Mt.y)(jt), ut(tt);
                break;
              case "store":
                (0, Ot.k)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, Ot.k)({
                  mode: "self",
                  source: "loginResume",
                  highlight: dt.packageId
                });
                break;
              case "bought":
                (0, Ot.k)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, Mt.u)(jt), (0, xt.d)(dt.gems);
                break;
              case "gift":
                (0, Ot.k)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                })
            }
          }), [bt, tt, jt])
        }(Dt, Wt, bt), null
    }
  },
  35521: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Tt,
      f: () => ot
    });
    bt(35524);
    var dt = bt(44),
      qt = bt(1116),
      Kt = bt.n(qt),
      Wt = bt(1204),
      Dt = bt(1545),
      Qt = bt(3651),
      Ct = bt(1434),
      Jt = bt(3310),
      Vt = bt(4197),
      pt = bt(3163),
      It = bt(1317);

    function Tt(tt) {
      let {
        endsAt: jt,
        className: bt
      } = tt;
      return (0, It.jsxs)("span", {
        className: Kt()("NewPlayerDealClock", bt),
        children: [(0, It.jsx)(Ct.d, {
          name: "hourglass"
        }), (0, It.jsx)(Qt.e, {
          toTime: jt
        })]
      })
    }

    function nt(tt) {
      let {
        offered: jt,
        needsLogin: bt,
        busy: dt,
        highlight: qt,
        onBuy: Qt
      } = tt;
      const {
        t: Ct
      } = (0, Wt.J)(), {
        pack: Tt
      } = jt, nt = (0, Vt.g)(jt.package);
      return (0, It.jsxs)("div", {
        className: Kt()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: qt
        }),
        children: [(0, It.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [(0, It.jsx)("img", {
            src: pt.e[jt.tier],
            alt: "",
            draggable: !1
          }), (0, It.jsx)("span", {
            className: "NewPlayerDealTag",
            children: Ct("newPlayerDeal:tag")
          })]
        }), (0, It.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, It.jsx)(Jt.b, {
            className: "NewPlayerDealPackAmount",
            amount: Tt.gems
          }), (0, It.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: Ct("newPlayerDeal:split", {
              usual: Tt.usualGems.toLocaleString(),
              bonus: (Tt.gems - Tt.usualGems).toLocaleString()
            })
          })]
        }), (0, It.jsx)(Dt.q, {
          className: "NewPlayerDealBuy",
          loading: dt,
          onClick: Qt,
          ariaLabel: Ct("newPlayerDeal:buyLabel", {
            amount: Tt.gems.toLocaleString(),
            price: nt
          }),
          children: Ct(bt ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: nt
          })
        })]
      })
    }

    function ot(tt) {
      let {
        view: jt,
        needsLogin: bt,
        busy: qt,
        highlight: Dt,
        onBuy: Qt
      } = tt;
      const {
        t: Ct
      } = (0, Wt.J)();
      return (0, It.jsxs)("div", {
        className: Kt()("NewPlayerDealPacks", jt.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [jt.packs.map(((tt, jt) => (0, It.jsxs)(dt.Fragment, {
          children: [jt > 0 && (0, It.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, It.jsx)("i", {})
          }), (0, It.jsx)(nt, {
            offered: tt,
            needsLogin: bt,
            busy: qt,
            highlight: Dt === tt.pack.packageId,
            onBuy: () => {
              Qt(tt)
            }
          })]
        }, tt.pack.packageId))), (0, It.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, It.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: Ct("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  35526: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => vt,
      h: () => St
    });
    bt(35524);
    var dt = bt(4193),
      qt = bt(1572),
      Kt = bt(3147),
      Wt = bt(4178),
      Dt = bt(4162),
      Qt = bt(4185),
      Ct = bt(4144),
      Jt = bt(1204),
      Vt = bt(1461),
      pt = bt(1136),
      It = bt(1545),
      Tt = bt(1434),
      nt = bt(3310),
      ot = bt(3767),
      rt = bt(3625),
      it = bt(3633),
      Rt = bt(3635),
      zt = bt(1317);
    const lt = new Qt.c(Ct.getBillingClient, Ct.addPurchaseRecordListener);
    let Bt = !1;

    function Yt(tt, jt) {
      null !== tt && (0, rt.m)(tt) || ((0, qt.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${jt.pack.packageId}`
      }), null !== tt && (0, rt.u)(tt), vt(jt.pack.gems))
    }

    function Nt(tt, jt, bt) {
      const qt = (0, rt.c)(jt);
      switch (tt.kind) {
        case "completed":
          Yt(qt, bt);
          break;
        case "pending":
          Kt = tt.intentId, Wt = () => {
            ot.g.refresh(), Yt(qt, bt)
          }, Bt || (Bt = !0, lt.listen()), lt.follow(Kt, Wt);
          break;
        case "unknownPackage":
          (0, rt.I)(jt, null);
          break;
        case "failed":
          tt.errorKey === dt.e.newPlayerDealUnavailable && (0, rt.I)(jt, null)
      }
      var Kt, Wt
    }

    function vt(tt) {
      Vt.NotificationProvider.showCustomPopup({
        body: jt => (0, zt.jsx)(Ot, {
          gems: tt,
          close: jt
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function Ot(tt) {
      let {
        gems: jt,
        close: bt
      } = tt;
      const {
        t: dt
      } = (0, Jt.J)();
      return (0, zt.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, zt.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, zt.jsx)(Tt.d, {
            name: "circle-check"
          }), (0, zt.jsx)(nt.b, {
            amount: jt
          }), (0, zt.jsx)("span", {
            children: dt("newPlayerDeal:added")
          })]
        }), (0, zt.jsx)(It.q, {
          className: "NewPlayerDealAddedOk",
          onClick: bt,
          children: dt("general:ok")
        })]
      })
    }

    function St(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wt.e;
      const {
        userContext: bt
      } = (0, pt.d)(), {
        purchaseUnderWay: dt,
        notice: qt,
        buy: Qt
      } = (0, Dt.e)(jt), Ct = (0, it.i)(), Jt = bt.mayBuy() || (0, Kt.guestsMayBuy)(), Vt = null === Ct ? !Jt : Ct.guest && !bt.isLoggedIn();
      return {
        purchaseUnderWay: dt,
        notice: qt,
        needsLogin: Vt,
        buyPack: function(dt, qt) {
          (0, rt.D)("new_player_deal.buy", (0, Rt.b)(dt.arm, tt, qt.pack.packageId)), null === Ct ? Qt(function(tt) {
            return {
              sku: tt.pack.packageId,
              tier: tt.tier,
              amount: tt.pack.gems,
              bonusPercent: 0,
              package: tt.package
            }
          }(qt), null, {
            followPending: !1
          }).then((tt => {
            Nt(tt, bt, qt)
          })) : Vt ? jt(qt.pack.packageId, null) : Yt((0, rt.c)(bt), qt)
        }
      }
    }
  },
  35524: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);