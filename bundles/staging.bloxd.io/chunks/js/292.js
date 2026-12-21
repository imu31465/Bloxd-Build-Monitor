export const id = 292;
export const ids = [292];
export const modules = {
  38958: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => tk
    });
    var rk = jk(76),
      Yk = jk(38972),
      Qk = jk(21),
      wk = jk(1528),
      Tk = jk(4655),
      ck = jk(7279),
      yk = jk(1973),
      Uk = jk(2973),
      Ak = jk(1982),
      Ck = jk(4277),
      Ek = jk(1970),
      Gk = jk(1642),
      Lk = jk(2307),
      Dk = jk(2978),
      bk = jk(3014),
      Bk = jk(1454),
      Ik = jk(761),
      dk = jk(1543),
      lk = jk(1463),
      Sk = jk(38964),
      qk = jk(2486);
    const nk = new Set(Object.keys({
      invalid: !0,
      notYetRedeemable: !0,
      loginRequired: !0,
      verifyHuman: !0,
      rateLimited: !0,
      dailyLimit: !0,
      notEligible: !0,
      unavailable: !0
    }));
    async function Kk(kk, Rk, jk) {
      let rk, Yk;
      try {
        rk = await Rk()
      } catch (wk) {
        return console.error("Redeeming a gift card couldn't get a traffic code:", wk), wk instanceof qk.e ? {
          ok: !1,
          reason: "verifyHuman"
        } : {
          ok: !1,
          reason: "failed",
          unsent: !0
        }
      }
      try {
        Yk = await kk(Sk.d, {
          code: jk,
          trafficCode: rk
        })
      } catch (wk) {
        return wk instanceof Ik.d && 435 === wk.httpCode && wk.errorMessageForUser === Sk.f ? {
          ok: !1,
          reason: "tooFast"
        } : (console.error("Redeeming a gift card failed:", wk), {
          ok: !1,
          reason: "failed"
        })
      }
      const Qk = function(kk) {
        if ("object" !== typeof kk || null === kk) return null;
        const Rk = kk;
        if (!0 === Rk.ok) {
          if ("number" !== typeof Rk.gems || "number" !== typeof Rk.balance) return null;
          const kk = {
            ok: !0,
            gems: Rk.gems,
            balance: Rk.balance
          };
          return !0 === Rk.alreadyRedeemed ? {
            ...kk,
            alreadyRedeemed: !0
          } : kk
        }
        if (!1 !== Rk.ok || "string" !== typeof Rk.reason) return null;
        switch (Rk.reason) {
          case "notYetRedeemable":
            return "number" === typeof Rk.redeemableAt ? {
              ok: !1,
              reason: "notYetRedeemable",
              redeemableAt: Rk.redeemableAt
            } : null;
          case "rateLimited":
          case "dailyLimit":
            return "number" === typeof Rk.retryAt ? {
              ok: !1,
              reason: Rk.reason,
              retryAt: Rk.retryAt
            } : null
        }
        return {
          ok: !1,
          reason: nk.has(Rk.reason) ? Rk.reason : "unavailable"
        }
      }(Yk);
      return null === Qk ? (console.error("Redeeming a gift card got an answer it can't read:", Yk), {
        ok: !1,
        reason: "failed"
      }) : Qk
    }
    var ak = jk(38956),
      pk = jk(38967),
      zk = jk(1413);
    const Fk = 6e4,
      Hk = 5e3;

    function Zk(kk) {
      return null === (0, Yk.i)(kk) && kk.replace(/[\s-]/g, "").length >= Yk.e
    }

    function tk(kk) {
      let {
        initialCode: Rk,
        onSpend: jk
      } = kk;
      const {
        t: Sk
      } = (0, wk.D)(), qk = function() {
        const kk = (0, ak.d)(),
          [Rk, jk] = (0, rk.useState)(!1);
        return (0, rk.useEffect)((() => {
          if (null !== kk) return;
          const Rk = setTimeout((() => {
            jk(!0)
          }), Hk);
          return () => {
            clearTimeout(Rk)
          }
        }), [kk]), null !== kk && void 0 !== kk ? kk : Rk ? "on" : null
      }(), {
        userContext: nk,
        isUserContextUpdating: tk
      } = (0, Bk.d)(), {
        gameState: Xk
      } = (0, Qk.p)(["gameState"]), xk = (0, bk.e)(), [Jk, Nk] = (0, rk.useState)((() => function(kk) {
        if (null === kk) return "";
        const Rk = (0, Yk.i)(kk);
        return null === Rk ? kk : (0, Yk.g)(Rk)
      }(Rk))), [vk, fk] = (0, rk.useState)({
        kind: "enter"
      }), [ik, Vk] = (0, rk.useState)(!1), [sk, uk] = (0, rk.useState)(null), [Pk, mk] = (0, rk.useState)(null), [hk, gk] = (0, rk.useState)(0), ek = (0, rk.useRef)(null), Wk = (0, rk.useRef)(new Set), Ok = (0, Yk.i)(Jk), Mk = nk.isLoggedIn();
      (0, rk.useEffect)((() => {
        uk(null)
      }), [Mk]), (0, rk.useEffect)((() => {
        if (null === Pk) return;
        const kk = setTimeout((() => {
          mk(null)
        }), Fk);
        return () => {
          clearTimeout(kk)
        }
      }), [Pk]);
      const kR = null === sk || void 0 === sk ? void 0 : sk.reason;
      if ((0, rk.useEffect)((() => {
          var kk, Rk;
          "enter" === vk.kind && "invalid" === kR && (null === (kk = ek.current) || void 0 === kk || kk.focus(), null === (Rk = ek.current) || void 0 === Rk || Rk.select())
        }), [vk.kind, kR]), "on" !== qk) return (0, zk.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, zk.jsx)(Gk.c, {
          children: Sk("giftCardRedeem:title")
        }), null === qk ? (0, zk.jsx)(Ak.c, {}) : (0, zk.jsx)("div", {
          className: "GiftCardRedeemText",
          children: Sk("offSite" === qk ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
        })]
      });
      async function RR() {
        if (null === Ok || ik) return;
        Vk(!0), uk(null);
        const kk = await
        function(kk) {
          return Kk(((kk, Rk) => (0, lk.postJsonWithMetricsCookiesAndJsonResponse)(`${dk.clientSideServerUrls.indexUrl}${kk}`, Rk, {
            retries: 1,
            onFailedAttempt: kk => {
              if (!(kk instanceof Ik.d && 401 === kk.httpCode)) throw kk
            }
          })), (async () => await (await lk.userContextManager.getCurrentUserContext()).getTrafficCode()), kk)
        }(Ok), Rk = !0 === kk.ok ? null : kk, jk = "failed" === (null === Rk || void 0 === Rk ? void 0 : Rk.reason) && !0 !== Rk.unsent;
        if ((null === Rk || jk) && Tk.premiumCurrencyWalletStore.refresh(), xk.current) {
          if (Vk(!1), jk && Wk.current.add(Ok), !0 === kk.ok) {
            const Rk = !0 === kk.alreadyRedeemed && !Wk.current.has(Ok);
            return Wk.current.delete(Ok), fk({
              kind: "done",
              gems: kk.gems,
              balance: kk.balance,
              alreadyRedeemed: Rk
            }), void(Rk || gk((kk => kk + 1)))
          }
          uk(Rk), (0, pk.h)(Rk) && (mk(Ok), fk({
            kind: "enter"
          }))
        }
      }
      const jR = sk && (0, zk.jsx)("div", {
          className: ("notYetRedeemable" === sk.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
          children: (0, pk.c)(Sk, sk)
        }),
        rR = (0, zk.jsx)(Dk.e, {
          disabled: ik,
          onClick: () => {
            uk(null), fk({
              kind: "enter"
            })
          },
          children: Sk("giftCardRedeem:changeCode")
        });
      if ("done" === vk.kind) return (0, zk.jsxs)("div", {
        className: "GiftCardRedeemStep GiftCardRedeemDone",
        children: [(0, zk.jsx)(yk.b, {
          showSignal: hk
        }), vk.alreadyRedeemed ? (0, zk.jsxs)(zk.Fragment, {
          children: [(0, zk.jsx)(Gk.c, {
            children: Sk("giftCardRedeem:title")
          }), (0, zk.jsx)("div", {
            className: "GiftCardRedeemText",
            children: Sk("giftCardRedeem:alreadyRedeemed")
          })]
        }) : (0, zk.jsxs)(zk.Fragment, {
          children: [(0, zk.jsx)(Gk.c, {
            children: Sk("giftCardRedeem:doneTitle")
          }), (0, zk.jsxs)("div", {
            className: "GiftCardRedeemAdded",
            children: ["+", (0, zk.jsx)(Ck.g, {
              amount: vk.gems
            })]
          })]
        }), (0, zk.jsxs)("div", {
          className: "GiftCardRedeemBalance SmallTextBold",
          children: [Sk("giftCardRedeem:balance"), " ", (0, zk.jsx)(Ck.g, {
            amount: vk.balance
          })]
        }), (0, zk.jsx)(Ek.j, {
          className: "GiftCardRedeemPrimary",
          onClick: jk,
          children: Sk("giftCardRedeem:spend")
        }), (0, zk.jsx)(Dk.e, {
          onClick: () => {
            Nk(""), fk({
              kind: "enter"
            })
          },
          children: Sk("giftCardRedeem:another")
        })]
      });
      if ("confirm" === vk.kind && (tk || !Mk)) return (0, zk.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, zk.jsx)(Gk.c, {
          children: Sk("giftCardRedeem:loginTitle")
        }), tk ? (0, zk.jsx)(Ak.c, {}) : (0, zk.jsxs)(zk.Fragment, {
          children: [(0, zk.jsx)("div", {
            className: "GiftCardRedeemText",
            children: Sk("giftCardRedeem:loginText")
          }), (0, zk.jsx)(Uk.b, {
            showProgressUpdateMessage: !1
          })]
        }), rR]
      });
      if ("confirm" === vk.kind && null !== Ok) {
        const kk = nk.getPlayerName();
        return (0, zk.jsxs)("div", {
          className: "GiftCardRedeemStep",
          children: [(0, zk.jsx)(Gk.c, {
            children: Sk("giftCardRedeem:title")
          }), (0, zk.jsx)("div", {
            className: "GiftCardRedeemText",
            children: Sk("giftCardRedeem:confirmTo", {
              name: kk
            })
          }), (0, zk.jsx)("div", {
            className: "GiftCardRedeemCode",
            children: (0, Yk.g)(Ok)
          }), jR, (0, zk.jsx)(Ek.j, {
            className: "GiftCardRedeemPrimary",
            loading: ik,
            padDefaultFocus: !0,
            onClick: () => {
              RR()
            },
            children: Sk("giftCardRedeem:redeem")
          }), (0, zk.jsxs)("div", {
            className: "GiftCardRedeemLinks",
            children: [rR, !(0, Qk.f)(Xk) && (0, zk.jsx)(Dk.e, {
              disabled: ik,
              onClick: () => {
                (0, ck.f)(nk.whamm)
              },
              children: Sk("giftCardRedeem:switchAccount", {
                name: kk
              })
            })]
          })]
        })
      }
      const YR = null !== Ok && Ok !== Pk,
        QR = () => {
          YR && (uk(null), fk({
            kind: "confirm"
          }))
        };
      return (0, zk.jsxs)("div", {
        className: "GiftCardRedeemStep",
        "data-replay-mask-input": !0,
        children: [(0, zk.jsx)(Gk.c, {
          children: Sk("giftCardRedeem:title")
        }), (0, zk.jsx)(Lk.d, {
          className: "GiftCardRedeemInput",
          domRef: ek,
          defaultValue: Jk,
          placeholderText: Sk("giftCardRedeem:codePlaceholder"),
          ariaLabel: Sk("giftCardRedeem:codeLabel"),
          maxLength: 32,
          autoCapitalize: "characters",
          autoCorrect: "off",
          enterKeyHint: "go",
          onValueChange: kk => {
            Nk(kk), null === sk || null !== Pk && (0, Yk.i)(kk) === Pk || uk(null)
          },
          onEnter: QR
        }), jR, null === sk && Zk(Jk) && (0, zk.jsx)("div", {
          className: "GiftCardRedeemError SmallTextBold",
          children: Sk("giftCardRedeem:codeShape")
        }), (0, zk.jsx)(Ek.j, {
          className: "GiftCardRedeemPrimary",
          disabled: !YR,
          onClick: QR,
          children: Sk("general:continue")
        })]
      })
    }
  },
  38956: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Qk,
      e: () => wk
    });
    var rk = jk(117),
      Yk = jk(4248);

    function Qk() {
      const kk = rk.featureFlags.isOwnTopLevelSite,
        Rk = Yk.d.useAnswer(kk);
      return kk ? null === Rk ? null : Rk ? "on" : "off" : "offSite"
    }

    function wk() {
      return "on" === Qk()
    }
  },
  38967: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      f: () => Yk,
      h: () => Tk
    });
    var rk = jk(38964);

    function Yk(kk) {
      return new Date(kk).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function Qk(kk) {
      const Rk = new Date(kk);
      return Rk.toDateString() === (new Date).toDateString() ? Rk.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : Yk(kk)
    }

    function wk(kk, Rk) {
      switch (Rk.reason) {
        case "notYetRedeemable":
          return kk("giftCardRedeem:notYetRedeemable", {
            time: Yk(Rk.redeemableAt)
          });
        case "verifyHuman":
          return kk("accountRecovery:verifyHuman");
        case "tooFast":
          return kk(rk.f);
        case "rateLimited":
        case "dailyLimit":
          return kk(`giftCardRedeem:${Rk.reason}`, {
            time: Qk(Rk.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return kk(`giftCardRedeem:${Rk.reason}`)
      }
    }

    function Tk(kk) {
      return "invalid" === kk.reason || "notYetRedeemable" === kk.reason
    }
  },
  38964: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Yk,
      d: () => rk,
      f: () => Qk,
      i: () => Tk,
      k: () => wk
    });
    const rk = "/index/gift-cards/redeem",
      Yk = "/index/gift-cards/purchased",
      Qk = "giftCardRedeem:tooFast";

    function wk(kk) {
      return "notRequired" !== (null === kk || void 0 === kk ? void 0 : kk.cancellationWaiver)
    }
    const Tk = {
      cancellationWaiver: "1"
    }
  },
  38972: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk,
      g: () => Tk,
      i: () => wk
    });
    const rk = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      Yk = 16,
      Qk = 4;

    function wk(kk) {
      const Rk = kk.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (Rk.length !== Yk) return null;
      for (const jk of Rk)
        if (!rk.includes(jk)) return null;
      return Rk
    }

    function Tk(kk) {
      const Rk = [];
      for (let jk = 0; jk < kk.length; jk += Qk) Rk.push(kk.slice(jk, jk + Qk));
      return Rk.join("-")
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);