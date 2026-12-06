export const id = 102;
export const ids = [102];
export const modules = {
  38992: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Os
    });
    var ks = ts(380);

    function os(ss) {
      const Cs = /(\d*\.?\d+)px/.exec(ss);
      return Cs ? Number(Cs[1]) : null
    }

    function Es(ss) {
      return ss.split(/[\s,]+/).pop()
    }
    let Ps = !1;
    const Os = {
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
      drawText: function(ss, Cs, ks, Os, zs, hs) {
        if (zs <= 0 || hs <= 0 || this.fontSize <= 0) return {
          height: 0
        };
        const {
          fontStyle: ps,
          fontVariant: xs,
          fontWeight: Ds,
          fontSize: qs,
          font: fs
        } = this, Hs = [ps, xs, Ds, `${qs}px`, fs].filter(Boolean).join(" "), Ts = [
          [Ds, `${qs}px`, Es(fs)].filter(Boolean).join(" "), `${qs}px sans-serif`
        ], Ms = ss.font, ws = function(ss, Cs, ts) {
          for (const ks of Cs) {
            ss.font = ks;
            const Cs = os(ss.font),
              Ps = Es(ks);
            if (null !== Cs && Math.abs(Cs - ts) <= .5 && ss.font.toLowerCase().includes(Ps.toLowerCase())) return ks
          }
          return null
        }(ss, [Hs, ...Ts], qs);
        ws !== Hs && function(ss, Cs, ks) {
          Ps || (Ps = !0, Promise.resolve().then((() => ts(1544))).then((ts => {
            let {
              mH: os
            } = ts;
            os(new Error("A canvas didn't take canvasTxt's font"), {
              font: ss,
              Gx: Cs,
              drawnWith: null !== ks && void 0 !== ks ? ks : "the kept font, scaled"
            })
          })).catch((() => {})))
        }(Hs, Ms, ws);
        const Xs = os(ss.font);
        if (null === ws && null !== Xs && Xs > 0) {
          const ts = qs / Xs;
          ss.save();
          try {
            return ss.scale(ts, ts), {
              height: this.drawLines(ss, Cs, ks / ts, Os / ts, zs / ts, hs / ts, Xs).height * ts
            }
          } finally {
            ss.restore()
          }
        }
        return this.drawLines(ss, Cs, ks, Os, zs, hs, qs)
      },
      drawLines: function(ss, Cs, ts, os, Es, Ps, Os) {
        const zs = ts + Es,
          hs = os + Ps;
        let ps, xs = os + Ps / 2 + Os / 2;
        "right" === this.align ? (ps = zs, ss.textAlign = "right") : "left" === this.align ? (ps = ts, ss.textAlign = "left") : (ps = ts + Es / 2, ss.textAlign = "center");
        for (const ks of Cs) {
          ss.measureText(ks).width >= Es && (Cs = Cs.replace(ks, ""))
        }
        Cs = (0, ks.M)(Cs);
        const Ds = [],
          qs = Cs.split("\n"),
          fs = this.justify ? ss.measureText("\u200a").width : 0;
        qs.forEach((Cs => {
          let ts = ss.measureText(Cs).width;
          if (ts <= Es) Ds.push(Cs);
          else {
            let ks = Cs;
            const os = Es;
            let Ps, Os, zs;
            for (ts = ss.measureText(ks).width; ts > os;) {
              for (Ps = 0, Os = 0, zs = ""; Os < os;) Ps++, zs = ks.substr(0, Ps), Os = ss.measureText(zs).width;
              Ps--, zs = zs.substr(0, Ps);
              const Cs = Ps;
              if (" " !== ks.substr(Ps, 1)) {
                for (;
                  " " !== ks.substr(Ps, 1) && 0 !== Ps;) Ps--;
                0 === Ps && (Ps = Cs), zs = ks.substr(0, Ps)
              }
              zs = this.justify ? this.justifyLine(ss, zs, fs, "\u200a", Es) : zs, ks = ks.substr(Ps), ts = ss.measureText(ks).width, Ds.push(zs)
            }
            ts > 0 && Ds.push(ks)
          }
        }));
        const Hs = this.lineHeight ? this.lineHeight : this.getTextHeight(ss, Cs),
          Ts = Hs * (Ds.length - 1),
          Ms = Ts / 2;
        let ws = os;
        "top" === this.vAlign ? xs = os + Os : "bottom" === this.vAlign ? (xs = hs - Ts, ws = hs) : (ws = os + Ps / 2, xs -= Ms), Ds.forEach((Cs => {
          Cs = Cs.trim(), ss.fillText(Cs, ps, xs), xs += Hs
        })), this.debug && (ss.lineWidth = 3, ss.strokeStyle = "#00909e", ss.strokeRect(ts, os, Es, Ps), ss.lineWidth = 2, ss.strokeStyle = "#f6d743", ss.beginPath(), ss.moveTo(ps, os), ss.lineTo(ps, hs), ss.stroke(), ss.strokeStyle = "#ff6363", ss.beginPath(), ss.moveTo(ts, ws), ss.lineTo(zs, ws), ss.stroke());
        return {
          height: Ts + Hs
        }
      },
      getTextHeight: function(ss, Cs) {
        const ts = ss.textBaseline;
        ss.textBaseline = "bottom";
        const {
          actualBoundingBoxAscent: ks
        } = ss.measureText(Cs);
        return ss.textBaseline = ts, ks
      },
      justifyLine: function(ss, Cs, ts, ks, os) {
        const Es = Cs.trim(),
          Ps = ss.measureText(Es).width,
          Os = Es.split(/\s+/).length - 1,
          zs = Math.floor((os - Ps) / ts);
        if (Os <= 0 || zs <= 0) return Es;
        const hs = Math.floor(zs / Os);
        let ps = zs - Os * hs,
          xs = [];
        for (let Ds = 0; Ds < hs; Ds++) xs.push(ks);
        xs = xs.join("");
        return Es.replace(/\s+/g, (ss => {
          const Cs = ps > 0 ? xs + ks : xs;
          return ps--, ss + Cs
        }))
      }
    }
  },
  6558: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Hs,
      e: () => fs,
      h: () => Ds,
      j: () => ps,
      n: () => xs
    });
    var ks = ts(3402),
      os = ts(404);
    const Es = 1024,
      Ps = 1536,
      Os = 2 * ks.j + 1,
      zs = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      hs = 1.5;

    function ps(ss, Cs, ts) {
      if ("string" !== typeof ss) return Cs;
      try {
        const ts = JSON.parse(ss);
        return ts && "object" === typeof ts ? ts : Cs
      } catch (ks) {
        return void 0 !== ts && console.error(`Couldn't parse ${ts}`, ks), Cs
      }
    }

    function xs(ss) {
      return ps(ss, null, "a leaderboard's rows")
    }

    function Ds(ss, Cs) {
      var ts, ks;
      return null !== Cs && void 0 !== Cs ? Cs : {
        status: null !== (ts = ss.status) && void 0 !== ts ? ts : "loading",
        entries: null !== (ks = ss.entries) && void 0 !== ks ? ks : []
      }
    }

    function qs(ss, Cs) {
      return "number" === typeof ss && Number.isFinite(ss) && ss > 0 ? ss : Cs
    }

    function fs(ss, Cs) {
      const ts = qs(ss.size, 1);
      let ks = qs(ss.width, qs(2.5 * ts, 2.5)),
        os = qs(ss.height, qs(3.75 * ts, 3.75));
      Number.isFinite(Es * os / ks) && Number.isFinite(Ps * ks / os) || (ks = 2.5, os = 3.75);
      const Os = os / ks,
        zs = Math.max(1, Math.min(Es, Cs / Os));
      return {
        width: ks,
        height: os,
        layoutWidth: Math.max(Es, Ps / Os),
        layoutHeight: Math.max(Ps, Es * Os),
        pixelWidth: Math.round(zs),
        pixelHeight: Math.round(Math.max(1, Math.min(Cs, zs * Os)))
      }
    }

    function Hs(ss, Cs, ts, Ps, ps, xs) {
      ss.setTransform(1, 0, 0, 1, 0, 0), ss.fillStyle = os.I.defaultNameTagBackground, ss.fillRect(0, 0, Cs, ts), ss.scale(Cs / Ps.layoutWidth, ts / Ps.layoutHeight), ss.translate((Ps.layoutWidth - Es) / 2, 0),
        function(ss, Cs, ts, Es) {
          var Ps, ps, xs, Ds;
          const {
            top: qs,
            around: fs,
            showPlayerText: Hs,
            localPlayerDbId: ws
          } = ts, {
            whiteUiText: Xs,
            grayUiText: As,
            yellowUiText: Ss
          } = os.I;
          ss.textBaseline = "middle";
          const us = function(Cs, ts, ks, os, Es, Ps) {
              let Os = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              ss.font = `bold ${os}px 'Jetbrains Mono', monospace`, ss.fillStyle = Es, ss.textAlign = Os;
              let zs = Cs.replace(/[\r\n\t]/g, " ");
              if (ss.measureText(zs).width > Ps) {
                for (; zs.length > 0 && ss.measureText(`${zs}\u2026`).width > Ps;) zs = zs.slice(0, -1);
                zs += "\u2026"
              }
              ss.fillText(zs, ts, ks)
            },
            ns = Cs => {
              ss.fillStyle = Xs, ss.globalAlpha = .15, ss.fillRect(24, Cs, 976, 2), ss.globalAlpha = 1
            },
            vs = null === ws ? null : (0, os.Qc)(ws),
            ls = ss => null !== vs && ss.playerHash === vs,
            Vs = Ts(qs.entries, ks.n),
            Gs = "ready" === qs.status && Vs.length > 0,
            as = null === fs ? [] : Ts(fs.entries, Os),
            Fs = Vs.some(ls),
            Bs = null === fs ? null : function(ss) {
              const Cs = ss;
              if (!Cs || !Number.isFinite(Cs.rank) || !Number.isFinite(Cs.tied) || !Number.isFinite(Cs.total)) return null;
              return Cs
            }(fs.standing),
            bs = as.find(ls),
            cs = Vs.find(ls),
            Ks = null === Bs || void 0 === bs ? null : {
              value: bs.value,
              rank: Bs.rank
            },
            Rs = Ms(Vs, void 0 === cs || cs.value === (null === Ks || void 0 === Ks ? void 0 : Ks.value) ? Ks : null),
            Ls = Ms(as, Ks),
            gs = (ss, Cs) => {
              const ts = ss.findIndex(ls);
              return ts >= 0 ? Cs[ts] : null
            },
            Us = null !== (Ps = null !== (ps = null === Bs || void 0 === Bs ? void 0 : Bs.rank) && void 0 !== ps ? ps : gs(as, Ls)) && void 0 !== Ps ? Ps : gs(Vs, Rs);
          ss.font = "bold 34px 'Jetbrains Mono', monospace";
          const ys = [...Gs ? Rs : [], ...Fs ? [] : Ls],
            Ws = Math.min(280, Math.max(0, ...ys.map((Cs => ss.measureText(zs.format(Cs)).width)))),
            is = Ws <= 80,
            rs = is ? 80 : 32 + Ws,
            Zs = is ? 148 : rs + 28,
            Qs = 660 - Zs;
          us(`TOP ${ks.n}  /  ALL TIME`, 24, 52, 28, As, 976), us(Hs ? String(null !== (xs = Cs.title) && void 0 !== xs ? xs : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, Xs, 976), us("RANK", 32, 174, 28, As, Zs - 40), us("PLAYER", Zs, 174, 28, As, Qs), us(Hs ? String(null !== (Ds = Cs.scoreLabel) && void 0 !== Ds ? Ds : "Score").slice(0, 24) : "Score", 992, 174, 28, As, 304, "right"), ns(202);
          const Is = (Es - 232) / (ks.n + hs + Os),
            Ys = 208 + ks.n * Is,
            ds = Ys + hs * Is,
            es = (Cs, ts, ks, os) => {
              const Es = ls(Cs);
              ss.fillStyle = Es ? Ss : Xs, ss.globalAlpha = Es ? .15 : os ? .035 : 0, ss.fillRect(24, ks - Is / 2 + 1, 976, Is - 2), ss.globalAlpha = 1;
              const Ps = Es ? Ss : Xs;
              us(zs.format(ts), rs, ks, 34, Ps, is ? 80 : Ws, is ? "center" : "right"), us(Hs ? String(Cs.name).slice(0, 64) : "Player", Zs, ks, 34, Ps, Qs);
              const Os = zs.format(Cs.value);
              us(ss.measureText(Os).width > 304 ? Cs.value.toExponential(6) : Os, 992, ks, 34, Ps, 304, "right")
            };
          if (Gs)
            for (const [ks, os] of Vs.entries()) es(os, Rs[ks], 208 + (ks + .5) * Is, ks % 2 === 0);
          else {
            const ss = "error" === qs.status,
              Cs = ss ? "Couldn't load leaderboard" : "ready" === qs.status ? "No scores yet" : "Loading leaderboard\u2026",
              ts = ss ? "Trying again shortly" : "ready" === qs.status ? "Be the first on the board!" : "Fetching the top players",
              ks = (208 + Ys) / 2;
            us(Cs, 512, ks - 28, 40, ss ? os.I.redUiText : Xs, 960, "center"), us(ts, 512, ks + 27, 30, As, 960, "center")
          }
          const Ns = Ys + hs * Is / 2;
          if (null === Us) ns(Ns);
          else {
            const Cs = null === Bs ? 0 : Bs.tied - 1,
              ts = `YOUR RANK #${zs.format(Us)}${null===Bs?"":` of ${zs.format(Bs.total)}`}`;
            ss.font = "bold 36px 'Jetbrains Mono', monospace";
            const ks = Math.max(20, Math.min(36, Math.floor(34560 / ss.measureText(ts).width)));
            us(ts, 512, Ns - (Cs > 0 ? 15 : 0), ks, Ss, 960, "center"), Cs > 0 && us(`Tied with ${zs.format(Cs)} other${1===Cs?"":"s"}`, 512, Ns + 24, 24, As, 960, "center")
          }
          if (null === fs) return;
          const ms = ds + Os * Is / 2;
          if (Fs) us(`You're in the top ${ks.n}!`, 512, ms, 40, Ss, 960, "center");
          else if (0 === as.length) us("You're not on this board yet", 512, ms, 34, As, 960, "center");
          else
            for (const [ks, os] of as.entries()) es(os, Ls[ks], ds + (ks + .5) * Is, ks % 2 === 0)
        }(ss, ps, xs, Ps.layoutHeight)
    }

    function Ts(ss, Cs) {
      return Array.isArray(ss) ? ss.slice(0, Cs).filter((ss => ss && Number.isFinite(ss.rank) && Number.isFinite(ss.value))) : []
    }

    function Ms(ss, Cs) {
      const ts = [];
      let ks = !1;
      return ss.forEach(((os, Es) => {
        if (null !== Cs && os.value === Cs.value) return void ts.push(Cs.rank);
        const Ps = Es > 0 && os.value === ss[Es - 1].value;
        Ps || (ks = 0 === Es && 1 !== os.rank), ts.push(Ps && !ks ? ts[Es - 1] : os.rank)
      })), ts
    }
  },
  38907: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => os,
      e: () => Es
    });
    const ks = 32;

    function os(ss) {
      return Array.from(ss).length
    }

    function Es(ss) {
      const Cs = [""];
      let ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        os = "";
      const Es = () => {
        Cs.push(""), ts = 0, os = ""
      };
      for (const Ps of ss.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(Ps)) Es();
        else if (/^\s+$/.test(Ps)) os += Ps;
      else if (Ps.length > 0) {
        const ss = Array.from(Ps);
        ts > 0 && ts + os.length + ss.length > ks && Es(), Cs[Cs.length - 1] += os, ts += os.length, os = "";
        for (const os of ss) ts >= ks && Es(), Cs[Cs.length - 1] += os, ts++
      }
      return Cs[Cs.length - 1] += os, Cs
    }
  },
  38996: (ss, Cs, ts) => {
    ts.d(Cs, {
      C: () => xs,
      D: () => Hs,
      H: () => Ts,
      J: () => Ms,
      N: () => Xs,
      e: () => os,
      f: () => qs,
      h: () => Ps,
      l: () => fs,
      n: () => ws,
      q: () => Ds,
      u: () => As,
      x: () => Es,
      z: () => ps
    });
    var ks = ts(2291);
    const os = [{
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

    function Es(ss) {
      return (0, ks.v)(ss.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function Ps(ss, Cs) {
      const {
        numLines: ts,
        charsPerLine: ks
      } = os[Cs];
      return Ss(ss, ts, ks, !1)
    }
    const Os = 7 / 8,
      zs = .25,
      hs = 8;

    function ps(ss, Cs) {
      return {
        width: Math.min(ss, hs) - 2 * zs,
        height: Math.min(Cs, hs) - 2 * zs
      }
    }

    function xs(ss, Cs, ts) {
      const ks = ps(ss, Cs),
        {
          numLines: Es,
          charsPerLine: Ps
        } = os[ts];
      return {
        numLines: Math.max(1, Math.floor(Es / Os * ks.height)),
        charsPerLine: Math.max(1, Math.floor(Ps * ks.width))
      }
    }

    function Ds(ss, Cs, ts, ks) {
      const {
        numLines: os,
        charsPerLine: Es
      } = xs(ts, ks, Cs);
      return Ss(ss, os, Es, !1)
    }
    const qs = 32e3;

    function fs(ss) {
      return ss.slice(0, qs)
    }
    const Hs = 512e3,
      Ts = 64,
      Ms = Hs;

    function ws(ss, Cs) {
      const ts = Math.max(0, Ms - Cs),
        ks = Math.min(Hs, ts);
      return ss.slice(0, ks)
    }
    const Xs = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      vO: {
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

    function As(ss, Cs) {
      const {
        numLines: ts,
        charsPerLine: ks
      } = Xs[Cs];
      return Ss(ss, ts, ks, !1)
    }

    function Ss(ss, Cs, ts, ks, os) {
      (os || ks) && (ss = ss.slice(0, null !== os && void 0 !== os ? os : Cs * ts));
      const Es = ss.split("\n");
      if (Es.length > Cs && Es.splice(Cs, Es.length - Cs), !ks)
        for (let Ps = 0; Ps < Es.length; Ps++) {
          const ss = Es[Ps];
          ss.length > ts && (Es[Ps] = ss.substring(0, ts), Es.length < Cs && Es.splice(Ps + 1, 0, ss.substring(ts)))
        }
      return Es.join("\n")
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);