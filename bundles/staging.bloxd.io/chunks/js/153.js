export const id = 153;
export const ids = [153];
export const modules = {
  7931: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ew,
      g: () => tw,
      i: () => Qw
    });
    var Fw = Uw(1597),
      Dw = (Uw(7935), Uw(1527)),
      uw = Uw(1390),
      jw = Uw.n(uw),
      pw = Uw(1825),
      ow = (Uw(76), Uw(6783)),
      Lw = Uw(1853),
      Kw = Uw(1428);

    function tw(ww) {
      let {
        children: Pw,
        label: Uw,
        className: uw,
        circleInfoText: ow,
        disabled: tw,
        onLabelClick: ew
      } = ww;
      const {
        t: Qw
      } = (0, Dw.F)(), hw = (0, Kw.jsxs)(Fw.d, {
        level: 2,
        surface: "panel",
        className: jw()("Label", {
          ClickableLabel: void 0 !== ew
        }),
        onClick: ew,
        children: [Qw(Uw), ow && (0, Kw.jsx)(Lw.b, {
          name: "circle-info"
        })]
      });
      return (0, Kw.jsxs)("div", {
        className: jw()("LabeledInput", {
          [uw]: uw,
          DisabledLabelInput: tw
        }),
        children: [ow && (0, Kw.jsx)(pw.f, {
          tooltipInner: (0, Kw.jsx)("div", {
            className: "LabeledInputTooltip",
            children: Qw(ow)
          }),
          children: hw
        }), !ow && hw, Pw]
      })
    }

    function ew(ww) {
      let {
        checked: Pw,
        setChecked: Uw,
        disabled: Dw = !1,
        ariaLabel: uw
      } = ww;
      return (0, Kw.jsx)(Fw.d, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": Dw || void 0,
        onClick: ww => {
          Dw || Uw(!Pw)
        },
        children: (0, Kw.jsx)(ow.b, {
          checked: Pw,
          onChange: ww => {
            Uw(ww.target.checked)
          },
          disabled: Dw,
          ariaLabel: uw
        })
      })
    }

    function Qw(ww) {
      let {
        checked: Pw,
        setChecked: Uw,
        disabled: Fw
      } = ww;
      return (0, Kw.jsx)("div", {
        className: jw()("SwitchContainer", {
          SwitchContainerDisabled: Fw
        }),
        onClick: () => {
          Fw || Uw(!Pw)
        },
        children: (0, Kw.jsx)(ow.b, {
          checked: Pw,
          onChange: ww => {
            Uw(ww.target.checked)
          },
          disabled: !!Fw
        })
      })
    }
  },
  42365: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => WP
    });
    Uw(42367);
    var Fw = Uw(2122),
      Dw = Uw(1527),
      uw = Uw(7301),
      jw = Uw(6053),
      pw = Uw(2014),
      ow = Uw(38852),
      Lw = Uw(1597),
      Kw = (Uw(5039), Uw(76)),
      tw = Uw(1390),
      ew = Uw.n(tw),
      Qw = Uw(7931),
      hw = Uw(5053),
      Ew = Uw(5064),
      Zw = Uw(1943),
      gw = Uw(38411),
      Ww = Uw(38441),
      nw = Uw(97),
      sw = Uw(5241),
      aw = Uw(2289),
      Aw = Uw(39018),
      lw = Uw(1428);
    const dw = 40,
      Hw = 200,
      qw = "GiftCardPrinting";

    function Mw(ww) {
      let {
        card: Pw,
        to: Uw,
        from: Fw,
        message: uw
      } = ww;
      const {
        t: jw
      } = (0, Dw.F)();
      return (0, lw.jsxs)("div", {
        className: "GiftCardPrintCard",
        children: [(0, lw.jsx)("div", {
          className: "GiftCardPrintCardBrand",
          children: "bloxd.io"
        }), "" !== Uw && (0, lw.jsx)("div", {
          children: jw("giftCard:printCardTo", {
            name: Uw
          })
        }), (0, lw.jsx)("div", {
          className: "GiftCardPrintCardGems",
          children: jw("giftCard:codeGems", {
            gems: Pw.gems.toLocaleString()
          })
        }), "" !== uw && (0, lw.jsx)("p", {
          className: "GiftCardPrintCardMessage",
          children: uw
        }), "" !== Fw && (0, lw.jsx)("div", {
          children: jw("giftCard:printCardFrom", {
            name: Fw
          })
        }), (0, lw.jsx)("div", {
          className: "GiftCardPrintCardCode",
          children: (0, gw.g)(Pw.code)
        }), (0, lw.jsx)("div", {
          className: "GiftCardPrintCardRedeem",
          children: jw("giftCard:printCardRedeem")
        })]
      })
    }

    function mw(ww) {
      var Pw;
      let {
        cards: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Dw.F)(), [uw, jw] = (0, Kw.useState)(Uw[0].code), [pw, ow] = (0, Kw.useState)(""), [Lw, tw] = (0, Kw.useState)(""), [ew, Qw] = (0, Kw.useState)(""), hw = null !== (Pw = Uw.find((ww => ww.code === uw))) && void 0 !== Pw ? Pw : Uw[0];
      (0, Aw.d)(qw, !0);
      const Ew = ww => `${Fw("giftCard:codeGems",{gems:ww.gems.toLocaleString()})} \xb7 ${(0,gw.g)(ww.code)}`,
        Ww = {
          card: hw,
          to: pw,
          from: Lw,
          message: ew
        };
      return (0, lw.jsxs)("div", {
        className: "GiftCardPrint",
        children: [(0, lw.jsx)("h2", {
          children: Fw("giftCard:printTitle")
        }), (0, lw.jsxs)("div", {
          className: "GiftCardPrintFields",
          children: [Uw.length > 1 && (0, lw.jsx)(sw.b, {
            options: Uw.map((ww => ({
              value: ww.code,
              label: Ew(ww)
            }))),
            value: hw.code,
            onChange: ww => {
              jw(ww.value)
            },
            keyboard: !0,
            ariaLabel: `${Fw("giftCard:printPick")}: ${Ew(hw)}`
          }), (0, lw.jsx)(aw.e, {
            placeholderText: Fw("giftCard:printTo"),
            ariaLabel: Fw("giftCard:printTo"),
            maxLength: dw,
            onValueChange: ow
          }), (0, lw.jsx)(aw.e, {
            placeholderText: Fw("giftCard:printFrom"),
            ariaLabel: Fw("giftCard:printFrom"),
            maxLength: dw,
            onValueChange: tw
          }), (0, lw.jsx)(aw.e, {
            placeholderText: Fw("giftCard:printMessage"),
            ariaLabel: Fw("giftCard:printMessage"),
            maxLength: Hw,
            useTextarea: !0,
            onValueChange: Qw
          })]
        }), (0, lw.jsx)(Mw, {
          ...Ww
        }), (0, nw.createPortal)((0, lw.jsx)("div", {
          className: "GiftCardPrintRoot",
          children: (0, lw.jsx)(Mw, {
            ...Ww
          })
        }), document.body), (0, lw.jsx)(Zw.n, {
          onClick: () => {
            window.print()
          },
          children: Fw("giftCard:print")
        })]
      })
    }
    var fw = Uw(38409),
      Bw = Uw(38402),
      zw = Uw(1538),
      Yw = Uw(1462);
    const Sw = {
        redeemed: "giftCard:statusRedeemed",
        voided: "giftCard:statusVoided"
      },
      iw = [3e3, 6e3, 12e3, 24e3];

    function kw(ww, Pw) {
      const Uw = Pw.filter((Pw => void 0 !== Pw.intentId && ww.includes(Pw.intentId))),
        Fw = new Set(Uw.map((ww => ww.intentId)));
      return {
        bought: Uw,
        unlisted: ww.filter((ww => !Fw.has(ww)))
      }
    }

    function xw(ww) {
      let {
        card: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Dw.F)(), Fw = Pw.gems.toLocaleString();
      return (0, lw.jsxs)("li", {
        className: "GiftCardCode",
        children: [(0, lw.jsx)("span", {
          className: "SmallTextBold",
          children: Uw("giftCard:codeGems", {
            gems: Fw
          })
        }), "active" === Pw.status ? (0, lw.jsx)(Ww.b, {
          text: (0, gw.g)(Pw.code)
        }) : (0, lw.jsx)("span", {
          className: "GiftCardCodeStatus",
          children: Uw(Sw[Pw.status])
        }), "active" === Pw.status && Pw.redeemableAt > Date.now() && (0, lw.jsx)("span", {
          className: "GiftCardCodeWait",
          children: Uw("giftCard:redeemableFrom", {
            time: (0, fw.h)(Pw.redeemableAt)
          })
        })]
      })
    }

    function Gw(ww) {
      let {
        intentIds: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Dw.F)(), [Fw, uw] = (0, Kw.useState)(null), [jw, pw] = (0, Kw.useState)(!1), [ow, Lw] = (0, Kw.useState)(!0), [tw, ew] = (0, Kw.useState)(0), [Qw, hw] = (0, Kw.useState)(Pw);
      Qw !== Pw && (hw(Pw), ew(0)), (0, Kw.useEffect)((() => {
        let ww, Uw = !1;
        Lw(!0);
        const Fw = Pw => {
          Lw(!1);
          const Uw = iw[tw];
          Pw || void 0 === Uw || (ww = setTimeout((() => {
            ew(tw + 1)
          }), Uw))
        };
        return async function() {
          return (await (0, Yw.postJsonWithMetricsCookiesAndJsonResponse)(`${zw.clientSideServerUrls.indexUrl}${Bw.b}`, {}, {
            retries: 1
          })).cards
        }().then((ww => {
          Uw || (uw(ww), pw(!1), Fw(0 === kw(Pw, ww).unlisted.length))
        }), (ww => {
          console.warn("Gift cards: loading the codes bought failed:", ww), Uw || (pw(!0), Fw(!1))
        })), () => {
          Uw = !0, clearTimeout(ww)
        }
      }), [tw, Pw]);
      const {
        bought: gw,
        unlisted: nw
      } = kw(Pw, null !== Fw && void 0 !== Fw ? Fw : []), sw = gw.filter((ww => "active" === ww.status)).sort(((ww, Pw) => Pw.purchasedAt - ww.purchasedAt)), aw = (jw ? Pw : null === Fw ? [] : nw).at(-1);
      return (0, lw.jsxs)("section", {
        className: "GiftCardCodes",
        children: [(0, lw.jsx)("h2", {
          children: Uw("giftCard:codesTitle")
        }), sw.length > 0 && (0, lw.jsx)("p", {
          className: "GiftCardCodesLead",
          children: Uw("giftCard:codesLead")
        }), void 0 !== aw && (0, lw.jsxs)(lw.Fragment, {
          children: [(0, lw.jsx)(Ew.d, {
            notice: {
              kind: "info",
              key: "giftCard:codeOnItsWay"
            },
            className: "SmallTextBold"
          }), (0, lw.jsxs)("div", {
            className: "GiftCardCodesReference",
            children: [(0, lw.jsx)("span", {
              className: "SmallTextBold",
              children: Uw("giftCard:orderReference")
            }), (0, lw.jsx)(Ww.b, {
              text: aw
            })]
          }), (0, lw.jsx)(Zw.g, {
            loading: ow,
            onClick: () => {
              ew(tw + 1)
            },
            children: Uw("giftCard:checkAgain")
          })]
        }), gw.length > 0 && (0, lw.jsx)("ul", {
          className: "GiftCardCodeList",
          children: gw.map((ww => (0, lw.jsx)(xw, {
            card: ww
          }, ww.code)))
        }), sw.length > 0 && (0, lw.jsx)(mw, {
          cards: sw
        })]
      })
    }
    var vw = Uw(38857),
      Cw = Uw(2113),
      yw = Uw(3256),
      Rw = Uw(4746),
      Ow = Uw(4753),
      Tw = Uw(5037);
    const Jw = new Intl.NumberFormat(void 0, {
        style: "currency",
        currency: "USD"
      }),
      Vw = 15e3,
      rw = new Map(Cw.b.map((ww => {
        const Pw = yw.o.findIndex((Pw => {
          let {
            usdPrice: Uw,
            amount: Fw
          } = Pw;
          return Uw === ww.usdPrice && Fw === ww.gems
        }));
        return -1 === Pw && console.error(`Gift card ${ww.sku} matches no Store bundle, so draws the smallest's tile`), [ww.sku, Math.max(0, Pw)]
      })));
    let Iw = null;

    function Xw() {
      return Iw ??= async function() {
        var ww;
        await Yw.userContextManager.getCurrentUserContext().catch((() => {}));
        const {
          offering: Pw
        } = await (0, Ow.getBillingClient)().getOfferings(Cw.c);
        return {
          packages: new Map((null !== (ww = null === Pw || void 0 === Pw ? void 0 : Pw.packages) && void 0 !== ww ? ww : []).filter(Rw.isPricedPackage).map((ww => [ww.productId, ww]))),
          waiverRequired: (0, Bw.j)(null === Pw || void 0 === Pw ? void 0 : Pw.hostDetails)
        }
      }().catch((ww => {
        throw Iw = null, ww
      })), Iw
    }

    function Nw(ww, Pw, Uw) {
      var Fw;
      return {
        definition: ww,
        tier: null !== (Fw = rw.get(ww.sku)) && void 0 !== Fw ? Fw : 0,
        bonusPercent: (0, yw.j)(ww.usdPrice, ww.gems),
        package: Pw,
        price: Uw
      }
    }
    var bw = Uw(4733),
      wP = Uw(472);
    const PP = {
      day: wP.f,
      week: 7 * wP.f
    };
    wP.h;

    function UP(ww, Pw) {
      const Uw = PP[ww];
      return (Math.floor(Pw / Uw) + 1) * Uw
    }
    var FP = Uw(4828),
      DP = Uw(4779),
      uP = Uw(4850),
      jP = Uw(25),
      pP = Uw(1577);
    const oP = 6e5;
    let LP = !1;

    function KP(ww) {
      return {
        kind: "info",
        key: "giftCard:paymentUnconfirmed",
        values: {
          reference: ww
        }
      }
    }

    function tP() {
      const ww = (0, uP.c)(),
        [Pw, Uw] = (0, Kw.useState)(null),
        [Fw, Dw] = (0, Kw.useState)([]),
        [uw, jw] = (0, Kw.useState)((() => LP)),
        [pw] = (0, Kw.useState)((() => new FP.e(Ow.getBillingClient, Ow.addPurchaseRecordOrTimerListener))),
        ow = (0, Kw.useRef)(new Set),
        Lw = (0, Kw.useRef)(!1);

      function tw(ww) {
        Dw((Pw => Pw.includes(ww) ? Pw : [...Pw, ww]))
      }(0, Kw.useEffect)((() => {
        Lw.current = !0;
        const ww = pw.listen(),
          Pw = ow.current;
        return () => {
          Lw.current = !1, ww();
          for (const ww of Pw) clearTimeout(ww);
          Pw.clear()
        }
      }), [pw]);
      const ew = void 0 !== (null === Pw || void 0 === Pw ? void 0 : Pw.pendingIntentId);
      return {
        buyHeld: ww || ew,
        notice: Pw,
        boughtIntentIds: Fw,
        waiverRefused: uw,
        buy: async function(ww, Pw) {
          Uw(null), jP.l.Kt("purchaseStarted", {
            product: ww.productId
          });
          const Fw = await async function(ww, Pw, Uw, Fw) {
            try {
              const {
                intentId: Dw
              } = await ww.purchasePackage(Pw, {
                hostInput: {
                  source: "giftCardPage",
                  ...Uw ? Bw.i : {}
                },
                language: pP.i.get().getCurrentLanguageCode(),
                onConfirmingPayment: Fw
              });
              return {
                kind: "completed",
                intentId: Dw
              }
            } catch (Dw) {
              return (0, DP.j)(Dw)
            }
          }((0, Ow.getBillingClient)(), ww, Pw, (() => {
            Uw(DP.f)
          }));
          switch (jP.l.Kt("purchaseEnded", {
              outcome: Fw.kind
            }), Uw((0, DP.m)(Fw, {
              awaitingApproval: "giftCard:purchasePending",
              processing: "giftCard:purchasePending",
              alreadyOwned: {
                kind: "error",
                key: DP.e
              }
            })), Fw.kind) {
            case "completed":
              tw(Fw.intentId);
              break;
            case "loginRequired":
              Uw({
                kind: "error",
                key: "giftCard:loginRequired"
              });
              break;
            case "pending":
            case "blocked": {
              const {
                intentId: ww
              } = Fw, Pw = "pending" === Fw.kind;
              if (pw.follow(ww, (() => {
                  Uw((0, DP.o)(ww, null)), tw(ww)
                }), (() => {
                  Pw && Uw((0, DP.o)(ww, KP(ww)))
                })), Pw && Lw.current) {
                const Pw = setTimeout((() => {
                  ow.current.delete(Pw), Uw((0, DP.o)(ww, KP(ww)))
                }), oP);
                ow.current.add(Pw)
              }
              break
            }
            case "failed": {
              Fw.errorKey === bw.f.giftCardWaiverRequired && (LP = !0, jw(!0));
              const ww = function(ww) {
                const Pw = (0, bw.b)(ww);
                if (void 0 === Pw) return null;
                const {
                  window: Uw,
                  openCheckouts: Fw
                } = Pw;
                return Fw ? {
                  kind: "error",
                  key: "giftCard:capOpenCheckouts"
                } : {
                  kind: "error",
                  key: "giftCard:capReached",
                  values: {
                    time: (0, fw.h)(UP(Uw, Date.now()))
                  }
                }
              }(Fw.errorKey);
              null !== ww && Uw(ww);
              break
            }
          }
        }
      }
    }

    function eP(ww) {
      const Pw = Math.max(1, ww);
      return {
        "--gift-card-columns": Pw,
        "--gift-card-phone-columns": 4 === Pw ? 2 : Pw
      }
    }

    function QP() {
      const {
        t: ww
      } = (0, Dw.F)(), {
        onSale: Pw,
        cards: Uw,
        waiverRequired: Fw
      } = function() {
        var ww, Pw;
        const [Uw, Fw] = (0, Kw.useState)(null), [Dw, uw] = (0, Kw.useState)(!0), [jw, pw] = (0, Kw.useState)(0);
        (0, Kw.useEffect)((() => {
          let ww, Pw = !1;
          return Xw().then((ww => {
            Pw || (Fw(ww), uw(!1))
          }), (Uw => {
            console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", Uw), Pw || (uw(!1), ww = setTimeout((() => {
              pw((ww => ww + 1))
            }), Vw))
          })), () => {
            Pw = !0, clearTimeout(ww)
          }
        }), [jw]);
        const ow = null !== (ww = null === Uw || void 0 === Uw ? void 0 : Uw.packages) && void 0 !== ww ? ww : null,
          Lw = null !== ow && ow.size > 0;
        let tw;
        return tw = Lw ? Cw.b.flatMap((ww => {
          const Pw = ow.get(ww.sku);
          return Pw ? [Nw(ww, Pw, (0, Tw.f)(Pw))] : []
        })) : Cw.b.map((ww => Nw(ww, null, Dw ? null : Jw.format(ww.usdPrice)))), {
          onSale: Lw,
          cards: tw,
          waiverRequired: null === (Pw = null === Uw || void 0 === Uw ? void 0 : Uw.waiverRequired) || void 0 === Pw || Pw
        }
      }(), {
        buyHeld: uw,
        notice: jw,
        boughtIntentIds: pw,
        waiverRefused: ow,
        buy: Lw
      } = tP(), tw = Fw || ow, [gw, Ww] = (0, Kw.useState)(!1), nw = !tw || gw, [sw, aw] = (0, Kw.useState)(0), [Aw, dw] = (0, Kw.useState)(!1), Hw = (0, Kw.useRef)(null);
      if (pw.length > 0) return (0, lw.jsx)(Gw, {
        intentIds: pw
      });
      const qw = () => {
          var ww, Pw;
          null === (ww = Hw.current) || void 0 === ww || null === (Pw = ww.querySelector(".GiftCardConsent")) || void 0 === Pw || Pw.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }), aw((ww => ww + 1)), dw(!0)
        },
        Mw = ww => {
          Ww(ww), dw(!1)
        };
      return (0, lw.jsxs)("div", {
        className: "PremiumCurrencyBundles GiftCardPicker",
        ref: Hw,
        children: [!Pw && (0, lw.jsx)("p", {
          className: "GiftCardComingSoon SmallTextBold",
          children: ww("giftCard:comingSoon")
        }), Pw && tw && (0, lw.jsx)(Qw.g, {
          className: ew()("GiftCardConsent", {
            GiftCardConsentReminded: Aw
          }),
          label: "giftCard:consent",
          onLabelClick: () => {
            Mw(!gw)
          },
          children: (0, lw.jsx)(Qw.e, {
            checked: gw,
            setChecked: Mw,
            ariaLabel: ww("giftCard:consent")
          })
        }, sw), Pw && tw && Aw && (0, lw.jsx)("p", {
          className: "GiftCardConsentNeeded SmallTextBold",
          role: "alert",
          children: ww("giftCard:consentNeeded")
        }, `reminder${sw}`), (0, lw.jsx)(Ew.d, {
          notice: jw,
          className: "SmallTextBold"
        }), (0, lw.jsx)("div", {
          className: "PremiumCurrencyBundleGrid",
          style: eP(Uw.length),
          children: Uw.map((Pw => {
            var Uw, Fw;
            const Dw = Pw.definition.gems.toLocaleString(),
              jw = Pw.package;
            return (0, lw.jsx)(hw.c, {
              bundle: {
                tier: Pw.tier,
                amount: Pw.definition.gems
              },
              bonusPercent: Pw.bonusPercent,
              artUrl: (0, vw.d)(Pw.definition.gems),
              className: "GiftCardTile",
              children: (0, lw.jsx)("div", {
                className: "PremiumCurrencyBundleBuyArea",
                onClick: null === jw || nw ? void 0 : qw,
                children: (0, lw.jsx)(Zw.n, {
                  className: "PremiumCurrencyBundleBuy",
                  disabled: null === jw || !nw,
                  loading: uw,
                  ariaLabel: ww("giftCard:buyLabel", {
                    amount: Dw,
                    price: null !== (Uw = Pw.price) && void 0 !== Uw ? Uw : "\u2026"
                  }),
                  onClick: () => {
                    null !== jw && Lw(jw, tw && gw)
                  },
                  children: null !== (Fw = Pw.price) && void 0 !== Fw ? Fw : (0, lw.jsx)("span", {
                    className: "PremiumCurrencyBundlePricePending"
                  })
                })
              })
            }, Pw.definition.sku)
          }))
        })]
      })
    }
    var hP = Uw(4271);
    const EP = ["giftCard:what1", "giftCard:what2", "giftCard:what3"],
      ZP = ["giftCard:redeemStep1", "giftCard:redeemStep2", "giftCard:redeemStep3"],
      gP = ["giftCard:terms1", "giftCard:terms2", "giftCard:terms3", "giftCard:terms4", "giftCard:terms5", "giftCard:terms6", "giftCard:terms7"];

    function WP() {
      const {
        t: ww
      } = (0, Dw.F)();
      return (0, hP.q)() ? (0, lw.jsxs)(uw.c, {
        children: [(0, lw.jsxs)("main", {
          className: "GiftCardPageBody",
          children: [(0, lw.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, lw.jsx)("h1", {
              className: "FullyFancyText",
              children: ww("giftCard:heading")
            }), (0, lw.jsx)("p", {
              className: "SmallTextBold",
              children: ww("giftCard:subline")
            })]
          }), (0, lw.jsx)(QP, {}), (0, lw.jsxs)("div", {
            className: "GiftCardPageColumns",
            children: [(0, lw.jsxs)("section", {
              children: [(0, lw.jsx)(ow.b, {
                title: ww("giftCard:whatTitle")
              }), (0, lw.jsx)("p", {
                className: "GiftCardPageLead",
                children: ww("giftCard:whatLead")
              }), (0, lw.jsx)("ul", {
                children: EP.map((Pw => (0, lw.jsx)("li", {
                  children: ww(Pw)
                }, Pw)))
              })]
            }), (0, lw.jsxs)("section", {
              children: [(0, lw.jsx)(ow.b, {
                title: ww("giftCard:redeemTitle")
              }), (0, lw.jsx)("ol", {
                children: ZP.map((Pw => (0, lw.jsx)("li", {
                  children: ww(Pw)
                }, Pw)))
              }), (0, lw.jsx)(pw.LinkPreserveSearch, {
                className: "GiftCardPageRedeemLink",
                to: Fw.k,
                children: ww("giftCardRedeem:pageLink")
              })]
            })]
          }), (0, lw.jsxs)("section", {
            children: [(0, lw.jsx)(ow.b, {
              title: ww("giftCard:missingCodeTitle")
            }), (0, lw.jsx)("p", {
              className: "GiftCardPageMissingCode",
              children: ww("giftCard:missingCodeText")
            })]
          }), (0, lw.jsxs)(Lw.d, {
            as: "aside",
            level: 2,
            surface: "panel",
            className: "GiftCardPageScam",
            children: [(0, lw.jsx)("h2", {
              children: ww("giftCard:scamTitle")
            }), (0, lw.jsx)("p", {
              children: ww("giftCard:scamText")
            })]
          }), (0, lw.jsxs)("section", {
            className: "GiftCardPageTerms",
            children: [(0, lw.jsx)("h2", {
              children: ww("giftCard:termsTitle")
            }), (0, lw.jsx)("ul", {
              children: gP.map((Pw => (0, lw.jsx)("li", {
                children: ww(Pw)
              }, Pw)))
            }), (0, lw.jsxs)("nav", {
              className: "GiftCardPageLegalLinks",
              children: [(0, lw.jsx)(pw.LinkPreserveSearch, {
                to: "/terms-of-service",
                children: ww("homePage:termsOfService")
              }), (0, lw.jsx)(pw.LinkPreserveSearch, {
                to: "/privacy-policy",
                children: ww("homePage:privacyPolicy")
              })]
            })]
          })]
        }), (0, lw.jsx)(jw.e, {})]
      }) : (0, lw.jsx)(uw.c, {
        children: (0, lw.jsx)("main", {
          className: "GiftCardPageBody",
          children: (0, lw.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, lw.jsx)("h1", {
              className: "FullyFancyText",
              children: ww("giftCard:heading")
            }), (0, lw.jsx)("p", {
              className: "SmallTextBold",
              children: ww("giftCard:notSoldHere")
            })]
          })
        })
      })
    }
  },
  38857: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Lw,
      e: () => Kw
    });
    const Fw = Uw.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      Dw = Uw.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      uw = Uw.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      jw = Uw.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      pw = Uw.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      ow = new Map([
        [2100, Fw],
        [5250, uw],
        [11e3, jw],
        [22e3, pw]
      ]);

    function Lw(ww) {
      return ow.get(ww)
    }
    const Kw = Dw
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
  38852: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Dw
    });
    var Fw = Uw(1428);

    function Dw(ww) {
      let {
        title: Pw
      } = ww;
      return (0, Fw.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, Fw.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: Pw
        })
      })
    }
  },
  38441: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => ow
    });
    var Fw = Uw(5363),
      Dw = Uw(1527),
      uw = Uw(5399),
      jw = Uw(1943),
      pw = Uw(1428);

    function ow(ww) {
      let {
        text: Pw,
        shareLabel: Uw
      } = ww;
      const {
        t: ow
      } = (0, Dw.F)(), [Lw, Kw] = (0, uw.h)(), tw = void 0 !== Uw && (0, uw.b)();
      return (0, pw.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, pw.jsx)("div", {
          className: "CopyTextRowText",
          children: Pw
        }), (0, pw.jsx)(jw.g, {
          className: "CopyTextRowButton",
          onClick: () => {
            tw ? (0, uw.e)(Pw, {
              useShareSheet: !0,
              onOutcome: ww => {
                "copied" === ww && Kw()
              }
            }) : ((0, Fw.g)(Pw).catch((ww => {
              console.error("Failed to copy text:", ww)
            })), Kw())
          },
          disabled: Lw,
          children: Lw ? ow("general:copied") : tw ? Uw : ow("general:copy")
        })]
      })
    }
  },
  39018: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw
    });
    var Fw = Uw(76);

    function Dw(ww, Pw) {
      (0, Fw.useLayoutEffect)((() => {
        if (!Pw) return;
        const Uw = document.documentElement.classList;
        return Uw.add(ww), () => {
          Uw.remove(ww)
        }
      }), [ww, Pw])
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
  },
  7935: () => {},
  42367: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);