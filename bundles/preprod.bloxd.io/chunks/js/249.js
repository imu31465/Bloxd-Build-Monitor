export const id = 249;
export const ids = [249];
export const modules = {
  39474: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => fj
    });
    var fs = xs(66);
    const Bs = "newPlayerDeal",
      Gs = 36e5,
      Ys = [4, 12, 20, 20, 30];
    const Xs = 12 * Gs;

    function rs(ss) {
      return ss - Xs
    }

    function Es(ss, ds, xs) {
      const fs = rs(xs);
      return ds >= fs && ds < xs && (null === ss.lastShownAt || ss.lastShownAt < fs)
    }

    function qs(ss, ds) {
      const {
        arrival: xs,
        now: fs,
        endsAt: Bs,
        playedOnDevice: Xs
      } = ds;
      return !(fs >= Bs || !Xs) && (!(!Es(ss, fs, Bs) && 0 !== ss.shownCount && null !== ss.lastShownAt) || "open" === xs && fs - ss.lastShownAt >= (rs = ss.shownCount, Ys[Math.min(Math.max(rs, 1), Ys.length) - 1] * Gs));
      var rs
    }
    var Ns = xs(447),
      Ks = xs(1807),
      ws = xs(16),
      Ls = xs(2452),
      Vs = xs(4773),
      Fs = xs(4304),
      is = xs(2389),
      Os = xs(1429),
      ps = xs(1339);
    var us = xs(1636),
      gs = xs(31),
      es = xs(1034),
      Rs = xs(4004),
      Ss = xs(1644),
      bs = xs(4009),
      Ws = xs(3438),
      cs = xs(1331),
      Hs = xs(5656),
      vs = xs(4044),
      Us = xs(4050),
      Ts = xs(1418),
      ys = xs(1774),
      Zs = xs(4829),
      Cs = xs(36762),
      As = xs(4059),
      zs = xs(36769),
      as = xs(1518);

    function ls(ss) {
      let {
        shownView: ds,
        close: xs,
        shownAt: Bs
      } = ss;
      const {
        t: Gs
      } = (0, Ts.I)(), Ys = (0, vs.Q)(), {
        purchaseUnderWay: Xs,
        notice: rs,
        needsLogin: Es,
        buyPack: qs
      } = (0, zs.e)("popup", (() => {
        xs(!1)
      })), Ns = null === Ys;
      (0, fs.useEffect)((() => {
        Ns && xs(!1)
      }), [Ns, xs]);
      const Ks = null !== Ys && void 0 !== Ys ? Ys : ds;
      (0, fs.useLayoutEffect)((() => {
        Bs.current = performance.now()
      }), [Bs]);
      const ws = ss => {
        (0, As.i)(Bs.current, performance.now()) || ss()
      };
      return (0, as.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, as.jsx)("div", {
          className: "NewPlayerDealPopupTitle",
          children: Gs("newPlayerDeal:title")
        }), (0, as.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: Gs("newPlayerDeal:samePrice")
        }), (0, as.jsx)(Cs.e, {
          className: "NewPlayerDealClockBig",
          endsAt: Ks.endsAt,
          children: (0, as.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: Gs("newPlayerDeal:limit")
          })
        }), (0, as.jsx)(Cs.g, {
          view: Ks,
          needsLogin: Es,
          busy: Xs,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: ss => {
            ws((() => {
              qs(Ks, ss)
            }))
          }
        }), (0, as.jsx)(Zs.h, {
          notice: rs,
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, as.jsx)(ys.g, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            ws((() => {
              xs(!0)
            }))
          },
          children: Gs("newPlayerDeal:noThanks")
        })]
      })
    }

    function os(ss) {
      let {
        arm: ds,
        children: xs
      } = ss;
      return (0, fs.useEffect)((() => {
        (0, vs.H)(!0)
      }), []), (0, vs.T)(ds, "popup"), xs
    }

    function ms(ss) {
      let ds = null;
      const xs = {
        current: 1 / 0
      };
      let fs = () => {};
      us.NotificationProvider.showCustomPopup({
        body: Bs => (fs = Bs, (0, as.jsx)(os, {
          arm: ss.arm,
          children: (0, as.jsx)(ls, {
            shownView: ss,
            close: ss => {
              ds ??= ss, Bs()
            },
            shownAt: xs
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, As.i)(xs.current, performance.now()) || fs()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((xs => {
        (0, vs.H)(!1), !1 !== ds && "notificationTornDown" !== xs && (0, vs.D)("new_player_deal.close", (0, As.d)(ss.arm, "popup"))
      }))
    }
    const Is = 2500,
      Qs = 6e4;
    const ks = 500,
      Ps = 6e4;

    function ns(ss) {
      const ds = Date.now() + Ps;
      return new Promise((xs => {
        const fs = () => {
          ss() ? (0, bs.f)() || us.NotificationProvider.hasPopup() || (0, Ss.j)() || (0, vs.t)() || null !== ws.c.get("openEverythingMenuName") ? Date.now() > ds ? xs(!1) : setTimeout(fs, ks) : xs(!0) : xs(!1)
        };
        fs()
      }))
    }
    const Ms = "newPlayerDealPointerDeferred_";
    let ts = !1,
      hs = null;

    function Ds(ss, ds) {
      var xs;
      return (null === (xs = hs) || void 0 === xs ? void 0 : xs.accountId) === ds && hs.shownCount === ss.shownCount
    }

    function sj(ss, ds, xs) {
      return !!Ds(ds, xs) && (hs = null, (0, vs.y)(xs), ms(ss), !0)
    }
    async function jj(ss, ds, xs, fs) {
      if (ts) return !1;
      let Bs;
      ts = !0;
      try {
        Bs = await async function(ss) {
          const {
            newPlayerDeal: ds,
            counted: xs
          } = await (0, ps.postJsonWithMetricsCookiesAndJsonResponse)(`${Os.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: ss
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: ds,
            counted: !0 === xs
          }
        }(ds.shownCount)
      } catch (Gs) {
        return console.error("New player deal: counting a showing of its popup failed", Gs), !1
      } finally {
        ts = !1
      }
      return (0, vs.K)(xs, Bs.newPlayerDeal), Bs.counted && null !== Bs.newPlayerDeal && (hs = {
        accountId: fs,
        shownCount: Bs.newPlayerDeal.shownCount
      }, "landingPage" === ws.c.get("gameState") && sj(ss, Bs.newPlayerDeal, fs)), !0
    }
    let dj = null;

    function xj(ss, ds, xs, Bs, Gs) {
      var Ys;
      const {
        gameState: Xs
      } = (0, ws.o)(["gameState"]), Ks = "landingPage" === Xs, {
        pointing: Ls
      } = (0, Rs.g)(), Vs = (0, fs.useRef)(Ls);
      Vs.current = Ls;
      const Fs = (0, fs.useRef)(ss);
      Fs.current = ss;
      const Os = (0, fs.useRef)(ds);
      Os.current = ds;
      const ps = (0, fs.useRef)(xs);
      ps.current = xs;
      const [us, Ss] = (0, fs.useState)(null), bs = (0, fs.useRef)(0), Ws = (0, fs.useRef)(0), cs = (0, fs.useRef)(!1), Hs = (0, fs.useCallback)((ss => {
        "open" === function(ss) {
          const ds = ss ? (0, es.getVisitSessionId)() : (0, es.peekVisitSessionId)(),
            xs = null !== ds && ds === dj ? "return" : "open";
          return dj = ds, xs
        }(ss) && (cs.current = !0), bs.current++, Ss({
          seq: bs.current,
          kind: cs.current ? "open" : "return"
        })
      }), []);
      (0, fs.useEffect)((() => {
        if (!Ks) return void Ss(null);
        Hs(!0);
        const ss = () => {
          "visible" === document.visibilityState && Hs(!0)
        };
        return document.addEventListener("visibilitychange", ss), () => {
          document.removeEventListener("visibilitychange", ss)
        }
      }), [Ks, Hs]);
      const vs = null !== (Ys = null === ss || void 0 === ss ? void 0 : ss.endsAt) && void 0 !== Ys ? Ys : null;
      (0, fs.useEffect)((() => {
        if (!Ks || null === vs) return;
        const ss = rs(vs) - Date.now();
        if (ss <= 0 || ss > is.e) return;
        const ds = setTimeout((() => {
          Hs(!1)
        }), ss);
        return () => {
          clearTimeout(ds)
        }
      }), [Ks, vs, Hs]);
      const Us = null !== ss && null !== Bs && null === Gs;
      (0, fs.useEffect)((() => {
        if (null === us || !Us || Ws.current >= us.seq) return;
        const ss = () => bs.current === us.seq && "landingPage" === ws.c.get("gameState"),
          ds = setTimeout((() => {
            const ds = Fs.current,
              xs = Os.current;
            if (null === ds || null === xs || !ss()) return;
            Ws.current = us.seq;
            const fs = Date.now(),
              Gs = Ds(xs, Bs);
            if (!(Gs || qs(xs, {
                arrival: us.kind,
                now: fs,
                endsAt: ds.endsAt,
                playedOnDevice: gs.i.getItem(Ns.ec) > 0
              }))) return void(cs.current = !1);
            const Ys = Es(xs, fs, ds.endsAt);
            ns(ss).then((async ss => {
              const ds = Fs.current;
              ss && null !== ds && Os.current === xs && (!Vs.current || Ys || function(ss, ds) {
                return gs.i.getItem(Ms + ss) === ds
              }(Bs, xs.shownCount) ? Gs ? sj(ds, xs, Bs) && (cs.current = !1) : await jj(ds, xs, ps.current, Bs) && (cs.current = !1) : function(ss, ds) {
                gs.i.setItem(Ms + ss, ds)
              }(Bs, xs.shownCount))
            }))
          }), Is);
        return () => {
          clearTimeout(ds)
        }
      }), [us, Us, Bs])
    }

    function fj() {
      const {
        userContext: ss
      } = (0, cs.d)(), ds = (0, Ls.usePurchasesAllowed)(), [xs, Gs] = (0, fs.useState)(Us.k);
      (0, fs.useEffect)((() => (Gs((0, Us.k)()), (0, Us.o)(Gs))), []);
      const Ys = (0, vs.c)(ss);
      ! function(ss, ds, xs) {
        const [Gs, Ys] = (0, fs.useState)(0);
        (0, fs.useEffect)((() => {
          if (!ds || null === ss) return;
          if (null !== xs) return void(0, vs.E)(ss, (0, Us.c)());
          if (null !== (0, vs.i)(ss)) return;
          let fs, Gs = !1;
          return (0, Fs.getBillingClient)().getOfferings(Bs).then((ds => {
            let {
              offering: xs
            } = ds;
            (0, vs.E)(ss, null === xs ? [] : xs.packages.filter(Vs.isPricedPackage))
          }), (ss => {
            console.error("New player deal: loading its prices failed", ss), Gs || (fs = setTimeout((() => {
              Ys((ss => ss + 1))
            }), Qs))
          })), () => {
            Gs = !0, clearTimeout(fs)
          }
        }), [ss, ds, xs, Gs])
      }(Ys, null !== (0, vs.j)(ss) && (ds || null !== xs), xs);
      const Xs = (0, vs.Q)();
      return xj(Xs, (0, vs.j)(ss), ss, Ys, xs),
        function() {
          const {
            userContext: ss
          } = (0, cs.d)(), {
            gameState: ds
          } = (0, ws.o)(["gameState"]);
          (0, fs.useEffect)((() => {
            if ("landingPage" !== ds || !ss.isLoggedIn()) return;
            const xs = (0, vs.e)(ss),
              fs = (0, Ws.C)((ss => xs.includes(ss.item)));
            null !== fs && ((0, Ks.reportAnalyticsClick)({
              id: "store.login_resume",
              value: fs.item
            }), (0, Ws.q)({
              mode: "self",
              source: "loginResume",
              highlight: fs.item
            }))
          }), [ss, ds])
        }(),
        function(ss, ds, xs) {
          const Bs = (0, fs.useRef)(null);
          (0, fs.useEffect)((() => {
            if (null === xs || null === ss || null === ds || Bs.current === xs) return;
            Bs.current = xs;
            const fs = ss.packs[0].pack;
            switch (xs.show) {
              case "popup":
                (0, vs.y)(ds), ms(ss);
                break;
              case "store":
                (0, Ws.q)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, Ws.q)({
                  mode: "self",
                  source: "loginResume",
                  highlight: fs.packageId
                });
                break;
              case "bought":
                (0, Ws.q)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, vs.u)(ds), (0, zs.d)(fs.gems);
                break;
              case "gift":
                (0, Ws.q)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, Hs.g)()
            }
          }), [xs, ss, ds])
        }(Xs, Ys, xs), null
    }
  },
  36762: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ls,
      g: () => Fs
    });
    xs(36765);
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(1418),
      Xs = xs(1774),
      rs = xs(4072),
      Es = xs(1676),
      qs = xs(3808),
      Ns = xs(4824),
      Ks = xs(3441),
      ws = xs(1518);

    function Ls(ss) {
      let {
        endsAt: ds,
        className: xs,
        children: fs
      } = ss;
      return (0, ws.jsxs)("span", {
        className: Gs()("NewPlayerDealClock", xs),
        children: [(0, ws.jsx)(Es.e, {
          name: "hourglass"
        }), (0, ws.jsx)(rs.h, {
          toTime: ds
        }), fs]
      })
    }

    function Vs(ss) {
      let {
        offered: ds,
        needsLogin: xs,
        busy: fs,
        highlight: Bs,
        lit: rs,
        onBuy: Es
      } = ss;
      const {
        t: Ls
      } = (0, Ys.I)(), {
        pack: Vs
      } = ds, Fs = (0, Ns.f)(ds.package);
      return (0, ws.jsxs)("div", {
        className: Gs()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: Bs
        }),
        children: [(0, ws.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [rs && (0, ws.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, ws.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, ws.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, ws.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, ws.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, ws.jsx)("img", {
            src: Ks.c[ds.tier],
            alt: "",
            draggable: !1
          }), (0, ws.jsx)("span", {
            className: "NewPlayerDealTag",
            children: Ls("newPlayerDeal:tag")
          })]
        }), (0, ws.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, ws.jsx)(qs.c, {
            className: "NewPlayerDealPackAmount",
            amount: Vs.gems
          }), (0, ws.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: Ls("newPlayerDeal:split", {
              usual: Vs.usualGems.toLocaleString(),
              bonus: (Vs.gems - Vs.usualGems).toLocaleString()
            })
          })]
        }), (0, ws.jsx)(Xs.l, {
          className: "NewPlayerDealBuy",
          loading: fs,
          onClick: Es,
          ariaLabel: Ls("newPlayerDeal:buyLabel", {
            amount: Vs.gems.toLocaleString(),
            price: Fs
          }),
          children: Ls(xs ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: Fs
          })
        })]
      })
    }

    function Fs(ss) {
      let {
        view: ds,
        needsLogin: xs,
        busy: Bs,
        highlight: Xs,
        lit: rs = !1,
        limitBelow: Es = !0,
        onBuy: qs
      } = ss;
      const {
        t: Ns
      } = (0, Ys.I)();
      return (0, ws.jsxs)("div", {
        className: Gs()("NewPlayerDealPacks", ds.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [ds.packs.map(((ss, ds) => (0, ws.jsxs)(fs.Fragment, {
          children: [ds > 0 && (0, ws.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, ws.jsx)("i", {})
          }), (0, ws.jsx)(Vs, {
            offered: ss,
            needsLogin: xs,
            busy: Bs,
            highlight: Xs === ss.pack.packageId,
            lit: rs,
            onBuy: () => {
              qs(ss)
            }
          })]
        }, ss.pack.packageId))), Es && (0, ws.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, ws.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: Ns("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  36769: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => es,
      e: () => Ss
    });
    xs(36765);
    var fs = xs(4813),
      Bs = xs(1807),
      Gs = xs(4801),
      Ys = xs(4775),
      Xs = xs(4291),
      rs = xs(4304),
      Es = xs(1418),
      qs = xs(1636),
      Ns = xs(1331),
      Ks = xs(1774),
      ws = xs(1676),
      Ls = xs(3808),
      Vs = xs(4095),
      Fs = xs(4044),
      is = xs(4050),
      Os = xs(4059),
      ps = xs(1518);
    const us = new Xs.d(rs.getBillingClient, rs.addPurchaseRecordListener);

    function gs(ss, ds) {
      null !== ss && (0, Fs.p)(ss) || ((0, Bs.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${ds.pack.packageId}`
      }), null !== ss && (0, Fs.u)(ss), es(ds.pack.gems))
    }

    function es(ss) {
      qs.NotificationProvider.showCustomPopup({
        body: ds => (0, ps.jsx)(Rs, {
          gems: ss,
          close: ds
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function Rs(ss) {
      let {
        gems: ds,
        close: xs
      } = ss;
      const {
        t: fs
      } = (0, Es.I)();
      return (0, ps.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, ps.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, ps.jsx)(ws.e, {
            name: "circle-check"
          }), (0, ps.jsx)(Ls.c, {
            amount: ds
          }), (0, ps.jsx)("span", {
            children: fs("newPlayerDeal:added")
          })]
        }), (0, ps.jsx)(Ks.l, {
          className: "NewPlayerDealAddedOk",
          onClick: xs,
          children: fs("general:ok")
        })]
      })
    }

    function Ss(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: xs
      } = (0, Ns.d)(), Bs = (ss, xs) => {
        ds(), (0, Gs.c)(ss, xs, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: Xs,
        notice: Es,
        buy: qs
      } = (0, Ys.e)(Bs), Ks = (0, rs.usePageBillingEligible)(xs), ws = (0, is.k)(), Ls = null === ws ? !Ks : ws.guest && !xs.isLoggedIn();
      return {
        purchaseUnderWay: Xs,
        notice: Es,
        needsLogin: Ls,
        buyPack: function(ds, Gs) {
          (0, Fs.D)("new_player_deal.buy", (0, Os.d)(ds.arm, ss, Gs.pack.packageId)), null === ws ? qs(function(ss) {
            return {
              sku: ss.pack.packageId,
              tier: ss.tier,
              amount: ss.pack.gems,
              bonusPercent: 0,
              package: ss.package
            }
          }(Gs), null, "newPlayerDeal", {
            followPending: !1
          }).then((ss => {
            ! function(ss, ds, xs) {
              const Bs = (0, Fs.c)(ds);
              switch (ss.kind) {
                case "completed":
                  gs(Bs, xs);
                  break;
                case "pending":
                case "blocked":
                  us.followForPage(ss.intentId, (() => {
                    Vs.premiumCurrencyWalletStore.refresh(), gs(Bs, xs)
                  }));
                  break;
                case "unknownPackage":
                  (0, Fs.K)(ds, null);
                  break;
                case "failed":
                  ss.errorKey === fs.d.newPlayerDealUnavailable && (0, Fs.K)(ds, null)
              }
            }(ss, xs, Gs)
          })) : Ls ? Bs(Gs.pack.packageId, null) : gs((0, Fs.c)(xs), Gs)
        }
      }
    }
  },
  36765: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);