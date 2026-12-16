export const id = 289;
export const ids = [289];
export const modules = {
  38396: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Yw
    });
    var Fw = Uw(76),
      Dw = Uw(38411),
      uw = Uw(18),
      jw = Uw(1527),
      pw = Uw(4670),
      ow = Uw(7225),
      Lw = Uw(1947),
      Kw = Uw(2958),
      tw = Uw(1951),
      ew = Uw(4297),
      Qw = Uw(1943),
      hw = Uw(1629),
      Ew = Uw(2289),
      Zw = Uw(2960),
      gw = Uw(3002),
      Ww = Uw(1455),
      nw = Uw(776),
      sw = Uw(1538),
      aw = Uw(1462),
      Aw = Uw(38402),
      lw = Uw(2481);
    const dw = new Set(Object.keys({
      invalid: !0,
      notYetRedeemable: !0,
      loginRequired: !0,
      verifyHuman: !0,
      rateLimited: !0,
      dailyLimit: !0,
      notEligible: !0,
      unavailable: !0
    }));
    async function Hw(ww, Pw, Uw) {
      let Fw, Dw;
      try {
        Fw = await Pw()
      } catch (jw) {
        return console.error("Redeeming a gift card couldn't get a traffic code:", jw), jw instanceof lw.b ? {
          ok: !1,
          reason: "verifyHuman"
        } : {
          ok: !1,
          reason: "failed",
          unsent: !0
        }
      }
      try {
        Dw = await ww(Aw.d, {
          code: Uw,
          trafficCode: Fw
        })
      } catch (jw) {
        return jw instanceof nw.d && 435 === jw.httpCode && jw.errorMessageForUser === Aw.f ? {
          ok: !1,
          reason: "tooFast"
        } : (console.error("Redeeming a gift card failed:", jw), {
          ok: !1,
          reason: "failed"
        })
      }
      const uw = function(ww) {
        if ("object" !== typeof ww || null === ww) return null;
        const Pw = ww;
        if (!0 === Pw.ok) {
          if ("number" !== typeof Pw.gems || "number" !== typeof Pw.balance) return null;
          const ww = {
            ok: !0,
            gems: Pw.gems,
            balance: Pw.balance
          };
          return !0 === Pw.alreadyRedeemed ? {
            ...ww,
            alreadyRedeemed: !0
          } : ww
        }
        if (!1 !== Pw.ok || "string" !== typeof Pw.reason) return null;
        switch (Pw.reason) {
          case "notYetRedeemable":
            return "number" === typeof Pw.redeemableAt ? {
              ok: !1,
              reason: "notYetRedeemable",
              redeemableAt: Pw.redeemableAt
            } : null;
          case "rateLimited":
          case "dailyLimit":
            return "number" === typeof Pw.retryAt ? {
              ok: !1,
              reason: Pw.reason,
              retryAt: Pw.retryAt
            } : null
        }
        return {
          ok: !1,
          reason: dw.has(Pw.reason) ? Pw.reason : "unavailable"
        }
      }(Dw);
      return null === uw ? (console.error("Redeeming a gift card got an answer it can't read:", Dw), {
        ok: !1,
        reason: "failed"
      }) : uw
    }
    var qw = Uw(38387),
      Mw = Uw(38409),
      mw = Uw(1428);
    const fw = 6e4,
      Bw = 5e3;

    function zw(ww) {
      return null === (0, Dw.j)(ww) && ww.replace(/[\s-]/g, "").length >= Dw.e
    }

    function Yw(ww) {
      let {
        initialCode: Pw,
        onSpend: Uw
      } = ww;
      const {
        t: Aw
      } = (0, jw.F)(), lw = function() {
        const ww = (0, qw.e)(),
          [Pw, Uw] = (0, Fw.useState)(!1);
        return (0, Fw.useEffect)((() => {
          if (null !== ww) return;
          const Pw = setTimeout((() => {
            Uw(!0)
          }), Bw);
          return () => {
            clearTimeout(Pw)
          }
        }), [ww]), null !== ww && void 0 !== ww ? ww : Pw ? "on" : null
      }(), {
        userContext: dw,
        isUserContextUpdating: Yw
      } = (0, Ww.b)(), {
        gameState: Sw
      } = (0, uw.p)(["gameState"]), iw = (0, gw.b)(), [kw, xw] = (0, Fw.useState)((() => function(ww) {
        if (null === ww) return "";
        const Pw = (0, Dw.j)(ww);
        return null === Pw ? ww : (0, Dw.g)(Pw)
      }(Pw))), [Gw, vw] = (0, Fw.useState)({
        kind: "enter"
      }), [Cw, yw] = (0, Fw.useState)(!1), [Rw, Ow] = (0, Fw.useState)(null), [Tw, Jw] = (0, Fw.useState)(null), [Vw, rw] = (0, Fw.useState)(0), Iw = (0, Fw.useRef)(null), Xw = (0, Fw.useRef)(new Set), Nw = (0, Dw.j)(kw), bw = dw.isLoggedIn();
      (0, Fw.useEffect)((() => {
        Ow(null)
      }), [bw]), (0, Fw.useEffect)((() => {
        if (null === Tw) return;
        const ww = setTimeout((() => {
          Jw(null)
        }), fw);
        return () => {
          clearTimeout(ww)
        }
      }), [Tw]);
      const wP = null === Rw || void 0 === Rw ? void 0 : Rw.reason;
      if ((0, Fw.useEffect)((() => {
          var ww, Pw;
          "enter" === Gw.kind && "invalid" === wP && (null === (ww = Iw.current) || void 0 === ww || ww.focus(), null === (Pw = Iw.current) || void 0 === Pw || Pw.select())
        }), [Gw.kind, wP]), "on" !== lw) return (0, mw.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, mw.jsx)(hw.c, {
          children: Aw("giftCardRedeem:title")
        }), null === lw ? (0, mw.jsx)(tw.d, {}) : (0, mw.jsx)("div", {
          className: "GiftCardRedeemText",
          children: Aw("offSite" === lw ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
        })]
      });
      async function PP() {
        if (null === Nw || Cw) return;
        yw(!0), Ow(null);
        const ww = await
        function(ww) {
          return Hw(((ww, Pw) => (0, aw.postJsonWithMetricsCookiesAndJsonResponse)(`${sw.clientSideServerUrls.indexUrl}${ww}`, Pw, {
            retries: 1,
            onFailedAttempt: ww => {
              if (!(ww instanceof nw.d && 401 === ww.httpCode)) throw ww
            }
          })), (async () => await (await aw.userContextManager.getCurrentUserContext()).getTrafficCode()), ww)
        }(Nw), Pw = !0 === ww.ok ? null : ww, Uw = "failed" === (null === Pw || void 0 === Pw ? void 0 : Pw.reason) && !0 !== Pw.unsent;
        if ((null === Pw || Uw) && pw.premiumCurrencyWalletStore.refresh(), iw.current) {
          if (yw(!1), Uw && Xw.current.add(Nw), !0 === ww.ok) {
            const Pw = !0 === ww.alreadyRedeemed && !Xw.current.has(Nw);
            return Xw.current.delete(Nw), vw({
              kind: "done",
              gems: ww.gems,
              balance: ww.balance,
              alreadyRedeemed: Pw
            }), void(Pw || rw((ww => ww + 1)))
          }
          Ow(Pw), (0, Mw.k)(Pw) && (Jw(Nw), vw({
            kind: "enter"
          }))
        }
      }
      const UP = Rw && (0, mw.jsx)("div", {
          className: ("notYetRedeemable" === Rw.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
          children: (0, Mw.e)(Aw, Rw)
        }),
        FP = (0, mw.jsx)(Zw.c, {
          disabled: Cw,
          onClick: () => {
            Ow(null), vw({
              kind: "enter"
            })
          },
          children: Aw("giftCardRedeem:changeCode")
        });
      if ("done" === Gw.kind) return (0, mw.jsxs)("div", {
        className: "GiftCardRedeemStep GiftCardRedeemDone",
        children: [(0, mw.jsx)(Lw.b, {
          showSignal: Vw
        }), Gw.alreadyRedeemed ? (0, mw.jsxs)(mw.Fragment, {
          children: [(0, mw.jsx)(hw.c, {
            children: Aw("giftCardRedeem:title")
          }), (0, mw.jsx)("div", {
            className: "GiftCardRedeemText",
            children: Aw("giftCardRedeem:alreadyRedeemed")
          })]
        }) : (0, mw.jsxs)(mw.Fragment, {
          children: [(0, mw.jsx)(hw.c, {
            children: Aw("giftCardRedeem:doneTitle")
          }), (0, mw.jsxs)("div", {
            className: "GiftCardRedeemAdded",
            children: ["+", (0, mw.jsx)(ew.e, {
              amount: Gw.gems
            })]
          })]
        }), (0, mw.jsxs)("div", {
          className: "GiftCardRedeemBalance SmallTextBold",
          children: [Aw("giftCardRedeem:balance"), " ", (0, mw.jsx)(ew.e, {
            amount: Gw.balance
          })]
        }), (0, mw.jsx)(Qw.n, {
          className: "GiftCardRedeemPrimary",
          onClick: Uw,
          children: Aw("giftCardRedeem:spend")
        }), (0, mw.jsx)(Zw.c, {
          onClick: () => {
            xw(""), vw({
              kind: "enter"
            })
          },
          children: Aw("giftCardRedeem:another")
        })]
      });
      if ("confirm" === Gw.kind && (Yw || !bw)) return (0, mw.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, mw.jsx)(hw.c, {
          children: Aw("giftCardRedeem:loginTitle")
        }), Yw ? (0, mw.jsx)(tw.d, {}) : (0, mw.jsxs)(mw.Fragment, {
          children: [(0, mw.jsx)("div", {
            className: "GiftCardRedeemText",
            children: Aw("giftCardRedeem:loginText")
          }), (0, mw.jsx)(Kw.d, {
            showProgressUpdateMessage: !1
          })]
        }), FP]
      });
      if ("confirm" === Gw.kind && null !== Nw) {
        const ww = dw.getPlayerName();
        return (0, mw.jsxs)("div", {
          className: "GiftCardRedeemStep",
          children: [(0, mw.jsx)(hw.c, {
            children: Aw("giftCardRedeem:title")
          }), (0, mw.jsx)("div", {
            className: "GiftCardRedeemText",
            children: Aw("giftCardRedeem:confirmTo", {
              name: ww
            })
          }), (0, mw.jsx)("div", {
            className: "GiftCardRedeemCode",
            children: (0, Dw.g)(Nw)
          }), UP, (0, mw.jsx)(Qw.n, {
            className: "GiftCardRedeemPrimary",
            loading: Cw,
            padDefaultFocus: !0,
            onClick: () => {
              PP()
            },
            children: Aw("giftCardRedeem:redeem")
          }), (0, mw.jsxs)("div", {
            className: "GiftCardRedeemLinks",
            children: [FP, !(0, uw.g)(Sw) && (0, mw.jsx)(Zw.c, {
              disabled: Cw,
              onClick: () => {
                (0, ow.d)(dw.whamm)
              },
              children: Aw("giftCardRedeem:switchAccount", {
                name: ww
              })
            })]
          })]
        })
      }
      const DP = null !== Nw && Nw !== Tw,
        uP = () => {
          DP && (Ow(null), vw({
            kind: "confirm"
          }))
        };
      return (0, mw.jsxs)("div", {
        className: "GiftCardRedeemStep",
        "data-replay-mask-input": !0,
        children: [(0, mw.jsx)(hw.c, {
          children: Aw("giftCardRedeem:title")
        }), (0, mw.jsx)(Ew.e, {
          className: "GiftCardRedeemInput",
          domRef: Iw,
          defaultValue: kw,
          placeholderText: Aw("giftCardRedeem:codePlaceholder"),
          ariaLabel: Aw("giftCardRedeem:codeLabel"),
          maxLength: 32,
          autoCapitalize: "characters",
          autoCorrect: "off",
          enterKeyHint: "go",
          onValueChange: ww => {
            xw(ww), null === Rw || null !== Tw && (0, Dw.j)(ww) === Tw || Ow(null)
          },
          onEnter: uP
        }), UP, null === Rw && zw(kw) && (0, mw.jsx)("div", {
          className: "GiftCardRedeemError SmallTextBold",
          children: Aw("giftCardRedeem:codeShape")
        }), (0, mw.jsx)(Qw.n, {
          className: "GiftCardRedeemPrimary",
          disabled: !DP,
          onClick: uP,
          children: Aw("general:continue")
        })]
      })
    }
  },
  38387: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => uw,
      i: () => jw
    });
    var Fw = Uw(127),
      Dw = Uw(4271);

    function uw() {
      const ww = Fw.featureFlags.isOwnTopLevelSite,
        Pw = Dw.c.useAnswer(ww);
      return ww ? null === Pw ? null : Pw ? "on" : "off" : "offSite"
    }

    function jw() {
      return "on" === uw()
    }
  },
  38409: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      h: () => Dw,
      k: () => pw
    });
    var Fw = Uw(38402);

    function Dw(ww) {
      return new Date(ww).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function uw(ww) {
      const Pw = new Date(ww);
      return Pw.toDateString() === (new Date).toDateString() ? Pw.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : Dw(ww)
    }

    function jw(ww, Pw) {
      switch (Pw.reason) {
        case "notYetRedeemable":
          return ww("giftCardRedeem:notYetRedeemable", {
            time: Dw(Pw.redeemableAt)
          });
        case "verifyHuman":
          return ww("accountRecovery:verifyHuman");
        case "tooFast":
          return ww(Fw.f);
        case "rateLimited":
        case "dailyLimit":
          return ww(`giftCardRedeem:${Pw.reason}`, {
            time: uw(Pw.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return ww(`giftCardRedeem:${Pw.reason}`)
      }
    }

    function pw(ww) {
      return "invalid" === ww.reason || "notYetRedeemable" === ww.reason
    }
  },
  38402: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Dw,
      d: () => Fw,
      f: () => uw,
      i: () => pw,
      j: () => jw
    });
    const Fw = "/index/gift-cards/redeem",
      Dw = "/index/gift-cards/purchased",
      uw = "giftCardRedeem:tooFast";

    function jw(ww) {
      return "notRequired" !== (null === ww || void 0 === ww ? void 0 : ww.cancellationWaiver)
    }
    const pw = {
      cancellationWaiver: "1"
    }
  },
  38411: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Dw,
      g: () => pw,
      j: () => jw
    });
    const Fw = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      Dw = 16,
      uw = 4;

    function jw(ww) {
      const Pw = ww.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (Pw.length !== Dw) return null;
      for (const Uw of Pw)
        if (!Fw.includes(Uw)) return null;
      return Pw
    }

    function pw(ww) {
      const Pw = [];
      for (let Uw = 0; Uw < ww.length; Uw += uw) Pw.push(ww.slice(Uw, Uw + uw));
      return Pw.join("-")
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);