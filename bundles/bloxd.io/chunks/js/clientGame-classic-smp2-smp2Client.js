export const id = 15;
export const ids = [15];
export const modules = {
  43432: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs,
      d: () => Es,
      h: () => Ks
    });
    var us = Gs(43434),
      ns = Gs(25);
    const cs = "smp2OnboardingView",
      Es = 5e3;
    class Ks {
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
        let [ws, Gs, ns] = ss;
        const cs = us.i[ws];
        if (void 0 === cs) return;
        const {
          title: Es,
          steps: Ks
        } = us.e[cs];
        this.bo({
          ...this.view,
          path: Gs < Ks.length ? {
            title: Es,
            steps: Ks,
            step: Gs,
            progress: ns
          } : null
        })
      }
      receiveReward(ss) {
        let [ws, Gs] = ss;
        const ns = us.k[ws];
        if (void 0 !== ns && !this.seenRewardIds.has(Gs)) {
          var cs;
          if (this.seenRewardIds.add(Gs), this.queued.push({
              ...ns,
              id: Gs
            }), null === this.view.reward) this.bo({
            ...this.view,
            reward: null !== (cs = this.queued.shift()) && void 0 !== cs ? cs : null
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
          this.rewardTimer = null, this.bo({
            ...this.view,
            reward: null !== (ss = this.queued.shift()) && void 0 !== ss ? ss : null
          }), this.runTimers()
        }), Es)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      bo(ss) {
        this.view = ss, ns.j.bo(cs, ss)
      }
    }
  },
  43425: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      makeSmp2ClientGame: () => Us
    });
    var us = Gs(67);
    const ns = "smp2FirstSpawn",
      cs = "smp2Path",
      Es = "smp2Reward";
    var Ks = Gs(2010),
      bs = Gs(4428),
      os = Gs(3925),
      Zs = Gs(43432);

    function Us() {
      let ss = !1,
        ws = !1,
        Us = "loading",
        Ps = !1;
      const xs = () => {
          !ss || ws || Ps || "loading" === Us || (ws = !0, (0, Ks.d)({
            id: "smp2.first_spawn",
            value: Us
          }))
        },
        qs = new Zs.h;
      let ks = null;
      return {
        onCreate: () => {
          Gs.e(187).then((() => Gs(57635))).then((ss => {
            let {
              Smp2OnboardingUi: ws
            } = ss;
            Ps || (ks = (0, os.Z)((0, us.createElement)(ws, {
              store: qs
            })), Us = "cards")
          })).catch((ss => {
            Ps || (Us = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, bs.g)(ss) ? " (chunk load failed)" : ""), ss))
          })).finally(xs)
        },
        onClose: () => {
          var ss;
          "loading" === Us && (Us = "no_cards"), xs(), Ps = !0, null === (ss = ks) || void 0 === ss || ss(), qs.dispose()
        },
        onReceivedMessageFromServer: (ws, Gs) => {
          ws === ns ? (ss = !0, xs()) : ws === cs ? qs.receivePath(Gs) : ws === Es && qs.receiveReward(Gs)
        }
      }
    }
  },
  43434: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs,
      i: () => us,
      k: () => Ks,
      m: () => Es
    });
    const us = ["starter_path", "portal_first"],
      ns = "Iron Pickaxe",
      cs = {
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

    function Es(ss) {
      return "logs" === ss.goal ? ss.amount : 1
    }
    const Ks = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${ns} is waiting for you`,
      icon: ns
    }, {
      title: "Welcome back!",
      text: `Here's your ${ns}`,
      icon: ns
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    us.flatMap((ss => [...cs[ss].steps.map((ws => `${ss}:${ws.key}`)), `${ss}:done`]))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);