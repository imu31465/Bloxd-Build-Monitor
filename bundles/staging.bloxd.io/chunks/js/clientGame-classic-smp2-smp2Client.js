export const id = 13;
export const ids = [13];
export const modules = {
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