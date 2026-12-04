export const id = 102;
export const ids = [102];
export const modules = {
  39051: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Xs
    });
    var fs = xs(439);

    function Bs(ss) {
      const ds = /(\d*\.?\d+)px/.exec(ss);
      return ds ? Number(ds[1]) : null
    }

    function Gs(ss) {
      return ss.split(/[\s,]+/).pop()
    }
    let Ys = !1;
    const Xs = {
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
      drawText: function(ss, ds, fs, Xs, rs, Es) {
        if (rs <= 0 || Es <= 0 || this.fontSize <= 0) return {
          height: 0
        };
        const {
          fontStyle: qs,
          fontVariant: Ns,
          fontWeight: Ks,
          fontSize: ws,
          font: Ls
        } = this, Vs = [qs, Ns, Ks, `${ws}px`, Ls].filter(Boolean).join(" "), Fs = [
          [Ks, `${ws}px`, Gs(Ls)].filter(Boolean).join(" "), `${ws}px sans-serif`
        ], is = ss.font, Os = function(ss, ds, xs) {
          for (const fs of ds) {
            ss.font = fs;
            const ds = Bs(ss.font),
              Ys = Gs(fs);
            if (null !== ds && Math.abs(ds - xs) <= .5 && ss.font.toLowerCase().includes(Ys.toLowerCase())) return fs
          }
          return null
        }(ss, [Vs, ...Fs], ws);
        Os !== Vs && function(ss, ds, fs) {
          Ys || (Ys = !0, Promise.resolve().then((() => xs(1538))).then((xs => {
            let {
              Zw: Bs
            } = xs;
            Bs(new Error("A canvas didn't take canvasTxt's font"), {
              font: ss,
              KE: ds,
              drawnWith: null !== fs && void 0 !== fs ? fs : "the kept font, scaled"
            })
          })).catch((() => {})))
        }(Vs, is, Os);
        const ps = Bs(ss.font);
        if (null === Os && null !== ps && ps > 0) {
          const xs = ws / ps;
          ss.save();
          try {
            return ss.scale(xs, xs), {
              height: this.drawLines(ss, ds, fs / xs, Xs / xs, rs / xs, Es / xs, ps).height * xs
            }
          } finally {
            ss.restore()
          }
        }
        return this.drawLines(ss, ds, fs, Xs, rs, Es, ws)
      },
      drawLines: function(ss, ds, xs, Bs, Gs, Ys, Xs) {
        const rs = xs + Gs,
          Es = Bs + Ys;
        let qs, Ns = Bs + Ys / 2 + Xs / 2;
        "right" === this.align ? (qs = rs, ss.textAlign = "right") : "left" === this.align ? (qs = xs, ss.textAlign = "left") : (qs = xs + Gs / 2, ss.textAlign = "center");
        for (const fs of ds) {
          ss.measureText(fs).width >= Gs && (ds = ds.replace(fs, ""))
        }
        ds = (0, fs.P)(ds);
        const Ks = [],
          ws = ds.split("\n"),
          Ls = this.justify ? ss.measureText("\u200a").width : 0;
        ws.forEach((ds => {
          let xs = ss.measureText(ds).width;
          if (xs <= Gs) Ks.push(ds);
          else {
            let fs = ds;
            const Bs = Gs;
            let Ys, Xs, rs;
            for (xs = ss.measureText(fs).width; xs > Bs;) {
              for (Ys = 0, Xs = 0, rs = ""; Xs < Bs;) Ys++, rs = fs.substr(0, Ys), Xs = ss.measureText(rs).width;
              Ys--, rs = rs.substr(0, Ys);
              const ds = Ys;
              if (" " !== fs.substr(Ys, 1)) {
                for (;
                  " " !== fs.substr(Ys, 1) && 0 !== Ys;) Ys--;
                0 === Ys && (Ys = ds), rs = fs.substr(0, Ys)
              }
              rs = this.justify ? this.justifyLine(ss, rs, Ls, "\u200a", Gs) : rs, fs = fs.substr(Ys), xs = ss.measureText(fs).width, Ks.push(rs)
            }
            xs > 0 && Ks.push(fs)
          }
        }));
        const Vs = this.lineHeight ? this.lineHeight : this.getTextHeight(ss, ds),
          Fs = Vs * (Ks.length - 1),
          is = Fs / 2;
        let Os = Bs;
        "top" === this.vAlign ? Ns = Bs + Xs : "bottom" === this.vAlign ? (Ns = Es - Fs, Os = Es) : (Os = Bs + Ys / 2, Ns -= is), Ks.forEach((ds => {
          ds = ds.trim(), ss.fillText(ds, qs, Ns), Ns += Vs
        })), this.debug && (ss.lineWidth = 3, ss.strokeStyle = "#00909e", ss.strokeRect(xs, Bs, Gs, Ys), ss.lineWidth = 2, ss.strokeStyle = "#f6d743", ss.beginPath(), ss.moveTo(qs, Bs), ss.lineTo(qs, Es), ss.stroke(), ss.strokeStyle = "#ff6363", ss.beginPath(), ss.moveTo(xs, Os), ss.lineTo(rs, Os), ss.stroke());
        return {
          height: Fs + Vs
        }
      },
      getTextHeight: function(ss, ds) {
        const xs = ss.textBaseline;
        ss.textBaseline = "bottom";
        const {
          actualBoundingBoxAscent: fs
        } = ss.measureText(ds);
        return ss.textBaseline = xs, fs
      },
      justifyLine: function(ss, ds, xs, fs, Bs) {
        const Gs = ds.trim(),
          Ys = ss.measureText(Gs).width,
          Xs = Gs.split(/\s+/).length - 1,
          rs = Math.floor((Bs - Ys) / xs);
        if (Xs <= 0 || rs <= 0) return Gs;
        const Es = Math.floor(rs / Xs);
        let qs = rs - Xs * Es,
          Ns = [];
        for (let Ks = 0; Ks < Es; Ks++) Ns.push(fs);
        Ns = Ns.join("");
        return Gs.replace(/\s+/g, (ss => {
          const ds = qs > 0 ? Ns + fs : Ns;
          return qs--, ss + ds
        }))
      }
    }
  },
  6498: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Vs,
      f: () => Ls,
      j: () => Ks,
      k: () => qs,
      m: () => Ns
    });
    var fs = xs(3409),
      Bs = xs(456);
    const Gs = 1024,
      Ys = 1536,
      Xs = 2 * fs.i + 1,
      rs = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      Es = 1.5;

    function qs(ss, ds, xs) {
      if ("string" !== typeof ss) return ds;
      try {
        const xs = JSON.parse(ss);
        return xs && "object" === typeof xs ? xs : ds
      } catch (fs) {
        return void 0 !== xs && console.error(`Couldn't parse ${xs}`, fs), ds
      }
    }

    function Ns(ss) {
      return qs(ss, null, "a leaderboard's rows")
    }

    function Ks(ss, ds) {
      var xs, fs;
      return null !== ds && void 0 !== ds ? ds : {
        status: null !== (xs = ss.status) && void 0 !== xs ? xs : "loading",
        entries: null !== (fs = ss.entries) && void 0 !== fs ? fs : []
      }
    }

    function ws(ss, ds) {
      return "number" === typeof ss && Number.isFinite(ss) && ss > 0 ? ss : ds
    }

    function Ls(ss, ds) {
      const xs = ws(ss.size, 1);
      let fs = ws(ss.width, ws(2.5 * xs, 2.5)),
        Bs = ws(ss.height, ws(3.75 * xs, 3.75));
      Number.isFinite(Gs * Bs / fs) && Number.isFinite(Ys * fs / Bs) || (fs = 2.5, Bs = 3.75);
      const Xs = Bs / fs,
        rs = Math.max(1, Math.min(Gs, ds / Xs));
      return {
        width: fs,
        height: Bs,
        layoutWidth: Math.max(Gs, Ys / Xs),
        layoutHeight: Math.max(Ys, Gs * Xs),
        pixelWidth: Math.round(rs),
        pixelHeight: Math.round(Math.max(1, Math.min(ds, rs * Xs)))
      }
    }

    function Vs(ss, ds, xs, Ys, qs, Ns) {
      ss.setTransform(1, 0, 0, 1, 0, 0), ss.fillStyle = Bs.M.defaultNameTagBackground, ss.fillRect(0, 0, ds, xs), ss.scale(ds / Ys.layoutWidth, xs / Ys.layoutHeight), ss.translate((Ys.layoutWidth - Gs) / 2, 0),
        function(ss, ds, xs, Gs) {
          var Ys, qs, Ns, Ks;
          const {
            top: ws,
            around: Ls,
            showPlayerText: Vs,
            localPlayerDbId: Os
          } = xs, {
            whiteUiText: ps,
            grayUiText: us,
            yellowUiText: gs
          } = Bs.M;
          ss.textBaseline = "middle";
          const es = function(ds, xs, fs, Bs, Gs, Ys) {
              let Xs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              ss.font = `bold ${Bs}px 'Jetbrains Mono', monospace`, ss.fillStyle = Gs, ss.textAlign = Xs;
              let rs = ds.replace(/[\r\n\t]/g, " ");
              if (ss.measureText(rs).width > Ys) {
                for (; rs.length > 0 && ss.measureText(`${rs}\u2026`).width > Ys;) rs = rs.slice(0, -1);
                rs += "\u2026"
              }
              ss.fillText(rs, xs, fs)
            },
            Rs = ds => {
              ss.fillStyle = ps, ss.globalAlpha = .15, ss.fillRect(24, ds, 976, 2), ss.globalAlpha = 1
            },
            Ss = null === Os ? null : (0, Bs.Wc)(Os),
            bs = ss => null !== Ss && ss.playerHash === Ss,
            Ws = Fs(ws.entries, fs.j),
            cs = "ready" === ws.status && Ws.length > 0,
            Hs = null === Ls ? [] : Fs(Ls.entries, Xs),
            vs = Ws.some(bs),
            Us = null === Ls ? null : function(ss) {
              const ds = ss;
              if (!ds || !Number.isFinite(ds.rank) || !Number.isFinite(ds.tied) || !Number.isFinite(ds.total)) return null;
              return ds
            }(Ls.standing),
            Ts = Hs.find(bs),
            ys = Ws.find(bs),
            Zs = null === Us || void 0 === Ts ? null : {
              value: Ts.value,
              rank: Us.rank
            },
            Cs = is(Ws, void 0 === ys || ys.value === (null === Zs || void 0 === Zs ? void 0 : Zs.value) ? Zs : null),
            As = is(Hs, Zs),
            zs = (ss, ds) => {
              const xs = ss.findIndex(bs);
              return xs >= 0 ? ds[xs] : null
            },
            as = null !== (Ys = null !== (qs = null === Us || void 0 === Us ? void 0 : Us.rank) && void 0 !== qs ? qs : zs(Hs, As)) && void 0 !== Ys ? Ys : zs(Ws, Cs);
          ss.font = "bold 34px 'Jetbrains Mono', monospace";
          const ls = [...cs ? Cs : [], ...vs ? [] : As],
            os = Math.min(280, Math.max(0, ...ls.map((ds => ss.measureText(rs.format(ds)).width)))),
            ms = os <= 80,
            Is = ms ? 80 : 32 + os,
            Qs = ms ? 148 : Is + 28,
            ks = 660 - Qs;
          es(`TOP ${fs.j}  /  ALL TIME`, 24, 52, 28, us, 976), es(Vs ? String(null !== (Ns = ds.title) && void 0 !== Ns ? Ns : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, ps, 976), es("RANK", 32, 174, 28, us, Qs - 40), es("PLAYER", Qs, 174, 28, us, ks), es(Vs ? String(null !== (Ks = ds.scoreLabel) && void 0 !== Ks ? Ks : "Score").slice(0, 24) : "Score", 992, 174, 28, us, 304, "right"), Rs(202);
          const Ps = (Gs - 232) / (fs.j + Es + Xs),
            ns = 208 + fs.j * Ps,
            Ms = ns + Es * Ps,
            ts = (ds, xs, fs, Bs) => {
              const Gs = bs(ds);
              ss.fillStyle = Gs ? gs : ps, ss.globalAlpha = Gs ? .15 : Bs ? .035 : 0, ss.fillRect(24, fs - Ps / 2 + 1, 976, Ps - 2), ss.globalAlpha = 1;
              const Ys = Gs ? gs : ps;
              es(rs.format(xs), Is, fs, 34, Ys, ms ? 80 : os, ms ? "center" : "right"), es(Vs ? String(ds.name).slice(0, 64) : "Player", Qs, fs, 34, Ys, ks);
              const Xs = rs.format(ds.value);
              es(ss.measureText(Xs).width > 304 ? ds.value.toExponential(6) : Xs, 992, fs, 34, Ys, 304, "right")
            };
          if (cs)
            for (const [fs, Bs] of Ws.entries()) ts(Bs, Cs[fs], 208 + (fs + .5) * Ps, fs % 2 === 0);
          else {
            const ss = "error" === ws.status,
              ds = ss ? "Couldn't load leaderboard" : "ready" === ws.status ? "No scores yet" : "Loading leaderboard\u2026",
              xs = ss ? "Trying again shortly" : "ready" === ws.status ? "Be the first on the board!" : "Fetching the top players",
              fs = (208 + ns) / 2;
            es(ds, 512, fs - 28, 40, ss ? Bs.M.redUiText : ps, 960, "center"), es(xs, 512, fs + 27, 30, us, 960, "center")
          }
          const hs = ns + Es * Ps / 2;
          if (null === as) Rs(hs);
          else {
            const ds = null === Us ? 0 : Us.tied - 1,
              xs = `YOUR RANK #${rs.format(as)}${null===Us?"":` of ${rs.format(Us.total)}`}`;
            ss.font = "bold 36px 'Jetbrains Mono', monospace";
            const fs = Math.max(20, Math.min(36, Math.floor(34560 / ss.measureText(xs).width)));
            es(xs, 512, hs - (ds > 0 ? 15 : 0), fs, gs, 960, "center"), ds > 0 && es(`Tied with ${rs.format(ds)} other${1===ds?"":"s"}`, 512, hs + 24, 24, us, 960, "center")
          }
          if (null === Ls) return;
          const Ds = Ms + Xs * Ps / 2;
          if (vs) es(`You're in the top ${fs.j}!`, 512, Ds, 40, gs, 960, "center");
          else if (0 === Hs.length) es("You're not on this board yet", 512, Ds, 34, us, 960, "center");
          else
            for (const [fs, Bs] of Hs.entries()) ts(Bs, As[fs], Ms + (fs + .5) * Ps, fs % 2 === 0)
        }(ss, qs, Ns, Ys.layoutHeight)
    }

    function Fs(ss, ds) {
      return Array.isArray(ss) ? ss.slice(0, ds).filter((ss => ss && Number.isFinite(ss.rank) && Number.isFinite(ss.value))) : []
    }

    function is(ss, ds) {
      const xs = [];
      let fs = !1;
      return ss.forEach(((Bs, Gs) => {
        if (null !== ds && Bs.value === ds.value) return void xs.push(ds.rank);
        const Ys = Gs > 0 && Bs.value === ss[Gs - 1].value;
        Ys || (fs = 0 === Gs && 1 !== Bs.rank), xs.push(Ys && !fs ? xs[Gs - 1] : Bs.rank)
      })), xs
    }
  },
  38963: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs,
      e: () => Gs
    });
    const fs = 32;

    function Bs(ss) {
      return Array.from(ss).length
    }

    function Gs(ss) {
      const ds = [""];
      let xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Bs = "";
      const Gs = () => {
        ds.push(""), xs = 0, Bs = ""
      };
      for (const Ys of ss.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(Ys)) Gs();
        else if (/^\s+$/.test(Ys)) Bs += Ys;
      else if (Ys.length > 0) {
        const ss = Array.from(Ys);
        xs > 0 && xs + Bs.length + ss.length > fs && Gs(), ds[ds.length - 1] += Bs, xs += Bs.length, Bs = "";
        for (const Bs of ss) xs >= fs && Gs(), ds[ds.length - 1] += Bs, xs++
      }
      return ds[ds.length - 1] += Bs, ds
    }
  },
  39055: (ss, ds, xs) => {
    xs.d(ds, {
      A: () => Vs,
      C: () => Fs,
      F: () => is,
      J: () => ps,
      c: () => Bs,
      d: () => ws,
      g: () => Ys,
      k: () => Ls,
      l: () => Os,
      o: () => Ks,
      r: () => us,
      u: () => Gs,
      w: () => qs,
      z: () => Ns
    });
    var fs = xs(2304);
    const Bs = [{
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

    function Gs(ss) {
      return (0, fs.w)(ss.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function Ys(ss, ds) {
      const {
        numLines: xs,
        charsPerLine: fs
      } = Bs[ds];
      return gs(ss, xs, fs, !1)
    }
    const Xs = 7 / 8,
      rs = .25,
      Es = 8;

    function qs(ss, ds) {
      return {
        width: Math.min(ss, Es) - 2 * rs,
        height: Math.min(ds, Es) - 2 * rs
      }
    }

    function Ns(ss, ds, xs) {
      const fs = qs(ss, ds),
        {
          numLines: Gs,
          charsPerLine: Ys
        } = Bs[xs];
      return {
        numLines: Math.max(1, Math.floor(Gs / Xs * fs.height)),
        charsPerLine: Math.max(1, Math.floor(Ys * fs.width))
      }
    }

    function Ks(ss, ds, xs, fs) {
      const {
        numLines: Bs,
        charsPerLine: Gs
      } = Ns(xs, fs, ds);
      return gs(ss, Bs, Gs, !1)
    }
    const ws = 32e3;

    function Ls(ss) {
      return ss.slice(0, ws)
    }
    const Vs = 512e3,
      Fs = 64,
      is = Vs;

    function Os(ss, ds) {
      const xs = Math.max(0, is - ds),
        fs = Math.min(Vs, xs);
      return ss.slice(0, fs)
    }
    const ps = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      WB: {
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

    function us(ss, ds) {
      const {
        numLines: xs,
        charsPerLine: fs
      } = ps[ds];
      return gs(ss, xs, fs, !1)
    }

    function gs(ss, ds, xs, fs, Bs) {
      (Bs || fs) && (ss = ss.slice(0, null !== Bs && void 0 !== Bs ? Bs : ds * xs));
      const Gs = ss.split("\n");
      if (Gs.length > ds && Gs.splice(ds, Gs.length - ds), !fs)
        for (let Ys = 0; Ys < Gs.length; Ys++) {
          const ss = Gs[Ys];
          ss.length > xs && (Gs[Ys] = ss.substring(0, xs), Gs.length < ds && Gs.splice(Ys + 1, 0, ss.substring(xs)))
        }
      return Gs.join("\n")
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);