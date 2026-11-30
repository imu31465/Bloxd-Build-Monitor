export const id = 12;
export const ids = [12, 13];
export const modules = {
  40522: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ks
    });
    var Ts = fs(40526);
    const ws = [0, 0, 0];
    class Ds {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ws;
        this.pool = ss, this.origin = Qs, this.count = 0, this.free = []
      }
      take() {
        var ss;
        const Qs = null !== (ss = this.free.pop()) && void 0 !== ss ? ss : this.count++;
        return Qs >= this.pool.gH && this.pool.grow(Math.max(2 * this.pool.gH, Qs + 1)), this.hide(Qs), Qs
      }
      release(ss) {
        this.hide(ss), this.free.push(ss)
      }
      write(ss, Qs, fs, ws) {
        const {
          records: Ds
        } = this.pool, {
          origin: Ks
        } = this, ls = ss * Ts.c;
        Ds[ls] = Qs - Ks[0], Ds[ls + 1] = fs - Ks[1], Ds[ls + 2] = ws - Ks[2], Ds[ls + Ts.d] = 0, this.pool.markDirty(ss)
      }
      hide(ss) {
        this.pool.records[ss * Ts.c + Ts.d] = 1, this.pool.markDirty(ss)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class Ks {
      constructor(ss, Qs, fs) {
        this.api = ss, this.model = Qs, this.initialCapacity = fs, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(ss) {
        let Qs = this.kinds.get(ss);
        if (void 0 === Qs) {
          const fs = this.api.createInstancePool({
            ...this.model,
            item: ss
          }, this.initialCapacity);
          null === fs || void 0 === fs || fs.setOrigin(this.origin[0], this.origin[1], this.origin[2]), Qs = fs && new Ds(fs, this.origin), this.kinds.set(ss, Qs)
        }
        return Qs
      }
      follow(ss) {
        const {
          origin: Qs
        } = this;
        if (Math.abs(ss[0] - Qs[0]) <= 512 && Math.abs(ss[1] - Qs[1]) <= 512 && Math.abs(ss[2] - Qs[2]) <= 512) return !1;
        Qs[0] = Math.floor(ss[0]), Qs[1] = Math.floor(ss[1]), Qs[2] = Math.floor(ss[2]);
        for (const fs of this.kinds.values()) null === fs || void 0 === fs || fs.pool.setOrigin(Qs[0], Qs[1], Qs[2]);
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
  41348: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => as
    });
    const Ts = "Pipe",
      ws = "Extractor Pipe",
      Ds = (new Set([Ts, ws]), new Set([Ts, ws, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var Ks = fs(40522);
    class ls {
      constructor(ss) {
        this.api = ss, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new Ks.e(ss, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(ss) {
        if (ss.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${ss.id} with < 2 waypoints`);
        const Qs = this.kinds.kindOf(ss.itemName);
        if (!Qs) return void(this.unshown.has(ss.itemName) || (this.unshown.add(ss.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${ss.itemName}"`)));
        this.remove(ss.id);
        const fs = function(ss) {
          return (ss.waypoints.length - 1) / 2 * 1e3
        }(ss);
        if (Date.now() - ss.startTimeMs > fs + 2e3) return;
        const Ts = Qs.take();
        this.items.set(ss.id, {
          kind: Qs,
          slot: Ts,
          waypoints: ss.waypoints,
          startTimeMs: ss.startTimeMs,
          durationMs: fs
        })
      }
      onEnd(ss) {
        this.remove(ss.id)
      }
      iN() {
        if (0 === this.items.size) return void this.kinds.commit();
        const ss = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [Qs, fs] of this.items) ss - fs.startTimeMs > fs.durationMs + 2e3 ? this.remove(Qs) : this.write(fs, ss);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(ss) {
        const Qs = this.items.get(ss);
        Qs && (Qs.kind.release(Qs.slot), this.items.delete(ss))
      }
      write(ss, Qs) {
        const fs = ss.waypoints.length - 1;
        let Ts = (Qs - ss.startTimeMs) / ss.durationMs;
        Ts < 0 ? Ts = 0 : Ts > 1 && (Ts = 1);
        const ws = Ts * fs;
        let Ds = Math.floor(ws);
        Ds >= fs && (Ds = fs - 1);
        const Ks = ws - Ds,
          [ls, Fs, vs] = ss.waypoints[Ds],
          [Us, Hs, as] = ss.waypoints[Ds + 1];
        ss.kind.write(ss.slot, ls + (Us - ls) * Ks + .5, Fs + (Hs - Fs) * Ks + .5, vs + (as - vs) * Ks + .5)
      }
    }
    const Fs = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      vs = new Set(Fs);
    class Us {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(ss) {
        this.api = ss, this.pipeVisualizer = new ls(ss)
      }
      onClose() {
        var ss;
        null === (ss = this.pipeVisualizer) || void 0 === ss || ss.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(ss, Qs) {
        const {
          pipeVisualizer: fs
        } = this;
        if (fs)
          if ("pipeItemSpawnBatch" === ss)
            for (const Ts of Qs.items) fs.onSpawn(Ts);
          else if ("pipeItemEndBatch" === ss)
          for (const Ts of Qs.items) fs.onEnd(Ts)
      }
      iN() {
        var ss;
        null === (ss = this.pipeVisualizer) || void 0 === ss || ss.iN()
      }
      onPlayerAttemptAltAction(ss, Qs, fs, Ts, ws, Ks) {
        var ls;
        if (!vs.has(this.api.getMetaInfo(ws).rootName)) return;
        const Fs = null === (ls = this.api.WTs(ss)) || void 0 === ls ? void 0 : ls.name;
        return void 0 !== Fs && Ds.has(Fs) ? "preventAction" : void 0
      }
    }
    var Hs = fs(41356);
    const as = function(ss, Qs, fs) {
      if ("smp2" === fs) return (0, Hs.makeSmp2ClientGame)();
      if ("survivalFactory" !== fs && "survivalFactoryPersistent" !== fs) {
        return {}
      }
      const Ts = new Us;
      return {
        onCreate: ss => {
          Ts.onCreate(ss)
        },
        onClose: () => {
          Ts.onClose()
        },
        onReceivedMessageFromServer: (ss, Qs) => {
          Ts.onReceivedMessageFromServer(ss, Qs)
        },
        kH: () => {
          Ts.iN()
        },
        altVetoBlocks: Fs,
        onPlayerAttemptAltAction: (ss, Qs, fs, ws, Ds, Ks) => Ts.onPlayerAttemptAltAction(ss, Qs, fs, ws, Ds, Ks)
      }
    }
  },
  41358: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds,
      f: () => Ks,
      g: () => ls
    });
    var Ts = fs(41367),
      ws = fs(28);
    const Ds = "smp2OnboardingView",
      Ks = 5e3;
    class ls {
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
        let [Qs, fs, ws] = ss;
        const Ds = Ts.e[Qs];
        if (void 0 === Ds) return;
        const {
          title: Ks,
          steps: ls
        } = Ts.c[Ds];
        this.oU({
          ...this.view,
          path: fs < ls.length ? {
            title: Ks,
            steps: ls,
            step: fs,
            progress: ws
          } : null
        })
      }
      receiveReward(ss) {
        let [Qs, fs] = ss;
        const ws = Ts.g[Qs];
        if (void 0 !== ws && !this.seenRewardIds.has(fs)) {
          var Ds;
          if (this.seenRewardIds.add(fs), this.queued.push({
              ...ws,
              id: fs
            }), null === this.view.reward) this.oU({
            ...this.view,
            reward: null !== (Ds = this.queued.shift()) && void 0 !== Ds ? Ds : null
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
          this.rewardTimer = null, this.oU({
            ...this.view,
            reward: null !== (ss = this.queued.shift()) && void 0 !== ss ? ss : null
          }), this.runTimers()
        }), Ks)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      oU(ss) {
        this.view = ss, ws.k.oU(Ds, ss)
      }
    }
  },
  41356: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      makeSmp2ClientGame: () => Hs
    });
    var Ts = fs(53);
    const ws = "smp2FirstSpawn",
      Ds = "smp2Path",
      Ks = "smp2Reward";
    var ls = fs(1820),
      Fs = fs(3847),
      vs = fs(3551),
      Us = fs(41358);

    function Hs() {
      let ss = !1,
        Qs = !1,
        Hs = "loading",
        as = !1;
      const Bs = () => {
          !ss || Qs || as || "loading" === Hs || (Qs = !0, (0, ls.d)({
            id: "smp2.first_spawn",
            value: Hs
          }))
        },
        Os = new Us.g;
      let As = null;
      return {
        onCreate: () => {
          fs.e(178).then((() => fs(54606))).then((ss => {
            let {
              Smp2OnboardingUi: Qs
            } = ss;
            as || (As = (0, vs.L)((0, Ts.createElement)(Qs, {
              store: Os
            })), Hs = "cards")
          })).catch((ss => {
            as || (Hs = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Fs.i)(ss) ? " (chunk load failed)" : ""), ss))
          })).finally(Bs)
        },
        onClose: () => {
          var ss;
          "loading" === Hs && (Hs = "no_cards"), Bs(), as = !0, null === (ss = As) || void 0 === ss || ss(), Os.dispose()
        },
        onReceivedMessageFromServer: (Qs, fs) => {
          Qs === ws ? (ss = !0, Bs()) : Qs === Ds ? Os.receivePath(fs) : Qs === Ks && Os.receiveReward(fs)
        }
      }
    }
  },
  41367: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ds,
      e: () => Ts,
      g: () => ls,
      k: () => Ks
    });
    const Ts = ["starter_path", "portal_first"],
      ws = "Iron Pickaxe",
      Ds = {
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

    function Ks(ss) {
      return "logs" === ss.goal ? ss.amount : 1
    }
    const ls = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${ws} is waiting for you`,
      icon: ws
    }, {
      title: "Welcome back!",
      text: `Here's your ${ws}`,
      icon: ws
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    Ts.flatMap((ss => [...Ds[ss].steps.map((Qs => `${ss}:${Qs.key}`)), `${ss}:done`]))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);