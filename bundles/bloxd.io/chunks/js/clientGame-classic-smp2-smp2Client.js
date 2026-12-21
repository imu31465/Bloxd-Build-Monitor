export const id = 16;
export const ids = [16];
export const modules = {
  66369: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Qk,
      g: () => wk,
      j: () => Tk
    });
    var rk = jk(66377),
      Yk = jk(29);
    const Qk = "smp2OnboardingView",
      wk = 5e3;
    class Tk {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(kk) {
        let [Rk, jk, Yk] = kk;
        const Qk = rk.e[Rk];
        if (void 0 === Qk) return;
        const {
          title: wk,
          steps: Tk
        } = rk.b[Qk];
        this.EA({
          ...this.view,
          path: jk < Tk.length ? {
            title: wk,
            steps: Tk,
            step: jk,
            progress: Yk
          } : null
        })
      }
      receiveReward(kk) {
        let [Rk, jk] = kk;
        const Yk = rk.f[Rk];
        if (void 0 !== Yk && !this.seenRewardIds.has(jk)) {
          var Qk;
          if (this.seenRewardIds.add(jk), this.queued.push({
              ...Yk,
              id: jk
            }), null === this.view.reward) this.EA({
            ...this.view,
            reward: null !== (Qk = this.queued.shift()) && void 0 !== Qk ? Qk : null
          });
          this.runTimers()
        }
      }
      setShowing(kk) {
        this.showing = kk, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var kk;
          this.rewardTimer = null, this.EA({
            ...this.view,
            reward: null !== (kk = this.queued.shift()) && void 0 !== kk ? kk : null
          }), this.runTimers()
        }), wk)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      EA(kk) {
        this.view = kk, Yk.l.EA(Qk, kk)
      }
    }
  },
  66367: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      makeSmp2ClientGame: () => Ak
    });
    var rk = jk(76);
    const Yk = "smp2FirstSpawn",
      Qk = "smp2Path",
      wk = "smp2Reward";
    var Tk = jk(2287),
      ck = jk(4929),
      yk = jk(4343),
      Uk = jk(66369);

    function Ak() {
      let kk = !1,
        Rk = !1,
        Ak = "loading",
        Ck = !1;
      const Ek = () => {
          !kk || Rk || Ck || "loading" === Ak || (Rk = !0, (0, Tk.c)({
            id: "smp2.first_spawn",
            value: Ak
          }))
        },
        Gk = new Uk.j;
      let Lk = null;
      return {
        onCreate: () => {
          jk.e(223).then((() => jk(68704))).then((kk => {
            let {
              Smp2OnboardingUi: Rk
            } = kk;
            Ck || (Lk = (0, yk.V)((0, rk.createElement)(Rk, {
              store: Gk
            })), Ak = "cards")
          })).catch((kk => {
            Ck || (Ak = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, ck.f)(kk) ? " (chunk load failed)" : ""), kk))
          })).finally(Ek)
        },
        onClose: () => {
          var kk;
          "loading" === Ak && (Ak = "no_cards"), Ek(), Ck = !0, null === (kk = Lk) || void 0 === kk || kk(), Gk.dispose()
        },
        onReceivedMessageFromServer: (Rk, jk) => {
          Rk === Yk ? (kk = !0, Ek()) : Rk === Qk ? Gk.receivePath(jk) : Rk === wk && Gk.receiveReward(jk)
        }
      }
    }
  },
  66377: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk,
      e: () => rk,
      f: () => Tk,
      g: () => wk
    });
    const rk = ["starter_path", "portal_first"],
      Yk = "Iron Pickaxe",
      Qk = {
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

    function wk(kk) {
      return "logs" === kk.goal ? kk.amount : 1
    }
    const Tk = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${Yk} is waiting for you`,
      icon: Yk
    }, {
      title: "Welcome back!",
      text: `Here's your ${Yk}`,
      icon: Yk
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    rk.flatMap((kk => [...Qk[kk].steps.map((Rk => `${kk}:${Rk.key}`)), `${kk}:done`]))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);