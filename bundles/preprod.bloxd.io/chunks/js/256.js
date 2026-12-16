export const id = 256;
export const ids = [256];
export const modules = {
  42299: (II, JI, iI) => {
    iI.d(JI, {
      b: () => uI,
      d: () => wI
    });
    var pI = iI(2048),
      rI = iI(2706),
      mI = iI(2679);
    const EI = 1e4;
    let gI = 0;

    function wI(II) {
      const JI = ++gI;
      return new Promise((iI => {
        const gI = JI => {
            wI(), clearTimeout(MI), !1 === (null === JI || void 0 === JI ? void 0 : JI.ok) && (0, pI.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: II.type
            }), iI(JI)
          },
          wI = rI.d.subscribe("lobbyManage", (II => {
            const iI = function(II, JI) {
              var iI;
              return null !== (iI = null === II || void 0 === II ? void 0 : II.results.find((II => II.requestId === JI))) && void 0 !== iI ? iI : null
            }(II, JI);
            null !== iI && gI(iI)
          })),
          MI = setTimeout((() => {
            gI(null)
          }), EI);
        mI.gameBridge.send("lobbyManage", {
          ...II,
          requestId: JI
        })
      }))
    }
    const MI = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class uI {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wI;
        this.onChange = II, this.sendAction = JI, this.pending = new Map, this.statuses = new Map
      }
      send(II, JI, iI) {
        var pI;
        return this.statuses.delete(JI), this.pending.set(JI, (null !== (pI = this.pending.get(JI)) && void 0 !== pI ? pI : 0) + 1), this.sendAction(II).then((II => {
          var pI;
          const rI = null !== II && void 0 !== II ? II : {
              requestId: -1,
              ok: !1,
              message: MI
            },
            mI = (null !== (pI = this.pending.get(JI)) && void 0 !== pI ? pI : 1) - 1;
          mI > 0 ? this.pending.set(JI, mI) : this.pending.delete(JI);
          const EI = !rI.ok || rI.message.length > 0 ? rI.message : null === iI ? null : [iI];
          return null !== EI && this.statuses.set(JI, {
            ok: rI.ok,
            text: EI,
            until: Date.now() + 4e3
          }), this.onChange(), rI
        }))
      }
      show(II, JI) {
        this.statuses.set(II, {
          ...JI,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(II) {
        for (const [JI, iI] of this.statuses) iI.until <= II && this.statuses.delete(JI)
      }
      nextDeadline() {
        let II = null;
        for (const iI of this.statuses.values()) {
          var JI;
          II = Math.min(null !== (JI = II) && void 0 !== JI ? JI : 1 / 0, iI.until)
        }
        return II
      }
      statusOf(II, JI) {
        const iI = this.statuses.get(II);
        return !iI || iI.until <= JI ? null : {
          ok: iI.ok,
          text: iI.text
        }
      }
      isPending(II) {
        return this.pending.has(II)
      }
    }
  },
  42305: (II, JI, iI) => {
    iI.d(JI, {
      c: () => gI,
      d: () => xI,
      g: () => uI,
      j: () => MI,
      m: () => EI,
      q: () => pI,
      s: () => mI
    });
    const pI = 2;

    function rI(II, JI, iI) {
      const pI = II.filter((II => II.name !== JI)),
        rI = pI.filter((II => "none" === II.role)).sort(((II, JI) => JI.at - II.at)),
        mI = pI.filter((II => "none" !== II.role)).sort(((II, JI) => iI.indexOf(II.role) - iI.indexOf(JI.role) || JI.at - II.at));
      return [...II.some((II => II.name === JI)) && null !== JI ? [JI] : [], ...[...rI, ...mI].map((II => II.name))]
    }

    function mI(II, JI) {
      const iI = II.banned.map((II => II.name)),
        pI = new Set(iI);
      return {
        here: rI(II.here, JI, II.roles.map((II => II.role))),
        away: II.away.filter((II => !pI.has(II.name))).map((II => II.name)),
        banned: iI
      }
    }

    function EI(II, JI, iI) {
      const pI = new Set([...II.here, ...II.away, ...II.banned]),
        rI = mI(JI, iI),
        EI = JI => {
          const iI = rI[JI].filter((II => !pI.has(II)));
          for (const II of iI) pI.add(II);
          return [...II[JI], ...iI]
        };
      return {
        here: EI("here"),
        away: EI("away"),
        banned: EI("banned")
      }
    }

    function gI(II, JI) {
      const iI = II.here.find((II => II.name === JI));
      if (iI) return {
        section: "here",
        player: iI
      };
      const pI = II.banned.find((II => II.name === JI));
      if (pI) return {
        section: "banned",
        bannedAt: pI.at
      };
      const rI = II.away.find((II => II.name === JI));
      return rI ? {
        section: "away",
        player: rI
      } : {
        section: "gone"
      }
    }
    const wI = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function MI(II) {
      const JI = II.can.roles.filter((JI => "none" !== JI || "none" !== II.role));
      return JI.some((JI => JI !== II.role)) ? JI : []
    }

    function uI(II, JI) {
      if ("banned" === II.section) return {
        ...wI,
        unban: !0
      };
      if ("gone" === II.section) return wI;
      const {
        player: iI
      } = II, pI = "here" === II.section, rI = MI(iI), mI = pI && JI && null !== iI.gamemode && iI.can.gamemode;
      return {
        gamemode: mI,
        roles: rI,
        fixedRole: 0 !== rI.length || "none" === iI.role && !mI ? null : iI.role,
        kick: pI && iI.can.kick,
        ban: iI.can.ban,
        unban: !1
      }
    }

    function xI(II, JI) {
      return II.here.filter((II => II.name !== JI && "none" === II.role && II.can.kick)).length
    }
  },
  42649: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI,
      d: () => gI
    });
    var pI = iI(66),
      rI = iI(4376),
      mI = iI(42299);

    function EI() {
      const II = (0, rI.m)("lobbyManage"),
        [JI, iI] = (0, pI.useReducer)((II => II + 1), 0),
        [EI] = (0, pI.useState)((() => new mI.b(iI)));
      return (0, pI.useEffect)((() => {
        const II = EI.nextDeadline();
        if (null === II) return;
        const JI = setTimeout((() => {
          EI.expire(Date.now()), iI()
        }), Math.max(0, II - Date.now()));
        return () => {
          clearTimeout(JI)
        }
      })), (0, pI.useMemo)((() => null === II ? null : {
        state: II,
        send: (II, JI, pI) => {
          const rI = EI.send(II, JI, null !== pI && void 0 !== pI ? pI : null);
          return iI(), rI
        },
        statusOf: II => EI.statusOf(II, Date.now()),
        showStatus: (II, JI) => {
          EI.show(II, JI)
        },
        isPending: II => EI.isPending(II)
      }), [II, JI, EI])
    }

    function gI() {
      const [II, JI] = (0, pI.useState)(new Map);
      return {
        get: JI => II.get(JI),
        hold: (0, pI.useCallback)(((II, iI, pI) => {
          JI((JI => new Map(JI).set(II, iI))), pI.then((() => {
            JI((JI => {
              const iI = new Map(JI);
              return iI.delete(II), iI
            }))
          }))
        }), [])
      }
    }
  },
  42609: (II, JI, iI) => {
    iI.d(JI, {
      b: () => PI,
      f: () => eI,
      h: () => xI,
      k: () => kI
    });
    var pI = iI(42614);
    const rI = "Plugin|SeasonPass|RewardsCredited",
      mI = 40;
    var EI = iI(12971),
      gI = iI(42620),
      wI = iI(4581),
      MI = iI(19);
    let uI = null;

    function xI(II) {
      uI = II
    }

    function kI() {
      const II = uI;
      return uI = null, II
    }

    function eI(II) {
      return "refetchCode" === II || II === pI.f || II === pI.c || "devDownloadJson" === II || II.startsWith("Plugin")
    }

    function PI(II, JI) {
      if ("refetchCode" !== II)
        if (II !== pI.f)
          if (II !== pI.c)
            if ("Plugin|WorldBuilder|WorldLinked" !== II)
              if ("Plugin|MobAiPlugin|ShowPetUi" !== II)
                if (II !== gI.g)
                  if (II !== rI)
                    if (II !== EI.j) Promise.all([iI.e(156), iI.e(152), iI.e(147)]).then((() => iI(56505))).then((iI => {
                      let {
                        runClientGameMessage: pI
                      } = iI;
                      pI(II, JI)
                    })).catch((JI => {
                      console.error(`Game message ${II} failed`, JI)
                    }));
                    else {
                      const pI = (0, EI.c)(JI);
                      if (null === pI) return;
                      iI.e(255).then((() => iI(12965))).then((II => {
                        let {
                          openRankBenefitPopup: JI
                        } = II;
                        JI(pI)
                      })).catch((JI => {
                        console.error(`Game message ${II} failed`, JI)
                      }))
                    }
      else {
        const pI = function(II) {
          if (!Array.isArray(II)) return null;
          const JI = II.filter((II => "string" === typeof(null === II || void 0 === II ? void 0 : II.name) && "number" === typeof(null === II || void 0 === II ? void 0 : II.amount))).slice(0, mI).map((II => {
            let {
              name: JI,
              amount: iI
            } = II;
            return {
              name: JI,
              amount: iI
            }
          }));
          return JI.length > 0 ? JI : null
        }(JI);
        if (null === pI) return;
        iI.e(377).then((() => iI(56497))).then((II => {
          let {
            openSeasonPassRewardsCreditedPopup: JI
          } = II;
          JI(pI)
        })).catch((JI => {
          console.error(`Game message ${II} failed`, JI)
        }))
      } else(0, wI.c)() && Promise.all([iI.e(271), iI.e(315), iI.e(298)]).then((() => iI(44965))).then((II => {
        let {
          achievementClientState: iI
        } = II;
        iI.applyServerMessage(JI)
      })).catch((II => {
        console.error("Achievements message failed", II)
      }));
      else MI.p.Mx("showPetUi", JI);
      else MI.p.Mx("WorldLinkedSchematic", JI);
      else MI.p.Mx("codeBlockRun", JI);
      else MI.p.Mx("worldCodeCallbackActivity", JI);
      else MI.p.Mx("refetchCode")
    }
  },
  42620: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI,
      g: () => pI,
      k: () => gI
    });
    const pI = "Plugin|Achievements",
      rI = 8,
      mI = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function EI(II) {
      return "object" === typeof II && null !== II && !Array.isArray(II)
    }

    function gI(II) {
      return EI(II) && mI.includes(II.achKind) ? II : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  12971: (II, JI, iI) => {
    iI.d(JI, {
      c: () => wI,
      g: () => EI,
      j: () => pI
    });
    const pI = "Plugin|RankBenefits|Popup",
      rI = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      mI = 32,
      EI = 4e3,
      gI = 200;

    function wI(II) {
      if ("object" !== typeof II || null === II) return null;
      const {
        benefit: JI,
        titleKey: iI,
        textKey: pI,
        params: EI,
        lapsed: wI,
        textKeyNoPurchase: MI,
        details: uI,
        noteKey: xI,
        onlyWhereSold: kI,
        limitLine: eI
      } = II;
      if (PI = JI, !rI.includes(PI) || "string" !== typeof iI || "string" !== typeof pI || "boolean" !== typeof wI) return null;
      var PI;
      const DI = {};
      if ("object" === typeof EI && null !== EI)
        for (const [rI, mI] of Object.entries(EI)) "string" !== typeof mI && "number" !== typeof mI || (DI[rI] = mI);
      const LI = Array.isArray(uI) ? uI.filter((II => "string" === typeof II)).slice(0, mI) : [];
      return {
        benefit: JI,
        titleKey: iI,
        textKey: pI,
        params: DI,
        lapsed: wI,
        ..."string" === typeof MI ? {
          textKeyNoPurchase: MI
        } : {},
        ...LI.length > 0 ? {
          details: LI
        } : {},
        ..."string" === typeof xI ? {
          noteKey: xI
        } : {},
        ...!0 === kI ? {
          onlyWhereSold: kI
        } : {},
        ..."string" === typeof eI && "" !== eI ? {
          limitLine: eI.slice(0, gI)
        } : {}
      }
    }
  },
  42614: (II, JI, iI) => {
    iI.d(JI, {
      c: () => gI,
      f: () => EI,
      g: () => rI,
      h: () => mI,
      l: () => pI
    });
    const pI = {
        logs: "worldCodeLogsInChat",
        errors: "worldCodeErrorsInChat"
      },
      rI = "init";
    const mI = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
      EI = "worldCodeCallbackActivity",
      gI = "codeBlockRun"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);