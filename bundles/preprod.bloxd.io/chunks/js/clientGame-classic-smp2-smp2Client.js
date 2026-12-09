export const id = 15;
export const ids = [15];
export const modules = {
  43755: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At,
      f: () => bt,
      i: () => Ut
    });
    var Lt = ht(43762),
      Rt = ht(26);
    const At = "smp2OnboardingView",
      bt = 5e3;
    class Ut {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(tt) {
        let [pt, ht, Rt] = tt;
        const At = Lt.d[pt];
        if (void 0 === At) return;
        const {
          title: bt,
          steps: Ut
        } = Lt.c[At];
        this.bm({
          ...this.view,
          path: ht < Ut.length ? {
            title: bt,
            steps: Ut,
            step: ht,
            progress: Rt
          } : null
        })
      }
      receiveReward(tt) {
        let [pt, ht] = tt;
        const Rt = Lt.f[pt];
        if (void 0 !== Rt && !this.seenRewardIds.has(ht)) {
          var At;
          if (this.seenRewardIds.add(ht), this.queued.push({
              ...Rt,
              id: ht
            }), null === this.view.reward) this.bm({
            ...this.view,
            reward: null !== (At = this.queued.shift()) && void 0 !== At ? At : null
          });
          this.runTimers()
        }
      }
      setShowing(tt) {
        this.showing = tt, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var tt;
          this.rewardTimer = null, this.bm({
            ...this.view,
            reward: null !== (tt = this.queued.shift()) && void 0 !== tt ? tt : null
          }), this.runTimers()
        }), bt)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      bm(tt) {
        this.view = tt, Rt.m.bm(At, tt)
      }
    }
  },
  43752: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      makeSmp2ClientGame: () => mt
    });
    var Lt = ht(64);
    const Rt = "smp2FirstSpawn",
      At = "smp2Path",
      bt = "smp2Reward";
    var Ut = ht(2066),
      Gt = ht(4455),
      et = ht(3981),
      kt = ht(43755);

    function mt() {
      let tt = !1,
        pt = !1,
        mt = "loading",
        Tt = !1;
      const Ot = () => {
          !tt || pt || Tt || "loading" === mt || (pt = !0, (0, Ut.g)({
            id: "smp2.first_spawn",
            value: mt
          }))
        },
        rt = new kt.i;
      let ft = null;
      return {
        onCreate: () => {
          ht.e(187).then((() => ht(57923))).then((tt => {
            let {
              Smp2OnboardingUi: pt
            } = tt;
            Tt || (ft = (0, et.L)((0, Lt.createElement)(pt, {
              store: rt
            })), mt = "cards")
          })).catch((tt => {
            Tt || (mt = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Gt.f)(tt) ? " (chunk load failed)" : ""), tt))
          })).finally(Ot)
        },
        onClose: () => {
          var tt;
          "loading" === mt && (mt = "no_cards"), Ot(), Tt = !0, null === (tt = ft) || void 0 === tt || tt(), rt.dispose()
        },
        onReceivedMessageFromServer: (pt, ht) => {
          pt === Rt ? (tt = !0, Ot()) : pt === At ? rt.receivePath(ht) : pt === bt && rt.receiveReward(ht)
        }
      }
    }
  },
  43762: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At,
      d: () => Lt,
      f: () => Ut,
      j: () => bt
    });
    const Lt = ["starter_path", "portal_first"],
      Rt = "Iron Pickaxe",
      At = {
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

    function bt(tt) {
      return "logs" === tt.goal ? tt.amount : 1
    }
    const Ut = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${Rt} is waiting for you`,
      icon: Rt
    }, {
      title: "Welcome back!",
      text: `Here's your ${Rt}`,
      icon: Rt
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    Lt.flatMap((tt => [...At[tt].steps.map((pt => `${tt}:${pt.key}`)), `${tt}:done`]))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);