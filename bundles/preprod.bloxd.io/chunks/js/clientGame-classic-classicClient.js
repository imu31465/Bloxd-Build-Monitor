export const id = 13;
export const ids = [13, 14];
export const modules = {
  41450: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV
    });
    var tV = PV(41454);
    const pV = [0, 0, 0];
    class fV {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pV;
        this.pool = VV, this.origin = XV, this.count = 0, this.free = []
      }
      take() {
        var VV;
        const XV = null !== (VV = this.free.pop()) && void 0 !== VV ? VV : this.count++;
        return XV >= this.pool.yc && this.pool.grow(Math.max(2 * this.pool.yc, XV + 1)), this.hide(XV), XV
      }
      release(VV) {
        this.hide(VV), this.free.push(VV)
      }
      write(VV, XV, PV, pV) {
        const {
          records: fV
        } = this.pool, {
          origin: IV
        } = this, SV = VV * tV.e;
        fV[SV] = XV - IV[0], fV[SV + 1] = PV - IV[1], fV[SV + 2] = pV - IV[2], fV[SV + tV.i] = 0, this.pool.markDirty(VV)
      }
      hide(VV) {
        this.pool.records[VV * tV.e + tV.i] = 1, this.pool.markDirty(VV)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class IV {
      constructor(VV, XV, PV) {
        this.api = VV, this.model = XV, this.initialCapacity = PV, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(VV) {
        let XV = this.kinds.get(VV);
        if (void 0 === XV) {
          const PV = this.api.createInstancePool({
            ...this.model,
            item: VV
          }, this.initialCapacity);
          null === PV || void 0 === PV || PV.setOrigin(this.origin[0], this.origin[1], this.origin[2]), XV = PV && new fV(PV, this.origin), this.kinds.set(VV, XV)
        }
        return XV
      }
      follow(VV) {
        const {
          origin: XV
        } = this;
        if (Math.abs(VV[0] - XV[0]) <= 512 && Math.abs(VV[1] - XV[1]) <= 512 && Math.abs(VV[2] - XV[2]) <= 512) return !1;
        XV[0] = Math.floor(VV[0]), XV[1] = Math.floor(VV[1]), XV[2] = Math.floor(VV[2]);
        for (const PV of this.kinds.values()) null === PV || void 0 === PV || PV.pool.setOrigin(XV[0], XV[1], XV[2]);
        return !0
      }
      commit() {
        for (const VV of this.kinds.values()) null === VV || void 0 === VV || VV.commit()
      }
      dispose() {
        for (const VV of this.kinds.values()) null === VV || void 0 === VV || VV.dispose();
        this.kinds.clear()
      }
    }
  },
  42314: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => bV
    });
    const tV = "Pipe",
      pV = "Extractor Pipe",
      fV = (new Set([tV, pV]), new Set([tV, pV, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var IV = PV(41450);
    class SV {
      constructor(VV) {
        this.api = VV, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new IV.e(VV, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(VV) {
        if (VV.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${VV.id} with < 2 waypoints`);
        const XV = this.kinds.kindOf(VV.itemName);
        if (!XV) return void(this.unshown.has(VV.itemName) || (this.unshown.add(VV.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${VV.itemName}"`)));
        this.remove(VV.id);
        const PV = function(VV) {
          return (VV.waypoints.length - 1) / 2 * 1e3
        }(VV);
        if (Date.now() - VV.startTimeMs > PV + 2e3) return;
        const tV = XV.take();
        this.items.set(VV.id, {
          kind: XV,
          slot: tV,
          waypoints: VV.waypoints,
          startTimeMs: VV.startTimeMs,
          durationMs: PV
        })
      }
      onEnd(VV) {
        this.remove(VV.id)
      }
      PU() {
        if (0 === this.items.size) return void this.kinds.commit();
        const VV = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [XV, PV] of this.items) VV - PV.startTimeMs > PV.durationMs + 2e3 ? this.remove(XV) : this.write(PV, VV);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(VV) {
        const XV = this.items.get(VV);
        XV && (XV.kind.release(XV.slot), this.items.delete(VV))
      }
      write(VV, XV) {
        const PV = VV.waypoints.length - 1;
        let tV = (XV - VV.startTimeMs) / VV.durationMs;
        tV < 0 ? tV = 0 : tV > 1 && (tV = 1);
        const pV = tV * PV;
        let fV = Math.floor(pV);
        fV >= PV && (fV = PV - 1);
        const IV = pV - fV,
          [SV, gV, jV] = VV.waypoints[fV],
          [ZV, cV, bV] = VV.waypoints[fV + 1];
        VV.kind.write(VV.slot, SV + (ZV - SV) * IV + .5, gV + (cV - gV) * IV + .5, jV + (bV - jV) * IV + .5)
      }
    }
    const gV = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      jV = new Set(gV);
    class ZV {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(VV) {
        this.api = VV, this.pipeVisualizer = new SV(VV)
      }
      onClose() {
        var VV;
        null === (VV = this.pipeVisualizer) || void 0 === VV || VV.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(VV, XV) {
        const {
          pipeVisualizer: PV
        } = this;
        if (PV)
          if ("pipeItemSpawnBatch" === VV)
            for (const tV of XV.items) PV.onSpawn(tV);
          else if ("pipeItemEndBatch" === VV)
          for (const tV of XV.items) PV.onEnd(tV)
      }
      PU() {
        var VV;
        null === (VV = this.pipeVisualizer) || void 0 === VV || VV.PU()
      }
      onPlayerAttemptAltAction(VV, XV, PV, tV, pV, IV) {
        var SV;
        if (!jV.has(this.api.getMetaInfo(pV).rootName)) return;
        const gV = null === (SV = this.api.HtV(VV)) || void 0 === SV ? void 0 : SV.name;
        return void 0 !== gV && fV.has(gV) ? "preventAction" : void 0
      }
    }
    var cV = PV(42319);
    const bV = function(VV, XV, PV) {
      if ("smp2" === PV) return (0, cV.makeSmp2ClientGame)();
      if ("survivalFactory" !== PV && "survivalFactoryPersistent" !== PV) {
        return {}
      }
      const tV = new ZV;
      return {
        onCreate: VV => {
          tV.onCreate(VV)
        },
        onClose: () => {
          tV.onClose()
        },
        onReceivedMessageFromServer: (VV, XV) => {
          tV.onReceivedMessageFromServer(VV, XV)
        },
        rc: () => {
          tV.PU()
        },
        altVetoBlocks: gV,
        onPlayerAttemptAltAction: (VV, XV, PV, pV, fV, IV) => tV.onPlayerAttemptAltAction(VV, XV, PV, pV, fV, IV)
      }
    }
  },
  42327: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV,
      g: () => IV,
      i: () => SV
    });
    var tV = PV(42334),
      pV = PV(32);
    const fV = "smp2OnboardingView",
      IV = 5e3;
    class SV {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(VV) {
        let [XV, PV, pV] = VV;
        const fV = tV.f[XV];
        if (void 0 === fV) return;
        const {
          title: IV,
          steps: SV
        } = tV.b[fV];
        this.mZ({
          ...this.view,
          path: PV < SV.length ? {
            title: IV,
            steps: SV,
            step: PV,
            progress: pV
          } : null
        })
      }
      receiveReward(VV) {
        let [XV, PV] = VV;
        const pV = tV.i[XV];
        if (void 0 !== pV && !this.seenRewardIds.has(PV)) {
          var fV;
          if (this.seenRewardIds.add(PV), this.queued.push({
              ...pV,
              id: PV
            }), null === this.view.reward) this.mZ({
            ...this.view,
            reward: null !== (fV = this.queued.shift()) && void 0 !== fV ? fV : null
          });
          this.runTimers()
        }
      }
      setShowing(VV) {
        this.showing = VV, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var VV;
          this.rewardTimer = null, this.mZ({
            ...this.view,
            reward: null !== (VV = this.queued.shift()) && void 0 !== VV ? VV : null
          }), this.runTimers()
        }), IV)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      mZ(VV) {
        this.view = VV, pV.j.mZ(fV, VV)
      }
    }
  },
  42319: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      makeSmp2ClientGame: () => cV
    });
    var tV = PV(70);
    const pV = "smp2FirstSpawn",
      fV = "smp2Path",
      IV = "smp2Reward";
    var SV = PV(1968),
      gV = PV(4067),
      jV = PV(3750),
      ZV = PV(42327);

    function cV() {
      let VV = !1,
        XV = !1,
        cV = "loading",
        bV = !1;
      const kV = () => {
          !VV || XV || bV || "loading" === cV || (XV = !0, (0, SV.d)({
            id: "smp2.first_spawn",
            value: cV
          }))
        },
        LV = new ZV.i;
      let TV = null;
      return {
        onCreate: () => {
          PV.e(179).then((() => PV(55507))).then((VV => {
            let {
              Smp2OnboardingUi: XV
            } = VV;
            bV || (TV = (0, jV.U)((0, tV.createElement)(XV, {
              store: LV
            })), cV = "cards")
          })).catch((VV => {
            bV || (cV = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, gV.e)(VV) ? " (chunk load failed)" : ""), VV))
          })).finally(kV)
        },
        onClose: () => {
          var VV;
          "loading" === cV && (cV = "no_cards"), kV(), bV = !0, null === (VV = TV) || void 0 === VV || VV(), LV.dispose()
        },
        onReceivedMessageFromServer: (XV, PV) => {
          XV === pV ? (VV = !0, kV()) : XV === fV ? LV.receivePath(PV) : XV === IV && LV.receiveReward(PV)
        }
      }
    }
  },
  42334: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV,
      f: () => tV,
      i: () => SV,
      m: () => IV
    });
    const tV = ["starter_path", "portal_first"],
      pV = "Iron Pickaxe",
      fV = {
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

    function IV(VV) {
      return "logs" === VV.goal ? VV.amount : 1
    }
    const SV = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${pV} is waiting for you`,
      icon: pV
    }, {
      title: "Welcome back!",
      text: `Here's your ${pV}`,
      icon: pV
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    tV.flatMap((VV => [...fV[VV].steps.map((XV => `${VV}:${XV.key}`)), `${VV}:done`]))
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);