export const id = 15;
export const ids = [15, 16];
export const modules = {
  64304: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf
    });
    var bf = If(44196);
    const ef = [0, 0, 0];
    class Lf {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ef;
        this.pool = ff, this.origin = tf, this.count = 0, this.free = []
      }
      take() {
        var ff;
        const tf = null !== (ff = this.free.pop()) && void 0 !== ff ? ff : this.count++;
        return tf >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, tf + 1)), this.hide(tf), tf
      }
      release(ff) {
        this.hide(ff), this.free.push(ff)
      }
      write(ff, tf, If, ef) {
        const {
          records: Lf
        } = this.pool, {
          origin: nf
        } = this, Ef = ff * bf.d;
        Lf[Ef] = tf - nf[0], Lf[Ef + 1] = If - nf[1], Lf[Ef + 2] = ef - nf[2], Lf[Ef + bf.g] = 0, this.pool.markDirty(ff)
      }
      hide(ff) {
        this.pool.records[ff * bf.d + bf.g] = 1, this.pool.markDirty(ff)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class nf {
      constructor(ff, tf, If) {
        this.api = ff, this.model = tf, this.initialCapacity = If, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(ff) {
        let tf = this.kinds.get(ff);
        if (void 0 === tf) {
          const If = this.api.createInstancePool({
            ...this.model,
            item: ff
          }, this.initialCapacity);
          null === If || void 0 === If || If.setOrigin(this.origin[0], this.origin[1], this.origin[2]), tf = If && new Lf(If, this.origin), this.kinds.set(ff, tf)
        }
        return tf
      }
      follow(ff) {
        const {
          origin: tf
        } = this;
        if (Math.abs(ff[0] - tf[0]) <= 512 && Math.abs(ff[1] - tf[1]) <= 512 && Math.abs(ff[2] - tf[2]) <= 512) return !1;
        tf[0] = Math.floor(ff[0]), tf[1] = Math.floor(ff[1]), tf[2] = Math.floor(ff[2]);
        for (const If of this.kinds.values()) null === If || void 0 === If || If.pool.setOrigin(tf[0], tf[1], tf[2]);
        return !0
      }
      commit() {
        for (const ff of this.kinds.values()) null === ff || void 0 === ff || ff.commit()
      }
      dispose() {
        for (const ff of this.kinds.values()) null === ff || void 0 === ff || ff.dispose();
        this.kinds.clear()
      }
    }
  },
  64318: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => zf
    });
    const bf = "Pipe",
      ef = "Extractor Pipe",
      Lf = (new Set([bf, ef]), new Set([bf, ef, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var nf = If(64304);
    class Ef {
      constructor(ff) {
        this.api = ff, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new nf.b(ff, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(ff) {
        if (ff.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${ff.id} with < 2 waypoints`);
        const tf = this.kinds.kindOf(ff.itemName);
        if (!tf) return void(this.unshown.has(ff.itemName) || (this.unshown.add(ff.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${ff.itemName}"`)));
        this.remove(ff.id);
        const If = function(ff) {
          return (ff.waypoints.length - 1) / 2 * 1e3
        }(ff);
        if (Date.now() - ff.startTimeMs > If + 2e3) return;
        const bf = tf.take();
        this.items.set(ff.id, {
          kind: tf,
          slot: bf,
          waypoints: ff.waypoints,
          startTimeMs: ff.startTimeMs,
          durationMs: If
        })
      }
      onEnd(ff) {
        this.remove(ff.id)
      }
      aU() {
        if (0 === this.items.size) return void this.kinds.commit();
        const ff = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [tf, If] of this.items) ff - If.startTimeMs > If.durationMs + 2e3 ? this.remove(tf) : this.write(If, ff);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(ff) {
        const tf = this.items.get(ff);
        tf && (tf.kind.release(tf.slot), this.items.delete(ff))
      }
      write(ff, tf) {
        const If = ff.waypoints.length - 1;
        let bf = (tf - ff.startTimeMs) / ff.durationMs;
        bf < 0 ? bf = 0 : bf > 1 && (bf = 1);
        const ef = bf * If;
        let Lf = Math.floor(ef);
        Lf >= If && (Lf = If - 1);
        const nf = ef - Lf,
          [Ef, af, df] = ff.waypoints[Lf],
          [sf, Df, zf] = ff.waypoints[Lf + 1];
        ff.kind.write(ff.slot, Ef + (sf - Ef) * nf + .5, af + (Df - af) * nf + .5, df + (zf - df) * nf + .5)
      }
    }
    const af = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      df = new Set(af);
    class sf {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(ff) {
        this.api = ff, this.pipeVisualizer = new Ef(ff)
      }
      onClose() {
        var ff;
        null === (ff = this.pipeVisualizer) || void 0 === ff || ff.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(ff, tf) {
        const {
          pipeVisualizer: If
        } = this;
        if (If)
          if ("pipeItemSpawnBatch" === ff)
            for (const bf of tf.items) If.onSpawn(bf);
          else if ("pipeItemEndBatch" === ff)
          for (const bf of tf.items) If.onEnd(bf)
      }
      aU() {
        var ff;
        null === (ff = this.pipeVisualizer) || void 0 === ff || ff.aU()
      }
      onPlayerAttemptAltAction(ff, tf, If, bf, ef, nf) {
        var Ef;
        if (!df.has(this.api.getMetaInfo(ef).rootName)) return;
        const af = null === (Ef = this.api.Tm(ff)) || void 0 === Ef ? void 0 : Ef.name;
        return void 0 !== af && Lf.has(af) ? "preventAction" : void 0
      }
    }
    var Df = If(64321);
    const zf = function(ff, tf, If) {
      if ("smp2" === If) return (0, Df.makeSmp2ClientGame)();
      if ("survivalFactory" !== If && "survivalFactoryPersistent" !== If) {
        return {}
      }
      const bf = new sf;
      return {
        onCreate: ff => {
          bf.onCreate(ff)
        },
        onClose: () => {
          bf.onClose()
        },
        onReceivedMessageFromServer: (ff, tf) => {
          bf.onReceivedMessageFromServer(ff, tf)
        },
        tD: () => {
          bf.aU()
        },
        altVetoBlocks: af,
        onPlayerAttemptAltAction: (ff, tf, If, ef, Lf, nf) => bf.onPlayerAttemptAltAction(ff, tf, If, ef, Lf, nf)
      }
    }
  },
  64323: (ff, tf, If) => {
    If.d(tf, {
      e: () => Lf,
      g: () => nf,
      k: () => Ef
    });
    var bf = If(64332),
      ef = If(28);
    const Lf = "smp2OnboardingView",
      nf = 5e3;
    class Ef {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(ff) {
        let [tf, If, ef] = ff;
        const Lf = bf.f[tf];
        if (void 0 === Lf) return;
        const {
          title: nf,
          steps: Ef
        } = bf.d[Lf];
        this.Os({
          ...this.view,
          path: If < Ef.length ? {
            title: nf,
            steps: Ef,
            step: If,
            progress: ef
          } : null
        })
      }
      receiveReward(ff) {
        let [tf, If] = ff;
        const ef = bf.j[tf];
        if (void 0 !== ef && !this.seenRewardIds.has(If)) {
          var Lf;
          if (this.seenRewardIds.add(If), this.queued.push({
              ...ef,
              id: If
            }), null === this.view.reward) this.Os({
            ...this.view,
            reward: null !== (Lf = this.queued.shift()) && void 0 !== Lf ? Lf : null
          });
          this.runTimers()
        }
      }
      setShowing(ff) {
        this.showing = ff, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var ff;
          this.rewardTimer = null, this.Os({
            ...this.view,
            reward: null !== (ff = this.queued.shift()) && void 0 !== ff ? ff : null
          }), this.runTimers()
        }), nf)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Os(ff) {
        this.view = ff, ef.f.Os(Lf, ff)
      }
    }
  },
  64321: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      makeSmp2ClientGame: () => Df
    });
    var bf = If(77);
    const ef = "smp2FirstSpawn",
      Lf = "smp2Path",
      nf = "smp2Reward";
    var Ef = If(2040),
      af = If(4465),
      df = If(3982),
      sf = If(64323);

    function Df() {
      let ff = !1,
        tf = !1,
        Df = "loading",
        zf = !1;
      const uf = () => {
          !ff || tf || zf || "loading" === Df || (tf = !0, (0, Ef.f)({
            id: "smp2.first_spawn",
            value: Df
          }))
        },
        Xf = new sf.k;
      let of = null;
      return {
        onCreate: () => {
          If.e(195).then((() => If(66658))).then((ff => {
            let {
              Smp2OnboardingUi: tf
            } = ff;
            zf || (of = (0, df.R)((0, bf.createElement)(tf, {
              store: Xf
            })), Df = "cards")
          })).catch((ff => {
            zf || (Df = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, af.f)(ff) ? " (chunk load failed)" : ""), ff))
          })).finally(uf)
        },
        onClose: () => {
          var ff;
          "loading" === Df && (Df = "no_cards"), uf(), zf = !0, null === (ff = of) || void 0 === ff || ff(), Xf.dispose()
        },
        onReceivedMessageFromServer: (tf, If) => {
          tf === ef ? (ff = !0, uf()) : tf === Lf ? Xf.receivePath(If) : tf === nf && Xf.receiveReward(If)
        }
      }
    }
  },
  64332: (ff, tf, If) => {
    If.d(tf, {
      d: () => Lf,
      f: () => bf,
      j: () => Ef,
      m: () => nf
    });
    const bf = ["starter_path", "portal_first"],
      ef = "Iron Pickaxe",
      Lf = {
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

    function nf(ff) {
      return "logs" === ff.goal ? ff.amount : 1
    }
    const Ef = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${ef} is waiting for you`,
      icon: ef
    }, {
      title: "Welcome back!",
      text: `Here's your ${ef}`,
      icon: ef
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    bf.flatMap((ff => [...Lf[ff].steps.map((tf => `${ff}:${tf.key}`)), `${ff}:done`]))
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);