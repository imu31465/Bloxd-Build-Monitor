export const id = 293;
export const ids = [293];
export const modules = {
  42798: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => Lj
    });
    eU(42804);
    var nU = eU(2166),
      FU = eU(1527),
      OU = eU(7474),
      pU = eU(6246),
      KU = eU(2037),
      TU = eU(39484),
      wU = eU(1621),
      qU = (eU(5115), eU(70)),
      uU = eU(1406),
      AU = eU.n(uU),
      lU = eU(5129),
      JU = eU(5142),
      WU = eU(1979),
      aU = eU(6948),
      zU = eU(1662),
      fU = eU(91),
      tU = eU(1858),
      HU = eU(1435);

    function DU(UU) {
      let {
        close: jU,
        children: eU
      } = UU;
      return (0, fU.createPortal)((0, HU.jsx)(tU.d, {
        close: jU,
        body: eU
      }), document.body)
    }

    function RU(UU) {
      let {
        title: jU,
        close: eU,
        onContinue: nU
      } = UU;
      const {
        t: OU
      } = (0, FU.P)(), [pU, KU] = (0, qU.useState)(!1);
      return (0, HU.jsx)(DU, {
        close: eU,
        children: (0, HU.jsxs)("div", {
          className: "GiftCardCheckoutStep",
          children: [(0, HU.jsx)(zU.c, {
            children: jU
          }), (0, HU.jsxs)("label", {
            className: "GiftCardConsent",
            children: [(0, HU.jsx)(aU.d, {
              checked: pU,
              onChange: UU => {
                KU(UU.target.checked)
              }
            }), OU("giftCard:consent")]
          }), (0, HU.jsx)(WU.o, {
            className: "GiftCardCheckoutContinue",
            disabled: !pU,
            onClick: nU,
            children: OU("giftCard:continueToCheckout")
          })]
        })
      })
    }
    var LU = eU(39246),
      SU = eU(39260),
      cU = eU(5339),
      NU = eU(2351),
      XU = eU(39585);
    const oU = 40,
      EU = 200,
      BU = "GiftCardPrinting";

    function ZU(UU) {
      let {
        card: jU,
        to: eU,
        from: nU,
        message: OU
      } = UU;
      const {
        t: pU
      } = (0, FU.P)();
      return (0, HU.jsxs)("div", {
        className: "GiftCardPrintCard",
        children: [(0, HU.jsx)("div", {
          className: "GiftCardPrintCardBrand",
          children: "bloxd.io"
        }), "" !== eU && (0, HU.jsx)("div", {
          children: pU("giftCard:printCardTo", {
            name: eU
          })
        }), (0, HU.jsx)("div", {
          className: "GiftCardPrintCardGems",
          children: pU("giftCard:codeGems", {
            gems: jU.gems.toLocaleString()
          })
        }), "" !== OU && (0, HU.jsx)("p", {
          className: "GiftCardPrintCardMessage",
          children: OU
        }), "" !== nU && (0, HU.jsx)("div", {
          children: pU("giftCard:printCardFrom", {
            name: nU
          })
        }), (0, HU.jsx)("div", {
          className: "GiftCardPrintCardCode",
          children: (0, LU.e)(jU.code)
        }), (0, HU.jsx)("div", {
          className: "GiftCardPrintCardRedeem",
          children: pU("giftCard:printCardRedeem")
        })]
      })
    }

    function rU(UU) {
      var jU;
      let {
        cards: eU
      } = UU;
      const {
        t: nU
      } = (0, FU.P)(), [OU, pU] = (0, qU.useState)(eU[0].code), [KU, TU] = (0, qU.useState)(""), [wU, uU] = (0, qU.useState)(""), [AU, lU] = (0, qU.useState)(""), JU = null !== (jU = eU.find((UU => UU.code === OU))) && void 0 !== jU ? jU : eU[0];
      (0, XU.b)(BU, !0);
      const aU = UU => `${nU("giftCard:codeGems",{gems:UU.gems.toLocaleString()})} \xb7 ${(0,LU.e)(UU.code)}`,
        zU = {
          card: JU,
          to: KU,
          from: wU,
          message: AU
        };
      return (0, HU.jsxs)("div", {
        className: "GiftCardPrint",
        children: [(0, HU.jsx)("h2", {
          children: nU("giftCard:printTitle")
        }), (0, HU.jsxs)("div", {
          className: "GiftCardPrintFields",
          children: [eU.length > 1 && (0, HU.jsx)(cU.e, {
            options: eU.map((UU => ({
              value: UU.code,
              label: aU(UU)
            }))),
            value: JU.code,
            onChange: UU => {
              pU(UU.value)
            },
            keyboard: !0,
            ariaLabel: `${nU("giftCard:printPick")}: ${aU(JU)}`
          }), (0, HU.jsx)(NU.c, {
            placeholderText: nU("giftCard:printTo"),
            ariaLabel: nU("giftCard:printTo"),
            maxLength: oU,
            onValueChange: TU
          }), (0, HU.jsx)(NU.c, {
            placeholderText: nU("giftCard:printFrom"),
            ariaLabel: nU("giftCard:printFrom"),
            maxLength: oU,
            onValueChange: uU
          }), (0, HU.jsx)(NU.c, {
            placeholderText: nU("giftCard:printMessage"),
            ariaLabel: nU("giftCard:printMessage"),
            maxLength: EU,
            useTextarea: !0,
            onValueChange: lU
          })]
        }), (0, HU.jsx)(ZU, {
          ...zU
        }), (0, fU.createPortal)((0, HU.jsx)("div", {
          className: "GiftCardPrintRoot",
          children: (0, HU.jsx)(ZU, {
            ...zU
          })
        }), document.body), (0, HU.jsx)(WU.o, {
          onClick: () => {
            window.print()
          },
          children: nU("giftCard:print")
        })]
      })
    }
    var YU = eU(39241),
      IU = eU(39237),
      GU = eU(1538),
      hU = eU(1475);
    const VU = {
        redeemed: "giftCard:statusRedeemed",
        voided: "giftCard:statusVoided"
      },
      yU = [3e3, 6e3, 12e3, 24e3];

    function iU(UU, jU) {
      const eU = jU.filter((jU => void 0 !== jU.intentId && UU.includes(jU.intentId))),
        nU = new Set(eU.map((UU => UU.intentId)));
      return {
        bought: eU,
        unlisted: UU.filter((UU => !nU.has(UU)))
      }
    }

    function gU(UU) {
      let {
        card: jU
      } = UU;
      const {
        t: eU
      } = (0, FU.P)(), nU = jU.gems.toLocaleString();
      return (0, HU.jsxs)("li", {
        className: "GiftCardCode",
        children: [(0, HU.jsx)("span", {
          className: "SmallTextBold",
          children: eU("giftCard:codeGems", {
            gems: nU
          })
        }), "active" === jU.status ? (0, HU.jsx)(SU.b, {
          text: (0, LU.e)(jU.code)
        }) : (0, HU.jsx)("span", {
          className: "GiftCardCodeStatus",
          children: eU(VU[jU.status])
        }), "active" === jU.status && jU.redeemableAt > Date.now() && (0, HU.jsx)("span", {
          className: "GiftCardCodeWait",
          children: eU("giftCard:redeemableFrom", {
            time: (0, YU.d)(jU.redeemableAt)
          })
        })]
      })
    }

    function QU(UU) {
      let {
        intentIds: jU
      } = UU;
      const {
        t: eU
      } = (0, FU.P)(), [nU, OU] = (0, qU.useState)(null), [pU, KU] = (0, qU.useState)(!1), [TU, wU] = (0, qU.useState)(!0), [uU, AU] = (0, qU.useState)(0), [lU, aU] = (0, qU.useState)(jU);
      lU !== jU && (aU(jU), AU(0)), (0, qU.useEffect)((() => {
        let UU, eU = !1;
        wU(!0);
        const nU = jU => {
          wU(!1);
          const eU = yU[uU];
          jU || void 0 === eU || (UU = setTimeout((() => {
            AU(uU + 1)
          }), eU))
        };
        return async function() {
          return (await (0, hU.postJsonWithMetricsCookiesAndJsonResponse)(`${GU.clientSideServerUrls.indexUrl}${IU.d}`, {}, {
            retries: 1
          })).cards
        }().then((UU => {
          eU || (OU(UU), KU(!1), nU(0 === iU(jU, UU).unlisted.length))
        }), (UU => {
          console.warn("Gift cards: loading the codes bought failed:", UU), eU || (KU(!0), nU(!1))
        })), () => {
          eU = !0, clearTimeout(UU)
        }
      }), [uU, jU]);
      const {
        bought: zU,
        unlisted: fU
      } = iU(jU, null !== nU && void 0 !== nU ? nU : []), tU = zU.filter((UU => "active" === UU.status)).sort(((UU, jU) => jU.purchasedAt - UU.purchasedAt)), DU = (pU ? jU : null === nU ? [] : fU).at(-1);
      return (0, HU.jsxs)("section", {
        className: "GiftCardCodes",
        children: [(0, HU.jsx)("h2", {
          children: eU("giftCard:codesTitle")
        }), tU.length > 0 && (0, HU.jsx)("p", {
          className: "GiftCardCodesLead",
          children: eU("giftCard:codesLead")
        }), void 0 !== DU && (0, HU.jsxs)(HU.Fragment, {
          children: [(0, HU.jsx)(JU.e, {
            notice: {
              kind: "info",
              key: "giftCard:codeOnItsWay"
            },
            className: "SmallTextBold"
          }), (0, HU.jsxs)("div", {
            className: "GiftCardCodesReference",
            children: [(0, HU.jsx)("span", {
              className: "SmallTextBold",
              children: eU("giftCard:orderReference")
            }), (0, HU.jsx)(SU.b, {
              text: DU
            })]
          }), (0, HU.jsx)(WU.f, {
            loading: TU,
            onClick: () => {
              AU(uU + 1)
            },
            children: eU("giftCard:checkAgain")
          })]
        }), zU.length > 0 && (0, HU.jsx)("ul", {
          className: "GiftCardCodeList",
          children: zU.map((UU => (0, HU.jsx)(gU, {
            card: UU
          }, UU.code)))
        }), tU.length > 0 && (0, HU.jsx)(rU, {
          cards: tU
        })]
      })
    }
    var CU = eU(39493),
      mU = eU(2163),
      kU = eU(3325),
      sU = eU(4786),
      bU = eU(4791),
      MU = eU(5106);
    const xU = new Intl.NumberFormat(void 0, {
        style: "currency",
        currency: "USD"
      }),
      vU = 15e3,
      PU = new Map(mU.b.map((UU => {
        const jU = kU.j.findIndex((jU => {
          let {
            usdPrice: eU,
            amount: nU
          } = jU;
          return eU === UU.usdPrice && nU === UU.gems
        }));
        return -1 === jU && console.error(`Gift card ${UU.sku} matches no Store bundle, so draws the smallest's tile`), [UU.sku, Math.max(0, jU)]
      })));
    let dU = null;

    function Uj() {
      return dU ??= async function() {
        var UU;
        await hU.userContextManager.getCurrentUserContext().catch((() => {}));
        const {
          offering: jU
        } = await (0, bU.getBillingClient)().getOfferings(mU.f);
        return {
          packages: new Map((null !== (UU = null === jU || void 0 === jU ? void 0 : jU.packages) && void 0 !== UU ? UU : []).filter(sU.g).map((UU => [UU.productId, UU]))),
          waiverRequired: (0, IU.m)(null === jU || void 0 === jU ? void 0 : jU.hostDetails)
        }
      }().catch((UU => {
        throw dU = null, UU
      })), dU
    }

    function jj(UU, jU, eU) {
      var nU;
      return {
        definition: UU,
        tier: null !== (nU = PU.get(UU.sku)) && void 0 !== nU ? nU : 0,
        bonusPercent: (0, kU.e)(UU.usdPrice, UU.gems),
        package: jU,
        price: eU
      }
    }
    var ej = eU(4763),
      nj = eU(474);
    const Fj = {
      day: nj.i,
      week: 7 * nj.i
    };
    nj.k;

    function Oj(UU, jU) {
      const eU = Fj[UU];
      return (Math.floor(jU / eU) + 1) * eU
    }
    var pj = eU(4885),
      Kj = eU(4834),
      Tj = eU(4901),
      wj = eU(22),
      qj = eU(1586);
    const uj = 6e5;
    let Aj = !1;

    function lj(UU) {
      return {
        kind: "info",
        key: "giftCard:paymentUnconfirmed",
        values: {
          reference: UU
        }
      }
    }

    function Jj() {
      const UU = (0, Tj.e)(),
        [jU, eU] = (0, qU.useState)(null),
        [nU, FU] = (0, qU.useState)([]),
        [OU, pU] = (0, qU.useState)((() => Aj)),
        [KU] = (0, qU.useState)((() => new pj.b(bU.getBillingClient, bU.addPurchaseRecordOrTimerListener))),
        TU = (0, qU.useRef)(new Set),
        wU = (0, qU.useRef)(!1);

      function uU(UU) {
        FU((jU => jU.includes(UU) ? jU : [...jU, UU]))
      }(0, qU.useEffect)((() => {
        wU.current = !0;
        const UU = KU.listen(),
          jU = TU.current;
        return () => {
          wU.current = !1, UU();
          for (const UU of jU) clearTimeout(UU);
          jU.clear()
        }
      }), [KU]);
      const AU = void 0 !== (null === jU || void 0 === jU ? void 0 : jU.pendingIntentId);
      return {
        buyHeld: UU || AU,
        notice: jU,
        boughtIntentIds: nU,
        waiverRefused: OU,
        buy: async function(UU, jU) {
          eU(null), wj.m.Au("purchaseStarted", {
            product: UU.productId
          });
          const nU = await async function(UU, jU, eU, nU) {
            try {
              const {
                intentId: FU
              } = await UU.purchasePackage(jU, {
                hostInput: {
                  source: "giftCardPage",
                  ...eU ? IU.k : {}
                },
                language: qj.h.get().getCurrentLanguageCode(),
                onConfirmingPayment: nU
              });
              return {
                kind: "completed",
                intentId: FU
              }
            } catch (FU) {
              return (0, Kj.f)(FU, null)
            }
          }((0, bU.getBillingClient)(), UU, jU, (() => {
            eU(Kj.d)
          }));
          switch (wj.m.Au("purchaseEnded", {
              outcome: nU.kind
            }), eU((0, Kj.i)(nU, {
              awaitingApproval: "giftCard:purchasePending",
              processing: "giftCard:purchasePending",
              alreadyOwned: {
                kind: "error",
                key: Kj.b
              }
            })), nU.kind) {
            case "completed":
              uU(nU.intentId);
              break;
            case "loginRequired":
              eU({
                kind: "error",
                key: "giftCard:loginRequired"
              });
              break;
            case "pending":
            case "blocked": {
              const {
                intentId: UU
              } = nU, jU = "pending" === nU.kind;
              if (KU.follow(UU, (() => {
                  eU((0, Kj.v)(UU, null)), uU(UU)
                }), (() => {
                  jU && eU((0, Kj.v)(UU, lj(UU)))
                })), jU && wU.current) {
                const jU = setTimeout((() => {
                  TU.current.delete(jU), eU((0, Kj.v)(UU, lj(UU)))
                }), uj);
                TU.current.add(jU)
              }
              break
            }
            case "failed": {
              if (nU.errorKey === ej.g.giftCardWaiverRequired) return Aj = !0, pU(!0), eU(null), !0;
              const UU = function(UU) {
                const jU = (0, ej.e)(UU);
                if (void 0 === jU) return null;
                const {
                  window: eU,
                  openCheckouts: nU
                } = jU;
                return nU ? {
                  kind: "error",
                  key: "giftCard:capOpenCheckouts"
                } : {
                  kind: "error",
                  key: "giftCard:capReached",
                  values: {
                    time: (0, YU.d)(Oj(eU, Date.now()))
                  }
                }
              }(nU.errorKey);
              null !== UU && eU(UU);
              break
            }
          }
          return !1
        }
      }
    }

    function Wj(UU) {
      const jU = Math.max(1, UU);
      return {
        "--gift-card-columns": jU,
        "--gift-card-phone-columns": 4 === jU ? 2 : jU
      }
    }

    function aj() {
      const {
        t: UU
      } = (0, FU.P)(), {
        onSale: jU,
        cards: eU,
        waiverRequired: nU
      } = function() {
        var UU, jU;
        const [eU, nU] = (0, qU.useState)(null), [FU, OU] = (0, qU.useState)(!0), [pU, KU] = (0, qU.useState)(0);
        (0, qU.useEffect)((() => {
          let UU, jU = !1;
          return Uj().then((UU => {
            jU || (nU(UU), OU(!1))
          }), (eU => {
            console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", eU), jU || (OU(!1), UU = setTimeout((() => {
              KU((UU => UU + 1))
            }), vU))
          })), () => {
            jU = !0, clearTimeout(UU)
          }
        }), [pU]);
        const TU = null !== (UU = null === eU || void 0 === eU ? void 0 : eU.packages) && void 0 !== UU ? UU : null,
          wU = null !== TU && TU.size > 0;
        let uU;
        return uU = wU ? mU.b.flatMap((UU => {
          const jU = TU.get(UU.sku);
          return jU ? [jj(UU, jU, (0, MU.f)(jU))] : []
        })) : mU.b.map((UU => jj(UU, null, FU ? null : xU.format(UU.usdPrice)))), {
          onSale: wU,
          cards: uU,
          waiverRequired: null === (jU = null === eU || void 0 === eU ? void 0 : eU.waiverRequired) || void 0 === jU || jU
        }
      }(), {
        buyHeld: OU,
        notice: pU,
        boughtIntentIds: KU,
        waiverRefused: TU,
        buy: wU
      } = Jj(), uU = nU || TU, [aU, zU] = (0, qU.useState)(null);
      if (KU.length > 0) return (0, HU.jsx)(QU, {
        intentIds: KU
      });
      return (0, HU.jsxs)("div", {
        className: "PremiumCurrencyBundles GiftCardPicker",
        children: [!jU && (0, HU.jsx)("p", {
          className: "GiftCardComingSoon SmallTextBold",
          children: UU("giftCard:comingSoon")
        }), (0, HU.jsx)(JU.e, {
          notice: pU,
          className: "SmallTextBold"
        }), (0, HU.jsx)("div", {
          className: "PremiumCurrencyBundleGrid",
          style: Wj(eU.length),
          children: eU.map((jU => {
            var eU, nU;
            const FU = jU.definition.gems.toLocaleString(),
              pU = jU.package,
              KU = UU("giftCard:buyLabel", {
                amount: FU,
                price: null !== (eU = jU.price) && void 0 !== eU ? eU : "\u2026"
              }),
              TU = null === pU || OU ? void 0 : () => {
                (UU => {
                  uU ? zU(UU) : wU(UU.pkg, !1).then((jU => {
                    jU && zU(UU)
                  }))
                })({
                  pkg: pU,
                  title: KU
                })
              };
            return (0, HU.jsx)(lU.b, {
              bundle: {
                tier: jU.tier,
                amount: jU.definition.gems
              },
              bonusPercent: jU.bonusPercent,
              artUrl: (0, CU.d)(jU.definition.gems),
              className: AU()("GiftCardTile", {
                GiftCardTileBuyable: void 0 !== TU
              }),
              onClick: TU,
              children: (0, HU.jsx)(WU.o, {
                className: "PremiumCurrencyBundleBuy",
                disabled: null === pU,
                loading: OU,
                ariaLabel: KU,
                onClick: UU => {
                  UU.stopPropagation(), null === TU || void 0 === TU || TU()
                },
                children: null !== (nU = jU.price) && void 0 !== nU ? nU : (0, HU.jsx)("span", {
                  className: "PremiumCurrencyBundlePricePending"
                })
              })
            }, jU.definition.sku)
          }))
        }), null !== aU && (0, HU.jsx)(RU, {
          title: aU.title,
          close: () => {
            zU(null)
          },
          onContinue: () => {
            zU(null), wU(aU.pkg, !0)
          }
        }, aU.pkg.productId)]
      })
    }
    var zj = eU(4273),
      fj = eU(3039);
    const tj = ["giftCard:terms1", "giftCard:terms2", "giftCard:terms3", "giftCard:terms4", "giftCard:terms5", "giftCard:terms6", "giftCard:terms7"];

    function Hj() {
      const {
        t: UU
      } = (0, FU.P)(), [jU, eU] = (0, qU.useState)(!1);
      return (0, HU.jsxs)(HU.Fragment, {
        children: [(0, HU.jsx)(fj.e, {
          onClick: () => {
            eU(!0)
          },
          children: UU("giftCard:termsTitle")
        }), jU && (0, HU.jsx)(DU, {
          close: () => {
            eU(!1)
          },
          children: (0, HU.jsxs)("div", {
            className: "GiftCardTerms",
            children: [(0, HU.jsx)(zU.c, {
              children: UU("giftCard:termsTitle")
            }), (0, HU.jsx)("ul", {
              children: tj.map((jU => (0, HU.jsx)("li", {
                children: UU(jU)
              }, jU)))
            })]
          })
        })]
      })
    }
    const Dj = ["giftCard:what1", "giftCard:what2", "giftCard:what3"],
      Rj = ["giftCard:redeemStep1", "giftCard:redeemStep2", "giftCard:redeemStep3"];

    function Lj() {
      const {
        t: UU
      } = (0, FU.P)();
      return (0, zj.v)() ? (0, HU.jsxs)(OU.c, {
        children: [(0, HU.jsxs)("main", {
          className: "GiftCardPageBody",
          children: [(0, HU.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, HU.jsx)("h1", {
              className: "FullyFancyText",
              children: UU("giftCard:heading")
            }), (0, HU.jsx)("p", {
              className: "SmallTextBold",
              children: UU("giftCard:subline")
            })]
          }), (0, HU.jsx)(aj, {}), (0, HU.jsxs)("div", {
            className: "GiftCardPageColumns",
            children: [(0, HU.jsxs)("section", {
              children: [(0, HU.jsx)(TU.c, {
                title: UU("giftCard:whatTitle")
              }), (0, HU.jsx)("p", {
                className: "GiftCardPageLead",
                children: UU("giftCard:whatLead")
              }), (0, HU.jsx)("ul", {
                children: Dj.map((jU => (0, HU.jsx)("li", {
                  children: UU(jU)
                }, jU)))
              })]
            }), (0, HU.jsxs)("section", {
              children: [(0, HU.jsx)(TU.c, {
                title: UU("giftCard:redeemTitle")
              }), (0, HU.jsx)("ol", {
                children: Rj.map((jU => (0, HU.jsx)("li", {
                  children: UU(jU)
                }, jU)))
              }), (0, HU.jsx)(KU.LinkPreserveSearch, {
                className: "GiftCardPageRedeemLink",
                to: nU.h,
                children: UU("giftCardRedeem:pageLink")
              })]
            })]
          }), (0, HU.jsxs)("section", {
            children: [(0, HU.jsx)(TU.c, {
              title: UU("giftCard:missingCodeTitle")
            }), (0, HU.jsx)("p", {
              className: "GiftCardPageMissingCode",
              children: UU("giftCard:missingCodeText")
            })]
          }), (0, HU.jsxs)(wU.c, {
            as: "aside",
            level: 2,
            surface: "panel",
            className: "GiftCardPageScam",
            children: [(0, HU.jsx)("h2", {
              children: UU("giftCard:scamTitle")
            }), (0, HU.jsx)("p", {
              children: UU("giftCard:scamText")
            })]
          }), (0, HU.jsxs)("nav", {
            className: "GiftCardPageLegalLinks",
            children: [(0, HU.jsx)(Hj, {}), (0, HU.jsx)(KU.LinkPreserveSearch, {
              to: "/terms-of-service",
              children: UU("homePage:termsOfService")
            }), (0, HU.jsx)(KU.LinkPreserveSearch, {
              to: "/privacy-policy",
              children: UU("homePage:privacyPolicy")
            })]
          })]
        }), (0, HU.jsx)(pU.b, {})]
      }) : (0, HU.jsx)(OU.c, {
        children: (0, HU.jsx)("main", {
          className: "GiftCardPageBody",
          children: (0, HU.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, HU.jsx)("h1", {
              className: "FullyFancyText",
              children: UU("giftCard:heading")
            }), (0, HU.jsx)("p", {
              className: "SmallTextBold",
              children: UU("giftCard:notSoldHere")
            })]
          })
        })
      })
    }
  },
  39493: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => wU,
      f: () => qU
    });
    const nU = eU.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      FU = eU.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      OU = eU.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      pU = eU.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      KU = eU.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      TU = new Map([
        [2100, nU],
        [5250, OU],
        [11e3, pU],
        [22e3, KU]
      ]);

    function wU(UU) {
      return TU.get(UU)
    }
    const qU = FU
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
  39484: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU
    });
    var nU = eU(1435);

    function FU(UU) {
      let {
        title: jU
      } = UU;
      return (0, nU.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, nU.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: jU
        })
      })
    }
  },
  39260: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => TU
    });
    var nU = eU(5479),
      FU = eU(1527),
      OU = eU(5520),
      pU = eU(1979),
      KU = eU(1435);

    function TU(UU) {
      let {
        text: jU,
        shareLabel: eU
      } = UU;
      const {
        t: TU
      } = (0, FU.P)(), [wU, qU] = (0, OU.h)(), uU = void 0 !== eU && (0, OU.c)();
      return (0, KU.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, KU.jsx)("div", {
          className: "CopyTextRowText",
          children: jU
        }), (0, KU.jsx)(pU.f, {
          className: "CopyTextRowButton",
          onClick: () => {
            uU ? (0, OU.d)(jU, {
              useShareSheet: !0,
              onOutcome: UU => {
                "copied" === UU && qU()
              }
            }) : ((0, nU.i)(jU).catch((UU => {
              console.error("Failed to copy text:", UU)
            })), qU())
          },
          disabled: wU,
          children: wU ? TU("general:copied") : uU ? eU : TU("general:copy")
        })]
      })
    }
  },
  39585: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU
    });
    var nU = eU(70);

    function FU(UU, jU) {
      (0, nU.useLayoutEffect)((() => {
        if (!jU) return;
        const eU = document.documentElement.classList;
        return eU.add(UU), () => {
          eU.remove(UU)
        }
      }), [UU, jU])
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
  },
  42804: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);