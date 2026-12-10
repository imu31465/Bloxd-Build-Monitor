export const id = 14;
export const ids = [14, 15];
export const modules = {
  42490: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es
    });
    var us = Gs(42493);
    const ns = [0, 0, 0];
    class cs {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ns;
        this.pool = ss, this.origin = ws, this.count = 0, this.free = []
      }
      take() {
        var ss;
        const ws = null !== (ss = this.free.pop()) && void 0 !== ss ? ss : this.count++;
        return ws >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, ws + 1)), this.hide(ws), ws
      }
      release(ss) {
        this.hide(ss), this.free.push(ss)
      }
      write(ss, ws, Gs, ns) {
        const {
          records: cs
        } = this.pool, {
          origin: Es
        } = this, Ks = ss * us.e;
        cs[Ks] = ws - Es[0], cs[Ks + 1] = Gs - Es[1], cs[Ks + 2] = ns - Es[2], cs[Ks + us.g] = 0, this.pool.markDirty(ss)
      }
      hide(ss) {
        this.pool.records[ss * us.e + us.g] = 1, this.pool.markDirty(ss)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class Es {
      constructor(ss, ws, Gs) {
        this.api = ss, this.model = ws, this.initialCapacity = Gs, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(ss) {
        let ws = this.kinds.get(ss);
        if (void 0 === ws) {
          const Gs = this.api.createInstancePool({
            ...this.model,
            item: ss
          }, this.initialCapacity);
          null === Gs || void 0 === Gs || Gs.setOrigin(this.origin[0], this.origin[1], this.origin[2]), ws = Gs && new cs(Gs, this.origin), this.kinds.set(ss, ws)
        }
        return ws
      }
      follow(ss) {
        const {
          origin: ws
        } = this;
        if (Math.abs(ss[0] - ws[0]) <= 512 && Math.abs(ss[1] - ws[1]) <= 512 && Math.abs(ss[2] - ws[2]) <= 512) return !1;
        ws[0] = Math.floor(ss[0]), ws[1] = Math.floor(ss[1]), ws[2] = Math.floor(ss[2]);
        for (const Gs of this.kinds.values()) null === Gs || void 0 === Gs || Gs.pool.setOrigin(ws[0], ws[1], ws[2]);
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
  43416: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => Ps
    });
    const us = "Pipe",
      ns = "Extractor Pipe",
      cs = (new Set([us, ns]), new Set([us, ns, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var Es = Gs(42490);
    class Ks {
      constructor(ss) {
        this.api = ss, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new Es.e(ss, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(ss) {
        if (ss.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${ss.id} with < 2 waypoints`);
        const ws = this.kinds.kindOf(ss.itemName);
        if (!ws) return void(this.unshown.has(ss.itemName) || (this.unshown.add(ss.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${ss.itemName}"`)));
        this.remove(ss.id);
        const Gs = function(ss) {
          return (ss.waypoints.length - 1) / 2 * 1e3
        }(ss);
        if (Date.now() - ss.startTimeMs > Gs + 2e3) return;
        const us = ws.take();
        this.items.set(ss.id, {
          kind: ws,
          slot: us,
          waypoints: ss.waypoints,
          startTimeMs: ss.startTimeMs,
          durationMs: Gs
        })
      }
      onEnd(ss) {
        this.remove(ss.id)
      }
      mC() {
        if (0 === this.items.size) return void this.kinds.commit();
        const ss = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [ws, Gs] of this.items) ss - Gs.startTimeMs > Gs.durationMs + 2e3 ? this.remove(ws) : this.write(Gs, ss);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(ss) {
        const ws = this.items.get(ss);
        ws && (ws.kind.release(ws.slot), this.items.delete(ss))
      }
      write(ss, ws) {
        const Gs = ss.waypoints.length - 1;
        let us = (ws - ss.startTimeMs) / ss.durationMs;
        us < 0 ? us = 0 : us > 1 && (us = 1);
        const ns = us * Gs;
        let cs = Math.floor(ns);
        cs >= Gs && (cs = Gs - 1);
        const Es = ns - cs,
          [Ks, bs, os] = ss.waypoints[cs],
          [Zs, Us, Ps] = ss.waypoints[cs + 1];
        ss.kind.write(ss.slot, Ks + (Zs - Ks) * Es + .5, bs + (Us - bs) * Es + .5, os + (Ps - os) * Es + .5)
      }
    }
    const bs = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      os = new Set(bs);
    class Zs {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(ss) {
        this.api = ss, this.pipeVisualizer = new Ks(ss)
      }
      onClose() {
        var ss;
        null === (ss = this.pipeVisualizer) || void 0 === ss || ss.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(ss, ws) {
        const {
          pipeVisualizer: Gs
        } = this;
        if (Gs)
          if ("pipeItemSpawnBatch" === ss)
            for (const us of ws.items) Gs.onSpawn(us);
          else if ("pipeItemEndBatch" === ss)
          for (const us of ws.items) Gs.onEnd(us)
      }
      mC() {
        var ss;
        null === (ss = this.pipeVisualizer) || void 0 === ss || ss.mC()
      }
      onPlayerAttemptAltAction(ss, ws, Gs, us, ns, Es) {
        var Ks;
        if (!os.has(this.api.getMetaInfo(ns).rootName)) return;
        const bs = null === (Ks = this.api.Lcs(ss)) || void 0 === Ks ? void 0 : Ks.name;
        return void 0 !== bs && cs.has(bs) ? "preventAction" : void 0
      }
    }
    var Us = Gs(43425);
    const Ps = function(ss, ws, Gs) {
      if ("smp2" === Gs) return (0, Us.makeSmp2ClientGame)();
      if ("survivalFactory" !== Gs && "survivalFactoryPersistent" !== Gs) {
        return {}
      }
      const us = new Zs;
      return {
        onCreate: ss => {
          us.onCreate(ss)
        },
        onClose: () => {
          us.onClose()
        },
        onReceivedMessageFromServer: (ss, ws) => {
          us.onReceivedMessageFromServer(ss, ws)
        },
        vo: () => {
          us.mC()
        },
        altVetoBlocks: bs,
        onPlayerAttemptAltAction: (ss, ws, Gs, ns, cs, Es) => us.onPlayerAttemptAltAction(ss, ws, Gs, ns, cs, Es)
      }
    }
  },
  43432: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs,
      d: () => Es,
      h: () => Ks
    });
    var us = Gs(43434),
      ns = Gs(25);
    const cs = "smp2OnboardingView",
      Es = 5e3;
    class Ks {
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
        let [ws, Gs, ns] = ss;
        const cs = us.i[ws];
        if (void 0 === cs) return;
        const {
          title: Es,
          steps: Ks
        } = us.e[cs];
        this.bo({
          ...this.view,
          path: Gs < Ks.length ? {
            title: Es,
            steps: Ks,
            step: Gs,
            progress: ns
          } : null
        })
      }
      receiveReward(ss) {
        let [ws, Gs] = ss;
        const ns = us.k[ws];
        if (void 0 !== ns && !this.seenRewardIds.has(Gs)) {
          var cs;
          if (this.seenRewardIds.add(Gs), this.queued.push({
              ...ns,
              id: Gs
            }), null === this.view.reward) this.bo({
            ...this.view,
            reward: null !== (cs = this.queued.shift()) && void 0 !== cs ? cs : null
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
          this.rewardTimer = null, this.bo({
            ...this.view,
            reward: null !== (ss = this.queued.shift()) && void 0 !== ss ? ss : null
          }), this.runTimers()
        }), Es)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      bo(ss) {
        this.view = ss, ns.j.bo(cs, ss)
      }
    }
  },
  43425: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      makeSmp2ClientGame: () => Us
    });
    var us = Gs(67);
    const ns = "smp2FirstSpawn",
      cs = "smp2Path",
      Es = "smp2Reward";
    var Ks = Gs(2010),
      bs = Gs(4428),
      os = Gs(3925),
      Zs = Gs(43432);

    function Us() {
      let ss = !1,
        ws = !1,
        Us = "loading",
        Ps = !1;
      const xs = () => {
          !ss || ws || Ps || "loading" === Us || (ws = !0, (0, Ks.d)({
            id: "smp2.first_spawn",
            value: Us
          }))
        },
        qs = new Zs.h;
      let ks = null;
      return {
        onCreate: () => {
          Gs.e(187).then((() => Gs(57635))).then((ss => {
            let {
              Smp2OnboardingUi: ws
            } = ss;
            Ps || (ks = (0, os.Z)((0, us.createElement)(ws, {
              store: qs
            })), Us = "cards")
          })).catch((ss => {
            Ps || (Us = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, bs.g)(ss) ? " (chunk load failed)" : ""), ss))
          })).finally(xs)
        },
        onClose: () => {
          var ss;
          "loading" === Us && (Us = "no_cards"), xs(), Ps = !0, null === (ss = ks) || void 0 === ss || ss(), qs.dispose()
        },
        onReceivedMessageFromServer: (ws, Gs) => {
          ws === ns ? (ss = !0, xs()) : ws === cs ? qs.receivePath(Gs) : ws === Es && qs.receiveReward(Gs)
        }
      }
    }
  },
  43434: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs,
      i: () => us,
      k: () => Ks,
      m: () => Es
    });
    const us = ["starter_path", "portal_first"],
      ns = "Iron Pickaxe",
      cs = {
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

    function Es(ss) {
      return "logs" === ss.goal ? ss.amount : 1
    }
    const Ks = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${ns} is waiting for you`,
      icon: ns
    }, {
      title: "Welcome back!",
      text: `Here's your ${ns}`,
      icon: ns
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    us.flatMap((ss => [...cs[ss].steps.map((ws => `${ss}:${ws.key}`)), `${ss}:done`]))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);