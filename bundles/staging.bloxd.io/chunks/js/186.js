export const id = 186;
export const ids = [186];
export const modules = {
  10286: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => zU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(70),
      pU = eU(2807),
      KU = eU(789),
      TU = eU(2076),
      wU = eU(10236),
      qU = eU(1527),
      uU = eU(1853),
      AU = eU(2037),
      lU = eU(8109),
      JU = eU(1979),
      WU = eU(10291),
      aU = eU(1435);
    const zU = (0, OU.memo)((function(UU) {
      var jU;
      let {
        delegation: eU,
        compact: nU = !1
      } = UU;
      const {
        t: zU,
        selectedLanguage: fU
      } = (0, qU.P)(), [tU, HU] = (0, OU.useState)(!1), [DU, RU] = (0, OU.useState)(null), {
        delegationId: LU,
        game: SU,
        membershipName: cU,
        cores: NU,
        lockedUntil: XU,
        unlocked: oU
      } = eU, EU = null !== (jU = null === SU || void 0 === SU ? void 0 : SU.name) && void 0 !== jU ? jU : zU("memberCores:unavailableGame"), BU = (0, pU.n)(NU), ZU = oU || Date.now() >= XU, rU = UU => zU("memberCores:lockedUntil", {
        date: (0, WU.e)(fU.code, "memberCores:lockedUntil", UU)
      }), YU = async () => {
        var UU;
        if (await async function(UU, jU, eU) {
            return !0 === await uU.NotificationProvider.showPromptPopup({
              title: null === jU ? "memberCores:endTitle" : "memberCores:endTitleInGame",
              subtitle: "memberCores:endSubtitle",
              textOpts: {
                title: {
                  membership: UU,
                  game: jU
                },
                subtitle: {
                  cores: eU
                },
                cancelText: {
                  membership: UU
                }
              },
              confirmText: "memberCores:end",
              confirmTooltip: "",
              cancelText: "memberCores:keep",
              cancelTooltip: "",
              tone: "destructive",
              unlockPointerKey: "memberCoreEnd"
            }).getResult()
          }(cU, null !== (UU = null === SU || void 0 === SU ? void 0 : SU.name) && void 0 !== UU ? UU : null, BU)) {
          HU(!0), RU(null);
          try {
            const UU = await wU.c.end(LU);
            "locked" === UU.outcome && RU(rU(UU.lockedUntil))
          } catch (jU) {
            console.error("MemberCores: ending a delegation failed:", jU), RU(zU("memberCores:endFailed"))
          } finally {
            HU(!1)
          }
        }
      };
      return (0, aU.jsxs)("div", {
        className: FU()("MemberCoreDelegation", {
          MemberCoreDelegationCompact: nU
        }),
        children: [!nU && null !== SU && (0, aU.jsx)(AU.LinkPreserveSearch, {
          "aria-label": SU.name,
          to: (0, TU.y)((0, KU.B)(SU.schematicId), null === SU.urlId ? null : {
            urlId: SU.urlId,
            name: SU.name
          }),
          children: (0, aU.jsx)("div", {
            className: "MemberCoreDelegationImage",
            children: (0, aU.jsx)(lU.d, {
              game: SU
            })
          })
        }), !nU && null === SU && (0, aU.jsx)("div", {
          className: "MemberCoreDelegationImage"
        }), (0, aU.jsxs)("div", {
          className: "MemberCoreDelegationText",
          children: [(0, aU.jsx)("div", {
            className: "MemberCoreDelegationName",
            children: cU
          }), (0, aU.jsx)("div", {
            className: "MemberCoreDelegationGameName",
            children: EU
          }), (0, aU.jsx)("div", {
            className: "MemberCoreDelegationStatus",
            children: ZU ? BU : `${BU} \xb7 ${rU(XU)}`
          }), null !== DU && (0, aU.jsx)("div", {
            className: "MemberCoreDelegationError",
            children: DU
          })]
        }), (0, aU.jsxs)("div", {
          className: "MemberCoreDelegationActions",
          children: [ZU && (0, aU.jsx)(JU.T, {
            className: "MemberCoreDelegationButton",
            loading: tU,
            padDestructive: !0,
            onClick: () => {
              YU()
            },
            children: zU("memberCores:end")
          }), !1]
        })]
      })
    }))
  },
  10259: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU
    });
    var nU = eU(1527),
      FU = eU(10267),
      OU = eU(1435);
    const pU = {
      keepsUntil: "memberCores:cancelKeepsUntil",
      endsNow: "memberCores:cancelEndsNow"
    };

    function KU(UU) {
      let {
        management: jU,
        backsMemberships: eU
      } = UU;
      const {
        t: KU
      } = (0, nU.P)();
      return (0, OU.jsx)(FU.c, {
        management: jU,
        name: KU("memberCores:planName"),
        cancelSubtitleKeys: eU ? pU : void 0
      })
    }
  },
  10291: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => FU
    });
    var nU = eU(1527);

    function FU(UU, jU, eU) {
      return (0, nU.h)(UU, jU, function(UU) {
        return 6e4 * Math.ceil(UU / 6e4)
      }(eU), {
        month: "short",
        day: "numeric"
      })
    }
  },
  10271: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => lU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(70),
      pU = eU(789),
      KU = eU(2076),
      TU = eU(2004),
      wU = eU(2037),
      qU = eU(8109),
      uU = eU(1435);
    const AU = (0, OU.memo)((function(UU) {
      let {
        game: jU,
        analyticsValue: eU,
        onClick: nU
      } = UU;
      const {
        schematicId: FU,
        name: OU
      } = jU;
      return (0, uU.jsx)("li", {
        className: "MemberCoresGameTile",
        children: (0, uU.jsxs)(wU.LinkPreserveSearch, {
          className: "MemberCoresGameTileLink",
          to: (0, KU.y)((0, pU.B)(FU), jU),
          showPress: !0,
          title: OU,
          ...(0, TU.getAnalyticsClickAttributes)({
            id: "store.member_cores",
            value: eU
          }),
          onClick: nU,
          children: [(0, uU.jsx)("span", {
            className: "MemberCoresGameTileImage",
            children: (0, uU.jsx)(qU.d, {
              game: jU
            })
          }), (0, uU.jsx)("span", {
            className: "MemberCoresGameTileName",
            children: OU
          })]
        })
      })
    }));

    function lU(UU) {
      let {
        games: jU,
        layout: eU,
        analyticsValue: nU,
        onClick: OU
      } = UU;
      return (0, uU.jsx)("ul", {
        className: FU()("MemberCoresGameTiles", {
          MemberCoresGameTilesPage: "page" === eU
        }),
        children: jU.map((UU => (0, uU.jsx)(AU, {
          game: UU,
          analyticsValue: nU,
          onClick: OU
        }, UU.schematicId)))
      })
    }
  },
  10267: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => zU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(2776),
      pU = eU(10255),
      KU = eU(1527),
      TU = eU(1853),
      wU = eU(4257),
      qU = eU(5106),
      uU = eU(1899),
      AU = eU(1979),
      lU = eU(3039),
      JU = eU(1435);
    const WU = {
        year: "numeric",
        month: "short",
        day: "numeric"
      },
      aU = {
        keepsUntil: "store:cancelKeepsUntil",
        endsNow: "store:cancelEndsNow"
      };

    function zU(UU) {
      var jU;
      let {
        management: eU,
        name: nU,
        cancelSubtitleKeys: zU = aU,
        className: fU
      } = UU;
      const {
        t: tU,
        selectedLanguage: HU
      } = (0, KU.P)(), {
        subscription: DU,
        loadFailed: RU,
        busy: LU,
        errorKey: SU,
        change: cU,
        openManagePage: NU
      } = eU;
      if (RU) return (0, JU.jsx)("div", {
        className: FU()("SubscriptionManage SmallTextBold SubscriptionManageError", fU),
        children: tU("store:subscriptionLoadFailed")
      });
      if (null === DU) return null;
      const {
        date: XU,
        info: oU,
        actions: EU,
        pkg: BU,
        storePage: ZU
      } = DU, rU = XU.renews ? "store:renewsOn" : "store:endsOn", YU = (0, KU.h)(HU.code, rU, XU.at, WU), IU = null !== oU.billingIssueDetectedAt, GU = null === ZU ? null : tU("store:manageInStore", {
        store: pU.m[ZU.store]
      }), hU = null !== (jU = null === ZU || void 0 === ZU ? void 0 : ZU.url) && void 0 !== jU ? jU : null;
      return (0, JU.jsxs)("div", {
        className: FU()("SubscriptionManage", fU),
        children: [(0, JU.jsxs)("div", {
          className: "SubscriptionManageStatus SmallTextBold",
          children: [tU(rU, {
            date: YU
          }), XU.renews && null !== BU && (0, OU.subscriptionsSold)() && (0, JU.jsxs)(JU.Fragment, {
            children: [" \xb7 ", tU("store:pricePerMonth", {
              price: (0, qU.f)(BU)
            })]
          })]
        }), IU && (0, JU.jsxs)("div", {
          className: "SubscriptionManageWarning SmallTextBold",
          children: [(0, JU.jsx)(uU.c, {
            name: "triangle-exclamation"
          }), " ", tU("store:paymentFailing", {
            name: nU
          })]
        }), null !== GU && null === hU && (0, JU.jsx)("div", {
          className: "SubscriptionManageStatus SmallTextBold",
          children: GU
        }), (0, JU.jsxs)("div", {
          className: "SubscriptionManageActions",
          children: [null !== hU && (0, JU.jsx)(AU.i, {
            onClick: () => {
              (0, wU.f)(hU).catch((() => {}))
            },
            children: GU
          }), EU.manage && (0, JU.jsx)(AU.i, {
            disabled: LU,
            onClick: () => {
              NU()
            },
            children: tU(IU ? "store:updatePayment" : "payments:manageSubscription")
          }), EU.resume && (0, JU.jsx)(AU.f, {
            loading: LU,
            onClick: () => {
              cU("resume")
            },
            children: tU("store:resumeSubscription")
          }), EU.cancel && (0, JU.jsx)(lU.e, {
            className: "SubscriptionManageCancel",
            disabled: LU,
            padDestructive: !0,
            onClick: () => {
              cU("cancel", (() => async function(UU, jU, eU, nU) {
                const FU = Date.now() >= UU.info.currentPeriodEnd;
                return !0 === await TU.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: FU ? nU.endsNow : nU.keepsUntil,
                  textOpts: {
                    title: {
                      name: jU
                    },
                    subtitle: {
                      name: jU,
                      date: eU
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  tone: "destructive",
                  unlockPointerKey: "subscriptionCancel"
                }).getResult()
              }(DU, nU, (0, KU.h)(HU.code, zU.keepsUntil, oU.currentPeriodEnd, WU), zU)))
            },
            children: tU("store:cancelSubscription")
          })]
        }), null !== SU && (0, JU.jsx)("div", {
          className: "SubscriptionManageError SmallTextBold",
          children: tU(SU)
        })]
      })
    }
  },
  10278: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => JU,
      g: () => zU,
      k: () => aU
    });
    var nU = eU(70),
      FU = eU(2807),
      OU = eU(2776),
      pU = eU(10236),
      KU = eU(10242),
      TU = eU(4786),
      wU = eU(2020),
      qU = eU(1475),
      uU = eU(2799);

    function AU(UU, jU) {
      var eU;
      const nU = null !== (eU = UU.settledGames) && void 0 !== eU ? eU : null;
      if (null === nU) return null;
      if (!jU) return UU.gamesOnly ??= {
        games: nU,
        plans: []
      }, UU.gamesOnly;
      const FU = UU.settledPlans;
      return void 0 === FU ? null : (UU.withPlans ??= {
        games: nU,
        plans: FU
      }, UU.withPlans)
    }
    const lU = new class {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = UU, this.fetchPlans = jU, this.now = eU, this.current = null
      }
      peek(UU) {
        const jU = this.fresh();
        return null === jU ? null : AU(jU, UU)
      }
      async load(UU) {
        var jU;
        const eU = null !== (jU = this.fresh()) && void 0 !== jU ? jU : this.start();
        return UU && (eU.plans ??= this.fetchPlans().then((UU => (eU.settledPlans = UU, UU)))), await Promise.all([eU.games, UU ? eU.plans : null]), AU(eU, UU)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const UU = {
          staleAt: this.now() + uU.b,
          games: this.fetchGames().then((jU => {
            let {
              games: eU
            } = jU;
            return UU.settledGames = eU, eU
          }), (jU => (console.error("MemberCores: loading the games to spend MemberCores in failed:", jU), UU.settledGames = null, UU.staleAt = this.now() + 6e4, null)))
        };
        return this.current = UU, UU
      }
    }((async () => await wU.e.makeSocialApiRequest("/social/membercore-games", await qU.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, KU.h)(await (0, TU.h)(FU.p))));

    function JU() {
      if (!(0, OU.memberCorePlansSold)()) return;
      lU.load(!0);
      const {
        data: UU,
        failed: jU
      } = pU.c.getState();
      null !== UU || jU || pU.c.refreshUnlessFetching()
    }

    function WU(UU, jU) {
      const [eU, FU] = (0, nU.useState)((() => UU ? lU.peek(jU) : null));
      return (0, nU.useEffect)((() => {
        if (!UU) return;
        let eU = !1;
        return lU.load(jU).then((UU => {
          eU || FU(UU)
        })), () => {
          eU = !0
        }
      }), [UU, jU]), UU ? eU : null
    }

    function aU() {
      let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const jU = (0, OU.useMemberCorePlansSold)(),
        eU = WU(UU && jU, !0);
      return (0, nU.useMemo)((() => null === eU ? null : function(UU, jU) {
        const [eU] = jU;
        return 0 === UU.length || void 0 === eU ? null : {
          games: UU,
          smallestPlan: eU.pkg
        }
      }(eU.games, eU.plans)), [eU])
    }

    function zU() {
      var UU, jU;
      return null !== (UU = null === (jU = WU(!0, !1)) || void 0 === jU ? void 0 : jU.games) && void 0 !== UU ? UU : null
    }
  },
  10236: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => qU,
      d: () => AU,
      e: () => uU
    });
    var nU = eU(70),
      FU = eU(4710),
      OU = eU(2020),
      pU = eU(2240),
      KU = eU(1468),
      TU = eU(1475);
    class wU extends FU.e {
      constructor() {
        super("MemberCore delegations", ((UU, jU) => OU.e.makeSocialApiRequest("/social/membercores/mine", UU, {}, {
          retries: jU ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(pU.d, "memberships")
      }
      async end(UU) {
        const jU = {
            delegationId: UU
          },
          eU = await this.send("/social/membercores/end", jU);
        return "ended" === eU.outcome && this.refresh(), eU
      }
      async endLockNow(UU) {
        const jU = {
          delegationId: UU
        };
        await this.send("/social/membercores/end-lock-now", jU), this.refresh()
      }
      async send(UU, jU) {
        return await OU.e.makeSocialApiRequest(UU, await TU.userContextManager.getCurrentUserContext(), jU, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const qU = new wU;

    function uU() {
      const {
        userContext: UU
      } = (0, KU.b)();
      (0, nU.useEffect)((() => qU.refetchWhileShown()), []);
      const jU = (0, FU.j)(qU, !0);
      return jU.accountId === UU.whamm ? jU : {
        ...jU,
        data: null
      }
    }

    function AU(UU, jU) {
      return null !== UU && 0 === UU.ownedCores && jU.loaded && null === jU.subscription
    }
  },
  10242: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => KU,
      e: () => TU,
      h: () => OU,
      j: () => pU,
      l: () => FU
    });
    var nU = eU(2807);

    function FU(UU, jU) {
      var eU;
      return null !== (eU = UU.find((UU => UU.cores >= jU))) && void 0 !== eU ? eU : null
    }

    function OU(UU) {
      return UU.flatMap((UU => {
        const jU = (0, nU.o)(UU.productId);
        return null === jU ? (console.warn(`Billing: the MemberCores placement sells ${UU.productId}, which is no MemberCore plan`), []) : [{
          cores: jU,
          pkg: UU
        }]
      })).sort(((UU, jU) => UU.cores - jU.cores))
    }
    const pU = {
      entitlementId: nU.l,
      placementId: nU.p
    };

    function KU(UU) {
      return UU.flatMap((UU => {
        const jU = (0, nU.o)(UU);
        return null === jU ? (console.warn(`Billing: a MemberCore subscription can change to ${UU}, which is no MemberCore plan`), []) : [jU]
      }))
    }

    function TU(UU, jU) {
      return UU.filter((UU => jU.includes(UU.cores)))
    }
  },
  10255: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => uU,
      f: () => qU,
      j: () => wU,
      m: () => KU
    });
    var nU = eU(4798),
      FU = eU(2789),
      OU = eU(1167),
      pU = eU(4791);
    const KU = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function TU(UU, jU) {
      return null !== jU && void 0 !== jU ? jU : nU.p[UU]
    }

    function wU(UU, jU) {
      const eU = Object.values(UU.subscriptions).find((UU => UU.store === jU && !(0, nU.m)(UU.status)));
      return void 0 === eU ? null : TU(jU, eU.managementUrl)
    }

    function qU(UU, jU) {
      let {
        store: eU,
        managementUrl: OU
      } = UU;
      if (!(0, nU.j)(eU)) return null;
      return {
        store: eU,
        url: eU === jU || !(0, FU.c)(jU) ? TU(eU, OU) : null
      }
    }
    async function uU() {
      try {
        return function(UU) {
          const jU = new Map;
          for (const {
              store: eU,
              status: FU,
              autoRenewStatus: OU,
              managementUrl: pU
            }
            of Object.values(UU.subscriptions)) !(0, nU.j)(eU) || (0, nU.m)(FU) || "willNotRenew" === OU || jU.has(eU) || jU.set(eU, TU(eU, pU));
          return Array.from(jU, (UU => {
            let [jU, eU] = UU;
            return {
              store: jU,
              managementUrl: eU
            }
          }))
        }(await (0, OU.j)((0, pU.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (UU) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", UU), null
      }
    }
  },
  10257: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => OU
    });
    var nU = eU(4798),
      FU = eU(144);

    function OU(UU, jU, eU) {
      const OU = (0, FU.c)(UU.entitlements, jU);
      return void 0 === OU || null === OU.expiresAt || (0, nU.g)(OU) <= eU ? null : OU.willRenew && null === OU.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(OU.expiresAt, eU)
      } : {
        renews: !1,
        at: (0, nU.g)(OU)
      }
    }
  },
  10252: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => RU
    });
    var nU = eU(70),
      FU = eU(4805),
      OU = eU(4798),
      pU = eU(144),
      KU = eU(3025),
      TU = eU(1468),
      wU = eU(2240),
      qU = eU(858),
      uU = eU(1586),
      AU = eU(4257),
      lU = eU(2776),
      JU = eU(4834),
      WU = eU(4848),
      aU = eU(10255),
      zU = eU(10257),
      fU = eU(4786),
      tU = eU(4791);
    const HU = {
      cancel: !1,
      resume: !1,
      manage: !1,
      changeTo: [],
      changeAtRenewalTo: [],
      cancelChangeAtRenewal: !1
    };

    function DU() {
      (0, KU.h)({
        titleKey: "payments:logInToManageSubscription"
      })
    }

    function RU(UU, jU) {
      var eU;
      const {
        userContext: KU
      } = (0, TU.b)(), RU = (0, lU.usePurchasesAllowed)(), LU = jU && RU, SU = null !== (eU = null === UU || void 0 === UU ? void 0 : UU.placementId) && void 0 !== eU ? eU : null, [cU, NU] = (0, nU.useState)(null), [XU, oU] = (0, nU.useState)(!1), [EU, BU] = (0, nU.useState)(!1), [ZU, rU] = (0, nU.useState)(null), [YU, IU] = (0, nU.useState)(0);
      (0, nU.useEffect)((() => {
        if (!LU) return;
        let UU = !1;
        const jU = () => {
          Promise.all([(0, tU.getBillingClient)().getSubscriptions(), null === SU ? [] : (0, fU.h)(SU)]).then((jU => {
            let [eU, nU] = jU;
            UU || (NU({
              for: KU,
              answer: eU,
              packages: nU
            }), oU(!1))
          }), (jU => {
            console.error("Billing: loading the player's subscriptions failed:", jU), UU || oU(!0)
          }))
        };
        jU();
        const eU = wU.d.addRefetchListener("billing", jU);
        return () => {
          UU = !0, eU()
        }
      }), [LU, KU, SU, YU]);
      const GU = LU && null !== UU && null !== cU && cU.for === KU,
        hU = GU ? function(UU, jU, eU, nU) {
          var FU, KU, TU;
          const {
            customerInfo: wU,
            actions: qU
          } = UU, uU = (0, pU.c)(wU.entitlements, jU), AU = (0, zU.c)(wU, jU, nU);
          if (void 0 === uU || null === AU) return null;
          const JU = Object.entries(wU.subscriptions).find((UU => {
            let [, jU] = UU;
            return jU.productId === uU.productId && jU.store === uU.store && !(0, OU.m)(jU.status)
          }));
          if (void 0 === JU) return null;
          const [WU, fU] = JU, tU = (0, lU.getBillingStore)(), DU = null !== (FU = fU.pendingProductId) && void 0 !== FU ? FU : fU.productId, RU = fU.store === tU && null !== (KU = eU.find((UU => UU.productId === DU))) && void 0 !== KU ? KU : null;
          return {
            key: WU,
            info: fU,
            actions: null !== (TU = (0, pU.c)(qU, WU)) && void 0 !== TU ? TU : HU,
            date: AU,
            pkg: RU,
            storePage: (0, aU.f)(fU, tU)
          }
        }(cU.answer, UU.entitlementId, cU.packages, Date.now()) : null;

      function VU() {
        return !(0, lU.sessionActsForAccount)(KU) && (DU(), !0)
      }

      function yU(UU) {
        UU instanceof FU.e && "loginRequired" === UU.code ? DU() : rU(function(UU) {
          if (!(UU instanceof FU.e)) return console.error("Billing: changing a subscription failed:", UU), "store:subscriptionChangeFailed";
          switch (UU.code) {
            case "storeUnavailable":
              return console.warn("Billing: the store didn't take a subscription change:", UU), "store:subscriptionStoreUnavailable";
            case "subscriptionActionUnavailable":
              return console.warn("Billing: a subscription action billing no longer offers:", UU), "store:subscriptionActionUnavailable";
            default: {
              const jU = (0, JU.n)(UU);
              return null === jU && console.error("Billing: changing a subscription failed:", UU), null !== jU && void 0 !== jU ? jU : "store:subscriptionChangeFailed"
            }
          }
        }(UU))
      }
      const iU = LU && null !== UU && XU;
      return {
        subscription: hU,
        loaded: GU,
        loading: LU && null !== UU && !GU && !iU,
        loadFailed: iU,
        busy: EU,
        errorKey: ZU,
        change: async function(UU, jU) {
          if (null === hU || EU || VU()) return !1;
          if (void 0 !== jU && !await jU()) return !1;
          BU(!0), rU(null);
          try {
            const jU = await
            function(UU, jU) {
              const eU = (0, tU.getBillingClient)();
              switch (jU) {
                case "cancel":
                  return eU.cancelSubscription(UU);
                case "resume":
                  return eU.resumeSubscription(UU);
                default:
                  return eU.changeSubscriptionAtRenewal(UU, jU.changeAtRenewalTo)
              }
            }(hU.key, UU);
            return NU((UU => null === UU ? null : {
              ...UU,
              for: KU,
              answer: jU
            })), (0, WU.g)(), !1
          } catch (eU) {
            return yU(eU), !0
          } finally {
            BU(!1)
          }
        },
        openManagePage: async function() {
          if (null === hU || EU || VU()) return;
          const UU = (0, qU.isDiscordClient)() ? null : window.open("", "_blank");
          BU(!0), rU(null);
          try {
            const jU = await (0, tU.getBillingClient)().subscriptionManagementUrl(hU.key, uU.h.get().getCurrentLanguageCode());
            null === UU ? await (0, AU.f)(jU) : (UU.opener = null, UU.location.href = jU)
          } catch (jU) {
            null === UU || void 0 === UU || UU.close(), yU(jU)
          } finally {
            BU(!1)
          }
        },
        reload: function() {
          oU(!1), IU((UU => UU + 1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);