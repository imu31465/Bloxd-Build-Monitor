export const id = 125;
export const ids = [125, 297];
export const modules = {
  40762: (pp, op, gp) => {
    gp.d(op, {
      d: () => Dp,
      f: () => Op
    });
    var Zp = gp(6053);
    let Tp = null,
      zp = null;

    function Op() {
      return zp ??= gp.e(293).then((() => gp(40588))).then((pp => {
        let {
          ITEM_SPRITES: op,
          ITEM_SPRITES_WITHOUT_FILE: gp,
          ITEM_FILES_WITHOUT_SPRITE: zp
        } = pp;
        Tp = function(pp, op, gp) {
          const Tp = new Set,
            zp = (0, Zp.t)(op);
          let Op = 0;
          for (const [Zp, Dp] of pp.entries()) Zp === zp[Op] ? Op++ : Tp.add(Dp);
          if ("" !== gp)
            for (const Dp of gp.split(Zp.p)) Tp.add(Dp);
          return Tp
        }(op.split(Zp.p), gp, zp)
      }), (pp => {
        throw zp = null, pp
      })), zp
    }

    function Dp(pp) {
      var op, gp;
      return null !== (op = null === (gp = Tp) || void 0 === gp ? void 0 : gp.has(pp)) && void 0 !== op && op
    }
  },
  40674: (pp, op, gp) => {
    gp.d(op, {
      d: () => Sp,
      g: () => sp,
      k: () => Jp,
      n: () => Lp
    });
    var Zp = gp(40681),
      Tp = gp(9667),
      zp = gp(9765),
      Op = gp(40686),
      Dp = gp(40692),
      ap = gp(40699),
      Bp = gp(10086),
      Ip = gp(10214),
      lp = gp(40705),
      bp = gp(10413),
      jp = gp(9503),
      qp = gp(10651),
      Cp = gp(40709),
      ip = gp(40714),
      Up = gp(10670),
      rp = gp(40719),
      dp = gp(40721),
      Vp = gp(441);
    const vp = {
        redTeam: zp.e,
        blueTeam: ip.f,
        greenTeam: dp.e,
        yellowTeam: Up.g,
        cyanTeam: ap.f,
        whiteTeam: jp.faPlus,
        pinkTeam: Ip.c,
        grayTeam: lp.d,
        blackTeam: Cp.g,
        orangeTeam: rp.h,
        lilacTeam: Op.h,
        purpleTeam: bp.d,
        magentaTeam: Dp.g,
        brownTeam: Zp.h,
        limeTeam: Tp.faBolt,
        lightGrayTeam: Bp.g,
        lightBlueTeam: qp.d
      },
      Sp = Object.fromEntries(Object.values(vp).map((pp => [Rp(pp), pp])));

    function Rp(pp) {
      return `team-${pp.iconName}`
    }
    const Fp = new Map;
    for (const [kp, Mp] of Object.entries(vp)) {
      const pp = Rp(Mp),
        op = Vp.E[kp];
      op && Fp.set(op.toLowerCase(), {
        icon: pp,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let Ap = !1;
    const yp = new Set;

    function sp(pp) {
      if (pp !== Ap) {
        Ap = pp;
        for (const pp of yp) pp()
      }
    }

    function Jp(pp) {
      var op;
      return "string" === typeof pp && Ap && null !== (op = Fp.get(pp.toLowerCase())) && void 0 !== op ? op : null
    }

    function Lp(pp) {
      return yp.add(pp), () => {
        yp.delete(pp)
      }
    }
  },
  40660: (pp, op, gp) => {
    gp.d(op, {
      e: () => Tp,
      h: () => Op
    });
    var Zp = gp(10737);

    function Tp(pp) {
      const [op, gp, , , Zp] = pp.icon;
      return {
        width: op,
        height: gp,
        path: "string" === typeof Zp ? Zp : Zp.join(" ")
      }
    }
    const zp = new Map([
      ["trophy", Tp(Zp.d)]
    ]);

    function Op(pp) {
      var op;
      return null !== (op = zp.get(pp)) && void 0 !== op ? op : null
    }
  },
  40731: (pp, op, gp) => {
    gp.d(op, {
      c: () => Ip,
      e: () => ap,
      f: () => Dp,
      h: () => Bp
    });
    var Zp = gp(2623);
    let Tp = null,
      zp = 0;
    const Op = new Set;

    function Dp() {
      return Tp
    }

    function ap() {
      return zp
    }

    function Bp(pp) {
      Tp = pp, zp++, (0, Zp.d)();
      for (const op of Op) op()
    }

    function Ip(pp) {
      Op.add(pp)
    }
  },
  40753: (pp, op, gp) => {
    gp.d(op, {
      d: () => Op,
      e: () => Dp
    });
    var Zp = gp(40762);
    let Tp = null,
      zp = null;

    function Op() {
      return Tp ??= gp.e(84).then((() => gp(44617))).catch((pp => {
        throw Tp = null, pp
      })), Tp
    }

    function Dp() {
      return zp ??= Promise.all([Op(), (0, Zp.f)()]).then((pp => {
        let [op] = pp;
        return op
      }), (pp => {
        throw zp = null, pp
      })), zp
    }
  },
  40668: (pp, op, gp) => {
    gp.d(op, {
      c: () => vp
    });
    var Zp = gp(7465),
      Tp = gp(1597),
      zp = gp(756),
      Op = gp(2678),
      Dp = gp(40674),
      ap = gp(40653);
    const Bp = 10,
      Ip = 3,
      lp = 3,
      bp = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      jp = 64,
      qp = 69;

    function Cp(pp) {
      return "object" !== typeof pp || null === pp || Array.isArray(pp) ? void 0 : pp
    }
    const ip = new Set(Zp.e);

    function Up(pp, op) {
      return "string" === typeof pp ? (0, ap.p)(pp, op) : op
    }

    function rp(pp) {
      return Up(pp.width, Ip)
    }

    function dp(pp, op) {
      var gp;
      const Zp = null !== (gp = pp.applyTo) && void 0 !== gp ? gp : "both";
      return "both" === Zp || Zp === op
    }

    function Vp(pp) {
      const op = rp(pp);
      return "glow" === pp.style ? op * lp : Math.ceil(op / 2) + 1
    }

    function vp(pp, op, gp) {
      var Zp, Ip;
      const vp = null !== (Zp = Cp(pp.info)) && void 0 !== Zp ? Zp : {},
        Sp = "string" === typeof pp.name ? pp.name : "",
        Rp = vp.subtitle;
      if (Array.isArray(vp.content) && 0 === vp.content.length && !(Array.isArray(Rp) && Rp.length > 0)) return null;
      const Fp = "number" === typeof pp.hideNameSeed ? pp.hideNameSeed : null,
        Ap = "" === Sp || !0 === pp.mesh ? Sp : (0, Tp.d)(Sp, !gp.canSeeRealPlayerNames, Fp);
      if (!Ap && !vp.content) return null;
      const yp = "string" === typeof pp.colour ? pp.colour : "default",
        sp = Object.hasOwn(zp.r, yp) ? zp.r[yp] : void 0,
        Jp = vp.content ? (0, ap.j)(vp.content, ap.b.DEFAULT_FONT_SIZE, gp, sp) : [{
          kind: "text",
          text: Ap,
          size: ap.b.DEFAULT_FONT_SIZE,
          colour: sp
        }],
        Lp = [],
        kp = "boolean" === typeof pp.player ? pp.player : Array.isArray(pp.ranks),
        Mp = kp ? (0, Dp.k)(vp.backgroundColor) : null;
      Mp && Lp.push({
        kind: "rank",
        rank: Mp
      });
      for (const Tp of Array.isArray(pp.ranks) ? pp.ranks : []) {
        const pp = (0, ap.r)(Tp);
        null !== pp && void 0 !== pp && pp.nameTag && pp.visible && Lp.push({
          kind: "rank",
          rank: pp
        })
      }
      Lp.push(...Jp);
      const np = kp && "" !== Sp ? gp.socialBadge(Sp) : null;
      null !== np && Lp.push({
        kind: "rank",
        rank: Op.j[np]
      }), "number" === typeof pp.Wa && Lp.push({
        kind: "text",
        text: ` ${pp.Wa}m`,
        size: ap.b.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const Xp = Rp ? (0, ap.j)(Rp, ap.b.DEFAULT_SUBTITLE_FONT_SIZE, gp) : null,
        mp = "string" === typeof vp.backgroundColor ? vp.backgroundColor : "#22283b",
        Wp = "string" === typeof vp.subtitleBackgroundColor ? vp.subtitleBackgroundColor : "#1a1e2d",
        cp = Cp(vp.healthbar),
        Gp = Cp(vp.border),
        wp = Array.isArray(pp.effects) ? pp.effects.filter((pp => "string" === typeof pp && ip.has(pp))) : [],
        Pp = "number" === typeof pp.health ? Math.max(0, Math.min(1, pp.health)) : null,
        Hp = (0, ap.f)(Lp, op, gp),
        Yp = (0, ap.f)(null !== Xp && void 0 !== Xp ? Xp : [], op, gp),
        xp = {
          width: ap.b.EFFECT_ICON_SIZE * wp.length,
          height: wp.length > 0 ? ap.b.EFFECT_ICON_SIZE : 0
        },
        Qp = Gp && dp(Gp, "nametag") ? Vp(Gp) : 0,
        Ep = Up(null === cp || void 0 === cp ? void 0 : cp.height, Bp),
        hp = Gp && dp(Gp, "healthbar") ? Vp(Gp) : 0,
        tp = "never" === (null !== (Ip = null === cp || void 0 === cp ? void 0 : cp.display) && void 0 !== Ip ? Ip : "onDamage") ? 0 : Ep + hp,
        ep = Math.max(xp.height, Qp),
        fp = Math.max(ap.b.VERTICAL_PADDING, tp, Qp);
      let Kp = Math.max(Hp.width, Yp.width, xp.width);
      if (Gp) {
        const pp = Vp(Gp) + ap.b.HORIZONTAL_PADDING / 2;
        Kp = Math.max(Kp, Math.max(Hp.width, Yp.width) + ap.b.HORIZONTAL_PADDING + 2 * pp)
      }
      const Np = Hp.height + Yp.height + ep + fp,
        po = Hp.width + ap.b.HORIZONTAL_PADDING,
        oo = Yp.width + ap.b.HORIZONTAL_PADDING,
        go = Math.max(po, oo),
        Zo = (Kp - go) / 2,
        To = Math.max(xp.height, Qp);
      return {
        width: Kp,
        height: Np,
        draw: pp => {
          const op = [];
          if (pp.fillStyle = mp, pp.fillRect(Zo, To, go, Hp.height), (0, ap.o)(Lp, (Kp - po) / 2 + ap.b.HORIZONTAL_PADDING / 2, To, Hp.height, pp, gp, op), Xp) {
            const Zp = To + Hp.height;
            pp.fillStyle = Wp, pp.fillRect(Zo, Zp, go, Yp.height), (0, ap.o)(Xp, (Kp - oo) / 2 + ap.b.HORIZONTAL_PADDING / 2, Zp, Yp.height, pp, gp, op)
          }
          let Zp = null;
          if (null !== Pp) {
            const op = Np - Ep - hp;
            null !== cp && void 0 !== cp && cp.backgroundColour && (pp.fillStyle = cp.backgroundColour, pp.fillRect(Zo, op, go, Ep)), pp.fillStyle = function(pp, op) {
              const gp = null === pp || void 0 === pp ? void 0 : pp.foregroundColour;
              if ("string" === typeof gp) return gp;
              const Zp = [...Array.isArray(gp) && gp.length > 0 ? gp : bp].sort(((pp, op) => pp.healthFraction - op.healthFraction)),
                Tp = Zp.find((pp => op <= pp.healthFraction));
              return (null !== Tp && void 0 !== Tp ? Tp : Zp[Zp.length - 1]).colour
            }(cp, Pp), pp.fillRect(Zo, op, Math.round(go * Pp), Ep), Zp = {
              x: Zo,
              y: op,
              width: go,
              height: Ep
            }
          }
          if (Gp) {
            const op = [];
            dp(Gp, "nametag") && op.push({
              x: Zo,
              y: To,
              width: go,
              height: Hp.height + (Xp ? Yp.height : 0)
            }), Zp && dp(Gp, "healthbar") && op.push(Zp), op.length > 0 && function(pp, op, gp) {
              const Zp = rp(op),
                Tp = Zp / 2,
                zp = pp => pp.width > 0 && pp.height > 0,
                Op = gp.map((pp => ({
                  x: pp.x + Tp,
                  y: pp.y + Tp,
                  width: pp.width - Zp,
                  height: pp.height - Zp
                }))).filter(zp);
              if (0 === Op.length) return;
              const Dp = op => {
                const gp = op.filter(zp);
                if (0 !== gp.length) {
                  pp.beginPath();
                  for (const op of gp) pp.rect(op.x, op.y, op.width, op.height);
                  pp.stroke()
                }
              };
              if (pp.save(), pp.strokeStyle = op.colour, pp.lineWidth = Zp, pp.lineJoin = "round", "glow" === op.style) pp.shadowColor = op.colour, pp.shadowBlur = Zp * lp, Dp(Op), Dp(Op);
              else if ("double" === op.style) {
                Dp(Op);
                const pp = Zp + 2;
                Dp(Op.map((op => ({
                  x: op.x + pp,
                  y: op.y + pp,
                  width: op.width - 2 * pp,
                  height: op.height - 2 * pp
                }))))
              } else Dp(Op);
              pp.restore()
            }(pp, Gp, op)
          }(0, ap.m)(op, pp);
          for (let Tp = 0; Tp < wp.length; Tp++) {
            const op = gp.effectImage(wp[Tp]);
            op && (pp.imageSmoothingEnabled = !1, pp.drawImage(op, 5 + qp * Tp, 5, jp, jp))
          }
        }
      }
    }
  },
  40653: (pp, op, gp) => {
    gp.d(op, {
      b: () => Dp,
      f: () => Vp,
      j: () => Cp,
      m: () => Rp,
      n: () => Sp,
      o: () => vp,
      p: () => lp,
      r: () => jp
    });
    var Zp = gp(756),
      Tp = gp(432),
      zp = gp(2787),
      Op = gp(40660);
    const Dp = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      ap = 41;

    function Bp(pp) {
      return `bolder ${pp}px 'Jetbrains Mono'`
    }

    function Ip(pp) {
      return "object" === typeof pp && null !== pp
    }

    function lp(pp, op) {
      const gp = "number" === typeof pp ? pp : "string" === typeof pp ? Number(pp.replace("px", "")) : NaN;
      return Number.isFinite(gp) && gp > 0 ? gp : op
    }

    function bp(pp) {
      return Ip(pp) ? pp : void 0
    }

    function jp(pp) {
      const op = "number" === typeof pp ? Zp.s[pp] : pp;
      return "string" === typeof op && Object.hasOwn(Zp.j, op) ? Zp.j[op] : void 0
    }

    function qp(pp, op) {
      return "string" === typeof pp ? pp : Ip(pp) ? "string" === typeof pp.translationKey ? op.translate(pp.translationKey, pp.params).map((pp => "string" === typeof pp ? pp : pp.icon)).join("") : "string" === typeof pp.entityName ? op.shownPlayerName(pp.entityName) : "" : void 0 === pp || null === pp ? "" : String(pp)
    }

    function Cp(pp, op, gp, Zp) {
      if (!Array.isArray(pp)) return [];
      const zp = [];
      for (const Bp of pp) {
        var Op, ap;
        if (Ip(Bp) && "chatTag" in Bp) {
          zp.push({
            kind: "rank",
            rank: Bp
          });
          continue
        }
        if (Ip(Bp) && "icon" in Bp && !("mainRGB" in Bp)) {
          const pp = bp(Bp.style);
          zp.push({
            kind: "icon",
            icon: String(Bp.icon),
            size: lp(null === pp || void 0 === pp ? void 0 : pp.fontSize, Dp.DEFAULT_FONT_SIZE),
            colour: (0, Tp.ac)(pp)
          });
          continue
        }
        if (Ip(Bp) && (0, Tp.wb)(Bp)) {
          zp.push({
            kind: "text",
            text: "",
            size: op,
            colour: Zp
          });
          continue
        }
        let pp, jp;
        Ip(Bp) && (0, Tp.vb)(Bp) ? (pp = gp.keyBindingText(String(Bp.action)), jp = bp(Bp.style)) : Ip(Bp) && "str" in Bp ? (pp = Bp.str, jp = bp(Bp.style)) : pp = Bp;
        const Cp = lp(null === (Op = jp) || void 0 === Op ? void 0 : Op.fontSize, op),
          ip = null !== (ap = (0, Tp.ac)(jp)) && void 0 !== ap ? ap : Zp;
        if (Ip(pp) && "string" === typeof pp.translationKey) {
          const op = gp.translate(pp.translationKey, pp.params);
          if (op.some((pp => "string" !== typeof pp))) {
            for (const pp of op) zp.push("string" === typeof pp ? {
              kind: "text",
              text: pp,
              size: Cp,
              colour: ip
            } : {
              kind: "icon",
              icon: pp.icon,
              size: Cp
            });
            continue
          }
        }
        zp.push({
          kind: "text",
          text: qp(pp, gp),
          size: Cp,
          colour: ip
        })
      }
      return zp
    }

    function ip(pp) {
      return void 0 !== pp && "rank" !== pp.kind
    }

    function Up(pp, op) {
      const gp = ip(pp),
        Zp = ip(op);
      return void 0 === pp && !Zp || !gp && void 0 === op ? 0 : gp !== Zp ? .5 * Dp.HORIZONTAL_PADDING : 0
    }

    function rp(pp) {
      return "rank" === pp.kind ? Dp.DEFAULT_FONT_SIZE : pp.size
    }

    function dp(pp, op, gp) {
      return "icon" === pp.kind ? pp.size : "rank" === pp.kind ? pp.rank.icon === Zp.k ? zp.d + Dp.HORIZONTAL_PADDING : function(pp, op) {
        const gp = op.rankIcon(pp.rank.icon);
        return gp ? ap * (gp.width / gp.height) : ap
      }(pp, gp) + Dp.HORIZONTAL_PADDING : (gp.glyphsShown(pp.text), op.font = Bp(pp.size), op.measureText(pp.text).width)
    }

    function Vp(pp, op, gp) {
      if (0 === pp.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let Zp = 0;
      for (const Op of pp) Zp = Math.max(Zp, rp(Op));
      const Tp = [];
      let zp = Up(void 0, pp[0]);
      for (let Op = 0; Op < pp.length; Op++) {
        const Zp = zp;
        zp += dp(pp[Op], op, gp), zp += Up(pp[Op], pp[Op + 1]), Tp.push({
          x: Zp,
          width: zp - Zp
        })
      }
      return {
        width: zp,
        height: Zp + Dp.VERTICAL_PADDING,
        sizes: Tp
      }
    }

    function vp(pp, op, gp, Zp, Tp, zp, Op) {
      op += Up(void 0, pp[0]);
      for (let Dp = 0; Dp < pp.length; Dp++) {
        const ap = Sp(pp[Dp], op, gp, Zp, Tp, zp, Op);
        op += 0 === ap ? 0 : ap + Up(pp[Dp], pp[Dp + 1])
      }
    }

    function Sp(pp, op, gp, Tp, Ip, lp, bp, jp) {
      var qp;
      if ("icon" === pp.kind) {
        const Zp = (0, Op.h)(pp.icon);
        var Cp;
        if (Zp) return function(pp, op, gp, Zp, Tp, zp) {
          const Op = Zp / Math.max(pp.width, pp.height);
          Fp(zp, new Path2D(pp.path), op + (Zp - pp.width * Op) / 2, gp + (Zp - pp.height * Op) / 2, Op, Tp, "black")
        }(Zp, op, gp + Dp.VERTICAL_PADDING / 2, pp.size, null !== (Cp = pp.colour) && void 0 !== Cp ? Cp : "white", Ip), pp.size;
        const Tp = lp.iconImage(pp.icon);
        return Tp && bp.push({
          image: Tp,
          x: op,
          y: gp + Dp.VERTICAL_PADDING / 2,
          size: pp.size
        }), pp.size
      }
      if ("rank" === pp.kind) {
        const Op = null !== jp && void 0 !== jp ? jp : dp(pp, Ip, lp);
        return function(pp, op, gp, Tp, Op, Dp, Bp) {
          var Ip, lp;
          const {
            rank: bp
          } = pp;
          if (bp.icon === Zp.k) return void(0, zp.i)(Dp, op, gp, Tp, Op, ((pp, op, gp, Zp, Tp, zp) => {
            Fp(Dp, pp, op, gp, Zp, Tp, zp)
          }));
          Dp.fillStyle = bp.mainRGB, Dp.fillRect(op, gp, Tp, Op);
          const jp = Bp.rankIcon(bp.icon);
          if (!jp) return;
          const qp = ap / jp.height,
            Cp = op + (Tp - jp.width * qp) / 2,
            ip = gp + (Op - ap) / 2;
          Fp(Dp, new Path2D(jp.path), Cp, ip, qp, (null === (Ip = bp.nameTag) || void 0 === Ip ? void 0 : Ip.iconRGB) || "white", (null === (lp = bp.nameTag) || void 0 === lp ? void 0 : lp.iconShadowRGB) || "black")
        }(pp, op, gp, Op, Tp, Ip, lp), Op
      }
      if (0 === pp.text.length) return 0;
      const ip = Bp(pp.size);
      Ip.font = ip;
      const Up = null !== jp && void 0 !== jp ? jp : Ip.measureText(pp.text).width;
      return function(pp, op, gp, Zp, Tp, zp) {
        const Op = Dp.TEXT_SHADOW_WIDTH;
        zp.font = Zp, zp.fillStyle = "black";
        for (const Dp of [-1, 1])
          for (const Zp of [-1, 1]) zp.fillText(pp, op + Op * Dp, gp + Op * Zp);
        zp.fillStyle = Tp, zp.fillText(pp, op, gp)
      }(pp.text, op, gp + Tp - Dp.VERTICAL_PADDING + 5, ip, null !== (qp = pp.colour) && void 0 !== qp ? qp : "white", Ip), Up
    }

    function Rp(pp, op) {
      for (const {
          image: gp,
          x: Zp,
          y: Tp,
          size: zp
        }
        of pp) op.imageSmoothingEnabled = !1, op.drawImage(gp, Zp, Tp, zp, zp)
    }

    function Fp(pp, op, gp, Zp, Tp, zp, Op) {
      const ap = Dp.TEXT_SHADOW_WIDTH;
      for (const Dp of [-1, 1])
        for (const zp of [-1, 1]) Ap(pp, op, gp + ap * Dp, Zp + ap * zp, Tp, Op);
      Ap(pp, op, gp, Zp, Tp, zp)
    }

    function Ap(pp, op, gp, Zp, Tp, zp) {
      pp.save(), pp.translate(gp, Zp), pp.scale(Tp, Tp), pp.fillStyle = zp, pp.fill(op), pp.restore()
    }
  },
  40728: (pp, op, gp) => {
    gp.d(op, {
      c: () => go,
      d: () => ao,
      h: () => fp,
      j: () => Np,
      k: () => po,
      l: () => oo,
      o: () => bo,
      p: () => Kp,
      r: () => tp
    });
    var Zp = gp(7465),
      Tp = gp(40769),
      zp = gp(38252),
      Op = gp(6047),
      Dp = gp(6041),
      ap = gp(1892),
      Bp = gp(40646),
      Ip = gp(106),
      lp = gp(1591),
      bp = gp(40674),
      jp = gp(40731),
      qp = gp(441),
      Cp = gp(40735);
    const ip = "Jetbrains Mono",
      Up = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      rp = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function dp(pp) {
      return pp.split(",").map((pp => {
        const [op, gp = op] = pp.slice(2).split("-");
        return [parseInt(op, 16), parseInt(gp, 16)]
      }))
    }
    const Vp = {
        latin: dp(Up),
        rest: dp(rp)
      },
      vp = new RegExp(`[${Vp.rest.map((pp=>{let[op,gp]=pp;return`\\u{${op.toString(16)}}-\\u{${gp.toString(16)}}`})).join("")}]`, "u");

    function Sp(pp) {
      return op => {
        console.warn(`[bloxd-wasm-client] the text font's ${pp} file did not load`, op)
      }
    }
    const Rp = ["latin", "rest"];
    const Fp = new Set,
      Ap = new Set;
    let yp = !1;
    var sp = gp(40753),
      Jp = gp(11054),
      Lp = gp(10484),
      kp = gp(10657),
      Mp = gp(10759),
      np = gp(10890),
      Xp = gp(10907),
      mp = gp(10923),
      Wp = gp(40660);
    const cp = {
        youtube: Jp.g,
        "person-military-pointing": Lp.g,
        sparkle: kp.c,
        user: Mp.h,
        wifi: np.faWifi,
        wrench: Xp.h,
        zap: mp.g,
        ...bp.d
      },
      Gp = new Map(Object.entries(cp).map((pp => {
        let [op, gp] = pp;
        return [op, (0, Wp.e)(gp)]
      })));
    let wp = !1;
    const Pp = new Set;
    const Hp = 397,
      Yp = 1,
      xp = {
        translate: pp => [pp],
        keyBindingText: pp => pp,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let Qp = null,
      Ep = 0,
      hp = "none";

    function tp() {
      return Ep
    }
    const ep = new Set;

    function fp(pp) {
      return ep.add(pp), () => {
        ep.delete(pp)
      }
    }

    function Kp() {
      Ep++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (Fp.clear(), Ap.clear(), yp = !1, hp = "all") : "none" === hp && (hp = "notBoards");
      for (const pp of ep) pp()
    }(0, bp.n)((() => {
      Kp(!1)
    })), (0, ap.o)((() => {
      (function() {
        const pp = wp;
        return wp = !1, pp
      })() && Kp(!1)
    }));
    const Np = new class {
      constructor(pp) {
        this.loaded = pp, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(ip, `url(${(0,Cp.f)()}) format("woff2")`, {
            unicodeRange: Up
          }).load().then((pp => {
            document.fonts.add(pp), this.land("latin")
          }), Sp("Latin"));
          const pp = new FontFace(ip, `url(${(0,Cp.g)()}) format("woff2")`, {
            unicodeRange: rp,
            display: "swap"
          });
          document.fonts.add(pp), pp.loaded.then((() => {
            this.land("rest")
          }), Sp("rest")), this.rest = pp, this.restWanted && pp.load()
        }
        return this.latin
      }
      land(pp) {
        this.landed.add(pp), this.loaded(pp)
      }
      drawsWithout(pp, op) {
        return !this.landed.has(pp) && ("latin" === pp || vp.test(op) || op.includes("\\u"))
      }
      loadRest() {
        var pp;
        this.restWanted || (this.restWanted = !0, null === (pp = this.rest) || void 0 === pp || pp.load())
      }
      async untilLoadedFor(pp) {
        await this.load(), this.loadFor(pp), await document.fonts.load(`16px '${ip}'`, pp).catch((op => {
          console.warn("[bloxd-wasm-client] the text font did not load for", pp, op)
        }))
      }
      loadFor(pp) {
        !this.restWanted && vp.test(pp) && this.loadRest()
      }
    }((pp => {
      Kp(function(pp) {
        return Fp.has(pp)
      }(pp))
    }));

    function po(pp) {
      Object.assign(xp, pp), xp.loadsFontRest && Np.loadRest(), Kp(!1)
    }

    function oo(pp) {
      if (pp === Qp) return;
      const op = Qp;
      Qp = pp,
        function(pp) {
          if (yp) return !0;
          const op = pp.flatMap((pp => null === pp ? [] : [(0, qp.sc)(pp)]));
          for (const gp of Ap)
            for (const pp of op)
              if (gp.includes(pp)) return !0;
          return !1
        }([op, pp]) && Kp()
    }

    function go(pp) {
      if ("none" === hp || null === pp) return;
      pp(Hp, "all" === hp ? 0 : Yp, new Uint8Array(0)) && (hp = "none")
    }
    const Zo = new Map,
      To = new Map;

    function zo(pp, op, gp) {
      var Zp;
      const Tp = gp ? `${pp}#${gp.join(",")}` : pp,
        zp = Zo.get(Tp);
      if (zp) return zp.image;
      const Op = {
        image: null !== (Zp = To.get(Tp)) && void 0 !== Zp ? Zp : null
      };
      return Zo.set(Tp, Op), op().then((async pp => {
        if (null === pp) return null;
        const op = new Image;
        op.crossOrigin = "anonymous", op.src = pp, await op.decode();
        const Zp = await createImageBitmap(op);
        if (!gp) return Zp;
        try {
          return function(pp, op) {
            let [gp, Zp, Tp] = op;
            const zp = (0, Bp.d)(pp.width, pp.height),
              {
                canvas: Op
              } = zp;
            return zp.drawImage(pp, 0, 0), zp.globalCompositeOperation = "multiply", zp.fillStyle = `rgb(${gp}, ${Zp}, ${Tp})`, zp.fillRect(0, 0, Op.width, Op.height), zp.globalCompositeOperation = "destination-in", zp.drawImage(pp, 0, 0), Op
          }(Zp, gp)
        } finally {
          Zp.close()
        }
      })).then((pp => {
        Zo.get(Tp) === Op && To.delete(Tp), pp !== Op.image && (Op.image = pp, Kp(!1))
      }), (op => {
        console.warn(`[bloxd-wasm-client] text icon ${pp} did not load`, op), Zo.get(Tp) === Op && (Zo.delete(Tp), To.delete(Tp), null !== Op.image && Kp(!1))
      })), Op.image
    }(0, jp.c)((() => {
      To.clear();
      for (const [pp, {
          image: op
        }] of Zo) null !== op && To.set(pp, op);
      Zo.clear(), Kp(!1)
    }));
    const Oo = new Set(Zp.e),
      Do = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function ao() {
      (0, sp.e)().catch((() => {}))
    }

    function Bo(pp) {
      return Oo.has(pp) ? zo(`icon:${pp}`, (async () => {
        var op, gp;
        return null !== (op = null === (gp = (0, jp.f)()) || void 0 === gp ? void 0 : gp.textureUrl(pp)) && void 0 !== op ? op : (await (0, sp.d)()).ingameIconUrl(pp)
      })) : null
    }
    let Io = "unasked";
    const bo = {
      get canSeeRealPlayerNames() {
        return Ip.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return Ip.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return Qp
      },
      shownPlayerName: pp => (0, lp.d)(pp, xp.hiddenNames),
      translate: (pp, op) => {
        const gp = "object" === typeof op && null !== op ? op : void 0;
        return xp.translate(pp, (0, lp.f)(gp, xp.hiddenNames))
      },
      keyBindingText: pp => xp.keyBindingText(pp),
      socialBadge: pp => xp.socialBadge(pp, xp.hiddenNames),
      iconImage: function(pp) {
        if (Oo.has(pp)) return Bo(pp);
        if ("unasked" === Io && (Io = "loading", (0, Dp.g)().then((() => {
            Io = "in", Kp(!1)
          }), (pp => {
            Io = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", pp)
          }))), "in" !== Io) return null;
        const op = (0, Op.d)(pp),
          gp = void 0 === op ? void 0 : (0, zp.itemTypeNameOf)(op);
        if ("Gun" === gp) return null;
        const Zp = (0, Dp.e)(pp),
          ap = void 0 !== gp && Do.has(gp);
        if (ap && void 0 === Zp) return null;
        const Bp = void 0 !== op && "GrayscaleArmour" === (0, zp.itemTypeOf)(op) || Object.hasOwn(Tp.c, pp),
          Ip = null !== Zp && void 0 !== Zp ? Zp : pp;
        return zo(ap ? `block:${Ip}` : `item:${Ip}`, (async () => {
          var pp, op;
          const gp = (0, jp.f)(),
            Zp = await (0, sp.e)();
          return null !== (pp = null !== (op = null === gp || void 0 === gp ? void 0 : gp.textureUrl(Ip)) && void 0 !== op ? op : Zp.itemSpriteUrl(Ip)) && void 0 !== pp ? pp : ap ? null : Zp.notFoundUrl()
        }), Bp ? (0, Tp.f)(pp) : void 0)
      },
      effectImage: Bo,
      rankIcon: function(pp) {
        const op = Gp.get(pp);
        if (op) return op;
        const gp = (0, ap.h)(pp, (0, ap.j)(pp));
        if (!gp) return (0, ap.i)("brands") && (0, ap.i)("solid") ? Pp.has(pp) || (Pp.add(pp), console.warn(`[bloxd-wasm-client] unknown rank icon "${pp}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : wp = !0, null;
        const Zp = (0, Wp.e)(gp);
        return Gp.set(pp, Zp), Zp
      },
      glyphsShown: pp => {
        Np.loadFor(pp)
      },
      boardDrawn: (pp, op) => {
        ! function(pp, op, gp) {
          for (const Zp of Rp) gp.drawsWithout(Zp, pp) && Fp.add(Zp);
          !op || yp || Ap.has(pp) || (Ap.add(pp), Ap.size > 64 && (Ap.clear(), yp = !0))
        }(pp, op, Np)
      }
    }
  },
  40735: (pp, op, gp) => {
    function Zp() {
      return gp(40739)
    }

    function Tp() {
      return gp(40744)
    }

    function zp(pp) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(pp)
    }
    gp.d(op, {
      c: () => zp,
      f: () => Zp,
      g: () => Tp
    })
  },
  40769: (pp, op, gp) => {
    function Zp(pp) {
      let op = zp[pp];
      const gp = pp.split(" ");
      if (gp.splice(gp.length - 2, 2), gp.length > 0) {
        const pp = gp.join(" "),
          Zp = Tp[pp];
        Zp && (op = Zp)
      }
      return op
    }
    gp.d(op, {
      c: () => zp,
      f: () => Zp
    });
    const Tp = {
        Black: [29, 29, 33],
        Red: [176, 46, 38],
        Green: [94, 124, 22],
        Brown: [131, 84, 50],
        Blue: [60, 68, 170],
        Purple: [137, 50, 184],
        Cyan: [22, 156, 156],
        "Light Gray": [157, 157, 151],
        Gray: [71, 79, 82],
        Pink: [243, 139, 170],
        Lime: [128, 199, 31],
        Yellow: [254, 216, 61],
        "Light Blue": [58, 179, 218],
        Magenta: [199, 78, 189],
        Orange: [249, 128, 29],
        White: [249, 255, 254]
      },
      zp = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  7465: (pp, op, gp) => {
    gp.d(op, {
      e: () => Zp
    });
    const Zp = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  },
  40739: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  40744: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);