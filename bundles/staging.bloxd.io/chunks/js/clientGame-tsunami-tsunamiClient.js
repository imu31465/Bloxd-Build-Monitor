export const id = 34;
export const ids = [34];
export const modules = {
  42129: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => br
    });
    var pr = tr(35988);
    const sr = 1e3 / 3;

    function Kr(rr, Lr, tr) {
      if ("parenthetical-seconds" === Lr) return ` (${rr}s)`;
      const pr = `${Math.floor(rr/60)}:${(rr%60).toString().padStart(2,"0")}`;
      return tr ? `${tr}${pr}` : pr
    }

    function Cr(rr, Lr, tr, sr, Kr) {
      var Cr;
      const br = {
        ...sr.baseNametag
      };
      br.content = [...null !== (Cr = sr.baseNametag.content) && void 0 !== Cr ? Cr : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,pr.e)(Kr)}`
      }], rr.setOtherEntitySetting(Lr, tr, "nameTagInfo", br)
    }
    const br = function(rr, Lr, tr, pr) {
      let br, {
        localPlayerId: kr
      } = pr;
      const Sr = new Map,
        Rr = new Map;
      let Nr = 0,
        yr = 0;
      return {
        onCreate: rr => {
          br = rr
        },
        ON: rr => {
          const Lr = Date.now();
          for (const [pr, sr] of Sr) {
            const rr = Math.floor((Lr - sr.startTime) / 1e3),
              Cr = Math.max(0, sr.remainingSeconds - rr);
            if (Cr === sr.lastRenderedSecond) continue;
            sr.lastRenderedSecond = Cr;
            const Rr = {
                str: Kr(Cr, sr.format, sr.prefix),
                style: sr.style
              },
              Nr = {
                ...sr.baseNametag
              };
            var tr;
            if ("content" === sr.location) Nr.content = [...null !== (tr = sr.baseNametag.content) && void 0 !== tr ? tr : [], Rr];
            else Nr.subtitle = [Rr];
            br.setOtherEntitySetting(kr, pr, "nameTagInfo", Nr), Cr <= 0 && Sr.delete(pr)
          }
          if (Rr.size > 0 && Lr - Nr >= sr) {
            Nr = Lr, yr = (yr + 1) % 3;
            let rr = 0;
            for (const [tr, pr] of Rr) {
              if (rr++ % 3 !== yr) continue;
              const sr = Math.floor((Lr - pr.startTime) / 1e3);
              if (sr === pr.lastRenderedSecond) continue;
              pr.lastRenderedSecond = sr;
              const Kr = pr.accumulatedIncome + pr.incomePerSecond * BigInt(sr);
              Cr(br, kr, tr, pr, Kr)
            }
          }
        },
        onReceivedMessageFromServer: (rr, Lr) => {
          if ("startCountdown" === rr) Sr.set(Lr.eId, {
            baseNametag: Lr.baseNametag,
            remainingSeconds: Lr.remainingSeconds,
            startTime: Date.now(),
            format: Lr.format,
            location: Lr.location,
            prefix: Lr.prefix,
            style: Lr.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === rr) Sr.delete(Lr.eId);
          else if ("startIncomeTicking" === rr) {
            const rr = {
              baseNametag: Lr.baseNametag,
              accumulatedIncome: BigInt(Lr.accumulatedIncome),
              incomePerSecond: BigInt(Lr.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            Rr.set(Lr.eId, rr), Cr(br, kr, Lr.eId, rr, rr.accumulatedIncome)
          } else "stopIncomeTicking" === rr && Rr.delete(Lr.eId) && br.setOtherEntitySetting(kr, Lr.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (rr, Lr, tr, pr, sr, Kr) => {
          if (Kr && "Mesh" === br.getEntityType(Kr)) {
            const Lr = br.getEntityName(Kr);
            "Upgrades" === Lr ? br.openShop(rr, !1, "Upgrades") : "Items" === Lr ? br.openShop(rr, !1, "Items") : "Prestige" === Lr ? br.openShop(rr, !1, "Prestige") : "Collections" === Lr ? br.openShop(rr, !1, "Collections") : "Base Skins" === Lr ? br.openShop(rr, !1, "Base Skins") : "Gauntlet" === Lr ? br.openShop(rr, !1, "Gauntlet") : "Diamond Shop" === Lr && br.openShop(rr, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  35988: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr,
      f: () => Cr
    });
    const pr = [{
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

    function sr(rr) {
      let Lr, tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof rr) {
        if (!Number.isFinite(rr)) return "0";
        if (Math.abs(rr) < 100) {
          const Lr = rr < 0 ? "-" : "",
            tr = Math.abs(rr);
          return tr >= 10 ? `${Lr}${tr.toFixed(1).replace(/\.0$/,"")}` : `${Lr}${tr.toFixed(2).replace(/\.?0+$/,"")}`
        }
        Lr = BigInt(Math.floor(rr))
      } else Lr = rr;
      const sr = Lr < 0n ? -Lr : Lr,
        Kr = Lr < 0n ? "-" : "",
        Cr = sr.toString();
      if (Cr.length <= tr) return `${Kr}${Cr}`;
      const br = 3 * Math.floor((Cr.length - 1) / 3);
      if (br < 3) return `${Kr}${Cr}`;
      if (br > 3 * pr.length) {
        const rr = Cr[0],
          Lr = Cr.slice(1, 3).replace(/0+$/, "");
        return `${Kr}${Lr?`${rr}.${Lr}`:rr}e${Cr.length-1}`
      }
      const {
        threshold: kr,
        suffix: Sr
      } = pr[pr.length - br / 3], Rr = sr / kr, Nr = Number(1000n * (sr % kr) / kr), yr = Number(Rr) + Nr / 1e3;
      let qr;
      return qr = yr >= 100 ? Math.floor(yr).toString() : yr >= 10 ? yr.toFixed(1).replace(/\.0$/, "") : yr.toFixed(2).replace(/\.?0+$/, ""), `${Kr}${qr}${Sr}`
    }
    const Kr = pr.map((rr => {
      let {
        threshold: Lr,
        suffix: tr
      } = rr;
      return {
        threshold: Number(Lr),
        suffix: tr
      }
    })).filter((rr => {
      let {
        threshold: Lr
      } = rr;
      return Number.isFinite(Lr)
    }));

    function Cr(rr) {
      const Lr = Math.abs(rr),
        tr = rr < 0 ? "-" : "";
      for (const {
          threshold: pr,
          suffix: sr
        }
        of Kr)
        if (Lr >= pr) {
          const rr = Lr / pr;
          if (rr >= 1e3) return `${tr}${Lr.toExponential(2).replace("e+","e")}`;
          let Kr;
          return Kr = rr >= 100 ? Math.floor(rr).toString() : rr >= 10 ? rr.toFixed(1).replace(/\.0$/, "") : rr.toFixed(2).replace(/\.?0+$/, ""), `${tr}${Kr}${sr}`
        } return `${tr}${Lr}`
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);