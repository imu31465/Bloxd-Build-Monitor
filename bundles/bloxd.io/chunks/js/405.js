export const id = 405;
export const ids = [405];
export const modules = {
  67026: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      WorldCodeAiOutOfUsage: () => cD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(1447),
      dD = FD(1862),
      uD = FD(2845),
      pD = FD(1558),
      zD = FD(1377),
      jD = FD(1788),
      tD = FD(55743),
      eD = FD(55736),
      yD = FD(1927),
      hD = FD(1393),
      rD = FD(2326);
    const GD = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(DD, JD) {
        const FD = await hD.userContextManager.getCurrentUserContext(),
          kD = this.unanswered.get(FD.whamm),
          sD = (null === kD || void 0 === kD ? void 0 : kD.gems) === DD && kD.usagePointsPerGem === JD ? kD : {
            purchaseId: crypto.randomUUID(),
            gems: DD,
            usagePointsPerGem: JD
          };
        let UD;
        this.unanswered.set(FD.whamm, sD);
        try {
          UD = await yD.b.makeSocialApiRequest("/social/super-bot-xd/top-up", FD, sD, {
            retries: 2
          })
        } catch (xD) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", xD), UD = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== UD.outcome && "unreachable" !== UD.outcome && this.unanswered.get(FD.whamm) === sD && this.unanswered.delete(FD.whamm), UD.outcome) {
          case "toppedUp": {
            rD.premiumCurrencyWalletStore.refresh();
            const DD = await tD.R.refresh({
              fresh: !0
            });
            return {
              ...UD,
              usageLeft: null === DD ? null : (0, tD.P)(DD)
            }
          }
          case "notEnoughGems":
            await rD.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await tD.R.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            rD.premiumCurrencyWalletStore.refresh(), tD.R.refresh()
        }
        return UD
      }
    };
    var BD = FD(55769),
      LD = FD(2204),
      SD = FD(2449),
      fD = FD(1349);
    const nD = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function qD(DD) {
      let {
        title: JD,
        typedGems: FD,
        usagePointsPerGem: sD,
        topUp: uD,
        extraButtons: pD,
        onToppedUp: zD,
        onNotEnoughGems: jD
      } = DD;
      const {
        t: tD
      } = (0, xD.I)(), yD = (0, rD.usePremiumCurrencyBalance)(), hD = (0, kD.useRef)(null), [GD, BD] = (0, kD.useState)(null === FD ? null : String(FD)), qD = null !== GD && void 0 !== GD ? GD : String(function(DD) {
        return Math.max(eD.i, Math.min(100, null !== DD && void 0 !== DD ? DD : 100))
      }(yD));
      (0, kD.useEffect)((() => {
        null === GD && null !== yD && null !== hD.current && (hD.current.value = qD, BD(qD))
      }), [GD, yD, qD]);
      const [ID, cD] = (0, kD.useState)(!1), [CD, ZD] = (0, kD.useState)(null), VD = function(DD) {
        return /^\d+$/.test(DD.trim()) ? Number(DD.trim()) : 0
      }(qD), bD = VD < eD.i, TD = async () => {
        if (bD || null === sD || ID) return;
        cD(!0), ZD(null), BD(qD);
        const DD = await uD.buy(VD, sD);
        switch (cD(!1), DD.outcome) {
          case "toppedUp":
            return void zD(DD.usageLeft);
          case "notEnoughGems":
            return void jD(VD);
          default:
            ZD(DD.outcome)
        }
      };
      return (0, fD.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, fD.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, fD.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: JD
          }), (0, fD.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [tD("superBotXdTopUp:youHave"), " ", (0, fD.jsx)(SD.d, {
              className: "WorldCodeAiGemAmount",
              amount: yD
            })]
          })]
        }), (0, fD.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, fD.jsx)(SD.f, {
            className: "WorldCodeAiTopUpGem"
          }), (0, fD.jsx)(LD.b, {
            domRef: hD,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: qD,
            ariaLabel: tD("superBotXdTopUp:gemsToSpend"),
            onValueChange: DD => {
              BD(DD), ZD(null)
            },
            onEnter: () => {
              TD()
            }
          }), null !== sD && (0, fD.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: tD("superBotXdTopUp:usagePreview", {
              usage: (iD = VD * sD, (Math.round(100 * iD) / 100).toLocaleString())
            })
          })]
        }), (0, fD.jsx)("div", {
          className: UD()("WorldCodeAiTopUpRule", bD && "WorldCodeAiTopUpRule-warning"),
          children: tD("superBotXdTopUp:rule", {
            min: eD.i
          })
        }), null === sD && (0, fD.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: tD("superBotXdTopUp:notSold")
        }), null !== CD && null !== sD && (0, fD.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: tD(nD[CD])
        }), (0, fD.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [pD, (0, fD.jsx)(dD.q, {
            className: "WorldCodeAiTopUpBuy",
            disabled: bD || null === sD,
            loading: ID,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              TD()
            },
            children: (0, fD.jsxs)("span", {
              className: UD()("WorldCodeAiTopUpBuyLabel", ID && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [tD("superBotXdTopUp:topUp"), (0, fD.jsx)("span", {
                children: "\xb7"
              }), (0, fD.jsx)(SD.d, {
                amount: VD
              })]
            })
          })]
        })]
      });
      var iD
    }
    var ID = FD(55802);
    FD(67030);

    function cD(DD) {
      var JD, FD;
      let {
        kind: sD,
        typedGems: eD,
        onGetHyperRank: yD,
        onNotEnoughGems: hD,
        onUseBotXd: rD,
        onAskChatGpt: LD,
        onAsk: SD
      } = DD;
      const {
        t: nD
      } = (0, xD.I)(), cD = (0, tD.U)(), {
        status: CD,
        canBuySuperRank: ZD
      } = cD, VD = null !== (JD = null === (FD = (0, BD.r)()) || void 0 === FD ? void 0 : FD.availability) && void 0 !== JD ? JD : "unavailable", bD = "ok" === VD, TD = null !== LD && ID.k[VD], iD = (0, zD.m)(), [mD, KD] = (0, kD.useState)(null);
      if (null !== mD) return (0, fD.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, fD.jsx)(pD.c, {
          children: nD("superBotXdTopUp:topUpTitle")
        }), (0, fD.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, fD.jsx)(jD.e, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, fD.jsx)("span", {
            children: null === mD.usageLeft ? nD("superBotXdTopUp:doneNoCount") : nD("superBotXdTopUp:done", {
              left: mD.usageLeft
            })
          })]
        }), (0, fD.jsx)(dD.q, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: SD,
          children: nD("superBotXdTopUp:ask")
        })]
      });
      const ED = (0, tD.L)(CD, cD),
        YD = (DD, JD) => (0, fD.jsx)(qD, {
          title: DD,
          typedGems: eD,
          usagePointsPerGem: ED ? CD.usagePointsPerGem : null,
          topUp: GD,
          onToppedUp: DD => {
            KD({
              usageLeft: DD
            })
          },
          onNotEnoughGems: hD,
          extraButtons: JD && MD
        }),
        MD = (bD || TD) && (0, fD.jsxs)(fD.Fragment, {
          children: [bD && (0, fD.jsx)(dD.l, {
            analyticsClick: {
              id: "ai_helper.super_bot_use_bot_xd"
            },
            onClick: rD,
            children: nD("superBotXdTopUp:useBotXd")
          }), TD && (0, fD.jsx)(dD.l, {
            analyticsClick: {
              id: "ai_helper.super_bot_ask_chatgpt"
            },
            onClick: LD,
            children: nD("superBotXdTopUp:askChatGpt")
          })]
        }),
        ND = (0, fD.jsxs)(dD.w, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: yD,
          children: [(0, fD.jsx)(uD.e, {}), " ", nD("homePage:getHyperRank")]
        }),
        aD = "outOfUsage" === sD && !1 === (null === CD || void 0 === CD ? void 0 : CD.isSuper) && !0 === ZD,
        RD = aD && ED,
        HD = null !== CD && void 0 !== CD && CD.isSuper ? (0, tD.H)(CD.resetsAt, Date.now()) : null;
      return (0, fD.jsxs)("div", {
        className: UD()("WorldCodeAiOutOfUsage", RD && !iD && "WorldCodeAiOutOfUsage-columns"),
        children: [(0, fD.jsx)(pD.c, {
          children: nD("topUp" === sD ? "superBotXdTopUp:topUpTitle" : "superBotXdTopUp:outOfUsageTitle")
        }), aD && (0, fD.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: nD("noUsageLeft" === CD.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), aD && iD && (0, fD.jsxs)(fD.Fragment, {
          children: [(0, fD.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [ND, (0, fD.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: nD("superBotXdTopUp:hyperRankPitch")
            })]
          }), RD && (0, fD.jsxs)(fD.Fragment, {
            children: [(0, fD.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: nD("superBotXdTopUp:or")
            }), YD(nD("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), aD && !iD && (0, fD.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, fD.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, fD.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, fD.jsx)(uD.e, {}), " ", nD("homePage:hyperRank")]
            }), (0, fD.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: nD("superBotXdTopUp:hyperRankPitch")
            }), (0, fD.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: ND
            })]
          }), RD && (0, fD.jsxs)(fD.Fragment, {
            children: [(0, fD.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: nD("superBotXdTopUp:or")
            }), (0, fD.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: YD(nD("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), aD && MD && (0, fD.jsx)("div", {
          className: "WorldCodeAiOutOfUsageWays",
          children: MD
        }), "topUp" === sD && YD(nD("superBotXdTopUp:superGems"), !1), !aD && "outOfUsage" === sD && (0, fD.jsxs)(fD.Fragment, {
          children: [(0, fD.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, fD.jsx)(jD.e, {
              name: "hourglass"
            }), (0, fD.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, fD.jsx)("b", {
                children: nD(null !== CD && void 0 !== CD && CD.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== HD && (0, fD.jsx)("span", {
                children: HD
              })]
            })]
          }), YD(nD("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  67030: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);