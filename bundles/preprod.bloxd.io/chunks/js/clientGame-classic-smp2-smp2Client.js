export const id = 15;
export const ids = [15];
export const modules = {
  42721: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs,
      d: () => Ys,
      g: () => Xs
    });
    var fs = xs(42723),
      Bs = xs(19);
    const Gs = "smp2OnboardingView",
      Ys = 5e3;
    class Xs {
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
        let [ds, xs, Bs] = ss;
        const Gs = fs.f[ds];
        if (void 0 === Gs) return;
        const {
          title: Ys,
          steps: Xs
        } = fs.b[Gs];
        this.EE({
          ...this.view,
          path: xs < Xs.length ? {
            title: Ys,
            steps: Xs,
            step: xs,
            progress: Bs
          } : null
        })
      }
      receiveReward(ss) {
        let [ds, xs] = ss;
        const Bs = fs.i[ds];
        if (void 0 !== Bs && !this.seenRewardIds.has(xs)) {
          var Gs;
          if (this.seenRewardIds.add(xs), this.queued.push({
              ...Bs,
              id: xs
            }), null === this.view.reward) this.EE({
            ...this.view,
            reward: null !== (Gs = this.queued.shift()) && void 0 !== Gs ? Gs : null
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
          this.rewardTimer = null, this.EE({
            ...this.view,
            reward: null !== (ss = this.queued.shift()) && void 0 !== ss ? ss : null
          }), this.runTimers()
        }), Ys)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      EE(ss) {
        this.view = ss, Bs.k.EE(Gs, ss)
      }
    }
  },
  42716: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      makeSmp2ClientGame: () => Ns
    });
    var fs = xs(66);
    const Bs = "smp2FirstSpawn",
      Gs = "smp2Path",
      Ys = "smp2Reward";
    var Xs = xs(2009),
      rs = xs(4154),
      Es = xs(3872),
      qs = xs(42721);

    function Ns() {
      let ss = !1,
        ds = !1,
        Ns = "loading",
        Ks = !1;
      const ws = () => {
          !ss || ds || Ks || "loading" === Ns || (ds = !0, (0, Xs.f)({
            id: "smp2.first_spawn",
            value: Ns
          }))
        },
        Ls = new qs.g;
      let Vs = null;
      return {
        onCreate: () => {
          xs.e(182).then((() => xs(56663))).then((ss => {
            let {
              Smp2OnboardingUi: ds
            } = ss;
            Ks || (Vs = (0, Es.P)((0, fs.createElement)(ds, {
              store: Ls
            })), Ns = "cards")
          })).catch((ss => {
            Ks || (Ns = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, rs.g)(ss) ? " (chunk load failed)" : ""), ss))
          })).finally(ws)
        },
        onClose: () => {
          var ss;
          "loading" === Ns && (Ns = "no_cards"), ws(), Ks = !0, null === (ss = Vs) || void 0 === ss || ss(), Ls.dispose()
        },
        onReceivedMessageFromServer: (ds, xs) => {
          ds === Bs ? (ss = !0, ws()) : ds === Gs ? Ls.receivePath(xs) : ds === Ys && Ls.receiveReward(xs)
        }
      }
    }
  },
  42723: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs,
      f: () => fs,
      i: () => Xs,
      j: () => Ys
    });
    const fs = ["starter_path", "portal_first"],
      Bs = "Iron Pickaxe",
      Gs = {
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

    function Ys(ss) {
      return "logs" === ss.goal ? ss.amount : 1
    }
    const Xs = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${Bs} is waiting for you`,
      icon: Bs
    }, {
      title: "Welcome back!",
      text: `Here's your ${Bs}`,
      icon: Bs
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    fs.flatMap((ss => [...Gs[ss].steps.map((ds => `${ss}:${ds.key}`)), `${ss}:done`]))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);