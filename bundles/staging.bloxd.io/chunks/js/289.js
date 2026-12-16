export const id = 289;
export const ids = [289];
export const modules = {
  38759: (II, JI, iI) => {
    iI.d(JI, {
      e: () => WI
    });
    var pI = iI(66),
      rI = iI(38774),
      mI = iI(12),
      EI = iI(1566),
      gI = iI(4752),
      wI = iI(7304),
      MI = iI(2014),
      uI = iI(2985),
      xI = iI(2021),
      kI = iI(4334),
      eI = iI(2008),
      PI = iI(1674),
      DI = iI(2346),
      LI = iI(2987),
      XI = iI(3028),
      HI = iI(1481),
      qI = iI(765),
      hI = iI(1574),
      ZI = iI(1488),
      KI = iI(38764),
      yI = iI(2527);
    const cI = new Set(Object.keys({
      invalid: !0,
      notYetRedeemable: !0,
      loginRequired: !0,
      verifyHuman: !0,
      rateLimited: !0,
      dailyLimit: !0,
      notEligible: !0,
      unavailable: !0
    }));
    async function nI(II, JI, iI) {
      let pI, rI;
      try {
        pI = await JI()
      } catch (EI) {
        return console.error("Redeeming a gift card couldn't get a traffic code:", EI), EI instanceof yI.d ? {
          ok: !1,
          reason: "verifyHuman"
        } : {
          ok: !1,
          reason: "failed",
          unsent: !0
        }
      }
      try {
        rI = await II(KI.e, {
          code: iI,
          trafficCode: pI
        })
      } catch (EI) {
        return EI instanceof qI.b && 435 === EI.httpCode && EI.errorMessageForUser === KI.i ? {
          ok: !1,
          reason: "tooFast"
        } : (console.error("Redeeming a gift card failed:", EI), {
          ok: !1,
          reason: "failed"
        })
      }
      const mI = function(II) {
        if ("object" !== typeof II || null === II) return null;
        const JI = II;
        if (!0 === JI.ok) {
          if ("number" !== typeof JI.gems || "number" !== typeof JI.balance) return null;
          const II = {
            ok: !0,
            gems: JI.gems,
            balance: JI.balance
          };
          return !0 === JI.alreadyRedeemed ? {
            ...II,
            alreadyRedeemed: !0
          } : II
        }
        if (!1 !== JI.ok || "string" !== typeof JI.reason) return null;
        switch (JI.reason) {
          case "notYetRedeemable":
            return "number" === typeof JI.redeemableAt ? {
              ok: !1,
              reason: "notYetRedeemable",
              redeemableAt: JI.redeemableAt
            } : null;
          case "rateLimited":
          case "dailyLimit":
            return "number" === typeof JI.retryAt ? {
              ok: !1,
              reason: JI.reason,
              retryAt: JI.retryAt
            } : null
        }
        return {
          ok: !1,
          reason: cI.has(JI.reason) ? JI.reason : "unavailable"
        }
      }(rI);
      return null === mI ? (console.error("Redeeming a gift card got an answer it can't read:", rI), {
        ok: !1,
        reason: "failed"
      }) : mI
    }
    var CI = iI(38750),
      FI = iI(38771),
      NI = iI(1453);
    const AI = 6e4,
      VI = 5e3;

    function bI(II) {
      return null === (0, rI.l)(II) && II.replace(/[\s-]/g, "").length >= rI.d
    }

    function WI(II) {
      let {
        initialCode: JI,
        onSpend: iI
      } = II;
      const {
        t: KI
      } = (0, EI.D)(), yI = function() {
        const II = (0, CI.b)(),
          [JI, iI] = (0, pI.useState)(!1);
        return (0, pI.useEffect)((() => {
          if (null !== II) return;
          const JI = setTimeout((() => {
            iI(!0)
          }), VI);
          return () => {
            clearTimeout(JI)
          }
        }), [II]), null !== II && void 0 !== II ? II : JI ? "on" : null
      }(), {
        userContext: cI,
        isUserContextUpdating: WI
      } = (0, HI.b)(), {
        gameState: GI
      } = (0, mI.o)(["gameState"]), jI = (0, XI.b)(), [oI, fI] = (0, pI.useState)((() => function(II) {
        if (null === II) return "";
        const JI = (0, rI.l)(II);
        return null === JI ? II : (0, rI.h)(JI)
      }(JI))), [sI, tI] = (0, pI.useState)({
        kind: "enter"
      }), [SI, TI] = (0, pI.useState)(!1), [dI, aI] = (0, pI.useState)(null), [OI, YI] = (0, pI.useState)(null), [RI, QI] = (0, pI.useState)(0), UI = (0, pI.useRef)(null), lI = (0, pI.useRef)(new Set), vI = (0, rI.l)(oI), zI = cI.isLoggedIn();
      (0, pI.useEffect)((() => {
        aI(null)
      }), [zI]), (0, pI.useEffect)((() => {
        if (null === OI) return;
        const II = setTimeout((() => {
          YI(null)
        }), AI);
        return () => {
          clearTimeout(II)
        }
      }), [OI]);
      const BI = null === dI || void 0 === dI ? void 0 : dI.reason;
      if ((0, pI.useEffect)((() => {
          var II, JI;
          "enter" === sI.kind && "invalid" === BI && (null === (II = UI.current) || void 0 === II || II.focus(), null === (JI = UI.current) || void 0 === JI || JI.select())
        }), [sI.kind, BI]), "on" !== yI) return (0, NI.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, NI.jsx)(PI.b, {
          children: KI("giftCardRedeem:title")
        }), null === yI ? (0, NI.jsx)(xI.d, {}) : (0, NI.jsx)("div", {
          className: "GiftCardRedeemText",
          children: KI("offSite" === yI ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
        })]
      });
      async function IJ() {
        if (null === vI || SI) return;
        TI(!0), aI(null);
        const II = await
        function(II) {
          return nI(((II, JI) => (0, ZI.postJsonWithMetricsCookiesAndJsonResponse)(`${hI.clientSideServerUrls.indexUrl}${II}`, JI, {
            retries: 1,
            onFailedAttempt: II => {
              if (!(II instanceof qI.b && 401 === II.httpCode)) throw II
            }
          })), (async () => await (await ZI.userContextManager.getCurrentUserContext()).getTrafficCode()), II)
        }(vI), JI = !0 === II.ok ? null : II, iI = "failed" === (null === JI || void 0 === JI ? void 0 : JI.reason) && !0 !== JI.unsent;
        if ((null === JI || iI) && gI.premiumCurrencyWalletStore.refresh(), jI.current) {
          if (TI(!1), iI && lI.current.add(vI), !0 === II.ok) {
            const JI = !0 === II.alreadyRedeemed && !lI.current.has(vI);
            return lI.current.delete(vI), tI({
              kind: "done",
              gems: II.gems,
              balance: II.balance,
              alreadyRedeemed: JI
            }), void(JI || QI((II => II + 1)))
          }
          aI(JI), (0, FI.g)(JI) && (YI(vI), tI({
            kind: "enter"
          }))
        }
      }
      const JJ = dI && (0, NI.jsx)("div", {
          className: ("notYetRedeemable" === dI.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
          children: (0, FI.c)(KI, dI)
        }),
        iJ = (0, NI.jsx)(LI.c, {
          disabled: SI,
          onClick: () => {
            aI(null), tI({
              kind: "enter"
            })
          },
          children: KI("giftCardRedeem:changeCode")
        });
      if ("done" === sI.kind) return (0, NI.jsxs)("div", {
        className: "GiftCardRedeemStep GiftCardRedeemDone",
        children: [(0, NI.jsx)(MI.c, {
          showSignal: RI
        }), sI.alreadyRedeemed ? (0, NI.jsxs)(NI.Fragment, {
          children: [(0, NI.jsx)(PI.b, {
            children: KI("giftCardRedeem:title")
          }), (0, NI.jsx)("div", {
            className: "GiftCardRedeemText",
            children: KI("giftCardRedeem:alreadyRedeemed")
          })]
        }) : (0, NI.jsxs)(NI.Fragment, {
          children: [(0, NI.jsx)(PI.b, {
            children: KI("giftCardRedeem:doneTitle")
          }), (0, NI.jsxs)("div", {
            className: "GiftCardRedeemAdded",
            children: ["+", (0, NI.jsx)(kI.b, {
              amount: sI.gems
            })]
          })]
        }), (0, NI.jsxs)("div", {
          className: "GiftCardRedeemBalance SmallTextBold",
          children: [KI("giftCardRedeem:balance"), " ", (0, NI.jsx)(kI.b, {
            amount: sI.balance
          })]
        }), (0, NI.jsx)(eI.p, {
          className: "GiftCardRedeemPrimary",
          onClick: iI,
          children: KI("giftCardRedeem:spend")
        }), (0, NI.jsx)(LI.c, {
          onClick: () => {
            fI(""), tI({
              kind: "enter"
            })
          },
          children: KI("giftCardRedeem:another")
        })]
      });
      if ("confirm" === sI.kind && (WI || !zI)) return (0, NI.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, NI.jsx)(PI.b, {
          children: KI("giftCardRedeem:loginTitle")
        }), WI ? (0, NI.jsx)(xI.d, {}) : (0, NI.jsxs)(NI.Fragment, {
          children: [(0, NI.jsx)("div", {
            className: "GiftCardRedeemText",
            children: KI("giftCardRedeem:loginText")
          }), (0, NI.jsx)(uI.b, {
            showProgressUpdateMessage: !1
          })]
        }), iJ]
      });
      if ("confirm" === sI.kind && null !== vI) {
        const II = cI.getPlayerName();
        return (0, NI.jsxs)("div", {
          className: "GiftCardRedeemStep",
          children: [(0, NI.jsx)(PI.b, {
            children: KI("giftCardRedeem:title")
          }), (0, NI.jsx)("div", {
            className: "GiftCardRedeemText",
            children: KI("giftCardRedeem:confirmTo", {
              name: II
            })
          }), (0, NI.jsx)("div", {
            className: "GiftCardRedeemCode",
            children: (0, rI.h)(vI)
          }), JJ, (0, NI.jsx)(eI.p, {
            className: "GiftCardRedeemPrimary",
            loading: SI,
            padDefaultFocus: !0,
            onClick: () => {
              IJ()
            },
            children: KI("giftCardRedeem:redeem")
          }), (0, NI.jsxs)("div", {
            className: "GiftCardRedeemLinks",
            children: [iJ, !(0, mI.e)(GI) && (0, NI.jsx)(LI.c, {
              disabled: SI,
              onClick: () => {
                (0, wI.g)(cI.whamm)
              },
              children: KI("giftCardRedeem:switchAccount", {
                name: II
              })
            })]
          })]
        })
      }
      const pJ = null !== vI && vI !== OI,
        rJ = () => {
          pJ && (aI(null), tI({
            kind: "confirm"
          }))
        };
      return (0, NI.jsxs)("div", {
        className: "GiftCardRedeemStep",
        "data-replay-mask-input": !0,
        children: [(0, NI.jsx)(PI.b, {
          children: KI("giftCardRedeem:title")
        }), (0, NI.jsx)(DI.e, {
          className: "GiftCardRedeemInput",
          domRef: UI,
          defaultValue: oI,
          placeholderText: KI("giftCardRedeem:codePlaceholder"),
          ariaLabel: KI("giftCardRedeem:codeLabel"),
          maxLength: 32,
          autoCapitalize: "characters",
          autoCorrect: "off",
          enterKeyHint: "go",
          onValueChange: II => {
            fI(II), null === dI || null !== OI && (0, rI.l)(II) === OI || aI(null)
          },
          onEnter: rJ
        }), JJ, null === dI && bI(oI) && (0, NI.jsx)("div", {
          className: "GiftCardRedeemError SmallTextBold",
          children: KI("giftCardRedeem:codeShape")
        }), (0, NI.jsx)(eI.p, {
          className: "GiftCardRedeemPrimary",
          disabled: !pJ,
          onClick: rJ,
          children: KI("general:continue")
        })]
      })
    }
  },
  38750: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI,
      f: () => EI
    });
    var pI = iI(114),
      rI = iI(4308);

    function mI() {
      const II = pI.featureFlags.isOwnTopLevelSite,
        JI = rI.d.useAnswer(II);
      return II ? null === JI ? null : JI ? "on" : "off" : "offSite"
    }

    function EI() {
      return "on" === mI()
    }
  },
  38771: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      d: () => rI,
      g: () => gI
    });
    var pI = iI(38764);

    function rI(II) {
      return new Date(II).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function mI(II) {
      const JI = new Date(II);
      return JI.toDateString() === (new Date).toDateString() ? JI.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : rI(II)
    }

    function EI(II, JI) {
      switch (JI.reason) {
        case "notYetRedeemable":
          return II("giftCardRedeem:notYetRedeemable", {
            time: rI(JI.redeemableAt)
          });
        case "verifyHuman":
          return II("accountRecovery:verifyHuman");
        case "tooFast":
          return II(pI.i);
        case "rateLimited":
        case "dailyLimit":
          return II(`giftCardRedeem:${JI.reason}`, {
            time: mI(JI.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return II(`giftCardRedeem:${JI.reason}`)
      }
    }

    function gI(II) {
      return "invalid" === II.reason || "notYetRedeemable" === II.reason
    }
  },
  38764: (II, JI, iI) => {
    iI.d(JI, {
      b: () => rI,
      e: () => pI,
      i: () => mI,
      j: () => gI,
      k: () => EI
    });
    const pI = "/index/gift-cards/redeem",
      rI = "/index/gift-cards/purchased",
      mI = "giftCardRedeem:tooFast";

    function EI(II) {
      return "notRequired" !== (null === II || void 0 === II ? void 0 : II.cancellationWaiver)
    }
    const gI = {
      cancellationWaiver: "1"
    }
  },
  38774: (II, JI, iI) => {
    iI.d(JI, {
      d: () => rI,
      h: () => gI,
      l: () => EI
    });
    const pI = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      rI = 16,
      mI = 4;

    function EI(II) {
      const JI = II.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (JI.length !== rI) return null;
      for (const iI of JI)
        if (!pI.includes(iI)) return null;
      return JI
    }

    function gI(II) {
      const JI = [];
      for (let iI = 0; iI < II.length; iI += mI) JI.push(II.slice(iI, iI + mI));
      return JI.join("-")
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);