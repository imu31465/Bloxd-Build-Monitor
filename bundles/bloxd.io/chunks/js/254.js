export const id = 254;
export const ids = [254];
export const modules = {
  41951: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => zD,
      g: () => uD
    });
    var kD = FD(1902),
      sD = FD(2742),
      UD = FD(2711);
    const xD = 1e4;
    let dD = 0;

    function uD(DD) {
      const JD = ++dD;
      return new Promise((FD => {
        const dD = JD => {
            uD(), clearTimeout(pD), !1 === (null === JD || void 0 === JD ? void 0 : JD.ok) && (0, kD.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: DD.type
            }), FD(JD)
          },
          uD = sD.e.subscribe("lobbyManage", (DD => {
            const FD = function(DD, JD) {
              var FD;
              return null !== (FD = null === DD || void 0 === DD ? void 0 : DD.results.find((DD => DD.requestId === JD))) && void 0 !== FD ? FD : null
            }(DD, JD);
            null !== FD && dD(FD)
          })),
          pD = setTimeout((() => {
            dD(null)
          }), xD);
        UD.gameBridge.send("lobbyManage", {
          ...DD,
          requestId: JD
        })
      }))
    }
    const pD = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class zD {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uD;
        this.onChange = DD, this.sendAction = JD, this.pending = new Map, this.statuses = new Map
      }
      send(DD, JD, FD) {
        var kD;
        return this.statuses.delete(JD), this.pending.set(JD, (null !== (kD = this.pending.get(JD)) && void 0 !== kD ? kD : 0) + 1), this.sendAction(DD).then((DD => {
          var kD;
          const sD = null !== DD && void 0 !== DD ? DD : {
              requestId: -1,
              ok: !1,
              message: pD
            },
            UD = (null !== (kD = this.pending.get(JD)) && void 0 !== kD ? kD : 1) - 1;
          UD > 0 ? this.pending.set(JD, UD) : this.pending.delete(JD);
          const xD = !sD.ok || sD.message.length > 0 ? sD.message : null === FD ? null : [FD];
          return null !== xD && this.statuses.set(JD, {
            ok: sD.ok,
            text: xD,
            until: Date.now() + 4e3
          }), this.onChange(), sD
        }))
      }
      show(DD, JD) {
        this.statuses.set(DD, {
          ...JD,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(DD) {
        for (const [JD, FD] of this.statuses) FD.until <= DD && this.statuses.delete(JD)
      }
      nextDeadline() {
        let DD = null;
        for (const FD of this.statuses.values()) {
          var JD;
          DD = Math.min(null !== (JD = DD) && void 0 !== JD ? JD : 1 / 0, FD.until)
        }
        return DD
      }
      statusOf(DD, JD) {
        const FD = this.statuses.get(DD);
        return !FD || FD.until <= JD ? null : {
          ok: FD.ok,
          text: FD.text
        }
      }
      isPending(DD) {
        return this.pending.has(DD)
      }
    }
  },
  41959: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD,
      g: () => jD,
      h: () => zD,
      k: () => pD,
      n: () => xD,
      o: () => kD,
      r: () => UD
    });
    const kD = 2;

    function sD(DD, JD, FD) {
      const kD = DD.filter((DD => DD.name !== JD)),
        sD = kD.filter((DD => "none" === DD.role)).sort(((DD, JD) => JD.at - DD.at)),
        UD = kD.filter((DD => "none" !== DD.role)).sort(((DD, JD) => FD.indexOf(DD.role) - FD.indexOf(JD.role) || JD.at - DD.at));
      return [...DD.some((DD => DD.name === JD)) && null !== JD ? [JD] : [], ...[...sD, ...UD].map((DD => DD.name))]
    }

    function UD(DD, JD) {
      const FD = DD.banned.map((DD => DD.name)),
        kD = new Set(FD);
      return {
        here: sD(DD.here, JD, DD.roles.map((DD => DD.role))),
        away: DD.away.filter((DD => !kD.has(DD.name))).map((DD => DD.name)),
        banned: FD
      }
    }

    function xD(DD, JD, FD) {
      const kD = new Set([...DD.here, ...DD.away, ...DD.banned]),
        sD = UD(JD, FD),
        xD = JD => {
          const FD = sD[JD].filter((DD => !kD.has(DD)));
          for (const DD of FD) kD.add(DD);
          return [...DD[JD], ...FD]
        };
      return {
        here: xD("here"),
        away: xD("away"),
        banned: xD("banned")
      }
    }

    function dD(DD, JD) {
      const FD = DD.here.find((DD => DD.name === JD));
      if (FD) return {
        section: "here",
        player: FD
      };
      const kD = DD.banned.find((DD => DD.name === JD));
      if (kD) return {
        section: "banned",
        bannedAt: kD.at
      };
      const sD = DD.away.find((DD => DD.name === JD));
      return sD ? {
        section: "away",
        player: sD
      } : {
        section: "gone"
      }
    }
    const uD = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function pD(DD) {
      const JD = DD.can.roles.filter((JD => "none" !== JD || "none" !== DD.role));
      return JD.some((JD => JD !== DD.role)) ? JD : []
    }

    function zD(DD, JD) {
      if ("banned" === DD.section) return {
        ...uD,
        unban: !0
      };
      if ("gone" === DD.section) return uD;
      const {
        player: FD
      } = DD, kD = "here" === DD.section, sD = pD(FD), UD = kD && JD && null !== FD.gamemode && FD.can.gamemode;
      return {
        gamemode: UD,
        roles: sD,
        fixedRole: 0 !== sD.length || "none" === FD.role && !UD ? null : FD.role,
        kick: kD && FD.can.kick,
        ban: FD.can.ban,
        unban: !1
      }
    }

    function jD(DD, JD) {
      return DD.here.filter((DD => DD.name !== JD && "none" === DD.role && DD.can.kick)).length
    }
  },
  42306: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD,
      f: () => dD
    });
    var kD = FD(66),
      sD = FD(4150),
      UD = FD(41951);

    function xD() {
      const DD = (0, sD.n)("lobbyManage"),
        [JD, FD] = (0, kD.useReducer)((DD => DD + 1), 0),
        [xD] = (0, kD.useState)((() => new UD.c(FD)));
      return (0, kD.useEffect)((() => {
        const DD = xD.nextDeadline();
        if (null === DD) return;
        const JD = setTimeout((() => {
          xD.expire(Date.now()), FD()
        }), Math.max(0, DD - Date.now()));
        return () => {
          clearTimeout(JD)
        }
      })), (0, kD.useMemo)((() => null === DD ? null : {
        state: DD,
        send: (DD, JD, kD) => {
          const sD = xD.send(DD, JD, null !== kD && void 0 !== kD ? kD : null);
          return FD(), sD
        },
        statusOf: DD => xD.statusOf(DD, Date.now()),
        showStatus: (DD, JD) => {
          xD.show(DD, JD)
        },
        isPending: DD => xD.isPending(DD)
      }), [DD, JD, xD])
    }

    function dD() {
      const [DD, JD] = (0, kD.useState)(new Map);
      return {
        get: JD => DD.get(JD),
        hold: (0, kD.useCallback)(((DD, FD, kD) => {
          JD((JD => new Map(JD).set(DD, FD))), kD.then((() => {
            JD((JD => {
              const FD = new Map(JD);
              return FD.delete(DD), FD
            }))
          }))
        }), [])
      }
    }
  },
  42261: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => yD,
      f: () => eD,
      h: () => jD,
      l: () => tD
    });
    var kD = FD(42268);
    const sD = "Plugin|SeasonPass|RewardsCredited",
      UD = 40;
    var xD = FD(12670),
      dD = FD(42271),
      uD = FD(4325),
      pD = FD(22);
    let zD = null;

    function jD(DD) {
      zD = DD
    }

    function tD() {
      const DD = zD;
      return zD = null, DD
    }

    function eD(DD) {
      return "refetchCode" === DD || DD === kD.f || DD === kD.e || "devDownloadJson" === DD || DD.startsWith("Plugin")
    }

    function yD(DD, JD) {
      if ("refetchCode" !== DD)
        if (DD !== kD.f)
          if (DD !== kD.e)
            if ("Plugin|WorldBuilder|WorldLinked" !== DD)
              if ("Plugin|MobAiPlugin|ShowPetUi" !== DD)
                if (DD !== dD.e)
                  if (DD !== sD)
                    if (DD !== xD.g) Promise.all([FD.e(153), FD.e(149), FD.e(144)]).then((() => FD(55812))).then((FD => {
                      let {
                        runClientGameMessage: kD
                      } = FD;
                      kD(DD, JD)
                    })).catch((JD => {
                      console.error(`Game message ${DD} failed`, JD)
                    }));
                    else {
                      const kD = (0, xD.c)(JD);
                      if (null === kD) return;
                      FD.e(253).then((() => FD(12665))).then((DD => {
                        let {
                          openRankBenefitPopup: JD
                        } = DD;
                        JD(kD)
                      })).catch((JD => {
                        console.error(`Game message ${DD} failed`, JD)
                      }))
                    }
      else {
        const kD = function(DD) {
          if (!Array.isArray(DD)) return null;
          const JD = DD.filter((DD => "string" === typeof(null === DD || void 0 === DD ? void 0 : DD.name) && "number" === typeof(null === DD || void 0 === DD ? void 0 : DD.amount))).slice(0, UD).map((DD => {
            let {
              name: JD,
              amount: FD
            } = DD;
            return {
              name: JD,
              amount: FD
            }
          }));
          return JD.length > 0 ? JD : null
        }(JD);
        if (null === kD) return;
        FD.e(371).then((() => FD(55808))).then((DD => {
          let {
            openSeasonPassRewardsCreditedPopup: JD
          } = DD;
          JD(kD)
        })).catch((JD => {
          console.error(`Game message ${DD} failed`, JD)
        }))
      } else(0, uD.c)() && Promise.all([FD.e(250), FD.e(315), FD.e(293)]).then((() => FD(44559))).then((DD => {
        let {
          achievementClientState: FD
        } = DD;
        FD.applyServerMessage(JD)
      })).catch((DD => {
        console.error("Achievements message failed", DD)
      }));
      else pD.h.zj("showPetUi", JD);
      else pD.h.zj("WorldLinkedSchematic", JD);
      else pD.h.zj("codeBlockRun", JD);
      else pD.h.zj("worldCodeCallbackActivity", JD);
      else pD.h.zj("refetchCode")
    }
  },
  42271: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => sD,
      e: () => kD,
      h: () => dD
    });
    const kD = "Plugin|Achievements",
      sD = 8,
      UD = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function xD(DD) {
      return "object" === typeof DD && null !== DD && !Array.isArray(DD)
    }

    function dD(DD) {
      return xD(DD) && UD.includes(DD.achKind) ? DD : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  12670: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => uD,
      d: () => xD,
      g: () => kD
    });
    const kD = "Plugin|RankBenefits|Popup",
      sD = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      UD = 32,
      xD = 4e3,
      dD = 200;

    function uD(DD) {
      if ("object" !== typeof DD || null === DD) return null;
      const {
        benefit: JD,
        titleKey: FD,
        textKey: kD,
        params: xD,
        lapsed: uD,
        textKeyNoPurchase: pD,
        details: zD,
        noteKey: jD,
        onlyWhereSold: tD,
        limitLine: eD
      } = DD;
      if (yD = JD, !sD.includes(yD) || "string" !== typeof FD || "string" !== typeof kD || "boolean" !== typeof uD) return null;
      var yD;
      const hD = {};
      if ("object" === typeof xD && null !== xD)
        for (const [sD, UD] of Object.entries(xD)) "string" !== typeof UD && "number" !== typeof UD || (hD[sD] = UD);
      const rD = Array.isArray(zD) ? zD.filter((DD => "string" === typeof DD)).slice(0, UD) : [];
      return {
        benefit: JD,
        titleKey: FD,
        textKey: kD,
        params: hD,
        lapsed: uD,
        ..."string" === typeof pD ? {
          textKeyNoPurchase: pD
        } : {},
        ...rD.length > 0 ? {
          details: rD
        } : {},
        ..."string" === typeof jD ? {
          noteKey: jD
        } : {},
        ...!0 === tD ? {
          onlyWhereSold: tD
        } : {},
        ..."string" === typeof eD && "" !== eD ? {
          limitLine: eD.slice(0, dD)
        } : {}
      }
    }
  },
  42268: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => dD,
      f: () => xD,
      i: () => sD,
      j: () => UD,
      n: () => kD
    });
    const kD = {
        logs: "worldCodeLogsInChat",
        errors: "worldCodeErrorsInChat"
      },
      sD = "init";
    const UD = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
      xD = "worldCodeCallbackActivity",
      dD = "codeBlockRun"
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);