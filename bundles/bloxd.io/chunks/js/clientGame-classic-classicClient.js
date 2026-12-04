export const id = 14;
export const ids = [14, 15];
export const modules = {
  41557: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => bs
    });
    var Ps = qs(41565);
    const as = [0, 0, 0];
    class Ys {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : as;
        this.pool = ss, this.origin = Ms, this.count = 0, this.free = []
      }
      take() {
        var ss;
        const Ms = null !== (ss = this.free.pop()) && void 0 !== ss ? ss : this.count++;
        return Ms >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, Ms + 1)), this.hide(Ms), Ms
      }
      release(ss) {
        this.hide(ss), this.free.push(ss)
      }
      write(ss, Ms, qs, as) {
        const {
          records: Ys
        } = this.pool, {
          origin: bs
        } = this, gs = ss * Ps.e;
        Ys[gs] = Ms - bs[0], Ys[gs + 1] = qs - bs[1], Ys[gs + 2] = as - bs[2], Ys[gs + Ps.f] = 0, this.pool.markDirty(ss)
      }
      hide(ss) {
        this.pool.records[ss * Ps.e + Ps.f] = 1, this.pool.markDirty(ss)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class bs {
      constructor(ss, Ms, qs) {
        this.api = ss, this.model = Ms, this.initialCapacity = qs, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(ss) {
        let Ms = this.kinds.get(ss);
        if (void 0 === Ms) {
          const qs = this.api.createInstancePool({
            ...this.model,
            item: ss
          }, this.initialCapacity);
          null === qs || void 0 === qs || qs.setOrigin(this.origin[0], this.origin[1], this.origin[2]), Ms = qs && new Ys(qs, this.origin), this.kinds.set(ss, Ms)
        }
        return Ms
      }
      follow(ss) {
        const {
          origin: Ms
        } = this;
        if (Math.abs(ss[0] - Ms[0]) <= 512 && Math.abs(ss[1] - Ms[1]) <= 512 && Math.abs(ss[2] - Ms[2]) <= 512) return !1;
        Ms[0] = Math.floor(ss[0]), Ms[1] = Math.floor(ss[1]), Ms[2] = Math.floor(ss[2]);
        for (const qs of this.kinds.values()) null === qs || void 0 === qs || qs.pool.setOrigin(Ms[0], Ms[1], Ms[2]);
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
  42479: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => ds
    });
    const Ps = "Pipe",
      as = "Extractor Pipe",
      Ys = (new Set([Ps, as]), new Set([Ps, as, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var bs = qs(41557);
    class gs {
      constructor(ss) {
        this.api = ss, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new bs.c(ss, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(ss) {
        if (ss.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${ss.id} with < 2 waypoints`);
        const Ms = this.kinds.kindOf(ss.itemName);
        if (!Ms) return void(this.unshown.has(ss.itemName) || (this.unshown.add(ss.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${ss.itemName}"`)));
        this.remove(ss.id);
        const qs = function(ss) {
          return (ss.waypoints.length - 1) / 2 * 1e3
        }(ss);
        if (Date.now() - ss.startTimeMs > qs + 2e3) return;
        const Ps = Ms.take();
        this.items.set(ss.id, {
          kind: Ms,
          slot: Ps,
          waypoints: ss.waypoints,
          startTimeMs: ss.startTimeMs,
          durationMs: qs
        })
      }
      onEnd(ss) {
        this.remove(ss.id)
      }
      nG() {
        if (0 === this.items.size) return void this.kinds.commit();
        const ss = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [Ms, qs] of this.items) ss - qs.startTimeMs > qs.durationMs + 2e3 ? this.remove(Ms) : this.write(qs, ss);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(ss) {
        const Ms = this.items.get(ss);
        Ms && (Ms.kind.release(Ms.slot), this.items.delete(ss))
      }
      write(ss, Ms) {
        const qs = ss.waypoints.length - 1;
        let Ps = (Ms - ss.startTimeMs) / ss.durationMs;
        Ps < 0 ? Ps = 0 : Ps > 1 && (Ps = 1);
        const as = Ps * qs;
        let Ys = Math.floor(as);
        Ys >= qs && (Ys = qs - 1);
        const bs = as - Ys,
          [gs, vs, Fs] = ss.waypoints[Ys],
          [zs, Xs, ds] = ss.waypoints[Ys + 1];
        ss.kind.write(ss.slot, gs + (zs - gs) * bs + .5, vs + (Xs - vs) * bs + .5, Fs + (ds - Fs) * bs + .5)
      }
    }
    const vs = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      Fs = new Set(vs);
    class zs {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(ss) {
        this.api = ss, this.pipeVisualizer = new gs(ss)
      }
      onClose() {
        var ss;
        null === (ss = this.pipeVisualizer) || void 0 === ss || ss.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(ss, Ms) {
        const {
          pipeVisualizer: qs
        } = this;
        if (qs)
          if ("pipeItemSpawnBatch" === ss)
            for (const Ps of Ms.items) qs.onSpawn(Ps);
          else if ("pipeItemEndBatch" === ss)
          for (const Ps of Ms.items) qs.onEnd(Ps)
      }
      nG() {
        var ss;
        null === (ss = this.pipeVisualizer) || void 0 === ss || ss.nG()
      }
      onPlayerAttemptAltAction(ss, Ms, qs, Ps, as, bs) {
        var gs;
        if (!Fs.has(this.api.getMetaInfo(as).rootName)) return;
        const vs = null === (gs = this.api.DYs(ss)) || void 0 === gs ? void 0 : gs.name;
        return void 0 !== vs && Ys.has(vs) ? "preventAction" : void 0
      }
    }
    var Xs = qs(42481);
    const ds = function(ss, Ms, qs) {
      if ("smp2" === qs) return (0, Xs.makeSmp2ClientGame)();
      if ("survivalFactory" !== qs && "survivalFactoryPersistent" !== qs) {
        return {}
      }
      const Ps = new zs;
      return {
        onCreate: ss => {
          Ps.onCreate(ss)
        },
        onClose: () => {
          Ps.onClose()
        },
        onReceivedMessageFromServer: (ss, Ms) => {
          Ps.onReceivedMessageFromServer(ss, Ms)
        },
        iX: () => {
          Ps.nG()
        },
        altVetoBlocks: vs,
        onPlayerAttemptAltAction: (ss, Ms, qs, as, Ys, bs) => Ps.onPlayerAttemptAltAction(ss, Ms, qs, as, Ys, bs)
      }
    }
  },
  42488: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys,
      f: () => bs,
      g: () => gs
    });
    var Ps = qs(42492),
      as = qs(28);
    const Ys = "smp2OnboardingView",
      bs = 5e3;
    class gs {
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
        let [Ms, qs, as] = ss;
        const Ys = Ps.c[Ms];
        if (void 0 === Ys) return;
        const {
          title: bs,
          steps: gs
        } = Ps.b[Ys];
        this.ez({
          ...this.view,
          path: qs < gs.length ? {
            title: bs,
            steps: gs,
            step: qs,
            progress: as
          } : null
        })
      }
      receiveReward(ss) {
        let [Ms, qs] = ss;
        const as = Ps.f[Ms];
        if (void 0 !== as && !this.seenRewardIds.has(qs)) {
          var Ys;
          if (this.seenRewardIds.add(qs), this.queued.push({
              ...as,
              id: qs
            }), null === this.view.reward) this.ez({
            ...this.view,
            reward: null !== (Ys = this.queued.shift()) && void 0 !== Ys ? Ys : null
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
          this.rewardTimer = null, this.ez({
            ...this.view,
            reward: null !== (ss = this.queued.shift()) && void 0 !== ss ? ss : null
          }), this.runTimers()
        }), bs)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      ez(ss) {
        this.view = ss, as.l.ez(Ys, ss)
      }
    }
  },
  42481: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      makeSmp2ClientGame: () => Xs
    });
    var Ps = qs(60);
    const as = "smp2FirstSpawn",
      Ys = "smp2Path",
      bs = "smp2Reward";
    var gs = qs(2027),
      vs = qs(4132),
      Fs = qs(3841),
      zs = qs(42488);

    function Xs() {
      let ss = !1,
        Ms = !1,
        Xs = "loading",
        ds = !1;
      const os = () => {
          !ss || Ms || ds || "loading" === Xs || (Ms = !0, (0, gs.e)({
            id: "smp2.first_spawn",
            value: Xs
          }))
        },
        Bs = new zs.g;
      let Os = null;
      return {
        onCreate: () => {
          qs.e(182).then((() => qs(56665))).then((ss => {
            let {
              Smp2OnboardingUi: Ms
            } = ss;
            ds || (Os = (0, Fs.L)((0, Ps.createElement)(Ms, {
              store: Bs
            })), Xs = "cards")
          })).catch((ss => {
            ds || (Xs = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, vs.e)(ss) ? " (chunk load failed)" : ""), ss))
          })).finally(os)
        },
        onClose: () => {
          var ss;
          "loading" === Xs && (Xs = "no_cards"), os(), ds = !0, null === (ss = Os) || void 0 === ss || ss(), Bs.dispose()
        },
        onReceivedMessageFromServer: (Ms, qs) => {
          Ms === as ? (ss = !0, os()) : Ms === Ys ? Bs.receivePath(qs) : Ms === bs && Bs.receiveReward(qs)
        }
      }
    }
  },
  42492: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys,
      c: () => Ps,
      f: () => gs,
      i: () => bs
    });
    const Ps = ["starter_path", "portal_first"],
      as = "Iron Pickaxe",
      Ys = {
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

    function bs(ss) {
      return "logs" === ss.goal ? ss.amount : 1
    }
    const gs = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${as} is waiting for you`,
      icon: as
    }, {
      title: "Welcome back!",
      text: `Here's your ${as}`,
      icon: as
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    Ps.flatMap((ss => [...Ys[ss].steps.map((Ms => `${ss}:${Ms.key}`)), `${ss}:done`]))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);