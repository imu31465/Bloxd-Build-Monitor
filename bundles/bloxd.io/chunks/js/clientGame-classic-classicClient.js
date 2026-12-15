export const id = 15;
export const ids = [15, 16];
export const modules = {
  66447: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD
    });
    var kD = FD(46516);
    const sD = [0, 0, 0];
    class UD {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sD;
        this.pool = DD, this.origin = JD, this.count = 0, this.free = []
      }
      take() {
        var DD;
        const JD = null !== (DD = this.free.pop()) && void 0 !== DD ? DD : this.count++;
        return JD >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, JD + 1)), this.hide(JD), JD
      }
      release(DD) {
        this.hide(DD), this.free.push(DD)
      }
      write(DD, JD, FD, sD) {
        const {
          records: UD
        } = this.pool, {
          origin: xD
        } = this, dD = DD * kD.b;
        UD[dD] = JD - xD[0], UD[dD + 1] = FD - xD[1], UD[dD + 2] = sD - xD[2], UD[dD + kD.e] = 0, this.pool.markDirty(DD)
      }
      hide(DD) {
        this.pool.records[DD * kD.b + kD.e] = 1, this.pool.markDirty(DD)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class xD {
      constructor(DD, JD, FD) {
        this.api = DD, this.model = JD, this.initialCapacity = FD, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(DD) {
        let JD = this.kinds.get(DD);
        if (void 0 === JD) {
          const FD = this.api.createInstancePool({
            ...this.model,
            item: DD
          }, this.initialCapacity);
          null === FD || void 0 === FD || FD.setOrigin(this.origin[0], this.origin[1], this.origin[2]), JD = FD && new UD(FD, this.origin), this.kinds.set(DD, JD)
        }
        return JD
      }
      follow(DD) {
        const {
          origin: JD
        } = this;
        if (Math.abs(DD[0] - JD[0]) <= 512 && Math.abs(DD[1] - JD[1]) <= 512 && Math.abs(DD[2] - JD[2]) <= 512) return !1;
        JD[0] = Math.floor(DD[0]), JD[1] = Math.floor(DD[1]), JD[2] = Math.floor(DD[2]);
        for (const FD of this.kinds.values()) null === FD || void 0 === FD || FD.pool.setOrigin(JD[0], JD[1], JD[2]);
        return !0
      }
      commit() {
        for (const DD of this.kinds.values()) null === DD || void 0 === DD || DD.commit()
      }
      dispose() {
        for (const DD of this.kinds.values()) null === DD || void 0 === DD || DD.dispose();
        this.kinds.clear()
      }
    }
  },
  66462: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => tD
    });
    const kD = "Pipe",
      sD = "Extractor Pipe",
      UD = (new Set([kD, sD]), new Set([kD, sD, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var xD = FD(66447);
    class dD {
      constructor(DD) {
        this.api = DD, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new xD.c(DD, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(DD) {
        if (DD.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${DD.id} with < 2 waypoints`);
        const JD = this.kinds.kindOf(DD.itemName);
        if (!JD) return void(this.unshown.has(DD.itemName) || (this.unshown.add(DD.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${DD.itemName}"`)));
        this.remove(DD.id);
        const FD = function(DD) {
          return (DD.waypoints.length - 1) / 2 * 1e3
        }(DD);
        if (Date.now() - DD.startTimeMs > FD + 2e3) return;
        const kD = JD.take();
        this.items.set(DD.id, {
          kind: JD,
          slot: kD,
          waypoints: DD.waypoints,
          startTimeMs: DD.startTimeMs,
          durationMs: FD
        })
      }
      onEnd(DD) {
        this.remove(DD.id)
      }
      nB() {
        if (0 === this.items.size) return void this.kinds.commit();
        const DD = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [JD, FD] of this.items) DD - FD.startTimeMs > FD.durationMs + 2e3 ? this.remove(JD) : this.write(FD, DD);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(DD) {
        const JD = this.items.get(DD);
        JD && (JD.kind.release(JD.slot), this.items.delete(DD))
      }
      write(DD, JD) {
        const FD = DD.waypoints.length - 1;
        let kD = (JD - DD.startTimeMs) / DD.durationMs;
        kD < 0 ? kD = 0 : kD > 1 && (kD = 1);
        const sD = kD * FD;
        let UD = Math.floor(sD);
        UD >= FD && (UD = FD - 1);
        const xD = sD - UD,
          [dD, uD, pD] = DD.waypoints[UD],
          [zD, jD, tD] = DD.waypoints[UD + 1];
        DD.kind.write(DD.slot, dD + (zD - dD) * xD + .5, uD + (jD - uD) * xD + .5, pD + (tD - pD) * xD + .5)
      }
    }
    const uD = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      pD = new Set(uD);
    class zD {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(DD) {
        this.api = DD, this.pipeVisualizer = new dD(DD)
      }
      onClose() {
        var DD;
        null === (DD = this.pipeVisualizer) || void 0 === DD || DD.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(DD, JD) {
        const {
          pipeVisualizer: FD
        } = this;
        if (FD)
          if ("pipeItemSpawnBatch" === DD)
            for (const kD of JD.items) FD.onSpawn(kD);
          else if ("pipeItemEndBatch" === DD)
          for (const kD of JD.items) FD.onEnd(kD)
      }
      nB() {
        var DD;
        null === (DD = this.pipeVisualizer) || void 0 === DD || DD.nB()
      }
      onPlayerAttemptAltAction(DD, JD, FD, kD, sD, xD) {
        var dD;
        if (!pD.has(this.api.getMetaInfo(sD).rootName)) return;
        const uD = null === (dD = this.api.dN(DD)) || void 0 === dD ? void 0 : dD.name;
        return void 0 !== uD && UD.has(uD) ? "preventAction" : void 0
      }
    }
    var jD = FD(66470);
    const tD = function(DD, JD, FD) {
      if ("smp2" === FD) return (0, jD.makeSmp2ClientGame)();
      if ("survivalFactory" !== FD && "survivalFactoryPersistent" !== FD) {
        return {}
      }
      const kD = new zD;
      return {
        onCreate: DD => {
          kD.onCreate(DD)
        },
        onClose: () => {
          kD.onClose()
        },
        onReceivedMessageFromServer: (DD, JD) => {
          kD.onReceivedMessageFromServer(DD, JD)
        },
        Yj: () => {
          kD.nB()
        },
        altVetoBlocks: uD,
        onPlayerAttemptAltAction: (DD, JD, FD, sD, UD, xD) => kD.onPlayerAttemptAltAction(DD, JD, FD, sD, UD, xD)
      }
    }
  },
  66478: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => UD,
      f: () => xD,
      g: () => dD
    });
    var kD = FD(66481),
      sD = FD(22);
    const UD = "smp2OnboardingView",
      xD = 5e3;
    class dD {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(DD) {
        let [JD, FD, sD] = DD;
        const UD = kD.d[JD];
        if (void 0 === UD) return;
        const {
          title: xD,
          steps: dD
        } = kD.c[UD];
        this.zj({
          ...this.view,
          path: FD < dD.length ? {
            title: xD,
            steps: dD,
            step: FD,
            progress: sD
          } : null
        })
      }
      receiveReward(DD) {
        let [JD, FD] = DD;
        const sD = kD.g[JD];
        if (void 0 !== sD && !this.seenRewardIds.has(FD)) {
          var UD;
          if (this.seenRewardIds.add(FD), this.queued.push({
              ...sD,
              id: FD
            }), null === this.view.reward) this.zj({
            ...this.view,
            reward: null !== (UD = this.queued.shift()) && void 0 !== UD ? UD : null
          });
          this.runTimers()
        }
      }
      setShowing(DD) {
        this.showing = DD, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var DD;
          this.rewardTimer = null, this.zj({
            ...this.view,
            reward: null !== (DD = this.queued.shift()) && void 0 !== DD ? DD : null
          }), this.runTimers()
        }), xD)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      zj(DD) {
        this.view = DD, sD.h.zj(UD, DD)
      }
    }
  },
  66470: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      makeSmp2ClientGame: () => jD
    });
    var kD = FD(66);
    const sD = "smp2FirstSpawn",
      UD = "smp2Path",
      xD = "smp2Reward";
    var dD = FD(2188),
      uD = FD(4693),
      pD = FD(4181),
      zD = FD(66478);

    function jD() {
      let DD = !1,
        JD = !1,
        jD = "loading",
        tD = !1;
      const eD = () => {
          !DD || JD || tD || "loading" === jD || (JD = !0, (0, dD.h)({
            id: "smp2.first_spawn",
            value: jD
          }))
        },
        yD = new zD.g;
      let hD = null;
      return {
        onCreate: () => {
          FD.e(211).then((() => FD(68860))).then((DD => {
            let {
              Smp2OnboardingUi: JD
            } = DD;
            tD || (hD = (0, pD.M)((0, kD.createElement)(JD, {
              store: yD
            })), jD = "cards")
          })).catch((DD => {
            tD || (jD = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, uD.d)(DD) ? " (chunk load failed)" : ""), DD))
          })).finally(eD)
        },
        onClose: () => {
          var DD;
          "loading" === jD && (jD = "no_cards"), eD(), tD = !0, null === (DD = hD) || void 0 === DD || DD(), yD.dispose()
        },
        onReceivedMessageFromServer: (JD, FD) => {
          JD === sD ? (DD = !0, eD()) : JD === UD ? yD.receivePath(FD) : JD === xD && yD.receiveReward(FD)
        }
      }
    }
  },
  66481: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => UD,
      d: () => kD,
      g: () => dD,
      h: () => xD
    });
    const kD = ["starter_path", "portal_first"],
      sD = "Iron Pickaxe",
      UD = {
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

    function xD(DD) {
      return "logs" === DD.goal ? DD.amount : 1
    }
    const dD = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${sD} is waiting for you`,
      icon: sD
    }, {
      title: "Welcome back!",
      text: `Here's your ${sD}`,
      icon: sD
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    kD.flatMap((DD => [...UD[DD].steps.map((JD => `${DD}:${JD.key}`)), `${DD}:done`]))
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);