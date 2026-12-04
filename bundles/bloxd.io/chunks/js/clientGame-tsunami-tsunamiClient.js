export const id = 35;
export const ids = [35];
export const modules = {
  43068: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => Xs
    });
    var fs = xs(36730);
    const Bs = 1e3 / 3;

    function Gs(ss, ds, xs) {
      if ("parenthetical-seconds" === ds) return ` (${ss}s)`;
      const fs = `${Math.floor(ss/60)}:${(ss%60).toString().padStart(2,"0")}`;
      return xs ? `${xs}${fs}` : fs
    }

    function Ys(ss, ds, xs, Bs, Gs) {
      var Ys;
      const Xs = {
        ...Bs.baseNametag
      };
      Xs.content = [...null !== (Ys = Bs.baseNametag.content) && void 0 !== Ys ? Ys : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,fs.c)(Gs)}`
      }], ss.setOtherEntitySetting(ds, xs, "nameTagInfo", Xs)
    }
    const Xs = function(ss, ds, xs, fs) {
      let Xs, {
        localPlayerId: rs
      } = fs;
      const Es = new Map,
        qs = new Map;
      let Ns = 0,
        Ks = 0;
      return {
        onCreate: ss => {
          Xs = ss
        },
        zE: ss => {
          const ds = Date.now();
          for (const [fs, Bs] of Es) {
            const ss = Math.floor((ds - Bs.startTime) / 1e3),
              Ys = Math.max(0, Bs.remainingSeconds - ss);
            if (Ys === Bs.lastRenderedSecond) continue;
            Bs.lastRenderedSecond = Ys;
            const qs = {
                str: Gs(Ys, Bs.format, Bs.prefix),
                style: Bs.style
              },
              Ns = {
                ...Bs.baseNametag
              };
            var xs;
            if ("content" === Bs.location) Ns.content = [...null !== (xs = Bs.baseNametag.content) && void 0 !== xs ? xs : [], qs];
            else Ns.subtitle = [qs];
            Xs.setOtherEntitySetting(rs, fs, "nameTagInfo", Ns), Ys <= 0 && Es.delete(fs)
          }
          if (qs.size > 0 && ds - Ns >= Bs) {
            Ns = ds, Ks = (Ks + 1) % 3;
            let ss = 0;
            for (const [xs, fs] of qs) {
              if (ss++ % 3 !== Ks) continue;
              const Bs = Math.floor((ds - fs.startTime) / 1e3);
              if (Bs === fs.lastRenderedSecond) continue;
              fs.lastRenderedSecond = Bs;
              const Gs = fs.accumulatedIncome + fs.incomePerSecond * BigInt(Bs);
              Ys(Xs, rs, xs, fs, Gs)
            }
          }
        },
        onReceivedMessageFromServer: (ss, ds) => {
          if ("startCountdown" === ss) Es.set(ds.eId, {
            baseNametag: ds.baseNametag,
            remainingSeconds: ds.remainingSeconds,
            startTime: Date.now(),
            format: ds.format,
            location: ds.location,
            prefix: ds.prefix,
            style: ds.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === ss) Es.delete(ds.eId);
          else if ("startIncomeTicking" === ss) {
            const ss = {
              baseNametag: ds.baseNametag,
              accumulatedIncome: BigInt(ds.accumulatedIncome),
              incomePerSecond: BigInt(ds.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            qs.set(ds.eId, ss), Ys(Xs, rs, ds.eId, ss, ss.accumulatedIncome)
          } else "stopIncomeTicking" === ss && qs.delete(ds.eId) && Xs.setOtherEntitySetting(rs, ds.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (ss, ds, xs, fs, Bs, Gs) => {
          if (Gs && "Mesh" === Xs.getEntityType(Gs)) {
            const ds = Xs.getEntityName(Gs);
            "Upgrades" === ds ? Xs.openShop(ss, !1, "Upgrades") : "Items" === ds ? Xs.openShop(ss, !1, "Items") : "Prestige" === ds ? Xs.openShop(ss, !1, "Prestige") : "Collections" === ds ? Xs.openShop(ss, !1, "Collections") : "Base Skins" === ds ? Xs.openShop(ss, !1, "Base Skins") : "Gauntlet" === ds ? Xs.openShop(ss, !1, "Gauntlet") : "Diamond Shop" === ds && Xs.openShop(ss, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  36730: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs,
      d: () => Ys
    });
    const fs = [{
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

    function Bs(ss) {
      let ds, xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof ss) {
        if (!Number.isFinite(ss)) return "0";
        if (Math.abs(ss) < 100) {
          const ds = ss < 0 ? "-" : "",
            xs = Math.abs(ss);
          return xs >= 10 ? `${ds}${xs.toFixed(1).replace(/\.0$/,"")}` : `${ds}${xs.toFixed(2).replace(/\.?0+$/,"")}`
        }
        ds = BigInt(Math.floor(ss))
      } else ds = ss;
      const Bs = ds < 0n ? -ds : ds,
        Gs = ds < 0n ? "-" : "",
        Ys = Bs.toString();
      if (Ys.length <= xs) return `${Gs}${Ys}`;
      const Xs = 3 * Math.floor((Ys.length - 1) / 3);
      if (Xs < 3) return `${Gs}${Ys}`;
      if (Xs > 3 * fs.length) {
        const ss = Ys[0],
          ds = Ys.slice(1, 3).replace(/0+$/, "");
        return `${Gs}${ds?`${ss}.${ds}`:ss}e${Ys.length-1}`
      }
      const {
        threshold: rs,
        suffix: Es
      } = fs[fs.length - Xs / 3], qs = Bs / rs, Ns = Number(1000n * (Bs % rs) / rs), Ks = Number(qs) + Ns / 1e3;
      let ws;
      return ws = Ks >= 100 ? Math.floor(Ks).toString() : Ks >= 10 ? Ks.toFixed(1).replace(/\.0$/, "") : Ks.toFixed(2).replace(/\.?0+$/, ""), `${Gs}${ws}${Es}`
    }
    const Gs = fs.map((ss => {
      let {
        threshold: ds,
        suffix: xs
      } = ss;
      return {
        threshold: Number(ds),
        suffix: xs
      }
    })).filter((ss => {
      let {
        threshold: ds
      } = ss;
      return Number.isFinite(ds)
    }));

    function Ys(ss) {
      const ds = Math.abs(ss),
        xs = ss < 0 ? "-" : "";
      for (const {
          threshold: fs,
          suffix: Bs
        }
        of Gs)
        if (ds >= fs) {
          const ss = ds / fs;
          if (ss >= 1e3) return `${xs}${ds.toExponential(2).replace("e+","e")}`;
          let Gs;
          return Gs = ss >= 100 ? Math.floor(ss).toString() : ss >= 10 ? ss.toFixed(1).replace(/\.0$/, "") : ss.toFixed(2).replace(/\.?0+$/, ""), `${xs}${Gs}${Bs}`
        } return `${xs}${ds}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);