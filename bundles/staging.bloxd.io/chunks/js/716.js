export const id = 716;
export const ids = [716];
export const modules = {
  68206: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      WorldCodeAiOutOfUsage: () => he
    });
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(1412),
      ne = je(1768),
      Ye = je(2540),
      re = je(1329),
      oe = je(1676),
      Ke = je(57260),
      ie = je(57251),
      Ae = je(1837),
      we = je(1336),
      fe = je(4205);
    const Ne = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(ee, Qe) {
        const je = await we.userContextManager.getCurrentUserContext(),
          le = this.unanswered.get(je.whamm),
          Me = (null === le || void 0 === le ? void 0 : le.gems) === ee && le.usagePointsPerGem === Qe ? le : {
            purchaseId: crypto.randomUUID(),
            gems: ee,
            usagePointsPerGem: Qe
          };
        let ae;
        this.unanswered.set(je.whamm, Me);
        try {
          ae = await Ae.b.makeSocialApiRequest("/social/super-bot-xd/top-up", je, Me, {
            retries: 2
          })
        } catch (Re) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", Re), ae = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== ae.outcome && "unreachable" !== ae.outcome && this.unanswered.get(je.whamm) === Me && this.unanswered.delete(je.whamm), ae.outcome) {
          case "toppedUp": {
            fe.premiumCurrencyWalletStore.refresh();
            const ee = await Ke.H.refresh({
              fresh: !0
            });
            return {
              ...ae,
              usageLeft: null === ee ? null : (0, Ke.G)(ee)
            }
          }
          case "notEnoughGems":
            await fe.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await Ke.H.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            fe.premiumCurrencyWalletStore.refresh(), Ke.H.refresh()
        }
        return ae
      }
    };
    var Pe = je(57287),
      me = je(2052),
      pe = je(3838),
      ce = je(1515);
    const ve = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function Se(ee) {
      let {
        title: Qe,
        typedGems: je,
        usagePointsPerGem: Me,
        topUp: Ye,
        extraButton: re,
        onToppedUp: oe,
        onNotEnoughGems: Ke
      } = ee;
      const {
        t: Ae
      } = (0, Re.F)(), we = (0, fe.usePremiumCurrencyBalance)(), Ne = (0, le.useRef)(null), [Pe, Se] = (0, le.useState)(null === je ? null : String(je)), he = null !== Pe && void 0 !== Pe ? Pe : String(function(ee) {
        return Math.max(ie.k, Math.min(100, null !== ee && void 0 !== ee ? ee : 100))
      }(we));
      (0, le.useEffect)((() => {
        null === Pe && null !== we && null !== Ne.current && (Ne.current.value = he, Se(he))
      }), [Pe, we, he]);
      const [Ge, Fe] = (0, le.useState)(!1), [ge, te] = (0, le.useState)(null), Be = function(ee) {
        return /^\d+$/.test(ee.trim()) ? Number(ee.trim()) : 0
      }(he), ze = Be < ie.k, Le = async () => {
        if (ze || null === Me || Ge) return;
        Fe(!0), te(null), Se(he);
        const ee = await Ye.buy(Be, Me);
        switch (Fe(!1), ee.outcome) {
          case "toppedUp":
            return void oe(ee.usageLeft);
          case "notEnoughGems":
            return void Ke(Be);
          default:
            te(ee.outcome)
        }
      };
      return (0, ce.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, ce.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, ce.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: Qe
          }), (0, ce.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [Ae("superBotXdTopUp:youHave"), " ", (0, ce.jsx)(pe.e, {
              className: "WorldCodeAiGemAmount",
              amount: we
            })]
          })]
        }), (0, ce.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, ce.jsx)(pe.i, {
            className: "WorldCodeAiTopUpGem"
          }), (0, ce.jsx)(me.b, {
            domRef: Ne,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: he,
            ariaLabel: Ae("superBotXdTopUp:gemsToSpend"),
            onValueChange: ee => {
              Se(ee), te(null)
            },
            onEnter: () => {
              Le()
            }
          }), null !== Me && (0, ce.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: Ae("superBotXdTopUp:usagePreview", {
              usage: (Te = Be * Me, (Math.round(100 * Te) / 100).toLocaleString())
            })
          })]
        }), (0, ce.jsx)("div", {
          className: ae()("WorldCodeAiTopUpRule", ze && "WorldCodeAiTopUpRule-warning"),
          children: Ae("superBotXdTopUp:rule", {
            min: ie.k
          })
        }), null === Me && (0, ce.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: Ae("superBotXdTopUp:notSold")
        }), null !== ge && null !== Me && (0, ce.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: Ae(ve[ge])
        }), (0, ce.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [re, (0, ce.jsx)(ne.t, {
            className: "WorldCodeAiTopUpBuy",
            disabled: ze || null === Me,
            loading: Ge,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              Le()
            },
            children: (0, ce.jsxs)("span", {
              className: ae()("WorldCodeAiTopUpBuyLabel", Ge && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [Ae("superBotXdTopUp:topUp"), (0, ce.jsx)("span", {
                children: "\xb7"
              }), (0, ce.jsx)(pe.e, {
                amount: Be
              })]
            })
          })]
        })]
      });
      var Te
    }
    je(68208);

    function he(ee) {
      var Qe;
      let {
        kind: je,
        typedGems: Me,
        onGetHyperRank: ie,
        onNotEnoughGems: Ae,
        onUseBotXd: we,
        onAsk: fe
      } = ee;
      const {
        t: me
      } = (0, Re.F)(), pe = (0, Ke.J)(), {
        status: ve,
        canBuySuperRank: he
      } = pe, Ge = "ok" === (null === (Qe = (0, Pe.r)()) || void 0 === Qe ? void 0 : Qe.availability), Fe = (0, re.l)(), [ge, te] = (0, le.useState)(null);
      if (null !== ge) return (0, ce.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, ce.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, ce.jsx)(oe.e, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, ce.jsx)("span", {
            children: null === ge.usageLeft ? me("superBotXdTopUp:doneNoCount") : me("superBotXdTopUp:done", {
              left: ge.usageLeft
            })
          })]
        }), (0, ce.jsx)(ne.t, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: fe,
          children: me("superBotXdTopUp:ask")
        })]
      });
      const Be = (0, Ke.E)(ve, pe),
        ze = (ee, Qe) => (0, ce.jsx)(Se, {
          title: ee,
          typedGems: Me,
          usagePointsPerGem: Be ? ve.usagePointsPerGem : null,
          topUp: Ne,
          onToppedUp: ee => {
            te({
              usageLeft: ee
            })
          },
          onNotEnoughGems: Ae,
          extraButton: Qe && Le
        }),
        Le = Ge && (0, ce.jsx)(ne.m, {
          analyticsClick: {
            id: "ai_helper.super_bot_use_bot_xd"
          },
          onClick: we,
          children: me("superBotXdTopUp:useBotXd")
        }),
        Te = (0, ce.jsxs)(ne.z, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: ie,
          children: [(0, ce.jsx)(Ye.c, {}), " ", me("homePage:getHyperRank")]
        }),
        Ue = "outOfUsage" === je && !1 === (null === ve || void 0 === ve ? void 0 : ve.isSuper) && !0 === he,
        qe = Ue && Be,
        Je = null !== ve && void 0 !== ve && ve.isSuper ? (0, Ke.D)(ve.resetsAt, Date.now()) : null;
      return (0, ce.jsxs)("div", {
        className: ae()("WorldCodeAiOutOfUsage", qe && !Fe && "WorldCodeAiOutOfUsage-columns"),
        children: [Ue && (0, ce.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: me("noUsageLeft" === ve.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), Ue && Fe && (0, ce.jsxs)(ce.Fragment, {
          children: [(0, ce.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [Te, (0, ce.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: me("superBotXdTopUp:hyperRankPitch")
            })]
          }), qe && (0, ce.jsxs)(ce.Fragment, {
            children: [(0, ce.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: me("superBotXdTopUp:or")
            }), ze(me("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), Ue && !Fe && (0, ce.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, ce.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, ce.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, ce.jsx)(Ye.c, {}), " ", me("homePage:hyperRank")]
            }), (0, ce.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: me("superBotXdTopUp:hyperRankPitch")
            }), (0, ce.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: Te
            })]
          }), qe && (0, ce.jsxs)(ce.Fragment, {
            children: [(0, ce.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: me("superBotXdTopUp:or")
            }), (0, ce.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: ze(me("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), Ue && Ge && (0, ce.jsx)("div", {
          className: "WorldCodeAiOutOfUsageButton",
          children: Le
        }), "topUp" === je && ze(me("superBotXdTopUp:topUpTitle"), !1), !Ue && "outOfUsage" === je && (0, ce.jsxs)(ce.Fragment, {
          children: [(0, ce.jsx)("div", {
            className: "WorldCodeAiOutOfUsageTitle SmallTextBold",
            children: me("superBotXdTopUp:outOfUsageTitle")
          }), (0, ce.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, ce.jsx)(oe.e, {
              name: "hourglass"
            }), (0, ce.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, ce.jsx)("b", {
                children: me(null !== ve && void 0 !== ve && ve.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== Je && (0, ce.jsx)("span", {
                children: Je
              })]
            })]
          }), ze(me("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  68208: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);