export const id = 36;
export const ids = [36];
export const modules = {
  67e3: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => pw
    });
    var Fw = Uw(38754);
    const Dw = 1e3 / 3;

    function uw(ww, Pw, Uw) {
      if ("parenthetical-seconds" === Pw) return ` (${ww}s)`;
      const Fw = `${Math.floor(ww/60)}:${(ww%60).toString().padStart(2,"0")}`;
      return Uw ? `${Uw}${Fw}` : Fw
    }

    function jw(ww, Pw, Uw, Dw, uw) {
      var jw;
      const pw = {
        ...Dw.baseNametag
      };
      pw.content = [...null !== (jw = Dw.baseNametag.content) && void 0 !== jw ? jw : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,Fw.d)(uw)}`
      }], ww.setOtherEntitySetting(Pw, Uw, "nameTagInfo", pw)
    }
    const pw = function(ww, Pw, Uw, Fw) {
      let pw, {
        localPlayerId: ow
      } = Fw;
      const Lw = new Map,
        Kw = new Map;
      let tw = 0,
        ew = 0;
      return {
        onCreate: ww => {
          pw = ww
        },
        yt: ww => {
          const Pw = Date.now();
          for (const [Fw, Dw] of Lw) {
            const ww = Math.floor((Pw - Dw.startTime) / 1e3),
              jw = Math.max(0, Dw.remainingSeconds - ww);
            if (jw === Dw.lastRenderedSecond) continue;
            Dw.lastRenderedSecond = jw;
            const Kw = {
                str: uw(jw, Dw.format, Dw.prefix),
                style: Dw.style
              },
              tw = {
                ...Dw.baseNametag
              };
            var Uw;
            if ("content" === Dw.location) tw.content = [...null !== (Uw = Dw.baseNametag.content) && void 0 !== Uw ? Uw : [], Kw];
            else tw.subtitle = [Kw];
            pw.setOtherEntitySetting(ow, Fw, "nameTagInfo", tw), jw <= 0 && Lw.delete(Fw)
          }
          if (Kw.size > 0 && Pw - tw >= Dw) {
            tw = Pw, ew = (ew + 1) % 3;
            let ww = 0;
            for (const [Uw, Fw] of Kw) {
              if (ww++ % 3 !== ew) continue;
              const Dw = Math.floor((Pw - Fw.startTime) / 1e3);
              if (Dw === Fw.lastRenderedSecond) continue;
              Fw.lastRenderedSecond = Dw;
              const uw = Fw.accumulatedIncome + Fw.incomePerSecond * BigInt(Dw);
              jw(pw, ow, Uw, Fw, uw)
            }
          }
        },
        onReceivedMessageFromServer: (ww, Pw) => {
          if ("startCountdown" === ww) Lw.set(Pw.eId, {
            baseNametag: Pw.baseNametag,
            remainingSeconds: Pw.remainingSeconds,
            startTime: Date.now(),
            format: Pw.format,
            location: Pw.location,
            prefix: Pw.prefix,
            style: Pw.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === ww) Lw.delete(Pw.eId);
          else if ("startIncomeTicking" === ww) {
            const ww = {
              baseNametag: Pw.baseNametag,
              accumulatedIncome: BigInt(Pw.accumulatedIncome),
              incomePerSecond: BigInt(Pw.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            Kw.set(Pw.eId, ww), jw(pw, ow, Pw.eId, ww, ww.accumulatedIncome)
          } else "stopIncomeTicking" === ww && Kw.delete(Pw.eId) && pw.setOtherEntitySetting(ow, Pw.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (ww, Pw, Uw, Fw, Dw, uw) => {
          if (uw && "Mesh" === pw.getEntityType(uw)) {
            const Pw = pw.getEntityName(uw);
            "Upgrades" === Pw ? pw.openShop(ww, !1, "Upgrades") : "Items" === Pw ? pw.openShop(ww, !1, "Items") : "Prestige" === Pw ? pw.openShop(ww, !1, "Prestige") : "Collections" === Pw ? pw.openShop(ww, !1, "Collections") : "Base Skins" === Pw ? pw.openShop(ww, !1, "Base Skins") : "Gauntlet" === Pw ? pw.openShop(ww, !1, "Gauntlet") : "Diamond Shop" === Pw && pw.openShop(ww, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  38754: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw,
      h: () => jw
    });
    const Fw = [{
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

    function Dw(ww) {
      let Pw, Uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof ww) {
        if (!Number.isFinite(ww)) return "0";
        if (Math.abs(ww) < 100) {
          const Pw = ww < 0 ? "-" : "",
            Uw = Math.abs(ww);
          return Uw >= 10 ? `${Pw}${Uw.toFixed(1).replace(/\.0$/,"")}` : `${Pw}${Uw.toFixed(2).replace(/\.?0+$/,"")}`
        }
        Pw = BigInt(Math.floor(ww))
      } else Pw = ww;
      const Dw = Pw < 0n ? -Pw : Pw,
        uw = Pw < 0n ? "-" : "",
        jw = Dw.toString();
      if (jw.length <= Uw) return `${uw}${jw}`;
      const pw = 3 * Math.floor((jw.length - 1) / 3);
      if (pw < 3) return `${uw}${jw}`;
      if (pw > 3 * Fw.length) {
        const ww = jw[0],
          Pw = jw.slice(1, 3).replace(/0+$/, "");
        return `${uw}${Pw?`${ww}.${Pw}`:ww}e${jw.length-1}`
      }
      const {
        threshold: ow,
        suffix: Lw
      } = Fw[Fw.length - pw / 3], Kw = Dw / ow, tw = Number(1000n * (Dw % ow) / ow), ew = Number(Kw) + tw / 1e3;
      let Qw;
      return Qw = ew >= 100 ? Math.floor(ew).toString() : ew >= 10 ? ew.toFixed(1).replace(/\.0$/, "") : ew.toFixed(2).replace(/\.?0+$/, ""), `${uw}${Qw}${Lw}`
    }
    const uw = Fw.map((ww => {
      let {
        threshold: Pw,
        suffix: Uw
      } = ww;
      return {
        threshold: Number(Pw),
        suffix: Uw
      }
    })).filter((ww => {
      let {
        threshold: Pw
      } = ww;
      return Number.isFinite(Pw)
    }));

    function jw(ww) {
      const Pw = Math.abs(ww),
        Uw = ww < 0 ? "-" : "";
      for (const {
          threshold: Fw,
          suffix: Dw
        }
        of uw)
        if (Pw >= Fw) {
          const ww = Pw / Fw;
          if (ww >= 1e3) return `${Uw}${Pw.toExponential(2).replace("e+","e")}`;
          let uw;
          return uw = ww >= 100 ? Math.floor(ww).toString() : ww >= 10 ? ww.toFixed(1).replace(/\.0$/, "") : ww.toFixed(2).replace(/\.?0+$/, ""), `${Uw}${uw}${Dw}`
        } return `${Uw}${Pw}`
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);