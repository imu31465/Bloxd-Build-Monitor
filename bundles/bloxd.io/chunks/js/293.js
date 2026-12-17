export const id = 293;
export const ids = [293];
export const modules = {
  42441: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => UD
    });
    MO(42446);
    var TO = MO(2096),
      SO = MO(1489),
      HO = MO(7290),
      IO = MO(6063),
      uO = MO(2005),
      kO = MO(39052),
      aO = MO(1564),
      QO = (MO(4943), MO(63)),
      LO = MO(1348),
      gO = MO.n(LO),
      zO = MO(4960),
      EO = MO(4970),
      PO = MO(1940),
      xO = MO(6797),
      XO = MO(1602),
      pO = MO(80),
      wO = MO(1809),
      CO = MO(1386);

    function ZO(OO) {
      let {
        close: DO,
        children: MO
      } = OO;
      return (0, pO.createPortal)((0, CO.jsx)(wO.b, {
        close: DO,
        body: MO
      }), document.body)
    }

    function KO(OO) {
      let {
        title: DO,
        close: MO,
        onContinue: TO
      } = OO;
      const {
        t: HO
      } = (0, SO.E)(), [IO, uO] = (0, QO.useState)(!1);
      return (0, CO.jsx)(ZO, {
        close: MO,
        children: (0, CO.jsxs)("div", {
          className: "GiftCardCheckoutStep",
          children: [(0, CO.jsx)(XO.b, {
            children: DO
          }), (0, CO.jsxs)("label", {
            className: "GiftCardConsent",
            children: [(0, CO.jsx)(xO.c, {
              checked: IO,
              onChange: OO => {
                uO(OO.target.checked)
              }
            }), HO("giftCard:consent")]
          }), (0, CO.jsx)(PO.m, {
            className: "GiftCardCheckoutContinue",
            disabled: !IO,
            onClick: TO,
            children: HO("giftCard:continueToCheckout")
          })]
        })
      })
    }
    var UO = MO(38814),
      sO = MO(38828),
      AO = MO(5173),
      RO = MO(2236),
      jO = MO(39160);
    const eO = 40,
      yO = 200,
      iO = "GiftCardPrinting";

    function YO(OO) {
      let {
        card: DO,
        to: MO,
        from: TO,
        message: HO
      } = OO;
      const {
        t: IO
      } = (0, SO.E)();
      return (0, CO.jsxs)("div", {
        className: "GiftCardPrintCard",
        children: [(0, CO.jsx)("div", {
          className: "GiftCardPrintCardBrand",
          children: "bloxd.io"
        }), "" !== MO && (0, CO.jsx)("div", {
          children: IO("giftCard:printCardTo", {
            name: MO
          })
        }), (0, CO.jsx)("div", {
          className: "GiftCardPrintCardGems",
          children: IO("giftCard:codeGems", {
            gems: DO.gems.toLocaleString()
          })
        }), "" !== HO && (0, CO.jsx)("p", {
          className: "GiftCardPrintCardMessage",
          children: HO
        }), "" !== TO && (0, CO.jsx)("div", {
          children: IO("giftCard:printCardFrom", {
            name: TO
          })
        }), (0, CO.jsx)("div", {
          className: "GiftCardPrintCardCode",
          children: (0, UO.g)(DO.code)
        }), (0, CO.jsx)("div", {
          className: "GiftCardPrintCardRedeem",
          children: IO("giftCard:printCardRedeem")
        })]
      })
    }

    function WO(OO) {
      var DO;
      let {
        cards: MO
      } = OO;
      const {
        t: TO
      } = (0, SO.E)(), [HO, IO] = (0, QO.useState)(MO[0].code), [uO, kO] = (0, QO.useState)(""), [aO, LO] = (0, QO.useState)(""), [gO, zO] = (0, QO.useState)(""), EO = null !== (DO = MO.find((OO => OO.code === HO))) && void 0 !== DO ? DO : MO[0];
      (0, jO.d)(iO, !0);
      const xO = OO => `${TO("giftCard:codeGems",{gems:OO.gems.toLocaleString()})} \xb7 ${(0,UO.g)(OO.code)}`,
        XO = {
          card: EO,
          to: uO,
          from: aO,
          message: gO
        };
      return (0, CO.jsxs)("div", {
        className: "GiftCardPrint",
        children: [(0, CO.jsx)("h2", {
          children: TO("giftCard:printTitle")
        }), (0, CO.jsxs)("div", {
          className: "GiftCardPrintFields",
          children: [MO.length > 1 && (0, CO.jsx)(AO.d, {
            options: MO.map((OO => ({
              value: OO.code,
              label: xO(OO)
            }))),
            value: EO.code,
            onChange: OO => {
              IO(OO.value)
            },
            keyboard: !0,
            ariaLabel: `${TO("giftCard:printPick")}: ${xO(EO)}`
          }), (0, CO.jsx)(RO.b, {
            placeholderText: TO("giftCard:printTo"),
            ariaLabel: TO("giftCard:printTo"),
            maxLength: eO,
            onValueChange: kO
          }), (0, CO.jsx)(RO.b, {
            placeholderText: TO("giftCard:printFrom"),
            ariaLabel: TO("giftCard:printFrom"),
            maxLength: eO,
            onValueChange: LO
          }), (0, CO.jsx)(RO.b, {
            placeholderText: TO("giftCard:printMessage"),
            ariaLabel: TO("giftCard:printMessage"),
            maxLength: yO,
            useTextarea: !0,
            onValueChange: zO
          })]
        }), (0, CO.jsx)(YO, {
          ...XO
        }), (0, pO.createPortal)((0, CO.jsx)("div", {
          className: "GiftCardPrintRoot",
          children: (0, CO.jsx)(YO, {
            ...XO
          })
        }), document.body), (0, CO.jsx)(PO.m, {
          onClick: () => {
            window.print()
          },
          children: TO("giftCard:print")
        })]
      })
    }
    var fO = MO(38808),
      NO = MO(38802),
      lO = MO(1501),
      dO = MO(1415);
    const qO = {
        redeemed: "giftCard:statusRedeemed",
        voided: "giftCard:statusVoided"
      },
      hO = [3e3, 6e3, 12e3, 24e3];

    function rO(OO, DO) {
      const MO = DO.filter((DO => void 0 !== DO.intentId && OO.includes(DO.intentId))),
        TO = new Set(MO.map((OO => OO.intentId)));
      return {
        bought: MO,
        unlisted: OO.filter((OO => !TO.has(OO)))
      }
    }

    function cO(OO) {
      let {
        card: DO
      } = OO;
      const {
        t: MO
      } = (0, SO.E)(), TO = DO.gems.toLocaleString();
      return (0, CO.jsxs)("li", {
        className: "GiftCardCode",
        children: [(0, CO.jsx)("span", {
          className: "SmallTextBold",
          children: MO("giftCard:codeGems", {
            gems: TO
          })
        }), "active" === DO.status ? (0, CO.jsx)(sO.b, {
          text: (0, UO.g)(DO.code)
        }) : (0, CO.jsx)("span", {
          className: "GiftCardCodeStatus",
          children: MO(qO[DO.status])
        }), "active" === DO.status && DO.redeemableAt > Date.now() && (0, CO.jsx)("span", {
          className: "GiftCardCodeWait",
          children: MO("giftCard:redeemableFrom", {
            time: (0, fO.g)(DO.redeemableAt)
          })
        })]
      })
    }

    function JO(OO) {
      let {
        intentIds: DO
      } = OO;
      const {
        t: MO
      } = (0, SO.E)(), [TO, HO] = (0, QO.useState)(null), [IO, uO] = (0, QO.useState)(!1), [kO, aO] = (0, QO.useState)(!0), [LO, gO] = (0, QO.useState)(0), [zO, xO] = (0, QO.useState)(DO);
      zO !== DO && (xO(DO), gO(0)), (0, QO.useEffect)((() => {
        let OO, MO = !1;
        aO(!0);
        const TO = DO => {
          aO(!1);
          const MO = hO[LO];
          DO || void 0 === MO || (OO = setTimeout((() => {
            gO(LO + 1)
          }), MO))
        };
        return async function() {
          return (await (0, dO.postJsonWithMetricsCookiesAndJsonResponse)(`${lO.clientSideServerUrls.indexUrl}${NO.e}`, {}, {
            retries: 1
          })).cards
        }().then((OO => {
          MO || (HO(OO), uO(!1), TO(0 === rO(DO, OO).unlisted.length))
        }), (OO => {
          console.warn("Gift cards: loading the codes bought failed:", OO), MO || (uO(!0), TO(!1))
        })), () => {
          MO = !0, clearTimeout(OO)
        }
      }), [LO, DO]);
      const {
        bought: XO,
        unlisted: pO
      } = rO(DO, null !== TO && void 0 !== TO ? TO : []), wO = XO.filter((OO => "active" === OO.status)).sort(((OO, DO) => DO.purchasedAt - OO.purchasedAt)), ZO = (IO ? DO : null === TO ? [] : pO).at(-1);
      return (0, CO.jsxs)("section", {
        className: "GiftCardCodes",
        children: [(0, CO.jsx)("h2", {
          children: MO("giftCard:codesTitle")
        }), wO.length > 0 && (0, CO.jsx)("p", {
          className: "GiftCardCodesLead",
          children: MO("giftCard:codesLead")
        }), void 0 !== ZO && (0, CO.jsxs)(CO.Fragment, {
          children: [(0, CO.jsx)(EO.b, {
            notice: {
              kind: "info",
              key: "giftCard:codeOnItsWay"
            },
            className: "SmallTextBold"
          }), (0, CO.jsxs)("div", {
            className: "GiftCardCodesReference",
            children: [(0, CO.jsx)("span", {
              className: "SmallTextBold",
              children: MO("giftCard:orderReference")
            }), (0, CO.jsx)(sO.b, {
              text: ZO
            })]
          }), (0, CO.jsx)(PO.f, {
            loading: kO,
            onClick: () => {
              gO(LO + 1)
            },
            children: MO("giftCard:checkAgain")
          })]
        }), XO.length > 0 && (0, CO.jsx)("ul", {
          className: "GiftCardCodeList",
          children: XO.map((OO => (0, CO.jsx)(cO, {
            card: OO
          }, OO.code)))
        }), wO.length > 0 && (0, CO.jsx)(WO, {
          cards: wO
        })]
      })
    }
    var BO = MO(39055),
      mO = MO(2093),
      FO = MO(3216),
      tO = MO(4652),
      oO = MO(4654),
      vO = MO(4937);
    const VO = new Intl.NumberFormat(void 0, {
        style: "currency",
        currency: "USD"
      }),
      bO = 15e3,
      GO = new Map(mO.e.map((OO => {
        const DO = FO.p.findIndex((DO => {
          let {
            usdPrice: MO,
            amount: TO
          } = DO;
          return MO === OO.usdPrice && TO === OO.gems
        }));
        return -1 === DO && console.error(`Gift card ${OO.sku} matches no Store bundle, so draws the smallest's tile`), [OO.sku, Math.max(0, DO)]
      })));
    let nO = null;

    function OD() {
      return nO ??= async function() {
        var OO;
        await dO.userContextManager.getCurrentUserContext().catch((() => {}));
        const {
          offering: DO
        } = await (0, oO.getBillingClient)().getOfferings(mO.h);
        return {
          packages: new Map((null !== (OO = null === DO || void 0 === DO ? void 0 : DO.packages) && void 0 !== OO ? OO : []).filter(tO.i).map((OO => [OO.productId, OO]))),
          waiverRequired: (0, NO.q)(null === DO || void 0 === DO ? void 0 : DO.hostDetails)
        }
      }().catch((OO => {
        throw nO = null, OO
      })), nO
    }

    function DD(OO, DO, MO) {
      var TO;
      return {
        definition: OO,
        tier: null !== (TO = GO.get(OO.sku)) && void 0 !== TO ? TO : 0,
        bonusPercent: (0, FO.j)(OO.usdPrice, OO.gems),
        package: DO,
        price: MO
      }
    }
    var MD = MO(4636),
      TD = MO(390);
    const SD = {
      day: TD.l,
      week: 7 * TD.l
    };
    TD.o;

    function HD(OO, DO) {
      const MO = SD[OO];
      return (Math.floor(DO / MO) + 1) * MO
    }
    var ID = MO(4737),
      uD = MO(4696),
      kD = MO(4753),
      aD = MO(18),
      QD = MO(1540);
    const LD = 6e5;
    let gD = !1;

    function zD(OO) {
      return {
        kind: "info",
        key: "giftCard:paymentUnconfirmed",
        values: {
          reference: OO
        }
      }
    }

    function ED() {
      const OO = (0, kD.c)(),
        [DO, MO] = (0, QO.useState)(null),
        [TO, SO] = (0, QO.useState)([]),
        [HO, IO] = (0, QO.useState)((() => gD)),
        [uO] = (0, QO.useState)((() => new ID.c(oO.getBillingClient, oO.addPurchaseRecordOrTimerListener))),
        kO = (0, QO.useRef)(new Set),
        aO = (0, QO.useRef)(!1);

      function LO(OO) {
        SO((DO => DO.includes(OO) ? DO : [...DO, OO]))
      }(0, QO.useEffect)((() => {
        aO.current = !0;
        const OO = uO.listen(),
          DO = kO.current;
        return () => {
          aO.current = !1, OO();
          for (const OO of DO) clearTimeout(OO);
          DO.clear()
        }
      }), [uO]);
      const gO = void 0 !== (null === DO || void 0 === DO ? void 0 : DO.pendingIntentId);
      return {
        buyHeld: OO || gO,
        notice: DO,
        boughtIntentIds: TO,
        waiverRefused: HO,
        buy: async function(OO, DO) {
          MO(null), aD.k.kL("purchaseStarted", {
            product: OO.productId
          });
          const TO = await async function(OO, DO, MO, TO) {
            try {
              const {
                intentId: SO
              } = await OO.purchasePackage(DO, {
                hostInput: {
                  source: "giftCardPage",
                  ...MO ? NO.o : {}
                },
                language: QD.d.get().getCurrentLanguageCode(),
                onConfirmingPayment: TO
              });
              return {
                kind: "completed",
                intentId: SO
              }
            } catch (SO) {
              return (0, uD.f)(SO, null)
            }
          }((0, oO.getBillingClient)(), OO, DO, (() => {
            MO(uD.d)
          }));
          switch (aD.k.kL("purchaseEnded", {
              outcome: TO.kind
            }), MO((0, uD.g)(TO, {
              awaitingApproval: "giftCard:purchasePending",
              processing: "giftCard:purchasePending",
              alreadyOwned: {
                kind: "error",
                key: uD.b
              }
            })), TO.kind) {
            case "completed":
              LO(TO.intentId);
              break;
            case "loginRequired":
              MO({
                kind: "error",
                key: "giftCard:loginRequired"
              });
              break;
            case "pending":
            case "blocked": {
              const {
                intentId: OO
              } = TO, DO = "pending" === TO.kind;
              if (uO.follow(OO, (() => {
                  MO((0, uD.s)(OO, null)), LO(OO)
                }), (() => {
                  DO && MO((0, uD.s)(OO, zD(OO)))
                })), DO && aO.current) {
                const DO = setTimeout((() => {
                  kO.current.delete(DO), MO((0, uD.s)(OO, zD(OO)))
                }), LD);
                kO.current.add(DO)
              }
              break
            }
            case "failed": {
              if (TO.errorKey === MD.d.giftCardWaiverRequired) return gD = !0, IO(!0), MO(null), !0;
              const OO = function(OO) {
                const DO = (0, MD.b)(OO);
                if (void 0 === DO) return null;
                const {
                  window: MO,
                  openCheckouts: TO
                } = DO;
                return TO ? {
                  kind: "error",
                  key: "giftCard:capOpenCheckouts"
                } : {
                  kind: "error",
                  key: "giftCard:capReached",
                  values: {
                    time: (0, fO.g)(HD(MO, Date.now()))
                  }
                }
              }(TO.errorKey);
              null !== OO && MO(OO);
              break
            }
          }
          return !1
        }
      }
    }

    function PD(OO) {
      const DO = Math.max(1, OO);
      return {
        "--gift-card-columns": DO,
        "--gift-card-phone-columns": 4 === DO ? 2 : DO
      }
    }

    function xD() {
      const {
        t: OO
      } = (0, SO.E)(), {
        onSale: DO,
        cards: MO,
        waiverRequired: TO
      } = function() {
        var OO, DO;
        const [MO, TO] = (0, QO.useState)(null), [SO, HO] = (0, QO.useState)(!0), [IO, uO] = (0, QO.useState)(0);
        (0, QO.useEffect)((() => {
          let OO, DO = !1;
          return OD().then((OO => {
            DO || (TO(OO), HO(!1))
          }), (MO => {
            console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", MO), DO || (HO(!1), OO = setTimeout((() => {
              uO((OO => OO + 1))
            }), bO))
          })), () => {
            DO = !0, clearTimeout(OO)
          }
        }), [IO]);
        const kO = null !== (OO = null === MO || void 0 === MO ? void 0 : MO.packages) && void 0 !== OO ? OO : null,
          aO = null !== kO && kO.size > 0;
        let LO;
        return LO = aO ? mO.e.flatMap((OO => {
          const DO = kO.get(OO.sku);
          return DO ? [DD(OO, DO, (0, vO.e)(DO))] : []
        })) : mO.e.map((OO => DD(OO, null, SO ? null : VO.format(OO.usdPrice)))), {
          onSale: aO,
          cards: LO,
          waiverRequired: null === (DO = null === MO || void 0 === MO ? void 0 : MO.waiverRequired) || void 0 === DO || DO
        }
      }(), {
        buyHeld: HO,
        notice: IO,
        boughtIntentIds: uO,
        waiverRefused: kO,
        buy: aO
      } = ED(), LO = TO || kO, [xO, XO] = (0, QO.useState)(null);
      if (uO.length > 0) return (0, CO.jsx)(JO, {
        intentIds: uO
      });
      return (0, CO.jsxs)("div", {
        className: "PremiumCurrencyBundles GiftCardPicker",
        children: [!DO && (0, CO.jsx)("p", {
          className: "GiftCardComingSoon SmallTextBold",
          children: OO("giftCard:comingSoon")
        }), (0, CO.jsx)(EO.b, {
          notice: IO,
          className: "SmallTextBold"
        }), (0, CO.jsx)("div", {
          className: "PremiumCurrencyBundleGrid",
          style: PD(MO.length),
          children: MO.map((DO => {
            var MO, TO;
            const SO = DO.definition.gems.toLocaleString(),
              IO = DO.package,
              uO = OO("giftCard:buyLabel", {
                amount: SO,
                price: null !== (MO = DO.price) && void 0 !== MO ? MO : "\u2026"
              }),
              kO = null === IO || HO ? void 0 : () => {
                (OO => {
                  LO ? XO(OO) : aO(OO.pkg, !1).then((DO => {
                    DO && XO(OO)
                  }))
                })({
                  pkg: IO,
                  title: uO
                })
              };
            return (0, CO.jsx)(zO.d, {
              bundle: {
                tier: DO.tier,
                amount: DO.definition.gems
              },
              bonusPercent: DO.bonusPercent,
              artUrl: (0, BO.e)(DO.definition.gems),
              className: gO()("GiftCardTile", {
                GiftCardTileBuyable: void 0 !== kO
              }),
              onClick: kO,
              children: (0, CO.jsx)(PO.m, {
                className: "PremiumCurrencyBundleBuy",
                disabled: null === IO,
                loading: HO,
                ariaLabel: uO,
                onClick: OO => {
                  OO.stopPropagation(), null === kO || void 0 === kO || kO()
                },
                children: null !== (TO = DO.price) && void 0 !== TO ? TO : (0, CO.jsx)("span", {
                  className: "PremiumCurrencyBundlePricePending"
                })
              })
            }, DO.definition.sku)
          }))
        }), null !== xO && (0, CO.jsx)(KO, {
          title: xO.title,
          close: () => {
            XO(null)
          },
          onContinue: () => {
            XO(null), aO(xO.pkg, !0)
          }
        }, xO.pkg.productId)]
      })
    }
    var XD = MO(4166),
      pD = MO(2918);
    const wD = ["giftCard:terms1", "giftCard:terms2", "giftCard:terms3", "giftCard:terms4", "giftCard:terms5", "giftCard:terms6", "giftCard:terms7"];

    function CD() {
      const {
        t: OO
      } = (0, SO.E)(), [DO, MO] = (0, QO.useState)(!1);
      return (0, CO.jsxs)(CO.Fragment, {
        children: [(0, CO.jsx)(pD.b, {
          onClick: () => {
            MO(!0)
          },
          children: OO("giftCard:termsTitle")
        }), DO && (0, CO.jsx)(ZO, {
          close: () => {
            MO(!1)
          },
          children: (0, CO.jsxs)("div", {
            className: "GiftCardTerms",
            children: [(0, CO.jsx)(XO.b, {
              children: OO("giftCard:termsTitle")
            }), (0, CO.jsx)("ul", {
              children: wD.map((DO => (0, CO.jsx)("li", {
                children: OO(DO)
              }, DO)))
            })]
          })
        })]
      })
    }
    const ZD = ["giftCard:what1", "giftCard:what2", "giftCard:what3"],
      KD = ["giftCard:redeemStep1", "giftCard:redeemStep2", "giftCard:redeemStep3"];

    function UD() {
      const {
        t: OO
      } = (0, SO.E)();
      return (0, XD.l)() ? (0, CO.jsxs)(HO.d, {
        children: [(0, CO.jsxs)("main", {
          className: "GiftCardPageBody",
          children: [(0, CO.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, CO.jsx)("h1", {
              className: "FullyFancyText",
              children: OO("giftCard:heading")
            }), (0, CO.jsx)("p", {
              className: "SmallTextBold",
              children: OO("giftCard:subline")
            })]
          }), (0, CO.jsx)(xD, {}), (0, CO.jsxs)("div", {
            className: "GiftCardPageColumns",
            children: [(0, CO.jsxs)("section", {
              children: [(0, CO.jsx)(kO.b, {
                title: OO("giftCard:whatTitle")
              }), (0, CO.jsx)("p", {
                className: "GiftCardPageLead",
                children: OO("giftCard:whatLead")
              }), (0, CO.jsx)("ul", {
                children: ZD.map((DO => (0, CO.jsx)("li", {
                  children: OO(DO)
                }, DO)))
              })]
            }), (0, CO.jsxs)("section", {
              children: [(0, CO.jsx)(kO.b, {
                title: OO("giftCard:redeemTitle")
              }), (0, CO.jsx)("ol", {
                children: KD.map((DO => (0, CO.jsx)("li", {
                  children: OO(DO)
                }, DO)))
              }), (0, CO.jsx)(uO.LinkPreserveSearch, {
                className: "GiftCardPageRedeemLink",
                to: TO.g,
                children: OO("giftCardRedeem:pageLink")
              })]
            })]
          }), (0, CO.jsxs)("section", {
            children: [(0, CO.jsx)(kO.b, {
              title: OO("giftCard:missingCodeTitle")
            }), (0, CO.jsx)("p", {
              className: "GiftCardPageMissingCode",
              children: OO("giftCard:missingCodeText")
            })]
          }), (0, CO.jsxs)(aO.b, {
            as: "aside",
            level: 2,
            surface: "panel",
            className: "GiftCardPageScam",
            children: [(0, CO.jsx)("h2", {
              children: OO("giftCard:scamTitle")
            }), (0, CO.jsx)("p", {
              children: OO("giftCard:scamText")
            })]
          }), (0, CO.jsxs)("nav", {
            className: "GiftCardPageLegalLinks",
            children: [(0, CO.jsx)(CD, {}), (0, CO.jsx)(uO.LinkPreserveSearch, {
              to: "/terms-of-service",
              children: OO("homePage:termsOfService")
            }), (0, CO.jsx)(uO.LinkPreserveSearch, {
              to: "/privacy-policy",
              children: OO("homePage:privacyPolicy")
            })]
          })]
        }), (0, CO.jsx)(IO.e, {})]
      }) : (0, CO.jsx)(HO.d, {
        children: (0, CO.jsx)("main", {
          className: "GiftCardPageBody",
          children: (0, CO.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, CO.jsx)("h1", {
              className: "FullyFancyText",
              children: OO("giftCard:heading")
            }), (0, CO.jsx)("p", {
              className: "SmallTextBold",
              children: OO("giftCard:notSoldHere")
            })]
          })
        })
      })
    }
  },
  39055: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => aO,
      f: () => QO
    });
    const TO = MO.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      SO = MO.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      HO = MO.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      IO = MO.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      uO = MO.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      kO = new Map([
        [2100, TO],
        [5250, HO],
        [11e3, IO],
        [22e3, uO]
      ]);

    function aO(OO) {
      return kO.get(OO)
    }
    const QO = SO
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
  39052: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => SO
    });
    var TO = MO(1386);

    function SO(OO) {
      let {
        title: DO
      } = OO;
      return (0, TO.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, TO.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: DO
        })
      })
    }
  },
  38828: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => kO
    });
    var TO = MO(5307),
      SO = MO(1489),
      HO = MO(5342),
      IO = MO(1940),
      uO = MO(1386);

    function kO(OO) {
      let {
        text: DO,
        shareLabel: MO
      } = OO;
      const {
        t: kO
      } = (0, SO.E)(), [aO, QO] = (0, HO.k)(), LO = void 0 !== MO && (0, HO.e)();
      return (0, uO.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, uO.jsx)("div", {
          className: "CopyTextRowText",
          children: DO
        }), (0, uO.jsx)(IO.f, {
          className: "CopyTextRowButton",
          onClick: () => {
            LO ? (0, HO.i)(DO, {
              useShareSheet: !0,
              onOutcome: OO => {
                "copied" === OO && QO()
              }
            }) : ((0, TO.l)(DO).catch((OO => {
              console.error("Failed to copy text:", OO)
            })), QO())
          },
          disabled: aO,
          children: aO ? kO("general:copied") : LO ? MO : kO("general:copy")
        })]
      })
    }
  },
  39160: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO
    });
    var TO = MO(63);

    function SO(OO, DO) {
      (0, TO.useLayoutEffect)((() => {
        if (!DO) return;
        const MO = document.documentElement.classList;
        return MO.add(OO), () => {
          MO.remove(OO)
        }
      }), [OO, DO])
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
  },
  42446: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);