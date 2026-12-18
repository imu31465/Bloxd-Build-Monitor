export const id = 176;
export const ids = [176];
export const modules = {
  55419: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      onCreatorPurchaseGameMessage: () => pP
    });
    var Me = Ne(2640),
      qe = Ne(3437),
      ye = Ne(1834),
      Ye = Ne(1993),
      te = Ne(4866),
      le = Ne(3235),
      se = Ne(5648),
      Qe = (Ne(4672), Ne(1535)),
      xe = Ne(4620),
      Re = Ne(4217),
      Le = Ne(64),
      me = Ne(1373),
      he = Ne.n(me),
      ue = Ne(1974);
    class He {
      constructor(ee, Pe) {
        this.delayMs = ee, this.now = Pe, this.readyAt = null, this.pressStartedAt = null
      }
      open() {
        this.readyAt = this.now() + this.delayMs
      }
      isReady() {
        return null !== this.readyAt && this.now() >= this.readyAt
      }
      pressStarted() {
        this.pressStartedAt = this.now()
      }
      takeClick() {
        const ee = this.pressStartedAt;
        return this.pressStartedAt = null, !(null === this.readyAt || !this.isReady()) && (null === ee || ee >= this.readyAt)
      }
    }

    function Xe(ee) {
      const [Pe, Ne] = (0, Le.useState)(!1);
      return (0, Le.useEffect)((() => {
        ee.open();
        const Pe = setTimeout((() => {
          Ne(!0)
        }), ee.delayMs);
        return () => {
          clearTimeout(Pe)
        }
      }), [ee]), {
        ready: Pe,
        wrapperProps: {
          "data-pad-arming": Pe ? void 0 : "",
          onPointerDownCapture: () => {
            ee.pressStarted()
          },
          onKeyDownCapture: Pe => {
            if ("Enter" === Pe.key || " " === Pe.key) return Pe.repeat || !ee.isReady() ? (Pe.preventDefault(), void Pe.stopPropagation()) : void ee.pressStarted()
          }
        }
      }
    }
    var de = Ne(1411);
    const Ve = 3e3;

    function Fe(ee) {
      let {
        disabled: Pe = !1,
        loading: Ne = !1,
        onBuy: Me,
        analyticsClick: qe,
        children: ye
      } = ee;
      const [te] = (0, Le.useState)((() => new He(Ve, (() => performance.now())))), {
        ready: le,
        wrapperProps: se
      } = Xe(te);
      return (0, de.jsxs)("div", {
        className: he()("CreatorPurchaseBuy", {
          CreatorPurchaseBuyFilling: !le
        }),
        ...se,
        children: [(0, de.jsx)(ue.m, {
          disabled: Pe,
          loading: Ne,
          padDefaultFocus: !0,
          onClick: () => {
            te.takeClick() && null === document.pointerLockElement && (qe && (0, Ye.reportAnalyticsClick)(qe), Me())
          },
          children: ye
        }), (0, de.jsx)("div", {
          className: "CreatorPurchaseBuyBar",
          style: {
            animationDuration: `${Ve}ms`
          }
        })]
      })
    }
    var Se = Ne(4712),
      Ze = Ne(4837),
      je = Ne(5013),
      Ke = Ne(5044),
      ze = Ne(3005),
      We = Ne(9709),
      ke = Ne(1658),
      De = Ne(1874),
      Je = Ne(2814),
      ve = Ne(1982);

    function pe(ee) {
      let {
        title: Pe,
        aside: Ne
      } = ee;
      return (0, de.jsxs)(ke.b, {
        className: "CreatorPurchaseHeader",
        children: [(0, de.jsx)("span", {
          className: "CreatorPurchaseTitle",
          children: Pe
        }), Ne]
      })
    }

    function Ae(ee) {
      let {
        kind: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Qe.D)();
      return (0, de.jsxs)("div", {
        className: "CreatorPurchaseTestNotice",
        children: [(0, de.jsx)("div", {
          children: Ne("creatorPurchase:testFree")
        }), "membership" === Pe && (0, de.jsx)("div", {
          children: Ne("creatorPurchase:testMembershipEnds")
        })]
      })
    }

    function ne(ee) {
      let {
        icon: Pe,
        className: Ne
      } = ee;
      return (0, de.jsxs)("div", {
        className: Ne,
        children: [(0, We.m)(Pe) && (0, de.jsx)(De.b, {
          name: Pe
        }), !(0, We.m)(Pe) && (0, de.jsx)(Je.c, {
          itemName: Pe,
          amount: 0
        })]
      })
    }

    function Ue(ee) {
      let {
        prompt: Pe,
        price: Ne
      } = ee;
      return (0, de.jsxs)("div", {
        className: he()("PremiumCurrencyPurchaseCard", {
          CreatorPurchaseCardPriced: Boolean(Ne)
        }),
        children: [(0, de.jsx)(ne, {
          icon: Pe.icon,
          className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
        }), (0, de.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, de.jsx)("b", {
            children: Pe.name
          }), "" !== Pe.description && (0, de.jsx)("span", {
            className: "CreatorPurchaseDescription",
            children: Pe.description
          })]
        }), Ne]
      })
    }

    function we(ee) {
      let {
        hint: Pe,
        label: Ne
      } = ee;
      return (0, de.jsxs)(de.Fragment, {
        children: [(0, de.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: Pe
        }), (0, de.jsx)(ue.m, {
          loading: !0,
          className: "CreatorPurchaseWait",
          children: Ne
        })]
      })
    }

    function Ee(ee) {
      let {
        messageKey: Pe,
        onRetry: Ne
      } = ee;
      return (0, de.jsx)(Ke.f, {
        messageKey: Pe,
        retry: Ne,
        unwrapped: !0,
        noticeClassName: "CreatorPurchaseNotice",
        buttonClassName: "CreatorPurchaseRetry",
        padDefaultFocus: !0
      })
    }

    function Te() {
      return (0, de.jsx)("div", {
        className: "CreatorPurchaseBundlesLoading",
        children: (0, de.jsx)(ve.b, {})
      })
    }

    function oe(ee) {
      let {
        ending: {
          messageKey: Pe,
          tone: Ne
        },
        item: Me
      } = ee;
      const {
        t: qe
      } = (0, Qe.D)();
      return (0, de.jsx)("div", {
        className: he()("CreatorPurchaseNotice", {
          CreatorPurchaseFailed: "failed" === Ne
        }),
        children: qe(Pe, {
          item: Me
        })
      })
    }

    function ge(ee) {
      var Pe;
      let {
        shortBy: Ne,
        source: Me,
        onPaid: qe,
        onLogIn: ye,
        onOpenStore: Ye
      } = ee;
      const {
        t: te
      } = (0, Qe.D)(), {
        bundles: le,
        loadFailed: se,
        retry: xe,
        purchaseUnderWay: me,
        notice: ue,
        buyBundle: He
      } = (0, Se.c)(ye), [Xe, Ve] = (0, Le.useState)(null), We = (0, de.jsx)("div", {
        className: "CreatorPurchaseShort SmallTextBold",
        children: te("creatorPurchase:shortBy", {
          amount: Ne.toLocaleString()
        })
      });
      if (se) return (0, de.jsxs)(de.Fragment, {
        children: [We, (0, de.jsx)(Ee, {
          messageKey: "homePage:premiumCurrencyBundlesUnavailable",
          onRetry: xe
        })]
      });
      if (!le) return (0, de.jsxs)(de.Fragment, {
        children: [We, (0, de.jsx)(Te, {})]
      });
      const {
        suggested: ke,
        covers: De
      } = (0, Ze.b)(le, Ne), Je = null !== (Pe = ke.find((ee => ee.sku === Xe))) && void 0 !== Pe ? Pe : ke[0], ve = Je.amount - Ne, pe = De ? Je === ke[0] ? "covers" : "upsell" : "short";
      return (0, de.jsxs)(de.Fragment, {
        children: [We, (0, de.jsx)("div", {
          className: "CreatorPurchaseBundles",
          children: ke.map((ee => {
            const Pe = ee === Je;
            return (0, de.jsxs)("button", {
              type: "button",
              className: he()("CreatorPurchaseBundle", {
                Selected: Pe
              }),
              "aria-pressed": Pe,
              disabled: me,
              onClick: () => {
                Ve(ee.sku)
              },
              children: [(0, de.jsxs)("span", {
                className: "CreatorPurchaseBundleGems",
                children: [(0, de.jsx)(Re.d, {
                  amount: ee.amount,
                  className: "CreatorPurchaseBundleAmount"
                }), De && ee !== ke[0] && (0, de.jsx)("span", {
                  className: "CreatorPurchaseBundleRecommended",
                  children: te("creatorPurchase:recommended")
                })]
              }), (0, de.jsx)("span", {
                className: "CreatorPurchaseBundlePrice",
                children: (0, je.g)(ee.package)
              })]
            }, ee.sku)
          }))
        }), De && ve > 0 && (0, de.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: te("creatorPurchase:leftOver", {
            amount: ve.toLocaleString()
          })
        }), !De && (0, de.jsx)(ze.d, {
          className: "CreatorPurchaseMoreGems",
          onClick: Ye,
          children: te("creatorPurchase:getMoreGems")
        }), (0, de.jsx)(Ke.c, {
          notice: ue,
          className: "CreatorPurchaseNotice"
        }), (0, de.jsx)(Fe, {
          loading: me,
          analyticsClick: {
            id: "creator_purchase.bundle_suggestion",
            value: `${Je.sku}:${pe}`
          },
          onBuy: () => {
            !async function(ee) {
              const Pe = await He(ee, Me);
              De && "completed" === Pe.kind && qe()
            }(Je)
          },
          children: te("general:buy")
        })]
      })
    }
    var Ge = Ne(3036);
    const re = 2e3,
      Be = 10;

    function Ce(ee) {
      let {
        prompt: Pe,
        buy: Ne,
        store: Me,
        data: qe,
        spendable: ye,
        shortOutcome: Ye,
        endings: te,
        gaveUp: le,
        onShort: se
      } = ee;
      const Qe = (0, Ge.d)(),
        [xe, Re] = (0, Le.useState)({
          kind: "choose"
        }),
        me = (0, Le.useCallback)((() => {
          (async () => {
            let ee;
            Re({
              kind: "buying"
            });
            try {
              ee = await Ne(Pe.price)
            } catch (qe) {
              console.error("Creator purchase: sending failed", Pe.sku, qe), ee = "failed"
            }
            if ("purchased" !== ee) {
              if (Qe.current) ee === Ye ? (await se(), Qe.current && Re({
                kind: "choose"
              })) : Re({
                kind: "ended",
                ending: te[ee]
              })
            } else Pe.isTest || Me.refresh()
          })()
        }), [Ne, te, Qe, se, Pe.isTest, Pe.price, Pe.sku, Ye, Me]);
      ! function(ee) {
        let {
          waiting: Pe,
          store: Ne,
          data: Me,
          arrived: qe,
          onArrived: ye,
          onGaveUp: Ye
        } = ee;
        const te = (0, Le.useRef)({
          arrived: qe,
          onArrived: ye,
          onGaveUp: Ye
        });
        te.current = {
          arrived: qe,
          onArrived: ye,
          onGaveUp: Ye
        }, (0, Le.useEffect)((() => {
          Pe && te.current.arrived(Me) && te.current.onArrived()
        }), [Pe, Me]), (0, Le.useEffect)((() => {
          if (!Pe) return;
          let ee, Me = !1,
            qe = 0;
          const ye = () => {
              ee = setTimeout((() => {
                Ye()
              }), re)
            },
            Ye = async () => {
              qe++, await Ne.refresh(), Me || te.current.arrived(Ne.getState().data) || (qe >= Be ? te.current.onGaveUp() : ye())
            };
          return ye(), () => {
            Me = !0, clearTimeout(ee)
          }
        }), [Pe, Ne])
      }({
        waiting: "awaiting" === xe.kind,
        store: Me,
        data: qe,
        arrived: ee => null !== ee && ye(ee) >= Pe.price,
        onArrived: me,
        onGaveUp: () => {
          Re({
            kind: "ended",
            ending: le
          })
        }
      });
      const he = (0, Le.useCallback)((() => {
        Re((ee => "choose" === ee.kind ? {
          kind: "awaiting"
        } : ee))
      }), []);
      return {
        step: xe,
        purchase: me,
        onPaid: he
      }
    }

    function fe(ee) {
      let {
        skip: Pe = !1,
        watch: Ne
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Me = (0, Ge.d)(),
        [qe, ye] = (0, Le.useState)(!Pe),
        Ye = (0, Le.useCallback)((async () => {
          ye(!0), await ee.refresh(), Me.current && ye(!1)
        }), [Me, ee]);
      return (0, Le.useEffect)((() => {
        Pe || Ye()
      }), [Ye, Pe]), (0, Le.useEffect)((() => Pe || null === Ne || void 0 === Ne ? void 0 : Ne()), [Pe, Ne]), {
        reading: qe,
        read: Ye
      }
    }
    const Ie = {
        priceChanged: {
          messageKey: "creatorPurchase:priceChanged",
          tone: "failed"
        },
        unavailable: {
          messageKey: "creatorPurchase:notForSale",
          tone: "failed"
        },
        failed: {
          messageKey: "creatorPurchase:failed",
          tone: "failed"
        }
      },
      ie = {
        messageKey: "creatorPurchase:gemsOnTheWay",
        tone: "info"
      };

    function Oe() {
      return xe.premiumCurrencyWalletStore.refresh()
    }

    function ce(ee) {
      var Pe, Ne;
      let {
        prompt: Me,
        buy: qe,
        onLogIn: ye,
        onOpenStore: Ye
      } = ee;
      const {
        t: te
      } = (0, Qe.D)(), le = (0, xe.usePremiumCurrencyWalletState)(), se = null !== (Pe = null === (Ne = le.data) || void 0 === Ne ? void 0 : Ne.balance) && void 0 !== Pe ? Pe : null, Le = fe(xe.premiumCurrencyWalletStore, {
        skip: Me.isTest
      }), {
        step: me,
        purchase: he,
        onPaid: ue
      } = Ce({
        prompt: Me,
        buy: qe,
        store: xe.premiumCurrencyWalletStore,
        data: le.data,
        spendable: ee => ee.balance,
        shortOutcome: "notEnough",
        endings: Ie,
        gaveUp: ie,
        onShort: Oe
      }), He = Me.isTest || null === se ? 0 : Me.price - se, Xe = null === se && !Me.isTest, Ve = "choose" === me.kind && Xe && le.failed && !Le.reading, Se = Me.name, Ze = "choose" === me.kind && He <= 0 && !Ve, je = ("choose" === me.kind || "awaiting" === me.kind) && !Ze;
      return (0, de.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, de.jsx)(pe, {
          title: te("creatorPurchase:title", {
            item: Se
          }),
          aside: !Me.isTest && (0, de.jsx)(Re.d, {
            amount: se,
            className: "CreatorPurchaseBalance"
          })
        }), (0, de.jsx)(Ue, {
          prompt: Me,
          price: je && (0, de.jsx)(Re.d, {
            amount: Me.price,
            className: "CreatorPurchasePrice"
          })
        }), Me.isTest && (0, de.jsx)(Ae, {
          kind: "product"
        }), Ve && (0, de.jsx)(Ee, {
          messageKey: "creatorPurchase:balanceFailed",
          onRetry: () => {
            Le.read()
          }
        }), "choose" === me.kind && He > 0 && (0, de.jsx)(ge, {
          shortBy: He,
          source: `creatorProduct:${Me.sku}`,
          onPaid: ue,
          onLogIn: ye,
          onOpenStore: Ye
        }), Ze && (0, de.jsx)(Fe, {
          disabled: Xe,
          loading: Xe,
          analyticsClick: {
            id: "creator_purchase.confirm",
            value: Me.sku
          },
          onBuy: he,
          children: (0, de.jsxs)("span", {
            className: "PremiumCurrencyPurchaseBuy",
            children: [te("general:buy"), (0, de.jsx)("span", {
              children: "\xb7"
            }), (0, de.jsx)(Re.d, {
              amount: Me.price
            })]
          })
        }, Xe ? "awaitingBalance" : "ready"), ("awaiting" === me.kind || "buying" === me.kind) && (0, de.jsx)(we, {
          hint: "awaiting" === me.kind ? te("creatorPurchase:awaitingGems") : te("creatorPurchase:buying", {
            item: Se
          }),
          label: te("general:buy")
        }), "ended" === me.kind && (0, de.jsx)(oe, {
          ending: me.ending,
          item: Se
        })]
      })
    }
    var ae = Ne(2770),
      be = Ne(10040),
      eP = Ne(4628),
      PP = Ne(5704),
      NP = Ne(10104),
      MP = Ne(3193),
      qP = Ne(10047),
      yP = Ne(10053),
      YP = Ne(10058),
      tP = Ne(5298);

    function lP(ee) {
      let {
        item: Pe,
        coresNeeded: Ne,
        sku: Me,
        upgrading: qe,
        onPaid: ye,
        onLogIn: Ye
      } = ee;
      const {
        t: te
      } = (0, Qe.D)(), {
        plans: le,
        loadFailed: se,
        retry: xe,
        purchaseUnderWay: Re,
        notice: Le,
        subscribePlan: me,
        changePlan: he
      } = (0, yP.d)(Ye);
      if (se) return (0, de.jsx)(Ee, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: xe
      });
      if (null === le) return (0, de.jsx)(Te, {});
      const ue = null === qe ? (0, qP.i)(le, Ne) : (0, qP.i)((0, qP.d)(le, qe.from.levels), qe.cores);
      if (null === ue) return null;
      const He = (0, je.g)(ue.pkg),
        Xe = 1 === Ne ? "creatorPurchase:planNeeds_one" : "creatorPurchase:planNeeds_other";
      return (0, de.jsxs)(de.Fragment, {
        children: [null === qe && (0, de.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: te(ue.cores === Ne ? Xe : "creatorPurchase:planNeedsBigger", {
            item: Pe,
            count: Ne,
            cores: ue.cores,
            price: He
          })
        }), null !== qe && (0, de.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: te("creatorPurchase:planUpgrade", {
            cores: ue.cores,
            price: He
          })
        }), (0, de.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: te(1 === Ne ? "creatorPurchase:planCoresStay_one" : "creatorPurchase:planCoresStay_other", {
            item: Pe
          })
        }), (0, de.jsx)(Ke.c, {
          notice: Le,
          className: "CreatorPurchaseNotice"
        }), (0, de.jsx)(Fe, {
          loading: Re,
          analyticsClick: {
            id: "creator_purchase.upgrade_cores",
            value: `${Me}:${ue.cores}`
          },
          onBuy: () => {
            !async function() {
              const ee = `creatorMembership:${Me}`,
                Pe = await (null === qe ? me(ue, ee) : he(qe.from, ue, ee));
              "completed" === (null === Pe || void 0 === Pe ? void 0 : Pe.kind) && ye()
            }()
          },
          children: (0, de.jsx)("span", {
            className: "CreatorPurchaseSubscribe",
            children: (0, de.jsx)(tP.b, {
              label: te(null === qe ? "payments:subscribe" : "payments:upgrade", {
                price: He
              }),
              price: He
            })
          })
        })]
      })
    }

    function sP(ee) {
      let {
        cores: Pe,
        ...Ne
      } = ee;
      const Me = (0, YP.e)(qP.h, !0),
        qe = (0, yP.j)(Me);
      return Me.loading ? (0, de.jsx)(Te, {}) : Me.loadFailed && !Me.loaded ? (0, de.jsx)(Ee, {
        messageKey: "creatorPurchase:planLoadFailed",
        onRetry: Me.reload
      }) : null === qe ? null : (0, de.jsx)(lP, {
        ...Ne,
        upgrading: {
          from: qe,
          cores: Pe
        }
      })
    }
    const QP = {
      more: {
        one: "creatorPurchase:shortByCores_one",
        other: "creatorPurchase:shortByCores_other"
      },
      free: {
        one: "creatorPurchase:shortByFreeCores_one",
        other: "creatorPurchase:shortByFreeCores_other"
      },
      freeHint: {
        one: "creatorPurchase:freeCoresHint_one",
        other: "creatorPurchase:freeCoresHint_other"
      }
    };

    function xP(ee) {
      let {
        shortfall: Pe,
        price: Ne,
        item: Me,
        sku: qe,
        onOpenMemberCores: ye,
        onPaid: Ye,
        onLogIn: te
      } = ee;
      const {
        t: le,
        selectedLanguage: se
      } = (0, Qe.D)();
      if (function(ee) {
          return "ownTooFew" === (null === ee || void 0 === ee ? void 0 : ee.kind) && 0 === ee.owned && 0 === ee.delegated
        }(Pe)) return (0, de.jsx)(lP, {
        item: Me,
        coresNeeded: Ne,
        sku: qe,
        upgrading: null,
        onPaid: Ye,
        onLogIn: te
      });
      const xe = 1 === Pe.shortBy ? "one" : "other",
        Re = QP["ownTooFew" === Pe.kind ? "more" : "free"][xe];
      return (0, de.jsxs)(de.Fragment, {
        children: [(0, de.jsx)("div", {
          className: "CreatorPurchaseShort SmallTextBold",
          children: le(Re, {
            count: Pe.shortBy
          })
        }), "ownTooFew" === Pe.kind && (0, de.jsx)(sP, {
          cores: Pe.upgradeTo,
          item: Me,
          coresNeeded: Ne,
          sku: qe,
          onPaid: Ye,
          onLogIn: te
        }), "locked" === Pe.kind && (0, de.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: le("creatorPurchase:coresLockedUntil", {
            date: (0, NP.c)(se.code, "creatorPurchase:coresLockedUntil", Pe.until)
          })
        }), "freeable" === Pe.kind && (0, de.jsxs)(de.Fragment, {
          children: [(0, de.jsx)("div", {
            className: "CreatorPurchaseHint",
            children: le(QP.freeHint[xe])
          }), (0, de.jsx)(ue.Z, {
            className: "CreatorPurchaseMemberCores",
            href: MP.f,
            showPress: !0,
            analyticsClick: {
              id: "creator_purchase.open_membercores",
              value: qe
            },
            onClick: ye,
            children: le("memberCores:title")
          })]
        })]
      })
    }
    const RP = {
        alreadyMember: {
          messageKey: "creatorPurchase:alreadyMember",
          tone: "info"
        },
        priceChanged: {
          messageKey: "creatorPurchase:membershipPriceChanged",
          tone: "failed"
        },
        unavailable: {
          messageKey: "creatorPurchase:membershipUnavailable",
          tone: "failed"
        },
        failed: {
          messageKey: "creatorPurchase:joinFailed",
          tone: "failed"
        }
      },
      LP = {
        messageKey: "creatorPurchase:coresOnTheWay",
        tone: "info"
      },
      mP = {
        messageKey: "creatorPurchase:membershipNotLaunched",
        tone: "info"
      };

    function hP() {
      return be.e.refetchWhileShown()
    }

    function uP(ee) {
      let {
        price: Pe,
        item: Ne
      } = ee;
      const {
        t: Me,
        selectedLanguage: qe
      } = (0, Qe.D)(), ye = (0, PP.d)(6e4), Ye = 1 === Pe ? "creatorPurchase:coresStay_one" : "creatorPurchase:coresStay_other";
      return (0, de.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: Me(Ye, {
          count: Pe,
          item: Ne,
          date: (0, NP.c)(qe.code, Ye, ye + ae.g)
        })
      })
    }

    function HP(ee) {
      return ee.prompt.isTest || ae.h ? (0, de.jsx)(dP, {
        ...ee
      }) : (0, de.jsx)(XP, {
        prompt: ee.prompt
      })
    }

    function XP(ee) {
      let {
        prompt: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Qe.D)();
      return (0, de.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, de.jsx)(pe, {
          title: Ne("creatorPurchase:titleJoin", {
            item: Pe.name
          }),
          aside: null
        }), (0, de.jsx)(Ue, {
          prompt: Pe,
          price: !1
        }), (0, de.jsx)(oe, {
          ending: mP,
          item: Pe.name
        })]
      })
    }

    function dP(ee) {
      var Pe;
      let {
        prompt: Ne,
        buy: Me,
        onOpenMemberCores: qe,
        onLogIn: ye
      } = ee;
      const {
        t: Ye
      } = (0, Qe.D)(), te = (0, eP.i)(be.e, !1), {
        reading: le,
        read: se
      } = fe(be.e, {
        skip: Ne.isTest,
        watch: hP
      }), xe = (0, Le.useCallback)((() => {
        se()
      }), [se]), {
        step: me,
        purchase: he,
        onPaid: ue
      } = Ce({
        prompt: Ne,
        buy: Me,
        store: be.e,
        data: te.data,
        spendable: ee => ee.freeCores,
        shortOutcome: "notEnoughCores",
        endings: RP,
        gaveUp: LP,
        onShort: xe
      }), He = le || te.failed ? null : te.data, Xe = null === He && !Ne.isTest, Ve = Ne.isTest || null === He ? null : function(ee, Pe, Ne) {
        const Me = Pe - ee.freeCores;
        if (Me <= 0) return null;
        if (ee.ownedCores < Pe) {
          const Ne = ee.active.reduce(((ee, Pe) => ee + Pe.cores), 0);
          return {
            shortBy: Me,
            kind: "ownTooFew",
            owned: ee.ownedCores,
            delegated: Ne,
            upgradeTo: Pe + Ne
          }
        }
        let qe = Pe - ee.ownedCores,
          ye = 0;
        const Ye = [];
        for (const le of ee.active) qe += le.cores, le.unlocked || le.lockedUntil <= Ne ? ye += le.cores : Ye.push(le);
        if (ye >= qe) return {
          shortBy: Me,
          kind: "freeable"
        };
        Ye.sort(((ee, Pe) => ee.lockedUntil - Pe.lockedUntil));
        let te = Ne;
        for (const le of Ye)
          if (te = le.lockedUntil, ye += le.cores, ye >= qe) break;
        return {
          shortBy: Me,
          kind: "locked",
          until: te
        }
      }(He, Ne.price, Date.now()), Se = "choose" === me.kind && Xe && te.failed && !le, Ze = Ne.name, je = !Ne.isTest && (le || !te.failed) && "ended" !== me.kind, Ke = "choose" === me.kind && null === Ve && !Se, ze = ("choose" === me.kind || "awaiting" === me.kind) && !Ke;
      return (0, de.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, de.jsx)(pe, {
          title: Ye("creatorPurchase:titleJoin", {
            item: Ze
          }),
          aside: je && (0, de.jsx)(Re.b, {
            amount: null !== (Pe = null === He || void 0 === He ? void 0 : He.freeCores) && void 0 !== Pe ? Pe : null,
            className: "CreatorPurchaseBalance CreatorPurchaseCores",
            children: (0, de.jsx)("span", {
              children: Ye("creatorPurchase:free")
            })
          })
        }), (0, de.jsx)(Ue, {
          prompt: Ne,
          price: ze && (0, de.jsx)(Re.b, {
            amount: Ne.price,
            className: "CreatorPurchasePrice"
          })
        }), Ne.isTest && (0, de.jsx)(Ae, {
          kind: "membership"
        }), Se && (0, de.jsx)(Ee, {
          messageKey: "creatorPurchase:coresFailed",
          onRetry: () => {
            se()
          }
        }), "choose" === me.kind && null !== Ve && (0, de.jsx)(xP, {
          shortfall: Ve,
          price: Ne.price,
          item: Ze,
          sku: Ne.sku,
          onOpenMemberCores: qe,
          onPaid: ue,
          onLogIn: ye
        }), Ke && (0, de.jsxs)(de.Fragment, {
          children: [!Ne.isTest && (0, de.jsx)(uP, {
            price: Ne.price,
            item: Ze
          }), (0, de.jsx)(Fe, {
            disabled: Xe,
            loading: Xe,
            analyticsClick: {
              id: "creator_purchase.confirm",
              value: Ne.sku
            },
            onBuy: he,
            children: (0, de.jsxs)("span", {
              className: "PremiumCurrencyPurchaseBuy",
              children: [Ye("creatorPurchase:join"), (0, de.jsx)("span", {
                children: "\xb7"
              }), (0, de.jsx)(Re.b, {
                amount: Ne.price
              })]
            })
          }, Xe ? "awaitingCores" : "ready")]
        }), ("awaiting" === me.kind || "buying" === me.kind) && (0, de.jsx)(we, {
          hint: "awaiting" === me.kind ? Ye("creatorPurchase:awaitingCores") : Ye("creatorPurchase:joining", {
            item: Ze
          }),
          label: Ye("creatorPurchase:join")
        }), "ended" === me.kind && (0, de.jsx)(oe, {
          ending: me.ending,
          item: Ze
        })]
      })
    }
    const VP = 600,
      FP = [{
        angle: 0,
        reach: 1.1,
        delayMs: 0,
        colour: 0,
        size: 1.2,
        spin: 540
      }, {
        angle: 180,
        reach: 1.1,
        delayMs: 0,
        colour: 1,
        size: 1.2,
        spin: -540
      }, {
        angle: -15,
        reach: .8,
        delayMs: 30,
        colour: 2,
        size: .8,
        spin: -360
      }, {
        angle: -165,
        reach: .8,
        delayMs: 30,
        colour: 3,
        size: .8,
        spin: 360
      }, {
        angle: 15,
        reach: .95,
        delayMs: 60,
        colour: 4,
        size: 1,
        spin: 450
      }, {
        angle: 165,
        reach: .95,
        delayMs: 60,
        colour: 0,
        size: 1,
        spin: -450
      }, {
        angle: -30,
        reach: 1,
        delayMs: 20,
        colour: 1,
        size: 1.4,
        spin: 300
      }, {
        angle: -150,
        reach: 1,
        delayMs: 20,
        colour: 4,
        size: 1.4,
        spin: -300
      }, {
        angle: 30,
        reach: .75,
        delayMs: 100,
        colour: 3,
        size: .7,
        spin: -540
      }, {
        angle: 150,
        reach: .75,
        delayMs: 100,
        colour: 2,
        size: .7,
        spin: 540
      }, {
        angle: -60,
        reach: .6,
        delayMs: 50,
        colour: 0,
        size: .9,
        spin: 420
      }, {
        angle: -120,
        reach: .6,
        delayMs: 50,
        colour: 1,
        size: .9,
        spin: -420
      }, {
        angle: 55,
        reach: .6,
        delayMs: 40,
        colour: 2,
        size: 1.1,
        spin: 360
      }, {
        angle: 125,
        reach: .6,
        delayMs: 40,
        colour: 4,
        size: 1.1,
        spin: -360
      }, {
        angle: -90,
        reach: .5,
        delayMs: 120,
        colour: 3,
        size: 1,
        spin: 600
      }, {
        angle: 90,
        reach: .5,
        delayMs: 120,
        colour: 0,
        size: .8,
        spin: -600
      }];

    function SP(ee) {
      let {
        prompt: Pe,
        gate: Ne,
        close: Me
      } = ee;
      const {
        t: qe
      } = (0, Qe.D)(), {
        wrapperProps: ye
      } = Xe(Ne);
      return (0, de.jsxs)("div", {
        className: "CreatorPurchaseSuccess",
        style: {
          "--okDelay": `${VP}ms`
        },
        children: [(0, de.jsx)(pe, {
          title: qe("creatorPurchase:got", {
            item: Pe.name
          }),
          aside: Pe.isTest && (0, de.jsx)("span", {
            className: "CreatorPurchaseTestBadge",
            children: qe("creatorPurchase:testBadge")
          })
        }), (0, de.jsxs)("div", {
          className: "CreatorPurchaseSuccessBody",
          children: [(0, de.jsxs)("div", {
            className: "CreatorPurchaseSuccessStage",
            children: [(0, de.jsx)("div", {
              className: "CreatorPurchaseSuccessRays"
            }), (0, de.jsx)("div", {
              className: "CreatorPurchaseSuccessConfetti",
              "aria-hidden": !0,
              children: FP.map(((ee, Pe) => {
                let {
                  angle: Ne,
                  reach: Me,
                  delayMs: qe,
                  colour: ye,
                  size: Ye,
                  spin: te
                } = ee;
                const le = Ne * Math.PI / 180;
                return (0, de.jsx)("i", {
                  className: `CreatorPurchaseSuccessPiece Colour${ye}`,
                  style: {
                    "--x": Math.cos(le) * Me,
                    "--y": Math.sin(le) * Me,
                    "--angle": `${Ne}deg`,
                    "--delay": `${qe}ms`,
                    "--size": Ye,
                    "--spin": `${te}deg`
                  }
                }, Pe)
              }))
            }), (0, de.jsx)(ne, {
              icon: Pe.icon,
              className: "CreatorPurchaseSuccessIcon"
            })]
          }), (0, de.jsxs)("div", {
            className: "CreatorPurchaseSuccessText",
            children: ["" !== Pe.description && (0, de.jsx)("div", {
              className: "CreatorPurchaseSuccessDescription",
              children: Pe.description
            }), (0, de.jsx)("div", {
              className: "CreatorPurchaseSuccessOk",
              ...ye,
              children: (0, de.jsx)(ue.m, {
                padDefaultFocus: !0,
                onClick: () => {
                  Ne.takeClick() && Me()
                },
                children: qe("creatorPurchase:ok")
              })
            })]
          })]
        })]
      })
    }

    function ZP(ee) {
      const {
        prompt: Pe
      } = ee;
      let Ne = !1,
        Me = !1,
        qe = () => {},
        Qe = null;
      const xe = () => {
          Qe ??= function(ee) {
            const Pe = new He(VP, (() => performance.now())),
              Ne = ye.NotificationProvider.showCustomPopup({
                body: Ne => (0, de.jsx)(SP, {
                  prompt: ee,
                  gate: Pe,
                  close: Ne
                }),
                middleScreenPopupContainerClassName: "CreatorPurchaseSuccessScreen",
                middleScreenPopupClassName: "CreatorPurchaseSuccessPopup",
                disableExitButton: !0,
                dismiss: () => {
                  Pe.isReady() && Ne.tearDownNotification()
                },
                unlockPointerKey: "CreatorPurchaseSuccess"
              });
            return Ne.tearDownNotification
          }(Pe)
        },
        Re = () => {
          Me || qe()
        };

      function Le(ee) {
        return async Pe => {
          Me = !0;
          try {
            const Me = await ee(Pe);
            return "purchased" === Me && (Ne = !0, xe(), qe()), Me
          } finally {
            Me = !1
          }
        }
      }
      const me = ye.NotificationProvider.showCustomPopup({
        body: Pe => {
          qe = Pe;
          const Ne = () => {
            Pe(), (0, te.c)()
          };
          return "membership" === ee.kind ? (0, de.jsx)(HP, {
            prompt: ee.prompt,
            buy: Le(ee.buy),
            onOpenMemberCores: () => {
              Pe(), (0, se.d)(ee.prompt)
            },
            onLogIn: Ne
          }) : (0, de.jsx)(ce, {
            prompt: ee.prompt,
            buy: Le(ee.buy),
            onLogIn: Ne,
            onOpenStore: () => {
              Pe(), (0, le.o)({
                mode: "self",
                source: "creatorPurchase"
              })
            }
          })
        },
        middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
        dismiss: Re,
        onExitButton: Re,
        unlockPointerKey: "CreatorPurchase"
      });
      return {
        result: me.getResult().then((() => (Ne || (0, Ye.reportAnalyticsClick)({
          id: "creator_purchase.decline",
          value: Pe.sku
        }), Ne ? "purchased" : "declined"))),
        showSuccess: xe,
        close: () => {
          var ee;
          me.tearDownNotification(), null === (ee = Qe) || void 0 === ee || ee()
        }
      }
    }
    const jP = 24e4;
    let KP = null;

    function zP(ee, Pe) {
      const Ne = ee.waitingBuy;
      ee.waitingBuy = null, null === Ne || void 0 === Ne || Ne.settle(Pe)
    }

    function WP(ee, Pe) {
      Me.gameBridge.send("answerCreatorPurchase", {
        pQ: ee,
        accepted: !0,
        AQ: Pe
      })
    }

    function kP(ee) {
      Me.gameBridge.send("answerCreatorPurchase", {
        pQ: ee,
        accepted: !1,
        AQ: 0
      })
    }

    function DP(ee) {
      return "notEnoughCores" === ee || "alreadyMember" === ee ? (console.warn(`Creator purchase: a product prompt got the membership state ${ee}`), "failed") : ee
    }

    function JP(ee) {
      return "notEnough" === ee ? (console.warn("Creator purchase: a membership prompt got the product state notEnough"), "failed") : ee
    }

    function vP(ee, Pe) {
      const Ne = {
          sku: ee.cpSku,
          name: ee.cpName,
          description: ee.cpDescription,
          icon: ee.cpIcon,
          price: ee.cpPrice,
          gameName: ee.cpGameName,
          isTest: ee.cpIsTest
        },
        Me = ee => Ne => function(ee, Pe, Ne) {
          return new Promise((Me => {
            const qe = setTimeout((() => {
              console.warn(`Creator purchase: no answer to Buy on prompt ${ee.pQ}`), zP(ee, "failed")
            }), jP);
            ee.waitingBuy = {
              AQ: Pe,
              settle: ee => {
                clearTimeout(qe), Me(Ne(ee))
              }
            }, WP(ee.pQ, Pe)
          }))
        }(Pe, Ne, ee);
      return "product" === ee.cpProductKind ? {
        kind: "product",
        prompt: Ne,
        buy: Me(DP)
      } : {
        kind: "membership",
        prompt: Ne,
        buy: Me(JP)
      }
    }

    function pP(ee) {
      const Pe = ee;
      "prompt" === Pe.cpMsg ? function(ee) {
        var Pe;
        if ((null === (Pe = KP) || void 0 === Pe ? void 0 : Pe.pQ) === ee.cpPromptId) return void(KP.declined ? kP(KP.pQ) : null !== KP.waitingBuy && WP(KP.pQ, KP.waitingBuy.AQ));
        const Ne = {
            pQ: ee.cpPromptId,
            close: () => {},
            showSuccess: () => {},
            ended: !1,
            declined: !1,
            waitingBuy: null
          },
          Me = ZP(vP(ee, Ne));
        Ne.close = Me.close, Ne.showSuccess = Me.showSuccess, KP = Ne, (0, qe.e)((() => {
          Ne.ended = !0, Me.close(), zP(Ne, "failed"), KP === Ne && (KP = null)
        })), Me.result.then((ee => {
          "declined" !== ee || Ne.ended || (Ne.declined = !0, kP(Ne.pQ))
        }))
      }(Pe) : "state" === Pe.cpMsg ? function(ee) {
        const {
          cpPromptId: Pe,
          cpState: Ne
        } = ee, Me = KP, qe = "notEnough" === Ne || "notEnoughCores" === Ne;
        (null === Me || void 0 === Me ? void 0 : Me.pQ) !== Pe || Me.ended || qe && null === Me.waitingBuy || (qe || (Me.ended = !0), "closed" === Ne || null === Me.waitingBuy ? Me.close() : "purchased" === Ne && Me.showSuccess(), zP(Me, "closed" === Ne ? "failed" : Ne))
      }(Pe) : console.warn("Creator purchase: unknown game message", ee)
    }
  },
  10104: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe
    });
    var Me = Ne(1535);

    function qe(ee, Pe, Ne) {
      return (0, Me.g)(ee, Pe, function(ee) {
        return 6e4 * Math.ceil(ee / 6e4)
      }(Ne), {
        month: "short",
        day: "numeric"
      })
    }
  },
  10040: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Qe,
      f: () => Re,
      h: () => xe
    });
    var Me = Ne(64),
      qe = Ne(4628),
      ye = Ne(2006),
      Ye = Ne(2212),
      te = Ne(1458),
      le = Ne(1464);
    class se extends qe.c {
      constructor() {
        super("MemberCore delegations", ((ee, Pe) => ye.c.makeSocialApiRequest("/social/membercores/mine", ee, {}, {
          retries: Pe ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(Ye.d, "memberships")
      }
      async end(ee) {
        const Pe = {
            delegationId: ee
          },
          Ne = await this.send("/social/membercores/end", Pe);
        return "ended" === Ne.outcome && this.refresh(), Ne
      }
      async endLockNow(ee) {
        const Pe = {
          delegationId: ee
        };
        await this.send("/social/membercores/end-lock-now", Pe), this.refresh()
      }
      async send(ee, Pe) {
        return await ye.c.makeSocialApiRequest(ee, await le.userContextManager.getCurrentUserContext(), Pe, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const Qe = new se;

    function xe() {
      const {
        userContext: ee
      } = (0, te.d)();
      (0, Me.useEffect)((() => Qe.refetchWhileShown()), []);
      const Pe = (0, qe.i)(Qe, !0);
      return Pe.accountId === ee.whamm ? Pe : {
        ...Pe,
        data: null
      }
    }

    function Re(ee, Pe) {
      return null !== ee && 0 === ee.ownedCores && Pe.loaded && null === Pe.subscription
    }
  },
  10047: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => te,
      d: () => le,
      g: () => ye,
      h: () => Ye,
      i: () => qe
    });
    var Me = Ne(2775);

    function qe(ee, Pe) {
      var Ne;
      return null !== (Ne = ee.find((ee => ee.cores >= Pe))) && void 0 !== Ne ? Ne : null
    }

    function ye(ee) {
      return ee.flatMap((ee => {
        const Pe = (0, Me.t)(ee.productId);
        return null === Pe ? (console.warn(`Billing: the MemberCores placement sells ${ee.productId}, which is no MemberCore plan`), []) : [{
          cores: Pe,
          pkg: ee
        }]
      })).sort(((ee, Pe) => ee.cores - Pe.cores))
    }
    const Ye = {
      entitlementId: Me.p,
      placementId: Me.x
    };

    function te(ee) {
      return ee.flatMap((ee => {
        const Pe = (0, Me.t)(ee);
        return null === Pe ? (console.warn(`Billing: a MemberCore subscription can change to ${ee}, which is no MemberCore plan`), []) : [Pe]
      }))
    }

    function le(ee, Pe) {
      return ee.filter((ee => Pe.includes(ee.cores)))
    }
  },
  10064: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => xe,
      f: () => Qe,
      h: () => se,
      k: () => te
    });
    var Me = Ne(4728),
      qe = Ne(2763),
      ye = Ne(1136),
      Ye = Ne(4724);
    const te = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function le(ee, Pe) {
      return null !== Pe && void 0 !== Pe ? Pe : Me.i[ee]
    }

    function se(ee, Pe) {
      const Ne = Object.values(ee.subscriptions).find((ee => ee.store === Pe && !(0, Me.h)(ee.status)));
      return void 0 === Ne ? null : le(Pe, Ne.managementUrl)
    }

    function Qe(ee, Pe) {
      let {
        store: Ne,
        managementUrl: ye
      } = ee;
      if (!(0, Me.g)(Ne)) return null;
      return {
        store: Ne,
        url: Ne === Pe || !(0, qe.e)(Pe) ? le(Ne, ye) : null
      }
    }
    async function xe() {
      try {
        return function(ee) {
          const Pe = new Map;
          for (const {
              store: Ne,
              status: qe,
              autoRenewStatus: ye,
              managementUrl: Ye
            }
            of Object.values(ee.subscriptions)) !(0, Me.g)(Ne) || (0, Me.h)(qe) || "willNotRenew" === ye || Pe.has(Ne) || Pe.set(Ne, le(Ne, Ye));
          return Array.from(Pe, (ee => {
            let [Pe, Ne] = ee;
            return {
              store: Pe,
              managementUrl: Ne
            }
          }))
        }(await (0, ye.m)((0, Ye.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (ee) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", ee), null
      }
    }
  },
  10070: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ye
    });
    var Me = Ne(4728),
      qe = Ne(141);

    function ye(ee, Pe, Ne) {
      const ye = (0, qe.e)(ee.entitlements, Pe);
      return void 0 === ye || null === ye.expiresAt || (0, Me.f)(ye) <= Ne ? null : ye.willRenew && null === ye.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(ye.expiresAt, Ne)
      } : {
        renews: !1,
        at: (0, Me.f)(ye)
      }
    }
  },
  10053: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Le,
      h: () => xe,
      j: () => Qe
    });
    var Me = Ne(64),
      qe = Ne(2775),
      ye = Ne(2742),
      Ye = Ne(10047),
      te = Ne(5281);

    function le(ee) {
      return null !== ee && ee.info.store === (0, ye.getBillingStore)()
    }

    function se(ee) {
      return (0, Me.useMemo)((() => null === ee ? [] : (0, Ye.c)(ee)), [ee])
    }

    function Qe(ee) {
      let {
        subscription: Pe,
        reload: Ne
      } = ee;
      const Me = se(le(Pe) ? Pe.actions.changeTo : null);
      return null === Pe || 0 === Me.length ? null : {
        subscription: Pe,
        levels: Me,
        reload: Ne
      }
    }

    function xe(ee) {
      var Pe;
      let {
        subscription: Ne
      } = ee;
      const Me = le(Ne),
        ye = se(Me ? Ne.actions.changeAtRenewalTo : null),
        Ye = Me ? Ne.info.pendingProductId : null,
        te = null === Ye ? null : null !== (Pe = (0, qe.t)(Ye)) && void 0 !== Pe ? Pe : null;
      return null === Ne || 0 === ye.length && null === te ? null : {
        subscription: Ne,
        levels: ye,
        movingTo: te
      }
    }
    const Re = {
      placementId: qe.x,
      plan: {
        item: qe.x
      },
      loadPreview: null
    };

    function Le(ee) {
      const Pe = (0, ye.useMemberCorePlansSold)(),
        {
          offer: Ne,
          purchaseUnderWay: Me,
          notice: qe,
          subscribeHeld: le,
          mountedRef: se,
          checkOut: Qe,
          retry: xe
        } = (0, te.j)(Re, ee);
      let Le = null;
      return Pe && "unavailable" !== (null === Ne || void 0 === Ne ? void 0 : Ne.kind) ? "loaded" === (null === Ne || void 0 === Ne ? void 0 : Ne.kind) && (Le = (0, Ye.g)(Ne.packages)) : Le = [], {
        plans: Le,
        loadFailed: Pe && "loadFailed" === (null === Ne || void 0 === Ne ? void 0 : Ne.kind),
        retry: xe,
        purchaseUnderWay: Me || le,
        notice: qe,
        subscribePlan: function(ee, Pe) {
          return Qe(ee.pkg, Pe)
        },
        changePlan: async function(ee, Pe, Ne) {
          const Me = await Qe(Pe.pkg, Ne, ee.subscription.key);
          return se.current && "completed" === (null === Me || void 0 === Me ? void 0 : Me.kind) && ee.reload(), Me
        }
      }
    }
  },
  10058: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Se
    });
    var Me = Ne(64),
      qe = Ne(4736),
      ye = Ne(4728),
      Ye = Ne(141),
      te = Ne(2991),
      le = Ne(1458),
      se = Ne(2212),
      Qe = Ne(846),
      xe = Ne(1590),
      Re = Ne(4169),
      Le = Ne(2742),
      me = Ne(4765),
      he = Ne(4772),
      ue = Ne(10064),
      He = Ne(10070),
      Xe = Ne(4720),
      de = Ne(4724);
    const Ve = {
      cancel: !1,
      resume: !1,
      manage: !1,
      changeTo: [],
      changeAtRenewalTo: [],
      cancelChangeAtRenewal: !1
    };

    function Fe() {
      (0, te.h)({
        titleKey: "payments:logInToManageSubscription"
      })
    }

    function Se(ee, Pe) {
      var Ne;
      const {
        userContext: te
      } = (0, le.d)(), Se = (0, Le.usePurchasesAllowed)(), Ze = Pe && Se, je = null !== (Ne = null === ee || void 0 === ee ? void 0 : ee.placementId) && void 0 !== Ne ? Ne : null, [Ke, ze] = (0, Me.useState)(null), [We, ke] = (0, Me.useState)(!1), [De, Je] = (0, Me.useState)(!1), [ve, pe] = (0, Me.useState)(null), [Ae, ne] = (0, Me.useState)(0);
      (0, Me.useEffect)((() => {
        if (!Ze) return;
        let ee = !1;
        const Pe = () => {
          Promise.all([(0, de.getBillingClient)().getSubscriptions(), null === je ? [] : (0, Xe.k)(je)]).then((Pe => {
            let [Ne, Me] = Pe;
            ee || (ze({
              for: te,
              answer: Ne,
              packages: Me
            }), ke(!1))
          }), (Pe => {
            console.error("Billing: loading the player's subscriptions failed:", Pe), ee || ke(!0)
          }))
        };
        Pe();
        const Ne = se.d.addRefetchListener("billing", Pe);
        return () => {
          ee = !0, Ne()
        }
      }), [Ze, te, je, Ae]);
      const Ue = Ze && null !== ee && null !== Ke && Ke.for === te,
        we = Ue ? function(ee, Pe, Ne, Me) {
          var qe, te, le;
          const {
            customerInfo: se,
            actions: Qe
          } = ee, xe = (0, Ye.e)(se.entitlements, Pe), Re = (0, He.b)(se, Pe, Me);
          if (void 0 === xe || null === Re) return null;
          const me = Object.entries(se.subscriptions).find((ee => {
            let [, Pe] = ee;
            return Pe.productId === xe.productId && Pe.store === xe.store && !(0, ye.h)(Pe.status)
          }));
          if (void 0 === me) return null;
          const [he, Xe] = me, de = (0, Le.getBillingStore)(), Fe = null !== (qe = Xe.pendingProductId) && void 0 !== qe ? qe : Xe.productId, Se = Xe.store === de && null !== (te = Ne.find((ee => ee.productId === Fe))) && void 0 !== te ? te : null;
          return {
            key: he,
            info: Xe,
            actions: null !== (le = (0, Ye.e)(Qe, he)) && void 0 !== le ? le : Ve,
            date: Re,
            pkg: Se,
            storePage: (0, ue.f)(Xe, de)
          }
        }(Ke.answer, ee.entitlementId, Ke.packages, Date.now()) : null;

      function Ee() {
        return !(0, Le.sessionActsForAccount)(te) && (Fe(), !0)
      }

      function Te(ee) {
        ee instanceof qe.b && "loginRequired" === ee.code ? Fe() : pe(function(ee) {
          if (!(ee instanceof qe.b)) return console.error("Billing: changing a subscription failed:", ee), "store:subscriptionChangeFailed";
          switch (ee.code) {
            case "storeUnavailable":
              return console.warn("Billing: the store didn't take a subscription change:", ee), "store:subscriptionStoreUnavailable";
            case "subscriptionActionUnavailable":
              return console.warn("Billing: a subscription action billing no longer offers:", ee), "store:subscriptionActionUnavailable";
            default: {
              const Pe = (0, me.q)(ee);
              return null === Pe && console.error("Billing: changing a subscription failed:", ee), null !== Pe && void 0 !== Pe ? Pe : "store:subscriptionChangeFailed"
            }
          }
        }(ee))
      }
      const oe = Ze && null !== ee && We;
      return {
        subscription: we,
        loaded: Ue,
        loading: Ze && null !== ee && !Ue && !oe,
        loadFailed: oe,
        busy: De,
        errorKey: ve,
        change: async function(ee, Pe) {
          if (null === we || De || Ee()) return !1;
          if (void 0 !== Pe && !await Pe()) return !1;
          Je(!0), pe(null);
          try {
            const Pe = await
            function(ee, Pe) {
              const Ne = (0, de.getBillingClient)();
              switch (Pe) {
                case "cancel":
                  return Ne.cancelSubscription(ee);
                case "resume":
                  return Ne.resumeSubscription(ee);
                default:
                  return Ne.changeSubscriptionAtRenewal(ee, Pe.changeAtRenewalTo)
              }
            }(we.key, ee);
            return ze((ee => null === ee ? null : {
              ...ee,
              for: te,
              answer: Pe
            })), (0, he.h)(), !1
          } catch (Ne) {
            return Te(Ne), !0
          } finally {
            Je(!1)
          }
        },
        openManagePage: async function() {
          if (null === we || De || Ee()) return;
          const ee = (0, Qe.isDiscordClient)() ? null : window.open("", "_blank");
          Je(!0), pe(null);
          try {
            const Pe = await (0, de.getBillingClient)().subscriptionManagementUrl(we.key, xe.h.get().getCurrentLanguageCode());
            null === ee ? await (0, Re.e)(Pe) : (ee.opener = null, ee.location.href = Pe)
          } catch (Pe) {
            null === ee || void 0 === ee || ee.close(), Te(Pe)
          } finally {
            Je(!1)
          }
        },
        reload: function() {
          ke(!1), ne((ee => ee + 1))
        }
      }
    }
  },
  9722: (ee, Pe, Ne) => {
    function Me(ee) {
      let Pe = ye[ee];
      const Ne = ee.split(" ");
      if (Ne.splice(Ne.length - 2, 2), Ne.length > 0) {
        const ee = Ne.join(" "),
          Me = qe[ee];
        Me && (Pe = Me)
      }
      return Pe
    }
    Ne.d(Pe, {
      c: () => ye,
      g: () => Me
    });
    const qe = {
        Black: [29, 29, 33],
        Red: [176, 46, 38],
        Green: [94, 124, 22],
        Brown: [131, 84, 50],
        Blue: [60, 68, 170],
        Purple: [137, 50, 184],
        Cyan: [22, 156, 156],
        "Light Gray": [157, 157, 151],
        Gray: [71, 79, 82],
        Pink: [243, 139, 170],
        Lime: [128, 199, 31],
        Yellow: [254, 216, 61],
        "Light Blue": [58, 179, 218],
        Magenta: [199, 78, 189],
        Orange: [249, 128, 29],
        White: [249, 255, 254]
      },
      ye = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  9924: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me
    });
    const Me = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  },
  9709: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => me,
      i: () => he,
      m: () => xe,
      o: () => Re
    });
    var Me = Ne(9714),
      qe = Ne(9731),
      ye = Ne(9722),
      Ye = Ne(141);
    const te = new Set(["Air", "Unloaded", "temp"]),
      le = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      se = new Set(Me.h);

    function Qe(ee) {
      var Pe;
      return !te.has(ee) && !le.test(ee) && (null === (Pe = (0, Ye.e)(qe.t, ee)) || void 0 === Pe ? void 0 : Pe.name) === ee
    }

    function xe(ee) {
      return se.has(ee)
    }

    function Re(ee) {
      return Qe(ee) || xe(ee)
    }
    let Le = null;

    function me() {
      return Le ??= Object.keys(qe.t).filter(Qe).sort(((ee, Pe) => Number(void 0 === qe.t[ee].type) - Number(void 0 === qe.t[Pe].type))), Le
    }

    function he(ee) {
      var Pe, Ne;
      return ("GrayscaleArmour" === (null === (Pe = (0, Ye.e)(qe.t, ee)) || void 0 === Pe ? void 0 : Pe.type) || Object.hasOwn(ye.c, ee)) && null !== (Ne = (0, ye.g)(ee)) && void 0 !== Ne ? Ne : null
    }
  },
  9714: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me,
      h: () => qe
    });
    const Me = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "minus", "minus-square", "mitten", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      qe = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "minus", "mitten", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wifi", "wrench", "x", "xmark"]
  },
  9878: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe,
      g: () => ye
    });
    var Me = Ne(9787);
    const qe = "Air",
      ye = Object.freeze(new Me.g(qe, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);