export const id = 153;
export const ids = [153];
export const modules = {
  7995: (II, JI, iI) => {
    iI.d(JI, {
      c: () => kI,
      g: () => xI,
      i: () => eI
    });
    var pI = iI(1639),
      rI = (iI(7998), iI(1566)),
      mI = iI(1427),
      EI = iI.n(mI),
      gI = iI(1868),
      wI = (iI(66), iI(6857)),
      MI = iI(1908),
      uI = iI(1453);

    function xI(II) {
      let {
        children: JI,
        label: iI,
        className: mI,
        circleInfoText: wI,
        disabled: xI,
        onLabelClick: kI
      } = II;
      const {
        t: eI
      } = (0, rI.D)(), PI = (0, uI.jsxs)(pI.d, {
        level: 2,
        surface: "panel",
        className: EI()("Label", {
          ClickableLabel: void 0 !== kI
        }),
        onClick: kI,
        children: [eI(iI), wI && (0, uI.jsx)(MI.d, {
          name: "circle-info"
        })]
      });
      return (0, uI.jsxs)("div", {
        className: EI()("LabeledInput", {
          [mI]: mI,
          DisabledLabelInput: xI
        }),
        children: [wI && (0, uI.jsx)(gI.g, {
          tooltipInner: (0, uI.jsx)("div", {
            className: "LabeledInputTooltip",
            children: eI(wI)
          }),
          children: PI
        }), !wI && PI, JI]
      })
    }

    function kI(II) {
      let {
        checked: JI,
        setChecked: iI,
        disabled: rI = !1,
        ariaLabel: mI
      } = II;
      return (0, uI.jsx)(pI.d, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": rI || void 0,
        onClick: II => {
          rI || iI(!JI)
        },
        children: (0, uI.jsx)(wI.b, {
          checked: JI,
          onChange: II => {
            iI(II.target.checked)
          },
          disabled: rI,
          ariaLabel: mI
        })
      })
    }

    function eI(II) {
      let {
        checked: JI,
        setChecked: iI,
        disabled: pI
      } = II;
      return (0, uI.jsx)("div", {
        className: EI()("SwitchContainer", {
          SwitchContainerDisabled: pI
        }),
        onClick: () => {
          pI || iI(!JI)
        },
        children: (0, uI.jsx)(wI.b, {
          checked: JI,
          onChange: II => {
            iI(II.target.checked)
          },
          disabled: !!pI
        })
      })
    }
  },
  42807: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => XJ
    });
    iI(42815);
    var pI = iI(2184),
      rI = iI(1566),
      mI = iI(7378),
      EI = iI(6168),
      gI = iI(2083),
      wI = iI(39217),
      MI = iI(1639),
      uI = (iI(5115), iI(66)),
      xI = iI(1427),
      kI = iI.n(xI),
      eI = iI(7995),
      PI = iI(5125),
      DI = iI(5139),
      LI = iI(2008),
      XI = iI(38774),
      HI = iI(38817),
      qI = iI(88),
      hI = iI(5349),
      ZI = iI(2346),
      KI = iI(39411),
      yI = iI(1453);
    const cI = 40,
      nI = 200,
      CI = "GiftCardPrinting";

    function FI(II) {
      let {
        card: JI,
        to: iI,
        from: pI,
        message: mI
      } = II;
      const {
        t: EI
      } = (0, rI.D)();
      return (0, yI.jsxs)("div", {
        className: "GiftCardPrintCard",
        children: [(0, yI.jsx)("div", {
          className: "GiftCardPrintCardBrand",
          children: "bloxd.io"
        }), "" !== iI && (0, yI.jsx)("div", {
          children: EI("giftCard:printCardTo", {
            name: iI
          })
        }), (0, yI.jsx)("div", {
          className: "GiftCardPrintCardGems",
          children: EI("giftCard:codeGems", {
            gems: JI.gems.toLocaleString()
          })
        }), "" !== mI && (0, yI.jsx)("p", {
          className: "GiftCardPrintCardMessage",
          children: mI
        }), "" !== pI && (0, yI.jsx)("div", {
          children: EI("giftCard:printCardFrom", {
            name: pI
          })
        }), (0, yI.jsx)("div", {
          className: "GiftCardPrintCardCode",
          children: (0, XI.h)(JI.code)
        }), (0, yI.jsx)("div", {
          className: "GiftCardPrintCardRedeem",
          children: EI("giftCard:printCardRedeem")
        })]
      })
    }

    function NI(II) {
      var JI;
      let {
        cards: iI
      } = II;
      const {
        t: pI
      } = (0, rI.D)(), [mI, EI] = (0, uI.useState)(iI[0].code), [gI, wI] = (0, uI.useState)(""), [MI, xI] = (0, uI.useState)(""), [kI, eI] = (0, uI.useState)(""), PI = null !== (JI = iI.find((II => II.code === mI))) && void 0 !== JI ? JI : iI[0];
      (0, KI.c)(CI, !0);
      const DI = II => `${pI("giftCard:codeGems",{gems:II.gems.toLocaleString()})} \xb7 ${(0,XI.h)(II.code)}`,
        HI = {
          card: PI,
          to: gI,
          from: MI,
          message: kI
        };
      return (0, yI.jsxs)("div", {
        className: "GiftCardPrint",
        children: [(0, yI.jsx)("h2", {
          children: pI("giftCard:printTitle")
        }), (0, yI.jsxs)("div", {
          className: "GiftCardPrintFields",
          children: [iI.length > 1 && (0, yI.jsx)(hI.e, {
            options: iI.map((II => ({
              value: II.code,
              label: DI(II)
            }))),
            value: PI.code,
            onChange: II => {
              EI(II.value)
            },
            keyboard: !0,
            ariaLabel: `${pI("giftCard:printPick")}: ${DI(PI)}`
          }), (0, yI.jsx)(ZI.e, {
            placeholderText: pI("giftCard:printTo"),
            ariaLabel: pI("giftCard:printTo"),
            maxLength: cI,
            onValueChange: wI
          }), (0, yI.jsx)(ZI.e, {
            placeholderText: pI("giftCard:printFrom"),
            ariaLabel: pI("giftCard:printFrom"),
            maxLength: cI,
            onValueChange: xI
          }), (0, yI.jsx)(ZI.e, {
            placeholderText: pI("giftCard:printMessage"),
            ariaLabel: pI("giftCard:printMessage"),
            maxLength: nI,
            useTextarea: !0,
            onValueChange: eI
          })]
        }), (0, yI.jsx)(FI, {
          ...HI
        }), (0, qI.createPortal)((0, yI.jsx)("div", {
          className: "GiftCardPrintRoot",
          children: (0, yI.jsx)(FI, {
            ...HI
          })
        }), document.body), (0, yI.jsx)(LI.p, {
          onClick: () => {
            window.print()
          },
          children: pI("giftCard:print")
        })]
      })
    }
    var AI = iI(38771),
      VI = iI(38764),
      bI = iI(1574),
      WI = iI(1488);
    const GI = {
        redeemed: "giftCard:statusRedeemed",
        voided: "giftCard:statusVoided"
      },
      jI = [3e3, 6e3, 12e3, 24e3];

    function oI(II, JI) {
      const iI = JI.filter((JI => void 0 !== JI.intentId && II.includes(JI.intentId))),
        pI = new Set(iI.map((II => II.intentId)));
      return {
        bought: iI,
        unlisted: II.filter((II => !pI.has(II)))
      }
    }

    function fI(II) {
      let {
        card: JI
      } = II;
      const {
        t: iI
      } = (0, rI.D)(), pI = JI.gems.toLocaleString();
      return (0, yI.jsxs)("li", {
        className: "GiftCardCode",
        children: [(0, yI.jsx)("span", {
          className: "SmallTextBold",
          children: iI("giftCard:codeGems", {
            gems: pI
          })
        }), "active" === JI.status ? (0, yI.jsx)(HI.d, {
          text: (0, XI.h)(JI.code)
        }) : (0, yI.jsx)("span", {
          className: "GiftCardCodeStatus",
          children: iI(GI[JI.status])
        }), "active" === JI.status && JI.redeemableAt > Date.now() && (0, yI.jsx)("span", {
          className: "GiftCardCodeWait",
          children: iI("giftCard:redeemableFrom", {
            time: (0, AI.d)(JI.redeemableAt)
          })
        })]
      })
    }

    function sI(II) {
      let {
        intentIds: JI
      } = II;
      const {
        t: iI
      } = (0, rI.D)(), [pI, mI] = (0, uI.useState)(null), [EI, gI] = (0, uI.useState)(!1), [wI, MI] = (0, uI.useState)(!0), [xI, kI] = (0, uI.useState)(0), [eI, PI] = (0, uI.useState)(JI);
      eI !== JI && (PI(JI), kI(0)), (0, uI.useEffect)((() => {
        let II, iI = !1;
        MI(!0);
        const pI = JI => {
          MI(!1);
          const iI = jI[xI];
          JI || void 0 === iI || (II = setTimeout((() => {
            kI(xI + 1)
          }), iI))
        };
        return async function() {
          return (await (0, WI.postJsonWithMetricsCookiesAndJsonResponse)(`${bI.clientSideServerUrls.indexUrl}${VI.b}`, {}, {
            retries: 1
          })).cards
        }().then((II => {
          iI || (mI(II), gI(!1), pI(0 === oI(JI, II).unlisted.length))
        }), (II => {
          console.warn("Gift cards: loading the codes bought failed:", II), iI || (gI(!0), pI(!1))
        })), () => {
          iI = !0, clearTimeout(II)
        }
      }), [xI, JI]);
      const {
        bought: XI,
        unlisted: qI
      } = oI(JI, null !== pI && void 0 !== pI ? pI : []), hI = XI.filter((II => "active" === II.status)).sort(((II, JI) => JI.purchasedAt - II.purchasedAt)), ZI = (EI ? JI : null === pI ? [] : qI).at(-1);
      return (0, yI.jsxs)("section", {
        className: "GiftCardCodes",
        children: [(0, yI.jsx)("h2", {
          children: iI("giftCard:codesTitle")
        }), hI.length > 0 && (0, yI.jsx)("p", {
          className: "GiftCardCodesLead",
          children: iI("giftCard:codesLead")
        }), void 0 !== ZI && (0, yI.jsxs)(yI.Fragment, {
          children: [(0, yI.jsx)(DI.d, {
            notice: {
              kind: "info",
              key: "giftCard:codeOnItsWay"
            },
            className: "SmallTextBold"
          }), (0, yI.jsxs)("div", {
            className: "GiftCardCodesReference",
            children: [(0, yI.jsx)("span", {
              className: "SmallTextBold",
              children: iI("giftCard:orderReference")
            }), (0, yI.jsx)(HI.d, {
              text: ZI
            })]
          }), (0, yI.jsx)(LI.g, {
            loading: wI,
            onClick: () => {
              kI(xI + 1)
            },
            children: iI("giftCard:checkAgain")
          })]
        }), XI.length > 0 && (0, yI.jsx)("ul", {
          className: "GiftCardCodeList",
          children: XI.map((II => (0, yI.jsx)(fI, {
            card: II
          }, II.code)))
        }), hI.length > 0 && (0, yI.jsx)(NI, {
          cards: hI
        })]
      })
    }
    var tI = iI(39225),
      SI = iI(2178),
      TI = iI(3299),
      dI = iI(4836),
      aI = iI(4841),
      OI = iI(5112);
    const YI = new Intl.NumberFormat(void 0, {
        style: "currency",
        currency: "USD"
      }),
      RI = 15e3,
      QI = new Map(SI.e.map((II => {
        const JI = TI.r.findIndex((JI => {
          let {
            usdPrice: iI,
            amount: pI
          } = JI;
          return iI === II.usdPrice && pI === II.gems
        }));
        return -1 === JI && console.error(`Gift card ${II.sku} matches no Store bundle, so draws the smallest's tile`), [II.sku, Math.max(0, JI)]
      })));
    let UI = null;

    function lI() {
      return UI ??= async function() {
        var II;
        await WI.userContextManager.getCurrentUserContext().catch((() => {}));
        const {
          offering: JI
        } = await (0, aI.getBillingClient)().getOfferings(SI.g);
        return {
          packages: new Map((null !== (II = null === JI || void 0 === JI ? void 0 : JI.packages) && void 0 !== II ? II : []).filter(dI.isPricedPackage).map((II => [II.productId, II]))),
          waiverRequired: (0, VI.k)(null === JI || void 0 === JI ? void 0 : JI.hostDetails)
        }
      }().catch((II => {
        throw UI = null, II
      })), UI
    }

    function vI(II, JI, iI) {
      var pI;
      return {
        definition: II,
        tier: null !== (pI = QI.get(II.sku)) && void 0 !== pI ? pI : 0,
        bonusPercent: (0, TI.j)(II.usdPrice, II.gems),
        package: JI,
        price: iI
      }
    }
    var zI = iI(4824),
      BI = iI(468);
    const IJ = {
      day: BI.i,
      week: 7 * BI.i
    };
    BI.l;

    function JJ(II, JI) {
      const iI = IJ[II];
      return (Math.floor(JI / iI) + 1) * iI
    }
    var iJ = iI(4897),
      pJ = iI(4861),
      rJ = iI(4922),
      mJ = iI(19),
      EJ = iI(1612);
    const gJ = 6e5;
    let wJ = !1;

    function MJ(II) {
      return {
        kind: "info",
        key: "giftCard:paymentUnconfirmed",
        values: {
          reference: II
        }
      }
    }

    function uJ() {
      const II = (0, rJ.b)(),
        [JI, iI] = (0, uI.useState)(null),
        [pI, rI] = (0, uI.useState)([]),
        [mI, EI] = (0, uI.useState)((() => wJ)),
        [gI] = (0, uI.useState)((() => new iJ.e(aI.getBillingClient, aI.addPurchaseRecordOrTimerListener))),
        wI = (0, uI.useRef)(new Set),
        MI = (0, uI.useRef)(!1);

      function xI(II) {
        rI((JI => JI.includes(II) ? JI : [...JI, II]))
      }(0, uI.useEffect)((() => {
        MI.current = !0;
        const II = gI.listen(),
          JI = wI.current;
        return () => {
          MI.current = !1, II();
          for (const II of JI) clearTimeout(II);
          JI.clear()
        }
      }), [gI]);
      const kI = void 0 !== (null === JI || void 0 === JI ? void 0 : JI.pendingIntentId);
      return {
        buyHeld: II || kI,
        notice: JI,
        boughtIntentIds: pI,
        waiverRefused: mI,
        buy: async function(II, JI) {
          iI(null), mJ.p.Mx("purchaseStarted", {
            product: II.productId
          });
          const pI = await async function(II, JI, iI, pI) {
            try {
              const {
                intentId: rI
              } = await II.purchasePackage(JI, {
                hostInput: {
                  source: "giftCardPage",
                  ...iI ? VI.j : {}
                },
                language: EJ.i.get().getCurrentLanguageCode(),
                onConfirmingPayment: pI
              });
              return {
                kind: "completed",
                intentId: rI
              }
            } catch (rI) {
              return (0, pJ.i)(rI)
            }
          }((0, aI.getBillingClient)(), II, JI, (() => {
            iI(pJ.f)
          }));
          switch (mJ.p.Mx("purchaseEnded", {
              outcome: pI.kind
            }), iI((0, pJ.j)(pI, {
              awaitingApproval: "giftCard:purchasePending",
              processing: "giftCard:purchasePending",
              alreadyOwned: {
                kind: "error",
                key: pJ.d
              }
            })), pI.kind) {
            case "completed":
              xI(pI.intentId);
              break;
            case "loginRequired":
              iI({
                kind: "error",
                key: "giftCard:loginRequired"
              });
              break;
            case "pending":
            case "blocked": {
              const {
                intentId: II
              } = pI, JI = "pending" === pI.kind;
              if (gI.follow(II, (() => {
                  iI((0, pJ.n)(II, null)), xI(II)
                }), (() => {
                  JI && iI((0, pJ.n)(II, MJ(II)))
                })), JI && MI.current) {
                const JI = setTimeout((() => {
                  wI.current.delete(JI), iI((0, pJ.n)(II, MJ(II)))
                }), gJ);
                wI.current.add(JI)
              }
              break
            }
            case "failed": {
              pI.errorKey === zI.h.giftCardWaiverRequired && (wJ = !0, EI(!0));
              const II = function(II) {
                const JI = (0, zI.d)(II);
                if (void 0 === JI) return null;
                const {
                  window: iI,
                  openCheckouts: pI
                } = JI;
                return pI ? {
                  kind: "error",
                  key: "giftCard:capOpenCheckouts"
                } : {
                  kind: "error",
                  key: "giftCard:capReached",
                  values: {
                    time: (0, AI.d)(JJ(iI, Date.now()))
                  }
                }
              }(pI.errorKey);
              null !== II && iI(II);
              break
            }
          }
        }
      }
    }

    function xJ(II) {
      const JI = Math.max(1, II);
      return {
        "--gift-card-columns": JI,
        "--gift-card-phone-columns": 4 === JI ? 2 : JI
      }
    }

    function kJ() {
      const {
        t: II
      } = (0, rI.D)(), {
        onSale: JI,
        cards: iI,
        waiverRequired: pI
      } = function() {
        var II, JI;
        const [iI, pI] = (0, uI.useState)(null), [rI, mI] = (0, uI.useState)(!0), [EI, gI] = (0, uI.useState)(0);
        (0, uI.useEffect)((() => {
          let II, JI = !1;
          return lI().then((II => {
            JI || (pI(II), mI(!1))
          }), (iI => {
            console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", iI), JI || (mI(!1), II = setTimeout((() => {
              gI((II => II + 1))
            }), RI))
          })), () => {
            JI = !0, clearTimeout(II)
          }
        }), [EI]);
        const wI = null !== (II = null === iI || void 0 === iI ? void 0 : iI.packages) && void 0 !== II ? II : null,
          MI = null !== wI && wI.size > 0;
        let xI;
        return xI = MI ? SI.e.flatMap((II => {
          const JI = wI.get(II.sku);
          return JI ? [vI(II, JI, (0, OI.e)(JI))] : []
        })) : SI.e.map((II => vI(II, null, rI ? null : YI.format(II.usdPrice)))), {
          onSale: MI,
          cards: xI,
          waiverRequired: null === (JI = null === iI || void 0 === iI ? void 0 : iI.waiverRequired) || void 0 === JI || JI
        }
      }(), {
        buyHeld: mI,
        notice: EI,
        boughtIntentIds: gI,
        waiverRefused: wI,
        buy: MI
      } = uJ(), xI = pI || wI, [XI, HI] = (0, uI.useState)(!1), qI = !xI || XI, [hI, ZI] = (0, uI.useState)(0), [KI, cI] = (0, uI.useState)(!1), nI = (0, uI.useRef)(null);
      if (gI.length > 0) return (0, yI.jsx)(sI, {
        intentIds: gI
      });
      const CI = () => {
          var II, JI;
          null === (II = nI.current) || void 0 === II || null === (JI = II.querySelector(".GiftCardConsent")) || void 0 === JI || JI.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }), ZI((II => II + 1)), cI(!0)
        },
        FI = II => {
          HI(II), cI(!1)
        };
      return (0, yI.jsxs)("div", {
        className: "PremiumCurrencyBundles GiftCardPicker",
        ref: nI,
        children: [!JI && (0, yI.jsx)("p", {
          className: "GiftCardComingSoon SmallTextBold",
          children: II("giftCard:comingSoon")
        }), JI && xI && (0, yI.jsx)(eI.g, {
          className: kI()("GiftCardConsent", {
            GiftCardConsentReminded: KI
          }),
          label: "giftCard:consent",
          onLabelClick: () => {
            FI(!XI)
          },
          children: (0, yI.jsx)(eI.c, {
            checked: XI,
            setChecked: FI,
            ariaLabel: II("giftCard:consent")
          })
        }, hI), JI && xI && KI && (0, yI.jsx)("p", {
          className: "GiftCardConsentNeeded SmallTextBold",
          role: "alert",
          children: II("giftCard:consentNeeded")
        }, `reminder${hI}`), (0, yI.jsx)(DI.d, {
          notice: EI,
          className: "SmallTextBold"
        }), (0, yI.jsx)("div", {
          className: "PremiumCurrencyBundleGrid",
          style: xJ(iI.length),
          children: iI.map((JI => {
            var iI, pI;
            const rI = JI.definition.gems.toLocaleString(),
              EI = JI.package;
            return (0, yI.jsx)(PI.e, {
              bundle: {
                tier: JI.tier,
                amount: JI.definition.gems
              },
              bonusPercent: JI.bonusPercent,
              artUrl: (0, tI.e)(JI.definition.gems),
              className: "GiftCardTile",
              children: (0, yI.jsx)("div", {
                className: "PremiumCurrencyBundleBuyArea",
                onClick: null === EI || qI ? void 0 : CI,
                children: (0, yI.jsx)(LI.p, {
                  className: "PremiumCurrencyBundleBuy",
                  disabled: null === EI || !qI,
                  loading: mI,
                  ariaLabel: II("giftCard:buyLabel", {
                    amount: rI,
                    price: null !== (iI = JI.price) && void 0 !== iI ? iI : "\u2026"
                  }),
                  onClick: () => {
                    null !== EI && MI(EI, xI && XI)
                  },
                  children: null !== (pI = JI.price) && void 0 !== pI ? pI : (0, yI.jsx)("span", {
                    className: "PremiumCurrencyBundlePricePending"
                  })
                })
              })
            }, JI.definition.sku)
          }))
        })]
      })
    }
    var eJ = iI(4308);
    const PJ = ["giftCard:what1", "giftCard:what2", "giftCard:what3"],
      DJ = ["giftCard:redeemStep1", "giftCard:redeemStep2", "giftCard:redeemStep3"],
      LJ = ["giftCard:terms1", "giftCard:terms2", "giftCard:terms3", "giftCard:terms4", "giftCard:terms5", "giftCard:terms6", "giftCard:terms7"];

    function XJ() {
      const {
        t: II
      } = (0, rI.D)();
      return (0, eJ.m)() ? (0, yI.jsxs)(mI.c, {
        children: [(0, yI.jsxs)("main", {
          className: "GiftCardPageBody",
          children: [(0, yI.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, yI.jsx)("h1", {
              className: "FullyFancyText",
              children: II("giftCard:heading")
            }), (0, yI.jsx)("p", {
              className: "SmallTextBold",
              children: II("giftCard:subline")
            })]
          }), (0, yI.jsx)(kJ, {}), (0, yI.jsxs)("div", {
            className: "GiftCardPageColumns",
            children: [(0, yI.jsxs)("section", {
              children: [(0, yI.jsx)(wI.d, {
                title: II("giftCard:whatTitle")
              }), (0, yI.jsx)("p", {
                className: "GiftCardPageLead",
                children: II("giftCard:whatLead")
              }), (0, yI.jsx)("ul", {
                children: PJ.map((JI => (0, yI.jsx)("li", {
                  children: II(JI)
                }, JI)))
              })]
            }), (0, yI.jsxs)("section", {
              children: [(0, yI.jsx)(wI.d, {
                title: II("giftCard:redeemTitle")
              }), (0, yI.jsx)("ol", {
                children: DJ.map((JI => (0, yI.jsx)("li", {
                  children: II(JI)
                }, JI)))
              }), (0, yI.jsx)(gI.LinkPreserveSearch, {
                className: "GiftCardPageRedeemLink",
                to: pI.g,
                children: II("giftCardRedeem:pageLink")
              })]
            })]
          }), (0, yI.jsxs)("section", {
            children: [(0, yI.jsx)(wI.d, {
              title: II("giftCard:missingCodeTitle")
            }), (0, yI.jsx)("p", {
              className: "GiftCardPageMissingCode",
              children: II("giftCard:missingCodeText")
            })]
          }), (0, yI.jsxs)(MI.d, {
            as: "aside",
            level: 2,
            surface: "panel",
            className: "GiftCardPageScam",
            children: [(0, yI.jsx)("h2", {
              children: II("giftCard:scamTitle")
            }), (0, yI.jsx)("p", {
              children: II("giftCard:scamText")
            })]
          }), (0, yI.jsxs)("section", {
            className: "GiftCardPageTerms",
            children: [(0, yI.jsx)("h2", {
              children: II("giftCard:termsTitle")
            }), (0, yI.jsx)("ul", {
              children: LJ.map((JI => (0, yI.jsx)("li", {
                children: II(JI)
              }, JI)))
            }), (0, yI.jsxs)("nav", {
              className: "GiftCardPageLegalLinks",
              children: [(0, yI.jsx)(gI.LinkPreserveSearch, {
                to: "/terms-of-service",
                children: II("homePage:termsOfService")
              }), (0, yI.jsx)(gI.LinkPreserveSearch, {
                to: "/privacy-policy",
                children: II("homePage:privacyPolicy")
              })]
            })]
          })]
        }), (0, yI.jsx)(EI.b, {})]
      }) : (0, yI.jsx)(mI.c, {
        children: (0, yI.jsx)("main", {
          className: "GiftCardPageBody",
          children: (0, yI.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, yI.jsx)("h1", {
              className: "FullyFancyText",
              children: II("giftCard:heading")
            }), (0, yI.jsx)("p", {
              className: "SmallTextBold",
              children: II("giftCard:notSoldHere")
            })]
          })
        })
      })
    }
  },
  39225: (II, JI, iI) => {
    iI.d(JI, {
      e: () => MI,
      i: () => uI
    });
    const pI = iI.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      rI = iI.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      mI = iI.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      EI = iI.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      gI = iI.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      wI = new Map([
        [2100, pI],
        [5250, mI],
        [11e3, EI],
        [22e3, gI]
      ]);

    function MI(II) {
      return wI.get(II)
    }
    const uI = rI
  },
  38771: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      d: () => rI,
      g: () => gI
    });
    var pI = iI(38764);

    function rI(II) {
      return new Date(II).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function mI(II) {
      const JI = new Date(II);
      return JI.toDateString() === (new Date).toDateString() ? JI.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : rI(II)
    }

    function EI(II, JI) {
      switch (JI.reason) {
        case "notYetRedeemable":
          return II("giftCardRedeem:notYetRedeemable", {
            time: rI(JI.redeemableAt)
          });
        case "verifyHuman":
          return II("accountRecovery:verifyHuman");
        case "tooFast":
          return II(pI.i);
        case "rateLimited":
        case "dailyLimit":
          return II(`giftCardRedeem:${JI.reason}`, {
            time: mI(JI.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return II(`giftCardRedeem:${JI.reason}`)
      }
    }

    function gI(II) {
      return "invalid" === II.reason || "notYetRedeemable" === II.reason
    }
  },
  39217: (II, JI, iI) => {
    iI.d(JI, {
      d: () => rI
    });
    var pI = iI(1453);

    function rI(II) {
      let {
        title: JI
      } = II;
      return (0, pI.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, pI.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: JI
        })
      })
    }
  },
  38817: (II, JI, iI) => {
    iI.d(JI, {
      d: () => wI
    });
    var pI = iI(5483),
      rI = iI(1566),
      mI = iI(5520),
      EI = iI(2008),
      gI = iI(1453);

    function wI(II) {
      let {
        text: JI,
        shareLabel: iI
      } = II;
      const {
        t: wI
      } = (0, rI.D)(), [MI, uI] = (0, mI.g)(), xI = void 0 !== iI && (0, mI.b)();
      return (0, gI.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, gI.jsx)("div", {
          className: "CopyTextRowText",
          children: JI
        }), (0, gI.jsx)(EI.g, {
          className: "CopyTextRowButton",
          onClick: () => {
            xI ? (0, mI.f)(JI, {
              useShareSheet: !0,
              onOutcome: II => {
                "copied" === II && uI()
              }
            }) : ((0, pI.f)(JI).catch((II => {
              console.error("Failed to copy text:", II)
            })), uI())
          },
          disabled: MI,
          children: MI ? wI("general:copied") : xI ? iI : wI("general:copy")
        })]
      })
    }
  },
  39411: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI
    });
    var pI = iI(66);

    function rI(II, JI) {
      (0, pI.useLayoutEffect)((() => {
        if (!JI) return;
        const iI = document.documentElement.classList;
        return iI.add(II), () => {
          iI.remove(II)
        }
      }), [II, JI])
    }
  },
  38764: (II, JI, iI) => {
    iI.d(JI, {
      b: () => rI,
      e: () => pI,
      i: () => mI,
      j: () => gI,
      k: () => EI
    });
    const pI = "/index/gift-cards/redeem",
      rI = "/index/gift-cards/purchased",
      mI = "giftCardRedeem:tooFast";

    function EI(II) {
      return "notRequired" !== (null === II || void 0 === II ? void 0 : II.cancellationWaiver)
    }
    const gI = {
      cancellationWaiver: "1"
    }
  },
  38774: (II, JI, iI) => {
    iI.d(JI, {
      d: () => rI,
      h: () => gI,
      l: () => EI
    });
    const pI = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      rI = 16,
      mI = 4;

    function EI(II) {
      const JI = II.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (JI.length !== rI) return null;
      for (const iI of JI)
        if (!pI.includes(iI)) return null;
      return JI
    }

    function gI(II) {
      const JI = [];
      for (let iI = 0; iI < II.length; iI += mI) JI.push(II.slice(iI, iI + mI));
      return JI.join("-")
    }
  },
  7998: () => {},
  42815: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);