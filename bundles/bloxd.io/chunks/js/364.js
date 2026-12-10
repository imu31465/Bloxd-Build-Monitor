export const id = 364;
export const ids = [364];
export const modules = {
  64854: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      WorldCodeAiOutOfUsage: () => kf
    });
    var bf = If(77),
      ef = If(1293),
      Lf = If.n(ef),
      nf = If(1379),
      Ef = If(1768),
      af = If(2554),
      df = If(1297),
      sf = If(1686),
      Df = If(53563),
      zf = If(53554),
      uf = If(1827),
      Xf = If(1303),
      of = If(4294);
    const Cf = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(ff, tf) {
        const If = await Xf.userContextManager.getCurrentUserContext(),
          bf = this.unanswered.get(If.whamm),
          ef = (null === bf || void 0 === bf ? void 0 : bf.gems) === ff && bf.usagePointsPerGem === tf ? bf : {
            purchaseId: crypto.randomUUID(),
            gems: ff,
            usagePointsPerGem: tf
          };
        let Lf;
        this.unanswered.set(If.whamm, ef);
        try {
          Lf = await uf.d.makeSocialApiRequest("/social/super-bot-xd/top-up", If, ef, {
            retries: 2
          })
        } catch (nf) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", nf), Lf = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== Lf.outcome && "unreachable" !== Lf.outcome && this.unanswered.get(If.whamm) === ef && this.unanswered.delete(If.whamm), Lf.outcome) {
          case "toppedUp": {
            of.premiumCurrencyWalletStore.refresh();
            const ff = await Df.N.refresh({
              fresh: !0
            });
            return {
              ...Lf,
              usageLeft: null === ff ? null : (0, Df.L)(ff)
            }
          }
          case "notEnoughGems":
            await of.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await Df.N.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            of.premiumCurrencyWalletStore.refresh(), Df.N.refresh()
        }
        return Lf
      }
    };
    var wf = If(53582),
      Uf = If(2061),
      Jf = If(3920),
      rf = If(1474);
    const Tf = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function Of(ff) {
      let {
        title: tf,
        typedGems: If,
        usagePointsPerGem: ef,
        topUp: af,
        extraButton: df,
        onToppedUp: sf,
        onNotEnoughGems: Df
      } = ff;
      const {
        t: uf
      } = (0, nf.B)(), Xf = (0, of.usePremiumCurrencyBalance)(), Cf = (0, bf.useRef)(null), [wf, Of] = (0, bf.useState)(null === If ? null : String(If)), kf = null !== wf && void 0 !== wf ? wf : String(function(ff) {
        return Math.max(zf.g, Math.min(100, null !== ff && void 0 !== ff ? ff : 100))
      }(Xf));
      (0, bf.useEffect)((() => {
        null === wf && null !== Xf && null !== Cf.current && (Cf.current.value = kf, Of(kf))
      }), [wf, Xf, kf]);
      const [Kf, lf] = (0, bf.useState)(!1), [Bf, Qf] = (0, bf.useState)(null), Yf = function(ff) {
        return /^\d+$/.test(ff.trim()) ? Number(ff.trim()) : 0
      }(kf), Af = Yf < zf.g, Sf = async () => {
        if (Af || null === ef || Kf) return;
        lf(!0), Qf(null), Of(kf);
        const ff = await af.buy(Yf, ef);
        switch (lf(!1), ff.outcome) {
          case "toppedUp":
            return void sf(ff.usageLeft);
          case "notEnoughGems":
            return void Df(Yf);
          default:
            Qf(ff.outcome)
        }
      };
      return (0, rf.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, rf.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, rf.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: tf
          }), (0, rf.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [uf("superBotXdTopUp:youHave"), " ", (0, rf.jsx)(Jf.b, {
              className: "WorldCodeAiGemAmount",
              amount: Xf
            })]
          })]
        }), (0, rf.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, rf.jsx)(Jf.c, {
            className: "WorldCodeAiTopUpGem"
          }), (0, rf.jsx)(Uf.d, {
            domRef: Cf,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: kf,
            ariaLabel: uf("superBotXdTopUp:gemsToSpend"),
            onValueChange: ff => {
              Of(ff), Qf(null)
            },
            onEnter: () => {
              Sf()
            }
          }), null !== ef && (0, rf.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: uf("superBotXdTopUp:usagePreview", {
              usage: (Vf = Yf * ef, (Math.round(100 * Vf) / 100).toLocaleString())
            })
          })]
        }), (0, rf.jsx)("div", {
          className: Lf()("WorldCodeAiTopUpRule", Af && "WorldCodeAiTopUpRule-warning"),
          children: uf("superBotXdTopUp:rule", {
            min: zf.g
          })
        }), null === ef && (0, rf.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: uf("superBotXdTopUp:notSold")
        }), null !== Bf && null !== ef && (0, rf.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: uf(Tf[Bf])
        }), (0, rf.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [df, (0, rf.jsx)(Ef.q, {
            className: "WorldCodeAiTopUpBuy",
            disabled: Af || null === ef,
            loading: Kf,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              Sf()
            },
            children: (0, rf.jsxs)("span", {
              className: Lf()("WorldCodeAiTopUpBuyLabel", Kf && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [uf("superBotXdTopUp:topUp"), (0, rf.jsx)("span", {
                children: "\xb7"
              }), (0, rf.jsx)(Jf.b, {
                amount: Yf
              })]
            })
          })]
        })]
      });
      var Vf
    }
    If(64858);

    function kf(ff) {
      var tf;
      let {
        kind: If,
        typedGems: ef,
        onGetHyperRank: zf,
        onNotEnoughGems: uf,
        onUseBotXd: Xf,
        onAsk: of
      } = ff;
      const {
        t: Uf
      } = (0, nf.B)(), Jf = (0, Df.O)(), {
        status: Tf,
        canBuySuperRank: kf
      } = Jf, Kf = "ok" === (null === (tf = (0, wf.v)()) || void 0 === tf ? void 0 : tf.availability), lf = (0, df.p)(), [Bf, Qf] = (0, bf.useState)(null);
      if (null !== Bf) return (0, rf.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, rf.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, rf.jsx)(sf.b, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, rf.jsx)("span", {
            children: null === Bf.usageLeft ? Uf("superBotXdTopUp:doneNoCount") : Uf("superBotXdTopUp:done", {
              left: Bf.usageLeft
            })
          })]
        }), (0, rf.jsx)(Ef.q, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: of,
          children: Uf("superBotXdTopUp:ask")
        })]
      });
      const Yf = (0, Df.J)(Tf, Jf),
        Af = (ff, tf) => (0, rf.jsx)(Of, {
          title: ff,
          typedGems: ef,
          usagePointsPerGem: Yf ? Tf.usagePointsPerGem : null,
          topUp: Cf,
          onToppedUp: ff => {
            Qf({
              usageLeft: ff
            })
          },
          onNotEnoughGems: uf,
          extraButton: tf && Sf
        }),
        Sf = Kf && (0, rf.jsx)(Ef.k, {
          analyticsClick: {
            id: "ai_helper.super_bot_use_bot_xd"
          },
          onClick: Xf,
          children: Uf("superBotXdTopUp:useBotXd")
        }),
        Vf = (0, rf.jsxs)(Ef.z, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: zf,
          children: [(0, rf.jsx)(af.c, {}), " ", Uf("homePage:getHyperRank")]
        }),
        jf = "outOfUsage" === If && !1 === (null === Tf || void 0 === Tf ? void 0 : Tf.isSuper) && !0 === kf,
        Rf = jf && Yf,
        Pf = null !== Tf && void 0 !== Tf && Tf.isSuper ? (0, Df.H)(Tf.resetsAt, Date.now()) : null;
      return (0, rf.jsxs)("div", {
        className: Lf()("WorldCodeAiOutOfUsage", Rf && !lf && "WorldCodeAiOutOfUsage-columns"),
        children: [jf && (0, rf.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: Uf("noUsageLeft" === Tf.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), jf && lf && (0, rf.jsxs)(rf.Fragment, {
          children: [(0, rf.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [Vf, (0, rf.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: Uf("superBotXdTopUp:hyperRankPitch")
            })]
          }), Rf && (0, rf.jsxs)(rf.Fragment, {
            children: [(0, rf.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: Uf("superBotXdTopUp:or")
            }), Af(Uf("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), jf && !lf && (0, rf.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, rf.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, rf.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, rf.jsx)(af.c, {}), " ", Uf("homePage:hyperRank")]
            }), (0, rf.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: Uf("superBotXdTopUp:hyperRankPitch")
            }), (0, rf.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: Vf
            })]
          }), Rf && (0, rf.jsxs)(rf.Fragment, {
            children: [(0, rf.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: Uf("superBotXdTopUp:or")
            }), (0, rf.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: Af(Uf("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), jf && Kf && (0, rf.jsx)("div", {
          className: "WorldCodeAiOutOfUsageButton",
          children: Sf
        }), "topUp" === If && Af(Uf("superBotXdTopUp:topUpTitle"), !1), !jf && "outOfUsage" === If && (0, rf.jsxs)(rf.Fragment, {
          children: [(0, rf.jsx)("div", {
            className: "WorldCodeAiOutOfUsageTitle SmallTextBold",
            children: Uf("superBotXdTopUp:outOfUsageTitle")
          }), (0, rf.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, rf.jsx)(sf.b, {
              name: "hourglass"
            }), (0, rf.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, rf.jsx)("b", {
                children: Uf(null !== Tf && void 0 !== Tf && Tf.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== Pf && (0, rf.jsx)("span", {
                children: Pf
              })]
            })]
          }), Af(Uf("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  64858: () => {}
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);