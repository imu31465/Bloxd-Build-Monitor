export const id = 13;
export const ids = [13, 14];
export const modules = {
  41061: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne
    });
    var Be = Pe(41067);
    const fe = [0, 0, 0];
    class Ee {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fe;
        this.pool = ee, this.origin = Me, this.count = 0, this.free = []
      }
      take() {
        var ee;
        const Me = null !== (ee = this.free.pop()) && void 0 !== ee ? ee : this.count++;
        return Me >= this.pool.TK && this.pool.grow(Math.max(2 * this.pool.TK, Me + 1)), this.hide(Me), Me
      }
      release(ee) {
        this.hide(ee), this.free.push(ee)
      }
      write(ee, Me, Pe, fe) {
        const {
          records: Ee
        } = this.pool, {
          origin: Ne
        } = this, Qe = ee * Be.e;
        Ee[Qe] = Me - Ne[0], Ee[Qe + 1] = Pe - Ne[1], Ee[Qe + 2] = fe - Ne[2], Ee[Qe + Be.h] = 0, this.pool.markDirty(ee)
      }
      hide(ee) {
        this.pool.records[ee * Be.e + Be.h] = 1, this.pool.markDirty(ee)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class Ne {
      constructor(ee, Me, Pe) {
        this.api = ee, this.model = Me, this.initialCapacity = Pe, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(ee) {
        let Me = this.kinds.get(ee);
        if (void 0 === Me) {
          const Pe = this.api.createInstancePool({
            ...this.model,
            item: ee
          }, this.initialCapacity);
          null === Pe || void 0 === Pe || Pe.setOrigin(this.origin[0], this.origin[1], this.origin[2]), Me = Pe && new Ee(Pe, this.origin), this.kinds.set(ee, Me)
        }
        return Me
      }
      follow(ee) {
        const {
          origin: Me
        } = this;
        if (Math.abs(ee[0] - Me[0]) <= 512 && Math.abs(ee[1] - Me[1]) <= 512 && Math.abs(ee[2] - Me[2]) <= 512) return !1;
        Me[0] = Math.floor(ee[0]), Me[1] = Math.floor(ee[1]), Me[2] = Math.floor(ee[2]);
        for (const Pe of this.kinds.values()) null === Pe || void 0 === Pe || Pe.pool.setOrigin(Me[0], Me[1], Me[2]);
        return !0
      }
      commit() {
        for (const ee of this.kinds.values()) null === ee || void 0 === ee || ee.commit()
      }
      dispose() {
        for (const ee of this.kinds.values()) null === ee || void 0 === ee || ee.dispose();
        this.kinds.clear()
      }
    }
  },
  41945: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => ke
    });
    const Be = "Pipe",
      fe = "Extractor Pipe",
      Ee = (new Set([Be, fe]), new Set([Be, fe, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var Ne = Pe(41061);
    class Qe {
      constructor(ee) {
        this.api = ee, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new Ne.b(ee, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(ee) {
        if (ee.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${ee.id} with < 2 waypoints`);
        const Me = this.kinds.kindOf(ee.itemName);
        if (!Me) return void(this.unshown.has(ee.itemName) || (this.unshown.add(ee.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${ee.itemName}"`)));
        this.remove(ee.id);
        const Pe = function(ee) {
          return (ee.waypoints.length - 1) / 2 * 1e3
        }(ee);
        if (Date.now() - ee.startTimeMs > Pe + 2e3) return;
        const Be = Me.take();
        this.items.set(ee.id, {
          kind: Me,
          slot: Be,
          waypoints: ee.waypoints,
          startTimeMs: ee.startTimeMs,
          durationMs: Pe
        })
      }
      onEnd(ee) {
        this.remove(ee.id)
      }
      JI() {
        if (0 === this.items.size) return void this.kinds.commit();
        const ee = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [Me, Pe] of this.items) ee - Pe.startTimeMs > Pe.durationMs + 2e3 ? this.remove(Me) : this.write(Pe, ee);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(ee) {
        const Me = this.items.get(ee);
        Me && (Me.kind.release(Me.slot), this.items.delete(ee))
      }
      write(ee, Me) {
        const Pe = ee.waypoints.length - 1;
        let Be = (Me - ee.startTimeMs) / ee.durationMs;
        Be < 0 ? Be = 0 : Be > 1 && (Be = 1);
        const fe = Be * Pe;
        let Ee = Math.floor(fe);
        Ee >= Pe && (Ee = Pe - 1);
        const Ne = fe - Ee,
          [Qe, Fe, ge] = ee.waypoints[Ee],
          [Ue, Ke, ke] = ee.waypoints[Ee + 1];
        ee.kind.write(ee.slot, Qe + (Ue - Qe) * Ne + .5, Fe + (Ke - Fe) * Ne + .5, ge + (ke - ge) * Ne + .5)
      }
    }
    const Fe = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      ge = new Set(Fe);
    class Ue {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(ee) {
        this.api = ee, this.pipeVisualizer = new Qe(ee)
      }
      onClose() {
        var ee;
        null === (ee = this.pipeVisualizer) || void 0 === ee || ee.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(ee, Me) {
        const {
          pipeVisualizer: Pe
        } = this;
        if (Pe)
          if ("pipeItemSpawnBatch" === ee)
            for (const Be of Me.items) Pe.onSpawn(Be);
          else if ("pipeItemEndBatch" === ee)
          for (const Be of Me.items) Pe.onEnd(Be)
      }
      JI() {
        var ee;
        null === (ee = this.pipeVisualizer) || void 0 === ee || ee.JI()
      }
      onPlayerAttemptAltAction(ee, Me, Pe, Be, fe, Ne) {
        var Qe;
        if (!ge.has(this.api.getMetaInfo(fe).rootName)) return;
        const Fe = null === (Qe = this.api.Pfe(ee)) || void 0 === Qe ? void 0 : Qe.name;
        return void 0 !== Fe && Ee.has(Fe) ? "preventAction" : void 0
      }
    }
    var Ke = Pe(41948);
    const ke = function(ee, Me, Pe) {
      if ("smp2" === Pe) return (0, Ke.makeSmp2ClientGame)();
      if ("survivalFactory" !== Pe && "survivalFactoryPersistent" !== Pe) {
        return {}
      }
      const Be = new Ue;
      return {
        onCreate: ee => {
          Be.onCreate(ee)
        },
        onClose: () => {
          Be.onClose()
        },
        onReceivedMessageFromServer: (ee, Me) => {
          Be.onReceivedMessageFromServer(ee, Me)
        },
        IK: () => {
          Be.JI()
        },
        altVetoBlocks: Fe,
        onPlayerAttemptAltAction: (ee, Me, Pe, fe, Ee, Ne) => Be.onPlayerAttemptAltAction(ee, Me, Pe, fe, Ee, Ne)
      }
    }
  },
  41951: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee,
      g: () => Ne,
      i: () => Qe
    });
    var Be = Pe(41953),
      fe = Pe(26);
    const Ee = "smp2OnboardingView",
      Ne = 5e3;
    class Qe {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(ee) {
        let [Me, Pe, fe] = ee;
        const Ee = Be.f[Me];
        if (void 0 === Ee) return;
        const {
          title: Ne,
          steps: Qe
        } = Be.e[Ee];
        this.cU({
          ...this.view,
          path: Pe < Qe.length ? {
            title: Ne,
            steps: Qe,
            step: Pe,
            progress: fe
          } : null
        })
      }
      receiveReward(ee) {
        let [Me, Pe] = ee;
        const fe = Be.j[Me];
        if (void 0 !== fe && !this.seenRewardIds.has(Pe)) {
          var Ee;
          if (this.seenRewardIds.add(Pe), this.queued.push({
              ...fe,
              id: Pe
            }), null === this.view.reward) this.cU({
            ...this.view,
            reward: null !== (Ee = this.queued.shift()) && void 0 !== Ee ? Ee : null
          });
          this.runTimers()
        }
      }
      setShowing(ee) {
        this.showing = ee, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var ee;
          this.rewardTimer = null, this.cU({
            ...this.view,
            reward: null !== (ee = this.queued.shift()) && void 0 !== ee ? ee : null
          }), this.runTimers()
        }), Ne)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      cU(ee) {
        this.view = ee, fe.i.cU(Ee, ee)
      }
    }
  },
  41948: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      makeSmp2ClientGame: () => Ke
    });
    var Be = Pe(59);
    const fe = "smp2FirstSpawn",
      Ee = "smp2Path",
      Ne = "smp2Reward";
    var Qe = Pe(1933),
      Fe = Pe(3847),
      ge = Pe(3547),
      Ue = Pe(41951);

    function Ke() {
      let ee = !1,
        Me = !1,
        Ke = "loading",
        ke = !1;
      const ie = () => {
          !ee || Me || ke || "loading" === Ke || (Me = !0, (0, Qe.f)({
            id: "smp2.first_spawn",
            value: Ke
          }))
        },
        de = new Ue.i;
      let me = null;
      return {
        onCreate: () => {
          Pe.e(183).then((() => Pe(55414))).then((ee => {
            let {
              Smp2OnboardingUi: Me
            } = ee;
            ke || (me = (0, ge.S)((0, Be.createElement)(Me, {
              store: de
            })), Ke = "cards")
          })).catch((ee => {
            ke || (Ke = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Fe.i)(ee) ? " (chunk load failed)" : ""), ee))
          })).finally(ie)
        },
        onClose: () => {
          var ee;
          "loading" === Ke && (Ke = "no_cards"), ie(), ke = !0, null === (ee = me) || void 0 === ee || ee(), de.dispose()
        },
        onReceivedMessageFromServer: (Me, Pe) => {
          Me === fe ? (ee = !0, ie()) : Me === Ee ? de.receivePath(Pe) : Me === Ne && de.receiveReward(Pe)
        }
      }
    }
  },
  41953: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee,
      f: () => Be,
      j: () => Qe,
      n: () => Ne
    });
    const Be = ["starter_path", "portal_first"],
      fe = "Iron Pickaxe",
      Ee = {
        starter_path: {
          title: "Starter Path",
          steps: [{
            key: "sell",
            goal: "sell",
            text: "Sell your dirt at Instant Sell",
            icon: "Dirt"
          }, {
            key: "portal",
            goal: "portal",
            text: "Jump into the portal to go out into the world",
            icon: "Compass"
          }, {
            key: "logs",
            goal: "logs",
            amount: 4,
            text: "Chop 4 logs",
            icon: "Maple Log"
          }, {
            key: "workbench",
            goal: "craft",
            item: "Workbench",
            text: "Craft a Workbench",
            icon: "Workbench"
          }, {
            key: "pickaxe",
            goal: "craft",
            item: "Wood Pickaxe",
            text: "Craft a Wood Pickaxe",
            icon: "Wood Pickaxe"
          }]
        },
        portal_first: {
          title: "First steps",
          steps: [{
            key: "portal",
            goal: "portal",
            text: "Jump into the portal to go out into the world",
            icon: "Compass"
          }, {
            key: "logs",
            goal: "logs",
            amount: 3,
            text: "Chop 3 logs",
            icon: "Maple Log"
          }]
        }
      };

    function Ne(ee) {
      return "logs" === ee.goal ? ee.amount : 1
    }
    const Qe = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${fe} is waiting for you`,
      icon: fe
    }, {
      title: "Welcome back!",
      text: `Here's your ${fe}`,
      icon: fe
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    Be.flatMap((ee => [...Ee[ee].steps.map((Me => `${ee}:${Me.key}`)), `${ee}:done`]))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);