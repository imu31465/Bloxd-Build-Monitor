export const id = 244;
export const ids = [244];
export const modules = {
  41202: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => QO,
      f: () => BO
    });
    var kO = EO(1787),
      LO = EO(2463),
      zO = EO(2436);
    const nO = 1e4;
    let dO = 0;

    function BO(OO) {
      const yO = ++dO;
      return new Promise((EO => {
        const dO = yO => {
            BO(), clearTimeout(HO), !1 === (null === yO || void 0 === yO ? void 0 : yO.ok) && (0, kO.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: OO.type
            }), EO(yO)
          },
          BO = LO.e.subscribe("lobbyManage", (OO => {
            const EO = function(OO, yO) {
              var EO;
              return null !== (EO = null === OO || void 0 === OO ? void 0 : OO.results.find((OO => OO.requestId === yO))) && void 0 !== EO ? EO : null
            }(OO, yO);
            null !== EO && dO(EO)
          })),
          HO = setTimeout((() => {
            dO(null)
          }), nO);
        zO.gameBridge.send("lobbyManage", {
          ...OO,
          requestId: yO
        })
      }))
    }
    const HO = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class QO {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BO;
        this.onChange = OO, this.sendAction = yO, this.pending = new Map, this.statuses = new Map
      }
      send(OO, yO, EO) {
        var kO;
        return this.statuses.delete(yO), this.pending.set(yO, (null !== (kO = this.pending.get(yO)) && void 0 !== kO ? kO : 0) + 1), this.sendAction(OO).then((OO => {
          var kO;
          const LO = null !== OO && void 0 !== OO ? OO : {
              requestId: -1,
              ok: !1,
              message: HO
            },
            zO = (null !== (kO = this.pending.get(yO)) && void 0 !== kO ? kO : 1) - 1;
          zO > 0 ? this.pending.set(yO, zO) : this.pending.delete(yO);
          const nO = !LO.ok || LO.message.length > 0 ? LO.message : null === EO ? null : [EO];
          return null !== nO && this.statuses.set(yO, {
            ok: LO.ok,
            text: nO,
            until: Date.now() + 4e3
          }), this.onChange(), LO
        }))
      }
      show(OO, yO) {
        this.statuses.set(OO, {
          ...yO,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(OO) {
        for (const [yO, EO] of this.statuses) EO.until <= OO && this.statuses.delete(yO)
      }
      nextDeadline() {
        let OO = null;
        for (const EO of this.statuses.values()) {
          var yO;
          OO = Math.min(null !== (yO = OO) && void 0 !== yO ? yO : 1 / 0, EO.until)
        }
        return OO
      }
      statusOf(OO, yO) {
        const EO = this.statuses.get(OO);
        return !EO || EO.until <= yO ? null : {
          ok: EO.ok,
          text: EO.text
        }
      }
      isPending(OO) {
        return this.pending.has(OO)
      }
    }
  },
  41211: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO,
      f: () => hO,
      g: () => QO,
      k: () => HO,
      m: () => nO,
      o: () => kO,
      s: () => zO
    });
    const kO = 2;

    function LO(OO, yO, EO) {
      const kO = OO.filter((OO => OO.name !== yO)),
        LO = kO.filter((OO => "none" === OO.role)).sort(((OO, yO) => yO.at - OO.at)),
        zO = kO.filter((OO => "none" !== OO.role)).sort(((OO, yO) => EO.indexOf(OO.role) - EO.indexOf(yO.role) || yO.at - OO.at));
      return [...OO.some((OO => OO.name === yO)) && null !== yO ? [yO] : [], ...[...LO, ...zO].map((OO => OO.name))]
    }

    function zO(OO, yO) {
      const EO = OO.banned.map((OO => OO.name)),
        kO = new Set(EO);
      return {
        here: LO(OO.here, yO, OO.roles.map((OO => OO.role))),
        away: OO.away.filter((OO => !kO.has(OO.name))).map((OO => OO.name)),
        banned: EO
      }
    }

    function nO(OO, yO, EO) {
      const kO = new Set([...OO.here, ...OO.away, ...OO.banned]),
        LO = zO(yO, EO),
        nO = yO => {
          const EO = LO[yO].filter((OO => !kO.has(OO)));
          for (const OO of EO) kO.add(OO);
          return [...OO[yO], ...EO]
        };
      return {
        here: nO("here"),
        away: nO("away"),
        banned: nO("banned")
      }
    }

    function dO(OO, yO) {
      const EO = OO.here.find((OO => OO.name === yO));
      if (EO) return {
        section: "here",
        player: EO
      };
      const kO = OO.banned.find((OO => OO.name === yO));
      if (kO) return {
        section: "banned",
        bannedAt: kO.at
      };
      const LO = OO.away.find((OO => OO.name === yO));
      return LO ? {
        section: "away",
        player: LO
      } : {
        section: "gone"
      }
    }
    const BO = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function HO(OO) {
      const yO = OO.can.roles.filter((yO => "none" !== yO || "none" !== OO.role));
      return yO.some((yO => yO !== OO.role)) ? yO : []
    }

    function QO(OO, yO) {
      if ("banned" === OO.section) return {
        ...BO,
        unban: !0
      };
      if ("gone" === OO.section) return BO;
      const {
        player: EO
      } = OO, kO = "here" === OO.section, LO = HO(EO), zO = kO && yO && null !== EO.gamemode && EO.can.gamemode;
      return {
        gamemode: zO,
        roles: LO,
        fixedRole: 0 !== LO.length || "none" === EO.role && !zO ? null : EO.role,
        kick: kO && EO.can.kick,
        ban: EO.can.ban,
        unban: !1
      }
    }

    function hO(OO, yO) {
      return OO.here.filter((OO => OO.name !== yO && "none" === OO.role && OO.can.kick)).length
    }
  },
  41522: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => tO,
      g: () => VO,
      h: () => QO,
      i: () => hO
    });
    const kO = "Plugin|SeasonPass|RewardsCredited",
      LO = 40;
    var zO = EO(12286),
      nO = EO(41531),
      dO = EO(4234),
      BO = EO(24);
    let HO = null;

    function QO(OO) {
      HO = OO
    }

    function hO() {
      const OO = HO;
      return HO = null, OO
    }

    function VO(OO) {
      return "refetchCode" === OO || "devDownloadJson" === OO || OO.startsWith("Plugin")
    }

    function tO(OO, yO) {
      if ("refetchCode" !== OO)
        if ("Plugin|WorldBuilder|WorldLinked" !== OO)
          if ("Plugin|MobAiPlugin|ShowPetUi" !== OO)
            if (OO !== nO.c)
              if (OO !== kO)
                if (OO !== zO.i) Promise.all([EO.e(145), EO.e(142), EO.e(137)]).then((() => EO(54813))).then((EO => {
                  let {
                    runClientGameMessage: kO
                  } = EO;
                  kO(OO, yO)
                })).catch((yO => {
                  console.error(`Game message ${OO} failed`, yO)
                }));
                else {
                  const kO = (0, zO.b)(yO);
                  if (null === kO) return;
                  EO.e(243).then((() => EO(12279))).then((OO => {
                    let {
                      openRankBenefitPopup: yO
                    } = OO;
                    yO(kO)
                  })).catch((yO => {
                    console.error(`Game message ${OO} failed`, yO)
                  }))
                }
      else {
        const kO = function(OO) {
          if (!Array.isArray(OO)) return null;
          const yO = OO.filter((OO => "string" === typeof(null === OO || void 0 === OO ? void 0 : OO.name) && "number" === typeof(null === OO || void 0 === OO ? void 0 : OO.amount))).slice(0, LO).map((OO => {
            let {
              name: yO,
              amount: EO
            } = OO;
            return {
              name: yO,
              amount: EO
            }
          }));
          return yO.length > 0 ? yO : null
        }(yO);
        if (null === kO) return;
        EO.e(358).then((() => EO(54808))).then((OO => {
          let {
            openSeasonPassRewardsCreditedPopup: yO
          } = OO;
          yO(kO)
        })).catch((yO => {
          console.error(`Game message ${OO} failed`, yO)
        }))
      } else(0, dO.b)() && Promise.all([EO.e(303), EO.e(334), EO.e(279)]).then((() => EO(43237))).then((OO => {
        let {
          achievementClientState: EO
        } = OO;
        EO.applyServerMessage(yO)
      })).catch((OO => {
        console.error("Achievements message failed", OO)
      }));
      else BO.l.Bh("showPetUi", yO);
      else BO.l.Bh("WorldLinkedSchematic", yO);
      else BO.l.Bh("refetchCode")
    }
  },
  41531: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => LO,
      c: () => kO,
      g: () => dO
    });
    const kO = "Plugin|Achievements",
      LO = 8,
      zO = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function nO(OO) {
      return "object" === typeof OO && null !== OO && !Array.isArray(OO)
    }

    function dO(OO) {
      return nO(OO) && zO.includes(OO.achKind) ? OO : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  12286: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => BO,
      e: () => nO,
      i: () => kO
    });
    const kO = "Plugin|RankBenefits|Popup",
      LO = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      zO = 32,
      nO = 4e3,
      dO = 200;

    function BO(OO) {
      if ("object" !== typeof OO || null === OO) return null;
      const {
        benefit: yO,
        titleKey: EO,
        textKey: kO,
        params: nO,
        lapsed: BO,
        textKeyNoPurchase: HO,
        details: QO,
        noteKey: hO,
        onlyWhereSold: VO,
        limitLine: tO
      } = OO;
      if (gO = yO, !LO.includes(gO) || "string" !== typeof EO || "string" !== typeof kO || "boolean" !== typeof BO) return null;
      var gO;
      const wO = {};
      if ("object" === typeof nO && null !== nO)
        for (const [LO, zO] of Object.entries(nO)) "string" !== typeof zO && "number" !== typeof zO || (wO[LO] = zO);
      const bO = Array.isArray(QO) ? QO.filter((OO => "string" === typeof OO)).slice(0, zO) : [];
      return {
        benefit: yO,
        titleKey: EO,
        textKey: kO,
        params: wO,
        lapsed: BO,
        ..."string" === typeof HO ? {
          textKeyNoPurchase: HO
        } : {},
        ...bO.length > 0 ? {
          details: bO
        } : {},
        ..."string" === typeof hO ? {
          noteKey: hO
        } : {},
        ...!0 === VO ? {
          onlyWhereSold: VO
        } : {},
        ..."string" === typeof tO && "" !== tO ? {
          limitLine: tO.slice(0, dO)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);