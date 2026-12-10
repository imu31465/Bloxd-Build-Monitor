export const id = 258;
export const ids = [258];
export const modules = {
  40169: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => nw
    });
    var us = Gs(67);
    const ns = "newPlayerDeal",
      cs = 36e5,
      Es = [4, 12, 20, 20, 30];
    const Ks = 12 * cs;

    function bs(ss) {
      return ss - Ks
    }

    function os(ss, ws, Gs) {
      const us = bs(Gs);
      return ws >= us && ws < Gs && (null === ss.lastShownAt || ss.lastShownAt < us)
    }

    function Zs(ss, ws) {
      const {
        arrival: Gs,
        now: us,
        endsAt: ns,
        playedOnDevice: Ks
      } = ws;
      return !(us >= ns || !Ks) && (!(!os(ss, us, ns) && 0 !== ss.shownCount && null !== ss.lastShownAt) || "open" === Gs && us - ss.lastShownAt >= (bs = ss.shownCount, Es[Math.min(Math.max(bs, 1), Es.length) - 1] * cs));
      var bs
    }
    var Us = Gs(405),
      Ps = Gs(1781),
      xs = Gs(22),
      qs = Gs(2399),
      ks = Gs(4315),
      Qs = Gs(4318),
      Ms = Gs(2331),
      ls = Gs(1396),
      Cs = Gs(1315);
    var ms = Gs(1618),
      gs = Gs(41),
      rs = Gs(1005),
      Ds = Gs(4131),
      ys = Gs(1622),
      Fs = Gs(4139),
      zs = Gs(2847),
      Os = Gs(1311),
      Is = Gs(6066),
      es = Gs(4191),
      Bs = Gs(4198),
      Hs = Gs(1389),
      Ts = Gs(1733),
      hs = Gs(4532),
      Ss = Gs(37416),
      ts = Gs(4204),
      Rs = Gs(37431),
      Ws = Gs(1481);

    function Vs(ss) {
      let {
        shownView: ws,
        close: Gs,
        shownAt: ns
      } = ss;
      const {
        t: cs
      } = (0, Hs.B)(), Es = (0, es.V)(), {
        purchaseUnderWay: Ks,
        notice: bs,
        needsLogin: os,
        buyPack: Zs
      } = (0, Rs.e)("popup", (() => {
        Gs(!1)
      })), Us = null === Es;
      (0, us.useEffect)((() => {
        Us && Gs(!1)
      }), [Us, Gs]);
      const Ps = null !== Es && void 0 !== Es ? Es : ws;
      (0, us.useLayoutEffect)((() => {
        ns.current = performance.now()
      }), [ns]);
      const xs = ss => {
        (0, ts.j)(ns.current, performance.now()) || ss()
      };
      return (0, Ws.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, Ws.jsx)("div", {
          className: "NewPlayerDealPopupTitle",
          children: cs("newPlayerDeal:title")
        }), (0, Ws.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: cs("newPlayerDeal:samePrice")
        }), (0, Ws.jsx)(Ss.e, {
          className: "NewPlayerDealClockBig",
          endsAt: Ps.endsAt,
          children: (0, Ws.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: cs("newPlayerDeal:limit")
          })
        }), (0, Ws.jsx)(Ss.h, {
          view: Ps,
          needsLogin: os,
          busy: Ks,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: ss => {
            xs((() => {
              Zs(Ps, ss)
            }))
          }
        }), (0, Ws.jsx)(hs.f, {
          notice: bs,
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, Ws.jsx)(Ts.k, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            xs((() => {
              Gs(!0)
            }))
          },
          children: cs("newPlayerDeal:noThanks")
        })]
      })
    }

    function Ls(ss) {
      let {
        arm: ws,
        children: Gs
      } = ss;
      return (0, us.useEffect)((() => {
        (0, es.K)(!0)
      }), []), (0, es.X)(ws, "popup"), Gs
    }

    function ps(ss) {
      let ws = null;
      const Gs = {
        current: 1 / 0
      };
      let us = () => {};
      ms.NotificationProvider.showCustomPopup({
        body: ns => (us = ns, (0, Ws.jsx)(Ls, {
          arm: ss.arm,
          children: (0, Ws.jsx)(Vs, {
            shownView: ss,
            close: ss => {
              ws ??= ss, ns()
            },
            shownAt: Gs
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, ts.j)(Gs.current, performance.now()) || us()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((Gs => {
        (0, es.K)(!1), !1 !== ws && "notificationTornDown" !== Gs && (0, es.F)("new_player_deal.close", (0, ts.c)(ss.arm, "popup"))
      }))
    }
    const vs = 2500,
      Ys = 6e4;
    const as = 500,
      fs = 6e4;

    function Ns(ss) {
      const ws = Date.now() + fs;
      return new Promise((Gs => {
        const us = () => {
          ss() ? (0, Fs.f)() || ms.NotificationProvider.hasPopup() || (0, ys.i)() || (0, es.u)() || null !== xs.e.get("openEverythingMenuName") ? Date.now() > ws ? Gs(!1) : setTimeout(us, as) : Gs(!0) : Gs(!1)
        };
        us()
      }))
    }
    const Xs = "newPlayerDealPointerDeferred_";
    let As = !1,
      ds = null;

    function is(ss, ws) {
      var Gs;
      return (null === (Gs = ds) || void 0 === Gs ? void 0 : Gs.accountId) === ws && ds.shownCount === ss.shownCount
    }

    function sw(ss, ws, Gs) {
      return !!is(ws, Gs) && (ds = null, (0, es.B)(Gs), ps(ss), !0)
    }
    async function ww(ss, ws, Gs, us) {
      if (As) return !1;
      let ns;
      As = !0;
      try {
        ns = await async function(ss) {
          const {
            newPlayerDeal: ws,
            counted: Gs
          } = await (0, Cs.postJsonWithMetricsCookiesAndJsonResponse)(`${ls.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: ss
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: ws,
            counted: !0 === Gs
          }
        }(ws.shownCount)
      } catch (cs) {
        return console.error("New player deal: counting a showing of its popup failed", cs), !1
      } finally {
        As = !1
      }
      return (0, es.O)(Gs, ns.newPlayerDeal), ns.counted && null !== ns.newPlayerDeal && (ds = {
        accountId: us,
        shownCount: ns.newPlayerDeal.shownCount
      }, "landingPage" === xs.e.get("gameState") && sw(ss, ns.newPlayerDeal, us)), !0
    }
    let Gw = null;

    function uw(ss, ws, Gs, ns, cs) {
      var Es;
      const {
        gameState: Ks
      } = (0, xs.t)(["gameState"]), Ps = "landingPage" === Ks, {
        pointing: qs
      } = (0, Ds.f)(), ks = (0, us.useRef)(qs);
      ks.current = qs;
      const Qs = (0, us.useRef)(ss);
      Qs.current = ss;
      const ls = (0, us.useRef)(ws);
      ls.current = ws;
      const Cs = (0, us.useRef)(Gs);
      Cs.current = Gs;
      const [ms, ys] = (0, us.useState)(null), Fs = (0, us.useRef)(0), zs = (0, us.useRef)(0), Os = (0, us.useRef)(!1), Is = (0, us.useCallback)((ss => {
        "open" === function(ss) {
          const ws = ss ? (0, rs.getVisitSessionId)() : (0, rs.peekVisitSessionId)(),
            Gs = null !== ws && ws === Gw ? "return" : "open";
          return Gw = ws, Gs
        }(ss) && (Os.current = !0), Fs.current++, ys({
          seq: Fs.current,
          kind: Os.current ? "open" : "return"
        })
      }), []);
      (0, us.useEffect)((() => {
        if (!Ps) return void ys(null);
        Is(!0);
        const ss = () => {
          "visible" === document.visibilityState && Is(!0)
        };
        return document.addEventListener("visibilitychange", ss), () => {
          document.removeEventListener("visibilitychange", ss)
        }
      }), [Ps, Is]);
      const es = null !== (Es = null === ss || void 0 === ss ? void 0 : ss.endsAt) && void 0 !== Es ? Es : null;
      (0, us.useEffect)((() => {
        if (!Ps || null === es) return;
        const ss = bs(es) - Date.now();
        if (ss <= 0 || ss > Ms.c) return;
        const ws = setTimeout((() => {
          Is(!1)
        }), ss);
        return () => {
          clearTimeout(ws)
        }
      }), [Ps, es, Is]);
      const Bs = null !== ss && null !== ns && null === cs;
      (0, us.useEffect)((() => {
        if (null === ms || !Bs || zs.current >= ms.seq) return;
        const ss = () => Fs.current === ms.seq && "landingPage" === xs.e.get("gameState"),
          ws = setTimeout((() => {
            const ws = Qs.current,
              Gs = ls.current;
            if (null === ws || null === Gs || !ss()) return;
            zs.current = ms.seq;
            const us = Date.now(),
              cs = is(Gs, ns);
            if (!(cs || Zs(Gs, {
                arrival: ms.kind,
                now: us,
                endsAt: ws.endsAt,
                playedOnDevice: gs.f.getItem(Us.Hb) > 0
              }))) return void(Os.current = !1);
            const Es = os(Gs, us, ws.endsAt);
            Ns(ss).then((async ss => {
              const ws = Qs.current;
              ss && null !== ws && ls.current === Gs && (!ks.current || Es || function(ss, ws) {
                return gs.f.getItem(Xs + ss) === ws
              }(ns, Gs.shownCount) ? cs ? sw(ws, Gs, ns) && (Os.current = !1) : await ww(ws, Gs, Cs.current, ns) && (Os.current = !1) : function(ss, ws) {
                gs.f.setItem(Xs + ss, ws)
              }(ns, Gs.shownCount))
            }))
          }), vs);
        return () => {
          clearTimeout(ws)
        }
      }), [ms, Bs, ns])
    }

    function nw() {
      const {
        userContext: ss
      } = (0, Os.d)(), ws = (0, qs.usePurchasesAllowed)(), [Gs, cs] = (0, us.useState)(Bs.j);
      (0, us.useEffect)((() => (cs((0, Bs.j)()), (0, Bs.k)(cs))), []);
      const Es = (0, es.c)(ss);
      ! function(ss, ws, Gs) {
        const [cs, Es] = (0, us.useState)(0);
        (0, us.useEffect)((() => {
          if (!ws || null === ss) return;
          if (null !== Gs) return void(0, es.J)(ss, (0, Bs.e)());
          if (null !== (0, es.h)(ss)) return;
          let us, cs = !1;
          return (0, Qs.getBillingClient)().getOfferings(ns).then((ws => {
            let {
              offering: Gs
            } = ws;
            (0, es.J)(ss, null === Gs ? [] : Gs.packages.filter(ks.isPricedPackage))
          }), (ss => {
            console.error("New player deal: loading its prices failed", ss), cs || (us = setTimeout((() => {
              Es((ss => ss + 1))
            }), Ys))
          })), () => {
            cs = !0, clearTimeout(us)
          }
        }), [ss, ws, Gs, cs])
      }(Es, null !== (0, es.l)(ss) && (ws || null !== Gs), Gs);
      const Ks = (0, es.V)();
      return uw(Ks, (0, es.l)(ss), ss, Es, Gs),
        function() {
          const {
            userContext: ss
          } = (0, Os.d)(), {
            gameState: ws
          } = (0, xs.t)(["gameState"]);
          (0, us.useEffect)((() => {
            if ("landingPage" !== ws || !ss.isLoggedIn()) return;
            const Gs = (0, es.d)(ss),
              us = (0, zs.z)((ss => Gs.includes(ss.item)));
            null !== us && ((0, Ps.reportAnalyticsClick)({
              id: "store.login_resume",
              value: us.item
            }), (0, zs.n)({
              mode: "self",
              source: "loginResume",
              highlight: us.item
            }))
          }), [ss, ws])
        }(),
        function(ss, ws, Gs) {
          const ns = (0, us.useRef)(null);
          (0, us.useEffect)((() => {
            if (null === Gs || null === ss || null === ws || ns.current === Gs) return;
            ns.current = Gs;
            const us = ss.packs[0].pack;
            switch (Gs.show) {
              case "popup":
                (0, es.B)(ws), ps(ss);
                break;
              case "store":
                (0, zs.n)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, zs.n)({
                  mode: "self",
                  source: "loginResume",
                  highlight: us.packageId
                });
                break;
              case "bought":
                (0, zs.n)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, es.y)(ws), (0, Rs.b)(us.gems);
                break;
              case "gift":
                (0, zs.n)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, Is.h)()
            }
          }), [Gs, ss, ws])
        }(Ks, Es, Gs), null
    }
  },
  37416: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => qs,
      h: () => Qs
    });
    Gs(37422);
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(1389),
      Ks = Gs(1733),
      bs = Gs(4216),
      os = Gs(1656),
      Zs = Gs(3850),
      Us = Gs(4513),
      Ps = Gs(2850),
      xs = Gs(1481);

    function qs(ss) {
      let {
        endsAt: ws,
        className: Gs,
        children: us
      } = ss;
      return (0, xs.jsxs)("span", {
        className: cs()("NewPlayerDealClock", Gs),
        children: [(0, xs.jsx)(os.e, {
          name: "hourglass"
        }), (0, xs.jsx)(bs.f, {
          toTime: ws
        }), us]
      })
    }

    function ks(ss) {
      let {
        offered: ws,
        needsLogin: Gs,
        busy: us,
        highlight: ns,
        lit: bs,
        onBuy: os
      } = ss;
      const {
        t: qs
      } = (0, Es.B)(), {
        pack: ks
      } = ws, Qs = (0, Us.d)(ws.package);
      return (0, xs.jsxs)("div", {
        className: cs()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: ns
        }),
        children: [(0, xs.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [bs && (0, xs.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, xs.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, xs.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, xs.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, xs.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, xs.jsx)("img", {
            src: Ps.c[ws.tier],
            alt: "",
            draggable: !1
          }), (0, xs.jsx)("span", {
            className: "NewPlayerDealTag",
            children: qs("newPlayerDeal:tag")
          })]
        }), (0, xs.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, xs.jsx)(Zs.d, {
            className: "NewPlayerDealPackAmount",
            amount: ks.gems
          }), (0, xs.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: qs("newPlayerDeal:split", {
              usual: ks.usualGems.toLocaleString(),
              bonus: (ks.gems - ks.usualGems).toLocaleString()
            })
          })]
        }), (0, xs.jsx)(Ks.q, {
          className: "NewPlayerDealBuy",
          loading: us,
          onClick: os,
          ariaLabel: qs("newPlayerDeal:buyLabel", {
            amount: ks.gems.toLocaleString(),
            price: Qs
          }),
          children: qs(Gs ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: Qs
          })
        })]
      })
    }

    function Qs(ss) {
      let {
        view: ws,
        needsLogin: Gs,
        busy: ns,
        highlight: Ks,
        lit: bs = !1,
        limitBelow: os = !0,
        onBuy: Zs
      } = ss;
      const {
        t: Us
      } = (0, Es.B)();
      return (0, xs.jsxs)("div", {
        className: cs()("NewPlayerDealPacks", ws.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [ws.packs.map(((ss, ws) => (0, xs.jsxs)(us.Fragment, {
          children: [ws > 0 && (0, xs.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, xs.jsx)("i", {})
          }), (0, xs.jsx)(ks, {
            offered: ss,
            needsLogin: Gs,
            busy: ns,
            highlight: Ks === ss.pack.packageId,
            lit: bs,
            onBuy: () => {
              Zs(ss)
            }
          })]
        }, ss.pack.packageId))), os && (0, xs.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, xs.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: Us("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  37431: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => rs,
      e: () => ys
    });
    Gs(37422);
    var us = Gs(4306),
      ns = Gs(1781),
      cs = Gs(4295),
      Es = Gs(4335),
      Ks = Gs(4364),
      bs = Gs(4318),
      os = Gs(1389),
      Zs = Gs(1618),
      Us = Gs(1311),
      Ps = Gs(1733),
      xs = Gs(1656),
      qs = Gs(3850),
      ks = Gs(4230),
      Qs = Gs(4191),
      Ms = Gs(4198),
      ls = Gs(4204),
      Cs = Gs(1481);
    const ms = new Ks.c(bs.getBillingClient, bs.addPurchaseRecordListener);

    function gs(ss, ws) {
      null !== ss && (0, Qs.q)(ss) || ((0, ns.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${ws.pack.packageId}`
      }), null !== ss && (0, Qs.y)(ss), rs(ws.pack.gems))
    }

    function rs(ss) {
      Zs.NotificationProvider.showCustomPopup({
        body: ws => (0, Cs.jsx)(Ds, {
          gems: ss,
          close: ws
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function Ds(ss) {
      let {
        gems: ws,
        close: Gs
      } = ss;
      const {
        t: us
      } = (0, os.B)();
      return (0, Cs.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, Cs.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, Cs.jsx)(xs.e, {
            name: "circle-check"
          }), (0, Cs.jsx)(qs.d, {
            amount: ws
          }), (0, Cs.jsx)("span", {
            children: us("newPlayerDeal:added")
          })]
        }), (0, Cs.jsx)(Ps.q, {
          className: "NewPlayerDealAddedOk",
          onClick: Gs,
          children: us("general:ok")
        })]
      })
    }

    function ys(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: Gs
      } = (0, Us.d)(), ns = (ss, Gs) => {
        ws(), (0, cs.c)(ss, Gs, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: Ks,
        notice: os,
        buy: Zs
      } = (0, Es.d)(ns), Ps = (0, bs.usePageBillingEligible)(Gs), xs = (0, Ms.j)(), qs = null === xs ? !Ps : xs.guest && !Gs.isLoggedIn();
      return {
        purchaseUnderWay: Ks,
        notice: os,
        needsLogin: qs,
        buyPack: function(ws, cs) {
          (0, Qs.F)("new_player_deal.buy", (0, ls.c)(ws.arm, ss, cs.pack.packageId)), null === xs ? Zs(function(ss) {
            return {
              sku: ss.pack.packageId,
              tier: ss.tier,
              amount: ss.pack.gems,
              bonusPercent: 0,
              package: ss.package
            }
          }(cs), null, "newPlayerDeal", {
            followPending: !1
          }).then((ss => {
            ! function(ss, ws, Gs) {
              const ns = (0, Qs.c)(ws);
              switch (ss.kind) {
                case "completed":
                  gs(ns, Gs);
                  break;
                case "pending":
                case "blocked":
                  ms.followForPage(ss.intentId, (() => {
                    ks.premiumCurrencyWalletStore.refresh(), gs(ns, Gs)
                  }));
                  break;
                case "unknownPackage":
                  (0, Qs.O)(ws, null);
                  break;
                case "failed":
                  ss.errorKey === us.c.newPlayerDealUnavailable && (0, Qs.O)(ws, null)
              }
            }(ss, Gs, cs)
          })) : qs ? ns(cs.pack.packageId, null) : gs((0, Qs.c)(Gs), cs)
        }
      }
    }
  },
  37422: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);