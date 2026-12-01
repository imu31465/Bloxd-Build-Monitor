export const id = 13;
export const ids = [13, 14];
export const modules = {
  40829: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => WF
    });
    var HF = pF(40836);
    const oF = [0, 0, 0];
    class vF {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oF;
        this.pool = FF, this.origin = jF, this.count = 0, this.free = []
      }
      take() {
        var FF;
        const jF = null !== (FF = this.free.pop()) && void 0 !== FF ? FF : this.count++;
        return jF >= this.pool.Nq && this.pool.grow(Math.max(2 * this.pool.Nq, jF + 1)), this.hide(jF), jF
      }
      release(FF) {
        this.hide(FF), this.free.push(FF)
      }
      write(FF, jF, pF, oF) {
        const {
          records: vF
        } = this.pool, {
          origin: WF
        } = this, tF = FF * HF.c;
        vF[tF] = jF - WF[0], vF[tF + 1] = pF - WF[1], vF[tF + 2] = oF - WF[2], vF[tF + HF.f] = 0, this.pool.markDirty(FF)
      }
      hide(FF) {
        this.pool.records[FF * HF.c + HF.f] = 1, this.pool.markDirty(FF)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class WF {
      constructor(FF, jF, pF) {
        this.api = FF, this.model = jF, this.initialCapacity = pF, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(FF) {
        let jF = this.kinds.get(FF);
        if (void 0 === jF) {
          const pF = this.api.createInstancePool({
            ...this.model,
            item: FF
          }, this.initialCapacity);
          null === pF || void 0 === pF || pF.setOrigin(this.origin[0], this.origin[1], this.origin[2]), jF = pF && new vF(pF, this.origin), this.kinds.set(FF, jF)
        }
        return jF
      }
      follow(FF) {
        const {
          origin: jF
        } = this;
        if (Math.abs(FF[0] - jF[0]) <= 512 && Math.abs(FF[1] - jF[1]) <= 512 && Math.abs(FF[2] - jF[2]) <= 512) return !1;
        jF[0] = Math.floor(FF[0]), jF[1] = Math.floor(FF[1]), jF[2] = Math.floor(FF[2]);
        for (const pF of this.kinds.values()) null === pF || void 0 === pF || pF.pool.setOrigin(jF[0], jF[1], jF[2]);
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
  41764: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => gF
    });
    const HF = "Pipe",
      oF = "Extractor Pipe",
      vF = (new Set([HF, oF]), new Set([HF, oF, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var WF = pF(40829);
    class tF {
      constructor(FF) {
        this.api = FF, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new WF.b(FF, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(FF) {
        if (FF.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${FF.id} with < 2 waypoints`);
        const jF = this.kinds.kindOf(FF.itemName);
        if (!jF) return void(this.unshown.has(FF.itemName) || (this.unshown.add(FF.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${FF.itemName}"`)));
        this.remove(FF.id);
        const pF = function(FF) {
          return (FF.waypoints.length - 1) / 2 * 1e3
        }(FF);
        if (Date.now() - FF.startTimeMs > pF + 2e3) return;
        const HF = jF.take();
        this.items.set(FF.id, {
          kind: jF,
          slot: HF,
          waypoints: FF.waypoints,
          startTimeMs: FF.startTimeMs,
          durationMs: pF
        })
      }
      onEnd(FF) {
        this.remove(FF.id)
      }
      mJ() {
        if (0 === this.items.size) return void this.kinds.commit();
        const FF = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [jF, pF] of this.items) FF - pF.startTimeMs > pF.durationMs + 2e3 ? this.remove(jF) : this.write(pF, FF);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(FF) {
        const jF = this.items.get(FF);
        jF && (jF.kind.release(jF.slot), this.items.delete(FF))
      }
      write(FF, jF) {
        const pF = FF.waypoints.length - 1;
        let HF = (jF - FF.startTimeMs) / FF.durationMs;
        HF < 0 ? HF = 0 : HF > 1 && (HF = 1);
        const oF = HF * pF;
        let vF = Math.floor(oF);
        vF >= pF && (vF = pF - 1);
        const WF = oF - vF,
          [tF, KF, zF] = FF.waypoints[vF],
          [CF, qF, gF] = FF.waypoints[vF + 1];
        FF.kind.write(FF.slot, tF + (CF - tF) * WF + .5, KF + (qF - KF) * WF + .5, zF + (gF - zF) * WF + .5)
      }
    }
    const KF = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      zF = new Set(KF);
    class CF {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(FF) {
        this.api = FF, this.pipeVisualizer = new tF(FF)
      }
      onClose() {
        var FF;
        null === (FF = this.pipeVisualizer) || void 0 === FF || FF.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(FF, jF) {
        const {
          pipeVisualizer: pF
        } = this;
        if (pF)
          if ("pipeItemSpawnBatch" === FF)
            for (const HF of jF.items) pF.onSpawn(HF);
          else if ("pipeItemEndBatch" === FF)
          for (const HF of jF.items) pF.onEnd(HF)
      }
      mJ() {
        var FF;
        null === (FF = this.pipeVisualizer) || void 0 === FF || FF.mJ()
      }
      onPlayerAttemptAltAction(FF, jF, pF, HF, oF, WF) {
        var tF;
        if (!zF.has(this.api.getMetaInfo(oF).rootName)) return;
        const KF = null === (tF = this.api.cHF(FF)) || void 0 === tF ? void 0 : tF.name;
        return void 0 !== KF && vF.has(KF) ? "preventAction" : void 0
      }
    }
    var qF = pF(41769);
    const gF = function(FF, jF, pF) {
      if ("smp2" === pF) return (0, qF.makeSmp2ClientGame)();
      if ("survivalFactory" !== pF && "survivalFactoryPersistent" !== pF) {
        return {}
      }
      const HF = new CF;
      return {
        onCreate: FF => {
          HF.onCreate(FF)
        },
        onClose: () => {
          HF.onClose()
        },
        onReceivedMessageFromServer: (FF, jF) => {
          HF.onReceivedMessageFromServer(FF, jF)
        },
        Mq: () => {
          HF.mJ()
        },
        altVetoBlocks: KF,
        onPlayerAttemptAltAction: (FF, jF, pF, oF, vF, WF) => HF.onPlayerAttemptAltAction(FF, jF, pF, oF, vF, WF)
      }
    }
  },
  41773: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => vF,
      i: () => WF,
      m: () => tF
    });
    var HF = pF(41778),
      oF = pF(23);
    const vF = "smp2OnboardingView",
      WF = 5e3;
    class tF {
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
        let [jF, pF, oF] = FF;
        const vF = HF.g[jF];
        if (void 0 === vF) return;
        const {
          title: WF,
          steps: tF
        } = HF.c[vF];
        this.Hq({
          ...this.view,
          path: pF < tF.length ? {
            title: WF,
            steps: tF,
            step: pF,
            progress: oF
          } : null
        })
      }
      receiveReward(FF) {
        let [jF, pF] = FF;
        const oF = HF.j[jF];
        if (void 0 !== oF && !this.seenRewardIds.has(pF)) {
          var vF;
          if (this.seenRewardIds.add(pF), this.queued.push({
              ...oF,
              id: pF
            }), null === this.view.reward) this.Hq({
            ...this.view,
            reward: null !== (vF = this.queued.shift()) && void 0 !== vF ? vF : null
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
          this.rewardTimer = null, this.Hq({
            ...this.view,
            reward: null !== (FF = this.queued.shift()) && void 0 !== FF ? FF : null
          }), this.runTimers()
        }), WF)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Hq(FF) {
        this.view = FF, oF.l.Hq(vF, FF)
      }
    }
  },
  41769: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      makeSmp2ClientGame: () => qF
    });
    var HF = pF(51);
    const oF = "smp2FirstSpawn",
      vF = "smp2Path",
      WF = "smp2Reward";
    var tF = pF(1910),
      KF = pF(3873),
      zF = pF(3581),
      CF = pF(41773);

    function qF() {
      let FF = !1,
        jF = !1,
        qF = "loading",
        gF = !1;
      const iF = () => {
          !FF || jF || gF || "loading" === qF || (jF = !0, (0, tF.h)({
            id: "smp2.first_spawn",
            value: qF
          }))
        },
        lF = new CF.m;
      let sF = null;
      return {
        onCreate: () => {
          pF.e(183).then((() => pF(55153))).then((FF => {
            let {
              Smp2OnboardingUi: jF
            } = FF;
            gF || (sF = (0, zF.P)((0, HF.createElement)(jF, {
              store: lF
            })), qF = "cards")
          })).catch((FF => {
            gF || (qF = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, KF.e)(FF) ? " (chunk load failed)" : ""), FF))
          })).finally(iF)
        },
        onClose: () => {
          var FF;
          "loading" === qF && (qF = "no_cards"), iF(), gF = !0, null === (FF = sF) || void 0 === FF || FF(), lF.dispose()
        },
        onReceivedMessageFromServer: (jF, pF) => {
          jF === oF ? (FF = !0, iF()) : jF === vF ? lF.receivePath(pF) : jF === WF && lF.receiveReward(pF)
        }
      }
    }
  },
  41778: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF,
      g: () => HF,
      j: () => tF,
      n: () => WF
    });
    const HF = ["starter_path", "portal_first"],
      oF = "Iron Pickaxe",
      vF = {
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

    function WF(FF) {
      return "logs" === FF.goal ? FF.amount : 1
    }
    const tF = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${oF} is waiting for you`,
      icon: oF
    }, {
      title: "Welcome back!",
      text: `Here's your ${oF}`,
      icon: oF
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    HF.flatMap((FF => [...vF[FF].steps.map((jF => `${FF}:${jF.key}`)), `${FF}:done`]))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);