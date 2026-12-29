export const id = 15;
export const ids = [15];
export const modules = {
  66422: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Tk,
      f: () => wk,
      h: () => ik
    });
    var Xk = Ck(66429),
      Sk = Ck(26);
    const Tk = "smp2OnboardingView",
      wk = 5e3;
    class ik {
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
        let [ek, Ck, Sk] = kk;
        const Tk = Xk.f[ek];
        if (void 0 === Tk) return;
        const {
          title: wk,
          steps: ik
        } = Xk.c[Tk];
        this.Xd({
          ...this.view,
          path: Ck < ik.length ? {
            title: wk,
            steps: ik,
            step: Ck,
            progress: Sk
          } : null
        })
      }
      receiveReward(kk) {
        let [ek, Ck] = kk;
        const Sk = Xk.j[ek];
        if (void 0 !== Sk && !this.seenRewardIds.has(Ck)) {
          var Tk;
          if (this.seenRewardIds.add(Ck), this.queued.push({
              ...Sk,
              id: Ck
            }), null === this.view.reward) this.Xd({
            ...this.view,
            reward: null !== (Tk = this.queued.shift()) && void 0 !== Tk ? Tk : null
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
          this.rewardTimer = null, this.Xd({
            ...this.view,
            reward: null !== (kk = this.queued.shift()) && void 0 !== kk ? kk : null
          }), this.runTimers()
        }), wk)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Xd(kk) {
        this.view = kk, Sk.k.Xd(Tk, kk)
      }
    }
  },
  66416: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      makeSmp2ClientGame: () => dk
    });
    var Xk = Ck(62);
    const Sk = "smp2FirstSpawn",
      Tk = "smp2Path",
      wk = "smp2Reward";
    var ik = Ck(2367),
      Gk = Ck(1852),
      Vk = Ck(4791),
      Yk = Ck(66422);

    function dk() {
      let kk = !1,
        ek = !1,
        dk = "loading",
        uk = !1;
      const Kk = () => {
          !kk || ek || uk || "loading" === dk || (ek = !0, (0, ik.f)({
            id: "smp2.first_spawn",
            value: dk
          }))
        },
        Qk = new Yk.h;
      let Jk = null;
      return {
        onCreate: () => {
          Ck.e(231).then((() => Ck(68940))).then((kk => {
            let {
              Smp2OnboardingUi: ek
            } = kk;
            uk || (Jk = (0, Vk.P)((0, Xk.createElement)(ek, {
              store: Qk
            })), dk = "cards")
          })).catch((kk => {
            uk || (dk = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Gk.g)(kk) ? " (chunk load failed)" : ""), kk))
          })).finally(Kk)
        },
        onClose: () => {
          var kk;
          "loading" === dk && (dk = "no_cards"), Kk(), uk = !0, null === (kk = Jk) || void 0 === kk || kk(), Qk.dispose()
        },
        onReceivedMessageFromServer: (ek, Ck) => {
          ek === Sk ? (kk = !0, Kk()) : ek === Tk ? Qk.receivePath(Ck) : ek === wk && Qk.receiveReward(Ck)
        }
      }
    }
  },
  66429: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Tk,
      f: () => Xk,
      j: () => ik,
      m: () => wk
    });
    const Xk = ["starter_path", "portal_first"],
      Sk = "Iron Pickaxe",
      Tk = {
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
    const ik = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${Sk} is waiting for you`,
      icon: Sk
    }, {
      title: "Welcome back!",
      text: `Here's your ${Sk}`,
      icon: Sk
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    Xk.flatMap((kk => [...Tk[kk].steps.map((ek => `${kk}:${ek.key}`)), `${kk}:done`]))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);