export const id = 36;
export const ids = [36];
export const modules = {
  64847: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => Ef
    });
    var bf = If(37455);
    const ef = 1e3 / 3;

    function Lf(ff, tf, If) {
      if ("parenthetical-seconds" === tf) return ` (${ff}s)`;
      const bf = `${Math.floor(ff/60)}:${(ff%60).toString().padStart(2,"0")}`;
      return If ? `${If}${bf}` : bf
    }

    function nf(ff, tf, If, ef, Lf) {
      var nf;
      const Ef = {
        ...ef.baseNametag
      };
      Ef.content = [...null !== (nf = ef.baseNametag.content) && void 0 !== nf ? nf : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,bf.b)(Lf)}`
      }], ff.setOtherEntitySetting(tf, If, "nameTagInfo", Ef)
    }
    const Ef = function(ff, tf, If, bf) {
      let Ef, {
        localPlayerId: af
      } = bf;
      const df = new Map,
        sf = new Map;
      let Df = 0,
        zf = 0;
      return {
        onCreate: ff => {
          Ef = ff
        },
        tD: ff => {
          const tf = Date.now();
          for (const [bf, ef] of df) {
            const ff = Math.floor((tf - ef.startTime) / 1e3),
              nf = Math.max(0, ef.remainingSeconds - ff);
            if (nf === ef.lastRenderedSecond) continue;
            ef.lastRenderedSecond = nf;
            const sf = {
                str: Lf(nf, ef.format, ef.prefix),
                style: ef.style
              },
              Df = {
                ...ef.baseNametag
              };
            var If;
            if ("content" === ef.location) Df.content = [...null !== (If = ef.baseNametag.content) && void 0 !== If ? If : [], sf];
            else Df.subtitle = [sf];
            Ef.setOtherEntitySetting(af, bf, "nameTagInfo", Df), nf <= 0 && df.delete(bf)
          }
          if (sf.size > 0 && tf - Df >= ef) {
            Df = tf, zf = (zf + 1) % 3;
            let ff = 0;
            for (const [If, bf] of sf) {
              if (ff++ % 3 !== zf) continue;
              const ef = Math.floor((tf - bf.startTime) / 1e3);
              if (ef === bf.lastRenderedSecond) continue;
              bf.lastRenderedSecond = ef;
              const Lf = bf.accumulatedIncome + bf.incomePerSecond * BigInt(ef);
              nf(Ef, af, If, bf, Lf)
            }
          }
        },
        onReceivedMessageFromServer: (ff, tf) => {
          if ("startCountdown" === ff) df.set(tf.eId, {
            baseNametag: tf.baseNametag,
            remainingSeconds: tf.remainingSeconds,
            startTime: Date.now(),
            format: tf.format,
            location: tf.location,
            prefix: tf.prefix,
            style: tf.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === ff) df.delete(tf.eId);
          else if ("startIncomeTicking" === ff) {
            const ff = {
              baseNametag: tf.baseNametag,
              accumulatedIncome: BigInt(tf.accumulatedIncome),
              incomePerSecond: BigInt(tf.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            sf.set(tf.eId, ff), nf(Ef, af, tf.eId, ff, ff.accumulatedIncome)
          } else "stopIncomeTicking" === ff && sf.delete(tf.eId) && Ef.setOtherEntitySetting(af, tf.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (ff, tf, If, bf, ef, Lf) => {
          if (Lf && "Mesh" === Ef.getEntityType(Lf)) {
            const tf = Ef.getEntityName(Lf);
            "Upgrades" === tf ? Ef.openShop(ff, !1, "Upgrades") : "Items" === tf ? Ef.openShop(ff, !1, "Items") : "Prestige" === tf ? Ef.openShop(ff, !1, "Prestige") : "Collections" === tf ? Ef.openShop(ff, !1, "Collections") : "Base Skins" === tf ? Ef.openShop(ff, !1, "Base Skins") : "Gauntlet" === tf ? Ef.openShop(ff, !1, "Gauntlet") : "Diamond Shop" === tf && Ef.openShop(ff, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  37455: (ff, tf, If) => {
    If.d(tf, {
      b: () => ef,
      f: () => nf
    });
    const bf = [{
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

    function ef(ff) {
      let tf, If = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof ff) {
        if (!Number.isFinite(ff)) return "0";
        if (Math.abs(ff) < 100) {
          const tf = ff < 0 ? "-" : "",
            If = Math.abs(ff);
          return If >= 10 ? `${tf}${If.toFixed(1).replace(/\.0$/,"")}` : `${tf}${If.toFixed(2).replace(/\.?0+$/,"")}`
        }
        tf = BigInt(Math.floor(ff))
      } else tf = ff;
      const ef = tf < 0n ? -tf : tf,
        Lf = tf < 0n ? "-" : "",
        nf = ef.toString();
      if (nf.length <= If) return `${Lf}${nf}`;
      const Ef = 3 * Math.floor((nf.length - 1) / 3);
      if (Ef < 3) return `${Lf}${nf}`;
      if (Ef > 3 * bf.length) {
        const ff = nf[0],
          tf = nf.slice(1, 3).replace(/0+$/, "");
        return `${Lf}${tf?`${ff}.${tf}`:ff}e${nf.length-1}`
      }
      const {
        threshold: af,
        suffix: df
      } = bf[bf.length - Ef / 3], sf = ef / af, Df = Number(1000n * (ef % af) / af), zf = Number(sf) + Df / 1e3;
      let uf;
      return uf = zf >= 100 ? Math.floor(zf).toString() : zf >= 10 ? zf.toFixed(1).replace(/\.0$/, "") : zf.toFixed(2).replace(/\.?0+$/, ""), `${Lf}${uf}${df}`
    }
    const Lf = bf.map((ff => {
      let {
        threshold: tf,
        suffix: If
      } = ff;
      return {
        threshold: Number(tf),
        suffix: If
      }
    })).filter((ff => {
      let {
        threshold: tf
      } = ff;
      return Number.isFinite(tf)
    }));

    function nf(ff) {
      const tf = Math.abs(ff),
        If = ff < 0 ? "-" : "";
      for (const {
          threshold: bf,
          suffix: ef
        }
        of Lf)
        if (tf >= bf) {
          const ff = tf / bf;
          if (ff >= 1e3) return `${If}${tf.toExponential(2).replace("e+","e")}`;
          let Lf;
          return Lf = ff >= 100 ? Math.floor(ff).toString() : ff >= 10 ? ff.toFixed(1).replace(/\.0$/, "") : ff.toFixed(2).replace(/\.?0+$/, ""), `${If}${Lf}${ef}`
        } return `${If}${tf}`
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);