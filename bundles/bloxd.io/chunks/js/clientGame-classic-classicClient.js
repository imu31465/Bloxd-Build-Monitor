export const id = 14;
export const ids = [14, 15];
export const modules = {
  42399: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re
    });
    var le = je(42406);
    const Me = [0, 0, 0];
    class ae {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Me;
        this.pool = ee, this.origin = Qe, this.count = 0, this.free = []
      }
      take() {
        var ee;
        const Qe = null !== (ee = this.free.pop()) && void 0 !== ee ? ee : this.count++;
        return Qe >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, Qe + 1)), this.hide(Qe), Qe
      }
      release(ee) {
        this.hide(ee), this.free.push(ee)
      }
      write(ee, Qe, je, Me) {
        const {
          records: ae
        } = this.pool, {
          origin: Re
        } = this, ne = ee * le.b;
        ae[ne] = Qe - Re[0], ae[ne + 1] = je - Re[1], ae[ne + 2] = Me - Re[2], ae[ne + le.e] = 0, this.pool.markDirty(ee)
      }
      hide(ee) {
        this.pool.records[ee * le.b + le.e] = 1, this.pool.markDirty(ee)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class Re {
      constructor(ee, Qe, je) {
        this.api = ee, this.model = Qe, this.initialCapacity = je, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(ee) {
        let Qe = this.kinds.get(ee);
        if (void 0 === Qe) {
          const je = this.api.createInstancePool({
            ...this.model,
            item: ee
          }, this.initialCapacity);
          null === je || void 0 === je || je.setOrigin(this.origin[0], this.origin[1], this.origin[2]), Qe = je && new ae(je, this.origin), this.kinds.set(ee, Qe)
        }
        return Qe
      }
      follow(ee) {
        const {
          origin: Qe
        } = this;
        if (Math.abs(ee[0] - Qe[0]) <= 512 && Math.abs(ee[1] - Qe[1]) <= 512 && Math.abs(ee[2] - Qe[2]) <= 512) return !1;
        Qe[0] = Math.floor(ee[0]), Qe[1] = Math.floor(ee[1]), Qe[2] = Math.floor(ee[2]);
        for (const je of this.kinds.values()) null === je || void 0 === je || je.pool.setOrigin(Qe[0], Qe[1], Qe[2]);
        return !0
      }
      commit() {
        for (const ee of this.kinds.values()) null === ee || void 0 === ee || ee.commit()
      }
      dispose() {
        for (const ee of this.kinds.values()) null === ee || void 0 === ee || ee.dispose();
        this.kinds.clear()
      }
    }
  },
  43393: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => ie
    });
    const le = "Pipe",
      Me = "Extractor Pipe",
      ae = (new Set([le, Me]), new Set([le, Me, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var Re = je(42399);
    class ne {
      constructor(ee) {
        this.api = ee, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new Re.e(ee, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(ee) {
        if (ee.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${ee.id} with < 2 waypoints`);
        const Qe = this.kinds.kindOf(ee.itemName);
        if (!Qe) return void(this.unshown.has(ee.itemName) || (this.unshown.add(ee.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${ee.itemName}"`)));
        this.remove(ee.id);
        const je = function(ee) {
          return (ee.waypoints.length - 1) / 2 * 1e3
        }(ee);
        if (Date.now() - ee.startTimeMs > je + 2e3) return;
        const le = Qe.take();
        this.items.set(ee.id, {
          kind: Qe,
          slot: le,
          waypoints: ee.waypoints,
          startTimeMs: ee.startTimeMs,
          durationMs: je
        })
      }
      onEnd(ee) {
        this.remove(ee.id)
      }
      QG() {
        if (0 === this.items.size) return void this.kinds.commit();
        const ee = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [Qe, je] of this.items) ee - je.startTimeMs > je.durationMs + 2e3 ? this.remove(Qe) : this.write(je, ee);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(ee) {
        const Qe = this.items.get(ee);
        Qe && (Qe.kind.release(Qe.slot), this.items.delete(ee))
      }
      write(ee, Qe) {
        const je = ee.waypoints.length - 1;
        let le = (Qe - ee.startTimeMs) / ee.durationMs;
        le < 0 ? le = 0 : le > 1 && (le = 1);
        const Me = le * je;
        let ae = Math.floor(Me);
        ae >= je && (ae = je - 1);
        const Re = Me - ae,
          [ne, Ye, re] = ee.waypoints[ae],
          [oe, Ke, ie] = ee.waypoints[ae + 1];
        ee.kind.write(ee.slot, ne + (oe - ne) * Re + .5, Ye + (Ke - Ye) * Re + .5, re + (ie - re) * Re + .5)
      }
    }
    const Ye = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      re = new Set(Ye);
    class oe {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(ee) {
        this.api = ee, this.pipeVisualizer = new ne(ee)
      }
      onClose() {
        var ee;
        null === (ee = this.pipeVisualizer) || void 0 === ee || ee.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(ee, Qe) {
        const {
          pipeVisualizer: je
        } = this;
        if (je)
          if ("pipeItemSpawnBatch" === ee)
            for (const le of Qe.items) je.onSpawn(le);
          else if ("pipeItemEndBatch" === ee)
          for (const le of Qe.items) je.onEnd(le)
      }
      QG() {
        var ee;
        null === (ee = this.pipeVisualizer) || void 0 === ee || ee.QG()
      }
      onPlayerAttemptAltAction(ee, Qe, je, le, Me, Re) {
        var ne;
        if (!re.has(this.api.getMetaInfo(Me).rootName)) return;
        const Ye = null === (ne = this.api.wae(ee)) || void 0 === ne ? void 0 : ne.name;
        return void 0 !== Ye && ae.has(Ye) ? "preventAction" : void 0
      }
    }
    var Ke = je(43395);
    const ie = function(ee, Qe, je) {
      if ("smp2" === je) return (0, Ke.makeSmp2ClientGame)();
      if ("survivalFactory" !== je && "survivalFactoryPersistent" !== je) {
        return {}
      }
      const le = new oe;
      return {
        onCreate: ee => {
          le.onCreate(ee)
        },
        onClose: () => {
          le.onClose()
        },
        onReceivedMessageFromServer: (ee, Qe) => {
          le.onReceivedMessageFromServer(ee, Qe)
        },
        IK: () => {
          le.QG()
        },
        altVetoBlocks: Ye,
        onPlayerAttemptAltAction: (ee, Qe, je, Me, ae, Re) => le.onPlayerAttemptAltAction(ee, Qe, je, Me, ae, Re)
      }
    }
  },
  43402: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae,
      f: () => Re,
      i: () => ne
    });
    var le = je(43410),
      Me = je(28);
    const ae = "smp2OnboardingView",
      Re = 5e3;
    class ne {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(ee) {
        let [Qe, je, Me] = ee;
        const ae = le.e[Qe];
        if (void 0 === ae) return;
        const {
          title: Re,
          steps: ne
        } = le.d[ae];
        this.iK({
          ...this.view,
          path: je < ne.length ? {
            title: Re,
            steps: ne,
            step: je,
            progress: Me
          } : null
        })
      }
      receiveReward(ee) {
        let [Qe, je] = ee;
        const Me = le.f[Qe];
        if (void 0 !== Me && !this.seenRewardIds.has(je)) {
          var ae;
          if (this.seenRewardIds.add(je), this.queued.push({
              ...Me,
              id: je
            }), null === this.view.reward) this.iK({
            ...this.view,
            reward: null !== (ae = this.queued.shift()) && void 0 !== ae ? ae : null
          });
          this.runTimers()
        }
      }
      setShowing(ee) {
        this.showing = ee, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var ee;
          this.rewardTimer = null, this.iK({
            ...this.view,
            reward: null !== (ee = this.queued.shift()) && void 0 !== ee ? ee : null
          }), this.runTimers()
        }), Re)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      iK(ee) {
        this.view = ee, Me.i.iK(ae, ee)
      }
    }
  },
  43395: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      makeSmp2ClientGame: () => Ke
    });
    var le = je(69);
    const Me = "smp2FirstSpawn",
      ae = "smp2Path",
      Re = "smp2Reward";
    var ne = je(2039),
      Ye = je(4386),
      re = je(3916),
      oe = je(43402);

    function Ke() {
      let ee = !1,
        Qe = !1,
        Ke = "loading",
        ie = !1;
      const Ae = () => {
          !ee || Qe || ie || "loading" === Ke || (Qe = !0, (0, ne.h)({
            id: "smp2.first_spawn",
            value: Ke
          }))
        },
        we = new oe.i;
      let fe = null;
      return {
        onCreate: () => {
          je.e(187).then((() => je(57558))).then((ee => {
            let {
              Smp2OnboardingUi: Qe
            } = ee;
            ie || (fe = (0, re.T)((0, le.createElement)(Qe, {
              store: we
            })), Ke = "cards")
          })).catch((ee => {
            ie || (Ke = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Ye.e)(ee) ? " (chunk load failed)" : ""), ee))
          })).finally(Ae)
        },
        onClose: () => {
          var ee;
          "loading" === Ke && (Ke = "no_cards"), Ae(), ie = !0, null === (ee = fe) || void 0 === ee || ee(), we.dispose()
        },
        onReceivedMessageFromServer: (Qe, je) => {
          Qe === Me ? (ee = !0, Ae()) : Qe === ae ? we.receivePath(je) : Qe === Re && we.receiveReward(je)
        }
      }
    }
  },
  43410: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae,
      e: () => le,
      f: () => ne,
      j: () => Re
    });
    const le = ["starter_path", "portal_first"],
      Me = "Iron Pickaxe",
      ae = {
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

    function Re(ee) {
      return "logs" === ee.goal ? ee.amount : 1
    }
    const ne = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${Me} is waiting for you`,
      icon: Me
    }, {
      title: "Welcome back!",
      text: `Here's your ${Me}`,
      icon: Me
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    le.flatMap((ee => [...ae[ee].steps.map((Qe => `${ee}:${Qe.key}`)), `${ee}:done`]))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);