export const id = 15;
export const ids = [15];
export const modules = {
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