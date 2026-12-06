export const id = 15;
export const ids = [15];
export const modules = {
  42556: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es,
      d: () => Ps,
      e: () => Os
    });
    var ks = ts(42565),
      os = ts(14);
    const Es = "smp2OnboardingView",
      Ps = 5e3;
    class Os {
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
        let [Cs, ts, os] = ss;
        const Es = ks.e[Cs];
        if (void 0 === Es) return;
        const {
          title: Ps,
          steps: Os
        } = ks.d[Es];
        this.vx({
          ...this.view,
          path: ts < Os.length ? {
            title: Ps,
            steps: Os,
            step: ts,
            progress: os
          } : null
        })
      }
      receiveReward(ss) {
        let [Cs, ts] = ss;
        const os = ks.f[Cs];
        if (void 0 !== os && !this.seenRewardIds.has(ts)) {
          var Es;
          if (this.seenRewardIds.add(ts), this.queued.push({
              ...os,
              id: ts
            }), null === this.view.reward) this.vx({
            ...this.view,
            reward: null !== (Es = this.queued.shift()) && void 0 !== Es ? Es : null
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
          this.rewardTimer = null, this.vx({
            ...this.view,
            reward: null !== (ss = this.queued.shift()) && void 0 !== ss ? ss : null
          }), this.runTimers()
        }), Ps)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      vx(ss) {
        this.view = ss, os.j.vx(Es, ss)
      }
    }
  },
  42551: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      makeSmp2ClientGame: () => xs
    });
    var ks = ts(49);
    const os = "smp2FirstSpawn",
      Es = "smp2Path",
      Ps = "smp2Reward";
    var Os = ts(2009),
      zs = ts(4191),
      hs = ts(3865),
      ps = ts(42556);

    function xs() {
      let ss = !1,
        Cs = !1,
        xs = "loading",
        Ds = !1;
      const qs = () => {
          !ss || Cs || Ds || "loading" === xs || (Cs = !0, (0, Os.f)({
            id: "smp2.first_spawn",
            value: xs
          }))
        },
        fs = new ps.e;
      let Hs = null;
      return {
        onCreate: () => {
          ts.e(182).then((() => ts(56640))).then((ss => {
            let {
              Smp2OnboardingUi: Cs
            } = ss;
            Ds || (Hs = (0, hs.S)((0, ks.createElement)(Cs, {
              store: fs
            })), xs = "cards")
          })).catch((ss => {
            Ds || (xs = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, zs.f)(ss) ? " (chunk load failed)" : ""), ss))
          })).finally(qs)
        },
        onClose: () => {
          var ss;
          "loading" === xs && (xs = "no_cards"), qs(), Ds = !0, null === (ss = Hs) || void 0 === ss || ss(), fs.dispose()
        },
        onReceivedMessageFromServer: (Cs, ts) => {
          Cs === os ? (ss = !0, qs()) : Cs === Es ? fs.receivePath(ts) : Cs === Ps && fs.receiveReward(ts)
        }
      }
    }
  },
  42565: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es,
      e: () => ks,
      f: () => Os,
      h: () => Ps
    });
    const ks = ["starter_path", "portal_first"],
      os = "Iron Pickaxe",
      Es = {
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

    function Ps(ss) {
      return "logs" === ss.goal ? ss.amount : 1
    }
    const Os = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${os} is waiting for you`,
      icon: os
    }, {
      title: "Welcome back!",
      text: `Here's your ${os}`,
      icon: os
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    ks.flatMap((ss => [...Es[ss].steps.map((Cs => `${ss}:${Cs.key}`)), `${ss}:done`]))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);