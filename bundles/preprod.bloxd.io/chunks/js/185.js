export const id = 185;
export const ids = [185];
export const modules = {
  39745: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      prefetchStoreOffers: () => ik
    });
    var Xk = Ck(21),
      Sk = Ck(5333),
      Tk = Ck(2507),
      wk = Ck(10847);

    function ik(kk) {
      let ek = !1;
      (0, Tk.h)((() => {
        (0, Sk.m)();
        (ek || void 0 === kk ? "landingPage" === Xk.b.get("gameState") : kk) && (0, wk.b)()
      })), ek = !0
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