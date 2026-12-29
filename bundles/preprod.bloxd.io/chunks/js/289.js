export const id = 289;
export const ids = [289];
export const modules = {
  43429: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => Ze
    });
    Ck(43431);
    var Xk = Ck(2181),
      Sk = Ck(1510),
      Tk = Ck(5093),
      wk = Ck(6770),
      ik = Ck(7951),
      Gk = Ck(2079),
      Vk = Ck(40207),
      Yk = Ck(1579),
      dk = (Ck(5629), Ck(62)),
      uk = Ck(1363),
      Kk = Ck.n(uk),
      Qk = Ck(5638),
      Jk = Ck(5652),
      Pk = Ck(2007),
      xk = Ck(7495),
      ck = Ck(1618),
      Ak = Ck(83),
      yk = Ck(1876),
      Uk = Ck(2002),
      Rk = Ck(1402);

    function lk(kk) {
      let {
        close: ek,
        children: Ck
      } = kk;
      return (0, Ak.createPortal)((0, Rk.jsx)(yk.d, {
        close: ek,
        body: Ck
      }), (0, Uk.d)())
    }

    function pk(kk) {
      let {
        title: ek,
        close: Ck,
        onContinue: Xk
      } = kk;
      const {
        t: Tk
      } = (0, Sk.D)(), [wk, ik] = (0, dk.useState)(!1);
      return (0, Rk.jsx)(lk, {
        close: Ck,
        children: (0, Rk.jsxs)("div", {
          className: "GiftCardCheckoutStep",
          children: [(0, Rk.jsx)(ck.c, {
            children: ek
          }), (0, Rk.jsxs)("label", {
            className: "GiftCardConsent",
            children: [(0, Rk.jsx)(xk.b, {
              checked: wk,
              onChange: kk => {
                ik(kk.target.checked)
              }
            }), Tk("giftCard:consent")]
          }), (0, Rk.jsx)(Pk.i, {
            className: "GiftCardCheckoutContinue",
            disabled: !wk,
            onClick: Xk,
            children: Tk("giftCard:continueToCheckout")
          })]
        })
      })
    }
    var nk = Ck(39961),
      fk = Ck(39974),
      Zk = Ck(2411),
      ak = Ck(5887),
      qk = Ck(2391),
      bk = Ck(40330);
    const rk = 40,
      Mk = 200,
      jk = "GiftCardPrinting";

    function Lk(kk) {
      let {
        card: ek,
        to: Ck,
        from: Xk,
        message: Tk
      } = kk;
      const {
        t: wk
      } = (0, Sk.D)();
      return (0, Rk.jsxs)("div", {
        className: "GiftCardPrintCard",
        children: [(0, Rk.jsx)("div", {
          className: "GiftCardPrintCardBrand",
          children: "bloxd.io"
        }), "" !== Ck && (0, Rk.jsx)("div", {
          children: wk("giftCard:printCardTo", {
            name: Ck
          })
        }), (0, Rk.jsx)("div", {
          className: "GiftCardPrintCardGems",
          children: wk("giftCard:codeGems", {
            gems: ek.gems.toLocaleString()
          })
        }), "" !== Tk && (0, Rk.jsx)("p", {
          className: "GiftCardPrintCardMessage",
          children: Tk
        }), "" !== Xk && (0, Rk.jsx)("div", {
          children: wk("giftCard:printCardFrom", {
            name: Xk
          })
        }), (0, Rk.jsx)("div", {
          className: "GiftCardPrintCardCode",
          children: (0, nk.g)(ek.code)
        }), (0, Rk.jsx)("div", {
          className: "GiftCardPrintCardRedeem",
          children: wk("giftCard:printCardRedeem")
        })]
      })
    }

    function zk(kk) {
      var ek;
      let {
        cards: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Sk.D)(), [Tk, wk] = (0, dk.useState)(Ck[0].code), [ik, Gk] = (0, dk.useState)(""), [Vk, Yk] = (0, dk.useState)(""), [uk, Kk] = (0, dk.useState)(""), Qk = null !== (ek = Ck.find((kk => kk.code === Tk))) && void 0 !== ek ? ek : Ck[0];
      (0, bk.e)(jk, !0);
      const Jk = kk => `${Xk("giftCard:codeGems",{gems:kk.gems.toLocaleString()})} \xb7 ${(0,nk.g)(kk.code)}`,
        xk = {
          card: Qk,
          to: ik,
          from: Vk,
          message: uk
        };
      return (0, Rk.jsxs)("div", {
        className: "GiftCardPrint",
        children: [(0, Rk.jsx)("h2", {
          children: Xk("giftCard:printTitle")
        }), (0, Rk.jsxs)("div", {
          className: "GiftCardPrintFields",
          children: [Ck.length > 1 && (0, Rk.jsx)(ak.c, {
            options: Ck.map((kk => ({
              value: kk.code,
              label: Jk(kk)
            }))),
            value: Qk.code,
            onChange: kk => {
              wk(kk.value)
            },
            keyboard: !0,
            ariaLabel: `${Xk("giftCard:printPick")}: ${Jk(Qk)}`
          }), (0, Rk.jsx)(qk.c, {
            placeholderText: Xk("giftCard:printTo"),
            ariaLabel: Xk("giftCard:printTo"),
            maxLength: rk,
            onValueChange: Gk
          }), (0, Rk.jsx)(qk.c, {
            placeholderText: Xk("giftCard:printFrom"),
            ariaLabel: Xk("giftCard:printFrom"),
            maxLength: rk,
            onValueChange: Yk
          }), (0, Rk.jsx)(qk.c, {
            placeholderText: Xk("giftCard:printMessage"),
            ariaLabel: Xk("giftCard:printMessage"),
            maxLength: Mk,
            useTextarea: !0,
            onValueChange: Kk
          })]
        }), (0, Rk.jsx)(Lk, {
          ...xk
        }), (0, Rk.jsx)(Zk.d, {
          className: "GiftCardPrintRoot",
          children: (0, Rk.jsx)(Lk, {
            ...xk
          })
        }), (0, Rk.jsx)(Pk.i, {
          onClick: () => {
            window.print()
          },
          children: Xk("giftCard:print")
        })]
      })
    }
    var hk = Ck(39952),
      Dk = Ck(39944),
      Ek = Ck(1522),
      sk = Ck(1420);
    const Ik = {
        redeemed: "giftCard:statusRedeemed",
        voided: "giftCard:statusVoided"
      },
      tk = [3e3, 6e3, 12e3, 24e3];

    function Wk(kk, ek) {
      const Ck = ek.filter((ek => void 0 !== ek.intentId && kk.includes(ek.intentId))),
        Xk = new Set(Ck.map((kk => kk.intentId)));
      return {
        bought: Ck,
        unlisted: kk.filter((kk => !Xk.has(kk)))
      }
    }

    function Hk(kk) {
      let {
        card: ek
      } = kk;
      const {
        t: Ck
      } = (0, Sk.D)(), Xk = ek.gems.toLocaleString();
      return (0, Rk.jsxs)("li", {
        className: "GiftCardCode",
        children: [(0, Rk.jsx)("span", {
          className: "SmallTextBold",
          children: Ck("giftCard:codeGems", {
            gems: Xk
          })
        }), "active" === ek.status ? (0, Rk.jsx)(fk.c, {
          text: (0, nk.g)(ek.code)
        }) : (0, Rk.jsx)("span", {
          className: "GiftCardCodeStatus",
          children: Ck(Ik[ek.status])
        }), "active" === ek.status && ek.redeemableAt > Date.now() && (0, Rk.jsx)("span", {
          className: "GiftCardCodeWait",
          children: Ck("giftCard:redeemableFrom", {
            time: (0, hk.g)(ek.redeemableAt)
          })
        })]
      })
    }

    function vk(kk) {
      let {
        intentIds: ek
      } = kk;
      const {
        t: Ck
      } = (0, Sk.D)(), [Xk, Tk] = (0, dk.useState)(null), [wk, ik] = (0, dk.useState)(!1), [Gk, Vk] = (0, dk.useState)(!0), [Yk, uk] = (0, dk.useState)(0), [Kk, Qk] = (0, dk.useState)(ek);
      Kk !== ek && (Qk(ek), uk(0)), (0, dk.useEffect)((() => {
        let kk, Ck = !1;
        Vk(!0);
        const Xk = ek => {
          Vk(!1);
          const Ck = tk[Yk];
          ek || void 0 === Ck || (kk = setTimeout((() => {
            uk(Yk + 1)
          }), Ck))
        };
        return async function() {
          return (await (0, sk.postJsonWithMetricsCookiesAndJsonResponse)(`${Ek.clientSideServerUrls.indexUrl}${Dk.b}`, {}, {
            retries: 1
          })).cards
        }().then((kk => {
          Ck || (Tk(kk), ik(!1), Xk(0 === Wk(ek, kk).unlisted.length))
        }), (kk => {
          console.warn("Gift cards: loading the codes bought failed:", kk), Ck || (ik(!0), Xk(!1))
        })), () => {
          Ck = !0, clearTimeout(kk)
        }
      }), [Yk, ek]);
      const {
        bought: xk,
        unlisted: ck
      } = Wk(ek, null !== Xk && void 0 !== Xk ? Xk : []), Ak = xk.filter((kk => "active" === kk.status)).sort(((kk, ek) => ek.purchasedAt - kk.purchasedAt)), yk = (wk ? ek : null === Xk ? [] : ck).at(-1);
      return (0, Rk.jsxs)("section", {
        className: "GiftCardCodes",
        children: [(0, Rk.jsx)("h2", {
          children: Ck("giftCard:codesTitle")
        }), Ak.length > 0 && (0, Rk.jsx)("p", {
          className: "GiftCardCodesLead",
          children: Ck("giftCard:codesLead")
        }), void 0 !== yk && (0, Rk.jsxs)(Rk.Fragment, {
          children: [(0, Rk.jsx)(Jk.b, {
            notice: {
              kind: "info",
              key: "giftCard:codeOnItsWay"
            },
            className: "SmallTextBold"
          }), (0, Rk.jsxs)("div", {
            className: "GiftCardCodesReference",
            children: [(0, Rk.jsx)("span", {
              className: "SmallTextBold",
              children: Ck("giftCard:orderReference")
            }), (0, Rk.jsx)(fk.c, {
              text: yk
            })]
          }), (0, Rk.jsx)(Pk.d, {
            loading: Gk,
            onClick: () => {
              uk(Yk + 1)
            },
            children: Ck("giftCard:checkAgain")
          })]
        }), xk.length > 0 && (0, Rk.jsx)("ul", {
          className: "GiftCardCodeList",
          children: xk.map((kk => (0, Rk.jsx)(Hk, {
            card: kk
          }, kk.code)))
        }), Ak.length > 0 && (0, Rk.jsx)(zk, {
          cards: Ak
        })]
      })
    }
    var mk = Ck(40215),
      Ok = Ck(2174),
      gk = Ck(2894),
      Nk = Ck(3417),
      Bk = Ck(5338),
      Fk = Ck(5333),
      ke = Ck(5342),
      ee = Ck(5624);
    const Ce = 15e3,
      Xe = new Map(Ok.b.map((kk => {
        const ek = gk.l.findIndex((ek => {
          let {
            usdPrice: Ck,
            amount: Xk
          } = ek;
          return Ck === kk.usdPrice && Xk === kk.gems
        }));
        return -1 === ek && console.error(`Gift card ${kk.sku} matches no Store bundle, so draws the smallest's tile`), [kk.sku, Math.max(0, ek)]
      })));
    let Se = null;

    function oe() {
      return Se ??= async function() {
        var kk;
        await sk.userContextManager.getCurrentUserContext().catch((() => {}));
        const {
          offering: ek
        } = await (0, ke.getBillingClient)().getOfferings(Ok.c);
        return {
          packages: new Map((null !== (kk = null === ek || void 0 === ek ? void 0 : ek.packages) && void 0 !== kk ? kk : []).filter(Fk.i).map((kk => [kk.productId, kk]))),
          waiverRequired: (0, Dk.j)(null === ek || void 0 === ek ? void 0 : ek.hostDetails)
        }
      }().catch((kk => {
        throw Se = null, kk
      })), Se
    }

    function Te(kk, ek, Ck, Xk) {
      var Sk;
      return {
        definition: kk,
        tier: null !== (Sk = Xe.get(kk.sku)) && void 0 !== Sk ? Sk : 0,
        bonusPercent: (0, Nk.b)({
          usdPrice: kk.usdPrice,
          amount: kk.gems
        }, Xk),
        package: ek,
        price: Ck
      }
    }
    var we = Ck(5316),
      ie = Ck(156);
    const Ge = {
      day: ie.f,
      week: 7 * ie.f
    };
    ie.g;

    function Ve(kk, ek) {
      const Ck = Ge[kk];
      return (Math.floor(ek / Ck) + 1) * Ck
    }
    var Ye = Ck(5453),
      de = Ck(5409),
      ue = Ck(5468),
      Ke = Ck(26),
      Qe = Ck(1554);
    const Je = 6e5;
    let Pe = !1;

    function xe(kk) {
      return {
        kind: "info",
        key: "giftCard:paymentUnconfirmed",
        values: {
          reference: kk
        }
      }
    }

    function ce() {
      const kk = (0, ue.e)(),
        [ek, Ck] = (0, dk.useState)(null),
        [Xk, Sk] = (0, dk.useState)([]),
        [Tk, wk] = (0, dk.useState)((() => Pe)),
        [ik] = (0, dk.useState)((() => new Ye.e(ke.getBillingClient, ke.addPurchaseRecordOrTimerListener))),
        Gk = (0, dk.useRef)(new Set),
        Vk = (0, dk.useRef)(!1);

      function Yk(kk) {
        Sk((ek => ek.includes(kk) ? ek : [...ek, kk]))
      }(0, dk.useEffect)((() => {
        Vk.current = !0;
        const kk = ik.listen(),
          ek = Gk.current;
        return () => {
          Vk.current = !1, kk();
          for (const kk of ek) clearTimeout(kk);
          ek.clear()
        }
      }), [ik]);
      const uk = void 0 !== (null === ek || void 0 === ek ? void 0 : ek.pendingIntentId);
      return {
        buyHeld: kk || uk,
        notice: ek,
        boughtIntentIds: Xk,
        waiverRefused: Tk,
        buy: async function(kk, ek) {
          Ck(null), Ke.k.Xd("purchaseStarted", {
            product: kk.productId
          });
          const Xk = await async function(kk, ek, Ck, Xk) {
            try {
              const {
                intentId: Sk
              } = await kk.purchasePackage(ek, {
                hostInput: {
                  source: "giftCardPage",
                  ...Ck ? Dk.h : {}
                },
                language: Qe.e.get().getCurrentLanguageCode(),
                onConfirmingPayment: Xk
              });
              return {
                kind: "completed",
                intentId: Sk
              }
            } catch (Sk) {
              return (0, de.o)(Sk, null)
            }
          }((0, ke.getBillingClient)(), kk, ek, (() => {
            Ck(de.i)
          }));
          switch (Ke.k.Xd("purchaseEnded", {
              outcome: Xk.kind
            }), Ck((0, de.s)(Xk, {
              awaitingApproval: "giftCard:purchasePending",
              processing: "giftCard:purchasePending",
              alreadyOwned: {
                kind: "error",
                key: de.e
              }
            })), Xk.kind) {
            case "completed":
              Yk(Xk.intentId);
              break;
            case "loginRequired":
              Ck({
                kind: "error",
                key: "giftCard:loginRequired"
              });
              break;
            case "pending":
            case "blocked": {
              const {
                intentId: kk
              } = Xk, ek = "pending" === Xk.kind;
              if (ik.follow(kk, (() => {
                  Ck((0, de.C)(kk, null)), Yk(kk)
                }), (() => {
                  ek && Ck((0, de.C)(kk, xe(kk)))
                })), ek && Vk.current) {
                const ek = setTimeout((() => {
                  Gk.current.delete(ek), Ck((0, de.C)(kk, xe(kk)))
                }), Je);
                Gk.current.add(ek)
              }
              break
            }
            case "failed": {
              if (Xk.errorKey === we.f.giftCardWaiverRequired) return Pe = !0, wk(!0), Ck(null), !0;
              const kk = function(kk) {
                const ek = (0, we.b)(kk);
                if (void 0 === ek) return null;
                const {
                  window: Ck,
                  openCheckouts: Xk
                } = ek;
                return Xk ? {
                  kind: "error",
                  key: "giftCard:capOpenCheckouts"
                } : {
                  kind: "error",
                  key: "giftCard:capReached",
                  values: {
                    time: (0, hk.g)(Ve(Ck, Date.now()))
                  }
                }
              }(Xk.errorKey);
              null !== kk && Ck(kk);
              break
            }
          }
          return !1
        }
      }
    }

    function Ae(kk) {
      const ek = Math.max(1, kk);
      return {
        "--gift-card-columns": ek,
        "--gift-card-phone-columns": 4 === ek ? 2 : ek
      }
    }

    function ye() {
      const {
        t: kk
      } = (0, Sk.D)(), {
        onSale: ek,
        cards: Ck,
        waiverRequired: Xk
      } = function() {
        var kk, ek, Ck;
        const Xk = null !== (kk = (0, Bk.g)().hidden) && void 0 !== kk && kk,
          [Sk, Tk] = (0, dk.useState)(null),
          [wk, ik] = (0, dk.useState)(!0),
          [Gk, Vk] = (0, dk.useState)(0);
        (0, dk.useEffect)((() => {
          let kk, ek = !1;
          return oe().then((kk => {
            ek || (Tk(kk), ik(!1))
          }), (Ck => {
            console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", Ck), ek || (ik(!1), kk = setTimeout((() => {
              Vk((kk => kk + 1))
            }), Ce))
          })), () => {
            ek = !0, clearTimeout(kk)
          }
        }), [Gk]);
        const Yk = null !== (ek = null === Sk || void 0 === Sk ? void 0 : Sk.packages) && void 0 !== ek ? ek : null,
          uk = null !== Yk && Yk.size > 0;
        let Kk;
        return Kk = uk ? Ok.b.flatMap((kk => {
          const ek = Yk.get(kk.sku);
          return ek ? [Te(kk, ek, (0, ee.e)(ek), Xk)] : []
        })) : Ok.b.map((kk => Te(kk, null, wk ? null : (0, ee.f)(kk.usdPrice, "USD"), Xk))), {
          onSale: uk,
          cards: Kk,
          waiverRequired: null === (Ck = null === Sk || void 0 === Sk ? void 0 : Sk.waiverRequired) || void 0 === Ck || Ck
        }
      }(), {
        buyHeld: Tk,
        notice: wk,
        boughtIntentIds: ik,
        waiverRefused: Gk,
        buy: Vk
      } = ce(), Yk = Xk || Gk, [uk, xk] = (0, dk.useState)(null);
      if (ik.length > 0) return (0, Rk.jsx)(vk, {
        intentIds: ik
      });
      return (0, Rk.jsxs)("div", {
        className: "PremiumCurrencyBundles GiftCardPicker",
        children: [!ek && (0, Rk.jsx)("p", {
          className: "GiftCardComingSoon SmallTextBold",
          children: kk("giftCard:comingSoon")
        }), (0, Rk.jsx)(Jk.b, {
          notice: wk,
          className: "SmallTextBold"
        }), (0, Rk.jsx)("div", {
          className: "PremiumCurrencyBundleGrid",
          style: Ae(Ck.length),
          children: Ck.map((ek => {
            var Ck, Xk;
            const Sk = ek.definition.gems.toLocaleString(),
              wk = ek.package,
              ik = kk("giftCard:buyLabel", {
                amount: Sk,
                price: null !== (Ck = ek.price) && void 0 !== Ck ? Ck : "\u2026"
              }),
              Gk = null === wk || Tk ? void 0 : () => {
                (kk => {
                  Yk ? xk(kk) : Vk(kk.pkg, !1).then((ek => {
                    ek && xk(kk)
                  }))
                })({
                  pkg: wk,
                  title: ik
                })
              };
            return (0, Rk.jsx)(Qk.b, {
              bundle: {
                tier: ek.tier,
                amount: ek.definition.gems
              },
              bonusPercent: ek.bonusPercent,
              artUrl: (0, mk.c)(ek.definition.gems),
              className: Kk()("GiftCardTile", {
                GiftCardTileBuyable: void 0 !== Gk
              }),
              onClick: Gk,
              children: (0, Rk.jsx)(Pk.i, {
                className: "PremiumCurrencyBundleBuy",
                disabled: null === wk,
                loading: Tk,
                ariaLabel: ik,
                onClick: kk => {
                  kk.stopPropagation(), null === Gk || void 0 === Gk || Gk()
                },
                children: null !== (Xk = ek.price) && void 0 !== Xk ? Xk : (0, Rk.jsx)("span", {
                  className: "PremiumCurrencyBundlePricePending"
                })
              })
            }, ek.definition.sku)
          }))
        }), null !== uk && (0, Rk.jsx)(pk, {
          title: uk.title,
          close: () => {
            xk(null)
          },
          onContinue: () => {
            xk(null), Vk(uk.pkg, !0)
          }
        }, uk.pkg.productId)]
      })
    }
    var Ue = Ck(4675),
      Re = Ck(3129);
    const le = ["giftCard:terms1", "giftCard:terms2", "giftCard:terms3", "giftCard:terms4", "giftCard:terms5", "giftCard:terms6", "giftCard:terms7"];

    function pe() {
      const {
        t: kk
      } = (0, Sk.D)(), [ek, Ck] = (0, dk.useState)(!1);
      return (0, Rk.jsxs)(Rk.Fragment, {
        children: [(0, Rk.jsx)(Re.d, {
          onClick: () => {
            Ck(!0)
          },
          children: kk("giftCard:termsTitle")
        }), ek && (0, Rk.jsx)(lk, {
          close: () => {
            Ck(!1)
          },
          children: (0, Rk.jsxs)("div", {
            className: "GiftCardTerms",
            children: [(0, Rk.jsx)(ck.c, {
              children: kk("giftCard:termsTitle")
            }), (0, Rk.jsx)("ul", {
              children: le.map((ek => (0, Rk.jsx)("li", {
                children: kk(ek)
              }, ek)))
            })]
          })
        })]
      })
    }
    const ne = ["giftCard:what1", "giftCard:what2"],
      fe = ["giftCard:redeemStep1", "giftCard:redeemStep2", "giftCard:redeemStep3"];

    function Ze() {
      const {
        t: kk
      } = (0, Sk.D)();
      return (0, Ue.l)() ? (0, Rk.jsxs)(ik.f, {
        children: [(0, Rk.jsxs)("main", {
          className: "GiftCardPageBody",
          children: [(0, Rk.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, Rk.jsx)("h1", {
              className: "FullyFancyText",
              children: kk("giftCard:heading")
            }), (0, Rk.jsx)("p", {
              className: "SmallTextBold",
              children: kk("giftCard:subline")
            })]
          }), (0, Rk.jsx)(ye, {}), (0, Rk.jsxs)("div", {
            className: "GiftCardPageColumns",
            children: [(0, Rk.jsxs)("section", {
              children: [(0, Rk.jsx)(Vk.e, {
                title: kk("giftCard:whatTitle")
              }), (0, Rk.jsx)("p", {
                className: "GiftCardPageLead",
                children: kk("giftCard:whatLead")
              }), (0, Rk.jsxs)("ul", {
                children: [ne.map((ek => (0, Rk.jsx)("li", {
                  children: kk(ek)
                }, ek))), (0, Rk.jsx)(ae, {})]
              })]
            }), (0, Rk.jsxs)("section", {
              children: [(0, Rk.jsx)(Vk.e, {
                title: kk("giftCard:redeemTitle")
              }), (0, Rk.jsx)("ol", {
                children: fe.map((ek => (0, Rk.jsx)("li", {
                  children: kk(ek)
                }, ek)))
              }), (0, Rk.jsx)(Gk.LinkPreserveSearch, {
                className: "GiftCardPageRedeemLink",
                to: Xk.i,
                children: kk("giftCardRedeem:pageLink")
              })]
            })]
          }), (0, Rk.jsxs)("section", {
            children: [(0, Rk.jsx)(Vk.e, {
              title: kk("giftCard:missingCodeTitle")
            }), (0, Rk.jsx)("p", {
              className: "GiftCardPageMissingCode",
              children: kk("giftCard:missingCodeText")
            })]
          }), (0, Rk.jsxs)(Yk.e, {
            as: "aside",
            level: 2,
            surface: "panel",
            className: "GiftCardPageScam",
            children: [(0, Rk.jsx)("h2", {
              children: kk("giftCard:scamTitle")
            }), (0, Rk.jsx)("p", {
              children: kk("giftCard:scamText")
            })]
          }), (0, Rk.jsxs)("nav", {
            className: "GiftCardPageLegalLinks",
            children: [(0, Rk.jsx)(pe, {}), (0, Rk.jsx)(Gk.LinkPreserveSearch, {
              to: "/terms-of-service",
              children: kk("homePage:termsOfService")
            }), (0, Rk.jsx)(Gk.LinkPreserveSearch, {
              to: "/privacy-policy",
              children: kk("homePage:privacyPolicy")
            })]
          })]
        }), (0, Rk.jsx)(wk.c, {})]
      }) : (0, Rk.jsx)(ik.f, {
        children: (0, Rk.jsx)("main", {
          className: "GiftCardPageBody",
          children: (0, Rk.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, Rk.jsx)("h1", {
              className: "FullyFancyText",
              children: kk("giftCard:heading")
            }), (0, Rk.jsx)("p", {
              className: "SmallTextBold",
              children: kk("giftCard:notSoldHere")
            })]
          })
        })
      })
    }

    function ae() {
      const {
        t: kk
      } = (0, Sk.D)();
      return null === (0, Tk.h)() ? null : (0, Rk.jsx)("li", {
        children: kk("giftCard:what3")
      })
    }
  },
  40215: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Vk,
      g: () => Yk
    });
    const Xk = Ck.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      Sk = Ck.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      Tk = Ck.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      wk = Ck.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      ik = Ck.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      Gk = new Map([
        [2100, Xk],
        [5250, Tk],
        [11e3, wk],
        [22e3, ik]
      ]);

    function Vk(kk) {
      return Gk.get(kk)
    }
    const Yk = Sk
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
  40207: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk
    });
    var Xk = Ck(1402);

    function Sk(kk) {
      let {
        title: ek
      } = kk;
      return (0, Xk.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, Xk.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: ek
        })
      })
    }
  },
  39974: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Gk
    });
    var Xk = Ck(6025),
      Sk = Ck(1510),
      Tk = Ck(6077),
      wk = Ck(2007),
      ik = Ck(1402);

    function Gk(kk) {
      let {
        text: ek,
        shareLabel: Ck
      } = kk;
      const {
        t: Gk
      } = (0, Sk.D)(), [Vk, Yk] = (0, Tk.k)(), dk = void 0 !== Ck && (0, Tk.e)();
      return (0, ik.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, ik.jsx)("div", {
          className: "CopyTextRowText",
          children: ek
        }), (0, ik.jsx)(wk.d, {
          className: "CopyTextRowButton",
          onClick: () => {
            dk ? (0, Tk.g)(ek, {
              useShareSheet: !0,
              onOutcome: kk => {
                "copied" === kk && Yk()
              }
            }) : (0, Xk.k)(ek).then(Yk, (kk => {
              console.error("Failed to copy text:", kk)
            }))
          },
          disabled: Vk,
          children: Vk ? Gk("general:copied") : dk ? Ck : Gk("general:copy")
        })]
      })
    }
  },
  40330: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk
    });
    var Xk = Ck(62);

    function Sk(kk, ek) {
      (0, Xk.useLayoutEffect)((() => {
        if (!ek) return;
        const Ck = document.documentElement.classList;
        return Ck.add(kk), () => {
          Ck.remove(kk)
        }
      }), [kk, ek])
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
  },
  43431: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);