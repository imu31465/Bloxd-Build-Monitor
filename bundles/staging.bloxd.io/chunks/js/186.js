export const id = 186;
export const ids = [186];
export const modules = {
  9925: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => XO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(63),
      IO = MO(2712),
      uO = MO(685),
      kO = MO(2034),
      aO = MO(9867),
      QO = MO(1489),
      LO = MO(1804),
      gO = MO(2005),
      zO = MO(7848),
      EO = MO(1940),
      PO = MO(9931),
      xO = MO(1386);
    const XO = (0, HO.memo)((function(OO) {
      var DO;
      let {
        delegation: MO,
        compact: TO = !1
      } = OO;
      const {
        t: XO,
        selectedLanguage: pO
      } = (0, QO.E)(), [wO, CO] = (0, HO.useState)(!1), [ZO, KO] = (0, HO.useState)(null), {
        delegationId: UO,
        game: sO,
        membershipName: AO,
        cores: RO,
        lockedUntil: jO,
        unlocked: eO
      } = MO, yO = null !== (DO = null === sO || void 0 === sO ? void 0 : sO.name) && void 0 !== DO ? DO : XO("memberCores:unavailableGame"), iO = (0, IO.q)(RO), YO = eO || Date.now() >= jO, WO = OO => XO("memberCores:lockedUntil", {
        date: (0, PO.c)(pO.code, "memberCores:lockedUntil", OO)
      }), fO = async () => {
        var OO;
        if (await async function(OO, DO, MO) {
            return !0 === await LO.NotificationProvider.showPromptPopup({
              title: null === DO ? "memberCores:endTitle" : "memberCores:endTitleInGame",
              subtitle: "memberCores:endSubtitle",
              textOpts: {
                title: {
                  membership: OO,
                  game: DO
                },
                subtitle: {
                  cores: MO
                },
                cancelText: {
                  membership: OO
                }
              },
              confirmText: "memberCores:end",
              confirmTooltip: "",
              cancelText: "memberCores:keep",
              cancelTooltip: "",
              tone: "destructive",
              unlockPointerKey: "memberCoreEnd"
            }).getResult()
          }(AO, null !== (OO = null === sO || void 0 === sO ? void 0 : sO.name) && void 0 !== OO ? OO : null, iO)) {
          CO(!0), KO(null);
          try {
            const OO = await aO.e.end(UO);
            "locked" === OO.outcome && KO(WO(OO.lockedUntil))
          } catch (DO) {
            console.error("MemberCores: ending a delegation failed:", DO), KO(XO("memberCores:endFailed"))
          } finally {
            CO(!1)
          }
        }
      };
      return (0, xO.jsxs)("div", {
        className: SO()("MemberCoreDelegation", {
          MemberCoreDelegationCompact: TO
        }),
        children: [!TO && null !== sO && (0, xO.jsx)(gO.LinkPreserveSearch, {
          "aria-label": sO.name,
          to: (0, kO.A)((0, uO.A)(sO.schematicId), null === sO.urlId ? null : {
            urlId: sO.urlId,
            name: sO.name
          }),
          children: (0, xO.jsx)("div", {
            className: "MemberCoreDelegationImage",
            children: (0, xO.jsx)(zO.e, {
              game: sO
            })
          })
        }), !TO && null === sO && (0, xO.jsx)("div", {
          className: "MemberCoreDelegationImage"
        }), (0, xO.jsxs)("div", {
          className: "MemberCoreDelegationText",
          children: [(0, xO.jsx)("div", {
            className: "MemberCoreDelegationName",
            children: AO
          }), (0, xO.jsx)("div", {
            className: "MemberCoreDelegationGameName",
            children: yO
          }), (0, xO.jsx)("div", {
            className: "MemberCoreDelegationStatus",
            children: YO ? iO : `${iO} \xb7 ${WO(jO)}`
          }), null !== ZO && (0, xO.jsx)("div", {
            className: "MemberCoreDelegationError",
            children: ZO
          })]
        }), (0, xO.jsxs)("div", {
          className: "MemberCoreDelegationActions",
          children: [YO && (0, xO.jsx)(EO.R, {
            className: "MemberCoreDelegationButton",
            loading: wO,
            padDestructive: !0,
            onClick: () => {
              fO()
            },
            children: XO("memberCores:end")
          }), !1]
        })]
      })
    }))
  },
  9899: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => uO
    });
    var TO = MO(1489),
      SO = MO(9904),
      HO = MO(1386);
    const IO = {
      keepsUntil: "memberCores:cancelKeepsUntil",
      endsNow: "memberCores:cancelEndsNow"
    };

    function uO(OO) {
      let {
        management: DO,
        backsMemberships: MO
      } = OO;
      const {
        t: uO
      } = (0, TO.E)();
      return (0, HO.jsx)(SO.e, {
        management: DO,
        name: uO("memberCores:planName"),
        cancelSubtitleKeys: MO ? IO : void 0
      })
    }
  },
  9931: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => SO
    });
    var TO = MO(1489);

    function SO(OO, DO, MO) {
      return (0, TO.g)(OO, DO, function(OO) {
        return 6e4 * Math.ceil(OO / 6e4)
      }(MO), {
        month: "short",
        day: "numeric"
      })
    }
  },
  9909: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => zO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(63),
      IO = MO(685),
      uO = MO(2034),
      kO = MO(1960),
      aO = MO(2005),
      QO = MO(7848),
      LO = MO(1386);
    const gO = (0, HO.memo)((function(OO) {
      let {
        game: DO,
        analyticsValue: MO,
        onClick: TO
      } = OO;
      const {
        schematicId: SO,
        name: HO
      } = DO;
      return (0, LO.jsx)("li", {
        className: "MemberCoresGameTile",
        children: (0, LO.jsxs)(aO.LinkPreserveSearch, {
          className: "MemberCoresGameTileLink",
          to: (0, uO.A)((0, IO.A)(SO), DO),
          showPress: !0,
          title: HO,
          ...(0, kO.getAnalyticsClickAttributes)({
            id: "store.member_cores",
            value: MO
          }),
          onClick: TO,
          children: [(0, LO.jsx)("span", {
            className: "MemberCoresGameTileImage",
            children: (0, LO.jsx)(QO.e, {
              game: DO
            })
          }), (0, LO.jsx)("span", {
            className: "MemberCoresGameTileName",
            children: HO
          })]
        })
      })
    }));

    function zO(OO) {
      let {
        games: DO,
        layout: MO,
        analyticsValue: TO,
        onClick: HO
      } = OO;
      return (0, LO.jsx)("ul", {
        className: SO()("MemberCoresGameTiles", {
          MemberCoresGameTilesPage: "page" === MO
        }),
        children: DO.map((OO => (0, LO.jsx)(gO, {
          game: OO,
          analyticsValue: TO,
          onClick: HO
        }, OO.schematicId)))
      })
    }
  },
  9904: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => XO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(2685),
      IO = MO(9890),
      uO = MO(1489),
      kO = MO(1804),
      aO = MO(4151),
      QO = MO(4937),
      LO = MO(1844),
      gO = MO(1940),
      zO = MO(2918),
      EO = MO(1386);
    const PO = {
        year: "numeric",
        month: "short",
        day: "numeric"
      },
      xO = {
        keepsUntil: "store:cancelKeepsUntil",
        endsNow: "store:cancelEndsNow"
      };

    function XO(OO) {
      var DO;
      let {
        management: MO,
        name: TO,
        cancelSubtitleKeys: XO = xO,
        className: pO
      } = OO;
      const {
        t: wO,
        selectedLanguage: CO
      } = (0, uO.E)(), {
        subscription: ZO,
        loadFailed: KO,
        busy: UO,
        errorKey: sO,
        change: AO,
        openManagePage: RO
      } = MO;
      if (KO) return (0, EO.jsx)("div", {
        className: SO()("SubscriptionManage SmallTextBold SubscriptionManageError", pO),
        children: wO("store:subscriptionLoadFailed")
      });
      if (null === ZO) return null;
      const {
        date: jO,
        info: eO,
        actions: yO,
        pkg: iO,
        storePage: YO
      } = ZO, WO = jO.renews ? "store:renewsOn" : "store:endsOn", fO = (0, uO.g)(CO.code, WO, jO.at, PO), NO = null !== eO.billingIssueDetectedAt, lO = null === YO ? null : wO("store:manageInStore", {
        store: IO.l[YO.store]
      }), dO = null !== (DO = null === YO || void 0 === YO ? void 0 : YO.url) && void 0 !== DO ? DO : null;
      return (0, EO.jsxs)("div", {
        className: SO()("SubscriptionManage", pO),
        children: [(0, EO.jsxs)("div", {
          className: "SubscriptionManageStatus SmallTextBold",
          children: [wO(WO, {
            date: fO
          }), jO.renews && null !== iO && (0, HO.subscriptionsSold)() && (0, EO.jsxs)(EO.Fragment, {
            children: [" \xb7 ", wO("store:pricePerMonth", {
              price: (0, QO.e)(iO)
            })]
          })]
        }), NO && (0, EO.jsxs)("div", {
          className: "SubscriptionManageWarning SmallTextBold",
          children: [(0, EO.jsx)(LO.b, {
            name: "triangle-exclamation"
          }), " ", wO("store:paymentFailing", {
            name: TO
          })]
        }), null !== lO && null === dO && (0, EO.jsx)("div", {
          className: "SubscriptionManageStatus SmallTextBold",
          children: lO
        }), (0, EO.jsxs)("div", {
          className: "SubscriptionManageActions",
          children: [null !== dO && (0, EO.jsx)(gO.i, {
            onClick: () => {
              (0, aO.k)(dO).catch((() => {}))
            },
            children: lO
          }), yO.manage && (0, EO.jsx)(gO.i, {
            disabled: UO,
            onClick: () => {
              RO()
            },
            children: wO(NO ? "store:updatePayment" : "payments:manageSubscription")
          }), yO.resume && (0, EO.jsx)(gO.f, {
            loading: UO,
            onClick: () => {
              AO("resume")
            },
            children: wO("store:resumeSubscription")
          }), yO.cancel && (0, EO.jsx)(zO.b, {
            className: "SubscriptionManageCancel",
            disabled: UO,
            padDestructive: !0,
            onClick: () => {
              AO("cancel", (() => async function(OO, DO, MO, TO) {
                const SO = Date.now() >= OO.info.currentPeriodEnd;
                return !0 === await kO.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: SO ? TO.endsNow : TO.keepsUntil,
                  textOpts: {
                    title: {
                      name: DO
                    },
                    subtitle: {
                      name: DO,
                      date: MO
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  tone: "destructive",
                  unlockPointerKey: "subscriptionCancel"
                }).getResult()
              }(ZO, TO, (0, uO.g)(CO.code, XO.keepsUntil, eO.currentPeriodEnd, PO), XO)))
            },
            children: wO("store:cancelSubscription")
          })]
        }), null !== sO && (0, EO.jsx)("div", {
          className: "SubscriptionManageError SmallTextBold",
          children: wO(sO)
        })]
      })
    }
  },
  9918: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => EO,
      f: () => XO,
      g: () => xO
    });
    var TO = MO(63),
      SO = MO(2712),
      HO = MO(2685),
      IO = MO(9867),
      uO = MO(9873),
      kO = MO(4652),
      aO = MO(1989),
      QO = MO(1415),
      LO = MO(2710);

    function gO(OO, DO) {
      var MO;
      const TO = null !== (MO = OO.settledGames) && void 0 !== MO ? MO : null;
      if (null === TO) return null;
      if (!DO) return OO.gamesOnly ??= {
        games: TO,
        plans: []
      }, OO.gamesOnly;
      const SO = OO.settledPlans;
      return void 0 === SO ? null : (OO.withPlans ??= {
        games: TO,
        plans: SO
      }, OO.withPlans)
    }
    const zO = new class {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = OO, this.fetchPlans = DO, this.now = MO, this.current = null
      }
      peek(OO) {
        const DO = this.fresh();
        return null === DO ? null : gO(DO, OO)
      }
      async load(OO) {
        var DO;
        const MO = null !== (DO = this.fresh()) && void 0 !== DO ? DO : this.start();
        return OO && (MO.plans ??= this.fetchPlans().then((OO => (MO.settledPlans = OO, OO)))), await Promise.all([MO.games, OO ? MO.plans : null]), gO(MO, OO)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const OO = {
          staleAt: this.now() + LO.c,
          games: this.fetchGames().then((DO => {
            let {
              games: MO
            } = DO;
            return OO.settledGames = MO, MO
          }), (DO => (console.error("MemberCores: loading the games to spend MemberCores in failed:", DO), OO.settledGames = null, OO.staleAt = this.now() + 6e4, null)))
        };
        return this.current = OO, OO
      }
    }((async () => await aO.d.makeSocialApiRequest("/social/membercore-games", await QO.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, uO.j)(await (0, kO.j)(SO.s))));

    function EO() {
      if (!(0, HO.memberCorePlansSold)()) return;
      zO.load(!0);
      const {
        data: OO,
        failed: DO
      } = IO.e.getState();
      null !== OO || DO || IO.e.refreshUnlessFetching()
    }

    function PO(OO, DO) {
      const [MO, SO] = (0, TO.useState)((() => OO ? zO.peek(DO) : null));
      return (0, TO.useEffect)((() => {
        if (!OO) return;
        let MO = !1;
        return zO.load(DO).then((OO => {
          MO || SO(OO)
        })), () => {
          MO = !0
        }
      }), [OO, DO]), OO ? MO : null
    }

    function xO() {
      let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const DO = (0, HO.useMemberCorePlansSold)(),
        MO = PO(OO && DO, !0);
      return (0, TO.useMemo)((() => null === MO ? null : function(OO, DO) {
        const [MO] = DO;
        return 0 === OO.length || void 0 === MO ? null : {
          games: OO,
          smallestPlan: MO.pkg
        }
      }(MO.games, MO.plans)), [MO])
    }

    function XO() {
      var OO, DO;
      return null !== (OO = null === (DO = PO(!0, !1)) || void 0 === DO ? void 0 : DO.games) && void 0 !== OO ? OO : null
    }
  },
  9867: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => QO,
      f: () => gO,
      g: () => LO
    });
    var TO = MO(63),
      SO = MO(4575),
      HO = MO(1989),
      IO = MO(2153),
      uO = MO(1410),
      kO = MO(1415);
    class aO extends SO.c {
      constructor() {
        super("MemberCore delegations", ((OO, DO) => HO.d.makeSocialApiRequest("/social/membercores/mine", OO, {}, {
          retries: DO ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(IO.b, "memberships")
      }
      async end(OO) {
        const DO = {
            delegationId: OO
          },
          MO = await this.send("/social/membercores/end", DO);
        return "ended" === MO.outcome && this.refresh(), MO
      }
      async endLockNow(OO) {
        const DO = {
          delegationId: OO
        };
        await this.send("/social/membercores/end-lock-now", DO), this.refresh()
      }
      async send(OO, DO) {
        return await HO.d.makeSocialApiRequest(OO, await kO.userContextManager.getCurrentUserContext(), DO, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const QO = new aO;

    function LO() {
      const {
        userContext: OO
      } = (0, uO.d)();
      (0, TO.useEffect)((() => QO.refetchWhileShown()), []);
      const DO = (0, SO.f)(QO, !0);
      return DO.accountId === OO.whamm ? DO : {
        ...DO,
        data: null
      }
    }

    function gO(OO, DO) {
      return null !== OO && 0 === OO.ownedCores && DO.loaded && null === DO.subscription
    }
  },
  9873: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => uO,
      g: () => kO,
      j: () => HO,
      n: () => IO,
      o: () => SO
    });
    var TO = MO(2712);

    function SO(OO, DO) {
      var MO;
      return null !== (MO = OO.find((OO => OO.cores >= DO))) && void 0 !== MO ? MO : null
    }

    function HO(OO) {
      return OO.flatMap((OO => {
        const DO = (0, TO.r)(OO.productId);
        return null === DO ? (console.warn(`Billing: the MemberCores placement sells ${OO.productId}, which is no MemberCore plan`), []) : [{
          cores: DO,
          pkg: OO
        }]
      })).sort(((OO, DO) => OO.cores - DO.cores))
    }
    const IO = {
      entitlementId: TO.n,
      placementId: TO.s
    };

    function uO(OO) {
      return OO.flatMap((OO => {
        const DO = (0, TO.r)(OO);
        return null === DO ? (console.warn(`Billing: a MemberCore subscription can change to ${OO}, which is no MemberCore plan`), []) : [DO]
      }))
    }

    function kO(OO, DO) {
      return OO.filter((OO => DO.includes(OO.cores)))
    }
  },
  9890: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => LO,
      g: () => QO,
      i: () => aO,
      l: () => uO
    });
    var TO = MO(4663),
      SO = MO(2705),
      HO = MO(1093),
      IO = MO(4654);
    const uO = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function kO(OO, DO) {
      return null !== DO && void 0 !== DO ? DO : TO.p[OO]
    }

    function aO(OO, DO) {
      const MO = Object.values(OO.subscriptions).find((OO => OO.store === DO && !(0, TO.l)(OO.status)));
      return void 0 === MO ? null : kO(DO, MO.managementUrl)
    }

    function QO(OO, DO) {
      let {
        store: MO,
        managementUrl: HO
      } = OO;
      if (!(0, TO.i)(MO)) return null;
      return {
        store: MO,
        url: MO === DO || !(0, SO.c)(DO) ? kO(MO, HO) : null
      }
    }
    async function LO() {
      try {
        return function(OO) {
          const DO = new Map;
          for (const {
              store: MO,
              status: SO,
              autoRenewStatus: HO,
              managementUrl: IO
            }
            of Object.values(OO.subscriptions)) !(0, TO.i)(MO) || (0, TO.l)(SO) || "willNotRenew" === HO || DO.has(MO) || DO.set(MO, kO(MO, IO));
          return Array.from(DO, (OO => {
            let [DO, MO] = OO;
            return {
              store: DO,
              managementUrl: MO
            }
          }))
        }(await (0, HO.k)((0, IO.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (OO) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", OO), null
      }
    }
  },
  9895: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO
    });
    var TO = MO(4663),
      SO = MO(115);

    function HO(OO, DO, MO) {
      const HO = (0, SO.e)(OO.entitlements, DO);
      return void 0 === HO || null === HO.expiresAt || (0, TO.f)(HO) <= MO ? null : HO.willRenew && null === HO.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(HO.expiresAt, MO)
      } : {
        renews: !1,
        at: (0, TO.f)(HO)
      }
    }
  },
  9883: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => KO
    });
    var TO = MO(63),
      SO = MO(4665),
      HO = MO(4663),
      IO = MO(115),
      uO = MO(2895),
      kO = MO(1410),
      aO = MO(2153),
      QO = MO(761),
      LO = MO(1540),
      gO = MO(4151),
      zO = MO(2685),
      EO = MO(4696),
      PO = MO(4709),
      xO = MO(9890),
      XO = MO(9895),
      pO = MO(4652),
      wO = MO(4654);
    const CO = {
      cancel: !1,
      resume: !1,
      manage: !1,
      changeTo: [],
      changeAtRenewalTo: [],
      cancelChangeAtRenewal: !1
    };

    function ZO() {
      (0, uO.f)({
        titleKey: "payments:logInToManageSubscription"
      })
    }

    function KO(OO, DO) {
      var MO;
      const {
        userContext: uO
      } = (0, kO.d)(), KO = (0, zO.usePurchasesAllowed)(), UO = DO && KO, sO = null !== (MO = null === OO || void 0 === OO ? void 0 : OO.placementId) && void 0 !== MO ? MO : null, [AO, RO] = (0, TO.useState)(null), [jO, eO] = (0, TO.useState)(!1), [yO, iO] = (0, TO.useState)(!1), [YO, WO] = (0, TO.useState)(null), [fO, NO] = (0, TO.useState)(0);
      (0, TO.useEffect)((() => {
        if (!UO) return;
        let OO = !1;
        const DO = () => {
          Promise.all([(0, wO.getBillingClient)().getSubscriptions(), null === sO ? [] : (0, pO.j)(sO)]).then((DO => {
            let [MO, TO] = DO;
            OO || (RO({
              for: uO,
              answer: MO,
              packages: TO
            }), eO(!1))
          }), (DO => {
            console.error("Billing: loading the player's subscriptions failed:", DO), OO || eO(!0)
          }))
        };
        DO();
        const MO = aO.b.addRefetchListener("billing", DO);
        return () => {
          OO = !0, MO()
        }
      }), [UO, uO, sO, fO]);
      const lO = UO && null !== OO && null !== AO && AO.for === uO,
        dO = lO ? function(OO, DO, MO, TO) {
          var SO, uO, kO;
          const {
            customerInfo: aO,
            actions: QO
          } = OO, LO = (0, IO.e)(aO.entitlements, DO), gO = (0, XO.e)(aO, DO, TO);
          if (void 0 === LO || null === gO) return null;
          const EO = Object.entries(aO.subscriptions).find((OO => {
            let [, DO] = OO;
            return DO.productId === LO.productId && DO.store === LO.store && !(0, HO.l)(DO.status)
          }));
          if (void 0 === EO) return null;
          const [PO, pO] = EO, wO = (0, zO.getBillingStore)(), ZO = null !== (SO = pO.pendingProductId) && void 0 !== SO ? SO : pO.productId, KO = pO.store === wO && null !== (uO = MO.find((OO => OO.productId === ZO))) && void 0 !== uO ? uO : null;
          return {
            key: PO,
            info: pO,
            actions: null !== (kO = (0, IO.e)(QO, PO)) && void 0 !== kO ? kO : CO,
            date: gO,
            pkg: KO,
            storePage: (0, xO.g)(pO, wO)
          }
        }(AO.answer, OO.entitlementId, AO.packages, Date.now()) : null;

      function qO() {
        return !(0, zO.sessionActsForAccount)(uO) && (ZO(), !0)
      }

      function hO(OO) {
        OO instanceof SO.e && "loginRequired" === OO.code ? ZO() : WO(function(OO) {
          if (!(OO instanceof SO.e)) return console.error("Billing: changing a subscription failed:", OO), "store:subscriptionChangeFailed";
          switch (OO.code) {
            case "storeUnavailable":
              return console.warn("Billing: the store didn't take a subscription change:", OO), "store:subscriptionStoreUnavailable";
            case "subscriptionActionUnavailable":
              return console.warn("Billing: a subscription action billing no longer offers:", OO), "store:subscriptionActionUnavailable";
            default: {
              const DO = (0, EO.m)(OO);
              return null === DO && console.error("Billing: changing a subscription failed:", OO), null !== DO && void 0 !== DO ? DO : "store:subscriptionChangeFailed"
            }
          }
        }(OO))
      }
      const rO = UO && null !== OO && jO;
      return {
        subscription: dO,
        loaded: lO,
        loading: UO && null !== OO && !lO && !rO,
        loadFailed: rO,
        busy: yO,
        errorKey: YO,
        change: async function(OO, DO) {
          if (null === dO || yO || qO()) return !1;
          if (void 0 !== DO && !await DO()) return !1;
          iO(!0), WO(null);
          try {
            const DO = await
            function(OO, DO) {
              const MO = (0, wO.getBillingClient)();
              switch (DO) {
                case "cancel":
                  return MO.cancelSubscription(OO);
                case "resume":
                  return MO.resumeSubscription(OO);
                default:
                  return MO.changeSubscriptionAtRenewal(OO, DO.changeAtRenewalTo)
              }
            }(dO.key, OO);
            return RO((OO => null === OO ? null : {
              ...OO,
              for: uO,
              answer: DO
            })), (0, PO.f)(), !1
          } catch (MO) {
            return hO(MO), !0
          } finally {
            iO(!1)
          }
        },
        openManagePage: async function() {
          if (null === dO || yO || qO()) return;
          const OO = (0, QO.isDiscordClient)() ? null : window.open("", "_blank");
          iO(!0), WO(null);
          try {
            const DO = await (0, wO.getBillingClient)().subscriptionManagementUrl(dO.key, LO.d.get().getCurrentLanguageCode());
            null === OO ? await (0, gO.k)(DO) : (OO.opener = null, OO.location.href = DO)
          } catch (DO) {
            null === OO || void 0 === OO || OO.close(), hO(DO)
          } finally {
            iO(!1)
          }
        },
        reload: function() {
          eO(!1), NO((OO => OO + 1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);