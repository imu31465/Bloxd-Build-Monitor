export const id = 16;
export const ids = [16];
export const modules = {
  64100: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Vr,
      f: () => Zr,
      i: () => dr
    });
    var mr = or(64103),
      xr = or(25);
    const Vr = "smp2OnboardingView",
      Zr = 5e3;
    class dr {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(rr) {
        let [Wr, or, xr] = rr;
        const Vr = mr.d[Wr];
        if (void 0 === Vr) return;
        const {
          title: Zr,
          steps: dr
        } = mr.b[Vr];
        this.Un({
          ...this.view,
          path: or < dr.length ? {
            title: Zr,
            steps: dr,
            step: or,
            progress: xr
          } : null
        })
      }
      receiveReward(rr) {
        let [Wr, or] = rr;
        const xr = mr.e[Wr];
        if (void 0 !== xr && !this.seenRewardIds.has(or)) {
          var Vr;
          if (this.seenRewardIds.add(or), this.queued.push({
              ...xr,
              id: or
            }), null === this.view.reward) this.Un({
            ...this.view,
            reward: null !== (Vr = this.queued.shift()) && void 0 !== Vr ? Vr : null
          });
          this.runTimers()
        }
      }
      setShowing(rr) {
        this.showing = rr, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var rr;
          this.rewardTimer = null, this.Un({
            ...this.view,
            reward: null !== (rr = this.queued.shift()) && void 0 !== rr ? rr : null
          }), this.runTimers()
        }), Zr)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Un(rr) {
        this.view = rr, xr.l.Un(Vr, rr)
      }
    }
  },
  64095: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      makeSmp2ClientGame: () => nr
    });
    var mr = or(68);
    const xr = "smp2FirstSpawn",
      Vr = "smp2Path",
      Zr = "smp2Reward";
    var dr = or(1992),
      Rr = or(4485),
      gr = or(3976),
      Xr = or(64100);

    function nr() {
      let rr = !1,
        Wr = !1,
        nr = "loading",
        Sr = !1;
      const Er = () => {
          !rr || Wr || Sr || "loading" === nr || (Wr = !0, (0, dr.g)({
            id: "smp2.first_spawn",
            value: nr
          }))
        },
        Br = new Xr.i;
      let Nr = null;
      return {
        onCreate: () => {
          or.e(195).then((() => or(66473))).then((rr => {
            let {
              Smp2OnboardingUi: Wr
            } = rr;
            Sr || (Nr = (0, gr.P)((0, mr.createElement)(Wr, {
              store: Br
            })), nr = "cards")
          })).catch((rr => {
            Sr || (nr = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Rr.d)(rr) ? " (chunk load failed)" : ""), rr))
          })).finally(Er)
        },
        onClose: () => {
          var rr;
          "loading" === nr && (nr = "no_cards"), Er(), Sr = !0, null === (rr = Nr) || void 0 === rr || rr(), Br.dispose()
        },
        onReceivedMessageFromServer: (Wr, or) => {
          Wr === xr ? (rr = !0, Er()) : Wr === Vr ? Br.receivePath(or) : Wr === Zr && Br.receiveReward(or)
        }
      }
    }
  },
  64103: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Vr,
      d: () => mr,
      e: () => dr,
      h: () => Zr
    });
    const mr = ["starter_path", "portal_first"],
      xr = "Iron Pickaxe",
      Vr = {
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

    function Zr(rr) {
      return "logs" === rr.goal ? rr.amount : 1
    }
    const dr = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${xr} is waiting for you`,
      icon: xr
    }, {
      title: "Welcome back!",
      text: `Here's your ${xr}`,
      icon: xr
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    mr.flatMap((rr => [...Vr[rr].steps.map((Wr => `${rr}:${Wr.key}`)), `${rr}:done`]))
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);