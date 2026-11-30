export const id = 13;
export const ids = [13];
export const modules = {
  41358: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds,
      f: () => Ks,
      g: () => ls
    });
    var Ts = fs(41367),
      ws = fs(28);
    const Ds = "smp2OnboardingView",
      Ks = 5e3;
    class ls {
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
        let [Qs, fs, ws] = ss;
        const Ds = Ts.e[Qs];
        if (void 0 === Ds) return;
        const {
          title: Ks,
          steps: ls
        } = Ts.c[Ds];
        this.oU({
          ...this.view,
          path: fs < ls.length ? {
            title: Ks,
            steps: ls,
            step: fs,
            progress: ws
          } : null
        })
      }
      receiveReward(ss) {
        let [Qs, fs] = ss;
        const ws = Ts.g[Qs];
        if (void 0 !== ws && !this.seenRewardIds.has(fs)) {
          var Ds;
          if (this.seenRewardIds.add(fs), this.queued.push({
              ...ws,
              id: fs
            }), null === this.view.reward) this.oU({
            ...this.view,
            reward: null !== (Ds = this.queued.shift()) && void 0 !== Ds ? Ds : null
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
          this.rewardTimer = null, this.oU({
            ...this.view,
            reward: null !== (ss = this.queued.shift()) && void 0 !== ss ? ss : null
          }), this.runTimers()
        }), Ks)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      oU(ss) {
        this.view = ss, ws.k.oU(Ds, ss)
      }
    }
  },
  41356: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      makeSmp2ClientGame: () => Hs
    });
    var Ts = fs(53);
    const ws = "smp2FirstSpawn",
      Ds = "smp2Path",
      Ks = "smp2Reward";
    var ls = fs(1820),
      Fs = fs(3847),
      vs = fs(3551),
      Us = fs(41358);

    function Hs() {
      let ss = !1,
        Qs = !1,
        Hs = "loading",
        as = !1;
      const Bs = () => {
          !ss || Qs || as || "loading" === Hs || (Qs = !0, (0, ls.d)({
            id: "smp2.first_spawn",
            value: Hs
          }))
        },
        Os = new Us.g;
      let As = null;
      return {
        onCreate: () => {
          fs.e(178).then((() => fs(54606))).then((ss => {
            let {
              Smp2OnboardingUi: Qs
            } = ss;
            as || (As = (0, vs.L)((0, Ts.createElement)(Qs, {
              store: Os
            })), Hs = "cards")
          })).catch((ss => {
            as || (Hs = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Fs.i)(ss) ? " (chunk load failed)" : ""), ss))
          })).finally(Bs)
        },
        onClose: () => {
          var ss;
          "loading" === Hs && (Hs = "no_cards"), Bs(), as = !0, null === (ss = As) || void 0 === ss || ss(), Os.dispose()
        },
        onReceivedMessageFromServer: (Qs, fs) => {
          Qs === ws ? (ss = !0, Bs()) : Qs === Ds ? Os.receivePath(fs) : Qs === Ks && Os.receiveReward(fs)
        }
      }
    }
  },
  41367: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ds,
      e: () => Ts,
      g: () => ls,
      k: () => Ks
    });
    const Ts = ["starter_path", "portal_first"],
      ws = "Iron Pickaxe",
      Ds = {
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

    function Ks(ss) {
      return "logs" === ss.goal ? ss.amount : 1
    }
    const ls = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${ws} is waiting for you`,
      icon: ws
    }, {
      title: "Welcome back!",
      text: `Here's your ${ws}`,
      icon: ws
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    Ts.flatMap((ss => [...Ds[ss].steps.map((Qs => `${ss}:${Qs.key}`)), `${ss}:done`]))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);