export const id = 107;
export const ids = [107];
export const modules = {
  6877: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => dr,
      f: () => Rr,
      g: () => Sr,
      j: () => Zr,
      k: () => Er,
      n: () => Br
    });
    var mr = or(1587),
      xr = or(6886);
    const Vr = "skyblock_hub";

    function Zr() {
      var rr;
      const Wr = (0, mr.c)();
      return Wr.gameNameWithVariation !== Vr || null === Wr.websocketUrl ? null : `${Wr.websocketUrl} ${null!==(rr=Wr.lobbyName)&&void 0!==rr?rr:""}`
    }
    const dr = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      Rr = "other",
      gr = new Map;
    let Xr = null,
      nr = new Map;

    function Sr() {
      gr.clear(), Xr = null
    }

    function Er(rr, Wr, or, mr) {
      var Vr, Sr;
      const Er = Zr();
      if (null === Er) return;
      Er !== Xr && (gr.clear(), Xr = Er);
      const Br = (0, xr.k)(rr, {}),
        Nr = "string" === typeof Br.opts ? Br.opts : null,
        Ur = "string" === typeof Br.top ? Br.top : null,
        zr = JSON.stringify(null !== (Vr = Br.around) && void 0 !== Vr ? Vr : null),
        Dr = function(rr) {
          var Wr;
          const or = null === (Wr = (0, xr.k)(rr, null)) || void 0 === Wr ? void 0 : Wr.leaderboard;
          return "string" === typeof or ? or : ""
        }(Nr),
        pr = null !== (Sr = dr.get(Dr)) && void 0 !== Sr ? Sr : Rr;
      let Kr = nr.get(pr);
      void 0 === Kr && (Kr = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, nr.set(pr, Kr)), Kr.rasters++, Kr.pixels += Wr * or, Kr.ms += mr;
      const Lr = gr.get(Dr);
      void 0 === Lr ? Kr.first++ : Lr.text === rr ? Kr.same++ : Lr.top !== Ur ? Kr.top++ : Lr.around !== zr ? Kr.around++ : Kr.opts++, gr.set(Dr, {
        text: rr,
        top: Ur,
        around: zr
      })
    }

    function Br() {
      const rr = nr;
      return nr = new Map, rr
    }
  },
  6886: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Nr,
      g: () => Br,
      h: () => Sr,
      k: () => Xr,
      m: () => nr
    });
    var mr = or(3673),
      xr = or(423);
    const Vr = 1024,
      Zr = 1536,
      dr = 2 * mr.k + 1,
      Rr = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      gr = 1.5;

    function Xr(rr, Wr, or) {
      if ("string" !== typeof rr) return Wr;
      try {
        const or = JSON.parse(rr);
        return or && "object" === typeof or ? or : Wr
      } catch (mr) {
        return void 0 !== or && console.error(`Couldn't parse ${or}`, mr), Wr
      }
    }

    function nr(rr) {
      return Xr(rr, null, "a leaderboard's rows")
    }

    function Sr(rr, Wr) {
      var or, mr;
      return null !== Wr && void 0 !== Wr ? Wr : {
        status: null !== (or = rr.status) && void 0 !== or ? or : "loading",
        entries: null !== (mr = rr.entries) && void 0 !== mr ? mr : []
      }
    }

    function Er(rr, Wr) {
      return "number" === typeof rr && Number.isFinite(rr) && rr > 0 ? rr : Wr
    }

    function Br(rr, Wr) {
      const or = Er(rr.size, 1);
      let mr = Er(rr.width, Er(2.5 * or, 2.5)),
        xr = Er(rr.height, Er(3.75 * or, 3.75));
      Number.isFinite(Vr * xr / mr) && Number.isFinite(Zr * mr / xr) || (mr = 2.5, xr = 3.75);
      const dr = xr / mr,
        Rr = Math.max(1, Math.min(Vr, Wr / dr));
      return {
        width: mr,
        height: xr,
        layoutWidth: Math.max(Vr, Zr / dr),
        layoutHeight: Math.max(Zr, Vr * dr),
        pixelWidth: Math.round(Rr),
        pixelHeight: Math.round(Math.max(1, Math.min(Wr, Rr * dr)))
      }
    }

    function Nr(rr, Wr, or, Zr, Xr, nr) {
      rr.setTransform(1, 0, 0, 1, 0, 0), rr.fillStyle = xr.E.defaultNameTagBackground, rr.fillRect(0, 0, Wr, or), rr.scale(Wr / Zr.layoutWidth, or / Zr.layoutHeight), rr.translate((Zr.layoutWidth - Vr) / 2, 0),
        function(rr, Wr, or, Vr) {
          var Zr, Xr, nr, Sr;
          const {
            top: Er,
            around: Br,
            showPlayerText: Nr,
            localPlayerDbId: Dr
          } = or, {
            whiteUiText: pr,
            grayUiText: Kr,
            yellowUiText: Lr
          } = xr.E;
          rr.textBaseline = "middle";
          const lr = function(Wr, or, mr, xr, Vr, Zr) {
              let dr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              rr.font = `bold ${xr}px 'Jetbrains Mono', monospace`, rr.fillStyle = Vr, rr.textAlign = dr;
              let Rr = Wr.replace(/[\r\n\t]/g, " ");
              if (rr.measureText(Rr).width > Zr) {
                for (; Rr.length > 0 && rr.measureText(`${Rr}\u2026`).width > Zr;) Rr = Rr.slice(0, -1);
                Rr += "\u2026"
              }
              rr.fillText(Rr, or, mr)
            },
            Qr = Wr => {
              rr.fillStyle = pr, rr.globalAlpha = .15, rr.fillRect(24, Wr, 976, 2), rr.globalAlpha = 1
            },
            Fr = null === Dr ? null : (0, xr.wc)(Dr),
            ar = rr => null !== Fr && rr.playerHash === Fr,
            Cr = Ur(Er.entries, mr.n),
            Ar = "ready" === Er.status && Cr.length > 0,
            fr = null === Br ? [] : Ur(Br.entries, dr),
            wr = Cr.some(ar),
            Or = null === Br ? null : function(rr) {
              const Wr = rr;
              if (!Wr || !Number.isFinite(Wr.rank) || !Number.isFinite(Wr.tied) || !Number.isFinite(Wr.total)) return null;
              return Wr
            }(Br.standing),
            kr = fr.find(ar),
            hr = Cr.find(ar),
            cr = null === Or || void 0 === kr ? null : {
              value: kr.value,
              rank: Or.rank
            },
            br = zr(Cr, void 0 === hr || hr.value === (null === cr || void 0 === cr ? void 0 : cr.value) ? cr : null),
            Gr = zr(fr, cr),
            tr = (rr, Wr) => {
              const or = rr.findIndex(ar);
              return or >= 0 ? Wr[or] : null
            },
            er = null !== (Zr = null !== (Xr = null === Or || void 0 === Or ? void 0 : Or.rank) && void 0 !== Xr ? Xr : tr(fr, Gr)) && void 0 !== Zr ? Zr : tr(Cr, br);
          rr.font = "bold 34px 'Jetbrains Mono', monospace";
          const Ir = [...Ar ? br : [], ...wr ? [] : Gr],
            vr = Math.min(280, Math.max(0, ...Ir.map((Wr => rr.measureText(Rr.format(Wr)).width)))),
            Mr = vr <= 80,
            Jr = Mr ? 80 : 32 + vr,
            qr = Mr ? 148 : Jr + 28,
            Hr = 660 - qr;
          lr(`TOP ${mr.n}  /  ALL TIME`, 24, 52, 28, Kr, 976), lr(Nr ? String(null !== (nr = Wr.title) && void 0 !== nr ? nr : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, pr, 976), lr("RANK", 32, 174, 28, Kr, qr - 40), lr("PLAYER", qr, 174, 28, Kr, Hr), lr(Nr ? String(null !== (Sr = Wr.scoreLabel) && void 0 !== Sr ? Sr : "Score").slice(0, 24) : "Score", 992, 174, 28, Kr, 304, "right"), Qr(202);
          const ur = (Vr - 232) / (mr.n + gr + dr),
            Tr = 208 + mr.n * ur,
            Yr = Tr + gr * ur,
            sr = (Wr, or, mr, xr) => {
              const Vr = ar(Wr);
              rr.fillStyle = Vr ? Lr : pr, rr.globalAlpha = Vr ? .15 : xr ? .035 : 0, rr.fillRect(24, mr - ur / 2 + 1, 976, ur - 2), rr.globalAlpha = 1;
              const Zr = Vr ? Lr : pr;
              lr(Rr.format(or), Jr, mr, 34, Zr, Mr ? 80 : vr, Mr ? "center" : "right"), lr(Nr ? String(Wr.name).slice(0, 64) : "Player", qr, mr, 34, Zr, Hr);
              const dr = Rr.format(Wr.value);
              lr(rr.measureText(dr).width > 304 ? Wr.value.toExponential(6) : dr, 992, mr, 34, Zr, 304, "right")
            };
          if (Ar)
            for (const [mr, xr] of Cr.entries()) sr(xr, br[mr], 208 + (mr + .5) * ur, mr % 2 === 0);
          else {
            const rr = "error" === Er.status,
              Wr = rr ? "Couldn't load leaderboard" : "ready" === Er.status ? "No scores yet" : "Loading leaderboard\u2026",
              or = rr ? "Trying again shortly" : "ready" === Er.status ? "Be the first on the board!" : "Fetching the top players",
              mr = (208 + Tr) / 2;
            lr(Wr, 512, mr - 28, 40, rr ? xr.E.redUiText : pr, 960, "center"), lr(or, 512, mr + 27, 30, Kr, 960, "center")
          }
          const yr = Tr + gr * ur / 2;
          if (null === er) Qr(yr);
          else {
            const Wr = null === Or ? 0 : Or.tied - 1,
              or = `YOUR RANK #${Rr.format(er)}${null===Or?"":` of ${Rr.format(Or.total)}`}`;
            rr.font = "bold 36px 'Jetbrains Mono', monospace";
            const mr = Math.max(20, Math.min(36, Math.floor(34560 / rr.measureText(or).width)));
            lr(or, 512, yr - (Wr > 0 ? 15 : 0), mr, Lr, 960, "center"), Wr > 0 && lr(`Tied with ${Rr.format(Wr)} other${1===Wr?"":"s"}`, 512, yr + 24, 24, Kr, 960, "center")
          }
          if (null === Br) return;
          const ir = Yr + dr * ur / 2;
          if (wr) lr(`You're in the top ${mr.n}!`, 512, ir, 40, Lr, 960, "center");
          else if (0 === fr.length) lr("You're not on this board yet", 512, ir, 34, Kr, 960, "center");
          else
            for (const [mr, xr] of fr.entries()) sr(xr, Gr[mr], Yr + (mr + .5) * ur, mr % 2 === 0)
        }(rr, Xr, nr, Zr.layoutHeight)
    }

    function Ur(rr, Wr) {
      return Array.isArray(rr) ? rr.slice(0, Wr).filter((rr => rr && Number.isFinite(rr.rank) && Number.isFinite(rr.value))) : []
    }

    function zr(rr, Wr) {
      const or = [];
      let mr = !1;
      return rr.forEach(((xr, Vr) => {
        if (null !== Wr && xr.value === Wr.value) return void or.push(Wr.rank);
        const Zr = Vr > 0 && xr.value === rr[Vr - 1].value;
        Zr || (mr = 0 === Vr && 1 !== xr.rank), or.push(Zr && !mr ? or[Vr - 1] : xr.rank)
      })), or
    }
  },
  39603: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr
    });
    const mr = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  39607: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => yr,
      d: () => er,
      h: () => Mr
    });
    var mr = or(39673),
      xr = or(6877),
      Vr = or(2763),
      Zr = or(39610);
    const dr = 32;

    function Rr(rr) {
      return Array.from(rr).length
    }

    function gr(rr) {
      const Wr = [""];
      let or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        mr = "";
      const xr = () => {
        Wr.push(""), or = 0, mr = ""
      };
      for (const Vr of rr.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(Vr)) xr();
        else if (/^\s+$/.test(Vr)) mr += Vr;
      else if (Vr.length > 0) {
        const rr = Array.from(Vr);
        or > 0 && or + mr.length + rr.length > dr && xr(), Wr[Wr.length - 1] += mr, or += mr.length, mr = "";
        for (const mr of rr) or >= dr && xr(), Wr[Wr.length - 1] += mr, or++
      }
      return Wr[Wr.length - 1] += mr, Wr
    }
    var Xr = or(39612);

    function nr(rr, Wr, or) {
      const mr = "object" === typeof rr && null !== rr ? rr : {},
        xr = function(rr, Wr, or) {
          if (!Array.isArray(rr) || 0 === rr.length) return [];
          const mr = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const Vr of (0, Xr.e)(rr, Xr.b.DEFAULT_FONT_SIZE, or)) {
            if ("text" !== Vr.kind) {
              mr[mr.length - 1].items.push({
                content: Vr,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === Vr.text.length) continue;
            const rr = mr[mr.length - 1].items.reduce(((rr, Wr) => rr + ("text" === Wr.content.kind ? Rr(Wr.content.text) : Wr.chars)), 0);
            gr(Vr.text, rr).forEach(((rr, Wr) => {
              Wr > 0 && mr.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), rr.length > 0 && mr[mr.length - 1].items.push({
                content: {
                  ...Vr,
                  text: rr
                },
                chars: rr.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let xr = Xr.b.VERTICAL_PADDING / 2;
          for (const Vr of mr) {
            if (0 === Vr.items.length) continue;
            const {
              width: rr,
              height: mr,
              sizes: Zr
            } = (0, Xr.d)(Vr.items.map((rr => rr.content)), Wr, or);
            Vr.items.forEach(((rr, Wr) => {
              rr.size = Zr[Wr]
            })), Vr.width = rr, Vr.height = mr, Vr.y = xr, xr += mr + Xr.b.LINE_SPACING
          }
          return mr
        }(mr.content, Wr, or);
      let Vr = 0,
        Zr = Xr.b.VERTICAL_PADDING,
        dr = 0;
      for (const Rr of xr) {
        Vr = Math.max(Vr, Rr.width + 2 * Xr.b.HORIZONTAL_PADDING), Zr += Rr.height + Xr.b.LINE_SPACING;
        for (const rr of Rr.items) dr += rr.chars
      }
      const nr = "string" === typeof mr.backgroundColor ? mr.backgroundColor : "#22283b";
      return {
        width: Vr,
        height: Zr,
        chars: dr,
        draw: (rr, Wr) => {
          const mr = [];
          if (rr.fillStyle = nr, rr.fillRect(0, 0, Vr, Zr), null === Wr)
            for (const Vr of xr) Vr.items.length > 0 && (0, Xr.m)(Vr.items.map((rr => rr.content)), 0, Vr.y, Vr.height, rr, or, mr);
          else {
            let Vr = 0;
            for (const Zr of xr)
              for (const xr of Zr.items) {
                if (Vr >= Wr) break;
                const dr = "text" === xr.content.kind ? {
                  ...xr.content,
                  text: xr.content.text.substring(0, Wr - Vr)
                } : xr.content;
                (0, Xr.i)(dr, xr.size.x, Zr.y, Zr.height, rr, or, mr, xr.size.width), Vr += xr.chars
              }
          }(0, Xr.h)(mr, rr)
        }
      }
    }
    var Sr = or(39619),
      Er = or(400);

    function Br(rr) {
      const Wr = /(\d*\.?\d+)px/.exec(rr);
      return Wr ? Number(Wr[1]) : null
    }

    function Nr(rr) {
      return rr.split(/[\s,]+/).pop()
    }
    let Ur = !1;
    const zr = {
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
        drawText: function(rr, Wr, mr, xr, Vr, Zr) {
          if (Vr <= 0 || Zr <= 0 || this.fontSize <= 0) return {
            height: 0
          };
          const {
            fontStyle: dr,
            fontVariant: Rr,
            fontWeight: gr,
            fontSize: Xr,
            font: nr
          } = this, Sr = [dr, Rr, gr, `${Xr}px`, nr].filter(Boolean).join(" "), Er = [
            [gr, `${Xr}px`, Nr(nr)].filter(Boolean).join(" "), `${Xr}px sans-serif`
          ], zr = rr.font, Dr = function(rr, Wr, or) {
            for (const mr of Wr) {
              rr.font = mr;
              const Wr = Br(rr.font),
                xr = Nr(mr);
              if (null !== Wr && Math.abs(Wr - or) <= .5 && rr.font.toLowerCase().includes(xr.toLowerCase())) return mr
            }
            return null
          }(rr, [Sr, ...Er], Xr);
          Dr !== Sr && function(rr, Wr, mr) {
            Ur || (Ur = !0, Promise.resolve().then((() => or(1452))).then((or => {
              let {
                WK: xr
              } = or;
              xr(new Error("A canvas didn't take canvasTxt's font"), {
                font: rr,
                pn: Wr,
                drawnWith: null !== mr && void 0 !== mr ? mr : "the kept font, scaled"
              })
            })).catch((() => {})))
          }(Sr, zr, Dr);
          const pr = Br(rr.font);
          if (null === Dr && null !== pr && pr > 0) {
            const or = Xr / pr;
            rr.save();
            try {
              return rr.scale(or, or), {
                height: this.drawLines(rr, Wr, mr / or, xr / or, Vr / or, Zr / or, pr).height * or
              }
            } finally {
              rr.restore()
            }
          }
          return this.drawLines(rr, Wr, mr, xr, Vr, Zr, Xr)
        },
        drawLines: function(rr, Wr, or, mr, xr, Vr, Zr) {
          const dr = or + xr,
            Rr = mr + Vr;
          let gr, Xr = mr + Vr / 2 + Zr / 2;
          "right" === this.align ? (gr = dr, rr.textAlign = "right") : "left" === this.align ? (gr = or, rr.textAlign = "left") : (gr = or + xr / 2, rr.textAlign = "center");
          for (const Er of Wr) {
            rr.measureText(Er).width >= xr && (Wr = Wr.replace(Er, ""))
          }
          Wr = (0, Er.G)(Wr);
          const nr = [],
            Sr = Wr.split("\n"),
            Br = this.justify ? rr.measureText("\u200a").width : 0;
          Sr.forEach((Wr => {
            let or = rr.measureText(Wr).width;
            if (or <= xr) nr.push(Wr);
            else {
              let mr = Wr;
              const Vr = xr;
              let Zr, dr, Rr;
              for (or = rr.measureText(mr).width; or > Vr;) {
                for (Zr = 0, dr = 0, Rr = ""; dr < Vr;) Zr++, Rr = mr.substr(0, Zr), dr = rr.measureText(Rr).width;
                Zr--, Rr = Rr.substr(0, Zr);
                const Wr = Zr;
                if (" " !== mr.substr(Zr, 1)) {
                  for (;
                    " " !== mr.substr(Zr, 1) && 0 !== Zr;) Zr--;
                  0 === Zr && (Zr = Wr), Rr = mr.substr(0, Zr)
                }
                Rr = this.justify ? this.justifyLine(rr, Rr, Br, "\u200a", xr) : Rr, mr = mr.substr(Zr), or = rr.measureText(mr).width, nr.push(Rr)
              }
              or > 0 && nr.push(mr)
            }
          }));
          const Nr = this.lineHeight ? this.lineHeight : this.getTextHeight(rr, Wr),
            Ur = Nr * (nr.length - 1),
            zr = Ur / 2;
          let Dr = mr;
          "top" === this.vAlign ? Xr = mr + Zr : "bottom" === this.vAlign ? (Xr = Rr - Ur, Dr = Rr) : (Dr = mr + Vr / 2, Xr -= zr), nr.forEach((Wr => {
            Wr = Wr.trim(), rr.fillText(Wr, gr, Xr), Xr += Nr
          })), this.debug && (rr.lineWidth = 3, rr.strokeStyle = "#00909e", rr.strokeRect(or, mr, xr, Vr), rr.lineWidth = 2, rr.strokeStyle = "#f6d743", rr.beginPath(), rr.moveTo(gr, mr), rr.lineTo(gr, Rr), rr.stroke(), rr.strokeStyle = "#ff6363", rr.beginPath(), rr.moveTo(or, Dr), rr.lineTo(dr, Dr), rr.stroke());
          return {
            height: Ur + Nr
          }
        },
        getTextHeight: function(rr, Wr) {
          const or = rr.textBaseline;
          rr.textBaseline = "bottom";
          const {
            actualBoundingBoxAscent: mr
          } = rr.measureText(Wr);
          return rr.textBaseline = or, mr
        },
        justifyLine: function(rr, Wr, or, mr, xr) {
          const Vr = Wr.trim(),
            Zr = rr.measureText(Vr).width,
            dr = Vr.split(/\s+/).length - 1,
            Rr = Math.floor((xr - Zr) / or);
          if (dr <= 0 || Rr <= 0) return Vr;
          const gr = Math.floor(Rr / dr);
          let Xr = Rr - dr * gr,
            nr = [];
          for (let Sr = 0; Sr < gr; Sr++) nr.push(mr);
          nr = nr.join("");
          return Vr.replace(/\s+/g, (rr => {
            const Wr = Xr > 0 ? nr + mr : nr;
            return Xr--, rr + Wr
          }))
        }
      },
      Dr = 256,
      pr = 1024,
      Kr = {
        width: 1,
        height: 7 / 8
      };
    var Lr = or(6886);
    const lr = {
      leaderboard: ""
    };
    var Qr = or(39682),
      Fr = or(39603);
    const ar = 2048,
      Cr = 256,
      Ar = 10,
      fr = 4,
      wr = 65536,
      Or = new TextDecoder;
    let kr = Qr.v,
      hr = -1;
    const cr = new Map,
      br = new Map;
    let Gr = 0;
    const tr = new TextEncoder;

    function er(rr, Wr) {
      const or = tr.encode(JSON.stringify(Wr)),
        mr = new Uint8Array(or.length + 1);
      return mr[0] = rr, mr.set(or, 1), mr
    }
    const Ir = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        Cg: null,
        hideNameSeed: null
      },
      vr = [er(Fr.e.Nametag, Ir), er(Fr.e.Nametag, {
        ...Ir,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), er(Fr.e.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...mr.e.map(((rr, Wr) => er(Fr.e.Board, {
        shared: {
          text: "Ag",
          textSize: Wr
        },
        w: 0,
        h: 0
      })))];

    function Mr(rr) {
      Qr.m.load().then((() => {
        if (rr()) return;
        const Wr = "undefined" === typeof document ? (0, Zr.e)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        var or;
        Wr && (or = Wr.canvas, vr.map((rr => yr(rr, or))))
      }))
    }
    let Jr = Qr.x;

    function qr() {
      cr.clear(), br.clear()
    }

    function Hr(rr, Wr) {
      const or = rr.get(Wr);
      return void 0 !== or && (rr.delete(Wr), rr.set(Wr, or)), or
    }

    function ur(rr, Wr, or) {
      rr.set(Wr, or), rr.size > Cr && rr.delete(rr.keys().next().value)
    }

    function Tr(rr, Wr, or) {
      if (rr === Fr.e.Nametag) {
        let rr = Hr(cr, Wr);
        return void 0 === rr && (rr = (0, Sr.e)(JSON.parse(Wr), or, kr), ur(cr, Wr, rr)), rr
      }
      if (rr === Fr.e.MultilineText) {
        var xr;
        const rr = JSON.parse(Wr),
          mr = JSON.stringify(null !== (xr = rr.box) && void 0 !== xr ? xr : null),
          Vr = "number" === typeof rr.shown ? rr.shown : null;
        let Zr = Hr(br, mr);
        void 0 === Zr && (Zr = nr(rr.box, or, kr), ur(br, mr, Zr));
        const dr = null === Vr ? null : Math.min(Math.max(0, Math.floor(Vr)), Zr.chars),
          Rr = Zr;
        return {
          width: Rr.width,
          height: Rr.height,
          draw: rr => {
            Rr.draw(rr, dr)
          }
        }
      }
      if (rr === Fr.e.Board) return function(rr, Wr) {
        var or;
        if (!Wr.canSeePlayerWrittenText) return null;
        const {
          shared: xr,
          w: Vr = 0,
          h: Zr = 0
        } = rr, dr = !Vr;
        let Rr;
        if (dr) {
          var gr, Xr;
          Rr = null !== (gr = null === xr || void 0 === xr || null === (Xr = xr.text) || void 0 === Xr ? void 0 : Xr.toString()) && void 0 !== gr ? gr : ""
        } else {
          if ("string" !== typeof(null === xr || void 0 === xr ? void 0 : xr.text)) return null;
          Rr = xr.text
        }
        if ("" === Rr.trim()) return null;
        const nr = null !== (or = null === xr || void 0 === xr ? void 0 : xr.textSize) && void 0 !== or ? or : 0,
          Sr = mr.e[nr].ingameFontSize;
        let Er = Kr,
          Br = Dr;
        dr || (Rr = (0, mr.o)(Rr, nr, Vr, Zr), Er = (0, mr.u)(Vr, Zr), Br = Math.min(Dr, pr / Math.max(Er.width, Er.height)));
        const Nr = Math.round(Br * Er.width),
          Ur = Math.round(Br * Er.height),
          Lr = Br / Dr;
        return {
          width: Nr,
          height: Ur,
          draw: rr => {
            zr.fontSize = Sr * Lr, zr.fontWeight = "bold", zr.font = "'Jetbrains Mono', monospace", zr.drawText(rr, Rr, 0, (-10 - 7 * nr) * Lr, Nr, Ur)
          }
        }
      }(JSON.parse(Wr), kr);
      if (rr === Fr.e.Leaderboard) return function(rr, Wr, or) {
        var mr;
        const xr = (0, Lr.k)(rr.opts, lr),
          Vr = (0, Lr.g)(xr, or),
          Zr = {
            top: (0, Lr.h)(xr, (0, Lr.m)(rr.top)),
            around: null !== (mr = rr.around) && void 0 !== mr ? mr : null,
            showPlayerText: Wr.canSeePlayerWrittenText,
            localPlayerDbId: Wr.localPlayerDbId
          };
        return {
          width: Vr.pixelWidth,
          height: Vr.pixelHeight,
          draw: rr => {
            const {
              a: Wr,
              d: or
            } = rr.getTransform();
            (0, Lr.c)(rr, Math.round(Vr.pixelWidth * Wr), Math.round(Vr.pixelHeight * or), Vr, xr, Zr)
          }
        }
      }(JSON.parse(Wr), kr, ar);
      throw new Error(`unknown text plane kind ${rr}`)
    }

    function Yr(rr, Wr) {
      Gr < Ar && (Gr++, console.warn(`[bloxd-wasm-client] ${rr}`, Wr))
    }
    const sr = 2 ** Math.floor(Math.log2(ar));

    function yr(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        mr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (rr.length < 2) return [0, 0];
        const Rr = (0, Zr.d)(Wr);
        if (!Rr) return [0, 0];
        const gr = Jr();
        gr !== hr && (hr = gr, qr());
        const [Xr] = rr, nr = Or.decode(rr.subarray(1));
        Xr !== Fr.e.Board && Xr !== Fr.e.Leaderboard || (kr.boardDrawn(nr, Xr === Fr.e.Leaderboard), kr.canSeePlayerWrittenText && kr.glyphsShown(nr));
        const Sr = Xr === Fr.e.Leaderboard && (0, Vr.q)("boards") ? performance.now() : null;
        let Er;
        Rr.save();
        try {
          Er = Tr(Xr, nr, Rr)
        } finally {
          Rr.restore()
        }
        if (null === Er || !(Er.width > 0 && Er.height > 0)) return [0, 0];
        const Br = Math.min(1, ar / Er.width, ar / Er.height),
          Nr = rr => mr ? function(rr) {
            const Wr = 2 ** Math.ceil(Math.log2(rr));
            return Math.min(sr, Wr - rr > rr - Wr / 2 ? Wr / 2 : Wr)
          }(rr) : Math.min(ar, Math.ceil(rr * Br)),
          [Ur, zr] = [Nr(Er.width), Nr(Er.height)];
        ! function(rr, Wr, or, mr, xr) {
          const Vr = Math.max(rr.width, or),
            Zr = Math.max(rr.height, mr),
            dr = xr || Vr * Zr > Math.max(fr * or * mr, wr),
            [Rr, gr] = dr ? [or, mr] : [Vr, Zr];
          Rr === rr.width && gr === rr.height ? Wr.clearRect(0, 0, Rr, gr) : (rr.width = Rr, rr.height = gr)
        }(Wr, Rr, Ur, zr, or), Rr.save();
        try {
          const [rr, Wr] = mr ? [Ur / Er.width, zr / Er.height] : [Br, Br];
          1 === rr && 1 === Wr || Rr.scale(rr, Wr), Er.draw(Rr)
        } finally {
          Rr.restore()
        }
        if (null !== Sr) try {
          (0, xr.k)(nr, Ur, zr, performance.now() - Sr)
        } catch (dr) {
          Yr("could not count a leaderboard raster", dr)
        }
        return [Ur, zr]
      } catch (dr) {
        Yr("could not raster a text plane", dr);
        try {
          Wr.width = 1
        } catch {}
        return [0, 0]
      }
    }
  },
  39673: (rr, Wr, or) => {
    or.d(Wr, {
      A: () => Nr,
      E: () => Ur,
      G: () => zr,
      J: () => pr,
      e: () => xr,
      f: () => Er,
      h: () => Zr,
      j: () => Br,
      m: () => Dr,
      o: () => Sr,
      q: () => Kr,
      t: () => Vr,
      u: () => Xr,
      y: () => nr
    });
    var mr = or(2280);
    const xr = [{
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

    function Vr(rr) {
      return (0, mr.q)(rr.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function Zr(rr, Wr) {
      const {
        numLines: or,
        charsPerLine: mr
      } = xr[Wr];
      return Lr(rr, or, mr, !1)
    }
    const dr = 7 / 8,
      Rr = .25,
      gr = 8;

    function Xr(rr, Wr) {
      return {
        width: Math.min(rr, gr) - 2 * Rr,
        height: Math.min(Wr, gr) - 2 * Rr
      }
    }

    function nr(rr, Wr, or) {
      const mr = Xr(rr, Wr),
        {
          numLines: Vr,
          charsPerLine: Zr
        } = xr[or];
      return {
        numLines: Math.max(1, Math.floor(Vr / dr * mr.height)),
        charsPerLine: Math.max(1, Math.floor(Zr * mr.width))
      }
    }

    function Sr(rr, Wr, or, mr) {
      const {
        numLines: xr,
        charsPerLine: Vr
      } = nr(or, mr, Wr);
      return Lr(rr, xr, Vr, !1)
    }
    const Er = 32e3;

    function Br(rr) {
      return rr.slice(0, Er)
    }
    const Nr = 512e3,
      Ur = 64,
      zr = Nr;

    function Dr(rr, Wr) {
      const or = Math.max(0, zr - Wr),
        mr = Math.min(Nr, or);
      return rr.slice(0, mr)
    }
    const pr = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      jX: {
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

    function Kr(rr, Wr) {
      const {
        numLines: or,
        charsPerLine: mr
      } = pr[Wr];
      return Lr(rr, or, mr, !1)
    }

    function Lr(rr, Wr, or, mr, xr) {
      (xr || mr) && (rr = rr.slice(0, null !== xr && void 0 !== xr ? xr : Wr * or));
      const Vr = rr.split("\n");
      if (Vr.length > Wr && Vr.splice(Wr, Vr.length - Wr), !mr)
        for (let Zr = 0; Zr < Vr.length; Zr++) {
          const rr = Vr[Zr];
          rr.length > or && (Vr[Zr] = rr.substring(0, or), Vr.length < Wr && Vr.splice(Zr + 1, 0, rr.substring(or)))
        }
      return Vr.join("\n")
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);