export const id = 32;
export const ids = [32];
export const modules = {
  41710: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => ls
    });
    var Ts = fs(35752);
    const ws = 1e3 / 3;

    function Ds(ss, Qs, fs) {
      if ("parenthetical-seconds" === Qs) return ` (${ss}s)`;
      const Ts = `${Math.floor(ss/60)}:${(ss%60).toString().padStart(2,"0")}`;
      return fs ? `${fs}${Ts}` : Ts
    }

    function Ks(ss, Qs, fs, ws, Ds) {
      var Ks;
      const ls = {
        ...ws.baseNametag
      };
      ls.content = [...null !== (Ks = ws.baseNametag.content) && void 0 !== Ks ? Ks : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,Ts.d)(Ds)}`
      }], ss.setOtherEntitySetting(Qs, fs, "nameTagInfo", ls)
    }
    const ls = function(ss, Qs, fs, Ts) {
      let ls, {
        localPlayerId: Fs
      } = Ts;
      const vs = new Map,
        Us = new Map;
      let Hs = 0,
        as = 0;
      return {
        onCreate: ss => {
          ls = ss
        },
        kH: ss => {
          const Qs = Date.now();
          for (const [Ts, ws] of vs) {
            const ss = Math.floor((Qs - ws.startTime) / 1e3),
              Ks = Math.max(0, ws.remainingSeconds - ss);
            if (Ks === ws.lastRenderedSecond) continue;
            ws.lastRenderedSecond = Ks;
            const Us = {
                str: Ds(Ks, ws.format, ws.prefix),
                style: ws.style
              },
              Hs = {
                ...ws.baseNametag
              };
            var fs;
            if ("content" === ws.location) Hs.content = [...null !== (fs = ws.baseNametag.content) && void 0 !== fs ? fs : [], Us];
            else Hs.subtitle = [Us];
            ls.setOtherEntitySetting(Fs, Ts, "nameTagInfo", Hs), Ks <= 0 && vs.delete(Ts)
          }
          if (Us.size > 0 && Qs - Hs >= ws) {
            Hs = Qs, as = (as + 1) % 3;
            let ss = 0;
            for (const [fs, Ts] of Us) {
              if (ss++ % 3 !== as) continue;
              const ws = Math.floor((Qs - Ts.startTime) / 1e3);
              if (ws === Ts.lastRenderedSecond) continue;
              Ts.lastRenderedSecond = ws;
              const Ds = Ts.accumulatedIncome + Ts.incomePerSecond * BigInt(ws);
              Ks(ls, Fs, fs, Ts, Ds)
            }
          }
        },
        onReceivedMessageFromServer: (ss, Qs) => {
          if ("startCountdown" === ss) vs.set(Qs.eId, {
            baseNametag: Qs.baseNametag,
            remainingSeconds: Qs.remainingSeconds,
            startTime: Date.now(),
            format: Qs.format,
            location: Qs.location,
            prefix: Qs.prefix,
            style: Qs.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === ss) vs.delete(Qs.eId);
          else if ("startIncomeTicking" === ss) {
            const ss = {
              baseNametag: Qs.baseNametag,
              accumulatedIncome: BigInt(Qs.accumulatedIncome),
              incomePerSecond: BigInt(Qs.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            Us.set(Qs.eId, ss), Ks(ls, Fs, Qs.eId, ss, ss.accumulatedIncome)
          } else "stopIncomeTicking" === ss && Us.delete(Qs.eId) && ls.setOtherEntitySetting(Fs, Qs.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (ss, Qs, fs, Ts, ws, Ds) => {
          if (Ds && "Mesh" === ls.getEntityType(Ds)) {
            const Qs = ls.getEntityName(Ds);
            "Upgrades" === Qs ? ls.openShop(ss, !1, "Upgrades") : "Items" === Qs ? ls.openShop(ss, !1, "Items") : "Prestige" === Qs ? ls.openShop(ss, !1, "Prestige") : "Collections" === Qs ? ls.openShop(ss, !1, "Collections") : "Base Skins" === Qs ? ls.openShop(ss, !1, "Base Skins") : "Gauntlet" === Qs ? ls.openShop(ss, !1, "Gauntlet") : "Diamond Shop" === Qs && ls.openShop(ss, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  35752: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws,
      f: () => Ks
    });
    const Ts = [{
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

    function ws(ss) {
      let Qs, fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof ss) {
        if (!Number.isFinite(ss)) return "0";
        if (Math.abs(ss) < 100) {
          const Qs = ss < 0 ? "-" : "",
            fs = Math.abs(ss);
          return fs >= 10 ? `${Qs}${fs.toFixed(1).replace(/\.0$/,"")}` : `${Qs}${fs.toFixed(2).replace(/\.?0+$/,"")}`
        }
        Qs = BigInt(Math.floor(ss))
      } else Qs = ss;
      const ws = Qs < 0n ? -Qs : Qs,
        Ds = Qs < 0n ? "-" : "",
        Ks = ws.toString();
      if (Ks.length <= fs) return `${Ds}${Ks}`;
      const ls = 3 * Math.floor((Ks.length - 1) / 3);
      if (ls < 3) return `${Ds}${Ks}`;
      if (ls > 3 * Ts.length) {
        const ss = Ks[0],
          Qs = Ks.slice(1, 3).replace(/0+$/, "");
        return `${Ds}${Qs?`${ss}.${Qs}`:ss}e${Ks.length-1}`
      }
      const {
        threshold: Fs,
        suffix: vs
      } = Ts[Ts.length - ls / 3], Us = ws / Fs, Hs = Number(1000n * (ws % Fs) / Fs), as = Number(Us) + Hs / 1e3;
      let Bs;
      return Bs = as >= 100 ? Math.floor(as).toString() : as >= 10 ? as.toFixed(1).replace(/\.0$/, "") : as.toFixed(2).replace(/\.?0+$/, ""), `${Ds}${Bs}${vs}`
    }
    const Ds = Ts.map((ss => {
      let {
        threshold: Qs,
        suffix: fs
      } = ss;
      return {
        threshold: Number(Qs),
        suffix: fs
      }
    })).filter((ss => {
      let {
        threshold: Qs
      } = ss;
      return Number.isFinite(Qs)
    }));

    function Ks(ss) {
      const Qs = Math.abs(ss),
        fs = ss < 0 ? "-" : "";
      for (const {
          threshold: Ts,
          suffix: ws
        }
        of Ds)
        if (Qs >= Ts) {
          const ss = Qs / Ts;
          if (ss >= 1e3) return `${fs}${Qs.toExponential(2).replace("e+","e")}`;
          let Ds;
          return Ds = ss >= 100 ? Math.floor(ss).toString() : ss >= 10 ? ss.toFixed(1).replace(/\.0$/, "") : ss.toFixed(2).replace(/\.?0+$/, ""), `${fs}${Ds}${ws}`
        } return `${fs}${Qs}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);