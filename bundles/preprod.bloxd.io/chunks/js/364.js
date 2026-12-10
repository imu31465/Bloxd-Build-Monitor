export const id = 364;
export const ids = [364];
export const modules = {
  64659: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      WorldCodeAiOutOfUsage: () => Qr
    });
    var mr = or(68),
      xr = or(1247),
      Vr = or.n(xr),
      Zr = or(1329),
      dr = or(1733),
      Rr = or(2463),
      gr = or(1259),
      Xr = or(1644),
      nr = or(53541),
      Sr = or(53532),
      Er = or(1793),
      Br = or(1270),
      Nr = or(4276);
    const Ur = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(rr, Wr) {
        const or = await Br.userContextManager.getCurrentUserContext(),
          mr = this.unanswered.get(or.whamm),
          xr = (null === mr || void 0 === mr ? void 0 : mr.gems) === rr && mr.usagePointsPerGem === Wr ? mr : {
            purchaseId: crypto.randomUUID(),
            gems: rr,
            usagePointsPerGem: Wr
          };
        let Vr;
        this.unanswered.set(or.whamm, xr);
        try {
          Vr = await Er.e.makeSocialApiRequest("/social/super-bot-xd/top-up", or, xr, {
            retries: 2
          })
        } catch (Zr) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", Zr), Vr = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== Vr.outcome && "unreachable" !== Vr.outcome && this.unanswered.get(or.whamm) === xr && this.unanswered.delete(or.whamm), Vr.outcome) {
          case "toppedUp": {
            Nr.premiumCurrencyWalletStore.refresh();
            const rr = await nr.Q.refresh({
              fresh: !0
            });
            return {
              ...Vr,
              usageLeft: null === rr ? null : (0, nr.O)(rr)
            }
          }
          case "notEnoughGems":
            await Nr.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await nr.Q.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            Nr.premiumCurrencyWalletStore.refresh(), nr.Q.refresh()
        }
        return Vr
      }
    };
    var zr = or(53571),
      Dr = or(2016),
      pr = or(3894),
      Kr = or(1425);
    const Lr = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function lr(rr) {
      let {
        title: Wr,
        typedGems: or,
        usagePointsPerGem: xr,
        topUp: Rr,
        extraButton: gr,
        onToppedUp: Xr,
        onNotEnoughGems: nr
      } = rr;
      const {
        t: Er
      } = (0, Zr.v)(), Br = (0, Nr.usePremiumCurrencyBalance)(), Ur = (0, mr.useRef)(null), [zr, lr] = (0, mr.useState)(null === or ? null : String(or)), Qr = null !== zr && void 0 !== zr ? zr : String(function(rr) {
        return Math.max(Sr.l, Math.min(100, null !== rr && void 0 !== rr ? rr : 100))
      }(Br));
      (0, mr.useEffect)((() => {
        null === zr && null !== Br && null !== Ur.current && (Ur.current.value = Qr, lr(Qr))
      }), [zr, Br, Qr]);
      const [Fr, ar] = (0, mr.useState)(!1), [Cr, Ar] = (0, mr.useState)(null), fr = function(rr) {
        return /^\d+$/.test(rr.trim()) ? Number(rr.trim()) : 0
      }(Qr), wr = fr < Sr.l, Or = async () => {
        if (wr || null === xr || Fr) return;
        ar(!0), Ar(null), lr(Qr);
        const rr = await Rr.buy(fr, xr);
        switch (ar(!1), rr.outcome) {
          case "toppedUp":
            return void Xr(rr.usageLeft);
          case "notEnoughGems":
            return void nr(fr);
          default:
            Ar(rr.outcome)
        }
      };
      return (0, Kr.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, Kr.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, Kr.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: Wr
          }), (0, Kr.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [Er("superBotXdTopUp:youHave"), " ", (0, Kr.jsx)(pr.e, {
              className: "WorldCodeAiGemAmount",
              amount: Br
            })]
          })]
        }), (0, Kr.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, Kr.jsx)(pr.f, {
            className: "WorldCodeAiTopUpGem"
          }), (0, Kr.jsx)(Dr.e, {
            domRef: Ur,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: Qr,
            ariaLabel: Er("superBotXdTopUp:gemsToSpend"),
            onValueChange: rr => {
              lr(rr), Ar(null)
            },
            onEnter: () => {
              Or()
            }
          }), null !== xr && (0, Kr.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: Er("superBotXdTopUp:usagePreview", {
              usage: (kr = fr * xr, (Math.round(100 * kr) / 100).toLocaleString())
            })
          })]
        }), (0, Kr.jsx)("div", {
          className: Vr()("WorldCodeAiTopUpRule", wr && "WorldCodeAiTopUpRule-warning"),
          children: Er("superBotXdTopUp:rule", {
            min: Sr.l
          })
        }), null === xr && (0, Kr.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: Er("superBotXdTopUp:notSold")
        }), null !== Cr && null !== xr && (0, Kr.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: Er(Lr[Cr])
        }), (0, Kr.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [gr, (0, Kr.jsx)(dr.n, {
            className: "WorldCodeAiTopUpBuy",
            disabled: wr || null === xr,
            loading: Fr,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              Or()
            },
            children: (0, Kr.jsxs)("span", {
              className: Vr()("WorldCodeAiTopUpBuyLabel", Fr && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [Er("superBotXdTopUp:topUp"), (0, Kr.jsx)("span", {
                children: "\xb7"
              }), (0, Kr.jsx)(pr.e, {
                amount: fr
              })]
            })
          })]
        })]
      });
      var kr
    }
    or(64662);

    function Qr(rr) {
      var Wr;
      let {
        kind: or,
        typedGems: xr,
        onGetHyperRank: Sr,
        onNotEnoughGems: Er,
        onUseBotXd: Br,
        onAsk: Nr
      } = rr;
      const {
        t: Dr
      } = (0, Zr.v)(), pr = (0, nr.S)(), {
        status: Lr,
        canBuySuperRank: Qr
      } = pr, Fr = "ok" === (null === (Wr = (0, zr.v)()) || void 0 === Wr ? void 0 : Wr.availability), ar = (0, gr.h)(), [Cr, Ar] = (0, mr.useState)(null);
      if (null !== Cr) return (0, Kr.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, Kr.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, Kr.jsx)(Xr.e, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, Kr.jsx)("span", {
            children: null === Cr.usageLeft ? Dr("superBotXdTopUp:doneNoCount") : Dr("superBotXdTopUp:done", {
              left: Cr.usageLeft
            })
          })]
        }), (0, Kr.jsx)(dr.n, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: Nr,
          children: Dr("superBotXdTopUp:ask")
        })]
      });
      const fr = (0, nr.K)(Lr, pr),
        wr = (rr, Wr) => (0, Kr.jsx)(lr, {
          title: rr,
          typedGems: xr,
          usagePointsPerGem: fr ? Lr.usagePointsPerGem : null,
          topUp: Ur,
          onToppedUp: rr => {
            Ar({
              usageLeft: rr
            })
          },
          onNotEnoughGems: Er,
          extraButton: Wr && Or
        }),
        Or = Fr && (0, Kr.jsx)(dr.g, {
          analyticsClick: {
            id: "ai_helper.super_bot_use_bot_xd"
          },
          onClick: Br,
          children: Dr("superBotXdTopUp:useBotXd")
        }),
        kr = (0, Kr.jsxs)(dr.z, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: Sr,
          children: [(0, Kr.jsx)(Rr.b, {}), " ", Dr("homePage:getHyperRank")]
        }),
        hr = "outOfUsage" === or && !1 === (null === Lr || void 0 === Lr ? void 0 : Lr.isSuper) && !0 === Qr,
        cr = hr && fr,
        br = null !== Lr && void 0 !== Lr && Lr.isSuper ? (0, nr.J)(Lr.resetsAt, Date.now()) : null;
      return (0, Kr.jsxs)("div", {
        className: Vr()("WorldCodeAiOutOfUsage", cr && !ar && "WorldCodeAiOutOfUsage-columns"),
        children: [hr && (0, Kr.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: Dr("noUsageLeft" === Lr.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), hr && ar && (0, Kr.jsxs)(Kr.Fragment, {
          children: [(0, Kr.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [kr, (0, Kr.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: Dr("superBotXdTopUp:hyperRankPitch")
            })]
          }), cr && (0, Kr.jsxs)(Kr.Fragment, {
            children: [(0, Kr.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: Dr("superBotXdTopUp:or")
            }), wr(Dr("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), hr && !ar && (0, Kr.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, Kr.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, Kr.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, Kr.jsx)(Rr.b, {}), " ", Dr("homePage:hyperRank")]
            }), (0, Kr.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: Dr("superBotXdTopUp:hyperRankPitch")
            }), (0, Kr.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: kr
            })]
          }), cr && (0, Kr.jsxs)(Kr.Fragment, {
            children: [(0, Kr.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: Dr("superBotXdTopUp:or")
            }), (0, Kr.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: wr(Dr("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), hr && Fr && (0, Kr.jsx)("div", {
          className: "WorldCodeAiOutOfUsageButton",
          children: Or
        }), "topUp" === or && wr(Dr("superBotXdTopUp:topUpTitle"), !1), !hr && "outOfUsage" === or && (0, Kr.jsxs)(Kr.Fragment, {
          children: [(0, Kr.jsx)("div", {
            className: "WorldCodeAiOutOfUsageTitle SmallTextBold",
            children: Dr("superBotXdTopUp:outOfUsageTitle")
          }), (0, Kr.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, Kr.jsx)(Xr.e, {
              name: "hourglass"
            }), (0, Kr.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, Kr.jsx)("b", {
                children: Dr(null !== Lr && void 0 !== Lr && Lr.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== br && (0, Kr.jsx)("span", {
                children: br
              })]
            })]
          }), wr(Dr("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  64662: () => {}
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);