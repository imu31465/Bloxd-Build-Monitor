export const id = 16;
export const ids = [16];
export const modules = {
  66655: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO,
      f: () => IO,
      h: () => uO
    });
    var TO = MO(66659),
      SO = MO(18);
    const HO = "smp2OnboardingView",
      IO = 5e3;
    class uO {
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
        let [DO, MO, SO] = OO;
        const HO = TO.f[DO];
        if (void 0 === HO) return;
        const {
          title: IO,
          steps: uO
        } = TO.c[HO];
        this.kL({
          ...this.view,
          path: MO < uO.length ? {
            title: IO,
            steps: uO,
            step: MO,
            progress: SO
          } : null
        })
      }
      receiveReward(OO) {
        let [DO, MO] = OO;
        const SO = TO.h[DO];
        if (void 0 !== SO && !this.seenRewardIds.has(MO)) {
          var HO;
          if (this.seenRewardIds.add(MO), this.queued.push({
              ...SO,
              id: MO
            }), null === this.view.reward) this.kL({
            ...this.view,
            reward: null !== (HO = this.queued.shift()) && void 0 !== HO ? HO : null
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
          this.rewardTimer = null, this.kL({
            ...this.view,
            reward: null !== (OO = this.queued.shift()) && void 0 !== OO ? OO : null
          }), this.runTimers()
        }), IO)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      kL(OO) {
        this.view = OO, SO.k.kL(HO, OO)
      }
    }
  },
  66647: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      makeSmp2ClientGame: () => LO
    });
    var TO = MO(63);
    const SO = "smp2FirstSpawn",
      HO = "smp2Path",
      IO = "smp2Reward";
    var uO = MO(2218),
      kO = MO(4832),
      aO = MO(4260),
      QO = MO(66655);

    function LO() {
      let OO = !1,
        DO = !1,
        LO = "loading",
        gO = !1;
      const zO = () => {
          !OO || DO || gO || "loading" === LO || (DO = !0, (0, uO.e)({
            id: "smp2.first_spawn",
            value: LO
          }))
        },
        EO = new QO.h;
      let PO = null;
      return {
        onCreate: () => {
          MO.e(223).then((() => MO(68962))).then((OO => {
            let {
              Smp2OnboardingUi: DO
            } = OO;
            gO || (PO = (0, aO.P)((0, TO.createElement)(DO, {
              store: EO
            })), LO = "cards")
          })).catch((OO => {
            gO || (LO = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, kO.g)(OO) ? " (chunk load failed)" : ""), OO))
          })).finally(zO)
        },
        onClose: () => {
          var OO;
          "loading" === LO && (LO = "no_cards"), zO(), gO = !0, null === (OO = PO) || void 0 === OO || OO(), EO.dispose()
        },
        onReceivedMessageFromServer: (DO, MO) => {
          DO === SO ? (OO = !0, zO()) : DO === HO ? EO.receivePath(MO) : DO === IO && EO.receiveReward(MO)
        }
      }
    }
  },
  66659: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => HO,
      f: () => TO,
      h: () => uO,
      l: () => IO
    });
    const TO = ["starter_path", "portal_first"],
      SO = "Iron Pickaxe",
      HO = {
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

    function IO(OO) {
      return "logs" === OO.goal ? OO.amount : 1
    }
    const uO = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${SO} is waiting for you`,
      icon: SO
    }, {
      title: "Welcome back!",
      text: `Here's your ${SO}`,
      icon: SO
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    TO.flatMap((OO => [...HO[OO].steps.map((DO => `${OO}:${DO.key}`)), `${OO}:done`]))
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);