export const id = 36;
export const ids = [36];
export const modules = {
  64654: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => dr
    });
    var mr = or(37464);
    const xr = 1e3 / 3;

    function Vr(rr, Wr, or) {
      if ("parenthetical-seconds" === Wr) return ` (${rr}s)`;
      const mr = `${Math.floor(rr/60)}:${(rr%60).toString().padStart(2,"0")}`;
      return or ? `${or}${mr}` : mr
    }

    function Zr(rr, Wr, or, xr, Vr) {
      var Zr;
      const dr = {
        ...xr.baseNametag
      };
      dr.content = [...null !== (Zr = xr.baseNametag.content) && void 0 !== Zr ? Zr : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,mr.c)(Vr)}`
      }], rr.setOtherEntitySetting(Wr, or, "nameTagInfo", dr)
    }
    const dr = function(rr, Wr, or, mr) {
      let dr, {
        localPlayerId: Rr
      } = mr;
      const gr = new Map,
        Xr = new Map;
      let nr = 0,
        Sr = 0;
      return {
        onCreate: rr => {
          dr = rr
        },
        yn: rr => {
          const Wr = Date.now();
          for (const [mr, xr] of gr) {
            const rr = Math.floor((Wr - xr.startTime) / 1e3),
              Zr = Math.max(0, xr.remainingSeconds - rr);
            if (Zr === xr.lastRenderedSecond) continue;
            xr.lastRenderedSecond = Zr;
            const Xr = {
                str: Vr(Zr, xr.format, xr.prefix),
                style: xr.style
              },
              nr = {
                ...xr.baseNametag
              };
            var or;
            if ("content" === xr.location) nr.content = [...null !== (or = xr.baseNametag.content) && void 0 !== or ? or : [], Xr];
            else nr.subtitle = [Xr];
            dr.setOtherEntitySetting(Rr, mr, "nameTagInfo", nr), Zr <= 0 && gr.delete(mr)
          }
          if (Xr.size > 0 && Wr - nr >= xr) {
            nr = Wr, Sr = (Sr + 1) % 3;
            let rr = 0;
            for (const [or, mr] of Xr) {
              if (rr++ % 3 !== Sr) continue;
              const xr = Math.floor((Wr - mr.startTime) / 1e3);
              if (xr === mr.lastRenderedSecond) continue;
              mr.lastRenderedSecond = xr;
              const Vr = mr.accumulatedIncome + mr.incomePerSecond * BigInt(xr);
              Zr(dr, Rr, or, mr, Vr)
            }
          }
        },
        onReceivedMessageFromServer: (rr, Wr) => {
          if ("startCountdown" === rr) gr.set(Wr.eId, {
            baseNametag: Wr.baseNametag,
            remainingSeconds: Wr.remainingSeconds,
            startTime: Date.now(),
            format: Wr.format,
            location: Wr.location,
            prefix: Wr.prefix,
            style: Wr.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === rr) gr.delete(Wr.eId);
          else if ("startIncomeTicking" === rr) {
            const rr = {
              baseNametag: Wr.baseNametag,
              accumulatedIncome: BigInt(Wr.accumulatedIncome),
              incomePerSecond: BigInt(Wr.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            Xr.set(Wr.eId, rr), Zr(dr, Rr, Wr.eId, rr, rr.accumulatedIncome)
          } else "stopIncomeTicking" === rr && Xr.delete(Wr.eId) && dr.setOtherEntitySetting(Rr, Wr.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (rr, Wr, or, mr, xr, Vr) => {
          if (Vr && "Mesh" === dr.getEntityType(Vr)) {
            const Wr = dr.getEntityName(Vr);
            "Upgrades" === Wr ? dr.openShop(rr, !1, "Upgrades") : "Items" === Wr ? dr.openShop(rr, !1, "Items") : "Prestige" === Wr ? dr.openShop(rr, !1, "Prestige") : "Collections" === Wr ? dr.openShop(rr, !1, "Collections") : "Base Skins" === Wr ? dr.openShop(rr, !1, "Base Skins") : "Gauntlet" === Wr ? dr.openShop(rr, !1, "Gauntlet") : "Diamond Shop" === Wr && dr.openShop(rr, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  37464: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => xr,
      f: () => Zr
    });
    const mr = [{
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

    function xr(rr) {
      let Wr, or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof rr) {
        if (!Number.isFinite(rr)) return "0";
        if (Math.abs(rr) < 100) {
          const Wr = rr < 0 ? "-" : "",
            or = Math.abs(rr);
          return or >= 10 ? `${Wr}${or.toFixed(1).replace(/\.0$/,"")}` : `${Wr}${or.toFixed(2).replace(/\.?0+$/,"")}`
        }
        Wr = BigInt(Math.floor(rr))
      } else Wr = rr;
      const xr = Wr < 0n ? -Wr : Wr,
        Vr = Wr < 0n ? "-" : "",
        Zr = xr.toString();
      if (Zr.length <= or) return `${Vr}${Zr}`;
      const dr = 3 * Math.floor((Zr.length - 1) / 3);
      if (dr < 3) return `${Vr}${Zr}`;
      if (dr > 3 * mr.length) {
        const rr = Zr[0],
          Wr = Zr.slice(1, 3).replace(/0+$/, "");
        return `${Vr}${Wr?`${rr}.${Wr}`:rr}e${Zr.length-1}`
      }
      const {
        threshold: Rr,
        suffix: gr
      } = mr[mr.length - dr / 3], Xr = xr / Rr, nr = Number(1000n * (xr % Rr) / Rr), Sr = Number(Xr) + nr / 1e3;
      let Er;
      return Er = Sr >= 100 ? Math.floor(Sr).toString() : Sr >= 10 ? Sr.toFixed(1).replace(/\.0$/, "") : Sr.toFixed(2).replace(/\.?0+$/, ""), `${Vr}${Er}${gr}`
    }
    const Vr = mr.map((rr => {
      let {
        threshold: Wr,
        suffix: or
      } = rr;
      return {
        threshold: Number(Wr),
        suffix: or
      }
    })).filter((rr => {
      let {
        threshold: Wr
      } = rr;
      return Number.isFinite(Wr)
    }));

    function Zr(rr) {
      const Wr = Math.abs(rr),
        or = rr < 0 ? "-" : "";
      for (const {
          threshold: mr,
          suffix: xr
        }
        of Vr)
        if (Wr >= mr) {
          const rr = Wr / mr;
          if (rr >= 1e3) return `${or}${Wr.toExponential(2).replace("e+","e")}`;
          let Vr;
          return Vr = rr >= 100 ? Math.floor(rr).toString() : rr >= 10 ? rr.toFixed(1).replace(/\.0$/, "") : rr.toFixed(2).replace(/\.?0+$/, ""), `${or}${Vr}${xr}`
        } return `${or}${Wr}`
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);