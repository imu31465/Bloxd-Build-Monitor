export const id = 184;
export const ids = [184];
export const modules = {
  10852: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => xk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(62),
      wk = Ck(2886),
      ik = Ck(149),
      Gk = Ck(2106),
      Vk = Ck(10804),
      Yk = Ck(1510),
      dk = Ck(1874),
      uk = Ck(2079),
      Kk = Ck(8708),
      Qk = Ck(2007),
      Jk = Ck(10860),
      Pk = Ck(1402);
    const xk = (0, Tk.memo)((function(kk) {
      var ek;
      let {
        delegation: Ck,
        endsAt: Xk,
        compact: xk = !1
      } = kk;
      const {
        t: ck,
        selectedLanguage: Ak
      } = (0, Yk.D)(), [yk, Uk] = (0, Tk.useState)(!1), [Rk, lk] = (0, Tk.useState)(null), {
        delegationId: pk,
        game: nk,
        membershipName: fk,
        cores: Zk,
        lockedUntil: ak,
        unlocked: qk
      } = Ck, bk = null !== (ek = null === nk || void 0 === nk ? void 0 : nk.name) && void 0 !== ek ? ek : ck("memberCores:unavailableGame"), rk = (0, wk.I)(Zk), Mk = qk || Date.now() >= ak, jk = kk => ck("memberCores:lockedUntil", {
        date: (0, Jk.c)(Ak.code, "memberCores:lockedUntil", kk)
      });
      let Lk = null;
      null !== Xk ? Lk = ck("memberCores:endsOn", {
        date: (0, Jk.c)(Ak.code, "memberCores:endsOn", Xk)
      }) : Mk || (Lk = jk(ak));
      const zk = async () => {
        var kk;
        if (await async function(kk, ek, Ck) {
            return !0 === await dk.NotificationProvider.showPromptPopup({
              title: null === ek ? "memberCores:endTitle" : "memberCores:endTitleInGame",
              subtitle: "memberCores:endSubtitle",
              textOpts: {
                title: {
                  membership: kk,
                  game: ek
                },
                subtitle: {
                  cores: Ck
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
          }(fk, null !== (kk = null === nk || void 0 === nk ? void 0 : nk.name) && void 0 !== kk ? kk : null, rk)) {
          Uk(!0), lk(null);
          try {
            const kk = await Vk.e.end(pk);
            "locked" === kk.outcome && lk(jk(kk.lockedUntil))
          } catch (ek) {
            console.error("MemberCores: ending a delegation failed:", ek), lk(ck("memberCores:endFailed"))
          } finally {
            Uk(!1)
          }
        }
      };
      return (0, Pk.jsxs)("div", {
        className: Sk()("MemberCoreDelegation", {
          MemberCoreDelegationCompact: xk
        }),
        children: [!xk && null !== nk && (0, Pk.jsx)(uk.LinkPreserveSearch, {
          "aria-label": nk.name,
          to: (0, Gk.r)((0, ik.y)(nk.schematicId), null === nk.urlId ? null : {
            urlId: nk.urlId,
            name: nk.name
          }),
          children: (0, Pk.jsx)("div", {
            className: "MemberCoreDelegationImage",
            children: (0, Pk.jsx)(Kk.e, {
              game: nk
            })
          })
        }), !xk && null === nk && (0, Pk.jsx)("div", {
          className: "MemberCoreDelegationImage"
        }), (0, Pk.jsxs)("div", {
          className: "MemberCoreDelegationText",
          children: [(0, Pk.jsx)("div", {
            className: "MemberCoreDelegationName",
            children: fk
          }), (0, Pk.jsx)("div", {
            className: "MemberCoreDelegationGameName",
            children: bk
          }), (0, Pk.jsx)("div", {
            className: "MemberCoreDelegationStatus",
            children: null === Lk ? rk : `${rk} \xb7 ${Lk}`
          }), null !== Rk && (0, Pk.jsx)("div", {
            className: "MemberCoreDelegationError",
            children: Rk
          })]
        }), (0, Pk.jsxs)("div", {
          className: "MemberCoreDelegationActions",
          children: [Mk && (0, Pk.jsx)(Qk.S, {
            className: "MemberCoreDelegationButton",
            loading: yk,
            padDestructive: !0,
            onClick: () => {
              zk()
            },
            children: ck("memberCores:end")
          }), !1]
        })]
      })
    }))
  },
  10866: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ck,
      g: () => yk,
      h: () => xk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(62),
      wk = Ck(2886),
      ik = Ck(5707),
      Gk = Ck(10813),
      Vk = Ck(1510),
      Yk = Ck(5624),
      dk = Ck(5652),
      uk = Ck(4702),
      Kk = Ck(5959),
      Qk = Ck(2007),
      Jk = Ck(5965),
      Pk = Ck(1402);

    function xk(kk, ek) {
      var Ck, Xk, Sk;
      let Tk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return null === kk ? null : null !== (Ck = null !== (Xk = null !== (Sk = kk.find((kk => kk.cores === ek))) && void 0 !== Sk ? Sk : (0, Gk.p)(kk, Tk)) && void 0 !== Xk ? Xk : kk.at(-1)) && void 0 !== Ck ? Ck : null
    }

    function ck(kk) {
      var ek;
      let {
        plans: Ck,
        loadingLevels: Xk = wk.z,
        actionLabel: Sk,
        busy: Gk,
        paymentPending: uk = !1,
        notice: ck,
        closed: yk = !1,
        analyticsClick: Uk,
        quiet: Rk = !1,
        startOnCores: lk = 0,
        nK: pk,
        onChoose: nk
      } = kk;
      const {
        t: fk
      } = (0, Vk.D)(), Zk = Rk ? Qk.d : Qk.i, [ak, qk] = (0, Tk.useState)(null), bk = void 0 === pk ? ak : pk.cores, rk = xk(Ck, bk, lk), Mk = null === rk ? "\u2026" : (0, ik.f)(fk, rk.pkg, "short"), jk = null !== (ek = null === Ck || void 0 === Ck ? void 0 : Ck.map((kk => ({
        cores: kk.cores,
        pkg: kk.pkg
      })))) && void 0 !== ek ? ek : Xk.map((kk => ({
        cores: kk,
        pkg: null
      })));
      return (0, Pk.jsxs)(Pk.Fragment, {
        children: [(0, Pk.jsx)("div", {
          className: "MemberCorePlans",
          children: jk.map((kk => {
            let {
              cores: ek,
              pkg: Xk
            } = kk;
            return (0, Pk.jsx)(Ak, {
              cores: ek,
              pkg: Xk,
              picked: !yk && ek === (null === rk || void 0 === rk ? void 0 : rk.cores),
              off: yk,
              disabled: null === Ck || Gk || uk || yk,
              onPick: void 0 === pk ? qk : pk.set
            }, ek)
          }))
        }), (0, Pk.jsx)(Zk, {
          className: "MemberCoresButton MemberCorePlanAction",
          disabled: null === rk || uk || yk,
          loading: Gk,
          onClick: () => {
            const kk = rk;
            qk(kk.cores), nk(kk)
          },
          analyticsClick: Uk,
          children: (0, Pk.jsxs)("span", {
            className: "MemberCorePlanActionLabel",
            children: [(0, Pk.jsx)("span", {
              children: (0, Pk.jsx)(Jk.e, {
                label: Sk(Mk),
                price: null === rk ? Mk : (0, Yk.e)(rk.pkg)
              })
            }), (0, Pk.jsx)("span", {
              className: "MemberCorePlanRecurring",
              children: fk("payments:recurring")
            })]
          })
        }), (0, Pk.jsx)(dk.b, {
          notice: ck,
          className: "SmallTextBold MemberCorePlansNotice"
        }), (null === ck || void 0 === ck ? void 0 : ck.offersRestore) && (0, Pk.jsx)(Kk.i, {})]
      })
    }
    const Ak = (0, Tk.memo)((function(kk) {
      let {
        cores: ek,
        pkg: Ck,
        picked: Xk,
        off: Tk,
        disabled: Gk,
        onPick: dk
      } = kk;
      const {
        t: Kk
      } = (0, Vk.D)(), Qk = null === Ck ? null : {
        price: (0, Yk.e)(Ck),
        label: (0, ik.f)(Kk, Ck, "short")
      };
      return (0, Pk.jsxs)("button", {
        type: "button",
        className: Sk()("MemberCorePlan", {
          Selected: Xk,
          Off: Tk
        }),
        "aria-pressed": Xk,
        "aria-label": null === Qk ? (0, wk.I)(ek) : `${(0,wk.I)(ek)}, ${Qk.label}`,
        disabled: Gk,
        onClick: () => {
          dk(ek)
        },
        children: [(0, Pk.jsx)(uk.c, {
          amount: ek,
          className: "MemberCorePlanCount"
        }), (0, Pk.jsxs)("span", {
          className: "MemberCorePlanPrice",
          children: [null === Qk && "\u2026", null !== Qk && (0, Pk.jsx)(Jk.e, {
            ...Qk
          })]
        })]
      })
    }));

    function yk(kk) {
      let {
        retry: ek
      } = kk;
      return (0, Pk.jsx)("section", {
        className: "MemberCoresSection",
        children: (0, Pk.jsx)(dk.c, {
          messageKey: "memberCores:plansLoadFailed",
          retry: ek,
          unwrapped: !0,
          noticeClassName: "MemberCoresError",
          buttonClassName: "MemberCoresButton MemberCorePlansRetry"
        })
      })
    }
  },
  10881: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => dk
    });
    var Xk = Ck(2856),
      Sk = Ck(10813),
      Tk = Ck(5429),
      wk = Ck(5522),
      ik = Ck(10820),
      Gk = Ck(1510),
      Vk = Ck(10866),
      Yk = Ck(1402);

    function dk(kk) {
      let {
        upgrading: ek,
        quiet: Ck = !1,
        nK: dk,
        startOnCores: uk = 0,
        saysWhyClosed: Kk = !0
      } = kk;
      const {
        t: Qk
      } = (0, Gk.D)(), {
        plans: Jk,
        loadFailed: Pk,
        retry: xk,
        purchaseUnderWay: ck,
        subscribeHeld: Ak,
        notice: yk,
        changePlan: Uk
      } = (0, ik.c)(wk.d), Rk = null === Jk ? null : (0, Sk.f)(Jk, ek.levels), lk = ek.subscription.actions.planChangedToday;
      return Pk ? (0, Yk.jsx)(Vk.g, {
        retry: xk
      }) : 0 === (null === Rk || void 0 === Rk ? void 0 : Rk.length) ? null : (0, Yk.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, Yk.jsx)("h2", {
          className: "MemberCoresSectionTitle",
          children: Qk("memberCores:biggerPlans")
        }), (0, Yk.jsx)("div", {
          className: "MemberCoresNote",
          children: Qk((pk = (0, Xk.getBillingStore)(), "googlePlay" === pk ? "memberCores:upgradeKeepsRenewalDate" : "appStore" === pk ? "memberCores:upgradeRefundsUnused" : "memberCores:upgradeStartsToday"))
        }), (0, Yk.jsx)(Vk.d, {
          plans: Rk,
          loadingLevels: ek.levels,
          quiet: Ck,
          nK: dk,
          startOnCores: !0 === (null === Rk || void 0 === Rk ? void 0 : Rk.some((kk => kk.cores >= uk))) ? uk : 0,
          actionLabel: kk => Qk("payments:upgrade", {
            price: kk
          }),
          busy: ck,
          paymentPending: Ak,
          notice: null !== yk && void 0 !== yk ? yk : lk && Kk ? {
            kind: "info",
            key: Tk.h
          } : null,
          closed: lk,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores_upgrade"
          },
          onChoose: kk => {
            Uk(ek, kk, "memberCores").then((kk => {
              "failed" === (null === kk || void 0 === kk ? void 0 : kk.kind) && kk.errorKey === Tk.e && ek.reload()
            }))
          }
        })]
      });
      var pk
    }
  },
  10863: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => wk
    });
    var Xk = Ck(1510),
      Sk = Ck(4702),
      Tk = Ck(1402);

    function wk(kk) {
      let {
        mine: ek,
        amountClassName: Ck
      } = kk;
      const {
        t: wk
      } = (0, Xk.D)();
      return (0, Tk.jsxs)(Tk.Fragment, {
        children: [(0, Tk.jsx)(Sk.c, {
          amount: ek.freeCores,
          className: Ck
        }), wk(1 === ek.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
          owned: String(ek.ownedCores)
        })]
      })
    }
  },
  10832: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => dk
    });
    var Xk = Ck(2886),
      Sk = Ck(2856),
      Tk = Ck(1510),
      wk = Ck(5741),
      ik = Ck(1402);
    const Gk = {
        keepsUntil: "memberCores:cancelKeepsUntil",
        endsNow: "memberCores:cancelEndsNow"
      },
      Vk = {
        appStore: {
          manage: "memberCores:changeOrCancelInStore"
        },
        googlePlay: {
          renewingNote: "memberCores:newPlanAfterCancel"
        }
      };

    function Yk(kk) {
      let {
        subscription: ek
      } = kk;
      if ("googlePlay" !== (0, Sk.getBillingStore)() || null === ek || 0 === ek.actions.changeTo.length || !(0, Sk.storeChangesPlansHere)()) return Vk;
      const Ck = (0, Xk.M)(ek.info.productId) === Xk.z[0];
      return {
        ...Vk,
        googlePlay: Ck ? {} : {
          renewingNote: "memberCores:smallerPlanAfterCancel"
        }
      }
    }

    function dk(kk) {
      let {
        management: ek,
        backsMemberships: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Tk.D)();
      return (0, ik.jsx)(wk.h, {
        management: ek,
        name: Xk("memberCores:planName"),
        cancelSubtitleKeys: Ck ? Gk : void 0,
        storePageKeys: Yk(ek)
      })
    }
  },
  10860: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk
    });
    var Xk = Ck(1510);

    function Sk(kk, ek, Ck) {
      return (0, Xk.g)(kk, ek, function(kk) {
        return 6e4 * Math.ceil(kk / 6e4)
      }(Ck), {
        month: "short",
        day: "numeric"
      })
    }
  },
  10838: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Qk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(62),
      wk = Ck(149),
      ik = Ck(2106),
      Gk = Ck(2043),
      Vk = Ck(2079),
      Yk = Ck(8708),
      dk = Ck(5593),
      uk = Ck(1402);
    const Kk = (0, Tk.memo)((function(kk) {
      let {
        entry: {
          game: ek
        },
        lit: Ck,
        analyticsValue: Xk,
        onClick: Kk
      } = kk;
      const {
        schematicId: Qk,
        name: Jk
      } = ek, Pk = (0, Tk.useRef)(null), xk = (0, dk.h)(Pk);
      return (0, uk.jsx)("li", {
        ref: Pk,
        className: Sk()("MemberCoresGameTile", {
          MemberCoresGameTileLit: Ck
        }),
        children: (0, uk.jsxs)(Vk.LinkPreserveSearch, {
          className: "MemberCoresGameTileLink",
          to: (0, ik.r)((0, wk.y)(Qk), ek),
          showPress: !0,
          title: Jk,
          ...(0, Gk.getAnalyticsClickAttributes)({
            id: "store.member_cores",
            value: Xk
          }),
          onClick: Kk,
          children: [(0, uk.jsx)("span", {
            className: "MemberCoresGameTileImage",
            children: (0, uk.jsx)(Yk.e, {
              game: ek,
              defer: !xk
            })
          }), (0, uk.jsx)("span", {
            className: "MemberCoresGameTileName",
            children: Jk
          })]
        })
      })
    }));

    function Qk(kk) {
      let {
        games: ek,
        layout: Ck,
        joinable: Xk,
        analyticsValue: Tk,
        onClick: wk
      } = kk;
      return (0, uk.jsx)("ul", {
        className: Sk()("MemberCoresGameTiles", {
          MemberCoresGameTilesPage: "page" === Ck,
          MemberCoresGameTilesFew: "card" === Ck && ek.length <= 3
        }),
        children: ek.map((kk => {
          var ek;
          return (0, uk.jsx)(Kk, {
            entry: kk,
            lit: null !== (ek = null === Xk || void 0 === Xk ? void 0 : Xk(kk)) && void 0 !== ek && ek,
            analyticsValue: Tk,
            onClick: wk
          }, kk.game.schematicId)
        }))
      })
    }
  },
  10847: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Qk,
      e: () => xk,
      i: () => Pk
    });
    var Xk = Ck(62),
      Sk = Ck(2886),
      Tk = Ck(2856),
      wk = Ck(10804),
      ik = Ck(10813),
      Gk = Ck(5333),
      Vk = Ck(2058),
      Yk = Ck(1420),
      dk = Ck(2882);

    function uk(kk, ek) {
      var Ck;
      const Xk = null !== (Ck = kk.settledGames) && void 0 !== Ck ? Ck : null;
      if (null === Xk) return null;
      if (!ek) return kk.gamesOnly ??= {
        games: Xk,
        plans: []
      }, kk.gamesOnly;
      const Sk = kk.settledPlans;
      return void 0 === Sk ? null : (kk.withPlans ??= {
        games: Xk,
        plans: Sk
      }, kk.withPlans)
    }
    const Kk = new class {
      constructor(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = kk, this.fetchPlans = ek, this.now = Ck, this.current = null
      }
      peek(kk) {
        const ek = this.fresh();
        return null === ek ? null : uk(ek, kk)
      }
      async load(kk) {
        var ek;
        const Ck = null !== (ek = this.fresh()) && void 0 !== ek ? ek : this.start();
        return kk && (Ck.plans ??= this.fetchPlans().then((kk => (Ck.settledPlans = kk, kk)))), await Promise.all([Ck.games, kk ? Ck.plans : null]), uk(Ck, kk)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const kk = {
          staleAt: this.now() + dk.e,
          games: this.fetchGames().then((ek => {
            let {
              games: Ck
            } = ek;
            return kk.settledGames = Ck, Ck
          }), (ek => (console.error("MemberCores: loading the games to spend MemberCores in failed:", ek), kk.settledGames = null, kk.staleAt = this.now() + 6e4, null)))
        };
        return this.current = kk, kk
      }
    }((async () => await Vk.c.makeSocialApiRequest("/social/membercore-games", await Yk.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, ik.i)(await (0, Gk.k)(Sk.P))));

    function Qk() {
      if (!(0, Tk.memberCorePlansSold)()) return;
      Kk.load(!0);
      const {
        data: kk,
        failed: ek
      } = wk.e.getState();
      null !== kk || ek || wk.e.refreshUnlessFetching()
    }

    function Jk(kk, ek) {
      const [Ck, Sk] = (0, Xk.useState)((() => kk ? Kk.peek(ek) : null));
      return (0, Xk.useEffect)((() => {
        if (!kk) return;
        let Ck = !1;
        return Kk.load(ek).then((kk => {
          Ck || Sk(kk)
        })), () => {
          Ck = !0
        }
      }), [kk, ek]), kk ? Ck : null
    }

    function Pk() {
      let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const ek = (0, Tk.useMemberCorePlansSold)(),
        Ck = Jk(kk && ek, !0);
      return (0, Xk.useMemo)((() => null === Ck ? null : function(kk, ek) {
        const [Ck] = ek;
        return void 0 === Ck ? null : {
          games: kk,
          levels: ek.map((kk => {
            let {
              cores: ek
            } = kk;
            return ek
          })),
          smallestPlan: Ck.pkg
        }
      }(Ck.games, Ck.plans)), [Ck])
    }

    function xk() {
      var kk, ek;
      return null !== (kk = null === (ek = Jk(!0, !1)) || void 0 === ek ? void 0 : ek.games) && void 0 !== kk ? kk : null
    }
  },
  10804: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Yk,
      f: () => uk,
      g: () => dk
    });
    var Xk = Ck(62),
      Sk = Ck(5248),
      Tk = Ck(2058),
      wk = Ck(2261),
      ik = Ck(1414),
      Gk = Ck(1420);
    class Vk extends Sk.e {
      constructor() {
        super("MemberCore delegations", ((kk, ek) => Tk.c.makeSocialApiRequest("/social/membercores/mine", kk, {}, {
          retries: ek ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(wk.e, "memberships")
      }
      async end(kk) {
        const ek = {
            delegationId: kk
          },
          Ck = await this.send("/social/membercores/end", ek);
        return "ended" === Ck.outcome && this.refresh(), Ck
      }
      async endLockNow(kk) {
        const ek = {
          delegationId: kk
        };
        await this.send("/social/membercores/end-lock-now", ek), this.refresh()
      }
      async send(kk, ek) {
        return await Tk.c.makeSocialApiRequest(kk, await Gk.userContextManager.getCurrentUserContext(), ek, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const Yk = new Vk;

    function dk() {
      const {
        userContext: kk
      } = (0, ik.b)();
      (0, Xk.useEffect)((() => Yk.refetchWhileShown()), []);
      const ek = (0, Sk.j)(Yk, !0);
      return ek.accountId === kk.whamm ? ek : {
        ...ek,
        data: null
      }
    }

    function uk(kk, ek) {
      return null !== kk && 0 === kk.ownedCores && ek.loaded && null === ek.subscription
    }
  },
  10813: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Gk,
      f: () => Vk,
      i: () => wk,
      l: () => Yk,
      m: () => ik,
      p: () => Tk
    });
    var Xk = Ck(2886),
      Sk = Ck(10815);

    function Tk(kk, ek) {
      var Ck;
      return null !== (Ck = kk.find((kk => kk.cores >= ek))) && void 0 !== Ck ? Ck : null
    }

    function wk(kk) {
      return kk.flatMap((kk => {
        const ek = (0, Xk.M)(kk.productId);
        return null === ek ? (console.warn(`Billing: the MemberCores placement sells ${kk.productId}, which is no MemberCore plan`), []) : [{
          cores: ek,
          pkg: kk
        }]
      })).sort(((kk, ek) => kk.cores - ek.cores))
    }
    const ik = {
      entitlementId: Xk.G,
      placementId: Xk.P
    };

    function Gk(kk) {
      return kk.flatMap((kk => {
        const ek = (0, Xk.M)(kk);
        return null === ek ? (console.warn(`Billing: a MemberCore subscription can change to ${kk}, which is no MemberCore plan`), []) : [ek]
      }))
    }

    function Vk(kk, ek) {
      return kk.filter((kk => ek.includes(kk.cores)))
    }

    function Yk(kk, ek, Ck) {
      if (null === kk) return new Map;
      let Xk = [];
      return kk.date.renews ? null !== ek && (Xk = (0, Sk.e)(Ck, ek)) : Xk = Ck, new Map(Xk.map((ek => {
        let {
          delegationId: Ck
        } = ek;
        return [Ck, kk.date.at]
      })))
    }
  },
  10820: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Jk,
      e: () => Kk,
      f: () => uk
    });
    var Xk = Ck(62),
      Sk = Ck(2886),
      Tk = Ck(5701),
      wk = Ck(2856),
      ik = Ck(10804),
      Gk = Ck(10813),
      Vk = Ck(5953);

    function Yk(kk) {
      return null !== kk && kk.info.store === (0, wk.getBillingStore)()
    }

    function dk(kk) {
      return (0, Xk.useMemo)((() => null === kk ? [] : (0, Gk.c)(kk)), [kk])
    }

    function uk(kk) {
      let {
        subscription: ek,
        reload: Ck
      } = kk;
      const Xk = dk(Yk(ek) && (0, wk.storeChangesPlansHere)() ? ek.actions.changeTo : null);
      return null === ek || 0 === Xk.length ? null : {
        subscription: ek,
        levels: Xk,
        reload: Ck
      }
    }

    function Kk(kk) {
      let {
        subscription: ek
      } = kk;
      const Ck = Yk(ek),
        Xk = dk(Ck ? ek.actions.changeAtRenewalTo : null),
        Tk = Ck ? ek.info.pendingProductId : null,
        wk = null === Tk ? null : (0, Sk.M)(Tk);
      return null === ek || 0 === Xk.length && null === wk ? null : {
        subscription: ek,
        levels: Xk,
        movingTo: wk
      }
    }
    const Qk = {
      placementId: Sk.P,
      plan: {
        item: Sk.P
      },
      loadPreview: null
    };

    function Jk(kk) {
      let {
        inPopup: ek = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Ck = (0, wk.useMemberCorePlansSold)(),
        {
          offer: Yk,
          purchaseUnderWay: dk,
          notice: uk,
          subscribeHeld: Kk,
          mountedRef: Jk,
          checkOut: Pk,
          retry: xk
        } = (0, Vk.f)(Qk, kk),
        [ck, Ak] = (0, Xk.useState)(!1);
      let yk = null;
      async function Uk(kk) {
        if (!(0, Tk.f)() || ek) return !0;
        Ak(!0);
        const Ck = await (0, Tk.h)((0, Sk.I)(kk.cores), kk.pkg);
        return Jk.current && Ak(!1), Ck && Jk.current
      }
      return Ck && "unavailable" !== (null === Yk || void 0 === Yk ? void 0 : Yk.kind) ? "loaded" === (null === Yk || void 0 === Yk ? void 0 : Yk.kind) && (yk = (0, Gk.i)(Yk.packages)) : yk = [], {
        plans: yk,
        loadFailed: Ck && "loadFailed" === (null === Yk || void 0 === Yk ? void 0 : Yk.kind),
        retry: xk,
        purchaseUnderWay: dk || ck,
        subscribeHeld: Kk,
        notice: uk,
        subscribePlan: async function(kk, ek) {
          if (!await Uk(kk)) return null;
          const Ck = await Pk(kk.pkg, ek);
          return "completed" === (null === Ck || void 0 === Ck ? void 0 : Ck.kind) && ik.e.refresh(), Ck
        },
        changePlan: async function(kk, ek, Ck) {
          if (!await Uk(ek)) return null;
          const Xk = await Pk(ek.pkg, Ck, kk.subscription.key);
          return "completed" === (null === Xk || void 0 === Xk ? void 0 : Xk.kind) && (ik.e.refresh(), Jk.current && kk.reload()), Xk
        }
      }
    }
  },
  10826: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => xk,
      f: () => ck
    });
    var Xk = Ck(62),
      Sk = Ck(5369),
      Tk = Ck(5362),
      wk = Ck(145),
      ik = Ck(1414),
      Gk = Ck(2261),
      Vk = Ck(2856),
      Yk = Ck(5419),
      dk = Ck(5727),
      uk = Ck(5733),
      Kk = Ck(5716),
      Qk = Ck(5333),
      Jk = Ck(5342);

    function Pk(kk, ek) {
      let {
        customerInfo: Ck
      } = kk;
      const Xk = (0, wk.e)(Ck.entitlements, ek);
      if (void 0 !== Xk) return Object.entries(Ck.subscriptions).find((kk => {
        let [, ek] = kk;
        return ek.productId === Xk.productId && ek.store === Xk.store && !(0, Sk.o)(ek.status)
      }))
    }

    function xk(kk) {
      var ek;
      return null !== (ek = kk.pendingProductId) && void 0 !== ek ? ek : kk.productId
    }

    function ck(kk, ek) {
      var Ck;
      const {
        userContext: Sk
      } = (0, ik.b)(), ck = (0, Vk.usePurchasesAllowed)(), Ak = ek && ck, yk = null !== (Ck = null === kk || void 0 === kk ? void 0 : kk.placementId) && void 0 !== Ck ? Ck : null, Uk = (0, Xk.useRef)(kk);
      Uk.current = kk;
      const [Rk, lk] = (0, Xk.useState)(null), [pk, nk] = (0, Xk.useState)(!1), [fk, Zk] = (0, Xk.useState)(!1), [ak, qk] = (0, Xk.useState)(null), [bk, rk] = (0, Xk.useState)(0);
      (0, Xk.useEffect)((() => {
        if (!Ak) return;
        let kk = !1;
        const ek = () => {
          (async function(kk) {
            var ek, Ck;
            const [Xk, Sk] = await Promise.all([(0, Jk.getBillingClient)().getSubscriptions(), null === kk ? [] : (0, Qk.k)(kk.placementId)]), Tk = void 0 === (null === kk || void 0 === kk ? void 0 : kk.renewalPlacementIdOf) ? void 0 : Pk(Xk, kk.entitlementId), wk = void 0 === Tk ? null : null !== (ek = null === kk || void 0 === kk || null === (Ck = kk.renewalPlacementIdOf) || void 0 === Ck ? void 0 : Ck.call(kk, xk(Tk[1]))) && void 0 !== ek ? ek : null;
            return [Xk, null === wk ? Sk : await (0, Qk.k)(wk)]
          })(Uk.current).then((ek => {
            let [Ck, Xk] = ek;
            kk || (lk({
              for: Sk,
              answer: Ck,
              packages: Xk
            }), nk(!1))
          }), (ek => {
            console.error("Billing: loading the player's subscriptions failed:", ek), kk || nk(!0)
          }))
        };
        ek();
        const Ck = Gk.e.addRefetchListener("billing", ek);
        return () => {
          kk = !0, Ck()
        }
      }), [Ak, Sk, yk, bk]);
      const Mk = Ak && null !== kk && null !== Rk && Rk.for === Sk,
        jk = Mk ? function(kk, ek, Ck, Xk) {
          var Sk, ik;
          const Gk = (0, Kk.b)(kk.customerInfo, ek, Xk),
            Yk = null === Gk ? void 0 : Pk(kk, ek);
          if (null === Gk || void 0 === Yk) return null;
          const [uk, Qk] = Yk, Jk = (0, Vk.getBillingStore)(), ck = (0, Vk.getBillingSurface)(), Ak = xk(Qk), yk = Qk.store === Jk && null !== (Sk = Ck.find((kk => kk.productId === Ak))) && void 0 !== Sk ? Sk : null;
          return {
            key: uk,
            info: Qk,
            actions: (0, dk.v)(null !== (ik = (0, wk.e)(kk.actions, uk)) && void 0 !== ik ? ik : Tk.s, Qk, ck),
            date: Gk,
            pkg: yk,
            storePage: (0, dk.p)(Qk, ck)
          }
        }(Rk.answer, kk.entitlementId, Rk.packages, Date.now()) : null;
      const Lk = Ak && null !== kk && pk;
      return {
        subscription: jk,
        loaded: Mk,
        loading: Ak && null !== kk && !Mk && !Lk,
        loadFailed: Lk,
        busy: fk,
        errorKey: ak,
        change: async function(kk, ek) {
          if (null === jk || fk || (0, uk.d)(Sk)) return !1;
          if (void 0 !== ek && !await ek()) return !1;
          Zk(!0), qk(null);
          try {
            const ek = await
            function(kk, ek) {
              const Ck = (0, Jk.getBillingClient)();
              switch (ek) {
                case "cancel":
                  return Ck.cancelSubscription(kk);
                case "resume":
                  return Ck.resumeSubscription(kk);
                default:
                  return Ck.changeSubscriptionAtRenewal(kk, ek.changeAtRenewalTo)
              }
            }(jk.key, kk);
            return lk((kk => null === kk ? null : {
              ...kk,
              for: Sk,
              answer: ek
            })), (0, Yk.g)(), !1
          } catch (Ck) {
            return (0, uk.j)(Ck, qk), !0
          } finally {
            Zk(!1)
          }
        },
        openManagePage: async function() {
          if (null !== jk && !fk && !(0, uk.d)(Sk)) {
            Zk(!0), qk(null);
            try {
              await (0, uk.g)(jk.key)
            } catch (kk) {
              (0, uk.j)(kk, qk)
            } finally {
              Zk(!1)
            }
          }
        },
        reload: function() {
          nk(!1), rk((kk => kk + 1))
        }
      }
    }
  },
  10815: (kk, ek, Ck) => {
    function Xk(kk, ek) {
      let Ck = function(kk) {
        let ek = 0;
        for (const {
            cores: Ck
          }
          of kk) ek += Ck;
        return ek
      }(kk);
      const Xk = [],
        Sk = [...kk].sort(((kk, ek) => ek.startedAt - kk.startedAt));
      for (const Tk of Sk) {
        if (Ck <= ek) break;
        Xk.push(Tk), Ck -= Tk.cores
      }
      return Xk
    }
    Ck.d(ek, {
      e: () => Xk
    })
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);