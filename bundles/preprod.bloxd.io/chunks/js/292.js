export const id = 292;
export const ids = [292];
export const modules = {
  38793: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => WO
    });
    var TO = MO(63),
      SO = MO(38814),
      HO = MO(13),
      IO = MO(1489),
      uO = MO(4571),
      kO = MO(7224),
      aO = MO(1943),
      QO = MO(2910),
      LO = MO(1951),
      gO = MO(4203),
      zO = MO(1940),
      EO = MO(1602),
      PO = MO(2236),
      xO = MO(2918),
      XO = MO(2951),
      pO = MO(1410),
      wO = MO(662),
      CO = MO(1501),
      ZO = MO(1415),
      KO = MO(38802),
      UO = MO(2464);
    const sO = new Set(Object.keys({
      invalid: !0,
      notYetRedeemable: !0,
      loginRequired: !0,
      verifyHuman: !0,
      rateLimited: !0,
      dailyLimit: !0,
      notEligible: !0,
      unavailable: !0
    }));
    async function AO(OO, DO, MO) {
      let TO, SO;
      try {
        TO = await DO()
      } catch (IO) {
        return console.error("Redeeming a gift card couldn't get a traffic code:", IO), IO instanceof UO.b ? {
          ok: !1,
          reason: "verifyHuman"
        } : {
          ok: !1,
          reason: "failed",
          unsent: !0
        }
      }
      try {
        SO = await OO(KO.i, {
          code: MO,
          trafficCode: TO
        })
      } catch (IO) {
        return IO instanceof wO.b && 435 === IO.httpCode && IO.errorMessageForUser === KO.l ? {
          ok: !1,
          reason: "tooFast"
        } : (console.error("Redeeming a gift card failed:", IO), {
          ok: !1,
          reason: "failed"
        })
      }
      const HO = function(OO) {
        if ("object" !== typeof OO || null === OO) return null;
        const DO = OO;
        if (!0 === DO.ok) {
          if ("number" !== typeof DO.gems || "number" !== typeof DO.balance) return null;
          const OO = {
            ok: !0,
            gems: DO.gems,
            balance: DO.balance
          };
          return !0 === DO.alreadyRedeemed ? {
            ...OO,
            alreadyRedeemed: !0
          } : OO
        }
        if (!1 !== DO.ok || "string" !== typeof DO.reason) return null;
        switch (DO.reason) {
          case "notYetRedeemable":
            return "number" === typeof DO.redeemableAt ? {
              ok: !1,
              reason: "notYetRedeemable",
              redeemableAt: DO.redeemableAt
            } : null;
          case "rateLimited":
          case "dailyLimit":
            return "number" === typeof DO.retryAt ? {
              ok: !1,
              reason: DO.reason,
              retryAt: DO.retryAt
            } : null
        }
        return {
          ok: !1,
          reason: sO.has(DO.reason) ? DO.reason : "unavailable"
        }
      }(SO);
      return null === HO ? (console.error("Redeeming a gift card got an answer it can't read:", SO), {
        ok: !1,
        reason: "failed"
      }) : HO
    }
    var RO = MO(38791),
      jO = MO(38808),
      eO = MO(1386);
    const yO = 6e4,
      iO = 5e3;

    function YO(OO) {
      return null === (0, SO.j)(OO) && OO.replace(/[\s-]/g, "").length >= SO.e
    }

    function WO(OO) {
      let {
        initialCode: DO,
        onSpend: MO
      } = OO;
      const {
        t: KO
      } = (0, IO.E)(), UO = function() {
        const OO = (0, RO.e)(),
          [DO, MO] = (0, TO.useState)(!1);
        return (0, TO.useEffect)((() => {
          if (null !== OO) return;
          const DO = setTimeout((() => {
            MO(!0)
          }), iO);
          return () => {
            clearTimeout(DO)
          }
        }), [OO]), null !== OO && void 0 !== OO ? OO : DO ? "on" : null
      }(), {
        userContext: sO,
        isUserContextUpdating: WO
      } = (0, pO.d)(), {
        gameState: fO
      } = (0, HO.n)(["gameState"]), NO = (0, XO.b)(), [lO, dO] = (0, TO.useState)((() => function(OO) {
        if (null === OO) return "";
        const DO = (0, SO.j)(OO);
        return null === DO ? OO : (0, SO.g)(DO)
      }(DO))), [qO, hO] = (0, TO.useState)({
        kind: "enter"
      }), [rO, cO] = (0, TO.useState)(!1), [JO, BO] = (0, TO.useState)(null), [mO, FO] = (0, TO.useState)(null), [tO, oO] = (0, TO.useState)(0), vO = (0, TO.useRef)(null), VO = (0, TO.useRef)(new Set), bO = (0, SO.j)(lO), GO = sO.isLoggedIn();
      (0, TO.useEffect)((() => {
        BO(null)
      }), [GO]), (0, TO.useEffect)((() => {
        if (null === mO) return;
        const OO = setTimeout((() => {
          FO(null)
        }), yO);
        return () => {
          clearTimeout(OO)
        }
      }), [mO]);
      const nO = null === JO || void 0 === JO ? void 0 : JO.reason;
      if ((0, TO.useEffect)((() => {
          var OO, DO;
          "enter" === qO.kind && "invalid" === nO && (null === (OO = vO.current) || void 0 === OO || OO.focus(), null === (DO = vO.current) || void 0 === DO || DO.select())
        }), [qO.kind, nO]), "on" !== UO) return (0, eO.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, eO.jsx)(EO.b, {
          children: KO("giftCardRedeem:title")
        }), null === UO ? (0, eO.jsx)(LO.c, {}) : (0, eO.jsx)("div", {
          className: "GiftCardRedeemText",
          children: KO("offSite" === UO ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
        })]
      });
      async function OD() {
        if (null === bO || rO) return;
        cO(!0), BO(null);
        const OO = await
        function(OO) {
          return AO(((OO, DO) => (0, ZO.postJsonWithMetricsCookiesAndJsonResponse)(`${CO.clientSideServerUrls.indexUrl}${OO}`, DO, {
            retries: 1,
            onFailedAttempt: OO => {
              if (!(OO instanceof wO.b && 401 === OO.httpCode)) throw OO
            }
          })), (async () => await (await ZO.userContextManager.getCurrentUserContext()).getTrafficCode()), OO)
        }(bO), DO = !0 === OO.ok ? null : OO, MO = "failed" === (null === DO || void 0 === DO ? void 0 : DO.reason) && !0 !== DO.unsent;
        if ((null === DO || MO) && uO.premiumCurrencyWalletStore.refresh(), NO.current) {
          if (cO(!1), MO && VO.current.add(bO), !0 === OO.ok) {
            const DO = !0 === OO.alreadyRedeemed && !VO.current.has(bO);
            return VO.current.delete(bO), hO({
              kind: "done",
              gems: OO.gems,
              balance: OO.balance,
              alreadyRedeemed: DO
            }), void(DO || oO((OO => OO + 1)))
          }
          BO(DO), (0, jO.h)(DO) && (FO(bO), hO({
            kind: "enter"
          }))
        }
      }
      const DD = JO && (0, eO.jsx)("div", {
          className: ("notYetRedeemable" === JO.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
          children: (0, jO.d)(KO, JO)
        }),
        MD = (0, eO.jsx)(xO.b, {
          disabled: rO,
          onClick: () => {
            BO(null), hO({
              kind: "enter"
            })
          },
          children: KO("giftCardRedeem:changeCode")
        });
      if ("done" === qO.kind) return (0, eO.jsxs)("div", {
        className: "GiftCardRedeemStep GiftCardRedeemDone",
        children: [(0, eO.jsx)(aO.b, {
          showSignal: tO
        }), qO.alreadyRedeemed ? (0, eO.jsxs)(eO.Fragment, {
          children: [(0, eO.jsx)(EO.b, {
            children: KO("giftCardRedeem:title")
          }), (0, eO.jsx)("div", {
            className: "GiftCardRedeemText",
            children: KO("giftCardRedeem:alreadyRedeemed")
          })]
        }) : (0, eO.jsxs)(eO.Fragment, {
          children: [(0, eO.jsx)(EO.b, {
            children: KO("giftCardRedeem:doneTitle")
          }), (0, eO.jsxs)("div", {
            className: "GiftCardRedeemAdded",
            children: ["+", (0, eO.jsx)(gO.j, {
              amount: qO.gems
            })]
          })]
        }), (0, eO.jsxs)("div", {
          className: "GiftCardRedeemBalance SmallTextBold",
          children: [KO("giftCardRedeem:balance"), " ", (0, eO.jsx)(gO.j, {
            amount: qO.balance
          })]
        }), (0, eO.jsx)(zO.m, {
          className: "GiftCardRedeemPrimary",
          onClick: MO,
          children: KO("giftCardRedeem:spend")
        }), (0, eO.jsx)(xO.b, {
          onClick: () => {
            dO(""), hO({
              kind: "enter"
            })
          },
          children: KO("giftCardRedeem:another")
        })]
      });
      if ("confirm" === qO.kind && (WO || !GO)) return (0, eO.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, eO.jsx)(EO.b, {
          children: KO("giftCardRedeem:loginTitle")
        }), WO ? (0, eO.jsx)(LO.c, {}) : (0, eO.jsxs)(eO.Fragment, {
          children: [(0, eO.jsx)("div", {
            className: "GiftCardRedeemText",
            children: KO("giftCardRedeem:loginText")
          }), (0, eO.jsx)(QO.d, {
            showProgressUpdateMessage: !1
          })]
        }), MD]
      });
      if ("confirm" === qO.kind && null !== bO) {
        const OO = sO.getPlayerName();
        return (0, eO.jsxs)("div", {
          className: "GiftCardRedeemStep",
          children: [(0, eO.jsx)(EO.b, {
            children: KO("giftCardRedeem:title")
          }), (0, eO.jsx)("div", {
            className: "GiftCardRedeemText",
            children: KO("giftCardRedeem:confirmTo", {
              name: OO
            })
          }), (0, eO.jsx)("div", {
            className: "GiftCardRedeemCode",
            children: (0, SO.g)(bO)
          }), DD, (0, eO.jsx)(zO.m, {
            className: "GiftCardRedeemPrimary",
            loading: rO,
            padDefaultFocus: !0,
            onClick: () => {
              OD()
            },
            children: KO("giftCardRedeem:redeem")
          }), (0, eO.jsxs)("div", {
            className: "GiftCardRedeemLinks",
            children: [MD, !(0, HO.g)(fO) && (0, eO.jsx)(xO.b, {
              disabled: rO,
              onClick: () => {
                (0, kO.h)(sO.whamm)
              },
              children: KO("giftCardRedeem:switchAccount", {
                name: OO
              })
            })]
          })]
        })
      }
      const TD = null !== bO && bO !== mO,
        SD = () => {
          TD && (BO(null), hO({
            kind: "confirm"
          }))
        };
      return (0, eO.jsxs)("div", {
        className: "GiftCardRedeemStep",
        "data-replay-mask-input": !0,
        children: [(0, eO.jsx)(EO.b, {
          children: KO("giftCardRedeem:title")
        }), (0, eO.jsx)(PO.b, {
          className: "GiftCardRedeemInput",
          domRef: vO,
          defaultValue: lO,
          placeholderText: KO("giftCardRedeem:codePlaceholder"),
          ariaLabel: KO("giftCardRedeem:codeLabel"),
          maxLength: 32,
          autoCapitalize: "characters",
          autoCorrect: "off",
          enterKeyHint: "go",
          onValueChange: OO => {
            dO(OO), null === JO || null !== mO && (0, SO.j)(OO) === mO || BO(null)
          },
          onEnter: SD
        }), DD, null === JO && YO(lO) && (0, eO.jsx)("div", {
          className: "GiftCardRedeemError SmallTextBold",
          children: KO("giftCardRedeem:codeShape")
        }), (0, eO.jsx)(zO.m, {
          className: "GiftCardRedeemPrimary",
          disabled: !TD,
          onClick: SD,
          children: KO("general:continue")
        })]
      })
    }
  },
  38791: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO,
      g: () => IO
    });
    var TO = MO(96),
      SO = MO(4166);

    function HO() {
      const OO = TO.featureFlags.isOwnTopLevelSite,
        DO = SO.e.useAnswer(OO);
      return OO ? null === DO ? null : DO ? "on" : "off" : "offSite"
    }

    function IO() {
      return "on" === HO()
    }
  },
  38808: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      g: () => SO,
      h: () => uO
    });
    var TO = MO(38802);

    function SO(OO) {
      return new Date(OO).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function HO(OO) {
      const DO = new Date(OO);
      return DO.toDateString() === (new Date).toDateString() ? DO.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : SO(OO)
    }

    function IO(OO, DO) {
      switch (DO.reason) {
        case "notYetRedeemable":
          return OO("giftCardRedeem:notYetRedeemable", {
            time: SO(DO.redeemableAt)
          });
        case "verifyHuman":
          return OO("accountRecovery:verifyHuman");
        case "tooFast":
          return OO(TO.l);
        case "rateLimited":
        case "dailyLimit":
          return OO(`giftCardRedeem:${DO.reason}`, {
            time: HO(DO.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return OO(`giftCardRedeem:${DO.reason}`)
      }
    }

    function uO(OO) {
      return "invalid" === OO.reason || "notYetRedeemable" === OO.reason
    }
  },
  38802: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => SO,
      i: () => TO,
      l: () => HO,
      o: () => uO,
      q: () => IO
    });
    const TO = "/index/gift-cards/redeem",
      SO = "/index/gift-cards/purchased",
      HO = "giftCardRedeem:tooFast";

    function IO(OO) {
      return "notRequired" !== (null === OO || void 0 === OO ? void 0 : OO.cancellationWaiver)
    }
    const uO = {
      cancellationWaiver: "1"
    }
  },
  38814: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => SO,
      g: () => uO,
      j: () => IO
    });
    const TO = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      SO = 16,
      HO = 4;

    function IO(OO) {
      const DO = OO.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (DO.length !== SO) return null;
      for (const MO of DO)
        if (!TO.includes(MO)) return null;
      return DO
    }

    function uO(OO) {
      const DO = [];
      for (let MO = 0; MO < OO.length; MO += HO) DO.push(OO.slice(MO, MO + HO));
      return DO.join("-")
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);