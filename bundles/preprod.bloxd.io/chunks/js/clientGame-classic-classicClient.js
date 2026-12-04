export const id = 14;
export const ids = [14, 15];
export const modules = {
  41784: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ys
    });
    var fs = xs(41790);
    const Bs = [0, 0, 0];
    class Gs {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bs;
        this.pool = ss, this.origin = ds, this.count = 0, this.free = []
      }
      take() {
        var ss;
        const ds = null !== (ss = this.free.pop()) && void 0 !== ss ? ss : this.count++;
        return ds >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, ds + 1)), this.hide(ds), ds
      }
      release(ss) {
        this.hide(ss), this.free.push(ss)
      }
      write(ss, ds, xs, Bs) {
        const {
          records: Gs
        } = this.pool, {
          origin: Ys
        } = this, Xs = ss * fs.c;
        Gs[Xs] = ds - Ys[0], Gs[Xs + 1] = xs - Ys[1], Gs[Xs + 2] = Bs - Ys[2], Gs[Xs + fs.g] = 0, this.pool.markDirty(ss)
      }
      hide(ss) {
        this.pool.records[ss * fs.c + fs.g] = 1, this.pool.markDirty(ss)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class Ys {
      constructor(ss, ds, xs) {
        this.api = ss, this.model = ds, this.initialCapacity = xs, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(ss) {
        let ds = this.kinds.get(ss);
        if (void 0 === ds) {
          const xs = this.api.createInstancePool({
            ...this.model,
            item: ss
          }, this.initialCapacity);
          null === xs || void 0 === xs || xs.setOrigin(this.origin[0], this.origin[1], this.origin[2]), ds = xs && new Gs(xs, this.origin), this.kinds.set(ss, ds)
        }
        return ds
      }
      follow(ss) {
        const {
          origin: ds
        } = this;
        if (Math.abs(ss[0] - ds[0]) <= 512 && Math.abs(ss[1] - ds[1]) <= 512 && Math.abs(ss[2] - ds[2]) <= 512) return !1;
        ds[0] = Math.floor(ss[0]), ds[1] = Math.floor(ss[1]), ds[2] = Math.floor(ss[2]);
        for (const xs of this.kinds.values()) null === xs || void 0 === xs || xs.pool.setOrigin(ds[0], ds[1], ds[2]);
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
  42709: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => Ks
    });
    const fs = "Pipe",
      Bs = "Extractor Pipe",
      Gs = (new Set([fs, Bs]), new Set([fs, Bs, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var Ys = xs(41784);
    class Xs {
      constructor(ss) {
        this.api = ss, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new Ys.c(ss, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(ss) {
        if (ss.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${ss.id} with < 2 waypoints`);
        const ds = this.kinds.kindOf(ss.itemName);
        if (!ds) return void(this.unshown.has(ss.itemName) || (this.unshown.add(ss.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${ss.itemName}"`)));
        this.remove(ss.id);
        const xs = function(ss) {
          return (ss.waypoints.length - 1) / 2 * 1e3
        }(ss);
        if (Date.now() - ss.startTimeMs > xs + 2e3) return;
        const fs = ds.take();
        this.items.set(ss.id, {
          kind: ds,
          slot: fs,
          waypoints: ss.waypoints,
          startTimeMs: ss.startTimeMs,
          durationMs: xs
        })
      }
      onEnd(ss) {
        this.remove(ss.id)
      }
      jR() {
        if (0 === this.items.size) return void this.kinds.commit();
        const ss = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [ds, xs] of this.items) ss - xs.startTimeMs > xs.durationMs + 2e3 ? this.remove(ds) : this.write(xs, ss);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(ss) {
        const ds = this.items.get(ss);
        ds && (ds.kind.release(ds.slot), this.items.delete(ss))
      }
      write(ss, ds) {
        const xs = ss.waypoints.length - 1;
        let fs = (ds - ss.startTimeMs) / ss.durationMs;
        fs < 0 ? fs = 0 : fs > 1 && (fs = 1);
        const Bs = fs * xs;
        let Gs = Math.floor(Bs);
        Gs >= xs && (Gs = xs - 1);
        const Ys = Bs - Gs,
          [Xs, rs, Es] = ss.waypoints[Gs],
          [qs, Ns, Ks] = ss.waypoints[Gs + 1];
        ss.kind.write(ss.slot, Xs + (qs - Xs) * Ys + .5, rs + (Ns - rs) * Ys + .5, Es + (Ks - Es) * Ys + .5)
      }
    }
    const rs = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      Es = new Set(rs);
    class qs {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(ss) {
        this.api = ss, this.pipeVisualizer = new Xs(ss)
      }
      onClose() {
        var ss;
        null === (ss = this.pipeVisualizer) || void 0 === ss || ss.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(ss, ds) {
        const {
          pipeVisualizer: xs
        } = this;
        if (xs)
          if ("pipeItemSpawnBatch" === ss)
            for (const fs of ds.items) xs.onSpawn(fs);
          else if ("pipeItemEndBatch" === ss)
          for (const fs of ds.items) xs.onEnd(fs)
      }
      jR() {
        var ss;
        null === (ss = this.pipeVisualizer) || void 0 === ss || ss.jR()
      }
      onPlayerAttemptAltAction(ss, ds, xs, fs, Bs, Ys) {
        var Xs;
        if (!Es.has(this.api.getMetaInfo(Bs).rootName)) return;
        const rs = null === (Xs = this.api.dBs(ss)) || void 0 === Xs ? void 0 : Xs.name;
        return void 0 !== rs && Gs.has(rs) ? "preventAction" : void 0
      }
    }
    var Ns = xs(42716);
    const Ks = function(ss, ds, xs) {
      if ("smp2" === xs) return (0, Ns.makeSmp2ClientGame)();
      if ("survivalFactory" !== xs && "survivalFactoryPersistent" !== xs) {
        return {}
      }
      const fs = new qs;
      return {
        onCreate: ss => {
          fs.onCreate(ss)
        },
        onClose: () => {
          fs.onClose()
        },
        onReceivedMessageFromServer: (ss, ds) => {
          fs.onReceivedMessageFromServer(ss, ds)
        },
        zE: () => {
          fs.jR()
        },
        altVetoBlocks: rs,
        onPlayerAttemptAltAction: (ss, ds, xs, Bs, Gs, Ys) => fs.onPlayerAttemptAltAction(ss, ds, xs, Bs, Gs, Ys)
      }
    }
  },
  42721: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs,
      d: () => Ys,
      g: () => Xs
    });
    var fs = xs(42723),
      Bs = xs(19);
    const Gs = "smp2OnboardingView",
      Ys = 5e3;
    class Xs {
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
        let [ds, xs, Bs] = ss;
        const Gs = fs.f[ds];
        if (void 0 === Gs) return;
        const {
          title: Ys,
          steps: Xs
        } = fs.b[Gs];
        this.EE({
          ...this.view,
          path: xs < Xs.length ? {
            title: Ys,
            steps: Xs,
            step: xs,
            progress: Bs
          } : null
        })
      }
      receiveReward(ss) {
        let [ds, xs] = ss;
        const Bs = fs.i[ds];
        if (void 0 !== Bs && !this.seenRewardIds.has(xs)) {
          var Gs;
          if (this.seenRewardIds.add(xs), this.queued.push({
              ...Bs,
              id: xs
            }), null === this.view.reward) this.EE({
            ...this.view,
            reward: null !== (Gs = this.queued.shift()) && void 0 !== Gs ? Gs : null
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
          this.rewardTimer = null, this.EE({
            ...this.view,
            reward: null !== (ss = this.queued.shift()) && void 0 !== ss ? ss : null
          }), this.runTimers()
        }), Ys)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      EE(ss) {
        this.view = ss, Bs.k.EE(Gs, ss)
      }
    }
  },
  42716: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      makeSmp2ClientGame: () => Ns
    });
    var fs = xs(66);
    const Bs = "smp2FirstSpawn",
      Gs = "smp2Path",
      Ys = "smp2Reward";
    var Xs = xs(2009),
      rs = xs(4154),
      Es = xs(3872),
      qs = xs(42721);

    function Ns() {
      let ss = !1,
        ds = !1,
        Ns = "loading",
        Ks = !1;
      const ws = () => {
          !ss || ds || Ks || "loading" === Ns || (ds = !0, (0, Xs.f)({
            id: "smp2.first_spawn",
            value: Ns
          }))
        },
        Ls = new qs.g;
      let Vs = null;
      return {
        onCreate: () => {
          xs.e(182).then((() => xs(56663))).then((ss => {
            let {
              Smp2OnboardingUi: ds
            } = ss;
            Ks || (Vs = (0, Es.P)((0, fs.createElement)(ds, {
              store: Ls
            })), Ns = "cards")
          })).catch((ss => {
            Ks || (Ns = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, rs.g)(ss) ? " (chunk load failed)" : ""), ss))
          })).finally(ws)
        },
        onClose: () => {
          var ss;
          "loading" === Ns && (Ns = "no_cards"), ws(), Ks = !0, null === (ss = Vs) || void 0 === ss || ss(), Ls.dispose()
        },
        onReceivedMessageFromServer: (ds, xs) => {
          ds === Bs ? (ss = !0, ws()) : ds === Gs ? Ls.receivePath(xs) : ds === Ys && Ls.receiveReward(xs)
        }
      }
    }
  },
  42723: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs,
      f: () => fs,
      i: () => Xs,
      j: () => Ys
    });
    const fs = ["starter_path", "portal_first"],
      Bs = "Iron Pickaxe",
      Gs = {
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

    function Ys(ss) {
      return "logs" === ss.goal ? ss.amount : 1
    }
    const Xs = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${Bs} is waiting for you`,
      icon: Bs
    }, {
      title: "Welcome back!",
      text: `Here's your ${Bs}`,
      icon: Bs
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    fs.flatMap((ss => [...Gs[ss].steps.map((ds => `${ss}:${ds.key}`)), `${ss}:done`]))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);