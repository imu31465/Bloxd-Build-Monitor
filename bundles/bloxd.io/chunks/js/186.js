export const id = 186;
export const ids = [186];
export const modules = {
  10095: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => He
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(64),
      Ye = Ne(2775),
      te = Ne(767),
      le = Ne(2066),
      se = Ne(10040),
      Qe = Ne(1535),
      xe = Ne(1834),
      Re = Ne(2028),
      Le = Ne(7976),
      me = Ne(1974),
      he = Ne(10104),
      ue = Ne(1411);
    const He = (0, ye.memo)((function(ee) {
      var Pe;
      let {
        delegation: Ne,
        compact: Me = !1
      } = ee;
      const {
        t: He,
        selectedLanguage: Xe
      } = (0, Qe.D)(), [de, Ve] = (0, ye.useState)(!1), [Fe, Se] = (0, ye.useState)(null), {
        delegationId: Ze,
        game: je,
        membershipName: Ke,
        cores: ze,
        lockedUntil: We,
        unlocked: ke
      } = Ne, De = null !== (Pe = null === je || void 0 === je ? void 0 : je.name) && void 0 !== Pe ? Pe : He("memberCores:unavailableGame"), Je = (0, Ye.r)(ze), ve = ke || Date.now() >= We, pe = ee => He("memberCores:lockedUntil", {
        date: (0, he.c)(Xe.code, "memberCores:lockedUntil", ee)
      }), Ae = async () => {
        var ee;
        if (await async function(ee, Pe, Ne) {
            return !0 === await xe.NotificationProvider.showPromptPopup({
              title: null === Pe ? "memberCores:endTitle" : "memberCores:endTitleInGame",
              subtitle: "memberCores:endSubtitle",
              textOpts: {
                title: {
                  membership: ee,
                  game: Pe
                },
                subtitle: {
                  cores: Ne
                },
                cancelText: {
                  membership: ee
                }
              },
              confirmText: "memberCores:end",
              confirmTooltip: "",
              cancelText: "memberCores:keep",
              cancelTooltip: "",
              tone: "destructive",
              unlockPointerKey: "memberCoreEnd"
            }).getResult()
          }(Ke, null !== (ee = null === je || void 0 === je ? void 0 : je.name) && void 0 !== ee ? ee : null, Je)) {
          Ve(!0), Se(null);
          try {
            const ee = await se.e.end(Ze);
            "locked" === ee.outcome && Se(pe(ee.lockedUntil))
          } catch (Pe) {
            console.error("MemberCores: ending a delegation failed:", Pe), Se(He("memberCores:endFailed"))
          } finally {
            Ve(!1)
          }
        }
      };
      return (0, ue.jsxs)("div", {
        className: qe()("MemberCoreDelegation", {
          MemberCoreDelegationCompact: Me
        }),
        children: [!Me && null !== je && (0, ue.jsx)(Re.LinkPreserveSearch, {
          "aria-label": je.name,
          to: (0, le.y)((0, te.y)(je.schematicId), null === je.urlId ? null : {
            urlId: je.urlId,
            name: je.name
          }),
          children: (0, ue.jsx)("div", {
            className: "MemberCoreDelegationImage",
            children: (0, ue.jsx)(Le.d, {
              game: je
            })
          })
        }), !Me && null === je && (0, ue.jsx)("div", {
          className: "MemberCoreDelegationImage"
        }), (0, ue.jsxs)("div", {
          className: "MemberCoreDelegationText",
          children: [(0, ue.jsx)("div", {
            className: "MemberCoreDelegationName",
            children: Ke
          }), (0, ue.jsx)("div", {
            className: "MemberCoreDelegationGameName",
            children: De
          }), (0, ue.jsx)("div", {
            className: "MemberCoreDelegationStatus",
            children: ve ? Je : `${Je} \xb7 ${pe(We)}`
          }), null !== Fe && (0, ue.jsx)("div", {
            className: "MemberCoreDelegationError",
            children: Fe
          })]
        }), (0, ue.jsxs)("div", {
          className: "MemberCoreDelegationActions",
          children: [ve && (0, ue.jsx)(me.R, {
            className: "MemberCoreDelegationButton",
            loading: de,
            padDestructive: !0,
            onClick: () => {
              Ae()
            },
            children: He("memberCores:end")
          }), !1]
        })]
      })
    }))
  },
  10077: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => te
    });
    var Me = Ne(1535),
      qe = Ne(10081),
      ye = Ne(1411);
    const Ye = {
      keepsUntil: "memberCores:cancelKeepsUntil",
      endsNow: "memberCores:cancelEndsNow"
    };

    function te(ee) {
      let {
        management: Pe,
        backsMemberships: Ne
      } = ee;
      const {
        t: te
      } = (0, Me.D)();
      return (0, ye.jsx)(qe.c, {
        management: Pe,
        name: te("memberCores:planName"),
        cancelSubtitleKeys: Ne ? Ye : void 0
      })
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
  10085: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Le
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(64),
      Ye = Ne(767),
      te = Ne(2066),
      le = Ne(1993),
      se = Ne(2028),
      Qe = Ne(7976),
      xe = Ne(1411);
    const Re = (0, ye.memo)((function(ee) {
      let {
        game: Pe,
        analyticsValue: Ne,
        onClick: Me
      } = ee;
      const {
        schematicId: qe,
        name: ye
      } = Pe;
      return (0, xe.jsx)("li", {
        className: "MemberCoresGameTile",
        children: (0, xe.jsxs)(se.LinkPreserveSearch, {
          className: "MemberCoresGameTileLink",
          to: (0, te.y)((0, Ye.y)(qe), Pe),
          showPress: !0,
          title: ye,
          ...(0, le.getAnalyticsClickAttributes)({
            id: "store.member_cores",
            value: Ne
          }),
          onClick: Me,
          children: [(0, xe.jsx)("span", {
            className: "MemberCoresGameTileImage",
            children: (0, xe.jsx)(Qe.d, {
              game: Pe
            })
          }), (0, xe.jsx)("span", {
            className: "MemberCoresGameTileName",
            children: ye
          })]
        })
      })
    }));

    function Le(ee) {
      let {
        games: Pe,
        layout: Ne,
        analyticsValue: Me,
        onClick: ye
      } = ee;
      return (0, xe.jsx)("ul", {
        className: qe()("MemberCoresGameTiles", {
          MemberCoresGameTilesPage: "page" === Ne
        }),
        children: Pe.map((ee => (0, xe.jsx)(Re, {
          game: ee,
          analyticsValue: Me,
          onClick: ye
        }, ee.schematicId)))
      })
    }
  },
  10081: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => He
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(2742),
      Ye = Ne(10064),
      te = Ne(1535),
      le = Ne(1834),
      se = Ne(4169),
      Qe = Ne(5013),
      xe = Ne(1874),
      Re = Ne(1974),
      Le = Ne(3005),
      me = Ne(1411);
    const he = {
        year: "numeric",
        month: "short",
        day: "numeric"
      },
      ue = {
        keepsUntil: "store:cancelKeepsUntil",
        endsNow: "store:cancelEndsNow"
      };

    function He(ee) {
      var Pe;
      let {
        management: Ne,
        name: Me,
        cancelSubtitleKeys: He = ue,
        className: Xe
      } = ee;
      const {
        t: de,
        selectedLanguage: Ve
      } = (0, te.D)(), {
        subscription: Fe,
        loadFailed: Se,
        busy: Ze,
        errorKey: je,
        change: Ke,
        openManagePage: ze
      } = Ne;
      if (Se) return (0, me.jsx)("div", {
        className: qe()("SubscriptionManage SmallTextBold SubscriptionManageError", Xe),
        children: de("store:subscriptionLoadFailed")
      });
      if (null === Fe) return null;
      const {
        date: We,
        info: ke,
        actions: De,
        pkg: Je,
        storePage: ve
      } = Fe, pe = We.renews ? "store:renewsOn" : "store:endsOn", Ae = (0, te.g)(Ve.code, pe, We.at, he), ne = null !== ke.billingIssueDetectedAt, Ue = null === ve ? null : de("store:manageInStore", {
        store: Ye.k[ve.store]
      }), we = null !== (Pe = null === ve || void 0 === ve ? void 0 : ve.url) && void 0 !== Pe ? Pe : null;
      return (0, me.jsxs)("div", {
        className: qe()("SubscriptionManage", Xe),
        children: [(0, me.jsxs)("div", {
          className: "SubscriptionManageStatus SmallTextBold",
          children: [de(pe, {
            date: Ae
          }), We.renews && null !== Je && (0, ye.subscriptionsSold)() && (0, me.jsxs)(me.Fragment, {
            children: [" \xb7 ", de("store:pricePerMonth", {
              price: (0, Qe.g)(Je)
            })]
          })]
        }), ne && (0, me.jsxs)("div", {
          className: "SubscriptionManageWarning SmallTextBold",
          children: [(0, me.jsx)(xe.b, {
            name: "triangle-exclamation"
          }), " ", de("store:paymentFailing", {
            name: Me
          })]
        }), null !== Ue && null === we && (0, me.jsx)("div", {
          className: "SubscriptionManageStatus SmallTextBold",
          children: Ue
        }), (0, me.jsxs)("div", {
          className: "SubscriptionManageActions",
          children: [null !== we && (0, me.jsx)(Re.i, {
            onClick: () => {
              (0, se.e)(we).catch((() => {}))
            },
            children: Ue
          }), De.manage && (0, me.jsx)(Re.i, {
            disabled: Ze,
            onClick: () => {
              ze()
            },
            children: de(ne ? "store:updatePayment" : "payments:manageSubscription")
          }), De.resume && (0, me.jsx)(Re.e, {
            loading: Ze,
            onClick: () => {
              Ke("resume")
            },
            children: de("store:resumeSubscription")
          }), De.cancel && (0, me.jsx)(Le.d, {
            className: "SubscriptionManageCancel",
            disabled: Ze,
            padDestructive: !0,
            onClick: () => {
              Ke("cancel", (() => async function(ee, Pe, Ne, Me) {
                const qe = Date.now() >= ee.info.currentPeriodEnd;
                return !0 === await le.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: qe ? Me.endsNow : Me.keepsUntil,
                  textOpts: {
                    title: {
                      name: Pe
                    },
                    subtitle: {
                      name: Pe,
                      date: Ne
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  tone: "destructive",
                  unlockPointerKey: "subscriptionCancel"
                }).getResult()
              }(Fe, Me, (0, te.g)(Ve.code, He.keepsUntil, ke.currentPeriodEnd, he), He)))
            },
            children: de("store:cancelSubscription")
          })]
        }), null !== je && (0, me.jsx)("div", {
          className: "SubscriptionManageError SmallTextBold",
          children: de(je)
        })]
      })
    }
  },
  10087: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => me,
      f: () => He,
      i: () => ue
    });
    var Me = Ne(64),
      qe = Ne(2775),
      ye = Ne(2742),
      Ye = Ne(10040),
      te = Ne(10047),
      le = Ne(4720),
      se = Ne(2006),
      Qe = Ne(1464),
      xe = Ne(2770);

    function Re(ee, Pe) {
      var Ne;
      const Me = null !== (Ne = ee.settledGames) && void 0 !== Ne ? Ne : null;
      if (null === Me) return null;
      if (!Pe) return ee.gamesOnly ??= {
        games: Me,
        plans: []
      }, ee.gamesOnly;
      const qe = ee.settledPlans;
      return void 0 === qe ? null : (ee.withPlans ??= {
        games: Me,
        plans: qe
      }, ee.withPlans)
    }
    const Le = new class {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = ee, this.fetchPlans = Pe, this.now = Ne, this.current = null
      }
      peek(ee) {
        const Pe = this.fresh();
        return null === Pe ? null : Re(Pe, ee)
      }
      async load(ee) {
        var Pe;
        const Ne = null !== (Pe = this.fresh()) && void 0 !== Pe ? Pe : this.start();
        return ee && (Ne.plans ??= this.fetchPlans().then((ee => (Ne.settledPlans = ee, ee)))), await Promise.all([Ne.games, ee ? Ne.plans : null]), Re(Ne, ee)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const ee = {
          staleAt: this.now() + xe.e,
          games: this.fetchGames().then((Pe => {
            let {
              games: Ne
            } = Pe;
            return ee.settledGames = Ne, Ne
          }), (Pe => (console.error("MemberCores: loading the games to spend MemberCores in failed:", Pe), ee.settledGames = null, ee.staleAt = this.now() + 6e4, null)))
        };
        return this.current = ee, ee
      }
    }((async () => await se.c.makeSocialApiRequest("/social/membercore-games", await Qe.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, te.g)(await (0, le.k)(qe.x))));

    function me() {
      if (!(0, ye.memberCorePlansSold)()) return;
      Le.load(!0);
      const {
        data: ee,
        failed: Pe
      } = Ye.e.getState();
      null !== ee || Pe || Ye.e.refreshUnlessFetching()
    }

    function he(ee, Pe) {
      const [Ne, qe] = (0, Me.useState)((() => ee ? Le.peek(Pe) : null));
      return (0, Me.useEffect)((() => {
        if (!ee) return;
        let Ne = !1;
        return Le.load(Pe).then((ee => {
          Ne || qe(ee)
        })), () => {
          Ne = !0
        }
      }), [ee, Pe]), ee ? Ne : null
    }

    function ue() {
      let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const Pe = (0, ye.useMemberCorePlansSold)(),
        Ne = he(ee && Pe, !0);
      return (0, Me.useMemo)((() => null === Ne ? null : function(ee, Pe) {
        const [Ne] = Pe;
        return 0 === ee.length || void 0 === Ne ? null : {
          games: ee,
          smallestPlan: Ne.pkg
        }
      }(Ne.games, Ne.plans)), [Ne])
    }

    function He() {
      var ee, Pe;
      return null !== (ee = null === (Pe = he(!0, !1)) || void 0 === Pe ? void 0 : Pe.games) && void 0 !== ee ? ee : null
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
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);