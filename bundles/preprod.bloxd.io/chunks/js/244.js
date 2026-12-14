export const id = 244;
export const ids = [244];
export const modules = {
  41323: (pp, op, gp) => {
    gp.d(op, {
      e: () => Ip,
      g: () => ap
    });
    var Zp = gp(1981),
      Tp = gp(2637),
      zp = gp(2611);
    const Op = 1e4;
    let Dp = 0;

    function ap(pp) {
      const op = ++Dp;
      return new Promise((gp => {
        const Dp = op => {
            ap(), clearTimeout(Bp), !1 === (null === op || void 0 === op ? void 0 : op.ok) && (0, Zp.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: pp.type
            }), gp(op)
          },
          ap = Tp.d.subscribe("lobbyManage", (pp => {
            const gp = function(pp, op) {
              var gp;
              return null !== (gp = null === pp || void 0 === pp ? void 0 : pp.results.find((pp => pp.requestId === op))) && void 0 !== gp ? gp : null
            }(pp, op);
            null !== gp && Dp(gp)
          })),
          Bp = setTimeout((() => {
            Dp(null)
          }), Op);
        zp.gameBridge.send("lobbyManage", {
          ...pp,
          requestId: op
        })
      }))
    }
    const Bp = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class Ip {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ap;
        this.onChange = pp, this.sendAction = op, this.pending = new Map, this.statuses = new Map
      }
      send(pp, op, gp) {
        var Zp;
        return this.statuses.delete(op), this.pending.set(op, (null !== (Zp = this.pending.get(op)) && void 0 !== Zp ? Zp : 0) + 1), this.sendAction(pp).then((pp => {
          var Zp;
          const Tp = null !== pp && void 0 !== pp ? pp : {
              requestId: -1,
              ok: !1,
              message: Bp
            },
            zp = (null !== (Zp = this.pending.get(op)) && void 0 !== Zp ? Zp : 1) - 1;
          zp > 0 ? this.pending.set(op, zp) : this.pending.delete(op);
          const Op = !Tp.ok || Tp.message.length > 0 ? Tp.message : null === gp ? null : [gp];
          return null !== Op && this.statuses.set(op, {
            ok: Tp.ok,
            text: Op,
            until: Date.now() + 4e3
          }), this.onChange(), Tp
        }))
      }
      show(pp, op) {
        this.statuses.set(pp, {
          ...op,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(pp) {
        for (const [op, gp] of this.statuses) gp.until <= pp && this.statuses.delete(op)
      }
      nextDeadline() {
        let pp = null;
        for (const gp of this.statuses.values()) {
          var op;
          pp = Math.min(null !== (op = pp) && void 0 !== op ? op : 1 / 0, gp.until)
        }
        return pp
      }
      statusOf(pp, op) {
        const gp = this.statuses.get(pp);
        return !gp || gp.until <= op ? null : {
          ok: gp.ok,
          text: gp.text
        }
      }
      isPending(pp) {
        return this.pending.has(pp)
      }
    }
  },
  41327: (pp, op, gp) => {
    gp.d(op, {
      e: () => Dp,
      i: () => lp,
      j: () => Ip,
      k: () => Bp,
      o: () => Op,
      p: () => Zp,
      t: () => zp
    });
    const Zp = 2;

    function Tp(pp, op, gp) {
      const Zp = pp.filter((pp => pp.name !== op)),
        Tp = Zp.filter((pp => "none" === pp.role)).sort(((pp, op) => op.at - pp.at)),
        zp = Zp.filter((pp => "none" !== pp.role)).sort(((pp, op) => gp.indexOf(pp.role) - gp.indexOf(op.role) || op.at - pp.at));
      return [...pp.some((pp => pp.name === op)) && null !== op ? [op] : [], ...[...Tp, ...zp].map((pp => pp.name))]
    }

    function zp(pp, op) {
      const gp = pp.banned.map((pp => pp.name)),
        Zp = new Set(gp);
      return {
        here: Tp(pp.here, op, pp.roles.map((pp => pp.role))),
        away: pp.away.filter((pp => !Zp.has(pp.name))).map((pp => pp.name)),
        banned: gp
      }
    }

    function Op(pp, op, gp) {
      const Zp = new Set([...pp.here, ...pp.away, ...pp.banned]),
        Tp = zp(op, gp),
        Op = op => {
          const gp = Tp[op].filter((pp => !Zp.has(pp)));
          for (const pp of gp) Zp.add(pp);
          return [...pp[op], ...gp]
        };
      return {
        here: Op("here"),
        away: Op("away"),
        banned: Op("banned")
      }
    }

    function Dp(pp, op) {
      const gp = pp.here.find((pp => pp.name === op));
      if (gp) return {
        section: "here",
        player: gp
      };
      const Zp = pp.banned.find((pp => pp.name === op));
      if (Zp) return {
        section: "banned",
        bannedAt: Zp.at
      };
      const Tp = pp.away.find((pp => pp.name === op));
      return Tp ? {
        section: "away",
        player: Tp
      } : {
        section: "gone"
      }
    }
    const ap = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function Bp(pp) {
      const op = pp.can.roles.filter((op => "none" !== op || "none" !== pp.role));
      return op.some((op => op !== pp.role)) ? op : []
    }

    function Ip(pp, op) {
      if ("banned" === pp.section) return {
        ...ap,
        unban: !0
      };
      if ("gone" === pp.section) return ap;
      const {
        player: gp
      } = pp, Zp = "here" === pp.section, Tp = Bp(gp), zp = Zp && op && null !== gp.gamemode && gp.can.gamemode;
      return {
        gamemode: zp,
        roles: Tp,
        fixedRole: 0 !== Tp.length || "none" === gp.role && !zp ? null : gp.role,
        kick: Zp && gp.can.kick,
        ban: gp.can.ban,
        unban: !1
      }
    }

    function lp(pp, op) {
      return pp.here.filter((pp => pp.name !== op && "none" === pp.role && pp.can.kick)).length
    }
  },
  41652: (pp, op, gp) => {
    gp.d(op, {
      b: () => jp,
      f: () => bp,
      j: () => Ip,
      m: () => lp
    });
    const Zp = "Plugin|SeasonPass|RewardsCredited",
      Tp = 40;
    var zp = gp(12337),
      Op = gp(41660),
      Dp = gp(4415),
      ap = gp(20);
    let Bp = null;

    function Ip(pp) {
      Bp = pp
    }

    function lp() {
      const pp = Bp;
      return Bp = null, pp
    }

    function bp(pp) {
      return "refetchCode" === pp || "devDownloadJson" === pp || pp.startsWith("Plugin")
    }

    function jp(pp, op) {
      if ("refetchCode" !== pp)
        if ("Plugin|WorldBuilder|WorldLinked" !== pp)
          if ("Plugin|MobAiPlugin|ShowPetUi" !== pp)
            if (pp !== Op.f)
              if (pp !== Zp)
                if (pp !== zp.i) Promise.all([gp.e(145), gp.e(142), gp.e(137)]).then((() => gp(54967))).then((gp => {
                  let {
                    runClientGameMessage: Zp
                  } = gp;
                  Zp(pp, op)
                })).catch((op => {
                  console.error(`Game message ${pp} failed`, op)
                }));
                else {
                  const Zp = (0, zp.e)(op);
                  if (null === Zp) return;
                  gp.e(243).then((() => gp(12332))).then((pp => {
                    let {
                      openRankBenefitPopup: op
                    } = pp;
                    op(Zp)
                  })).catch((op => {
                    console.error(`Game message ${pp} failed`, op)
                  }))
                }
      else {
        const Zp = function(pp) {
          if (!Array.isArray(pp)) return null;
          const op = pp.filter((pp => "string" === typeof(null === pp || void 0 === pp ? void 0 : pp.name) && "number" === typeof(null === pp || void 0 === pp ? void 0 : pp.amount))).slice(0, Tp).map((pp => {
            let {
              name: op,
              amount: gp
            } = pp;
            return {
              name: op,
              amount: gp
            }
          }));
          return op.length > 0 ? op : null
        }(op);
        if (null === Zp) return;
        gp.e(358).then((() => gp(54964))).then((pp => {
          let {
            openSeasonPassRewardsCreditedPopup: op
          } = pp;
          op(Zp)
        })).catch((op => {
          console.error(`Game message ${pp} failed`, op)
        }))
      } else(0, Dp.c)() && Promise.all([gp.e(303), gp.e(334), gp.e(279)]).then((() => gp(43290))).then((pp => {
        let {
          achievementClientState: gp
        } = pp;
        gp.applyServerMessage(op)
      })).catch((pp => {
        console.error("Achievements message failed", pp)
      }));
      else ap.e.Zl("showPetUi", op);
      else ap.e.Zl("WorldLinkedSchematic", op);
      else ap.e.Zl("refetchCode")
    }
  },
  41660: (pp, op, gp) => {
    gp.d(op, {
      e: () => Tp,
      f: () => Zp,
      i: () => Dp
    });
    const Zp = "Plugin|Achievements",
      Tp = 8,
      zp = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function Op(pp) {
      return "object" === typeof pp && null !== pp && !Array.isArray(pp)
    }

    function Dp(pp) {
      return Op(pp) && zp.includes(pp.achKind) ? pp : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  12337: (pp, op, gp) => {
    gp.d(op, {
      e: () => ap,
      f: () => Op,
      i: () => Zp
    });
    const Zp = "Plugin|RankBenefits|Popup",
      Tp = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      zp = 32,
      Op = 4e3,
      Dp = 200;

    function ap(pp) {
      if ("object" !== typeof pp || null === pp) return null;
      const {
        benefit: op,
        titleKey: gp,
        textKey: Zp,
        params: Op,
        lapsed: ap,
        textKeyNoPurchase: Bp,
        details: Ip,
        noteKey: lp,
        onlyWhereSold: bp,
        limitLine: jp
      } = pp;
      if (qp = op, !Tp.includes(qp) || "string" !== typeof gp || "string" !== typeof Zp || "boolean" !== typeof ap) return null;
      var qp;
      const Cp = {};
      if ("object" === typeof Op && null !== Op)
        for (const [Tp, zp] of Object.entries(Op)) "string" !== typeof zp && "number" !== typeof zp || (Cp[Tp] = zp);
      const ip = Array.isArray(Ip) ? Ip.filter((pp => "string" === typeof pp)).slice(0, zp) : [];
      return {
        benefit: op,
        titleKey: gp,
        textKey: Zp,
        params: Cp,
        lapsed: ap,
        ..."string" === typeof Bp ? {
          textKeyNoPurchase: Bp
        } : {},
        ...ip.length > 0 ? {
          details: ip
        } : {},
        ..."string" === typeof lp ? {
          noteKey: lp
        } : {},
        ...!0 === bp ? {
          onlyWhereSold: bp
        } : {},
        ..."string" === typeof jp && "" !== jp ? {
          limitLine: jp.slice(0, Dp)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);