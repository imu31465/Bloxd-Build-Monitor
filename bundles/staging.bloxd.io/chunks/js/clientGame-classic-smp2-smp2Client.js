export const id = 16;
export const ids = [16];
export const modules = {
  65355: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => zO,
      c: () => nO,
      e: () => dO
    });
    var kO = EO(65358),
      LO = EO(24);
    const zO = "smp2OnboardingView",
      nO = 5e3;
    class dO {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(OO) {
        let [yO, EO, LO] = OO;
        const zO = kO.g[yO];
        if (void 0 === zO) return;
        const {
          title: nO,
          steps: dO
        } = kO.c[zO];
        this.Bh({
          ...this.view,
          path: EO < dO.length ? {
            title: nO,
            steps: dO,
            step: EO,
            progress: LO
          } : null
        })
      }
      receiveReward(OO) {
        let [yO, EO] = OO;
        const LO = kO.h[yO];
        if (void 0 !== LO && !this.seenRewardIds.has(EO)) {
          var zO;
          if (this.seenRewardIds.add(EO), this.queued.push({
              ...LO,
              id: EO
            }), null === this.view.reward) this.Bh({
            ...this.view,
            reward: null !== (zO = this.queued.shift()) && void 0 !== zO ? zO : null
          });
          this.runTimers()
        }
      }
      setShowing(OO) {
        this.showing = OO, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var OO;
          this.rewardTimer = null, this.Bh({
            ...this.view,
            reward: null !== (OO = this.queued.shift()) && void 0 !== OO ? OO : null
          }), this.runTimers()
        }), nO)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Bh(OO) {
        this.view = OO, LO.l.Bh(zO, OO)
      }
    }
  },
  65348: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      makeSmp2ClientGame: () => hO
    });
    var kO = EO(58);
    const LO = "smp2FirstSpawn",
      zO = "smp2Path",
      nO = "smp2Reward";
    var dO = EO(2061),
      BO = EO(4618),
      HO = EO(4114),
      QO = EO(65355);

    function hO() {
      let OO = !1,
        yO = !1,
        hO = "loading",
        VO = !1;
      const tO = () => {
          !OO || yO || VO || "loading" === hO || (yO = !0, (0, dO.g)({
            id: "smp2.first_spawn",
            value: hO
          }))
        },
        gO = new QO.e;
      let wO = null;
      return {
        onCreate: () => {
          EO.e(204).then((() => EO(67689))).then((OO => {
            let {
              Smp2OnboardingUi: yO
            } = OO;
            VO || (wO = (0, HO.S)((0, kO.createElement)(yO, {
              store: gO
            })), hO = "cards")
          })).catch((OO => {
            VO || (hO = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, BO.g)(OO) ? " (chunk load failed)" : ""), OO))
          })).finally(tO)
        },
        onClose: () => {
          var OO;
          "loading" === hO && (hO = "no_cards"), tO(), VO = !0, null === (OO = wO) || void 0 === OO || OO(), gO.dispose()
        },
        onReceivedMessageFromServer: (yO, EO) => {
          yO === LO ? (OO = !0, tO()) : yO === zO ? gO.receivePath(EO) : yO === nO && gO.receiveReward(EO)
        }
      }
    }
  },
  65358: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO,
      g: () => kO,
      h: () => dO,
      k: () => nO
    });
    const kO = ["starter_path", "portal_first"],
      LO = "Iron Pickaxe",
      zO = {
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

    function nO(OO) {
      return "logs" === OO.goal ? OO.amount : 1
    }
    const dO = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${LO} is waiting for you`,
      icon: LO
    }, {
      title: "Welcome back!",
      text: `Here's your ${LO}`,
      icon: LO
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    kO.flatMap((OO => [...zO[OO].steps.map((yO => `${OO}:${yO.key}`)), `${OO}:done`]))
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);