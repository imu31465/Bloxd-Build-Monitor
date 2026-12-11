export const id = 266;
export const ids = [266];
export const modules = {
  40288: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => KE
    });
    var Kx = Hx(76);
    const rx = "newPlayerDeal",
      vx = 36e5,
      Bx = [4, 12, 20, 20, 30];
    const ox = 12 * vx;

    function fx(xx) {
      return xx - ox
    }

    function cx(xx, Ex, Hx) {
      const Kx = fx(Hx);
      return Ex >= Kx && Ex < Hx && (null === xx.lastShownAt || xx.lastShownAt < Kx)
    }

    function Tx(xx, Ex) {
      const {
        arrival: Hx,
        now: Kx,
        endsAt: rx,
        playedOnDevice: ox
      } = Ex;
      return !(Kx >= rx || !ox) && (!(!cx(xx, Kx, rx) && 0 !== xx.shownCount && null !== xx.lastShownAt) || "open" === Hx && Kx - xx.lastShownAt >= (fx = xx.shownCount, Bx[Math.min(Math.max(fx, 1), Bx.length) - 1] * vx));
      var fx
    }
    var px = Hx(452),
      hx = Hx(1811),
      Px = Hx(25),
      Zx = Hx(2513),
      jx = Hx(4419),
      Yx = Hx(4428),
      Sx = Hx(2457),
      dx = Hx(1404),
      Gx = Hx(1331);
    var ux = Hx(1662),
      ax = Hx(42),
      Rx = Hx(1171),
      tx = Hx(4259),
      Ax = Hx(1667),
      bx = Hx(4266),
      Qx = Hx(2975),
      nx = Hx(1326),
      wx = Hx(6208),
      Dx = Hx(4311),
      Fx = Hx(4316),
      Xx = Hx(1391),
      qx = Hx(1772),
      gx = Hx(1505),
      Vx = Hx(4646),
      Ix = Hx(37581),
      lx = Hx(4325),
      yx = Hx(37590),
      Ux = Hx(1482);

    function kx(xx) {
      let {
        shownView: Ex,
        close: Hx,
        shownAt: rx
      } = xx;
      const {
        t: vx
      } = (0, Xx.J)(), Bx = (0, Dx.T)(), {
        purchaseUnderWay: ox,
        notice: fx,
        needsLogin: cx,
        buyPack: Tx
      } = (0, yx.g)("popup", (() => {
        Hx(!1)
      })), px = null === Bx;
      (0, Kx.useEffect)((() => {
        px && Hx(!1)
      }), [px, Hx]);
      const hx = null !== Bx && void 0 !== Bx ? Bx : Ex;
      (0, Kx.useLayoutEffect)((() => {
        rx.current = performance.now()
      }), [rx]);
      const Px = xx => {
        (0, lx.f)(rx.current, performance.now()) || xx()
      };
      return (0, Ux.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, Ux.jsx)(gx.e, {
          children: vx("newPlayerDeal:title")
        }), (0, Ux.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: vx("newPlayerDeal:samePrice")
        }), (0, Ux.jsx)(Ix.d, {
          className: "NewPlayerDealClockBig",
          endsAt: hx.endsAt,
          children: (0, Ux.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: vx("newPlayerDeal:limit")
          })
        }), (0, Ux.jsx)(Ix.g, {
          view: hx,
          needsLogin: cx,
          busy: ox,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: xx => {
            Px((() => {
              Tx(hx, xx)
            }))
          }
        }), (0, Ux.jsx)(Vx.e, {
          notice: fx,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        }), (0, Ux.jsx)(qx.i, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            Px((() => {
              Hx(!0)
            }))
          },
          children: vx("newPlayerDeal:noThanks")
        })]
      })
    }

    function Mx(xx) {
      let {
        arm: Ex,
        children: Hx
      } = xx;
      return (0, Kx.useEffect)((() => {
        (0, Dx.L)(!0)
      }), []), (0, Dx.X)(Ex, "popup"), Hx
    }

    function Jx(xx) {
      let Ex = null;
      const Hx = {
        current: 1 / 0
      };
      let Kx = () => {};
      ux.NotificationProvider.showCustomPopup({
        body: rx => (Kx = rx, (0, Ux.jsx)(Mx, {
          arm: xx.arm,
          children: (0, Ux.jsx)(kx, {
            shownView: xx,
            close: xx => {
              Ex ??= xx, rx()
            },
            shownAt: Hx
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, lx.f)(Hx.current, performance.now()) || Kx()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((Hx => {
        (0, Dx.L)(!1), !1 !== Ex && "notificationTornDown" !== Hx && (0, Dx.H)("new_player_deal.close", (0, lx.b)(xx.arm, "popup"))
      }))
    }
    const ex = 2500,
      mx = 6e4;
    const Lx = 500,
      Ox = 6e4;

    function Wx(xx) {
      const Ex = Date.now() + Ox;
      return new Promise((Hx => {
        const Kx = () => {
          xx() ? (0, bx.g)() || ux.NotificationProvider.hasPopup() || (0, Ax.m)() || (0, Dx.t)() || null !== Px.d.get("openEverythingMenuName") ? Date.now() > Ex ? Hx(!1) : setTimeout(Kx, Lx) : Hx(!0) : Hx(!1)
        };
        Kx()
      }))
    }
    const ix = "newPlayerDealPointerDeferred_";
    let zx = !1,
      Nx = null;

    function Cx(xx, Ex) {
      var Hx;
      return (null === (Hx = Nx) || void 0 === Hx ? void 0 : Hx.accountId) === Ex && Nx.shownCount === xx.shownCount
    }

    function sx(xx, Ex, Hx) {
      return !!Cx(Ex, Hx) && (Nx = null, (0, Dx.z)(Hx), Jx(xx), !0)
    }
    async function xE(xx, Ex, Hx, Kx) {
      if (zx) return !1;
      let rx;
      zx = !0;
      try {
        rx = await async function(xx) {
          const {
            newPlayerDeal: Ex,
            counted: Hx
          } = await (0, Gx.postJsonWithMetricsCookiesAndJsonResponse)(`${dx.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: xx
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: Ex,
            counted: !0 === Hx
          }
        }(Ex.shownCount)
      } catch (vx) {
        return console.error("New player deal: counting a showing of its popup failed", vx), !1
      } finally {
        zx = !1
      }
      return (0, Dx.N)(Hx, rx.newPlayerDeal), rx.counted && null !== rx.newPlayerDeal && (Nx = {
        accountId: Kx,
        shownCount: rx.newPlayerDeal.shownCount
      }, "landingPage" === Px.d.get("gameState") && sx(xx, rx.newPlayerDeal, Kx)), !0
    }
    let EE = null;

    function HE(xx, Ex, Hx, rx, vx) {
      var Bx;
      const {
        gameState: ox
      } = (0, Px.j)(["gameState"]), hx = "landingPage" === ox, {
        pointing: Zx
      } = (0, tx.j)(), jx = (0, Kx.useRef)(Zx);
      jx.current = Zx;
      const Yx = (0, Kx.useRef)(xx);
      Yx.current = xx;
      const dx = (0, Kx.useRef)(Ex);
      dx.current = Ex;
      const Gx = (0, Kx.useRef)(Hx);
      Gx.current = Hx;
      const [ux, Ax] = (0, Kx.useState)(null), bx = (0, Kx.useRef)(0), Qx = (0, Kx.useRef)(0), nx = (0, Kx.useRef)(!1), wx = (0, Kx.useCallback)((xx => {
        "open" === function(xx) {
          const Ex = xx ? (0, Rx.getVisitSessionId)() : (0, Rx.peekVisitSessionId)(),
            Hx = null !== Ex && Ex === EE ? "return" : "open";
          return EE = Ex, Hx
        }(xx) && (nx.current = !0), bx.current++, Ax({
          seq: bx.current,
          kind: nx.current ? "open" : "return"
        })
      }), []);
      (0, Kx.useEffect)((() => {
        if (!hx) return void Ax(null);
        wx(!0);
        const xx = () => {
          "visible" === document.visibilityState && wx(!0)
        };
        return document.addEventListener("visibilitychange", xx), () => {
          document.removeEventListener("visibilitychange", xx)
        }
      }), [hx, wx]);
      const Dx = null !== (Bx = null === xx || void 0 === xx ? void 0 : xx.endsAt) && void 0 !== Bx ? Bx : null;
      (0, Kx.useEffect)((() => {
        if (!hx || null === Dx) return;
        const xx = fx(Dx) - Date.now();
        if (xx <= 0 || xx > Sx.b) return;
        const Ex = setTimeout((() => {
          wx(!1)
        }), xx);
        return () => {
          clearTimeout(Ex)
        }
      }), [hx, Dx, wx]);
      const Fx = null !== xx && null !== rx && null === vx;
      (0, Kx.useEffect)((() => {
        if (null === ux || !Fx || Qx.current >= ux.seq) return;
        const xx = () => bx.current === ux.seq && "landingPage" === Px.d.get("gameState"),
          Ex = setTimeout((() => {
            const Ex = Yx.current,
              Hx = dx.current;
            if (null === Ex || null === Hx || !xx()) return;
            Qx.current = ux.seq;
            const Kx = Date.now(),
              vx = Cx(Hx, rx);
            if (!(vx || Tx(Hx, {
                arrival: ux.kind,
                now: Kx,
                endsAt: Ex.endsAt,
                playedOnDevice: ax.j.getItem(px.Mb) > 0
              }))) return void(nx.current = !1);
            const Bx = cx(Hx, Kx, Ex.endsAt);
            Wx(xx).then((async xx => {
              const Ex = Yx.current;
              xx && null !== Ex && dx.current === Hx && (!jx.current || Bx || function(xx, Ex) {
                return ax.j.getItem(ix + xx) === Ex
              }(rx, Hx.shownCount) ? vx ? sx(Ex, Hx, rx) && (nx.current = !1) : await xE(Ex, Hx, Gx.current, rx) && (nx.current = !1) : function(xx, Ex) {
                ax.j.setItem(ix + xx, Ex)
              }(rx, Hx.shownCount))
            }))
          }), ex);
        return () => {
          clearTimeout(Ex)
        }
      }), [ux, Fx, rx])
    }

    function KE() {
      const {
        userContext: xx
      } = (0, nx.c)(), Ex = (0, Zx.usePurchasesAllowed)(), [Hx, vx] = (0, Kx.useState)(Fx.n);
      (0, Kx.useEffect)((() => (vx((0, Fx.n)()), (0, Fx.p)(vx))), []);
      const Bx = (0, Dx.c)(xx);
      ! function(xx, Ex, Hx) {
        const [vx, Bx] = (0, Kx.useState)(0);
        (0, Kx.useEffect)((() => {
          if (!Ex || null === xx) return;
          if (null !== Hx) return void(0, Dx.J)(xx, (0, Fx.g)());
          if (null !== (0, Dx.g)(xx)) return;
          let Kx, vx = !1;
          return (0, Yx.getBillingClient)().getOfferings(rx).then((Ex => {
            let {
              offering: Hx
            } = Ex;
            (0, Dx.J)(xx, null === Hx ? [] : Hx.packages.filter(jx.isPricedPackage))
          }), (xx => {
            console.error("New player deal: loading its prices failed", xx), vx || (Kx = setTimeout((() => {
              Bx((xx => xx + 1))
            }), mx))
          })), () => {
            vx = !0, clearTimeout(Kx)
          }
        }), [xx, Ex, Hx, vx])
      }(Bx, null !== (0, Dx.k)(xx) && (Ex || null !== Hx), Hx);
      const ox = (0, Dx.T)();
      return HE(ox, (0, Dx.k)(xx), xx, Bx, Hx),
        function() {
          const {
            userContext: xx
          } = (0, nx.c)(), {
            gameState: Ex
          } = (0, Px.j)(["gameState"]);
          (0, Kx.useEffect)((() => {
            if ("landingPage" !== Ex || !xx.isLoggedIn()) return;
            const Hx = (0, Dx.d)(xx),
              Kx = (0, Qx.J)((xx => Hx.includes(xx.item)));
            null !== Kx && ((0, hx.reportAnalyticsClick)({
              id: "store.login_resume",
              value: Kx.item
            }), (0, Qx.t)({
              mode: "self",
              source: "loginResume",
              highlight: Kx.item
            }))
          }), [xx, Ex])
        }(),
        function(xx, Ex, Hx) {
          const rx = (0, Kx.useRef)(null);
          (0, Kx.useEffect)((() => {
            if (null === Hx || null === xx || null === Ex || rx.current === Hx) return;
            rx.current = Hx;
            const Kx = xx.packs[0].pack;
            switch (Hx.show) {
              case "popup":
                (0, Dx.z)(Ex), Jx(xx);
                break;
              case "store":
                (0, Qx.t)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, Qx.t)({
                  mode: "self",
                  source: "loginResume",
                  highlight: Kx.packageId
                });
                break;
              case "bought":
                (0, Qx.t)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, Dx.x)(Ex), (0, yx.d)(Kx.gems);
                break;
              case "gift":
                (0, Qx.t)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, wx.f)()
            }
          }), [Hx, xx, Ex])
        }(ox, Bx, Hx), null
    }
  },
  37581: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => jx,
      g: () => Sx
    });
    Hx(37583);
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(1391),
      ox = Hx(1475),
      fx = Hx(1772),
      cx = Hx(4338),
      Tx = Hx(1700),
      px = Hx(3992),
      hx = Hx(4634),
      Px = Hx(2982),
      Zx = Hx(1482);

    function jx(xx) {
      let {
        endsAt: Ex,
        className: Hx,
        children: Kx
      } = xx;
      return (0, Zx.jsxs)(ox.b, {
        level: 2,
        as: "span",
        className: vx()("NewPlayerDealClock", Hx),
        children: [(0, Zx.jsx)(Tx.c, {
          name: "hourglass"
        }), (0, Zx.jsx)(cx.g, {
          toTime: Ex
        }), Kx]
      })
    }

    function Yx(xx) {
      let {
        offered: Ex,
        needsLogin: Hx,
        busy: Kx,
        highlight: rx,
        lit: cx,
        onBuy: Tx
      } = xx;
      const {
        t: jx
      } = (0, Bx.J)(), {
        pack: Yx
      } = Ex, Sx = (0, hx.f)(Ex.package), dx = jx("newPlayerDeal:split", {
        usual: Yx.usualGems.toLocaleString(),
        bonus: (Yx.gems - Yx.usualGems).toLocaleString()
      });
      return (0, Zx.jsxs)(ox.b, {
        level: 2,
        className: vx()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: rx
        }),
        children: [(0, Zx.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [cx && (0, Zx.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, Zx.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, Zx.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Zx.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Zx.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, Zx.jsx)("img", {
            src: Px.b[Ex.tier],
            alt: "",
            draggable: !1
          }), (0, Zx.jsx)(ox.b, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: jx("newPlayerDeal:tag")
          })]
        }), (0, Zx.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, Zx.jsx)(px.c, {
            className: "NewPlayerDealPackAmount",
            amount: Yx.gems
          }), cx && (0, Zx.jsx)(ox.b, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: dx
          }), !cx && (0, Zx.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: dx
          })]
        }), (0, Zx.jsx)(fx.m, {
          className: "NewPlayerDealBuy",
          loading: Kx,
          onClick: Tx,
          ariaLabel: jx("newPlayerDeal:buyLabel", {
            amount: Yx.gems.toLocaleString(),
            price: Sx
          }),
          children: jx(Hx ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: Sx
          })
        })]
      })
    }

    function Sx(xx) {
      let {
        view: Ex,
        needsLogin: Hx,
        busy: rx,
        highlight: fx,
        lit: cx = !1,
        limitBelow: Tx = !0,
        onBuy: px
      } = xx;
      const {
        t: hx
      } = (0, Bx.J)();
      return (0, Zx.jsxs)("div", {
        className: vx()("NewPlayerDealPacks", Ex.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [Ex.packs.map(((xx, Ex) => (0, Zx.jsxs)(Kx.Fragment, {
          children: [Ex > 0 && (0, Zx.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, Zx.jsx)("i", {})
          }), (0, Zx.jsx)(Yx, {
            offered: xx,
            needsLogin: Hx,
            busy: rx,
            highlight: fx === xx.pack.packageId,
            lit: cx,
            onBuy: () => {
              px(xx)
            }
          })]
        }, xx.pack.packageId))), Tx && (0, Zx.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, Zx.jsx)(ox.b, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: hx("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  37590: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Rx,
      g: () => Ax
    });
    Hx(37583);
    var Kx = Hx(4414),
      rx = Hx(1811),
      vx = Hx(4404),
      Bx = Hx(4459),
      ox = Hx(4486),
      fx = Hx(4428),
      cx = Hx(1391),
      Tx = Hx(1662),
      px = Hx(1326),
      hx = Hx(1772),
      Px = Hx(1700),
      Zx = Hx(3992),
      jx = Hx(4353),
      Yx = Hx(4311),
      Sx = Hx(4316),
      dx = Hx(4325),
      Gx = Hx(1482);
    const ux = new ox.c(fx.getBillingClient, fx.addPurchaseRecordListener);

    function ax(xx, Ex) {
      null !== xx && (0, Yx.q)(xx) || ((0, rx.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${Ex.pack.packageId}`
      }), null !== xx && (0, Yx.x)(xx), Rx(Ex.pack.gems))
    }

    function Rx(xx) {
      Tx.NotificationProvider.showCustomPopup({
        body: Ex => (0, Gx.jsx)(tx, {
          gems: xx,
          close: Ex
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function tx(xx) {
      let {
        gems: Ex,
        close: Hx
      } = xx;
      const {
        t: Kx
      } = (0, cx.J)();
      return (0, Gx.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, Gx.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, Gx.jsx)(Px.c, {
            name: "circle-check"
          }), (0, Gx.jsx)(Zx.c, {
            amount: Ex
          }), (0, Gx.jsx)("span", {
            children: Kx("newPlayerDeal:added")
          })]
        }), (0, Gx.jsx)(hx.m, {
          className: "NewPlayerDealAddedOk",
          onClick: Hx,
          children: Kx("general:ok")
        })]
      })
    }

    function Ax(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: Hx
      } = (0, px.c)(), rx = (xx, Hx) => {
        Ex(), (0, vx.b)(xx, Hx, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: ox,
        notice: cx,
        buy: Tx
      } = (0, Bx.c)(rx), hx = (0, fx.usePageBillingEligible)(Hx), Px = (0, Sx.n)(), Zx = null === Px ? !hx : Px.guest && !Hx.isLoggedIn();
      return {
        purchaseUnderWay: ox,
        notice: cx,
        needsLogin: Zx,
        buyPack: function(Ex, vx) {
          (0, Yx.H)("new_player_deal.buy", (0, dx.b)(Ex.arm, xx, vx.pack.packageId)), null === Px ? Tx(function(xx) {
            return {
              sku: xx.pack.packageId,
              tier: xx.tier,
              amount: xx.pack.gems,
              bonusPercent: 0,
              package: xx.package
            }
          }(vx), null, "newPlayerDeal", {
            followPending: !1
          }).then((xx => {
            ! function(xx, Ex, Hx) {
              const rx = (0, Yx.c)(Ex);
              switch (xx.kind) {
                case "completed":
                  ax(rx, Hx);
                  break;
                case "pending":
                case "blocked":
                  ux.followForPage(xx.intentId, (() => {
                    jx.premiumCurrencyWalletStore.refresh(), ax(rx, Hx)
                  }));
                  break;
                case "unknownPackage":
                  (0, Yx.N)(Ex, null);
                  break;
                case "failed":
                  xx.errorKey === Kx.d.newPlayerDealUnavailable && (0, Yx.N)(Ex, null)
              }
            }(xx, Hx, vx)
          })) : Zx ? rx(vx.pack.packageId, null) : ax((0, Yx.c)(Hx), vx)
        }
      }
    }
  },
  37583: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);