export const id = 116;
export const ids = [116];
export const modules = {
  7692: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Tk,
      f: () => ck,
      g: () => Ck,
      h: () => wk,
      k: () => Ek,
      l: () => Gk
    });
    var rk = jk(1802),
      Yk = jk(7695);
    const Qk = "skyblock_hub";

    function wk() {
      var kk;
      const Rk = (0, rk.e)();
      return Rk.gameNameWithVariation !== Qk || null === Rk.websocketUrl ? null : `${Rk.websocketUrl} ${null!==(kk=Rk.lobbyName)&&void 0!==kk?kk:""}`
    }
    const Tk = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      ck = "other",
      yk = new Map;
    let Uk = null,
      Ak = new Map;

    function Ck() {
      yk.clear(), Uk = null
    }

    function Ek(kk, Rk, jk, rk) {
      var Qk, Ck;
      const Ek = wk();
      if (null === Ek) return;
      Ek !== Uk && (yk.clear(), Uk = Ek);
      const Gk = (0, Yk.n)(kk, {}),
        Lk = "string" === typeof Gk.opts ? Gk.opts : null,
        Dk = "string" === typeof Gk.top ? Gk.top : null,
        bk = JSON.stringify(null !== (Qk = Gk.around) && void 0 !== Qk ? Qk : null),
        Bk = function(kk) {
          var Rk;
          const jk = null === (Rk = (0, Yk.n)(kk, null)) || void 0 === Rk ? void 0 : Rk.leaderboard;
          return "string" === typeof jk ? jk : ""
        }(Lk),
        Ik = null !== (Ck = Tk.get(Bk)) && void 0 !== Ck ? Ck : ck;
      let dk = Ak.get(Ik);
      void 0 === dk && (dk = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, Ak.set(Ik, dk)), dk.rasters++, dk.pixels += Rk * jk, dk.ms += rk;
      const lk = yk.get(Bk);
      void 0 === lk ? dk.first++ : lk.text === kk ? dk.same++ : lk.top !== Dk ? dk.top++ : lk.around !== bk ? dk.around++ : dk.opts++, yk.set(Bk, {
        text: kk,
        top: Dk,
        around: bk
      })
    }

    function Gk() {
      const kk = Ak;
      return Ak = new Map, kk
    }
  },
  7695: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Lk,
      f: () => Gk,
      j: () => Ck,
      n: () => Uk,
      q: () => Ak
    });
    var rk = jk(3992),
      Yk = jk(472);
    const Qk = 1024,
      wk = 1536,
      Tk = 2 * rk.j + 1,
      ck = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      yk = 1.5;

    function Uk(kk, Rk, jk) {
      if ("string" !== typeof kk) return Rk;
      try {
        const jk = JSON.parse(kk);
        return jk && "object" === typeof jk ? jk : Rk
      } catch (rk) {
        return void 0 !== jk && console.error(`Couldn't parse ${jk}`, rk), Rk
      }
    }

    function Ak(kk) {
      return Uk(kk, null, "a leaderboard's rows")
    }

    function Ck(kk, Rk) {
      var jk, rk;
      return null !== Rk && void 0 !== Rk ? Rk : {
        status: null !== (jk = kk.status) && void 0 !== jk ? jk : "loading",
        entries: null !== (rk = kk.entries) && void 0 !== rk ? rk : []
      }
    }

    function Ek(kk, Rk) {
      return "number" === typeof kk && Number.isFinite(kk) && kk > 0 ? kk : Rk
    }

    function Gk(kk, Rk) {
      const jk = Ek(kk.size, 1);
      let rk = Ek(kk.width, Ek(2.5 * jk, 2.5)),
        Yk = Ek(kk.height, Ek(3.75 * jk, 3.75));
      Number.isFinite(Qk * Yk / rk) && Number.isFinite(wk * rk / Yk) || (rk = 2.5, Yk = 3.75);
      const Tk = Yk / rk,
        ck = Math.max(1, Math.min(Qk, Rk / Tk));
      return {
        width: rk,
        height: Yk,
        layoutWidth: Math.max(Qk, wk / Tk),
        layoutHeight: Math.max(wk, Qk * Tk),
        pixelWidth: Math.round(ck),
        pixelHeight: Math.round(Math.max(1, Math.min(Rk, ck * Tk)))
      }
    }

    function Lk(kk, Rk, jk, wk, Uk, Ak) {
      kk.setTransform(1, 0, 0, 1, 0, 0), kk.fillStyle = Yk.B.defaultNameTagBackground, kk.fillRect(0, 0, Rk, jk), kk.scale(Rk / wk.layoutWidth, jk / wk.layoutHeight), kk.translate((wk.layoutWidth - Qk) / 2, 0),
        function(kk, Rk, jk, Qk) {
          var wk, Uk, Ak, Ck;
          const {
            top: Ek,
            around: Gk,
            showPlayerText: Lk,
            localPlayerDbId: Bk
          } = jk, {
            whiteUiText: Ik,
            grayUiText: dk,
            yellowUiText: lk
          } = Yk.B;
          kk.textBaseline = "middle";
          const Sk = function(Rk, jk, rk, Yk, Qk, wk) {
              let Tk = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              kk.font = `bold ${Yk}px 'Jetbrains Mono', monospace`, kk.fillStyle = Qk, kk.textAlign = Tk;
              let ck = Rk.replace(/[\r\n\t]/g, " ");
              if (kk.measureText(ck).width > wk) {
                for (; ck.length > 0 && kk.measureText(`${ck}\u2026`).width > wk;) ck = ck.slice(0, -1);
                ck += "\u2026"
              }
              kk.fillText(ck, jk, rk)
            },
            qk = Rk => {
              kk.fillStyle = Ik, kk.globalAlpha = .15, kk.fillRect(24, Rk, 976, 2), kk.globalAlpha = 1
            },
            nk = null === Bk ? null : (0, Yk.wc)(Bk),
            Kk = kk => null !== nk && kk.playerHash === nk,
            ak = Dk(Ek.entries, rk.l),
            pk = "ready" === Ek.status && ak.length > 0,
            zk = null === Gk ? [] : Dk(Gk.entries, Tk),
            Fk = ak.some(Kk),
            Hk = null === Gk ? null : function(kk) {
              const Rk = kk;
              if (!Rk || !Number.isFinite(Rk.rank) || !Number.isFinite(Rk.tied) || !Number.isFinite(Rk.total)) return null;
              return Rk
            }(Gk.standing),
            Zk = zk.find(Kk),
            tk = ak.find(Kk),
            Xk = null === Hk || void 0 === Zk ? null : {
              value: Zk.value,
              rank: Hk.rank
            },
            xk = bk(ak, void 0 === tk || tk.value === (null === Xk || void 0 === Xk ? void 0 : Xk.value) ? Xk : null),
            Jk = bk(zk, Xk),
            Nk = (kk, Rk) => {
              const jk = kk.findIndex(Kk);
              return jk >= 0 ? Rk[jk] : null
            },
            vk = null !== (wk = null !== (Uk = null === Hk || void 0 === Hk ? void 0 : Hk.rank) && void 0 !== Uk ? Uk : Nk(zk, Jk)) && void 0 !== wk ? wk : Nk(ak, xk);
          kk.font = "bold 34px 'Jetbrains Mono', monospace";
          const fk = [...pk ? xk : [], ...Fk ? [] : Jk],
            ik = Math.min(280, Math.max(0, ...fk.map((Rk => kk.measureText(ck.format(Rk)).width)))),
            Vk = ik <= 80,
            sk = Vk ? 80 : 32 + ik,
            uk = Vk ? 148 : sk + 28,
            Pk = 660 - uk;
          Sk(`TOP ${rk.l}  /  ALL TIME`, 24, 52, 28, dk, 976), Sk(Lk ? String(null !== (Ak = Rk.title) && void 0 !== Ak ? Ak : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, Ik, 976), Sk("RANK", 32, 174, 28, dk, uk - 40), Sk("PLAYER", uk, 174, 28, dk, Pk), Sk(Lk ? String(null !== (Ck = Rk.scoreLabel) && void 0 !== Ck ? Ck : "Score").slice(0, 24) : "Score", 992, 174, 28, dk, 304, "right"), qk(202);
          const mk = (Qk - 232) / (rk.l + yk + Tk),
            hk = 208 + rk.l * mk,
            gk = hk + yk * mk,
            ek = (Rk, jk, rk, Yk) => {
              const Qk = Kk(Rk);
              kk.fillStyle = Qk ? lk : Ik, kk.globalAlpha = Qk ? .15 : Yk ? .035 : 0, kk.fillRect(24, rk - mk / 2 + 1, 976, mk - 2), kk.globalAlpha = 1;
              const wk = Qk ? lk : Ik;
              Sk(ck.format(jk), sk, rk, 34, wk, Vk ? 80 : ik, Vk ? "center" : "right"), Sk(Lk ? String(Rk.name).slice(0, 64) : "Player", uk, rk, 34, wk, Pk);
              const Tk = ck.format(Rk.value);
              Sk(kk.measureText(Tk).width > 304 ? Rk.value.toExponential(6) : Tk, 992, rk, 34, wk, 304, "right")
            };
          if (pk)
            for (const [rk, Yk] of ak.entries()) ek(Yk, xk[rk], 208 + (rk + .5) * mk, rk % 2 === 0);
          else {
            const kk = "error" === Ek.status,
              Rk = kk ? "Couldn't load leaderboard" : "ready" === Ek.status ? "No scores yet" : "Loading leaderboard\u2026",
              jk = kk ? "Trying again shortly" : "ready" === Ek.status ? "Be the first on the board!" : "Fetching the top players",
              rk = (208 + hk) / 2;
            Sk(Rk, 512, rk - 28, 40, kk ? Yk.B.redUiText : Ik, 960, "center"), Sk(jk, 512, rk + 27, 30, dk, 960, "center")
          }
          const Wk = hk + yk * mk / 2;
          if (null === vk) qk(Wk);
          else {
            const Rk = null === Hk ? 0 : Hk.tied - 1,
              jk = `YOUR RANK #${ck.format(vk)}${null===Hk?"":` of ${ck.format(Hk.total)}`}`;
            kk.font = "bold 36px 'Jetbrains Mono', monospace";
            const rk = Math.max(20, Math.min(36, Math.floor(34560 / kk.measureText(jk).width)));
            Sk(jk, 512, Wk - (Rk > 0 ? 15 : 0), rk, lk, 960, "center"), Rk > 0 && Sk(`Tied with ${ck.format(Rk)} other${1===Rk?"":"s"}`, 512, Wk + 24, 24, dk, 960, "center")
          }
          if (null === Gk) return;
          const Ok = gk + Tk * mk / 2;
          if (Fk) Sk(`You're in the top ${rk.l}!`, 512, Ok, 40, lk, 960, "center");
          else if (0 === zk.length) Sk("You're not on this board yet", 512, Ok, 34, dk, 960, "center");
          else
            for (const [rk, Yk] of zk.entries()) ek(Yk, Jk[rk], gk + (rk + .5) * mk, rk % 2 === 0)
        }(kk, Uk, Ak, wk.layoutHeight)
    }

    function Dk(kk, Rk) {
      return Array.isArray(kk) ? kk.slice(0, Rk).filter((kk => kk && Number.isFinite(kk.rank) && Number.isFinite(kk.value))) : []
    }

    function bk(kk, Rk) {
      const jk = [];
      let rk = !1;
      return kk.forEach(((Yk, Qk) => {
        if (null !== Rk && Yk.value === Rk.value) return void jk.push(Rk.rank);
        const wk = Qk > 0 && Yk.value === kk[Qk - 1].value;
        wk || (rk = 0 === Qk && 1 !== Yk.rank), jk.push(wk && !rk ? jk[Qk - 1] : Yk.rank)
      })), jk
    }
  },
  41415: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => rk
    });
    const rk = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  41420: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Wk,
      f: () => vk,
      h: () => Vk
    });
    var rk = jk(41517),
      Yk = jk(7692),
      Qk = jk(1720),
      wk = jk(41422);
    const Tk = 32;

    function ck(kk) {
      return Array.from(kk).length
    }

    function yk(kk) {
      const Rk = [""];
      let jk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        rk = "";
      const Yk = () => {
        Rk.push(""), jk = 0, rk = ""
      };
      for (const Qk of kk.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(Qk)) Yk();
        else if (/^\s+$/.test(Qk)) rk += Qk;
      else if (Qk.length > 0) {
        const kk = Array.from(Qk);
        jk > 0 && jk + rk.length + kk.length > Tk && Yk(), Rk[Rk.length - 1] += rk, jk += rk.length, rk = "";
        for (const rk of kk) jk >= Tk && Yk(), Rk[Rk.length - 1] += rk, jk++
      }
      return Rk[Rk.length - 1] += rk, Rk
    }
    var Uk = jk(41429);

    function Ak(kk, Rk, jk) {
      const rk = "object" === typeof kk && null !== kk ? kk : {},
        Yk = function(kk, Rk, jk) {
          if (!Array.isArray(kk) || 0 === kk.length) return [];
          const rk = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const Qk of (0, Uk.j)(kk, Uk.d.DEFAULT_FONT_SIZE, jk)) {
            if ("text" !== Qk.kind) {
              rk[rk.length - 1].items.push({
                content: Qk,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === Qk.text.length) continue;
            const kk = rk[rk.length - 1].items.reduce(((kk, Rk) => kk + ("text" === Rk.content.kind ? ck(Rk.content.text) : Rk.chars)), 0);
            yk(Qk.text, kk).forEach(((kk, Rk) => {
              Rk > 0 && rk.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), kk.length > 0 && rk[rk.length - 1].items.push({
                content: {
                  ...Qk,
                  text: kk
                },
                chars: kk.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let Yk = Uk.d.VERTICAL_PADDING / 2;
          for (const Qk of rk) {
            if (0 === Qk.items.length) continue;
            const {
              width: kk,
              height: rk,
              sizes: wk
            } = (0, Uk.h)(Qk.items.map((kk => kk.content)), Rk, jk);
            Qk.items.forEach(((kk, Rk) => {
              kk.size = wk[Rk]
            })), Qk.width = kk, Qk.height = rk, Qk.y = Yk, Yk += rk + Uk.d.LINE_SPACING
          }
          return rk
        }(rk.content, Rk, jk);
      let Qk = 0,
        wk = Uk.d.VERTICAL_PADDING,
        Tk = 0;
      for (const ck of Yk) {
        Qk = Math.max(Qk, ck.width + 2 * Uk.d.HORIZONTAL_PADDING), wk += ck.height + Uk.d.LINE_SPACING;
        for (const kk of ck.items) Tk += kk.chars
      }
      const Ak = "string" === typeof rk.backgroundColor ? rk.backgroundColor : "#22283b";
      return {
        width: Qk,
        height: wk,
        chars: Tk,
        draw: (kk, Rk) => {
          const rk = [];
          if (kk.fillStyle = Ak, kk.fillRect(0, 0, Qk, wk), null === Rk)
            for (const Qk of Yk) Qk.items.length > 0 && (0, Uk.r)(Qk.items.map((kk => kk.content)), 0, Qk.y, Qk.height, kk, jk, rk);
          else {
            let Qk = 0;
            for (const wk of Yk)
              for (const Yk of wk.items) {
                if (Qk >= Rk) break;
                const Tk = "text" === Yk.content.kind ? {
                  ...Yk.content,
                  text: Yk.content.text.substring(0, Rk - Qk)
                } : Yk.content;
                (0, Uk.n)(Tk, Yk.size.x, wk.y, wk.height, kk, jk, rk, Yk.size.width), Qk += Yk.chars
              }
          }(0, Uk.k)(rk, kk)
        }
      }
    }
    var Ck = jk(41444),
      Ek = jk(446);

    function Gk(kk) {
      const Rk = /(\d*\.?\d+)px/.exec(kk);
      return Rk ? Number(Rk[1]) : null
    }

    function Lk(kk) {
      return kk.split(/[\s,]+/).pop()
    }
    let Dk = !1;
    const bk = {
        debug: !1,
        align: "center",
        vAlign: "middle",
        fontSize: 14,
        fontWeight: "",
        fontStyle: "",
        fontVariant: "",
        font: "Arial",
        lineHeight: null,
        justify: !1,
        drawText: function(kk, Rk, rk, Yk, Qk, wk) {
          if (Qk <= 0 || wk <= 0 || this.fontSize <= 0) return {
            height: 0
          };
          const {
            fontStyle: Tk,
            fontVariant: ck,
            fontWeight: yk,
            fontSize: Uk,
            font: Ak
          } = this, Ck = [Tk, ck, yk, `${Uk}px`, Ak].filter(Boolean).join(" "), Ek = [
            [yk, `${Uk}px`, Lk(Ak)].filter(Boolean).join(" "), `${Uk}px sans-serif`
          ], bk = kk.font, Bk = function(kk, Rk, jk) {
            for (const rk of Rk) {
              kk.font = rk;
              const Rk = Gk(kk.font),
                Yk = Lk(rk);
              if (null !== Rk && Math.abs(Rk - jk) <= .5 && kk.font.toLowerCase().includes(Yk.toLowerCase())) return rk
            }
            return null
          }(kk, [Ck, ...Ek], Uk);
          Bk !== Ck && function(kk, Rk, rk) {
            Dk || (Dk = !0, Promise.resolve().then((() => jk(1671))).then((jk => {
              let {
                yI: Yk
              } = jk;
              Yk(new Error("A canvas didn't take canvasTxt's font"), {
                font: kk,
                DA: Rk,
                drawnWith: null !== rk && void 0 !== rk ? rk : "the kept font, scaled"
              })
            })).catch((() => {})))
          }(Ck, bk, Bk);
          const Ik = Gk(kk.font);
          if (null === Bk && null !== Ik && Ik > 0) {
            const jk = Uk / Ik;
            kk.save();
            try {
              return kk.scale(jk, jk), {
                height: this.drawLines(kk, Rk, rk / jk, Yk / jk, Qk / jk, wk / jk, Ik).height * jk
              }
            } finally {
              kk.restore()
            }
          }
          return this.drawLines(kk, Rk, rk, Yk, Qk, wk, Uk)
        },
        drawLines: function(kk, Rk, jk, rk, Yk, Qk, wk) {
          const Tk = jk + Yk,
            ck = rk + Qk;
          let yk, Uk = rk + Qk / 2 + wk / 2;
          "right" === this.align ? (yk = Tk, kk.textAlign = "right") : "left" === this.align ? (yk = jk, kk.textAlign = "left") : (yk = jk + Yk / 2, kk.textAlign = "center");
          for (const Ek of Rk) {
            kk.measureText(Ek).width >= Yk && (Rk = Rk.replace(Ek, ""))
          }
          Rk = (0, Ek.O)(Rk);
          const Ak = [],
            Ck = Rk.split("\n"),
            Gk = this.justify ? kk.measureText("\u200a").width : 0;
          Ck.forEach((Rk => {
            let jk = kk.measureText(Rk).width;
            if (jk <= Yk) Ak.push(Rk);
            else {
              let rk = Rk;
              const Qk = Yk;
              let wk, Tk, ck;
              for (jk = kk.measureText(rk).width; jk > Qk;) {
                for (wk = 0, Tk = 0, ck = ""; Tk < Qk;) wk++, ck = rk.substr(0, wk), Tk = kk.measureText(ck).width;
                wk--, ck = ck.substr(0, wk);
                const Rk = wk;
                if (" " !== rk.substr(wk, 1)) {
                  for (;
                    " " !== rk.substr(wk, 1) && 0 !== wk;) wk--;
                  0 === wk && (wk = Rk), ck = rk.substr(0, wk)
                }
                ck = this.justify ? this.justifyLine(kk, ck, Gk, "\u200a", Yk) : ck, rk = rk.substr(wk), jk = kk.measureText(rk).width, Ak.push(ck)
              }
              jk > 0 && Ak.push(rk)
            }
          }));
          const Lk = this.lineHeight ? this.lineHeight : this.getTextHeight(kk, Rk),
            Dk = Lk * (Ak.length - 1),
            bk = Dk / 2;
          let Bk = rk;
          "top" === this.vAlign ? Uk = rk + wk : "bottom" === this.vAlign ? (Uk = ck - Dk, Bk = ck) : (Bk = rk + Qk / 2, Uk -= bk), Ak.forEach((Rk => {
            Rk = Rk.trim(), kk.fillText(Rk, yk, Uk), Uk += Lk
          })), this.debug && (kk.lineWidth = 3, kk.strokeStyle = "#00909e", kk.strokeRect(jk, rk, Yk, Qk), kk.lineWidth = 2, kk.strokeStyle = "#f6d743", kk.beginPath(), kk.moveTo(yk, rk), kk.lineTo(yk, ck), kk.stroke(), kk.strokeStyle = "#ff6363", kk.beginPath(), kk.moveTo(jk, Bk), kk.lineTo(Tk, Bk), kk.stroke());
          return {
            height: Dk + Lk
          }
        },
        getTextHeight: function(kk, Rk) {
          const jk = kk.textBaseline;
          kk.textBaseline = "bottom";
          const {
            actualBoundingBoxAscent: rk
          } = kk.measureText(Rk);
          return kk.textBaseline = jk, rk
        },
        justifyLine: function(kk, Rk, jk, rk, Yk) {
          const Qk = Rk.trim(),
            wk = kk.measureText(Qk).width,
            Tk = Qk.split(/\s+/).length - 1,
            ck = Math.floor((Yk - wk) / jk);
          if (Tk <= 0 || ck <= 0) return Qk;
          const yk = Math.floor(ck / Tk);
          let Uk = ck - Tk * yk,
            Ak = [];
          for (let Ck = 0; Ck < yk; Ck++) Ak.push(rk);
          Ak = Ak.join("");
          return Qk.replace(/\s+/g, (kk => {
            const Rk = Uk > 0 ? Ak + rk : Ak;
            return Uk--, kk + Rk
          }))
        }
      },
      Bk = 256,
      Ik = 1024,
      dk = {
        width: 1,
        height: 7 / 8
      };
    var lk = jk(7695);
    const Sk = {
      leaderboard: ""
    };
    var qk = jk(41522),
      nk = jk(41415);
    const Kk = 2048,
      ak = 256,
      pk = 10,
      zk = 4,
      Fk = 65536,
      Hk = new TextDecoder;
    let Zk = qk.t,
      tk = -1;
    const Xk = new Map,
      xk = new Map;
    let Jk = 0;
    const Nk = new TextEncoder;

    function vk(kk, Rk) {
      const jk = Nk.encode(JSON.stringify(Rk)),
        rk = new Uint8Array(jk.length + 1);
      return rk[0] = kk, rk.set(jk, 1), rk
    }
    const fk = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        MT: null,
        hideNameSeed: null
      },
      ik = [vk(nk.d.Nametag, fk), vk(nk.d.Nametag, {
        ...fk,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), vk(nk.d.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...rk.c.map(((kk, Rk) => vk(nk.d.Board, {
        shared: {
          text: "Ag",
          textSize: Rk
        },
        w: 0,
        h: 0
      })))];

    function Vk(kk) {
      qk.k.load().then((() => {
        if (kk()) return;
        const Rk = "undefined" === typeof document ? (0, wk.e)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        var jk;
        Rk && (jk = Rk.canvas, ik.map((kk => Wk(kk, jk))))
      }))
    }
    let sk = qk.z;

    function uk() {
      Xk.clear(), xk.clear()
    }

    function Pk(kk, Rk) {
      const jk = kk.get(Rk);
      return void 0 !== jk && (kk.delete(Rk), kk.set(Rk, jk)), jk
    }

    function mk(kk, Rk, jk) {
      kk.set(Rk, jk), kk.size > ak && kk.delete(kk.keys().next().value)
    }

    function hk(kk, Rk, jk) {
      if (kk === nk.d.Nametag) {
        let kk = Pk(Xk, Rk);
        return void 0 === kk && (kk = (0, Ck.d)(JSON.parse(Rk), jk, Zk), mk(Xk, Rk, kk)), kk
      }
      if (kk === nk.d.MultilineText) {
        var Yk;
        const kk = JSON.parse(Rk),
          rk = JSON.stringify(null !== (Yk = kk.box) && void 0 !== Yk ? Yk : null),
          Qk = "number" === typeof kk.shown ? kk.shown : null;
        let wk = Pk(xk, rk);
        void 0 === wk && (wk = Ak(kk.box, jk, Zk), mk(xk, rk, wk));
        const Tk = null === Qk ? null : Math.min(Math.max(0, Math.floor(Qk)), wk.chars),
          ck = wk;
        return {
          width: ck.width,
          height: ck.height,
          draw: kk => {
            ck.draw(kk, Tk)
          }
        }
      }
      if (kk === nk.d.Board) return function(kk, Rk) {
        var jk;
        if (!Rk.canSeePlayerWrittenText) return null;
        const {
          shared: Yk,
          w: Qk = 0,
          h: wk = 0
        } = kk, Tk = !Qk;
        let ck;
        if (Tk) {
          var yk, Uk;
          ck = null !== (yk = null === Yk || void 0 === Yk || null === (Uk = Yk.text) || void 0 === Uk ? void 0 : Uk.toString()) && void 0 !== yk ? yk : ""
        } else {
          if ("string" !== typeof(null === Yk || void 0 === Yk ? void 0 : Yk.text)) return null;
          ck = Yk.text
        }
        if ("" === ck.trim()) return null;
        const Ak = null !== (jk = null === Yk || void 0 === Yk ? void 0 : Yk.textSize) && void 0 !== jk ? jk : 0,
          Ck = rk.c[Ak].ingameFontSize;
        let Ek = dk,
          Gk = Bk;
        Tk || (ck = (0, rk.s)(ck, Ak, Qk, wk), Ek = (0, rk.B)(Qk, wk), Gk = Math.min(Bk, Ik / Math.max(Ek.width, Ek.height)));
        const Lk = Math.round(Gk * Ek.width),
          Dk = Math.round(Gk * Ek.height),
          lk = Gk / Bk;
        return {
          width: Lk,
          height: Dk,
          draw: kk => {
            bk.fontSize = Ck * lk, bk.fontWeight = "bold", bk.font = "'Jetbrains Mono', monospace", bk.drawText(kk, ck, 0, (-10 - 7 * Ak) * lk, Lk, Dk)
          }
        }
      }(JSON.parse(Rk), Zk);
      if (kk === nk.d.Leaderboard) return function(kk, Rk, jk) {
        var rk;
        const Yk = (0, lk.n)(kk.opts, Sk),
          Qk = (0, lk.f)(Yk, jk),
          wk = {
            top: (0, lk.j)(Yk, (0, lk.q)(kk.top)),
            around: null !== (rk = kk.around) && void 0 !== rk ? rk : null,
            showPlayerText: Rk.canSeePlayerWrittenText,
            localPlayerDbId: Rk.localPlayerDbId
          };
        return {
          width: Qk.pixelWidth,
          height: Qk.pixelHeight,
          draw: kk => {
            const {
              a: Rk,
              d: jk
            } = kk.getTransform();
            (0, lk.d)(kk, Math.round(Qk.pixelWidth * Rk), Math.round(Qk.pixelHeight * jk), Qk, Yk, wk)
          }
        }
      }(JSON.parse(Rk), Zk, Kk);
      throw new Error(`unknown text plane kind ${kk}`)
    }

    function gk(kk, Rk) {
      Jk < pk && (Jk++, console.warn(`[bloxd-wasm-client] ${kk}`, Rk))
    }
    const ek = 2 ** Math.floor(Math.log2(Kk));

    function Wk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        rk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (kk.length < 2) return [0, 0];
        const ck = (0, wk.c)(Rk);
        if (!ck) return [0, 0];
        const yk = sk();
        yk !== tk && (tk = yk, uk());
        const [Uk] = kk, Ak = Hk.decode(kk.subarray(1));
        Uk !== nk.d.Board && Uk !== nk.d.Leaderboard || (Zk.boardDrawn(Ak, Uk === nk.d.Leaderboard), Zk.canSeePlayerWrittenText && Zk.glyphsShown(Ak));
        const Ck = Uk === nk.d.Leaderboard && (0, Qk.s)("boards") ? performance.now() : null;
        let Ek;
        ck.save();
        try {
          Ek = hk(Uk, Ak, ck)
        } finally {
          ck.restore()
        }
        if (null === Ek || !(Ek.width > 0 && Ek.height > 0)) return [0, 0];
        const Gk = Math.min(1, Kk / Ek.width, Kk / Ek.height),
          Lk = kk => rk ? function(kk) {
            const Rk = 2 ** Math.ceil(Math.log2(kk));
            return Math.min(ek, Rk - kk > kk - Rk / 2 ? Rk / 2 : Rk)
          }(kk) : Math.min(Kk, Math.ceil(kk * Gk)),
          [Dk, bk] = [Lk(Ek.width), Lk(Ek.height)];
        ! function(kk, Rk, jk, rk, Yk) {
          const Qk = Math.max(kk.width, jk),
            wk = Math.max(kk.height, rk),
            Tk = Yk || Qk * wk > Math.max(zk * jk * rk, Fk),
            [ck, yk] = Tk ? [jk, rk] : [Qk, wk];
          ck === kk.width && yk === kk.height ? Rk.clearRect(0, 0, ck, yk) : (kk.width = ck, kk.height = yk)
        }(Rk, ck, Dk, bk, jk), ck.save();
        try {
          const [kk, Rk] = rk ? [Dk / Ek.width, bk / Ek.height] : [Gk, Gk];
          1 === kk && 1 === Rk || ck.scale(kk, Rk), Ek.draw(ck)
        } finally {
          ck.restore()
        }
        if (null !== Ck) try {
          (0, Yk.k)(Ak, Dk, bk, performance.now() - Ck)
        } catch (Tk) {
          gk("could not count a leaderboard raster", Tk)
        }
        return [Dk, bk]
      } catch (Tk) {
        gk("could not raster a text plane", Tk);
        try {
          Rk.width = 1
        } catch {}
        return [0, 0]
      }
    }
  },
  41517: (kk, Rk, jk) => {
    jk.d(Rk, {
      B: () => Uk,
      D: () => Ak,
      G: () => Ik,
      I: () => bk,
      J: () => Bk,
      K: () => lk,
      c: () => Yk,
      f: () => Gk,
      j: () => wk,
      m: () => Lk,
      p: () => dk,
      s: () => Ck,
      w: () => Sk,
      z: () => Qk
    });
    var rk = jk(2567);
    const Yk = [{
      numLines: 7,
      charsPerLine: 16,
      uiFontSize: 3.3,
      ingameFontSize: 25
    }, {
      numLines: 5,
      charsPerLine: 11,
      uiFontSize: 4.6,
      ingameFontSize: 36
    }, {
      numLines: 3,
      charsPerLine: 7,
      uiFontSize: 7.5,
      ingameFontSize: 58
    }];

    function Qk(kk) {
      return (0, rk.m)(kk.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function wk(kk, Rk) {
      const {
        numLines: jk,
        charsPerLine: rk
      } = Yk[Rk];
      return qk(kk, jk, rk, !1)
    }
    const Tk = 7 / 8,
      ck = .25,
      yk = 8;

    function Uk(kk, Rk) {
      return {
        width: Math.min(kk, yk) - 2 * ck,
        height: Math.min(Rk, yk) - 2 * ck
      }
    }

    function Ak(kk, Rk, jk) {
      const rk = Uk(kk, Rk),
        {
          numLines: Qk,
          charsPerLine: wk
        } = Yk[jk];
      return {
        numLines: Math.max(1, Math.floor(Qk / Tk * rk.height)),
        charsPerLine: Math.max(1, Math.floor(wk * rk.width))
      }
    }

    function Ck(kk, Rk, jk, rk) {
      const {
        numLines: Yk,
        charsPerLine: Qk
      } = Ak(jk, rk, Rk);
      return qk(kk, Yk, Qk, !1)
    }
    const Ek = Math.max(...Yk.map(((kk, Rk) => {
        const {
          numLines: jk,
          charsPerLine: rk
        } = Ak(yk, yk, Rk);
        return jk * (3 * rk + 1)
      }))),
      Gk = (Math.max(17e3, Ek + 1e3), 32e3);

    function Lk(kk) {
      return kk.slice(0, Gk)
    }
    const Dk = 512e3,
      bk = 64,
      Bk = Dk;

    function Ik(kk) {
      const Rk = Math.max(0, Bk - kk);
      return Math.min(Dk, Rk)
    }

    function dk(kk, Rk) {
      return kk.slice(0, Ik(Rk))
    }
    const lk = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      YA: {
        numLines: 1,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      nameTag: {
        numLines: 1,
        charsPerLine: 13,
        uiFontSize: 4.6
      }
    };

    function Sk(kk, Rk) {
      const {
        numLines: jk,
        charsPerLine: rk
      } = lk[Rk];
      return qk(kk, jk, rk, !1)
    }

    function qk(kk, Rk, jk, rk, Yk) {
      (Yk || rk) && (kk = kk.slice(0, null !== Yk && void 0 !== Yk ? Yk : Rk * jk));
      const Qk = kk.split("\n");
      if (Qk.length > Rk && Qk.splice(Rk, Qk.length - Rk), !rk)
        for (let wk = 0; wk < Qk.length; wk++) {
          const kk = Qk[wk];
          kk.length > jk && (Qk[wk] = kk.substring(0, jk), Qk.length < Rk && Qk.splice(wk + 1, 0, kk.substring(jk)))
        }
      return Qk.join("\n")
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);