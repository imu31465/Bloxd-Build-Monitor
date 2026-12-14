export const id = 392;
export const ids = [392];
export const modules = {
  66334: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      WorldCodeAiOutOfUsage: () => rY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(1517),
      BY = bY(1900),
      VY = bY(2693),
      yY = bY(1621),
      pY = bY(1436),
      ZY = bY(1813),
      fY = bY(55089),
      CY = bY(55080),
      oY = bY(1956),
      FY = bY(1447),
      xY = bY(4492);
    const KY = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(YY, QY) {
        const bY = await FY.userContextManager.getCurrentUserContext(),
          lY = this.unanswered.get(bY.whamm),
          HY = (null === lY || void 0 === lY ? void 0 : lY.gems) === YY && lY.usagePointsPerGem === QY ? lY : {
            purchaseId: crypto.randomUUID(),
            gems: YY,
            usagePointsPerGem: QY
          };
        let vY;
        this.unanswered.set(bY.whamm, HY);
        try {
          vY = await oY.c.makeSocialApiRequest("/social/super-bot-xd/top-up", bY, HY, {
            retries: 2
          })
        } catch (qY) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", qY), vY = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== vY.outcome && "unreachable" !== vY.outcome && this.unanswered.get(bY.whamm) === HY && this.unanswered.delete(bY.whamm), vY.outcome) {
          case "toppedUp": {
            xY.premiumCurrencyWalletStore.refresh();
            const YY = await fY.R.refresh({
              fresh: !0
            });
            return {
              ...vY,
              usageLeft: null === YY ? null : (0, fY.O)(YY)
            }
          }
          case "notEnoughGems":
            await xY.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await fY.R.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            xY.premiumCurrencyWalletStore.refresh(), fY.R.refresh()
        }
        return vY
      }
    };
    var eY = bY(55118),
      DY = bY(2213),
      GY = bY(4120),
      AY = bY(1418);
    const LY = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function mY(YY) {
      let {
        title: QY,
        typedGems: bY,
        usagePointsPerGem: HY,
        topUp: VY,
        extraButtons: yY,
        onToppedUp: pY,
        onNotEnoughGems: ZY
      } = YY;
      const {
        t: fY
      } = (0, qY.B)(), oY = (0, xY.usePremiumCurrencyBalance)(), FY = (0, lY.useRef)(null), [KY, eY] = (0, lY.useState)(null === bY ? null : String(bY)), mY = null !== KY && void 0 !== KY ? KY : String(function(YY) {
        return Math.max(CY.j, Math.min(100, null !== YY && void 0 !== YY ? YY : 100))
      }(oY));
      (0, lY.useEffect)((() => {
        null === KY && null !== oY && null !== FY.current && (FY.current.value = mY, eY(mY))
      }), [KY, oY, mY]);
      const [PY, rY] = (0, lY.useState)(!1), [jY, cY] = (0, lY.useState)(null), hY = function(YY) {
        return /^\d+$/.test(YY.trim()) ? Number(YY.trim()) : 0
      }(mY), wY = hY < CY.j, dY = async () => {
        if (wY || null === HY || PY) return;
        rY(!0), cY(null), eY(mY);
        const YY = await VY.buy(hY, HY);
        switch (rY(!1), YY.outcome) {
          case "toppedUp":
            return void pY(YY.usageLeft);
          case "notEnoughGems":
            return void ZY(hY);
          default:
            cY(YY.outcome)
        }
      };
      return (0, AY.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, AY.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, AY.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: QY
          }), (0, AY.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [fY("superBotXdTopUp:youHave"), " ", (0, AY.jsx)(GY.c, {
              className: "WorldCodeAiGemAmount",
              amount: oY
            })]
          })]
        }), (0, AY.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, AY.jsx)(GY.g, {
            className: "WorldCodeAiTopUpGem"
          }), (0, AY.jsx)(DY.b, {
            domRef: FY,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: mY,
            ariaLabel: fY("superBotXdTopUp:gemsToSpend"),
            onValueChange: YY => {
              eY(YY), cY(null)
            },
            onEnter: () => {
              dY()
            }
          }), null !== HY && (0, AY.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: fY("superBotXdTopUp:usagePreview", {
              usage: (gY = hY * HY, (Math.round(100 * gY) / 100).toLocaleString())
            })
          })]
        }), (0, AY.jsx)("div", {
          className: vY()("WorldCodeAiTopUpRule", wY && "WorldCodeAiTopUpRule-warning"),
          children: fY("superBotXdTopUp:rule", {
            min: CY.j
          })
        }), null === HY && (0, AY.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: fY("superBotXdTopUp:notSold")
        }), null !== jY && null !== HY && (0, AY.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: fY(LY[jY])
        }), (0, AY.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [yY, (0, AY.jsx)(BY.n, {
            className: "WorldCodeAiTopUpBuy",
            disabled: wY || null === HY,
            loading: PY,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              dY()
            },
            children: (0, AY.jsxs)("span", {
              className: vY()("WorldCodeAiTopUpBuyLabel", PY && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [fY("superBotXdTopUp:topUp"), (0, AY.jsx)("span", {
                children: "\xb7"
              }), (0, AY.jsx)(GY.c, {
                amount: hY
              })]
            })
          })]
        })]
      });
      var gY
    }
    var PY = bY(55145);
    bY(66337);

    function rY(YY) {
      var QY, bY;
      let {
        kind: HY,
        typedGems: CY,
        onGetHyperRank: oY,
        onNotEnoughGems: FY,
        onUseBotXd: xY,
        onAskChatGpt: DY,
        onAsk: GY
      } = YY;
      const {
        t: LY
      } = (0, qY.B)(), rY = (0, fY.T)(), {
        status: jY,
        canBuySuperRank: cY
      } = rY, hY = null !== (QY = null === (bY = (0, eY.u)()) || void 0 === bY ? void 0 : bY.availability) && void 0 !== QY ? QY : "unavailable", wY = "ok" === hY, dY = null !== DY && PY.h[hY], gY = (0, pY.t)(), [zY, iY] = (0, lY.useState)(null);
      if (null !== zY) return (0, AY.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, AY.jsx)(yY.e, {
          children: LY("superBotXdTopUp:topUpTitle")
        }), (0, AY.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, AY.jsx)(ZY.e, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, AY.jsx)("span", {
            children: null === zY.usageLeft ? LY("superBotXdTopUp:doneNoCount") : LY("superBotXdTopUp:done", {
              left: zY.usageLeft
            })
          })]
        }), (0, AY.jsx)(BY.n, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: GY,
          children: LY("superBotXdTopUp:ask")
        })]
      });
      const uY = (0, fY.M)(jY, rY),
        OY = (YY, QY) => (0, AY.jsx)(mY, {
          title: YY,
          typedGems: CY,
          usagePointsPerGem: uY ? jY.usagePointsPerGem : null,
          topUp: KY,
          onToppedUp: YY => {
            iY({
              usageLeft: YY
            })
          },
          onNotEnoughGems: FY,
          extraButtons: QY && WY
        }),
        WY = (wY || dY) && (0, AY.jsxs)(AY.Fragment, {
          children: [wY && (0, AY.jsx)(BY.g, {
            analyticsClick: {
              id: "ai_helper.super_bot_use_bot_xd"
            },
            onClick: xY,
            children: LY("superBotXdTopUp:useBotXd")
          }), dY && (0, AY.jsx)(BY.g, {
            analyticsClick: {
              id: "ai_helper.super_bot_ask_chatgpt"
            },
            onClick: DY,
            children: LY("superBotXdTopUp:askChatGpt")
          })]
        }),
        tY = (0, AY.jsxs)(BY.v, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: oY,
          children: [(0, AY.jsx)(VY.d, {}), " ", LY("homePage:getHyperRank")]
        }),
        EY = "outOfUsage" === HY && !1 === (null === jY || void 0 === jY ? void 0 : jY.isSuper) && !0 === cY,
        UY = EY && uY,
        NY = null !== jY && void 0 !== jY && jY.isSuper ? (0, fY.L)(jY.resetsAt, Date.now()) : null;
      return (0, AY.jsxs)("div", {
        className: vY()("WorldCodeAiOutOfUsage", UY && !gY && "WorldCodeAiOutOfUsage-columns"),
        children: [(0, AY.jsx)(yY.e, {
          children: LY("topUp" === HY ? "superBotXdTopUp:topUpTitle" : "superBotXdTopUp:outOfUsageTitle")
        }), EY && (0, AY.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: LY("noUsageLeft" === jY.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), EY && gY && (0, AY.jsxs)(AY.Fragment, {
          children: [(0, AY.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [tY, (0, AY.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: LY("superBotXdTopUp:hyperRankPitch")
            })]
          }), UY && (0, AY.jsxs)(AY.Fragment, {
            children: [(0, AY.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: LY("superBotXdTopUp:or")
            }), OY(LY("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), EY && !gY && (0, AY.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, AY.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, AY.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, AY.jsx)(VY.d, {}), " ", LY("homePage:hyperRank")]
            }), (0, AY.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: LY("superBotXdTopUp:hyperRankPitch")
            }), (0, AY.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: tY
            })]
          }), UY && (0, AY.jsxs)(AY.Fragment, {
            children: [(0, AY.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: LY("superBotXdTopUp:or")
            }), (0, AY.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: OY(LY("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), EY && WY && (0, AY.jsx)("div", {
          className: "WorldCodeAiOutOfUsageWays",
          children: WY
        }), "topUp" === HY && OY(LY("superBotXdTopUp:superGems"), !1), !EY && "outOfUsage" === HY && (0, AY.jsxs)(AY.Fragment, {
          children: [(0, AY.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, AY.jsx)(ZY.e, {
              name: "hourglass"
            }), (0, AY.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, AY.jsx)("b", {
                children: LY(null !== jY && void 0 !== jY && jY.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== NY && (0, AY.jsx)("span", {
                children: NY
              })]
            })]
          }), OY(LY("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  66337: () => {}
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);