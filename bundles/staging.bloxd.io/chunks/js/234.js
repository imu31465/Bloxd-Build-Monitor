export const id = 234;
export const ids = [234];
export const modules = {
  38417: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => wQ
    });
    var Ts = fs(53);
    const ws = "newPlayerDeal",
      Ds = 36e5,
      Ks = [4, 12, 20, 20, 30];
    const ls = 12 * Ds;

    function Fs(ss) {
      return ss - ls
    }

    function vs(ss, Qs, fs) {
      const Ts = Fs(fs);
      return Qs >= Ts && Qs < fs && (null === ss.lastShownAt || ss.lastShownAt < Ts)
    }

    function Us(ss, Qs) {
      const {
        arrival: fs,
        now: Ts,
        endsAt: ws,
        playedOnDevice: ls
      } = Qs;
      return !(Ts >= ws || !ls) && (!(!vs(ss, Ts, ws) && 0 !== ss.shownCount && null !== ss.lastShownAt) || "open" === fs && Ts - ss.lastShownAt >= (Fs = ss.shownCount, Ks[Math.min(Math.max(Fs, 1), Ks.length) - 1] * Ds));
      var Fs
    }
    var Hs = fs(340),
      as = fs(1636),
      Bs = fs(20),
      Os = fs(3089),
      As = fs(4315),
      Ms = fs(4321),
      ys = fs(2163),
      es = fs(1272),
      ns = fs(1192);
    var Ns = fs(1521),
      cs = fs(34),
      Gs = fs(701),
      Cs = fs(3703),
      ks = fs(1524),
      hs = fs(3708),
      Zs = fs(3211),
      Ls = fs(1183),
      ds = fs(3749),
      ts = fs(3751),
      rs = fs(4359),
      us = fs(1260),
      Is = fs(1602),
      ps = fs(4390),
      xs = fs(35808),
      qs = fs(3754),
      ms = fs(35813),
      is = fs(1357);

    function Vs(ss) {
      let {
        shownView: Qs,
        close: fs
      } = ss;
      const {
        t: ws
      } = (0, us.D)(), Ds = (0, ds.M)(), {
        purchaseUnderWay: Ks,
        notice: ls,
        needsLogin: Fs,
        buyPack: vs
      } = (0, ms.e)("popup", ((ss, Qs) => {
        fs(!1), (0, rs.d)(ss, Qs)
      })), Us = null === Ds;
      (0, Ts.useEffect)((() => {
        Us && fs(!1)
      }), [Us, fs]);
      const Hs = null !== Ds && void 0 !== Ds ? Ds : Qs;
      return (0, is.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, is.jsx)("div", {
          className: "NewPlayerDealPopupTitle",
          children: ws("newPlayerDeal:title")
        }), (0, is.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: ws("newPlayerDeal:samePrice")
        }), (0, is.jsx)(xs.e, {
          className: "NewPlayerDealClockBig",
          endsAt: Hs.endsAt
        }), (0, is.jsx)(xs.h, {
          view: Hs,
          needsLogin: Fs,
          busy: Ks,
          highlight: null,
          onBuy: ss => {
            vs(Hs, ss)
          }
        }), (0, is.jsx)(ps.j, {
          notice: ls,
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, is.jsx)(ps.d, {
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, is.jsx)(Is.J, {
          className: "NewPlayerDealNoThanks",
          onClick: () => {
            fs(!0)
          },
          children: ws("newPlayerDeal:noThanks")
        })]
      })
    }

    function Es(ss) {
      let {
        arm: Qs,
        children: fs
      } = ss;
      return (0, Ts.useEffect)((() => {
        (0, ds.H)(!0)
      }), []), (0, ds.P)(Qs, "popup"), fs
    }

    function zs(ss) {
      let Qs = null;
      Ns.NotificationProvider.showCustomPopup({
        body: fs => (0, is.jsx)(Es, {
          arm: ss.arm,
          children: (0, is.jsx)(Vs, {
            shownView: ss,
            close: ss => {
              Qs ??= ss, fs()
            }
          })
        }),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((fs => {
        (0, ds.H)(!1), !1 !== Qs && "notificationTornDown" !== fs && (0, ds.D)("new_player_deal.close", (0, qs.c)(ss.arm, "popup"))
      }))
    }
    const Ys = 2500,
      gs = 6e4;
    const bs = 500,
      Ws = 6e4;

    function Xs(ss) {
      const Qs = Date.now() + Ws;
      return new Promise((fs => {
        const Ts = () => {
          ss() ? (0, hs.f)() || Ns.NotificationProvider.hasPopup() || (0, ks.k)() || (0, ds.r)() || null !== Bs.d.get("openEverythingMenuName") ? Date.now() > Qs ? fs(!1) : setTimeout(Ts, bs) : fs(!0) : fs(!1)
        };
        Ts()
      }))
    }
    const Rs = "newPlayerDealPointerDeferred_";
    let Ps = !1,
      os = null;

    function Ss(ss, Qs) {
      var fs;
      return (null === (fs = os) || void 0 === fs ? void 0 : fs.accountId) === Qs && os.shownCount === ss.shownCount
    }

    function sQ(ss, Qs, fs) {
      return !!Ss(Qs, fs) && (os = null, (0, ds.w)(fs), zs(ss), !0)
    }
    async function QQ(ss, Qs, fs, Ts) {
      if (Ps) return !1;
      let ws;
      Ps = !0;
      try {
        ws = await async function(ss) {
          const {
            newPlayerDeal: Qs,
            counted: fs
          } = await (0, ns.postJsonWithMetricsCookiesAndJsonResponse)(`${es.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: ss
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: Qs,
            counted: !0 === fs
          }
        }(Qs.shownCount)
      } catch (Ds) {
        return console.error("New player deal: counting a showing of its popup failed", Ds), !1
      } finally {
        Ps = !1
      }
      return (0, ds.I)(fs, ws.newPlayerDeal), ws.counted && null !== ws.newPlayerDeal && (os = {
        accountId: Ts,
        shownCount: ws.newPlayerDeal.shownCount
      }, "landingPage" === Bs.d.get("gameState") && sQ(ss, ws.newPlayerDeal, Ts)), !0
    }
    let fQ = null;

    function TQ(ss, Qs, fs, ws, Ds) {
      var Ks;
      const {
        gameState: ls
      } = (0, Bs.o)(["gameState"]), as = "landingPage" === ls, {
        pointing: Os
      } = (0, Cs.e)(), As = (0, Ts.useRef)(Os);
      As.current = Os;
      const Ms = (0, Ts.useRef)(ss);
      Ms.current = ss;
      const es = (0, Ts.useRef)(Qs);
      es.current = Qs;
      const ns = (0, Ts.useRef)(fs);
      ns.current = fs;
      const [Ns, ks] = (0, Ts.useState)(null), hs = (0, Ts.useRef)(0), Zs = (0, Ts.useRef)(0), Ls = (0, Ts.useRef)(!1), ds = (0, Ts.useCallback)((ss => {
        "open" === function(ss) {
          const Qs = ss ? (0, Gs.getVisitSessionId)() : (0, Gs.peekVisitSessionId)(),
            fs = null !== Qs && Qs === fQ ? "return" : "open";
          return fQ = Qs, fs
        }(ss) && (Ls.current = !0), hs.current++, ks({
          seq: hs.current,
          kind: Ls.current ? "open" : "return"
        })
      }), []);
      (0, Ts.useEffect)((() => {
        if (!as) return void ks(null);
        ds(!0);
        const ss = () => {
          "visible" === document.visibilityState && ds(!0)
        };
        return document.addEventListener("visibilitychange", ss), () => {
          document.removeEventListener("visibilitychange", ss)
        }
      }), [as, ds]);
      const ts = null !== (Ks = null === ss || void 0 === ss ? void 0 : ss.endsAt) && void 0 !== Ks ? Ks : null;
      (0, Ts.useEffect)((() => {
        if (!as || null === ts) return;
        const ss = Fs(ts) - Date.now();
        if (ss <= 0 || ss > ys.c) return;
        const Qs = setTimeout((() => {
          ds(!1)
        }), ss);
        return () => {
          clearTimeout(Qs)
        }
      }), [as, ts, ds]);
      const rs = null !== ss && null !== ws && null === Ds;
      (0, Ts.useEffect)((() => {
        if (null === Ns || !rs || Zs.current >= Ns.seq) return;
        const ss = () => hs.current === Ns.seq && "landingPage" === Bs.d.get("gameState"),
          Qs = setTimeout((() => {
            const Qs = Ms.current,
              fs = es.current;
            if (null === Qs || null === fs || !ss()) return;
            Zs.current = Ns.seq;
            const Ts = Date.now(),
              Ds = Ss(fs, ws);
            if (!(Ds || Us(fs, {
                arrival: Ns.kind,
                now: Ts,
                endsAt: Qs.endsAt,
                playedOnDevice: cs.k.getItem(Hs.Yb) > 0
              }))) return void(Ls.current = !1);
            const Ks = vs(fs, Ts, Qs.endsAt);
            Xs(ss).then((async ss => {
              const Qs = Ms.current;
              ss && null !== Qs && es.current === fs && (!As.current || Ks || function(ss, Qs) {
                return cs.k.getItem(Rs + ss) === Qs
              }(ws, fs.shownCount) ? Ds ? sQ(Qs, fs, ws) && (Ls.current = !1) : await QQ(Qs, fs, ns.current, ws) && (Ls.current = !1) : function(ss, Qs) {
                cs.k.setItem(Rs + ss, Qs)
              }(ws, fs.shownCount))
            }))
          }), Ys);
        return () => {
          clearTimeout(Qs)
        }
      }), [Ns, rs, ws])
    }

    function wQ() {
      const {
        userContext: ss
      } = (0, Ls.e)(), Qs = (0, Os.usePurchasesAllowed)(), [fs, Ds] = (0, Ts.useState)(ts.j);
      (0, Ts.useEffect)((() => (Ds((0, ts.j)()), (0, ts.k)(Ds))), []);
      const Ks = (0, ds.d)(ss);
      ! function(ss, Qs, fs) {
        const [Ds, Ks] = (0, Ts.useState)(0);
        (0, Ts.useEffect)((() => {
          if (!Qs || null === ss) return;
          if (null !== fs) return void(0, ds.F)(ss, (0, ts.g)());
          if (null !== (0, ds.h)(ss)) return;
          let Ts, Ds = !1;
          return (0, Ms.getBillingClient)().getOfferings(ws).then((Qs => {
            let {
              offering: fs
            } = Qs;
            (0, ds.F)(ss, null === fs ? [] : fs.packages.filter(As.isPricedPackage))
          }), (ss => {
            console.error("New player deal: loading its prices failed", ss), Ds || (Ts = setTimeout((() => {
              Ks((ss => ss + 1))
            }), gs))
          })), () => {
            Ds = !0, clearTimeout(Ts)
          }
        }), [ss, Qs, fs, Ds])
      }(Ks, null !== (0, ds.k)(ss) && (Qs || null !== fs), fs);
      const ls = (0, ds.M)();
      return TQ(ls, (0, ds.k)(ss), ss, Ks, fs),
        function() {
          const {
            userContext: ss
          } = (0, Ls.e)(), {
            gameState: Qs
          } = (0, Bs.o)(["gameState"]);
          (0, Ts.useEffect)((() => {
            if ("landingPage" !== Qs || !ss.isLoggedIn() && !(0, Os.guestsMayBuy)()) return;
            const fs = (0, ds.g)(ss),
              Ts = (0, Zs.q)((ss => fs.includes(ss.item)));
            null !== Ts && ((0, as.reportAnalyticsClick)({
              id: "store.login_resume",
              value: Ts.item
            }), (0, Zs.k)({
              mode: "self",
              source: "loginResume",
              highlight: Ts.item
            }))
          }), [ss, Qs])
        }(),
        function(ss, Qs, fs) {
          const ws = (0, Ts.useRef)(null);
          (0, Ts.useEffect)((() => {
            if (null === fs || null === ss || null === Qs || ws.current === fs) return;
            ws.current = fs;
            const Ts = ss.packs[0].pack;
            switch (fs.show) {
              case "popup":
                (0, ds.w)(Qs), zs(ss);
                break;
              case "store":
                (0, Zs.k)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, Zs.k)({
                  mode: "self",
                  source: "loginResume",
                  highlight: Ts.packageId
                });
                break;
              case "bought":
                (0, Zs.k)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, ds.t)(Qs), (0, ms.d)(Ts.gems);
                break;
              case "gift":
                (0, Zs.k)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                })
            }
          }), [fs, ss, Qs])
        }(ls, Ks, fs), null
    }
  },
  35808: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Os,
      h: () => Ms
    });
    fs(35810);
    var Ts = fs(53),
      ws = fs(1165),
      Ds = fs.n(ws),
      Ks = fs(1260),
      ls = fs(1602),
      Fs = fs(3763),
      vs = fs(1500),
      Us = fs(3458),
      Hs = fs(4377),
      as = fs(3115),
      Bs = fs(1357);

    function Os(ss) {
      let {
        endsAt: Qs,
        className: fs
      } = ss;
      return (0, Bs.jsxs)("span", {
        className: Ds()("NewPlayerDealClock", fs),
        children: [(0, Bs.jsx)(vs.e, {
          name: "hourglass"
        }), (0, Bs.jsx)(Fs.f, {
          toTime: Qs
        })]
      })
    }

    function As(ss) {
      let {
        offered: Qs,
        needsLogin: fs,
        busy: Ts,
        highlight: ws,
        onBuy: Fs
      } = ss;
      const {
        t: vs
      } = (0, Ks.D)(), {
        pack: Os
      } = Qs, As = (0, Hs.g)(Qs.package);
      return (0, Bs.jsxs)("div", {
        className: Ds()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: ws
        }),
        children: [(0, Bs.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [(0, Bs.jsx)("img", {
            src: as.c[Qs.tier],
            alt: "",
            draggable: !1
          }), (0, Bs.jsx)("span", {
            className: "NewPlayerDealTag",
            children: vs("newPlayerDeal:tag")
          })]
        }), (0, Bs.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, Bs.jsx)(Us.e, {
            className: "NewPlayerDealPackAmount",
            amount: Os.gems
          }), (0, Bs.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: vs("newPlayerDeal:split", {
              usual: Os.usualGems.toLocaleString(),
              bonus: (Os.gems - Os.usualGems).toLocaleString()
            })
          })]
        }), (0, Bs.jsx)(ls.o, {
          className: "NewPlayerDealBuy",
          loading: Ts,
          onClick: Fs,
          ariaLabel: vs("newPlayerDeal:buyLabel", {
            amount: Os.gems.toLocaleString(),
            price: As
          }),
          children: vs(fs ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: As
          })
        })]
      })
    }

    function Ms(ss) {
      let {
        view: Qs,
        needsLogin: fs,
        busy: ws,
        highlight: ls,
        onBuy: Fs
      } = ss;
      const {
        t: vs
      } = (0, Ks.D)();
      return (0, Bs.jsxs)("div", {
        className: Ds()("NewPlayerDealPacks", Qs.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [Qs.packs.map(((ss, Qs) => (0, Bs.jsxs)(Ts.Fragment, {
          children: [Qs > 0 && (0, Bs.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, Bs.jsx)("i", {})
          }), (0, Bs.jsx)(As, {
            offered: ss,
            needsLogin: fs,
            busy: ws,
            highlight: ls === ss.pack.packageId,
            onBuy: () => {
              Fs(ss)
            }
          })]
        }, ss.pack.packageId))), (0, Bs.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, Bs.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: vs("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  35813: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => hs,
      e: () => Ls
    });
    fs(35810);
    var Ts = fs(4373),
      ws = fs(1636),
      Ds = fs(3089),
      Ks = fs(4359),
      ls = fs(4337),
      Fs = fs(4364),
      vs = fs(4321),
      Us = fs(1260),
      Hs = fs(1521),
      as = fs(1183),
      Bs = fs(1602),
      Os = fs(1500),
      As = fs(3458),
      Ms = fs(3784),
      ys = fs(3749),
      es = fs(3751),
      ns = fs(3754),
      Ns = fs(1357);
    const cs = new Fs.e(vs.getBillingClient, vs.addPurchaseRecordListener);
    let Gs = !1;

    function Cs(ss, Qs) {
      null !== ss && (0, ys.o)(ss) || ((0, ws.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${Qs.pack.packageId}`
      }), null !== ss && (0, ys.t)(ss), hs(Qs.pack.gems))
    }

    function ks(ss, Qs, fs) {
      const ws = (0, ys.d)(Qs);
      switch (ss.kind) {
        case "completed":
          Cs(ws, fs);
          break;
        case "pending":
          Ds = ss.intentId, Ks = () => {
            Ms.i.refresh(), Cs(ws, fs)
          }, Gs || (Gs = !0, cs.listen()), cs.follow(Ds, Ks);
          break;
        case "unknownPackage":
          (0, ys.I)(Qs, null);
          break;
        case "failed":
          ss.errorKey === Ts.e.newPlayerDealUnavailable && (0, ys.I)(Qs, null)
      }
      var Ds, Ks
    }

    function hs(ss) {
      Hs.NotificationProvider.showCustomPopup({
        body: Qs => (0, Ns.jsx)(Zs, {
          gems: ss,
          close: Qs
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function Zs(ss) {
      let {
        gems: Qs,
        close: fs
      } = ss;
      const {
        t: Ts
      } = (0, Us.D)();
      return (0, Ns.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, Ns.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, Ns.jsx)(Os.e, {
            name: "circle-check"
          }), (0, Ns.jsx)(As.e, {
            amount: Qs
          }), (0, Ns.jsx)("span", {
            children: Ts("newPlayerDeal:added")
          })]
        }), (0, Ns.jsx)(Bs.o, {
          className: "NewPlayerDealAddedOk",
          onClick: fs,
          children: Ts("general:ok")
        })]
      })
    }

    function Ls(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ks.d;
      const {
        userContext: fs
      } = (0, as.e)(), {
        purchaseUnderWay: Ts,
        notice: ws,
        buy: Fs
      } = (0, ls.e)(Qs), vs = (0, es.j)(), Us = fs.mayBuy() || (0, Ds.guestsMayBuy)(), Hs = null === vs ? !Us : vs.guest && !fs.isLoggedIn();
      return {
        purchaseUnderWay: Ts,
        notice: ws,
        needsLogin: Hs,
        buyPack: function(Ts, ws) {
          (0, ys.D)("new_player_deal.buy", (0, ns.c)(Ts.arm, ss, ws.pack.packageId)), null === vs ? Fs(function(ss) {
            return {
              sku: ss.pack.packageId,
              tier: ss.tier,
              amount: ss.pack.gems,
              bonusPercent: 0,
              package: ss.package
            }
          }(ws), null, {
            followPending: !1
          }).then((ss => {
            ks(ss, fs, ws)
          })) : Hs ? Qs(ws.pack.packageId, null) : Cs((0, ys.d)(fs), ws)
        }
      }
    }
  },
  35810: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);