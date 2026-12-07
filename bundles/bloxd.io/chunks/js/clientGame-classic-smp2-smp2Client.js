export const id = 15;
export const ids = [15];
export const modules = {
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