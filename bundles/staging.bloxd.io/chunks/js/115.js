export const id = 115;
export const ids = [115];
export const modules = {
  7661: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => pw,
      g: () => ow,
      i: () => ew,
      l: () => jw,
      m: () => Qw,
      o: () => hw
    });
    var Fw = Uw(1784),
      Dw = Uw(7665);
    const uw = "skyblock_hub";

    function jw() {
      var ww;
      const Pw = (0, Fw.e)();
      return Pw.gameNameWithVariation !== uw || null === Pw.websocketUrl ? null : `${Pw.websocketUrl} ${null!==(ww=Pw.lobbyName)&&void 0!==ww?ww:""}`
    }
    const pw = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      ow = "other",
      Lw = new Map;
    let Kw = null,
      tw = new Map;

    function ew() {
      Lw.clear(), Kw = null
    }

    function Qw(ww, Pw, Uw, Fw) {
      var uw, ew;
      const Qw = jw();
      if (null === Qw) return;
      Qw !== Kw && (Lw.clear(), Kw = Qw);
      const hw = (0, Dw.l)(ww, {}),
        Ew = "string" === typeof hw.opts ? hw.opts : null,
        Zw = "string" === typeof hw.top ? hw.top : null,
        gw = JSON.stringify(null !== (uw = hw.around) && void 0 !== uw ? uw : null),
        Ww = function(ww) {
          var Pw;
          const Uw = null === (Pw = (0, Dw.l)(ww, null)) || void 0 === Pw ? void 0 : Pw.leaderboard;
          return "string" === typeof Uw ? Uw : ""
        }(Ew),
        nw = null !== (ew = pw.get(Ww)) && void 0 !== ew ? ew : ow;
      let sw = tw.get(nw);
      void 0 === sw && (sw = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, tw.set(nw, sw)), sw.rasters++, sw.pixels += Pw * Uw, sw.ms += Fw;
      const aw = Lw.get(Ww);
      void 0 === aw ? sw.first++ : aw.text === ww ? sw.same++ : aw.top !== Zw ? sw.top++ : aw.around !== gw ? sw.around++ : sw.opts++, Lw.set(Ww, {
        text: ww,
        top: Zw,
        around: gw
      })
    }

    function hw() {
      const ww = tw;
      return tw = new Map, ww
    }
  },
  7665: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Ew,
      h: () => hw,
      k: () => ew,
      l: () => Kw,
      o: () => tw
    });
    var Fw = Uw(4014),
      Dw = Uw(472);
    const uw = 1024,
      jw = 1536,
      pw = 2 * Fw.j + 1,
      ow = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      Lw = 1.5;

    function Kw(ww, Pw, Uw) {
      if ("string" !== typeof ww) return Pw;
      try {
        const Uw = JSON.parse(ww);
        return Uw && "object" === typeof Uw ? Uw : Pw
      } catch (Fw) {
        return void 0 !== Uw && console.error(`Couldn't parse ${Uw}`, Fw), Pw
      }
    }

    function tw(ww) {
      return Kw(ww, null, "a leaderboard's rows")
    }

    function ew(ww, Pw) {
      var Uw, Fw;
      return null !== Pw && void 0 !== Pw ? Pw : {
        status: null !== (Uw = ww.status) && void 0 !== Uw ? Uw : "loading",
        entries: null !== (Fw = ww.entries) && void 0 !== Fw ? Fw : []
      }
    }

    function Qw(ww, Pw) {
      return "number" === typeof ww && Number.isFinite(ww) && ww > 0 ? ww : Pw
    }

    function hw(ww, Pw) {
      const Uw = Qw(ww.size, 1);
      let Fw = Qw(ww.width, Qw(2.5 * Uw, 2.5)),
        Dw = Qw(ww.height, Qw(3.75 * Uw, 3.75));
      Number.isFinite(uw * Dw / Fw) && Number.isFinite(jw * Fw / Dw) || (Fw = 2.5, Dw = 3.75);
      const pw = Dw / Fw,
        ow = Math.max(1, Math.min(uw, Pw / pw));
      return {
        width: Fw,
        height: Dw,
        layoutWidth: Math.max(uw, jw / pw),
        layoutHeight: Math.max(jw, uw * pw),
        pixelWidth: Math.round(ow),
        pixelHeight: Math.round(Math.max(1, Math.min(Pw, ow * pw)))
      }
    }

    function Ew(ww, Pw, Uw, jw, Kw, tw) {
      ww.setTransform(1, 0, 0, 1, 0, 0), ww.fillStyle = Dw.z.defaultNameTagBackground, ww.fillRect(0, 0, Pw, Uw), ww.scale(Pw / jw.layoutWidth, Uw / jw.layoutHeight), ww.translate((jw.layoutWidth - uw) / 2, 0),
        function(ww, Pw, Uw, uw) {
          var jw, Kw, tw, ew;
          const {
            top: Qw,
            around: hw,
            showPlayerText: Ew,
            localPlayerDbId: Ww
          } = Uw, {
            whiteUiText: nw,
            grayUiText: sw,
            yellowUiText: aw
          } = Dw.z;
          ww.textBaseline = "middle";
          const Aw = function(Pw, Uw, Fw, Dw, uw, jw) {
              let pw = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              ww.font = `bold ${Dw}px 'Jetbrains Mono', monospace`, ww.fillStyle = uw, ww.textAlign = pw;
              let ow = Pw.replace(/[\r\n\t]/g, " ");
              if (ww.measureText(ow).width > jw) {
                for (; ow.length > 0 && ww.measureText(`${ow}\u2026`).width > jw;) ow = ow.slice(0, -1);
                ow += "\u2026"
              }
              ww.fillText(ow, Uw, Fw)
            },
            lw = Pw => {
              ww.fillStyle = nw, ww.globalAlpha = .15, ww.fillRect(24, Pw, 976, 2), ww.globalAlpha = 1
            },
            dw = null === Ww ? null : (0, Dw.tc)(Ww),
            Hw = ww => null !== dw && ww.playerHash === dw,
            qw = Zw(Qw.entries, Fw.m),
            Mw = "ready" === Qw.status && qw.length > 0,
            mw = null === hw ? [] : Zw(hw.entries, pw),
            fw = qw.some(Hw),
            Bw = null === hw ? null : function(ww) {
              const Pw = ww;
              if (!Pw || !Number.isFinite(Pw.rank) || !Number.isFinite(Pw.tied) || !Number.isFinite(Pw.total)) return null;
              return Pw
            }(hw.standing),
            zw = mw.find(Hw),
            Yw = qw.find(Hw),
            Sw = null === Bw || void 0 === zw ? null : {
              value: zw.value,
              rank: Bw.rank
            },
            iw = gw(qw, void 0 === Yw || Yw.value === (null === Sw || void 0 === Sw ? void 0 : Sw.value) ? Sw : null),
            kw = gw(mw, Sw),
            xw = (ww, Pw) => {
              const Uw = ww.findIndex(Hw);
              return Uw >= 0 ? Pw[Uw] : null
            },
            Gw = null !== (jw = null !== (Kw = null === Bw || void 0 === Bw ? void 0 : Bw.rank) && void 0 !== Kw ? Kw : xw(mw, kw)) && void 0 !== jw ? jw : xw(qw, iw);
          ww.font = "bold 34px 'Jetbrains Mono', monospace";
          const vw = [...Mw ? iw : [], ...fw ? [] : kw],
            Cw = Math.min(280, Math.max(0, ...vw.map((Pw => ww.measureText(ow.format(Pw)).width)))),
            yw = Cw <= 80,
            Rw = yw ? 80 : 32 + Cw,
            Ow = yw ? 148 : Rw + 28,
            Tw = 660 - Ow;
          Aw(`TOP ${Fw.m}  /  ALL TIME`, 24, 52, 28, sw, 976), Aw(Ew ? String(null !== (tw = Pw.title) && void 0 !== tw ? tw : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, nw, 976), Aw("RANK", 32, 174, 28, sw, Ow - 40), Aw("PLAYER", Ow, 174, 28, sw, Tw), Aw(Ew ? String(null !== (ew = Pw.scoreLabel) && void 0 !== ew ? ew : "Score").slice(0, 24) : "Score", 992, 174, 28, sw, 304, "right"), lw(202);
          const Jw = (uw - 232) / (Fw.m + Lw + pw),
            Vw = 208 + Fw.m * Jw,
            rw = Vw + Lw * Jw,
            Iw = (Pw, Uw, Fw, Dw) => {
              const uw = Hw(Pw);
              ww.fillStyle = uw ? aw : nw, ww.globalAlpha = uw ? .15 : Dw ? .035 : 0, ww.fillRect(24, Fw - Jw / 2 + 1, 976, Jw - 2), ww.globalAlpha = 1;
              const jw = uw ? aw : nw;
              Aw(ow.format(Uw), Rw, Fw, 34, jw, yw ? 80 : Cw, yw ? "center" : "right"), Aw(Ew ? String(Pw.name).slice(0, 64) : "Player", Ow, Fw, 34, jw, Tw);
              const pw = ow.format(Pw.value);
              Aw(ww.measureText(pw).width > 304 ? Pw.value.toExponential(6) : pw, 992, Fw, 34, jw, 304, "right")
            };
          if (Mw)
            for (const [Fw, Dw] of qw.entries()) Iw(Dw, iw[Fw], 208 + (Fw + .5) * Jw, Fw % 2 === 0);
          else {
            const ww = "error" === Qw.status,
              Pw = ww ? "Couldn't load leaderboard" : "ready" === Qw.status ? "No scores yet" : "Loading leaderboard\u2026",
              Uw = ww ? "Trying again shortly" : "ready" === Qw.status ? "Be the first on the board!" : "Fetching the top players",
              Fw = (208 + Vw) / 2;
            Aw(Pw, 512, Fw - 28, 40, ww ? Dw.z.redUiText : nw, 960, "center"), Aw(Uw, 512, Fw + 27, 30, sw, 960, "center")
          }
          const Xw = Vw + Lw * Jw / 2;
          if (null === Gw) lw(Xw);
          else {
            const Pw = null === Bw ? 0 : Bw.tied - 1,
              Uw = `YOUR RANK #${ow.format(Gw)}${null===Bw?"":` of ${ow.format(Bw.total)}`}`;
            ww.font = "bold 36px 'Jetbrains Mono', monospace";
            const Fw = Math.max(20, Math.min(36, Math.floor(34560 / ww.measureText(Uw).width)));
            Aw(Uw, 512, Xw - (Pw > 0 ? 15 : 0), Fw, aw, 960, "center"), Pw > 0 && Aw(`Tied with ${ow.format(Pw)} other${1===Pw?"":"s"}`, 512, Xw + 24, 24, sw, 960, "center")
          }
          if (null === hw) return;
          const Nw = rw + pw * Jw / 2;
          if (fw) Aw(`You're in the top ${Fw.m}!`, 512, Nw, 40, aw, 960, "center");
          else if (0 === mw.length) Aw("You're not on this board yet", 512, Nw, 34, sw, 960, "center");
          else
            for (const [Fw, Dw] of mw.entries()) Iw(Dw, kw[Fw], rw + (Fw + .5) * Jw, Fw % 2 === 0)
        }(ww, Kw, tw, jw.layoutHeight)
    }

    function Zw(ww, Pw) {
      return Array.isArray(ww) ? ww.slice(0, Pw).filter((ww => ww && Number.isFinite(ww.rank) && Number.isFinite(ww.value))) : []
    }

    function gw(ww, Pw) {
      const Uw = [];
      let Fw = !1;
      return ww.forEach(((Dw, uw) => {
        if (null !== Pw && Dw.value === Pw.value) return void Uw.push(Pw.rank);
        const jw = uw > 0 && Dw.value === ww[uw - 1].value;
        jw || (Fw = 0 === uw && 1 !== Dw.rank), Uw.push(jw && !Fw ? Uw[uw - 1] : Dw.rank)
      })), Uw
    }
  },
  41169: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Fw
    });
    const Fw = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  41175: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Xw,
      e: () => Gw,
      f: () => yw
    });
    var Fw = Uw(41247),
      Dw = Uw(7661),
      uw = Uw(1691),
      jw = Uw(41179);
    const pw = 32;

    function ow(ww) {
      return Array.from(ww).length
    }

    function Lw(ww) {
      const Pw = [""];
      let Uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Fw = "";
      const Dw = () => {
        Pw.push(""), Uw = 0, Fw = ""
      };
      for (const uw of ww.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(uw)) Dw();
        else if (/^\s+$/.test(uw)) Fw += uw;
      else if (uw.length > 0) {
        const ww = Array.from(uw);
        Uw > 0 && Uw + Fw.length + ww.length > pw && Dw(), Pw[Pw.length - 1] += Fw, Uw += Fw.length, Fw = "";
        for (const Fw of ww) Uw >= pw && Dw(), Pw[Pw.length - 1] += Fw, Uw++
      }
      return Pw[Pw.length - 1] += Fw, Pw
    }
    var Kw = Uw(41181);

    function tw(ww, Pw, Uw) {
      const Fw = "object" === typeof ww && null !== ww ? ww : {},
        Dw = function(ww, Pw, Uw) {
          if (!Array.isArray(ww) || 0 === ww.length) return [];
          const Fw = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const uw of (0, Kw.h)(ww, Kw.e.DEFAULT_FONT_SIZE, Uw)) {
            if ("text" !== uw.kind) {
              Fw[Fw.length - 1].items.push({
                content: uw,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === uw.text.length) continue;
            const ww = Fw[Fw.length - 1].items.reduce(((ww, Pw) => ww + ("text" === Pw.content.kind ? ow(Pw.content.text) : Pw.chars)), 0);
            Lw(uw.text, ww).forEach(((ww, Pw) => {
              Pw > 0 && Fw.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), ww.length > 0 && Fw[Fw.length - 1].items.push({
                content: {
                  ...uw,
                  text: ww
                },
                chars: ww.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let Dw = Kw.e.VERTICAL_PADDING / 2;
          for (const uw of Fw) {
            if (0 === uw.items.length) continue;
            const {
              width: ww,
              height: Fw,
              sizes: jw
            } = (0, Kw.g)(uw.items.map((ww => ww.content)), Pw, Uw);
            uw.items.forEach(((ww, Pw) => {
              ww.size = jw[Pw]
            })), uw.width = ww, uw.height = Fw, uw.y = Dw, Dw += Fw + Kw.e.LINE_SPACING
          }
          return Fw
        }(Fw.content, Pw, Uw);
      let uw = 0,
        jw = Kw.e.VERTICAL_PADDING,
        pw = 0;
      for (const ow of Dw) {
        uw = Math.max(uw, ow.width + 2 * Kw.e.HORIZONTAL_PADDING), jw += ow.height + Kw.e.LINE_SPACING;
        for (const ww of ow.items) pw += ww.chars
      }
      const tw = "string" === typeof Fw.backgroundColor ? Fw.backgroundColor : "#22283b";
      return {
        width: uw,
        height: jw,
        chars: pw,
        draw: (ww, Pw) => {
          const Fw = [];
          if (ww.fillStyle = tw, ww.fillRect(0, 0, uw, jw), null === Pw)
            for (const uw of Dw) uw.items.length > 0 && (0, Kw.n)(uw.items.map((ww => ww.content)), 0, uw.y, uw.height, ww, Uw, Fw);
          else {
            let uw = 0;
            for (const jw of Dw)
              for (const Dw of jw.items) {
                if (uw >= Pw) break;
                const pw = "text" === Dw.content.kind ? {
                  ...Dw.content,
                  text: Dw.content.text.substring(0, Pw - uw)
                } : Dw.content;
                (0, Kw.j)(pw, Dw.size.x, jw.y, jw.height, ww, Uw, Fw, Dw.size.width), uw += Dw.chars
              }
          }(0, Kw.i)(Fw, ww)
        }
      }
    }
    var ew = Uw(41199),
      Qw = Uw(448);

    function hw(ww) {
      const Pw = /(\d*\.?\d+)px/.exec(ww);
      return Pw ? Number(Pw[1]) : null
    }

    function Ew(ww) {
      return ww.split(/[\s,]+/).pop()
    }
    let Zw = !1;
    const gw = {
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
        drawText: function(ww, Pw, Fw, Dw, uw, jw) {
          if (uw <= 0 || jw <= 0 || this.fontSize <= 0) return {
            height: 0
          };
          const {
            fontStyle: pw,
            fontVariant: ow,
            fontWeight: Lw,
            fontSize: Kw,
            font: tw
          } = this, ew = [pw, ow, Lw, `${Kw}px`, tw].filter(Boolean).join(" "), Qw = [
            [Lw, `${Kw}px`, Ew(tw)].filter(Boolean).join(" "), `${Kw}px sans-serif`
          ], gw = ww.font, Ww = function(ww, Pw, Uw) {
            for (const Fw of Pw) {
              ww.font = Fw;
              const Pw = hw(ww.font),
                Dw = Ew(Fw);
              if (null !== Pw && Math.abs(Pw - Uw) <= .5 && ww.font.toLowerCase().includes(Dw.toLowerCase())) return Fw
            }
            return null
          }(ww, [ew, ...Qw], Kw);
          Ww !== ew && function(ww, Pw, Fw) {
            Zw || (Zw = !0, Promise.resolve().then((() => Uw(1647))).then((Uw => {
              let {
                UH: Dw
              } = Uw;
              Dw(new Error("A canvas didn't take canvasTxt's font"), {
                font: ww,
                Qt: Pw,
                drawnWith: null !== Fw && void 0 !== Fw ? Fw : "the kept font, scaled"
              })
            })).catch((() => {})))
          }(ew, gw, Ww);
          const nw = hw(ww.font);
          if (null === Ww && null !== nw && nw > 0) {
            const Uw = Kw / nw;
            ww.save();
            try {
              return ww.scale(Uw, Uw), {
                height: this.drawLines(ww, Pw, Fw / Uw, Dw / Uw, uw / Uw, jw / Uw, nw).height * Uw
              }
            } finally {
              ww.restore()
            }
          }
          return this.drawLines(ww, Pw, Fw, Dw, uw, jw, Kw)
        },
        drawLines: function(ww, Pw, Uw, Fw, Dw, uw, jw) {
          const pw = Uw + Dw,
            ow = Fw + uw;
          let Lw, Kw = Fw + uw / 2 + jw / 2;
          "right" === this.align ? (Lw = pw, ww.textAlign = "right") : "left" === this.align ? (Lw = Uw, ww.textAlign = "left") : (Lw = Uw + Dw / 2, ww.textAlign = "center");
          for (const Qw of Pw) {
            ww.measureText(Qw).width >= Dw && (Pw = Pw.replace(Qw, ""))
          }
          Pw = (0, Qw.Q)(Pw);
          const tw = [],
            ew = Pw.split("\n"),
            hw = this.justify ? ww.measureText("\u200a").width : 0;
          ew.forEach((Pw => {
            let Uw = ww.measureText(Pw).width;
            if (Uw <= Dw) tw.push(Pw);
            else {
              let Fw = Pw;
              const uw = Dw;
              let jw, pw, ow;
              for (Uw = ww.measureText(Fw).width; Uw > uw;) {
                for (jw = 0, pw = 0, ow = ""; pw < uw;) jw++, ow = Fw.substr(0, jw), pw = ww.measureText(ow).width;
                jw--, ow = ow.substr(0, jw);
                const Pw = jw;
                if (" " !== Fw.substr(jw, 1)) {
                  for (;
                    " " !== Fw.substr(jw, 1) && 0 !== jw;) jw--;
                  0 === jw && (jw = Pw), ow = Fw.substr(0, jw)
                }
                ow = this.justify ? this.justifyLine(ww, ow, hw, "\u200a", Dw) : ow, Fw = Fw.substr(jw), Uw = ww.measureText(Fw).width, tw.push(ow)
              }
              Uw > 0 && tw.push(Fw)
            }
          }));
          const Ew = this.lineHeight ? this.lineHeight : this.getTextHeight(ww, Pw),
            Zw = Ew * (tw.length - 1),
            gw = Zw / 2;
          let Ww = Fw;
          "top" === this.vAlign ? Kw = Fw + jw : "bottom" === this.vAlign ? (Kw = ow - Zw, Ww = ow) : (Ww = Fw + uw / 2, Kw -= gw), tw.forEach((Pw => {
            Pw = Pw.trim(), ww.fillText(Pw, Lw, Kw), Kw += Ew
          })), this.debug && (ww.lineWidth = 3, ww.strokeStyle = "#00909e", ww.strokeRect(Uw, Fw, Dw, uw), ww.lineWidth = 2, ww.strokeStyle = "#f6d743", ww.beginPath(), ww.moveTo(Lw, Fw), ww.lineTo(Lw, ow), ww.stroke(), ww.strokeStyle = "#ff6363", ww.beginPath(), ww.moveTo(Uw, Ww), ww.lineTo(pw, Ww), ww.stroke());
          return {
            height: Zw + Ew
          }
        },
        getTextHeight: function(ww, Pw) {
          const Uw = ww.textBaseline;
          ww.textBaseline = "bottom";
          const {
            actualBoundingBoxAscent: Fw
          } = ww.measureText(Pw);
          return ww.textBaseline = Uw, Fw
        },
        justifyLine: function(ww, Pw, Uw, Fw, Dw) {
          const uw = Pw.trim(),
            jw = ww.measureText(uw).width,
            pw = uw.split(/\s+/).length - 1,
            ow = Math.floor((Dw - jw) / Uw);
          if (pw <= 0 || ow <= 0) return uw;
          const Lw = Math.floor(ow / pw);
          let Kw = ow - pw * Lw,
            tw = [];
          for (let ew = 0; ew < Lw; ew++) tw.push(Fw);
          tw = tw.join("");
          return uw.replace(/\s+/g, (ww => {
            const Pw = Kw > 0 ? tw + Fw : tw;
            return Kw--, ww + Pw
          }))
        }
      },
      Ww = 256,
      nw = 1024,
      sw = {
        width: 1,
        height: 7 / 8
      };
    var aw = Uw(7665);
    const Aw = {
      leaderboard: ""
    };
    var lw = Uw(41250),
      dw = Uw(41169);
    const Hw = 2048,
      qw = 256,
      Mw = 10,
      mw = 4,
      fw = 65536,
      Bw = new TextDecoder;
    let zw = lw.s,
      Yw = -1;
    const Sw = new Map,
      iw = new Map;
    let kw = 0;
    const xw = new TextEncoder;

    function Gw(ww, Pw) {
      const Uw = xw.encode(JSON.stringify(Pw)),
        Fw = new Uint8Array(Uw.length + 1);
      return Fw[0] = ww, Fw.set(Uw, 1), Fw
    }
    const vw = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        rK: null,
        hideNameSeed: null
      },
      Cw = [Gw(dw.d.Nametag, vw), Gw(dw.d.Nametag, {
        ...vw,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), Gw(dw.d.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...Fw.b.map(((ww, Pw) => Gw(dw.d.Board, {
        shared: {
          text: "Ag",
          textSize: Pw
        },
        w: 0,
        h: 0
      })))];

    function yw(ww) {
      lw.k.load().then((() => {
        if (ww()) return;
        const Pw = "undefined" === typeof document ? (0, jw.c)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        var Uw;
        Pw && (Uw = Pw.canvas, Cw.map((ww => Xw(ww, Uw))))
      }))
    }
    let Rw = lw.y;

    function Ow() {
      Sw.clear(), iw.clear()
    }

    function Tw(ww, Pw) {
      const Uw = ww.get(Pw);
      return void 0 !== Uw && (ww.delete(Pw), ww.set(Pw, Uw)), Uw
    }

    function Jw(ww, Pw, Uw) {
      ww.set(Pw, Uw), ww.size > qw && ww.delete(ww.keys().next().value)
    }

    function Vw(ww, Pw, Uw) {
      if (ww === dw.d.Nametag) {
        let ww = Tw(Sw, Pw);
        return void 0 === ww && (ww = (0, ew.d)(JSON.parse(Pw), Uw, zw), Jw(Sw, Pw, ww)), ww
      }
      if (ww === dw.d.MultilineText) {
        var Dw;
        const ww = JSON.parse(Pw),
          Fw = JSON.stringify(null !== (Dw = ww.box) && void 0 !== Dw ? Dw : null),
          uw = "number" === typeof ww.shown ? ww.shown : null;
        let jw = Tw(iw, Fw);
        void 0 === jw && (jw = tw(ww.box, Uw, zw), Jw(iw, Fw, jw));
        const pw = null === uw ? null : Math.min(Math.max(0, Math.floor(uw)), jw.chars),
          ow = jw;
        return {
          width: ow.width,
          height: ow.height,
          draw: ww => {
            ow.draw(ww, pw)
          }
        }
      }
      if (ww === dw.d.Board) return function(ww, Pw) {
        var Uw;
        if (!Pw.canSeePlayerWrittenText) return null;
        const {
          shared: Dw,
          w: uw = 0,
          h: jw = 0
        } = ww, pw = !uw;
        let ow;
        if (pw) {
          var Lw, Kw;
          ow = null !== (Lw = null === Dw || void 0 === Dw || null === (Kw = Dw.text) || void 0 === Kw ? void 0 : Kw.toString()) && void 0 !== Lw ? Lw : ""
        } else {
          if ("string" !== typeof(null === Dw || void 0 === Dw ? void 0 : Dw.text)) return null;
          ow = Dw.text
        }
        if ("" === ow.trim()) return null;
        const tw = null !== (Uw = null === Dw || void 0 === Dw ? void 0 : Dw.textSize) && void 0 !== Uw ? Uw : 0,
          ew = Fw.b[tw].ingameFontSize;
        let Qw = sw,
          hw = Ww;
        pw || (ow = (0, Fw.n)(ow, tw, uw, jw), Qw = (0, Fw.w)(uw, jw), hw = Math.min(Ww, nw / Math.max(Qw.width, Qw.height)));
        const Ew = Math.round(hw * Qw.width),
          Zw = Math.round(hw * Qw.height),
          aw = hw / Ww;
        return {
          width: Ew,
          height: Zw,
          draw: ww => {
            gw.fontSize = ew * aw, gw.fontWeight = "bold", gw.font = "'Jetbrains Mono', monospace", gw.drawText(ww, ow, 0, (-10 - 7 * tw) * aw, Ew, Zw)
          }
        }
      }(JSON.parse(Pw), zw);
      if (ww === dw.d.Leaderboard) return function(ww, Pw, Uw) {
        var Fw;
        const Dw = (0, aw.l)(ww.opts, Aw),
          uw = (0, aw.h)(Dw, Uw),
          jw = {
            top: (0, aw.k)(Dw, (0, aw.o)(ww.top)),
            around: null !== (Fw = ww.around) && void 0 !== Fw ? Fw : null,
            showPlayerText: Pw.canSeePlayerWrittenText,
            localPlayerDbId: Pw.localPlayerDbId
          };
        return {
          width: uw.pixelWidth,
          height: uw.pixelHeight,
          draw: ww => {
            const {
              a: Pw,
              d: Uw
            } = ww.getTransform();
            (0, aw.e)(ww, Math.round(uw.pixelWidth * Pw), Math.round(uw.pixelHeight * Uw), uw, Dw, jw)
          }
        }
      }(JSON.parse(Pw), zw, Hw);
      throw new Error(`unknown text plane kind ${ww}`)
    }

    function rw(ww, Pw) {
      kw < Mw && (kw++, console.warn(`[bloxd-wasm-client] ${ww}`, Pw))
    }
    const Iw = 2 ** Math.floor(Math.log2(Hw));

    function Xw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Fw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (ww.length < 2) return [0, 0];
        const ow = (0, jw.b)(Pw);
        if (!ow) return [0, 0];
        const Lw = Rw();
        Lw !== Yw && (Yw = Lw, Ow());
        const [Kw] = ww, tw = Bw.decode(ww.subarray(1));
        Kw !== dw.d.Board && Kw !== dw.d.Leaderboard || (zw.boardDrawn(tw, Kw === dw.d.Leaderboard), zw.canSeePlayerWrittenText && zw.glyphsShown(tw));
        const ew = Kw === dw.d.Leaderboard && (0, uw.l)("boards") ? performance.now() : null;
        let Qw;
        ow.save();
        try {
          Qw = Vw(Kw, tw, ow)
        } finally {
          ow.restore()
        }
        if (null === Qw || !(Qw.width > 0 && Qw.height > 0)) return [0, 0];
        const hw = Math.min(1, Hw / Qw.width, Hw / Qw.height),
          Ew = ww => Fw ? function(ww) {
            const Pw = 2 ** Math.ceil(Math.log2(ww));
            return Math.min(Iw, Pw - ww > ww - Pw / 2 ? Pw / 2 : Pw)
          }(ww) : Math.min(Hw, Math.ceil(ww * hw)),
          [Zw, gw] = [Ew(Qw.width), Ew(Qw.height)];
        ! function(ww, Pw, Uw, Fw, Dw) {
          const uw = Math.max(ww.width, Uw),
            jw = Math.max(ww.height, Fw),
            pw = Dw || uw * jw > Math.max(mw * Uw * Fw, fw),
            [ow, Lw] = pw ? [Uw, Fw] : [uw, jw];
          ow === ww.width && Lw === ww.height ? Pw.clearRect(0, 0, ow, Lw) : (ww.width = ow, ww.height = Lw)
        }(Pw, ow, Zw, gw, Uw), ow.save();
        try {
          const [ww, Pw] = Fw ? [Zw / Qw.width, gw / Qw.height] : [hw, hw];
          1 === ww && 1 === Pw || ow.scale(ww, Pw), Qw.draw(ow)
        } finally {
          ow.restore()
        }
        if (null !== ew) try {
          (0, Dw.m)(tw, Zw, gw, performance.now() - ew)
        } catch (pw) {
          rw("could not count a leaderboard raster", pw)
        }
        return [Zw, gw]
      } catch (pw) {
        rw("could not raster a text plane", pw);
        try {
          Pw.width = 1
        } catch {}
        return [0, 0]
      }
    }
  },
  41247: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => tw,
      E: () => nw,
      I: () => gw,
      L: () => Ww,
      P: () => aw,
      b: () => Dw,
      c: () => hw,
      g: () => jw,
      k: () => Ew,
      l: () => sw,
      n: () => ew,
      r: () => Aw,
      v: () => uw,
      w: () => Kw
    });
    var Fw = Uw(2577);
    const Dw = [{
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

    function uw(ww) {
      return (0, Fw.n)(ww.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function jw(ww, Pw) {
      const {
        numLines: Uw,
        charsPerLine: Fw
      } = Dw[Pw];
      return lw(ww, Uw, Fw, !1)
    }
    const pw = 7 / 8,
      ow = .25,
      Lw = 8;

    function Kw(ww, Pw) {
      return {
        width: Math.min(ww, Lw) - 2 * ow,
        height: Math.min(Pw, Lw) - 2 * ow
      }
    }

    function tw(ww, Pw, Uw) {
      const Fw = Kw(ww, Pw),
        {
          numLines: uw,
          charsPerLine: jw
        } = Dw[Uw];
      return {
        numLines: Math.max(1, Math.floor(uw / pw * Fw.height)),
        charsPerLine: Math.max(1, Math.floor(jw * Fw.width))
      }
    }

    function ew(ww, Pw, Uw, Fw) {
      const {
        numLines: Dw,
        charsPerLine: uw
      } = tw(Uw, Fw, Pw);
      return lw(ww, Dw, uw, !1)
    }
    const Qw = Math.max(...Dw.map(((ww, Pw) => {
        const {
          numLines: Uw,
          charsPerLine: Fw
        } = tw(Lw, Lw, Pw);
        return Uw * (3 * Fw + 1)
      }))),
      hw = (Math.max(17e3, Qw + 1e3), 32e3);

    function Ew(ww) {
      return ww.slice(0, hw)
    }
    const Zw = 512e3,
      gw = 64,
      Ww = Zw;

    function nw(ww) {
      const Pw = Math.max(0, Ww - ww);
      return Math.min(Zw, Pw)
    }

    function sw(ww, Pw) {
      return ww.slice(0, nw(Pw))
    }
    const aw = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      wj: {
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

    function Aw(ww, Pw) {
      const {
        numLines: Uw,
        charsPerLine: Fw
      } = aw[Pw];
      return lw(ww, Uw, Fw, !1)
    }

    function lw(ww, Pw, Uw, Fw, Dw) {
      (Dw || Fw) && (ww = ww.slice(0, null !== Dw && void 0 !== Dw ? Dw : Pw * Uw));
      const uw = ww.split("\n");
      if (uw.length > Pw && uw.splice(Pw, uw.length - Pw), !Fw)
        for (let jw = 0; jw < uw.length; jw++) {
          const ww = uw[jw];
          ww.length > Uw && (uw[jw] = ww.substring(0, Uw), uw.length < Pw && uw.splice(jw + 1, 0, ww.substring(Uw)))
        }
      return uw.join("\n")
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);