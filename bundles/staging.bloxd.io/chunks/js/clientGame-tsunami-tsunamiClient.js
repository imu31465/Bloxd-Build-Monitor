export const id = 35;
export const ids = [35];
export const modules = {
  43820: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => Ks
    });
    var us = Gs(37389);
    const ns = 1e3 / 3;

    function cs(ss, ws, Gs) {
      if ("parenthetical-seconds" === ws) return ` (${ss}s)`;
      const us = `${Math.floor(ss/60)}:${(ss%60).toString().padStart(2,"0")}`;
      return Gs ? `${Gs}${us}` : us
    }

    function Es(ss, ws, Gs, ns, cs) {
      var Es;
      const Ks = {
        ...ns.baseNametag
      };
      Ks.content = [...null !== (Es = ns.baseNametag.content) && void 0 !== Es ? Es : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,us.b)(cs)}`
      }], ss.setOtherEntitySetting(ws, Gs, "nameTagInfo", Ks)
    }
    const Ks = function(ss, ws, Gs, us) {
      let Ks, {
        localPlayerId: bs
      } = us;
      const os = new Map,
        Zs = new Map;
      let Us = 0,
        Ps = 0;
      return {
        onCreate: ss => {
          Ks = ss
        },
        vo: ss => {
          const ws = Date.now();
          for (const [us, ns] of os) {
            const ss = Math.floor((ws - ns.startTime) / 1e3),
              Es = Math.max(0, ns.remainingSeconds - ss);
            if (Es === ns.lastRenderedSecond) continue;
            ns.lastRenderedSecond = Es;
            const Zs = {
                str: cs(Es, ns.format, ns.prefix),
                style: ns.style
              },
              Us = {
                ...ns.baseNametag
              };
            var Gs;
            if ("content" === ns.location) Us.content = [...null !== (Gs = ns.baseNametag.content) && void 0 !== Gs ? Gs : [], Zs];
            else Us.subtitle = [Zs];
            Ks.setOtherEntitySetting(bs, us, "nameTagInfo", Us), Es <= 0 && os.delete(us)
          }
          if (Zs.size > 0 && ws - Us >= ns) {
            Us = ws, Ps = (Ps + 1) % 3;
            let ss = 0;
            for (const [Gs, us] of Zs) {
              if (ss++ % 3 !== Ps) continue;
              const ns = Math.floor((ws - us.startTime) / 1e3);
              if (ns === us.lastRenderedSecond) continue;
              us.lastRenderedSecond = ns;
              const cs = us.accumulatedIncome + us.incomePerSecond * BigInt(ns);
              Es(Ks, bs, Gs, us, cs)
            }
          }
        },
        onReceivedMessageFromServer: (ss, ws) => {
          if ("startCountdown" === ss) os.set(ws.eId, {
            baseNametag: ws.baseNametag,
            remainingSeconds: ws.remainingSeconds,
            startTime: Date.now(),
            format: ws.format,
            location: ws.location,
            prefix: ws.prefix,
            style: ws.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === ss) os.delete(ws.eId);
          else if ("startIncomeTicking" === ss) {
            const ss = {
              baseNametag: ws.baseNametag,
              accumulatedIncome: BigInt(ws.accumulatedIncome),
              incomePerSecond: BigInt(ws.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            Zs.set(ws.eId, ss), Es(Ks, bs, ws.eId, ss, ss.accumulatedIncome)
          } else "stopIncomeTicking" === ss && Zs.delete(ws.eId) && Ks.setOtherEntitySetting(bs, ws.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (ss, ws, Gs, us, ns, cs) => {
          if (cs && "Mesh" === Ks.getEntityType(cs)) {
            const ws = Ks.getEntityName(cs);
            "Upgrades" === ws ? Ks.openShop(ss, !1, "Upgrades") : "Items" === ws ? Ks.openShop(ss, !1, "Items") : "Prestige" === ws ? Ks.openShop(ss, !1, "Prestige") : "Collections" === ws ? Ks.openShop(ss, !1, "Collections") : "Base Skins" === ws ? Ks.openShop(ss, !1, "Base Skins") : "Gauntlet" === ws ? Ks.openShop(ss, !1, "Gauntlet") : "Diamond Shop" === ws && Ks.openShop(ss, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  37389: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ns,
      e: () => Es
    });
    const us = [{
      threshold: 10n ** 180n,
      suffix: "NoQig"
    }, {
      threshold: 10n ** 177n,
      suffix: "OcQig"
    }, {
      threshold: 10n ** 174n,
      suffix: "SpQig"
    }, {
      threshold: 10n ** 171n,
      suffix: "SQig"
    }, {
      threshold: 10n ** 168n,
      suffix: "QiQig"
    }, {
      threshold: 10n ** 165n,
      suffix: "QaQig"
    }, {
      threshold: 10n ** 162n,
      suffix: "TQig"
    }, {
      threshold: 10n ** 159n,
      suffix: "DQig"
    }, {
      threshold: 10n ** 156n,
      suffix: "UQig"
    }, {
      threshold: 10n ** 153n,
      suffix: "Qig"
    }, {
      threshold: 10n ** 150n,
      suffix: "NoQag"
    }, {
      threshold: 10n ** 147n,
      suffix: "OcQag"
    }, {
      threshold: 10n ** 144n,
      suffix: "SpQag"
    }, {
      threshold: 10n ** 141n,
      suffix: "SQag"
    }, {
      threshold: 10n ** 138n,
      suffix: "QiQag"
    }, {
      threshold: 10n ** 135n,
      suffix: "QaQag"
    }, {
      threshold: 10n ** 132n,
      suffix: "TQag"
    }, {
      threshold: 10n ** 129n,
      suffix: "DQag"
    }, {
      threshold: 10n ** 126n,
      suffix: "UQag"
    }, {
      threshold: 10n ** 123n,
      suffix: "Qag"
    }, {
      threshold: 10n ** 120n,
      suffix: "NoTg"
    }, {
      threshold: 10n ** 117n,
      suffix: "OcTg"
    }, {
      threshold: 10n ** 114n,
      suffix: "SpTg"
    }, {
      threshold: 10n ** 111n,
      suffix: "STg"
    }, {
      threshold: 10n ** 108n,
      suffix: "QiTg"
    }, {
      threshold: 10n ** 105n,
      suffix: "QaTg"
    }, {
      threshold: 10n ** 102n,
      suffix: "TTg"
    }, {
      threshold: 10n ** 99n,
      suffix: "DTg"
    }, {
      threshold: 10n ** 96n,
      suffix: "UTg"
    }, {
      threshold: 10n ** 93n,
      suffix: "Tg"
    }, {
      threshold: 10n ** 90n,
      suffix: "NoVg"
    }, {
      threshold: 10n ** 87n,
      suffix: "OcVg"
    }, {
      threshold: 10n ** 84n,
      suffix: "SpVg"
    }, {
      threshold: 10n ** 81n,
      suffix: "SVg"
    }, {
      threshold: 10n ** 78n,
      suffix: "QiVg"
    }, {
      threshold: 10n ** 75n,
      suffix: "QaVg"
    }, {
      threshold: 10n ** 72n,
      suffix: "TVg"
    }, {
      threshold: 10n ** 69n,
      suffix: "DVg"
    }, {
      threshold: 10n ** 66n,
      suffix: "UVg"
    }, {
      threshold: 10n ** 63n,
      suffix: "Vg"
    }, {
      threshold: 10n ** 60n,
      suffix: "NoD"
    }, {
      threshold: 10n ** 57n,
      suffix: "OcD"
    }, {
      threshold: 10n ** 54n,
      suffix: "SpD"
    }, {
      threshold: 10n ** 51n,
      suffix: "SD"
    }, {
      threshold: 10n ** 48n,
      suffix: "QiD"
    }, {
      threshold: 10n ** 45n,
      suffix: "QaD"
    }, {
      threshold: 10n ** 42n,
      suffix: "TD"
    }, {
      threshold: 10n ** 39n,
      suffix: "DD"
    }, {
      threshold: 10n ** 36n,
      suffix: "UD"
    }, {
      threshold: 10n ** 33n,
      suffix: "D"
    }, {
      threshold: 10n ** 30n,
      suffix: "No"
    }, {
      threshold: 10n ** 27n,
      suffix: "Oc"
    }, {
      threshold: 10n ** 24n,
      suffix: "Sep"
    }, {
      threshold: 10n ** 21n,
      suffix: "S"
    }, {
      threshold: 10n ** 18n,
      suffix: "Qi"
    }, {
      threshold: 10n ** 15n,
      suffix: "Qa"
    }, {
      threshold: 10n ** 12n,
      suffix: "T"
    }, {
      threshold: 10n ** 9n,
      suffix: "B"
    }, {
      threshold: 10n ** 6n,
      suffix: "M"
    }, {
      threshold: 1000n,
      suffix: "K"
    }];

    function ns(ss) {
      let ws, Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof ss) {
        if (!Number.isFinite(ss)) return "0";
        if (Math.abs(ss) < 100) {
          const ws = ss < 0 ? "-" : "",
            Gs = Math.abs(ss);
          return Gs >= 10 ? `${ws}${Gs.toFixed(1).replace(/\.0$/,"")}` : `${ws}${Gs.toFixed(2).replace(/\.?0+$/,"")}`
        }
        ws = BigInt(Math.floor(ss))
      } else ws = ss;
      const ns = ws < 0n ? -ws : ws,
        cs = ws < 0n ? "-" : "",
        Es = ns.toString();
      if (Es.length <= Gs) return `${cs}${Es}`;
      const Ks = 3 * Math.floor((Es.length - 1) / 3);
      if (Ks < 3) return `${cs}${Es}`;
      if (Ks > 3 * us.length) {
        const ss = Es[0],
          ws = Es.slice(1, 3).replace(/0+$/, "");
        return `${cs}${ws?`${ss}.${ws}`:ss}e${Es.length-1}`
      }
      const {
        threshold: bs,
        suffix: os
      } = us[us.length - Ks / 3], Zs = ns / bs, Us = Number(1000n * (ns % bs) / bs), Ps = Number(Zs) + Us / 1e3;
      let xs;
      return xs = Ps >= 100 ? Math.floor(Ps).toString() : Ps >= 10 ? Ps.toFixed(1).replace(/\.0$/, "") : Ps.toFixed(2).replace(/\.?0+$/, ""), `${cs}${xs}${os}`
    }
    const cs = us.map((ss => {
      let {
        threshold: ws,
        suffix: Gs
      } = ss;
      return {
        threshold: Number(ws),
        suffix: Gs
      }
    })).filter((ss => {
      let {
        threshold: ws
      } = ss;
      return Number.isFinite(ws)
    }));

    function Es(ss) {
      const ws = Math.abs(ss),
        Gs = ss < 0 ? "-" : "";
      for (const {
          threshold: us,
          suffix: ns
        }
        of cs)
        if (ws >= us) {
          const ss = ws / us;
          if (ss >= 1e3) return `${Gs}${ws.toExponential(2).replace("e+","e")}`;
          let cs;
          return cs = ss >= 100 ? Math.floor(ss).toString() : ss >= 10 ? ss.toFixed(1).replace(/\.0$/, "") : ss.toFixed(2).replace(/\.?0+$/, ""), `${Gs}${cs}${ns}`
        } return `${Gs}${ws}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);