export const id = 252;
export const ids = [252];
export const modules = {
  39770: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => gp
    });
    var Zx = gx(74);
    const Px = "newPlayerDeal",
      Ux = 36e5,
      bx = [4, 12, 20, 20, 30];
    const Fx = 12 * Ux;

    function fx(xx) {
      return xx - Fx
    }

    function zx(xx, px, gx) {
      const Zx = fx(gx);
      return px >= Zx && px < gx && (null === xx.lastShownAt || xx.lastShownAt < Zx)
    }

    function kx(xx, px) {
      const {
        arrival: gx,
        now: Zx,
        endsAt: Px,
        playedOnDevice: Fx
      } = px;
      return !(Zx >= Px || !Fx) && (!(!zx(xx, Zx, Px) && 0 !== xx.shownCount && null !== xx.lastShownAt) || "open" === gx && Zx - xx.lastShownAt >= (fx = xx.shownCount, bx[Math.min(Math.max(fx, 1), bx.length) - 1] * Ux));
      var fx
    }
    var sx = gx(475),
      ax = gx(1812),
      wx = gx(24),
      Nx = gx(2502),
      lx = gx(4253),
      Ix = gx(4259),
      cx = gx(2426),
      vx = gx(1444),
      dx = gx(1376);
    var Yx = gx(1648),
      qx = gx(47),
      hx = gx(1061),
      nx = gx(4079),
      ox = gx(1656),
      Lx = gx(4087),
      Tx = gx(2861),
      Cx = gx(1369),
      Hx = gx(5839),
      Bx = gx(4137),
      ex = gx(4144),
      Xx = gx(1429),
      yx = gx(1770),
      Dx = gx(4493),
      Jx = gx(37028),
      Qx = gx(4150),
      Kx = gx(37045),
      Wx = gx(1526);

    function tx(xx) {
      let {
        shownView: px,
        close: gx,
        shownAt: Px
      } = xx;
      const {
        t: Ux
      } = (0, Xx.D)(), bx = (0, Bx.K)(), {
        purchaseUnderWay: Fx,
        notice: fx,
        needsLogin: zx,
        buyPack: kx
      } = (0, Kx.g)("popup", (() => {
        gx(!1)
      })), sx = null === bx;
      (0, Zx.useEffect)((() => {
        sx && gx(!1)
      }), [sx, gx]);
      const ax = null !== bx && void 0 !== bx ? bx : px;
      (0, Zx.useLayoutEffect)((() => {
        Px.current = performance.now()
      }), [Px]);
      const wx = xx => {
        (0, Qx.h)(Px.current, performance.now()) || xx()
      };
      return (0, Wx.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, Wx.jsx)("div", {
          className: "NewPlayerDealPopupTitle",
          children: Ux("newPlayerDeal:title")
        }), (0, Wx.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: Ux("newPlayerDeal:samePrice")
        }), (0, Wx.jsx)(Jx.d, {
          className: "NewPlayerDealClockBig",
          endsAt: ax.endsAt,
          children: (0, Wx.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: Ux("newPlayerDeal:limit")
          })
        }), (0, Wx.jsx)(Jx.e, {
          view: ax,
          needsLogin: zx,
          busy: Fx,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: xx => {
            wx((() => {
              kx(ax, xx)
            }))
          }
        }), (0, Wx.jsx)(Dx.f, {
          notice: fx,
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, Wx.jsx)(yx.j, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            wx((() => {
              gx(!0)
            }))
          },
          children: Ux("newPlayerDeal:noThanks")
        })]
      })
    }

    function Ox(xx) {
      let {
        arm: px,
        children: gx
      } = xx;
      return (0, Zx.useEffect)((() => {
        (0, Bx.C)(!0)
      }), []), (0, Bx.L)(px, "popup"), gx
    }

    function Vx(xx) {
      let px = null;
      const gx = {
        current: 1 / 0
      };
      let Zx = () => {};
      Yx.NotificationProvider.showCustomPopup({
        body: Px => (Zx = Px, (0, Wx.jsx)(Ox, {
          arm: xx.arm,
          children: (0, Wx.jsx)(tx, {
            shownView: xx,
            close: xx => {
              px ??= xx, Px()
            },
            shownAt: gx
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, Qx.h)(gx.current, performance.now()) || Zx()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((gx => {
        (0, Bx.C)(!1), !1 !== px && "notificationTornDown" !== gx && (0, Bx.z)("new_player_deal.close", (0, Qx.b)(xx.arm, "popup"))
      }))
    }
    const Mx = 2500,
      Gx = 6e4;
    const Sx = 500,
      ux = 6e4;

    function ix(xx) {
      const px = Date.now() + ux;
      return new Promise((gx => {
        const Zx = () => {
          xx() ? (0, Lx.f)() || Yx.NotificationProvider.hasPopup() || (0, ox.j)() || (0, Bx.n)() || null !== wx.e.get("openEverythingMenuName") ? Date.now() > px ? gx(!1) : setTimeout(Zx, Sx) : gx(!0) : gx(!1)
        };
        Zx()
      }))
    }
    const rx = "newPlayerDealPointerDeferred_";
    let mx = !1,
      Ex = null;

    function jx(xx, px) {
      var gx;
      return (null === (gx = Ex) || void 0 === gx ? void 0 : gx.accountId) === px && Ex.shownCount === xx.shownCount
    }

    function Rx(xx, px, gx) {
      return !!jx(px, gx) && (Ex = null, (0, Bx.t)(gx), Vx(xx), !0)
    }
    async function Ax(xx, px, gx, Zx) {
      if (mx) return !1;
      let Px;
      mx = !0;
      try {
        Px = await async function(xx) {
          const {
            newPlayerDeal: px,
            counted: gx
          } = await (0, dx.postJsonWithMetricsCookiesAndJsonResponse)(`${vx.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: xx
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: px,
            counted: !0 === gx
          }
        }(px.shownCount)
      } catch (Ux) {
        return console.error("New player deal: counting a showing of its popup failed", Ux), !1
      } finally {
        mx = !1
      }
      return (0, Bx.F)(gx, Px.newPlayerDeal), Px.counted && null !== Px.newPlayerDeal && (Ex = {
        accountId: Zx,
        shownCount: Px.newPlayerDeal.shownCount
      }, "landingPage" === wx.e.get("gameState") && Rx(xx, Px.newPlayerDeal, Zx)), !0
    }
    let xp = null;

    function pp(xx, px, gx, Px, Ux) {
      var bx;
      const {
        gameState: Fx
      } = (0, wx.p)(["gameState"]), ax = "landingPage" === Fx, {
        pointing: Nx
      } = (0, nx.j)(), lx = (0, Zx.useRef)(Nx);
      lx.current = Nx;
      const Ix = (0, Zx.useRef)(xx);
      Ix.current = xx;
      const vx = (0, Zx.useRef)(px);
      vx.current = px;
      const dx = (0, Zx.useRef)(gx);
      dx.current = gx;
      const [Yx, ox] = (0, Zx.useState)(null), Lx = (0, Zx.useRef)(0), Tx = (0, Zx.useRef)(0), Cx = (0, Zx.useRef)(!1), Hx = (0, Zx.useCallback)((xx => {
        "open" === function(xx) {
          const px = xx ? (0, hx.getVisitSessionId)() : (0, hx.peekVisitSessionId)(),
            gx = null !== px && px === xp ? "return" : "open";
          return xp = px, gx
        }(xx) && (Cx.current = !0), Lx.current++, ox({
          seq: Lx.current,
          kind: Cx.current ? "open" : "return"
        })
      }), []);
      (0, Zx.useEffect)((() => {
        if (!ax) return void ox(null);
        Hx(!0);
        const xx = () => {
          "visible" === document.visibilityState && Hx(!0)
        };
        return document.addEventListener("visibilitychange", xx), () => {
          document.removeEventListener("visibilitychange", xx)
        }
      }), [ax, Hx]);
      const Bx = null !== (bx = null === xx || void 0 === xx ? void 0 : xx.endsAt) && void 0 !== bx ? bx : null;
      (0, Zx.useEffect)((() => {
        if (!ax || null === Bx) return;
        const xx = fx(Bx) - Date.now();
        if (xx <= 0 || xx > cx.c) return;
        const px = setTimeout((() => {
          Hx(!1)
        }), xx);
        return () => {
          clearTimeout(px)
        }
      }), [ax, Bx, Hx]);
      const ex = null !== xx && null !== Px && null === Ux;
      (0, Zx.useEffect)((() => {
        if (null === Yx || !ex || Tx.current >= Yx.seq) return;
        const xx = () => Lx.current === Yx.seq && "landingPage" === wx.e.get("gameState"),
          px = setTimeout((() => {
            const px = Ix.current,
              gx = vx.current;
            if (null === px || null === gx || !xx()) return;
            Tx.current = Yx.seq;
            const Zx = Date.now(),
              Ux = jx(gx, Px);
            if (!(Ux || kx(gx, {
                arrival: Yx.kind,
                now: Zx,
                endsAt: px.endsAt,
                playedOnDevice: qx.e.getItem(sx.Eb) > 0
              }))) return void(Cx.current = !1);
            const bx = zx(gx, Zx, px.endsAt);
            ix(xx).then((async xx => {
              const px = Ix.current;
              xx && null !== px && vx.current === gx && (!lx.current || bx || function(xx, px) {
                return qx.e.getItem(rx + xx) === px
              }(Px, gx.shownCount) ? Ux ? Rx(px, gx, Px) && (Cx.current = !1) : await Ax(px, gx, dx.current, Px) && (Cx.current = !1) : function(xx, px) {
                qx.e.setItem(rx + xx, px)
              }(Px, gx.shownCount))
            }))
          }), Mx);
        return () => {
          clearTimeout(px)
        }
      }), [Yx, ex, Px])
    }

    function gp() {
      const {
        userContext: xx
      } = (0, Cx.c)(), px = (0, Nx.usePurchasesAllowed)(), [gx, Ux] = (0, Zx.useState)(ex.m);
      (0, Zx.useEffect)((() => (Ux((0, ex.m)()), (0, ex.o)(Ux))), []);
      const bx = (0, Bx.e)(xx);
      ! function(xx, px, gx) {
        const [Ux, bx] = (0, Zx.useState)(0);
        (0, Zx.useEffect)((() => {
          if (!px || null === xx) return;
          if (null !== gx) return void(0, Bx.B)(xx, (0, ex.g)());
          if (null !== (0, Bx.j)(xx)) return;
          let Zx, Ux = !1;
          return (0, Ix.getBillingClient)().getOfferings(Px).then((px => {
            let {
              offering: gx
            } = px;
            (0, Bx.B)(xx, null === gx ? [] : gx.packages.filter(lx.isPricedPackage))
          }), (xx => {
            console.error("New player deal: loading its prices failed", xx), Ux || (Zx = setTimeout((() => {
              bx((xx => xx + 1))
            }), Gx))
          })), () => {
            Ux = !0, clearTimeout(Zx)
          }
        }), [xx, px, gx, Ux])
      }(bx, null !== (0, Bx.k)(xx) && (px || null !== gx), gx);
      const Fx = (0, Bx.K)();
      return pp(Fx, (0, Bx.k)(xx), xx, bx, gx),
        function() {
          const {
            userContext: xx
          } = (0, Cx.c)(), {
            gameState: px
          } = (0, wx.p)(["gameState"]);
          (0, Zx.useEffect)((() => {
            if ("landingPage" !== px || !xx.isLoggedIn()) return;
            const gx = (0, Bx.i)(xx),
              Zx = (0, Tx.z)((xx => gx.includes(xx.item)));
            null !== Zx && ((0, ax.reportAnalyticsClick)({
              id: "store.login_resume",
              value: Zx.item
            }), (0, Tx.p)({
              mode: "self",
              source: "loginResume",
              highlight: Zx.item
            }))
          }), [xx, px])
        }(),
        function(xx, px, gx) {
          const Px = (0, Zx.useRef)(null);
          (0, Zx.useEffect)((() => {
            if (null === gx || null === xx || null === px || Px.current === gx) return;
            Px.current = gx;
            const Zx = xx.packs[0].pack;
            switch (gx.show) {
              case "popup":
                (0, Bx.t)(px), Vx(xx);
                break;
              case "store":
                (0, Tx.p)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, Tx.p)({
                  mode: "self",
                  source: "loginResume",
                  highlight: Zx.packageId
                });
                break;
              case "bought":
                (0, Tx.p)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, Bx.q)(px), (0, Kx.d)(Zx.gems);
                break;
              case "gift":
                (0, Tx.p)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, Hx.c)()
            }
          }), [gx, xx, px])
        }(Fx, bx, gx), null
    }
  },
  37028: (xx, px, gx) => {
    gx.d(px, {
      d: () => Nx,
      e: () => Ix
    });
    gx(37036);
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(1429),
      Fx = gx(1770),
      fx = gx(4161),
      zx = gx(1693),
      kx = gx(3840),
      sx = gx(4477),
      ax = gx(2866),
      wx = gx(1526);

    function Nx(xx) {
      let {
        endsAt: px,
        className: gx,
        children: Zx
      } = xx;
      return (0, wx.jsxs)("span", {
        className: Ux()("NewPlayerDealClock", gx),
        children: [(0, wx.jsx)(zx.b, {
          name: "hourglass"
        }), (0, wx.jsx)(fx.g, {
          toTime: px
        }), Zx]
      })
    }

    function lx(xx) {
      let {
        offered: px,
        needsLogin: gx,
        busy: Zx,
        highlight: Px,
        lit: fx,
        onBuy: zx
      } = xx;
      const {
        t: Nx
      } = (0, bx.D)(), {
        pack: lx
      } = px, Ix = (0, sx.g)(px.package);
      return (0, wx.jsxs)("div", {
        className: Ux()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: Px
        }),
        children: [(0, wx.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [fx && (0, wx.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, wx.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, wx.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, wx.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, wx.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, wx.jsx)("img", {
            src: ax.d[px.tier],
            alt: "",
            draggable: !1
          }), (0, wx.jsx)("span", {
            className: "NewPlayerDealTag",
            children: Nx("newPlayerDeal:tag")
          })]
        }), (0, wx.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, wx.jsx)(kx.d, {
            className: "NewPlayerDealPackAmount",
            amount: lx.gems
          }), (0, wx.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: Nx("newPlayerDeal:split", {
              usual: lx.usualGems.toLocaleString(),
              bonus: (lx.gems - lx.usualGems).toLocaleString()
            })
          })]
        }), (0, wx.jsx)(Fx.p, {
          className: "NewPlayerDealBuy",
          loading: Zx,
          onClick: zx,
          ariaLabel: Nx("newPlayerDeal:buyLabel", {
            amount: lx.gems.toLocaleString(),
            price: Ix
          }),
          children: Nx(gx ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: Ix
          })
        })]
      })
    }

    function Ix(xx) {
      let {
        view: px,
        needsLogin: gx,
        busy: Px,
        highlight: Fx,
        lit: fx = !1,
        limitBelow: zx = !0,
        onBuy: kx
      } = xx;
      const {
        t: sx
      } = (0, bx.D)();
      return (0, wx.jsxs)("div", {
        className: Ux()("NewPlayerDealPacks", px.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [px.packs.map(((xx, px) => (0, wx.jsxs)(Zx.Fragment, {
          children: [px > 0 && (0, wx.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, wx.jsx)("i", {})
          }), (0, wx.jsx)(lx, {
            offered: xx,
            needsLogin: gx,
            busy: Px,
            highlight: Fx === xx.pack.packageId,
            lit: fx,
            onBuy: () => {
              kx(xx)
            }
          })]
        }, xx.pack.packageId))), zx && (0, wx.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, wx.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: sx("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  37045: (xx, px, gx) => {
    gx.d(px, {
      d: () => hx,
      g: () => ox
    });
    gx(37036);
    var Zx = gx(4244),
      Px = gx(1812),
      Ux = gx(4239),
      bx = gx(4280),
      Fx = gx(4306),
      fx = gx(4259),
      zx = gx(1429),
      kx = gx(1648),
      sx = gx(1369),
      ax = gx(1770),
      wx = gx(1693),
      Nx = gx(3840),
      lx = gx(4191),
      Ix = gx(4137),
      cx = gx(4144),
      vx = gx(4150),
      dx = gx(1526);
    const Yx = new Fx.d(fx.getBillingClient, fx.addPurchaseRecordListener);

    function qx(xx, px) {
      null !== xx && (0, Ix.m)(xx) || ((0, Px.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${px.pack.packageId}`
      }), null !== xx && (0, Ix.q)(xx), hx(px.pack.gems))
    }

    function hx(xx) {
      kx.NotificationProvider.showCustomPopup({
        body: px => (0, dx.jsx)(nx, {
          gems: xx,
          close: px
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function nx(xx) {
      let {
        gems: px,
        close: gx
      } = xx;
      const {
        t: Zx
      } = (0, zx.D)();
      return (0, dx.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, dx.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, dx.jsx)(wx.b, {
            name: "circle-check"
          }), (0, dx.jsx)(Nx.d, {
            amount: px
          }), (0, dx.jsx)("span", {
            children: Zx("newPlayerDeal:added")
          })]
        }), (0, dx.jsx)(ax.p, {
          className: "NewPlayerDealAddedOk",
          onClick: gx,
          children: Zx("general:ok")
        })]
      })
    }

    function ox(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: gx
      } = (0, sx.c)(), Px = (xx, gx) => {
        px(), (0, Ux.d)(xx, gx, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: Fx,
        notice: zx,
        buy: kx
      } = (0, bx.b)(Px), ax = (0, fx.usePageBillingEligible)(gx), wx = (0, cx.m)(), Nx = null === wx ? !ax : wx.guest && !gx.isLoggedIn();
      return {
        purchaseUnderWay: Fx,
        notice: zx,
        needsLogin: Nx,
        buyPack: function(px, Ux) {
          (0, Ix.z)("new_player_deal.buy", (0, vx.b)(px.arm, xx, Ux.pack.packageId)), null === wx ? kx(function(xx) {
            return {
              sku: xx.pack.packageId,
              tier: xx.tier,
              amount: xx.pack.gems,
              bonusPercent: 0,
              package: xx.package
            }
          }(Ux), null, "newPlayerDeal", {
            followPending: !1
          }).then((xx => {
            ! function(xx, px, gx) {
              const Px = (0, Ix.e)(px);
              switch (xx.kind) {
                case "completed":
                  qx(Px, gx);
                  break;
                case "pending":
                case "blocked":
                  Yx.followForPage(xx.intentId, (() => {
                    lx.premiumCurrencyWalletStore.refresh(), qx(Px, gx)
                  }));
                  break;
                case "unknownPackage":
                  (0, Ix.F)(px, null);
                  break;
                case "failed":
                  xx.errorKey === Zx.c.newPlayerDealUnavailable && (0, Ix.F)(px, null)
              }
            }(xx, gx, Ux)
          })) : Nx ? Px(Ux.pack.packageId, null) : qx((0, Ix.e)(gx), Ux)
        }
      }
    }
  },
  37036: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);