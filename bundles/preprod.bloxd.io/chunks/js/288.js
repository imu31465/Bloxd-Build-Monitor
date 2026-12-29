export const id = 288;
export const ids = [288];
export const modules = {
  39935: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Mk
    });
    var Xk = Ck(62),
      Sk = Ck(39961),
      Tk = Ck(21),
      wk = Ck(1510),
      ik = Ck(5246),
      Gk = Ck(7918),
      Vk = Ck(2013),
      Yk = Ck(3111),
      dk = Ck(2019),
      uk = Ck(4702),
      Kk = Ck(2007),
      Qk = Ck(1618),
      Jk = Ck(2391),
      Pk = Ck(3129),
      xk = Ck(3168),
      ck = Ck(1414),
      Ak = Ck(417),
      yk = Ck(1522),
      Uk = Ck(1420),
      Rk = Ck(39944),
      lk = Ck(2626);
    const pk = new Set(Object.keys({
      invalid: !0,
      notYetRedeemable: !0,
      loginRequired: !0,
      verifyHuman: !0,
      rateLimited: !0,
      dailyLimit: !0,
      notEligible: !0,
      unavailable: !0
    }));
    async function nk(kk, ek, Ck) {
      let Xk, Sk;
      try {
        Xk = await ek()
      } catch (wk) {
        return console.error("Redeeming a gift card couldn't get a traffic code:", wk), wk instanceof lk.b ? {
          ok: !1,
          reason: "verifyHuman"
        } : {
          ok: !1,
          reason: "failed",
          unsent: !0
        }
      }
      try {
        Sk = await kk(Rk.e, {
          code: Ck,
          trafficCode: Xk
        })
      } catch (wk) {
        return wk instanceof Ak.b && 435 === wk.httpCode && wk.errorMessageForUser === Rk.g ? {
          ok: !1,
          reason: "tooFast"
        } : (console.error("Redeeming a gift card failed:", wk), {
          ok: !1,
          reason: "failed"
        })
      }
      const Tk = function(kk) {
        if ("object" !== typeof kk || null === kk) return null;
        const ek = kk;
        if (!0 === ek.ok) {
          if ("number" !== typeof ek.gems || "number" !== typeof ek.balance) return null;
          const kk = {
            ok: !0,
            gems: ek.gems,
            balance: ek.balance
          };
          return !0 === ek.alreadyRedeemed ? {
            ...kk,
            alreadyRedeemed: !0
          } : kk
        }
        if (!1 !== ek.ok || "string" !== typeof ek.reason) return null;
        switch (ek.reason) {
          case "notYetRedeemable":
            return "number" === typeof ek.redeemableAt ? {
              ok: !1,
              reason: "notYetRedeemable",
              redeemableAt: ek.redeemableAt
            } : null;
          case "rateLimited":
          case "dailyLimit":
            return "number" === typeof ek.retryAt ? {
              ok: !1,
              reason: ek.reason,
              retryAt: ek.retryAt
            } : null
        }
        return {
          ok: !1,
          reason: pk.has(ek.reason) ? ek.reason : "unavailable"
        }
      }(Sk);
      return null === Tk ? (console.error("Redeeming a gift card got an answer it can't read:", Sk), {
        ok: !1,
        reason: "failed"
      }) : Tk
    }
    var fk = Ck(39927),
      Zk = Ck(39952),
      ak = Ck(1402);
    const qk = 6e4,
      bk = 5e3;

    function rk(kk) {
      return null === (0, Sk.j)(kk) && kk.replace(/[\s-]/g, "").length >= Sk.e
    }

    function Mk(kk) {
      let {
        initialCode: ek,
        onSpend: Ck
      } = kk;
      const {
        t: Rk
      } = (0, wk.D)(), lk = function() {
        const kk = (0, fk.d)(),
          [ek, Ck] = (0, Xk.useState)(!1);
        return (0, Xk.useEffect)((() => {
          if (null !== kk) return;
          const ek = setTimeout((() => {
            Ck(!0)
          }), bk);
          return () => {
            clearTimeout(ek)
          }
        }), [kk]), null !== kk && void 0 !== kk ? kk : ek ? "on" : null
      }(), {
        userContext: pk,
        isUserContextUpdating: Mk
      } = (0, ck.b)(), {
        gameState: jk
      } = (0, Tk.r)(["gameState"]), Lk = (0, xk.b)(), [zk, hk] = (0, Xk.useState)((() => function(kk) {
        if (null === kk) return "";
        const ek = (0, Sk.j)(kk);
        return null === ek ? kk : (0, Sk.g)(ek)
      }(ek))), [Dk, Ek] = (0, Xk.useState)({
        kind: "enter"
      }), [sk, Ik] = (0, Xk.useState)(!1), [tk, Wk] = (0, Xk.useState)(null), [Hk, vk] = (0, Xk.useState)(null), [mk, Ok] = (0, Xk.useState)(0), gk = (0, Xk.useRef)(null), Nk = (0, Xk.useRef)(new Set), Bk = (0, Sk.j)(zk), Fk = pk.isLoggedIn();
      (0, Xk.useEffect)((() => {
        Wk(null)
      }), [Fk]), (0, Xk.useEffect)((() => {
        if (null === Hk) return;
        const kk = setTimeout((() => {
          vk(null)
        }), qk);
        return () => {
          clearTimeout(kk)
        }
      }), [Hk]);
      const ke = null === tk || void 0 === tk ? void 0 : tk.reason;
      if ((0, Xk.useEffect)((() => {
          var kk, ek;
          "enter" === Dk.kind && "invalid" === ke && (null === (kk = gk.current) || void 0 === kk || kk.focus(), null === (ek = gk.current) || void 0 === ek || ek.select())
        }), [Dk.kind, ke]), "on" !== lk) return (0, ak.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, ak.jsx)(Qk.c, {
          children: Rk("giftCardRedeem:title")
        }), null === lk ? (0, ak.jsx)(dk.b, {}) : (0, ak.jsx)("div", {
          className: "GiftCardRedeemText",
          children: Rk("offSite" === lk ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
        })]
      });
      async function ee() {
        if (null === Bk || sk) return;
        Ik(!0), Wk(null);
        const kk = await
        function(kk) {
          return nk(((kk, ek) => (0, Uk.postJsonWithMetricsCookiesAndJsonResponse)(`${yk.clientSideServerUrls.indexUrl}${kk}`, ek, {
            retries: 1,
            onFailedAttempt: kk => {
              if (!(kk instanceof Ak.b && 401 === kk.httpCode)) throw kk
            }
          })), (async () => await (await Uk.userContextManager.getCurrentUserContext()).getTrafficCode()), kk)
        }(Bk), ek = !0 === kk.ok ? null : kk, Ck = "failed" === (null === ek || void 0 === ek ? void 0 : ek.reason) && !0 !== ek.unsent;
        if ((null === ek || Ck) && ik.premiumCurrencyWalletStore.refresh(), Lk.current) {
          if (Ik(!1), Ck && Nk.current.add(Bk), !0 === kk.ok) {
            const ek = !0 === kk.alreadyRedeemed && !Nk.current.has(Bk);
            return Nk.current.delete(Bk), Ek({
              kind: "done",
              gems: kk.gems,
              balance: kk.balance,
              alreadyRedeemed: ek
            }), void(ek || Ok((kk => kk + 1)))
          }
          Wk(ek), (0, Zk.k)(ek) && (vk(Bk), Ek({
            kind: "enter"
          }))
        }
      }
      const Ce = tk && (0, ak.jsx)("div", {
          className: ("notYetRedeemable" === tk.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
          children: (0, Zk.c)(Rk, tk)
        }),
        Xe = (0, ak.jsx)(Pk.d, {
          disabled: sk,
          onClick: () => {
            Wk(null), Ek({
              kind: "enter"
            })
          },
          children: Rk("giftCardRedeem:changeCode")
        });
      if ("done" === Dk.kind) return (0, ak.jsxs)("div", {
        className: "GiftCardRedeemStep GiftCardRedeemDone",
        children: [(0, ak.jsx)(Vk.d, {
          showSignal: mk
        }), Dk.alreadyRedeemed ? (0, ak.jsxs)(ak.Fragment, {
          children: [(0, ak.jsx)(Qk.c, {
            children: Rk("giftCardRedeem:title")
          }), (0, ak.jsx)("div", {
            className: "GiftCardRedeemText",
            children: Rk("giftCardRedeem:alreadyRedeemed")
          })]
        }) : (0, ak.jsxs)(ak.Fragment, {
          children: [(0, ak.jsx)(Qk.c, {
            children: Rk("giftCardRedeem:doneTitle")
          }), (0, ak.jsxs)("div", {
            className: "GiftCardRedeemAdded",
            children: ["+", (0, ak.jsx)(uk.e, {
              amount: Dk.gems
            })]
          })]
        }), (0, ak.jsxs)("div", {
          className: "GiftCardRedeemBalance SmallTextBold",
          children: [Rk("giftCardRedeem:balance"), " ", (0, ak.jsx)(uk.e, {
            amount: Dk.balance
          })]
        }), (0, ak.jsx)(Kk.i, {
          className: "GiftCardRedeemPrimary",
          onClick: Ck,
          children: Rk("giftCardRedeem:spend")
        }), (0, ak.jsx)(Pk.d, {
          onClick: () => {
            hk(""), Ek({
              kind: "enter"
            })
          },
          children: Rk("giftCardRedeem:another")
        })]
      });
      if ("confirm" === Dk.kind && (Mk || !Fk)) return (0, ak.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, ak.jsx)(Qk.c, {
          children: Rk("giftCardRedeem:loginTitle")
        }), Mk ? (0, ak.jsx)(dk.b, {}) : (0, ak.jsxs)(ak.Fragment, {
          children: [(0, ak.jsx)("div", {
            className: "GiftCardRedeemText",
            children: Rk("giftCardRedeem:loginText")
          }), (0, ak.jsx)(Yk.e, {
            showProgressUpdateMessage: !1
          })]
        }), Xe]
      });
      if ("confirm" === Dk.kind && null !== Bk) {
        const kk = pk.getPlayerName();
        return (0, ak.jsxs)("div", {
          className: "GiftCardRedeemStep",
          children: [(0, ak.jsx)(Qk.c, {
            children: Rk("giftCardRedeem:title")
          }), (0, ak.jsx)("div", {
            className: "GiftCardRedeemText",
            children: Rk("giftCardRedeem:confirmTo", {
              name: kk
            })
          }), (0, ak.jsx)("div", {
            className: "GiftCardRedeemCode",
            children: (0, Sk.g)(Bk)
          }), Ce, (0, ak.jsx)(Kk.i, {
            className: "GiftCardRedeemPrimary",
            loading: sk,
            padDefaultFocus: !0,
            onClick: () => {
              ee()
            },
            children: Rk("giftCardRedeem:redeem")
          }), (0, ak.jsxs)("div", {
            className: "GiftCardRedeemLinks",
            children: [Xe, !(0, Tk.f)(jk) && (0, ak.jsx)(Pk.d, {
              disabled: sk,
              onClick: () => {
                (0, Gk.c)(pk.whamm)
              },
              children: Rk("giftCardRedeem:switchAccount", {
                name: kk
              })
            })]
          })]
        })
      }
      const Se = null !== Bk && Bk !== Hk,
        oe = () => {
          Se && (Wk(null), Ek({
            kind: "confirm"
          }))
        };
      return (0, ak.jsxs)("div", {
        className: "GiftCardRedeemStep",
        "data-replay-mask-input": !0,
        children: [(0, ak.jsx)(Qk.c, {
          children: Rk("giftCardRedeem:title")
        }), (0, ak.jsx)(Jk.c, {
          className: "GiftCardRedeemInput",
          domRef: gk,
          defaultValue: zk,
          placeholderText: Rk("giftCardRedeem:codePlaceholder"),
          ariaLabel: Rk("giftCardRedeem:codeLabel"),
          maxLength: 32,
          autoCapitalize: "characters",
          autoCorrect: "off",
          enterKeyHint: "go",
          onValueChange: kk => {
            hk(kk), null === tk || null !== Hk && (0, Sk.j)(kk) === Hk || Wk(null)
          },
          onEnter: oe
        }), Ce, null === tk && rk(zk) && (0, ak.jsx)("div", {
          className: "GiftCardRedeemError SmallTextBold",
          children: Rk("giftCardRedeem:codeShape")
        }), (0, ak.jsx)(Kk.i, {
          className: "GiftCardRedeemPrimary",
          disabled: !Se,
          onClick: oe,
          children: Rk("general:continue")
        })]
      })
    }
  },
  39927: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk,
      g: () => wk
    });
    var Xk = Ck(116),
      Sk = Ck(4675);

    function Tk() {
      const kk = Xk.featureFlags.isOwnTopLevelSite,
        ek = Sk.c.useAnswer(kk);
      return kk ? null === ek ? null : ek ? "on" : "off" : "offSite"
    }

    function wk() {
      return "on" === Tk()
    }
  },
  39952: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => wk,
      g: () => Sk,
      k: () => ik
    });
    var Xk = Ck(39944);

    function Sk(kk) {
      return new Date(kk).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function Tk(kk) {
      const ek = new Date(kk);
      return ek.toDateString() === (new Date).toDateString() ? ek.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : Sk(kk)
    }

    function wk(kk, ek) {
      switch (ek.reason) {
        case "notYetRedeemable":
          return kk("giftCardRedeem:notYetRedeemable", {
            time: Sk(ek.redeemableAt)
          });
        case "verifyHuman":
          return kk("accountRecovery:verifyHuman");
        case "tooFast":
          return kk(Xk.g);
        case "rateLimited":
        case "dailyLimit":
          return kk(`giftCardRedeem:${ek.reason}`, {
            time: Tk(ek.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return kk(`giftCardRedeem:${ek.reason}`)
      }
    }

    function ik(kk) {
      return "invalid" === kk.reason || "notYetRedeemable" === kk.reason
    }
  },
  39944: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Sk,
      e: () => Xk,
      g: () => Tk,
      h: () => ik,
      j: () => wk
    });
    const Xk = "/index/gift-cards/redeem",
      Sk = "/index/gift-cards/purchased",
      Tk = "giftCardRedeem:tooFast";

    function wk(kk) {
      return "notRequired" !== (null === kk || void 0 === kk ? void 0 : kk.cancellationWaiver)
    }
    const ik = {
      cancellationWaiver: "1"
    }
  },
  39961: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk,
      g: () => ik,
      j: () => wk
    });
    const Xk = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      Sk = 16,
      Tk = 4;

    function wk(kk) {
      const ek = kk.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (ek.length !== Sk) return null;
      for (const Ck of ek)
        if (!Xk.includes(Ck)) return null;
      return ek
    }

    function ik(kk) {
      const ek = [];
      for (let Ck = 0; Ck < kk.length; Ck += Tk) ek.push(kk.slice(Ck, Ck + Tk));
      return ek.join("-")
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);