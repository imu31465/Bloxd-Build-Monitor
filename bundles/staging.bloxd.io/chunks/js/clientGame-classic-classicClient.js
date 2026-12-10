export const id = 14;
export const ids = [14, 15];
export const modules = {
  42733: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN
    });
    var tN = eN(42738);
    const ON = [0, 0, 0];
    class VN {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ON;
        this.pool = NN, this.origin = nN, this.count = 0, this.free = []
      }
      take() {
        var NN;
        const nN = null !== (NN = this.free.pop()) && void 0 !== NN ? NN : this.count++;
        return nN >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, nN + 1)), this.hide(nN), nN
      }
      release(NN) {
        this.hide(NN), this.free.push(NN)
      }
      write(NN, nN, eN, ON) {
        const {
          records: VN
        } = this.pool, {
          origin: uN
        } = this, KN = NN * tN.d;
        VN[KN] = nN - uN[0], VN[KN + 1] = eN - uN[1], VN[KN + 2] = ON - uN[2], VN[KN + tN.g] = 0, this.pool.markDirty(NN)
      }
      hide(NN) {
        this.pool.records[NN * tN.d + tN.g] = 1, this.pool.markDirty(NN)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class uN {
      constructor(NN, nN, eN) {
        this.api = NN, this.model = nN, this.initialCapacity = eN, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(NN) {
        let nN = this.kinds.get(NN);
        if (void 0 === nN) {
          const eN = this.api.createInstancePool({
            ...this.model,
            item: NN
          }, this.initialCapacity);
          null === eN || void 0 === eN || eN.setOrigin(this.origin[0], this.origin[1], this.origin[2]), nN = eN && new VN(eN, this.origin), this.kinds.set(NN, nN)
        }
        return nN
      }
      follow(NN) {
        const {
          origin: nN
        } = this;
        if (Math.abs(NN[0] - nN[0]) <= 512 && Math.abs(NN[1] - nN[1]) <= 512 && Math.abs(NN[2] - nN[2]) <= 512) return !1;
        nN[0] = Math.floor(NN[0]), nN[1] = Math.floor(NN[1]), nN[2] = Math.floor(NN[2]);
        for (const eN of this.kinds.values()) null === eN || void 0 === eN || eN.pool.setOrigin(nN[0], nN[1], nN[2]);
        return !0
      }
      commit() {
        for (const NN of this.kinds.values()) null === NN || void 0 === NN || NN.commit()
      }
      dispose() {
        for (const NN of this.kinds.values()) null === NN || void 0 === NN || NN.dispose();
        this.kinds.clear()
      }
    }
  },
  43719: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => dN
    });
    const tN = "Pipe",
      ON = "Extractor Pipe",
      VN = (new Set([tN, ON]), new Set([tN, ON, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var uN = eN(42733);
    class KN {
      constructor(NN) {
        this.api = NN, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new uN.c(NN, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(NN) {
        if (NN.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${NN.id} with < 2 waypoints`);
        const nN = this.kinds.kindOf(NN.itemName);
        if (!nN) return void(this.unshown.has(NN.itemName) || (this.unshown.add(NN.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${NN.itemName}"`)));
        this.remove(NN.id);
        const eN = function(NN) {
          return (NN.waypoints.length - 1) / 2 * 1e3
        }(NN);
        if (Date.now() - NN.startTimeMs > eN + 2e3) return;
        const tN = nN.take();
        this.items.set(NN.id, {
          kind: nN,
          slot: tN,
          waypoints: NN.waypoints,
          startTimeMs: NN.startTimeMs,
          durationMs: eN
        })
      }
      onEnd(NN) {
        this.remove(NN.id)
      }
      pY() {
        if (0 === this.items.size) return void this.kinds.commit();
        const NN = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [nN, eN] of this.items) NN - eN.startTimeMs > eN.durationMs + 2e3 ? this.remove(nN) : this.write(eN, NN);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(NN) {
        const nN = this.items.get(NN);
        nN && (nN.kind.release(nN.slot), this.items.delete(NN))
      }
      write(NN, nN) {
        const eN = NN.waypoints.length - 1;
        let tN = (nN - NN.startTimeMs) / NN.durationMs;
        tN < 0 ? tN = 0 : tN > 1 && (tN = 1);
        const ON = tN * eN;
        let VN = Math.floor(ON);
        VN >= eN && (VN = eN - 1);
        const uN = ON - VN,
          [KN, HN, FN] = NN.waypoints[VN],
          [fN, rN, dN] = NN.waypoints[VN + 1];
        NN.kind.write(NN.slot, KN + (fN - KN) * uN + .5, HN + (rN - HN) * uN + .5, FN + (dN - FN) * uN + .5)
      }
    }
    const HN = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      FN = new Set(HN);
    class fN {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(NN) {
        this.api = NN, this.pipeVisualizer = new KN(NN)
      }
      onClose() {
        var NN;
        null === (NN = this.pipeVisualizer) || void 0 === NN || NN.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(NN, nN) {
        const {
          pipeVisualizer: eN
        } = this;
        if (eN)
          if ("pipeItemSpawnBatch" === NN)
            for (const tN of nN.items) eN.onSpawn(tN);
          else if ("pipeItemEndBatch" === NN)
          for (const tN of nN.items) eN.onEnd(tN)
      }
      pY() {
        var NN;
        null === (NN = this.pipeVisualizer) || void 0 === NN || NN.pY()
      }
      onPlayerAttemptAltAction(NN, nN, eN, tN, ON, uN) {
        var KN;
        if (!FN.has(this.api.getMetaInfo(ON).rootName)) return;
        const HN = null === (KN = this.api.TVN(NN)) || void 0 === KN ? void 0 : KN.name;
        return void 0 !== HN && VN.has(HN) ? "preventAction" : void 0
      }
    }
    var rN = eN(43723);
    const dN = function(NN, nN, eN) {
      if ("smp2" === eN) return (0, rN.makeSmp2ClientGame)();
      if ("survivalFactory" !== eN && "survivalFactoryPersistent" !== eN) {
        return {}
      }
      const tN = new fN;
      return {
        onCreate: NN => {
          tN.onCreate(NN)
        },
        onClose: () => {
          tN.onClose()
        },
        onReceivedMessageFromServer: (NN, nN) => {
          tN.onReceivedMessageFromServer(NN, nN)
        },
        kr: () => {
          tN.pY()
        },
        altVetoBlocks: HN,
        onPlayerAttemptAltAction: (NN, nN, eN, ON, VN, uN) => tN.onPlayerAttemptAltAction(NN, nN, eN, ON, VN, uN)
      }
    }
  },
  43728: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN,
      h: () => uN,
      k: () => KN
    });
    var tN = eN(43734),
      ON = eN(27);
    const VN = "smp2OnboardingView",
      uN = 5e3;
    class KN {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(NN) {
        let [nN, eN, ON] = NN;
        const VN = tN.f[nN];
        if (void 0 === VN) return;
        const {
          title: uN,
          steps: KN
        } = tN.d[VN];
        this.dr({
          ...this.view,
          path: eN < KN.length ? {
            title: uN,
            steps: KN,
            step: eN,
            progress: ON
          } : null
        })
      }
      receiveReward(NN) {
        let [nN, eN] = NN;
        const ON = tN.g[nN];
        if (void 0 !== ON && !this.seenRewardIds.has(eN)) {
          var VN;
          if (this.seenRewardIds.add(eN), this.queued.push({
              ...ON,
              id: eN
            }), null === this.view.reward) this.dr({
            ...this.view,
            reward: null !== (VN = this.queued.shift()) && void 0 !== VN ? VN : null
          });
          this.runTimers()
        }
      }
      setShowing(NN) {
        this.showing = NN, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var NN;
          this.rewardTimer = null, this.dr({
            ...this.view,
            reward: null !== (NN = this.queued.shift()) && void 0 !== NN ? NN : null
          }), this.runTimers()
        }), uN)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      dr(NN) {
        this.view = NN, ON.k.dr(VN, NN)
      }
    }
  },
  43723: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      makeSmp2ClientGame: () => rN
    });
    var tN = eN(77);
    const ON = "smp2FirstSpawn",
      VN = "smp2Path",
      uN = "smp2Reward";
    var KN = eN(2080),
      HN = eN(4543),
      FN = eN(4036),
      fN = eN(43728);

    function rN() {
      let NN = !1,
        nN = !1,
        rN = "loading",
        dN = !1;
      const LN = () => {
          !NN || nN || dN || "loading" === rN || (nN = !0, (0, KN.f)({
            id: "smp2.first_spawn",
            value: rN
          }))
        },
        BN = new fN.k;
      let jN = null;
      return {
        onCreate: () => {
          eN.e(187).then((() => eN(58001))).then((NN => {
            let {
              Smp2OnboardingUi: nN
            } = NN;
            dN || (jN = (0, FN.R)((0, tN.createElement)(nN, {
              store: BN
            })), rN = "cards")
          })).catch((NN => {
            dN || (rN = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, HN.f)(NN) ? " (chunk load failed)" : ""), NN))
          })).finally(LN)
        },
        onClose: () => {
          var NN;
          "loading" === rN && (rN = "no_cards"), LN(), dN = !0, null === (NN = jN) || void 0 === NN || NN(), BN.dispose()
        },
        onReceivedMessageFromServer: (nN, eN) => {
          nN === ON ? (NN = !0, LN()) : nN === VN ? BN.receivePath(eN) : nN === uN && BN.receiveReward(eN)
        }
      }
    }
  },
  43734: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN,
      f: () => tN,
      g: () => KN,
      h: () => uN
    });
    const tN = ["starter_path", "portal_first"],
      ON = "Iron Pickaxe",
      VN = {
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

    function uN(NN) {
      return "logs" === NN.goal ? NN.amount : 1
    }
    const KN = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${ON} is waiting for you`,
      icon: ON
    }, {
      title: "Welcome back!",
      text: `Here's your ${ON}`,
      icon: ON
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    tN.flatMap((NN => [...VN[NN].steps.map((nN => `${NN}:${nN.key}`)), `${NN}:done`]))
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);