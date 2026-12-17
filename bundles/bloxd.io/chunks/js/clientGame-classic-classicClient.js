export const id = 15;
export const ids = [15, 16];
export const modules = {
  66592: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU
    });
    var nU = eU(46753);
    const FU = [0, 0, 0];
    class OU {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FU;
        this.pool = UU, this.origin = jU, this.count = 0, this.free = []
      }
      take() {
        var UU;
        const jU = null !== (UU = this.free.pop()) && void 0 !== UU ? UU : this.count++;
        return jU >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, jU + 1)), this.hide(jU), jU
      }
      release(UU) {
        this.hide(UU), this.free.push(UU)
      }
      write(UU, jU, eU, FU) {
        const {
          records: OU
        } = this.pool, {
          origin: pU
        } = this, KU = UU * nU.e;
        OU[KU] = jU - pU[0], OU[KU + 1] = eU - pU[1], OU[KU + 2] = FU - pU[2], OU[KU + nU.g] = 0, this.pool.markDirty(UU)
      }
      hide(UU) {
        this.pool.records[UU * nU.e + nU.g] = 1, this.pool.markDirty(UU)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class pU {
      constructor(UU, jU, eU) {
        this.api = UU, this.model = jU, this.initialCapacity = eU, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(UU) {
        let jU = this.kinds.get(UU);
        if (void 0 === jU) {
          const eU = this.api.createInstancePool({
            ...this.model,
            item: UU
          }, this.initialCapacity);
          null === eU || void 0 === eU || eU.setOrigin(this.origin[0], this.origin[1], this.origin[2]), jU = eU && new OU(eU, this.origin), this.kinds.set(UU, jU)
        }
        return jU
      }
      follow(UU) {
        const {
          origin: jU
        } = this;
        if (Math.abs(UU[0] - jU[0]) <= 512 && Math.abs(UU[1] - jU[1]) <= 512 && Math.abs(UU[2] - jU[2]) <= 512) return !1;
        jU[0] = Math.floor(UU[0]), jU[1] = Math.floor(UU[1]), jU[2] = Math.floor(UU[2]);
        for (const eU of this.kinds.values()) null === eU || void 0 === eU || eU.pool.setOrigin(jU[0], jU[1], jU[2]);
        return !0
      }
      commit() {
        for (const UU of this.kinds.values()) null === UU || void 0 === UU || UU.commit()
      }
      dispose() {
        for (const UU of this.kinds.values()) null === UU || void 0 === UU || UU.dispose();
        this.kinds.clear()
      }
    }
  },
  66611: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => AU
    });
    const nU = "Pipe",
      FU = "Extractor Pipe",
      OU = (new Set([nU, FU]), new Set([nU, FU, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var pU = eU(66592);
    class KU {
      constructor(UU) {
        this.api = UU, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new pU.b(UU, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(UU) {
        if (UU.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${UU.id} with < 2 waypoints`);
        const jU = this.kinds.kindOf(UU.itemName);
        if (!jU) return void(this.unshown.has(UU.itemName) || (this.unshown.add(UU.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${UU.itemName}"`)));
        this.remove(UU.id);
        const eU = function(UU) {
          return (UU.waypoints.length - 1) / 2 * 1e3
        }(UU);
        if (Date.now() - UU.startTimeMs > eU + 2e3) return;
        const nU = jU.take();
        this.items.set(UU.id, {
          kind: jU,
          slot: nU,
          waypoints: UU.waypoints,
          startTimeMs: UU.startTimeMs,
          durationMs: eU
        })
      }
      onEnd(UU) {
        this.remove(UU.id)
      }
      PD() {
        if (0 === this.items.size) return void this.kinds.commit();
        const UU = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [jU, eU] of this.items) UU - eU.startTimeMs > eU.durationMs + 2e3 ? this.remove(jU) : this.write(eU, UU);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(UU) {
        const jU = this.items.get(UU);
        jU && (jU.kind.release(jU.slot), this.items.delete(UU))
      }
      write(UU, jU) {
        const eU = UU.waypoints.length - 1;
        let nU = (jU - UU.startTimeMs) / UU.durationMs;
        nU < 0 ? nU = 0 : nU > 1 && (nU = 1);
        const FU = nU * eU;
        let OU = Math.floor(FU);
        OU >= eU && (OU = eU - 1);
        const pU = FU - OU,
          [KU, TU, wU] = UU.waypoints[OU],
          [qU, uU, AU] = UU.waypoints[OU + 1];
        UU.kind.write(UU.slot, KU + (qU - KU) * pU + .5, TU + (uU - TU) * pU + .5, wU + (AU - wU) * pU + .5)
      }
    }
    const TU = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      wU = new Set(TU);
    class qU {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(UU) {
        this.api = UU, this.pipeVisualizer = new KU(UU)
      }
      onClose() {
        var UU;
        null === (UU = this.pipeVisualizer) || void 0 === UU || UU.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(UU, jU) {
        const {
          pipeVisualizer: eU
        } = this;
        if (eU)
          if ("pipeItemSpawnBatch" === UU)
            for (const nU of jU.items) eU.onSpawn(nU);
          else if ("pipeItemEndBatch" === UU)
          for (const nU of jU.items) eU.onEnd(nU)
      }
      PD() {
        var UU;
        null === (UU = this.pipeVisualizer) || void 0 === UU || UU.PD()
      }
      onPlayerAttemptAltAction(UU, jU, eU, nU, FU, pU) {
        var KU;
        if (!wU.has(this.api.getMetaInfo(FU).rootName)) return;
        const TU = null === (KU = this.api.yV(UU)) || void 0 === KU ? void 0 : KU.name;
        return void 0 !== TU && OU.has(TU) ? "preventAction" : void 0
      }
    }
    var uU = eU(66620);
    const AU = function(UU, jU, eU) {
      if ("smp2" === eU) return (0, uU.makeSmp2ClientGame)();
      if ("survivalFactory" !== eU && "survivalFactoryPersistent" !== eU) {
        return {}
      }
      const nU = new qU;
      return {
        onCreate: UU => {
          nU.onCreate(UU)
        },
        onClose: () => {
          nU.onClose()
        },
        onReceivedMessageFromServer: (UU, jU) => {
          nU.onReceivedMessageFromServer(UU, jU)
        },
        yu: () => {
          nU.PD()
        },
        altVetoBlocks: TU,
        onPlayerAttemptAltAction: (UU, jU, eU, FU, OU, pU) => nU.onPlayerAttemptAltAction(UU, jU, eU, FU, OU, pU)
      }
    }
  },
  66627: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      e: () => pU,
      h: () => KU
    });
    var nU = eU(66630),
      FU = eU(22);
    const OU = "smp2OnboardingView",
      pU = 5e3;
    class KU {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(UU) {
        let [jU, eU, FU] = UU;
        const OU = nU.g[jU];
        if (void 0 === OU) return;
        const {
          title: pU,
          steps: KU
        } = nU.e[OU];
        this.Au({
          ...this.view,
          path: eU < KU.length ? {
            title: pU,
            steps: KU,
            step: eU,
            progress: FU
          } : null
        })
      }
      receiveReward(UU) {
        let [jU, eU] = UU;
        const FU = nU.j[jU];
        if (void 0 !== FU && !this.seenRewardIds.has(eU)) {
          var OU;
          if (this.seenRewardIds.add(eU), this.queued.push({
              ...FU,
              id: eU
            }), null === this.view.reward) this.Au({
            ...this.view,
            reward: null !== (OU = this.queued.shift()) && void 0 !== OU ? OU : null
          });
          this.runTimers()
        }
      }
      setShowing(UU) {
        this.showing = UU, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var UU;
          this.rewardTimer = null, this.Au({
            ...this.view,
            reward: null !== (UU = this.queued.shift()) && void 0 !== UU ? UU : null
          }), this.runTimers()
        }), pU)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Au(UU) {
        this.view = UU, FU.m.Au(OU, UU)
      }
    }
  },
  66620: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      makeSmp2ClientGame: () => uU
    });
    var nU = eU(70);
    const FU = "smp2FirstSpawn",
      OU = "smp2Path",
      pU = "smp2Reward";
    var KU = eU(2323),
      TU = eU(4995),
      wU = eU(4375),
      qU = eU(66627);

    function uU() {
      let UU = !1,
        jU = !1,
        uU = "loading",
        AU = !1;
      const lU = () => {
          !UU || jU || AU || "loading" === uU || (jU = !0, (0, KU.e)({
            id: "smp2.first_spawn",
            value: uU
          }))
        },
        JU = new qU.h;
      let WU = null;
      return {
        onCreate: () => {
          eU.e(223).then((() => eU(69085))).then((UU => {
            let {
              Smp2OnboardingUi: jU
            } = UU;
            AU || (WU = (0, wU.K)((0, nU.createElement)(jU, {
              store: JU
            })), uU = "cards")
          })).catch((UU => {
            AU || (uU = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, TU.g)(UU) ? " (chunk load failed)" : ""), UU))
          })).finally(lU)
        },
        onClose: () => {
          var UU;
          "loading" === uU && (uU = "no_cards"), lU(), AU = !0, null === (UU = WU) || void 0 === UU || UU(), JU.dispose()
        },
        onReceivedMessageFromServer: (jU, eU) => {
          jU === FU ? (UU = !0, lU()) : jU === OU ? JU.receivePath(eU) : jU === pU && JU.receiveReward(eU)
        }
      }
    }
  },
  66630: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => OU,
      g: () => nU,
      j: () => KU,
      m: () => pU
    });
    const nU = ["starter_path", "portal_first"],
      FU = "Iron Pickaxe",
      OU = {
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

    function pU(UU) {
      return "logs" === UU.goal ? UU.amount : 1
    }
    const KU = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${FU} is waiting for you`,
      icon: FU
    }, {
      title: "Welcome back!",
      text: `Here's your ${FU}`,
      icon: FU
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    nU.flatMap((UU => [...OU[UU].steps.map((jU => `${UU}:${jU.key}`)), `${UU}:done`]))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);