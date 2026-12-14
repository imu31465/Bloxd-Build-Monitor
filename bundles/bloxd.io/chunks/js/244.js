export const id = 244;
export const ids = [244];
export const modules = {
  41540: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => pY,
      g: () => VY
    });
    var lY = bY(1932),
      HY = bY(2569),
      vY = bY(2547);
    const qY = 1e4;
    let BY = 0;

    function VY(YY) {
      const QY = ++BY;
      return new Promise((bY => {
        const BY = QY => {
            VY(), clearTimeout(yY), !1 === (null === QY || void 0 === QY ? void 0 : QY.ok) && (0, lY.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: YY.type
            }), bY(QY)
          },
          VY = HY.c.subscribe("lobbyManage", (YY => {
            const bY = function(YY, QY) {
              var bY;
              return null !== (bY = null === YY || void 0 === YY ? void 0 : YY.results.find((YY => YY.requestId === QY))) && void 0 !== bY ? bY : null
            }(YY, QY);
            null !== bY && BY(bY)
          })),
          yY = setTimeout((() => {
            BY(null)
          }), qY);
        vY.gameBridge.send("lobbyManage", {
          ...YY,
          requestId: QY
        })
      }))
    }
    const yY = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class pY {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VY;
        this.onChange = YY, this.sendAction = QY, this.pending = new Map, this.statuses = new Map
      }
      send(YY, QY, bY) {
        var lY;
        return this.statuses.delete(QY), this.pending.set(QY, (null !== (lY = this.pending.get(QY)) && void 0 !== lY ? lY : 0) + 1), this.sendAction(YY).then((YY => {
          var lY;
          const HY = null !== YY && void 0 !== YY ? YY : {
              requestId: -1,
              ok: !1,
              message: yY
            },
            vY = (null !== (lY = this.pending.get(QY)) && void 0 !== lY ? lY : 1) - 1;
          vY > 0 ? this.pending.set(QY, vY) : this.pending.delete(QY);
          const qY = !HY.ok || HY.message.length > 0 ? HY.message : null === bY ? null : [bY];
          return null !== qY && this.statuses.set(QY, {
            ok: HY.ok,
            text: qY,
            until: Date.now() + 4e3
          }), this.onChange(), HY
        }))
      }
      show(YY, QY) {
        this.statuses.set(YY, {
          ...QY,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(YY) {
        for (const [QY, bY] of this.statuses) bY.until <= YY && this.statuses.delete(QY)
      }
      nextDeadline() {
        let YY = null;
        for (const bY of this.statuses.values()) {
          var QY;
          YY = Math.min(null !== (QY = YY) && void 0 !== QY ? QY : 1 / 0, bY.until)
        }
        return YY
      }
      statusOf(YY, QY) {
        const bY = this.statuses.get(YY);
        return !bY || bY.until <= QY ? null : {
          ok: bY.ok,
          text: bY.text
        }
      }
      isPending(YY) {
        return this.pending.has(YY)
      }
    }
  },
  41543: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY,
      d: () => ZY,
      h: () => pY,
      l: () => yY,
      n: () => qY,
      o: () => lY,
      r: () => vY
    });
    const lY = 2;

    function HY(YY, QY, bY) {
      const lY = YY.filter((YY => YY.name !== QY)),
        HY = lY.filter((YY => "none" === YY.role)).sort(((YY, QY) => QY.at - YY.at)),
        vY = lY.filter((YY => "none" !== YY.role)).sort(((YY, QY) => bY.indexOf(YY.role) - bY.indexOf(QY.role) || QY.at - YY.at));
      return [...YY.some((YY => YY.name === QY)) && null !== QY ? [QY] : [], ...[...HY, ...vY].map((YY => YY.name))]
    }

    function vY(YY, QY) {
      const bY = YY.banned.map((YY => YY.name)),
        lY = new Set(bY);
      return {
        here: HY(YY.here, QY, YY.roles.map((YY => YY.role))),
        away: YY.away.filter((YY => !lY.has(YY.name))).map((YY => YY.name)),
        banned: bY
      }
    }

    function qY(YY, QY, bY) {
      const lY = new Set([...YY.here, ...YY.away, ...YY.banned]),
        HY = vY(QY, bY),
        qY = QY => {
          const bY = HY[QY].filter((YY => !lY.has(YY)));
          for (const YY of bY) lY.add(YY);
          return [...YY[QY], ...bY]
        };
      return {
        here: qY("here"),
        away: qY("away"),
        banned: qY("banned")
      }
    }

    function BY(YY, QY) {
      const bY = YY.here.find((YY => YY.name === QY));
      if (bY) return {
        section: "here",
        player: bY
      };
      const lY = YY.banned.find((YY => YY.name === QY));
      if (lY) return {
        section: "banned",
        bannedAt: lY.at
      };
      const HY = YY.away.find((YY => YY.name === QY));
      return HY ? {
        section: "away",
        player: HY
      } : {
        section: "gone"
      }
    }
    const VY = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function yY(YY) {
      const QY = YY.can.roles.filter((QY => "none" !== QY || "none" !== YY.role));
      return QY.some((QY => QY !== YY.role)) ? QY : []
    }

    function pY(YY, QY) {
      if ("banned" === YY.section) return {
        ...VY,
        unban: !0
      };
      if ("gone" === YY.section) return VY;
      const {
        player: bY
      } = YY, lY = "here" === YY.section, HY = yY(bY), vY = lY && QY && null !== bY.gamemode && bY.can.gamemode;
      return {
        gamemode: vY,
        roles: HY,
        fixedRole: 0 !== HY.length || "none" === bY.role && !vY ? null : bY.role,
        kick: lY && bY.can.kick,
        ban: bY.can.ban,
        unban: !1
      }
    }

    function ZY(YY, QY) {
      return YY.here.filter((YY => YY.name !== QY && "none" === YY.role && YY.can.kick)).length
    }
  },
  41874: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => CY,
      h: () => fY,
      i: () => pY,
      l: () => ZY
    });
    const lY = "Plugin|SeasonPass|RewardsCredited",
      HY = 40;
    var vY = bY(12523),
      qY = bY(41882),
      BY = bY(4347),
      VY = bY(18);
    let yY = null;

    function pY(YY) {
      yY = YY
    }

    function ZY() {
      const YY = yY;
      return yY = null, YY
    }

    function fY(YY) {
      return "refetchCode" === YY || "devDownloadJson" === YY || YY.startsWith("Plugin")
    }

    function CY(YY, QY) {
      if ("refetchCode" !== YY)
        if ("Plugin|WorldBuilder|WorldLinked" !== YY)
          if ("Plugin|MobAiPlugin|ShowPetUi" !== YY)
            if (YY !== qY.g)
              if (YY !== lY)
                if (YY !== vY.h) Promise.all([bY.e(145), bY.e(142), bY.e(137)]).then((() => bY(55158))).then((bY => {
                  let {
                    runClientGameMessage: lY
                  } = bY;
                  lY(YY, QY)
                })).catch((QY => {
                  console.error(`Game message ${YY} failed`, QY)
                }));
                else {
                  const lY = (0, vY.d)(QY);
                  if (null === lY) return;
                  bY.e(243).then((() => bY(12521))).then((YY => {
                    let {
                      openRankBenefitPopup: QY
                    } = YY;
                    QY(lY)
                  })).catch((QY => {
                    console.error(`Game message ${YY} failed`, QY)
                  }))
                }
      else {
        const lY = function(YY) {
          if (!Array.isArray(YY)) return null;
          const QY = YY.filter((YY => "string" === typeof(null === YY || void 0 === YY ? void 0 : YY.name) && "number" === typeof(null === YY || void 0 === YY ? void 0 : YY.amount))).slice(0, HY).map((YY => {
            let {
              name: QY,
              amount: bY
            } = YY;
            return {
              name: QY,
              amount: bY
            }
          }));
          return QY.length > 0 ? QY : null
        }(QY);
        if (null === lY) return;
        bY.e(358).then((() => bY(55154))).then((YY => {
          let {
            openSeasonPassRewardsCreditedPopup: QY
          } = YY;
          QY(lY)
        })).catch((QY => {
          console.error(`Game message ${YY} failed`, QY)
        }))
      } else(0, BY.c)() && Promise.all([bY.e(303), bY.e(334), bY.e(279)]).then((() => bY(43530))).then((YY => {
        let {
          achievementClientState: bY
        } = YY;
        bY.applyServerMessage(QY)
      })).catch((YY => {
        console.error("Achievements message failed", YY)
      }));
      else VY.n.Rp("showPetUi", QY);
      else VY.n.Rp("WorldLinkedSchematic", QY);
      else VY.n.Rp("refetchCode")
    }
  },
  41882: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => HY,
      g: () => lY,
      i: () => BY
    });
    const lY = "Plugin|Achievements",
      HY = 8,
      vY = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function qY(YY) {
      return "object" === typeof YY && null !== YY && !Array.isArray(YY)
    }

    function BY(YY) {
      return qY(YY) && vY.includes(YY.achKind) ? YY : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  12523: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => VY,
      g: () => qY,
      h: () => lY
    });
    const lY = "Plugin|RankBenefits|Popup",
      HY = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      vY = 32,
      qY = 4e3,
      BY = 200;

    function VY(YY) {
      if ("object" !== typeof YY || null === YY) return null;
      const {
        benefit: QY,
        titleKey: bY,
        textKey: lY,
        params: qY,
        lapsed: VY,
        textKeyNoPurchase: yY,
        details: pY,
        noteKey: ZY,
        onlyWhereSold: fY,
        limitLine: CY
      } = YY;
      if (oY = QY, !HY.includes(oY) || "string" !== typeof bY || "string" !== typeof lY || "boolean" !== typeof VY) return null;
      var oY;
      const FY = {};
      if ("object" === typeof qY && null !== qY)
        for (const [HY, vY] of Object.entries(qY)) "string" !== typeof vY && "number" !== typeof vY || (FY[HY] = vY);
      const xY = Array.isArray(pY) ? pY.filter((YY => "string" === typeof YY)).slice(0, vY) : [];
      return {
        benefit: QY,
        titleKey: bY,
        textKey: lY,
        params: FY,
        lapsed: VY,
        ..."string" === typeof yY ? {
          textKeyNoPurchase: yY
        } : {},
        ...xY.length > 0 ? {
          details: xY
        } : {},
        ..."string" === typeof ZY ? {
          noteKey: ZY
        } : {},
        ...!0 === fY ? {
          onlyWhereSold: fY
        } : {},
        ..."string" === typeof CY && "" !== CY ? {
          limitLine: CY.slice(0, BY)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);