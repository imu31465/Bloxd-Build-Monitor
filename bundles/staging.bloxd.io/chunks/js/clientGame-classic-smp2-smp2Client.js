export const id = 13;
export const ids = [13];
export const modules = {
  40787: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt,
      f: () => Wt,
      j: () => Dt
    });
    var dt = bt(40795),
      qt = bt(19);
    const Kt = "smp2OnboardingView",
      Wt = 5e3;
    class Dt {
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
        let [jt, bt, qt] = tt;
        const Kt = dt.f[jt];
        if (void 0 === Kt) return;
        const {
          title: Wt,
          steps: Dt
        } = dt.c[Kt];
        this.kC({
          ...this.view,
          path: bt < Dt.length ? {
            title: Wt,
            steps: Dt,
            step: bt,
            progress: qt
          } : null
        })
      }
      receiveReward(tt) {
        let [jt, bt] = tt;
        const qt = dt.j[jt];
        if (void 0 !== qt && !this.seenRewardIds.has(bt)) {
          var Kt;
          if (this.seenRewardIds.add(bt), this.queued.push({
              ...qt,
              id: bt
            }), null === this.view.reward) this.kC({
            ...this.view,
            reward: null !== (Kt = this.queued.shift()) && void 0 !== Kt ? Kt : null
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
          this.rewardTimer = null, this.kC({
            ...this.view,
            reward: null !== (tt = this.queued.shift()) && void 0 !== tt ? tt : null
          }), this.runTimers()
        }), Wt)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      kC(tt) {
        this.view = tt, qt.k.kC(Kt, tt)
      }
    }
  },
  40779: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      makeSmp2ClientGame: () => Vt
    });
    var dt = bt(44);
    const qt = "smp2FirstSpawn",
      Kt = "smp2Path",
      Wt = "smp2Reward";
    var Dt = bt(1791),
      Qt = bt(3702),
      Ct = bt(3398),
      Jt = bt(40787);

    function Vt() {
      let tt = !1,
        jt = !1,
        Vt = "loading",
        pt = !1;
      const It = () => {
          !tt || jt || pt || "loading" === Vt || (jt = !0, (0, Dt.e)({
            id: "smp2.first_spawn",
            value: Vt
          }))
        },
        Tt = new Jt.j;
      let nt = null;
      return {
        onCreate: () => {
          bt.e(182).then((() => bt(54133))).then((tt => {
            let {
              Smp2OnboardingUi: jt
            } = tt;
            pt || (nt = (0, Ct.K)((0, dt.createElement)(jt, {
              store: Tt
            })), Vt = "cards")
          })).catch((tt => {
            pt || (Vt = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Qt.g)(tt) ? " (chunk load failed)" : ""), tt))
          })).finally(It)
        },
        onClose: () => {
          var tt;
          "loading" === Vt && (Vt = "no_cards"), It(), pt = !0, null === (tt = nt) || void 0 === tt || tt(), Tt.dispose()
        },
        onReceivedMessageFromServer: (jt, bt) => {
          jt === qt ? (tt = !0, It()) : jt === Kt ? Tt.receivePath(bt) : jt === Wt && Tt.receiveReward(bt)
        }
      }
    }
  },
  40795: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt,
      f: () => dt,
      j: () => Dt,
      k: () => Wt
    });
    const dt = ["starter_path", "portal_first"],
      qt = "Iron Pickaxe",
      Kt = {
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

    function Wt(tt) {
      return "logs" === tt.goal ? tt.amount : 1
    }
    const Dt = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${qt} is waiting for you`,
      icon: qt
    }, {
      title: "Welcome back!",
      text: `Here's your ${qt}`,
      icon: qt
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    dt.flatMap((tt => [...Kt[tt].steps.map((jt => `${tt}:${jt.key}`)), `${tt}:done`]))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);