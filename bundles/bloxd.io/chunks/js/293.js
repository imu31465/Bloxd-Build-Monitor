export const id = 293;
export const ids = [293];
export const modules = {
  42605: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => nR
    });
    jk(42611);
    var rk = jk(2144),
      Yk = jk(1528),
      Qk = jk(7341),
      wk = jk(6157),
      Tk = jk(2034),
      ck = jk(39190),
      yk = jk(1606),
      Uk = (jk(5026), jk(76)),
      Ak = jk(1383),
      Ck = jk.n(Ak),
      Ek = jk(5037),
      Gk = jk(5043),
      Lk = jk(1970),
      Dk = jk(6816),
      bk = jk(1642),
      Bk = jk(94),
      Ik = jk(1833),
      dk = jk(1413);

    function lk(kk) {
      let {
        close: Rk,
        children: jk
      } = kk;
      return (0, Bk.createPortal)((0, dk.jsx)(Ik.d, {
        close: Rk,
        body: jk
      }), document.body)
    }

    function Sk(kk) {
      let {
        title: Rk,
        close: jk,
        onContinue: rk
      } = kk;
      const {
        t: Qk
      } = (0, Yk.D)(), [wk, Tk] = (0, Uk.useState)(!1);
      return (0, dk.jsx)(lk, {
        close: jk,
        children: (0, dk.jsxs)("div", {
          className: "GiftCardCheckoutStep",
          children: [(0, dk.jsx)(bk.c, {
            children: Rk
          }), (0, dk.jsxs)("label", {
            className: "GiftCardConsent",
            children: [(0, dk.jsx)(Dk.c, {
              checked: wk,
              onChange: kk => {
                Tk(kk.target.checked)
              }
            }), Qk("giftCard:consent")]
          }), (0, dk.jsx)(Lk.j, {
            className: "GiftCardCheckoutContinue",
            disabled: !wk,
            onClick: rk,
            children: Qk("giftCard:continueToCheckout")
          })]
        })
      })
    }
    var qk = jk(38972),
      nk = jk(38983),
      Kk = jk(5237),
      ak = jk(2307),
      pk = jk(39280);
    const zk = 40,
      Fk = 200,
      Hk = "GiftCardPrinting";

    function Zk(kk) {
      let {
        card: Rk,
        to: jk,
        from: rk,
        message: Qk
      } = kk;
      const {
        t: wk
      } = (0, Yk.D)();
      return (0, dk.jsxs)("div", {
        className: "GiftCardPrintCard",
        children: [(0, dk.jsx)("div", {
          className: "GiftCardPrintCardBrand",
          children: "bloxd.io"
        }), "" !== jk && (0, dk.jsx)("div", {
          children: wk("giftCard:printCardTo", {
            name: jk
          })
        }), (0, dk.jsx)("div", {
          className: "GiftCardPrintCardGems",
          children: wk("giftCard:codeGems", {
            gems: Rk.gems.toLocaleString()
          })
        }), "" !== Qk && (0, dk.jsx)("p", {
          className: "GiftCardPrintCardMessage",
          children: Qk
        }), "" !== rk && (0, dk.jsx)("div", {
          children: wk("giftCard:printCardFrom", {
            name: rk
          })
        }), (0, dk.jsx)("div", {
          className: "GiftCardPrintCardCode",
          children: (0, qk.g)(Rk.code)
        }), (0, dk.jsx)("div", {
          className: "GiftCardPrintCardRedeem",
          children: wk("giftCard:printCardRedeem")
        })]
      })
    }

    function tk(kk) {
      var Rk;
      let {
        cards: jk
      } = kk;
      const {
        t: rk
      } = (0, Yk.D)(), [Qk, wk] = (0, Uk.useState)(jk[0].code), [Tk, ck] = (0, Uk.useState)(""), [yk, Ak] = (0, Uk.useState)(""), [Ck, Ek] = (0, Uk.useState)(""), Gk = null !== (Rk = jk.find((kk => kk.code === Qk))) && void 0 !== Rk ? Rk : jk[0];
      (0, pk.b)(Hk, !0);
      const Dk = kk => `${rk("giftCard:codeGems",{gems:kk.gems.toLocaleString()})} \xb7 ${(0,qk.g)(kk.code)}`,
        bk = {
          card: Gk,
          to: Tk,
          from: yk,
          message: Ck
        };
      return (0, dk.jsxs)("div", {
        className: "GiftCardPrint",
        children: [(0, dk.jsx)("h2", {
          children: rk("giftCard:printTitle")
        }), (0, dk.jsxs)("div", {
          className: "GiftCardPrintFields",
          children: [jk.length > 1 && (0, dk.jsx)(Kk.c, {
            options: jk.map((kk => ({
              value: kk.code,
              label: Dk(kk)
            }))),
            value: Gk.code,
            onChange: kk => {
              wk(kk.value)
            },
            keyboard: !0,
            ariaLabel: `${rk("giftCard:printPick")}: ${Dk(Gk)}`
          }), (0, dk.jsx)(ak.d, {
            placeholderText: rk("giftCard:printTo"),
            ariaLabel: rk("giftCard:printTo"),
            maxLength: zk,
            onValueChange: ck
          }), (0, dk.jsx)(ak.d, {
            placeholderText: rk("giftCard:printFrom"),
            ariaLabel: rk("giftCard:printFrom"),
            maxLength: zk,
            onValueChange: Ak
          }), (0, dk.jsx)(ak.d, {
            placeholderText: rk("giftCard:printMessage"),
            ariaLabel: rk("giftCard:printMessage"),
            maxLength: Fk,
            useTextarea: !0,
            onValueChange: Ek
          })]
        }), (0, dk.jsx)(Zk, {
          ...bk
        }), (0, Bk.createPortal)((0, dk.jsx)("div", {
          className: "GiftCardPrintRoot",
          children: (0, dk.jsx)(Zk, {
            ...bk
          })
        }), document.body), (0, dk.jsx)(Lk.j, {
          onClick: () => {
            window.print()
          },
          children: rk("giftCard:print")
        })]
      })
    }
    var Xk = jk(38967),
      xk = jk(38964),
      Jk = jk(1543),
      Nk = jk(1463);
    const vk = {
        redeemed: "giftCard:statusRedeemed",
        voided: "giftCard:statusVoided"
      },
      fk = [3e3, 6e3, 12e3, 24e3];

    function ik(kk, Rk) {
      const jk = Rk.filter((Rk => void 0 !== Rk.intentId && kk.includes(Rk.intentId))),
        rk = new Set(jk.map((kk => kk.intentId)));
      return {
        bought: jk,
        unlisted: kk.filter((kk => !rk.has(kk)))
      }
    }

    function Vk(kk) {
      let {
        card: Rk
      } = kk;
      const {
        t: jk
      } = (0, Yk.D)(), rk = Rk.gems.toLocaleString();
      return (0, dk.jsxs)("li", {
        className: "GiftCardCode",
        children: [(0, dk.jsx)("span", {
          className: "SmallTextBold",
          children: jk("giftCard:codeGems", {
            gems: rk
          })
        }), "active" === Rk.status ? (0, dk.jsx)(nk.e, {
          text: (0, qk.g)(Rk.code)
        }) : (0, dk.jsx)("span", {
          className: "GiftCardCodeStatus",
          children: jk(vk[Rk.status])
        }), "active" === Rk.status && Rk.redeemableAt > Date.now() && (0, dk.jsx)("span", {
          className: "GiftCardCodeWait",
          children: jk("giftCard:redeemableFrom", {
            time: (0, Xk.f)(Rk.redeemableAt)
          })
        })]
      })
    }

    function sk(kk) {
      let {
        intentIds: Rk
      } = kk;
      const {
        t: jk
      } = (0, Yk.D)(), [rk, Qk] = (0, Uk.useState)(null), [wk, Tk] = (0, Uk.useState)(!1), [ck, yk] = (0, Uk.useState)(!0), [Ak, Ck] = (0, Uk.useState)(0), [Ek, Dk] = (0, Uk.useState)(Rk);
      Ek !== Rk && (Dk(Rk), Ck(0)), (0, Uk.useEffect)((() => {
        let kk, jk = !1;
        yk(!0);
        const rk = Rk => {
          yk(!1);
          const jk = fk[Ak];
          Rk || void 0 === jk || (kk = setTimeout((() => {
            Ck(Ak + 1)
          }), jk))
        };
        return async function() {
          return (await (0, Nk.postJsonWithMetricsCookiesAndJsonResponse)(`${Jk.clientSideServerUrls.indexUrl}${xk.b}`, {}, {
            retries: 1
          })).cards
        }().then((kk => {
          jk || (Qk(kk), Tk(!1), rk(0 === ik(Rk, kk).unlisted.length))
        }), (kk => {
          console.warn("Gift cards: loading the codes bought failed:", kk), jk || (Tk(!0), rk(!1))
        })), () => {
          jk = !0, clearTimeout(kk)
        }
      }), [Ak, Rk]);
      const {
        bought: bk,
        unlisted: Bk
      } = ik(Rk, null !== rk && void 0 !== rk ? rk : []), Ik = bk.filter((kk => "active" === kk.status)).sort(((kk, Rk) => Rk.purchasedAt - kk.purchasedAt)), lk = (wk ? Rk : null === rk ? [] : Bk).at(-1);
      return (0, dk.jsxs)("section", {
        className: "GiftCardCodes",
        children: [(0, dk.jsx)("h2", {
          children: jk("giftCard:codesTitle")
        }), Ik.length > 0 && (0, dk.jsx)("p", {
          className: "GiftCardCodesLead",
          children: jk("giftCard:codesLead")
        }), void 0 !== lk && (0, dk.jsxs)(dk.Fragment, {
          children: [(0, dk.jsx)(Gk.e, {
            notice: {
              kind: "info",
              key: "giftCard:codeOnItsWay"
            },
            className: "SmallTextBold"
          }), (0, dk.jsxs)("div", {
            className: "GiftCardCodesReference",
            children: [(0, dk.jsx)("span", {
              className: "SmallTextBold",
              children: jk("giftCard:orderReference")
            }), (0, dk.jsx)(nk.e, {
              text: lk
            })]
          }), (0, dk.jsx)(Lk.d, {
            loading: ck,
            onClick: () => {
              Ck(Ak + 1)
            },
            children: jk("giftCard:checkAgain")
          })]
        }), bk.length > 0 && (0, dk.jsx)("ul", {
          className: "GiftCardCodeList",
          children: bk.map((kk => (0, dk.jsx)(Vk, {
            card: kk
          }, kk.code)))
        }), Ik.length > 0 && (0, dk.jsx)(tk, {
          cards: Ik
        })]
      })
    }
    var uk = jk(39195),
      Pk = jk(2136),
      mk = jk(3234),
      hk = jk(4738),
      gk = jk(4742),
      ek = jk(5021);
    const Wk = new Intl.NumberFormat(void 0, {
        style: "currency",
        currency: "USD"
      }),
      Ok = 15e3,
      Mk = new Map(Pk.d.map((kk => {
        const Rk = mk.n.findIndex((Rk => {
          let {
            usdPrice: jk,
            amount: rk
          } = Rk;
          return jk === kk.usdPrice && rk === kk.gems
        }));
        return -1 === Rk && console.error(`Gift card ${kk.sku} matches no Store bundle, so draws the smallest's tile`), [kk.sku, Math.max(0, Rk)]
      })));
    let kR = null;

    function RR() {
      return kR ??= async function() {
        var kk;
        await Nk.userContextManager.getCurrentUserContext().catch((() => {}));
        const {
          offering: Rk
        } = await (0, gk.getBillingClient)().getOfferings(Pk.e);
        return {
          packages: new Map((null !== (kk = null === Rk || void 0 === Rk ? void 0 : Rk.packages) && void 0 !== kk ? kk : []).filter(hk.d).map((kk => [kk.productId, kk]))),
          waiverRequired: (0, xk.k)(null === Rk || void 0 === Rk ? void 0 : Rk.hostDetails)
        }
      }().catch((kk => {
        throw kR = null, kk
      })), kR
    }

    function jR(kk, Rk, jk) {
      var rk;
      return {
        definition: kk,
        tier: null !== (rk = Mk.get(kk.sku)) && void 0 !== rk ? rk : 0,
        bonusPercent: (0, mk.f)(kk.usdPrice, kk.gems),
        package: Rk,
        price: jk
      }
    }
    var rR = jk(4712),
      YR = jk(472);
    const QR = {
      day: YR.m,
      week: 7 * YR.m
    };
    YR.p;

    function wR(kk, Rk) {
      const jk = QR[kk];
      return (Math.floor(Rk / jk) + 1) * jk
    }
    var TR = jk(4827),
      cR = jk(4783),
      yR = jk(4848),
      UR = jk(29),
      AR = jk(1583);
    const CR = 6e5;
    let ER = !1;

    function GR(kk) {
      return {
        kind: "info",
        key: "giftCard:paymentUnconfirmed",
        values: {
          reference: kk
        }
      }
    }

    function LR() {
      const kk = (0, yR.d)(),
        [Rk, jk] = (0, Uk.useState)(null),
        [rk, Yk] = (0, Uk.useState)([]),
        [Qk, wk] = (0, Uk.useState)((() => ER)),
        [Tk] = (0, Uk.useState)((() => new TR.d(gk.getBillingClient, gk.addPurchaseRecordOrTimerListener))),
        ck = (0, Uk.useRef)(new Set),
        yk = (0, Uk.useRef)(!1);

      function Ak(kk) {
        Yk((Rk => Rk.includes(kk) ? Rk : [...Rk, kk]))
      }(0, Uk.useEffect)((() => {
        yk.current = !0;
        const kk = Tk.listen(),
          Rk = ck.current;
        return () => {
          yk.current = !1, kk();
          for (const kk of Rk) clearTimeout(kk);
          Rk.clear()
        }
      }), [Tk]);
      const Ck = void 0 !== (null === Rk || void 0 === Rk ? void 0 : Rk.pendingIntentId);
      return {
        buyHeld: kk || Ck,
        notice: Rk,
        boughtIntentIds: rk,
        waiverRefused: Qk,
        buy: async function(kk, Rk) {
          jk(null), UR.l.EA("purchaseStarted", {
            product: kk.productId
          });
          const rk = await async function(kk, Rk, jk, rk) {
            try {
              const {
                intentId: Yk
              } = await kk.purchasePackage(Rk, {
                hostInput: {
                  source: "giftCardPage",
                  ...jk ? xk.i : {}
                },
                language: AR.i.get().getCurrentLanguageCode(),
                onConfirmingPayment: rk
              });
              return {
                kind: "completed",
                intentId: Yk
              }
            } catch (Yk) {
              return (0, cR.f)(Yk, null)
            }
          }((0, gk.getBillingClient)(), kk, Rk, (() => {
            jk(cR.e)
          }));
          switch (UR.l.EA("purchaseEnded", {
              outcome: rk.kind
            }), jk((0, cR.h)(rk, {
              awaitingApproval: "giftCard:purchasePending",
              processing: "giftCard:purchasePending",
              alreadyOwned: {
                kind: "error",
                key: cR.c
              }
            })), rk.kind) {
            case "completed":
              Ak(rk.intentId);
              break;
            case "loginRequired":
              jk({
                kind: "error",
                key: "giftCard:loginRequired"
              });
              break;
            case "pending":
            case "blocked": {
              const {
                intentId: kk
              } = rk, Rk = "pending" === rk.kind;
              if (Tk.follow(kk, (() => {
                  jk((0, cR.w)(kk, null)), Ak(kk)
                }), (() => {
                  Rk && jk((0, cR.w)(kk, GR(kk)))
                })), Rk && yk.current) {
                const Rk = setTimeout((() => {
                  ck.current.delete(Rk), jk((0, cR.w)(kk, GR(kk)))
                }), CR);
                ck.current.add(Rk)
              }
              break
            }
            case "failed": {
              if (rk.errorKey === rR.g.giftCardWaiverRequired) return ER = !0, wk(!0), jk(null), !0;
              const kk = function(kk) {
                const Rk = (0, rR.c)(kk);
                if (void 0 === Rk) return null;
                const {
                  window: jk,
                  openCheckouts: rk
                } = Rk;
                return rk ? {
                  kind: "error",
                  key: "giftCard:capOpenCheckouts"
                } : {
                  kind: "error",
                  key: "giftCard:capReached",
                  values: {
                    time: (0, Xk.f)(wR(jk, Date.now()))
                  }
                }
              }(rk.errorKey);
              null !== kk && jk(kk);
              break
            }
          }
          return !1
        }
      }
    }

    function DR(kk) {
      const Rk = Math.max(1, kk);
      return {
        "--gift-card-columns": Rk,
        "--gift-card-phone-columns": 4 === Rk ? 2 : Rk
      }
    }

    function bR() {
      const {
        t: kk
      } = (0, Yk.D)(), {
        onSale: Rk,
        cards: jk,
        waiverRequired: rk
      } = function() {
        var kk, Rk;
        const [jk, rk] = (0, Uk.useState)(null), [Yk, Qk] = (0, Uk.useState)(!0), [wk, Tk] = (0, Uk.useState)(0);
        (0, Uk.useEffect)((() => {
          let kk, Rk = !1;
          return RR().then((kk => {
            Rk || (rk(kk), Qk(!1))
          }), (jk => {
            console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", jk), Rk || (Qk(!1), kk = setTimeout((() => {
              Tk((kk => kk + 1))
            }), Ok))
          })), () => {
            Rk = !0, clearTimeout(kk)
          }
        }), [wk]);
        const ck = null !== (kk = null === jk || void 0 === jk ? void 0 : jk.packages) && void 0 !== kk ? kk : null,
          yk = null !== ck && ck.size > 0;
        let Ak;
        return Ak = yk ? Pk.d.flatMap((kk => {
          const Rk = ck.get(kk.sku);
          return Rk ? [jR(kk, Rk, (0, ek.f)(Rk))] : []
        })) : Pk.d.map((kk => jR(kk, null, Yk ? null : Wk.format(kk.usdPrice)))), {
          onSale: yk,
          cards: Ak,
          waiverRequired: null === (Rk = null === jk || void 0 === jk ? void 0 : jk.waiverRequired) || void 0 === Rk || Rk
        }
      }(), {
        buyHeld: Qk,
        notice: wk,
        boughtIntentIds: Tk,
        waiverRefused: ck,
        buy: yk
      } = LR(), Ak = rk || ck, [Dk, bk] = (0, Uk.useState)(null);
      if (Tk.length > 0) return (0, dk.jsx)(sk, {
        intentIds: Tk
      });
      return (0, dk.jsxs)("div", {
        className: "PremiumCurrencyBundles GiftCardPicker",
        children: [!Rk && (0, dk.jsx)("p", {
          className: "GiftCardComingSoon SmallTextBold",
          children: kk("giftCard:comingSoon")
        }), (0, dk.jsx)(Gk.e, {
          notice: wk,
          className: "SmallTextBold"
        }), (0, dk.jsx)("div", {
          className: "PremiumCurrencyBundleGrid",
          style: DR(jk.length),
          children: jk.map((Rk => {
            var jk, rk;
            const Yk = Rk.definition.gems.toLocaleString(),
              wk = Rk.package,
              Tk = kk("giftCard:buyLabel", {
                amount: Yk,
                price: null !== (jk = Rk.price) && void 0 !== jk ? jk : "\u2026"
              }),
              ck = null === wk || Qk ? void 0 : () => {
                (kk => {
                  Ak ? bk(kk) : yk(kk.pkg, !1).then((Rk => {
                    Rk && bk(kk)
                  }))
                })({
                  pkg: wk,
                  title: Tk
                })
              };
            return (0, dk.jsx)(Ek.d, {
              bundle: {
                tier: Rk.tier,
                amount: Rk.definition.gems
              },
              bonusPercent: Rk.bonusPercent,
              artUrl: (0, uk.d)(Rk.definition.gems),
              className: Ck()("GiftCardTile", {
                GiftCardTileBuyable: void 0 !== ck
              }),
              onClick: ck,
              children: (0, dk.jsx)(Lk.j, {
                className: "PremiumCurrencyBundleBuy",
                disabled: null === wk,
                loading: Qk,
                ariaLabel: Tk,
                onClick: kk => {
                  kk.stopPropagation(), null === ck || void 0 === ck || ck()
                },
                children: null !== (rk = Rk.price) && void 0 !== rk ? rk : (0, dk.jsx)("span", {
                  className: "PremiumCurrencyBundlePricePending"
                })
              })
            }, Rk.definition.sku)
          }))
        }), null !== Dk && (0, dk.jsx)(Sk, {
          title: Dk.title,
          close: () => {
            bk(null)
          },
          onContinue: () => {
            bk(null), yk(Dk.pkg, !0)
          }
        }, Dk.pkg.productId)]
      })
    }
    var BR = jk(4248),
      IR = jk(2978);
    const dR = ["giftCard:terms1", "giftCard:terms2", "giftCard:terms3", "giftCard:terms4", "giftCard:terms5", "giftCard:terms6", "giftCard:terms7"];

    function lR() {
      const {
        t: kk
      } = (0, Yk.D)(), [Rk, jk] = (0, Uk.useState)(!1);
      return (0, dk.jsxs)(dk.Fragment, {
        children: [(0, dk.jsx)(IR.e, {
          onClick: () => {
            jk(!0)
          },
          children: kk("giftCard:termsTitle")
        }), Rk && (0, dk.jsx)(lk, {
          close: () => {
            jk(!1)
          },
          children: (0, dk.jsxs)("div", {
            className: "GiftCardTerms",
            children: [(0, dk.jsx)(bk.c, {
              children: kk("giftCard:termsTitle")
            }), (0, dk.jsx)("ul", {
              children: dR.map((Rk => (0, dk.jsx)("li", {
                children: kk(Rk)
              }, Rk)))
            })]
          })
        })]
      })
    }
    const SR = ["giftCard:what1", "giftCard:what2", "giftCard:what3"],
      qR = ["giftCard:redeemStep1", "giftCard:redeemStep2", "giftCard:redeemStep3"];

    function nR() {
      const {
        t: kk
      } = (0, Yk.D)();
      return (0, BR.r)() ? (0, dk.jsxs)(Qk.e, {
        children: [(0, dk.jsxs)("main", {
          className: "GiftCardPageBody",
          children: [(0, dk.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, dk.jsx)("h1", {
              className: "FullyFancyText",
              children: kk("giftCard:heading")
            }), (0, dk.jsx)("p", {
              className: "SmallTextBold",
              children: kk("giftCard:subline")
            })]
          }), (0, dk.jsx)(bR, {}), (0, dk.jsxs)("div", {
            className: "GiftCardPageColumns",
            children: [(0, dk.jsxs)("section", {
              children: [(0, dk.jsx)(ck.b, {
                title: kk("giftCard:whatTitle")
              }), (0, dk.jsx)("p", {
                className: "GiftCardPageLead",
                children: kk("giftCard:whatLead")
              }), (0, dk.jsx)("ul", {
                children: SR.map((Rk => (0, dk.jsx)("li", {
                  children: kk(Rk)
                }, Rk)))
              })]
            }), (0, dk.jsxs)("section", {
              children: [(0, dk.jsx)(ck.b, {
                title: kk("giftCard:redeemTitle")
              }), (0, dk.jsx)("ol", {
                children: qR.map((Rk => (0, dk.jsx)("li", {
                  children: kk(Rk)
                }, Rk)))
              }), (0, dk.jsx)(Tk.LinkPreserveSearch, {
                className: "GiftCardPageRedeemLink",
                to: rk.g,
                children: kk("giftCardRedeem:pageLink")
              })]
            })]
          }), (0, dk.jsxs)("section", {
            children: [(0, dk.jsx)(ck.b, {
              title: kk("giftCard:missingCodeTitle")
            }), (0, dk.jsx)("p", {
              className: "GiftCardPageMissingCode",
              children: kk("giftCard:missingCodeText")
            })]
          }), (0, dk.jsxs)(yk.b, {
            as: "aside",
            level: 2,
            surface: "panel",
            className: "GiftCardPageScam",
            children: [(0, dk.jsx)("h2", {
              children: kk("giftCard:scamTitle")
            }), (0, dk.jsx)("p", {
              children: kk("giftCard:scamText")
            })]
          }), (0, dk.jsxs)("nav", {
            className: "GiftCardPageLegalLinks",
            children: [(0, dk.jsx)(lR, {}), (0, dk.jsx)(Tk.LinkPreserveSearch, {
              to: "/terms-of-service",
              children: kk("homePage:termsOfService")
            }), (0, dk.jsx)(Tk.LinkPreserveSearch, {
              to: "/privacy-policy",
              children: kk("homePage:privacyPolicy")
            })]
          })]
        }), (0, dk.jsx)(wk.d, {})]
      }) : (0, dk.jsx)(Qk.e, {
        children: (0, dk.jsx)("main", {
          className: "GiftCardPageBody",
          children: (0, dk.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, dk.jsx)("h1", {
              className: "FullyFancyText",
              children: kk("giftCard:heading")
            }), (0, dk.jsx)("p", {
              className: "SmallTextBold",
              children: kk("giftCard:notSoldHere")
            })]
          })
        })
      })
    }
  },
  39195: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => yk,
      h: () => Uk
    });
    const rk = jk.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      Yk = jk.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      Qk = jk.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      wk = jk.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      Tk = jk.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      ck = new Map([
        [2100, rk],
        [5250, Qk],
        [11e3, wk],
        [22e3, Tk]
      ]);

    function yk(kk) {
      return ck.get(kk)
    }
    const Uk = Yk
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
  39190: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Yk
    });
    var rk = jk(1413);

    function Yk(kk) {
      let {
        title: Rk
      } = kk;
      return (0, rk.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, rk.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: Rk
        })
      })
    }
  },
  38983: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => ck
    });
    var rk = jk(5378),
      Yk = jk(1528),
      Qk = jk(5415),
      wk = jk(1970),
      Tk = jk(1413);

    function ck(kk) {
      let {
        text: Rk,
        shareLabel: jk
      } = kk;
      const {
        t: ck
      } = (0, Yk.D)(), [yk, Uk] = (0, Qk.j)(), Ak = void 0 !== jk && (0, Qk.e)();
      return (0, Tk.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, Tk.jsx)("div", {
          className: "CopyTextRowText",
          children: Rk
        }), (0, Tk.jsx)(wk.d, {
          className: "CopyTextRowButton",
          onClick: () => {
            Ak ? (0, Qk.g)(Rk, {
              useShareSheet: !0,
              onOutcome: kk => {
                "copied" === kk && Uk()
              }
            }) : ((0, rk.j)(Rk).catch((kk => {
              console.error("Failed to copy text:", kk)
            })), Uk())
          },
          disabled: yk,
          children: yk ? ck("general:copied") : Ak ? jk : ck("general:copy")
        })]
      })
    }
  },
  39280: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Yk
    });
    var rk = jk(76);

    function Yk(kk, Rk) {
      (0, rk.useLayoutEffect)((() => {
        if (!Rk) return;
        const jk = document.documentElement.classList;
        return jk.add(kk), () => {
          jk.remove(kk)
        }
      }), [kk, Rk])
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
  },
  42611: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);