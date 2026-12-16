export const id = 15;
export const ids = [15, 16];
export const modules = {
  66422: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw
    });
    var Fw = Uw(46418);
    const Dw = [0, 0, 0];
    class uw {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dw;
        this.pool = ww, this.origin = Pw, this.count = 0, this.free = []
      }
      take() {
        var ww;
        const Pw = null !== (ww = this.free.pop()) && void 0 !== ww ? ww : this.count++;
        return Pw >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, Pw + 1)), this.hide(Pw), Pw
      }
      release(ww) {
        this.hide(ww), this.free.push(ww)
      }
      write(ww, Pw, Uw, Dw) {
        const {
          records: uw
        } = this.pool, {
          origin: jw
        } = this, pw = ww * Fw.d;
        uw[pw] = Pw - jw[0], uw[pw + 1] = Uw - jw[1], uw[pw + 2] = Dw - jw[2], uw[pw + Fw.e] = 0, this.pool.markDirty(ww)
      }
      hide(ww) {
        this.pool.records[ww * Fw.d + Fw.e] = 1, this.pool.markDirty(ww)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class jw {
      constructor(ww, Pw, Uw) {
        this.api = ww, this.model = Pw, this.initialCapacity = Uw, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(ww) {
        let Pw = this.kinds.get(ww);
        if (void 0 === Pw) {
          const Uw = this.api.createInstancePool({
            ...this.model,
            item: ww
          }, this.initialCapacity);
          null === Uw || void 0 === Uw || Uw.setOrigin(this.origin[0], this.origin[1], this.origin[2]), Pw = Uw && new uw(Uw, this.origin), this.kinds.set(ww, Pw)
        }
        return Pw
      }
      follow(ww) {
        const {
          origin: Pw
        } = this;
        if (Math.abs(ww[0] - Pw[0]) <= 512 && Math.abs(ww[1] - Pw[1]) <= 512 && Math.abs(ww[2] - Pw[2]) <= 512) return !1;
        Pw[0] = Math.floor(ww[0]), Pw[1] = Math.floor(ww[1]), Pw[2] = Math.floor(ww[2]);
        for (const Uw of this.kinds.values()) null === Uw || void 0 === Uw || Uw.pool.setOrigin(Pw[0], Pw[1], Pw[2]);
        return !0
      }
      commit() {
        for (const ww of this.kinds.values()) null === ww || void 0 === ww || ww.commit()
      }
      dispose() {
        for (const ww of this.kinds.values()) null === ww || void 0 === ww || ww.dispose();
        this.kinds.clear()
      }
    }
  },
  66438: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => ew
    });
    const Fw = "Pipe",
      Dw = "Extractor Pipe",
      uw = (new Set([Fw, Dw]), new Set([Fw, Dw, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var jw = Uw(66422);
    class pw {
      constructor(ww) {
        this.api = ww, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new jw.e(ww, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(ww) {
        if (ww.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${ww.id} with < 2 waypoints`);
        const Pw = this.kinds.kindOf(ww.itemName);
        if (!Pw) return void(this.unshown.has(ww.itemName) || (this.unshown.add(ww.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${ww.itemName}"`)));
        this.remove(ww.id);
        const Uw = function(ww) {
          return (ww.waypoints.length - 1) / 2 * 1e3
        }(ww);
        if (Date.now() - ww.startTimeMs > Uw + 2e3) return;
        const Fw = Pw.take();
        this.items.set(ww.id, {
          kind: Pw,
          slot: Fw,
          waypoints: ww.waypoints,
          startTimeMs: ww.startTimeMs,
          durationMs: Uw
        })
      }
      onEnd(ww) {
        this.remove(ww.id)
      }
      uH() {
        if (0 === this.items.size) return void this.kinds.commit();
        const ww = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [Pw, Uw] of this.items) ww - Uw.startTimeMs > Uw.durationMs + 2e3 ? this.remove(Pw) : this.write(Uw, ww);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(ww) {
        const Pw = this.items.get(ww);
        Pw && (Pw.kind.release(Pw.slot), this.items.delete(ww))
      }
      write(ww, Pw) {
        const Uw = ww.waypoints.length - 1;
        let Fw = (Pw - ww.startTimeMs) / ww.durationMs;
        Fw < 0 ? Fw = 0 : Fw > 1 && (Fw = 1);
        const Dw = Fw * Uw;
        let uw = Math.floor(Dw);
        uw >= Uw && (uw = Uw - 1);
        const jw = Dw - uw,
          [pw, ow, Lw] = ww.waypoints[uw],
          [Kw, tw, ew] = ww.waypoints[uw + 1];
        ww.kind.write(ww.slot, pw + (Kw - pw) * jw + .5, ow + (tw - ow) * jw + .5, Lw + (ew - Lw) * jw + .5)
      }
    }
    const ow = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      Lw = new Set(ow);
    class Kw {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(ww) {
        this.api = ww, this.pipeVisualizer = new pw(ww)
      }
      onClose() {
        var ww;
        null === (ww = this.pipeVisualizer) || void 0 === ww || ww.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(ww, Pw) {
        const {
          pipeVisualizer: Uw
        } = this;
        if (Uw)
          if ("pipeItemSpawnBatch" === ww)
            for (const Fw of Pw.items) Uw.onSpawn(Fw);
          else if ("pipeItemEndBatch" === ww)
          for (const Fw of Pw.items) Uw.onEnd(Fw)
      }
      uH() {
        var ww;
        null === (ww = this.pipeVisualizer) || void 0 === ww || ww.uH()
      }
      onPlayerAttemptAltAction(ww, Pw, Uw, Fw, Dw, jw) {
        var pw;
        if (!Lw.has(this.api.getMetaInfo(Dw).rootName)) return;
        const ow = null === (pw = this.api.oR(ww)) || void 0 === pw ? void 0 : pw.name;
        return void 0 !== ow && uw.has(ow) ? "preventAction" : void 0
      }
    }
    var tw = Uw(66441);
    const ew = function(ww, Pw, Uw) {
      if ("smp2" === Uw) return (0, tw.makeSmp2ClientGame)();
      if ("survivalFactory" !== Uw && "survivalFactoryPersistent" !== Uw) {
        return {}
      }
      const Fw = new Kw;
      return {
        onCreate: ww => {
          Fw.onCreate(ww)
        },
        onClose: () => {
          Fw.onClose()
        },
        onReceivedMessageFromServer: (ww, Pw) => {
          Fw.onReceivedMessageFromServer(ww, Pw)
        },
        yt: () => {
          Fw.uH()
        },
        altVetoBlocks: ow,
        onPlayerAttemptAltAction: (ww, Pw, Uw, Dw, uw, jw) => Fw.onPlayerAttemptAltAction(ww, Pw, Uw, Dw, uw, jw)
      }
    }
  },
  66444: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => uw,
      d: () => jw,
      g: () => pw
    });
    var Fw = Uw(66453),
      Dw = Uw(25);
    const uw = "smp2OnboardingView",
      jw = 5e3;
    class pw {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(ww) {
        let [Pw, Uw, Dw] = ww;
        const uw = Fw.i[Pw];
        if (void 0 === uw) return;
        const {
          title: jw,
          steps: pw
        } = Fw.e[uw];
        this.Kt({
          ...this.view,
          path: Uw < pw.length ? {
            title: jw,
            steps: pw,
            step: Uw,
            progress: Dw
          } : null
        })
      }
      receiveReward(ww) {
        let [Pw, Uw] = ww;
        const Dw = Fw.m[Pw];
        if (void 0 !== Dw && !this.seenRewardIds.has(Uw)) {
          var uw;
          if (this.seenRewardIds.add(Uw), this.queued.push({
              ...Dw,
              id: Uw
            }), null === this.view.reward) this.Kt({
            ...this.view,
            reward: null !== (uw = this.queued.shift()) && void 0 !== uw ? uw : null
          });
          this.runTimers()
        }
      }
      setShowing(ww) {
        this.showing = ww, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var ww;
          this.rewardTimer = null, this.Kt({
            ...this.view,
            reward: null !== (ww = this.queued.shift()) && void 0 !== ww ? ww : null
          }), this.runTimers()
        }), jw)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Kt(ww) {
        this.view = ww, Dw.l.Kt(uw, ww)
      }
    }
  },
  66441: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      makeSmp2ClientGame: () => tw
    });
    var Fw = Uw(76);
    const Dw = "smp2FirstSpawn",
      uw = "smp2Path",
      jw = "smp2Reward";
    var pw = Uw(2265),
      ow = Uw(4933),
      Lw = Uw(4349),
      Kw = Uw(66444);

    function tw() {
      let ww = !1,
        Pw = !1,
        tw = "loading",
        ew = !1;
      const Qw = () => {
          !ww || Pw || ew || "loading" === tw || (Pw = !0, (0, pw.g)({
            id: "smp2.first_spawn",
            value: tw
          }))
        },
        hw = new Kw.g;
      let Ew = null;
      return {
        onCreate: () => {
          Uw.e(216).then((() => Uw(68861))).then((ww => {
            let {
              Smp2OnboardingUi: Pw
            } = ww;
            ew || (Ew = (0, Lw.W)((0, Fw.createElement)(Pw, {
              store: hw
            })), tw = "cards")
          })).catch((ww => {
            ew || (tw = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, ow.h)(ww) ? " (chunk load failed)" : ""), ww))
          })).finally(Qw)
        },
        onClose: () => {
          var ww;
          "loading" === tw && (tw = "no_cards"), Qw(), ew = !0, null === (ww = Ew) || void 0 === ww || ww(), hw.dispose()
        },
        onReceivedMessageFromServer: (Pw, Uw) => {
          Pw === Dw ? (ww = !0, Qw()) : Pw === uw ? hw.receivePath(Uw) : Pw === jw && hw.receiveReward(Uw)
        }
      }
    }
  },
  66453: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => uw,
      i: () => Fw,
      m: () => pw,
      n: () => jw
    });
    const Fw = ["starter_path", "portal_first"],
      Dw = "Iron Pickaxe",
      uw = {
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

    function jw(ww) {
      return "logs" === ww.goal ? ww.amount : 1
    }
    const pw = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${Dw} is waiting for you`,
      icon: Dw
    }, {
      title: "Welcome back!",
      text: `Here's your ${Dw}`,
      icon: Dw
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    Fw.flatMap((ww => [...uw[ww].steps.map((Pw => `${ww}:${Pw.key}`)), `${ww}:done`]))
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);