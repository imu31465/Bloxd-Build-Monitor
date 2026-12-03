export const id = 15;
export const ids = [15];
export const modules = {
  42595: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI,
      d: () => eI,
      h: () => gI
    });
    var WI = sI(42603),
      QI = sI(35);
    const TI = "smp2OnboardingView",
      eI = 5e3;
    class gI {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(II) {
        let [RI, sI, QI] = II;
        const TI = WI.c[RI];
        if (void 0 === TI) return;
        const {
          title: eI,
          steps: gI
        } = WI.b[TI];
        this.QA({
          ...this.view,
          path: sI < gI.length ? {
            title: eI,
            steps: gI,
            step: sI,
            progress: QI
          } : null
        })
      }
      receiveReward(II) {
        let [RI, sI] = II;
        const QI = WI.e[RI];
        if (void 0 !== QI && !this.seenRewardIds.has(sI)) {
          var TI;
          if (this.seenRewardIds.add(sI), this.queued.push({
              ...QI,
              id: sI
            }), null === this.view.reward) this.QA({
            ...this.view,
            reward: null !== (TI = this.queued.shift()) && void 0 !== TI ? TI : null
          });
          this.runTimers()
        }
      }
      setShowing(II) {
        this.showing = II, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var II;
          this.rewardTimer = null, this.QA({
            ...this.view,
            reward: null !== (II = this.queued.shift()) && void 0 !== II ? II : null
          }), this.runTimers()
        }), eI)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      QA(II) {
        this.view = II, QI.m.QA(TI, II)
      }
    }
  },
  42586: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      makeSmp2ClientGame: () => AI
    });
    var WI = sI(73);
    const QI = "smp2FirstSpawn",
      TI = "smp2Path",
      eI = "smp2Reward";
    var gI = sI(2104),
      MI = sI(4190),
      OI = sI(3878),
      lI = sI(42595);

    function AI() {
      let II = !1,
        RI = !1,
        AI = "loading",
        cI = !1;
      const zI = () => {
          !II || RI || cI || "loading" === AI || (RI = !0, (0, gI.e)({
            id: "smp2.first_spawn",
            value: AI
          }))
        },
        JI = new lI.h;
      let qI = null;
      return {
        onCreate: () => {
          sI.e(182).then((() => sI(56641))).then((II => {
            let {
              Smp2OnboardingUi: RI
            } = II;
            cI || (qI = (0, OI.N)((0, WI.createElement)(RI, {
              store: JI
            })), AI = "cards")
          })).catch((II => {
            cI || (AI = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, MI.f)(II) ? " (chunk load failed)" : ""), II))
          })).finally(zI)
        },
        onClose: () => {
          var II;
          "loading" === AI && (AI = "no_cards"), zI(), cI = !0, null === (II = qI) || void 0 === II || II(), JI.dispose()
        },
        onReceivedMessageFromServer: (RI, sI) => {
          RI === QI ? (II = !0, zI()) : RI === TI ? JI.receivePath(sI) : RI === eI && JI.receiveReward(sI)
        }
      }
    }
  },
  42603: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI,
      c: () => WI,
      e: () => gI,
      i: () => eI
    });
    const WI = ["starter_path", "portal_first"],
      QI = "Iron Pickaxe",
      TI = {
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

    function eI(II) {
      return "logs" === II.goal ? II.amount : 1
    }
    const gI = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${QI} is waiting for you`,
      icon: QI
    }, {
      title: "Welcome back!",
      text: `Here's your ${QI}`,
      icon: QI
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    WI.flatMap((II => [...TI[II].steps.map((RI => `${II}:${RI.key}`)), `${II}:done`]))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);