export const id = 369;
export const ids = [369];
export const modules = {
  64853: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      WorldCodeAiOutOfUsage: () => bx
    });
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(1391),
      ox = Hx(1772),
      fx = Hx(2589),
      cx = Hx(1505),
      Tx = Hx(1319),
      px = Hx(1700),
      hx = Hx(53722),
      Px = Hx(53716),
      Zx = Hx(1834),
      jx = Hx(1331),
      Yx = Hx(4353);
    const Sx = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(xx, Ex) {
        const Hx = await jx.userContextManager.getCurrentUserContext(),
          Kx = this.unanswered.get(Hx.whamm),
          rx = (null === Kx || void 0 === Kx ? void 0 : Kx.gems) === xx && Kx.usagePointsPerGem === Ex ? Kx : {
            purchaseId: crypto.randomUUID(),
            gems: xx,
            usagePointsPerGem: Ex
          };
        let vx;
        this.unanswered.set(Hx.whamm, rx);
        try {
          vx = await Zx.d.makeSocialApiRequest("/social/super-bot-xd/top-up", Hx, rx, {
            retries: 2
          })
        } catch (Bx) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", Bx), vx = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== vx.outcome && "unreachable" !== vx.outcome && this.unanswered.get(Hx.whamm) === rx && this.unanswered.delete(Hx.whamm), vx.outcome) {
          case "toppedUp": {
            Yx.premiumCurrencyWalletStore.refresh();
            const xx = await hx._.refresh({
              fresh: !0
            });
            return {
              ...vx,
              usageLeft: null === xx ? null : (0, hx.X)(xx)
            }
          }
          case "notEnoughGems":
            await Yx.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await hx._.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            Yx.premiumCurrencyWalletStore.refresh(), hx._.refresh()
        }
        return vx
      }
    };
    var dx = Hx(53754),
      Gx = Hx(2105),
      ux = Hx(3992),
      ax = Hx(1482);
    const Rx = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function tx(xx) {
      let {
        title: Ex,
        typedGems: Hx,
        usagePointsPerGem: rx,
        topUp: fx,
        extraButtons: cx,
        onToppedUp: Tx,
        onNotEnoughGems: px
      } = xx;
      const {
        t: hx
      } = (0, Bx.J)(), Zx = (0, Yx.usePremiumCurrencyBalance)(), jx = (0, Kx.useRef)(null), [Sx, dx] = (0, Kx.useState)(null === Hx ? null : String(Hx)), tx = null !== Sx && void 0 !== Sx ? Sx : String(function(xx) {
        return Math.max(Px.j, Math.min(100, null !== xx && void 0 !== xx ? xx : 100))
      }(Zx));
      (0, Kx.useEffect)((() => {
        null === Sx && null !== Zx && null !== jx.current && (jx.current.value = tx, dx(tx))
      }), [Sx, Zx, tx]);
      const [Ax, bx] = (0, Kx.useState)(!1), [Qx, nx] = (0, Kx.useState)(null), wx = function(xx) {
        return /^\d+$/.test(xx.trim()) ? Number(xx.trim()) : 0
      }(tx), Dx = wx < Px.j, Fx = async () => {
        if (Dx || null === rx || Ax) return;
        bx(!0), nx(null), dx(tx);
        const xx = await fx.buy(wx, rx);
        switch (bx(!1), xx.outcome) {
          case "toppedUp":
            return void Tx(xx.usageLeft);
          case "notEnoughGems":
            return void px(wx);
          default:
            nx(xx.outcome)
        }
      };
      return (0, ax.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, ax.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, ax.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: Ex
          }), (0, ax.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [hx("superBotXdTopUp:youHave"), " ", (0, ax.jsx)(ux.c, {
              className: "WorldCodeAiGemAmount",
              amount: Zx
            })]
          })]
        }), (0, ax.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, ax.jsx)(ux.f, {
            className: "WorldCodeAiTopUpGem"
          }), (0, ax.jsx)(Gx.b, {
            domRef: jx,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: tx,
            ariaLabel: hx("superBotXdTopUp:gemsToSpend"),
            onValueChange: xx => {
              dx(xx), nx(null)
            },
            onEnter: () => {
              Fx()
            }
          }), null !== rx && (0, ax.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: hx("superBotXdTopUp:usagePreview", {
              usage: (Xx = wx * rx, (Math.round(100 * Xx) / 100).toLocaleString())
            })
          })]
        }), (0, ax.jsx)("div", {
          className: vx()("WorldCodeAiTopUpRule", Dx && "WorldCodeAiTopUpRule-warning"),
          children: hx("superBotXdTopUp:rule", {
            min: Px.j
          })
        }), null === rx && (0, ax.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: hx("superBotXdTopUp:notSold")
        }), null !== Qx && null !== rx && (0, ax.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: hx(Rx[Qx])
        }), (0, ax.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [cx, (0, ax.jsx)(ox.m, {
            className: "WorldCodeAiTopUpBuy",
            disabled: Dx || null === rx,
            loading: Ax,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              Fx()
            },
            children: (0, ax.jsxs)("span", {
              className: vx()("WorldCodeAiTopUpBuyLabel", Ax && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [hx("superBotXdTopUp:topUp"), (0, ax.jsx)("span", {
                children: "\xb7"
              }), (0, ax.jsx)(ux.c, {
                amount: wx
              })]
            })
          })]
        })]
      });
      var Xx
    }
    var Ax = Hx(53787);
    Hx(64862);

    function bx(xx) {
      var Ex, Hx;
      let {
        kind: rx,
        typedGems: Px,
        onGetHyperRank: Zx,
        onNotEnoughGems: jx,
        onUseBotXd: Yx,
        onAskChatGpt: Gx,
        onAsk: ux
      } = xx;
      const {
        t: Rx
      } = (0, Bx.J)(), bx = (0, hx.ab)(), {
        status: Qx,
        canBuySuperRank: nx
      } = bx, wx = null !== (Ex = null === (Hx = (0, dx.x)()) || void 0 === Hx ? void 0 : Hx.availability) && void 0 !== Ex ? Ex : "unavailable", Dx = "ok" === wx, Fx = null !== Gx && Ax.k[wx], Xx = (0, Tx.k)(), [qx, gx] = (0, Kx.useState)(null);
      if (null !== qx) return (0, ax.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, ax.jsx)(cx.e, {
          children: Rx("superBotXdTopUp:topUpTitle")
        }), (0, ax.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, ax.jsx)(px.c, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, ax.jsx)("span", {
            children: null === qx.usageLeft ? Rx("superBotXdTopUp:doneNoCount") : Rx("superBotXdTopUp:done", {
              left: qx.usageLeft
            })
          })]
        }), (0, ax.jsx)(ox.m, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: ux,
          children: Rx("superBotXdTopUp:ask")
        })]
      });
      const Vx = (0, hx.V)(Qx, bx),
        Ix = (xx, Ex) => (0, ax.jsx)(tx, {
          title: xx,
          typedGems: Px,
          usagePointsPerGem: Vx ? Qx.usagePointsPerGem : null,
          topUp: Sx,
          onToppedUp: xx => {
            gx({
              usageLeft: xx
            })
          },
          onNotEnoughGems: jx,
          extraButtons: Ex && lx
        }),
        lx = (Dx || Fx) && (0, ax.jsxs)(ax.Fragment, {
          children: [Dx && (0, ax.jsx)(ox.i, {
            analyticsClick: {
              id: "ai_helper.super_bot_use_bot_xd"
            },
            onClick: Yx,
            children: Rx("superBotXdTopUp:useBotXd")
          }), Fx && (0, ax.jsx)(ox.i, {
            analyticsClick: {
              id: "ai_helper.super_bot_ask_chatgpt"
            },
            onClick: Gx,
            children: Rx("superBotXdTopUp:askChatGpt")
          })]
        }),
        yx = (0, ax.jsxs)(ox.y, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: Zx,
          children: [(0, ax.jsx)(fx.e, {}), " ", Rx("homePage:getHyperRank")]
        }),
        Ux = "outOfUsage" === rx && !1 === (null === Qx || void 0 === Qx ? void 0 : Qx.isSuper) && !0 === nx,
        kx = Ux && Vx,
        Mx = null !== Qx && void 0 !== Qx && Qx.isSuper ? (0, hx.S)(Qx.resetsAt, Date.now()) : null;
      return (0, ax.jsxs)("div", {
        className: vx()("WorldCodeAiOutOfUsage", kx && !Xx && "WorldCodeAiOutOfUsage-columns"),
        children: [(0, ax.jsx)(cx.e, {
          children: Rx("topUp" === rx ? "superBotXdTopUp:topUpTitle" : "superBotXdTopUp:outOfUsageTitle")
        }), Ux && (0, ax.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: Rx("noUsageLeft" === Qx.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), Ux && Xx && (0, ax.jsxs)(ax.Fragment, {
          children: [(0, ax.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [yx, (0, ax.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: Rx("superBotXdTopUp:hyperRankPitch")
            })]
          }), kx && (0, ax.jsxs)(ax.Fragment, {
            children: [(0, ax.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: Rx("superBotXdTopUp:or")
            }), Ix(Rx("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), Ux && !Xx && (0, ax.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, ax.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, ax.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, ax.jsx)(fx.e, {}), " ", Rx("homePage:hyperRank")]
            }), (0, ax.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: Rx("superBotXdTopUp:hyperRankPitch")
            }), (0, ax.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: yx
            })]
          }), kx && (0, ax.jsxs)(ax.Fragment, {
            children: [(0, ax.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: Rx("superBotXdTopUp:or")
            }), (0, ax.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: Ix(Rx("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), Ux && lx && (0, ax.jsx)("div", {
          className: "WorldCodeAiOutOfUsageWays",
          children: lx
        }), "topUp" === rx && Ix(Rx("superBotXdTopUp:superGems"), !1), !Ux && "outOfUsage" === rx && (0, ax.jsxs)(ax.Fragment, {
          children: [(0, ax.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, ax.jsx)(px.c, {
              name: "hourglass"
            }), (0, ax.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, ax.jsx)("b", {
                children: Rx(null !== Qx && void 0 !== Qx && Qx.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== Mx && (0, ax.jsx)("span", {
                children: Mx
              })]
            })]
          }), Ix(Rx("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  64862: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);