export const id = 15;
export const ids = [15, 16];
export const modules = {
  66618: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO
    });
    var TO = MO(46434);
    const SO = [0, 0, 0];
    class HO {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SO;
        this.pool = OO, this.origin = DO, this.count = 0, this.free = []
      }
      take() {
        var OO;
        const DO = null !== (OO = this.free.pop()) && void 0 !== OO ? OO : this.count++;
        return DO >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, DO + 1)), this.hide(DO), DO
      }
      release(OO) {
        this.hide(OO), this.free.push(OO)
      }
      write(OO, DO, MO, SO) {
        const {
          records: HO
        } = this.pool, {
          origin: IO
        } = this, uO = OO * TO.e;
        HO[uO] = DO - IO[0], HO[uO + 1] = MO - IO[1], HO[uO + 2] = SO - IO[2], HO[uO + TO.f] = 0, this.pool.markDirty(OO)
      }
      hide(OO) {
        this.pool.records[OO * TO.e + TO.f] = 1, this.pool.markDirty(OO)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class IO {
      constructor(OO, DO, MO) {
        this.api = OO, this.model = DO, this.initialCapacity = MO, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(OO) {
        let DO = this.kinds.get(OO);
        if (void 0 === DO) {
          const MO = this.api.createInstancePool({
            ...this.model,
            item: OO
          }, this.initialCapacity);
          null === MO || void 0 === MO || MO.setOrigin(this.origin[0], this.origin[1], this.origin[2]), DO = MO && new HO(MO, this.origin), this.kinds.set(OO, DO)
        }
        return DO
      }
      follow(OO) {
        const {
          origin: DO
        } = this;
        if (Math.abs(OO[0] - DO[0]) <= 512 && Math.abs(OO[1] - DO[1]) <= 512 && Math.abs(OO[2] - DO[2]) <= 512) return !1;
        DO[0] = Math.floor(OO[0]), DO[1] = Math.floor(OO[1]), DO[2] = Math.floor(OO[2]);
        for (const MO of this.kinds.values()) null === MO || void 0 === MO || MO.pool.setOrigin(DO[0], DO[1], DO[2]);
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
  66642: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => gO
    });
    const TO = "Pipe",
      SO = "Extractor Pipe",
      HO = (new Set([TO, SO]), new Set([TO, SO, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var IO = MO(66618);
    class uO {
      constructor(OO) {
        this.api = OO, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new IO.e(OO, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(OO) {
        if (OO.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${OO.id} with < 2 waypoints`);
        const DO = this.kinds.kindOf(OO.itemName);
        if (!DO) return void(this.unshown.has(OO.itemName) || (this.unshown.add(OO.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${OO.itemName}"`)));
        this.remove(OO.id);
        const MO = function(OO) {
          return (OO.waypoints.length - 1) / 2 * 1e3
        }(OO);
        if (Date.now() - OO.startTimeMs > MO + 2e3) return;
        const TO = DO.take();
        this.items.set(OO.id, {
          kind: DO,
          slot: TO,
          waypoints: OO.waypoints,
          startTimeMs: OO.startTimeMs,
          durationMs: MO
        })
      }
      onEnd(OO) {
        this.remove(OO.id)
      }
      Gw() {
        if (0 === this.items.size) return void this.kinds.commit();
        const OO = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [DO, MO] of this.items) OO - MO.startTimeMs > MO.durationMs + 2e3 ? this.remove(DO) : this.write(MO, OO);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(OO) {
        const DO = this.items.get(OO);
        DO && (DO.kind.release(DO.slot), this.items.delete(OO))
      }
      write(OO, DO) {
        const MO = OO.waypoints.length - 1;
        let TO = (DO - OO.startTimeMs) / OO.durationMs;
        TO < 0 ? TO = 0 : TO > 1 && (TO = 1);
        const SO = TO * MO;
        let HO = Math.floor(SO);
        HO >= MO && (HO = MO - 1);
        const IO = SO - HO,
          [uO, kO, aO] = OO.waypoints[HO],
          [QO, LO, gO] = OO.waypoints[HO + 1];
        OO.kind.write(OO.slot, uO + (QO - uO) * IO + .5, kO + (LO - kO) * IO + .5, aO + (gO - aO) * IO + .5)
      }
    }
    const kO = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      aO = new Set(kO);
    class QO {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(OO) {
        this.api = OO, this.pipeVisualizer = new uO(OO)
      }
      onClose() {
        var OO;
        null === (OO = this.pipeVisualizer) || void 0 === OO || OO.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(OO, DO) {
        const {
          pipeVisualizer: MO
        } = this;
        if (MO)
          if ("pipeItemSpawnBatch" === OO)
            for (const TO of DO.items) MO.onSpawn(TO);
          else if ("pipeItemEndBatch" === OO)
          for (const TO of DO.items) MO.onEnd(TO)
      }
      Gw() {
        var OO;
        null === (OO = this.pipeVisualizer) || void 0 === OO || OO.Gw()
      }
      onPlayerAttemptAltAction(OO, DO, MO, TO, SO, IO) {
        var uO;
        if (!aO.has(this.api.getMetaInfo(SO).rootName)) return;
        const kO = null === (uO = this.api.lN(OO)) || void 0 === uO ? void 0 : uO.name;
        return void 0 !== kO && HO.has(kO) ? "preventAction" : void 0
      }
    }
    var LO = MO(66647);
    const gO = function(OO, DO, MO) {
      if ("smp2" === MO) return (0, LO.makeSmp2ClientGame)();
      if ("survivalFactory" !== MO && "survivalFactoryPersistent" !== MO) {
        return {}
      }
      const TO = new QO;
      return {
        onCreate: OO => {
          TO.onCreate(OO)
        },
        onClose: () => {
          TO.onClose()
        },
        onReceivedMessageFromServer: (OO, DO) => {
          TO.onReceivedMessageFromServer(OO, DO)
        },
        fL: () => {
          TO.Gw()
        },
        altVetoBlocks: kO,
        onPlayerAttemptAltAction: (OO, DO, MO, SO, HO, IO) => TO.onPlayerAttemptAltAction(OO, DO, MO, SO, HO, IO)
      }
    }
  },
  66655: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO,
      f: () => IO,
      h: () => uO
    });
    var TO = MO(66659),
      SO = MO(18);
    const HO = "smp2OnboardingView",
      IO = 5e3;
    class uO {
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
        let [DO, MO, SO] = OO;
        const HO = TO.f[DO];
        if (void 0 === HO) return;
        const {
          title: IO,
          steps: uO
        } = TO.c[HO];
        this.kL({
          ...this.view,
          path: MO < uO.length ? {
            title: IO,
            steps: uO,
            step: MO,
            progress: SO
          } : null
        })
      }
      receiveReward(OO) {
        let [DO, MO] = OO;
        const SO = TO.h[DO];
        if (void 0 !== SO && !this.seenRewardIds.has(MO)) {
          var HO;
          if (this.seenRewardIds.add(MO), this.queued.push({
              ...SO,
              id: MO
            }), null === this.view.reward) this.kL({
            ...this.view,
            reward: null !== (HO = this.queued.shift()) && void 0 !== HO ? HO : null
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
          this.rewardTimer = null, this.kL({
            ...this.view,
            reward: null !== (OO = this.queued.shift()) && void 0 !== OO ? OO : null
          }), this.runTimers()
        }), IO)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      kL(OO) {
        this.view = OO, SO.k.kL(HO, OO)
      }
    }
  },
  66647: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      makeSmp2ClientGame: () => LO
    });
    var TO = MO(63);
    const SO = "smp2FirstSpawn",
      HO = "smp2Path",
      IO = "smp2Reward";
    var uO = MO(2218),
      kO = MO(4832),
      aO = MO(4260),
      QO = MO(66655);

    function LO() {
      let OO = !1,
        DO = !1,
        LO = "loading",
        gO = !1;
      const zO = () => {
          !OO || DO || gO || "loading" === LO || (DO = !0, (0, uO.e)({
            id: "smp2.first_spawn",
            value: LO
          }))
        },
        EO = new QO.h;
      let PO = null;
      return {
        onCreate: () => {
          MO.e(223).then((() => MO(68962))).then((OO => {
            let {
              Smp2OnboardingUi: DO
            } = OO;
            gO || (PO = (0, aO.P)((0, TO.createElement)(DO, {
              store: EO
            })), LO = "cards")
          })).catch((OO => {
            gO || (LO = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, kO.g)(OO) ? " (chunk load failed)" : ""), OO))
          })).finally(zO)
        },
        onClose: () => {
          var OO;
          "loading" === LO && (LO = "no_cards"), zO(), gO = !0, null === (OO = PO) || void 0 === OO || OO(), EO.dispose()
        },
        onReceivedMessageFromServer: (DO, MO) => {
          DO === SO ? (OO = !0, zO()) : DO === HO ? EO.receivePath(MO) : DO === IO && EO.receiveReward(MO)
        }
      }
    }
  },
  66659: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => HO,
      f: () => TO,
      h: () => uO,
      l: () => IO
    });
    const TO = ["starter_path", "portal_first"],
      SO = "Iron Pickaxe",
      HO = {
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

    function IO(OO) {
      return "logs" === OO.goal ? OO.amount : 1
    }
    const uO = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${SO} is waiting for you`,
      icon: SO
    }, {
      title: "Welcome back!",
      text: `Here's your ${SO}`,
      icon: SO
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    TO.flatMap((OO => [...HO[OO].steps.map((DO => `${OO}:${DO.key}`)), `${OO}:done`]))
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);