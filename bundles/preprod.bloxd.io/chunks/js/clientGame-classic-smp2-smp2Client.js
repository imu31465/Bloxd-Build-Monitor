export const id = 16;
export const ids = [16];
export const modules = {
  66071: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ye,
      d: () => Ye,
      f: () => te
    });
    var Me = Ne(66079),
      qe = Ne(29);
    const ye = "smp2OnboardingView",
      Ye = 5e3;
    class te {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(ee) {
        let [Pe, Ne, qe] = ee;
        const ye = Me.h[Pe];
        if (void 0 === ye) return;
        const {
          title: Ye,
          steps: te
        } = Me.d[ye];
        this.Dx({
          ...this.view,
          path: Ne < te.length ? {
            title: Ye,
            steps: te,
            step: Ne,
            progress: qe
          } : null
        })
      }
      receiveReward(ee) {
        let [Pe, Ne] = ee;
        const qe = Me.l[Pe];
        if (void 0 !== qe && !this.seenRewardIds.has(Ne)) {
          var ye;
          if (this.seenRewardIds.add(Ne), this.queued.push({
              ...qe,
              id: Ne
            }), null === this.view.reward) this.Dx({
            ...this.view,
            reward: null !== (ye = this.queued.shift()) && void 0 !== ye ? ye : null
          });
          this.runTimers()
        }
      }
      setShowing(ee) {
        this.showing = ee, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var ee;
          this.rewardTimer = null, this.Dx({
            ...this.view,
            reward: null !== (ee = this.queued.shift()) && void 0 !== ee ? ee : null
          }), this.runTimers()
        }), Ye)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Dx(ee) {
        this.view = ee, qe.l.Dx(ye, ee)
      }
    }
  },
  66067: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      makeSmp2ClientGame: () => xe
    });
    var Me = Ne(64);
    const qe = "smp2FirstSpawn",
      ye = "smp2Path",
      Ye = "smp2Reward";
    var te = Ne(2308),
      le = Ne(4915),
      se = Ne(4286),
      Qe = Ne(66071);

    function xe() {
      let ee = !1,
        Pe = !1,
        xe = "loading",
        Re = !1;
      const Le = () => {
          !ee || Pe || Re || "loading" === xe || (Pe = !0, (0, te.h)({
            id: "smp2.first_spawn",
            value: xe
          }))
        },
        me = new Qe.f;
      let he = null;
      return {
        onCreate: () => {
          Ne.e(223).then((() => Ne(68512))).then((ee => {
            let {
              Smp2OnboardingUi: Pe
            } = ee;
            Re || (he = (0, se.P)((0, Me.createElement)(Pe, {
              store: me
            })), xe = "cards")
          })).catch((ee => {
            Re || (xe = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, le.g)(ee) ? " (chunk load failed)" : ""), ee))
          })).finally(Le)
        },
        onClose: () => {
          var ee;
          "loading" === xe && (xe = "no_cards"), Le(), Re = !0, null === (ee = he) || void 0 === ee || ee(), me.dispose()
        },
        onReceivedMessageFromServer: (Pe, Ne) => {
          Pe === qe ? (ee = !0, Le()) : Pe === ye ? me.receivePath(Ne) : Pe === Ye && me.receiveReward(Ne)
        }
      }
    }
  },
  66079: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye,
      h: () => Me,
      l: () => te,
      p: () => Ye
    });
    const Me = ["starter_path", "portal_first"],
      qe = "Iron Pickaxe",
      ye = {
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

    function Ye(ee) {
      return "logs" === ee.goal ? ee.amount : 1
    }
    const te = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${qe} is waiting for you`,
      icon: qe
    }, {
      title: "Welcome back!",
      text: `Here's your ${qe}`,
      icon: qe
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    Me.flatMap((ee => [...ye[ee].steps.map((Pe => `${ee}:${Pe.key}`)), `${ee}:done`]))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);