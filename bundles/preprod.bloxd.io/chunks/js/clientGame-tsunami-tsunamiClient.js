export const id = 35;
export const ids = [35];
export const modules = {
  66965: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => ik
    });
    var Xk = Ck(10777);
    const Sk = 1e3 / 3;

    function Tk(kk, ek, Ck) {
      if ("parenthetical-seconds" === ek) return ` (${kk}s)`;
      const Xk = `${Math.floor(kk/60)}:${(kk%60).toString().padStart(2,"0")}`;
      return Ck ? `${Ck}${Xk}` : Xk
    }

    function wk(kk, ek, Ck, Sk, Tk) {
      var wk;
      const ik = {
        ...Sk.baseNametag
      };
      ik.content = [...null !== (wk = Sk.baseNametag.content) && void 0 !== wk ? wk : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,Xk.e)(Tk)}`
      }], kk.setOtherEntitySetting(ek, Ck, "nameTagInfo", ik)
    }
    const ik = function(kk, ek, Ck, Xk) {
      let ik, {
        localPlayerId: Gk
      } = Xk;
      const Vk = new Map,
        Yk = new Map;
      let dk = 0,
        uk = 0;
      return {
        onCreate: kk => {
          ik = kk
        },
        pd: kk => {
          const ek = Date.now();
          for (const [Xk, Sk] of Vk) {
            const kk = Math.floor((ek - Sk.startTime) / 1e3),
              wk = Math.max(0, Sk.remainingSeconds - kk);
            if (wk === Sk.lastRenderedSecond) continue;
            Sk.lastRenderedSecond = wk;
            const Yk = {
                str: Tk(wk, Sk.format, Sk.prefix),
                style: Sk.style
              },
              dk = {
                ...Sk.baseNametag
              };
            var Ck;
            if ("content" === Sk.location) dk.content = [...null !== (Ck = Sk.baseNametag.content) && void 0 !== Ck ? Ck : [], Yk];
            else dk.subtitle = [Yk];
            ik.setOtherEntitySetting(Gk, Xk, "nameTagInfo", dk), wk <= 0 && Vk.delete(Xk)
          }
          if (Yk.size > 0 && ek - dk >= Sk) {
            dk = ek, uk = (uk + 1) % 3;
            let kk = 0;
            for (const [Ck, Xk] of Yk) {
              if (kk++ % 3 !== uk) continue;
              const Sk = Math.floor((ek - Xk.startTime) / 1e3);
              if (Sk === Xk.lastRenderedSecond) continue;
              Xk.lastRenderedSecond = Sk;
              const Tk = Xk.accumulatedIncome + Xk.incomePerSecond * BigInt(Sk);
              wk(ik, Gk, Ck, Xk, Tk)
            }
          }
        },
        onReceivedMessageFromServer: (kk, ek) => {
          if ("startCountdown" === kk) Vk.set(ek.eId, {
            baseNametag: ek.baseNametag,
            remainingSeconds: ek.remainingSeconds,
            startTime: Date.now(),
            format: ek.format,
            location: ek.location,
            prefix: ek.prefix,
            style: ek.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === kk) Vk.delete(ek.eId);
          else if ("startIncomeTicking" === kk) {
            const kk = {
              baseNametag: ek.baseNametag,
              accumulatedIncome: BigInt(ek.accumulatedIncome),
              incomePerSecond: BigInt(ek.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            Yk.set(ek.eId, kk), wk(ik, Gk, ek.eId, kk, kk.accumulatedIncome)
          } else "stopIncomeTicking" === kk && Yk.delete(ek.eId) && ik.setOtherEntitySetting(Gk, ek.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (kk, ek, Ck, Xk, Sk, Tk) => {
          if (Tk && "Mesh" === ik.getEntityType(Tk)) {
            const ek = ik.getEntityName(Tk);
            "Upgrades" === ek ? ik.openShop(kk, !1, "Upgrades") : "Items" === ek ? ik.openShop(kk, !1, "Items") : "Prestige" === ek ? ik.openShop(kk, !1, "Prestige") : "Collections" === ek ? ik.openShop(kk, !1, "Collections") : "Base Skins" === ek ? ik.openShop(kk, !1, "Base Skins") : "Gauntlet" === ek ? ik.openShop(kk, !1, "Gauntlet") : "Diamond Shop" === ek && ik.openShop(kk, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  10777: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk,
      h: () => wk
    });
    const Xk = [{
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

    function Sk(kk) {
      let ek, Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof kk) {
        if (!Number.isFinite(kk)) return "0";
        if (Math.abs(kk) < 100) {
          const ek = kk < 0 ? "-" : "",
            Ck = Math.abs(kk);
          return Ck >= 10 ? `${ek}${Ck.toFixed(1).replace(/\.0$/,"")}` : `${ek}${Ck.toFixed(2).replace(/\.?0+$/,"")}`
        }
        ek = BigInt(Math.floor(kk))
      } else ek = kk;
      const Sk = ek < 0n ? -ek : ek,
        Tk = ek < 0n ? "-" : "",
        wk = Sk.toString();
      if (wk.length <= Ck) return `${Tk}${wk}`;
      const ik = 3 * Math.floor((wk.length - 1) / 3);
      if (ik < 3) return `${Tk}${wk}`;
      if (ik > 3 * Xk.length) {
        const kk = wk[0],
          ek = wk.slice(1, 3).replace(/0+$/, "");
        return `${Tk}${ek?`${kk}.${ek}`:kk}e${wk.length-1}`
      }
      const {
        threshold: Gk,
        suffix: Vk
      } = Xk[Xk.length - ik / 3], Yk = Sk / Gk, dk = Number(1000n * (Sk % Gk) / Gk), uk = Number(Yk) + dk / 1e3;
      let Kk;
      return Kk = uk >= 100 ? Math.floor(uk).toString() : uk >= 10 ? uk.toFixed(1).replace(/\.0$/, "") : uk.toFixed(2).replace(/\.?0+$/, ""), `${Tk}${Kk}${Vk}`
    }
    const Tk = Xk.map((kk => {
      let {
        threshold: ek,
        suffix: Ck
      } = kk;
      return {
        threshold: Number(ek),
        suffix: Ck
      }
    })).filter((kk => {
      let {
        threshold: ek
      } = kk;
      return Number.isFinite(ek)
    }));

    function wk(kk) {
      const ek = Math.abs(kk),
        Ck = kk < 0 ? "-" : "";
      for (const {
          threshold: Xk,
          suffix: Sk
        }
        of Tk)
        if (ek >= Xk) {
          const kk = ek / Xk;
          if (kk >= 1e3) return `${Ck}${ek.toExponential(2).replace("e+","e")}`;
          let Tk;
          return Tk = kk >= 100 ? Math.floor(kk).toString() : kk >= 10 ? kk.toFixed(1).replace(/\.0$/, "") : kk.toFixed(2).replace(/\.?0+$/, ""), `${Ck}${Tk}${Sk}`
        } return `${Ck}${ek}`
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);