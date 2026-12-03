export const id = 14;
export const ids = [14, 15];
export const modules = {
  41702: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI
    });
    var WI = sI(41709);
    const QI = [0, 0, 0];
    class TI {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QI;
        this.pool = II, this.origin = RI, this.count = 0, this.free = []
      }
      take() {
        var II;
        const RI = null !== (II = this.free.pop()) && void 0 !== II ? II : this.count++;
        return RI >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, RI + 1)), this.hide(RI), RI
      }
      release(II) {
        this.hide(II), this.free.push(II)
      }
      write(II, RI, sI, QI) {
        const {
          records: TI
        } = this.pool, {
          origin: eI
        } = this, gI = II * WI.e;
        TI[gI] = RI - eI[0], TI[gI + 1] = sI - eI[1], TI[gI + 2] = QI - eI[2], TI[gI + WI.i] = 0, this.pool.markDirty(II)
      }
      hide(II) {
        this.pool.records[II * WI.e + WI.i] = 1, this.pool.markDirty(II)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class eI {
      constructor(II, RI, sI) {
        this.api = II, this.model = RI, this.initialCapacity = sI, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(II) {
        let RI = this.kinds.get(II);
        if (void 0 === RI) {
          const sI = this.api.createInstancePool({
            ...this.model,
            item: II
          }, this.initialCapacity);
          null === sI || void 0 === sI || sI.setOrigin(this.origin[0], this.origin[1], this.origin[2]), RI = sI && new TI(sI, this.origin), this.kinds.set(II, RI)
        }
        return RI
      }
      follow(II) {
        const {
          origin: RI
        } = this;
        if (Math.abs(II[0] - RI[0]) <= 512 && Math.abs(II[1] - RI[1]) <= 512 && Math.abs(II[2] - RI[2]) <= 512) return !1;
        RI[0] = Math.floor(II[0]), RI[1] = Math.floor(II[1]), RI[2] = Math.floor(II[2]);
        for (const sI of this.kinds.values()) null === sI || void 0 === sI || sI.pool.setOrigin(RI[0], RI[1], RI[2]);
        return !0
      }
      commit() {
        for (const II of this.kinds.values()) null === II || void 0 === II || II.commit()
      }
      dispose() {
        for (const II of this.kinds.values()) null === II || void 0 === II || II.dispose();
        this.kinds.clear()
      }
    }
  },
  42581: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => cI
    });
    const WI = "Pipe",
      QI = "Extractor Pipe",
      TI = (new Set([WI, QI]), new Set([WI, QI, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var eI = sI(41702);
    class gI {
      constructor(II) {
        this.api = II, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new eI.b(II, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(II) {
        if (II.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${II.id} with < 2 waypoints`);
        const RI = this.kinds.kindOf(II.itemName);
        if (!RI) return void(this.unshown.has(II.itemName) || (this.unshown.add(II.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${II.itemName}"`)));
        this.remove(II.id);
        const sI = function(II) {
          return (II.waypoints.length - 1) / 2 * 1e3
        }(II);
        if (Date.now() - II.startTimeMs > sI + 2e3) return;
        const WI = RI.take();
        this.items.set(II.id, {
          kind: RI,
          slot: WI,
          waypoints: II.waypoints,
          startTimeMs: II.startTimeMs,
          durationMs: sI
        })
      }
      onEnd(II) {
        this.remove(II.id)
      }
      zk() {
        if (0 === this.items.size) return void this.kinds.commit();
        const II = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [RI, sI] of this.items) II - sI.startTimeMs > sI.durationMs + 2e3 ? this.remove(RI) : this.write(sI, II);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(II) {
        const RI = this.items.get(II);
        RI && (RI.kind.release(RI.slot), this.items.delete(II))
      }
      write(II, RI) {
        const sI = II.waypoints.length - 1;
        let WI = (RI - II.startTimeMs) / II.durationMs;
        WI < 0 ? WI = 0 : WI > 1 && (WI = 1);
        const QI = WI * sI;
        let TI = Math.floor(QI);
        TI >= sI && (TI = sI - 1);
        const eI = QI - TI,
          [gI, MI, OI] = II.waypoints[TI],
          [lI, AI, cI] = II.waypoints[TI + 1];
        II.kind.write(II.slot, gI + (lI - gI) * eI + .5, MI + (AI - MI) * eI + .5, OI + (cI - OI) * eI + .5)
      }
    }
    const MI = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      OI = new Set(MI);
    class lI {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(II) {
        this.api = II, this.pipeVisualizer = new gI(II)
      }
      onClose() {
        var II;
        null === (II = this.pipeVisualizer) || void 0 === II || II.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(II, RI) {
        const {
          pipeVisualizer: sI
        } = this;
        if (sI)
          if ("pipeItemSpawnBatch" === II)
            for (const WI of RI.items) sI.onSpawn(WI);
          else if ("pipeItemEndBatch" === II)
          for (const WI of RI.items) sI.onEnd(WI)
      }
      zk() {
        var II;
        null === (II = this.pipeVisualizer) || void 0 === II || II.zk()
      }
      onPlayerAttemptAltAction(II, RI, sI, WI, QI, eI) {
        var gI;
        if (!OI.has(this.api.getMetaInfo(QI).rootName)) return;
        const MI = null === (gI = this.api.VQI(II)) || void 0 === gI ? void 0 : gI.name;
        return void 0 !== MI && TI.has(MI) ? "preventAction" : void 0
      }
    }
    var AI = sI(42586);
    const cI = function(II, RI, sI) {
      if ("smp2" === sI) return (0, AI.makeSmp2ClientGame)();
      if ("survivalFactory" !== sI && "survivalFactoryPersistent" !== sI) {
        return {}
      }
      const WI = new lI;
      return {
        onCreate: II => {
          WI.onCreate(II)
        },
        onClose: () => {
          WI.onClose()
        },
        onReceivedMessageFromServer: (II, RI) => {
          WI.onReceivedMessageFromServer(II, RI)
        },
        nA: () => {
          WI.zk()
        },
        altVetoBlocks: MI,
        onPlayerAttemptAltAction: (II, RI, sI, QI, TI, eI) => WI.onPlayerAttemptAltAction(II, RI, sI, QI, TI, eI)
      }
    }
  },
  42595: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI,
      d: () => eI,
      h: () => gI
    });
    var WI = sI(42603),
      QI = sI(35);
    const TI = "smp2OnboardingView",
      eI = 5e3;
    class gI {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(II) {
        let [RI, sI, QI] = II;
        const TI = WI.c[RI];
        if (void 0 === TI) return;
        const {
          title: eI,
          steps: gI
        } = WI.b[TI];
        this.QA({
          ...this.view,
          path: sI < gI.length ? {
            title: eI,
            steps: gI,
            step: sI,
            progress: QI
          } : null
        })
      }
      receiveReward(II) {
        let [RI, sI] = II;
        const QI = WI.e[RI];
        if (void 0 !== QI && !this.seenRewardIds.has(sI)) {
          var TI;
          if (this.seenRewardIds.add(sI), this.queued.push({
              ...QI,
              id: sI
            }), null === this.view.reward) this.QA({
            ...this.view,
            reward: null !== (TI = this.queued.shift()) && void 0 !== TI ? TI : null
          });
          this.runTimers()
        }
      }
      setShowing(II) {
        this.showing = II, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var II;
          this.rewardTimer = null, this.QA({
            ...this.view,
            reward: null !== (II = this.queued.shift()) && void 0 !== II ? II : null
          }), this.runTimers()
        }), eI)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      QA(II) {
        this.view = II, QI.m.QA(TI, II)
      }
    }
  },
  42586: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      makeSmp2ClientGame: () => AI
    });
    var WI = sI(73);
    const QI = "smp2FirstSpawn",
      TI = "smp2Path",
      eI = "smp2Reward";
    var gI = sI(2104),
      MI = sI(4190),
      OI = sI(3878),
      lI = sI(42595);

    function AI() {
      let II = !1,
        RI = !1,
        AI = "loading",
        cI = !1;
      const zI = () => {
          !II || RI || cI || "loading" === AI || (RI = !0, (0, gI.e)({
            id: "smp2.first_spawn",
            value: AI
          }))
        },
        JI = new lI.h;
      let qI = null;
      return {
        onCreate: () => {
          sI.e(182).then((() => sI(56641))).then((II => {
            let {
              Smp2OnboardingUi: RI
            } = II;
            cI || (qI = (0, OI.N)((0, WI.createElement)(RI, {
              store: JI
            })), AI = "cards")
          })).catch((II => {
            cI || (AI = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, MI.f)(II) ? " (chunk load failed)" : ""), II))
          })).finally(zI)
        },
        onClose: () => {
          var II;
          "loading" === AI && (AI = "no_cards"), zI(), cI = !0, null === (II = qI) || void 0 === II || II(), JI.dispose()
        },
        onReceivedMessageFromServer: (RI, sI) => {
          RI === QI ? (II = !0, zI()) : RI === TI ? JI.receivePath(sI) : RI === eI && JI.receiveReward(sI)
        }
      }
    }
  },
  42603: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI,
      c: () => WI,
      e: () => gI,
      i: () => eI
    });
    const WI = ["starter_path", "portal_first"],
      QI = "Iron Pickaxe",
      TI = {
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

    function eI(II) {
      return "logs" === II.goal ? II.amount : 1
    }
    const gI = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${QI} is waiting for you`,
      icon: QI
    }, {
      title: "Welcome back!",
      text: `Here's your ${QI}`,
      icon: QI
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    WI.flatMap((II => [...TI[II].steps.map((RI => `${II}:${RI.key}`)), `${II}:done`]))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);