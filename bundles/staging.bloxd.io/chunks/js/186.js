export const id = 186;
export const ids = [186];
export const modules = {
  9989: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => bk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(76),
      wk = jk(2725),
      Tk = jk(782),
      ck = jk(2069),
      yk = jk(9938),
      Uk = jk(1528),
      Ak = jk(1828),
      Ck = jk(2034),
      Ek = jk(7920),
      Gk = jk(1970),
      Lk = jk(9992),
      Dk = jk(1413);
    const bk = (0, Qk.memo)((function(kk) {
      var Rk;
      let {
        delegation: jk,
        compact: rk = !1
      } = kk;
      const {
        t: bk,
        selectedLanguage: Bk
      } = (0, Uk.D)(), [Ik, dk] = (0, Qk.useState)(!1), [lk, Sk] = (0, Qk.useState)(null), {
        delegationId: qk,
        game: nk,
        membershipName: Kk,
        cores: ak,
        lockedUntil: pk,
        unlocked: zk
      } = jk, Fk = null !== (Rk = null === nk || void 0 === nk ? void 0 : nk.name) && void 0 !== Rk ? Rk : bk("memberCores:unavailableGame"), Hk = (0, wk.m)(ak), Zk = zk || Date.now() >= pk, tk = kk => bk("memberCores:lockedUntil", {
        date: (0, Lk.e)(Bk.code, "memberCores:lockedUntil", kk)
      }), Xk = async () => {
        var kk;
        if (await async function(kk, Rk, jk) {
            return !0 === await Ak.NotificationProvider.showPromptPopup({
              title: null === Rk ? "memberCores:endTitle" : "memberCores:endTitleInGame",
              subtitle: "memberCores:endSubtitle",
              textOpts: {
                title: {
                  membership: kk,
                  game: Rk
                },
                subtitle: {
                  cores: jk
                },
                cancelText: {
                  membership: kk
                }
              },
              confirmText: "memberCores:end",
              confirmTooltip: "",
              cancelText: "memberCores:keep",
              cancelTooltip: "",
              tone: "destructive",
              unlockPointerKey: "memberCoreEnd"
            }).getResult()
          }(Kk, null !== (kk = null === nk || void 0 === nk ? void 0 : nk.name) && void 0 !== kk ? kk : null, Hk)) {
          dk(!0), Sk(null);
          try {
            const kk = await yk.e.end(qk);
            "locked" === kk.outcome && Sk(tk(kk.lockedUntil))
          } catch (Rk) {
            console.error("MemberCores: ending a delegation failed:", Rk), Sk(bk("memberCores:endFailed"))
          } finally {
            dk(!1)
          }
        }
      };
      return (0, Dk.jsxs)("div", {
        className: Yk()("MemberCoreDelegation", {
          MemberCoreDelegationCompact: rk
        }),
        children: [!rk && null !== nk && (0, Dk.jsx)(Ck.LinkPreserveSearch, {
          "aria-label": nk.name,
          to: (0, ck.z)((0, Tk.B)(nk.schematicId), null === nk.urlId ? null : {
            urlId: nk.urlId,
            name: nk.name
          }),
          children: (0, Dk.jsx)("div", {
            className: "MemberCoreDelegationImage",
            children: (0, Dk.jsx)(Ek.b, {
              game: nk
            })
          })
        }), !rk && null === nk && (0, Dk.jsx)("div", {
          className: "MemberCoreDelegationImage"
        }), (0, Dk.jsxs)("div", {
          className: "MemberCoreDelegationText",
          children: [(0, Dk.jsx)("div", {
            className: "MemberCoreDelegationName",
            children: Kk
          }), (0, Dk.jsx)("div", {
            className: "MemberCoreDelegationGameName",
            children: Fk
          }), (0, Dk.jsx)("div", {
            className: "MemberCoreDelegationStatus",
            children: Zk ? Hk : `${Hk} \xb7 ${tk(pk)}`
          }), null !== lk && (0, Dk.jsx)("div", {
            className: "MemberCoreDelegationError",
            children: lk
          })]
        }), (0, Dk.jsxs)("div", {
          className: "MemberCoreDelegationActions",
          children: [Zk && (0, Dk.jsx)(Gk.T, {
            className: "MemberCoreDelegationButton",
            loading: Ik,
            padDestructive: !0,
            onClick: () => {
              Xk()
            },
            children: bk("memberCores:end")
          }), !1]
        })]
      })
    }))
  },
  9969: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Tk
    });
    var rk = jk(1528),
      Yk = jk(9977),
      Qk = jk(1413);
    const wk = {
      keepsUntil: "memberCores:cancelKeepsUntil",
      endsNow: "memberCores:cancelEndsNow"
    };

    function Tk(kk) {
      let {
        management: Rk,
        backsMemberships: jk
      } = kk;
      const {
        t: Tk
      } = (0, rk.D)();
      return (0, Qk.jsx)(Yk.c, {
        management: Rk,
        name: Tk("memberCores:planName"),
        cancelSubtitleKeys: jk ? wk : void 0
      })
    }
  },
  9992: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk
    });
    var rk = jk(1528);

    function Yk(kk, Rk, jk) {
      return (0, rk.e)(kk, Rk, function(kk) {
        return 6e4 * Math.ceil(kk / 6e4)
      }(jk), {
        month: "short",
        day: "numeric"
      })
    }
  },
  9980: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Ek
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(76),
      wk = jk(782),
      Tk = jk(2069),
      ck = jk(1995),
      yk = jk(2034),
      Uk = jk(7920),
      Ak = jk(1413);
    const Ck = (0, Qk.memo)((function(kk) {
      let {
        game: Rk,
        analyticsValue: jk,
        onClick: rk
      } = kk;
      const {
        schematicId: Yk,
        name: Qk
      } = Rk;
      return (0, Ak.jsx)("li", {
        className: "MemberCoresGameTile",
        children: (0, Ak.jsxs)(yk.LinkPreserveSearch, {
          className: "MemberCoresGameTileLink",
          to: (0, Tk.z)((0, wk.B)(Yk), Rk),
          showPress: !0,
          title: Qk,
          ...(0, ck.getAnalyticsClickAttributes)({
            id: "store.member_cores",
            value: jk
          }),
          onClick: rk,
          children: [(0, Ak.jsx)("span", {
            className: "MemberCoresGameTileImage",
            children: (0, Ak.jsx)(Uk.b, {
              game: Rk
            })
          }), (0, Ak.jsx)("span", {
            className: "MemberCoresGameTileName",
            children: Qk
          })]
        })
      })
    }));

    function Ek(kk) {
      let {
        games: Rk,
        layout: jk,
        analyticsValue: rk,
        onClick: Qk
      } = kk;
      return (0, Ak.jsx)("ul", {
        className: Yk()("MemberCoresGameTiles", {
          MemberCoresGameTilesPage: "page" === jk
        }),
        children: Rk.map((kk => (0, Ak.jsx)(Ck, {
          game: kk,
          analyticsValue: rk,
          onClick: Qk
        }, kk.schematicId)))
      })
    }
  },
  9977: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => bk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(2691),
      wk = jk(9961),
      Tk = jk(1528),
      ck = jk(1828),
      yk = jk(4230),
      Uk = jk(5021),
      Ak = jk(1867),
      Ck = jk(1970),
      Ek = jk(2978),
      Gk = jk(1413);
    const Lk = {
        year: "numeric",
        month: "short",
        day: "numeric"
      },
      Dk = {
        keepsUntil: "store:cancelKeepsUntil",
        endsNow: "store:cancelEndsNow"
      };

    function bk(kk) {
      var Rk;
      let {
        management: jk,
        name: rk,
        cancelSubtitleKeys: bk = Dk,
        className: Bk
      } = kk;
      const {
        t: Ik,
        selectedLanguage: dk
      } = (0, Tk.D)(), {
        subscription: lk,
        loadFailed: Sk,
        busy: qk,
        errorKey: nk,
        change: Kk,
        openManagePage: ak
      } = jk;
      if (Sk) return (0, Gk.jsx)("div", {
        className: Yk()("SubscriptionManage SmallTextBold SubscriptionManageError", Bk),
        children: Ik("store:subscriptionLoadFailed")
      });
      if (null === lk) return null;
      const {
        date: pk,
        info: zk,
        actions: Fk,
        pkg: Hk,
        storePage: Zk
      } = lk, tk = pk.renews ? "store:renewsOn" : "store:endsOn", Xk = (0, Tk.e)(dk.code, tk, pk.at, Lk), xk = null !== zk.billingIssueDetectedAt, Jk = null === Zk ? null : Ik("store:manageInStore", {
        store: wk.j[Zk.store]
      }), Nk = null !== (Rk = null === Zk || void 0 === Zk ? void 0 : Zk.url) && void 0 !== Rk ? Rk : null;
      return (0, Gk.jsxs)("div", {
        className: Yk()("SubscriptionManage", Bk),
        children: [(0, Gk.jsxs)("div", {
          className: "SubscriptionManageStatus SmallTextBold",
          children: [Ik(tk, {
            date: Xk
          }), pk.renews && null !== Hk && (0, Qk.subscriptionsSold)() && (0, Gk.jsxs)(Gk.Fragment, {
            children: [" \xb7 ", Ik("store:pricePerMonth", {
              price: (0, Uk.f)(Hk)
            })]
          })]
        }), xk && (0, Gk.jsxs)("div", {
          className: "SubscriptionManageWarning SmallTextBold",
          children: [(0, Gk.jsx)(Ak.e, {
            name: "triangle-exclamation"
          }), " ", Ik("store:paymentFailing", {
            name: rk
          })]
        }), null !== Jk && null === Nk && (0, Gk.jsx)("div", {
          className: "SubscriptionManageStatus SmallTextBold",
          children: Jk
        }), (0, Gk.jsxs)("div", {
          className: "SubscriptionManageActions",
          children: [null !== Nk && (0, Gk.jsx)(Ck.e, {
            onClick: () => {
              (0, yk.g)(Nk).catch((() => {}))
            },
            children: Jk
          }), Fk.manage && (0, Gk.jsx)(Ck.e, {
            disabled: qk,
            onClick: () => {
              ak()
            },
            children: Ik(xk ? "store:updatePayment" : "payments:manageSubscription")
          }), Fk.resume && (0, Gk.jsx)(Ck.d, {
            loading: qk,
            onClick: () => {
              Kk("resume")
            },
            children: Ik("store:resumeSubscription")
          }), Fk.cancel && (0, Gk.jsx)(Ek.e, {
            className: "SubscriptionManageCancel",
            disabled: qk,
            padDestructive: !0,
            onClick: () => {
              Kk("cancel", (() => async function(kk, Rk, jk, rk) {
                const Yk = Date.now() >= kk.info.currentPeriodEnd;
                return !0 === await ck.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: Yk ? rk.endsNow : rk.keepsUntil,
                  textOpts: {
                    title: {
                      name: Rk
                    },
                    subtitle: {
                      name: Rk,
                      date: jk
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  tone: "destructive",
                  unlockPointerKey: "subscriptionCancel"
                }).getResult()
              }(lk, rk, (0, Tk.e)(dk.code, bk.keepsUntil, zk.currentPeriodEnd, Lk), bk)))
            },
            children: Ik("store:cancelSubscription")
          })]
        }), null !== nk && (0, Gk.jsx)("div", {
          className: "SubscriptionManageError SmallTextBold",
          children: Ik(nk)
        })]
      })
    }
  },
  9987: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Gk,
      h: () => bk,
      i: () => Dk
    });
    var rk = jk(76),
      Yk = jk(2725),
      Qk = jk(2691),
      wk = jk(9938),
      Tk = jk(9945),
      ck = jk(4738),
      yk = jk(2015),
      Uk = jk(1463),
      Ak = jk(2720);

    function Ck(kk, Rk) {
      var jk;
      const rk = null !== (jk = kk.settledGames) && void 0 !== jk ? jk : null;
      if (null === rk) return null;
      if (!Rk) return kk.gamesOnly ??= {
        games: rk,
        plans: []
      }, kk.gamesOnly;
      const Yk = kk.settledPlans;
      return void 0 === Yk ? null : (kk.withPlans ??= {
        games: rk,
        plans: Yk
      }, kk.withPlans)
    }
    const Ek = new class {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = kk, this.fetchPlans = Rk, this.now = jk, this.current = null
      }
      peek(kk) {
        const Rk = this.fresh();
        return null === Rk ? null : Ck(Rk, kk)
      }
      async load(kk) {
        var Rk;
        const jk = null !== (Rk = this.fresh()) && void 0 !== Rk ? Rk : this.start();
        return kk && (jk.plans ??= this.fetchPlans().then((kk => (jk.settledPlans = kk, kk)))), await Promise.all([jk.games, kk ? jk.plans : null]), Ck(jk, kk)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const kk = {
          staleAt: this.now() + Ak.c,
          games: this.fetchGames().then((Rk => {
            let {
              games: jk
            } = Rk;
            return kk.settledGames = jk, jk
          }), (Rk => (console.error("MemberCores: loading the games to spend MemberCores in failed:", Rk), kk.settledGames = null, kk.staleAt = this.now() + 6e4, null)))
        };
        return this.current = kk, kk
      }
    }((async () => await yk.d.makeSocialApiRequest("/social/membercore-games", await Uk.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, Tk.f)(await (0, ck.g)(Yk.r))));

    function Gk() {
      if (!(0, Qk.memberCorePlansSold)()) return;
      Ek.load(!0);
      const {
        data: kk,
        failed: Rk
      } = wk.e.getState();
      null !== kk || Rk || wk.e.refreshUnlessFetching()
    }

    function Lk(kk, Rk) {
      const [jk, Yk] = (0, rk.useState)((() => kk ? Ek.peek(Rk) : null));
      return (0, rk.useEffect)((() => {
        if (!kk) return;
        let jk = !1;
        return Ek.load(Rk).then((kk => {
          jk || Yk(kk)
        })), () => {
          jk = !0
        }
      }), [kk, Rk]), kk ? jk : null
    }

    function Dk() {
      let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const Rk = (0, Qk.useMemberCorePlansSold)(),
        jk = Lk(kk && Rk, !0);
      return (0, rk.useMemo)((() => null === jk ? null : function(kk, Rk) {
        const [jk] = Rk;
        return 0 === kk.length || void 0 === jk ? null : {
          games: kk,
          smallestPlan: jk.pkg
        }
      }(jk.games, jk.plans)), [jk])
    }

    function bk() {
      var kk, Rk;
      return null !== (kk = null === (Rk = Lk(!0, !1)) || void 0 === Rk ? void 0 : Rk.games) && void 0 !== kk ? kk : null
    }
  },
  9938: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Uk,
      h: () => Ck,
      i: () => Ak
    });
    var rk = jk(76),
      Yk = jk(4660),
      Qk = jk(2015),
      wk = jk(2205),
      Tk = jk(1454),
      ck = jk(1463);
    class yk extends Yk.e {
      constructor() {
        super("MemberCore delegations", ((kk, Rk) => Qk.d.makeSocialApiRequest("/social/membercores/mine", kk, {}, {
          retries: Rk ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(wk.d, "memberships")
      }
      async end(kk) {
        const Rk = {
            delegationId: kk
          },
          jk = await this.send("/social/membercores/end", Rk);
        return "ended" === jk.outcome && this.refresh(), jk
      }
      async endLockNow(kk) {
        const Rk = {
          delegationId: kk
        };
        await this.send("/social/membercores/end-lock-now", Rk), this.refresh()
      }
      async send(kk, Rk) {
        return await Qk.d.makeSocialApiRequest(kk, await ck.userContextManager.getCurrentUserContext(), Rk, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const Uk = new yk;

    function Ak() {
      const {
        userContext: kk
      } = (0, Tk.d)();
      (0, rk.useEffect)((() => Uk.refetchWhileShown()), []);
      const Rk = (0, Yk.m)(Uk, !0);
      return Rk.accountId === kk.whamm ? Rk : {
        ...Rk,
        data: null
      }
    }

    function Ck(kk, Rk) {
      return null !== kk && 0 === kk.ownedCores && Rk.loaded && null === Rk.subscription
    }
  },
  9945: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Tk,
      e: () => ck,
      f: () => Qk,
      i: () => wk,
      m: () => Yk
    });
    var rk = jk(2725);

    function Yk(kk, Rk) {
      var jk;
      return null !== (jk = kk.find((kk => kk.cores >= Rk))) && void 0 !== jk ? jk : null
    }

    function Qk(kk) {
      return kk.flatMap((kk => {
        const Rk = (0, rk.n)(kk.productId);
        return null === Rk ? (console.warn(`Billing: the MemberCores placement sells ${kk.productId}, which is no MemberCore plan`), []) : [{
          cores: Rk,
          pkg: kk
        }]
      })).sort(((kk, Rk) => kk.cores - Rk.cores))
    }
    const wk = {
      entitlementId: rk.l,
      placementId: rk.r
    };

    function Tk(kk) {
      return kk.flatMap((kk => {
        const Rk = (0, rk.n)(kk);
        return null === Rk ? (console.warn(`Billing: a MemberCore subscription can change to ${kk}, which is no MemberCore plan`), []) : [Rk]
      }))
    }

    function ck(kk, Rk) {
      return kk.filter((kk => Rk.includes(kk.cores)))
    }
  },
  9961: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Ak,
      d: () => Uk,
      f: () => yk,
      j: () => Tk
    });
    var rk = jk(4756),
      Yk = jk(2708),
      Qk = jk(1163),
      wk = jk(4742);
    const Tk = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function ck(kk, Rk) {
      return null !== Rk && void 0 !== Rk ? Rk : rk.l[kk]
    }

    function yk(kk, Rk) {
      const jk = Object.values(kk.subscriptions).find((kk => kk.store === Rk && !(0, rk.i)(kk.status)));
      return void 0 === jk ? null : ck(Rk, jk.managementUrl)
    }

    function Uk(kk, Rk) {
      let {
        store: jk,
        managementUrl: Qk
      } = kk;
      if (!(0, rk.h)(jk)) return null;
      return {
        store: jk,
        url: jk === Rk || !(0, Yk.b)(Rk) ? ck(jk, Qk) : null
      }
    }
    async function Ak() {
      try {
        return function(kk) {
          const Rk = new Map;
          for (const {
              store: jk,
              status: Yk,
              autoRenewStatus: Qk,
              managementUrl: wk
            }
            of Object.values(kk.subscriptions)) !(0, rk.h)(jk) || (0, rk.i)(Yk) || "willNotRenew" === Qk || Rk.has(jk) || Rk.set(jk, ck(jk, wk));
          return Array.from(Rk, (kk => {
            let [Rk, jk] = kk;
            return {
              store: Rk,
              managementUrl: jk
            }
          }))
        }(await (0, Qk.g)((0, wk.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (kk) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", kk), null
      }
    }
  },
  9967: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Qk
    });
    var rk = jk(4756),
      Yk = jk(163);

    function Qk(kk, Rk, jk) {
      const Qk = (0, Yk.b)(kk.entitlements, Rk);
      return void 0 === Qk || null === Qk.expiresAt || (0, rk.g)(Qk) <= jk ? null : Qk.willRenew && null === Qk.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(Qk.expiresAt, jk)
      } : {
        renews: !1,
        at: (0, rk.g)(Qk)
      }
    }
  },
  9954: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Sk
    });
    var rk = jk(76),
      Yk = jk(4759),
      Qk = jk(4756),
      wk = jk(163),
      Tk = jk(2956),
      ck = jk(1454),
      yk = jk(2205),
      Uk = jk(835),
      Ak = jk(1583),
      Ck = jk(4230),
      Ek = jk(2691),
      Gk = jk(4783),
      Lk = jk(4795),
      Dk = jk(9961),
      bk = jk(9967),
      Bk = jk(4738),
      Ik = jk(4742);
    const dk = {
      cancel: !1,
      resume: !1,
      manage: !1,
      changeTo: [],
      changeAtRenewalTo: [],
      cancelChangeAtRenewal: !1
    };

    function lk() {
      (0, Tk.e)({
        titleKey: "payments:logInToManageSubscription"
      })
    }

    function Sk(kk, Rk) {
      var jk;
      const {
        userContext: Tk
      } = (0, ck.d)(), Sk = (0, Ek.usePurchasesAllowed)(), qk = Rk && Sk, nk = null !== (jk = null === kk || void 0 === kk ? void 0 : kk.placementId) && void 0 !== jk ? jk : null, [Kk, ak] = (0, rk.useState)(null), [pk, zk] = (0, rk.useState)(!1), [Fk, Hk] = (0, rk.useState)(!1), [Zk, tk] = (0, rk.useState)(null), [Xk, xk] = (0, rk.useState)(0);
      (0, rk.useEffect)((() => {
        if (!qk) return;
        let kk = !1;
        const Rk = () => {
          Promise.all([(0, Ik.getBillingClient)().getSubscriptions(), null === nk ? [] : (0, Bk.g)(nk)]).then((Rk => {
            let [jk, rk] = Rk;
            kk || (ak({
              for: Tk,
              answer: jk,
              packages: rk
            }), zk(!1))
          }), (Rk => {
            console.error("Billing: loading the player's subscriptions failed:", Rk), kk || zk(!0)
          }))
        };
        Rk();
        const jk = yk.d.addRefetchListener("billing", Rk);
        return () => {
          kk = !0, jk()
        }
      }), [qk, Tk, nk, Xk]);
      const Jk = qk && null !== kk && null !== Kk && Kk.for === Tk,
        Nk = Jk ? function(kk, Rk, jk, rk) {
          var Yk, Tk, ck;
          const {
            customerInfo: yk,
            actions: Uk
          } = kk, Ak = (0, wk.b)(yk.entitlements, Rk), Ck = (0, bk.e)(yk, Rk, rk);
          if (void 0 === Ak || null === Ck) return null;
          const Gk = Object.entries(yk.subscriptions).find((kk => {
            let [, Rk] = kk;
            return Rk.productId === Ak.productId && Rk.store === Ak.store && !(0, Qk.i)(Rk.status)
          }));
          if (void 0 === Gk) return null;
          const [Lk, Bk] = Gk, Ik = (0, Ek.getBillingStore)(), lk = null !== (Yk = Bk.pendingProductId) && void 0 !== Yk ? Yk : Bk.productId, Sk = Bk.store === Ik && null !== (Tk = jk.find((kk => kk.productId === lk))) && void 0 !== Tk ? Tk : null;
          return {
            key: Lk,
            info: Bk,
            actions: null !== (ck = (0, wk.b)(Uk, Lk)) && void 0 !== ck ? ck : dk,
            date: Ck,
            pkg: Sk,
            storePage: (0, Dk.d)(Bk, Ik)
          }
        }(Kk.answer, kk.entitlementId, Kk.packages, Date.now()) : null;

      function vk() {
        return !(0, Ek.sessionActsForAccount)(Tk) && (lk(), !0)
      }

      function fk(kk) {
        kk instanceof Yk.c && "loginRequired" === kk.code ? lk() : tk(function(kk) {
          if (!(kk instanceof Yk.c)) return console.error("Billing: changing a subscription failed:", kk), "store:subscriptionChangeFailed";
          switch (kk.code) {
            case "storeUnavailable":
              return console.warn("Billing: the store didn't take a subscription change:", kk), "store:subscriptionStoreUnavailable";
            case "subscriptionActionUnavailable":
              return console.warn("Billing: a subscription action billing no longer offers:", kk), "store:subscriptionActionUnavailable";
            default: {
              const Rk = (0, Gk.n)(kk);
              return null === Rk && console.error("Billing: changing a subscription failed:", kk), null !== Rk && void 0 !== Rk ? Rk : "store:subscriptionChangeFailed"
            }
          }
        }(kk))
      }
      const ik = qk && null !== kk && pk;
      return {
        subscription: Nk,
        loaded: Jk,
        loading: qk && null !== kk && !Jk && !ik,
        loadFailed: ik,
        busy: Fk,
        errorKey: Zk,
        change: async function(kk, Rk) {
          if (null === Nk || Fk || vk()) return !1;
          if (void 0 !== Rk && !await Rk()) return !1;
          Hk(!0), tk(null);
          try {
            const Rk = await
            function(kk, Rk) {
              const jk = (0, Ik.getBillingClient)();
              switch (Rk) {
                case "cancel":
                  return jk.cancelSubscription(kk);
                case "resume":
                  return jk.resumeSubscription(kk);
                default:
                  return jk.changeSubscriptionAtRenewal(kk, Rk.changeAtRenewalTo)
              }
            }(Nk.key, kk);
            return ak((kk => null === kk ? null : {
              ...kk,
              for: Tk,
              answer: Rk
            })), (0, Lk.g)(), !1
          } catch (jk) {
            return fk(jk), !0
          } finally {
            Hk(!1)
          }
        },
        openManagePage: async function() {
          if (null === Nk || Fk || vk()) return;
          const kk = (0, Uk.isDiscordClient)() ? null : window.open("", "_blank");
          Hk(!0), tk(null);
          try {
            const Rk = await (0, Ik.getBillingClient)().subscriptionManagementUrl(Nk.key, Ak.i.get().getCurrentLanguageCode());
            null === kk ? await (0, Ck.g)(Rk) : (kk.opener = null, kk.location.href = Rk)
          } catch (Rk) {
            null === kk || void 0 === kk || kk.close(), fk(Rk)
          } finally {
            Hk(!1)
          }
        },
        reload: function() {
          zk(!1), xk((kk => kk + 1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);