export const id = 253;
export const ids = [253];
export const modules = {
  39960: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => jQ
    });
    var le = je(69);
    const Me = "newPlayerDeal",
      ae = 36e5,
      Re = [4, 12, 20, 20, 30];
    const ne = 12 * ae;

    function Ye(ee) {
      return ee - ne
    }

    function re(ee, Qe, je) {
      const le = Ye(je);
      return Qe >= le && Qe < je && (null === ee.lastShownAt || ee.lastShownAt < le)
    }

    function oe(ee, Qe) {
      const {
        arrival: je,
        now: le,
        endsAt: Me,
        playedOnDevice: ne
      } = Qe;
      return !(le >= Me || !ne) && (!(!re(ee, le, Me) && 0 !== ee.shownCount && null !== ee.lastShownAt) || "open" === je && le - ee.lastShownAt >= (Ye = ee.shownCount, Re[Math.min(Math.max(Ye, 1), Re.length) - 1] * ae));
      var Ye
    }
    var Ke = je(439),
      ie = je(1815),
      Ae = je(20),
      we = je(2474),
      fe = je(4291),
      Ne = je(4296),
      Pe = je(2405),
      me = je(1426),
      pe = je(1336);
    var ce = je(1638),
      ve = je(42),
      Se = je(1039),
      he = je(4105),
      Ge = je(1645),
      Fe = je(4108),
      ge = je(2839),
      te = je(1333),
      Be = je(5869),
      ze = je(4156),
      Le = je(4165),
      Te = je(1412),
      Ue = je(1768),
      qe = je(4506),
      Je = je(37198),
      We = je(4170),
      Ce = je(37209),
      ye = je(1515);

    function Ie(ee) {
      let {
        shownView: Qe,
        close: je,
        shownAt: Me
      } = ee;
      const {
        t: ae
      } = (0, Te.F)(), Re = (0, ze.Q)(), {
        purchaseUnderWay: ne,
        notice: Ye,
        needsLogin: re,
        buyPack: oe
      } = (0, Ce.g)("popup", (() => {
        je(!1)
      })), Ke = null === Re;
      (0, le.useEffect)((() => {
        Ke && je(!1)
      }), [Ke, je]);
      const ie = null !== Re && void 0 !== Re ? Re : Qe;
      (0, le.useLayoutEffect)((() => {
        Me.current = performance.now()
      }), [Me]);
      const Ae = ee => {
        (0, We.g)(Me.current, performance.now()) || ee()
      };
      return (0, ye.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, ye.jsx)("div", {
          className: "NewPlayerDealPopupTitle",
          children: ae("newPlayerDeal:title")
        }), (0, ye.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: ae("newPlayerDeal:samePrice")
        }), (0, ye.jsx)(Je.b, {
          className: "NewPlayerDealClockBig",
          endsAt: ie.endsAt,
          children: (0, ye.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: ae("newPlayerDeal:limit")
          })
        }), (0, ye.jsx)(Je.d, {
          view: ie,
          needsLogin: re,
          busy: ne,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: ee => {
            Ae((() => {
              oe(ie, ee)
            }))
          }
        }), (0, ye.jsx)(qe.d, {
          notice: Ye,
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, ye.jsx)(Ue.m, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            Ae((() => {
              je(!0)
            }))
          },
          children: ae("newPlayerDeal:noThanks")
        })]
      })
    }

    function He(ee) {
      let {
        arm: Qe,
        children: je
      } = ee;
      return (0, le.useEffect)((() => {
        (0, ze.I)(!0)
      }), []), (0, ze.U)(Qe, "popup"), je
    }

    function se(ee) {
      let Qe = null;
      const je = {
        current: 1 / 0
      };
      let le = () => {};
      ce.NotificationProvider.showCustomPopup({
        body: Me => (le = Me, (0, ye.jsx)(He, {
          arm: ee.arm,
          children: (0, ye.jsx)(Ie, {
            shownView: ee,
            close: ee => {
              Qe ??= ee, Me()
            },
            shownAt: je
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, We.g)(je.current, performance.now()) || le()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((je => {
        (0, ze.I)(!1), !1 !== Qe && "notificationTornDown" !== je && (0, ze.D)("new_player_deal.close", (0, We.b)(ee.arm, "popup"))
      }))
    }
    const be = 2500,
      de = 6e4;
    const ke = 500,
      Oe = 6e4;

    function Xe(ee) {
      const Qe = Date.now() + Oe;
      return new Promise((je => {
        const le = () => {
          ee() ? (0, Fe.f)() || ce.NotificationProvider.hasPopup() || (0, Ge.m)() || (0, ze.u)() || null !== Ae.d.get("openEverythingMenuName") ? Date.now() > Qe ? je(!1) : setTimeout(le, ke) : je(!0) : je(!1)
        };
        le()
      }))
    }
    const xe = "newPlayerDealPointerDeferred_";
    let Ee = !1,
      Ve = null;

    function ue(ee, Qe) {
      var je;
      return (null === (je = Ve) || void 0 === je ? void 0 : je.accountId) === Qe && Ve.shownCount === ee.shownCount
    }

    function Ze(ee, Qe, je) {
      return !!ue(Qe, je) && (Ve = null, (0, ze.A)(je), se(ee), !0)
    }
    async function De(ee, Qe, je, le) {
      if (Ee) return !1;
      let Me;
      Ee = !0;
      try {
        Me = await async function(ee) {
          const {
            newPlayerDeal: Qe,
            counted: je
          } = await (0, pe.postJsonWithMetricsCookiesAndJsonResponse)(`${me.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: ee
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: Qe,
            counted: !0 === je
          }
        }(Qe.shownCount)
      } catch (ae) {
        return console.error("New player deal: counting a showing of its popup failed", ae), !1
      } finally {
        Ee = !1
      }
      return (0, ze.L)(je, Me.newPlayerDeal), Me.counted && null !== Me.newPlayerDeal && (Ve = {
        accountId: le,
        shownCount: Me.newPlayerDeal.shownCount
      }, "landingPage" === Ae.d.get("gameState") && Ze(ee, Me.newPlayerDeal, le)), !0
    }
    let eQ = null;

    function QQ(ee, Qe, je, Me, ae) {
      var Re;
      const {
        gameState: ne
      } = (0, Ae.n)(["gameState"]), ie = "landingPage" === ne, {
        pointing: we
      } = (0, he.g)(), fe = (0, le.useRef)(we);
      fe.current = we;
      const Ne = (0, le.useRef)(ee);
      Ne.current = ee;
      const me = (0, le.useRef)(Qe);
      me.current = Qe;
      const pe = (0, le.useRef)(je);
      pe.current = je;
      const [ce, Ge] = (0, le.useState)(null), Fe = (0, le.useRef)(0), ge = (0, le.useRef)(0), te = (0, le.useRef)(!1), Be = (0, le.useCallback)((ee => {
        "open" === function(ee) {
          const Qe = ee ? (0, Se.getVisitSessionId)() : (0, Se.peekVisitSessionId)(),
            je = null !== Qe && Qe === eQ ? "return" : "open";
          return eQ = Qe, je
        }(ee) && (te.current = !0), Fe.current++, Ge({
          seq: Fe.current,
          kind: te.current ? "open" : "return"
        })
      }), []);
      (0, le.useEffect)((() => {
        if (!ie) return void Ge(null);
        Be(!0);
        const ee = () => {
          "visible" === document.visibilityState && Be(!0)
        };
        return document.addEventListener("visibilitychange", ee), () => {
          document.removeEventListener("visibilitychange", ee)
        }
      }), [ie, Be]);
      const ze = null !== (Re = null === ee || void 0 === ee ? void 0 : ee.endsAt) && void 0 !== Re ? Re : null;
      (0, le.useEffect)((() => {
        if (!ie || null === ze) return;
        const ee = Ye(ze) - Date.now();
        if (ee <= 0 || ee > Pe.c) return;
        const Qe = setTimeout((() => {
          Be(!1)
        }), ee);
        return () => {
          clearTimeout(Qe)
        }
      }), [ie, ze, Be]);
      const Le = null !== ee && null !== Me && null === ae;
      (0, le.useEffect)((() => {
        if (null === ce || !Le || ge.current >= ce.seq) return;
        const ee = () => Fe.current === ce.seq && "landingPage" === Ae.d.get("gameState"),
          Qe = setTimeout((() => {
            const Qe = Ne.current,
              je = me.current;
            if (null === Qe || null === je || !ee()) return;
            ge.current = ce.seq;
            const le = Date.now(),
              ae = ue(je, Me);
            if (!(ae || oe(je, {
                arrival: ce.kind,
                now: le,
                endsAt: Qe.endsAt,
                playedOnDevice: ve.i.getItem(Ke.Rb) > 0
              }))) return void(te.current = !1);
            const Re = re(je, le, Qe.endsAt);
            Xe(ee).then((async ee => {
              const Qe = Ne.current;
              ee && null !== Qe && me.current === je && (!fe.current || Re || function(ee, Qe) {
                return ve.i.getItem(xe + ee) === Qe
              }(Me, je.shownCount) ? ae ? Ze(Qe, je, Me) && (te.current = !1) : await De(Qe, je, pe.current, Me) && (te.current = !1) : function(ee, Qe) {
                ve.i.setItem(xe + ee, Qe)
              }(Me, je.shownCount))
            }))
          }), be);
        return () => {
          clearTimeout(Qe)
        }
      }), [ce, Le, Me])
    }

    function jQ() {
      const {
        userContext: ee
      } = (0, te.c)(), Qe = (0, we.usePurchasesAllowed)(), [je, ae] = (0, le.useState)(Le.j);
      (0, le.useEffect)((() => (ae((0, Le.j)()), (0, Le.m)(ae))), []);
      const Re = (0, ze.c)(ee);
      ! function(ee, Qe, je) {
        const [ae, Re] = (0, le.useState)(0);
        (0, le.useEffect)((() => {
          if (!Qe || null === ee) return;
          if (null !== je) return void(0, ze.H)(ee, (0, Le.f)());
          if (null !== (0, ze.j)(ee)) return;
          let le, ae = !1;
          return (0, Ne.getBillingClient)().getOfferings(Me).then((Qe => {
            let {
              offering: je
            } = Qe;
            (0, ze.H)(ee, null === je ? [] : je.packages.filter(fe.isPricedPackage))
          }), (ee => {
            console.error("New player deal: loading its prices failed", ee), ae || (le = setTimeout((() => {
              Re((ee => ee + 1))
            }), de))
          })), () => {
            ae = !0, clearTimeout(le)
          }
        }), [ee, Qe, je, ae])
      }(Re, null !== (0, ze.k)(ee) && (Qe || null !== je), je);
      const ne = (0, ze.Q)();
      return QQ(ne, (0, ze.k)(ee), ee, Re, je),
        function() {
          const {
            userContext: ee
          } = (0, te.c)(), {
            gameState: Qe
          } = (0, Ae.n)(["gameState"]);
          (0, le.useEffect)((() => {
            if ("landingPage" !== Qe || !ee.isLoggedIn()) return;
            const je = (0, ze.g)(ee),
              le = (0, ge.D)((ee => je.includes(ee.item)));
            null !== le && ((0, ie.reportAnalyticsClick)({
              id: "store.login_resume",
              value: le.item
            }), (0, ge.q)({
              mode: "self",
              source: "loginResume",
              highlight: le.item
            }))
          }), [ee, Qe])
        }(),
        function(ee, Qe, je) {
          const Me = (0, le.useRef)(null);
          (0, le.useEffect)((() => {
            if (null === je || null === ee || null === Qe || Me.current === je) return;
            Me.current = je;
            const le = ee.packs[0].pack;
            switch (je.show) {
              case "popup":
                (0, ze.A)(Qe), se(ee);
                break;
              case "store":
                (0, ge.q)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, ge.q)({
                  mode: "self",
                  source: "loginResume",
                  highlight: le.packageId
                });
                break;
              case "bought":
                (0, ge.q)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, ze.y)(Qe), (0, Ce.e)(le.gems);
                break;
              case "gift":
                (0, ge.q)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, Be.e)()
            }
          }), [je, ee, Qe])
        }(ne, Re, je), null
    }
  },
  37198: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => we,
      d: () => Ne
    });
    je(37206);
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(1412),
      ne = je(1768),
      Ye = je(4182),
      re = je(1676),
      oe = je(3838),
      Ke = je(4483),
      ie = je(2848),
      Ae = je(1515);

    function we(ee) {
      let {
        endsAt: Qe,
        className: je,
        children: le
      } = ee;
      return (0, Ae.jsxs)("span", {
        className: ae()("NewPlayerDealClock", je),
        children: [(0, Ae.jsx)(re.e, {
          name: "hourglass"
        }), (0, Ae.jsx)(Ye.g, {
          toTime: Qe
        }), le]
      })
    }

    function fe(ee) {
      let {
        offered: Qe,
        needsLogin: je,
        busy: le,
        highlight: Me,
        lit: Ye,
        onBuy: re
      } = ee;
      const {
        t: we
      } = (0, Re.F)(), {
        pack: fe
      } = Qe, Ne = (0, Ke.g)(Qe.package);
      return (0, Ae.jsxs)("div", {
        className: ae()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: Me
        }),
        children: [(0, Ae.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [Ye && (0, Ae.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, Ae.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, Ae.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Ae.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Ae.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, Ae.jsx)("img", {
            src: ie.b[Qe.tier],
            alt: "",
            draggable: !1
          }), (0, Ae.jsx)("span", {
            className: "NewPlayerDealTag",
            children: we("newPlayerDeal:tag")
          })]
        }), (0, Ae.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, Ae.jsx)(oe.e, {
            className: "NewPlayerDealPackAmount",
            amount: fe.gems
          }), (0, Ae.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: we("newPlayerDeal:split", {
              usual: fe.usualGems.toLocaleString(),
              bonus: (fe.gems - fe.usualGems).toLocaleString()
            })
          })]
        }), (0, Ae.jsx)(ne.t, {
          className: "NewPlayerDealBuy",
          loading: le,
          onClick: re,
          ariaLabel: we("newPlayerDeal:buyLabel", {
            amount: fe.gems.toLocaleString(),
            price: Ne
          }),
          children: we(je ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: Ne
          })
        })]
      })
    }

    function Ne(ee) {
      let {
        view: Qe,
        needsLogin: je,
        busy: Me,
        highlight: ne,
        lit: Ye = !1,
        limitBelow: re = !0,
        onBuy: oe
      } = ee;
      const {
        t: Ke
      } = (0, Re.F)();
      return (0, Ae.jsxs)("div", {
        className: ae()("NewPlayerDealPacks", Qe.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [Qe.packs.map(((ee, Qe) => (0, Ae.jsxs)(le.Fragment, {
          children: [Qe > 0 && (0, Ae.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, Ae.jsx)("i", {})
          }), (0, Ae.jsx)(fe, {
            offered: ee,
            needsLogin: je,
            busy: Me,
            highlight: ne === ee.pack.packageId,
            lit: Ye,
            onBuy: () => {
              oe(ee)
            }
          })]
        }, ee.pack.packageId))), re && (0, Ae.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, Ae.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: Ke("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  37209: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Se,
      g: () => Ge
    });
    je(37206);
    var le = je(4278),
      Me = je(1815),
      ae = je(4263),
      Re = je(4306),
      ne = je(4329),
      Ye = je(4296),
      re = je(1412),
      oe = je(1638),
      Ke = je(1333),
      ie = je(1768),
      Ae = je(1676),
      we = je(3838),
      fe = je(4205),
      Ne = je(4156),
      Pe = je(4165),
      me = je(4170),
      pe = je(1515);
    const ce = new ne.d(Ye.getBillingClient, Ye.addPurchaseRecordListener);

    function ve(ee, Qe) {
      null !== ee && (0, Ne.q)(ee) || ((0, Me.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${Qe.pack.packageId}`
      }), null !== ee && (0, Ne.y)(ee), Se(Qe.pack.gems))
    }

    function Se(ee) {
      oe.NotificationProvider.showCustomPopup({
        body: Qe => (0, pe.jsx)(he, {
          gems: ee,
          close: Qe
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function he(ee) {
      let {
        gems: Qe,
        close: je
      } = ee;
      const {
        t: le
      } = (0, re.F)();
      return (0, pe.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, pe.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, pe.jsx)(Ae.e, {
            name: "circle-check"
          }), (0, pe.jsx)(we.e, {
            amount: Qe
          }), (0, pe.jsx)("span", {
            children: le("newPlayerDeal:added")
          })]
        }), (0, pe.jsx)(ie.t, {
          className: "NewPlayerDealAddedOk",
          onClick: je,
          children: le("general:ok")
        })]
      })
    }

    function Ge(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: je
      } = (0, Ke.c)(), Me = (ee, je) => {
        Qe(), (0, ae.d)(ee, je, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: ne,
        notice: re,
        buy: oe
      } = (0, Re.e)(Me), ie = (0, Ye.usePageBillingEligible)(je), Ae = (0, Pe.j)(), we = null === Ae ? !ie : Ae.guest && !je.isLoggedIn();
      return {
        purchaseUnderWay: ne,
        notice: re,
        needsLogin: we,
        buyPack: function(Qe, ae) {
          (0, Ne.D)("new_player_deal.buy", (0, me.b)(Qe.arm, ee, ae.pack.packageId)), null === Ae ? oe(function(ee) {
            return {
              sku: ee.pack.packageId,
              tier: ee.tier,
              amount: ee.pack.gems,
              bonusPercent: 0,
              package: ee.package
            }
          }(ae), null, "newPlayerDeal", {
            followPending: !1
          }).then((ee => {
            ! function(ee, Qe, je) {
              const Me = (0, Ne.c)(Qe);
              switch (ee.kind) {
                case "completed":
                  ve(Me, je);
                  break;
                case "pending":
                case "blocked":
                  ce.followForPage(ee.intentId, (() => {
                    fe.premiumCurrencyWalletStore.refresh(), ve(Me, je)
                  }));
                  break;
                case "unknownPackage":
                  (0, Ne.L)(Qe, null);
                  break;
                case "failed":
                  ee.errorKey === le.e.newPlayerDealUnavailable && (0, Ne.L)(Qe, null)
              }
            }(ee, je, ae)
          })) : we ? Me(ae.pack.packageId, null) : ve((0, Ne.c)(je), ae)
        }
      }
    }
  },
  37206: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);