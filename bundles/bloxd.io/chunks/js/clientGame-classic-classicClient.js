export const id = 15;
export const ids = [15, 16];
export const modules = {
  65326: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => nO
    });
    var kO = EO(45168);
    const LO = [0, 0, 0];
    class zO {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LO;
        this.pool = OO, this.origin = yO, this.count = 0, this.free = []
      }
      take() {
        var OO;
        const yO = null !== (OO = this.free.pop()) && void 0 !== OO ? OO : this.count++;
        return yO >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, yO + 1)), this.hide(yO), yO
      }
      release(OO) {
        this.hide(OO), this.free.push(OO)
      }
      write(OO, yO, EO, LO) {
        const {
          records: zO
        } = this.pool, {
          origin: nO
        } = this, dO = OO * kO.b;
        zO[dO] = yO - nO[0], zO[dO + 1] = EO - nO[1], zO[dO + 2] = LO - nO[2], zO[dO + kO.e] = 0, this.pool.markDirty(OO)
      }
      hide(OO) {
        this.pool.records[OO * kO.b + kO.e] = 1, this.pool.markDirty(OO)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class nO {
      constructor(OO, yO, EO) {
        this.api = OO, this.model = yO, this.initialCapacity = EO, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(OO) {
        let yO = this.kinds.get(OO);
        if (void 0 === yO) {
          const EO = this.api.createInstancePool({
            ...this.model,
            item: OO
          }, this.initialCapacity);
          null === EO || void 0 === EO || EO.setOrigin(this.origin[0], this.origin[1], this.origin[2]), yO = EO && new zO(EO, this.origin), this.kinds.set(OO, yO)
        }
        return yO
      }
      follow(OO) {
        const {
          origin: yO
        } = this;
        if (Math.abs(OO[0] - yO[0]) <= 512 && Math.abs(OO[1] - yO[1]) <= 512 && Math.abs(OO[2] - yO[2]) <= 512) return !1;
        yO[0] = Math.floor(OO[0]), yO[1] = Math.floor(OO[1]), yO[2] = Math.floor(OO[2]);
        for (const EO of this.kinds.values()) null === EO || void 0 === EO || EO.pool.setOrigin(yO[0], yO[1], yO[2]);
        return !0
      }
      commit() {
        for (const OO of this.kinds.values()) null === OO || void 0 === OO || OO.commit()
      }
      dispose() {
        for (const OO of this.kinds.values()) null === OO || void 0 === OO || OO.dispose();
        this.kinds.clear()
      }
    }
  },
  65343: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => VO
    });
    const kO = "Pipe",
      LO = "Extractor Pipe",
      zO = (new Set([kO, LO]), new Set([kO, LO, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var nO = EO(65326);
    class dO {
      constructor(OO) {
        this.api = OO, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new nO.b(OO, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(OO) {
        if (OO.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${OO.id} with < 2 waypoints`);
        const yO = this.kinds.kindOf(OO.itemName);
        if (!yO) return void(this.unshown.has(OO.itemName) || (this.unshown.add(OO.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${OO.itemName}"`)));
        this.remove(OO.id);
        const EO = function(OO) {
          return (OO.waypoints.length - 1) / 2 * 1e3
        }(OO);
        if (Date.now() - OO.startTimeMs > EO + 2e3) return;
        const kO = yO.take();
        this.items.set(OO.id, {
          kind: yO,
          slot: kO,
          waypoints: OO.waypoints,
          startTimeMs: OO.startTimeMs,
          durationMs: EO
        })
      }
      onEnd(OO) {
        this.remove(OO.id)
      }
      pR() {
        if (0 === this.items.size) return void this.kinds.commit();
        const OO = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [yO, EO] of this.items) OO - EO.startTimeMs > EO.durationMs + 2e3 ? this.remove(yO) : this.write(EO, OO);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(OO) {
        const yO = this.items.get(OO);
        yO && (yO.kind.release(yO.slot), this.items.delete(OO))
      }
      write(OO, yO) {
        const EO = OO.waypoints.length - 1;
        let kO = (yO - OO.startTimeMs) / OO.durationMs;
        kO < 0 ? kO = 0 : kO > 1 && (kO = 1);
        const LO = kO * EO;
        let zO = Math.floor(LO);
        zO >= EO && (zO = EO - 1);
        const nO = LO - zO,
          [dO, BO, HO] = OO.waypoints[zO],
          [QO, hO, VO] = OO.waypoints[zO + 1];
        OO.kind.write(OO.slot, dO + (QO - dO) * nO + .5, BO + (hO - BO) * nO + .5, HO + (VO - HO) * nO + .5)
      }
    }
    const BO = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      HO = new Set(BO);
    class QO {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(OO) {
        this.api = OO, this.pipeVisualizer = new dO(OO)
      }
      onClose() {
        var OO;
        null === (OO = this.pipeVisualizer) || void 0 === OO || OO.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(OO, yO) {
        const {
          pipeVisualizer: EO
        } = this;
        if (EO)
          if ("pipeItemSpawnBatch" === OO)
            for (const kO of yO.items) EO.onSpawn(kO);
          else if ("pipeItemEndBatch" === OO)
          for (const kO of yO.items) EO.onEnd(kO)
      }
      pR() {
        var OO;
        null === (OO = this.pipeVisualizer) || void 0 === OO || OO.pR()
      }
      onPlayerAttemptAltAction(OO, yO, EO, kO, LO, nO) {
        var dO;
        if (!HO.has(this.api.getMetaInfo(LO).rootName)) return;
        const BO = null === (dO = this.api.fY(OO)) || void 0 === dO ? void 0 : dO.name;
        return void 0 !== BO && zO.has(BO) ? "preventAction" : void 0
      }
    }
    var hO = EO(65348);
    const VO = function(OO, yO, EO) {
      if ("smp2" === EO) return (0, hO.makeSmp2ClientGame)();
      if ("survivalFactory" !== EO && "survivalFactoryPersistent" !== EO) {
        return {}
      }
      const kO = new QO;
      return {
        onCreate: OO => {
          kO.onCreate(OO)
        },
        onClose: () => {
          kO.onClose()
        },
        onReceivedMessageFromServer: (OO, yO) => {
          kO.onReceivedMessageFromServer(OO, yO)
        },
        xh: () => {
          kO.pR()
        },
        altVetoBlocks: BO,
        onPlayerAttemptAltAction: (OO, yO, EO, LO, zO, nO) => kO.onPlayerAttemptAltAction(OO, yO, EO, LO, zO, nO)
      }
    }
  },
  65355: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => zO,
      c: () => nO,
      e: () => dO
    });
    var kO = EO(65358),
      LO = EO(24);
    const zO = "smp2OnboardingView",
      nO = 5e3;
    class dO {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(OO) {
        let [yO, EO, LO] = OO;
        const zO = kO.g[yO];
        if (void 0 === zO) return;
        const {
          title: nO,
          steps: dO
        } = kO.c[zO];
        this.Bh({
          ...this.view,
          path: EO < dO.length ? {
            title: nO,
            steps: dO,
            step: EO,
            progress: LO
          } : null
        })
      }
      receiveReward(OO) {
        let [yO, EO] = OO;
        const LO = kO.h[yO];
        if (void 0 !== LO && !this.seenRewardIds.has(EO)) {
          var zO;
          if (this.seenRewardIds.add(EO), this.queued.push({
              ...LO,
              id: EO
            }), null === this.view.reward) this.Bh({
            ...this.view,
            reward: null !== (zO = this.queued.shift()) && void 0 !== zO ? zO : null
          });
          this.runTimers()
        }
      }
      setShowing(OO) {
        this.showing = OO, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var OO;
          this.rewardTimer = null, this.Bh({
            ...this.view,
            reward: null !== (OO = this.queued.shift()) && void 0 !== OO ? OO : null
          }), this.runTimers()
        }), nO)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Bh(OO) {
        this.view = OO, LO.l.Bh(zO, OO)
      }
    }
  },
  65348: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      makeSmp2ClientGame: () => hO
    });
    var kO = EO(58);
    const LO = "smp2FirstSpawn",
      zO = "smp2Path",
      nO = "smp2Reward";
    var dO = EO(2061),
      BO = EO(4618),
      HO = EO(4114),
      QO = EO(65355);

    function hO() {
      let OO = !1,
        yO = !1,
        hO = "loading",
        VO = !1;
      const tO = () => {
          !OO || yO || VO || "loading" === hO || (yO = !0, (0, dO.g)({
            id: "smp2.first_spawn",
            value: hO
          }))
        },
        gO = new QO.e;
      let wO = null;
      return {
        onCreate: () => {
          EO.e(204).then((() => EO(67689))).then((OO => {
            let {
              Smp2OnboardingUi: yO
            } = OO;
            VO || (wO = (0, HO.S)((0, kO.createElement)(yO, {
              store: gO
            })), hO = "cards")
          })).catch((OO => {
            VO || (hO = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, BO.g)(OO) ? " (chunk load failed)" : ""), OO))
          })).finally(tO)
        },
        onClose: () => {
          var OO;
          "loading" === hO && (hO = "no_cards"), tO(), VO = !0, null === (OO = wO) || void 0 === OO || OO(), gO.dispose()
        },
        onReceivedMessageFromServer: (yO, EO) => {
          yO === LO ? (OO = !0, tO()) : yO === zO ? gO.receivePath(EO) : yO === nO && gO.receiveReward(EO)
        }
      }
    }
  },
  65358: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO,
      g: () => kO,
      h: () => dO,
      k: () => nO
    });
    const kO = ["starter_path", "portal_first"],
      LO = "Iron Pickaxe",
      zO = {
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

    function nO(OO) {
      return "logs" === OO.goal ? OO.amount : 1
    }
    const dO = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${LO} is waiting for you`,
      icon: LO
    }, {
      title: "Welcome back!",
      text: `Here's your ${LO}`,
      icon: LO
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    kO.flatMap((OO => [...zO[OO].steps.map((yO => `${OO}:${yO.key}`)), `${OO}:done`]))
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);