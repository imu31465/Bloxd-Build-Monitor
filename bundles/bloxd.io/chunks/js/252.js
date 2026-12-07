export const id = 252;
export const ids = [252];
export const modules = {
  39743: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => QL
    });
    var Yb = Qb(73);
    const Vb = "newPlayerDeal",
      Hb = 36e5,
      Sb = [4, 12, 20, 20, 30];
    const rb = 12 * Hb;

    function fb(bb) {
      return bb - rb
    }

    function mb(bb, Lb, Qb) {
      const Yb = fb(Qb);
      return Lb >= Yb && Lb < Qb && (null === bb.lastShownAt || bb.lastShownAt < Yb)
    }

    function Ab(bb, Lb) {
      const {
        arrival: Qb,
        now: Yb,
        endsAt: Vb,
        playedOnDevice: rb
      } = Lb;
      return !(Yb >= Vb || !rb) && (!(!mb(bb, Yb, Vb) && 0 !== bb.shownCount && null !== bb.lastShownAt) || "open" === Qb && Yb - bb.lastShownAt >= (fb = bb.shownCount, Sb[Math.min(Math.max(fb, 1), Sb.length) - 1] * Hb));
      var fb
    }
    var Fb = Qb(430),
      wb = Qb(1852),
      Xb = Qb(23),
      Gb = Qb(2508),
      Tb = Qb(4229),
      kb = Qb(4237),
      ib = Qb(2445),
      ab = Qb(1484),
      lb = Qb(1403);
    var Nb = Qb(1694),
      sb = Qb(40),
      xb = Qb(1066),
      zb = Qb(4033),
      Pb = Qb(1702),
      gb = Qb(4037),
      Jb = Qb(2823),
      eb = Qb(1400),
      Kb = Qb(5833),
      pb = Qb(4107),
      Mb = Qb(4111),
      ob = Qb(1477),
      jb = Qb(1811),
      Ib = Qb(4437),
      Eb = Qb(36911),
      Ob = Qb(4117),
      Bb = Qb(36929),
      hb = Qb(1569);

    function tb(bb) {
      let {
        shownView: Lb,
        close: Qb,
        shownAt: Vb
      } = bb;
      const {
        t: Hb
      } = (0, ob.F)(), Sb = (0, pb.O)(), {
        purchaseUnderWay: rb,
        notice: fb,
        needsLogin: mb,
        buyPack: Ab
      } = (0, Bb.g)("popup", (() => {
        Qb(!1)
      })), Fb = null === Sb;
      (0, Yb.useEffect)((() => {
        Fb && Qb(!1)
      }), [Fb, Qb]);
      const wb = null !== Sb && void 0 !== Sb ? Sb : Lb;
      (0, Yb.useLayoutEffect)((() => {
        Vb.current = performance.now()
      }), [Vb]);
      const Xb = bb => {
        (0, Ob.h)(Vb.current, performance.now()) || bb()
      };
      return (0, hb.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, hb.jsx)("div", {
          className: "NewPlayerDealPopupTitle",
          children: Hb("newPlayerDeal:title")
        }), (0, hb.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: Hb("newPlayerDeal:samePrice")
        }), (0, hb.jsx)(Eb.d, {
          className: "NewPlayerDealClockBig",
          endsAt: wb.endsAt,
          children: (0, hb.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: Hb("newPlayerDeal:limit")
          })
        }), (0, hb.jsx)(Eb.f, {
          view: wb,
          needsLogin: mb,
          busy: rb,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: bb => {
            Xb((() => {
              Ab(wb, bb)
            }))
          }
        }), (0, hb.jsx)(Ib.e, {
          notice: fb,
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, hb.jsx)(jb.f, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            Xb((() => {
              Qb(!0)
            }))
          },
          children: Hb("newPlayerDeal:noThanks")
        })]
      })
    }

    function Cb(bb) {
      let {
        arm: Lb,
        children: Qb
      } = bb;
      return (0, Yb.useEffect)((() => {
        (0, pb.F)(!0)
      }), []), (0, pb.R)(Lb, "popup"), Qb
    }

    function qb(bb) {
      let Lb = null;
      const Qb = {
        current: 1 / 0
      };
      let Yb = () => {};
      Nb.NotificationProvider.showCustomPopup({
        body: Vb => (Yb = Vb, (0, hb.jsx)(Cb, {
          arm: bb.arm,
          children: (0, hb.jsx)(tb, {
            shownView: bb,
            close: bb => {
              Lb ??= bb, Vb()
            },
            shownAt: Qb
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, Ob.h)(Qb.current, performance.now()) || Yb()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((Qb => {
        (0, pb.F)(!1), !1 !== Lb && "notificationTornDown" !== Qb && (0, pb.A)("new_player_deal.close", (0, Ob.d)(bb.arm, "popup"))
      }))
    }
    const ub = 2500,
      cb = 6e4;
    const yb = 500,
      Wb = 6e4;

    function Db(bb) {
      const Lb = Date.now() + Wb;
      return new Promise((Qb => {
        const Yb = () => {
          bb() ? (0, gb.g)() || Nb.NotificationProvider.hasPopup() || (0, Pb.k)() || (0, pb.t)() || null !== Xb.c.get("openEverythingMenuName") ? Date.now() > Lb ? Qb(!1) : setTimeout(Yb, yb) : Qb(!0) : Qb(!1)
        };
        Yb()
      }))
    }
    const Ub = "newPlayerDealPointerDeferred_";
    let Zb = !1,
      nb = null;

    function vb(bb, Lb) {
      var Qb;
      return (null === (Qb = nb) || void 0 === Qb ? void 0 : Qb.accountId) === Lb && nb.shownCount === bb.shownCount
    }

    function Rb(bb, Lb, Qb) {
      return !!vb(Lb, Qb) && (nb = null, (0, pb.y)(Qb), qb(bb), !0)
    }
    async function db(bb, Lb, Qb, Yb) {
      if (Zb) return !1;
      let Vb;
      Zb = !0;
      try {
        Vb = await async function(bb) {
          const {
            newPlayerDeal: Lb,
            counted: Qb
          } = await (0, lb.postJsonWithMetricsCookiesAndJsonResponse)(`${ab.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: bb
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: Lb,
            counted: !0 === Qb
          }
        }(Lb.shownCount)
      } catch (Hb) {
        return console.error("New player deal: counting a showing of its popup failed", Hb), !1
      } finally {
        Zb = !1
      }
      return (0, pb.H)(Qb, Vb.newPlayerDeal), Vb.counted && null !== Vb.newPlayerDeal && (nb = {
        accountId: Yb,
        shownCount: Vb.newPlayerDeal.shownCount
      }, "landingPage" === Xb.c.get("gameState") && Rb(bb, Vb.newPlayerDeal, Yb)), !0
    }
    let bL = null;

    function LL(bb, Lb, Qb, Vb, Hb) {
      var Sb;
      const {
        gameState: rb
      } = (0, Xb.m)(["gameState"]), wb = "landingPage" === rb, {
        pointing: Gb
      } = (0, zb.h)(), Tb = (0, Yb.useRef)(Gb);
      Tb.current = Gb;
      const kb = (0, Yb.useRef)(bb);
      kb.current = bb;
      const ab = (0, Yb.useRef)(Lb);
      ab.current = Lb;
      const lb = (0, Yb.useRef)(Qb);
      lb.current = Qb;
      const [Nb, Pb] = (0, Yb.useState)(null), gb = (0, Yb.useRef)(0), Jb = (0, Yb.useRef)(0), eb = (0, Yb.useRef)(!1), Kb = (0, Yb.useCallback)((bb => {
        "open" === function(bb) {
          const Lb = bb ? (0, xb.getVisitSessionId)() : (0, xb.peekVisitSessionId)(),
            Qb = null !== Lb && Lb === bL ? "return" : "open";
          return bL = Lb, Qb
        }(bb) && (eb.current = !0), gb.current++, Pb({
          seq: gb.current,
          kind: eb.current ? "open" : "return"
        })
      }), []);
      (0, Yb.useEffect)((() => {
        if (!wb) return void Pb(null);
        Kb(!0);
        const bb = () => {
          "visible" === document.visibilityState && Kb(!0)
        };
        return document.addEventListener("visibilitychange", bb), () => {
          document.removeEventListener("visibilitychange", bb)
        }
      }), [wb, Kb]);
      const pb = null !== (Sb = null === bb || void 0 === bb ? void 0 : bb.endsAt) && void 0 !== Sb ? Sb : null;
      (0, Yb.useEffect)((() => {
        if (!wb || null === pb) return;
        const bb = fb(pb) - Date.now();
        if (bb <= 0 || bb > ib.d) return;
        const Lb = setTimeout((() => {
          Kb(!1)
        }), bb);
        return () => {
          clearTimeout(Lb)
        }
      }), [wb, pb, Kb]);
      const Mb = null !== bb && null !== Vb && null === Hb;
      (0, Yb.useEffect)((() => {
        if (null === Nb || !Mb || Jb.current >= Nb.seq) return;
        const bb = () => gb.current === Nb.seq && "landingPage" === Xb.c.get("gameState"),
          Lb = setTimeout((() => {
            const Lb = kb.current,
              Qb = ab.current;
            if (null === Lb || null === Qb || !bb()) return;
            Jb.current = Nb.seq;
            const Yb = Date.now(),
              Hb = vb(Qb, Vb);
            if (!(Hb || Ab(Qb, {
                arrival: Nb.kind,
                now: Yb,
                endsAt: Lb.endsAt,
                playedOnDevice: sb.j.getItem(Fb.Ob) > 0
              }))) return void(eb.current = !1);
            const Sb = mb(Qb, Yb, Lb.endsAt);
            Db(bb).then((async bb => {
              const Lb = kb.current;
              bb && null !== Lb && ab.current === Qb && (!Tb.current || Sb || function(bb, Lb) {
                return sb.j.getItem(Ub + bb) === Lb
              }(Vb, Qb.shownCount) ? Hb ? Rb(Lb, Qb, Vb) && (eb.current = !1) : await db(Lb, Qb, lb.current, Vb) && (eb.current = !1) : function(bb, Lb) {
                sb.j.setItem(Ub + bb, Lb)
              }(Vb, Qb.shownCount))
            }))
          }), ub);
        return () => {
          clearTimeout(Lb)
        }
      }), [Nb, Mb, Vb])
    }

    function QL() {
      const {
        userContext: bb
      } = (0, eb.e)(), Lb = (0, Gb.usePurchasesAllowed)(), [Qb, Hb] = (0, Yb.useState)(Mb.k);
      (0, Yb.useEffect)((() => (Hb((0, Mb.k)()), (0, Mb.l)(Hb))), []);
      const Sb = (0, pb.d)(bb);
      ! function(bb, Lb, Qb) {
        const [Hb, Sb] = (0, Yb.useState)(0);
        (0, Yb.useEffect)((() => {
          if (!Lb || null === bb) return;
          if (null !== Qb) return void(0, pb.B)(bb, (0, Mb.f)());
          if (null !== (0, pb.j)(bb)) return;
          let Yb, Hb = !1;
          return (0, kb.getBillingClient)().getOfferings(Vb).then((Lb => {
            let {
              offering: Qb
            } = Lb;
            (0, pb.B)(bb, null === Qb ? [] : Qb.packages.filter(Tb.isPricedPackage))
          }), (bb => {
            console.error("New player deal: loading its prices failed", bb), Hb || (Yb = setTimeout((() => {
              Sb((bb => bb + 1))
            }), cb))
          })), () => {
            Hb = !0, clearTimeout(Yb)
          }
        }), [bb, Lb, Qb, Hb])
      }(Sb, null !== (0, pb.m)(bb) && (Lb || null !== Qb), Qb);
      const rb = (0, pb.O)();
      return LL(rb, (0, pb.m)(bb), bb, Sb, Qb),
        function() {
          const {
            userContext: bb
          } = (0, eb.e)(), {
            gameState: Lb
          } = (0, Xb.m)(["gameState"]);
          (0, Yb.useEffect)((() => {
            if ("landingPage" !== Lb || !bb.isLoggedIn()) return;
            const Qb = (0, pb.g)(bb),
              Yb = (0, Jb.D)((bb => Qb.includes(bb.item)));
            null !== Yb && ((0, wb.reportAnalyticsClick)({
              id: "store.login_resume",
              value: Yb.item
            }), (0, Jb.n)({
              mode: "self",
              source: "loginResume",
              highlight: Yb.item
            }))
          }), [bb, Lb])
        }(),
        function(bb, Lb, Qb) {
          const Vb = (0, Yb.useRef)(null);
          (0, Yb.useEffect)((() => {
            if (null === Qb || null === bb || null === Lb || Vb.current === Qb) return;
            Vb.current = Qb;
            const Yb = bb.packs[0].pack;
            switch (Qb.show) {
              case "popup":
                (0, pb.y)(Lb), qb(bb);
                break;
              case "store":
                (0, Jb.n)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, Jb.n)({
                  mode: "self",
                  source: "loginResume",
                  highlight: Yb.packageId
                });
                break;
              case "bought":
                (0, Jb.n)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, pb.w)(Lb), (0, Bb.c)(Yb.gems);
                break;
              case "gift":
                (0, Jb.n)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, Kb.h)()
            }
          }), [Qb, bb, Lb])
        }(rb, Sb, Qb), null
    }
  },
  36911: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Gb,
      f: () => kb
    });
    Qb(36920);
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(1477),
      rb = Qb(1811),
      fb = Qb(4123),
      mb = Qb(1729),
      Ab = Qb(3785),
      Fb = Qb(4427),
      wb = Qb(2828),
      Xb = Qb(1569);

    function Gb(bb) {
      let {
        endsAt: Lb,
        className: Qb,
        children: Yb
      } = bb;
      return (0, Xb.jsxs)("span", {
        className: Hb()("NewPlayerDealClock", Qb),
        children: [(0, Xb.jsx)(mb.b, {
          name: "hourglass"
        }), (0, Xb.jsx)(fb.e, {
          toTime: Lb
        }), Yb]
      })
    }

    function Tb(bb) {
      let {
        offered: Lb,
        needsLogin: Qb,
        busy: Yb,
        highlight: Vb,
        lit: fb,
        onBuy: mb
      } = bb;
      const {
        t: Gb
      } = (0, Sb.F)(), {
        pack: Tb
      } = Lb, kb = (0, Fb.f)(Lb.package);
      return (0, Xb.jsxs)("div", {
        className: Hb()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: Vb
        }),
        children: [(0, Xb.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [fb && (0, Xb.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, Xb.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, Xb.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Xb.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Xb.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, Xb.jsx)("img", {
            src: wb.e[Lb.tier],
            alt: "",
            draggable: !1
          }), (0, Xb.jsx)("span", {
            className: "NewPlayerDealTag",
            children: Gb("newPlayerDeal:tag")
          })]
        }), (0, Xb.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, Xb.jsx)(Ab.d, {
            className: "NewPlayerDealPackAmount",
            amount: Tb.gems
          }), (0, Xb.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: Gb("newPlayerDeal:split", {
              usual: Tb.usualGems.toLocaleString(),
              bonus: (Tb.gems - Tb.usualGems).toLocaleString()
            })
          })]
        }), (0, Xb.jsx)(rb.m, {
          className: "NewPlayerDealBuy",
          loading: Yb,
          onClick: mb,
          ariaLabel: Gb("newPlayerDeal:buyLabel", {
            amount: Tb.gems.toLocaleString(),
            price: kb
          }),
          children: Gb(Qb ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: kb
          })
        })]
      })
    }

    function kb(bb) {
      let {
        view: Lb,
        needsLogin: Qb,
        busy: Vb,
        highlight: rb,
        lit: fb = !1,
        limitBelow: mb = !0,
        onBuy: Ab
      } = bb;
      const {
        t: Fb
      } = (0, Sb.F)();
      return (0, Xb.jsxs)("div", {
        className: Hb()("NewPlayerDealPacks", Lb.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [Lb.packs.map(((bb, Lb) => (0, Xb.jsxs)(Yb.Fragment, {
          children: [Lb > 0 && (0, Xb.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, Xb.jsx)("i", {})
          }), (0, Xb.jsx)(Tb, {
            offered: bb,
            needsLogin: Qb,
            busy: Vb,
            highlight: rb === bb.pack.packageId,
            lit: fb,
            onBuy: () => {
              Ab(bb)
            }
          })]
        }, bb.pack.packageId))), mb && (0, Xb.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, Xb.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: Fb("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  36929: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => xb,
      g: () => Pb
    });
    Qb(36920);
    var Yb = Qb(4216),
      Vb = Qb(1852),
      Hb = Qb(4208),
      Sb = Qb(4255),
      rb = Qb(4280),
      fb = Qb(4237),
      mb = Qb(1477),
      Ab = Qb(1694),
      Fb = Qb(1400),
      wb = Qb(1811),
      Xb = Qb(1729),
      Gb = Qb(3785),
      Tb = Qb(4155),
      kb = Qb(4107),
      ib = Qb(4111),
      ab = Qb(4117),
      lb = Qb(1569);
    const Nb = new rb.e(fb.getBillingClient, fb.addPurchaseRecordListener);

    function sb(bb, Lb) {
      null !== bb && (0, kb.p)(bb) || ((0, Vb.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${Lb.pack.packageId}`
      }), null !== bb && (0, kb.w)(bb), xb(Lb.pack.gems))
    }

    function xb(bb) {
      Ab.NotificationProvider.showCustomPopup({
        body: Lb => (0, lb.jsx)(zb, {
          gems: bb,
          close: Lb
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function zb(bb) {
      let {
        gems: Lb,
        close: Qb
      } = bb;
      const {
        t: Yb
      } = (0, mb.F)();
      return (0, lb.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, lb.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, lb.jsx)(Xb.b, {
            name: "circle-check"
          }), (0, lb.jsx)(Gb.d, {
            amount: Lb
          }), (0, lb.jsx)("span", {
            children: Yb("newPlayerDeal:added")
          })]
        }), (0, lb.jsx)(wb.m, {
          className: "NewPlayerDealAddedOk",
          onClick: Qb,
          children: Yb("general:ok")
        })]
      })
    }

    function Pb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: Qb
      } = (0, Fb.e)(), Vb = (bb, Qb) => {
        Lb(), (0, Hb.b)(bb, Qb, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: rb,
        notice: mb,
        buy: Ab
      } = (0, Sb.b)(Vb), wb = (0, fb.usePageBillingEligible)(Qb), Xb = (0, ib.k)(), Gb = null === Xb ? !wb : Xb.guest && !Qb.isLoggedIn();
      return {
        purchaseUnderWay: rb,
        notice: mb,
        needsLogin: Gb,
        buyPack: function(Lb, Hb) {
          (0, kb.A)("new_player_deal.buy", (0, ab.d)(Lb.arm, bb, Hb.pack.packageId)), null === Xb ? Ab(function(bb) {
            return {
              sku: bb.pack.packageId,
              tier: bb.tier,
              amount: bb.pack.gems,
              bonusPercent: 0,
              package: bb.package
            }
          }(Hb), null, "newPlayerDeal", {
            followPending: !1
          }).then((bb => {
            ! function(bb, Lb, Qb) {
              const Vb = (0, kb.d)(Lb);
              switch (bb.kind) {
                case "completed":
                  sb(Vb, Qb);
                  break;
                case "pending":
                case "blocked":
                  Nb.followForPage(bb.intentId, (() => {
                    Tb.premiumCurrencyWalletStore.refresh(), sb(Vb, Qb)
                  }));
                  break;
                case "unknownPackage":
                  (0, kb.H)(Lb, null);
                  break;
                case "failed":
                  bb.errorKey === Yb.e.newPlayerDealUnavailable && (0, kb.H)(Lb, null)
              }
            }(bb, Qb, Hb)
          })) : Gb ? Vb(Hb.pack.packageId, null) : sb((0, kb.d)(Qb), Hb)
        }
      }
    }
  },
  36920: () => {}
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);