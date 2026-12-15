export const id = 283;
export const ids = [283];
export const modules = {
  38424: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => mD
    });
    var kD = FD(66),
      sD = FD(38446),
      UD = FD(18),
      xD = FD(1447),
      dD = FD(2326),
      uD = FD(6962),
      pD = FD(1870),
      zD = FD(2980),
      jD = FD(1875),
      tD = FD(2449),
      eD = FD(1862),
      yD = FD(1558),
      hD = FD(2204),
      rD = FD(2983),
      GD = FD(3016),
      BD = FD(1385),
      LD = FD(708),
      SD = FD(1455),
      fD = FD(1393),
      nD = FD(38432),
      qD = FD(2593);
    const ID = new Set(Object.keys({
      invalid: !0,
      notYetRedeemable: !0,
      loginRequired: !0,
      verifyHuman: !0,
      rateLimited: !0,
      dailyLimit: !0,
      notEligible: !0,
      unavailable: !0
    }));
    async function cD(DD, JD, FD) {
      let kD, sD;
      try {
        kD = await JD()
      } catch (xD) {
        return console.error("Redeeming a gift card couldn't get a traffic code:", xD), xD instanceof qD.e ? {
          ok: !1,
          reason: "verifyHuman"
        } : {
          ok: !1,
          reason: "failed",
          unsent: !0
        }
      }
      try {
        sD = await DD(nD.f, {
          code: FD,
          trafficCode: kD
        })
      } catch (xD) {
        return xD instanceof LD.c && 435 === xD.httpCode && xD.errorMessageForUser === nD.g ? {
          ok: !1,
          reason: "tooFast"
        } : (console.error("Redeeming a gift card failed:", xD), {
          ok: !1,
          reason: "failed"
        })
      }
      const UD = function(DD) {
        if ("object" !== typeof DD || null === DD) return null;
        const JD = DD;
        if (!0 === JD.ok) {
          if ("number" !== typeof JD.gems || "number" !== typeof JD.balance) return null;
          const DD = {
            ok: !0,
            gems: JD.gems,
            balance: JD.balance
          };
          return !0 === JD.alreadyRedeemed ? {
            ...DD,
            alreadyRedeemed: !0
          } : DD
        }
        if (!1 !== JD.ok || "string" !== typeof JD.reason) return null;
        switch (JD.reason) {
          case "notYetRedeemable":
            return "number" === typeof JD.redeemableAt ? {
              ok: !1,
              reason: "notYetRedeemable",
              redeemableAt: JD.redeemableAt
            } : null;
          case "rateLimited":
          case "dailyLimit":
            return "number" === typeof JD.retryAt ? {
              ok: !1,
              reason: JD.reason,
              retryAt: JD.retryAt
            } : null
        }
        return {
          ok: !1,
          reason: ID.has(JD.reason) ? JD.reason : "unavailable"
        }
      }(sD);
      return null === UD ? (console.error("Redeeming a gift card got an answer it can't read:", sD), {
        ok: !1,
        reason: "failed"
      }) : UD
    }
    var CD = FD(38413),
      ZD = FD(38441),
      VD = FD(1349);
    const bD = 6e4,
      TD = 5e3;

    function iD(DD) {
      return null === (0, sD.k)(DD) && DD.replace(/[\s-]/g, "").length >= sD.e
    }

    function mD(DD) {
      let {
        initialCode: JD,
        onSpend: FD
      } = DD;
      const {
        t: nD
      } = (0, xD.I)(), qD = function() {
        const DD = (0, CD.c)(),
          [JD, FD] = (0, kD.useState)(!1);
        return (0, kD.useEffect)((() => {
          if (null !== DD) return;
          const JD = setTimeout((() => {
            FD(!0)
          }), TD);
          return () => {
            clearTimeout(JD)
          }
        }), [DD]), null !== DD && void 0 !== DD ? DD : JD ? "on" : null
      }(), {
        userContext: ID,
        isUserContextUpdating: mD
      } = (0, BD.b)(), {
        gameState: KD
      } = (0, UD.p)(["gameState"]), ED = (0, GD.b)(), [YD, MD] = (0, kD.useState)((() => function(DD) {
        if (null === DD) return "";
        const JD = (0, sD.k)(DD);
        return null === JD ? DD : (0, sD.i)(JD)
      }(JD))), [ND, aD] = (0, kD.useState)({
        kind: "enter"
      }), [RD, HD] = (0, kD.useState)(!1), [oD, gD] = (0, kD.useState)(null), [vD, PD] = (0, kD.useState)(null), [lD, OD] = (0, kD.useState)(0), QD = (0, kD.useRef)(null), XD = (0, kD.useRef)(new Set), wD = (0, sD.k)(YD), WD = ID.isLoggedIn();
      (0, kD.useEffect)((() => {
        gD(null)
      }), [WD]), (0, kD.useEffect)((() => {
        if (null === vD) return;
        const DD = setTimeout((() => {
          PD(null)
        }), bD);
        return () => {
          clearTimeout(DD)
        }
      }), [vD]);
      const AD = null === oD || void 0 === oD ? void 0 : oD.reason;
      if ((0, kD.useEffect)((() => {
          var DD, JD;
          "enter" === ND.kind && "invalid" === AD && (null === (DD = QD.current) || void 0 === DD || DD.focus(), null === (JD = QD.current) || void 0 === JD || JD.select())
        }), [ND.kind, AD]), "on" !== qD) return (0, VD.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, VD.jsx)(yD.c, {
          children: nD("giftCardRedeem:title")
        }), null === qD ? (0, VD.jsx)(jD.c, {}) : (0, VD.jsx)("div", {
          className: "GiftCardRedeemText",
          children: nD("offSite" === qD ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
        })]
      });
      async function DJ() {
        if (null === wD || RD) return;
        HD(!0), gD(null);
        const DD = await
        function(DD) {
          return cD(((DD, JD) => (0, fD.postJsonWithMetricsCookiesAndJsonResponse)(`${SD.clientSideServerUrls.indexUrl}${DD}`, JD, {
            retries: 1,
            onFailedAttempt: DD => {
              if (!(DD instanceof LD.c && 401 === DD.httpCode)) throw DD
            }
          })), (async () => await (await fD.userContextManager.getCurrentUserContext()).getTrafficCode()), DD)
        }(wD), JD = !0 === DD.ok ? null : DD, FD = "failed" === (null === JD || void 0 === JD ? void 0 : JD.reason) && !0 !== JD.unsent;
        if ((null === JD || FD) && dD.premiumCurrencyWalletStore.refresh(), ED.current) {
          if (HD(!1), FD && XD.current.add(wD), !0 === DD.ok) {
            const JD = !0 === DD.alreadyRedeemed && !XD.current.has(wD);
            return XD.current.delete(wD), aD({
              kind: "done",
              gems: DD.gems,
              balance: DD.balance,
              alreadyRedeemed: JD
            }), void(JD || OD((DD => DD + 1)))
          }
          gD(JD), (0, ZD.d)(JD) && (PD(wD), aD({
            kind: "enter"
          }))
        }
      }
      const JJ = oD && (0, VD.jsx)("div", {
          className: ("notYetRedeemable" === oD.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
          children: (0, ZD.b)(nD, oD)
        }),
        FJ = (0, VD.jsx)(rD.c, {
          disabled: RD,
          onClick: () => {
            gD(null), aD({
              kind: "enter"
            })
          },
          children: nD("giftCardRedeem:changeCode")
        });
      if ("done" === ND.kind) return (0, VD.jsxs)("div", {
        className: "GiftCardRedeemStep GiftCardRedeemDone",
        children: [(0, VD.jsx)(pD.c, {
          showSignal: lD
        }), ND.alreadyRedeemed ? (0, VD.jsxs)(VD.Fragment, {
          children: [(0, VD.jsx)(yD.c, {
            children: nD("giftCardRedeem:title")
          }), (0, VD.jsx)("div", {
            className: "GiftCardRedeemText",
            children: nD("giftCardRedeem:alreadyRedeemed")
          })]
        }) : (0, VD.jsxs)(VD.Fragment, {
          children: [(0, VD.jsx)(yD.c, {
            children: nD("giftCardRedeem:doneTitle")
          }), (0, VD.jsxs)("div", {
            className: "GiftCardRedeemAdded",
            children: ["+", (0, VD.jsx)(tD.d, {
              amount: ND.gems
            })]
          })]
        }), (0, VD.jsxs)("div", {
          className: "GiftCardRedeemBalance SmallTextBold",
          children: [nD("giftCardRedeem:balance"), " ", (0, VD.jsx)(tD.d, {
            amount: ND.balance
          })]
        }), (0, VD.jsx)(eD.q, {
          className: "GiftCardRedeemPrimary",
          onClick: FD,
          children: nD("giftCardRedeem:spend")
        }), (0, VD.jsx)(rD.c, {
          onClick: () => {
            MD(""), aD({
              kind: "enter"
            })
          },
          children: nD("giftCardRedeem:another")
        })]
      });
      if ("confirm" === ND.kind && (mD || !WD)) return (0, VD.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, VD.jsx)(yD.c, {
          children: nD("giftCardRedeem:loginTitle")
        }), mD ? (0, VD.jsx)(jD.c, {}) : (0, VD.jsxs)(VD.Fragment, {
          children: [(0, VD.jsx)("div", {
            className: "GiftCardRedeemText",
            children: nD("giftCardRedeem:loginText")
          }), (0, VD.jsx)(zD.c, {
            showProgressUpdateMessage: !1
          })]
        }), FJ]
      });
      if ("confirm" === ND.kind && null !== wD) {
        const DD = ID.getPlayerName();
        return (0, VD.jsxs)("div", {
          className: "GiftCardRedeemStep",
          children: [(0, VD.jsx)(yD.c, {
            children: nD("giftCardRedeem:title")
          }), (0, VD.jsx)("div", {
            className: "GiftCardRedeemText",
            children: nD("giftCardRedeem:confirmTo", {
              name: DD
            })
          }), (0, VD.jsx)("div", {
            className: "GiftCardRedeemCode",
            children: (0, sD.i)(wD)
          }), JJ, (0, VD.jsx)(eD.q, {
            className: "GiftCardRedeemPrimary",
            loading: RD,
            padDefaultFocus: !0,
            onClick: () => {
              DJ()
            },
            children: nD("giftCardRedeem:redeem")
          }), (0, VD.jsxs)("div", {
            className: "GiftCardRedeemLinks",
            children: [FJ, !(0, UD.i)(KD) && (0, VD.jsx)(rD.c, {
              disabled: RD,
              onClick: () => {
                (0, uD.h)(ID.whamm)
              },
              children: nD("giftCardRedeem:switchAccount", {
                name: DD
              })
            })]
          })]
        })
      }
      const kJ = null !== wD && wD !== vD,
        sJ = () => {
          kJ && (gD(null), aD({
            kind: "confirm"
          }))
        };
      return (0, VD.jsxs)("div", {
        className: "GiftCardRedeemStep",
        "data-replay-mask-input": !0,
        children: [(0, VD.jsx)(yD.c, {
          children: nD("giftCardRedeem:title")
        }), (0, VD.jsx)(hD.b, {
          className: "GiftCardRedeemInput",
          domRef: QD,
          defaultValue: YD,
          placeholderText: nD("giftCardRedeem:codePlaceholder"),
          ariaLabel: nD("giftCardRedeem:codeLabel"),
          maxLength: 32,
          autoCapitalize: "characters",
          autoCorrect: "off",
          enterKeyHint: "go",
          onValueChange: DD => {
            MD(DD), null === oD || null !== vD && (0, sD.k)(DD) === vD || gD(null)
          },
          onEnter: sJ
        }), JJ, null === oD && iD(YD) && (0, VD.jsx)("div", {
          className: "GiftCardRedeemError SmallTextBold",
          children: nD("giftCardRedeem:codeShape")
        }), (0, VD.jsx)(eD.q, {
          className: "GiftCardRedeemPrimary",
          disabled: !kJ,
          onClick: sJ,
          children: nD("general:continue")
        })]
      })
    }
  },
  38413: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => UD,
      f: () => xD
    });
    var kD = FD(105),
      sD = FD(5060);

    function UD() {
      const DD = kD.featureFlags.isOwnTopLevelSite,
        JD = sD.d.useAnswer(DD);
      return DD ? null === JD ? null : JD ? "on" : "off" : "offSite"
    }

    function xD() {
      return "on" === UD()
    }
  },
  38441: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => xD,
      c: () => sD,
      d: () => dD
    });
    var kD = FD(38432);

    function sD(DD) {
      return new Date(DD).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function UD(DD) {
      const JD = new Date(DD);
      return JD.toDateString() === (new Date).toDateString() ? JD.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : sD(DD)
    }

    function xD(DD, JD) {
      switch (JD.reason) {
        case "notYetRedeemable":
          return DD("giftCardRedeem:notYetRedeemable", {
            time: sD(JD.redeemableAt)
          });
        case "verifyHuman":
          return DD("accountRecovery:verifyHuman");
        case "tooFast":
          return DD(kD.g);
        case "rateLimited":
        case "dailyLimit":
          return DD(`giftCardRedeem:${JD.reason}`, {
            time: UD(JD.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return DD(`giftCardRedeem:${JD.reason}`)
      }
    }

    function dD(DD) {
      return "invalid" === DD.reason || "notYetRedeemable" === DD.reason
    }
  },
  38432: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => sD,
      f: () => kD,
      g: () => UD,
      j: () => dD,
      n: () => xD
    });
    const kD = "/index/gift-cards/redeem",
      sD = "/index/gift-cards/purchased",
      UD = "giftCardRedeem:tooFast";

    function xD(DD) {
      return "notRequired" !== (null === DD || void 0 === DD ? void 0 : DD.cancellationWaiver)
    }
    const dD = {
      cancellationWaiver: "1"
    }
  },
  38446: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => sD,
      i: () => dD,
      k: () => xD
    });
    const kD = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      sD = 16,
      UD = 4;

    function xD(DD) {
      const JD = DD.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (JD.length !== sD) return null;
      for (const FD of JD)
        if (!kD.includes(FD)) return null;
      return JD
    }

    function dD(DD) {
      const JD = [];
      for (let FD = 0; FD < DD.length; FD += UD) JD.push(DD.slice(FD, FD + UD));
      return JD.join("-")
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);