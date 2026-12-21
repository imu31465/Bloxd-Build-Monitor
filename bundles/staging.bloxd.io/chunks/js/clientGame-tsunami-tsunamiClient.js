export const id = 36;
export const ids = [36];
export const modules = {
  66894: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => Tk
    });
    var rk = jk(39137);
    const Yk = 1e3 / 3;

    function Qk(kk, Rk, jk) {
      if ("parenthetical-seconds" === Rk) return ` (${kk}s)`;
      const rk = `${Math.floor(kk/60)}:${(kk%60).toString().padStart(2,"0")}`;
      return jk ? `${jk}${rk}` : rk
    }

    function wk(kk, Rk, jk, Yk, Qk) {
      var wk;
      const Tk = {
        ...Yk.baseNametag
      };
      Tk.content = [...null !== (wk = Yk.baseNametag.content) && void 0 !== wk ? wk : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,rk.c)(Qk)}`
      }], kk.setOtherEntitySetting(Rk, jk, "nameTagInfo", Tk)
    }
    const Tk = function(kk, Rk, jk, rk) {
      let Tk, {
        localPlayerId: ck
      } = rk;
      const yk = new Map,
        Uk = new Map;
      let Ak = 0,
        Ck = 0;
      return {
        onCreate: kk => {
          Tk = kk
        },
        vA: kk => {
          const Rk = Date.now();
          for (const [rk, Yk] of yk) {
            const kk = Math.floor((Rk - Yk.startTime) / 1e3),
              wk = Math.max(0, Yk.remainingSeconds - kk);
            if (wk === Yk.lastRenderedSecond) continue;
            Yk.lastRenderedSecond = wk;
            const Uk = {
                str: Qk(wk, Yk.format, Yk.prefix),
                style: Yk.style
              },
              Ak = {
                ...Yk.baseNametag
              };
            var jk;
            if ("content" === Yk.location) Ak.content = [...null !== (jk = Yk.baseNametag.content) && void 0 !== jk ? jk : [], Uk];
            else Ak.subtitle = [Uk];
            Tk.setOtherEntitySetting(ck, rk, "nameTagInfo", Ak), wk <= 0 && yk.delete(rk)
          }
          if (Uk.size > 0 && Rk - Ak >= Yk) {
            Ak = Rk, Ck = (Ck + 1) % 3;
            let kk = 0;
            for (const [jk, rk] of Uk) {
              if (kk++ % 3 !== Ck) continue;
              const Yk = Math.floor((Rk - rk.startTime) / 1e3);
              if (Yk === rk.lastRenderedSecond) continue;
              rk.lastRenderedSecond = Yk;
              const Qk = rk.accumulatedIncome + rk.incomePerSecond * BigInt(Yk);
              wk(Tk, ck, jk, rk, Qk)
            }
          }
        },
        onReceivedMessageFromServer: (kk, Rk) => {
          if ("startCountdown" === kk) yk.set(Rk.eId, {
            baseNametag: Rk.baseNametag,
            remainingSeconds: Rk.remainingSeconds,
            startTime: Date.now(),
            format: Rk.format,
            location: Rk.location,
            prefix: Rk.prefix,
            style: Rk.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === kk) yk.delete(Rk.eId);
          else if ("startIncomeTicking" === kk) {
            const kk = {
              baseNametag: Rk.baseNametag,
              accumulatedIncome: BigInt(Rk.accumulatedIncome),
              incomePerSecond: BigInt(Rk.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            Uk.set(Rk.eId, kk), wk(Tk, ck, Rk.eId, kk, kk.accumulatedIncome)
          } else "stopIncomeTicking" === kk && Uk.delete(Rk.eId) && Tk.setOtherEntitySetting(ck, Rk.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (kk, Rk, jk, rk, Yk, Qk) => {
          if (Qk && "Mesh" === Tk.getEntityType(Qk)) {
            const Rk = Tk.getEntityName(Qk);
            "Upgrades" === Rk ? Tk.openShop(kk, !1, "Upgrades") : "Items" === Rk ? Tk.openShop(kk, !1, "Items") : "Prestige" === Rk ? Tk.openShop(kk, !1, "Prestige") : "Collections" === Rk ? Tk.openShop(kk, !1, "Collections") : "Base Skins" === Rk ? Tk.openShop(kk, !1, "Base Skins") : "Gauntlet" === Rk ? Tk.openShop(kk, !1, "Gauntlet") : "Diamond Shop" === Rk && Tk.openShop(kk, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  39137: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Yk,
      g: () => wk
    });
    const rk = [{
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

    function Yk(kk) {
      let Rk, jk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof kk) {
        if (!Number.isFinite(kk)) return "0";
        if (Math.abs(kk) < 100) {
          const Rk = kk < 0 ? "-" : "",
            jk = Math.abs(kk);
          return jk >= 10 ? `${Rk}${jk.toFixed(1).replace(/\.0$/,"")}` : `${Rk}${jk.toFixed(2).replace(/\.?0+$/,"")}`
        }
        Rk = BigInt(Math.floor(kk))
      } else Rk = kk;
      const Yk = Rk < 0n ? -Rk : Rk,
        Qk = Rk < 0n ? "-" : "",
        wk = Yk.toString();
      if (wk.length <= jk) return `${Qk}${wk}`;
      const Tk = 3 * Math.floor((wk.length - 1) / 3);
      if (Tk < 3) return `${Qk}${wk}`;
      if (Tk > 3 * rk.length) {
        const kk = wk[0],
          Rk = wk.slice(1, 3).replace(/0+$/, "");
        return `${Qk}${Rk?`${kk}.${Rk}`:kk}e${wk.length-1}`
      }
      const {
        threshold: ck,
        suffix: yk
      } = rk[rk.length - Tk / 3], Uk = Yk / ck, Ak = Number(1000n * (Yk % ck) / ck), Ck = Number(Uk) + Ak / 1e3;
      let Ek;
      return Ek = Ck >= 100 ? Math.floor(Ck).toString() : Ck >= 10 ? Ck.toFixed(1).replace(/\.0$/, "") : Ck.toFixed(2).replace(/\.?0+$/, ""), `${Qk}${Ek}${yk}`
    }
    const Qk = rk.map((kk => {
      let {
        threshold: Rk,
        suffix: jk
      } = kk;
      return {
        threshold: Number(Rk),
        suffix: jk
      }
    })).filter((kk => {
      let {
        threshold: Rk
      } = kk;
      return Number.isFinite(Rk)
    }));

    function wk(kk) {
      const Rk = Math.abs(kk),
        jk = kk < 0 ? "-" : "";
      for (const {
          threshold: rk,
          suffix: Yk
        }
        of Qk)
        if (Rk >= rk) {
          const kk = Rk / rk;
          if (kk >= 1e3) return `${jk}${Rk.toExponential(2).replace("e+","e")}`;
          let Qk;
          return Qk = kk >= 100 ? Math.floor(kk).toString() : kk >= 10 ? kk.toFixed(1).replace(/\.0$/, "") : kk.toFixed(2).replace(/\.?0+$/, ""), `${jk}${Qk}${Yk}`
        } return `${jk}${Rk}`
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);