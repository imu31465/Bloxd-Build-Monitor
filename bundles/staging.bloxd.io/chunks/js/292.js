export const id = 292;
export const ids = [292];
export const modules = {
  38758: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => pe
    });
    var Me = Ne(64),
      qe = Ne(38772),
      ye = Ne(23),
      Ye = Ne(1535),
      te = Ne(4620),
      le = Ne(7303),
      se = Ne(1979),
      Qe = Ne(3002),
      xe = Ne(1982),
      Re = Ne(4217),
      Le = Ne(1974),
      me = Ne(1658),
      he = Ne(2327),
      ue = Ne(3005),
      He = Ne(3036),
      Xe = Ne(1458),
      de = Ne(742),
      Ve = Ne(1541),
      Fe = Ne(1464),
      Se = Ne(38763),
      Ze = Ne(2506);
    const je = new Set(Object.keys({
      invalid: !0,
      notYetRedeemable: !0,
      loginRequired: !0,
      verifyHuman: !0,
      rateLimited: !0,
      dailyLimit: !0,
      notEligible: !0,
      unavailable: !0
    }));
    async function Ke(ee, Pe, Ne) {
      let Me, qe;
      try {
        Me = await Pe()
      } catch (Ye) {
        return console.error("Redeeming a gift card couldn't get a traffic code:", Ye), Ye instanceof Ze.c ? {
          ok: !1,
          reason: "verifyHuman"
        } : {
          ok: !1,
          reason: "failed",
          unsent: !0
        }
      }
      try {
        qe = await ee(Se.c, {
          code: Ne,
          trafficCode: Me
        })
      } catch (Ye) {
        return Ye instanceof de.b && 435 === Ye.httpCode && Ye.errorMessageForUser === Se.e ? {
          ok: !1,
          reason: "tooFast"
        } : (console.error("Redeeming a gift card failed:", Ye), {
          ok: !1,
          reason: "failed"
        })
      }
      const ye = function(ee) {
        if ("object" !== typeof ee || null === ee) return null;
        const Pe = ee;
        if (!0 === Pe.ok) {
          if ("number" !== typeof Pe.gems || "number" !== typeof Pe.balance) return null;
          const ee = {
            ok: !0,
            gems: Pe.gems,
            balance: Pe.balance
          };
          return !0 === Pe.alreadyRedeemed ? {
            ...ee,
            alreadyRedeemed: !0
          } : ee
        }
        if (!1 !== Pe.ok || "string" !== typeof Pe.reason) return null;
        switch (Pe.reason) {
          case "notYetRedeemable":
            return "number" === typeof Pe.redeemableAt ? {
              ok: !1,
              reason: "notYetRedeemable",
              redeemableAt: Pe.redeemableAt
            } : null;
          case "rateLimited":
          case "dailyLimit":
            return "number" === typeof Pe.retryAt ? {
              ok: !1,
              reason: Pe.reason,
              retryAt: Pe.retryAt
            } : null
        }
        return {
          ok: !1,
          reason: je.has(Pe.reason) ? Pe.reason : "unavailable"
        }
      }(qe);
      return null === ye ? (console.error("Redeeming a gift card got an answer it can't read:", qe), {
        ok: !1,
        reason: "failed"
      }) : ye
    }
    var ze = Ne(38753),
      We = Ne(38770),
      ke = Ne(1411);
    const De = 6e4,
      Je = 5e3;

    function ve(ee) {
      return null === (0, qe.j)(ee) && ee.replace(/[\s-]/g, "").length >= qe.c
    }

    function pe(ee) {
      let {
        initialCode: Pe,
        onSpend: Ne
      } = ee;
      const {
        t: Se
      } = (0, Ye.D)(), Ze = function() {
        const ee = (0, ze.e)(),
          [Pe, Ne] = (0, Me.useState)(!1);
        return (0, Me.useEffect)((() => {
          if (null !== ee) return;
          const Pe = setTimeout((() => {
            Ne(!0)
          }), Je);
          return () => {
            clearTimeout(Pe)
          }
        }), [ee]), null !== ee && void 0 !== ee ? ee : Pe ? "on" : null
      }(), {
        userContext: je,
        isUserContextUpdating: pe
      } = (0, Xe.d)(), {
        gameState: Ae
      } = (0, ye.m)(["gameState"]), ne = (0, He.d)(), [Ue, we] = (0, Me.useState)((() => function(ee) {
        if (null === ee) return "";
        const Pe = (0, qe.j)(ee);
        return null === Pe ? ee : (0, qe.f)(Pe)
      }(Pe))), [Ee, Te] = (0, Me.useState)({
        kind: "enter"
      }), [oe, ge] = (0, Me.useState)(!1), [Ge, re] = (0, Me.useState)(null), [Be, Ce] = (0, Me.useState)(null), [fe, Ie] = (0, Me.useState)(0), ie = (0, Me.useRef)(null), Oe = (0, Me.useRef)(new Set), ce = (0, qe.j)(Ue), ae = je.isLoggedIn();
      (0, Me.useEffect)((() => {
        re(null)
      }), [ae]), (0, Me.useEffect)((() => {
        if (null === Be) return;
        const ee = setTimeout((() => {
          Ce(null)
        }), De);
        return () => {
          clearTimeout(ee)
        }
      }), [Be]);
      const be = null === Ge || void 0 === Ge ? void 0 : Ge.reason;
      if ((0, Me.useEffect)((() => {
          var ee, Pe;
          "enter" === Ee.kind && "invalid" === be && (null === (ee = ie.current) || void 0 === ee || ee.focus(), null === (Pe = ie.current) || void 0 === Pe || Pe.select())
        }), [Ee.kind, be]), "on" !== Ze) return (0, ke.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, ke.jsx)(me.b, {
          children: Se("giftCardRedeem:title")
        }), null === Ze ? (0, ke.jsx)(xe.b, {}) : (0, ke.jsx)("div", {
          className: "GiftCardRedeemText",
          children: Se("offSite" === Ze ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
        })]
      });
      async function eP() {
        if (null === ce || oe) return;
        ge(!0), re(null);
        const ee = await
        function(ee) {
          return Ke(((ee, Pe) => (0, Fe.postJsonWithMetricsCookiesAndJsonResponse)(`${Ve.clientSideServerUrls.indexUrl}${ee}`, Pe, {
            retries: 1,
            onFailedAttempt: ee => {
              if (!(ee instanceof de.b && 401 === ee.httpCode)) throw ee
            }
          })), (async () => await (await Fe.userContextManager.getCurrentUserContext()).getTrafficCode()), ee)
        }(ce), Pe = !0 === ee.ok ? null : ee, Ne = "failed" === (null === Pe || void 0 === Pe ? void 0 : Pe.reason) && !0 !== Pe.unsent;
        if ((null === Pe || Ne) && te.premiumCurrencyWalletStore.refresh(), ne.current) {
          if (ge(!1), Ne && Oe.current.add(ce), !0 === ee.ok) {
            const Pe = !0 === ee.alreadyRedeemed && !Oe.current.has(ce);
            return Oe.current.delete(ce), Te({
              kind: "done",
              gems: ee.gems,
              balance: ee.balance,
              alreadyRedeemed: Pe
            }), void(Pe || Ie((ee => ee + 1)))
          }
          re(Pe), (0, We.e)(Pe) && (Ce(ce), Te({
            kind: "enter"
          }))
        }
      }
      const PP = Ge && (0, ke.jsx)("div", {
          className: ("notYetRedeemable" === Ge.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
          children: (0, We.b)(Se, Ge)
        }),
        NP = (0, ke.jsx)(ue.d, {
          disabled: oe,
          onClick: () => {
            re(null), Te({
              kind: "enter"
            })
          },
          children: Se("giftCardRedeem:changeCode")
        });
      if ("done" === Ee.kind) return (0, ke.jsxs)("div", {
        className: "GiftCardRedeemStep GiftCardRedeemDone",
        children: [(0, ke.jsx)(se.c, {
          showSignal: fe
        }), Ee.alreadyRedeemed ? (0, ke.jsxs)(ke.Fragment, {
          children: [(0, ke.jsx)(me.b, {
            children: Se("giftCardRedeem:title")
          }), (0, ke.jsx)("div", {
            className: "GiftCardRedeemText",
            children: Se("giftCardRedeem:alreadyRedeemed")
          })]
        }) : (0, ke.jsxs)(ke.Fragment, {
          children: [(0, ke.jsx)(me.b, {
            children: Se("giftCardRedeem:doneTitle")
          }), (0, ke.jsxs)("div", {
            className: "GiftCardRedeemAdded",
            children: ["+", (0, ke.jsx)(Re.d, {
              amount: Ee.gems
            })]
          })]
        }), (0, ke.jsxs)("div", {
          className: "GiftCardRedeemBalance SmallTextBold",
          children: [Se("giftCardRedeem:balance"), " ", (0, ke.jsx)(Re.d, {
            amount: Ee.balance
          })]
        }), (0, ke.jsx)(Le.m, {
          className: "GiftCardRedeemPrimary",
          onClick: Ne,
          children: Se("giftCardRedeem:spend")
        }), (0, ke.jsx)(ue.d, {
          onClick: () => {
            we(""), Te({
              kind: "enter"
            })
          },
          children: Se("giftCardRedeem:another")
        })]
      });
      if ("confirm" === Ee.kind && (pe || !ae)) return (0, ke.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, ke.jsx)(me.b, {
          children: Se("giftCardRedeem:loginTitle")
        }), pe ? (0, ke.jsx)(xe.b, {}) : (0, ke.jsxs)(ke.Fragment, {
          children: [(0, ke.jsx)("div", {
            className: "GiftCardRedeemText",
            children: Se("giftCardRedeem:loginText")
          }), (0, ke.jsx)(Qe.b, {
            showProgressUpdateMessage: !1
          })]
        }), NP]
      });
      if ("confirm" === Ee.kind && null !== ce) {
        const ee = je.getPlayerName();
        return (0, ke.jsxs)("div", {
          className: "GiftCardRedeemStep",
          children: [(0, ke.jsx)(me.b, {
            children: Se("giftCardRedeem:title")
          }), (0, ke.jsx)("div", {
            className: "GiftCardRedeemText",
            children: Se("giftCardRedeem:confirmTo", {
              name: ee
            })
          }), (0, ke.jsx)("div", {
            className: "GiftCardRedeemCode",
            children: (0, qe.f)(ce)
          }), PP, (0, ke.jsx)(Le.m, {
            className: "GiftCardRedeemPrimary",
            loading: oe,
            padDefaultFocus: !0,
            onClick: () => {
              eP()
            },
            children: Se("giftCardRedeem:redeem")
          }), (0, ke.jsxs)("div", {
            className: "GiftCardRedeemLinks",
            children: [NP, !(0, ye.h)(Ae) && (0, ke.jsx)(ue.d, {
              disabled: oe,
              onClick: () => {
                (0, le.f)(je.whamm)
              },
              children: Se("giftCardRedeem:switchAccount", {
                name: ee
              })
            })]
          })]
        })
      }
      const MP = null !== ce && ce !== Be,
        qP = () => {
          MP && (re(null), Te({
            kind: "confirm"
          }))
        };
      return (0, ke.jsxs)("div", {
        className: "GiftCardRedeemStep",
        "data-replay-mask-input": !0,
        children: [(0, ke.jsx)(me.b, {
          children: Se("giftCardRedeem:title")
        }), (0, ke.jsx)(he.b, {
          className: "GiftCardRedeemInput",
          domRef: ie,
          defaultValue: Ue,
          placeholderText: Se("giftCardRedeem:codePlaceholder"),
          ariaLabel: Se("giftCardRedeem:codeLabel"),
          maxLength: 32,
          autoCapitalize: "characters",
          autoCorrect: "off",
          enterKeyHint: "go",
          onValueChange: ee => {
            we(ee), null === Ge || null !== Be && (0, qe.j)(ee) === Be || re(null)
          },
          onEnter: qP
        }), PP, null === Ge && ve(Ue) && (0, ke.jsx)("div", {
          className: "GiftCardRedeemError SmallTextBold",
          children: Se("giftCardRedeem:codeShape")
        }), (0, ke.jsx)(Le.m, {
          className: "GiftCardRedeemPrimary",
          disabled: !MP,
          onClick: qP,
          children: Se("general:continue")
        })]
      })
    }
  },
  38753: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => ye,
      h: () => Ye
    });
    var Me = Ne(99),
      qe = Ne(4189);

    function ye() {
      const ee = Me.featureFlags.isOwnTopLevelSite,
        Pe = qe.d.useAnswer(ee);
      return ee ? null === Pe ? null : Pe ? "on" : "off" : "offSite"
    }

    function Ye() {
      return "on" === ye()
    }
  },
  38770: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Ye,
      c: () => qe,
      e: () => te
    });
    var Me = Ne(38763);

    function qe(ee) {
      return new Date(ee).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function ye(ee) {
      const Pe = new Date(ee);
      return Pe.toDateString() === (new Date).toDateString() ? Pe.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : qe(ee)
    }

    function Ye(ee, Pe) {
      switch (Pe.reason) {
        case "notYetRedeemable":
          return ee("giftCardRedeem:notYetRedeemable", {
            time: qe(Pe.redeemableAt)
          });
        case "verifyHuman":
          return ee("accountRecovery:verifyHuman");
        case "tooFast":
          return ee(Me.e);
        case "rateLimited":
        case "dailyLimit":
          return ee(`giftCardRedeem:${Pe.reason}`, {
            time: ye(Pe.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return ee(`giftCardRedeem:${Pe.reason}`)
      }
    }

    function te(ee) {
      return "invalid" === ee.reason || "notYetRedeemable" === ee.reason
    }
  },
  38763: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe,
      c: () => Me,
      e: () => ye,
      i: () => te,
      k: () => Ye
    });
    const Me = "/index/gift-cards/redeem",
      qe = "/index/gift-cards/purchased",
      ye = "giftCardRedeem:tooFast";

    function Ye(ee) {
      return "notRequired" !== (null === ee || void 0 === ee ? void 0 : ee.cancellationWaiver)
    }
    const te = {
      cancellationWaiver: "1"
    }
  },
  38772: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe,
      f: () => te,
      j: () => Ye
    });
    const Me = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      qe = 16,
      ye = 4;

    function Ye(ee) {
      const Pe = ee.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (Pe.length !== qe) return null;
      for (const Ne of Pe)
        if (!Me.includes(Ne)) return null;
      return Pe
    }

    function te(ee) {
      const Pe = [];
      for (let Ne = 0; Ne < ee.length; Ne += ye) Pe.push(ee.slice(Ne, Ne + ye));
      return Pe.join("-")
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);