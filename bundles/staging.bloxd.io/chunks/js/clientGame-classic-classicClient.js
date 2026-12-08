export const id = 14;
export const ids = [14, 15];
export const modules = {
  42443: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP
    });
    var AP = RP(42446);
    const fP = [0, 0, 0];
    class sP {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fP;
        this.pool = PP, this.origin = JP, this.count = 0, this.free = []
      }
      take() {
        var PP;
        const JP = null !== (PP = this.free.pop()) && void 0 !== PP ? PP : this.count++;
        return JP >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, JP + 1)), this.hide(JP), JP
      }
      release(PP) {
        this.hide(PP), this.free.push(PP)
      }
      write(PP, JP, RP, fP) {
        const {
          records: sP
        } = this.pool, {
          origin: SP
        } = this, GP = PP * AP.c;
        sP[GP] = JP - SP[0], sP[GP + 1] = RP - SP[1], sP[GP + 2] = fP - SP[2], sP[GP + AP.f] = 0, this.pool.markDirty(PP)
      }
      hide(PP) {
        this.pool.records[PP * AP.c + AP.f] = 1, this.pool.markDirty(PP)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class SP {
      constructor(PP, JP, RP) {
        this.api = PP, this.model = JP, this.initialCapacity = RP, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(PP) {
        let JP = this.kinds.get(PP);
        if (void 0 === JP) {
          const RP = this.api.createInstancePool({
            ...this.model,
            item: PP
          }, this.initialCapacity);
          null === RP || void 0 === RP || RP.setOrigin(this.origin[0], this.origin[1], this.origin[2]), JP = RP && new sP(RP, this.origin), this.kinds.set(PP, JP)
        }
        return JP
      }
      follow(PP) {
        const {
          origin: JP
        } = this;
        if (Math.abs(PP[0] - JP[0]) <= 512 && Math.abs(PP[1] - JP[1]) <= 512 && Math.abs(PP[2] - JP[2]) <= 512) return !1;
        JP[0] = Math.floor(PP[0]), JP[1] = Math.floor(PP[1]), JP[2] = Math.floor(PP[2]);
        for (const RP of this.kinds.values()) null === RP || void 0 === RP || RP.pool.setOrigin(JP[0], JP[1], JP[2]);
        return !0
      }
      commit() {
        for (const PP of this.kinds.values()) null === PP || void 0 === PP || PP.commit()
      }
      dispose() {
        for (const PP of this.kinds.values()) null === PP || void 0 === PP || PP.dispose();
        this.kinds.clear()
      }
    }
  },
  43433: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => jP
    });
    const AP = "Pipe",
      fP = "Extractor Pipe",
      sP = (new Set([AP, fP]), new Set([AP, fP, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var SP = RP(42443);
    class GP {
      constructor(PP) {
        this.api = PP, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new SP.c(PP, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(PP) {
        if (PP.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${PP.id} with < 2 waypoints`);
        const JP = this.kinds.kindOf(PP.itemName);
        if (!JP) return void(this.unshown.has(PP.itemName) || (this.unshown.add(PP.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${PP.itemName}"`)));
        this.remove(PP.id);
        const RP = function(PP) {
          return (PP.waypoints.length - 1) / 2 * 1e3
        }(PP);
        if (Date.now() - PP.startTimeMs > RP + 2e3) return;
        const AP = JP.take();
        this.items.set(PP.id, {
          kind: JP,
          slot: AP,
          waypoints: PP.waypoints,
          startTimeMs: PP.startTimeMs,
          durationMs: RP
        })
      }
      onEnd(PP) {
        this.remove(PP.id)
      }
      nH() {
        if (0 === this.items.size) return void this.kinds.commit();
        const PP = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [JP, RP] of this.items) PP - RP.startTimeMs > RP.durationMs + 2e3 ? this.remove(JP) : this.write(RP, PP);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(PP) {
        const JP = this.items.get(PP);
        JP && (JP.kind.release(JP.slot), this.items.delete(PP))
      }
      write(PP, JP) {
        const RP = PP.waypoints.length - 1;
        let AP = (JP - PP.startTimeMs) / PP.durationMs;
        AP < 0 ? AP = 0 : AP > 1 && (AP = 1);
        const fP = AP * RP;
        let sP = Math.floor(fP);
        sP >= RP && (sP = RP - 1);
        const SP = fP - sP,
          [GP, lP, wP] = PP.waypoints[sP],
          [IP, gP, jP] = PP.waypoints[sP + 1];
        PP.kind.write(PP.slot, GP + (IP - GP) * SP + .5, lP + (gP - lP) * SP + .5, wP + (jP - wP) * SP + .5)
      }
    }
    const lP = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      wP = new Set(lP);
    class IP {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(PP) {
        this.api = PP, this.pipeVisualizer = new GP(PP)
      }
      onClose() {
        var PP;
        null === (PP = this.pipeVisualizer) || void 0 === PP || PP.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(PP, JP) {
        const {
          pipeVisualizer: RP
        } = this;
        if (RP)
          if ("pipeItemSpawnBatch" === PP)
            for (const AP of JP.items) RP.onSpawn(AP);
          else if ("pipeItemEndBatch" === PP)
          for (const AP of JP.items) RP.onEnd(AP)
      }
      nH() {
        var PP;
        null === (PP = this.pipeVisualizer) || void 0 === PP || PP.nH()
      }
      onPlayerAttemptAltAction(PP, JP, RP, AP, fP, SP) {
        var GP;
        if (!wP.has(this.api.getMetaInfo(fP).rootName)) return;
        const lP = null === (GP = this.api.hsP(PP)) || void 0 === GP ? void 0 : GP.name;
        return void 0 !== lP && sP.has(lP) ? "preventAction" : void 0
      }
    }
    var gP = RP(43437);
    const jP = function(PP, JP, RP) {
      if ("smp2" === RP) return (0, gP.makeSmp2ClientGame)();
      if ("survivalFactory" !== RP && "survivalFactoryPersistent" !== RP) {
        return {}
      }
      const AP = new IP;
      return {
        onCreate: PP => {
          AP.onCreate(PP)
        },
        onClose: () => {
          AP.onClose()
        },
        onReceivedMessageFromServer: (PP, JP) => {
          AP.onReceivedMessageFromServer(PP, JP)
        },
        cg: () => {
          AP.nH()
        },
        altVetoBlocks: lP,
        onPlayerAttemptAltAction: (PP, JP, RP, fP, sP, SP) => AP.onPlayerAttemptAltAction(PP, JP, RP, fP, sP, SP)
      }
    }
  },
  43442: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP,
      d: () => SP,
      e: () => GP
    });
    var AP = RP(43450),
      fP = RP(23);
    const sP = "smp2OnboardingView",
      SP = 5e3;
    class GP {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(PP) {
        let [JP, RP, fP] = PP;
        const sP = AP.d[JP];
        if (void 0 === sP) return;
        const {
          title: SP,
          steps: GP
        } = AP.b[sP];
        this.lg({
          ...this.view,
          path: RP < GP.length ? {
            title: SP,
            steps: GP,
            step: RP,
            progress: fP
          } : null
        })
      }
      receiveReward(PP) {
        let [JP, RP] = PP;
        const fP = AP.e[JP];
        if (void 0 !== fP && !this.seenRewardIds.has(RP)) {
          var sP;
          if (this.seenRewardIds.add(RP), this.queued.push({
              ...fP,
              id: RP
            }), null === this.view.reward) this.lg({
            ...this.view,
            reward: null !== (sP = this.queued.shift()) && void 0 !== sP ? sP : null
          });
          this.runTimers()
        }
      }
      setShowing(PP) {
        this.showing = PP, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var PP;
          this.rewardTimer = null, this.lg({
            ...this.view,
            reward: null !== (PP = this.queued.shift()) && void 0 !== PP ? PP : null
          }), this.runTimers()
        }), SP)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      lg(PP) {
        this.view = PP, fP.m.lg(sP, PP)
      }
    }
  },
  43437: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      makeSmp2ClientGame: () => gP
    });
    var AP = RP(71);
    const fP = "smp2FirstSpawn",
      sP = "smp2Path",
      SP = "smp2Reward";
    var GP = RP(2060),
      lP = RP(4409),
      wP = RP(3902),
      IP = RP(43442);

    function gP() {
      let PP = !1,
        JP = !1,
        gP = "loading",
        jP = !1;
      const vP = () => {
          !PP || JP || jP || "loading" === gP || (JP = !0, (0, GP.i)({
            id: "smp2.first_spawn",
            value: gP
          }))
        },
        yP = new IP.e;
      let zP = null;
      return {
        onCreate: () => {
          RP.e(187).then((() => RP(57798))).then((PP => {
            let {
              Smp2OnboardingUi: JP
            } = PP;
            jP || (zP = (0, wP.R)((0, AP.createElement)(JP, {
              store: yP
            })), gP = "cards")
          })).catch((PP => {
            jP || (gP = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, lP.h)(PP) ? " (chunk load failed)" : ""), PP))
          })).finally(vP)
        },
        onClose: () => {
          var PP;
          "loading" === gP && (gP = "no_cards"), vP(), jP = !0, null === (PP = zP) || void 0 === PP || PP(), yP.dispose()
        },
        onReceivedMessageFromServer: (JP, RP) => {
          JP === fP ? (PP = !0, vP()) : JP === sP ? yP.receivePath(RP) : JP === SP && yP.receiveReward(RP)
        }
      }
    }
  },
  43450: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP,
      d: () => AP,
      e: () => GP,
      h: () => SP
    });
    const AP = ["starter_path", "portal_first"],
      fP = "Iron Pickaxe",
      sP = {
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

    function SP(PP) {
      return "logs" === PP.goal ? PP.amount : 1
    }
    const GP = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${fP} is waiting for you`,
      icon: fP
    }, {
      title: "Welcome back!",
      text: `Here's your ${fP}`,
      icon: fP
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    AP.flatMap((PP => [...sP[PP].steps.map((JP => `${PP}:${JP.key}`)), `${PP}:done`]))
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);