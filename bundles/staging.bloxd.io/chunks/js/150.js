export const id = 150;
export const ids = [150];
export const modules = {
  7679: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => tD,
      g: () => jD,
      j: () => eD
    });
    var kD = FD(1530),
      sD = (FD(7683), FD(1447)),
      UD = FD(1319),
      xD = FD.n(UD),
      dD = FD(1761),
      uD = (FD(66), FD(6565)),
      pD = FD(1788),
      zD = FD(1349);

    function jD(DD) {
      let {
        children: JD,
        label: FD,
        className: UD,
        circleInfoText: uD,
        disabled: jD,
        onLabelClick: tD
      } = DD;
      const {
        t: eD
      } = (0, sD.I)(), yD = (0, zD.jsxs)(kD.e, {
        level: 2,
        surface: "panel",
        className: xD()("Label", {
          ClickableLabel: void 0 !== tD
        }),
        onClick: tD,
        children: [eD(FD), uD && (0, zD.jsx)(pD.e, {
          name: "circle-info"
        })]
      });
      return (0, zD.jsxs)("div", {
        className: xD()("LabeledInput", {
          [UD]: UD,
          DisabledLabelInput: jD
        }),
        children: [uD && (0, zD.jsx)(dD.f, {
          tooltipInner: (0, zD.jsx)("div", {
            className: "LabeledInputTooltip",
            children: eD(uD)
          }),
          children: yD
        }), !uD && yD, JD]
      })
    }

    function tD(DD) {
      let {
        checked: JD,
        setChecked: FD,
        disabled: sD = !1,
        ariaLabel: UD
      } = DD;
      return (0, zD.jsx)(kD.e, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": sD || void 0,
        onClick: DD => {
          sD || FD(!JD)
        },
        children: (0, zD.jsx)(uD.d, {
          checked: JD,
          onChange: DD => {
            FD(DD.target.checked)
          },
          disabled: sD,
          ariaLabel: UD
        })
      })
    }

    function eD(DD) {
      let {
        checked: JD,
        setChecked: FD,
        disabled: kD
      } = DD;
      return (0, zD.jsx)("div", {
        className: xD()("SwitchContainer", {
          SwitchContainerDisabled: kD
        }),
        onClick: () => {
          kD || FD(!JD)
        },
        children: (0, zD.jsx)(uD.d, {
          checked: JD,
          onChange: DD => {
            FD(DD.target.checked)
          },
          disabled: !!kD
        })
      })
    }
  },
  42467: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => GJ
    });
    FD(42475);
    var kD = FD(2053),
      sD = FD(1447),
      UD = FD(7034),
      xD = FD(5907),
      dD = FD(1942),
      uD = FD(38879),
      pD = FD(1530),
      zD = (FD(4822), FD(66)),
      jD = FD(1319),
      tD = FD.n(jD),
      eD = FD(7679),
      yD = FD(4832),
      hD = FD(4841),
      rD = FD(1862),
      GD = FD(38446),
      BD = FD(38478),
      LD = FD(84),
      SD = FD(5051),
      fD = FD(2204),
      nD = FD(39009),
      qD = FD(1349);
    const ID = 40,
      cD = 200,
      CD = "GiftCardPrinting";

    function ZD(DD) {
      let {
        card: JD,
        to: FD,
        from: kD,
        message: UD
      } = DD;
      const {
        t: xD
      } = (0, sD.I)();
      return (0, qD.jsxs)("div", {
        className: "GiftCardPrintCard",
        children: [(0, qD.jsx)("div", {
          className: "GiftCardPrintCardBrand",
          children: "bloxd.io"
        }), "" !== FD && (0, qD.jsx)("div", {
          children: xD("giftCard:printCardTo", {
            name: FD
          })
        }), (0, qD.jsx)("div", {
          className: "GiftCardPrintCardGems",
          children: xD("giftCard:codeGems", {
            gems: JD.gems.toLocaleString()
          })
        }), "" !== UD && (0, qD.jsx)("p", {
          className: "GiftCardPrintCardMessage",
          children: UD
        }), "" !== kD && (0, qD.jsx)("div", {
          children: xD("giftCard:printCardFrom", {
            name: kD
          })
        }), (0, qD.jsx)("div", {
          className: "GiftCardPrintCardCode",
          children: (0, GD.i)(JD.code)
        }), (0, qD.jsx)("div", {
          className: "GiftCardPrintCardRedeem",
          children: xD("giftCard:printCardRedeem")
        })]
      })
    }

    function VD(DD) {
      var JD;
      let {
        cards: FD
      } = DD;
      const {
        t: kD
      } = (0, sD.I)(), [UD, xD] = (0, zD.useState)(FD[0].code), [dD, uD] = (0, zD.useState)(""), [pD, jD] = (0, zD.useState)(""), [tD, eD] = (0, zD.useState)(""), yD = null !== (JD = FD.find((DD => DD.code === UD))) && void 0 !== JD ? JD : FD[0];
      (0, nD.c)(CD, !0);
      const hD = DD => `${kD("giftCard:codeGems",{gems:DD.gems.toLocaleString()})} \xb7 ${(0,GD.i)(DD.code)}`,
        BD = {
          card: yD,
          to: dD,
          from: pD,
          message: tD
        };
      return (0, qD.jsxs)("div", {
        className: "GiftCardPrint",
        children: [(0, qD.jsx)("h2", {
          children: kD("giftCard:printTitle")
        }), (0, qD.jsxs)("div", {
          className: "GiftCardPrintFields",
          children: [FD.length > 1 && (0, qD.jsx)(SD.e, {
            options: FD.map((DD => ({
              value: DD.code,
              label: hD(DD)
            }))),
            value: yD.code,
            onChange: DD => {
              xD(DD.value)
            },
            keyboard: !0,
            ariaLabel: `${kD("giftCard:printPick")}: ${hD(yD)}`
          }), (0, qD.jsx)(fD.b, {
            placeholderText: kD("giftCard:printTo"),
            ariaLabel: kD("giftCard:printTo"),
            maxLength: ID,
            onValueChange: uD
          }), (0, qD.jsx)(fD.b, {
            placeholderText: kD("giftCard:printFrom"),
            ariaLabel: kD("giftCard:printFrom"),
            maxLength: ID,
            onValueChange: jD
          }), (0, qD.jsx)(fD.b, {
            placeholderText: kD("giftCard:printMessage"),
            ariaLabel: kD("giftCard:printMessage"),
            maxLength: cD,
            useTextarea: !0,
            onValueChange: eD
          })]
        }), (0, qD.jsx)(ZD, {
          ...BD
        }), (0, LD.createPortal)((0, qD.jsx)("div", {
          className: "GiftCardPrintRoot",
          children: (0, qD.jsx)(ZD, {
            ...BD
          })
        }), document.body), (0, qD.jsx)(rD.q, {
          onClick: () => {
            window.print()
          },
          children: kD("giftCard:print")
        })]
      })
    }
    var bD = FD(38441),
      TD = FD(38432),
      iD = FD(1455),
      mD = FD(1393);
    const KD = {
        redeemed: "giftCard:statusRedeemed",
        voided: "giftCard:statusVoided"
      },
      ED = [3e3, 6e3, 12e3, 24e3];

    function YD(DD, JD) {
      const FD = JD.filter((JD => void 0 !== JD.intentId && DD.includes(JD.intentId))),
        kD = new Set(FD.map((DD => DD.intentId)));
      return {
        bought: FD,
        unlisted: DD.filter((DD => !kD.has(DD)))
      }
    }

    function MD(DD) {
      let {
        card: JD
      } = DD;
      const {
        t: FD
      } = (0, sD.I)(), kD = JD.gems.toLocaleString();
      return (0, qD.jsxs)("li", {
        className: "GiftCardCode",
        children: [(0, qD.jsx)("span", {
          className: "SmallTextBold",
          children: FD("giftCard:codeGems", {
            gems: kD
          })
        }), "active" === JD.status ? (0, qD.jsx)(BD.c, {
          text: (0, GD.i)(JD.code)
        }) : (0, qD.jsx)("span", {
          className: "GiftCardCodeStatus",
          children: FD(KD[JD.status])
        }), "active" === JD.status && JD.redeemableAt > Date.now() && (0, qD.jsx)("span", {
          className: "GiftCardCodeWait",
          children: FD("giftCard:redeemableFrom", {
            time: (0, bD.c)(JD.redeemableAt)
          })
        })]
      })
    }

    function ND(DD) {
      let {
        intentIds: JD
      } = DD;
      const {
        t: FD
      } = (0, sD.I)(), [kD, UD] = (0, zD.useState)(null), [xD, dD] = (0, zD.useState)(!1), [uD, pD] = (0, zD.useState)(!0), [jD, tD] = (0, zD.useState)(0), [eD, yD] = (0, zD.useState)(JD);
      eD !== JD && (yD(JD), tD(0)), (0, zD.useEffect)((() => {
        let DD, FD = !1;
        pD(!0);
        const kD = JD => {
          pD(!1);
          const FD = ED[jD];
          JD || void 0 === FD || (DD = setTimeout((() => {
            tD(jD + 1)
          }), FD))
        };
        return async function() {
          return (await (0, mD.postJsonWithMetricsCookiesAndJsonResponse)(`${iD.clientSideServerUrls.indexUrl}${TD.d}`, {}, {
            retries: 1
          })).cards
        }().then((DD => {
          FD || (UD(DD), dD(!1), kD(0 === YD(JD, DD).unlisted.length))
        }), (DD => {
          console.warn("Gift cards: loading the codes bought failed:", DD), FD || (dD(!0), kD(!1))
        })), () => {
          FD = !0, clearTimeout(DD)
        }
      }), [jD, JD]);
      const {
        bought: GD,
        unlisted: LD
      } = YD(JD, null !== kD && void 0 !== kD ? kD : []), SD = GD.filter((DD => "active" === DD.status)).sort(((DD, JD) => JD.purchasedAt - DD.purchasedAt)), fD = (xD ? JD : null === kD ? [] : LD).at(-1);
      return (0, qD.jsxs)("section", {
        className: "GiftCardCodes",
        children: [(0, qD.jsx)("h2", {
          children: FD("giftCard:codesTitle")
        }), SD.length > 0 && (0, qD.jsx)("p", {
          className: "GiftCardCodesLead",
          children: FD("giftCard:codesLead")
        }), void 0 !== fD && (0, qD.jsxs)(qD.Fragment, {
          children: [(0, qD.jsx)(hD.g, {
            notice: {
              kind: "info",
              key: "giftCard:codeOnItsWay"
            },
            className: "SmallTextBold"
          }), (0, qD.jsxs)("div", {
            className: "GiftCardCodesReference",
            children: [(0, qD.jsx)("span", {
              className: "SmallTextBold",
              children: FD("giftCard:orderReference")
            }), (0, qD.jsx)(BD.c, {
              text: fD
            })]
          }), (0, qD.jsx)(rD.h, {
            loading: uD,
            onClick: () => {
              tD(jD + 1)
            },
            children: FD("giftCard:checkAgain")
          })]
        }), GD.length > 0 && (0, qD.jsx)("ul", {
          className: "GiftCardCodeList",
          children: GD.map((DD => (0, qD.jsx)(MD, {
            card: DD
          }, DD.code)))
        }), SD.length > 0 && (0, qD.jsx)(VD, {
          cards: SD
        })]
      })
    }
    var aD = FD(2044),
      RD = FD(2370),
      HD = FD(4527),
      oD = FD(4532),
      gD = FD(4814);
    const vD = new Intl.NumberFormat(void 0, {
        style: "currency",
        currency: "USD"
      }),
      PD = 15e3,
      lD = new Map(aD.c.map((DD => {
        const JD = RD.r.findIndex((JD => {
          let {
            usdPrice: FD,
            amount: kD
          } = JD;
          return FD === DD.usdPrice && kD === DD.gems
        }));
        return -1 === JD && console.error(`Gift card ${DD.sku} matches no Store bundle, so draws the smallest pile`), [DD.sku, Math.max(0, JD)]
      })));
    let OD = null;

    function QD() {
      return OD ??= async function() {
        var DD;
        await mD.userContextManager.getCurrentUserContext().catch((() => {}));
        const {
          offering: JD
        } = await (0, oD.getBillingClient)().getOfferings(aD.e);
        return {
          packages: new Map((null !== (DD = null === JD || void 0 === JD ? void 0 : JD.packages) && void 0 !== DD ? DD : []).filter(HD.isPricedPackage).map((DD => [DD.productId, DD]))),
          waiverRequired: (0, TD.n)(null === JD || void 0 === JD ? void 0 : JD.hostDetails)
        }
      }().catch((DD => {
        throw OD = null, DD
      })), OD
    }

    function XD(DD, JD, FD) {
      var kD;
      return {
        definition: DD,
        tier: null !== (kD = lD.get(DD.sku)) && void 0 !== kD ? kD : 0,
        bonusPercent: (0, RD.k)(DD.usdPrice, DD.gems),
        package: JD,
        price: FD
      }
    }
    var wD = FD(4514),
      WD = FD(424);
    const AD = {
      day: WD.l,
      week: 7 * WD.l
    };
    WD.p;

    function DJ(DD, JD) {
      const FD = AD[DD];
      return (Math.floor(JD / FD) + 1) * FD
    }
    var JJ = FD(4578),
      FJ = FD(4549),
      kJ = FD(4623),
      sJ = FD(22),
      UJ = FD(1495);
    const xJ = 6e5;
    let dJ = !1;

    function uJ(DD) {
      return {
        kind: "info",
        key: "giftCard:paymentUnconfirmed",
        values: {
          reference: DD
        }
      }
    }

    function pJ() {
      const DD = (0, kJ.e)(),
        [JD, FD] = (0, zD.useState)(null),
        [kD, sD] = (0, zD.useState)([]),
        [UD, xD] = (0, zD.useState)((() => dJ)),
        [dD] = (0, zD.useState)((() => new JJ.d(oD.getBillingClient, oD.addPurchaseRecordOrTimerListener))),
        uD = (0, zD.useRef)(new Set),
        pD = (0, zD.useRef)(!1);

      function jD(DD) {
        sD((JD => JD.includes(DD) ? JD : [...JD, DD]))
      }(0, zD.useEffect)((() => {
        pD.current = !0;
        const DD = dD.listen(),
          JD = uD.current;
        return () => {
          pD.current = !1, DD();
          for (const DD of JD) clearTimeout(DD);
          JD.clear()
        }
      }), [dD]);
      const tD = void 0 !== (null === JD || void 0 === JD ? void 0 : JD.pendingIntentId);
      return {
        buyHeld: DD || tD,
        notice: JD,
        boughtIntentIds: kD,
        waiverRefused: UD,
        buy: async function(DD, JD) {
          FD(null), sJ.h.zj("purchaseStarted", {
            product: DD.productId
          });
          const kD = await async function(DD, JD, FD, kD) {
            try {
              const {
                intentId: sD
              } = await DD.purchasePackage(JD, {
                hostInput: {
                  source: "giftCardPage",
                  ...FD ? TD.j : {}
                },
                language: UJ.g.get().getCurrentLanguageCode(),
                onConfirmingPayment: kD
              });
              return {
                kind: "completed",
                intentId: sD
              }
            } catch (sD) {
              return (0, FJ.i)(sD)
            }
          }((0, oD.getBillingClient)(), DD, JD, (() => {
            FD(FJ.f)
          }));
          switch (sJ.h.zj("purchaseEnded", {
              outcome: kD.kind
            }), FD((0, FJ.j)(kD, {
              awaitingApproval: "giftCard:purchasePending",
              processing: "giftCard:purchasePending",
              alreadyOwned: {
                kind: "error",
                key: FJ.d
              }
            })), kD.kind) {
            case "completed":
              jD(kD.intentId);
              break;
            case "loginRequired":
              FD({
                kind: "error",
                key: "giftCard:loginRequired"
              });
              break;
            case "pending":
            case "blocked": {
              const {
                intentId: DD
              } = kD, JD = "pending" === kD.kind;
              if (dD.follow(DD, (() => {
                  FD((0, FJ.l)(DD, null)), jD(DD)
                }), (() => {
                  JD && FD((0, FJ.l)(DD, uJ(DD)))
                })), JD && pD.current) {
                const JD = setTimeout((() => {
                  uD.current.delete(JD), FD((0, FJ.l)(DD, uJ(DD)))
                }), xJ);
                uD.current.add(JD)
              }
              break
            }
            case "failed": {
              kD.errorKey === wD.f.giftCardWaiverRequired && (dJ = !0, xD(!0));
              const DD = function(DD) {
                const JD = (0, wD.b)(DD);
                if (void 0 === JD) return null;
                const {
                  window: FD,
                  openCheckouts: kD
                } = JD;
                return kD ? {
                  kind: "error",
                  key: "giftCard:capOpenCheckouts"
                } : {
                  kind: "error",
                  key: "giftCard:capReached",
                  values: {
                    time: (0, bD.c)(DJ(FD, Date.now()))
                  }
                }
              }(kD.errorKey);
              null !== DD && FD(DD);
              break
            }
          }
        }
      }
    }

    function zJ(DD) {
      const JD = Math.max(1, DD);
      return {
        "--gift-card-columns": JD,
        "--gift-card-phone-columns": 4 === JD ? 2 : JD
      }
    }

    function jJ() {
      const {
        t: DD
      } = (0, sD.I)(), {
        onSale: JD,
        cards: FD,
        waiverRequired: kD
      } = function() {
        var DD, JD;
        const [FD, kD] = (0, zD.useState)(null), [sD, UD] = (0, zD.useState)(!0), [xD, dD] = (0, zD.useState)(0);
        (0, zD.useEffect)((() => {
          let DD, JD = !1;
          return QD().then((DD => {
            JD || (kD(DD), UD(!1))
          }), (FD => {
            console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", FD), JD || (UD(!1), DD = setTimeout((() => {
              dD((DD => DD + 1))
            }), PD))
          })), () => {
            JD = !0, clearTimeout(DD)
          }
        }), [xD]);
        const uD = null !== (DD = null === FD || void 0 === FD ? void 0 : FD.packages) && void 0 !== DD ? DD : null,
          pD = null !== uD && uD.size > 0;
        let jD;
        return jD = pD ? aD.c.flatMap((DD => {
          const JD = uD.get(DD.sku);
          return JD ? [XD(DD, JD, (0, gD.d)(JD))] : []
        })) : aD.c.map((DD => XD(DD, null, sD ? null : vD.format(DD.usdPrice)))), {
          onSale: pD,
          cards: jD,
          waiverRequired: null === (JD = null === FD || void 0 === FD ? void 0 : FD.waiverRequired) || void 0 === JD || JD
        }
      }(), {
        buyHeld: UD,
        notice: xD,
        boughtIntentIds: dD,
        waiverRefused: uD,
        buy: pD
      } = pJ(), jD = kD || uD, [GD, BD] = (0, zD.useState)(!1), LD = !jD || GD, [SD, fD] = (0, zD.useState)(0), [nD, ID] = (0, zD.useState)(!1), cD = (0, zD.useRef)(null);
      if (dD.length > 0) return (0, qD.jsx)(ND, {
        intentIds: dD
      });
      const CD = () => {
          var DD, JD;
          null === (DD = cD.current) || void 0 === DD || null === (JD = DD.querySelector(".GiftCardConsent")) || void 0 === JD || JD.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }), fD((DD => DD + 1)), ID(!0)
        },
        ZD = DD => {
          BD(DD), ID(!1)
        };
      return (0, qD.jsxs)("div", {
        className: "PremiumCurrencyBundles GiftCardPicker",
        ref: cD,
        children: [!JD && (0, qD.jsx)("p", {
          className: "GiftCardComingSoon SmallTextBold",
          children: DD("giftCard:comingSoon")
        }), JD && jD && (0, qD.jsx)(eD.g, {
          className: tD()("GiftCardConsent", {
            GiftCardConsentReminded: nD
          }),
          label: "giftCard:consent",
          onLabelClick: () => {
            ZD(!GD)
          },
          children: (0, qD.jsx)(eD.c, {
            checked: GD,
            setChecked: ZD,
            ariaLabel: DD("giftCard:consent")
          })
        }, SD), JD && jD && nD && (0, qD.jsx)("p", {
          className: "GiftCardConsentNeeded SmallTextBold",
          role: "alert",
          children: DD("giftCard:consentNeeded")
        }, `reminder${SD}`), (0, qD.jsx)(hD.g, {
          notice: xD,
          className: "SmallTextBold"
        }), (0, qD.jsx)("div", {
          className: "PremiumCurrencyBundleGrid",
          style: zJ(FD.length),
          children: FD.map((JD => {
            var FD, kD;
            const sD = JD.definition.gems.toLocaleString(),
              xD = JD.package;
            return (0, qD.jsx)(yD.d, {
              bundle: {
                tier: JD.tier,
                amount: JD.definition.gems
              },
              bonusPercent: JD.bonusPercent,
              children: (0, qD.jsx)("div", {
                className: "PremiumCurrencyBundleBuyArea",
                onClick: null === xD || LD ? void 0 : CD,
                children: (0, qD.jsx)(rD.q, {
                  className: "PremiumCurrencyBundleBuy",
                  disabled: null === xD || !LD,
                  loading: UD,
                  ariaLabel: DD("giftCard:buyLabel", {
                    amount: sD,
                    price: null !== (FD = JD.price) && void 0 !== FD ? FD : "\u2026"
                  }),
                  onClick: () => {
                    null !== xD && pD(xD, jD && GD)
                  },
                  children: null !== (kD = JD.price) && void 0 !== kD ? kD : (0, qD.jsx)("span", {
                    className: "PremiumCurrencyBundlePricePending"
                  })
                })
              })
            }, JD.definition.sku)
          }))
        })]
      })
    }
    var tJ = FD(5060);
    const eJ = ["giftCard:what1", "giftCard:what2", "giftCard:what3"],
      yJ = ["giftCard:redeemStep1", "giftCard:redeemStep2", "giftCard:redeemStep3"],
      hJ = [
        ["giftCard:faqMissingQ", "giftCard:faqMissingA"],
        ["giftCard:faqRefundQ", "giftCard:faqRefundA"]
      ],
      rJ = ["giftCard:terms1", "giftCard:terms2", "giftCard:terms3", "giftCard:terms4", "giftCard:terms5", "giftCard:terms6", "giftCard:terms7"];

    function GJ() {
      const {
        t: DD
      } = (0, sD.I)();
      return (0, tJ.o)() ? (0, qD.jsxs)(UD.d, {
        children: [(0, qD.jsxs)("main", {
          className: "GiftCardPageBody",
          children: [(0, qD.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, qD.jsx)("h1", {
              className: "FullyFancyText",
              children: DD("giftCard:heading")
            }), (0, qD.jsx)("p", {
              className: "SmallTextBold",
              children: DD("giftCard:subline")
            })]
          }), (0, qD.jsx)(jJ, {}), (0, qD.jsxs)("div", {
            className: "GiftCardPageColumns",
            children: [(0, qD.jsxs)("section", {
              children: [(0, qD.jsx)(uD.d, {
                title: DD("giftCard:whatTitle")
              }), (0, qD.jsx)("p", {
                className: "GiftCardPageLead",
                children: DD("giftCard:whatLead")
              }), (0, qD.jsx)("ul", {
                children: eJ.map((JD => (0, qD.jsx)("li", {
                  children: DD(JD)
                }, JD)))
              })]
            }), (0, qD.jsxs)("section", {
              children: [(0, qD.jsx)(uD.d, {
                title: DD("giftCard:redeemTitle")
              }), (0, qD.jsx)("ol", {
                children: yJ.map((JD => (0, qD.jsx)("li", {
                  children: DD(JD)
                }, JD)))
              }), (0, qD.jsx)(dD.LinkPreserveSearch, {
                className: "GiftCardPageRedeemLink",
                to: kD.i,
                children: DD("giftCardRedeem:pageLink")
              })]
            })]
          }), (0, qD.jsxs)("section", {
            children: [(0, qD.jsx)(uD.d, {
              title: DD("giftCard:faqTitle")
            }), (0, qD.jsx)("dl", {
              className: "GiftCardPageFaq",
              children: hJ.map((JD => {
                let [FD, kD] = JD;
                return (0, qD.jsxs)("div", {
                  children: [(0, qD.jsx)("dt", {
                    children: DD(FD)
                  }), (0, qD.jsx)("dd", {
                    children: DD(kD)
                  })]
                }, FD)
              }))
            })]
          }), (0, qD.jsxs)(pD.e, {
            as: "aside",
            level: 2,
            surface: "panel",
            className: "GiftCardPageScam",
            children: [(0, qD.jsx)("h2", {
              children: DD("giftCard:scamTitle")
            }), (0, qD.jsx)("p", {
              children: DD("giftCard:scamText")
            })]
          }), (0, qD.jsxs)("section", {
            className: "GiftCardPageTerms",
            children: [(0, qD.jsx)("h2", {
              children: DD("giftCard:termsTitle")
            }), (0, qD.jsx)("ul", {
              children: rJ.map((JD => (0, qD.jsx)("li", {
                children: DD(JD)
              }, JD)))
            }), (0, qD.jsxs)("nav", {
              className: "GiftCardPageLegalLinks",
              children: [(0, qD.jsx)(dD.LinkPreserveSearch, {
                to: "/terms-of-service",
                children: DD("homePage:termsOfService")
              }), (0, qD.jsx)(dD.LinkPreserveSearch, {
                to: "/privacy-policy",
                children: DD("homePage:privacyPolicy")
              })]
            })]
          })]
        }), (0, qD.jsx)(xD.b, {})]
      }) : (0, qD.jsx)(UD.d, {
        children: (0, qD.jsx)("main", {
          className: "GiftCardPageBody",
          children: (0, qD.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, qD.jsx)("h1", {
              className: "FullyFancyText",
              children: DD("giftCard:heading")
            }), (0, qD.jsx)("p", {
              className: "SmallTextBold",
              children: DD("giftCard:notSoldHere")
            })]
          })
        })
      })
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
  38879: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => sD
    });
    var kD = FD(1349);

    function sD(DD) {
      let {
        title: JD
      } = DD;
      return (0, kD.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, kD.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: JD
        })
      })
    }
  },
  38478: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => uD
    });
    var kD = FD(5199),
      sD = FD(1447),
      UD = FD(5229),
      xD = FD(1862),
      dD = FD(1349);

    function uD(DD) {
      let {
        text: JD,
        shareLabel: FD
      } = DD;
      const {
        t: uD
      } = (0, sD.I)(), [pD, zD] = (0, UD.g)(), jD = void 0 !== FD && (0, UD.c)();
      return (0, dD.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, dD.jsx)("div", {
          className: "CopyTextRowText",
          children: JD
        }), (0, dD.jsx)(xD.h, {
          className: "CopyTextRowButton",
          onClick: () => {
            jD ? (0, UD.f)(JD, {
              useShareSheet: !0,
              onOutcome: DD => {
                "copied" === DD && zD()
              }
            }) : ((0, kD.j)(JD).catch((DD => {
              console.error("Failed to copy text:", DD)
            })), zD())
          },
          disabled: pD,
          children: pD ? uD("general:copied") : jD ? FD : uD("general:copy")
        })]
      })
    }
  },
  39009: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD
    });
    var kD = FD(66);

    function sD(DD, JD) {
      (0, kD.useLayoutEffect)((() => {
        if (!JD) return;
        const FD = document.documentElement.classList;
        return FD.add(DD), () => {
          FD.remove(DD)
        }
      }), [DD, JD])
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
  },
  7683: () => {},
  42475: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);