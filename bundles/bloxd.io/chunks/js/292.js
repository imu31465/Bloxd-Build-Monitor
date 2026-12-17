export const id = 292;
export const ids = [292];
export const modules = {
  39232: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => rU
    });
    var nU = eU(70),
      FU = eU(39246),
      OU = eU(15),
      pU = eU(1527),
      KU = eU(4702),
      TU = eU(7394),
      wU = eU(1982),
      qU = eU(3037),
      uU = eU(1985),
      AU = eU(4297),
      lU = eU(1979),
      JU = eU(1662),
      WU = eU(2351),
      aU = eU(3039),
      zU = eU(3075),
      fU = eU(1468),
      tU = eU(769),
      HU = eU(1538),
      DU = eU(1475),
      RU = eU(39237),
      LU = eU(2550);
    const SU = new Set(Object.keys({
      invalid: !0,
      notYetRedeemable: !0,
      loginRequired: !0,
      verifyHuman: !0,
      rateLimited: !0,
      dailyLimit: !0,
      notEligible: !0,
      unavailable: !0
    }));
    async function cU(UU, jU, eU) {
      let nU, FU;
      try {
        nU = await jU()
      } catch (pU) {
        return console.error("Redeeming a gift card couldn't get a traffic code:", pU), pU instanceof LU.e ? {
          ok: !1,
          reason: "verifyHuman"
        } : {
          ok: !1,
          reason: "failed",
          unsent: !0
        }
      }
      try {
        FU = await UU(RU.e, {
          code: eU,
          trafficCode: nU
        })
      } catch (pU) {
        return pU instanceof tU.e && 435 === pU.httpCode && pU.errorMessageForUser === RU.i ? {
          ok: !1,
          reason: "tooFast"
        } : (console.error("Redeeming a gift card failed:", pU), {
          ok: !1,
          reason: "failed"
        })
      }
      const OU = function(UU) {
        if ("object" !== typeof UU || null === UU) return null;
        const jU = UU;
        if (!0 === jU.ok) {
          if ("number" !== typeof jU.gems || "number" !== typeof jU.balance) return null;
          const UU = {
            ok: !0,
            gems: jU.gems,
            balance: jU.balance
          };
          return !0 === jU.alreadyRedeemed ? {
            ...UU,
            alreadyRedeemed: !0
          } : UU
        }
        if (!1 !== jU.ok || "string" !== typeof jU.reason) return null;
        switch (jU.reason) {
          case "notYetRedeemable":
            return "number" === typeof jU.redeemableAt ? {
              ok: !1,
              reason: "notYetRedeemable",
              redeemableAt: jU.redeemableAt
            } : null;
          case "rateLimited":
          case "dailyLimit":
            return "number" === typeof jU.retryAt ? {
              ok: !1,
              reason: jU.reason,
              retryAt: jU.retryAt
            } : null
        }
        return {
          ok: !1,
          reason: SU.has(jU.reason) ? jU.reason : "unavailable"
        }
      }(FU);
      return null === OU ? (console.error("Redeeming a gift card got an answer it can't read:", FU), {
        ok: !1,
        reason: "failed"
      }) : OU
    }
    var NU = eU(39224),
      XU = eU(39241),
      oU = eU(1435);
    const EU = 6e4,
      BU = 5e3;

    function ZU(UU) {
      return null === (0, FU.h)(UU) && UU.replace(/[\s-]/g, "").length >= FU.c
    }

    function rU(UU) {
      let {
        initialCode: jU,
        onSpend: eU
      } = UU;
      const {
        t: RU
      } = (0, pU.P)(), LU = function() {
        const UU = (0, NU.d)(),
          [jU, eU] = (0, nU.useState)(!1);
        return (0, nU.useEffect)((() => {
          if (null !== UU) return;
          const jU = setTimeout((() => {
            eU(!0)
          }), BU);
          return () => {
            clearTimeout(jU)
          }
        }), [UU]), null !== UU && void 0 !== UU ? UU : jU ? "on" : null
      }(), {
        userContext: SU,
        isUserContextUpdating: rU
      } = (0, fU.b)(), {
        gameState: YU
      } = (0, OU.p)(["gameState"]), IU = (0, zU.d)(), [GU, hU] = (0, nU.useState)((() => function(UU) {
        if (null === UU) return "";
        const jU = (0, FU.h)(UU);
        return null === jU ? UU : (0, FU.e)(jU)
      }(jU))), [VU, yU] = (0, nU.useState)({
        kind: "enter"
      }), [iU, gU] = (0, nU.useState)(!1), [QU, CU] = (0, nU.useState)(null), [mU, kU] = (0, nU.useState)(null), [sU, bU] = (0, nU.useState)(0), MU = (0, nU.useRef)(null), xU = (0, nU.useRef)(new Set), vU = (0, FU.h)(GU), PU = SU.isLoggedIn();
      (0, nU.useEffect)((() => {
        CU(null)
      }), [PU]), (0, nU.useEffect)((() => {
        if (null === mU) return;
        const UU = setTimeout((() => {
          kU(null)
        }), EU);
        return () => {
          clearTimeout(UU)
        }
      }), [mU]);
      const dU = null === QU || void 0 === QU ? void 0 : QU.reason;
      if ((0, nU.useEffect)((() => {
          var UU, jU;
          "enter" === VU.kind && "invalid" === dU && (null === (UU = MU.current) || void 0 === UU || UU.focus(), null === (jU = MU.current) || void 0 === jU || jU.select())
        }), [VU.kind, dU]), "on" !== LU) return (0, oU.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, oU.jsx)(JU.c, {
          children: RU("giftCardRedeem:title")
        }), null === LU ? (0, oU.jsx)(uU.e, {}) : (0, oU.jsx)("div", {
          className: "GiftCardRedeemText",
          children: RU("offSite" === LU ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
        })]
      });
      async function Uj() {
        if (null === vU || iU) return;
        gU(!0), CU(null);
        const UU = await
        function(UU) {
          return cU(((UU, jU) => (0, DU.postJsonWithMetricsCookiesAndJsonResponse)(`${HU.clientSideServerUrls.indexUrl}${UU}`, jU, {
            retries: 1,
            onFailedAttempt: UU => {
              if (!(UU instanceof tU.e && 401 === UU.httpCode)) throw UU
            }
          })), (async () => await (await DU.userContextManager.getCurrentUserContext()).getTrafficCode()), UU)
        }(vU), jU = !0 === UU.ok ? null : UU, eU = "failed" === (null === jU || void 0 === jU ? void 0 : jU.reason) && !0 !== jU.unsent;
        if ((null === jU || eU) && KU.premiumCurrencyWalletStore.refresh(), IU.current) {
          if (gU(!1), eU && xU.current.add(vU), !0 === UU.ok) {
            const jU = !0 === UU.alreadyRedeemed && !xU.current.has(vU);
            return xU.current.delete(vU), yU({
              kind: "done",
              gems: UU.gems,
              balance: UU.balance,
              alreadyRedeemed: jU
            }), void(jU || bU((UU => UU + 1)))
          }
          CU(jU), (0, XU.e)(jU) && (kU(vU), yU({
            kind: "enter"
          }))
        }
      }
      const jj = QU && (0, oU.jsx)("div", {
          className: ("notYetRedeemable" === QU.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
          children: (0, XU.b)(RU, QU)
        }),
        ej = (0, oU.jsx)(aU.e, {
          disabled: iU,
          onClick: () => {
            CU(null), yU({
              kind: "enter"
            })
          },
          children: RU("giftCardRedeem:changeCode")
        });
      if ("done" === VU.kind) return (0, oU.jsxs)("div", {
        className: "GiftCardRedeemStep GiftCardRedeemDone",
        children: [(0, oU.jsx)(wU.d, {
          showSignal: sU
        }), VU.alreadyRedeemed ? (0, oU.jsxs)(oU.Fragment, {
          children: [(0, oU.jsx)(JU.c, {
            children: RU("giftCardRedeem:title")
          }), (0, oU.jsx)("div", {
            className: "GiftCardRedeemText",
            children: RU("giftCardRedeem:alreadyRedeemed")
          })]
        }) : (0, oU.jsxs)(oU.Fragment, {
          children: [(0, oU.jsx)(JU.c, {
            children: RU("giftCardRedeem:doneTitle")
          }), (0, oU.jsxs)("div", {
            className: "GiftCardRedeemAdded",
            children: ["+", (0, oU.jsx)(AU.f, {
              amount: VU.gems
            })]
          })]
        }), (0, oU.jsxs)("div", {
          className: "GiftCardRedeemBalance SmallTextBold",
          children: [RU("giftCardRedeem:balance"), " ", (0, oU.jsx)(AU.f, {
            amount: VU.balance
          })]
        }), (0, oU.jsx)(lU.o, {
          className: "GiftCardRedeemPrimary",
          onClick: eU,
          children: RU("giftCardRedeem:spend")
        }), (0, oU.jsx)(aU.e, {
          onClick: () => {
            hU(""), yU({
              kind: "enter"
            })
          },
          children: RU("giftCardRedeem:another")
        })]
      });
      if ("confirm" === VU.kind && (rU || !PU)) return (0, oU.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, oU.jsx)(JU.c, {
          children: RU("giftCardRedeem:loginTitle")
        }), rU ? (0, oU.jsx)(uU.e, {}) : (0, oU.jsxs)(oU.Fragment, {
          children: [(0, oU.jsx)("div", {
            className: "GiftCardRedeemText",
            children: RU("giftCardRedeem:loginText")
          }), (0, oU.jsx)(qU.d, {
            showProgressUpdateMessage: !1
          })]
        }), ej]
      });
      if ("confirm" === VU.kind && null !== vU) {
        const UU = SU.getPlayerName();
        return (0, oU.jsxs)("div", {
          className: "GiftCardRedeemStep",
          children: [(0, oU.jsx)(JU.c, {
            children: RU("giftCardRedeem:title")
          }), (0, oU.jsx)("div", {
            className: "GiftCardRedeemText",
            children: RU("giftCardRedeem:confirmTo", {
              name: UU
            })
          }), (0, oU.jsx)("div", {
            className: "GiftCardRedeemCode",
            children: (0, FU.e)(vU)
          }), jj, (0, oU.jsx)(lU.o, {
            className: "GiftCardRedeemPrimary",
            loading: iU,
            padDefaultFocus: !0,
            onClick: () => {
              Uj()
            },
            children: RU("giftCardRedeem:redeem")
          }), (0, oU.jsxs)("div", {
            className: "GiftCardRedeemLinks",
            children: [ej, !(0, OU.h)(YU) && (0, oU.jsx)(aU.e, {
              disabled: iU,
              onClick: () => {
                (0, TU.f)(SU.whamm)
              },
              children: RU("giftCardRedeem:switchAccount", {
                name: UU
              })
            })]
          })]
        })
      }
      const nj = null !== vU && vU !== mU,
        Fj = () => {
          nj && (CU(null), yU({
            kind: "confirm"
          }))
        };
      return (0, oU.jsxs)("div", {
        className: "GiftCardRedeemStep",
        "data-replay-mask-input": !0,
        children: [(0, oU.jsx)(JU.c, {
          children: RU("giftCardRedeem:title")
        }), (0, oU.jsx)(WU.c, {
          className: "GiftCardRedeemInput",
          domRef: MU,
          defaultValue: GU,
          placeholderText: RU("giftCardRedeem:codePlaceholder"),
          ariaLabel: RU("giftCardRedeem:codeLabel"),
          maxLength: 32,
          autoCapitalize: "characters",
          autoCorrect: "off",
          enterKeyHint: "go",
          onValueChange: UU => {
            hU(UU), null === QU || null !== mU && (0, FU.h)(UU) === mU || CU(null)
          },
          onEnter: Fj
        }), jj, null === QU && ZU(GU) && (0, oU.jsx)("div", {
          className: "GiftCardRedeemError SmallTextBold",
          children: RU("giftCardRedeem:codeShape")
        }), (0, oU.jsx)(lU.o, {
          className: "GiftCardRedeemPrimary",
          disabled: !nj,
          onClick: Fj,
          children: RU("general:continue")
        })]
      })
    }
  },
  39224: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => OU,
      h: () => pU
    });
    var nU = eU(113),
      FU = eU(4273);

    function OU() {
      const UU = nU.featureFlags.isOwnTopLevelSite,
        jU = FU.d.useAnswer(UU);
      return UU ? null === jU ? null : jU ? "on" : "off" : "offSite"
    }

    function pU() {
      return "on" === OU()
    }
  },
  39241: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU,
      d: () => FU,
      e: () => KU
    });
    var nU = eU(39237);

    function FU(UU) {
      return new Date(UU).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function OU(UU) {
      const jU = new Date(UU);
      return jU.toDateString() === (new Date).toDateString() ? jU.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : FU(UU)
    }

    function pU(UU, jU) {
      switch (jU.reason) {
        case "notYetRedeemable":
          return UU("giftCardRedeem:notYetRedeemable", {
            time: FU(jU.redeemableAt)
          });
        case "verifyHuman":
          return UU("accountRecovery:verifyHuman");
        case "tooFast":
          return UU(nU.i);
        case "rateLimited":
        case "dailyLimit":
          return UU(`giftCardRedeem:${jU.reason}`, {
            time: OU(jU.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return UU(`giftCardRedeem:${jU.reason}`)
      }
    }

    function KU(UU) {
      return "invalid" === UU.reason || "notYetRedeemable" === UU.reason
    }
  },
  39237: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => FU,
      e: () => nU,
      i: () => OU,
      k: () => KU,
      m: () => pU
    });
    const nU = "/index/gift-cards/redeem",
      FU = "/index/gift-cards/purchased",
      OU = "giftCardRedeem:tooFast";

    function pU(UU) {
      return "notRequired" !== (null === UU || void 0 === UU ? void 0 : UU.cancellationWaiver)
    }
    const KU = {
      cancellationWaiver: "1"
    }
  },
  39246: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU,
      e: () => KU,
      h: () => pU
    });
    const nU = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      FU = 16,
      OU = 4;

    function pU(UU) {
      const jU = UU.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (jU.length !== FU) return null;
      for (const eU of jU)
        if (!nU.includes(eU)) return null;
      return jU
    }

    function KU(UU) {
      const jU = [];
      for (let eU = 0; eU < UU.length; eU += OU) jU.push(UU.slice(eU, eU + OU));
      return jU.join("-")
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);