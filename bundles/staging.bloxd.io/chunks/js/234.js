export const id = 234;
export const ids = [234];
export const modules = {
  38758: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => OH
    });
    var rx = Ox(64);
    const Kx = "newPlayerDeal",
      hx = 36e5,
      cx = [4, 12, 20, 20, 30];
    const Jx = 12 * hx;

    function tx(xx) {
      return xx - Jx
    }

    function Sx(xx, Hx, Ox) {
      const rx = tx(Ox);
      return Hx >= rx && Hx < Ox && (null === xx.lastShownAt || xx.lastShownAt < rx)
    }

    function Dx(xx, Hx) {
      const {
        arrival: Ox,
        now: rx,
        endsAt: Kx,
        playedOnDevice: Jx
      } = Hx;
      return !(rx >= Kx || !Jx) && (!(!Sx(xx, rx, Kx) && 0 !== xx.shownCount && null !== xx.lastShownAt) || "open" === Ox && rx - xx.lastShownAt >= (tx = xx.shownCount, cx[Math.min(Math.max(tx, 1), cx.length) - 1] * hx));
      var tx
    }
    var ox = Ox(390),
      ix = Ox(1803),
      Xx = Ox(17),
      Ix = Ox(3260),
      jx = Ox(4399),
      Nx = Ox(4401),
      Ax = Ox(2328),
      fx = Ox(1373),
      Tx = Ox(1294);
    var ax = Ox(1662),
      Px = Ox(29),
      zx = Ox(786),
      Wx = Ox(3783),
      Yx = Ox(1665),
      Fx = Ox(3790),
      ux = Ox(3355),
      dx = Ox(1289),
      Gx = Ox(3825),
      bx = Ox(3828),
      Mx = Ox(4447),
      Qx = Ox(1360),
      mx = Ox(1778),
      sx = Ox(4471),
      nx = Ox(36053),
      lx = Ox(3837),
      ex = Ox(36064),
      px = Ox(1484);

    function Ex(xx) {
      let {
        shownView: Hx,
        close: Ox
      } = xx;
      const {
        t: Kx
      } = (0, Qx.D)(), hx = (0, Gx.J)(), {
        purchaseUnderWay: cx,
        notice: Jx,
        needsLogin: tx,
        buyPack: Sx
      } = (0, ex.d)("popup", ((xx, Hx) => {
        Ox(!1), (0, Mx.b)(xx, Hx)
      })), Dx = null === hx;
      (0, rx.useEffect)((() => {
        Dx && Ox(!1)
      }), [Dx, Ox]);
      const ox = null !== hx && void 0 !== hx ? hx : Hx;
      return (0, px.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, px.jsx)("div", {
          className: "NewPlayerDealPopupTitle",
          children: Kx("newPlayerDeal:title")
        }), (0, px.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: Kx("newPlayerDeal:samePrice")
        }), (0, px.jsx)(nx.e, {
          className: "NewPlayerDealClockBig",
          endsAt: ox.endsAt
        }), (0, px.jsx)(nx.h, {
          view: ox,
          needsLogin: tx,
          busy: cx,
          highlight: null,
          onBuy: xx => {
            Sx(ox, xx)
          }
        }), (0, px.jsx)(sx.h, {
          notice: Jx,
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, px.jsx)(sx.d, {
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, px.jsx)(mx.M, {
          className: "NewPlayerDealNoThanks",
          onClick: () => {
            Ox(!0)
          },
          children: Kx("newPlayerDeal:noThanks")
        })]
      })
    }

    function Rx(xx) {
      let {
        arm: Hx,
        children: Ox
      } = xx;
      return (0, rx.useEffect)((() => {
        (0, Gx.E)(!0)
      }), []), (0, Gx.N)(Hx, "popup"), Ox
    }

    function Ux(xx) {
      let Hx = null;
      ax.NotificationProvider.showCustomPopup({
        body: Ox => (0, px.jsx)(Rx, {
          arm: xx.arm,
          children: (0, px.jsx)(Ex, {
            shownView: xx,
            close: xx => {
              Hx ??= xx, Ox()
            }
          })
        }),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((Ox => {
        (0, Gx.E)(!1), !1 !== Hx && "notificationTornDown" !== Ox && (0, Gx.y)("new_player_deal.close", (0, lx.d)(xx.arm, "popup"))
      }))
    }
    const qx = 2500,
      Lx = 6e4;
    const Vx = 500,
      wx = 6e4;

    function Bx(xx) {
      const Hx = Date.now() + wx;
      return new Promise((Ox => {
        const rx = () => {
          xx() ? (0, Fx.d)() || ax.NotificationProvider.hasPopup() || (0, Yx.f)() || (0, Gx.n)() || null !== Xx.b.get("openEverythingMenuName") ? Date.now() > Hx ? Ox(!1) : setTimeout(rx, Vx) : Ox(!0) : Ox(!1)
        };
        rx()
      }))
    }
    const Zx = "newPlayerDealPointerDeferred_";
    let gx = !1,
      Cx = null;

    function kx(xx, Hx) {
      var Ox;
      return (null === (Ox = Cx) || void 0 === Ox ? void 0 : Ox.accountId) === Hx && Cx.shownCount === xx.shownCount
    }

    function yx(xx, Hx, Ox) {
      return !!kx(Hx, Ox) && (Cx = null, (0, Gx.t)(Ox), Ux(xx), !0)
    }
    async function vx(xx, Hx, Ox, rx) {
      if (gx) return !1;
      let Kx;
      gx = !0;
      try {
        Kx = await async function(xx) {
          const {
            newPlayerDeal: Hx,
            counted: Ox
          } = await (0, Tx.postJsonWithMetricsCookiesAndJsonResponse)(`${fx.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: xx
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: Hx,
            counted: !0 === Ox
          }
        }(Hx.shownCount)
      } catch (hx) {
        return console.error("New player deal: counting a showing of its popup failed", hx), !1
      } finally {
        gx = !1
      }
      return (0, Gx.F)(Ox, Kx.newPlayerDeal), Kx.counted && null !== Kx.newPlayerDeal && (Cx = {
        accountId: rx,
        shownCount: Kx.newPlayerDeal.shownCount
      }, "landingPage" === Xx.b.get("gameState") && yx(xx, Kx.newPlayerDeal, rx)), !0
    }
    let xH = null;

    function HH(xx, Hx, Ox, Kx, hx) {
      var cx;
      const {
        gameState: Jx
      } = (0, Xx.k)(["gameState"]), ix = "landingPage" === Jx, {
        pointing: Ix
      } = (0, Wx.f)(), jx = (0, rx.useRef)(Ix);
      jx.current = Ix;
      const Nx = (0, rx.useRef)(xx);
      Nx.current = xx;
      const fx = (0, rx.useRef)(Hx);
      fx.current = Hx;
      const Tx = (0, rx.useRef)(Ox);
      Tx.current = Ox;
      const [ax, Yx] = (0, rx.useState)(null), Fx = (0, rx.useRef)(0), ux = (0, rx.useRef)(0), dx = (0, rx.useRef)(!1), Gx = (0, rx.useCallback)((xx => {
        "open" === function(xx) {
          const Hx = xx ? (0, zx.getVisitSessionId)() : (0, zx.peekVisitSessionId)(),
            Ox = null !== Hx && Hx === xH ? "return" : "open";
          return xH = Hx, Ox
        }(xx) && (dx.current = !0), Fx.current++, Yx({
          seq: Fx.current,
          kind: dx.current ? "open" : "return"
        })
      }), []);
      (0, rx.useEffect)((() => {
        if (!ix) return void Yx(null);
        Gx(!0);
        const xx = () => {
          "visible" === document.visibilityState && Gx(!0)
        };
        return document.addEventListener("visibilitychange", xx), () => {
          document.removeEventListener("visibilitychange", xx)
        }
      }), [ix, Gx]);
      const bx = null !== (cx = null === xx || void 0 === xx ? void 0 : xx.endsAt) && void 0 !== cx ? cx : null;
      (0, rx.useEffect)((() => {
        if (!ix || null === bx) return;
        const xx = tx(bx) - Date.now();
        if (xx <= 0 || xx > Ax.d) return;
        const Hx = setTimeout((() => {
          Gx(!1)
        }), xx);
        return () => {
          clearTimeout(Hx)
        }
      }), [ix, bx, Gx]);
      const Mx = null !== xx && null !== Kx && null === hx;
      (0, rx.useEffect)((() => {
        if (null === ax || !Mx || ux.current >= ax.seq) return;
        const xx = () => Fx.current === ax.seq && "landingPage" === Xx.b.get("gameState"),
          Hx = setTimeout((() => {
            const Hx = Nx.current,
              Ox = fx.current;
            if (null === Hx || null === Ox || !xx()) return;
            ux.current = ax.seq;
            const rx = Date.now(),
              hx = kx(Ox, Kx);
            if (!(hx || Dx(Ox, {
                arrival: ax.kind,
                now: rx,
                endsAt: Hx.endsAt,
                playedOnDevice: Px.g.getItem(ox.Gb) > 0
              }))) return void(dx.current = !1);
            const cx = Sx(Ox, rx, Hx.endsAt);
            Bx(xx).then((async xx => {
              const Hx = Nx.current;
              xx && null !== Hx && fx.current === Ox && (!jx.current || cx || function(xx, Hx) {
                return Px.g.getItem(Zx + xx) === Hx
              }(Kx, Ox.shownCount) ? hx ? yx(Hx, Ox, Kx) && (dx.current = !1) : await vx(Hx, Ox, Tx.current, Kx) && (dx.current = !1) : function(xx, Hx) {
                Px.g.setItem(Zx + xx, Hx)
              }(Kx, Ox.shownCount))
            }))
          }), qx);
        return () => {
          clearTimeout(Hx)
        }
      }), [ax, Mx, Kx])
    }

    function OH() {
      const {
        userContext: xx
      } = (0, dx.b)(), Hx = (0, Ix.usePurchasesAllowed)(), [Ox, hx] = (0, rx.useState)(bx.i);
      (0, rx.useEffect)((() => (hx((0, bx.i)()), (0, bx.k)(hx))), []);
      const cx = (0, Gx.c)(xx);
      ! function(xx, Hx, Ox) {
        const [hx, cx] = (0, rx.useState)(0);
        (0, rx.useEffect)((() => {
          if (!Hx || null === xx) return;
          if (null !== Ox) return void(0, Gx.A)(xx, (0, bx.d)());
          if (null !== (0, Gx.h)(xx)) return;
          let rx, hx = !1;
          return (0, Nx.getBillingClient)().getOfferings(Kx).then((Hx => {
            let {
              offering: Ox
            } = Hx;
            (0, Gx.A)(xx, null === Ox ? [] : Ox.packages.filter(jx.isPricedPackage))
          }), (xx => {
            console.error("New player deal: loading its prices failed", xx), hx || (rx = setTimeout((() => {
              cx((xx => xx + 1))
            }), Lx))
          })), () => {
            hx = !0, clearTimeout(rx)
          }
        }), [xx, Hx, Ox, hx])
      }(cx, null !== (0, Gx.i)(xx) && (Hx || null !== Ox), Ox);
      const Jx = (0, Gx.J)();
      return HH(Jx, (0, Gx.i)(xx), xx, cx, Ox),
        function() {
          const {
            userContext: xx
          } = (0, dx.b)(), {
            gameState: Hx
          } = (0, Xx.k)(["gameState"]);
          (0, rx.useEffect)((() => {
            if ("landingPage" !== Hx || !xx.isLoggedIn() && !(0, Ix.guestsMayBuy)()) return;
            const Ox = (0, Gx.g)(xx),
              rx = (0, ux.y)((xx => Ox.includes(xx.item)));
            null !== rx && ((0, ix.reportAnalyticsClick)({
              id: "store.login_resume",
              value: rx.item
            }), (0, ux.p)({
              mode: "self",
              source: "loginResume",
              highlight: rx.item
            }))
          }), [xx, Hx])
        }(),
        function(xx, Hx, Ox) {
          const Kx = (0, rx.useRef)(null);
          (0, rx.useEffect)((() => {
            if (null === Ox || null === xx || null === Hx || Kx.current === Ox) return;
            Kx.current = Ox;
            const rx = xx.packs[0].pack;
            switch (Ox.show) {
              case "popup":
                (0, Gx.t)(Hx), Ux(xx);
                break;
              case "store":
                (0, ux.p)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, ux.p)({
                  mode: "self",
                  source: "loginResume",
                  highlight: rx.packageId
                });
                break;
              case "bought":
                (0, ux.p)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, Gx.r)(Hx), (0, ex.c)(rx.gems);
                break;
              case "gift":
                (0, ux.p)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                })
            }
          }), [Ox, xx, Hx])
        }(Jx, cx, Ox), null
    }
  },
  36053: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Ix,
      h: () => Nx
    });
    Ox(36060);
    var rx = Ox(64),
      Kx = Ox(1271),
      hx = Ox.n(Kx),
      cx = Ox(1360),
      Jx = Ox(1778),
      tx = Ox(3848),
      Sx = Ox(1641),
      Dx = Ox(3579),
      ox = Ox(4464),
      ix = Ox(3273),
      Xx = Ox(1484);

    function Ix(xx) {
      let {
        endsAt: Hx,
        className: Ox
      } = xx;
      return (0, Xx.jsxs)("span", {
        className: hx()("NewPlayerDealClock", Ox),
        children: [(0, Xx.jsx)(Sx.e, {
          name: "hourglass"
        }), (0, Xx.jsx)(tx.g, {
          toTime: Hx
        })]
      })
    }

    function jx(xx) {
      let {
        offered: Hx,
        needsLogin: Ox,
        busy: rx,
        highlight: Kx,
        onBuy: tx
      } = xx;
      const {
        t: Sx
      } = (0, cx.D)(), {
        pack: Ix
      } = Hx, jx = (0, ox.d)(Hx.package);
      return (0, Xx.jsxs)("div", {
        className: hx()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: Kx
        }),
        children: [(0, Xx.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [(0, Xx.jsx)("img", {
            src: ix.e[Hx.tier],
            alt: "",
            draggable: !1
          }), (0, Xx.jsx)("span", {
            className: "NewPlayerDealTag",
            children: Sx("newPlayerDeal:tag")
          })]
        }), (0, Xx.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, Xx.jsx)(Dx.b, {
            className: "NewPlayerDealPackAmount",
            amount: Ix.gems
          }), (0, Xx.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: Sx("newPlayerDeal:split", {
              usual: Ix.usualGems.toLocaleString(),
              bonus: (Ix.gems - Ix.usualGems).toLocaleString()
            })
          })]
        }), (0, Xx.jsx)(Jx.l, {
          className: "NewPlayerDealBuy",
          loading: rx,
          onClick: tx,
          ariaLabel: Sx("newPlayerDeal:buyLabel", {
            amount: Ix.gems.toLocaleString(),
            price: jx
          }),
          children: Sx(Ox ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: jx
          })
        })]
      })
    }

    function Nx(xx) {
      let {
        view: Hx,
        needsLogin: Ox,
        busy: Kx,
        highlight: Jx,
        onBuy: tx
      } = xx;
      const {
        t: Sx
      } = (0, cx.D)();
      return (0, Xx.jsxs)("div", {
        className: hx()("NewPlayerDealPacks", Hx.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [Hx.packs.map(((xx, Hx) => (0, Xx.jsxs)(rx.Fragment, {
          children: [Hx > 0 && (0, Xx.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, Xx.jsx)("i", {})
          }), (0, Xx.jsx)(jx, {
            offered: xx,
            needsLogin: Ox,
            busy: Kx,
            highlight: Jx === xx.pack.packageId,
            onBuy: () => {
              tx(xx)
            }
          })]
        }, xx.pack.packageId))), (0, Xx.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, Xx.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: Sx("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  36064: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Fx,
      d: () => dx
    });
    Ox(36060);
    var rx = Ox(4456),
      Kx = Ox(1803),
      hx = Ox(3260),
      cx = Ox(4447),
      Jx = Ox(4422),
      tx = Ox(4454),
      Sx = Ox(4401),
      Dx = Ox(1360),
      ox = Ox(1662),
      ix = Ox(1289),
      Xx = Ox(1778),
      Ix = Ox(1641),
      jx = Ox(3579),
      Nx = Ox(3872),
      Ax = Ox(3825),
      fx = Ox(3828),
      Tx = Ox(3837),
      ax = Ox(1484);
    const Px = new tx.d(Sx.getBillingClient, Sx.addPurchaseRecordListener);
    let zx = !1;

    function Wx(xx, Hx) {
      null !== xx && (0, Ax.m)(xx) || ((0, Kx.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${Hx.pack.packageId}`
      }), null !== xx && (0, Ax.r)(xx), Fx(Hx.pack.gems))
    }

    function Yx(xx, Hx, Ox) {
      const Kx = (0, Ax.c)(Hx);
      switch (xx.kind) {
        case "completed":
          Wx(Kx, Ox);
          break;
        case "pending":
          hx = xx.intentId, cx = () => {
            Nx.h.refresh(), Wx(Kx, Ox)
          }, zx || (zx = !0, Px.listen()), Px.follow(hx, cx);
          break;
        case "unknownPackage":
          (0, Ax.F)(Hx, null);
          break;
        case "failed":
          xx.errorKey === rx.e.newPlayerDealUnavailable && (0, Ax.F)(Hx, null)
      }
      var hx, cx
    }

    function Fx(xx) {
      ox.NotificationProvider.showCustomPopup({
        body: Hx => (0, ax.jsx)(ux, {
          gems: xx,
          close: Hx
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function ux(xx) {
      let {
        gems: Hx,
        close: Ox
      } = xx;
      const {
        t: rx
      } = (0, Dx.D)();
      return (0, ax.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, ax.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, ax.jsx)(Ix.e, {
            name: "circle-check"
          }), (0, ax.jsx)(jx.b, {
            amount: Hx
          }), (0, ax.jsx)("span", {
            children: rx("newPlayerDeal:added")
          })]
        }), (0, ax.jsx)(Xx.l, {
          className: "NewPlayerDealAddedOk",
          onClick: Ox,
          children: rx("general:ok")
        })]
      })
    }

    function dx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cx.b;
      const {
        userContext: Ox
      } = (0, ix.b)(), {
        purchaseUnderWay: rx,
        notice: Kx,
        buy: tx
      } = (0, Jx.c)(Hx), Sx = (0, fx.i)(), Dx = Ox.mayBuy() || (0, hx.guestsMayBuy)(), ox = null === Sx ? !Dx : Sx.guest && !Ox.isLoggedIn();
      return {
        purchaseUnderWay: rx,
        notice: Kx,
        needsLogin: ox,
        buyPack: function(rx, Kx) {
          (0, Ax.y)("new_player_deal.buy", (0, Tx.d)(rx.arm, xx, Kx.pack.packageId)), null === Sx ? tx(function(xx) {
            return {
              sku: xx.pack.packageId,
              tier: xx.tier,
              amount: xx.pack.gems,
              bonusPercent: 0,
              package: xx.package
            }
          }(Kx), null, {
            followPending: !1
          }).then((xx => {
            Yx(xx, Ox, Kx)
          })) : ox ? Hx(Kx.pack.packageId, null) : Wx((0, Ax.c)(Ox), Kx)
        }
      }
    }
  },
  36060: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);