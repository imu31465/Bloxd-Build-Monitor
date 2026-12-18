export const id = 293;
export const ids = [293];
export const modules = {
  42377: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => ZP
    });
    Ne(42381);
    var Me = Ne(2143),
      qe = Ne(1535),
      ye = Ne(7371),
      Ye = Ne(6189),
      te = Ne(2028),
      le = Ne(39005),
      se = Ne(1623),
      Qe = (Ne(5020), Ne(64)),
      xe = Ne(1373),
      Re = Ne.n(xe),
      Le = Ne(5032),
      me = Ne(5044),
      he = Ne(1974),
      ue = Ne(6840),
      He = Ne(1658),
      Xe = Ne(80),
      de = Ne(1838),
      Ve = Ne(1411);

    function Fe(ee) {
      let {
        close: Pe,
        children: Ne
      } = ee;
      return (0, Xe.createPortal)((0, Ve.jsx)(de.d, {
        close: Pe,
        body: Ne
      }), document.body)
    }

    function Se(ee) {
      let {
        title: Pe,
        close: Ne,
        onContinue: Me
      } = ee;
      const {
        t: ye
      } = (0, qe.D)(), [Ye, te] = (0, Qe.useState)(!1);
      return (0, Ve.jsx)(Fe, {
        close: Ne,
        children: (0, Ve.jsxs)("div", {
          className: "GiftCardCheckoutStep",
          children: [(0, Ve.jsx)(He.b, {
            children: Pe
          }), (0, Ve.jsxs)("label", {
            className: "GiftCardConsent",
            children: [(0, Ve.jsx)(ue.e, {
              checked: Ye,
              onChange: ee => {
                te(ee.target.checked)
              }
            }), ye("giftCard:consent")]
          }), (0, Ve.jsx)(he.m, {
            className: "GiftCardCheckoutContinue",
            disabled: !Ye,
            onClick: Me,
            children: ye("giftCard:continueToCheckout")
          })]
        })
      })
    }
    var Ze = Ne(38772),
      je = Ne(38783),
      Ke = Ne(5255),
      ze = Ne(2327),
      We = Ne(39101);
    const ke = 40,
      De = 200,
      Je = "GiftCardPrinting";

    function ve(ee) {
      let {
        card: Pe,
        to: Ne,
        from: Me,
        message: ye
      } = ee;
      const {
        t: Ye
      } = (0, qe.D)();
      return (0, Ve.jsxs)("div", {
        className: "GiftCardPrintCard",
        children: [(0, Ve.jsx)("div", {
          className: "GiftCardPrintCardBrand",
          children: "bloxd.io"
        }), "" !== Ne && (0, Ve.jsx)("div", {
          children: Ye("giftCard:printCardTo", {
            name: Ne
          })
        }), (0, Ve.jsx)("div", {
          className: "GiftCardPrintCardGems",
          children: Ye("giftCard:codeGems", {
            gems: Pe.gems.toLocaleString()
          })
        }), "" !== ye && (0, Ve.jsx)("p", {
          className: "GiftCardPrintCardMessage",
          children: ye
        }), "" !== Me && (0, Ve.jsx)("div", {
          children: Ye("giftCard:printCardFrom", {
            name: Me
          })
        }), (0, Ve.jsx)("div", {
          className: "GiftCardPrintCardCode",
          children: (0, Ze.f)(Pe.code)
        }), (0, Ve.jsx)("div", {
          className: "GiftCardPrintCardRedeem",
          children: Ye("giftCard:printCardRedeem")
        })]
      })
    }

    function pe(ee) {
      var Pe;
      let {
        cards: Ne
      } = ee;
      const {
        t: Me
      } = (0, qe.D)(), [ye, Ye] = (0, Qe.useState)(Ne[0].code), [te, le] = (0, Qe.useState)(""), [se, xe] = (0, Qe.useState)(""), [Re, Le] = (0, Qe.useState)(""), me = null !== (Pe = Ne.find((ee => ee.code === ye))) && void 0 !== Pe ? Pe : Ne[0];
      (0, We.c)(Je, !0);
      const ue = ee => `${Me("giftCard:codeGems",{gems:ee.gems.toLocaleString()})} \xb7 ${(0,Ze.f)(ee.code)}`,
        He = {
          card: me,
          to: te,
          from: se,
          message: Re
        };
      return (0, Ve.jsxs)("div", {
        className: "GiftCardPrint",
        children: [(0, Ve.jsx)("h2", {
          children: Me("giftCard:printTitle")
        }), (0, Ve.jsxs)("div", {
          className: "GiftCardPrintFields",
          children: [Ne.length > 1 && (0, Ve.jsx)(Ke.d, {
            options: Ne.map((ee => ({
              value: ee.code,
              label: ue(ee)
            }))),
            value: me.code,
            onChange: ee => {
              Ye(ee.value)
            },
            keyboard: !0,
            ariaLabel: `${Me("giftCard:printPick")}: ${ue(me)}`
          }), (0, Ve.jsx)(ze.b, {
            placeholderText: Me("giftCard:printTo"),
            ariaLabel: Me("giftCard:printTo"),
            maxLength: ke,
            onValueChange: le
          }), (0, Ve.jsx)(ze.b, {
            placeholderText: Me("giftCard:printFrom"),
            ariaLabel: Me("giftCard:printFrom"),
            maxLength: ke,
            onValueChange: xe
          }), (0, Ve.jsx)(ze.b, {
            placeholderText: Me("giftCard:printMessage"),
            ariaLabel: Me("giftCard:printMessage"),
            maxLength: De,
            useTextarea: !0,
            onValueChange: Le
          })]
        }), (0, Ve.jsx)(ve, {
          ...He
        }), (0, Xe.createPortal)((0, Ve.jsx)("div", {
          className: "GiftCardPrintRoot",
          children: (0, Ve.jsx)(ve, {
            ...He
          })
        }), document.body), (0, Ve.jsx)(he.m, {
          onClick: () => {
            window.print()
          },
          children: Me("giftCard:print")
        })]
      })
    }
    var Ae = Ne(38770),
      ne = Ne(38763),
      Ue = Ne(1541),
      we = Ne(1464);
    const Ee = {
        redeemed: "giftCard:statusRedeemed",
        voided: "giftCard:statusVoided"
      },
      Te = [3e3, 6e3, 12e3, 24e3];

    function oe(ee, Pe) {
      const Ne = Pe.filter((Pe => void 0 !== Pe.intentId && ee.includes(Pe.intentId))),
        Me = new Set(Ne.map((ee => ee.intentId)));
      return {
        bought: Ne,
        unlisted: ee.filter((ee => !Me.has(ee)))
      }
    }

    function ge(ee) {
      let {
        card: Pe
      } = ee;
      const {
        t: Ne
      } = (0, qe.D)(), Me = Pe.gems.toLocaleString();
      return (0, Ve.jsxs)("li", {
        className: "GiftCardCode",
        children: [(0, Ve.jsx)("span", {
          className: "SmallTextBold",
          children: Ne("giftCard:codeGems", {
            gems: Me
          })
        }), "active" === Pe.status ? (0, Ve.jsx)(je.b, {
          text: (0, Ze.f)(Pe.code)
        }) : (0, Ve.jsx)("span", {
          className: "GiftCardCodeStatus",
          children: Ne(Ee[Pe.status])
        }), "active" === Pe.status && Pe.redeemableAt > Date.now() && (0, Ve.jsx)("span", {
          className: "GiftCardCodeWait",
          children: Ne("giftCard:redeemableFrom", {
            time: (0, Ae.c)(Pe.redeemableAt)
          })
        })]
      })
    }

    function Ge(ee) {
      let {
        intentIds: Pe
      } = ee;
      const {
        t: Ne
      } = (0, qe.D)(), [Me, ye] = (0, Qe.useState)(null), [Ye, te] = (0, Qe.useState)(!1), [le, se] = (0, Qe.useState)(!0), [xe, Re] = (0, Qe.useState)(0), [Le, ue] = (0, Qe.useState)(Pe);
      Le !== Pe && (ue(Pe), Re(0)), (0, Qe.useEffect)((() => {
        let ee, Ne = !1;
        se(!0);
        const Me = Pe => {
          se(!1);
          const Ne = Te[xe];
          Pe || void 0 === Ne || (ee = setTimeout((() => {
            Re(xe + 1)
          }), Ne))
        };
        return async function() {
          return (await (0, we.postJsonWithMetricsCookiesAndJsonResponse)(`${Ue.clientSideServerUrls.indexUrl}${ne.b}`, {}, {
            retries: 1
          })).cards
        }().then((ee => {
          Ne || (ye(ee), te(!1), Me(0 === oe(Pe, ee).unlisted.length))
        }), (ee => {
          console.warn("Gift cards: loading the codes bought failed:", ee), Ne || (te(!0), Me(!1))
        })), () => {
          Ne = !0, clearTimeout(ee)
        }
      }), [xe, Pe]);
      const {
        bought: He,
        unlisted: Xe
      } = oe(Pe, null !== Me && void 0 !== Me ? Me : []), de = He.filter((ee => "active" === ee.status)).sort(((ee, Pe) => Pe.purchasedAt - ee.purchasedAt)), Fe = (Ye ? Pe : null === Me ? [] : Xe).at(-1);
      return (0, Ve.jsxs)("section", {
        className: "GiftCardCodes",
        children: [(0, Ve.jsx)("h2", {
          children: Ne("giftCard:codesTitle")
        }), de.length > 0 && (0, Ve.jsx)("p", {
          className: "GiftCardCodesLead",
          children: Ne("giftCard:codesLead")
        }), void 0 !== Fe && (0, Ve.jsxs)(Ve.Fragment, {
          children: [(0, Ve.jsx)(me.c, {
            notice: {
              kind: "info",
              key: "giftCard:codeOnItsWay"
            },
            className: "SmallTextBold"
          }), (0, Ve.jsxs)("div", {
            className: "GiftCardCodesReference",
            children: [(0, Ve.jsx)("span", {
              className: "SmallTextBold",
              children: Ne("giftCard:orderReference")
            }), (0, Ve.jsx)(je.b, {
              text: Fe
            })]
          }), (0, Ve.jsx)(he.e, {
            loading: le,
            onClick: () => {
              Re(xe + 1)
            },
            children: Ne("giftCard:checkAgain")
          })]
        }), He.length > 0 && (0, Ve.jsx)("ul", {
          className: "GiftCardCodeList",
          children: He.map((ee => (0, Ve.jsx)(ge, {
            card: ee
          }, ee.code)))
        }), de.length > 0 && (0, Ve.jsx)(pe, {
          cards: de
        })]
      })
    }
    var re = Ne(39007),
      Be = Ne(2139),
      Ce = Ne(3249),
      fe = Ne(4720),
      Ie = Ne(4724),
      ie = Ne(5013);
    const Oe = new Intl.NumberFormat(void 0, {
        style: "currency",
        currency: "USD"
      }),
      ce = 15e3,
      ae = new Map(Be.d.map((ee => {
        const Pe = Ce.l.findIndex((Pe => {
          let {
            usdPrice: Ne,
            amount: Me
          } = Pe;
          return Ne === ee.usdPrice && Me === ee.gems
        }));
        return -1 === Pe && console.error(`Gift card ${ee.sku} matches no Store bundle, so draws the smallest's tile`), [ee.sku, Math.max(0, Pe)]
      })));
    let be = null;

    function eP() {
      return be ??= async function() {
        var ee;
        await we.userContextManager.getCurrentUserContext().catch((() => {}));
        const {
          offering: Pe
        } = await (0, Ie.getBillingClient)().getOfferings(Be.e);
        return {
          packages: new Map((null !== (ee = null === Pe || void 0 === Pe ? void 0 : Pe.packages) && void 0 !== ee ? ee : []).filter(fe.g).map((ee => [ee.productId, ee]))),
          waiverRequired: (0, ne.k)(null === Pe || void 0 === Pe ? void 0 : Pe.hostDetails)
        }
      }().catch((ee => {
        throw be = null, ee
      })), be
    }

    function PP(ee, Pe, Ne) {
      var Me;
      return {
        definition: ee,
        tier: null !== (Me = ae.get(ee.sku)) && void 0 !== Me ? Me : 0,
        bonusPercent: (0, Ce.e)(ee.usdPrice, ee.gems),
        package: Pe,
        price: Ne
      }
    }
    var NP = Ne(4697),
      MP = Ne(459);
    const qP = {
      day: MP.i,
      week: 7 * MP.i
    };
    MP.j;

    function yP(ee, Pe) {
      const Ne = qP[ee];
      return (Math.floor(Pe / Ne) + 1) * Ne
    }
    var YP = Ne(4811),
      tP = Ne(4765),
      lP = Ne(4830),
      sP = Ne(29),
      QP = Ne(1590);
    const xP = 6e5;
    let RP = !1;

    function LP(ee) {
      return {
        kind: "info",
        key: "giftCard:paymentUnconfirmed",
        values: {
          reference: ee
        }
      }
    }

    function mP() {
      const ee = (0, lP.b)(),
        [Pe, Ne] = (0, Qe.useState)(null),
        [Me, qe] = (0, Qe.useState)([]),
        [ye, Ye] = (0, Qe.useState)((() => RP)),
        [te] = (0, Qe.useState)((() => new YP.c(Ie.getBillingClient, Ie.addPurchaseRecordOrTimerListener))),
        le = (0, Qe.useRef)(new Set),
        se = (0, Qe.useRef)(!1);

      function xe(ee) {
        qe((Pe => Pe.includes(ee) ? Pe : [...Pe, ee]))
      }(0, Qe.useEffect)((() => {
        se.current = !0;
        const ee = te.listen(),
          Pe = le.current;
        return () => {
          se.current = !1, ee();
          for (const ee of Pe) clearTimeout(ee);
          Pe.clear()
        }
      }), [te]);
      const Re = void 0 !== (null === Pe || void 0 === Pe ? void 0 : Pe.pendingIntentId);
      return {
        buyHeld: ee || Re,
        notice: Pe,
        boughtIntentIds: Me,
        waiverRefused: ye,
        buy: async function(ee, Pe) {
          Ne(null), sP.l.Dx("purchaseStarted", {
            product: ee.productId
          });
          const Me = await async function(ee, Pe, Ne, Me) {
            try {
              const {
                intentId: qe
              } = await ee.purchasePackage(Pe, {
                hostInput: {
                  source: "giftCardPage",
                  ...Ne ? ne.i : {}
                },
                language: QP.h.get().getCurrentLanguageCode(),
                onConfirmingPayment: Me
              });
              return {
                kind: "completed",
                intentId: qe
              }
            } catch (qe) {
              return (0, tP.i)(qe, null)
            }
          }((0, Ie.getBillingClient)(), ee, Pe, (() => {
            Ne(tP.h)
          }));
          switch (sP.l.Dx("purchaseEnded", {
              outcome: Me.kind
            }), Ne((0, tP.m)(Me, {
              awaitingApproval: "giftCard:purchasePending",
              processing: "giftCard:purchasePending",
              alreadyOwned: {
                kind: "error",
                key: tP.d
              }
            })), Me.kind) {
            case "completed":
              xe(Me.intentId);
              break;
            case "loginRequired":
              Ne({
                kind: "error",
                key: "giftCard:loginRequired"
              });
              break;
            case "pending":
            case "blocked": {
              const {
                intentId: ee
              } = Me, Pe = "pending" === Me.kind;
              if (te.follow(ee, (() => {
                  Ne((0, tP.u)(ee, null)), xe(ee)
                }), (() => {
                  Pe && Ne((0, tP.u)(ee, LP(ee)))
                })), Pe && se.current) {
                const Pe = setTimeout((() => {
                  le.current.delete(Pe), Ne((0, tP.u)(ee, LP(ee)))
                }), xP);
                le.current.add(Pe)
              }
              break
            }
            case "failed": {
              if (Me.errorKey === NP.f.giftCardWaiverRequired) return RP = !0, Ye(!0), Ne(null), !0;
              const ee = function(ee) {
                const Pe = (0, NP.e)(ee);
                if (void 0 === Pe) return null;
                const {
                  window: Ne,
                  openCheckouts: Me
                } = Pe;
                return Me ? {
                  kind: "error",
                  key: "giftCard:capOpenCheckouts"
                } : {
                  kind: "error",
                  key: "giftCard:capReached",
                  values: {
                    time: (0, Ae.c)(yP(Ne, Date.now()))
                  }
                }
              }(Me.errorKey);
              null !== ee && Ne(ee);
              break
            }
          }
          return !1
        }
      }
    }

    function hP(ee) {
      const Pe = Math.max(1, ee);
      return {
        "--gift-card-columns": Pe,
        "--gift-card-phone-columns": 4 === Pe ? 2 : Pe
      }
    }

    function uP() {
      const {
        t: ee
      } = (0, qe.D)(), {
        onSale: Pe,
        cards: Ne,
        waiverRequired: Me
      } = function() {
        var ee, Pe;
        const [Ne, Me] = (0, Qe.useState)(null), [qe, ye] = (0, Qe.useState)(!0), [Ye, te] = (0, Qe.useState)(0);
        (0, Qe.useEffect)((() => {
          let ee, Pe = !1;
          return eP().then((ee => {
            Pe || (Me(ee), ye(!1))
          }), (Ne => {
            console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", Ne), Pe || (ye(!1), ee = setTimeout((() => {
              te((ee => ee + 1))
            }), ce))
          })), () => {
            Pe = !0, clearTimeout(ee)
          }
        }), [Ye]);
        const le = null !== (ee = null === Ne || void 0 === Ne ? void 0 : Ne.packages) && void 0 !== ee ? ee : null,
          se = null !== le && le.size > 0;
        let xe;
        return xe = se ? Be.d.flatMap((ee => {
          const Pe = le.get(ee.sku);
          return Pe ? [PP(ee, Pe, (0, ie.g)(Pe))] : []
        })) : Be.d.map((ee => PP(ee, null, qe ? null : Oe.format(ee.usdPrice)))), {
          onSale: se,
          cards: xe,
          waiverRequired: null === (Pe = null === Ne || void 0 === Ne ? void 0 : Ne.waiverRequired) || void 0 === Pe || Pe
        }
      }(), {
        buyHeld: ye,
        notice: Ye,
        boughtIntentIds: te,
        waiverRefused: le,
        buy: se
      } = mP(), xe = Me || le, [ue, He] = (0, Qe.useState)(null);
      if (te.length > 0) return (0, Ve.jsx)(Ge, {
        intentIds: te
      });
      return (0, Ve.jsxs)("div", {
        className: "PremiumCurrencyBundles GiftCardPicker",
        children: [!Pe && (0, Ve.jsx)("p", {
          className: "GiftCardComingSoon SmallTextBold",
          children: ee("giftCard:comingSoon")
        }), (0, Ve.jsx)(me.c, {
          notice: Ye,
          className: "SmallTextBold"
        }), (0, Ve.jsx)("div", {
          className: "PremiumCurrencyBundleGrid",
          style: hP(Ne.length),
          children: Ne.map((Pe => {
            var Ne, Me;
            const qe = Pe.definition.gems.toLocaleString(),
              Ye = Pe.package,
              te = ee("giftCard:buyLabel", {
                amount: qe,
                price: null !== (Ne = Pe.price) && void 0 !== Ne ? Ne : "\u2026"
              }),
              le = null === Ye || ye ? void 0 : () => {
                (ee => {
                  xe ? He(ee) : se(ee.pkg, !1).then((Pe => {
                    Pe && He(ee)
                  }))
                })({
                  pkg: Ye,
                  title: te
                })
              };
            return (0, Ve.jsx)(Le.d, {
              bundle: {
                tier: Pe.tier,
                amount: Pe.definition.gems
              },
              bonusPercent: Pe.bonusPercent,
              artUrl: (0, re.c)(Pe.definition.gems),
              className: Re()("GiftCardTile", {
                GiftCardTileBuyable: void 0 !== le
              }),
              onClick: le,
              children: (0, Ve.jsx)(he.m, {
                className: "PremiumCurrencyBundleBuy",
                disabled: null === Ye,
                loading: ye,
                ariaLabel: te,
                onClick: ee => {
                  ee.stopPropagation(), null === le || void 0 === le || le()
                },
                children: null !== (Me = Pe.price) && void 0 !== Me ? Me : (0, Ve.jsx)("span", {
                  className: "PremiumCurrencyBundlePricePending"
                })
              })
            }, Pe.definition.sku)
          }))
        }), null !== ue && (0, Ve.jsx)(Se, {
          title: ue.title,
          close: () => {
            He(null)
          },
          onContinue: () => {
            He(null), se(ue.pkg, !0)
          }
        }, ue.pkg.productId)]
      })
    }
    var HP = Ne(4189),
      XP = Ne(3005);
    const dP = ["giftCard:terms1", "giftCard:terms2", "giftCard:terms3", "giftCard:terms4", "giftCard:terms5", "giftCard:terms6", "giftCard:terms7"];

    function VP() {
      const {
        t: ee
      } = (0, qe.D)(), [Pe, Ne] = (0, Qe.useState)(!1);
      return (0, Ve.jsxs)(Ve.Fragment, {
        children: [(0, Ve.jsx)(XP.d, {
          onClick: () => {
            Ne(!0)
          },
          children: ee("giftCard:termsTitle")
        }), Pe && (0, Ve.jsx)(Fe, {
          close: () => {
            Ne(!1)
          },
          children: (0, Ve.jsxs)("div", {
            className: "GiftCardTerms",
            children: [(0, Ve.jsx)(He.b, {
              children: ee("giftCard:termsTitle")
            }), (0, Ve.jsx)("ul", {
              children: dP.map((Pe => (0, Ve.jsx)("li", {
                children: ee(Pe)
              }, Pe)))
            })]
          })
        })]
      })
    }
    const FP = ["giftCard:what1", "giftCard:what2", "giftCard:what3"],
      SP = ["giftCard:redeemStep1", "giftCard:redeemStep2", "giftCard:redeemStep3"];

    function ZP() {
      const {
        t: ee
      } = (0, qe.D)();
      return (0, HP.s)() ? (0, Ve.jsxs)(ye.c, {
        children: [(0, Ve.jsxs)("main", {
          className: "GiftCardPageBody",
          children: [(0, Ve.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, Ve.jsx)("h1", {
              className: "FullyFancyText",
              children: ee("giftCard:heading")
            }), (0, Ve.jsx)("p", {
              className: "SmallTextBold",
              children: ee("giftCard:subline")
            })]
          }), (0, Ve.jsx)(uP, {}), (0, Ve.jsxs)("div", {
            className: "GiftCardPageColumns",
            children: [(0, Ve.jsxs)("section", {
              children: [(0, Ve.jsx)(le.b, {
                title: ee("giftCard:whatTitle")
              }), (0, Ve.jsx)("p", {
                className: "GiftCardPageLead",
                children: ee("giftCard:whatLead")
              }), (0, Ve.jsx)("ul", {
                children: FP.map((Pe => (0, Ve.jsx)("li", {
                  children: ee(Pe)
                }, Pe)))
              })]
            }), (0, Ve.jsxs)("section", {
              children: [(0, Ve.jsx)(le.b, {
                title: ee("giftCard:redeemTitle")
              }), (0, Ve.jsx)("ol", {
                children: SP.map((Pe => (0, Ve.jsx)("li", {
                  children: ee(Pe)
                }, Pe)))
              }), (0, Ve.jsx)(te.LinkPreserveSearch, {
                className: "GiftCardPageRedeemLink",
                to: Me.e,
                children: ee("giftCardRedeem:pageLink")
              })]
            })]
          }), (0, Ve.jsxs)("section", {
            children: [(0, Ve.jsx)(le.b, {
              title: ee("giftCard:missingCodeTitle")
            }), (0, Ve.jsx)("p", {
              className: "GiftCardPageMissingCode",
              children: ee("giftCard:missingCodeText")
            })]
          }), (0, Ve.jsxs)(se.e, {
            as: "aside",
            level: 2,
            surface: "panel",
            className: "GiftCardPageScam",
            children: [(0, Ve.jsx)("h2", {
              children: ee("giftCard:scamTitle")
            }), (0, Ve.jsx)("p", {
              children: ee("giftCard:scamText")
            })]
          }), (0, Ve.jsxs)("nav", {
            className: "GiftCardPageLegalLinks",
            children: [(0, Ve.jsx)(VP, {}), (0, Ve.jsx)(te.LinkPreserveSearch, {
              to: "/terms-of-service",
              children: ee("homePage:termsOfService")
            }), (0, Ve.jsx)(te.LinkPreserveSearch, {
              to: "/privacy-policy",
              children: ee("homePage:privacyPolicy")
            })]
          })]
        }), (0, Ve.jsx)(Ye.d, {})]
      }) : (0, Ve.jsx)(ye.c, {
        children: (0, Ve.jsx)("main", {
          className: "GiftCardPageBody",
          children: (0, Ve.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, Ve.jsx)("h1", {
              className: "FullyFancyText",
              children: ee("giftCard:heading")
            }), (0, Ve.jsx)("p", {
              className: "SmallTextBold",
              children: ee("giftCard:notSoldHere")
            })]
          })
        })
      })
    }
  },
  39007: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => se,
      d: () => Qe
    });
    const Me = Ne.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      qe = Ne.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      ye = Ne.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      Ye = Ne.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      te = Ne.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      le = new Map([
        [2100, Me],
        [5250, ye],
        [11e3, Ye],
        [22e3, te]
      ]);

    function se(ee) {
      return le.get(ee)
    }
    const Qe = qe
  },
  38770: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Ye,
      c: () => qe,
      e: () => te
    });
    var Me = Ne(38763);

    function qe(ee) {
      return new Date(ee).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function ye(ee) {
      const Pe = new Date(ee);
      return Pe.toDateString() === (new Date).toDateString() ? Pe.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : qe(ee)
    }

    function Ye(ee, Pe) {
      switch (Pe.reason) {
        case "notYetRedeemable":
          return ee("giftCardRedeem:notYetRedeemable", {
            time: qe(Pe.redeemableAt)
          });
        case "verifyHuman":
          return ee("accountRecovery:verifyHuman");
        case "tooFast":
          return ee(Me.e);
        case "rateLimited":
        case "dailyLimit":
          return ee(`giftCardRedeem:${Pe.reason}`, {
            time: ye(Pe.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return ee(`giftCardRedeem:${Pe.reason}`)
      }
    }

    function te(ee) {
      return "invalid" === ee.reason || "notYetRedeemable" === ee.reason
    }
  },
  39005: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe
    });
    var Me = Ne(1411);

    function qe(ee) {
      let {
        title: Pe
      } = ee;
      return (0, Me.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, Me.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: Pe
        })
      })
    }
  },
  38783: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => le
    });
    var Me = Ne(5398),
      qe = Ne(1535),
      ye = Ne(5437),
      Ye = Ne(1974),
      te = Ne(1411);

    function le(ee) {
      let {
        text: Pe,
        shareLabel: Ne
      } = ee;
      const {
        t: le
      } = (0, qe.D)(), [se, Qe] = (0, ye.k)(), xe = void 0 !== Ne && (0, ye.f)();
      return (0, te.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, te.jsx)("div", {
          className: "CopyTextRowText",
          children: Pe
        }), (0, te.jsx)(Ye.e, {
          className: "CopyTextRowButton",
          onClick: () => {
            xe ? (0, ye.h)(Pe, {
              useShareSheet: !0,
              onOutcome: ee => {
                "copied" === ee && Qe()
              }
            }) : ((0, Me.h)(Pe).catch((ee => {
              console.error("Failed to copy text:", ee)
            })), Qe())
          },
          disabled: se,
          children: se ? le("general:copied") : xe ? Ne : le("general:copy")
        })]
      })
    }
  },
  39101: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe
    });
    var Me = Ne(64);

    function qe(ee, Pe) {
      (0, Me.useLayoutEffect)((() => {
        if (!Pe) return;
        const Ne = document.documentElement.classList;
        return Ne.add(ee), () => {
          Ne.remove(ee)
        }
      }), [ee, Pe])
    }
  },
  38763: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe,
      c: () => Me,
      e: () => ye,
      i: () => te,
      k: () => Ye
    });
    const Me = "/index/gift-cards/redeem",
      qe = "/index/gift-cards/purchased",
      ye = "giftCardRedeem:tooFast";

    function Ye(ee) {
      return "notRequired" !== (null === ee || void 0 === ee ? void 0 : ee.cancellationWaiver)
    }
    const te = {
      cancellationWaiver: "1"
    }
  },
  38772: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe,
      f: () => te,
      j: () => Ye
    });
    const Me = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      qe = 16,
      ye = 4;

    function Ye(ee) {
      const Pe = ee.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (Pe.length !== qe) return null;
      for (const Ne of Pe)
        if (!Me.includes(Ne)) return null;
      return Pe
    }

    function te(ee) {
      const Pe = [];
      for (let Ne = 0; Ne < ee.length; Ne += ye) Pe.push(ee.slice(Ne, Ne + ye));
      return Pe.join("-")
    }
  },
  42381: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);