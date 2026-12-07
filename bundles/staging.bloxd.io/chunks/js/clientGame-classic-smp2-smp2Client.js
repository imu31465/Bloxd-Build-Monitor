export const id = 15;
export const ids = [15];
export const modules = {
  43073: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb,
      f: () => Sb,
      h: () => rb
    });
    var Yb = Qb(43082),
      Vb = Qb(30);
    const Hb = "smp2OnboardingView",
      Sb = 5e3;
    class rb {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(bb) {
        let [Lb, Qb, Vb] = bb;
        const Hb = Yb.e[Lb];
        if (void 0 === Hb) return;
        const {
          title: Sb,
          steps: rb
        } = Yb.d[Hb];
        this.YF({
          ...this.view,
          path: Qb < rb.length ? {
            title: Sb,
            steps: rb,
            step: Qb,
            progress: Vb
          } : null
        })
      }
      receiveReward(bb) {
        let [Lb, Qb] = bb;
        const Vb = Yb.f[Lb];
        if (void 0 !== Vb && !this.seenRewardIds.has(Qb)) {
          var Hb;
          if (this.seenRewardIds.add(Qb), this.queued.push({
              ...Vb,
              id: Qb
            }), null === this.view.reward) this.YF({
            ...this.view,
            reward: null !== (Hb = this.queued.shift()) && void 0 !== Hb ? Hb : null
          });
          this.runTimers()
        }
      }
      setShowing(bb) {
        this.showing = bb, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var bb;
          this.rewardTimer = null, this.YF({
            ...this.view,
            reward: null !== (bb = this.queued.shift()) && void 0 !== bb ? bb : null
          }), this.runTimers()
        }), Sb)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      YF(bb) {
        this.view = bb, Vb.i.YF(Hb, bb)
      }
    }
  },
  43070: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      makeSmp2ClientGame: () => Fb
    });
    var Yb = Qb(73);
    const Vb = "smp2FirstSpawn",
      Hb = "smp2Path",
      Sb = "smp2Reward";
    var rb = Qb(2081),
      fb = Qb(4332),
      mb = Qb(3852),
      Ab = Qb(43073);

    function Fb() {
      let bb = !1,
        Lb = !1,
        Fb = "loading",
        wb = !1;
      const Xb = () => {
          !bb || Lb || wb || "loading" === Fb || (Lb = !0, (0, rb.e)({
            id: "smp2.first_spawn",
            value: Fb
          }))
        },
        Gb = new Ab.h;
      let Tb = null;
      return {
        onCreate: () => {
          Qb.e(186).then((() => Qb(57377))).then((bb => {
            let {
              Smp2OnboardingUi: Lb
            } = bb;
            wb || (Tb = (0, mb.J)((0, Yb.createElement)(Lb, {
              store: Gb
            })), Fb = "cards")
          })).catch((bb => {
            wb || (Fb = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, fb.e)(bb) ? " (chunk load failed)" : ""), bb))
          })).finally(Xb)
        },
        onClose: () => {
          var bb;
          "loading" === Fb && (Fb = "no_cards"), Xb(), wb = !0, null === (bb = Tb) || void 0 === bb || bb(), Gb.dispose()
        },
        onReceivedMessageFromServer: (Lb, Qb) => {
          Lb === Vb ? (bb = !0, Xb()) : Lb === Hb ? Gb.receivePath(Qb) : Lb === Sb && Gb.receiveReward(Qb)
        }
      }
    }
  },
  43082: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb,
      e: () => Yb,
      f: () => rb,
      g: () => Sb
    });
    const Yb = ["starter_path", "portal_first"],
      Vb = "Iron Pickaxe",
      Hb = {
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

    function Sb(bb) {
      return "logs" === bb.goal ? bb.amount : 1
    }
    const rb = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${Vb} is waiting for you`,
      icon: Vb
    }, {
      title: "Welcome back!",
      text: `Here's your ${Vb}`,
      icon: Vb
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    Yb.flatMap((bb => [...Hb[bb].steps.map((Lb => `${bb}:${Lb.key}`)), `${bb}:done`]))
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);