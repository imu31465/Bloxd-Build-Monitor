export const id = 16;
export const ids = [16];
export const modules = {
  65492: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp,
      g: () => Op,
      i: () => Dp
    });
    var Zp = gp(65495),
      Tp = gp(20);
    const zp = "smp2OnboardingView",
      Op = 5e3;
    class Dp {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(pp) {
        let [op, gp, Tp] = pp;
        const zp = Zp.h[op];
        if (void 0 === zp) return;
        const {
          title: Op,
          steps: Dp
        } = Zp.e[zp];
        this.Zl({
          ...this.view,
          path: gp < Dp.length ? {
            title: Op,
            steps: Dp,
            step: gp,
            progress: Tp
          } : null
        })
      }
      receiveReward(pp) {
        let [op, gp] = pp;
        const Tp = Zp.l[op];
        if (void 0 !== Tp && !this.seenRewardIds.has(gp)) {
          var zp;
          if (this.seenRewardIds.add(gp), this.queued.push({
              ...Tp,
              id: gp
            }), null === this.view.reward) this.Zl({
            ...this.view,
            reward: null !== (zp = this.queued.shift()) && void 0 !== zp ? zp : null
          });
          this.runTimers()
        }
      }
      setShowing(pp) {
        this.showing = pp, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var pp;
          this.rewardTimer = null, this.Zl({
            ...this.view,
            reward: null !== (pp = this.queued.shift()) && void 0 !== pp ? pp : null
          }), this.runTimers()
        }), Op)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Zl(pp) {
        this.view = pp, Tp.e.Zl(zp, pp)
      }
    }
  },
  65484: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      makeSmp2ClientGame: () => lp
    });
    var Zp = gp(64);
    const Tp = "smp2FirstSpawn",
      zp = "smp2Path",
      Op = "smp2Reward";
    var Dp = gp(2246),
      ap = gp(4773),
      Bp = gp(4273),
      Ip = gp(65492);

    function lp() {
      let pp = !1,
        op = !1,
        lp = "loading",
        bp = !1;
      const jp = () => {
          !pp || op || bp || "loading" === lp || (op = !0, (0, Dp.f)({
            id: "smp2.first_spawn",
            value: lp
          }))
        },
        qp = new Ip.i;
      let Cp = null;
      return {
        onCreate: () => {
          gp.e(204).then((() => gp(67828))).then((pp => {
            let {
              Smp2OnboardingUi: op
            } = pp;
            bp || (Cp = (0, Bp.Q)((0, Zp.createElement)(op, {
              store: qp
            })), lp = "cards")
          })).catch((pp => {
            bp || (lp = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, ap.f)(pp) ? " (chunk load failed)" : ""), pp))
          })).finally(jp)
        },
        onClose: () => {
          var pp;
          "loading" === lp && (lp = "no_cards"), jp(), bp = !0, null === (pp = Cp) || void 0 === pp || pp(), qp.dispose()
        },
        onReceivedMessageFromServer: (op, gp) => {
          op === Tp ? (pp = !0, jp()) : op === zp ? qp.receivePath(gp) : op === Op && qp.receiveReward(gp)
        }
      }
    }
  },
  65495: (pp, op, gp) => {
    gp.d(op, {
      e: () => zp,
      h: () => Zp,
      l: () => Dp,
      m: () => Op
    });
    const Zp = ["starter_path", "portal_first"],
      Tp = "Iron Pickaxe",
      zp = {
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

    function Op(pp) {
      return "logs" === pp.goal ? pp.amount : 1
    }
    const Dp = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${Tp} is waiting for you`,
      icon: Tp
    }, {
      title: "Welcome back!",
      text: `Here's your ${Tp}`,
      icon: Tp
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    Zp.flatMap((pp => [...zp[pp].steps.map((op => `${pp}:${op.key}`)), `${pp}:done`]))
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);