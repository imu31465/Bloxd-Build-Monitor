export const id = 720;
export const ids = [720];
export const modules = {
  68457: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      WorldCodeAiOutOfUsage: () => Bt
    });
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(1418),
      Ut = ht(1762),
      Gt = ht(2521),
      et = ht(1339),
      kt = ht(1679),
      mt = ht(57617),
      Tt = ht(57611),
      Ot = ht(1823),
      rt = ht(1348),
      ft = ht(4269);
    const Kt = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(tt, pt) {
        const ht = await rt.userContextManager.getCurrentUserContext(),
          Lt = this.unanswered.get(ht.whamm),
          Rt = (null === Lt || void 0 === Lt ? void 0 : Lt.gems) === tt && Lt.usagePointsPerGem === pt ? Lt : {
            purchaseId: crypto.randomUUID(),
            gems: tt,
            usagePointsPerGem: pt
          };
        let At;
        this.unanswered.set(ht.whamm, Rt);
        try {
          At = await Ot.d.makeSocialApiRequest("/social/super-bot-xd/top-up", ht, Rt, {
            retries: 2
          })
        } catch (bt) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", bt), At = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== At.outcome && "unreachable" !== At.outcome && this.unanswered.get(ht.whamm) === Rt && this.unanswered.delete(ht.whamm), At.outcome) {
          case "toppedUp": {
            ft.premiumCurrencyWalletStore.refresh();
            const tt = await mt.O.refresh({
              fresh: !0
            });
            return {
              ...At,
              usageLeft: null === tt ? null : (0, mt.L)(tt)
            }
          }
          case "notEnoughGems":
            await ft.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await mt.O.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            ft.premiumCurrencyWalletStore.refresh(), mt.O.refresh()
        }
        return At
      }
    };
    var it = ht(57643),
      qt = ht(2084),
      ot = ht(3907),
      It = ht(1504);
    const Qt = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function Yt(tt) {
      let {
        title: pt,
        typedGems: ht,
        usagePointsPerGem: Rt,
        topUp: Gt,
        extraButton: et,
        onToppedUp: kt,
        onNotEnoughGems: mt
      } = tt;
      const {
        t: Ot
      } = (0, bt.A)(), rt = (0, ft.usePremiumCurrencyBalance)(), Kt = (0, Lt.useRef)(null), [it, Yt] = (0, Lt.useState)(null === ht ? null : String(ht)), Bt = null !== it && void 0 !== it ? it : String(function(tt) {
        return Math.max(Tt.j, Math.min(100, null !== tt && void 0 !== tt ? tt : 100))
      }(rt));
      (0, Lt.useEffect)((() => {
        null === it && null !== rt && null !== Kt.current && (Kt.current.value = Bt, Yt(Bt))
      }), [it, rt, Bt]);
      const [Dt, Mt] = (0, Lt.useState)(!1), [Ct, jt] = (0, Lt.useState)(null), lt = function(tt) {
        return /^\d+$/.test(tt.trim()) ? Number(tt.trim()) : 0
      }(Bt), Xt = lt < Tt.j, st = async () => {
        if (Xt || null === Rt || Dt) return;
        Mt(!0), jt(null), Yt(Bt);
        const tt = await Gt.buy(lt, Rt);
        switch (Mt(!1), tt.outcome) {
          case "toppedUp":
            return void kt(tt.usageLeft);
          case "notEnoughGems":
            return void mt(lt);
          default:
            jt(tt.outcome)
        }
      };
      return (0, It.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, It.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, It.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: pt
          }), (0, It.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [Ot("superBotXdTopUp:youHave"), " ", (0, It.jsx)(ot.b, {
              className: "WorldCodeAiGemAmount",
              amount: rt
            })]
          })]
        }), (0, It.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, It.jsx)(ot.f, {
            className: "WorldCodeAiTopUpGem"
          }), (0, It.jsx)(qt.b, {
            domRef: Kt,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: Bt,
            ariaLabel: Ot("superBotXdTopUp:gemsToSpend"),
            onValueChange: tt => {
              Yt(tt), jt(null)
            },
            onEnter: () => {
              st()
            }
          }), null !== Rt && (0, It.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: Ot("superBotXdTopUp:usagePreview", {
              usage: (dt = lt * Rt, (Math.round(100 * dt) / 100).toLocaleString())
            })
          })]
        }), (0, It.jsx)("div", {
          className: At()("WorldCodeAiTopUpRule", Xt && "WorldCodeAiTopUpRule-warning"),
          children: Ot("superBotXdTopUp:rule", {
            min: Tt.j
          })
        }), null === Rt && (0, It.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: Ot("superBotXdTopUp:notSold")
        }), null !== Ct && null !== Rt && (0, It.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: Ot(Qt[Ct])
        }), (0, It.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [et, (0, It.jsx)(Ut.m, {
            className: "WorldCodeAiTopUpBuy",
            disabled: Xt || null === Rt,
            loading: Dt,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              st()
            },
            children: (0, It.jsxs)("span", {
              className: At()("WorldCodeAiTopUpBuyLabel", Dt && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [Ot("superBotXdTopUp:topUp"), (0, It.jsx)("span", {
                children: "\xb7"
              }), (0, It.jsx)(ot.b, {
                amount: lt
              })]
            })
          })]
        })]
      });
      var dt
    }
    ht(68465);

    function Bt(tt) {
      var pt;
      let {
        kind: ht,
        typedGems: Rt,
        onGetHyperRank: Tt,
        onNotEnoughGems: Ot,
        onUseBotXd: rt,
        onAsk: ft
      } = tt;
      const {
        t: qt
      } = (0, bt.A)(), ot = (0, mt.R)(), {
        status: Qt,
        canBuySuperRank: Bt
      } = ot, Dt = "ok" === (null === (pt = (0, it.n)()) || void 0 === pt ? void 0 : pt.availability), Mt = (0, et.t)(), [Ct, jt] = (0, Lt.useState)(null);
      if (null !== Ct) return (0, It.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, It.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, It.jsx)(kt.e, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, It.jsx)("span", {
            children: null === Ct.usageLeft ? qt("superBotXdTopUp:doneNoCount") : qt("superBotXdTopUp:done", {
              left: Ct.usageLeft
            })
          })]
        }), (0, It.jsx)(Ut.m, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: ft,
          children: qt("superBotXdTopUp:ask")
        })]
      });
      const lt = (0, mt.K)(Qt, ot),
        Xt = (tt, pt) => (0, It.jsx)(Yt, {
          title: tt,
          typedGems: Rt,
          usagePointsPerGem: lt ? Qt.usagePointsPerGem : null,
          topUp: Kt,
          onToppedUp: tt => {
            jt({
              usageLeft: tt
            })
          },
          onNotEnoughGems: Ot,
          extraButton: pt && st
        }),
        st = Dt && (0, It.jsx)(Ut.h, {
          analyticsClick: {
            id: "ai_helper.super_bot_use_bot_xd"
          },
          onClick: rt,
          children: qt("superBotXdTopUp:useBotXd")
        }),
        dt = (0, It.jsxs)(Ut.s, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: Tt,
          children: [(0, It.jsx)(Gt.d, {}), " ", qt("homePage:getHyperRank")]
        }),
        Wt = "outOfUsage" === ht && !1 === (null === Qt || void 0 === Qt ? void 0 : Qt.isSuper) && !0 === Bt,
        ut = Wt && lt,
        Pt = null !== Qt && void 0 !== Qt && Qt.isSuper ? (0, mt.H)(Qt.resetsAt, Date.now()) : null;
      return (0, It.jsxs)("div", {
        className: At()("WorldCodeAiOutOfUsage", ut && !Mt && "WorldCodeAiOutOfUsage-columns"),
        children: [Wt && (0, It.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: qt("noUsageLeft" === Qt.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), Wt && Mt && (0, It.jsxs)(It.Fragment, {
          children: [(0, It.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [dt, (0, It.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: qt("superBotXdTopUp:hyperRankPitch")
            })]
          }), ut && (0, It.jsxs)(It.Fragment, {
            children: [(0, It.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: qt("superBotXdTopUp:or")
            }), Xt(qt("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), Wt && !Mt && (0, It.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, It.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, It.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, It.jsx)(Gt.d, {}), " ", qt("homePage:hyperRank")]
            }), (0, It.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: qt("superBotXdTopUp:hyperRankPitch")
            }), (0, It.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: dt
            })]
          }), ut && (0, It.jsxs)(It.Fragment, {
            children: [(0, It.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: qt("superBotXdTopUp:or")
            }), (0, It.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: Xt(qt("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), Wt && Dt && (0, It.jsx)("div", {
          className: "WorldCodeAiOutOfUsageButton",
          children: st
        }), "topUp" === ht && Xt(qt("superBotXdTopUp:topUpTitle"), !1), !Wt && "outOfUsage" === ht && (0, It.jsxs)(It.Fragment, {
          children: [(0, It.jsx)("div", {
            className: "WorldCodeAiOutOfUsageTitle SmallTextBold",
            children: qt("superBotXdTopUp:outOfUsageTitle")
          }), (0, It.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, It.jsx)(kt.e, {
              name: "hourglass"
            }), (0, It.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, It.jsx)("b", {
                children: qt(null !== Qt && void 0 !== Qt && Qt.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== Pt && (0, It.jsx)("span", {
                children: Pt
              })]
            })]
          }), Xt(qt("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  68465: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);