export const id = 16;
export const ids = [16];
export const modules = {
  64316: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx,
      f: () => Bx,
      h: () => ox
    });
    var Kx = Hx(64324),
      rx = Hx(30);
    const vx = "smp2OnboardingView",
      Bx = 5e3;
    class ox {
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
        let [Ex, Hx, rx] = xx;
        const vx = Kx.d[Ex];
        if (void 0 === vx) return;
        const {
          title: Bx,
          steps: ox
        } = Kx.c[vx];
        this.ap({
          ...this.view,
          path: Hx < ox.length ? {
            title: Bx,
            steps: ox,
            step: Hx,
            progress: rx
          } : null
        })
      }
      receiveReward(xx) {
        let [Ex, Hx] = xx;
        const rx = Kx.g[Ex];
        if (void 0 !== rx && !this.seenRewardIds.has(Hx)) {
          var vx;
          if (this.seenRewardIds.add(Hx), this.queued.push({
              ...rx,
              id: Hx
            }), null === this.view.reward) this.ap({
            ...this.view,
            reward: null !== (vx = this.queued.shift()) && void 0 !== vx ? vx : null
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
          this.rewardTimer = null, this.ap({
            ...this.view,
            reward: null !== (xx = this.queued.shift()) && void 0 !== xx ? xx : null
          }), this.runTimers()
        }), Bx)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      ap(xx) {
        this.view = xx, rx.l.ap(vx, xx)
      }
    }
  },
  64312: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      makeSmp2ClientGame: () => px
    });
    var Kx = Hx(76);
    const rx = "smp2FirstSpawn",
      vx = "smp2Path",
      Bx = "smp2Reward";
    var ox = Hx(2087),
      fx = Hx(4548),
      cx = Hx(4058),
      Tx = Hx(64316);

    function px() {
      let xx = !1,
        Ex = !1,
        px = "loading",
        hx = !1;
      const Px = () => {
          !xx || Ex || hx || "loading" === px || (Ex = !0, (0, ox.i)({
            id: "smp2.first_spawn",
            value: px
          }))
        },
        Zx = new Tx.h;
      let jx = null;
      return {
        onCreate: () => {
          Hx.e(201).then((() => Hx(66727))).then((xx => {
            let {
              Smp2OnboardingUi: Ex
            } = xx;
            hx || (jx = (0, cx.O)((0, Kx.createElement)(Ex, {
              store: Zx
            })), px = "cards")
          })).catch((xx => {
            hx || (px = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, fx.h)(xx) ? " (chunk load failed)" : ""), xx))
          })).finally(Px)
        },
        onClose: () => {
          var xx;
          "loading" === px && (px = "no_cards"), Px(), hx = !0, null === (xx = jx) || void 0 === xx || xx(), Zx.dispose()
        },
        onReceivedMessageFromServer: (Ex, Hx) => {
          Ex === rx ? (xx = !0, Px()) : Ex === vx ? Zx.receivePath(Hx) : Ex === Bx && Zx.receiveReward(Hx)
        }
      }
    }
  },
  64324: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx,
      d: () => Kx,
      g: () => ox,
      k: () => Bx
    });
    const Kx = ["starter_path", "portal_first"],
      rx = "Iron Pickaxe",
      vx = {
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

    function Bx(xx) {
      return "logs" === xx.goal ? xx.amount : 1
    }
    const ox = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${rx} is waiting for you`,
      icon: rx
    }, {
      title: "Welcome back!",
      text: `Here's your ${rx}`,
      icon: rx
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    Kx.flatMap((xx => [...vx[xx].steps.map((Ex => `${xx}:${Ex.key}`)), `${xx}:done`]))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);