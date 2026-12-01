export const id = 243;
export const ids = [243];
export const modules = {
  38844: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => PM
    });
    var Be = Pe(59);
    const fe = "newPlayerDeal",
      Ee = 36e5,
      Ne = [4, 12, 20, 20, 30];
    const Qe = 12 * Ee;

    function Fe(ee) {
      return ee - Qe
    }

    function ge(ee, Me, Pe) {
      const Be = Fe(Pe);
      return Me >= Be && Me < Pe && (null === ee.lastShownAt || ee.lastShownAt < Be)
    }

    function Ue(ee, Me) {
      const {
        arrival: Pe,
        now: Be,
        endsAt: fe,
        playedOnDevice: Qe
      } = Me;
      return !(Be >= fe || !Qe) && (!(!ge(ee, Be, fe) && 0 !== ee.shownCount && null !== ee.lastShownAt) || "open" === Pe && Be - ee.lastShownAt >= (Fe = ee.shownCount, Ne[Math.min(Math.max(Fe, 1), Ne.length) - 1] * Ee));
      var Fe
    }
    var Ke = Pe(340),
      ke = Pe(1729),
      ie = Pe(24),
      de = Pe(3168),
      me = Pe(4315),
      Oe = Pe(4321),
      Re = Pe(2288),
      ue = Pe(1363),
      Ze = Pe(1276);
    var Se = Pe(1605),
      re = Pe(36),
      Ie = Pe(712),
      De = Pe(3710),
      be = Pe(1612),
      ve = Pe(3717),
      ne = Pe(3194),
      Ae = Pe(1272),
      ae = Pe(5258),
      oe = Pe(3752),
      we = Pe(3761),
      Je = Pe(1355),
      Xe = Pe(1702),
      le = Pe(4383),
      Ge = Pe(36219),
      Ve = Pe(3769),
      ye = Pe(36230),
      Le = Pe(1456);

    function Ce(ee) {
      let {
        shownView: Me,
        close: Pe,
        shownAt: fe
      } = ee;
      const {
        t: Ee
      } = (0, Je.A)(), Ne = (0, oe.W)(), {
        purchaseUnderWay: Qe,
        notice: Fe,
        needsLogin: ge,
        buyPack: Ue
      } = (0, ye.f)("popup", (() => {
        Pe(!1)
      })), Ke = null === Ne;
      (0, Be.useEffect)((() => {
        Ke && Pe(!1)
      }), [Ke, Pe]);
      const ke = null !== Ne && void 0 !== Ne ? Ne : Me;
      (0, Be.useLayoutEffect)((() => {
        fe.current = performance.now()
      }), [fe]);
      const ie = ee => {
        (0, Ve.l)(fe.current, performance.now()) || ee()
      };
      return (0, Le.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, Le.jsx)("div", {
          className: "NewPlayerDealPopupTitle",
          children: Ee("newPlayerDeal:title")
        }), (0, Le.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: Ee("newPlayerDeal:samePrice")
        }), (0, Le.jsx)(Ge.c, {
          className: "NewPlayerDealClockBig",
          endsAt: ke.endsAt
        }), (0, Le.jsx)(Ge.f, {
          view: ke,
          needsLogin: ge,
          busy: Qe,
          highlight: null,
          onBuy: ee => {
            ie((() => {
              Ue(ke, ee)
            }))
          }
        }), (0, Le.jsx)(le.e, {
          notice: Fe,
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, Le.jsx)(Xe.K, {
          className: "NewPlayerDealNoThanks",
          onClick: () => {
            ie((() => {
              Pe(!0)
            }))
          },
          children: Ee("newPlayerDeal:noThanks")
        })]
      })
    }

    function We(ee) {
      let {
        arm: Me,
        children: Pe
      } = ee;
      return (0, Be.useEffect)((() => {
        (0, oe.Q)(!0)
      }), []), (0, oe.Z)(Me, "popup"), Pe
    }

    function Ye(ee) {
      let Me = null;
      const Pe = {
        current: 1 / 0
      };
      let Be = () => {};
      Se.NotificationProvider.showCustomPopup({
        body: fe => (Be = fe, (0, Le.jsx)(We, {
          arm: ee.arm,
          children: (0, Le.jsx)(Ce, {
            shownView: ee,
            close: ee => {
              Me ??= ee, fe()
            },
            shownAt: Pe
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, Ve.l)(Pe.current, performance.now()) || Be()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((Pe => {
        (0, oe.Q)(!1), !1 !== Me && "notificationTornDown" !== Pe && (0, oe.L)("new_player_deal.close", (0, Ve.e)(ee.arm, "popup"))
      }))
    }
    const Te = 2500,
      xe = 6e4;
    const He = 500,
      qe = 6e4;

    function ze(ee) {
      const Me = Date.now() + qe;
      return new Promise((Pe => {
        const Be = () => {
          ee() ? (0, ve.h)() || Se.NotificationProvider.hasPopup() || (0, be.k)() || (0, oe.x)() || null !== ie.d.get("openEverythingMenuName") ? Date.now() > Me ? Pe(!1) : setTimeout(Be, He) : Pe(!0) : Pe(!1)
        };
        Be()
      }))
    }
    const pe = "newPlayerDealPointerDeferred_";
    let ce = !1,
      je = null;

    function se(ee, Me) {
      var Pe;
      return (null === (Pe = je) || void 0 === Pe ? void 0 : Pe.accountId) === Me && je.shownCount === ee.shownCount
    }

    function he(ee, Me, Pe) {
      return !!se(Me, Pe) && (je = null, (0, oe.D)(Pe), Ye(ee), !0)
    }
    async function te(ee, Me, Pe, Be) {
      if (ce) return !1;
      let fe;
      ce = !0;
      try {
        fe = await async function(ee) {
          const {
            newPlayerDeal: Me,
            counted: Pe
          } = await (0, Ze.postJsonWithMetricsCookiesAndJsonResponse)(`${ue.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: ee
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: Me,
            counted: !0 === Pe
          }
        }(Me.shownCount)
      } catch (Ee) {
        return console.error("New player deal: counting a showing of its popup failed", Ee), !1
      } finally {
        ce = !1
      }
      return (0, oe.S)(Pe, fe.newPlayerDeal), fe.counted && null !== fe.newPlayerDeal && (je = {
        accountId: Be,
        shownCount: fe.newPlayerDeal.shownCount
      }, "landingPage" === ie.d.get("gameState") && he(ee, fe.newPlayerDeal, Be)), !0
    }
    let eM = null;

    function MM(ee, Me, Pe, fe, Ee) {
      var Ne;
      const {
        gameState: Qe
      } = (0, ie.o)(["gameState"]), ke = "landingPage" === Qe, {
        pointing: de
      } = (0, De.j)(), me = (0, Be.useRef)(de);
      me.current = de;
      const Oe = (0, Be.useRef)(ee);
      Oe.current = ee;
      const ue = (0, Be.useRef)(Me);
      ue.current = Me;
      const Ze = (0, Be.useRef)(Pe);
      Ze.current = Pe;
      const [Se, be] = (0, Be.useState)(null), ve = (0, Be.useRef)(0), ne = (0, Be.useRef)(0), Ae = (0, Be.useRef)(!1), ae = (0, Be.useCallback)((ee => {
        "open" === function(ee) {
          const Me = ee ? (0, Ie.getVisitSessionId)() : (0, Ie.peekVisitSessionId)(),
            Pe = null !== Me && Me === eM ? "return" : "open";
          return eM = Me, Pe
        }(ee) && (Ae.current = !0), ve.current++, be({
          seq: ve.current,
          kind: Ae.current ? "open" : "return"
        })
      }), []);
      (0, Be.useEffect)((() => {
        if (!ke) return void be(null);
        ae(!0);
        const ee = () => {
          "visible" === document.visibilityState && ae(!0)
        };
        return document.addEventListener("visibilitychange", ee), () => {
          document.removeEventListener("visibilitychange", ee)
        }
      }), [ke, ae]);
      const oe = null !== (Ne = null === ee || void 0 === ee ? void 0 : ee.endsAt) && void 0 !== Ne ? Ne : null;
      (0, Be.useEffect)((() => {
        if (!ke || null === oe) return;
        const ee = Fe(oe) - Date.now();
        if (ee <= 0 || ee > Re.e) return;
        const Me = setTimeout((() => {
          ae(!1)
        }), ee);
        return () => {
          clearTimeout(Me)
        }
      }), [ke, oe, ae]);
      const we = null !== ee && null !== fe && null === Ee;
      (0, Be.useEffect)((() => {
        if (null === Se || !we || ne.current >= Se.seq) return;
        const ee = () => ve.current === Se.seq && "landingPage" === ie.d.get("gameState"),
          Me = setTimeout((() => {
            const Me = Oe.current,
              Pe = ue.current;
            if (null === Me || null === Pe || !ee()) return;
            ne.current = Se.seq;
            const Be = Date.now(),
              Ee = se(Pe, fe);
            if (!(Ee || Ue(Pe, {
                arrival: Se.kind,
                now: Be,
                endsAt: Me.endsAt,
                playedOnDevice: re.k.getItem(Ke.Yb) > 0
              }))) return void(Ae.current = !1);
            const Ne = ge(Pe, Be, Me.endsAt);
            ze(ee).then((async ee => {
              const Me = Oe.current;
              ee && null !== Me && ue.current === Pe && (!me.current || Ne || function(ee, Me) {
                return re.k.getItem(pe + ee) === Me
              }(fe, Pe.shownCount) ? Ee ? he(Me, Pe, fe) && (Ae.current = !1) : await te(Me, Pe, Ze.current, fe) && (Ae.current = !1) : function(ee, Me) {
                re.k.setItem(pe + ee, Me)
              }(fe, Pe.shownCount))
            }))
          }), Te);
        return () => {
          clearTimeout(Me)
        }
      }), [Se, we, fe])
    }

    function PM() {
      const {
        userContext: ee
      } = (0, Ae.c)(), Me = (0, de.usePurchasesAllowed)(), [Pe, Ee] = (0, Be.useState)(we.k);
      (0, Be.useEffect)((() => (Ee((0, we.k)()), (0, we.o)(Ee))), []);
      const Ne = (0, oe.e)(ee);
      ! function(ee, Me, Pe) {
        const [Ee, Ne] = (0, Be.useState)(0);
        (0, Be.useEffect)((() => {
          if (!Me || null === ee) return;
          if (null !== Pe) return void(0, oe.N)(ee, (0, we.f)());
          if (null !== (0, oe.m)(ee)) return;
          let Be, Ee = !1;
          return (0, Oe.getBillingClient)().getOfferings(fe).then((Me => {
            let {
              offering: Pe
            } = Me;
            (0, oe.N)(ee, null === Pe ? [] : Pe.packages.filter(me.isPricedPackage))
          }), (ee => {
            console.error("New player deal: loading its prices failed", ee), Ee || (Be = setTimeout((() => {
              Ne((ee => ee + 1))
            }), xe))
          })), () => {
            Ee = !0, clearTimeout(Be)
          }
        }), [ee, Me, Pe, Ee])
      }(Ne, null !== (0, oe.q)(ee) && (Me || null !== Pe), Pe);
      const Qe = (0, oe.W)();
      return MM(Qe, (0, oe.q)(ee), ee, Ne, Pe),
        function() {
          const {
            userContext: ee
          } = (0, Ae.c)(), {
            gameState: Me
          } = (0, ie.o)(["gameState"]);
          (0, Be.useEffect)((() => {
            if ("landingPage" !== Me || !ee.isLoggedIn() && !(0, de.guestsMayBuy)()) return;
            const Pe = (0, oe.i)(ee),
              Be = (0, ne.C)((ee => Pe.includes(ee.item)));
            null !== Be && ((0, ke.reportAnalyticsClick)({
              id: "store.login_resume",
              value: Be.item
            }), (0, ne.n)({
              mode: "self",
              source: "loginResume",
              highlight: Be.item
            }))
          }), [ee, Me])
        }(),
        function(ee, Me, Pe) {
          const fe = (0, Be.useRef)(null);
          (0, Be.useEffect)((() => {
            if (null === Pe || null === ee || null === Me || fe.current === Pe) return;
            fe.current = Pe;
            const Be = ee.packs[0].pack;
            switch (Pe.show) {
              case "popup":
                (0, oe.D)(Me), Ye(ee);
                break;
              case "store":
                (0, ne.n)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, ne.n)({
                  mode: "self",
                  source: "loginResume",
                  highlight: Be.packageId
                });
                break;
              case "bought":
                (0, ne.n)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, oe.A)(Me), (0, ye.e)(Be.gems);
                break;
              case "gift":
                (0, ne.n)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, ae.c)()
            }
          }), [Pe, ee, Me])
        }(Qe, Ne, Pe), null
    }
  },
  36219: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => de,
      f: () => Oe
    });
    Pe(36221);
    var Be = Pe(59),
      fe = Pe(1251),
      Ee = Pe.n(fe),
      Ne = Pe(1355),
      Qe = Pe(1702),
      Fe = Pe(3775),
      ge = Pe(1585),
      Ue = Pe(3491),
      Ke = Pe(4375),
      ke = Pe(3201),
      ie = Pe(1456);

    function de(ee) {
      let {
        endsAt: Me,
        className: Pe
      } = ee;
      return (0, ie.jsxs)("span", {
        className: Ee()("NewPlayerDealClock", Pe),
        children: [(0, ie.jsx)(ge.c, {
          name: "hourglass"
        }), (0, ie.jsx)(Fe.h, {
          toTime: Me
        })]
      })
    }

    function me(ee) {
      let {
        offered: Me,
        needsLogin: Pe,
        busy: Be,
        highlight: fe,
        onBuy: Fe
      } = ee;
      const {
        t: ge
      } = (0, Ne.A)(), {
        pack: de
      } = Me, me = (0, Ke.d)(Me.package);
      return (0, ie.jsxs)("div", {
        className: Ee()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: fe
        }),
        children: [(0, ie.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [(0, ie.jsx)("img", {
            src: ke.e[Me.tier],
            alt: "",
            draggable: !1
          }), (0, ie.jsx)("span", {
            className: "NewPlayerDealTag",
            children: ge("newPlayerDeal:tag")
          })]
        }), (0, ie.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, ie.jsx)(Ue.b, {
            className: "NewPlayerDealPackAmount",
            amount: de.gems
          }), (0, ie.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: ge("newPlayerDeal:split", {
              usual: de.usualGems.toLocaleString(),
              bonus: (de.gems - de.usualGems).toLocaleString()
            })
          })]
        }), (0, ie.jsx)(Qe.o, {
          className: "NewPlayerDealBuy",
          loading: Be,
          onClick: Fe,
          ariaLabel: ge("newPlayerDeal:buyLabel", {
            amount: de.gems.toLocaleString(),
            price: me
          }),
          children: ge(Pe ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: me
          })
        })]
      })
    }

    function Oe(ee) {
      let {
        view: Me,
        needsLogin: Pe,
        busy: fe,
        highlight: Qe,
        onBuy: Fe
      } = ee;
      const {
        t: ge
      } = (0, Ne.A)();
      return (0, ie.jsxs)("div", {
        className: Ee()("NewPlayerDealPacks", Me.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [Me.packs.map(((ee, Me) => (0, ie.jsxs)(Be.Fragment, {
          children: [Me > 0 && (0, ie.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, ie.jsx)("i", {})
          }), (0, ie.jsx)(me, {
            offered: ee,
            needsLogin: Pe,
            busy: fe,
            highlight: Qe === ee.pack.packageId,
            onBuy: () => {
              Fe(ee)
            }
          })]
        }, ee.pack.packageId))), (0, ie.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, ie.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: ge("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  36230: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ve,
      f: () => Ae
    });
    Pe(36221);
    var Be = Pe(4370),
      fe = Pe(1729),
      Ee = Pe(3168),
      Ne = Pe(4362),
      Qe = Pe(4332),
      Fe = Pe(4365),
      ge = Pe(4321),
      Ue = Pe(1355),
      Ke = Pe(1605),
      ke = Pe(1272),
      ie = Pe(1702),
      de = Pe(1585),
      me = Pe(3491),
      Oe = Pe(3795),
      Re = Pe(3752),
      ue = Pe(3761),
      Ze = Pe(3769),
      Se = Pe(1456);
    const re = new Fe.e(ge.getBillingClient, ge.addPurchaseRecordListener);
    let Ie = !1;

    function De(ee, Me) {
      null !== ee && (0, Re.w)(ee) || ((0, fe.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${Me.pack.packageId}`
      }), null !== ee && (0, Re.A)(ee), ve(Me.pack.gems))
    }

    function be(ee, Me, Pe) {
      const fe = (0, Re.e)(Me);
      switch (ee.kind) {
        case "completed":
          De(fe, Pe);
          break;
        case "pending":
        case "blocked":
          Ee = ee.intentId, Ne = () => {
            Oe.k.refresh(), De(fe, Pe)
          }, Ie || (Ie = !0, re.listen()), re.follow(Ee, Ne);
          break;
        case "unknownPackage":
          (0, Re.S)(Me, null);
          break;
        case "failed":
          ee.errorKey === Be.d.newPlayerDealUnavailable && (0, Re.S)(Me, null)
      }
      var Ee, Ne
    }

    function ve(ee) {
      Ke.NotificationProvider.showCustomPopup({
        body: Me => (0, Se.jsx)(ne, {
          gems: ee,
          close: Me
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function ne(ee) {
      let {
        gems: Me,
        close: Pe
      } = ee;
      const {
        t: Be
      } = (0, Ue.A)();
      return (0, Se.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, Se.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, Se.jsx)(de.c, {
            name: "circle-check"
          }), (0, Se.jsx)(me.b, {
            amount: Me
          }), (0, Se.jsx)("span", {
            children: Be("newPlayerDeal:added")
          })]
        }), (0, Se.jsx)(ie.o, {
          className: "NewPlayerDealAddedOk",
          onClick: Pe,
          children: Be("general:ok")
        })]
      })
    }

    function Ae(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: Pe
      } = (0, ke.c)(), Be = (ee, Pe) => {
        Me(), (0, Ne.b)(ee, Pe, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: fe,
        notice: Fe,
        buy: ge
      } = (0, Qe.e)(Be), Ue = (0, ue.k)(), Ke = Pe.mayBuy() || (0, Ee.guestsMayBuy)(), ie = null === Ue ? !Ke : Ue.guest && !Pe.isLoggedIn();
      return {
        purchaseUnderWay: fe,
        notice: Fe,
        needsLogin: ie,
        buyPack: function(Me, fe) {
          (0, Re.L)("new_player_deal.buy", (0, Ze.e)(Me.arm, ee, fe.pack.packageId)), null === Ue ? ge(function(ee) {
            return {
              sku: ee.pack.packageId,
              tier: ee.tier,
              amount: ee.pack.gems,
              bonusPercent: 0,
              package: ee.package
            }
          }(fe), null, {
            followPending: !1
          }).then((ee => {
            be(ee, Pe, fe)
          })) : ie ? Be(fe.pack.packageId, null) : De((0, Re.e)(Pe), fe)
        }
      }
    }
  },
  36221: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);