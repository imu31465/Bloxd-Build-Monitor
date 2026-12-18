export const id = 15;
export const ids = [15, 16];
export const modules = {
  66043: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Ye
    });
    var Me = Ne(46234);
    const qe = [0, 0, 0];
    class ye {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qe;
        this.pool = ee, this.origin = Pe, this.count = 0, this.free = []
      }
      take() {
        var ee;
        const Pe = null !== (ee = this.free.pop()) && void 0 !== ee ? ee : this.count++;
        return Pe >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, Pe + 1)), this.hide(Pe), Pe
      }
      release(ee) {
        this.hide(ee), this.free.push(ee)
      }
      write(ee, Pe, Ne, qe) {
        const {
          records: ye
        } = this.pool, {
          origin: Ye
        } = this, te = ee * Me.c;
        ye[te] = Pe - Ye[0], ye[te + 1] = Ne - Ye[1], ye[te + 2] = qe - Ye[2], ye[te + Me.g] = 0, this.pool.markDirty(ee)
      }
      hide(ee) {
        this.pool.records[ee * Me.c + Me.g] = 1, this.pool.markDirty(ee)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class Ye {
      constructor(ee, Pe, Ne) {
        this.api = ee, this.model = Pe, this.initialCapacity = Ne, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(ee) {
        let Pe = this.kinds.get(ee);
        if (void 0 === Pe) {
          const Ne = this.api.createInstancePool({
            ...this.model,
            item: ee
          }, this.initialCapacity);
          null === Ne || void 0 === Ne || Ne.setOrigin(this.origin[0], this.origin[1], this.origin[2]), Pe = Ne && new ye(Ne, this.origin), this.kinds.set(ee, Pe)
        }
        return Pe
      }
      follow(ee) {
        const {
          origin: Pe
        } = this;
        if (Math.abs(ee[0] - Pe[0]) <= 512 && Math.abs(ee[1] - Pe[1]) <= 512 && Math.abs(ee[2] - Pe[2]) <= 512) return !1;
        Pe[0] = Math.floor(ee[0]), Pe[1] = Math.floor(ee[1]), Pe[2] = Math.floor(ee[2]);
        for (const Ne of this.kinds.values()) null === Ne || void 0 === Ne || Ne.pool.setOrigin(Pe[0], Pe[1], Pe[2]);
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
  66062: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => Re
    });
    const Me = "Pipe",
      qe = "Extractor Pipe",
      ye = (new Set([Me, qe]), new Set([Me, qe, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var Ye = Ne(66043);
    class te {
      constructor(ee) {
        this.api = ee, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new Ye.c(ee, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(ee) {
        if (ee.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${ee.id} with < 2 waypoints`);
        const Pe = this.kinds.kindOf(ee.itemName);
        if (!Pe) return void(this.unshown.has(ee.itemName) || (this.unshown.add(ee.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${ee.itemName}"`)));
        this.remove(ee.id);
        const Ne = function(ee) {
          return (ee.waypoints.length - 1) / 2 * 1e3
        }(ee);
        if (Date.now() - ee.startTimeMs > Ne + 2e3) return;
        const Me = Pe.take();
        this.items.set(ee.id, {
          kind: Pe,
          slot: Me,
          waypoints: ee.waypoints,
          startTimeMs: ee.startTimeMs,
          durationMs: Ne
        })
      }
      onEnd(ee) {
        this.remove(ee.id)
      }
      mV() {
        if (0 === this.items.size) return void this.kinds.commit();
        const ee = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [Pe, Ne] of this.items) ee - Ne.startTimeMs > Ne.durationMs + 2e3 ? this.remove(Pe) : this.write(Ne, ee);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(ee) {
        const Pe = this.items.get(ee);
        Pe && (Pe.kind.release(Pe.slot), this.items.delete(ee))
      }
      write(ee, Pe) {
        const Ne = ee.waypoints.length - 1;
        let Me = (Pe - ee.startTimeMs) / ee.durationMs;
        Me < 0 ? Me = 0 : Me > 1 && (Me = 1);
        const qe = Me * Ne;
        let ye = Math.floor(qe);
        ye >= Ne && (ye = Ne - 1);
        const Ye = qe - ye,
          [te, le, se] = ee.waypoints[ye],
          [Qe, xe, Re] = ee.waypoints[ye + 1];
        ee.kind.write(ee.slot, te + (Qe - te) * Ye + .5, le + (xe - le) * Ye + .5, se + (Re - se) * Ye + .5)
      }
    }
    const le = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      se = new Set(le);
    class Qe {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(ee) {
        this.api = ee, this.pipeVisualizer = new te(ee)
      }
      onClose() {
        var ee;
        null === (ee = this.pipeVisualizer) || void 0 === ee || ee.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(ee, Pe) {
        const {
          pipeVisualizer: Ne
        } = this;
        if (Ne)
          if ("pipeItemSpawnBatch" === ee)
            for (const Me of Pe.items) Ne.onSpawn(Me);
          else if ("pipeItemEndBatch" === ee)
          for (const Me of Pe.items) Ne.onEnd(Me)
      }
      mV() {
        var ee;
        null === (ee = this.pipeVisualizer) || void 0 === ee || ee.mV()
      }
      onPlayerAttemptAltAction(ee, Pe, Ne, Me, qe, Ye) {
        var te;
        if (!se.has(this.api.getMetaInfo(qe).rootName)) return;
        const le = null === (te = this.api.yE(ee)) || void 0 === te ? void 0 : te.name;
        return void 0 !== le && ye.has(le) ? "preventAction" : void 0
      }
    }
    var xe = Ne(66067);
    const Re = function(ee, Pe, Ne) {
      if ("smp2" === Ne) return (0, xe.makeSmp2ClientGame)();
      if ("survivalFactory" !== Ne && "survivalFactoryPersistent" !== Ne) {
        return {}
      }
      const Me = new Qe;
      return {
        onCreate: ee => {
          Me.onCreate(ee)
        },
        onClose: () => {
          Me.onClose()
        },
        onReceivedMessageFromServer: (ee, Pe) => {
          Me.onReceivedMessageFromServer(ee, Pe)
        },
        tR: () => {
          Me.mV()
        },
        altVetoBlocks: le,
        onPlayerAttemptAltAction: (ee, Pe, Ne, qe, ye, Ye) => Me.onPlayerAttemptAltAction(ee, Pe, Ne, qe, ye, Ye)
      }
    }
  },
  66071: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ye,
      d: () => Ye,
      f: () => te
    });
    var Me = Ne(66079),
      qe = Ne(29);
    const ye = "smp2OnboardingView",
      Ye = 5e3;
    class te {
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
        let [Pe, Ne, qe] = ee;
        const ye = Me.h[Pe];
        if (void 0 === ye) return;
        const {
          title: Ye,
          steps: te
        } = Me.d[ye];
        this.Dx({
          ...this.view,
          path: Ne < te.length ? {
            title: Ye,
            steps: te,
            step: Ne,
            progress: qe
          } : null
        })
      }
      receiveReward(ee) {
        let [Pe, Ne] = ee;
        const qe = Me.l[Pe];
        if (void 0 !== qe && !this.seenRewardIds.has(Ne)) {
          var ye;
          if (this.seenRewardIds.add(Ne), this.queued.push({
              ...qe,
              id: Ne
            }), null === this.view.reward) this.Dx({
            ...this.view,
            reward: null !== (ye = this.queued.shift()) && void 0 !== ye ? ye : null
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
          this.rewardTimer = null, this.Dx({
            ...this.view,
            reward: null !== (ee = this.queued.shift()) && void 0 !== ee ? ee : null
          }), this.runTimers()
        }), Ye)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Dx(ee) {
        this.view = ee, qe.l.Dx(ye, ee)
      }
    }
  },
  66067: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      makeSmp2ClientGame: () => xe
    });
    var Me = Ne(64);
    const qe = "smp2FirstSpawn",
      ye = "smp2Path",
      Ye = "smp2Reward";
    var te = Ne(2308),
      le = Ne(4915),
      se = Ne(4286),
      Qe = Ne(66071);

    function xe() {
      let ee = !1,
        Pe = !1,
        xe = "loading",
        Re = !1;
      const Le = () => {
          !ee || Pe || Re || "loading" === xe || (Pe = !0, (0, te.h)({
            id: "smp2.first_spawn",
            value: xe
          }))
        },
        me = new Qe.f;
      let he = null;
      return {
        onCreate: () => {
          Ne.e(223).then((() => Ne(68512))).then((ee => {
            let {
              Smp2OnboardingUi: Pe
            } = ee;
            Re || (he = (0, se.P)((0, Me.createElement)(Pe, {
              store: me
            })), xe = "cards")
          })).catch((ee => {
            Re || (xe = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, le.g)(ee) ? " (chunk load failed)" : ""), ee))
          })).finally(Le)
        },
        onClose: () => {
          var ee;
          "loading" === xe && (xe = "no_cards"), Le(), Re = !0, null === (ee = he) || void 0 === ee || ee(), me.dispose()
        },
        onReceivedMessageFromServer: (Pe, Ne) => {
          Pe === qe ? (ee = !0, Le()) : Pe === ye ? me.receivePath(Ne) : Pe === Ye && me.receiveReward(Ne)
        }
      }
    }
  },
  66079: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye,
      h: () => Me,
      l: () => te,
      p: () => Ye
    });
    const Me = ["starter_path", "portal_first"],
      qe = "Iron Pickaxe",
      ye = {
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

    function Ye(ee) {
      return "logs" === ee.goal ? ee.amount : 1
    }
    const te = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${qe} is waiting for you`,
      icon: qe
    }, {
      title: "Welcome back!",
      text: `Here's your ${qe}`,
      icon: qe
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    Me.flatMap((ee => [...ye[ee].steps.map((Pe => `${ee}:${Pe.key}`)), `${ee}:done`]))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);