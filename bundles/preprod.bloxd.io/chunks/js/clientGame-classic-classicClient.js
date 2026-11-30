export const id = 12;
export const ids = [12, 13];
export const modules = {
  40582: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC
    });
    var oC = lC(40585);
    const aC = [0, 0, 0];
    class PC {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aC;
        this.pool = CC, this.origin = DC, this.count = 0, this.free = []
      }
      take() {
        var CC;
        const DC = null !== (CC = this.free.pop()) && void 0 !== CC ? CC : this.count++;
        return DC >= this.pool.mc && this.pool.grow(Math.max(2 * this.pool.mc, DC + 1)), this.hide(DC), DC
      }
      release(CC) {
        this.hide(CC), this.free.push(CC)
      }
      write(CC, DC, lC, aC) {
        const {
          records: PC
        } = this.pool, {
          origin: AC
        } = this, KC = CC * oC.b;
        PC[KC] = DC - AC[0], PC[KC + 1] = lC - AC[1], PC[KC + 2] = aC - AC[2], PC[KC + oC.e] = 0, this.pool.markDirty(CC)
      }
      hide(CC) {
        this.pool.records[CC * oC.b + oC.e] = 1, this.pool.markDirty(CC)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class AC {
      constructor(CC, DC, lC) {
        this.api = CC, this.model = DC, this.initialCapacity = lC, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(CC) {
        let DC = this.kinds.get(CC);
        if (void 0 === DC) {
          const lC = this.api.createInstancePool({
            ...this.model,
            item: CC
          }, this.initialCapacity);
          null === lC || void 0 === lC || lC.setOrigin(this.origin[0], this.origin[1], this.origin[2]), DC = lC && new PC(lC, this.origin), this.kinds.set(CC, DC)
        }
        return DC
      }
      follow(CC) {
        const {
          origin: DC
        } = this;
        if (Math.abs(CC[0] - DC[0]) <= 512 && Math.abs(CC[1] - DC[1]) <= 512 && Math.abs(CC[2] - DC[2]) <= 512) return !1;
        DC[0] = Math.floor(CC[0]), DC[1] = Math.floor(CC[1]), DC[2] = Math.floor(CC[2]);
        for (const lC of this.kinds.values()) null === lC || void 0 === lC || lC.pool.setOrigin(DC[0], DC[1], DC[2]);
        return !0
      }
      commit() {
        for (const CC of this.kinds.values()) null === CC || void 0 === CC || CC.commit()
      }
      dispose() {
        for (const CC of this.kinds.values()) null === CC || void 0 === CC || CC.dispose();
        this.kinds.clear()
      }
    }
  },
  41408: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => hC
    });
    const oC = "Pipe",
      aC = "Extractor Pipe",
      PC = (new Set([oC, aC]), new Set([oC, aC, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var AC = lC(40582);
    class KC {
      constructor(CC) {
        this.api = CC, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new AC.c(CC, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(CC) {
        if (CC.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${CC.id} with < 2 waypoints`);
        const DC = this.kinds.kindOf(CC.itemName);
        if (!DC) return void(this.unshown.has(CC.itemName) || (this.unshown.add(CC.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${CC.itemName}"`)));
        this.remove(CC.id);
        const lC = function(CC) {
          return (CC.waypoints.length - 1) / 2 * 1e3
        }(CC);
        if (Date.now() - CC.startTimeMs > lC + 2e3) return;
        const oC = DC.take();
        this.items.set(CC.id, {
          kind: DC,
          slot: oC,
          waypoints: CC.waypoints,
          startTimeMs: CC.startTimeMs,
          durationMs: lC
        })
      }
      onEnd(CC) {
        this.remove(CC.id)
      }
      uE() {
        if (0 === this.items.size) return void this.kinds.commit();
        const CC = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [DC, lC] of this.items) CC - lC.startTimeMs > lC.durationMs + 2e3 ? this.remove(DC) : this.write(lC, CC);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(CC) {
        const DC = this.items.get(CC);
        DC && (DC.kind.release(DC.slot), this.items.delete(CC))
      }
      write(CC, DC) {
        const lC = CC.waypoints.length - 1;
        let oC = (DC - CC.startTimeMs) / CC.durationMs;
        oC < 0 ? oC = 0 : oC > 1 && (oC = 1);
        const aC = oC * lC;
        let PC = Math.floor(aC);
        PC >= lC && (PC = lC - 1);
        const AC = aC - PC,
          [KC, LC, vC] = CC.waypoints[PC],
          [bC, cC, hC] = CC.waypoints[PC + 1];
        CC.kind.write(CC.slot, KC + (bC - KC) * AC + .5, LC + (cC - LC) * AC + .5, vC + (hC - vC) * AC + .5)
      }
    }
    const LC = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      vC = new Set(LC);
    class bC {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(CC) {
        this.api = CC, this.pipeVisualizer = new KC(CC)
      }
      onClose() {
        var CC;
        null === (CC = this.pipeVisualizer) || void 0 === CC || CC.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(CC, DC) {
        const {
          pipeVisualizer: lC
        } = this;
        if (lC)
          if ("pipeItemSpawnBatch" === CC)
            for (const oC of DC.items) lC.onSpawn(oC);
          else if ("pipeItemEndBatch" === CC)
          for (const oC of DC.items) lC.onEnd(oC)
      }
      uE() {
        var CC;
        null === (CC = this.pipeVisualizer) || void 0 === CC || CC.uE()
      }
      onPlayerAttemptAltAction(CC, DC, lC, oC, aC, AC) {
        var KC;
        if (!vC.has(this.api.getMetaInfo(aC).rootName)) return;
        const LC = null === (KC = this.api.joC(CC)) || void 0 === KC ? void 0 : KC.name;
        return void 0 !== LC && PC.has(LC) ? "preventAction" : void 0
      }
    }
    var cC = lC(41415);
    const hC = function(CC, DC, lC) {
      if ("smp2" === lC) return (0, cC.makeSmp2ClientGame)();
      if ("survivalFactory" !== lC && "survivalFactoryPersistent" !== lC) {
        return {}
      }
      const oC = new bC;
      return {
        onCreate: CC => {
          oC.onCreate(CC)
        },
        onClose: () => {
          oC.onClose()
        },
        onReceivedMessageFromServer: (CC, DC) => {
          oC.onReceivedMessageFromServer(CC, DC)
        },
        jc: () => {
          oC.uE()
        },
        altVetoBlocks: LC,
        onPlayerAttemptAltAction: (CC, DC, lC, aC, PC, AC) => oC.onPlayerAttemptAltAction(CC, DC, lC, aC, PC, AC)
      }
    }
  },
  41423: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => PC,
      e: () => AC,
      f: () => KC
    });
    var oC = lC(41432),
      aC = lC(29);
    const PC = "smp2OnboardingView",
      AC = 5e3;
    class KC {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(CC) {
        let [DC, lC, aC] = CC;
        const PC = oC.h[DC];
        if (void 0 === PC) return;
        const {
          title: AC,
          steps: KC
        } = oC.d[PC];
        this.zb({
          ...this.view,
          path: lC < KC.length ? {
            title: AC,
            steps: KC,
            step: lC,
            progress: aC
          } : null
        })
      }
      receiveReward(CC) {
        let [DC, lC] = CC;
        const aC = oC.l[DC];
        if (void 0 !== aC && !this.seenRewardIds.has(lC)) {
          var PC;
          if (this.seenRewardIds.add(lC), this.queued.push({
              ...aC,
              id: lC
            }), null === this.view.reward) this.zb({
            ...this.view,
            reward: null !== (PC = this.queued.shift()) && void 0 !== PC ? PC : null
          });
          this.runTimers()
        }
      }
      setShowing(CC) {
        this.showing = CC, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var CC;
          this.rewardTimer = null, this.zb({
            ...this.view,
            reward: null !== (CC = this.queued.shift()) && void 0 !== CC ? CC : null
          }), this.runTimers()
        }), AC)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      zb(CC) {
        this.view = CC, aC.h.zb(PC, CC)
      }
    }
  },
  41415: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      makeSmp2ClientGame: () => cC
    });
    var oC = lC(81);
    const aC = "smp2FirstSpawn",
      PC = "smp2Path",
      AC = "smp2Reward";
    var KC = lC(1917),
      LC = lC(3907),
      vC = lC(3597),
      bC = lC(41423);

    function cC() {
      let CC = !1,
        DC = !1,
        cC = "loading",
        hC = !1;
      const kC = () => {
          !CC || DC || hC || "loading" === cC || (DC = !0, (0, KC.f)({
            id: "smp2.first_spawn",
            value: cC
          }))
        },
        QC = new bC.f;
      let rC = null;
      return {
        onCreate: () => {
          lC.e(178).then((() => lC(54628))).then((CC => {
            let {
              Smp2OnboardingUi: DC
            } = CC;
            hC || (rC = (0, vC.I)((0, oC.createElement)(DC, {
              store: QC
            })), cC = "cards")
          })).catch((CC => {
            hC || (cC = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, LC.h)(CC) ? " (chunk load failed)" : ""), CC))
          })).finally(kC)
        },
        onClose: () => {
          var CC;
          "loading" === cC && (cC = "no_cards"), kC(), hC = !0, null === (CC = rC) || void 0 === CC || CC(), QC.dispose()
        },
        onReceivedMessageFromServer: (DC, lC) => {
          DC === aC ? (CC = !0, kC()) : DC === PC ? QC.receivePath(lC) : DC === AC && QC.receiveReward(lC)
        }
      }
    }
  },
  41432: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => PC,
      h: () => oC,
      l: () => KC,
      p: () => AC
    });
    const oC = ["starter_path", "portal_first"],
      aC = "Iron Pickaxe",
      PC = {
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

    function AC(CC) {
      return "logs" === CC.goal ? CC.amount : 1
    }
    const KC = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${aC} is waiting for you`,
      icon: aC
    }, {
      title: "Welcome back!",
      text: `Here's your ${aC}`,
      icon: aC
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    oC.flatMap((CC => [...PC[CC].steps.map((DC => `${CC}:${DC.key}`)), `${CC}:done`]))
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);