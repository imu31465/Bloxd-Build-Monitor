export const id = 187;
export const ids = [187];
export const modules = {
  38839: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      prefetchStoreOffers: () => pU
    });
    var nU = eU(15),
      FU = eU(4786),
      OU = eU(10278);

    function pU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "landingPage" === nU.e.get("gameState");
      (0, FU.i)(), UU && (0, OU.c)()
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
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);