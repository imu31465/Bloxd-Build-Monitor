export const id = 107;
export const ids = [107];
export const modules = {
  7306: (pp, op, gp) => {
    gp.d(op, {
      b: () => Dp,
      c: () => ap,
      g: () => bp,
      h: () => Op,
      l: () => jp,
      p: () => qp
    });
    var Zp = gp(1817),
      Tp = gp(7312);
    const zp = "skyblock_hub";

    function Op() {
      var pp;
      const op = (0, Zp.b)();
      return op.gameNameWithVariation !== zp || null === op.websocketUrl ? null : `${op.websocketUrl} ${null!==(pp=op.lobbyName)&&void 0!==pp?pp:""}`
    }
    const Dp = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      ap = "other",
      Bp = new Map;
    let Ip = null,
      lp = new Map;

    function bp() {
      Bp.clear(), Ip = null
    }

    function jp(pp, op, gp, Zp) {
      var zp, bp;
      const jp = Op();
      if (null === jp) return;
      jp !== Ip && (Bp.clear(), Ip = jp);
      const qp = (0, Tp.k)(pp, {}),
        Cp = "string" === typeof qp.opts ? qp.opts : null,
        ip = "string" === typeof qp.top ? qp.top : null,
        Up = JSON.stringify(null !== (zp = qp.around) && void 0 !== zp ? zp : null),
        rp = function(pp) {
          var op;
          const gp = null === (op = (0, Tp.k)(pp, null)) || void 0 === op ? void 0 : op.leaderboard;
          return "string" === typeof gp ? gp : ""
        }(Cp),
        dp = null !== (bp = Dp.get(rp)) && void 0 !== bp ? bp : ap;
      let Vp = lp.get(dp);
      void 0 === Vp && (Vp = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, lp.set(dp, Vp)), Vp.rasters++, Vp.pixels += op * gp, Vp.ms += Zp;
      const vp = Bp.get(rp);
      void 0 === vp ? Vp.first++ : vp.text === pp ? Vp.same++ : vp.top !== ip ? Vp.top++ : vp.around !== Up ? Vp.around++ : Vp.opts++, Bp.set(rp, {
        text: pp,
        top: ip,
        around: Up
      })
    }

    function qp() {
      const pp = lp;
      return lp = new Map, pp
    }
  },
  7312: (pp, op, gp) => {
    gp.d(op, {
      b: () => Cp,
      e: () => qp,
      i: () => bp,
      k: () => Ip,
      m: () => lp
    });
    var Zp = gp(3944),
      Tp = gp(441);
    const zp = 1024,
      Op = 1536,
      Dp = 2 * Zp.j + 1,
      ap = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      Bp = 1.5;

    function Ip(pp, op, gp) {
      if ("string" !== typeof pp) return op;
      try {
        const gp = JSON.parse(pp);
        return gp && "object" === typeof gp ? gp : op
      } catch (Zp) {
        return void 0 !== gp && console.error(`Couldn't parse ${gp}`, Zp), op
      }
    }

    function lp(pp) {
      return Ip(pp, null, "a leaderboard's rows")
    }

    function bp(pp, op) {
      var gp, Zp;
      return null !== op && void 0 !== op ? op : {
        status: null !== (gp = pp.status) && void 0 !== gp ? gp : "loading",
        entries: null !== (Zp = pp.entries) && void 0 !== Zp ? Zp : []
      }
    }

    function jp(pp, op) {
      return "number" === typeof pp && Number.isFinite(pp) && pp > 0 ? pp : op
    }

    function qp(pp, op) {
      const gp = jp(pp.size, 1);
      let Zp = jp(pp.width, jp(2.5 * gp, 2.5)),
        Tp = jp(pp.height, jp(3.75 * gp, 3.75));
      Number.isFinite(zp * Tp / Zp) && Number.isFinite(Op * Zp / Tp) || (Zp = 2.5, Tp = 3.75);
      const Dp = Tp / Zp,
        ap = Math.max(1, Math.min(zp, op / Dp));
      return {
        width: Zp,
        height: Tp,
        layoutWidth: Math.max(zp, Op / Dp),
        layoutHeight: Math.max(Op, zp * Dp),
        pixelWidth: Math.round(ap),
        pixelHeight: Math.round(Math.max(1, Math.min(op, ap * Dp)))
      }
    }

    function Cp(pp, op, gp, Op, Ip, lp) {
      pp.setTransform(1, 0, 0, 1, 0, 0), pp.fillStyle = Tp.E.defaultNameTagBackground, pp.fillRect(0, 0, op, gp), pp.scale(op / Op.layoutWidth, gp / Op.layoutHeight), pp.translate((Op.layoutWidth - zp) / 2, 0),
        function(pp, op, gp, zp) {
          var Op, Ip, lp, bp;
          const {
            top: jp,
            around: qp,
            showPlayerText: Cp,
            localPlayerDbId: rp
          } = gp, {
            whiteUiText: dp,
            grayUiText: Vp,
            yellowUiText: vp
          } = Tp.E;
          pp.textBaseline = "middle";
          const Sp = function(op, gp, Zp, Tp, zp, Op) {
              let Dp = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              pp.font = `bold ${Tp}px 'Jetbrains Mono', monospace`, pp.fillStyle = zp, pp.textAlign = Dp;
              let ap = op.replace(/[\r\n\t]/g, " ");
              if (pp.measureText(ap).width > Op) {
                for (; ap.length > 0 && pp.measureText(`${ap}\u2026`).width > Op;) ap = ap.slice(0, -1);
                ap += "\u2026"
              }
              pp.fillText(ap, gp, Zp)
            },
            Rp = op => {
              pp.fillStyle = dp, pp.globalAlpha = .15, pp.fillRect(24, op, 976, 2), pp.globalAlpha = 1
            },
            Fp = null === rp ? null : (0, Tp.sc)(rp),
            Ap = pp => null !== Fp && pp.playerHash === Fp,
            yp = ip(jp.entries, Zp.m),
            sp = "ready" === jp.status && yp.length > 0,
            Jp = null === qp ? [] : ip(qp.entries, Dp),
            Lp = yp.some(Ap),
            kp = null === qp ? null : function(pp) {
              const op = pp;
              if (!op || !Number.isFinite(op.rank) || !Number.isFinite(op.tied) || !Number.isFinite(op.total)) return null;
              return op
            }(qp.standing),
            Mp = Jp.find(Ap),
            np = yp.find(Ap),
            Xp = null === kp || void 0 === Mp ? null : {
              value: Mp.value,
              rank: kp.rank
            },
            mp = Up(yp, void 0 === np || np.value === (null === Xp || void 0 === Xp ? void 0 : Xp.value) ? Xp : null),
            Wp = Up(Jp, Xp),
            cp = (pp, op) => {
              const gp = pp.findIndex(Ap);
              return gp >= 0 ? op[gp] : null
            },
            Gp = null !== (Op = null !== (Ip = null === kp || void 0 === kp ? void 0 : kp.rank) && void 0 !== Ip ? Ip : cp(Jp, Wp)) && void 0 !== Op ? Op : cp(yp, mp);
          pp.font = "bold 34px 'Jetbrains Mono', monospace";
          const wp = [...sp ? mp : [], ...Lp ? [] : Wp],
            Pp = Math.min(280, Math.max(0, ...wp.map((op => pp.measureText(ap.format(op)).width)))),
            Hp = Pp <= 80,
            Yp = Hp ? 80 : 32 + Pp,
            xp = Hp ? 148 : Yp + 28,
            Qp = 660 - xp;
          Sp(`TOP ${Zp.m}  /  ALL TIME`, 24, 52, 28, Vp, 976), Sp(Cp ? String(null !== (lp = op.title) && void 0 !== lp ? lp : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, dp, 976), Sp("RANK", 32, 174, 28, Vp, xp - 40), Sp("PLAYER", xp, 174, 28, Vp, Qp), Sp(Cp ? String(null !== (bp = op.scoreLabel) && void 0 !== bp ? bp : "Score").slice(0, 24) : "Score", 992, 174, 28, Vp, 304, "right"), Rp(202);
          const Ep = (zp - 232) / (Zp.m + Bp + Dp),
            hp = 208 + Zp.m * Ep,
            tp = hp + Bp * Ep,
            ep = (op, gp, Zp, Tp) => {
              const zp = Ap(op);
              pp.fillStyle = zp ? vp : dp, pp.globalAlpha = zp ? .15 : Tp ? .035 : 0, pp.fillRect(24, Zp - Ep / 2 + 1, 976, Ep - 2), pp.globalAlpha = 1;
              const Op = zp ? vp : dp;
              Sp(ap.format(gp), Yp, Zp, 34, Op, Hp ? 80 : Pp, Hp ? "center" : "right"), Sp(Cp ? String(op.name).slice(0, 64) : "Player", xp, Zp, 34, Op, Qp);
              const Dp = ap.format(op.value);
              Sp(pp.measureText(Dp).width > 304 ? op.value.toExponential(6) : Dp, 992, Zp, 34, Op, 304, "right")
            };
          if (sp)
            for (const [Zp, Tp] of yp.entries()) ep(Tp, mp[Zp], 208 + (Zp + .5) * Ep, Zp % 2 === 0);
          else {
            const pp = "error" === jp.status,
              op = pp ? "Couldn't load leaderboard" : "ready" === jp.status ? "No scores yet" : "Loading leaderboard\u2026",
              gp = pp ? "Trying again shortly" : "ready" === jp.status ? "Be the first on the board!" : "Fetching the top players",
              Zp = (208 + hp) / 2;
            Sp(op, 512, Zp - 28, 40, pp ? Tp.E.redUiText : dp, 960, "center"), Sp(gp, 512, Zp + 27, 30, Vp, 960, "center")
          }
          const fp = hp + Bp * Ep / 2;
          if (null === Gp) Rp(fp);
          else {
            const op = null === kp ? 0 : kp.tied - 1,
              gp = `YOUR RANK #${ap.format(Gp)}${null===kp?"":` of ${ap.format(kp.total)}`}`;
            pp.font = "bold 36px 'Jetbrains Mono', monospace";
            const Zp = Math.max(20, Math.min(36, Math.floor(34560 / pp.measureText(gp).width)));
            Sp(gp, 512, fp - (op > 0 ? 15 : 0), Zp, vp, 960, "center"), op > 0 && Sp(`Tied with ${ap.format(op)} other${1===op?"":"s"}`, 512, fp + 24, 24, Vp, 960, "center")
          }
          if (null === qp) return;
          const Kp = tp + Dp * Ep / 2;
          if (Lp) Sp(`You're in the top ${Zp.m}!`, 512, Kp, 40, vp, 960, "center");
          else if (0 === Jp.length) Sp("You're not on this board yet", 512, Kp, 34, Vp, 960, "center");
          else
            for (const [Zp, Tp] of Jp.entries()) ep(Tp, Wp[Zp], tp + (Zp + .5) * Ep, Zp % 2 === 0)
        }(pp, Ip, lp, Op.layoutHeight)
    }

    function ip(pp, op) {
      return Array.isArray(pp) ? pp.slice(0, op).filter((pp => pp && Number.isFinite(pp.rank) && Number.isFinite(pp.value))) : []
    }

    function Up(pp, op) {
      const gp = [];
      let Zp = !1;
      return pp.forEach(((Tp, zp) => {
        if (null !== op && Tp.value === op.value) return void gp.push(op.rank);
        const Op = zp > 0 && Tp.value === pp[zp - 1].value;
        Op || (Zp = 0 === zp && 1 !== Tp.rank), gp.push(Op && !Zp ? gp[zp - 1] : Tp.rank)
      })), gp
    }
  },
  40636: (pp, op, gp) => {
    gp.d(op, {
      c: () => Zp
    });
    const Zp = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  40642: (pp, op, gp) => {
    gp.d(op, {
      b: () => fp,
      d: () => Gp,
      e: () => Hp
    });
    var Zp = gp(40725),
      Tp = gp(7306),
      zp = gp(1735),
      Op = gp(40646);
    const Dp = 32;

    function ap(pp) {
      return Array.from(pp).length
    }

    function Bp(pp) {
      const op = [""];
      let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Zp = "";
      const Tp = () => {
        op.push(""), gp = 0, Zp = ""
      };
      for (const zp of pp.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(zp)) Tp();
        else if (/^\s+$/.test(zp)) Zp += zp;
      else if (zp.length > 0) {
        const pp = Array.from(zp);
        gp > 0 && gp + Zp.length + pp.length > Dp && Tp(), op[op.length - 1] += Zp, gp += Zp.length, Zp = "";
        for (const Zp of pp) gp >= Dp && Tp(), op[op.length - 1] += Zp, gp++
      }
      return op[op.length - 1] += Zp, op
    }
    var Ip = gp(40653);

    function lp(pp, op, gp) {
      const Zp = "object" === typeof pp && null !== pp ? pp : {},
        Tp = function(pp, op, gp) {
          if (!Array.isArray(pp) || 0 === pp.length) return [];
          const Zp = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const zp of (0, Ip.j)(pp, Ip.b.DEFAULT_FONT_SIZE, gp)) {
            if ("text" !== zp.kind) {
              Zp[Zp.length - 1].items.push({
                content: zp,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === zp.text.length) continue;
            const pp = Zp[Zp.length - 1].items.reduce(((pp, op) => pp + ("text" === op.content.kind ? ap(op.content.text) : op.chars)), 0);
            Bp(zp.text, pp).forEach(((pp, op) => {
              op > 0 && Zp.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), pp.length > 0 && Zp[Zp.length - 1].items.push({
                content: {
                  ...zp,
                  text: pp
                },
                chars: pp.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let Tp = Ip.b.VERTICAL_PADDING / 2;
          for (const zp of Zp) {
            if (0 === zp.items.length) continue;
            const {
              width: pp,
              height: Zp,
              sizes: Op
            } = (0, Ip.f)(zp.items.map((pp => pp.content)), op, gp);
            zp.items.forEach(((pp, op) => {
              pp.size = Op[op]
            })), zp.width = pp, zp.height = Zp, zp.y = Tp, Tp += Zp + Ip.b.LINE_SPACING
          }
          return Zp
        }(Zp.content, op, gp);
      let zp = 0,
        Op = Ip.b.VERTICAL_PADDING,
        Dp = 0;
      for (const ap of Tp) {
        zp = Math.max(zp, ap.width + 2 * Ip.b.HORIZONTAL_PADDING), Op += ap.height + Ip.b.LINE_SPACING;
        for (const pp of ap.items) Dp += pp.chars
      }
      const lp = "string" === typeof Zp.backgroundColor ? Zp.backgroundColor : "#22283b";
      return {
        width: zp,
        height: Op,
        chars: Dp,
        draw: (pp, op) => {
          const Zp = [];
          if (pp.fillStyle = lp, pp.fillRect(0, 0, zp, Op), null === op)
            for (const zp of Tp) zp.items.length > 0 && (0, Ip.o)(zp.items.map((pp => pp.content)), 0, zp.y, zp.height, pp, gp, Zp);
          else {
            let zp = 0;
            for (const Op of Tp)
              for (const Tp of Op.items) {
                if (zp >= op) break;
                const Dp = "text" === Tp.content.kind ? {
                  ...Tp.content,
                  text: Tp.content.text.substring(0, op - zp)
                } : Tp.content;
                (0, Ip.n)(Dp, Tp.size.x, Op.y, Op.height, pp, gp, Zp, Tp.size.width), zp += Tp.chars
              }
          }(0, Ip.m)(Zp, pp)
        }
      }
    }
    var bp = gp(40668),
      jp = gp(421);

    function qp(pp) {
      const op = /(\d*\.?\d+)px/.exec(pp);
      return op ? Number(op[1]) : null
    }

    function Cp(pp) {
      return pp.split(/[\s,]+/).pop()
    }
    let ip = !1;
    const Up = {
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
        drawText: function(pp, op, Zp, Tp, zp, Op) {
          if (zp <= 0 || Op <= 0 || this.fontSize <= 0) return {
            height: 0
          };
          const {
            fontStyle: Dp,
            fontVariant: ap,
            fontWeight: Bp,
            fontSize: Ip,
            font: lp
          } = this, bp = [Dp, ap, Bp, `${Ip}px`, lp].filter(Boolean).join(" "), jp = [
            [Bp, `${Ip}px`, Cp(lp)].filter(Boolean).join(" "), `${Ip}px sans-serif`
          ], Up = pp.font, rp = function(pp, op, gp) {
            for (const Zp of op) {
              pp.font = Zp;
              const op = qp(pp.font),
                Tp = Cp(Zp);
              if (null !== op && Math.abs(op - gp) <= .5 && pp.font.toLowerCase().includes(Tp.toLowerCase())) return Zp
            }
            return null
          }(pp, [bp, ...jp], Ip);
          rp !== bp && function(pp, op, Zp) {
            ip || (ip = !0, Promise.resolve().then((() => gp(1682))).then((gp => {
              let {
                YV: Tp
              } = gp;
              Tp(new Error("A canvas didn't take canvasTxt's font"), {
                font: pp,
                Ol: op,
                drawnWith: null !== Zp && void 0 !== Zp ? Zp : "the kept font, scaled"
              })
            })).catch((() => {})))
          }(bp, Up, rp);
          const dp = qp(pp.font);
          if (null === rp && null !== dp && dp > 0) {
            const gp = Ip / dp;
            pp.save();
            try {
              return pp.scale(gp, gp), {
                height: this.drawLines(pp, op, Zp / gp, Tp / gp, zp / gp, Op / gp, dp).height * gp
              }
            } finally {
              pp.restore()
            }
          }
          return this.drawLines(pp, op, Zp, Tp, zp, Op, Ip)
        },
        drawLines: function(pp, op, gp, Zp, Tp, zp, Op) {
          const Dp = gp + Tp,
            ap = Zp + zp;
          let Bp, Ip = Zp + zp / 2 + Op / 2;
          "right" === this.align ? (Bp = Dp, pp.textAlign = "right") : "left" === this.align ? (Bp = gp, pp.textAlign = "left") : (Bp = gp + Tp / 2, pp.textAlign = "center");
          for (const jp of op) {
            pp.measureText(jp).width >= Tp && (op = op.replace(jp, ""))
          }
          op = (0, jp.J)(op);
          const lp = [],
            bp = op.split("\n"),
            qp = this.justify ? pp.measureText("\u200a").width : 0;
          bp.forEach((op => {
            let gp = pp.measureText(op).width;
            if (gp <= Tp) lp.push(op);
            else {
              let Zp = op;
              const zp = Tp;
              let Op, Dp, ap;
              for (gp = pp.measureText(Zp).width; gp > zp;) {
                for (Op = 0, Dp = 0, ap = ""; Dp < zp;) Op++, ap = Zp.substr(0, Op), Dp = pp.measureText(ap).width;
                Op--, ap = ap.substr(0, Op);
                const op = Op;
                if (" " !== Zp.substr(Op, 1)) {
                  for (;
                    " " !== Zp.substr(Op, 1) && 0 !== Op;) Op--;
                  0 === Op && (Op = op), ap = Zp.substr(0, Op)
                }
                ap = this.justify ? this.justifyLine(pp, ap, qp, "\u200a", Tp) : ap, Zp = Zp.substr(Op), gp = pp.measureText(Zp).width, lp.push(ap)
              }
              gp > 0 && lp.push(Zp)
            }
          }));
          const Cp = this.lineHeight ? this.lineHeight : this.getTextHeight(pp, op),
            ip = Cp * (lp.length - 1),
            Up = ip / 2;
          let rp = Zp;
          "top" === this.vAlign ? Ip = Zp + Op : "bottom" === this.vAlign ? (Ip = ap - ip, rp = ap) : (rp = Zp + zp / 2, Ip -= Up), lp.forEach((op => {
            op = op.trim(), pp.fillText(op, Bp, Ip), Ip += Cp
          })), this.debug && (pp.lineWidth = 3, pp.strokeStyle = "#00909e", pp.strokeRect(gp, Zp, Tp, zp), pp.lineWidth = 2, pp.strokeStyle = "#f6d743", pp.beginPath(), pp.moveTo(Bp, Zp), pp.lineTo(Bp, ap), pp.stroke(), pp.strokeStyle = "#ff6363", pp.beginPath(), pp.moveTo(gp, rp), pp.lineTo(Dp, rp), pp.stroke());
          return {
            height: ip + Cp
          }
        },
        getTextHeight: function(pp, op) {
          const gp = pp.textBaseline;
          pp.textBaseline = "bottom";
          const {
            actualBoundingBoxAscent: Zp
          } = pp.measureText(op);
          return pp.textBaseline = gp, Zp
        },
        justifyLine: function(pp, op, gp, Zp, Tp) {
          const zp = op.trim(),
            Op = pp.measureText(zp).width,
            Dp = zp.split(/\s+/).length - 1,
            ap = Math.floor((Tp - Op) / gp);
          if (Dp <= 0 || ap <= 0) return zp;
          const Bp = Math.floor(ap / Dp);
          let Ip = ap - Dp * Bp,
            lp = [];
          for (let bp = 0; bp < Bp; bp++) lp.push(Zp);
          lp = lp.join("");
          return zp.replace(/\s+/g, (pp => {
            const op = Ip > 0 ? lp + Zp : lp;
            return Ip--, pp + op
          }))
        }
      },
      rp = 256,
      dp = 1024,
      Vp = {
        width: 1,
        height: 7 / 8
      };
    var vp = gp(7312);
    const Sp = {
      leaderboard: ""
    };
    var Rp = gp(40728),
      Fp = gp(40636);
    const Ap = 2048,
      yp = 256,
      sp = 10,
      Jp = 4,
      Lp = 65536,
      kp = new TextDecoder;
    let Mp = Rp.o,
      np = -1;
    const Xp = new Map,
      mp = new Map;
    let Wp = 0;
    const cp = new TextEncoder;

    function Gp(pp, op) {
      const gp = cp.encode(JSON.stringify(op)),
        Zp = new Uint8Array(gp.length + 1);
      return Zp[0] = pp, Zp.set(gp, 1), Zp
    }
    const wp = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        Wa: null,
        hideNameSeed: null
      },
      Pp = [Gp(Fp.c.Nametag, wp), Gp(Fp.c.Nametag, {
        ...wp,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), Gp(Fp.c.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...Zp.c.map(((pp, op) => Gp(Fp.c.Board, {
        shared: {
          text: "Ag",
          textSize: op
        },
        w: 0,
        h: 0
      })))];

    function Hp(pp) {
      Rp.j.load().then((() => {
        if (pp()) return;
        const op = "undefined" === typeof document ? (0, Op.d)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        var gp;
        op && (gp = op.canvas, Pp.map((pp => fp(pp, gp))))
      }))
    }
    let Yp = Rp.r;

    function xp() {
      Xp.clear(), mp.clear()
    }

    function Qp(pp, op) {
      const gp = pp.get(op);
      return void 0 !== gp && (pp.delete(op), pp.set(op, gp)), gp
    }

    function Ep(pp, op, gp) {
      pp.set(op, gp), pp.size > yp && pp.delete(pp.keys().next().value)
    }

    function hp(pp, op, gp) {
      if (pp === Fp.c.Nametag) {
        let pp = Qp(Xp, op);
        return void 0 === pp && (pp = (0, bp.c)(JSON.parse(op), gp, Mp), Ep(Xp, op, pp)), pp
      }
      if (pp === Fp.c.MultilineText) {
        var Tp;
        const pp = JSON.parse(op),
          Zp = JSON.stringify(null !== (Tp = pp.box) && void 0 !== Tp ? Tp : null),
          zp = "number" === typeof pp.shown ? pp.shown : null;
        let Op = Qp(mp, Zp);
        void 0 === Op && (Op = lp(pp.box, gp, Mp), Ep(mp, Zp, Op));
        const Dp = null === zp ? null : Math.min(Math.max(0, Math.floor(zp)), Op.chars),
          ap = Op;
        return {
          width: ap.width,
          height: ap.height,
          draw: pp => {
            ap.draw(pp, Dp)
          }
        }
      }
      if (pp === Fp.c.Board) return function(pp, op) {
        var gp;
        if (!op.canSeePlayerWrittenText) return null;
        const {
          shared: Tp,
          w: zp = 0,
          h: Op = 0
        } = pp, Dp = !zp;
        let ap;
        if (Dp) {
          var Bp, Ip;
          ap = null !== (Bp = null === Tp || void 0 === Tp || null === (Ip = Tp.text) || void 0 === Ip ? void 0 : Ip.toString()) && void 0 !== Bp ? Bp : ""
        } else {
          if ("string" !== typeof(null === Tp || void 0 === Tp ? void 0 : Tp.text)) return null;
          ap = Tp.text
        }
        if ("" === ap.trim()) return null;
        const lp = null !== (gp = null === Tp || void 0 === Tp ? void 0 : Tp.textSize) && void 0 !== gp ? gp : 0,
          bp = Zp.c[lp].ingameFontSize;
        let jp = Vp,
          qp = rp;
        Dp || (ap = (0, Zp.i)(ap, lp, zp, Op), jp = (0, Zp.o)(zp, Op), qp = Math.min(rp, dp / Math.max(jp.width, jp.height)));
        const Cp = Math.round(qp * jp.width),
          ip = Math.round(qp * jp.height),
          vp = qp / rp;
        return {
          width: Cp,
          height: ip,
          draw: pp => {
            Up.fontSize = bp * vp, Up.fontWeight = "bold", Up.font = "'Jetbrains Mono', monospace", Up.drawText(pp, ap, 0, (-10 - 7 * lp) * vp, Cp, ip)
          }
        }
      }(JSON.parse(op), Mp);
      if (pp === Fp.c.Leaderboard) return function(pp, op, gp) {
        var Zp;
        const Tp = (0, vp.k)(pp.opts, Sp),
          zp = (0, vp.e)(Tp, gp),
          Op = {
            top: (0, vp.i)(Tp, (0, vp.m)(pp.top)),
            around: null !== (Zp = pp.around) && void 0 !== Zp ? Zp : null,
            showPlayerText: op.canSeePlayerWrittenText,
            localPlayerDbId: op.localPlayerDbId
          };
        return {
          width: zp.pixelWidth,
          height: zp.pixelHeight,
          draw: pp => {
            const {
              a: op,
              d: gp
            } = pp.getTransform();
            (0, vp.b)(pp, Math.round(zp.pixelWidth * op), Math.round(zp.pixelHeight * gp), zp, Tp, Op)
          }
        }
      }(JSON.parse(op), Mp, Ap);
      throw new Error(`unknown text plane kind ${pp}`)
    }

    function tp(pp, op) {
      Wp < sp && (Wp++, console.warn(`[bloxd-wasm-client] ${pp}`, op))
    }
    const ep = 2 ** Math.floor(Math.log2(Ap));

    function fp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (pp.length < 2) return [0, 0];
        const ap = (0, Op.b)(op);
        if (!ap) return [0, 0];
        const Bp = Yp();
        Bp !== np && (np = Bp, xp());
        const [Ip] = pp, lp = kp.decode(pp.subarray(1));
        Ip !== Fp.c.Board && Ip !== Fp.c.Leaderboard || (Mp.boardDrawn(lp, Ip === Fp.c.Leaderboard), Mp.canSeePlayerWrittenText && Mp.glyphsShown(lp));
        const bp = Ip === Fp.c.Leaderboard && (0, zp.o)("boards") ? performance.now() : null;
        let jp;
        ap.save();
        try {
          jp = hp(Ip, lp, ap)
        } finally {
          ap.restore()
        }
        if (null === jp || !(jp.width > 0 && jp.height > 0)) return [0, 0];
        const qp = Math.min(1, Ap / jp.width, Ap / jp.height),
          Cp = pp => Zp ? function(pp) {
            const op = 2 ** Math.ceil(Math.log2(pp));
            return Math.min(ep, op - pp > pp - op / 2 ? op / 2 : op)
          }(pp) : Math.min(Ap, Math.ceil(pp * qp)),
          [ip, Up] = [Cp(jp.width), Cp(jp.height)];
        ! function(pp, op, gp, Zp, Tp) {
          const zp = Math.max(pp.width, gp),
            Op = Math.max(pp.height, Zp),
            Dp = Tp || zp * Op > Math.max(Jp * gp * Zp, Lp),
            [ap, Bp] = Dp ? [gp, Zp] : [zp, Op];
          ap === pp.width && Bp === pp.height ? op.clearRect(0, 0, ap, Bp) : (pp.width = ap, pp.height = Bp)
        }(op, ap, ip, Up, gp), ap.save();
        try {
          const [pp, op] = Zp ? [ip / jp.width, Up / jp.height] : [qp, qp];
          1 === pp && 1 === op || ap.scale(pp, op), jp.draw(ap)
        } finally {
          ap.restore()
        }
        if (null !== bp) try {
          (0, Tp.l)(lp, ip, Up, performance.now() - bp)
        } catch (Dp) {
          tp("could not count a leaderboard raster", Dp)
        }
        return [ip, Up]
      } catch (Dp) {
        tp("could not raster a text plane", Dp);
        try {
          op.width = 1
        } catch {}
        return [0, 0]
      }
    }
  },
  40725: (pp, op, gp) => {
    gp.d(op, {
      B: () => vp,
      c: () => Tp,
      d: () => qp,
      e: () => Op,
      f: () => Cp,
      h: () => Vp,
      i: () => bp,
      k: () => Sp,
      l: () => zp,
      o: () => Ip,
      s: () => lp,
      t: () => dp,
      w: () => Up,
      z: () => rp
    });
    var Zp = gp(2550);
    const Tp = [{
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

    function zp(pp) {
      return (0, Zp.j)(pp.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function Op(pp, op) {
      const {
        numLines: gp,
        charsPerLine: Zp
      } = Tp[op];
      return Rp(pp, gp, Zp, !1)
    }
    const Dp = 7 / 8,
      ap = .25,
      Bp = 8;

    function Ip(pp, op) {
      return {
        width: Math.min(pp, Bp) - 2 * ap,
        height: Math.min(op, Bp) - 2 * ap
      }
    }

    function lp(pp, op, gp) {
      const Zp = Ip(pp, op),
        {
          numLines: zp,
          charsPerLine: Op
        } = Tp[gp];
      return {
        numLines: Math.max(1, Math.floor(zp / Dp * Zp.height)),
        charsPerLine: Math.max(1, Math.floor(Op * Zp.width))
      }
    }

    function bp(pp, op, gp, Zp) {
      const {
        numLines: Tp,
        charsPerLine: zp
      } = lp(gp, Zp, op);
      return Rp(pp, Tp, zp, !1)
    }
    const jp = Math.max(...Tp.map(((pp, op) => {
        const {
          numLines: gp,
          charsPerLine: Zp
        } = lp(Bp, Bp, op);
        return gp * (3 * Zp + 1)
      }))),
      qp = (Math.max(17e3, jp + 1e3), 32e3);

    function Cp(pp) {
      return pp.slice(0, qp)
    }
    const ip = 512e3,
      Up = 64,
      rp = ip;

    function dp(pp) {
      const op = Math.max(0, rp - pp);
      return Math.min(ip, op)
    }

    function Vp(pp, op) {
      return pp.slice(0, dp(op))
    }
    const vp = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      gB: {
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

    function Sp(pp, op) {
      const {
        numLines: gp,
        charsPerLine: Zp
      } = vp[op];
      return Rp(pp, gp, Zp, !1)
    }

    function Rp(pp, op, gp, Zp, Tp) {
      (Tp || Zp) && (pp = pp.slice(0, null !== Tp && void 0 !== Tp ? Tp : op * gp));
      const zp = pp.split("\n");
      if (zp.length > op && zp.splice(op, zp.length - op), !Zp)
        for (let Op = 0; Op < zp.length; Op++) {
          const pp = zp[Op];
          pp.length > gp && (zp[Op] = pp.substring(0, gp), zp.length < op && zp.splice(Op + 1, 0, pp.substring(gp)))
        }
      return zp.join("\n")
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);