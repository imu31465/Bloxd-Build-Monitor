export const id = 14;
export const ids = [14, 15];
export const modules = {
  41638: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps
    });
    var ks = ts(41647);
    const os = [0, 0, 0];
    class Es {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : os;
        this.pool = ss, this.origin = Cs, this.count = 0, this.free = []
      }
      take() {
        var ss;
        const Cs = null !== (ss = this.free.pop()) && void 0 !== ss ? ss : this.count++;
        return Cs >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, Cs + 1)), this.hide(Cs), Cs
      }
      release(ss) {
        this.hide(ss), this.free.push(ss)
      }
      write(ss, Cs, ts, os) {
        const {
          records: Es
        } = this.pool, {
          origin: Ps
        } = this, Os = ss * ks.b;
        Es[Os] = Cs - Ps[0], Es[Os + 1] = ts - Ps[1], Es[Os + 2] = os - Ps[2], Es[Os + ks.d] = 0, this.pool.markDirty(ss)
      }
      hide(ss) {
        this.pool.records[ss * ks.b + ks.d] = 1, this.pool.markDirty(ss)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class Ps {
      constructor(ss, Cs, ts) {
        this.api = ss, this.model = Cs, this.initialCapacity = ts, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(ss) {
        let Cs = this.kinds.get(ss);
        if (void 0 === Cs) {
          const ts = this.api.createInstancePool({
            ...this.model,
            item: ss
          }, this.initialCapacity);
          null === ts || void 0 === ts || ts.setOrigin(this.origin[0], this.origin[1], this.origin[2]), Cs = ts && new Es(ts, this.origin), this.kinds.set(ss, Cs)
        }
        return Cs
      }
      follow(ss) {
        const {
          origin: Cs
        } = this;
        if (Math.abs(ss[0] - Cs[0]) <= 512 && Math.abs(ss[1] - Cs[1]) <= 512 && Math.abs(ss[2] - Cs[2]) <= 512) return !1;
        Cs[0] = Math.floor(ss[0]), Cs[1] = Math.floor(ss[1]), Cs[2] = Math.floor(ss[2]);
        for (const ts of this.kinds.values()) null === ts || void 0 === ts || ts.pool.setOrigin(Cs[0], Cs[1], Cs[2]);
        return !0
      }
      commit() {
        for (const ss of this.kinds.values()) null === ss || void 0 === ss || ss.commit()
      }
      dispose() {
        for (const ss of this.kinds.values()) null === ss || void 0 === ss || ss.dispose();
        this.kinds.clear()
      }
    }
  },
  42546: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => Ds
    });
    const ks = "Pipe",
      os = "Extractor Pipe",
      Es = (new Set([ks, os]), new Set([ks, os, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var Ps = ts(41638);
    class Os {
      constructor(ss) {
        this.api = ss, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new Ps.d(ss, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(ss) {
        if (ss.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${ss.id} with < 2 waypoints`);
        const Cs = this.kinds.kindOf(ss.itemName);
        if (!Cs) return void(this.unshown.has(ss.itemName) || (this.unshown.add(ss.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${ss.itemName}"`)));
        this.remove(ss.id);
        const ts = function(ss) {
          return (ss.waypoints.length - 1) / 2 * 1e3
        }(ss);
        if (Date.now() - ss.startTimeMs > ts + 2e3) return;
        const ks = Cs.take();
        this.items.set(ss.id, {
          kind: Cs,
          slot: ks,
          waypoints: ss.waypoints,
          startTimeMs: ss.startTimeMs,
          durationMs: ts
        })
      }
      onEnd(ss) {
        this.remove(ss.id)
      }
      VV() {
        if (0 === this.items.size) return void this.kinds.commit();
        const ss = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [Cs, ts] of this.items) ss - ts.startTimeMs > ts.durationMs + 2e3 ? this.remove(Cs) : this.write(ts, ss);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(ss) {
        const Cs = this.items.get(ss);
        Cs && (Cs.kind.release(Cs.slot), this.items.delete(ss))
      }
      write(ss, Cs) {
        const ts = ss.waypoints.length - 1;
        let ks = (Cs - ss.startTimeMs) / ss.durationMs;
        ks < 0 ? ks = 0 : ks > 1 && (ks = 1);
        const os = ks * ts;
        let Es = Math.floor(os);
        Es >= ts && (Es = ts - 1);
        const Ps = os - Es,
          [Os, zs, hs] = ss.waypoints[Es],
          [ps, xs, Ds] = ss.waypoints[Es + 1];
        ss.kind.write(ss.slot, Os + (ps - Os) * Ps + .5, zs + (xs - zs) * Ps + .5, hs + (Ds - hs) * Ps + .5)
      }
    }
    const zs = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      hs = new Set(zs);
    class ps {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(ss) {
        this.api = ss, this.pipeVisualizer = new Os(ss)
      }
      onClose() {
        var ss;
        null === (ss = this.pipeVisualizer) || void 0 === ss || ss.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(ss, Cs) {
        const {
          pipeVisualizer: ts
        } = this;
        if (ts)
          if ("pipeItemSpawnBatch" === ss)
            for (const ks of Cs.items) ts.onSpawn(ks);
          else if ("pipeItemEndBatch" === ss)
          for (const ks of Cs.items) ts.onEnd(ks)
      }
      VV() {
        var ss;
        null === (ss = this.pipeVisualizer) || void 0 === ss || ss.VV()
      }
      onPlayerAttemptAltAction(ss, Cs, ts, ks, os, Ps) {
        var Os;
        if (!hs.has(this.api.getMetaInfo(os).rootName)) return;
        const zs = null === (Os = this.api.LEs(ss)) || void 0 === Os ? void 0 : Os.name;
        return void 0 !== zs && Es.has(zs) ? "preventAction" : void 0
      }
    }
    var xs = ts(42551);
    const Ds = function(ss, Cs, ts) {
      if ("smp2" === ts) return (0, xs.makeSmp2ClientGame)();
      if ("survivalFactory" !== ts && "survivalFactoryPersistent" !== ts) {
        return {}
      }
      const ks = new ps;
      return {
        onCreate: ss => {
          ks.onCreate(ss)
        },
        onClose: () => {
          ks.onClose()
        },
        onReceivedMessageFromServer: (ss, Cs) => {
          ks.onReceivedMessageFromServer(ss, Cs)
        },
        kD: () => {
          ks.VV()
        },
        altVetoBlocks: zs,
        onPlayerAttemptAltAction: (ss, Cs, ts, os, Es, Ps) => ks.onPlayerAttemptAltAction(ss, Cs, ts, os, Es, Ps)
      }
    }
  },
  42556: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es,
      d: () => Ps,
      e: () => Os
    });
    var ks = ts(42565),
      os = ts(14);
    const Es = "smp2OnboardingView",
      Ps = 5e3;
    class Os {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(ss) {
        let [Cs, ts, os] = ss;
        const Es = ks.e[Cs];
        if (void 0 === Es) return;
        const {
          title: Ps,
          steps: Os
        } = ks.d[Es];
        this.vx({
          ...this.view,
          path: ts < Os.length ? {
            title: Ps,
            steps: Os,
            step: ts,
            progress: os
          } : null
        })
      }
      receiveReward(ss) {
        let [Cs, ts] = ss;
        const os = ks.f[Cs];
        if (void 0 !== os && !this.seenRewardIds.has(ts)) {
          var Es;
          if (this.seenRewardIds.add(ts), this.queued.push({
              ...os,
              id: ts
            }), null === this.view.reward) this.vx({
            ...this.view,
            reward: null !== (Es = this.queued.shift()) && void 0 !== Es ? Es : null
          });
          this.runTimers()
        }
      }
      setShowing(ss) {
        this.showing = ss, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var ss;
          this.rewardTimer = null, this.vx({
            ...this.view,
            reward: null !== (ss = this.queued.shift()) && void 0 !== ss ? ss : null
          }), this.runTimers()
        }), Ps)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      vx(ss) {
        this.view = ss, os.j.vx(Es, ss)
      }
    }
  },
  42551: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      makeSmp2ClientGame: () => xs
    });
    var ks = ts(49);
    const os = "smp2FirstSpawn",
      Es = "smp2Path",
      Ps = "smp2Reward";
    var Os = ts(2009),
      zs = ts(4191),
      hs = ts(3865),
      ps = ts(42556);

    function xs() {
      let ss = !1,
        Cs = !1,
        xs = "loading",
        Ds = !1;
      const qs = () => {
          !ss || Cs || Ds || "loading" === xs || (Cs = !0, (0, Os.f)({
            id: "smp2.first_spawn",
            value: xs
          }))
        },
        fs = new ps.e;
      let Hs = null;
      return {
        onCreate: () => {
          ts.e(182).then((() => ts(56640))).then((ss => {
            let {
              Smp2OnboardingUi: Cs
            } = ss;
            Ds || (Hs = (0, hs.S)((0, ks.createElement)(Cs, {
              store: fs
            })), xs = "cards")
          })).catch((ss => {
            Ds || (xs = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, zs.f)(ss) ? " (chunk load failed)" : ""), ss))
          })).finally(qs)
        },
        onClose: () => {
          var ss;
          "loading" === xs && (xs = "no_cards"), qs(), Ds = !0, null === (ss = Hs) || void 0 === ss || ss(), fs.dispose()
        },
        onReceivedMessageFromServer: (Cs, ts) => {
          Cs === os ? (ss = !0, qs()) : Cs === Es ? fs.receivePath(ts) : Cs === Ps && fs.receiveReward(ts)
        }
      }
    }
  },
  42565: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es,
      e: () => ks,
      f: () => Os,
      h: () => Ps
    });
    const ks = ["starter_path", "portal_first"],
      os = "Iron Pickaxe",
      Es = {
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

    function Ps(ss) {
      return "logs" === ss.goal ? ss.amount : 1
    }
    const Os = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${os} is waiting for you`,
      icon: os
    }, {
      title: "Welcome back!",
      text: `Here's your ${os}`,
      icon: os
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    ks.flatMap((ss => [...Es[ss].steps.map((Cs => `${ss}:${Cs.key}`)), `${ss}:done`]))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);