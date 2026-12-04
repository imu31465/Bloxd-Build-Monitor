export const id = 249;
export const ids = [249];
export const modules = {
  39228: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => aM
    });
    var Ps = qs(60);
    const as = "newPlayerDeal",
      Ys = 36e5,
      bs = [4, 12, 20, 20, 30];
    const gs = 12 * Ys;

    function vs(ss) {
      return ss - gs
    }

    function Fs(ss, Ms, qs) {
      const Ps = vs(qs);
      return Ms >= Ps && Ms < qs && (null === ss.lastShownAt || ss.lastShownAt < Ps)
    }

    function zs(ss, Ms) {
      const {
        arrival: qs,
        now: Ps,
        endsAt: as,
        playedOnDevice: gs
      } = Ms;
      return !(Ps >= as || !gs) && (!(!Fs(ss, Ps, as) && 0 !== ss.shownCount && null !== ss.lastShownAt) || "open" === qs && Ps - ss.lastShownAt >= (vs = ss.shownCount, bs[Math.min(Math.max(vs, 1), bs.length) - 1] * Ys));
      var vs
    }
    var Xs = qs(436),
      ds = qs(1814),
      os = qs(25),
      Bs = qs(2461),
      Os = qs(4735),
      is = qs(4276),
      Ds = qs(2399),
      ts = qs(1480),
      Gs = qs(1377);
    var Zs = qs(1666),
      Us = qs(36),
      Qs = qs(1072),
      Ws = qs(3997),
      Es = qs(1673),
      cs = qs(4e3),
      Ss = qs(3404),
      ps = qs(1368),
      Hs = qs(5627),
      Ks = qs(4037),
      ns = qs(4046),
      Is = qs(1467),
      ks = qs(1785),
      xs = qs(4794),
      Ls = qs(36516),
      Ts = qs(4049),
      ls = qs(36528),
      As = qs(1552);

    function fs(ss) {
      let {
        shownView: Ms,
        close: qs,
        shownAt: as
      } = ss;
      const {
        t: Ys
      } = (0, Is.H)(), bs = (0, Ks.O)(), {
        purchaseUnderWay: gs,
        notice: vs,
        needsLogin: Fs,
        buyPack: zs
      } = (0, ls.f)("popup", (() => {
        qs(!1)
      })), Xs = null === bs;
      (0, Ps.useEffect)((() => {
        Xs && qs(!1)
      }), [Xs, qs]);
      const ds = null !== bs && void 0 !== bs ? bs : Ms;
      (0, Ps.useLayoutEffect)((() => {
        as.current = performance.now()
      }), [as]);
      const os = ss => {
        (0, Ts.j)(as.current, performance.now()) || ss()
      };
      return (0, As.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, As.jsx)("div", {
          className: "NewPlayerDealPopupTitle",
          children: Ys("newPlayerDeal:title")
        }), (0, As.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: Ys("newPlayerDeal:samePrice")
        }), (0, As.jsx)(Ls.e, {
          className: "NewPlayerDealClockBig",
          endsAt: ds.endsAt,
          children: (0, As.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: Ys("newPlayerDeal:limit")
          })
        }), (0, As.jsx)(Ls.f, {
          view: ds,
          needsLogin: Fs,
          busy: gs,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: ss => {
            os((() => {
              zs(ds, ss)
            }))
          }
        }), (0, As.jsx)(xs.f, {
          notice: vs,
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, As.jsx)(ks.d, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            os((() => {
              qs(!0)
            }))
          },
          children: Ys("newPlayerDeal:noThanks")
        })]
      })
    }

    function Rs(ss) {
      let {
        arm: Ms,
        children: qs
      } = ss;
      return (0, Ps.useEffect)((() => {
        (0, Ks.I)(!0)
      }), []), (0, Ks.P)(Ms, "popup"), qs
    }

    function ys(ss) {
      let Ms = null;
      const qs = {
        current: 1 / 0
      };
      let Ps = () => {};
      Zs.NotificationProvider.showCustomPopup({
        body: as => (Ps = as, (0, As.jsx)(Rs, {
          arm: ss.arm,
          children: (0, As.jsx)(fs, {
            shownView: ss,
            close: ss => {
              Ms ??= ss, as()
            },
            shownAt: qs
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, Ts.j)(qs.current, performance.now()) || Ps()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((qs => {
        (0, Ks.I)(!1), !1 !== Ms && "notificationTornDown" !== qs && (0, Ks.D)("new_player_deal.close", (0, Ts.d)(ss.arm, "popup"))
      }))
    }
    const Cs = 2500,
      es = 6e4;
    const hs = 500,
      Ns = 6e4;

    function us(ss) {
      const Ms = Date.now() + Ns;
      return new Promise((qs => {
        const Ps = () => {
          ss() ? (0, cs.h)() || Zs.NotificationProvider.hasPopup() || (0, Es.l)() || (0, Ks.s)() || null !== os.d.get("openEverythingMenuName") ? Date.now() > Ms ? qs(!1) : setTimeout(Ps, hs) : qs(!0) : qs(!1)
        };
        Ps()
      }))
    }
    const Vs = "newPlayerDealPointerDeferred_";
    let ws = !1,
      rs = null;

    function ms(ss, Ms) {
      var qs;
      return (null === (qs = rs) || void 0 === qs ? void 0 : qs.accountId) === Ms && rs.shownCount === ss.shownCount
    }

    function sM(ss, Ms, qs) {
      return !!ms(Ms, qs) && (rs = null, (0, Ks.x)(qs), ys(ss), !0)
    }
    async function MM(ss, Ms, qs, Ps) {
      if (ws) return !1;
      let as;
      ws = !0;
      try {
        as = await async function(ss) {
          const {
            newPlayerDeal: Ms,
            counted: qs
          } = await (0, Gs.postJsonWithMetricsCookiesAndJsonResponse)(`${ts.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: ss
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: Ms,
            counted: !0 === qs
          }
        }(Ms.shownCount)
      } catch (Ys) {
        return console.error("New player deal: counting a showing of its popup failed", Ys), !1
      } finally {
        ws = !1
      }
      return (0, Ks.L)(qs, as.newPlayerDeal), as.counted && null !== as.newPlayerDeal && (rs = {
        accountId: Ps,
        shownCount: as.newPlayerDeal.shownCount
      }, "landingPage" === os.d.get("gameState") && sM(ss, as.newPlayerDeal, Ps)), !0
    }
    let qM = null;

    function PM(ss, Ms, qs, as, Ys) {
      var bs;
      const {
        gameState: gs
      } = (0, os.p)(["gameState"]), ds = "landingPage" === gs, {
        pointing: Bs
      } = (0, Ws.h)(), Os = (0, Ps.useRef)(Bs);
      Os.current = Bs;
      const is = (0, Ps.useRef)(ss);
      is.current = ss;
      const ts = (0, Ps.useRef)(Ms);
      ts.current = Ms;
      const Gs = (0, Ps.useRef)(qs);
      Gs.current = qs;
      const [Zs, Es] = (0, Ps.useState)(null), cs = (0, Ps.useRef)(0), Ss = (0, Ps.useRef)(0), ps = (0, Ps.useRef)(!1), Hs = (0, Ps.useCallback)((ss => {
        "open" === function(ss) {
          const Ms = ss ? (0, Qs.getVisitSessionId)() : (0, Qs.peekVisitSessionId)(),
            qs = null !== Ms && Ms === qM ? "return" : "open";
          return qM = Ms, qs
        }(ss) && (ps.current = !0), cs.current++, Es({
          seq: cs.current,
          kind: ps.current ? "open" : "return"
        })
      }), []);
      (0, Ps.useEffect)((() => {
        if (!ds) return void Es(null);
        Hs(!0);
        const ss = () => {
          "visible" === document.visibilityState && Hs(!0)
        };
        return document.addEventListener("visibilitychange", ss), () => {
          document.removeEventListener("visibilitychange", ss)
        }
      }), [ds, Hs]);
      const Ks = null !== (bs = null === ss || void 0 === ss ? void 0 : ss.endsAt) && void 0 !== bs ? bs : null;
      (0, Ps.useEffect)((() => {
        if (!ds || null === Ks) return;
        const ss = vs(Ks) - Date.now();
        if (ss <= 0 || ss > Ds.b) return;
        const Ms = setTimeout((() => {
          Hs(!1)
        }), ss);
        return () => {
          clearTimeout(Ms)
        }
      }), [ds, Ks, Hs]);
      const ns = null !== ss && null !== as && null === Ys;
      (0, Ps.useEffect)((() => {
        if (null === Zs || !ns || Ss.current >= Zs.seq) return;
        const ss = () => cs.current === Zs.seq && "landingPage" === os.d.get("gameState"),
          Ms = setTimeout((() => {
            const Ms = is.current,
              qs = ts.current;
            if (null === Ms || null === qs || !ss()) return;
            Ss.current = Zs.seq;
            const Ps = Date.now(),
              Ys = ms(qs, as);
            if (!(Ys || zs(qs, {
                arrival: Zs.kind,
                now: Ps,
                endsAt: Ms.endsAt,
                playedOnDevice: Us.h.getItem(Xs.Sb) > 0
              }))) return void(ps.current = !1);
            const bs = Fs(qs, Ps, Ms.endsAt);
            us(ss).then((async ss => {
              const Ms = is.current;
              ss && null !== Ms && ts.current === qs && (!Os.current || bs || function(ss, Ms) {
                return Us.h.getItem(Vs + ss) === Ms
              }(as, qs.shownCount) ? Ys ? sM(Ms, qs, as) && (ps.current = !1) : await MM(Ms, qs, Gs.current, as) && (ps.current = !1) : function(ss, Ms) {
                Us.h.setItem(Vs + ss, Ms)
              }(as, qs.shownCount))
            }))
          }), Cs);
        return () => {
          clearTimeout(Ms)
        }
      }), [Zs, ns, as])
    }

    function aM() {
      const {
        userContext: ss
      } = (0, ps.b)(), Ms = (0, Bs.usePurchasesAllowed)(), [qs, Ys] = (0, Ps.useState)(ns.j);
      (0, Ps.useEffect)((() => (Ys((0, ns.j)()), (0, ns.l)(Ys))), []);
      const bs = (0, Ks.d)(ss);
      ! function(ss, Ms, qs) {
        const [Ys, bs] = (0, Ps.useState)(0);
        (0, Ps.useEffect)((() => {
          if (!Ms || null === ss) return;
          if (null !== qs) return void(0, Ks.H)(ss, (0, ns.g)());
          if (null !== (0, Ks.j)(ss)) return;
          let Ps, Ys = !1;
          return (0, is.getBillingClient)().getOfferings(as).then((Ms => {
            let {
              offering: qs
            } = Ms;
            (0, Ks.H)(ss, null === qs ? [] : qs.packages.filter(Os.isPricedPackage))
          }), (ss => {
            console.error("New player deal: loading its prices failed", ss), Ys || (Ps = setTimeout((() => {
              bs((ss => ss + 1))
            }), es))
          })), () => {
            Ys = !0, clearTimeout(Ps)
          }
        }), [ss, Ms, qs, Ys])
      }(bs, null !== (0, Ks.l)(ss) && (Ms || null !== qs), qs);
      const gs = (0, Ks.O)();
      return PM(gs, (0, Ks.l)(ss), ss, bs, qs),
        function() {
          const {
            userContext: ss
          } = (0, ps.b)(), {
            gameState: Ms
          } = (0, os.p)(["gameState"]);
          (0, Ps.useEffect)((() => {
            if ("landingPage" !== Ms || !ss.isLoggedIn()) return;
            const qs = (0, Ks.h)(ss),
              Ps = (0, Ss.A)((ss => qs.includes(ss.item)));
            null !== Ps && ((0, ds.reportAnalyticsClick)({
              id: "store.login_resume",
              value: Ps.item
            }), (0, Ss.p)({
              mode: "self",
              source: "loginResume",
              highlight: Ps.item
            }))
          }), [ss, Ms])
        }(),
        function(ss, Ms, qs) {
          const as = (0, Ps.useRef)(null);
          (0, Ps.useEffect)((() => {
            if (null === qs || null === ss || null === Ms || as.current === qs) return;
            as.current = qs;
            const Ps = ss.packs[0].pack;
            switch (qs.show) {
              case "popup":
                (0, Ks.x)(Ms), ys(ss);
                break;
              case "store":
                (0, Ss.p)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, Ss.p)({
                  mode: "self",
                  source: "loginResume",
                  highlight: Ps.packageId
                });
                break;
              case "bought":
                (0, Ss.p)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, Ks.v)(Ms), (0, ls.b)(Ps.gems);
                break;
              case "gift":
                (0, Ss.p)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, Hs.f)()
            }
          }), [qs, ss, Ms])
        }(gs, bs, qs), null
    }
  },
  36516: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Bs,
      f: () => is
    });
    qs(36520);
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(1467),
      gs = qs(1785),
      vs = qs(4056),
      Fs = qs(1713),
      zs = qs(3769),
      Xs = qs(4792),
      ds = qs(3408),
      os = qs(1552);

    function Bs(ss) {
      let {
        endsAt: Ms,
        className: qs,
        children: Ps
      } = ss;
      return (0, os.jsxs)("span", {
        className: Ys()("NewPlayerDealClock", qs),
        children: [(0, os.jsx)(Fs.c, {
          name: "hourglass"
        }), (0, os.jsx)(vs.h, {
          toTime: Ms
        }), Ps]
      })
    }

    function Os(ss) {
      let {
        offered: Ms,
        needsLogin: qs,
        busy: Ps,
        highlight: as,
        lit: vs,
        onBuy: Fs
      } = ss;
      const {
        t: Bs
      } = (0, bs.H)(), {
        pack: Os
      } = Ms, is = (0, Xs.f)(Ms.package);
      return (0, os.jsxs)("div", {
        className: Ys()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: as
        }),
        children: [(0, os.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [vs && (0, os.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, os.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, os.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, os.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, os.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, os.jsx)("img", {
            src: ds.e[Ms.tier],
            alt: "",
            draggable: !1
          }), (0, os.jsx)("span", {
            className: "NewPlayerDealTag",
            children: Bs("newPlayerDeal:tag")
          })]
        }), (0, os.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, os.jsx)(zs.e, {
            className: "NewPlayerDealPackAmount",
            amount: Os.gems
          }), (0, os.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: Bs("newPlayerDeal:split", {
              usual: Os.usualGems.toLocaleString(),
              bonus: (Os.gems - Os.usualGems).toLocaleString()
            })
          })]
        }), (0, os.jsx)(gs.j, {
          className: "NewPlayerDealBuy",
          loading: Ps,
          onClick: Fs,
          ariaLabel: Bs("newPlayerDeal:buyLabel", {
            amount: Os.gems.toLocaleString(),
            price: is
          }),
          children: Bs(qs ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: is
          })
        })]
      })
    }

    function is(ss) {
      let {
        view: Ms,
        needsLogin: qs,
        busy: as,
        highlight: gs,
        lit: vs = !1,
        limitBelow: Fs = !0,
        onBuy: zs
      } = ss;
      const {
        t: Xs
      } = (0, bs.H)();
      return (0, os.jsxs)("div", {
        className: Ys()("NewPlayerDealPacks", Ms.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [Ms.packs.map(((ss, Ms) => (0, os.jsxs)(Ps.Fragment, {
          children: [Ms > 0 && (0, os.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, os.jsx)("i", {})
          }), (0, os.jsx)(Os, {
            offered: ss,
            needsLogin: qs,
            busy: as,
            highlight: gs === ss.pack.packageId,
            lit: vs,
            onBuy: () => {
              zs(ss)
            }
          })]
        }, ss.pack.packageId))), Fs && (0, os.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, os.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: Xs("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  36528: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Qs,
      f: () => Es
    });
    qs(36520);
    var Ps = qs(4781),
      as = qs(1814),
      Ys = qs(4766),
      bs = qs(4741),
      gs = qs(4267),
      vs = qs(4276),
      Fs = qs(1467),
      zs = qs(1666),
      Xs = qs(1368),
      ds = qs(1785),
      os = qs(1713),
      Bs = qs(3769),
      Os = qs(4068),
      is = qs(4037),
      Ds = qs(4046),
      ts = qs(4049),
      Gs = qs(1552);
    const Zs = new gs.c(vs.getBillingClient, vs.addPurchaseRecordListener);

    function Us(ss, Ms) {
      null !== ss && (0, is.q)(ss) || ((0, as.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${Ms.pack.packageId}`
      }), null !== ss && (0, is.v)(ss), Qs(Ms.pack.gems))
    }

    function Qs(ss) {
      zs.NotificationProvider.showCustomPopup({
        body: Ms => (0, Gs.jsx)(Ws, {
          gems: ss,
          close: Ms
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function Ws(ss) {
      let {
        gems: Ms,
        close: qs
      } = ss;
      const {
        t: Ps
      } = (0, Fs.H)();
      return (0, Gs.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, Gs.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, Gs.jsx)(os.c, {
            name: "circle-check"
          }), (0, Gs.jsx)(Bs.e, {
            amount: Ms
          }), (0, Gs.jsx)("span", {
            children: Ps("newPlayerDeal:added")
          })]
        }), (0, Gs.jsx)(ds.j, {
          className: "NewPlayerDealAddedOk",
          onClick: qs,
          children: Ps("general:ok")
        })]
      })
    }

    function Es(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: qs
      } = (0, Xs.b)(), as = (ss, qs) => {
        Ms(), (0, Ys.c)(ss, qs, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: gs,
        notice: Fs,
        buy: zs
      } = (0, bs.c)(as), ds = (0, vs.usePageBillingEligible)(qs), os = (0, Ds.j)(), Bs = null === os ? !ds : os.guest && !qs.isLoggedIn();
      return {
        purchaseUnderWay: gs,
        notice: Fs,
        needsLogin: Bs,
        buyPack: function(Ms, Ys) {
          (0, is.D)("new_player_deal.buy", (0, ts.d)(Ms.arm, ss, Ys.pack.packageId)), null === os ? zs(function(ss) {
            return {
              sku: ss.pack.packageId,
              tier: ss.tier,
              amount: ss.pack.gems,
              bonusPercent: 0,
              package: ss.package
            }
          }(Ys), null, "newPlayerDeal", {
            followPending: !1
          }).then((ss => {
            ! function(ss, Ms, qs) {
              const as = (0, is.d)(Ms);
              switch (ss.kind) {
                case "completed":
                  Us(as, qs);
                  break;
                case "pending":
                case "blocked":
                  Zs.followForPage(ss.intentId, (() => {
                    Os.premiumCurrencyWalletStore.refresh(), Us(as, qs)
                  }));
                  break;
                case "unknownPackage":
                  (0, is.L)(Ms, null);
                  break;
                case "failed":
                  ss.errorKey === Ps.c.newPlayerDealUnavailable && (0, is.L)(Ms, null)
              }
            }(ss, qs, Ys)
          })) : Bs ? as(Ys.pack.packageId, null) : Us((0, is.d)(qs), Ys)
        }
      }
    }
  },
  36520: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);