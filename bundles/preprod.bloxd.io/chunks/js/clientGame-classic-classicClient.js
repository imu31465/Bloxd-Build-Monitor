export const id = 14;
export const ids = [14, 15];
export const modules = {
  41837: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU
    });
    var tU = FU(41845);
    const aU = [0, 0, 0];
    class gU {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aU;
        this.pool = UU, this.origin = uU, this.count = 0, this.free = []
      }
      take() {
        var UU;
        const uU = null !== (UU = this.free.pop()) && void 0 !== UU ? UU : this.count++;
        return uU >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, uU + 1)), this.hide(uU), uU
      }
      release(UU) {
        this.hide(UU), this.free.push(UU)
      }
      write(UU, uU, FU, aU) {
        const {
          records: gU
        } = this.pool, {
          origin: pU
        } = this, nU = UU * tU.b;
        gU[nU] = uU - pU[0], gU[nU + 1] = FU - pU[1], gU[nU + 2] = aU - pU[2], gU[nU + tU.c] = 0, this.pool.markDirty(UU)
      }
      hide(UU) {
        this.pool.records[UU * tU.b + tU.c] = 1, this.pool.markDirty(UU)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class pU {
      constructor(UU, uU, FU) {
        this.api = UU, this.model = uU, this.initialCapacity = FU, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(UU) {
        let uU = this.kinds.get(UU);
        if (void 0 === uU) {
          const FU = this.api.createInstancePool({
            ...this.model,
            item: UU
          }, this.initialCapacity);
          null === FU || void 0 === FU || FU.setOrigin(this.origin[0], this.origin[1], this.origin[2]), uU = FU && new gU(FU, this.origin), this.kinds.set(UU, uU)
        }
        return uU
      }
      follow(UU) {
        const {
          origin: uU
        } = this;
        if (Math.abs(UU[0] - uU[0]) <= 512 && Math.abs(UU[1] - uU[1]) <= 512 && Math.abs(UU[2] - uU[2]) <= 512) return !1;
        uU[0] = Math.floor(UU[0]), uU[1] = Math.floor(UU[1]), uU[2] = Math.floor(UU[2]);
        for (const FU of this.kinds.values()) null === FU || void 0 === FU || FU.pool.setOrigin(uU[0], uU[1], uU[2]);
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
  42752: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => WU
    });
    const tU = "Pipe",
      aU = "Extractor Pipe",
      gU = (new Set([tU, aU]), new Set([tU, aU, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var pU = FU(41837);
    class nU {
      constructor(UU) {
        this.api = UU, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new pU.c(UU, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(UU) {
        if (UU.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${UU.id} with < 2 waypoints`);
        const uU = this.kinds.kindOf(UU.itemName);
        if (!uU) return void(this.unshown.has(UU.itemName) || (this.unshown.add(UU.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${UU.itemName}"`)));
        this.remove(UU.id);
        const FU = function(UU) {
          return (UU.waypoints.length - 1) / 2 * 1e3
        }(UU);
        if (Date.now() - UU.startTimeMs > FU + 2e3) return;
        const tU = uU.take();
        this.items.set(UU.id, {
          kind: uU,
          slot: tU,
          waypoints: UU.waypoints,
          startTimeMs: UU.startTimeMs,
          durationMs: FU
        })
      }
      onEnd(UU) {
        this.remove(UU.id)
      }
      rC() {
        if (0 === this.items.size) return void this.kinds.commit();
        const UU = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [uU, FU] of this.items) UU - FU.startTimeMs > FU.durationMs + 2e3 ? this.remove(uU) : this.write(FU, UU);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(UU) {
        const uU = this.items.get(UU);
        uU && (uU.kind.release(uU.slot), this.items.delete(UU))
      }
      write(UU, uU) {
        const FU = UU.waypoints.length - 1;
        let tU = (uU - UU.startTimeMs) / UU.durationMs;
        tU < 0 ? tU = 0 : tU > 1 && (tU = 1);
        const aU = tU * FU;
        let gU = Math.floor(aU);
        gU >= FU && (gU = FU - 1);
        const pU = aU - gU,
          [nU, NU, dU] = UU.waypoints[gU],
          [AU, oU, WU] = UU.waypoints[gU + 1];
        UU.kind.write(UU.slot, nU + (AU - nU) * pU + .5, NU + (oU - NU) * pU + .5, dU + (WU - dU) * pU + .5)
      }
    }
    const NU = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      dU = new Set(NU);
    class AU {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(UU) {
        this.api = UU, this.pipeVisualizer = new nU(UU)
      }
      onClose() {
        var UU;
        null === (UU = this.pipeVisualizer) || void 0 === UU || UU.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(UU, uU) {
        const {
          pipeVisualizer: FU
        } = this;
        if (FU)
          if ("pipeItemSpawnBatch" === UU)
            for (const tU of uU.items) FU.onSpawn(tU);
          else if ("pipeItemEndBatch" === UU)
          for (const tU of uU.items) FU.onEnd(tU)
      }
      rC() {
        var UU;
        null === (UU = this.pipeVisualizer) || void 0 === UU || UU.rC()
      }
      onPlayerAttemptAltAction(UU, uU, FU, tU, aU, pU) {
        var nU;
        if (!dU.has(this.api.getMetaInfo(aU).rootName)) return;
        const NU = null === (nU = this.api.kaU(UU)) || void 0 === nU ? void 0 : nU.name;
        return void 0 !== NU && gU.has(NU) ? "preventAction" : void 0
      }
    }
    var oU = FU(42755);
    const WU = function(UU, uU, FU) {
      if ("smp2" === FU) return (0, oU.makeSmp2ClientGame)();
      if ("survivalFactory" !== FU && "survivalFactoryPersistent" !== FU) {
        return {}
      }
      const tU = new AU;
      return {
        onCreate: UU => {
          tU.onCreate(UU)
        },
        onClose: () => {
          tU.onClose()
        },
        onReceivedMessageFromServer: (UU, uU) => {
          tU.onReceivedMessageFromServer(UU, uU)
        },
        Bo: () => {
          tU.rC()
        },
        altVetoBlocks: NU,
        onPlayerAttemptAltAction: (UU, uU, FU, aU, gU, pU) => tU.onPlayerAttemptAltAction(UU, uU, FU, aU, gU, pU)
      }
    }
  },
  42762: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      f: () => pU,
      g: () => nU
    });
    var tU = FU(42766),
      aU = FU(25);
    const gU = "smp2OnboardingView",
      pU = 5e3;
    class nU {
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
        let [uU, FU, aU] = UU;
        const gU = tU.f[uU];
        if (void 0 === gU) return;
        const {
          title: pU,
          steps: nU
        } = tU.c[gU];
        this.ao({
          ...this.view,
          path: FU < nU.length ? {
            title: pU,
            steps: nU,
            step: FU,
            progress: aU
          } : null
        })
      }
      receiveReward(UU) {
        let [uU, FU] = UU;
        const aU = tU.j[uU];
        if (void 0 !== aU && !this.seenRewardIds.has(FU)) {
          var gU;
          if (this.seenRewardIds.add(FU), this.queued.push({
              ...aU,
              id: FU
            }), null === this.view.reward) this.ao({
            ...this.view,
            reward: null !== (gU = this.queued.shift()) && void 0 !== gU ? gU : null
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
          this.rewardTimer = null, this.ao({
            ...this.view,
            reward: null !== (UU = this.queued.shift()) && void 0 !== UU ? UU : null
          }), this.runTimers()
        }), pU)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      ao(UU) {
        this.view = UU, aU.h.ao(gU, UU)
      }
    }
  },
  42755: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      makeSmp2ClientGame: () => oU
    });
    var tU = FU(55);
    const aU = "smp2FirstSpawn",
      gU = "smp2Path",
      pU = "smp2Reward";
    var nU = FU(2056),
      NU = FU(4228),
      dU = FU(3919),
      AU = FU(42762);

    function oU() {
      let UU = !1,
        uU = !1,
        oU = "loading",
        WU = !1;
      const KU = () => {
          !UU || uU || WU || "loading" === oU || (uU = !0, (0, nU.h)({
            id: "smp2.first_spawn",
            value: oU
          }))
        },
        xU = new AU.g;
      let LU = null;
      return {
        onCreate: () => {
          FU.e(182).then((() => FU(56819))).then((UU => {
            let {
              Smp2OnboardingUi: uU
            } = UU;
            WU || (LU = (0, dU.O)((0, tU.createElement)(uU, {
              store: xU
            })), oU = "cards")
          })).catch((UU => {
            WU || (oU = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, NU.f)(UU) ? " (chunk load failed)" : ""), UU))
          })).finally(KU)
        },
        onClose: () => {
          var UU;
          "loading" === oU && (oU = "no_cards"), KU(), WU = !0, null === (UU = LU) || void 0 === UU || UU(), xU.dispose()
        },
        onReceivedMessageFromServer: (uU, FU) => {
          uU === aU ? (UU = !0, KU()) : uU === gU ? xU.receivePath(FU) : uU === pU && xU.receiveReward(FU)
        }
      }
    }
  },
  42766: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => gU,
      f: () => tU,
      j: () => nU,
      n: () => pU
    });
    const tU = ["starter_path", "portal_first"],
      aU = "Iron Pickaxe",
      gU = {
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
    const nU = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${aU} is waiting for you`,
      icon: aU
    }, {
      title: "Welcome back!",
      text: `Here's your ${aU}`,
      icon: aU
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    tU.flatMap((UU => [...gU[UU].steps.map((uU => `${UU}:${uU.key}`)), `${UU}:done`]))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);