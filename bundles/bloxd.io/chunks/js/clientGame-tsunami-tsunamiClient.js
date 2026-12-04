export const id = 35;
export const ids = [35];
export const modules = {
  42845: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => gs
    });
    var Ps = qs(36488);
    const as = 1e3 / 3;

    function Ys(ss, Ms, qs) {
      if ("parenthetical-seconds" === Ms) return ` (${ss}s)`;
      const Ps = `${Math.floor(ss/60)}:${(ss%60).toString().padStart(2,"0")}`;
      return qs ? `${qs}${Ps}` : Ps
    }

    function bs(ss, Ms, qs, as, Ys) {
      var bs;
      const gs = {
        ...as.baseNametag
      };
      gs.content = [...null !== (bs = as.baseNametag.content) && void 0 !== bs ? bs : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,Ps.d)(Ys)}`
      }], ss.setOtherEntitySetting(Ms, qs, "nameTagInfo", gs)
    }
    const gs = function(ss, Ms, qs, Ps) {
      let gs, {
        localPlayerId: vs
      } = Ps;
      const Fs = new Map,
        zs = new Map;
      let Xs = 0,
        ds = 0;
      return {
        onCreate: ss => {
          gs = ss
        },
        iX: ss => {
          const Ms = Date.now();
          for (const [Ps, as] of Fs) {
            const ss = Math.floor((Ms - as.startTime) / 1e3),
              bs = Math.max(0, as.remainingSeconds - ss);
            if (bs === as.lastRenderedSecond) continue;
            as.lastRenderedSecond = bs;
            const zs = {
                str: Ys(bs, as.format, as.prefix),
                style: as.style
              },
              Xs = {
                ...as.baseNametag
              };
            var qs;
            if ("content" === as.location) Xs.content = [...null !== (qs = as.baseNametag.content) && void 0 !== qs ? qs : [], zs];
            else Xs.subtitle = [zs];
            gs.setOtherEntitySetting(vs, Ps, "nameTagInfo", Xs), bs <= 0 && Fs.delete(Ps)
          }
          if (zs.size > 0 && Ms - Xs >= as) {
            Xs = Ms, ds = (ds + 1) % 3;
            let ss = 0;
            for (const [qs, Ps] of zs) {
              if (ss++ % 3 !== ds) continue;
              const as = Math.floor((Ms - Ps.startTime) / 1e3);
              if (as === Ps.lastRenderedSecond) continue;
              Ps.lastRenderedSecond = as;
              const Ys = Ps.accumulatedIncome + Ps.incomePerSecond * BigInt(as);
              bs(gs, vs, qs, Ps, Ys)
            }
          }
        },
        onReceivedMessageFromServer: (ss, Ms) => {
          if ("startCountdown" === ss) Fs.set(Ms.eId, {
            baseNametag: Ms.baseNametag,
            remainingSeconds: Ms.remainingSeconds,
            startTime: Date.now(),
            format: Ms.format,
            location: Ms.location,
            prefix: Ms.prefix,
            style: Ms.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === ss) Fs.delete(Ms.eId);
          else if ("startIncomeTicking" === ss) {
            const ss = {
              baseNametag: Ms.baseNametag,
              accumulatedIncome: BigInt(Ms.accumulatedIncome),
              incomePerSecond: BigInt(Ms.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            zs.set(Ms.eId, ss), bs(gs, vs, Ms.eId, ss, ss.accumulatedIncome)
          } else "stopIncomeTicking" === ss && zs.delete(Ms.eId) && gs.setOtherEntitySetting(vs, Ms.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (ss, Ms, qs, Ps, as, Ys) => {
          if (Ys && "Mesh" === gs.getEntityType(Ys)) {
            const Ms = gs.getEntityName(Ys);
            "Upgrades" === Ms ? gs.openShop(ss, !1, "Upgrades") : "Items" === Ms ? gs.openShop(ss, !1, "Items") : "Prestige" === Ms ? gs.openShop(ss, !1, "Prestige") : "Collections" === Ms ? gs.openShop(ss, !1, "Collections") : "Base Skins" === Ms ? gs.openShop(ss, !1, "Base Skins") : "Gauntlet" === Ms ? gs.openShop(ss, !1, "Gauntlet") : "Diamond Shop" === Ms && gs.openShop(ss, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  36488: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as,
      h: () => bs
    });
    const Ps = [{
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

    function as(ss) {
      let Ms, qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof ss) {
        if (!Number.isFinite(ss)) return "0";
        if (Math.abs(ss) < 100) {
          const Ms = ss < 0 ? "-" : "",
            qs = Math.abs(ss);
          return qs >= 10 ? `${Ms}${qs.toFixed(1).replace(/\.0$/,"")}` : `${Ms}${qs.toFixed(2).replace(/\.?0+$/,"")}`
        }
        Ms = BigInt(Math.floor(ss))
      } else Ms = ss;
      const as = Ms < 0n ? -Ms : Ms,
        Ys = Ms < 0n ? "-" : "",
        bs = as.toString();
      if (bs.length <= qs) return `${Ys}${bs}`;
      const gs = 3 * Math.floor((bs.length - 1) / 3);
      if (gs < 3) return `${Ys}${bs}`;
      if (gs > 3 * Ps.length) {
        const ss = bs[0],
          Ms = bs.slice(1, 3).replace(/0+$/, "");
        return `${Ys}${Ms?`${ss}.${Ms}`:ss}e${bs.length-1}`
      }
      const {
        threshold: vs,
        suffix: Fs
      } = Ps[Ps.length - gs / 3], zs = as / vs, Xs = Number(1000n * (as % vs) / vs), ds = Number(zs) + Xs / 1e3;
      let os;
      return os = ds >= 100 ? Math.floor(ds).toString() : ds >= 10 ? ds.toFixed(1).replace(/\.0$/, "") : ds.toFixed(2).replace(/\.?0+$/, ""), `${Ys}${os}${Fs}`
    }
    const Ys = Ps.map((ss => {
      let {
        threshold: Ms,
        suffix: qs
      } = ss;
      return {
        threshold: Number(Ms),
        suffix: qs
      }
    })).filter((ss => {
      let {
        threshold: Ms
      } = ss;
      return Number.isFinite(Ms)
    }));

    function bs(ss) {
      const Ms = Math.abs(ss),
        qs = ss < 0 ? "-" : "";
      for (const {
          threshold: Ps,
          suffix: as
        }
        of Ys)
        if (Ms >= Ps) {
          const ss = Ms / Ps;
          if (ss >= 1e3) return `${qs}${Ms.toExponential(2).replace("e+","e")}`;
          let Ys;
          return Ys = ss >= 100 ? Math.floor(ss).toString() : ss >= 10 ? ss.toFixed(1).replace(/\.0$/, "") : ss.toFixed(2).replace(/\.?0+$/, ""), `${qs}${Ys}${as}`
        } return `${qs}${Ms}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);