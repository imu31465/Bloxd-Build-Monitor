export const id = 104;
export const ids = [104];
export const modules = {
  39276: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => rb
    });
    var Yb = Qb(424);

    function Vb(bb) {
      const Lb = /(\d*\.?\d+)px/.exec(bb);
      return Lb ? Number(Lb[1]) : null
    }

    function Hb(bb) {
      return bb.split(/[\s,]+/).pop()
    }
    let Sb = !1;
    const rb = {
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
      drawText: function(bb, Lb, Yb, rb, fb, mb) {
        if (fb <= 0 || mb <= 0 || this.fontSize <= 0) return {
          height: 0
        };
        const {
          fontStyle: Ab,
          fontVariant: Fb,
          fontWeight: wb,
          fontSize: Xb,
          font: Gb
        } = this, Tb = [Ab, Fb, wb, `${Xb}px`, Gb].filter(Boolean).join(" "), kb = [
          [wb, `${Xb}px`, Hb(Gb)].filter(Boolean).join(" "), `${Xb}px sans-serif`
        ], ib = bb.font, ab = function(bb, Lb, Qb) {
          for (const Yb of Lb) {
            bb.font = Yb;
            const Lb = Vb(bb.font),
              Sb = Hb(Yb);
            if (null !== Lb && Math.abs(Lb - Qb) <= .5 && bb.font.toLowerCase().includes(Sb.toLowerCase())) return Yb
          }
          return null
        }(bb, [Tb, ...kb], Xb);
        ab !== Tb && function(bb, Lb, Yb) {
          Sb || (Sb = !0, Promise.resolve().then((() => Qb(1594))).then((Qb => {
            let {
              sT: Vb
            } = Qb;
            Vb(new Error("A canvas didn't take canvasTxt's font"), {
              font: bb,
              SF: Lb,
              drawnWith: null !== Yb && void 0 !== Yb ? Yb : "the kept font, scaled"
            })
          })).catch((() => {})))
        }(Tb, ib, ab);
        const lb = Vb(bb.font);
        if (null === ab && null !== lb && lb > 0) {
          const Qb = Xb / lb;
          bb.save();
          try {
            return bb.scale(Qb, Qb), {
              height: this.drawLines(bb, Lb, Yb / Qb, rb / Qb, fb / Qb, mb / Qb, lb).height * Qb
            }
          } finally {
            bb.restore()
          }
        }
        return this.drawLines(bb, Lb, Yb, rb, fb, mb, Xb)
      },
      drawLines: function(bb, Lb, Qb, Vb, Hb, Sb, rb) {
        const fb = Qb + Hb,
          mb = Vb + Sb;
        let Ab, Fb = Vb + Sb / 2 + rb / 2;
        "right" === this.align ? (Ab = fb, bb.textAlign = "right") : "left" === this.align ? (Ab = Qb, bb.textAlign = "left") : (Ab = Qb + Hb / 2, bb.textAlign = "center");
        for (const Yb of Lb) {
          bb.measureText(Yb).width >= Hb && (Lb = Lb.replace(Yb, ""))
        }
        Lb = (0, Yb.O)(Lb);
        const wb = [],
          Xb = Lb.split("\n"),
          Gb = this.justify ? bb.measureText("\u200a").width : 0;
        Xb.forEach((Lb => {
          let Qb = bb.measureText(Lb).width;
          if (Qb <= Hb) wb.push(Lb);
          else {
            let Yb = Lb;
            const Vb = Hb;
            let Sb, rb, fb;
            for (Qb = bb.measureText(Yb).width; Qb > Vb;) {
              for (Sb = 0, rb = 0, fb = ""; rb < Vb;) Sb++, fb = Yb.substr(0, Sb), rb = bb.measureText(fb).width;
              Sb--, fb = fb.substr(0, Sb);
              const Lb = Sb;
              if (" " !== Yb.substr(Sb, 1)) {
                for (;
                  " " !== Yb.substr(Sb, 1) && 0 !== Sb;) Sb--;
                0 === Sb && (Sb = Lb), fb = Yb.substr(0, Sb)
              }
              fb = this.justify ? this.justifyLine(bb, fb, Gb, "\u200a", Hb) : fb, Yb = Yb.substr(Sb), Qb = bb.measureText(Yb).width, wb.push(fb)
            }
            Qb > 0 && wb.push(Yb)
          }
        }));
        const Tb = this.lineHeight ? this.lineHeight : this.getTextHeight(bb, Lb),
          kb = Tb * (wb.length - 1),
          ib = kb / 2;
        let ab = Vb;
        "top" === this.vAlign ? Fb = Vb + rb : "bottom" === this.vAlign ? (Fb = mb - kb, ab = mb) : (ab = Vb + Sb / 2, Fb -= ib), wb.forEach((Lb => {
          Lb = Lb.trim(), bb.fillText(Lb, Ab, Fb), Fb += Tb
        })), this.debug && (bb.lineWidth = 3, bb.strokeStyle = "#00909e", bb.strokeRect(Qb, Vb, Hb, Sb), bb.lineWidth = 2, bb.strokeStyle = "#f6d743", bb.beginPath(), bb.moveTo(Ab, Vb), bb.lineTo(Ab, mb), bb.stroke(), bb.strokeStyle = "#ff6363", bb.beginPath(), bb.moveTo(Qb, ab), bb.lineTo(fb, ab), bb.stroke());
        return {
          height: kb + Tb
        }
      },
      getTextHeight: function(bb, Lb) {
        const Qb = bb.textBaseline;
        bb.textBaseline = "bottom";
        const {
          actualBoundingBoxAscent: Yb
        } = bb.measureText(Lb);
        return bb.textBaseline = Qb, Yb
      },
      justifyLine: function(bb, Lb, Qb, Yb, Vb) {
        const Hb = Lb.trim(),
          Sb = bb.measureText(Hb).width,
          rb = Hb.split(/\s+/).length - 1,
          fb = Math.floor((Vb - Sb) / Qb);
        if (rb <= 0 || fb <= 0) return Hb;
        const mb = Math.floor(fb / rb);
        let Ab = fb - rb * mb,
          Fb = [];
        for (let wb = 0; wb < mb; wb++) Fb.push(Yb);
        Fb = Fb.join("");
        return Hb.replace(/\s+/g, (bb => {
          const Lb = Ab > 0 ? Fb + Yb : Fb;
          return Ab--, bb + Lb
        }))
      }
    }
  },
  6720: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Tb,
      e: () => Gb,
      i: () => wb,
      j: () => Ab,
      l: () => Fb
    });
    var Yb = Qb(3524),
      Vb = Qb(445);
    const Hb = 1024,
      Sb = 1536,
      rb = 2 * Yb.j + 1,
      fb = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      mb = 1.5;

    function Ab(bb, Lb, Qb) {
      if ("string" !== typeof bb) return Lb;
      try {
        const Qb = JSON.parse(bb);
        return Qb && "object" === typeof Qb ? Qb : Lb
      } catch (Yb) {
        return void 0 !== Qb && console.error(`Couldn't parse ${Qb}`, Yb), Lb
      }
    }

    function Fb(bb) {
      return Ab(bb, null, "a leaderboard's rows")
    }

    function wb(bb, Lb) {
      var Qb, Yb;
      return null !== Lb && void 0 !== Lb ? Lb : {
        status: null !== (Qb = bb.status) && void 0 !== Qb ? Qb : "loading",
        entries: null !== (Yb = bb.entries) && void 0 !== Yb ? Yb : []
      }
    }

    function Xb(bb, Lb) {
      return "number" === typeof bb && Number.isFinite(bb) && bb > 0 ? bb : Lb
    }

    function Gb(bb, Lb) {
      const Qb = Xb(bb.size, 1);
      let Yb = Xb(bb.width, Xb(2.5 * Qb, 2.5)),
        Vb = Xb(bb.height, Xb(3.75 * Qb, 3.75));
      Number.isFinite(Hb * Vb / Yb) && Number.isFinite(Sb * Yb / Vb) || (Yb = 2.5, Vb = 3.75);
      const rb = Vb / Yb,
        fb = Math.max(1, Math.min(Hb, Lb / rb));
      return {
        width: Yb,
        height: Vb,
        layoutWidth: Math.max(Hb, Sb / rb),
        layoutHeight: Math.max(Sb, Hb * rb),
        pixelWidth: Math.round(fb),
        pixelHeight: Math.round(Math.max(1, Math.min(Lb, fb * rb)))
      }
    }

    function Tb(bb, Lb, Qb, Sb, Ab, Fb) {
      bb.setTransform(1, 0, 0, 1, 0, 0), bb.fillStyle = Vb.G.defaultNameTagBackground, bb.fillRect(0, 0, Lb, Qb), bb.scale(Lb / Sb.layoutWidth, Qb / Sb.layoutHeight), bb.translate((Sb.layoutWidth - Hb) / 2, 0),
        function(bb, Lb, Qb, Hb) {
          var Sb, Ab, Fb, wb;
          const {
            top: Xb,
            around: Gb,
            showPlayerText: Tb,
            localPlayerDbId: ab
          } = Qb, {
            whiteUiText: lb,
            grayUiText: Nb,
            yellowUiText: sb
          } = Vb.G;
          bb.textBaseline = "middle";
          const xb = function(Lb, Qb, Yb, Vb, Hb, Sb) {
              let rb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              bb.font = `bold ${Vb}px 'Jetbrains Mono', monospace`, bb.fillStyle = Hb, bb.textAlign = rb;
              let fb = Lb.replace(/[\r\n\t]/g, " ");
              if (bb.measureText(fb).width > Sb) {
                for (; fb.length > 0 && bb.measureText(`${fb}\u2026`).width > Sb;) fb = fb.slice(0, -1);
                fb += "\u2026"
              }
              bb.fillText(fb, Qb, Yb)
            },
            zb = Lb => {
              bb.fillStyle = lb, bb.globalAlpha = .15, bb.fillRect(24, Lb, 976, 2), bb.globalAlpha = 1
            },
            Pb = null === ab ? null : (0, Vb.xc)(ab),
            gb = bb => null !== Pb && bb.playerHash === Pb,
            Jb = kb(Xb.entries, Yb.k),
            eb = "ready" === Xb.status && Jb.length > 0,
            Kb = null === Gb ? [] : kb(Gb.entries, rb),
            pb = Jb.some(gb),
            Mb = null === Gb ? null : function(bb) {
              const Lb = bb;
              if (!Lb || !Number.isFinite(Lb.rank) || !Number.isFinite(Lb.tied) || !Number.isFinite(Lb.total)) return null;
              return Lb
            }(Gb.standing),
            ob = Kb.find(gb),
            jb = Jb.find(gb),
            Ib = null === Mb || void 0 === ob ? null : {
              value: ob.value,
              rank: Mb.rank
            },
            Eb = ib(Jb, void 0 === jb || jb.value === (null === Ib || void 0 === Ib ? void 0 : Ib.value) ? Ib : null),
            Ob = ib(Kb, Ib),
            Bb = (bb, Lb) => {
              const Qb = bb.findIndex(gb);
              return Qb >= 0 ? Lb[Qb] : null
            },
            hb = null !== (Sb = null !== (Ab = null === Mb || void 0 === Mb ? void 0 : Mb.rank) && void 0 !== Ab ? Ab : Bb(Kb, Ob)) && void 0 !== Sb ? Sb : Bb(Jb, Eb);
          bb.font = "bold 34px 'Jetbrains Mono', monospace";
          const tb = [...eb ? Eb : [], ...pb ? [] : Ob],
            Cb = Math.min(280, Math.max(0, ...tb.map((Lb => bb.measureText(fb.format(Lb)).width)))),
            qb = Cb <= 80,
            ub = qb ? 80 : 32 + Cb,
            cb = qb ? 148 : ub + 28,
            yb = 660 - cb;
          xb(`TOP ${Yb.k}  /  ALL TIME`, 24, 52, 28, Nb, 976), xb(Tb ? String(null !== (Fb = Lb.title) && void 0 !== Fb ? Fb : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, lb, 976), xb("RANK", 32, 174, 28, Nb, cb - 40), xb("PLAYER", cb, 174, 28, Nb, yb), xb(Tb ? String(null !== (wb = Lb.scoreLabel) && void 0 !== wb ? wb : "Score").slice(0, 24) : "Score", 992, 174, 28, Nb, 304, "right"), zb(202);
          const Wb = (Hb - 232) / (Yb.k + mb + rb),
            Db = 208 + Yb.k * Wb,
            Ub = Db + mb * Wb,
            Zb = (Lb, Qb, Yb, Vb) => {
              const Hb = gb(Lb);
              bb.fillStyle = Hb ? sb : lb, bb.globalAlpha = Hb ? .15 : Vb ? .035 : 0, bb.fillRect(24, Yb - Wb / 2 + 1, 976, Wb - 2), bb.globalAlpha = 1;
              const Sb = Hb ? sb : lb;
              xb(fb.format(Qb), ub, Yb, 34, Sb, qb ? 80 : Cb, qb ? "center" : "right"), xb(Tb ? String(Lb.name).slice(0, 64) : "Player", cb, Yb, 34, Sb, yb);
              const rb = fb.format(Lb.value);
              xb(bb.measureText(rb).width > 304 ? Lb.value.toExponential(6) : rb, 992, Yb, 34, Sb, 304, "right")
            };
          if (eb)
            for (const [Yb, Vb] of Jb.entries()) Zb(Vb, Eb[Yb], 208 + (Yb + .5) * Wb, Yb % 2 === 0);
          else {
            const bb = "error" === Xb.status,
              Lb = bb ? "Couldn't load leaderboard" : "ready" === Xb.status ? "No scores yet" : "Loading leaderboard\u2026",
              Qb = bb ? "Trying again shortly" : "ready" === Xb.status ? "Be the first on the board!" : "Fetching the top players",
              Yb = (208 + Db) / 2;
            xb(Lb, 512, Yb - 28, 40, bb ? Vb.G.redUiText : lb, 960, "center"), xb(Qb, 512, Yb + 27, 30, Nb, 960, "center")
          }
          const nb = Db + mb * Wb / 2;
          if (null === hb) zb(nb);
          else {
            const Lb = null === Mb ? 0 : Mb.tied - 1,
              Qb = `YOUR RANK #${fb.format(hb)}${null===Mb?"":` of ${fb.format(Mb.total)}`}`;
            bb.font = "bold 36px 'Jetbrains Mono', monospace";
            const Yb = Math.max(20, Math.min(36, Math.floor(34560 / bb.measureText(Qb).width)));
            xb(Qb, 512, nb - (Lb > 0 ? 15 : 0), Yb, sb, 960, "center"), Lb > 0 && xb(`Tied with ${fb.format(Lb)} other${1===Lb?"":"s"}`, 512, nb + 24, 24, Nb, 960, "center")
          }
          if (null === Gb) return;
          const vb = Ub + rb * Wb / 2;
          if (pb) xb(`You're in the top ${Yb.k}!`, 512, vb, 40, sb, 960, "center");
          else if (0 === Kb.length) xb("You're not on this board yet", 512, vb, 34, Nb, 960, "center");
          else
            for (const [Yb, Vb] of Kb.entries()) Zb(Vb, Ob[Yb], Ub + (Yb + .5) * Wb, Yb % 2 === 0)
        }(bb, Ab, Fb, Sb.layoutHeight)
    }

    function kb(bb, Lb) {
      return Array.isArray(bb) ? bb.slice(0, Lb).filter((bb => bb && Number.isFinite(bb.rank) && Number.isFinite(bb.value))) : []
    }

    function ib(bb, Lb) {
      const Qb = [];
      let Yb = !1;
      return bb.forEach(((Vb, Hb) => {
        if (null !== Lb && Vb.value === Lb.value) return void Qb.push(Lb.rank);
        const Sb = Hb > 0 && Vb.value === bb[Hb - 1].value;
        Sb || (Yb = 0 === Hb && 1 !== Vb.rank), Qb.push(Sb && !Yb ? Qb[Hb - 1] : Vb.rank)
      })), Qb
    }
  },
  39202: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb,
      i: () => Hb
    });
    const Yb = 32;

    function Vb(bb) {
      return Array.from(bb).length
    }

    function Hb(bb) {
      const Lb = [""];
      let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Vb = "";
      const Hb = () => {
        Lb.push(""), Qb = 0, Vb = ""
      };
      for (const Sb of bb.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(Sb)) Hb();
        else if (/^\s+$/.test(Sb)) Vb += Sb;
      else if (Sb.length > 0) {
        const bb = Array.from(Sb);
        Qb > 0 && Qb + Vb.length + bb.length > Yb && Hb(), Lb[Lb.length - 1] += Vb, Qb += Vb.length, Vb = "";
        for (const Vb of bb) Qb >= Yb && Hb(), Lb[Lb.length - 1] += Vb, Qb++
      }
      return Lb[Lb.length - 1] += Vb, Lb
    }
  },
  39284: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      C: () => Tb,
      D: () => kb,
      E: () => ib,
      I: () => lb,
      e: () => Vb,
      i: () => Xb,
      j: () => Sb,
      m: () => Gb,
      n: () => ab,
      p: () => wb,
      s: () => Nb,
      w: () => Hb,
      x: () => Ab,
      y: () => Fb
    });
    var Yb = Qb(2364);
    const Vb = [{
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

    function Hb(bb) {
      return (0, Yb.s)(bb.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function Sb(bb, Lb) {
      const {
        numLines: Qb,
        charsPerLine: Yb
      } = Vb[Lb];
      return sb(bb, Qb, Yb, !1)
    }
    const rb = 7 / 8,
      fb = .25,
      mb = 8;

    function Ab(bb, Lb) {
      return {
        width: Math.min(bb, mb) - 2 * fb,
        height: Math.min(Lb, mb) - 2 * fb
      }
    }

    function Fb(bb, Lb, Qb) {
      const Yb = Ab(bb, Lb),
        {
          numLines: Hb,
          charsPerLine: Sb
        } = Vb[Qb];
      return {
        numLines: Math.max(1, Math.floor(Hb / rb * Yb.height)),
        charsPerLine: Math.max(1, Math.floor(Sb * Yb.width))
      }
    }

    function wb(bb, Lb, Qb, Yb) {
      const {
        numLines: Vb,
        charsPerLine: Hb
      } = Fb(Qb, Yb, Lb);
      return sb(bb, Vb, Hb, !1)
    }
    const Xb = 32e3;

    function Gb(bb) {
      return bb.slice(0, Xb)
    }
    const Tb = 512e3,
      kb = 64,
      ib = Tb;

    function ab(bb, Lb) {
      const Qb = Math.max(0, ib - Lb),
        Yb = Math.min(Tb, Qb);
      return bb.slice(0, Yb)
    }
    const lb = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      aA: {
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

    function Nb(bb, Lb) {
      const {
        numLines: Qb,
        charsPerLine: Yb
      } = lb[Lb];
      return sb(bb, Qb, Yb, !1)
    }

    function sb(bb, Lb, Qb, Yb, Vb) {
      (Vb || Yb) && (bb = bb.slice(0, null !== Vb && void 0 !== Vb ? Vb : Lb * Qb));
      const Hb = bb.split("\n");
      if (Hb.length > Lb && Hb.splice(Lb, Hb.length - Lb), !Yb)
        for (let Sb = 0; Sb < Hb.length; Sb++) {
          const bb = Hb[Sb];
          bb.length > Qb && (Hb[Sb] = bb.substring(0, Qb), Hb.length < Lb && Hb.splice(Sb + 1, 0, bb.substring(Qb)))
        }
      return Hb.join("\n")
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);