export const id = 302;
export const ids = [302];
export const modules = {
  41657: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => YP
    });
    var Me = Ne(64),
      qe = Ne(2034);
    const ye = "newPlayerDeal",
      Ye = 36e5,
      te = [4, 12, 20, 20, 30];
    const le = 12 * Ye;

    function se(ee) {
      return ee - le
    }

    function Qe(ee, Pe, Ne) {
      const Me = se(Ne);
      return Pe >= Me && Pe < Ne && (null === ee.lastShownAt || ee.lastShownAt < Me)
    }

    function xe(ee, Pe) {
      const {
        arrival: Ne,
        now: Me,
        endsAt: qe,
        playedOnDevice: ye
      } = Pe;
      return !(Me >= qe || !ye) && (!(!Qe(ee, Me, qe) && 0 !== ee.shownCount && null !== ee.lastShownAt) || "open" === Ne && Me - ee.lastShownAt >= (le = ee.shownCount, te[Math.min(Math.max(le, 1), te.length) - 1] * Ye));
      var le
    }
    var Re = Ne(449),
      Le = Ne(1993),
      me = Ne(23),
      he = Ne(2197),
      ue = Ne(2742),
      He = Ne(4720),
      Xe = Ne(4724),
      de = Ne(2670),
      Ve = Ne(1541),
      Fe = Ne(1464);
    var Se = Ne(1834),
      Ze = Ne(37),
      je = Ne(1235),
      Ke = Ne(3189),
      ze = Ne(4534),
      We = Ne(1838),
      ke = Ne(4541),
      De = Ne(3235),
      Je = Ne(1458),
      ve = Ne(6793),
      pe = Ne(4590),
      Ae = Ne(4593),
      ne = Ne(1535),
      Ue = Ne(1974),
      we = Ne(1658),
      Ee = Ne(5044),
      Te = Ne(39034),
      oe = Ne(4598),
      ge = Ne(39045),
      Ge = Ne(1411);

    function re(ee) {
      let {
        shownView: Pe,
        close: Ne,
        shownAt: qe
      } = ee;
      const {
        t: ye
      } = (0, ne.D)(), Ye = (0, pe.V)(), {
        purchaseUnderWay: te,
        notice: le,
        needsLogin: se,
        buyPack: Qe
      } = (0, ge.i)("popup", (() => {
        Ne(!1)
      })), xe = null === Ye;
      (0, Me.useEffect)((() => {
        xe && Ne(!1)
      }), [xe, Ne]);
      const Re = null !== Ye && void 0 !== Ye ? Ye : Pe;
      (0, Me.useLayoutEffect)((() => {
        qe.current = performance.now()
      }), [qe]);
      const Le = ee => {
        (0, oe.j)(qe.current, performance.now()) || ee()
      };
      return (0, Ge.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, Ge.jsx)(we.b, {
          children: ye("newPlayerDeal:title")
        }), (0, Ge.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: ye("newPlayerDeal:samePrice")
        }), (0, Ge.jsx)(Te.b, {
          className: "NewPlayerDealClockBig",
          endsAt: Re.endsAt,
          children: (0, Ge.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: ye("newPlayerDeal:limit")
          })
        }), (0, Ge.jsx)(Te.f, {
          view: Re,
          needsLogin: se,
          busy: te,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: ee => {
            Le((() => {
              Qe(Re, ee)
            }))
          }
        }), (0, Ge.jsx)(Ee.c, {
          notice: le,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        }), (0, Ge.jsx)(Ue.i, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            Le((() => {
              Ne(!0)
            }))
          },
          children: ye("newPlayerDeal:noThanks")
        })]
      })
    }

    function Be(ee) {
      let {
        arm: Pe,
        children: Ne
      } = ee;
      return (0, Me.useEffect)((() => {
        (0, pe.N)(!0)
      }), []), (0, pe.Z)(Pe, "popup"), Ne
    }

    function Ce(ee) {
      let Pe = null;
      const Ne = {
        current: 1 / 0
      };
      let Me = () => {};
      Se.NotificationProvider.showCustomPopup({
        body: qe => (Me = qe, (0, Ge.jsx)(Be, {
          arm: ee.arm,
          children: (0, Ge.jsx)(re, {
            shownView: ee,
            close: ee => {
              Pe ??= ee, qe()
            },
            shownAt: Ne
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, oe.j)(Ne.current, performance.now()) || Me()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((Ne => {
        (0, pe.N)(!1), !1 !== Pe && "notificationTornDown" !== Ne && (0, pe.G)("new_player_deal.close", (0, oe.d)(ee.arm, "popup"))
      }))
    }
    const fe = 2500,
      Ie = 6e4;
    const ie = 500,
      Oe = 6e4;

    function ce(ee) {
      const Pe = Date.now() + Oe;
      return new Promise((Ne => {
        const Me = () => {
          ee() ? (0, ke.e)() || Se.NotificationProvider.hasPopup() || (0, We.o)() || (0, pe.r)() || (0, he.u)() ? Date.now() > Pe ? Ne(!1) : setTimeout(Me, ie) : Ne(!0) : Ne(!1)
        };
        Me()
      }))
    }
    const ae = "newPlayerDealPointerDeferred_";
    let be = !1,
      eP = null;

    function PP(ee, Pe) {
      var Ne;
      return (null === (Ne = eP) || void 0 === Ne ? void 0 : Ne.accountId) === Pe && eP.shownCount === ee.shownCount
    }

    function NP(ee, Pe, Ne) {
      return !!PP(Pe, Ne) && (eP = null, (0, pe.z)(Ne), Ce(ee), !0)
    }
    async function MP(ee, Pe, Ne, Me) {
      if (be) return !1;
      let qe;
      be = !0;
      try {
        qe = await async function(ee) {
          const {
            newPlayerDeal: Pe,
            counted: Ne
          } = await (0, Fe.postJsonWithMetricsCookiesAndJsonResponse)(`${Ve.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: ee
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: Pe,
            counted: !0 === Ne
          }
        }(Pe.shownCount)
      } catch (ye) {
        return console.error("New player deal: counting a showing of its popup failed", ye), !1
      } finally {
        be = !1
      }
      return (0, pe.R)(Ne, qe.newPlayerDeal), qe.counted && null !== qe.newPlayerDeal && (eP = {
        accountId: Me,
        shownCount: qe.newPlayerDeal.shownCount
      }, (0, Ke.e)() && NP(ee, qe.newPlayerDeal, Me)), !0
    }
    let qP = null;

    function yP(ee, Pe, Ne, ye, Ye) {
      var te;
      const {
        gameState: le
      } = (0, me.m)(["gameState"]), Le = (0, Ke.c)(le, (0, qe.s)().pathname), {
        pointing: he
      } = (0, ze.j)(), ue = (0, Me.useRef)(he);
      ue.current = he;
      const He = (0, Me.useRef)(ee);
      He.current = ee;
      const Xe = (0, Me.useRef)(Pe);
      Xe.current = Pe;
      const Ve = (0, Me.useRef)(Ne);
      Ve.current = Ne;
      const [Fe, Se] = (0, Me.useState)(null), We = (0, Me.useRef)(0), ke = (0, Me.useRef)(0), De = (0, Me.useRef)(!1), Je = (0, Me.useCallback)((ee => {
        "open" === function(ee) {
          const Pe = ee ? (0, je.getVisitSessionId)() : (0, je.peekVisitSessionId)(),
            Ne = null !== Pe && Pe === qP ? "return" : "open";
          return qP = Pe, Ne
        }(ee) && (De.current = !0), We.current++, Se({
          seq: We.current,
          kind: De.current ? "open" : "return"
        })
      }), []);
      (0, Me.useEffect)((() => {
        if (!Le) return void Se(null);
        Je(!0);
        const ee = () => {
          "visible" === document.visibilityState && Je(!0)
        };
        return document.addEventListener("visibilitychange", ee), () => {
          document.removeEventListener("visibilitychange", ee)
        }
      }), [Le, Je]);
      const ve = null !== (te = null === ee || void 0 === ee ? void 0 : ee.endsAt) && void 0 !== te ? te : null;
      (0, Me.useEffect)((() => {
        if (!Le || null === ve) return;
        const ee = se(ve) - Date.now();
        if (ee <= 0 || ee > de.e) return;
        const Pe = setTimeout((() => {
          Je(!1)
        }), ee);
        return () => {
          clearTimeout(Pe)
        }
      }), [Le, ve, Je]);
      const pe = null !== ee && null !== ye && null === Ye;
      (0, Me.useEffect)((() => {
        if (null === Fe || !pe || ke.current >= Fe.seq) return;
        const ee = () => We.current === Fe.seq && (0, Ke.e)(),
          Pe = setTimeout((() => {
            const Pe = He.current,
              Ne = Xe.current;
            if (null === Pe || null === Ne || !ee()) return;
            ke.current = Fe.seq;
            const Me = Date.now(),
              qe = PP(Ne, ye);
            if (!(qe || xe(Ne, {
                arrival: Fe.kind,
                now: Me,
                endsAt: Pe.endsAt,
                playedOnDevice: Ze.k.getItem(Re.Eb) > 0
              }))) return void(De.current = !1);
            const Ye = Qe(Ne, Me, Pe.endsAt);
            ce(ee).then((async ee => {
              const Pe = He.current;
              ee && null !== Pe && Xe.current === Ne && (!ue.current || Ye || function(ee, Pe) {
                return Ze.k.getItem(ae + ee) === Pe
              }(ye, Ne.shownCount) ? qe ? NP(Pe, Ne, ye) && (De.current = !1) : await MP(Pe, Ne, Ve.current, ye) && (De.current = !1) : function(ee, Pe) {
                Ze.k.setItem(ae + ee, Pe)
              }(ye, Ne.shownCount))
            }))
          }), fe);
        return () => {
          clearTimeout(Pe)
        }
      }), [Fe, pe, ye])
    }

    function YP() {
      const {
        userContext: ee
      } = (0, Je.d)(), Pe = (0, ue.usePurchasesAllowed)(), [Ne, qe] = (0, Me.useState)(Ae.j);
      (0, Me.useEffect)((() => (qe((0, Ae.j)()), (0, Ae.l)(qe))), []);
      const Ye = (0, pe.c)(ee);
      ! function(ee, Pe, Ne) {
        const [qe, Ye] = (0, Me.useState)(0);
        (0, Me.useEffect)((() => {
          if (!Pe || null === ee) return;
          if (null !== Ne) return void(0, pe.J)(ee, (0, Ae.e)());
          if (null !== (0, pe.i)(ee)) return;
          let Me, qe = !1;
          return (0, Xe.getBillingClient)().getOfferings(ye).then((Pe => {
            let {
              offering: Ne
            } = Pe;
            (0, pe.J)(ee, null === Ne ? [] : Ne.packages.filter(He.g))
          }), (ee => {
            console.error("New player deal: loading its prices failed", ee), qe || (Me = setTimeout((() => {
              Ye((ee => ee + 1))
            }), Ie))
          })), () => {
            qe = !0, clearTimeout(Me)
          }
        }), [ee, Pe, Ne, qe])
      }(Ye, null !== (0, pe.j)(ee) && (Pe || null !== Ne), Ne);
      const te = (0, pe.V)();
      return yP(te, (0, pe.j)(ee), ee, Ye, Ne),
        function() {
          const {
            userContext: ee
          } = (0, Je.d)(), {
            gameState: Pe
          } = (0, me.m)(["gameState"]);
          (0, Me.useEffect)((() => {
            if ("landingPage" !== Pe || !ee.isLoggedIn()) return;
            const Ne = (0, pe.g)(ee),
              Me = (0, De.B)((ee => Ne.includes(ee.item)));
            null !== Me && ((0, Le.reportAnalyticsClick)({
              id: "store.login_resume",
              value: Me.item
            }), (0, De.o)({
              mode: "self",
              source: "loginResume",
              highlight: Me.item
            }))
          }), [ee, Pe])
        }(),
        function(ee, Pe, Ne) {
          const qe = (0, Me.useRef)(null);
          (0, Me.useEffect)((() => {
            if (null === Ne || null === ee || null === Pe || qe.current === Ne) return;
            qe.current = Ne;
            const Me = ee.packs[0].pack;
            switch (Ne.show) {
              case "popup":
                (0, pe.z)(Pe), Ce(ee);
                break;
              case "store":
                (0, De.o)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, De.o)({
                  mode: "self",
                  source: "loginResume",
                  highlight: Me.packageId
                });
                break;
              case "bought":
                (0, De.o)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, pe.v)(Pe), (0, ge.e)(Me.gems);
                break;
              case "gift":
                (0, De.o)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, ve.g)()
            }
          }), [Ne, ee, Pe])
        }(te, Ye, Ne), null
    }
  },
  39034: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => he,
      f: () => He
    });
    Ne(39039);
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(1535),
      te = Ne(1623),
      le = Ne(1974),
      se = Ne(4609),
      Qe = Ne(1874),
      xe = Ne(4217),
      Re = Ne(5013),
      Le = Ne(3237),
      me = Ne(1411);

    function he(ee) {
      let {
        endsAt: Pe,
        className: Ne,
        children: Me
      } = ee;
      return (0, me.jsxs)(te.e, {
        level: 2,
        as: "span",
        className: ye()("NewPlayerDealClock", Ne),
        children: [(0, me.jsx)(Qe.b, {
          name: "hourglass"
        }), (0, me.jsx)(se.e, {
          toTime: Pe
        }), Me]
      })
    }

    function ue(ee) {
      let {
        offered: Pe,
        needsLogin: Ne,
        busy: Me,
        highlight: qe,
        lit: se,
        onBuy: Qe
      } = ee;
      const {
        t: he
      } = (0, Ye.D)(), {
        pack: ue
      } = Pe, He = (0, Re.g)(Pe.package), Xe = he("newPlayerDeal:split", {
        usual: ue.usualGems.toLocaleString(),
        bonus: (ue.gems - ue.usualGems).toLocaleString()
      });
      return (0, me.jsxs)(te.e, {
        level: 2,
        className: ye()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: qe
        }),
        children: [(0, me.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [se && (0, me.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, me.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, me.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, me.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, me.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, me.jsx)("img", {
            src: Le.b[Pe.tier],
            alt: "",
            draggable: !1
          }), (0, me.jsx)(te.e, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: he("newPlayerDeal:tag")
          })]
        }), (0, me.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, me.jsx)(xe.d, {
            className: "NewPlayerDealPackAmount",
            amount: ue.gems
          }), se && (0, me.jsx)(te.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: Xe
          }), !se && (0, me.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: Xe
          })]
        }), (0, me.jsx)(le.m, {
          className: "NewPlayerDealBuy",
          loading: Me,
          onClick: Qe,
          ariaLabel: he("newPlayerDeal:buyLabel", {
            amount: ue.gems.toLocaleString(),
            price: He
          }),
          children: he(Ne ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: He
          })
        })]
      })
    }

    function He(ee) {
      let {
        view: Pe,
        needsLogin: Ne,
        busy: qe,
        highlight: le,
        lit: se = !1,
        limitBelow: Qe = !0,
        onBuy: xe
      } = ee;
      const {
        t: Re
      } = (0, Ye.D)();
      return (0, me.jsxs)("div", {
        className: ye()("NewPlayerDealPacks", Pe.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [Pe.packs.map(((ee, Pe) => (0, me.jsxs)(Me.Fragment, {
          children: [Pe > 0 && (0, me.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, me.jsx)("i", {})
          }), (0, me.jsx)(ue, {
            offered: ee,
            needsLogin: Ne,
            busy: qe,
            highlight: le === ee.pack.packageId,
            lit: se,
            onBuy: () => {
              xe(ee)
            }
          })]
        }, ee.pack.packageId))), Qe && (0, me.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, me.jsx)(te.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: Re("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  39045: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ze,
      i: () => Ke
    });
    Ne(39039);
    var Me = Ne(4697),
      qe = Ne(1993),
      ye = Ne(4682),
      Ye = Ne(4740),
      te = Ne(4811),
      le = Ne(4724),
      se = Ne(1535),
      Qe = Ne(1834),
      xe = Ne(1458),
      Re = Ne(1974),
      Le = Ne(1874),
      me = Ne(4217),
      he = Ne(4620),
      ue = Ne(4757),
      He = Ne(4590),
      Xe = Ne(4593),
      de = Ne(4598),
      Ve = Ne(1411);
    const Fe = new te.c(le.getBillingClient, le.addPurchaseRecordListener);

    function Se(ee, Pe) {
      return (null === ee || !(0, He.o)(ee)) && ((0, qe.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${Pe.pack.packageId}`
      }), null !== ee && (0, He.v)(ee), (0, ue.t)() || Ze(Pe.pack.gems), !0)
    }

    function Ze(ee) {
      Qe.NotificationProvider.showCustomPopup({
        body: Pe => (0, Ve.jsx)(je, {
          gems: ee,
          close: Pe
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function je(ee) {
      let {
        gems: Pe,
        close: Ne
      } = ee;
      const {
        t: Me
      } = (0, se.D)();
      return (0, Ve.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, Ve.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, Ve.jsx)(Le.b, {
            name: "circle-check"
          }), (0, Ve.jsx)(me.d, {
            amount: Pe
          }), (0, Ve.jsx)("span", {
            children: Me("newPlayerDeal:added")
          })]
        }), (0, Ve.jsx)(Re.m, {
          className: "NewPlayerDealAddedOk",
          onClick: Ne,
          children: Me("general:ok")
        })]
      })
    }

    function Ke(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: Ne
      } = (0, xe.d)(), qe = (ee, Ne) => {
        Pe(), (0, ye.c)(ee, Ne, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: te,
        notice: se,
        buy: Qe
      } = (0, Ye.e)(qe), Re = (0, le.usePageBillingEligible)(Ne), Le = (0, Xe.j)(), me = null === Le ? !Re : Le.guest && !Ne.isLoggedIn();
      return {
        purchaseUnderWay: te,
        notice: se,
        needsLogin: me,
        buyPack: function(Pe, ye) {
          (0, He.G)("new_player_deal.buy", (0, de.d)(Pe.arm, ee, ye.pack.packageId)), null === Le ? Qe(function(ee) {
            return {
              sku: ee.pack.packageId,
              tier: ee.tier,
              amount: ee.pack.gems,
              bonusPercent: 0,
              package: ee.package
            }
          }(ye), null, "newPlayerDeal", {
            followPending: !1
          }).then((ee => {
            ! function(ee, Pe, Ne) {
              const qe = (0, He.c)(Pe);
              switch (ee.kind) {
                case "completed":
                  Se(qe, Ne);
                  break;
                case "pending":
                case "blocked":
                  Fe.followForPage(ee.intentId, (() => {
                    he.premiumCurrencyWalletStore.refresh(), Se(qe, Ne)
                  }));
                  break;
                case "unknownPackage":
                  (0, He.R)(Pe, null);
                  break;
                case "failed":
                  ee.errorKey === Me.f.newPlayerDealUnavailable && (0, He.R)(Pe, null)
              }
            }(ee, Ne, ye)
          })) : me ? qe(ye.pack.packageId, null) : Se((0, He.c)(Ne), ye) && (0, ue.t)() && (0, ue.B)({
            amount: ye.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: ye.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  39039: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);