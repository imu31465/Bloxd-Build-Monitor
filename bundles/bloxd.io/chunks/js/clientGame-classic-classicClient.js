export const id = 12;
export const ids = [12, 13];
export const modules = {
  40852: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => cx
    });
    var rx = Ox(40861);
    const Kx = [0, 0, 0];
    class hx {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kx;
        this.pool = xx, this.origin = Hx, this.count = 0, this.free = []
      }
      take() {
        var xx;
        const Hx = null !== (xx = this.free.pop()) && void 0 !== xx ? xx : this.count++;
        return Hx >= this.pool.ji && this.pool.grow(Math.max(2 * this.pool.ji, Hx + 1)), this.hide(Hx), Hx
      }
      release(xx) {
        this.hide(xx), this.free.push(xx)
      }
      write(xx, Hx, Ox, Kx) {
        const {
          records: hx
        } = this.pool, {
          origin: cx
        } = this, Jx = xx * rx.e;
        hx[Jx] = Hx - cx[0], hx[Jx + 1] = Ox - cx[1], hx[Jx + 2] = Kx - cx[2], hx[Jx + rx.f] = 0, this.pool.markDirty(xx)
      }
      hide(xx) {
        this.pool.records[xx * rx.e + rx.f] = 1, this.pool.markDirty(xx)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class cx {
      constructor(xx, Hx, Ox) {
        this.api = xx, this.model = Hx, this.initialCapacity = Ox, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(xx) {
        let Hx = this.kinds.get(xx);
        if (void 0 === Hx) {
          const Ox = this.api.createInstancePool({
            ...this.model,
            item: xx
          }, this.initialCapacity);
          null === Ox || void 0 === Ox || Ox.setOrigin(this.origin[0], this.origin[1], this.origin[2]), Hx = Ox && new hx(Ox, this.origin), this.kinds.set(xx, Hx)
        }
        return Hx
      }
      follow(xx) {
        const {
          origin: Hx
        } = this;
        if (Math.abs(xx[0] - Hx[0]) <= 512 && Math.abs(xx[1] - Hx[1]) <= 512 && Math.abs(xx[2] - Hx[2]) <= 512) return !1;
        Hx[0] = Math.floor(xx[0]), Hx[1] = Math.floor(xx[1]), Hx[2] = Math.floor(xx[2]);
        for (const Ox of this.kinds.values()) null === Ox || void 0 === Ox || Ox.pool.setOrigin(Hx[0], Hx[1], Hx[2]);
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
  41662: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => ix
    });
    const rx = "Pipe",
      Kx = "Extractor Pipe",
      hx = (new Set([rx, Kx]), new Set([rx, Kx, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var cx = Ox(40852);
    class Jx {
      constructor(xx) {
        this.api = xx, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new cx.e(xx, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(xx) {
        if (xx.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${xx.id} with < 2 waypoints`);
        const Hx = this.kinds.kindOf(xx.itemName);
        if (!Hx) return void(this.unshown.has(xx.itemName) || (this.unshown.add(xx.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${xx.itemName}"`)));
        this.remove(xx.id);
        const Ox = function(xx) {
          return (xx.waypoints.length - 1) / 2 * 1e3
        }(xx);
        if (Date.now() - xx.startTimeMs > Ox + 2e3) return;
        const rx = Hx.take();
        this.items.set(xx.id, {
          kind: Hx,
          slot: rx,
          waypoints: xx.waypoints,
          startTimeMs: xx.startTimeMs,
          durationMs: Ox
        })
      }
      onEnd(xx) {
        this.remove(xx.id)
      }
      iW() {
        if (0 === this.items.size) return void this.kinds.commit();
        const xx = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [Hx, Ox] of this.items) xx - Ox.startTimeMs > Ox.durationMs + 2e3 ? this.remove(Hx) : this.write(Ox, xx);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(xx) {
        const Hx = this.items.get(xx);
        Hx && (Hx.kind.release(Hx.slot), this.items.delete(xx))
      }
      write(xx, Hx) {
        const Ox = xx.waypoints.length - 1;
        let rx = (Hx - xx.startTimeMs) / xx.durationMs;
        rx < 0 ? rx = 0 : rx > 1 && (rx = 1);
        const Kx = rx * Ox;
        let hx = Math.floor(Kx);
        hx >= Ox && (hx = Ox - 1);
        const cx = Kx - hx,
          [Jx, tx, Sx] = xx.waypoints[hx],
          [Dx, ox, ix] = xx.waypoints[hx + 1];
        xx.kind.write(xx.slot, Jx + (Dx - Jx) * cx + .5, tx + (ox - tx) * cx + .5, Sx + (ix - Sx) * cx + .5)
      }
    }
    const tx = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      Sx = new Set(tx);
    class Dx {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(xx) {
        this.api = xx, this.pipeVisualizer = new Jx(xx)
      }
      onClose() {
        var xx;
        null === (xx = this.pipeVisualizer) || void 0 === xx || xx.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(xx, Hx) {
        const {
          pipeVisualizer: Ox
        } = this;
        if (Ox)
          if ("pipeItemSpawnBatch" === xx)
            for (const rx of Hx.items) Ox.onSpawn(rx);
          else if ("pipeItemEndBatch" === xx)
          for (const rx of Hx.items) Ox.onEnd(rx)
      }
      iW() {
        var xx;
        null === (xx = this.pipeVisualizer) || void 0 === xx || xx.iW()
      }
      onPlayerAttemptAltAction(xx, Hx, Ox, rx, Kx, cx) {
        var Jx;
        if (!Sx.has(this.api.getMetaInfo(Kx).rootName)) return;
        const tx = null === (Jx = this.api.Vrx(xx)) || void 0 === Jx ? void 0 : Jx.name;
        return void 0 !== tx && hx.has(tx) ? "preventAction" : void 0
      }
    }
    var ox = Ox(41666);
    const ix = function(xx, Hx, Ox) {
      if ("smp2" === Ox) return (0, ox.makeSmp2ClientGame)();
      if ("survivalFactory" !== Ox && "survivalFactoryPersistent" !== Ox) {
        return {}
      }
      const rx = new Dx;
      return {
        onCreate: xx => {
          rx.onCreate(xx)
        },
        onClose: () => {
          rx.onClose()
        },
        onReceivedMessageFromServer: (xx, Hx) => {
          rx.onReceivedMessageFromServer(xx, Hx)
        },
        xi: () => {
          rx.iW()
        },
        altVetoBlocks: tx,
        onPlayerAttemptAltAction: (xx, Hx, Ox, Kx, hx, cx) => rx.onPlayerAttemptAltAction(xx, Hx, Ox, Kx, hx, cx)
      }
    }
  },
  41673: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => hx,
      c: () => cx,
      e: () => Jx
    });
    var rx = Ox(41675),
      Kx = Ox(21);
    const hx = "smp2OnboardingView",
      cx = 5e3;
    class Jx {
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
        let [Hx, Ox, Kx] = xx;
        const hx = rx.d[Hx];
        if (void 0 === hx) return;
        const {
          title: cx,
          steps: Jx
        } = rx.b[hx];
        this.ao({
          ...this.view,
          path: Ox < Jx.length ? {
            title: cx,
            steps: Jx,
            step: Ox,
            progress: Kx
          } : null
        })
      }
      receiveReward(xx) {
        let [Hx, Ox] = xx;
        const Kx = rx.e[Hx];
        if (void 0 !== Kx && !this.seenRewardIds.has(Ox)) {
          var hx;
          if (this.seenRewardIds.add(Ox), this.queued.push({
              ...Kx,
              id: Ox
            }), null === this.view.reward) this.ao({
            ...this.view,
            reward: null !== (hx = this.queued.shift()) && void 0 !== hx ? hx : null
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
          this.rewardTimer = null, this.ao({
            ...this.view,
            reward: null !== (xx = this.queued.shift()) && void 0 !== xx ? xx : null
          }), this.runTimers()
        }), cx)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      ao(xx) {
        this.view = xx, Kx.j.ao(hx, xx)
      }
    }
  },
  41666: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      makeSmp2ClientGame: () => ox
    });
    var rx = Ox(64);
    const Kx = "smp2FirstSpawn",
      hx = "smp2Path",
      cx = "smp2Reward";
    var Jx = Ox(2011),
      tx = Ox(3938),
      Sx = Ox(3663),
      Dx = Ox(41673);

    function ox() {
      let xx = !1,
        Hx = !1,
        ox = "loading",
        ix = !1;
      const Xx = () => {
          !xx || Hx || ix || "loading" === ox || (Hx = !0, (0, Jx.h)({
            id: "smp2.first_spawn",
            value: ox
          }))
        },
        Ix = new Dx.e;
      let jx = null;
      return {
        onCreate: () => {
          Ox.e(178).then((() => Ox(55132))).then((xx => {
            let {
              Smp2OnboardingUi: Hx
            } = xx;
            ix || (jx = (0, Sx.L)((0, rx.createElement)(Hx, {
              store: Ix
            })), ox = "cards")
          })).catch((xx => {
            ix || (ox = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, tx.f)(xx) ? " (chunk load failed)" : ""), xx))
          })).finally(Xx)
        },
        onClose: () => {
          var xx;
          "loading" === ox && (ox = "no_cards"), Xx(), ix = !0, null === (xx = jx) || void 0 === xx || xx(), Ix.dispose()
        },
        onReceivedMessageFromServer: (Hx, Ox) => {
          Hx === Kx ? (xx = !0, Xx()) : Hx === hx ? Ix.receivePath(Ox) : Hx === cx && Ix.receiveReward(Ox)
        }
      }
    }
  },
  41675: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => hx,
      d: () => rx,
      e: () => Jx,
      h: () => cx
    });
    const rx = ["starter_path", "portal_first"],
      Kx = "Iron Pickaxe",
      hx = {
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

    function cx(xx) {
      return "logs" === xx.goal ? xx.amount : 1
    }
    const Jx = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${Kx} is waiting for you`,
      icon: Kx
    }, {
      title: "Welcome back!",
      text: `Here's your ${Kx}`,
      icon: Kx
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    rx.flatMap((xx => [...hx[xx].steps.map((Hx => `${xx}:${Hx.key}`)), `${xx}:done`]))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);