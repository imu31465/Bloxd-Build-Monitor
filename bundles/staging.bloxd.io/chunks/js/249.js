export const id = 249;
export const ids = [249];
export const modules = {
  39366: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => oC
    });
    var ks = ts(49);
    const os = "newPlayerDeal",
      Es = 36e5,
      Ps = [4, 12, 20, 20, 30];
    const Os = 12 * Es;

    function zs(ss) {
      return ss - Os
    }

    function hs(ss, Cs, ts) {
      const ks = zs(ts);
      return Cs >= ks && Cs < ts && (null === ss.lastShownAt || ss.lastShownAt < ks)
    }

    function ps(ss, Cs) {
      const {
        arrival: ts,
        now: ks,
        endsAt: os,
        playedOnDevice: Os
      } = Cs;
      return !(ks >= os || !Os) && (!(!hs(ss, ks, os) && 0 !== ss.shownCount && null !== ss.lastShownAt) || "open" === ts && ks - ss.lastShownAt >= (zs = ss.shownCount, Ps[Math.min(Math.max(zs, 1), Ps.length) - 1] * Es));
      var zs
    }
    var xs = ts(392),
      Ds = ts(1803),
      qs = ts(12),
      fs = ts(2445),
      Hs = ts(4833),
      Ts = ts(4359),
      Ms = ts(2372),
      ws = ts(1438),
      Xs = ts(1350);
    var As = ts(1636),
      Ss = ts(21),
      us = ts(1016),
      ns = ts(4034),
      vs = ts(1645),
      ls = ts(4039),
      Vs = ts(3432),
      Gs = ts(1343),
      as = ts(5706),
      Fs = ts(4076),
      Bs = ts(4081),
      bs = ts(1428),
      cs = ts(1766),
      Ks = ts(4886),
      Rs = ts(36621),
      Ls = ts(4085),
      gs = ts(36627),
      Us = ts(1516);

    function ys(ss) {
      let {
        shownView: Cs,
        close: ts,
        shownAt: os
      } = ss;
      const {
        t: Es
      } = (0, bs.F)(), Ps = (0, Fs.F)(), {
        purchaseUnderWay: Os,
        notice: zs,
        needsLogin: hs,
        buyPack: ps
      } = (0, gs.d)("popup", (() => {
        ts(!1)
      })), xs = null === Ps;
      (0, ks.useEffect)((() => {
        xs && ts(!1)
      }), [xs, ts]);
      const Ds = null !== Ps && void 0 !== Ps ? Ps : Cs;
      (0, ks.useLayoutEffect)((() => {
        os.current = performance.now()
      }), [os]);
      const qs = ss => {
        (0, Ls.i)(os.current, performance.now()) || ss()
      };
      return (0, Us.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, Us.jsx)("div", {
          className: "NewPlayerDealPopupTitle",
          children: Es("newPlayerDeal:title")
        }), (0, Us.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: Es("newPlayerDeal:samePrice")
        }), (0, Us.jsx)(Rs.d, {
          className: "NewPlayerDealClockBig",
          endsAt: Ds.endsAt,
          children: (0, Us.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: Es("newPlayerDeal:limit")
          })
        }), (0, Us.jsx)(Rs.f, {
          view: Ds,
          needsLogin: hs,
          busy: Os,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: ss => {
            qs((() => {
              ps(Ds, ss)
            }))
          }
        }), (0, Us.jsx)(Ks.i, {
          notice: zs,
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, Us.jsx)(cs.d, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            qs((() => {
              ts(!0)
            }))
          },
          children: Es("newPlayerDeal:noThanks")
        })]
      })
    }

    function Ws(ss) {
      let {
        arm: Cs,
        children: ts
      } = ss;
      return (0, ks.useEffect)((() => {
        (0, Fs.z)(!0)
      }), []), (0, Fs.I)(Cs, "popup"), ts
    }

    function is(ss) {
      let Cs = null;
      const ts = {
        current: 1 / 0
      };
      let ks = () => {};
      As.NotificationProvider.showCustomPopup({
        body: os => (ks = os, (0, Us.jsx)(Ws, {
          arm: ss.arm,
          children: (0, Us.jsx)(ys, {
            shownView: ss,
            close: ss => {
              Cs ??= ss, os()
            },
            shownAt: ts
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, Ls.i)(ts.current, performance.now()) || ks()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((ts => {
        (0, Fs.z)(!1), !1 !== Cs && "notificationTornDown" !== ts && (0, Fs.u)("new_player_deal.close", (0, Ls.d)(ss.arm, "popup"))
      }))
    }
    const rs = 2500,
      Zs = 6e4;
    const Qs = 500,
      Is = 6e4;

    function Ys(ss) {
      const Cs = Date.now() + Is;
      return new Promise((ts => {
        const ks = () => {
          ss() ? (0, ls.h)() || As.NotificationProvider.hasPopup() || (0, vs.i)() || (0, Fs.o)() || null !== qs.c.get("openEverythingMenuName") ? Date.now() > Cs ? ts(!1) : setTimeout(ks, Qs) : ts(!0) : ts(!1)
        };
        ks()
      }))
    }
    const ds = "newPlayerDealPointerDeferred_";
    let es = !1,
      Ns = null;

    function ms(ss, Cs) {
      var ts;
      return (null === (ts = Ns) || void 0 === ts ? void 0 : ts.accountId) === Cs && Ns.shownCount === ss.shownCount
    }

    function sC(ss, Cs, ts) {
      return !!ms(Cs, ts) && (Ns = null, (0, Fs.q)(ts), is(ss), !0)
    }
    async function CC(ss, Cs, ts, ks) {
      if (es) return !1;
      let os;
      es = !0;
      try {
        os = await async function(ss) {
          const {
            newPlayerDeal: Cs,
            counted: ts
          } = await (0, Xs.postJsonWithMetricsCookiesAndJsonResponse)(`${ws.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: ss
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: Cs,
            counted: !0 === ts
          }
        }(Cs.shownCount)
      } catch (Es) {
        return console.error("New player deal: counting a showing of its popup failed", Es), !1
      } finally {
        es = !1
      }
      return (0, Fs.C)(ts, os.newPlayerDeal), os.counted && null !== os.newPlayerDeal && (Ns = {
        accountId: ks,
        shownCount: os.newPlayerDeal.shownCount
      }, "landingPage" === qs.c.get("gameState") && sC(ss, os.newPlayerDeal, ks)), !0
    }
    let tC = null;

    function kC(ss, Cs, ts, os, Es) {
      var Ps;
      const {
        gameState: Os
      } = (0, qs.j)(["gameState"]), Ds = "landingPage" === Os, {
        pointing: fs
      } = (0, ns.i)(), Hs = (0, ks.useRef)(fs);
      Hs.current = fs;
      const Ts = (0, ks.useRef)(ss);
      Ts.current = ss;
      const ws = (0, ks.useRef)(Cs);
      ws.current = Cs;
      const Xs = (0, ks.useRef)(ts);
      Xs.current = ts;
      const [As, vs] = (0, ks.useState)(null), ls = (0, ks.useRef)(0), Vs = (0, ks.useRef)(0), Gs = (0, ks.useRef)(!1), as = (0, ks.useCallback)((ss => {
        "open" === function(ss) {
          const Cs = ss ? (0, us.getVisitSessionId)() : (0, us.peekVisitSessionId)(),
            ts = null !== Cs && Cs === tC ? "return" : "open";
          return tC = Cs, ts
        }(ss) && (Gs.current = !0), ls.current++, vs({
          seq: ls.current,
          kind: Gs.current ? "open" : "return"
        })
      }), []);
      (0, ks.useEffect)((() => {
        if (!Ds) return void vs(null);
        as(!0);
        const ss = () => {
          "visible" === document.visibilityState && as(!0)
        };
        return document.addEventListener("visibilitychange", ss), () => {
          document.removeEventListener("visibilitychange", ss)
        }
      }), [Ds, as]);
      const Fs = null !== (Ps = null === ss || void 0 === ss ? void 0 : ss.endsAt) && void 0 !== Ps ? Ps : null;
      (0, ks.useEffect)((() => {
        if (!Ds || null === Fs) return;
        const ss = zs(Fs) - Date.now();
        if (ss <= 0 || ss > Ms.e) return;
        const Cs = setTimeout((() => {
          as(!1)
        }), ss);
        return () => {
          clearTimeout(Cs)
        }
      }), [Ds, Fs, as]);
      const Bs = null !== ss && null !== os && null === Es;
      (0, ks.useEffect)((() => {
        if (null === As || !Bs || Vs.current >= As.seq) return;
        const ss = () => ls.current === As.seq && "landingPage" === qs.c.get("gameState"),
          Cs = setTimeout((() => {
            const Cs = Ts.current,
              ts = ws.current;
            if (null === Cs || null === ts || !ss()) return;
            Vs.current = As.seq;
            const ks = Date.now(),
              Es = ms(ts, os);
            if (!(Es || ps(ts, {
                arrival: As.kind,
                now: ks,
                endsAt: Cs.endsAt,
                playedOnDevice: Ss.i.getItem(xs.Qb) > 0
              }))) return void(Gs.current = !1);
            const Ps = hs(ts, ks, Cs.endsAt);
            Ys(ss).then((async ss => {
              const Cs = Ts.current;
              ss && null !== Cs && ws.current === ts && (!Hs.current || Ps || function(ss, Cs) {
                return Ss.i.getItem(ds + ss) === Cs
              }(os, ts.shownCount) ? Es ? sC(Cs, ts, os) && (Gs.current = !1) : await CC(Cs, ts, Xs.current, os) && (Gs.current = !1) : function(ss, Cs) {
                Ss.i.setItem(ds + ss, Cs)
              }(os, ts.shownCount))
            }))
          }), rs);
        return () => {
          clearTimeout(Cs)
        }
      }), [As, Bs, os])
    }

    function oC() {
      const {
        userContext: ss
      } = (0, Gs.b)(), Cs = (0, fs.usePurchasesAllowed)(), [ts, Es] = (0, ks.useState)(Bs.j);
      (0, ks.useEffect)((() => (Es((0, Bs.j)()), (0, Bs.k)(Es))), []);
      const Ps = (0, Fs.d)(ss);
      ! function(ss, Cs, ts) {
        const [Es, Ps] = (0, ks.useState)(0);
        (0, ks.useEffect)((() => {
          if (!Cs || null === ss) return;
          if (null !== ts) return void(0, Fs.x)(ss, (0, Bs.c)());
          if (null !== (0, Fs.g)(ss)) return;
          let ks, Es = !1;
          return (0, Ts.getBillingClient)().getOfferings(os).then((Cs => {
            let {
              offering: ts
            } = Cs;
            (0, Fs.x)(ss, null === ts ? [] : ts.packages.filter(Hs.isPricedPackage))
          }), (ss => {
            console.error("New player deal: loading its prices failed", ss), Es || (ks = setTimeout((() => {
              Ps((ss => ss + 1))
            }), Zs))
          })), () => {
            Es = !0, clearTimeout(ks)
          }
        }), [ss, Cs, ts, Es])
      }(Ps, null !== (0, Fs.k)(ss) && (Cs || null !== ts), ts);
      const Os = (0, Fs.F)();
      return kC(Os, (0, Fs.k)(ss), ss, Ps, ts),
        function() {
          const {
            userContext: ss
          } = (0, Gs.b)(), {
            gameState: Cs
          } = (0, qs.j)(["gameState"]);
          (0, ks.useEffect)((() => {
            if ("landingPage" !== Cs || !ss.isLoggedIn()) return;
            const ts = (0, Fs.e)(ss),
              ks = (0, Vs.y)((ss => ts.includes(ss.item)));
            null !== ks && ((0, Ds.reportAnalyticsClick)({
              id: "store.login_resume",
              value: ks.item
            }), (0, Vs.m)({
              mode: "self",
              source: "loginResume",
              highlight: ks.item
            }))
          }), [ss, Cs])
        }(),
        function(ss, Cs, ts) {
          const os = (0, ks.useRef)(null);
          (0, ks.useEffect)((() => {
            if (null === ts || null === ss || null === Cs || os.current === ts) return;
            os.current = ts;
            const ks = ss.packs[0].pack;
            switch (ts.show) {
              case "popup":
                (0, Fs.q)(Cs), is(ss);
                break;
              case "store":
                (0, Vs.m)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, Vs.m)({
                  mode: "self",
                  source: "loginResume",
                  highlight: ks.packageId
                });
                break;
              case "bought":
                (0, Vs.m)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, Fs.p)(Cs), (0, gs.c)(ks.gems);
                break;
              case "gift":
                (0, Vs.m)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, as.i)()
            }
          }), [ts, ss, Cs])
        }(Os, Ps, ts), null
    }
  },
  36621: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => fs,
      f: () => Ts
    });
    ts(36624);
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(1428),
      Os = ts(1766),
      zs = ts(4093),
      hs = ts(1679),
      ps = ts(3790),
      xs = ts(4884),
      Ds = ts(3435),
      qs = ts(1516);

    function fs(ss) {
      let {
        endsAt: Cs,
        className: ts,
        children: ks
      } = ss;
      return (0, qs.jsxs)("span", {
        className: Es()("NewPlayerDealClock", ts),
        children: [(0, qs.jsx)(hs.c, {
          name: "hourglass"
        }), (0, qs.jsx)(zs.g, {
          toTime: Cs
        }), ks]
      })
    }

    function Hs(ss) {
      let {
        offered: Cs,
        needsLogin: ts,
        busy: ks,
        highlight: os,
        lit: zs,
        onBuy: hs
      } = ss;
      const {
        t: fs
      } = (0, Ps.F)(), {
        pack: Hs
      } = Cs, Ts = (0, xs.f)(Cs.package);
      return (0, qs.jsxs)("div", {
        className: Es()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: os
        }),
        children: [(0, qs.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [zs && (0, qs.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, qs.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, qs.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, qs.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, qs.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, qs.jsx)("img", {
            src: Ds.c[Cs.tier],
            alt: "",
            draggable: !1
          }), (0, qs.jsx)("span", {
            className: "NewPlayerDealTag",
            children: fs("newPlayerDeal:tag")
          })]
        }), (0, qs.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, qs.jsx)(ps.b, {
            className: "NewPlayerDealPackAmount",
            amount: Hs.gems
          }), (0, qs.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: fs("newPlayerDeal:split", {
              usual: Hs.usualGems.toLocaleString(),
              bonus: (Hs.gems - Hs.usualGems).toLocaleString()
            })
          })]
        }), (0, qs.jsx)(Os.h, {
          className: "NewPlayerDealBuy",
          loading: ks,
          onClick: hs,
          ariaLabel: fs("newPlayerDeal:buyLabel", {
            amount: Hs.gems.toLocaleString(),
            price: Ts
          }),
          children: fs(ts ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: Ts
          })
        })]
      })
    }

    function Ts(ss) {
      let {
        view: Cs,
        needsLogin: ts,
        busy: os,
        highlight: Os,
        lit: zs = !1,
        limitBelow: hs = !0,
        onBuy: ps
      } = ss;
      const {
        t: xs
      } = (0, Ps.F)();
      return (0, qs.jsxs)("div", {
        className: Es()("NewPlayerDealPacks", Cs.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [Cs.packs.map(((ss, Cs) => (0, qs.jsxs)(ks.Fragment, {
          children: [Cs > 0 && (0, qs.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, qs.jsx)("i", {})
          }), (0, qs.jsx)(Hs, {
            offered: ss,
            needsLogin: ts,
            busy: os,
            highlight: Os === ss.pack.packageId,
            lit: zs,
            onBuy: () => {
              ps(ss)
            }
          })]
        }, ss.pack.packageId))), hs && (0, qs.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, qs.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: xs("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  36627: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => us,
      d: () => vs
    });
    ts(36624);
    var ks = ts(4873),
      os = ts(1803),
      Es = ts(4862),
      Ps = ts(4839),
      Os = ts(4345),
      zs = ts(4359),
      hs = ts(1428),
      ps = ts(1636),
      xs = ts(1343),
      Ds = ts(1766),
      qs = ts(1679),
      fs = ts(3790),
      Hs = ts(4117),
      Ts = ts(4076),
      Ms = ts(4081),
      ws = ts(4085),
      Xs = ts(1516);
    const As = new Os.d(zs.getBillingClient, zs.addPurchaseRecordListener);

    function Ss(ss, Cs) {
      null !== ss && (0, Ts.m)(ss) || ((0, os.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${Cs.pack.packageId}`
      }), null !== ss && (0, Ts.p)(ss), us(Cs.pack.gems))
    }

    function us(ss) {
      ps.NotificationProvider.showCustomPopup({
        body: Cs => (0, Xs.jsx)(ns, {
          gems: ss,
          close: Cs
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function ns(ss) {
      let {
        gems: Cs,
        close: ts
      } = ss;
      const {
        t: ks
      } = (0, hs.F)();
      return (0, Xs.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, Xs.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, Xs.jsx)(qs.c, {
            name: "circle-check"
          }), (0, Xs.jsx)(fs.b, {
            amount: Cs
          }), (0, Xs.jsx)("span", {
            children: ks("newPlayerDeal:added")
          })]
        }), (0, Xs.jsx)(Ds.h, {
          className: "NewPlayerDealAddedOk",
          onClick: ts,
          children: ks("general:ok")
        })]
      })
    }

    function vs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: ts
      } = (0, xs.b)(), os = (ss, ts) => {
        Cs(), (0, Es.b)(ss, ts, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: Os,
        notice: hs,
        buy: ps
      } = (0, Ps.c)(os), Ds = (0, zs.usePageBillingEligible)(ts), qs = (0, Ms.j)(), fs = null === qs ? !Ds : qs.guest && !ts.isLoggedIn();
      return {
        purchaseUnderWay: Os,
        notice: hs,
        needsLogin: fs,
        buyPack: function(Cs, Es) {
          (0, Ts.u)("new_player_deal.buy", (0, ws.d)(Cs.arm, ss, Es.pack.packageId)), null === qs ? ps(function(ss) {
            return {
              sku: ss.pack.packageId,
              tier: ss.tier,
              amount: ss.pack.gems,
              bonusPercent: 0,
              package: ss.package
            }
          }(Es), null, "newPlayerDeal", {
            followPending: !1
          }).then((ss => {
            ! function(ss, Cs, ts) {
              const os = (0, Ts.d)(Cs);
              switch (ss.kind) {
                case "completed":
                  Ss(os, ts);
                  break;
                case "pending":
                case "blocked":
                  As.followForPage(ss.intentId, (() => {
                    Hs.premiumCurrencyWalletStore.refresh(), Ss(os, ts)
                  }));
                  break;
                case "unknownPackage":
                  (0, Ts.C)(Cs, null);
                  break;
                case "failed":
                  ss.errorKey === ks.e.newPlayerDealUnavailable && (0, Ts.C)(Cs, null)
              }
            }(ss, ts, Es)
          })) : fs ? os(Es.pack.packageId, null) : Ss((0, Ts.d)(ts), Es)
        }
      }
    }
  },
  36624: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);