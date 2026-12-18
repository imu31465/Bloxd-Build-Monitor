export const id = 187;
export const ids = [187];
export const modules = {
  38367: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      prefetchStoreOffers: () => Ye
    });
    var Me = Ne(23),
      qe = Ne(4720),
      ye = Ne(10087);

    function Ye() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "landingPage" === Me.d.get("gameState");
      (0, qe.m)(), ee && (0, ye.d)()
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
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);