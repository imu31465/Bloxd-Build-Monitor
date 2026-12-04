export const id = 102;
export const ids = [102];
export const modules = {
  38832: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs
    });
    var Ps = qs(422);

    function as(ss) {
      const Ms = /(\d*\.?\d+)px/.exec(ss);
      return Ms ? Number(Ms[1]) : null
    }

    function Ys(ss) {
      return ss.split(/[\s,]+/).pop()
    }
    let bs = !1;
    const gs = {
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
      drawText: function(ss, Ms, Ps, gs, vs, Fs) {
        if (vs <= 0 || Fs <= 0 || this.fontSize <= 0) return {
          height: 0
        };
        const {
          fontStyle: zs,
          fontVariant: Xs,
          fontWeight: ds,
          fontSize: os,
          font: Bs
        } = this, Os = [zs, Xs, ds, `${os}px`, Bs].filter(Boolean).join(" "), is = [
          [ds, `${os}px`, Ys(Bs)].filter(Boolean).join(" "), `${os}px sans-serif`
        ], Ds = ss.font, ts = function(ss, Ms, qs) {
          for (const Ps of Ms) {
            ss.font = Ps;
            const Ms = as(ss.font),
              bs = Ys(Ps);
            if (null !== Ms && Math.abs(Ms - qs) <= .5 && ss.font.toLowerCase().includes(bs.toLowerCase())) return Ps
          }
          return null
        }(ss, [Os, ...is], os);
        ts !== Os && function(ss, Ms, Ps) {
          bs || (bs = !0, Promise.resolve().then((() => qs(1578))).then((qs => {
            let {
              xO: as
            } = qs;
            as(new Error("A canvas didn't take canvasTxt's font"), {
              font: ss,
              uz: Ms,
              drawnWith: null !== Ps && void 0 !== Ps ? Ps : "the kept font, scaled"
            })
          })).catch((() => {})))
        }(Os, Ds, ts);
        const Gs = as(ss.font);
        if (null === ts && null !== Gs && Gs > 0) {
          const qs = os / Gs;
          ss.save();
          try {
            return ss.scale(qs, qs), {
              height: this.drawLines(ss, Ms, Ps / qs, gs / qs, vs / qs, Fs / qs, Gs).height * qs
            }
          } finally {
            ss.restore()
          }
        }
        return this.drawLines(ss, Ms, Ps, gs, vs, Fs, os)
      },
      drawLines: function(ss, Ms, qs, as, Ys, bs, gs) {
        const vs = qs + Ys,
          Fs = as + bs;
        let zs, Xs = as + bs / 2 + gs / 2;
        "right" === this.align ? (zs = vs, ss.textAlign = "right") : "left" === this.align ? (zs = qs, ss.textAlign = "left") : (zs = qs + Ys / 2, ss.textAlign = "center");
        for (const Ps of Ms) {
          ss.measureText(Ps).width >= Ys && (Ms = Ms.replace(Ps, ""))
        }
        Ms = (0, Ps.U)(Ms);
        const ds = [],
          os = Ms.split("\n"),
          Bs = this.justify ? ss.measureText("\u200a").width : 0;
        os.forEach((Ms => {
          let qs = ss.measureText(Ms).width;
          if (qs <= Ys) ds.push(Ms);
          else {
            let Ps = Ms;
            const as = Ys;
            let bs, gs, vs;
            for (qs = ss.measureText(Ps).width; qs > as;) {
              for (bs = 0, gs = 0, vs = ""; gs < as;) bs++, vs = Ps.substr(0, bs), gs = ss.measureText(vs).width;
              bs--, vs = vs.substr(0, bs);
              const Ms = bs;
              if (" " !== Ps.substr(bs, 1)) {
                for (;
                  " " !== Ps.substr(bs, 1) && 0 !== bs;) bs--;
                0 === bs && (bs = Ms), vs = Ps.substr(0, bs)
              }
              vs = this.justify ? this.justifyLine(ss, vs, Bs, "\u200a", Ys) : vs, Ps = Ps.substr(bs), qs = ss.measureText(Ps).width, ds.push(vs)
            }
            qs > 0 && ds.push(Ps)
          }
        }));
        const Os = this.lineHeight ? this.lineHeight : this.getTextHeight(ss, Ms),
          is = Os * (ds.length - 1),
          Ds = is / 2;
        let ts = as;
        "top" === this.vAlign ? Xs = as + gs : "bottom" === this.vAlign ? (Xs = Fs - is, ts = Fs) : (ts = as + bs / 2, Xs -= Ds), ds.forEach((Ms => {
          Ms = Ms.trim(), ss.fillText(Ms, zs, Xs), Xs += Os
        })), this.debug && (ss.lineWidth = 3, ss.strokeStyle = "#00909e", ss.strokeRect(qs, as, Ys, bs), ss.lineWidth = 2, ss.strokeStyle = "#f6d743", ss.beginPath(), ss.moveTo(zs, as), ss.lineTo(zs, Fs), ss.stroke(), ss.strokeStyle = "#ff6363", ss.beginPath(), ss.moveTo(qs, ts), ss.lineTo(vs, ts), ss.stroke());
        return {
          height: is + Os
        }
      },
      getTextHeight: function(ss, Ms) {
        const qs = ss.textBaseline;
        ss.textBaseline = "bottom";
        const {
          actualBoundingBoxAscent: Ps
        } = ss.measureText(Ms);
        return ss.textBaseline = qs, Ps
      },
      justifyLine: function(ss, Ms, qs, Ps, as) {
        const Ys = Ms.trim(),
          bs = ss.measureText(Ys).width,
          gs = Ys.split(/\s+/).length - 1,
          vs = Math.floor((as - bs) / qs);
        if (gs <= 0 || vs <= 0) return Ys;
        const Fs = Math.floor(vs / gs);
        let zs = vs - gs * Fs,
          Xs = [];
        for (let ds = 0; ds < Fs; ds++) Xs.push(Ps);
        Xs = Xs.join("");
        return Ys.replace(/\s+/g, (ss => {
          const Ms = zs > 0 ? Xs + Ps : Xs;
          return zs--, ss + Ms
        }))
      }
    }
  },
  6412: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Os,
      f: () => Bs,
      j: () => ds,
      k: () => zs,
      l: () => Xs
    });
    var Ps = qs(3373),
      as = qs(450);
    const Ys = 1024,
      bs = 1536,
      gs = 2 * Ps.f + 1,
      vs = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      Fs = 1.5;

    function zs(ss, Ms, qs) {
      if ("string" !== typeof ss) return Ms;
      try {
        const qs = JSON.parse(ss);
        return qs && "object" === typeof qs ? qs : Ms
      } catch (Ps) {
        return void 0 !== qs && console.error(`Couldn't parse ${qs}`, Ps), Ms
      }
    }

    function Xs(ss) {
      return zs(ss, null, "a leaderboard's rows")
    }

    function ds(ss, Ms) {
      var qs, Ps;
      return null !== Ms && void 0 !== Ms ? Ms : {
        status: null !== (qs = ss.status) && void 0 !== qs ? qs : "loading",
        entries: null !== (Ps = ss.entries) && void 0 !== Ps ? Ps : []
      }
    }

    function os(ss, Ms) {
      return "number" === typeof ss && Number.isFinite(ss) && ss > 0 ? ss : Ms
    }

    function Bs(ss, Ms) {
      const qs = os(ss.size, 1);
      let Ps = os(ss.width, os(2.5 * qs, 2.5)),
        as = os(ss.height, os(3.75 * qs, 3.75));
      Number.isFinite(Ys * as / Ps) && Number.isFinite(bs * Ps / as) || (Ps = 2.5, as = 3.75);
      const gs = as / Ps,
        vs = Math.max(1, Math.min(Ys, Ms / gs));
      return {
        width: Ps,
        height: as,
        layoutWidth: Math.max(Ys, bs / gs),
        layoutHeight: Math.max(bs, Ys * gs),
        pixelWidth: Math.round(vs),
        pixelHeight: Math.round(Math.max(1, Math.min(Ms, vs * gs)))
      }
    }

    function Os(ss, Ms, qs, bs, zs, Xs) {
      ss.setTransform(1, 0, 0, 1, 0, 0), ss.fillStyle = as.G.defaultNameTagBackground, ss.fillRect(0, 0, Ms, qs), ss.scale(Ms / bs.layoutWidth, qs / bs.layoutHeight), ss.translate((bs.layoutWidth - Ys) / 2, 0),
        function(ss, Ms, qs, Ys) {
          var bs, zs, Xs, ds;
          const {
            top: os,
            around: Bs,
            showPlayerText: Os,
            localPlayerDbId: ts
          } = qs, {
            whiteUiText: Gs,
            grayUiText: Zs,
            yellowUiText: Us
          } = as.G;
          ss.textBaseline = "middle";
          const Qs = function(Ms, qs, Ps, as, Ys, bs) {
              let gs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              ss.font = `bold ${as}px 'Jetbrains Mono', monospace`, ss.fillStyle = Ys, ss.textAlign = gs;
              let vs = Ms.replace(/[\r\n\t]/g, " ");
              if (ss.measureText(vs).width > bs) {
                for (; vs.length > 0 && ss.measureText(`${vs}\u2026`).width > bs;) vs = vs.slice(0, -1);
                vs += "\u2026"
              }
              ss.fillText(vs, qs, Ps)
            },
            Ws = Ms => {
              ss.fillStyle = Gs, ss.globalAlpha = .15, ss.fillRect(24, Ms, 976, 2), ss.globalAlpha = 1
            },
            Es = null === ts ? null : (0, as.Mc)(ts),
            cs = ss => null !== Es && ss.playerHash === Es,
            Ss = is(os.entries, Ps.h),
            ps = "ready" === os.status && Ss.length > 0,
            Hs = null === Bs ? [] : is(Bs.entries, gs),
            Ks = Ss.some(cs),
            ns = null === Bs ? null : function(ss) {
              const Ms = ss;
              if (!Ms || !Number.isFinite(Ms.rank) || !Number.isFinite(Ms.tied) || !Number.isFinite(Ms.total)) return null;
              return Ms
            }(Bs.standing),
            Is = Hs.find(cs),
            ks = Ss.find(cs),
            xs = null === ns || void 0 === Is ? null : {
              value: Is.value,
              rank: ns.rank
            },
            Ls = Ds(Ss, void 0 === ks || ks.value === (null === xs || void 0 === xs ? void 0 : xs.value) ? xs : null),
            Ts = Ds(Hs, xs),
            ls = (ss, Ms) => {
              const qs = ss.findIndex(cs);
              return qs >= 0 ? Ms[qs] : null
            },
            As = null !== (bs = null !== (zs = null === ns || void 0 === ns ? void 0 : ns.rank) && void 0 !== zs ? zs : ls(Hs, Ts)) && void 0 !== bs ? bs : ls(Ss, Ls);
          ss.font = "bold 34px 'Jetbrains Mono', monospace";
          const fs = [...ps ? Ls : [], ...Ks ? [] : Ts],
            Rs = Math.min(280, Math.max(0, ...fs.map((Ms => ss.measureText(vs.format(Ms)).width)))),
            ys = Rs <= 80,
            Cs = ys ? 80 : 32 + Rs,
            es = ys ? 148 : Cs + 28,
            hs = 660 - es;
          Qs(`TOP ${Ps.h}  /  ALL TIME`, 24, 52, 28, Zs, 976), Qs(Os ? String(null !== (Xs = Ms.title) && void 0 !== Xs ? Xs : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, Gs, 976), Qs("RANK", 32, 174, 28, Zs, es - 40), Qs("PLAYER", es, 174, 28, Zs, hs), Qs(Os ? String(null !== (ds = Ms.scoreLabel) && void 0 !== ds ? ds : "Score").slice(0, 24) : "Score", 992, 174, 28, Zs, 304, "right"), Ws(202);
          const Ns = (Ys - 232) / (Ps.h + Fs + gs),
            us = 208 + Ps.h * Ns,
            Vs = us + Fs * Ns,
            ws = (Ms, qs, Ps, as) => {
              const Ys = cs(Ms);
              ss.fillStyle = Ys ? Us : Gs, ss.globalAlpha = Ys ? .15 : as ? .035 : 0, ss.fillRect(24, Ps - Ns / 2 + 1, 976, Ns - 2), ss.globalAlpha = 1;
              const bs = Ys ? Us : Gs;
              Qs(vs.format(qs), Cs, Ps, 34, bs, ys ? 80 : Rs, ys ? "center" : "right"), Qs(Os ? String(Ms.name).slice(0, 64) : "Player", es, Ps, 34, bs, hs);
              const gs = vs.format(Ms.value);
              Qs(ss.measureText(gs).width > 304 ? Ms.value.toExponential(6) : gs, 992, Ps, 34, bs, 304, "right")
            };
          if (ps)
            for (const [Ps, as] of Ss.entries()) ws(as, Ls[Ps], 208 + (Ps + .5) * Ns, Ps % 2 === 0);
          else {
            const ss = "error" === os.status,
              Ms = ss ? "Couldn't load leaderboard" : "ready" === os.status ? "No scores yet" : "Loading leaderboard\u2026",
              qs = ss ? "Trying again shortly" : "ready" === os.status ? "Be the first on the board!" : "Fetching the top players",
              Ps = (208 + us) / 2;
            Qs(Ms, 512, Ps - 28, 40, ss ? as.G.redUiText : Gs, 960, "center"), Qs(qs, 512, Ps + 27, 30, Zs, 960, "center")
          }
          const rs = us + Fs * Ns / 2;
          if (null === As) Ws(rs);
          else {
            const Ms = null === ns ? 0 : ns.tied - 1,
              qs = `YOUR RANK #${vs.format(As)}${null===ns?"":` of ${vs.format(ns.total)}`}`;
            ss.font = "bold 36px 'Jetbrains Mono', monospace";
            const Ps = Math.max(20, Math.min(36, Math.floor(34560 / ss.measureText(qs).width)));
            Qs(qs, 512, rs - (Ms > 0 ? 15 : 0), Ps, Us, 960, "center"), Ms > 0 && Qs(`Tied with ${vs.format(Ms)} other${1===Ms?"":"s"}`, 512, rs + 24, 24, Zs, 960, "center")
          }
          if (null === Bs) return;
          const ms = Vs + gs * Ns / 2;
          if (Ks) Qs(`You're in the top ${Ps.h}!`, 512, ms, 40, Us, 960, "center");
          else if (0 === Hs.length) Qs("You're not on this board yet", 512, ms, 34, Zs, 960, "center");
          else
            for (const [Ps, as] of Hs.entries()) ws(as, Ts[Ps], Vs + (Ps + .5) * Ns, Ps % 2 === 0)
        }(ss, zs, Xs, bs.layoutHeight)
    }

    function is(ss, Ms) {
      return Array.isArray(ss) ? ss.slice(0, Ms).filter((ss => ss && Number.isFinite(ss.rank) && Number.isFinite(ss.value))) : []
    }

    function Ds(ss, Ms) {
      const qs = [];
      let Ps = !1;
      return ss.forEach(((as, Ys) => {
        if (null !== Ms && as.value === Ms.value) return void qs.push(Ms.rank);
        const bs = Ys > 0 && as.value === ss[Ys - 1].value;
        bs || (Ps = 0 === Ys && 1 !== as.rank), qs.push(bs && !Ps ? qs[Ys - 1] : as.rank)
      })), qs
    }
  },
  38755: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as,
      h: () => Ys
    });
    const Ps = 32;

    function as(ss) {
      return Array.from(ss).length
    }

    function Ys(ss) {
      const Ms = [""];
      let qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        as = "";
      const Ys = () => {
        Ms.push(""), qs = 0, as = ""
      };
      for (const bs of ss.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(bs)) Ys();
        else if (/^\s+$/.test(bs)) as += bs;
      else if (bs.length > 0) {
        const ss = Array.from(bs);
        qs > 0 && qs + as.length + ss.length > Ps && Ys(), Ms[Ms.length - 1] += as, qs += as.length, as = "";
        for (const as of ss) qs >= Ps && Ys(), Ms[Ms.length - 1] += as, qs++
      }
      return Ms[Ms.length - 1] += as, Ms
    }
  },
  38838: (ss, Ms, qs) => {
    qs.d(Ms, {
      C: () => zs,
      G: () => Xs,
      H: () => Os,
      J: () => is,
      M: () => Ds,
      O: () => Gs,
      e: () => as,
      h: () => os,
      j: () => bs,
      l: () => Bs,
      p: () => ts,
      q: () => ds,
      u: () => Zs,
      y: () => Ys
    });
    var Ps = qs(2326);
    const as = [{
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

    function Ys(ss) {
      return (0, Ps.q)(ss.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function bs(ss, Ms) {
      const {
        numLines: qs,
        charsPerLine: Ps
      } = as[Ms];
      return Us(ss, qs, Ps, !1)
    }
    const gs = 7 / 8,
      vs = .25,
      Fs = 8;

    function zs(ss, Ms) {
      return {
        width: Math.min(ss, Fs) - 2 * vs,
        height: Math.min(Ms, Fs) - 2 * vs
      }
    }

    function Xs(ss, Ms, qs) {
      const Ps = zs(ss, Ms),
        {
          numLines: Ys,
          charsPerLine: bs
        } = as[qs];
      return {
        numLines: Math.max(1, Math.floor(Ys / gs * Ps.height)),
        charsPerLine: Math.max(1, Math.floor(bs * Ps.width))
      }
    }

    function ds(ss, Ms, qs, Ps) {
      const {
        numLines: as,
        charsPerLine: Ys
      } = Xs(qs, Ps, Ms);
      return Us(ss, as, Ys, !1)
    }
    const os = 32e3;

    function Bs(ss) {
      return ss.slice(0, os)
    }
    const Os = 512e3,
      is = 64,
      Ds = Os;

    function ts(ss, Ms) {
      const qs = Math.max(0, Ds - Ms),
        Ps = Math.min(Os, qs);
      return ss.slice(0, Ps)
    }
    const Gs = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      Mg: {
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

    function Zs(ss, Ms) {
      const {
        numLines: qs,
        charsPerLine: Ps
      } = Gs[Ms];
      return Us(ss, qs, Ps, !1)
    }

    function Us(ss, Ms, qs, Ps, as) {
      (as || Ps) && (ss = ss.slice(0, null !== as && void 0 !== as ? as : Ms * qs));
      const Ys = ss.split("\n");
      if (Ys.length > Ms && Ys.splice(Ms, Ys.length - Ms), !Ps)
        for (let bs = 0; bs < Ys.length; bs++) {
          const ss = Ys[bs];
          ss.length > qs && (Ys[bs] = ss.substring(0, qs), Ys.length < Ms && Ys.splice(bs + 1, 0, ss.substring(qs)))
        }
      return Ys.join("\n")
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);