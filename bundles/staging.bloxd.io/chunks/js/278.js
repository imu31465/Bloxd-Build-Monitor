export const id = 278;
export const ids = [278];
export const modules = {
  41138: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => zo
    });
    var Zp = gp(64);
    const Tp = "newPlayerDeal",
      zp = 36e5,
      Op = [4, 12, 20, 20, 30];
    const Dp = 12 * zp;

    function ap(pp) {
      return pp - Dp
    }

    function Bp(pp, op, gp) {
      const Zp = ap(gp);
      return op >= Zp && op < gp && (null === pp.lastShownAt || pp.lastShownAt < Zp)
    }

    function Ip(pp, op) {
      const {
        arrival: gp,
        now: Zp,
        endsAt: Tp,
        playedOnDevice: Dp
      } = op;
      return !(Zp >= Tp || !Dp) && (!(!Bp(pp, Zp, Tp) && 0 !== pp.shownCount && null !== pp.lastShownAt) || "open" === gp && Zp - pp.lastShownAt >= (ap = pp.shownCount, Op[Math.min(Math.max(ap, 1), Op.length) - 1] * zp));
      var ap
    }
    var lp = gp(432),
      bp = gp(1981),
      jp = gp(18),
      qp = gp(2147),
      Cp = gp(2707),
      ip = gp(4613),
      Up = gp(4615),
      rp = gp(2629),
      dp = gp(1531),
      Vp = gp(1446);
    var vp = gp(1840),
      Sp = gp(33),
      Rp = gp(1265),
      Fp = gp(4459),
      Ap = gp(1844),
      yp = gp(4462),
      sp = gp(3170),
      Jp = gp(1437),
      Lp = gp(6455),
      kp = gp(4515),
      Mp = gp(4521),
      np = gp(1521),
      Xp = gp(1954),
      mp = gp(1655),
      Wp = gp(4897),
      cp = gp(38427),
      Gp = gp(4524),
      wp = gp(38439),
      Pp = gp(1620);

    function Hp(pp) {
      let {
        shownView: op,
        close: gp,
        shownAt: Tp
      } = pp;
      const {
        t: zp
      } = (0, np.D)(), Op = (0, kp.T)(), {
        purchaseUnderWay: Dp,
        notice: ap,
        needsLogin: Bp,
        buyPack: Ip
      } = (0, wp.e)("popup", (() => {
        gp(!1)
      })), lp = null === Op;
      (0, Zp.useEffect)((() => {
        lp && gp(!1)
      }), [lp, gp]);
      const bp = null !== Op && void 0 !== Op ? Op : op;
      (0, Zp.useLayoutEffect)((() => {
        Tp.current = performance.now()
      }), [Tp]);
      const jp = pp => {
        (0, Gp.j)(Tp.current, performance.now()) || pp()
      };
      return (0, Pp.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, Pp.jsx)(mp.b, {
          children: zp("newPlayerDeal:title")
        }), (0, Pp.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: zp("newPlayerDeal:samePrice")
        }), (0, Pp.jsx)(cp.c, {
          className: "NewPlayerDealClockBig",
          endsAt: bp.endsAt,
          children: (0, Pp.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: zp("newPlayerDeal:limit")
          })
        }), (0, Pp.jsx)(cp.e, {
          view: bp,
          needsLogin: Bp,
          busy: Dp,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: pp => {
            jp((() => {
              Ip(bp, pp)
            }))
          }
        }), (0, Pp.jsx)(Wp.f, {
          notice: ap,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        }), (0, Pp.jsx)(Xp.f, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            jp((() => {
              gp(!0)
            }))
          },
          children: zp("newPlayerDeal:noThanks")
        })]
      })
    }

    function Yp(pp) {
      let {
        arm: op,
        children: gp
      } = pp;
      return (0, Zp.useEffect)((() => {
        (0, kp.L)(!0)
      }), []), (0, kp.X)(op, "popup"), gp
    }

    function xp(pp) {
      let op = null;
      const gp = {
        current: 1 / 0
      };
      let Zp = () => {};
      vp.NotificationProvider.showCustomPopup({
        body: Tp => (Zp = Tp, (0, Pp.jsx)(Yp, {
          arm: pp.arm,
          children: (0, Pp.jsx)(Hp, {
            shownView: pp,
            close: pp => {
              op ??= pp, Tp()
            },
            shownAt: gp
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, Gp.j)(gp.current, performance.now()) || Zp()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((gp => {
        (0, kp.L)(!1), !1 !== op && "notificationTornDown" !== gp && (0, kp.H)("new_player_deal.close", (0, Gp.e)(pp.arm, "popup"))
      }))
    }
    const Qp = 2500,
      Ep = 6e4;
    const hp = 500,
      tp = 6e4;

    function ep(pp) {
      const op = Date.now() + tp;
      return new Promise((gp => {
        const Zp = () => {
          pp() ? (0, yp.g)() || vp.NotificationProvider.hasPopup() || (0, Ap.k)() || (0, kp.u)() || (0, qp.v)() ? Date.now() > op ? gp(!1) : setTimeout(Zp, hp) : gp(!0) : gp(!1)
        };
        Zp()
      }))
    }
    const fp = "newPlayerDealPointerDeferred_";
    let Kp = !1,
      Np = null;

    function po(pp, op) {
      var gp;
      return (null === (gp = Np) || void 0 === gp ? void 0 : gp.accountId) === op && Np.shownCount === pp.shownCount
    }

    function oo(pp, op, gp) {
      return !!po(op, gp) && (Np = null, (0, kp.A)(gp), xp(pp), !0)
    }
    async function go(pp, op, gp, Zp) {
      if (Kp) return !1;
      let Tp;
      Kp = !0;
      try {
        Tp = await async function(pp) {
          const {
            newPlayerDeal: op,
            counted: gp
          } = await (0, Vp.postJsonWithMetricsCookiesAndJsonResponse)(`${dp.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: pp
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: op,
            counted: !0 === gp
          }
        }(op.shownCount)
      } catch (zp) {
        return console.error("New player deal: counting a showing of its popup failed", zp), !1
      } finally {
        Kp = !1
      }
      return (0, kp.P)(gp, Tp.newPlayerDeal), Tp.counted && null !== Tp.newPlayerDeal && (Np = {
        accountId: Zp,
        shownCount: Tp.newPlayerDeal.shownCount
      }, "landingPage" === jp.b.get("gameState") && oo(pp, Tp.newPlayerDeal, Zp)), !0
    }
    let Zo = null;

    function To(pp, op, gp, Tp, zp) {
      var Op;
      const {
        gameState: Dp
      } = (0, jp.m)(["gameState"]), bp = "landingPage" === Dp, {
        pointing: qp
      } = (0, Fp.l)(), Cp = (0, Zp.useRef)(qp);
      Cp.current = qp;
      const ip = (0, Zp.useRef)(pp);
      ip.current = pp;
      const Up = (0, Zp.useRef)(op);
      Up.current = op;
      const dp = (0, Zp.useRef)(gp);
      dp.current = gp;
      const [Vp, vp] = (0, Zp.useState)(null), Ap = (0, Zp.useRef)(0), yp = (0, Zp.useRef)(0), sp = (0, Zp.useRef)(!1), Jp = (0, Zp.useCallback)((pp => {
        "open" === function(pp) {
          const op = pp ? (0, Rp.getVisitSessionId)() : (0, Rp.peekVisitSessionId)(),
            gp = null !== op && op === Zo ? "return" : "open";
          return Zo = op, gp
        }(pp) && (sp.current = !0), Ap.current++, vp({
          seq: Ap.current,
          kind: sp.current ? "open" : "return"
        })
      }), []);
      (0, Zp.useEffect)((() => {
        if (!bp) return void vp(null);
        Jp(!0);
        const pp = () => {
          "visible" === document.visibilityState && Jp(!0)
        };
        return document.addEventListener("visibilitychange", pp), () => {
          document.removeEventListener("visibilitychange", pp)
        }
      }), [bp, Jp]);
      const Lp = null !== (Op = null === pp || void 0 === pp ? void 0 : pp.endsAt) && void 0 !== Op ? Op : null;
      (0, Zp.useEffect)((() => {
        if (!bp || null === Lp) return;
        const pp = ap(Lp) - Date.now();
        if (pp <= 0 || pp > rp.d) return;
        const op = setTimeout((() => {
          Jp(!1)
        }), pp);
        return () => {
          clearTimeout(op)
        }
      }), [bp, Lp, Jp]);
      const kp = null !== pp && null !== Tp && null === zp;
      (0, Zp.useEffect)((() => {
        if (null === Vp || !kp || yp.current >= Vp.seq) return;
        const pp = () => Ap.current === Vp.seq && "landingPage" === jp.b.get("gameState"),
          op = setTimeout((() => {
            const op = ip.current,
              gp = Up.current;
            if (null === op || null === gp || !pp()) return;
            yp.current = Vp.seq;
            const Zp = Date.now(),
              zp = po(gp, Tp);
            if (!(zp || Ip(gp, {
                arrival: Vp.kind,
                now: Zp,
                endsAt: op.endsAt,
                playedOnDevice: Sp.j.getItem(lp.Hb) > 0
              }))) return void(sp.current = !1);
            const Op = Bp(gp, Zp, op.endsAt);
            ep(pp).then((async pp => {
              const op = ip.current;
              pp && null !== op && Up.current === gp && (!Cp.current || Op || function(pp, op) {
                return Sp.j.getItem(fp + pp) === op
              }(Tp, gp.shownCount) ? zp ? oo(op, gp, Tp) && (sp.current = !1) : await go(op, gp, dp.current, Tp) && (sp.current = !1) : function(pp, op) {
                Sp.j.setItem(fp + pp, op)
              }(Tp, gp.shownCount))
            }))
          }), Qp);
        return () => {
          clearTimeout(op)
        }
      }), [Vp, kp, Tp])
    }

    function zo() {
      const {
        userContext: pp
      } = (0, Jp.d)(), op = (0, Cp.usePurchasesAllowed)(), [gp, zp] = (0, Zp.useState)(Mp.k);
      (0, Zp.useEffect)((() => (zp((0, Mp.k)()), (0, Mp.m)(zp))), []);
      const Op = (0, kp.c)(pp);
      ! function(pp, op, gp) {
        const [zp, Op] = (0, Zp.useState)(0);
        (0, Zp.useEffect)((() => {
          if (!op || null === pp) return;
          if (null !== gp) return void(0, kp.J)(pp, (0, Mp.g)());
          if (null !== (0, kp.g)(pp)) return;
          let Zp, zp = !1;
          return (0, Up.getBillingClient)().getOfferings(Tp).then((op => {
            let {
              offering: gp
            } = op;
            (0, kp.J)(pp, null === gp ? [] : gp.packages.filter(ip.isPricedPackage))
          }), (pp => {
            console.error("New player deal: loading its prices failed", pp), zp || (Zp = setTimeout((() => {
              Op((pp => pp + 1))
            }), Ep))
          })), () => {
            zp = !0, clearTimeout(Zp)
          }
        }), [pp, op, gp, zp])
      }(Op, null !== (0, kp.k)(pp) && (op || null !== gp), gp);
      const Dp = (0, kp.T)();
      return To(Dp, (0, kp.k)(pp), pp, Op, gp),
        function() {
          const {
            userContext: pp
          } = (0, Jp.d)(), {
            gameState: op
          } = (0, jp.m)(["gameState"]);
          (0, Zp.useEffect)((() => {
            if ("landingPage" !== op || !pp.isLoggedIn()) return;
            const gp = (0, kp.f)(pp),
              Zp = (0, sp.v)((pp => gp.includes(pp.item)));
            null !== Zp && ((0, bp.reportAnalyticsClick)({
              id: "store.login_resume",
              value: Zp.item
            }), (0, sp.l)({
              mode: "self",
              source: "loginResume",
              highlight: Zp.item
            }))
          }), [pp, op])
        }(),
        function(pp, op, gp) {
          const Tp = (0, Zp.useRef)(null);
          (0, Zp.useEffect)((() => {
            if (null === gp || null === pp || null === op || Tp.current === gp) return;
            Tp.current = gp;
            const Zp = pp.packs[0].pack;
            switch (gp.show) {
              case "popup":
                (0, kp.A)(op), xp(pp);
                break;
              case "store":
                (0, sp.l)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, sp.l)({
                  mode: "self",
                  source: "loginResume",
                  highlight: Zp.packageId
                });
                break;
              case "bought":
                (0, sp.l)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, kp.y)(op), (0, wp.c)(Zp.gems);
                break;
              case "gift":
                (0, sp.l)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, Lp.g)()
            }
          }), [gp, pp, op])
        }(Dp, Op, gp), null
    }
  },
  38427: (pp, op, gp) => {
    gp.d(op, {
      c: () => Cp,
      e: () => Up
    });
    gp(38435);
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(1521),
      Dp = gp(1607),
      ap = gp(1954),
      Bp = gp(4537),
      Ip = gp(1875),
      lp = gp(4208),
      bp = gp(4876),
      jp = gp(3176),
      qp = gp(1620);

    function Cp(pp) {
      let {
        endsAt: op,
        className: gp,
        children: Zp
      } = pp;
      return (0, qp.jsxs)(Dp.b, {
        level: 2,
        as: "span",
        className: zp()("NewPlayerDealClock", gp),
        children: [(0, qp.jsx)(Ip.e, {
          name: "hourglass"
        }), (0, qp.jsx)(Bp.f, {
          toTime: op
        }), Zp]
      })
    }

    function ip(pp) {
      let {
        offered: op,
        needsLogin: gp,
        busy: Zp,
        highlight: Tp,
        lit: Bp,
        onBuy: Ip
      } = pp;
      const {
        t: Cp
      } = (0, Op.D)(), {
        pack: ip
      } = op, Up = (0, bp.h)(op.package), rp = Cp("newPlayerDeal:split", {
        usual: ip.usualGems.toLocaleString(),
        bonus: (ip.gems - ip.usualGems).toLocaleString()
      });
      return (0, qp.jsxs)(Dp.b, {
        level: 2,
        className: zp()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: Tp
        }),
        children: [(0, qp.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [Bp && (0, qp.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, qp.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, qp.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, qp.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, qp.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, qp.jsx)("img", {
            src: jp.c[op.tier],
            alt: "",
            draggable: !1
          }), (0, qp.jsx)(Dp.b, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: Cp("newPlayerDeal:tag")
          })]
        }), (0, qp.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, qp.jsx)(lp.b, {
            className: "NewPlayerDealPackAmount",
            amount: ip.gems
          }), Bp && (0, qp.jsx)(Dp.b, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: rp
          }), !Bp && (0, qp.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: rp
          })]
        }), (0, qp.jsx)(ap.m, {
          className: "NewPlayerDealBuy",
          loading: Zp,
          onClick: Ip,
          ariaLabel: Cp("newPlayerDeal:buyLabel", {
            amount: ip.gems.toLocaleString(),
            price: Up
          }),
          children: Cp(gp ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: Up
          })
        })]
      })
    }

    function Up(pp) {
      let {
        view: op,
        needsLogin: gp,
        busy: Tp,
        highlight: ap,
        lit: Bp = !1,
        limitBelow: Ip = !0,
        onBuy: lp
      } = pp;
      const {
        t: bp
      } = (0, Op.D)();
      return (0, qp.jsxs)("div", {
        className: zp()("NewPlayerDealPacks", op.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [op.packs.map(((pp, op) => (0, qp.jsxs)(Zp.Fragment, {
          children: [op > 0 && (0, qp.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, qp.jsx)("i", {})
          }), (0, qp.jsx)(ip, {
            offered: pp,
            needsLogin: gp,
            busy: Tp,
            highlight: ap === pp.pack.packageId,
            lit: Bp,
            onBuy: () => {
              lp(pp)
            }
          })]
        }, pp.pack.packageId))), Ip && (0, qp.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, qp.jsx)(Dp.b, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: bp("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  38439: (pp, op, gp) => {
    gp.d(op, {
      c: () => Rp,
      e: () => Ap
    });
    gp(38435);
    var Zp = gp(4596),
      Tp = gp(1981),
      zp = gp(4585),
      Op = gp(4636),
      Dp = gp(4681),
      ap = gp(4615),
      Bp = gp(1521),
      Ip = gp(1840),
      lp = gp(1437),
      bp = gp(1954),
      jp = gp(1875),
      qp = gp(4208),
      Cp = gp(4544),
      ip = gp(4652),
      Up = gp(4515),
      rp = gp(4521),
      dp = gp(4524),
      Vp = gp(1620);
    const vp = new Dp.e(ap.getBillingClient, ap.addPurchaseRecordListener);

    function Sp(pp, op) {
      return (null === pp || !(0, Up.r)(pp)) && ((0, Tp.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${op.pack.packageId}`
      }), null !== pp && (0, Up.y)(pp), (0, ip.u)() || Rp(op.pack.gems), !0)
    }

    function Rp(pp) {
      Ip.NotificationProvider.showCustomPopup({
        body: op => (0, Vp.jsx)(Fp, {
          gems: pp,
          close: op
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function Fp(pp) {
      let {
        gems: op,
        close: gp
      } = pp;
      const {
        t: Zp
      } = (0, Bp.D)();
      return (0, Vp.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, Vp.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, Vp.jsx)(jp.e, {
            name: "circle-check"
          }), (0, Vp.jsx)(qp.b, {
            amount: op
          }), (0, Vp.jsx)("span", {
            children: Zp("newPlayerDeal:added")
          })]
        }), (0, Vp.jsx)(bp.m, {
          className: "NewPlayerDealAddedOk",
          onClick: gp,
          children: Zp("general:ok")
        })]
      })
    }

    function Ap(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: gp
      } = (0, lp.d)(), Tp = (pp, gp) => {
        op(), (0, zp.d)(pp, gp, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: Dp,
        notice: Bp,
        buy: Ip
      } = (0, Op.e)(Tp), bp = (0, ap.usePageBillingEligible)(gp), jp = (0, rp.k)(), qp = null === jp ? !bp : jp.guest && !gp.isLoggedIn();
      return {
        purchaseUnderWay: Dp,
        notice: Bp,
        needsLogin: qp,
        buyPack: function(op, zp) {
          (0, Up.H)("new_player_deal.buy", (0, dp.e)(op.arm, pp, zp.pack.packageId)), null === jp ? Ip(function(pp) {
            return {
              sku: pp.pack.packageId,
              tier: pp.tier,
              amount: pp.pack.gems,
              bonusPercent: 0,
              package: pp.package
            }
          }(zp), null, "newPlayerDeal", {
            followPending: !1
          }).then((pp => {
            ! function(pp, op, gp) {
              const Tp = (0, Up.c)(op);
              switch (pp.kind) {
                case "completed":
                  Sp(Tp, gp);
                  break;
                case "pending":
                case "blocked":
                  vp.followForPage(pp.intentId, (() => {
                    Cp.premiumCurrencyWalletStore.refresh(), Sp(Tp, gp)
                  }));
                  break;
                case "unknownPackage":
                  (0, Up.P)(op, null);
                  break;
                case "failed":
                  pp.errorKey === Zp.d.newPlayerDealUnavailable && (0, Up.P)(op, null)
              }
            }(pp, gp, zp)
          })) : qp ? Tp(zp.pack.packageId, null) : Sp((0, Up.c)(gp), zp) && (0, ip.u)() && (0, ip.D)({
            amount: zp.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: zp.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  38435: () => {}
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);