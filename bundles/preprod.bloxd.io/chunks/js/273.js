export const id = 273;
export const ids = [273];
export const modules = {
  39327: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => rb,
      e: () => Sb
    });
    var Yb = Qb(5363);
    let Vb = null,
      Hb = null;

    function Sb() {
      return Hb ??= Qb.e(270).then((() => Qb(39142))).then((bb => {
        let {
          ITEM_SPRITES: Lb,
          ITEM_SPRITES_WITHOUT_FILE: Qb,
          ITEM_FILES_WITHOUT_SPRITE: Hb
        } = bb;
        Vb = function(bb, Lb, Qb) {
          const Vb = new Set,
            Hb = (0, Yb.u)(Lb);
          let Sb = 0;
          for (const [Yb, rb] of bb.entries()) Yb === Hb[Sb] ? Sb++ : Vb.add(rb);
          if ("" !== Qb)
            for (const rb of Qb.split(Yb.o)) Vb.add(rb);
          return Vb
        }(Lb.split(Yb.o), Qb, Hb)
      }), (bb => {
        throw Hb = null, bb
      })), Hb
    }

    function rb(bb) {
      var Lb, Qb;
      return null !== (Lb = null === (Qb = Vb) || void 0 === Qb ? void 0 : Qb.has(bb)) && void 0 !== Lb && Lb
    }
  },
  39200: (bb, Lb, Qb) => {
    function Yb(bb, Lb, Qb) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(bb, Lb).getContext("2d", Qb);
      const Yb = document.createElement("canvas");
      return Yb.width = bb, Yb.height = Lb, Yb.getContext("2d", Qb)
    }

    function Vb(bb, Lb) {
      return bb.getContext("2d", Lb)
    }
    Qb.d(Lb, {
      b: () => Vb,
      d: () => Yb
    })
  },
  39218: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => xb,
      f: () => eb,
      g: () => Kb,
      i: () => pb
    });
    var Yb = Qb(39226),
      Vb = Qb(8962),
      Hb = Qb(9065),
      Sb = Qb(39231),
      rb = Qb(39238),
      fb = Qb(39242),
      mb = Qb(9416),
      Ab = Qb(9551),
      Fb = Qb(39251),
      wb = Qb(9768),
      Xb = Qb(8813),
      Gb = Qb(9975),
      Tb = Qb(39253),
      kb = Qb(39255),
      ib = Qb(10004),
      ab = Qb(39261),
      lb = Qb(39270),
      Nb = Qb(445);
    const sb = {
        redTeam: Hb.f,
        blueTeam: kb.g,
        greenTeam: lb.f,
        yellowTeam: ib.f,
        cyanTeam: fb.e,
        whiteTeam: Xb.faPlus,
        pinkTeam: Ab.d,
        grayTeam: Fb.d,
        blackTeam: Tb.f,
        orangeTeam: ab.f,
        lilacTeam: Sb.d,
        purpleTeam: wb.i,
        magentaTeam: rb.e,
        brownTeam: Yb.d,
        limeTeam: Vb.faBolt,
        lightGrayTeam: mb.f,
        lightBlueTeam: Gb.f
      },
      xb = Object.fromEntries(Object.values(sb).map((bb => [zb(bb), bb])));

    function zb(bb) {
      return `team-${bb.iconName}`
    }
    const Pb = new Map;
    for (const [Mb, ob] of Object.entries(sb)) {
      const bb = zb(ob),
        Lb = Nb.G[Mb];
      Lb && Pb.set(Lb.toLowerCase(), {
        icon: bb,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let gb = !1;
    const Jb = new Set;

    function eb(bb) {
      if (bb !== gb) {
        gb = bb;
        for (const bb of Jb) bb()
      }
    }

    function Kb(bb) {
      var Lb;
      return "string" === typeof bb && gb && null !== (Lb = Pb.get(bb.toLowerCase())) && void 0 !== Lb ? Lb : null
    }

    function pb(bb) {
      return Jb.add(bb), () => {
        Jb.delete(bb)
      }
    }
  },
  39211: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Vb,
      e: () => Sb
    });
    var Yb = Qb(10106);

    function Vb(bb) {
      const [Lb, Qb, , , Yb] = bb.icon;
      return {
        width: Lb,
        height: Qb,
        path: "string" === typeof Yb ? Yb : Yb.join(" ")
      }
    }
    const Hb = new Map([
      ["trophy", Vb(Yb.d)]
    ]);

    function Sb(bb) {
      var Lb;
      return null !== (Lb = Hb.get(bb)) && void 0 !== Lb ? Lb : null
    }
  },
  39298: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Ab,
      f: () => fb,
      j: () => rb,
      l: () => mb
    });
    var Yb = Qb(2429);
    let Vb = null,
      Hb = 0;
    const Sb = new Set;

    function rb() {
      return Vb
    }

    function fb() {
      return Hb
    }

    function mb(bb) {
      Vb = bb, Hb++, (0, Yb.c)();
      for (const Lb of Sb) Lb()
    }

    function Ab(bb) {
      Sb.add(bb)
    }
  },
  39323: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb,
      f: () => rb
    });
    var Yb = Qb(39327);
    let Vb = null,
      Hb = null;

    function Sb() {
      return Vb ??= Qb.e(82).then((() => Qb(45308))).catch((bb => {
        throw Vb = null, bb
      })), Vb
    }

    function rb() {
      return Hb ??= Promise.all([Sb(), (0, Yb.e)()]).then((bb => {
        let [Lb] = bb;
        return Lb
      }), (bb => {
        throw Hb = null, bb
      })), Hb
    }
  },
  39215: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => sb
    });
    var Yb = Qb(6040),
      Vb = Qb(1534),
      Hb = Qb(717),
      Sb = Qb(2487),
      rb = Qb(39218),
      fb = Qb(39208);
    const mb = 10,
      Ab = 3,
      Fb = 3,
      wb = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      Xb = 64,
      Gb = 69;

    function Tb(bb) {
      return "object" !== typeof bb || null === bb || Array.isArray(bb) ? void 0 : bb
    }
    const kb = new Set(Yb.b);

    function ib(bb, Lb) {
      return "string" === typeof bb ? (0, fb.v)(bb, Lb) : Lb
    }

    function ab(bb) {
      return ib(bb.width, Ab)
    }

    function lb(bb, Lb) {
      var Qb;
      const Yb = null !== (Qb = bb.applyTo) && void 0 !== Qb ? Qb : "both";
      return "both" === Yb || Yb === Lb
    }

    function Nb(bb) {
      const Lb = ab(bb);
      return "glow" === bb.style ? Lb * Fb : Math.ceil(Lb / 2) + 1
    }

    function sb(bb, Lb, Qb) {
      var Yb, Ab;
      const sb = null !== (Yb = Tb(bb.info)) && void 0 !== Yb ? Yb : {},
        xb = "string" === typeof bb.name ? bb.name : "",
        zb = sb.subtitle;
      if (Array.isArray(sb.content) && 0 === sb.content.length && !(Array.isArray(zb) && zb.length > 0)) return null;
      const Pb = "number" === typeof bb.hideNameSeed ? bb.hideNameSeed : null,
        gb = "" === xb || !0 === bb.mesh ? xb : (0, Vb.d)(xb, !Qb.canSeeRealPlayerNames, Pb);
      if (!gb && !sb.content) return null;
      const Jb = "string" === typeof bb.colour ? bb.colour : "default",
        eb = Object.hasOwn(Hb.t, Jb) ? Hb.t[Jb] : void 0,
        Kb = sb.content ? (0, fb.l)(sb.content, fb.e.DEFAULT_FONT_SIZE, Qb, eb) : [{
          kind: "text",
          text: gb,
          size: fb.e.DEFAULT_FONT_SIZE,
          colour: eb
        }],
        pb = [],
        Mb = "boolean" === typeof bb.player ? bb.player : Array.isArray(bb.ranks),
        ob = Mb ? (0, rb.g)(sb.backgroundColor) : null;
      ob && pb.push({
        kind: "rank",
        rank: ob
      });
      for (const Vb of Array.isArray(bb.ranks) ? bb.ranks : []) {
        const bb = (0, fb.z)(Vb);
        null !== bb && void 0 !== bb && bb.nameTag && bb.visible && pb.push({
          kind: "rank",
          rank: bb
        })
      }
      pb.push(...Kb);
      const jb = Mb && "" !== xb ? Qb.socialBadge(xb) : null;
      null !== jb && pb.push({
        kind: "rank",
        rank: Sb.i[jb]
      }), "number" === typeof bb.CS && pb.push({
        kind: "text",
        text: ` ${bb.CS}m`,
        size: fb.e.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const Ib = zb ? (0, fb.l)(zb, fb.e.DEFAULT_SUBTITLE_FONT_SIZE, Qb) : null,
        Eb = "string" === typeof sb.backgroundColor ? sb.backgroundColor : "#22283b",
        Ob = "string" === typeof sb.subtitleBackgroundColor ? sb.subtitleBackgroundColor : "#1a1e2d",
        Bb = Tb(sb.healthbar),
        hb = Tb(sb.border),
        tb = Array.isArray(bb.effects) ? bb.effects.filter((bb => "string" === typeof bb && kb.has(bb))) : [],
        Cb = "number" === typeof bb.health ? Math.max(0, Math.min(1, bb.health)) : null,
        qb = (0, fb.i)(pb, Lb, Qb),
        ub = (0, fb.i)(null !== Ib && void 0 !== Ib ? Ib : [], Lb, Qb),
        cb = {
          width: fb.e.EFFECT_ICON_SIZE * tb.length,
          height: tb.length > 0 ? fb.e.EFFECT_ICON_SIZE : 0
        },
        yb = hb && lb(hb, "nametag") ? Nb(hb) : 0,
        Wb = ib(null === Bb || void 0 === Bb ? void 0 : Bb.height, mb),
        Db = hb && lb(hb, "healthbar") ? Nb(hb) : 0,
        Ub = "never" === (null !== (Ab = null === Bb || void 0 === Bb ? void 0 : Bb.display) && void 0 !== Ab ? Ab : "onDamage") ? 0 : Wb + Db,
        Zb = Math.max(cb.height, yb),
        nb = Math.max(fb.e.VERTICAL_PADDING, Ub, yb);
      let vb = Math.max(qb.width, ub.width, cb.width);
      if (hb) {
        const bb = Nb(hb) + fb.e.HORIZONTAL_PADDING / 2;
        vb = Math.max(vb, Math.max(qb.width, ub.width) + fb.e.HORIZONTAL_PADDING + 2 * bb)
      }
      const Rb = qb.height + ub.height + Zb + nb,
        db = qb.width + fb.e.HORIZONTAL_PADDING,
        bL = ub.width + fb.e.HORIZONTAL_PADDING,
        LL = Math.max(db, bL),
        QL = (vb - LL) / 2,
        YL = Math.max(cb.height, yb);
      return {
        width: vb,
        height: Rb,
        draw: bb => {
          const Lb = [];
          if (bb.fillStyle = Eb, bb.fillRect(QL, YL, LL, qb.height), (0, fb.u)(pb, (vb - db) / 2 + fb.e.HORIZONTAL_PADDING / 2, YL, qb.height, bb, Qb, Lb), Ib) {
            const Yb = YL + qb.height;
            bb.fillStyle = Ob, bb.fillRect(QL, Yb, LL, ub.height), (0, fb.u)(Ib, (vb - bL) / 2 + fb.e.HORIZONTAL_PADDING / 2, Yb, ub.height, bb, Qb, Lb)
          }
          let Yb = null;
          if (null !== Cb) {
            const Lb = Rb - Wb - Db;
            null !== Bb && void 0 !== Bb && Bb.backgroundColour && (bb.fillStyle = Bb.backgroundColour, bb.fillRect(QL, Lb, LL, Wb)), bb.fillStyle = function(bb, Lb) {
              const Qb = null === bb || void 0 === bb ? void 0 : bb.foregroundColour;
              if ("string" === typeof Qb) return Qb;
              const Yb = [...Array.isArray(Qb) && Qb.length > 0 ? Qb : wb].sort(((bb, Lb) => bb.healthFraction - Lb.healthFraction)),
                Vb = Yb.find((bb => Lb <= bb.healthFraction));
              return (null !== Vb && void 0 !== Vb ? Vb : Yb[Yb.length - 1]).colour
            }(Bb, Cb), bb.fillRect(QL, Lb, Math.round(LL * Cb), Wb), Yb = {
              x: QL,
              y: Lb,
              width: LL,
              height: Wb
            }
          }
          if (hb) {
            const Lb = [];
            lb(hb, "nametag") && Lb.push({
              x: QL,
              y: YL,
              width: LL,
              height: qb.height + (Ib ? ub.height : 0)
            }), Yb && lb(hb, "healthbar") && Lb.push(Yb), Lb.length > 0 && function(bb, Lb, Qb) {
              const Yb = ab(Lb),
                Vb = Yb / 2,
                Hb = bb => bb.width > 0 && bb.height > 0,
                Sb = Qb.map((bb => ({
                  x: bb.x + Vb,
                  y: bb.y + Vb,
                  width: bb.width - Yb,
                  height: bb.height - Yb
                }))).filter(Hb);
              if (0 === Sb.length) return;
              const rb = Lb => {
                const Qb = Lb.filter(Hb);
                if (0 !== Qb.length) {
                  bb.beginPath();
                  for (const Lb of Qb) bb.rect(Lb.x, Lb.y, Lb.width, Lb.height);
                  bb.stroke()
                }
              };
              if (bb.save(), bb.strokeStyle = Lb.colour, bb.lineWidth = Yb, bb.lineJoin = "round", "glow" === Lb.style) bb.shadowColor = Lb.colour, bb.shadowBlur = Yb * Fb, rb(Sb), rb(Sb);
              else if ("double" === Lb.style) {
                rb(Sb);
                const bb = Yb + 2;
                rb(Sb.map((Lb => ({
                  x: Lb.x + bb,
                  y: Lb.y + bb,
                  width: Lb.width - 2 * bb,
                  height: Lb.height - 2 * bb
                }))))
              } else rb(Sb);
              bb.restore()
            }(bb, hb, Lb)
          }(0, fb.o)(Lb, bb);
          for (let Vb = 0; Vb < tb.length; Vb++) {
            const Lb = Qb.effectImage(tb[Vb]);
            Lb && (bb.imageSmoothingEnabled = !1, bb.drawImage(Lb, 5 + Gb * Vb, 5, Xb, Xb))
          }
        }
      }
    }
  },
  39208: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => rb,
      i: () => Nb,
      l: () => Tb,
      o: () => zb,
      q: () => xb,
      u: () => sb,
      v: () => Fb,
      z: () => Xb
    });
    var Yb = Qb(717),
      Vb = Qb(430),
      Hb = Qb(2574),
      Sb = Qb(39211);
    const rb = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      fb = 41;

    function mb(bb) {
      return `bolder ${bb}px 'Jetbrains Mono'`
    }

    function Ab(bb) {
      return "object" === typeof bb && null !== bb
    }

    function Fb(bb, Lb) {
      const Qb = "number" === typeof bb ? bb : "string" === typeof bb ? Number(bb.replace("px", "")) : NaN;
      return Number.isFinite(Qb) && Qb > 0 ? Qb : Lb
    }

    function wb(bb) {
      return Ab(bb) ? bb : void 0
    }

    function Xb(bb) {
      const Lb = "number" === typeof bb ? Yb.w[bb] : bb;
      return "string" === typeof Lb && Object.hasOwn(Yb.i, Lb) ? Yb.i[Lb] : void 0
    }

    function Gb(bb, Lb) {
      return "string" === typeof bb ? bb : Ab(bb) ? "string" === typeof bb.translationKey ? Lb.translate(bb.translationKey, bb.params).map((bb => "string" === typeof bb ? bb : bb.icon)).join("") : "string" === typeof bb.entityName ? Lb.shownPlayerName(bb.entityName) : "" : void 0 === bb || null === bb ? "" : String(bb)
    }

    function Tb(bb, Lb, Qb, Yb) {
      if (!Array.isArray(bb)) return [];
      const Hb = [];
      for (const mb of bb) {
        var Sb, fb;
        if (Ab(mb) && "chatTag" in mb) {
          Hb.push({
            kind: "rank",
            rank: mb
          });
          continue
        }
        if (Ab(mb) && "icon" in mb && !("mainRGB" in mb)) {
          const bb = wb(mb.style);
          Hb.push({
            kind: "icon",
            icon: String(mb.icon),
            size: Fb(null === bb || void 0 === bb ? void 0 : bb.fontSize, rb.DEFAULT_FONT_SIZE),
            colour: (0, Vb.fc)(bb)
          });
          continue
        }
        if (Ab(mb) && (0, Vb.zb)(mb)) {
          Hb.push({
            kind: "text",
            text: "",
            size: Lb,
            colour: Yb
          });
          continue
        }
        let bb, Xb;
        Ab(mb) && (0, Vb.yb)(mb) ? (bb = Qb.keyBindingText(String(mb.action)), Xb = wb(mb.style)) : Ab(mb) && "str" in mb ? (bb = mb.str, Xb = wb(mb.style)) : bb = mb;
        const Tb = Fb(null === (Sb = Xb) || void 0 === Sb ? void 0 : Sb.fontSize, Lb),
          kb = null !== (fb = (0, Vb.fc)(Xb)) && void 0 !== fb ? fb : Yb;
        if (Ab(bb) && "string" === typeof bb.translationKey) {
          const Lb = Qb.translate(bb.translationKey, bb.params);
          if (Lb.some((bb => "string" !== typeof bb))) {
            for (const bb of Lb) Hb.push("string" === typeof bb ? {
              kind: "text",
              text: bb,
              size: Tb,
              colour: kb
            } : {
              kind: "icon",
              icon: bb.icon,
              size: Tb
            });
            continue
          }
        }
        Hb.push({
          kind: "text",
          text: Gb(bb, Qb),
          size: Tb,
          colour: kb
        })
      }
      return Hb
    }

    function kb(bb) {
      return void 0 !== bb && "rank" !== bb.kind
    }

    function ib(bb, Lb) {
      const Qb = kb(bb),
        Yb = kb(Lb);
      return void 0 === bb && !Yb || !Qb && void 0 === Lb ? 0 : Qb !== Yb ? .5 * rb.HORIZONTAL_PADDING : 0
    }

    function ab(bb) {
      return "rank" === bb.kind ? rb.DEFAULT_FONT_SIZE : bb.size
    }

    function lb(bb, Lb, Qb) {
      return "icon" === bb.kind ? bb.size : "rank" === bb.kind ? bb.rank.icon === Yb.m ? Hb.d + rb.HORIZONTAL_PADDING : function(bb, Lb) {
        const Qb = Lb.rankIcon(bb.rank.icon);
        return Qb ? fb * (Qb.width / Qb.height) : fb
      }(bb, Qb) + rb.HORIZONTAL_PADDING : (Qb.glyphsShown(bb.text), Lb.font = mb(bb.size), Lb.measureText(bb.text).width)
    }

    function Nb(bb, Lb, Qb) {
      if (0 === bb.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let Yb = 0;
      for (const Sb of bb) Yb = Math.max(Yb, ab(Sb));
      const Vb = [];
      let Hb = ib(void 0, bb[0]);
      for (let Sb = 0; Sb < bb.length; Sb++) {
        const Yb = Hb;
        Hb += lb(bb[Sb], Lb, Qb), Hb += ib(bb[Sb], bb[Sb + 1]), Vb.push({
          x: Yb,
          width: Hb - Yb
        })
      }
      return {
        width: Hb,
        height: Yb + rb.VERTICAL_PADDING,
        sizes: Vb
      }
    }

    function sb(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
      Lb += ib(void 0, bb[0]);
      for (let rb = 0; rb < bb.length; rb++) {
        const fb = xb(bb[rb], Lb, Qb, Yb, Vb, Hb, Sb);
        Lb += 0 === fb ? 0 : fb + ib(bb[rb], bb[rb + 1])
      }
    }

    function xb(bb, Lb, Qb, Vb, Ab, Fb, wb, Xb) {
      var Gb;
      if ("icon" === bb.kind) {
        const Yb = (0, Sb.e)(bb.icon);
        var Tb;
        if (Yb) return function(bb, Lb, Qb, Yb, Vb, Hb) {
          const Sb = Yb / Math.max(bb.width, bb.height);
          Pb(Hb, new Path2D(bb.path), Lb + (Yb - bb.width * Sb) / 2, Qb + (Yb - bb.height * Sb) / 2, Sb, Vb, "black")
        }(Yb, Lb, Qb + rb.VERTICAL_PADDING / 2, bb.size, null !== (Tb = bb.colour) && void 0 !== Tb ? Tb : "white", Ab), bb.size;
        const Vb = Fb.iconImage(bb.icon);
        return Vb && wb.push({
          image: Vb,
          x: Lb,
          y: Qb + rb.VERTICAL_PADDING / 2,
          size: bb.size
        }), bb.size
      }
      if ("rank" === bb.kind) {
        const Sb = null !== Xb && void 0 !== Xb ? Xb : lb(bb, Ab, Fb);
        return function(bb, Lb, Qb, Vb, Sb, rb, mb) {
          var Ab, Fb;
          const {
            rank: wb
          } = bb;
          if (wb.icon === Yb.m) return void(0, Hb.f)(rb, Lb, Qb, Vb, Sb, ((bb, Lb, Qb, Yb, Vb, Hb) => {
            Pb(rb, bb, Lb, Qb, Yb, Vb, Hb)
          }));
          rb.fillStyle = wb.mainRGB, rb.fillRect(Lb, Qb, Vb, Sb);
          const Xb = mb.rankIcon(wb.icon);
          if (!Xb) return;
          const Gb = fb / Xb.height,
            Tb = Lb + (Vb - Xb.width * Gb) / 2,
            kb = Qb + (Sb - fb) / 2;
          Pb(rb, new Path2D(Xb.path), Tb, kb, Gb, (null === (Ab = wb.nameTag) || void 0 === Ab ? void 0 : Ab.iconRGB) || "white", (null === (Fb = wb.nameTag) || void 0 === Fb ? void 0 : Fb.iconShadowRGB) || "black")
        }(bb, Lb, Qb, Sb, Vb, Ab, Fb), Sb
      }
      if (0 === bb.text.length) return 0;
      const kb = mb(bb.size);
      Ab.font = kb;
      const ib = null !== Xb && void 0 !== Xb ? Xb : Ab.measureText(bb.text).width;
      return function(bb, Lb, Qb, Yb, Vb, Hb) {
        const Sb = rb.TEXT_SHADOW_WIDTH;
        Hb.font = Yb, Hb.fillStyle = "black";
        for (const rb of [-1, 1])
          for (const Yb of [-1, 1]) Hb.fillText(bb, Lb + Sb * rb, Qb + Sb * Yb);
        Hb.fillStyle = Vb, Hb.fillText(bb, Lb, Qb)
      }(bb.text, Lb, Qb + Vb - rb.VERTICAL_PADDING + 5, kb, null !== (Gb = bb.colour) && void 0 !== Gb ? Gb : "white", Ab), ib
    }

    function zb(bb, Lb) {
      for (const {
          image: Qb,
          x: Yb,
          y: Vb,
          size: Hb
        }
        of bb) Lb.imageSmoothingEnabled = !1, Lb.drawImage(Qb, Yb, Vb, Hb, Hb)
    }

    function Pb(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
      const fb = rb.TEXT_SHADOW_WIDTH;
      for (const rb of [-1, 1])
        for (const Hb of [-1, 1]) gb(bb, Lb, Qb + fb * rb, Yb + fb * Hb, Vb, Sb);
      gb(bb, Lb, Qb, Yb, Vb, Hb)
    }

    function gb(bb, Lb, Qb, Yb, Vb, Hb) {
      bb.save(), bb.translate(Qb, Yb), bb.scale(Vb, Vb), bb.fillStyle = Hb, bb.fill(Lb), bb.restore()
    }
  },
  39291: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => LL,
      g: () => rL,
      j: () => nb,
      n: () => Rb,
      p: () => db,
      s: () => bL,
      t: () => AL,
      w: () => vb,
      A: () => Ub
    });
    var Yb = Qb(6040),
      Vb = Qb(6059),
      Hb = Qb(36829),
      Sb = Qb(5354),
      rb = Qb(5348),
      fb = Qb(1740),
      mb = Qb(39200),
      Ab = Qb(111),
      Fb = Qb(1529),
      wb = Qb(39218),
      Xb = Qb(39298),
      Gb = Qb(445),
      Tb = Qb(39304);
    const kb = "Jetbrains Mono",
      ib = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      ab = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function lb(bb) {
      return bb.split(",").map((bb => {
        const [Lb, Qb = Lb] = bb.slice(2).split("-");
        return [parseInt(Lb, 16), parseInt(Qb, 16)]
      }))
    }
    const Nb = {
        latin: lb(ib),
        rest: lb(ab)
      },
      sb = new RegExp(`[${Nb.rest.map((bb=>{let[Lb,Qb]=bb;return`\\u{${Lb.toString(16)}}-\\u{${Qb.toString(16)}}`})).join("")}]`, "u");

    function xb(bb) {
      return Lb => {
        console.warn(`[bloxd-wasm-client] the text font's ${bb} file did not load`, Lb)
      }
    }
    const zb = ["latin", "rest"];
    const Pb = new Set,
      gb = new Set;
    let Jb = !1;
    var eb = Qb(39323),
      Kb = Qb(10377),
      pb = Qb(9848),
      Mb = Qb(9982),
      ob = Qb(10129),
      jb = Qb(10240),
      Ib = Qb(10254),
      Eb = Qb(10273),
      Ob = Qb(39211);
    const Bb = {
        youtube: Kb.d,
        "person-military-pointing": pb.e,
        sparkle: Mb.f,
        user: ob.d,
        wifi: jb.faWifi,
        wrench: Ib.f,
        zap: Eb.e,
        ...wb.b
      },
      hb = new Map(Object.entries(Bb).map((bb => {
        let [Lb, Qb] = bb;
        return [Lb, (0, Ob.c)(Qb)]
      })));
    let tb = !1;
    const Cb = new Set;
    const qb = 397,
      ub = 1,
      cb = {
        translate: bb => [bb],
        keyBindingText: bb => bb,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let yb = null,
      Wb = 0,
      Db = "none";

    function Ub() {
      return Wb
    }
    const Zb = new Set;

    function nb(bb) {
      return Zb.add(bb), () => {
        Zb.delete(bb)
      }
    }

    function vb() {
      Wb++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (Pb.clear(), gb.clear(), Jb = !1, Db = "all") : "none" === Db && (Db = "notBoards");
      for (const bb of Zb) bb()
    }(0, wb.i)((() => {
      vb(!1)
    })), (0, fb.q)((() => {
      (function() {
        const bb = tb;
        return tb = !1, bb
      })() && vb(!1)
    }));
    const Rb = new class {
      constructor(bb) {
        this.loaded = bb, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(kb, `url(${(0,Tb.g)()}) format("woff2")`, {
            unicodeRange: ib
          }).load().then((bb => {
            document.fonts.add(bb), this.land("latin")
          }), xb("Latin"));
          const bb = new FontFace(kb, `url(${(0,Tb.i)()}) format("woff2")`, {
            unicodeRange: ab,
            display: "swap"
          });
          document.fonts.add(bb), bb.loaded.then((() => {
            this.land("rest")
          }), xb("rest")), this.rest = bb, this.restWanted && bb.load()
        }
        return this.latin
      }
      land(bb) {
        this.landed.add(bb), this.loaded(bb)
      }
      drawsWithout(bb, Lb) {
        return !this.landed.has(bb) && ("latin" === bb || sb.test(Lb) || Lb.includes("\\u"))
      }
      loadRest() {
        var bb;
        this.restWanted || (this.restWanted = !0, null === (bb = this.rest) || void 0 === bb || bb.load())
      }
      async untilLoadedFor(bb) {
        await this.load(), this.loadFor(bb), await document.fonts.load(`16px '${kb}'`, bb).catch((Lb => {
          console.warn("[bloxd-wasm-client] the text font did not load for", bb, Lb)
        }))
      }
      loadFor(bb) {
        !this.restWanted && sb.test(bb) && this.loadRest()
      }
    }((bb => {
      vb(function(bb) {
        return Pb.has(bb)
      }(bb))
    }));

    function db(bb) {
      Object.assign(cb, bb), cb.loadsFontRest && Rb.loadRest(), vb(!1)
    }

    function bL(bb) {
      if (bb === yb) return;
      const Lb = yb;
      yb = bb,
        function(bb) {
          if (Jb) return !0;
          const Lb = bb.flatMap((bb => null === bb ? [] : [(0, Gb.xc)(bb)]));
          for (const Qb of gb)
            for (const bb of Lb)
              if (Qb.includes(bb)) return !0;
          return !1
        }([Lb, bb]) && vb()
    }

    function LL(bb) {
      if ("none" === Db || null === bb) return;
      bb(qb, "all" === Db ? 0 : ub, new Uint8Array(0)) && (Db = "none")
    }
    const QL = new Map,
      YL = new Map;

    function VL(bb, Lb, Qb) {
      var Yb;
      const Vb = Qb ? `${bb}#${Qb.join(",")}` : bb,
        Hb = QL.get(Vb);
      if (Hb) return Hb.image;
      const Sb = {
        image: null !== (Yb = YL.get(Vb)) && void 0 !== Yb ? Yb : null
      };
      return QL.set(Vb, Sb), Lb().then((async bb => {
        if (null === bb) return null;
        const Lb = new Image;
        Lb.crossOrigin = "anonymous", Lb.src = bb, await Lb.decode();
        const Yb = await createImageBitmap(Lb);
        if (!Qb) return Yb;
        try {
          return function(bb, Lb) {
            let [Qb, Yb, Vb] = Lb;
            const Hb = (0, mb.d)(bb.width, bb.height),
              {
                canvas: Sb
              } = Hb;
            return Hb.drawImage(bb, 0, 0), Hb.globalCompositeOperation = "multiply", Hb.fillStyle = `rgb(${Qb}, ${Yb}, ${Vb})`, Hb.fillRect(0, 0, Sb.width, Sb.height), Hb.globalCompositeOperation = "destination-in", Hb.drawImage(bb, 0, 0), Sb
          }(Yb, Qb)
        } finally {
          Yb.close()
        }
      })).then((bb => {
        QL.get(Vb) === Sb && YL.delete(Vb), bb !== Sb.image && (Sb.image = bb, vb(!1))
      }), (Lb => {
        console.warn(`[bloxd-wasm-client] text icon ${bb} did not load`, Lb), QL.get(Vb) === Sb && (QL.delete(Vb), YL.delete(Vb), null !== Sb.image && vb(!1))
      })), Sb.image
    }(0, Xb.c)((() => {
      YL.clear();
      for (const [bb, {
          image: Lb
        }] of QL) null !== Lb && YL.set(bb, Lb);
      QL.clear(), vb(!1)
    }));
    const HL = new Set(Yb.b),
      SL = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function rL() {
      (0, eb.f)().catch((() => {}))
    }

    function fL(bb) {
      return HL.has(bb) ? VL(`icon:${bb}`, (async () => {
        var Lb, Qb;
        return null !== (Lb = null === (Qb = (0, Xb.j)()) || void 0 === Qb ? void 0 : Qb.textureUrl(bb)) && void 0 !== Lb ? Lb : (await (0, eb.c)()).ingameIconUrl(bb)
      })) : null
    }
    let mL = "unasked";
    const AL = {
      get canSeeRealPlayerNames() {
        return Ab.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return Ab.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return yb
      },
      shownPlayerName: bb => (0, Fb.g)(bb, cb.hiddenNames),
      translate: (bb, Lb) => {
        const Qb = "object" === typeof Lb && null !== Lb ? Lb : void 0;
        return cb.translate(bb, (0, Fb.h)(Qb, cb.hiddenNames))
      },
      keyBindingText: bb => cb.keyBindingText(bb),
      socialBadge: bb => cb.socialBadge(bb, cb.hiddenNames),
      iconImage: function(bb) {
        if (HL.has(bb)) return fL(bb);
        if ("unasked" === mL && (mL = "loading", (0, rb.f)().then((() => {
            mL = "in", vb(!1)
          }), (bb => {
            mL = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", bb)
          }))), "in" !== mL) return null;
        const Lb = (0, Sb.c)(bb),
          Qb = void 0 === Lb ? void 0 : (0, Hb.itemTypeNameOf)(Lb);
        if ("Gun" === Qb) return null;
        const Yb = (0, rb.d)(bb),
          fb = void 0 !== Qb && SL.has(Qb);
        if (fb && void 0 === Yb) return null;
        const mb = void 0 !== Lb && "GrayscaleArmour" === (0, Hb.itemTypeOf)(Lb) || Object.hasOwn(Vb.e, bb),
          Ab = null !== Yb && void 0 !== Yb ? Yb : bb;
        return VL(fb ? `block:${Ab}` : `item:${Ab}`, (async () => {
          var bb, Lb;
          const Qb = (0, Xb.j)(),
            Yb = await (0, eb.f)();
          return null !== (bb = null !== (Lb = null === Qb || void 0 === Qb ? void 0 : Qb.textureUrl(Ab)) && void 0 !== Lb ? Lb : Yb.itemSpriteUrl(Ab)) && void 0 !== bb ? bb : fb ? null : Yb.notFoundUrl()
        }), mb ? (0, Vb.f)(bb) : void 0)
      },
      effectImage: fL,
      rankIcon: function(bb) {
        const Lb = hb.get(bb);
        if (Lb) return Lb;
        const Qb = (0, fb.e)(bb, (0, fb.j)(bb));
        if (!Qb) return (0, fb.h)("brands") && (0, fb.h)("solid") ? Cb.has(bb) || (Cb.add(bb), console.warn(`[bloxd-wasm-client] unknown rank icon "${bb}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : tb = !0, null;
        const Yb = (0, Ob.c)(Qb);
        return hb.set(bb, Yb), Yb
      },
      glyphsShown: bb => {
        Rb.loadFor(bb)
      },
      boardDrawn: (bb, Lb) => {
        ! function(bb, Lb, Qb) {
          for (const Yb of zb) Qb.drawsWithout(Yb, bb) && Pb.add(Yb);
          !Lb || Jb || gb.has(bb) || (gb.add(bb), gb.size > 64 && (gb.clear(), Jb = !0))
        }(bb, Lb, Rb)
      }
    }
  },
  39304: (bb, Lb, Qb) => {
    function Yb() {
      return Qb(39310)
    }

    function Vb() {
      return Qb(39319)
    }

    function Hb(bb) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(bb)
    }
    Qb.d(Lb, {
      e: () => Hb,
      g: () => Yb,
      i: () => Vb
    })
  },
  39310: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39319: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);