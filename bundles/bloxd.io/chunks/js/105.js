export const id = 105;
export const ids = [105];
export const modules = {
  39726: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks
    });
    var us = Gs(394);

    function ns(ss) {
      const ws = /(\d*\.?\d+)px/.exec(ss);
      return ws ? Number(ws[1]) : null
    }

    function cs(ss) {
      return ss.split(/[\s,]+/).pop()
    }
    let Es = !1;
    const Ks = {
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
      drawText: function(ss, ws, us, Ks, bs, os) {
        if (bs <= 0 || os <= 0 || this.fontSize <= 0) return {
          height: 0
        };
        const {
          fontStyle: Zs,
          fontVariant: Us,
          fontWeight: Ps,
          fontSize: xs,
          font: qs
        } = this, ks = [Zs, Us, Ps, `${xs}px`, qs].filter(Boolean).join(" "), Qs = [
          [Ps, `${xs}px`, cs(qs)].filter(Boolean).join(" "), `${xs}px sans-serif`
        ], Ms = ss.font, ls = function(ss, ws, Gs) {
          for (const us of ws) {
            ss.font = us;
            const ws = ns(ss.font),
              Es = cs(us);
            if (null !== ws && Math.abs(ws - Gs) <= .5 && ss.font.toLowerCase().includes(Es.toLowerCase())) return us
          }
          return null
        }(ss, [ks, ...Qs], xs);
        ls !== ks && function(ss, ws, us) {
          Es || (Es = !0, Promise.resolve().then((() => Gs(1510))).then((Gs => {
            let {
              Yx: ns
            } = Gs;
            ns(new Error("A canvas didn't take canvasTxt's font"), {
              font: ss,
              Uo: ws,
              drawnWith: null !== us && void 0 !== us ? us : "the kept font, scaled"
            })
          })).catch((() => {})))
        }(ks, Ms, ls);
        const Cs = ns(ss.font);
        if (null === ls && null !== Cs && Cs > 0) {
          const Gs = xs / Cs;
          ss.save();
          try {
            return ss.scale(Gs, Gs), {
              height: this.drawLines(ss, ws, us / Gs, Ks / Gs, bs / Gs, os / Gs, Cs).height * Gs
            }
          } finally {
            ss.restore()
          }
        }
        return this.drawLines(ss, ws, us, Ks, bs, os, xs)
      },
      drawLines: function(ss, ws, Gs, ns, cs, Es, Ks) {
        const bs = Gs + cs,
          os = ns + Es;
        let Zs, Us = ns + Es / 2 + Ks / 2;
        "right" === this.align ? (Zs = bs, ss.textAlign = "right") : "left" === this.align ? (Zs = Gs, ss.textAlign = "left") : (Zs = Gs + cs / 2, ss.textAlign = "center");
        for (const us of ws) {
          ss.measureText(us).width >= cs && (ws = ws.replace(us, ""))
        }
        ws = (0, us.M)(ws);
        const Ps = [],
          xs = ws.split("\n"),
          qs = this.justify ? ss.measureText("\u200a").width : 0;
        xs.forEach((ws => {
          let Gs = ss.measureText(ws).width;
          if (Gs <= cs) Ps.push(ws);
          else {
            let us = ws;
            const ns = cs;
            let Es, Ks, bs;
            for (Gs = ss.measureText(us).width; Gs > ns;) {
              for (Es = 0, Ks = 0, bs = ""; Ks < ns;) Es++, bs = us.substr(0, Es), Ks = ss.measureText(bs).width;
              Es--, bs = bs.substr(0, Es);
              const ws = Es;
              if (" " !== us.substr(Es, 1)) {
                for (;
                  " " !== us.substr(Es, 1) && 0 !== Es;) Es--;
                0 === Es && (Es = ws), bs = us.substr(0, Es)
              }
              bs = this.justify ? this.justifyLine(ss, bs, qs, "\u200a", cs) : bs, us = us.substr(Es), Gs = ss.measureText(us).width, Ps.push(bs)
            }
            Gs > 0 && Ps.push(us)
          }
        }));
        const ks = this.lineHeight ? this.lineHeight : this.getTextHeight(ss, ws),
          Qs = ks * (Ps.length - 1),
          Ms = Qs / 2;
        let ls = ns;
        "top" === this.vAlign ? Us = ns + Ks : "bottom" === this.vAlign ? (Us = os - Qs, ls = os) : (ls = ns + Es / 2, Us -= Ms), Ps.forEach((ws => {
          ws = ws.trim(), ss.fillText(ws, Zs, Us), Us += ks
        })), this.debug && (ss.lineWidth = 3, ss.strokeStyle = "#00909e", ss.strokeRect(Gs, ns, cs, Es), ss.lineWidth = 2, ss.strokeStyle = "#f6d743", ss.beginPath(), ss.moveTo(Zs, ns), ss.lineTo(Zs, os), ss.stroke(), ss.strokeStyle = "#ff6363", ss.beginPath(), ss.moveTo(Gs, ls), ss.lineTo(bs, ls), ss.stroke());
        return {
          height: Qs + ks
        }
      },
      getTextHeight: function(ss, ws) {
        const Gs = ss.textBaseline;
        ss.textBaseline = "bottom";
        const {
          actualBoundingBoxAscent: us
        } = ss.measureText(ws);
        return ss.textBaseline = Gs, us
      },
      justifyLine: function(ss, ws, Gs, us, ns) {
        const cs = ws.trim(),
          Es = ss.measureText(cs).width,
          Ks = cs.split(/\s+/).length - 1,
          bs = Math.floor((ns - Es) / Gs);
        if (Ks <= 0 || bs <= 0) return cs;
        const os = Math.floor(bs / Ks);
        let Zs = bs - Ks * os,
          Us = [];
        for (let Ps = 0; Ps < os; Ps++) Us.push(us);
        Us = Us.join("");
        return cs.replace(/\s+/g, (ss => {
          const ws = Zs > 0 ? Us + us : Us;
          return Zs--, ss + ws
        }))
      }
    }
  },
  6974: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ks,
      h: () => qs,
      l: () => Ps,
      n: () => Zs,
      o: () => Us
    });
    var us = Gs(3603),
      ns = Gs(418);
    const cs = 1024,
      Es = 1536,
      Ks = 2 * us.l + 1,
      bs = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      os = 1.5;

    function Zs(ss, ws, Gs) {
      if ("string" !== typeof ss) return ws;
      try {
        const Gs = JSON.parse(ss);
        return Gs && "object" === typeof Gs ? Gs : ws
      } catch (us) {
        return void 0 !== Gs && console.error(`Couldn't parse ${Gs}`, us), ws
      }
    }

    function Us(ss) {
      return Zs(ss, null, "a leaderboard's rows")
    }

    function Ps(ss, ws) {
      var Gs, us;
      return null !== ws && void 0 !== ws ? ws : {
        status: null !== (Gs = ss.status) && void 0 !== Gs ? Gs : "loading",
        entries: null !== (us = ss.entries) && void 0 !== us ? us : []
      }
    }

    function xs(ss, ws) {
      return "number" === typeof ss && Number.isFinite(ss) && ss > 0 ? ss : ws
    }

    function qs(ss, ws) {
      const Gs = xs(ss.size, 1);
      let us = xs(ss.width, xs(2.5 * Gs, 2.5)),
        ns = xs(ss.height, xs(3.75 * Gs, 3.75));
      Number.isFinite(cs * ns / us) && Number.isFinite(Es * us / ns) || (us = 2.5, ns = 3.75);
      const Ks = ns / us,
        bs = Math.max(1, Math.min(cs, ws / Ks));
      return {
        width: us,
        height: ns,
        layoutWidth: Math.max(cs, Es / Ks),
        layoutHeight: Math.max(Es, cs * Ks),
        pixelWidth: Math.round(bs),
        pixelHeight: Math.round(Math.max(1, Math.min(ws, bs * Ks)))
      }
    }

    function ks(ss, ws, Gs, Es, Zs, Us) {
      ss.setTransform(1, 0, 0, 1, 0, 0), ss.fillStyle = ns.L.defaultNameTagBackground, ss.fillRect(0, 0, ws, Gs), ss.scale(ws / Es.layoutWidth, Gs / Es.layoutHeight), ss.translate((Es.layoutWidth - cs) / 2, 0),
        function(ss, ws, Gs, cs) {
          var Es, Zs, Us, Ps;
          const {
            top: xs,
            around: qs,
            showPlayerText: ks,
            localPlayerDbId: ls
          } = Gs, {
            whiteUiText: Cs,
            grayUiText: ms,
            yellowUiText: gs
          } = ns.L;
          ss.textBaseline = "middle";
          const rs = function(ws, Gs, us, ns, cs, Es) {
              let Ks = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              ss.font = `bold ${ns}px 'Jetbrains Mono', monospace`, ss.fillStyle = cs, ss.textAlign = Ks;
              let bs = ws.replace(/[\r\n\t]/g, " ");
              if (ss.measureText(bs).width > Es) {
                for (; bs.length > 0 && ss.measureText(`${bs}\u2026`).width > Es;) bs = bs.slice(0, -1);
                bs += "\u2026"
              }
              ss.fillText(bs, Gs, us)
            },
            Ds = ws => {
              ss.fillStyle = Cs, ss.globalAlpha = .15, ss.fillRect(24, ws, 976, 2), ss.globalAlpha = 1
            },
            ys = null === ls ? null : (0, ns.xc)(ls),
            Fs = ss => null !== ys && ss.playerHash === ys,
            zs = Qs(xs.entries, us.m),
            Os = "ready" === xs.status && zs.length > 0,
            Is = null === qs ? [] : Qs(qs.entries, Ks),
            es = zs.some(Fs),
            Bs = null === qs ? null : function(ss) {
              const ws = ss;
              if (!ws || !Number.isFinite(ws.rank) || !Number.isFinite(ws.tied) || !Number.isFinite(ws.total)) return null;
              return ws
            }(qs.standing),
            Hs = Is.find(Fs),
            Ts = zs.find(Fs),
            hs = null === Bs || void 0 === Hs ? null : {
              value: Hs.value,
              rank: Bs.rank
            },
            Ss = Ms(zs, void 0 === Ts || Ts.value === (null === hs || void 0 === hs ? void 0 : hs.value) ? hs : null),
            ts = Ms(Is, hs),
            Rs = (ss, ws) => {
              const Gs = ss.findIndex(Fs);
              return Gs >= 0 ? ws[Gs] : null
            },
            Ws = null !== (Es = null !== (Zs = null === Bs || void 0 === Bs ? void 0 : Bs.rank) && void 0 !== Zs ? Zs : Rs(Is, ts)) && void 0 !== Es ? Es : Rs(zs, Ss);
          ss.font = "bold 34px 'Jetbrains Mono', monospace";
          const Vs = [...Os ? Ss : [], ...es ? [] : ts],
            Ls = Math.min(280, Math.max(0, ...Vs.map((ws => ss.measureText(bs.format(ws)).width)))),
            ps = Ls <= 80,
            vs = ps ? 80 : 32 + Ls,
            Ys = ps ? 148 : vs + 28,
            as = 660 - Ys;
          rs(`TOP ${us.m}  /  ALL TIME`, 24, 52, 28, ms, 976), rs(ks ? String(null !== (Us = ws.title) && void 0 !== Us ? Us : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, Cs, 976), rs("RANK", 32, 174, 28, ms, Ys - 40), rs("PLAYER", Ys, 174, 28, ms, as), rs(ks ? String(null !== (Ps = ws.scoreLabel) && void 0 !== Ps ? Ps : "Score").slice(0, 24) : "Score", 992, 174, 28, ms, 304, "right"), Ds(202);
          const fs = (cs - 232) / (us.m + os + Ks),
            Ns = 208 + us.m * fs,
            Xs = Ns + os * fs,
            As = (ws, Gs, us, ns) => {
              const cs = Fs(ws);
              ss.fillStyle = cs ? gs : Cs, ss.globalAlpha = cs ? .15 : ns ? .035 : 0, ss.fillRect(24, us - fs / 2 + 1, 976, fs - 2), ss.globalAlpha = 1;
              const Es = cs ? gs : Cs;
              rs(bs.format(Gs), vs, us, 34, Es, ps ? 80 : Ls, ps ? "center" : "right"), rs(ks ? String(ws.name).slice(0, 64) : "Player", Ys, us, 34, Es, as);
              const Ks = bs.format(ws.value);
              rs(ss.measureText(Ks).width > 304 ? ws.value.toExponential(6) : Ks, 992, us, 34, Es, 304, "right")
            };
          if (Os)
            for (const [us, ns] of zs.entries()) As(ns, Ss[us], 208 + (us + .5) * fs, us % 2 === 0);
          else {
            const ss = "error" === xs.status,
              ws = ss ? "Couldn't load leaderboard" : "ready" === xs.status ? "No scores yet" : "Loading leaderboard\u2026",
              Gs = ss ? "Trying again shortly" : "ready" === xs.status ? "Be the first on the board!" : "Fetching the top players",
              us = (208 + Ns) / 2;
            rs(ws, 512, us - 28, 40, ss ? ns.L.redUiText : Cs, 960, "center"), rs(Gs, 512, us + 27, 30, ms, 960, "center")
          }
          const ds = Ns + os * fs / 2;
          if (null === Ws) Ds(ds);
          else {
            const ws = null === Bs ? 0 : Bs.tied - 1,
              Gs = `YOUR RANK #${bs.format(Ws)}${null===Bs?"":` of ${bs.format(Bs.total)}`}`;
            ss.font = "bold 36px 'Jetbrains Mono', monospace";
            const us = Math.max(20, Math.min(36, Math.floor(34560 / ss.measureText(Gs).width)));
            rs(Gs, 512, ds - (ws > 0 ? 15 : 0), us, gs, 960, "center"), ws > 0 && rs(`Tied with ${bs.format(ws)} other${1===ws?"":"s"}`, 512, ds + 24, 24, ms, 960, "center")
          }
          if (null === qs) return;
          const is = Xs + Ks * fs / 2;
          if (es) rs(`You're in the top ${us.m}!`, 512, is, 40, gs, 960, "center");
          else if (0 === Is.length) rs("You're not on this board yet", 512, is, 34, ms, 960, "center");
          else
            for (const [us, ns] of Is.entries()) As(ns, ts[us], Xs + (us + .5) * fs, us % 2 === 0)
        }(ss, Zs, Us, Es.layoutHeight)
    }

    function Qs(ss, ws) {
      return Array.isArray(ss) ? ss.slice(0, ws).filter((ss => ss && Number.isFinite(ss.rank) && Number.isFinite(ss.value))) : []
    }

    function Ms(ss, ws) {
      const Gs = [];
      let us = !1;
      return ss.forEach(((ns, cs) => {
        if (null !== ws && ns.value === ws.value) return void Gs.push(ws.rank);
        const Es = cs > 0 && ns.value === ss[cs - 1].value;
        Es || (us = 0 === cs && 1 !== ns.rank), Gs.push(Es && !us ? Gs[cs - 1] : ns.rank)
      })), Gs
    }
  },
  39652: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ns,
      f: () => cs
    });
    const us = 32;

    function ns(ss) {
      return Array.from(ss).length
    }

    function cs(ss) {
      const ws = [""];
      let Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        ns = "";
      const cs = () => {
        ws.push(""), Gs = 0, ns = ""
      };
      for (const Es of ss.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(Es)) cs();
        else if (/^\s+$/.test(Es)) ns += Es;
      else if (Es.length > 0) {
        const ss = Array.from(Es);
        Gs > 0 && Gs + ns.length + ss.length > us && cs(), ws[ws.length - 1] += ns, Gs += ns.length, ns = "";
        for (const ns of ss) Gs >= us && cs(), ws[ws.length - 1] += ns, Gs++
      }
      return ws[ws.length - 1] += ns, ws
    }
  },
  39731: (ss, ws, Gs) => {
    Gs.d(ws, {
      A: () => Qs,
      C: () => Ms,
      F: () => Cs,
      c: () => ns,
      d: () => xs,
      f: () => Es,
      g: () => qs,
      h: () => ls,
      k: () => Ps,
      m: () => ms,
      p: () => cs,
      s: () => Zs,
      w: () => Us,
      y: () => ks
    });
    var us = Gs(2269);
    const ns = [{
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

    function cs(ss) {
      return (0, us.s)(ss.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function Es(ss, ws) {
      const {
        numLines: Gs,
        charsPerLine: us
      } = ns[ws];
      return gs(ss, Gs, us, !1)
    }
    const Ks = 7 / 8,
      bs = .25,
      os = 8;

    function Zs(ss, ws) {
      return {
        width: Math.min(ss, os) - 2 * bs,
        height: Math.min(ws, os) - 2 * bs
      }
    }

    function Us(ss, ws, Gs) {
      const us = Zs(ss, ws),
        {
          numLines: cs,
          charsPerLine: Es
        } = ns[Gs];
      return {
        numLines: Math.max(1, Math.floor(cs / Ks * us.height)),
        charsPerLine: Math.max(1, Math.floor(Es * us.width))
      }
    }

    function Ps(ss, ws, Gs, us) {
      const {
        numLines: ns,
        charsPerLine: cs
      } = Us(Gs, us, ws);
      return gs(ss, ns, cs, !1)
    }
    const xs = 32e3;

    function qs(ss) {
      return ss.slice(0, xs)
    }
    const ks = 512e3,
      Qs = 64,
      Ms = ks;

    function ls(ss, ws) {
      const Gs = Math.max(0, Ms - ws),
        us = Math.min(ks, Gs);
      return ss.slice(0, us)
    }
    const Cs = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      eE: {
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

    function ms(ss, ws) {
      const {
        numLines: Gs,
        charsPerLine: us
      } = Cs[ws];
      return gs(ss, Gs, us, !1)
    }

    function gs(ss, ws, Gs, us, ns) {
      (ns || us) && (ss = ss.slice(0, null !== ns && void 0 !== ns ? ns : ws * Gs));
      const cs = ss.split("\n");
      if (cs.length > ws && cs.splice(ws, cs.length - ws), !us)
        for (let Es = 0; Es < cs.length; Es++) {
          const ss = cs[Es];
          ss.length > Gs && (cs[Es] = ss.substring(0, Gs), cs.length < ws && cs.splice(Es + 1, 0, ss.substring(Gs)))
        }
      return cs.join("\n")
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);