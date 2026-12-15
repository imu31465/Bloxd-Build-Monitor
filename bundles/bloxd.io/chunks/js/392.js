export const id = 392;
export const ids = [392];
export const modules = {
  65896: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      WorldCodeAiOutOfUsage: () => ZO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(1358),
      dO = EO(1768),
      BO = EO(2593),
      HO = EO(1461),
      QO = EO(1280),
      hO = EO(1674),
      VO = EO(54732),
      tO = EO(54729),
      gO = EO(1812),
      wO = EO(1286),
      bO = EO(4374);
    const DO = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(OO, yO) {
        const EO = await wO.userContextManager.getCurrentUserContext(),
          kO = this.unanswered.get(EO.whamm),
          LO = (null === kO || void 0 === kO ? void 0 : kO.gems) === OO && kO.usagePointsPerGem === yO ? kO : {
            purchaseId: crypto.randomUUID(),
            gems: OO,
            usagePointsPerGem: yO
          };
        let zO;
        this.unanswered.set(EO.whamm, LO);
        try {
          zO = await gO.d.makeSocialApiRequest("/social/super-bot-xd/top-up", EO, LO, {
            retries: 2
          })
        } catch (nO) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", nO), zO = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== zO.outcome && "unreachable" !== zO.outcome && this.unanswered.get(EO.whamm) === LO && this.unanswered.delete(EO.whamm), zO.outcome) {
          case "toppedUp": {
            bO.premiumCurrencyWalletStore.refresh();
            const OO = await VO.M.refresh({
              fresh: !0
            });
            return {
              ...zO,
              usageLeft: null === OO ? null : (0, VO.L)(OO)
            }
          }
          case "notEnoughGems":
            await bO.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await VO.M.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            bO.premiumCurrencyWalletStore.refresh(), VO.M.refresh()
        }
        return zO
      }
    };
    var UO = EO(54767),
      RO = EO(2086),
      KO = EO(4038),
      cO = EO(1265);
    const FO = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function fO(OO) {
      let {
        title: yO,
        typedGems: EO,
        usagePointsPerGem: LO,
        topUp: BO,
        extraButtons: HO,
        onToppedUp: QO,
        onNotEnoughGems: hO
      } = OO;
      const {
        t: VO
      } = (0, nO.B)(), gO = (0, bO.usePremiumCurrencyBalance)(), wO = (0, kO.useRef)(null), [DO, UO] = (0, kO.useState)(null === EO ? null : String(EO)), fO = null !== DO && void 0 !== DO ? DO : String(function(OO) {
        return Math.max(tO.n, Math.min(100, null !== OO && void 0 !== OO ? OO : 100))
      }(gO));
      (0, kO.useEffect)((() => {
        null === DO && null !== gO && null !== wO.current && (wO.current.value = fO, UO(fO))
      }), [DO, gO, fO]);
      const [GO, ZO] = (0, kO.useState)(!1), [vO, JO] = (0, kO.useState)(null), pO = function(OO) {
        return /^\d+$/.test(OO.trim()) ? Number(OO.trim()) : 0
      }(fO), mO = pO < tO.n, jO = async () => {
        if (mO || null === LO || GO) return;
        ZO(!0), JO(null), UO(fO);
        const OO = await BO.buy(pO, LO);
        switch (ZO(!1), OO.outcome) {
          case "toppedUp":
            return void QO(OO.usageLeft);
          case "notEnoughGems":
            return void hO(pO);
          default:
            JO(OO.outcome)
        }
      };
      return (0, cO.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, cO.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, cO.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: yO
          }), (0, cO.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [VO("superBotXdTopUp:youHave"), " ", (0, cO.jsx)(KO.b, {
              className: "WorldCodeAiGemAmount",
              amount: gO
            })]
          })]
        }), (0, cO.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, cO.jsx)(KO.d, {
            className: "WorldCodeAiTopUpGem"
          }), (0, cO.jsx)(RO.d, {
            domRef: wO,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: fO,
            ariaLabel: VO("superBotXdTopUp:gemsToSpend"),
            onValueChange: OO => {
              UO(OO), JO(null)
            },
            onEnter: () => {
              jO()
            }
          }), null !== LO && (0, cO.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: VO("superBotXdTopUp:usagePreview", {
              usage: (sO = pO * LO, (Math.round(100 * sO) / 100).toLocaleString())
            })
          })]
        }), (0, cO.jsx)("div", {
          className: zO()("WorldCodeAiTopUpRule", mO && "WorldCodeAiTopUpRule-warning"),
          children: VO("superBotXdTopUp:rule", {
            min: tO.n
          })
        }), null === LO && (0, cO.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: VO("superBotXdTopUp:notSold")
        }), null !== vO && null !== LO && (0, cO.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: VO(FO[vO])
        }), (0, cO.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [HO, (0, cO.jsx)(dO.j, {
            className: "WorldCodeAiTopUpBuy",
            disabled: mO || null === LO,
            loading: GO,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              jO()
            },
            children: (0, cO.jsxs)("span", {
              className: zO()("WorldCodeAiTopUpBuyLabel", GO && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [VO("superBotXdTopUp:topUp"), (0, cO.jsx)("span", {
                children: "\xb7"
              }), (0, cO.jsx)(KO.b, {
                amount: pO
              })]
            })
          })]
        })]
      });
      var sO
    }
    var GO = EO(54799);
    EO(65898);

    function ZO(OO) {
      var yO, EO;
      let {
        kind: LO,
        typedGems: tO,
        onGetHyperRank: gO,
        onNotEnoughGems: wO,
        onUseBotXd: bO,
        onAskChatGpt: RO,
        onAsk: KO
      } = OO;
      const {
        t: FO
      } = (0, nO.B)(), ZO = (0, VO.Q)(), {
        status: vO,
        canBuySuperRank: JO
      } = ZO, pO = null !== (yO = null === (EO = (0, UO.w)()) || void 0 === EO ? void 0 : EO.availability) && void 0 !== yO ? yO : "unavailable", mO = "ok" === pO, jO = null !== RO && GO.k[pO], sO = (0, QO.m)(), [oO, iO] = (0, kO.useState)(null);
      if (null !== oO) return (0, cO.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, cO.jsx)(HO.c, {
          children: FO("superBotXdTopUp:topUpTitle")
        }), (0, cO.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, cO.jsx)(hO.c, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, cO.jsx)("span", {
            children: null === oO.usageLeft ? FO("superBotXdTopUp:doneNoCount") : FO("superBotXdTopUp:done", {
              left: oO.usageLeft
            })
          })]
        }), (0, cO.jsx)(dO.j, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: KO,
          children: FO("superBotXdTopUp:ask")
        })]
      });
      const lO = (0, VO.H)(vO, ZO),
        TO = (OO, yO) => (0, cO.jsx)(fO, {
          title: OO,
          typedGems: tO,
          usagePointsPerGem: lO ? vO.usagePointsPerGem : null,
          topUp: DO,
          onToppedUp: OO => {
            iO({
              usageLeft: OO
            })
          },
          onNotEnoughGems: wO,
          extraButtons: yO && uO
        }),
        uO = (mO || jO) && (0, cO.jsxs)(cO.Fragment, {
          children: [mO && (0, cO.jsx)(dO.g, {
            analyticsClick: {
              id: "ai_helper.super_bot_use_bot_xd"
            },
            onClick: bO,
            children: FO("superBotXdTopUp:useBotXd")
          }), jO && (0, cO.jsx)(dO.g, {
            analyticsClick: {
              id: "ai_helper.super_bot_ask_chatgpt"
            },
            onClick: RO,
            children: FO("superBotXdTopUp:askChatGpt")
          })]
        }),
        qO = (0, cO.jsxs)(dO.r, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: gO,
          children: [(0, cO.jsx)(BO.b, {}), " ", FO("homePage:getHyperRank")]
        }),
        xO = "outOfUsage" === LO && !1 === (null === vO || void 0 === vO ? void 0 : vO.isSuper) && !0 === JO,
        NO = xO && lO,
        IO = null !== vO && void 0 !== vO && vO.isSuper ? (0, VO.D)(vO.resetsAt, Date.now()) : null;
      return (0, cO.jsxs)("div", {
        className: zO()("WorldCodeAiOutOfUsage", NO && !sO && "WorldCodeAiOutOfUsage-columns"),
        children: [(0, cO.jsx)(HO.c, {
          children: FO("topUp" === LO ? "superBotXdTopUp:topUpTitle" : "superBotXdTopUp:outOfUsageTitle")
        }), xO && (0, cO.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: FO("noUsageLeft" === vO.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), xO && sO && (0, cO.jsxs)(cO.Fragment, {
          children: [(0, cO.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [qO, (0, cO.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: FO("superBotXdTopUp:hyperRankPitch")
            })]
          }), NO && (0, cO.jsxs)(cO.Fragment, {
            children: [(0, cO.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: FO("superBotXdTopUp:or")
            }), TO(FO("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), xO && !sO && (0, cO.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, cO.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, cO.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, cO.jsx)(BO.b, {}), " ", FO("homePage:hyperRank")]
            }), (0, cO.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: FO("superBotXdTopUp:hyperRankPitch")
            }), (0, cO.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: qO
            })]
          }), NO && (0, cO.jsxs)(cO.Fragment, {
            children: [(0, cO.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: FO("superBotXdTopUp:or")
            }), (0, cO.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: TO(FO("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), xO && uO && (0, cO.jsx)("div", {
          className: "WorldCodeAiOutOfUsageWays",
          children: uO
        }), "topUp" === LO && TO(FO("superBotXdTopUp:superGems"), !1), !xO && "outOfUsage" === LO && (0, cO.jsxs)(cO.Fragment, {
          children: [(0, cO.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, cO.jsx)(hO.c, {
              name: "hourglass"
            }), (0, cO.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, cO.jsx)("b", {
                children: FO(null !== vO && void 0 !== vO && vO.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== IO && (0, cO.jsx)("span", {
                children: IO
              })]
            })]
          }), TO(FO("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  65898: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);