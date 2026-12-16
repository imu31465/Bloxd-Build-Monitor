export const id = 256;
export const ids = [256];
export const modules = {
  41830: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Kw,
      g: () => ow
    });
    var Fw = Uw(1972),
      Dw = Uw(2654),
      uw = Uw(2629);
    const jw = 1e4;
    let pw = 0;

    function ow(ww) {
      const Pw = ++pw;
      return new Promise((Uw => {
        const pw = Pw => {
            ow(), clearTimeout(Lw), !1 === (null === Pw || void 0 === Pw ? void 0 : Pw.ok) && (0, Fw.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: ww.type
            }), Uw(Pw)
          },
          ow = Dw.b.subscribe("lobbyManage", (ww => {
            const Uw = function(ww, Pw) {
              var Uw;
              return null !== (Uw = null === ww || void 0 === ww ? void 0 : ww.results.find((ww => ww.requestId === Pw))) && void 0 !== Uw ? Uw : null
            }(ww, Pw);
            null !== Uw && pw(Uw)
          })),
          Lw = setTimeout((() => {
            pw(null)
          }), jw);
        uw.gameBridge.send("lobbyManage", {
          ...ww,
          requestId: Pw
        })
      }))
    }
    const Lw = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class Kw {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ow;
        this.onChange = ww, this.sendAction = Pw, this.pending = new Map, this.statuses = new Map
      }
      send(ww, Pw, Uw) {
        var Fw;
        return this.statuses.delete(Pw), this.pending.set(Pw, (null !== (Fw = this.pending.get(Pw)) && void 0 !== Fw ? Fw : 0) + 1), this.sendAction(ww).then((ww => {
          var Fw;
          const Dw = null !== ww && void 0 !== ww ? ww : {
              requestId: -1,
              ok: !1,
              message: Lw
            },
            uw = (null !== (Fw = this.pending.get(Pw)) && void 0 !== Fw ? Fw : 1) - 1;
          uw > 0 ? this.pending.set(Pw, uw) : this.pending.delete(Pw);
          const jw = !Dw.ok || Dw.message.length > 0 ? Dw.message : null === Uw ? null : [Uw];
          return null !== jw && this.statuses.set(Pw, {
            ok: Dw.ok,
            text: jw,
            until: Date.now() + 4e3
          }), this.onChange(), Dw
        }))
      }
      show(ww, Pw) {
        this.statuses.set(ww, {
          ...Pw,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(ww) {
        for (const [Pw, Uw] of this.statuses) Uw.until <= ww && this.statuses.delete(Pw)
      }
      nextDeadline() {
        let ww = null;
        for (const Uw of this.statuses.values()) {
          var Pw;
          ww = Math.min(null !== (Pw = ww) && void 0 !== Pw ? Pw : 1 / 0, Uw.until)
        }
        return ww
      }
      statusOf(ww, Pw) {
        const Uw = this.statuses.get(ww);
        return !Uw || Uw.until <= Pw ? null : {
          ok: Uw.ok,
          text: Uw.text
        }
      }
      isPending(ww) {
        return this.pending.has(ww)
      }
    }
  },
  41836: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => pw,
      c: () => tw,
      g: () => Kw,
      h: () => Lw,
      j: () => jw,
      n: () => Fw,
      p: () => uw
    });
    const Fw = 2;

    function Dw(ww, Pw, Uw) {
      const Fw = ww.filter((ww => ww.name !== Pw)),
        Dw = Fw.filter((ww => "none" === ww.role)).sort(((ww, Pw) => Pw.at - ww.at)),
        uw = Fw.filter((ww => "none" !== ww.role)).sort(((ww, Pw) => Uw.indexOf(ww.role) - Uw.indexOf(Pw.role) || Pw.at - ww.at));
      return [...ww.some((ww => ww.name === Pw)) && null !== Pw ? [Pw] : [], ...[...Dw, ...uw].map((ww => ww.name))]
    }

    function uw(ww, Pw) {
      const Uw = ww.banned.map((ww => ww.name)),
        Fw = new Set(Uw);
      return {
        here: Dw(ww.here, Pw, ww.roles.map((ww => ww.role))),
        away: ww.away.filter((ww => !Fw.has(ww.name))).map((ww => ww.name)),
        banned: Uw
      }
    }

    function jw(ww, Pw, Uw) {
      const Fw = new Set([...ww.here, ...ww.away, ...ww.banned]),
        Dw = uw(Pw, Uw),
        jw = Pw => {
          const Uw = Dw[Pw].filter((ww => !Fw.has(ww)));
          for (const ww of Uw) Fw.add(ww);
          return [...ww[Pw], ...Uw]
        };
      return {
        here: jw("here"),
        away: jw("away"),
        banned: jw("banned")
      }
    }

    function pw(ww, Pw) {
      const Uw = ww.here.find((ww => ww.name === Pw));
      if (Uw) return {
        section: "here",
        player: Uw
      };
      const Fw = ww.banned.find((ww => ww.name === Pw));
      if (Fw) return {
        section: "banned",
        bannedAt: Fw.at
      };
      const Dw = ww.away.find((ww => ww.name === Pw));
      return Dw ? {
        section: "away",
        player: Dw
      } : {
        section: "gone"
      }
    }
    const ow = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function Lw(ww) {
      const Pw = ww.can.roles.filter((Pw => "none" !== Pw || "none" !== ww.role));
      return Pw.some((Pw => Pw !== ww.role)) ? Pw : []
    }

    function Kw(ww, Pw) {
      if ("banned" === ww.section) return {
        ...ow,
        unban: !0
      };
      if ("gone" === ww.section) return ow;
      const {
        player: Uw
      } = ww, Fw = "here" === ww.section, Dw = Lw(Uw), uw = Fw && Pw && null !== Uw.gamemode && Uw.can.gamemode;
      return {
        gamemode: uw,
        roles: Dw,
        fixedRole: 0 !== Dw.length || "none" === Uw.role && !uw ? null : Uw.role,
        kick: Fw && Uw.can.kick,
        ban: Uw.can.ban,
        unban: !1
      }
    }

    function tw(ww, Pw) {
      return ww.here.filter((ww => ww.name !== Pw && "none" === ww.role && ww.can.kick)).length
    }
  },
  42186: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw,
      d: () => pw
    });
    var Fw = Uw(76),
      Dw = Uw(4325),
      uw = Uw(41830);

    function jw() {
      const ww = (0, Dw.n)("lobbyManage"),
        [Pw, Uw] = (0, Fw.useReducer)((ww => ww + 1), 0),
        [jw] = (0, Fw.useState)((() => new uw.d(Uw)));
      return (0, Fw.useEffect)((() => {
        const ww = jw.nextDeadline();
        if (null === ww) return;
        const Pw = setTimeout((() => {
          jw.expire(Date.now()), Uw()
        }), Math.max(0, ww - Date.now()));
        return () => {
          clearTimeout(Pw)
        }
      })), (0, Fw.useMemo)((() => null === ww ? null : {
        state: ww,
        send: (ww, Pw, Fw) => {
          const Dw = jw.send(ww, Pw, null !== Fw && void 0 !== Fw ? Fw : null);
          return Uw(), Dw
        },
        statusOf: ww => jw.statusOf(ww, Date.now()),
        showStatus: (ww, Pw) => {
          jw.show(ww, Pw)
        },
        isPending: ww => jw.isPending(ww)
      }), [ww, Pw, jw])
    }

    function pw() {
      const [ww, Pw] = (0, Fw.useState)(new Map);
      return {
        get: Pw => ww.get(Pw),
        hold: (0, Fw.useCallback)(((ww, Uw, Fw) => {
          Pw((Pw => new Map(Pw).set(ww, Uw))), Fw.then((() => {
            Pw((Pw => {
              const Uw = new Map(Pw);
              return Uw.delete(ww), Uw
            }))
          }))
        }), [])
      }
    }
  },
  42141: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => hw,
      f: () => Qw,
      h: () => tw,
      j: () => ew
    });
    var Fw = Uw(42147);
    const Dw = "Plugin|SeasonPass|RewardsCredited",
      uw = 40;
    var jw = Uw(12797),
      pw = Uw(42150),
      ow = Uw(4508),
      Lw = Uw(25);
    let Kw = null;

    function tw(ww) {
      Kw = ww
    }

    function ew() {
      const ww = Kw;
      return Kw = null, ww
    }

    function Qw(ww) {
      return "refetchCode" === ww || ww === Fw.i || ww === Fw.e || "devDownloadJson" === ww || ww.startsWith("Plugin")
    }

    function hw(ww, Pw) {
      if ("refetchCode" !== ww)
        if (ww !== Fw.i)
          if (ww !== Fw.e)
            if ("Plugin|WorldBuilder|WorldLinked" !== ww)
              if ("Plugin|MobAiPlugin|ShowPetUi" !== ww)
                if (ww !== pw.i)
                  if (ww !== Dw)
                    if (ww !== jw.h) Promise.all([Uw.e(156), Uw.e(152), Uw.e(147)]).then((() => Uw(55781))).then((Uw => {
                      let {
                        runClientGameMessage: Fw
                      } = Uw;
                      Fw(ww, Pw)
                    })).catch((Pw => {
                      console.error(`Game message ${ww} failed`, Pw)
                    }));
                    else {
                      const Fw = (0, jw.c)(Pw);
                      if (null === Fw) return;
                      Uw.e(255).then((() => Uw(12789))).then((ww => {
                        let {
                          openRankBenefitPopup: Pw
                        } = ww;
                        Pw(Fw)
                      })).catch((Pw => {
                        console.error(`Game message ${ww} failed`, Pw)
                      }))
                    }
      else {
        const Fw = function(ww) {
          if (!Array.isArray(ww)) return null;
          const Pw = ww.filter((ww => "string" === typeof(null === ww || void 0 === ww ? void 0 : ww.name) && "number" === typeof(null === ww || void 0 === ww ? void 0 : ww.amount))).slice(0, uw).map((ww => {
            let {
              name: Pw,
              amount: Uw
            } = ww;
            return {
              name: Pw,
              amount: Uw
            }
          }));
          return Pw.length > 0 ? Pw : null
        }(Pw);
        if (null === Fw) return;
        Uw.e(377).then((() => Uw(55775))).then((ww => {
          let {
            openSeasonPassRewardsCreditedPopup: Pw
          } = ww;
          Pw(Fw)
        })).catch((Pw => {
          console.error(`Game message ${ww} failed`, Pw)
        }))
      } else(0, ow.b)() && Promise.all([Uw.e(271), Uw.e(315), Uw.e(298)]).then((() => Uw(44422))).then((ww => {
        let {
          achievementClientState: Uw
        } = ww;
        Uw.applyServerMessage(Pw)
      })).catch((ww => {
        console.error("Achievements message failed", ww)
      }));
      else Lw.l.Kt("showPetUi", Pw);
      else Lw.l.Kt("WorldLinkedSchematic", Pw);
      else Lw.l.Kt("codeBlockRun", Pw);
      else Lw.l.Kt("worldCodeCallbackActivity", Pw);
      else Lw.l.Kt("refetchCode")
    }
  },
  42150: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Dw,
      i: () => Fw,
      m: () => pw
    });
    const Fw = "Plugin|Achievements",
      Dw = 8,
      uw = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function jw(ww) {
      return "object" === typeof ww && null !== ww && !Array.isArray(ww)
    }

    function pw(ww) {
      return jw(ww) && uw.includes(ww.achKind) ? ww : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  12797: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ow,
      f: () => jw,
      h: () => Fw
    });
    const Fw = "Plugin|RankBenefits|Popup",
      Dw = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      uw = 32,
      jw = 4e3,
      pw = 200;

    function ow(ww) {
      if ("object" !== typeof ww || null === ww) return null;
      const {
        benefit: Pw,
        titleKey: Uw,
        textKey: Fw,
        params: jw,
        lapsed: ow,
        textKeyNoPurchase: Lw,
        details: Kw,
        noteKey: tw,
        onlyWhereSold: ew,
        limitLine: Qw
      } = ww;
      if (hw = Pw, !Dw.includes(hw) || "string" !== typeof Uw || "string" !== typeof Fw || "boolean" !== typeof ow) return null;
      var hw;
      const Ew = {};
      if ("object" === typeof jw && null !== jw)
        for (const [Dw, uw] of Object.entries(jw)) "string" !== typeof uw && "number" !== typeof uw || (Ew[Dw] = uw);
      const Zw = Array.isArray(Kw) ? Kw.filter((ww => "string" === typeof ww)).slice(0, uw) : [];
      return {
        benefit: Pw,
        titleKey: Uw,
        textKey: Fw,
        params: Ew,
        lapsed: ow,
        ..."string" === typeof Lw ? {
          textKeyNoPurchase: Lw
        } : {},
        ...Zw.length > 0 ? {
          details: Zw
        } : {},
        ..."string" === typeof tw ? {
          noteKey: tw
        } : {},
        ...!0 === ew ? {
          onlyWhereSold: ew
        } : {},
        ..."string" === typeof Qw && "" !== Qw ? {
          limitLine: Qw.slice(0, pw)
        } : {}
      }
    }
  },
  42147: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => pw,
      i: () => jw,
      m: () => Dw,
      q: () => uw,
      t: () => Fw
    });
    const Fw = {
        logs: "worldCodeLogsInChat",
        errors: "worldCodeErrorsInChat"
      },
      Dw = "init";
    const uw = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
      jw = "worldCodeCallbackActivity",
      pw = "codeBlockRun"
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);