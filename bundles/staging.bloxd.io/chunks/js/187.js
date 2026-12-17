export const id = 187;
export const ids = [187];
export const modules = {
  38426: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      prefetchStoreOffers: () => IO
    });
    var TO = MO(13),
      SO = MO(4652),
      HO = MO(9918);

    function IO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "landingPage" === TO.e.get("gameState");
      (0, SO.m)(), OO && (0, HO.e)()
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
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);