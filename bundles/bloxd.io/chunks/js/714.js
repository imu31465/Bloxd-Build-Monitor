export const id = 714;
export const ids = [714];
export const modules = {
  67653: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      WorldCodeAiOutOfUsage: () => nx
    });
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(1429),
      Fx = gx(1770),
      fx = gx(2570),
      zx = gx(1363),
      kx = gx(1693),
      sx = gx(56876),
      ax = gx(56868),
      wx = gx(1834),
      Nx = gx(1376),
      lx = gx(4191);
    const Ix = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(xx, px) {
        const gx = await Nx.userContextManager.getCurrentUserContext(),
          Zx = this.unanswered.get(gx.whamm),
          Px = (null === Zx || void 0 === Zx ? void 0 : Zx.gems) === xx && Zx.usagePointsPerGem === px ? Zx : {
            purchaseId: crypto.randomUUID(),
            gems: xx,
            usagePointsPerGem: px
          };
        let Ux;
        this.unanswered.set(gx.whamm, Px);
        try {
          Ux = await wx.e.makeSocialApiRequest("/social/super-bot-xd/top-up", gx, Px, {
            retries: 2
          })
        } catch (bx) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", bx), Ux = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== Ux.outcome && "unreachable" !== Ux.outcome && this.unanswered.get(gx.whamm) === Px && this.unanswered.delete(gx.whamm), Ux.outcome) {
          case "toppedUp": {
            lx.premiumCurrencyWalletStore.refresh();
            const xx = await sx.O.refresh({
              fresh: !0
            });
            return {
              ...Ux,
              usageLeft: null === xx ? null : (0, sx.N)(xx)
            }
          }
          case "notEnoughGems":
            await lx.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await sx.O.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            lx.premiumCurrencyWalletStore.refresh(), sx.O.refresh()
        }
        return Ux
      }
    };
    var cx = gx(56903),
      vx = gx(2074),
      dx = gx(3840),
      Yx = gx(1526);
    const qx = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function hx(xx) {
      let {
        title: px,
        typedGems: gx,
        usagePointsPerGem: Px,
        topUp: fx,
        extraButton: zx,
        onToppedUp: kx,
        onNotEnoughGems: sx
      } = xx;
      const {
        t: wx
      } = (0, bx.D)(), Nx = (0, lx.usePremiumCurrencyBalance)(), Ix = (0, Zx.useRef)(null), [cx, hx] = (0, Zx.useState)(null === gx ? null : String(gx)), nx = null !== cx && void 0 !== cx ? cx : String(function(xx) {
        return Math.max(ax.k, Math.min(100, null !== xx && void 0 !== xx ? xx : 100))
      }(Nx));
      (0, Zx.useEffect)((() => {
        null === cx && null !== Nx && null !== Ix.current && (Ix.current.value = nx, hx(nx))
      }), [cx, Nx, nx]);
      const [ox, Lx] = (0, Zx.useState)(!1), [Tx, Cx] = (0, Zx.useState)(null), Hx = function(xx) {
        return /^\d+$/.test(xx.trim()) ? Number(xx.trim()) : 0
      }(nx), Bx = Hx < ax.k, ex = async () => {
        if (Bx || null === Px || ox) return;
        Lx(!0), Cx(null), hx(nx);
        const xx = await fx.buy(Hx, Px);
        switch (Lx(!1), xx.outcome) {
          case "toppedUp":
            return void kx(xx.usageLeft);
          case "notEnoughGems":
            return void sx(Hx);
          default:
            Cx(xx.outcome)
        }
      };
      return (0, Yx.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, Yx.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, Yx.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: px
          }), (0, Yx.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [wx("superBotXdTopUp:youHave"), " ", (0, Yx.jsx)(dx.d, {
              className: "WorldCodeAiGemAmount",
              amount: Nx
            })]
          })]
        }), (0, Yx.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, Yx.jsx)(dx.g, {
            className: "WorldCodeAiTopUpGem"
          }), (0, Yx.jsx)(vx.d, {
            domRef: Ix,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: nx,
            ariaLabel: wx("superBotXdTopUp:gemsToSpend"),
            onValueChange: xx => {
              hx(xx), Cx(null)
            },
            onEnter: () => {
              ex()
            }
          }), null !== Px && (0, Yx.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: wx("superBotXdTopUp:usagePreview", {
              usage: (Xx = Hx * Px, (Math.round(100 * Xx) / 100).toLocaleString())
            })
          })]
        }), (0, Yx.jsx)("div", {
          className: Ux()("WorldCodeAiTopUpRule", Bx && "WorldCodeAiTopUpRule-warning"),
          children: wx("superBotXdTopUp:rule", {
            min: ax.k
          })
        }), null === Px && (0, Yx.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: wx("superBotXdTopUp:notSold")
        }), null !== Tx && null !== Px && (0, Yx.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: wx(qx[Tx])
        }), (0, Yx.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [zx, (0, Yx.jsx)(Fx.p, {
            className: "WorldCodeAiTopUpBuy",
            disabled: Bx || null === Px,
            loading: ox,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              ex()
            },
            children: (0, Yx.jsxs)("span", {
              className: Ux()("WorldCodeAiTopUpBuyLabel", ox && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [wx("superBotXdTopUp:topUp"), (0, Yx.jsx)("span", {
                children: "\xb7"
              }), (0, Yx.jsx)(dx.d, {
                amount: Hx
              })]
            })
          })]
        })]
      });
      var Xx
    }
    gx(67656);

    function nx(xx) {
      var px;
      let {
        kind: gx,
        typedGems: Px,
        onGetHyperRank: ax,
        onNotEnoughGems: wx,
        onUseBotXd: Nx,
        onAsk: lx
      } = xx;
      const {
        t: vx
      } = (0, bx.D)(), dx = (0, sx.P)(), {
        status: qx,
        canBuySuperRank: nx
      } = dx, ox = "ok" === (null === (px = (0, cx.o)()) || void 0 === px ? void 0 : px.availability), Lx = (0, zx.m)(), [Tx, Cx] = (0, Zx.useState)(null);
      if (null !== Tx) return (0, Yx.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, Yx.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, Yx.jsx)(kx.b, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, Yx.jsx)("span", {
            children: null === Tx.usageLeft ? vx("superBotXdTopUp:doneNoCount") : vx("superBotXdTopUp:done", {
              left: Tx.usageLeft
            })
          })]
        }), (0, Yx.jsx)(Fx.p, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: lx,
          children: vx("superBotXdTopUp:ask")
        })]
      });
      const Hx = (0, sx.K)(qx, dx),
        Bx = (xx, px) => (0, Yx.jsx)(hx, {
          title: xx,
          typedGems: Px,
          usagePointsPerGem: Hx ? qx.usagePointsPerGem : null,
          topUp: Ix,
          onToppedUp: xx => {
            Cx({
              usageLeft: xx
            })
          },
          onNotEnoughGems: wx,
          extraButton: px && ex
        }),
        ex = ox && (0, Yx.jsx)(Fx.j, {
          analyticsClick: {
            id: "ai_helper.super_bot_use_bot_xd"
          },
          onClick: Nx,
          children: vx("superBotXdTopUp:useBotXd")
        }),
        Xx = (0, Yx.jsxs)(Fx.w, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: ax,
          children: [(0, Yx.jsx)(fx.c, {}), " ", vx("homePage:getHyperRank")]
        }),
        yx = "outOfUsage" === gx && !1 === (null === qx || void 0 === qx ? void 0 : qx.isSuper) && !0 === nx,
        Dx = yx && Hx,
        Jx = null !== qx && void 0 !== qx && qx.isSuper ? (0, sx.J)(qx.resetsAt, Date.now()) : null;
      return (0, Yx.jsxs)("div", {
        className: Ux()("WorldCodeAiOutOfUsage", Dx && !Lx && "WorldCodeAiOutOfUsage-columns"),
        children: [yx && (0, Yx.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: vx("noUsageLeft" === qx.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), yx && Lx && (0, Yx.jsxs)(Yx.Fragment, {
          children: [(0, Yx.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [Xx, (0, Yx.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: vx("superBotXdTopUp:hyperRankPitch")
            })]
          }), Dx && (0, Yx.jsxs)(Yx.Fragment, {
            children: [(0, Yx.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: vx("superBotXdTopUp:or")
            }), Bx(vx("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), yx && !Lx && (0, Yx.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, Yx.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, Yx.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, Yx.jsx)(fx.c, {}), " ", vx("homePage:hyperRank")]
            }), (0, Yx.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: vx("superBotXdTopUp:hyperRankPitch")
            }), (0, Yx.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: Xx
            })]
          }), Dx && (0, Yx.jsxs)(Yx.Fragment, {
            children: [(0, Yx.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: vx("superBotXdTopUp:or")
            }), (0, Yx.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: Bx(vx("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), yx && ox && (0, Yx.jsx)("div", {
          className: "WorldCodeAiOutOfUsageButton",
          children: ex
        }), "topUp" === gx && Bx(vx("superBotXdTopUp:topUpTitle"), !1), !yx && "outOfUsage" === gx && (0, Yx.jsxs)(Yx.Fragment, {
          children: [(0, Yx.jsx)("div", {
            className: "WorldCodeAiOutOfUsageTitle SmallTextBold",
            children: vx("superBotXdTopUp:outOfUsageTitle")
          }), (0, Yx.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, Yx.jsx)(kx.b, {
              name: "hourglass"
            }), (0, Yx.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, Yx.jsx)("b", {
                children: vx(null !== qx && void 0 !== qx && qx.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== Jx && (0, Yx.jsx)("span", {
                children: Jx
              })]
            })]
          }), Bx(vx("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  67656: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);