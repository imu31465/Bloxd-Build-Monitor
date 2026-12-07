export const id = 14;
export const ids = [14, 15];
export const modules = {
  42160: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx
    });
    var Zx = gx(42167);
    const Px = [0, 0, 0];
    class Ux {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Px;
        this.pool = xx, this.origin = px, this.count = 0, this.free = []
      }
      take() {
        var xx;
        const px = null !== (xx = this.free.pop()) && void 0 !== xx ? xx : this.count++;
        return px >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, px + 1)), this.hide(px), px
      }
      release(xx) {
        this.hide(xx), this.free.push(xx)
      }
      write(xx, px, gx, Px) {
        const {
          records: Ux
        } = this.pool, {
          origin: bx
        } = this, Fx = xx * Zx.b;
        Ux[Fx] = px - bx[0], Ux[Fx + 1] = gx - bx[1], Ux[Fx + 2] = Px - bx[2], Ux[Fx + Zx.c] = 0, this.pool.markDirty(xx)
      }
      hide(xx) {
        this.pool.records[xx * Zx.b + Zx.c] = 1, this.pool.markDirty(xx)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class bx {
      constructor(xx, px, gx) {
        this.api = xx, this.model = px, this.initialCapacity = gx, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(xx) {
        let px = this.kinds.get(xx);
        if (void 0 === px) {
          const gx = this.api.createInstancePool({
            ...this.model,
            item: xx
          }, this.initialCapacity);
          null === gx || void 0 === gx || gx.setOrigin(this.origin[0], this.origin[1], this.origin[2]), px = gx && new Ux(gx, this.origin), this.kinds.set(xx, px)
        }
        return px
      }
      follow(xx) {
        const {
          origin: px
        } = this;
        if (Math.abs(xx[0] - px[0]) <= 512 && Math.abs(xx[1] - px[1]) <= 512 && Math.abs(xx[2] - px[2]) <= 512) return !1;
        px[0] = Math.floor(xx[0]), px[1] = Math.floor(xx[1]), px[2] = Math.floor(xx[2]);
        for (const gx of this.kinds.values()) null === gx || void 0 === gx || gx.pool.setOrigin(px[0], px[1], px[2]);
        return !0
      }
      commit() {
        for (const xx of this.kinds.values()) null === xx || void 0 === xx || xx.commit()
      }
      dispose() {
        for (const xx of this.kinds.values()) null === xx || void 0 === xx || xx.dispose();
        this.kinds.clear()
      }
    }
  },
  43115: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => ax
    });
    const Zx = "Pipe",
      Px = "Extractor Pipe",
      Ux = (new Set([Zx, Px]), new Set([Zx, Px, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var bx = gx(42160);
    class Fx {
      constructor(xx) {
        this.api = xx, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new bx.c(xx, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(xx) {
        if (xx.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${xx.id} with < 2 waypoints`);
        const px = this.kinds.kindOf(xx.itemName);
        if (!px) return void(this.unshown.has(xx.itemName) || (this.unshown.add(xx.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${xx.itemName}"`)));
        this.remove(xx.id);
        const gx = function(xx) {
          return (xx.waypoints.length - 1) / 2 * 1e3
        }(xx);
        if (Date.now() - xx.startTimeMs > gx + 2e3) return;
        const Zx = px.take();
        this.items.set(xx.id, {
          kind: px,
          slot: Zx,
          waypoints: xx.waypoints,
          startTimeMs: xx.startTimeMs,
          durationMs: gx
        })
      }
      onEnd(xx) {
        this.remove(xx.id)
      }
      Iq() {
        if (0 === this.items.size) return void this.kinds.commit();
        const xx = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [px, gx] of this.items) xx - gx.startTimeMs > gx.durationMs + 2e3 ? this.remove(px) : this.write(gx, xx);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(xx) {
        const px = this.items.get(xx);
        px && (px.kind.release(px.slot), this.items.delete(xx))
      }
      write(xx, px) {
        const gx = xx.waypoints.length - 1;
        let Zx = (px - xx.startTimeMs) / xx.durationMs;
        Zx < 0 ? Zx = 0 : Zx > 1 && (Zx = 1);
        const Px = Zx * gx;
        let Ux = Math.floor(Px);
        Ux >= gx && (Ux = gx - 1);
        const bx = Px - Ux,
          [Fx, fx, zx] = xx.waypoints[Ux],
          [kx, sx, ax] = xx.waypoints[Ux + 1];
        xx.kind.write(xx.slot, Fx + (kx - Fx) * bx + .5, fx + (sx - fx) * bx + .5, zx + (ax - zx) * bx + .5)
      }
    }
    const fx = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      zx = new Set(fx);
    class kx {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(xx) {
        this.api = xx, this.pipeVisualizer = new Fx(xx)
      }
      onClose() {
        var xx;
        null === (xx = this.pipeVisualizer) || void 0 === xx || xx.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(xx, px) {
        const {
          pipeVisualizer: gx
        } = this;
        if (gx)
          if ("pipeItemSpawnBatch" === xx)
            for (const Zx of px.items) gx.onSpawn(Zx);
          else if ("pipeItemEndBatch" === xx)
          for (const Zx of px.items) gx.onEnd(Zx)
      }
      Iq() {
        var xx;
        null === (xx = this.pipeVisualizer) || void 0 === xx || xx.Iq()
      }
      onPlayerAttemptAltAction(xx, px, gx, Zx, Px, bx) {
        var Fx;
        if (!zx.has(this.api.getMetaInfo(Px).rootName)) return;
        const fx = null === (Fx = this.api.GPx(xx)) || void 0 === Fx ? void 0 : Fx.name;
        return void 0 !== fx && Ux.has(fx) ? "preventAction" : void 0
      }
    }
    var sx = gx(43123);
    const ax = function(xx, px, gx) {
      if ("smp2" === gx) return (0, sx.makeSmp2ClientGame)();
      if ("survivalFactory" !== gx && "survivalFactoryPersistent" !== gx) {
        return {}
      }
      const Zx = new kx;
      return {
        onCreate: xx => {
          Zx.onCreate(xx)
        },
        onClose: () => {
          Zx.onClose()
        },
        onReceivedMessageFromServer: (xx, px) => {
          Zx.onReceivedMessageFromServer(xx, px)
        },
        Hs: () => {
          Zx.Iq()
        },
        altVetoBlocks: fx,
        onPlayerAttemptAltAction: (xx, px, gx, Px, Ux, bx) => Zx.onPlayerAttemptAltAction(xx, px, gx, Px, Ux, bx)
      }
    }
  },
  43130: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux,
      h: () => bx,
      k: () => Fx
    });
    var Zx = gx(43138),
      Px = gx(32);
    const Ux = "smp2OnboardingView",
      bx = 5e3;
    class Fx {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(xx) {
        let [px, gx, Px] = xx;
        const Ux = Zx.e[px];
        if (void 0 === Ux) return;
        const {
          title: bx,
          steps: Fx
        } = Zx.c[Ux];
        this.Ak({
          ...this.view,
          path: gx < Fx.length ? {
            title: bx,
            steps: Fx,
            step: gx,
            progress: Px
          } : null
        })
      }
      receiveReward(xx) {
        let [px, gx] = xx;
        const Px = Zx.g[px];
        if (void 0 !== Px && !this.seenRewardIds.has(gx)) {
          var Ux;
          if (this.seenRewardIds.add(gx), this.queued.push({
              ...Px,
              id: gx
            }), null === this.view.reward) this.Ak({
            ...this.view,
            reward: null !== (Ux = this.queued.shift()) && void 0 !== Ux ? Ux : null
          });
          this.runTimers()
        }
      }
      setShowing(xx) {
        this.showing = xx, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var xx;
          this.rewardTimer = null, this.Ak({
            ...this.view,
            reward: null !== (xx = this.queued.shift()) && void 0 !== xx ? xx : null
          }), this.runTimers()
        }), bx)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Ak(xx) {
        this.view = xx, Px.m.Ak(Ux, xx)
      }
    }
  },
  43123: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      makeSmp2ClientGame: () => sx
    });
    var Zx = gx(74);
    const Px = "smp2FirstSpawn",
      Ux = "smp2Path",
      bx = "smp2Reward";
    var Fx = gx(2055),
      fx = gx(4371),
      zx = gx(3903),
      kx = gx(43130);

    function sx() {
      let xx = !1,
        px = !1,
        sx = "loading",
        ax = !1;
      const wx = () => {
          !xx || px || ax || "loading" === sx || (px = !0, (0, Fx.g)({
            id: "smp2.first_spawn",
            value: sx
          }))
        },
        Nx = new kx.k;
      let lx = null;
      return {
        onCreate: () => {
          gx.e(186).then((() => gx(57171))).then((xx => {
            let {
              Smp2OnboardingUi: px
            } = xx;
            ax || (lx = (0, zx.W)((0, Zx.createElement)(px, {
              store: Nx
            })), sx = "cards")
          })).catch((xx => {
            ax || (sx = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, fx.f)(xx) ? " (chunk load failed)" : ""), xx))
          })).finally(wx)
        },
        onClose: () => {
          var xx;
          "loading" === sx && (sx = "no_cards"), wx(), ax = !0, null === (xx = lx) || void 0 === xx || xx(), Nx.dispose()
        },
        onReceivedMessageFromServer: (px, gx) => {
          px === Px ? (xx = !0, wx()) : px === Ux ? Nx.receivePath(gx) : px === bx && Nx.receiveReward(gx)
        }
      }
    }
  },
  43138: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ux,
      e: () => Zx,
      g: () => Fx,
      k: () => bx
    });
    const Zx = ["starter_path", "portal_first"],
      Px = "Iron Pickaxe",
      Ux = {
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

    function bx(xx) {
      return "logs" === xx.goal ? xx.amount : 1
    }
    const Fx = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${Px} is waiting for you`,
      icon: Px
    }, {
      title: "Welcome back!",
      text: `Here's your ${Px}`,
      icon: Px
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    Zx.flatMap((xx => [...Ux[xx].steps.map((px => `${xx}:${px.key}`)), `${xx}:done`]))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);