export const id = 187;
export const ids = [187];
export const modules = {
  38570: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      prefetchStoreOffers: () => wk
    });
    var rk = jk(21),
      Yk = jk(4738),
      Qk = jk(9987);

    function wk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "landingPage" === rk.c.get("gameState");
      (0, Yk.k)(), kk && (0, Qk.d)()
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
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);