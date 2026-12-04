export const id = 14;
export const ids = [14, 15];
export const modules = {
  41523: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => uF
    });
    var KF = IF(41528);
    const sF = [0, 0, 0];
    class AF {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sF;
        this.pool = FF, this.origin = cF, this.count = 0, this.free = []
      }
      take() {
        var FF;
        const cF = null !== (FF = this.free.pop()) && void 0 !== FF ? FF : this.count++;
        return cF >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, cF + 1)), this.hide(cF), cF
      }
      release(FF) {
        this.hide(FF), this.free.push(FF)
      }
      write(FF, cF, IF, sF) {
        const {
          records: AF
        } = this.pool, {
          origin: uF
        } = this, iF = FF * KF.c;
        AF[iF] = cF - uF[0], AF[iF + 1] = IF - uF[1], AF[iF + 2] = sF - uF[2], AF[iF + KF.g] = 0, this.pool.markDirty(FF)
      }
      hide(FF) {
        this.pool.records[FF * KF.c + KF.g] = 1, this.pool.markDirty(FF)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class uF {
      constructor(FF, cF, IF) {
        this.api = FF, this.model = cF, this.initialCapacity = IF, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(FF) {
        let cF = this.kinds.get(FF);
        if (void 0 === cF) {
          const IF = this.api.createInstancePool({
            ...this.model,
            item: FF
          }, this.initialCapacity);
          null === IF || void 0 === IF || IF.setOrigin(this.origin[0], this.origin[1], this.origin[2]), cF = IF && new AF(IF, this.origin), this.kinds.set(FF, cF)
        }
        return cF
      }
      follow(FF) {
        const {
          origin: cF
        } = this;
        if (Math.abs(FF[0] - cF[0]) <= 512 && Math.abs(FF[1] - cF[1]) <= 512 && Math.abs(FF[2] - cF[2]) <= 512) return !1;
        cF[0] = Math.floor(FF[0]), cF[1] = Math.floor(FF[1]), cF[2] = Math.floor(FF[2]);
        for (const IF of this.kinds.values()) null === IF || void 0 === IF || IF.pool.setOrigin(cF[0], cF[1], cF[2]);
        return !0
      }
      commit() {
        for (const FF of this.kinds.values()) null === FF || void 0 === FF || FF.commit()
      }
      dispose() {
        for (const FF of this.kinds.values()) null === FF || void 0 === FF || FF.dispose();
        this.kinds.clear()
      }
    }
  },
  42393: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => kF
    });
    const KF = "Pipe",
      sF = "Extractor Pipe",
      AF = (new Set([KF, sF]), new Set([KF, sF, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var uF = IF(41523);
    class iF {
      constructor(FF) {
        this.api = FF, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new uF.c(FF, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(FF) {
        if (FF.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${FF.id} with < 2 waypoints`);
        const cF = this.kinds.kindOf(FF.itemName);
        if (!cF) return void(this.unshown.has(FF.itemName) || (this.unshown.add(FF.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${FF.itemName}"`)));
        this.remove(FF.id);
        const IF = function(FF) {
          return (FF.waypoints.length - 1) / 2 * 1e3
        }(FF);
        if (Date.now() - FF.startTimeMs > IF + 2e3) return;
        const KF = cF.take();
        this.items.set(FF.id, {
          kind: cF,
          slot: KF,
          waypoints: FF.waypoints,
          startTimeMs: FF.startTimeMs,
          durationMs: IF
        })
      }
      onEnd(FF) {
        this.remove(FF.id)
      }
      YV() {
        if (0 === this.items.size) return void this.kinds.commit();
        const FF = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [cF, IF] of this.items) FF - IF.startTimeMs > IF.durationMs + 2e3 ? this.remove(cF) : this.write(IF, FF);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(FF) {
        const cF = this.items.get(FF);
        cF && (cF.kind.release(cF.slot), this.items.delete(FF))
      }
      write(FF, cF) {
        const IF = FF.waypoints.length - 1;
        let KF = (cF - FF.startTimeMs) / FF.durationMs;
        KF < 0 ? KF = 0 : KF > 1 && (KF = 1);
        const sF = KF * IF;
        let AF = Math.floor(sF);
        AF >= IF && (AF = IF - 1);
        const uF = sF - AF,
          [iF, bF, oF] = FF.waypoints[AF],
          [rF, GF, kF] = FF.waypoints[AF + 1];
        FF.kind.write(FF.slot, iF + (rF - iF) * uF + .5, bF + (GF - bF) * uF + .5, oF + (kF - oF) * uF + .5)
      }
    }
    const bF = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      oF = new Set(bF);
    class rF {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(FF) {
        this.api = FF, this.pipeVisualizer = new iF(FF)
      }
      onClose() {
        var FF;
        null === (FF = this.pipeVisualizer) || void 0 === FF || FF.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(FF, cF) {
        const {
          pipeVisualizer: IF
        } = this;
        if (IF)
          if ("pipeItemSpawnBatch" === FF)
            for (const KF of cF.items) IF.onSpawn(KF);
          else if ("pipeItemEndBatch" === FF)
          for (const KF of cF.items) IF.onEnd(KF)
      }
      YV() {
        var FF;
        null === (FF = this.pipeVisualizer) || void 0 === FF || FF.YV()
      }
      onPlayerAttemptAltAction(FF, cF, IF, KF, sF, uF) {
        var iF;
        if (!oF.has(this.api.getMetaInfo(sF).rootName)) return;
        const bF = null === (iF = this.api.nsF(FF)) || void 0 === iF ? void 0 : iF.name;
        return void 0 !== bF && AF.has(bF) ? "preventAction" : void 0
      }
    }
    var GF = IF(42395);
    const kF = function(FF, cF, IF) {
      if ("smp2" === IF) return (0, GF.makeSmp2ClientGame)();
      if ("survivalFactory" !== IF && "survivalFactoryPersistent" !== IF) {
        return {}
      }
      const KF = new rF;
      return {
        onCreate: FF => {
          KF.onCreate(FF)
        },
        onClose: () => {
          KF.onClose()
        },
        onReceivedMessageFromServer: (FF, cF) => {
          KF.onReceivedMessageFromServer(FF, cF)
        },
        mG: () => {
          KF.YV()
        },
        altVetoBlocks: bF,
        onPlayerAttemptAltAction: (FF, cF, IF, sF, AF, uF) => KF.onPlayerAttemptAltAction(FF, cF, IF, sF, AF, uF)
      }
    }
  },
  42397: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF,
      d: () => uF,
      g: () => iF
    });
    var KF = IF(42405),
      sF = IF(34);
    const AF = "smp2OnboardingView",
      uF = 5e3;
    class iF {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(FF) {
        let [cF, IF, sF] = FF;
        const AF = KF.d[cF];
        if (void 0 === AF) return;
        const {
          title: uF,
          steps: iF
        } = KF.b[AF];
        this.YG({
          ...this.view,
          path: IF < iF.length ? {
            title: uF,
            steps: iF,
            step: IF,
            progress: sF
          } : null
        })
      }
      receiveReward(FF) {
        let [cF, IF] = FF;
        const sF = KF.e[cF];
        if (void 0 !== sF && !this.seenRewardIds.has(IF)) {
          var AF;
          if (this.seenRewardIds.add(IF), this.queued.push({
              ...sF,
              id: IF
            }), null === this.view.reward) this.YG({
            ...this.view,
            reward: null !== (AF = this.queued.shift()) && void 0 !== AF ? AF : null
          });
          this.runTimers()
        }
      }
      setShowing(FF) {
        this.showing = FF, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var FF;
          this.rewardTimer = null, this.YG({
            ...this.view,
            reward: null !== (FF = this.queued.shift()) && void 0 !== FF ? FF : null
          }), this.runTimers()
        }), uF)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      YG(FF) {
        this.view = FF, sF.k.YG(AF, FF)
      }
    }
  },
  42395: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      makeSmp2ClientGame: () => GF
    });
    var KF = IF(83);
    const sF = "smp2FirstSpawn",
      AF = "smp2Path",
      uF = "smp2Reward";
    var iF = IF(1942),
      bF = IF(4094),
      oF = IF(3793),
      rF = IF(42397);

    function GF() {
      let FF = !1,
        cF = !1,
        GF = "loading",
        kF = !1;
      const QF = () => {
          !FF || cF || kF || "loading" === GF || (cF = !0, (0, iF.c)({
            id: "smp2.first_spawn",
            value: GF
          }))
        },
        YF = new rF.g;
      let zF = null;
      return {
        onCreate: () => {
          IF.e(182).then((() => IF(56573))).then((FF => {
            let {
              Smp2OnboardingUi: cF
            } = FF;
            kF || (zF = (0, oF.Y)((0, KF.createElement)(cF, {
              store: YF
            })), GF = "cards")
          })).catch((FF => {
            kF || (GF = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, bF.h)(FF) ? " (chunk load failed)" : ""), FF))
          })).finally(QF)
        },
        onClose: () => {
          var FF;
          "loading" === GF && (GF = "no_cards"), QF(), kF = !0, null === (FF = zF) || void 0 === FF || FF(), YF.dispose()
        },
        onReceivedMessageFromServer: (cF, IF) => {
          cF === sF ? (FF = !0, QF()) : cF === AF ? YF.receivePath(IF) : cF === uF && YF.receiveReward(IF)
        }
      }
    }
  },
  42405: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF,
      d: () => KF,
      e: () => iF,
      h: () => uF
    });
    const KF = ["starter_path", "portal_first"],
      sF = "Iron Pickaxe",
      AF = {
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

    function uF(FF) {
      return "logs" === FF.goal ? FF.amount : 1
    }
    const iF = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${sF} is waiting for you`,
      icon: sF
    }, {
      title: "Welcome back!",
      text: `Here's your ${sF}`,
      icon: sF
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    KF.flatMap((FF => [...AF[FF].steps.map((cF => `${FF}:${cF.key}`)), `${FF}:done`]))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);