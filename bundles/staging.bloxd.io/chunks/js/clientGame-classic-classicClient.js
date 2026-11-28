export const id = 12;
export const ids = [12, 13];
export const modules = {
  40004: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => WJ
    });
    var eJ = cJ(40009);
    const sJ = [0, 0, 0];
    class nJ {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sJ;
        this.pool = JJ, this.origin = ZJ, this.count = 0, this.free = []
      }
      take() {
        var JJ;
        const ZJ = null !== (JJ = this.free.pop()) && void 0 !== JJ ? JJ : this.count++;
        return ZJ >= this.pool.tS && this.pool.grow(Math.max(2 * this.pool.tS, ZJ + 1)), this.hide(ZJ), ZJ
      }
      release(JJ) {
        this.hide(JJ), this.free.push(JJ)
      }
      write(JJ, ZJ, cJ, sJ) {
        const {
          records: nJ
        } = this.pool, {
          origin: WJ
        } = this, PJ = JJ * eJ.b;
        nJ[PJ] = ZJ - WJ[0], nJ[PJ + 1] = cJ - WJ[1], nJ[PJ + 2] = sJ - WJ[2], nJ[PJ + eJ.c] = 0, this.pool.markDirty(JJ)
      }
      hide(JJ) {
        this.pool.records[JJ * eJ.b + eJ.c] = 1, this.pool.markDirty(JJ)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class WJ {
      constructor(JJ, ZJ, cJ) {
        this.api = JJ, this.model = ZJ, this.initialCapacity = cJ, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(JJ) {
        let ZJ = this.kinds.get(JJ);
        if (void 0 === ZJ) {
          const cJ = this.api.createInstancePool({
            ...this.model,
            item: JJ
          }, this.initialCapacity);
          null === cJ || void 0 === cJ || cJ.setOrigin(this.origin[0], this.origin[1], this.origin[2]), ZJ = cJ && new nJ(cJ, this.origin), this.kinds.set(JJ, ZJ)
        }
        return ZJ
      }
      follow(JJ) {
        const {
          origin: ZJ
        } = this;
        if (Math.abs(JJ[0] - ZJ[0]) <= 512 && Math.abs(JJ[1] - ZJ[1]) <= 512 && Math.abs(JJ[2] - ZJ[2]) <= 512) return !1;
        ZJ[0] = Math.floor(JJ[0]), ZJ[1] = Math.floor(JJ[1]), ZJ[2] = Math.floor(JJ[2]);
        for (const cJ of this.kinds.values()) null === cJ || void 0 === cJ || cJ.pool.setOrigin(ZJ[0], ZJ[1], ZJ[2]);
        return !0
      }
      commit() {
        for (const JJ of this.kinds.values()) null === JJ || void 0 === JJ || JJ.commit()
      }
      dispose() {
        for (const JJ of this.kinds.values()) null === JJ || void 0 === JJ || JJ.dispose();
        this.kinds.clear()
      }
    }
  },
  40914: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => SJ
    });
    const eJ = "Pipe",
      sJ = "Extractor Pipe",
      nJ = (new Set([eJ, sJ]), new Set([eJ, sJ, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var WJ = cJ(40004);
    class PJ {
      constructor(JJ) {
        this.api = JJ, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new WJ.d(JJ, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(JJ) {
        if (JJ.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${JJ.id} with < 2 waypoints`);
        const ZJ = this.kinds.kindOf(JJ.itemName);
        if (!ZJ) return void(this.unshown.has(JJ.itemName) || (this.unshown.add(JJ.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${JJ.itemName}"`)));
        this.remove(JJ.id);
        const cJ = function(JJ) {
          return (JJ.waypoints.length - 1) / 2 * 1e3
        }(JJ);
        if (Date.now() - JJ.startTimeMs > cJ + 2e3) return;
        const eJ = ZJ.take();
        this.items.set(JJ.id, {
          kind: ZJ,
          slot: eJ,
          waypoints: JJ.waypoints,
          startTimeMs: JJ.startTimeMs,
          durationMs: cJ
        })
      }
      onEnd(JJ) {
        this.remove(JJ.id)
      }
      xI() {
        if (0 === this.items.size) return void this.kinds.commit();
        const JJ = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [ZJ, cJ] of this.items) JJ - cJ.startTimeMs > cJ.durationMs + 2e3 ? this.remove(ZJ) : this.write(cJ, JJ);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(JJ) {
        const ZJ = this.items.get(JJ);
        ZJ && (ZJ.kind.release(ZJ.slot), this.items.delete(JJ))
      }
      write(JJ, ZJ) {
        const cJ = JJ.waypoints.length - 1;
        let eJ = (ZJ - JJ.startTimeMs) / JJ.durationMs;
        eJ < 0 ? eJ = 0 : eJ > 1 && (eJ = 1);
        const sJ = eJ * cJ;
        let nJ = Math.floor(sJ);
        nJ >= cJ && (nJ = cJ - 1);
        const WJ = sJ - nJ,
          [PJ, xJ, FJ] = JJ.waypoints[nJ],
          [iJ, hJ, SJ] = JJ.waypoints[nJ + 1];
        JJ.kind.write(JJ.slot, PJ + (iJ - PJ) * WJ + .5, xJ + (hJ - xJ) * WJ + .5, FJ + (SJ - FJ) * WJ + .5)
      }
    }
    const xJ = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      FJ = new Set(xJ);
    class iJ {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(JJ) {
        this.api = JJ, this.pipeVisualizer = new PJ(JJ)
      }
      onClose() {
        var JJ;
        null === (JJ = this.pipeVisualizer) || void 0 === JJ || JJ.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(JJ, ZJ) {
        const {
          pipeVisualizer: cJ
        } = this;
        if (cJ)
          if ("pipeItemSpawnBatch" === JJ)
            for (const eJ of ZJ.items) cJ.onSpawn(eJ);
          else if ("pipeItemEndBatch" === JJ)
          for (const eJ of ZJ.items) cJ.onEnd(eJ)
      }
      xI() {
        var JJ;
        null === (JJ = this.pipeVisualizer) || void 0 === JJ || JJ.xI()
      }
      onPlayerAttemptAltAction(JJ, ZJ, cJ, eJ, sJ, WJ) {
        var PJ;
        if (!FJ.has(this.api.getMetaInfo(sJ).rootName)) return;
        const xJ = null === (PJ = this.api.EcJ(JJ)) || void 0 === PJ ? void 0 : PJ.name;
        return void 0 !== xJ && nJ.has(xJ) ? "preventAction" : void 0
      }
    }
    var hJ = cJ(40922);
    const SJ = function(JJ, ZJ, cJ) {
      if ("smp2" === cJ) return (0, hJ.makeSmp2ClientGame)();
      if ("survivalFactory" !== cJ && "survivalFactoryPersistent" !== cJ) {
        return {}
      }
      const eJ = new iJ;
      return {
        onCreate: JJ => {
          eJ.onCreate(JJ)
        },
        onClose: () => {
          eJ.onClose()
        },
        onReceivedMessageFromServer: (JJ, ZJ) => {
          eJ.onReceivedMessageFromServer(JJ, ZJ)
        },
        rh: () => {
          eJ.xI()
        },
        altVetoBlocks: xJ,
        onPlayerAttemptAltAction: (JJ, ZJ, cJ, sJ, nJ, WJ) => eJ.onPlayerAttemptAltAction(JJ, ZJ, cJ, sJ, nJ, WJ)
      }
    }
  },
  40924: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ,
      c: () => WJ,
      d: () => PJ
    });
    var eJ = cJ(40930),
      sJ = cJ(18);
    const nJ = "smp2OnboardingView",
      WJ = 5e3;
    class PJ {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(JJ) {
        let [ZJ, cJ, sJ] = JJ;
        const nJ = eJ.d[ZJ];
        if (void 0 === nJ) return;
        const {
          title: WJ,
          steps: PJ
        } = eJ.c[nJ];
        this.ph({
          ...this.view,
          path: cJ < PJ.length ? {
            title: WJ,
            steps: PJ,
            step: cJ,
            progress: sJ
          } : null
        })
      }
      receiveReward(JJ) {
        let [ZJ, cJ] = JJ;
        const sJ = eJ.g[ZJ];
        if (void 0 !== sJ && !this.seenRewardIds.has(cJ)) {
          var nJ;
          if (this.seenRewardIds.add(cJ), this.queued.push({
              ...sJ,
              id: cJ
            }), null === this.view.reward) this.ph({
            ...this.view,
            reward: null !== (nJ = this.queued.shift()) && void 0 !== nJ ? nJ : null
          });
          this.runTimers()
        }
      }
      setShowing(JJ) {
        this.showing = JJ, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var JJ;
          this.rewardTimer = null, this.ph({
            ...this.view,
            reward: null !== (JJ = this.queued.shift()) && void 0 !== JJ ? JJ : null
          }), this.runTimers()
        }), WJ)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      ph(JJ) {
        this.view = JJ, sJ.j.ph(nJ, JJ)
      }
    }
  },
  40922: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      makeSmp2ClientGame: () => hJ
    });
    var eJ = cJ(45);
    const sJ = "smp2FirstSpawn",
      nJ = "smp2Path",
      WJ = "smp2Reward";
    var PJ = cJ(1789),
      xJ = cJ(3800),
      FJ = cJ(3511),
      iJ = cJ(40924);

    function hJ() {
      let JJ = !1,
        ZJ = !1,
        hJ = "loading",
        SJ = !1;
      const RJ = () => {
          !JJ || ZJ || SJ || "loading" === hJ || (ZJ = !0, (0, PJ.f)({
            id: "smp2.first_spawn",
            value: hJ
          }))
        },
        CJ = new iJ.d;
      let tJ = null;
      return {
        onCreate: () => {
          cJ.e(182).then((() => cJ(54349))).then((JJ => {
            let {
              Smp2OnboardingUi: ZJ
            } = JJ;
            SJ || (tJ = (0, FJ.P)((0, eJ.createElement)(ZJ, {
              store: CJ
            })), hJ = "cards")
          })).catch((JJ => {
            SJ || (hJ = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, xJ.i)(JJ) ? " (chunk load failed)" : ""), JJ))
          })).finally(RJ)
        },
        onClose: () => {
          var JJ;
          "loading" === hJ && (hJ = "no_cards"), RJ(), SJ = !0, null === (JJ = tJ) || void 0 === JJ || JJ(), CJ.dispose()
        },
        onReceivedMessageFromServer: (ZJ, cJ) => {
          ZJ === sJ ? (JJ = !0, RJ()) : ZJ === nJ ? CJ.receivePath(cJ) : ZJ === WJ && CJ.receiveReward(cJ)
        }
      }
    }
  },
  40930: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ,
      d: () => eJ,
      g: () => PJ,
      k: () => WJ
    });
    const eJ = ["starter_path", "portal_first"],
      sJ = "Iron Pickaxe",
      nJ = {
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

    function WJ(JJ) {
      return "logs" === JJ.goal ? JJ.amount : 1
    }
    const PJ = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${sJ} is waiting for you`,
      icon: sJ
    }, {
      title: "Welcome back!",
      text: `Here's your ${sJ}`,
      icon: sJ
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    eJ.flatMap((JJ => [...nJ[JJ].steps.map((ZJ => `${JJ}:${ZJ.key}`)), `${JJ}:done`]))
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);