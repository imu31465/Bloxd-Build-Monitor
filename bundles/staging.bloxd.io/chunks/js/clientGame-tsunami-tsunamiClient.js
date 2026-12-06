export const id = 35;
export const ids = [35];
export const modules = {
  42918: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => Os
    });
    var ks = ts(36585);
    const os = 1e3 / 3;

    function Es(ss, Cs, ts) {
      if ("parenthetical-seconds" === Cs) return ` (${ss}s)`;
      const ks = `${Math.floor(ss/60)}:${(ss%60).toString().padStart(2,"0")}`;
      return ts ? `${ts}${ks}` : ks
    }

    function Ps(ss, Cs, ts, os, Es) {
      var Ps;
      const Os = {
        ...os.baseNametag
      };
      Os.content = [...null !== (Ps = os.baseNametag.content) && void 0 !== Ps ? Ps : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,ks.e)(Es)}`
      }], ss.setOtherEntitySetting(Cs, ts, "nameTagInfo", Os)
    }
    const Os = function(ss, Cs, ts, ks) {
      let Os, {
        localPlayerId: zs
      } = ks;
      const hs = new Map,
        ps = new Map;
      let xs = 0,
        Ds = 0;
      return {
        onCreate: ss => {
          Os = ss
        },
        kD: ss => {
          const Cs = Date.now();
          for (const [ks, os] of hs) {
            const ss = Math.floor((Cs - os.startTime) / 1e3),
              Ps = Math.max(0, os.remainingSeconds - ss);
            if (Ps === os.lastRenderedSecond) continue;
            os.lastRenderedSecond = Ps;
            const ps = {
                str: Es(Ps, os.format, os.prefix),
                style: os.style
              },
              xs = {
                ...os.baseNametag
              };
            var ts;
            if ("content" === os.location) xs.content = [...null !== (ts = os.baseNametag.content) && void 0 !== ts ? ts : [], ps];
            else xs.subtitle = [ps];
            Os.setOtherEntitySetting(zs, ks, "nameTagInfo", xs), Ps <= 0 && hs.delete(ks)
          }
          if (ps.size > 0 && Cs - xs >= os) {
            xs = Cs, Ds = (Ds + 1) % 3;
            let ss = 0;
            for (const [ts, ks] of ps) {
              if (ss++ % 3 !== Ds) continue;
              const os = Math.floor((Cs - ks.startTime) / 1e3);
              if (os === ks.lastRenderedSecond) continue;
              ks.lastRenderedSecond = os;
              const Es = ks.accumulatedIncome + ks.incomePerSecond * BigInt(os);
              Ps(Os, zs, ts, ks, Es)
            }
          }
        },
        onReceivedMessageFromServer: (ss, Cs) => {
          if ("startCountdown" === ss) hs.set(Cs.eId, {
            baseNametag: Cs.baseNametag,
            remainingSeconds: Cs.remainingSeconds,
            startTime: Date.now(),
            format: Cs.format,
            location: Cs.location,
            prefix: Cs.prefix,
            style: Cs.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === ss) hs.delete(Cs.eId);
          else if ("startIncomeTicking" === ss) {
            const ss = {
              baseNametag: Cs.baseNametag,
              accumulatedIncome: BigInt(Cs.accumulatedIncome),
              incomePerSecond: BigInt(Cs.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            ps.set(Cs.eId, ss), Ps(Os, zs, Cs.eId, ss, ss.accumulatedIncome)
          } else "stopIncomeTicking" === ss && ps.delete(Cs.eId) && Os.setOtherEntitySetting(zs, Cs.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (ss, Cs, ts, ks, os, Es) => {
          if (Es && "Mesh" === Os.getEntityType(Es)) {
            const Cs = Os.getEntityName(Es);
            "Upgrades" === Cs ? Os.openShop(ss, !1, "Upgrades") : "Items" === Cs ? Os.openShop(ss, !1, "Items") : "Prestige" === Cs ? Os.openShop(ss, !1, "Prestige") : "Collections" === Cs ? Os.openShop(ss, !1, "Collections") : "Base Skins" === Cs ? Os.openShop(ss, !1, "Base Skins") : "Gauntlet" === Cs ? Os.openShop(ss, !1, "Gauntlet") : "Diamond Shop" === Cs && Os.openShop(ss, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  36585: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os,
      i: () => Ps
    });
    const ks = [{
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

    function os(ss) {
      let Cs, ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof ss) {
        if (!Number.isFinite(ss)) return "0";
        if (Math.abs(ss) < 100) {
          const Cs = ss < 0 ? "-" : "",
            ts = Math.abs(ss);
          return ts >= 10 ? `${Cs}${ts.toFixed(1).replace(/\.0$/,"")}` : `${Cs}${ts.toFixed(2).replace(/\.?0+$/,"")}`
        }
        Cs = BigInt(Math.floor(ss))
      } else Cs = ss;
      const os = Cs < 0n ? -Cs : Cs,
        Es = Cs < 0n ? "-" : "",
        Ps = os.toString();
      if (Ps.length <= ts) return `${Es}${Ps}`;
      const Os = 3 * Math.floor((Ps.length - 1) / 3);
      if (Os < 3) return `${Es}${Ps}`;
      if (Os > 3 * ks.length) {
        const ss = Ps[0],
          Cs = Ps.slice(1, 3).replace(/0+$/, "");
        return `${Es}${Cs?`${ss}.${Cs}`:ss}e${Ps.length-1}`
      }
      const {
        threshold: zs,
        suffix: hs
      } = ks[ks.length - Os / 3], ps = os / zs, xs = Number(1000n * (os % zs) / zs), Ds = Number(ps) + xs / 1e3;
      let qs;
      return qs = Ds >= 100 ? Math.floor(Ds).toString() : Ds >= 10 ? Ds.toFixed(1).replace(/\.0$/, "") : Ds.toFixed(2).replace(/\.?0+$/, ""), `${Es}${qs}${hs}`
    }
    const Es = ks.map((ss => {
      let {
        threshold: Cs,
        suffix: ts
      } = ss;
      return {
        threshold: Number(Cs),
        suffix: ts
      }
    })).filter((ss => {
      let {
        threshold: Cs
      } = ss;
      return Number.isFinite(Cs)
    }));

    function Ps(ss) {
      const Cs = Math.abs(ss),
        ts = ss < 0 ? "-" : "";
      for (const {
          threshold: ks,
          suffix: os
        }
        of Es)
        if (Cs >= ks) {
          const ss = Cs / ks;
          if (ss >= 1e3) return `${ts}${Cs.toExponential(2).replace("e+","e")}`;
          let Es;
          return Es = ss >= 100 ? Math.floor(ss).toString() : ss >= 10 ? ss.toFixed(1).replace(/\.0$/, "") : ss.toFixed(2).replace(/\.?0+$/, ""), `${ts}${Es}${os}`
        } return `${ts}${Cs}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);