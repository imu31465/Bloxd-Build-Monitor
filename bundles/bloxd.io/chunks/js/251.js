export const id = 251;
export const ids = [251];
export const modules = {
  38068: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls
    });
    var Ts = fs(1303);

    function ws(ss) {
      const Qs = /(\d*\.?\d+)px/.exec(ss);
      return Qs ? Number(Qs[1]) : null
    }

    function Ds(ss) {
      return ss.split(/[\s,]+/).pop()
    }
    let Ks = !1;
    const ls = {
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
      drawText: function(ss, Qs, Ts, ls, Fs, vs) {
        if (Fs <= 0 || vs <= 0 || this.fontSize <= 0) return {
          height: 0
        };
        const {
          fontStyle: Us,
          fontVariant: Hs,
          fontWeight: as,
          fontSize: Bs,
          font: Os
        } = this, As = [Us, Hs, as, `${Bs}px`, Os].filter(Boolean).join(" "), Ms = [
          [as, `${Bs}px`, Ds(Os)].filter(Boolean).join(" "), `${Bs}px sans-serif`
        ], ys = ss.font, es = function(ss, Qs, fs) {
          for (const Ts of Qs) {
            ss.font = Ts;
            const Qs = ws(ss.font),
              Ks = Ds(Ts);
            if (null !== Qs && Math.abs(Qs - fs) <= .5 && ss.font.toLowerCase().includes(Ks.toLowerCase())) return Ts
          }
          return null
        }(ss, [As, ...Ms], Bs);
        es !== As && function(ss, Qs, Ts) {
          Ks || (Ks = !0, Promise.resolve().then((() => fs(1384))).then((fs => {
            let {
              NA: ws
            } = fs;
            ws(new Error("A canvas didn't take canvasTxt's font"), {
              font: ss,
              QH: Qs,
              drawnWith: null !== Ts && void 0 !== Ts ? Ts : "the kept font, scaled"
            })
          })).catch((() => {})))
        }(As, ys, es);
        const ns = ws(ss.font);
        if (null === es && null !== ns && ns > 0) {
          const fs = Bs / ns;
          ss.save();
          try {
            return ss.scale(fs, fs), {
              height: this.drawLines(ss, Qs, Ts / fs, ls / fs, Fs / fs, vs / fs, ns).height * fs
            }
          } finally {
            ss.restore()
          }
        }
        return this.drawLines(ss, Qs, Ts, ls, Fs, vs, Bs)
      },
      drawLines: function(ss, Qs, fs, ws, Ds, Ks, ls) {
        const Fs = fs + Ds,
          vs = ws + Ks;
        let Us, Hs = ws + Ks / 2 + ls / 2;
        "right" === this.align ? (Us = Fs, ss.textAlign = "right") : "left" === this.align ? (Us = fs, ss.textAlign = "left") : (Us = fs + Ds / 2, ss.textAlign = "center");
        for (const Ts of Qs) {
          ss.measureText(Ts).width >= Ds && (Qs = Qs.replace(Ts, ""))
        }
        Qs = (0, Ts.S)(Qs);
        const as = [],
          Bs = Qs.split("\n"),
          Os = this.justify ? ss.measureText("\u200a").width : 0;
        Bs.forEach((Qs => {
          let fs = ss.measureText(Qs).width;
          if (fs <= Ds) as.push(Qs);
          else {
            let Ts = Qs;
            const ws = Ds;
            let Ks, ls, Fs;
            for (fs = ss.measureText(Ts).width; fs > ws;) {
              for (Ks = 0, ls = 0, Fs = ""; ls < ws;) Ks++, Fs = Ts.substr(0, Ks), ls = ss.measureText(Fs).width;
              Ks--, Fs = Fs.substr(0, Ks);
              const Qs = Ks;
              if (" " !== Ts.substr(Ks, 1)) {
                for (;
                  " " !== Ts.substr(Ks, 1) && 0 !== Ks;) Ks--;
                0 === Ks && (Ks = Qs), Fs = Ts.substr(0, Ks)
              }
              Fs = this.justify ? this.justifyLine(ss, Fs, Os, "\u200a", Ds) : Fs, Ts = Ts.substr(Ks), fs = ss.measureText(Ts).width, as.push(Fs)
            }
            fs > 0 && as.push(Ts)
          }
        }));
        const As = this.lineHeight ? this.lineHeight : this.getTextHeight(ss, Qs),
          Ms = As * (as.length - 1),
          ys = Ms / 2;
        let es = ws;
        "top" === this.vAlign ? Hs = ws + ls : "bottom" === this.vAlign ? (Hs = vs - Ms, es = vs) : (es = ws + Ks / 2, Hs -= ys), as.forEach((Qs => {
          Qs = Qs.trim(), ss.fillText(Qs, Us, Hs), Hs += As
        })), this.debug && (ss.lineWidth = 3, ss.strokeStyle = "#00909e", ss.strokeRect(fs, ws, Ds, Ks), ss.lineWidth = 2, ss.strokeStyle = "#f6d743", ss.beginPath(), ss.moveTo(Us, ws), ss.lineTo(Us, vs), ss.stroke(), ss.strokeStyle = "#ff6363", ss.beginPath(), ss.moveTo(fs, es), ss.lineTo(Fs, es), ss.stroke());
        return {
          height: Ms + As
        }
      },
      getTextHeight: function(ss, Qs) {
        const fs = ss.textBaseline;
        ss.textBaseline = "bottom";
        const {
          actualBoundingBoxAscent: Ts
        } = ss.measureText(Qs);
        return ss.textBaseline = fs, Ts
      },
      justifyLine: function(ss, Qs, fs, Ts, ws) {
        const Ds = Qs.trim(),
          Ks = ss.measureText(Ds).width,
          ls = Ds.split(/\s+/).length - 1,
          Fs = Math.floor((ws - Ks) / fs);
        if (ls <= 0 || Fs <= 0) return Ds;
        const vs = Math.floor(Fs / ls);
        let Us = Fs - ls * vs,
          Hs = [];
        for (let as = 0; as < vs; as++) Hs.push(Ts);
        Hs = Hs.join("");
        return Ds.replace(/\s+/g, (ss => {
          const Qs = Us > 0 ? Hs + Ts : Hs;
          return Us--, ss + Qs
        }))
      }
    }
  },
  38079: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => As,
      g: () => Os,
      i: () => as,
      l: () => Us,
      n: () => Hs
    });
    var Ts = fs(3052),
      ws = fs(351);
    const Ds = 1024,
      Ks = 1536,
      ls = 2 * Ts.n + 1,
      Fs = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      vs = 1.5;

    function Us(ss, Qs, fs) {
      if ("string" !== typeof ss) return Qs;
      try {
        const fs = JSON.parse(ss);
        return fs && "object" === typeof fs ? fs : Qs
      } catch (Ts) {
        return void 0 !== fs && console.error(`Couldn't parse ${fs}`, Ts), Qs
      }
    }

    function Hs(ss) {
      return Us(ss, null, "a leaderboard's rows")
    }

    function as(ss, Qs) {
      var fs, Ts;
      return null !== Qs && void 0 !== Qs ? Qs : {
        status: null !== (fs = ss.status) && void 0 !== fs ? fs : "loading",
        entries: null !== (Ts = ss.entries) && void 0 !== Ts ? Ts : []
      }
    }

    function Bs(ss, Qs) {
      return "number" === typeof ss && Number.isFinite(ss) && ss > 0 ? ss : Qs
    }

    function Os(ss, Qs) {
      const fs = Bs(ss.size, 1);
      let Ts = Bs(ss.width, Bs(2.5 * fs, 2.5)),
        ws = Bs(ss.height, Bs(3.75 * fs, 3.75));
      Number.isFinite(Ds * ws / Ts) && Number.isFinite(Ks * Ts / ws) || (Ts = 2.5, ws = 3.75);
      const ls = ws / Ts,
        Fs = Math.max(1, Math.min(Ds, Qs / ls));
      return {
        width: Ts,
        height: ws,
        layoutWidth: Math.max(Ds, Ks / ls),
        layoutHeight: Math.max(Ks, Ds * ls),
        pixelWidth: Math.round(Fs),
        pixelHeight: Math.round(Math.max(1, Math.min(Qs, Fs * ls)))
      }
    }

    function As(ss, Qs, fs, Ks, Us, Hs) {
      ss.setTransform(1, 0, 0, 1, 0, 0), ss.fillStyle = ws.J.defaultNameTagBackground, ss.fillRect(0, 0, Qs, fs), ss.scale(Qs / Ks.layoutWidth, fs / Ks.layoutHeight), ss.translate((Ks.layoutWidth - Ds) / 2, 0),
        function(ss, Qs, fs, Ds) {
          var Ks, Us, Hs, as;
          const {
            top: Bs,
            around: Os,
            showPlayerText: As,
            localPlayerDbId: es
          } = fs, {
            whiteUiText: ns,
            grayUiText: Ns,
            yellowUiText: cs
          } = ws.J;
          ss.textBaseline = "middle";
          const Gs = function(Qs, fs, Ts, ws, Ds, Ks) {
              let ls = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              ss.font = `bold ${ws}px 'Jetbrains Mono', monospace`, ss.fillStyle = Ds, ss.textAlign = ls;
              let Fs = Qs.replace(/[\r\n\t]/g, " ");
              if (ss.measureText(Fs).width > Ks) {
                for (; Fs.length > 0 && ss.measureText(`${Fs}\u2026`).width > Ks;) Fs = Fs.slice(0, -1);
                Fs += "\u2026"
              }
              ss.fillText(Fs, fs, Ts)
            },
            Cs = Qs => {
              ss.fillStyle = ns, ss.globalAlpha = .15, ss.fillRect(24, Qs, 976, 2), ss.globalAlpha = 1
            },
            ks = null === es ? null : (0, ws.Ec)(es),
            hs = ss => null !== ks && ss.playerHash === ks,
            Zs = Ms(Bs.entries, Ts.q),
            Ls = "ready" === Bs.status && Zs.length > 0,
            ds = null === Os ? [] : Ms(Os.entries, ls),
            ts = Zs.some(hs),
            rs = null === Os ? null : function(ss) {
              const Qs = ss;
              if (!Qs || !Number.isFinite(Qs.rank) || !Number.isFinite(Qs.tied) || !Number.isFinite(Qs.total)) return null;
              return Qs
            }(Os.standing),
            us = ds.find(hs),
            Is = Zs.find(hs),
            ps = null === rs || void 0 === us ? null : {
              value: us.value,
              rank: rs.rank
            },
            xs = ys(Zs, void 0 === Is || Is.value === (null === ps || void 0 === ps ? void 0 : ps.value) ? ps : null),
            qs = ys(ds, ps),
            ms = (ss, Qs) => {
              const fs = ss.findIndex(hs);
              return fs >= 0 ? Qs[fs] : null
            },
            is = null !== (Ks = null !== (Us = null === rs || void 0 === rs ? void 0 : rs.rank) && void 0 !== Us ? Us : ms(ds, qs)) && void 0 !== Ks ? Ks : ms(Zs, xs);
          ss.font = "bold 34px 'Jetbrains Mono', monospace";
          const Vs = [...Ls ? xs : [], ...ts ? [] : qs],
            Es = Math.min(280, Math.max(0, ...Vs.map((Qs => ss.measureText(Fs.format(Qs)).width)))),
            zs = Es <= 80,
            Ys = zs ? 80 : 32 + Es,
            gs = zs ? 148 : Ys + 28,
            bs = 660 - gs;
          Gs(`TOP ${Ts.q}  /  ALL TIME`, 24, 52, 28, Ns, 976), Gs(As ? String(null !== (Hs = Qs.title) && void 0 !== Hs ? Hs : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, ns, 976), Gs("RANK", 32, 174, 28, Ns, gs - 40), Gs("PLAYER", gs, 174, 28, Ns, bs), Gs(As ? String(null !== (as = Qs.scoreLabel) && void 0 !== as ? as : "Score").slice(0, 24) : "Score", 992, 174, 28, Ns, 304, "right"), Cs(202);
          const Ws = (Ds - 232) / (Ts.q + vs + ls),
            Xs = 208 + Ts.q * Ws,
            Rs = Xs + vs * Ws,
            Ps = (Qs, fs, Ts, ws) => {
              const Ds = hs(Qs);
              ss.fillStyle = Ds ? cs : ns, ss.globalAlpha = Ds ? .15 : ws ? .035 : 0, ss.fillRect(24, Ts - Ws / 2 + 1, 976, Ws - 2), ss.globalAlpha = 1;
              const Ks = Ds ? cs : ns;
              Gs(Fs.format(fs), Ys, Ts, 34, Ks, zs ? 80 : Es, zs ? "center" : "right"), Gs(As ? String(Qs.name).slice(0, 64) : "Player", gs, Ts, 34, Ks, bs);
              const ls = Fs.format(Qs.value);
              Gs(ss.measureText(ls).width > 304 ? Qs.value.toExponential(6) : ls, 992, Ts, 34, Ks, 304, "right")
            };
          if (Ls)
            for (const [Ts, ws] of Zs.entries()) Ps(ws, xs[Ts], 208 + (Ts + .5) * Ws, Ts % 2 === 0);
          else {
            const ss = "error" === Bs.status,
              Qs = ss ? "Couldn't load leaderboard" : "ready" === Bs.status ? "No scores yet" : "Loading leaderboard\u2026",
              fs = ss ? "Trying again shortly" : "ready" === Bs.status ? "Be the first on the board!" : "Fetching the top players",
              Ts = (208 + Xs) / 2;
            Gs(Qs, 512, Ts - 28, 40, ss ? ws.J.redUiText : ns, 960, "center"), Gs(fs, 512, Ts + 27, 30, Ns, 960, "center")
          }
          const os = Xs + vs * Ws / 2;
          if (null === is) Cs(os);
          else {
            const Qs = null === rs ? 0 : rs.tied - 1,
              fs = `YOUR RANK #${Fs.format(is)}${null===rs?"":` of ${Fs.format(rs.total)}`}`;
            ss.font = "bold 36px 'Jetbrains Mono', monospace";
            const Ts = Math.max(20, Math.min(36, Math.floor(34560 / ss.measureText(fs).width)));
            Gs(fs, 512, os - (Qs > 0 ? 15 : 0), Ts, cs, 960, "center"), Qs > 0 && Gs(`Tied with ${Fs.format(Qs)} other${1===Qs?"":"s"}`, 512, os + 24, 24, Ns, 960, "center")
          }
          if (null === Os) return;
          const Ss = Rs + ls * Ws / 2;
          if (ts) Gs(`You're in the top ${Ts.q}!`, 512, Ss, 40, cs, 960, "center");
          else if (0 === ds.length) Gs("You're not on this board yet", 512, Ss, 34, Ns, 960, "center");
          else
            for (const [Ts, ws] of ds.entries()) Ps(ws, qs[Ts], Rs + (Ts + .5) * Ws, Ts % 2 === 0)
        }(ss, Us, Hs, Ks.layoutHeight)
    }

    function Ms(ss, Qs) {
      return Array.isArray(ss) ? ss.slice(0, Qs).filter((ss => ss && Number.isFinite(ss.rank) && Number.isFinite(ss.value))) : []
    }

    function ys(ss, Qs) {
      const fs = [];
      let Ts = !1;
      return ss.forEach(((ws, Ds) => {
        if (null !== Qs && ws.value === Qs.value) return void fs.push(Qs.rank);
        const Ks = Ds > 0 && ws.value === ss[Ds - 1].value;
        Ks || (Ts = 0 === Ds && 1 !== ws.rank), fs.push(Ks && !Ts ? fs[Ds - 1] : ws.rank)
      })), fs
    }
  },
  37993: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws,
      f: () => Ds
    });
    const Ts = 32;

    function ws(ss) {
      return Array.from(ss).length
    }

    function Ds(ss) {
      const Qs = [""];
      let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        ws = "";
      const Ds = () => {
        Qs.push(""), fs = 0, ws = ""
      };
      for (const Ks of ss.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(Ks)) Ds();
        else if (/^\s+$/.test(Ks)) ws += Ks;
      else if (Ks.length > 0) {
        const ss = Array.from(Ks);
        fs > 0 && fs + ws.length + ss.length > Ts && Ds(), Qs[Qs.length - 1] += ws, fs += ws.length, ws = "";
        for (const ws of ss) fs >= Ts && Ds(), Qs[Qs.length - 1] += ws, fs++
      }
      return Qs[Qs.length - 1] += ws, Qs
    }
  },
  38009: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Gs,
      g: () => Ls,
      j: () => ds,
      m: () => ts
    });
    var Ts = fs(38017),
      ws = fs(8103),
      Ds = fs(8181),
      Ks = fs(38021),
      ls = fs(38025),
      Fs = fs(38030),
      vs = fs(8492),
      Us = fs(8610),
      Hs = fs(38034),
      as = fs(8804),
      Bs = fs(7941),
      Os = fs(9037),
      As = fs(38043),
      Ms = fs(38052),
      ys = fs(9068),
      es = fs(38057),
      ns = fs(38066),
      Ns = fs(351);
    const cs = {
        redTeam: Ds.d,
        blueTeam: Ms.h,
        greenTeam: ns.f,
        yellowTeam: ys.h,
        cyanTeam: Fs.g,
        whiteTeam: Bs.faPlus,
        pinkTeam: Us.f,
        grayTeam: Hs.h,
        blackTeam: As.d,
        orangeTeam: es.f,
        lilacTeam: Ks.h,
        purpleTeam: as.d,
        magentaTeam: ls.e,
        brownTeam: Ts.h,
        limeTeam: ws.faBolt,
        lightGrayTeam: vs.g,
        lightBlueTeam: Os.e
      },
      Gs = Object.fromEntries(Object.values(cs).map((ss => [Cs(ss), ss])));

    function Cs(ss) {
      return `team-${ss.iconName}`
    }
    const ks = new Map;
    for (const [rs, us] of Object.entries(cs)) {
      const ss = Cs(us),
        Qs = Ns.J[rs];
      Qs && ks.set(Qs.toLowerCase(), {
        icon: ss,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let hs = !1;
    const Zs = new Set;

    function Ls(ss) {
      if (ss !== hs) {
        hs = ss;
        for (const ss of Zs) ss()
      }
    }

    function ds(ss) {
      var Qs;
      return "string" === typeof ss && hs && null !== (Qs = ks.get(ss.toLowerCase())) && void 0 !== Qs ? Qs : null
    }

    function ts(ss) {
      return Zs.add(ss), () => {
        Zs.delete(ss)
      }
    }
  },
  38073: (ss, Qs, fs) => {
    fs.d(Qs, {
      C: () => Us,
      E: () => Hs,
      G: () => As,
      J: () => Ms,
      N: () => ys,
      Q: () => ns,
      e: () => ws,
      i: () => Bs,
      m: () => Ks,
      o: () => Os,
      s: () => es,
      v: () => as,
      y: () => Ns,
      z: () => Ds
    });
    var Ts = fs(2110);
    const ws = [{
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

    function Ds(ss) {
      return (0, Ts.m)(ss.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function Ks(ss, Qs) {
      const {
        numLines: fs,
        charsPerLine: Ts
      } = ws[Qs];
      return cs(ss, fs, Ts, !1)
    }
    const ls = 7 / 8,
      Fs = .25,
      vs = 8;

    function Us(ss, Qs) {
      return {
        width: Math.min(ss, vs) - 2 * Fs,
        height: Math.min(Qs, vs) - 2 * Fs
      }
    }

    function Hs(ss, Qs, fs) {
      const Ts = Us(ss, Qs),
        {
          numLines: Ds,
          charsPerLine: Ks
        } = ws[fs];
      return {
        numLines: Math.max(1, Math.floor(Ds / ls * Ts.height)),
        charsPerLine: Math.max(1, Math.floor(Ks * Ts.width))
      }
    }

    function as(ss, Qs, fs, Ts) {
      const {
        numLines: ws,
        charsPerLine: Ds
      } = Hs(fs, Ts, Qs);
      return cs(ss, ws, Ds, !1)
    }
    const Bs = 32e3;

    function Os(ss) {
      return ss.slice(0, Bs)
    }
    const As = 512e3,
      Ms = 64,
      ys = As;

    function es(ss, Qs) {
      const fs = Math.max(0, ys - Qs),
        Ts = Math.min(As, fs);
      return ss.slice(0, Ts)
    }
    const ns = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      CK: {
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

    function Ns(ss, Qs) {
      const {
        numLines: fs,
        charsPerLine: Ts
      } = ns[Qs];
      return cs(ss, fs, Ts, !1)
    }

    function cs(ss, Qs, fs, Ts, ws) {
      (ws || Ts) && (ss = ss.slice(0, null !== ws && void 0 !== ws ? ws : Qs * fs));
      const Ds = ss.split("\n");
      if (Ds.length > Qs && Ds.splice(Qs, Ds.length - Qs), !Ts)
        for (let Ks = 0; Ks < Ds.length; Ks++) {
          const ss = Ds[Ks];
          ss.length > fs && (Ds[Ks] = ss.substring(0, fs), Ds.length < Qs && Ds.splice(Ks + 1, 0, ss.substring(fs)))
        }
      return Ds.join("\n")
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);